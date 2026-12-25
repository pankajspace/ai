/* ==========================================================================
   TechToday - React Stack Course Animations
   Registers onto window.COURSE_VIZ_PLUGINS before react-stack-study.js mounts them.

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

    flow("rs-ui-of-state", "UI = f(state): change the data, React redraws", "s:State@0,0.6 f:Component@1.35,0.6 j:Description@2.7,0.6 d:Page@4.05,0.6 u:User@4.05,1.9", "s>f f>j j>d d>u u>s", [
        "s* s=count_=_3 f j d u :: The state is the only thing you change. Here `count` is 3.",
        "s+ s>f* f* s=count_=_3 f=Cart(3) :: React calls your component with the current state.",
        "s+ f+ f>j* j* s=count_=_3 j=<b>3</b> :: The component returns a description of the screen, not the screen itself.",
        "s+ f+ j+ j>d* d* s=count_=_3 d=shows_3 :: React writes that description into the page.",
        "d+ d>u* u* s=count_=_3 d=shows_3 u=clicks_\"add\" :: The user sees 3 and clicks \"add\".",
        "u+ u>s* s* s=count_=_4 d=shows_3 :: The click changes **only the state**. The page still shows 3 for a moment.",
        "s+ s>f* f* f>j* j* s=count_=_4 j=<b>4</b> d=shows_3 :: React calls the component again and gets a new description.",
        "s+ f+ j+ j>d* d* s=count_=_4 d=shows_4 :: Only the difference is written to the page: one text.",
        "s+ f+ j+ d+ u+ s=count_=_4 d=shows_4 :: !!You never told the page what to do. You changed the data, and the picture followed.",
    ], { px: 175, legend: "working now|up to date" });

    rows("q-like-state", "Two ways to store a Like button", {
        many: ["Store everything (3 values)", [
            "state: colour=grey likes=10 label=Like | page: grey_10_Like :: Three values are stored, and they match.",
            "state: colour=red* likes=10 label=Like | page: red_10_Like :: The click handler changes the colour ...",
            "state: colour=red likes=11* label=Like | page: red_11_Like :: ... and the number ...",
            "state: colour=red likes=11 label=Like! | page: red_11_Like! :: ... but someone forgot the label. A red button that says \"Like\".",
            "state: colour=red likes=11 label=Like! | page: red_11_Like! | new_wish: tooltip? icon? :: Each new detail is one more thing to forget in every handler.",
            "state: colour=red likes=11 label=Like! :: !!Three stored values allow combinations that make no sense.",
        ]],
        one: ["Store one fact, derive the rest", [
            "state: liked=false | calculated: grey 10 Like :: One fact is stored. The rest is calculated.",
            "state: liked=true* | calculated: grey? 10? Like? :: The click changes one value.",
            "state: liked=true | calculated: red+ 10? Like? :: The component runs again. Colour: calculated.",
            "state: liked=true | calculated: red+ 11+ Unlike+ :: Number and label: calculated from the same fact.",
            "state: liked=true+ | calculated: red+ 11+ Unlike+ tooltip+ :: A new detail is one more line in the view, and no handler changes.",
            "state: liked=true+ | calculated: red+ 11+ Unlike+ :: !!If you can calculate it, do not store it. Then the parts cannot disagree.",
        ]],
    }, "changed now|correct|wrong|not updated yet");

    flow("rs-vite-flow", "Vite: open kitchen and delivery box", "", "", {
        dev: ["npm run dev", [
            "e v b :: You start the development server. Nothing is translated yet.",
            "b* b>v* v* e :: The browser asks for `main.jsx`.",
            "v* v=JSX_->_JS b e :: Vite translates **this one file** when it is asked for.",
            "v+ v>b* b* b=runs_App e :: The browser runs it and asks for the next imports, and gets them the same way.",
            "e* e=save_Card.jsx v b+ :: You save `Card.jsx`.",
            "e+ e>v* v* v=only_Card.jsx b :: Vite notices the change and translates only this file.",
            "v+ v>b* b* b=swaps_Card e+ :: The browser swaps the component. The text in your form is still there.",
            "e+ v+ b+ :: !!Work is done per file and on demand, so a big project starts as fast as a small one.",
        ], "e:Editor@0,0.6 v:Vite_server@1.6,0.6 b:Browser@3.3,0.6", "e>v v>b b>v"],
        build: ["npm run build", [
            "s v d b :: 300 source files. Too many requests for a phone on a slow network.",
            "s* s>v* v* d b s=300_files :: Vite starts at `index.html` and follows every import.",
            "s+ v* v=drop_unused_code d b :: Code that nobody imports is left out (tree shaking).",
            "s+ v* v=shorten_names d b :: Spaces and long names are removed (minifying).",
            "s+ v+ v>d* d* d=index-a1b2.js b :: The result goes to `dist/`. The name contains a code made from the content.",
            "d+ d>b* b* b=cached_1_year s+ v+ :: So browsers may keep it for a long time. New content gets a new name.",
            "s+ v+ d+ b+ :: !!A slow, careful packing job, done once per release.",
        ], "s:src/@0,0.6 v:Vite_build@1.5,0.6 d:dist/@3,0.6 b:Browser@4.4,0.6", "s>v v>d d>b"],
    }, { px: 175, legend: "working now|done" });

    flow("q-white-page", "White page: check the chain link by link", "h:index.html@0,0.6 m:main.jsx@1.4,0.6 r:createRoot@2.8,0.6 a:App@4.2,0.6 p:Page@5.4,0.6", "h>m m>r r>a a>p", [
        "h m r a p! p=white :: The page is white. There are four links in the chain.",
        "h* m r a p! h=script_src? :: Link 1: does `index.html` load the right file?",
        "h+ h>m* m* r a p! m=404_in_console? :: Link 2: is there an error for `main.jsx` in the console?",
        "h+ m+ m>r* r* a p! r=id_\"root\"? :: Link 3: does the ID match? A wrong one gives \"Target container is not a DOM element\".",
        "h+ m+ r+ r>a* a* p! a=no_error... :: Link 4: the component runs without an error. Suspicious.",
        "h+ m+ r+ a! p! a=return_is_missing :: The braces `{ }` need a `return`. The component gave back `undefined`.",
        "h+ m+ r+ a* p a=return_<h1> :: Add `return`, or use round brackets.",
        "h+ m+ r+ a+ a>p+ p+ p=Hello :: !!Follow the chain from the start and stop at the first broken link. No guessing.",
    ], { px: 148, legend: "checking|works|broken" });

    flow("rs-jsx-pipeline", "From JSX to the page", "j:JSX@0,0.6 c:Function_call@1.35,0.6 o:Object@2.75,0.6 d:Page@4,0.6", "j>c c>o o>d", [
        "j* c o d j=<b>{name}</b> :: You write something that looks like HTML.",
        "j+ j>c* c* o d c=jsx(\"b\",_...) :: The build tool turns the tag into a function call.",
        "c+ j+ c* o d c=children:_name :: Curly braces become normal JavaScript. That is why any expression fits.",
        "c+ c>o* o* j+ d o={_type:_\"b\"_} :: The call returns a small object. Creating it is very cheap.",
        "o* j+ c+ d d=still_empty :: Nothing is on the page yet. The object is only a description.",
        "o+ o>d* d* j+ c+ d=<b>Ada</b> :: React DOM creates the real element.",
        "j* j=name_=_\"Bob\" c* o* c>o* j>c* o={_children:_\"Bob\"_} d=<b>Ada</b> :: New data: a new description is created.",
        "j+ c+ o+ o>d* d* d=<b>Bob</b> :: React compares old and new and changes only the text.",
        "j+ c+ o+ d+ :: !!JSX is an order form. Forms are cheap, so React makes a new one each time and only cooks what changed.",
    ], { px: 182, legend: "now|done" });

    rows("q-zero-bug", "What does {left && <p/>} put on the page?", {
        number: ["cart.length &&", [
            "left: cart.length | value: 0* | page: ? :: The cart is empty, so the left side is the number `0`.",
            "left: 0 | rule: falsy_->_return_the_left_side* | page: ? :: `&&` looks: is the left side falsy? `0` is.",
            "left: 0 | result: 0* | page: ? :: So the result is not `false`. It is the left side itself: `0`.",
            "left: 0 | result: 0 | React: numbers_are_shown* | page: 0! :: React shows numbers. A lonely 0 appears.",
            "left: 0 | page: 0! :: !!`&&` gives back a value, not a yes or no. Numbers must not stand on its left.",
        ]],
        bool: ["cart.length > 0 &&", [
            "left: cart.length_>_0 | value: false* | page: ? :: The comparison gives a real boolean.",
            "left: false | rule: falsy_->_return_the_left_side* | page: ? :: Same rule as before ...",
            "left: false | result: false* | page: ? :: ... but now the left side is `false`.",
            "left: false | result: false | React: booleans_show_nothing+ | page: nothing+ :: React shows nothing for `false`.",
            "left: false | page: nothing+ :: !!Turn the question into a yes-or-no question first, then `&&` is safe.",
        ]],
    }, "look here|correct|bug|unknown");

    flow("rs-props-flow", "Data goes down, requests go up", "p:Shop@1.5,0 l:List@0.6,1.1 c:Cart@2.4,1.1 k:Card@0.6,2.2", "p>l p>c l>k k>p", [
        "p* l c k p=cart:_0 k>p~ :: `Shop` owns the data: the products and the cart.",
        "p+ p>l* l* c k l=products k>p~ :: It hands the products to `List` as a prop.",
        "p+ l+ l>k* k* c k=product,_onAdd k>p~ :: `List` hands one product to each `Card`, plus a function `onAdd`.",
        "p+ p>c* c* l+ k+ c=count_=_0 k>p~ :: `Cart` gets the number as a prop.",
        "k* k=click! p l c c=count_=_0 k>p~ :: The user clicks. `Card` may not change its props ...",
        "k* k>p* p* l c k=onAdd(id) c=count_=_0 :: ... so it calls the function that came from above.",
        "p* p=cart:_1 l c k k>p~ c=count_=_0 :: The owner changes its own data.",
        "p+ p>c* c* c=count_=_1 l k k>p~ :: The new value flows down again, and `Cart` shows 1.",
        "p+ l+ c+ k+ p=cart:_1 c=count_=_1 k>p~ :: !!Values go down as props, wishes go up as function calls. So you always know who changed something.",
    ], { legend: "active|up to date" });

    bars("q-flags-vs-children", "Possible cards, by number of true/false props", [
        "1_flag=2* :: One flag: with icon or without. Two cards to test.",
        "1_flag=2 3_flags=8* :: Three flags: eight cards.",
        "1_flag=2 3_flags=8 5_flags=32* :: Five flags: thirty-two. Some of them make no sense.",
        "1_flag=2 3_flags=8 5_flags=32 7_flags=128! :: Seven flags: 128. Nobody has seen them all.",
        "1_flag=2 3_flags=8 5_flags=32 7_flags=128! 9_flags=512! :: Nine flags: 512 combinations in one component.",
        "9_flags=512! with_children=1+ :: With `children`, `Card` has one behaviour: draw a frame around whatever comes in.",
        "9_flags=512! with_children=1+ :: !!Each flag doubles the cases. Composition moves the decision to the caller and keeps the component simple.",
    ], "counting|simple|too many");

    rows("rs-keys", "How React matches old rows with new rows", {
        index: ["key = index", [
            "old: 0:Ann 1:Bob 2:Cem | new: ? :: Three rows. The key is the position.",
            "data: Bob Cem | old: 0:Ann 1:Bob 2:Cem | new: 0:Bob* 1:Cem* :: Ann leaves the data. The positions are given out again.",
            "old: 0:Ann* | new: 0:Bob* :: Key 0 exists before and after. React: \"the same row, new text\".",
            "old: 1:Bob* | new: 1:Cem* :: Key 1 also exists. Again: \"the same row, new text\".",
            "old: 2:Cem! | new: gone! :: Key 2 is missing, so React removes the **last** row.",
            "page: Ann's_input,_now_labelled_Bob! Bob's_input,_now_labelled_Cem! :: Two texts were changed, and everything typed is one row off.",
            "page: wrong! :: !!The index names the place, not the person. When places move, inputs and state end up with the wrong row.",
        ]],
        id: ["key = id", [
            "old: 7:Ann 8:Bob 9:Cem | new: ? :: The same rows. The key is the ID.",
            "data: Bob Cem | old: 7:Ann 8:Bob 9:Cem | new: 8:Bob* 9:Cem* :: Ann leaves the data. Bob is still 8 and Cem is still 9.",
            "old: 7:Ann! | new: gone+ :: Key 7 is missing, so React removes exactly this row.",
            "old: 8:Bob+ | new: 8:Bob+ :: Key 8 is the same, and the text is the same. Nothing to do.",
            "old: 9:Cem+ | new: 9:Cem+ :: Key 9: nothing to do.",
            "page: Bob's_input,_Bob+ Cem's_input,_Cem+ :: One row removed, zero changed. Everything typed stays in place.",
            "page: right+ :: !!A stable ID is a name tag. React can follow each row wherever it goes.",
        ]],
    }, "comparing|correct|removed / wrong");

    grid("q-delete-row", "Delete note A while both inputs contain text", {
        index: ["key = index", [
            "key,note,typed text; 0,A,call mum; 1,B,buy milk :: Two rows. The typed text lives in the page, not in the data.",
            "key,note,typed text; 0,A*,call mum; 1,B,buy milk :: The user deletes note A.",
            "key,note,typed text; 0,B*,call mum; 1,-,buy milk :: In the new data, B stands at position 0.",
            "key,note,typed text; 0,B*,call mum!; 1,-,buy milk :: Key 0 still exists, so React keeps its input. Its text is \"call mum\".",
            "key,note,typed text; 0,B,call mum! :: Key 1 is gone, and \"buy milk\" goes with it.",
            "key,note,typed text; 0,B,call mum! :: !!B shows the text of A. The data is right, and the page is wrong.",
        ]],
        id: ["key = id", [
            "key,note,typed text; A,A,call mum; B,B,buy milk :: The same two rows, now with name tags.",
            "key,note,typed text; A,A*,call mum; B,B,buy milk :: The user deletes note A.",
            "key,note,typed text; A,-,call mum*; B,B,buy milk :: Key A is missing in the new list.",
            "key,note,typed text; B,B+,buy milk+ :: React removes row A together with its input.",
            "key,note,typed text; B,B+,buy milk+ :: !!The text stays with its note. One word in the code made the difference.",
        ]],
    }, "changing|correct|wrong");

    flow("q-four-states", "One status, four pages", "s:status@0,1.1 l:Loading...@1.7,0 e:Error@1.7,0.8 m:Empty@1.7,1.6 r:List@1.7,2.4", "s>l s>e s>m s>r", [
        "s* s=loading l e m r :: Early returns ask one question after the other.",
        "s* s>l* l* e~ m~ r~ s=loading :: `loading`? Yes. The function returns here, and the rest never runs.",
        "s* s=error l* e m r :: Next case. `loading`? No, go on.",
        "s* s>e* e* l~ m~ r~ s=error :: `error`? Yes. Show the message.",
        "s* s=ready,_0_items l~ e~ m* r :: No loading and no error. Is the list empty?",
        "s* s>m* m* l~ e~ r~ s=ready,_0_items :: Yes: a friendly text instead of a blank area.",
        "s* s=ready,_2_items s>r+ r+ l~ e~ m~ :: All special cases are gone. The last line may simply assume that there are items.",
        "s+ l+ e+ m+ r+ :: !!Send the strange cases away first. The normal case at the end then needs no conditions.",
    ], { px: 200, legend: "checked now|normal case" });

    flow("rs-state-cycle", "One click through React", "u:Click@0,0.6 h:Handler@1.2,0.6 s:State@2.4,0.6 c:Counter()@3.7,0.6 p:Page@5,0.6", "u>h h>s s>c c>p", [
        "u h s+ c p+ s=0 p=0 :: The page shows 0. React keeps the state outside of your function.",
        "u* u>h* h* s c p s=0 p=0 :: The user clicks, and React calls your handler.",
        "h* h>s* s* s=0_->_1 h=setCount(1) c p p=0 u+ :: `setCount(1)` writes down the new value and plans a render.",
        "h+ s+ s=1 c p p=0 u+ :: The handler runs to its end first. The page has not changed yet.",
        "s+ s>c* c* s=1 c=useState_->_1 p p=0 h+ u+ :: React calls `Counter` again. `useState` now returns 1.",
        "c+ s+ s=1 c=returns_<b>1</b> p p=0 h+ u+ :: The function returns a new description and forgets everything else.",
        "c+ c>p* p* p=1 s+ s=1 h+ u+ :: React compares: only the text is different, so it changes the text.",
        "u+ h+ s+ c+ p+ s=1 p=1 :: !!Set, render, compare, update. A component forgets everything except what React keeps for it.",
    ], { px: 150, legend: "active|done" });

    rows("q-variable-vs-state", "Two clicks: normal variable and state", [
        "variable: 0 | page_A: 0 | state: 0 | page_B: 0 :: Both buttons start at 0.",
        "variable: 1* | page_A: 0? | state: 0 | page_B: 0 :: Click on A. The variable is 1, but nobody told React.",
        "variable: 2* | page_A: 0? | state: 0 | page_B: 0 :: Another click. The variable is 2, and the page still shows 0.",
        "variable: 2 | page_A: 0! | state: 1* | page_B: 0? :: Click on B. `setCount(1)` stores the value **and** tells React.",
        "variable: 2 | page_A: 0! | state: 1 | page_B: 1+ :: React renders B.",
        "variable: 2 | page_A: 0! | state: 2 | page_B: 2+ :: Second click on B: the same again.",
        "variable: 2 | page_A: 0! | state: 2 | page_B: 2+ :: !!A state is a value plus a signal. A variable is only a value.",
    ], "changed|up to date|wrong|out of date");

    rows("rs-snapshot", "Three updates in one click (count starts at 0)", {
        value: ["setCount(count + 1) three times", [
            "photo: count=0+ | queue: empty~ | next: ? :: The handler belongs to one render. Its photo says `count` is 0.",
            "photo: count=0+ | queue: set_to_1* | next: ? :: First call: 0 + 1. \"Set it to 1.\"",
            "photo: count=0+ | queue: set_to_1 set_to_1* | next: ? :: Second call: the photo has not changed, so again 0 + 1.",
            "photo: count=0+ | queue: set_to_1 set_to_1 set_to_1* | next: ? :: Third call: the same.",
            "photo: old~ | queue: set_to_1 set_to_1 set_to_1 | next: 1* :: The handler ends. React works through the queue: 1, 1, 1.",
            "photo: count=1+ | next: 1 :: !!Three times the same request. A photo does not change while you look at it.",
        ]],
        updater: ["setCount(c => c + 1) three times", [
            "photo: count=0+ | queue: empty~ | next: ? :: The same photo. Now you hand over functions.",
            "photo: count=0+ | queue: +1* | next: ? :: First call: \"take what is there and add one\".",
            "photo: count=0+ | queue: +1 +1* | next: ? :: Second call: the same instruction.",
            "photo: count=0+ | queue: +1 +1 +1* | next: ? :: Third call.",
            "photo: old~ | queue: 0->1* 1->2 2->3 | next: ? :: The handler ends. React runs the queue, starting from 0.",
            "photo: old~ | queue: 0->1+ 1->2+ 2->3* | next: 3* :: Each function gets the result of the one before.",
            "photo: count=3+ | next: 3 :: !!If the next value depends on the previous one, hand over a function.",
        ]],
    }, "now|fixed for this render|wrong|unknown");

    rows("q-plus-three", "add(); add(); add(); inside one click", {
        wrong: ["count + 1", [
            "code: add() add() add() | count: 0 :: Three calls in one handler.",
            "code: add()* add() add() | means: setCount(0_+_1)* :: Replace `count` with its value: `0`.",
            "code: add() add()* add() | means: setCount(0_+_1)* :: The second call belongs to the same render: still `0`.",
            "code: add() add() add()* | means: setCount(0_+_1)* :: And the third.",
            "button: 1! :: !!Write the number into the code and the bug becomes visible.",
        ]],
        right: ["current => current + 1", [
            "code: add() add() add() | queue: empty~ :: The same three calls, with an updater function.",
            "code: add()* add() add() | queue: c=>c+1* :: The first function goes into the queue.",
            "code: add() add()* add()* | queue: c=>c+1 c=>c+1* c=>c+1* :: Two more follow.",
            "queue: 0=>1+ 1=>2+ 2=>3+ :: React runs them in order.",
            "button: 3+ :: !!A function describes the step. Steps can be added up, results cannot.",
        ]],
    }, "now|correct|wrong");

    flow("q-push-vs-spread", "React compares the envelope, not the letter", "s:useState@0,0.8 a:Array_1@1.8,0.2 n:Array_2@1.8,1.4", "s>a s>n", {
        push: ["todos.push(...)", [
            "s a+ n~ s>a s>n~ s=state a=[read] :: The state points to one array.",
            "s a* s>a n~ s>n~ a=[read,_milk] :: `push` changes the inside of the same array.",
            "s* s>a* a s=setTodos(todos) n~ s>n~ a=[read,_milk] :: `setTodos(todos)` hands over the same array again.",
            "s! a! s>a s=old_===_new n~ s>n~ a=[read,_milk] :: React compares references: same object, so nothing changed.",
            "s! a! n~ s>n~ s=no_render a=[read,_milk] :: No render. \"milk\" is in memory but not on the page.",
            "s! a! n~ s>n~ :: !!Changing the inside of an object is invisible to React.",
        ]],
        spread: ["[...todos, item]", [
            "s a+ n~ s>a s>n~ s=state a=[read] :: The same start.",
            "s a+ s>a n* s>n~ a=[read] n=[read,_mum] :: `[...todos, \"mum\"]` creates a second array. The first is untouched.",
            "s* s>a~ s>n* a n* s=setTodos(new) a=[read] n=[read,_mum] :: The state now points to the new one.",
            "s* s>a~ s>n* a~ n* s=old_!==_new n=[read,_mum] :: React compares: a different object. Something changed!",
            "s+ s>a~ s>n+ a~ n+ s=render n=[read,_mum] :: React renders, and \"mum\" appears.",
            "s+ s>a~ a~ s>n+ n+ :: !!New object, new picture. This is why updates copy instead of change.",
        ]],
    }, { legend: "changing|fine|not noticed" });

    flow("rs-lift-state", "Lifting state to the common parent", "p:Page@1.2,0 s:Search@0.3,1.3 r:Results@2.1,1.3", "p>s p>r s>p", [
        "p s* r s=query_=_\"ap\" s>p~ :: `Search` keeps the text for itself.",
        "p s r! s=query_=_\"ap\" r=which_query? s>p~ :: `Results` needs it, but brothers and sisters cannot look at each other's state.",
        "p* s r s>p~ p=closest_common_parent :: Who is above both? `Page`.",
        "p* p=query_=_\"\" s r s>p~ s=no_state_now :: Move the state there. `Search` loses its own copy.",
        "p+ p>s* s* p>r* r* p=query_=_\"\" s=value,_onQuery r=query s>p~ :: `Page` hands the value to both, and a function to `Search`.",
        "s* s>p* p* s=types_\"ap\" p=setQuery r :: The user types. `Search` calls the function.",
        "p+ p>s* p>r* s* r* p=query_=_\"ap\" s>p~ s=shows_\"ap\" r=2_hits :: The parent renders, and both children get the same new value.",
        "p+ s+ r+ p=query_=_\"ap\" s>p~ :: !!One owner, two readers. The two parts cannot disagree any more.",
    ], { legend: "active|has what it needs|cannot see it" });

    rows("q-one-open", "Only one answer may be open", {
        many: ["One boolean per item", [
            "Price: open=false | Limits: open=false | Refunds: open=false :: Every item has its own switch.",
            "Price: open=true* | Limits: open=false | Refunds: open=false :: Click on Price.",
            "Price: open=true | Limits: open=true* | Refunds: open=false :: Click on Limits. Who closes Price?",
            "Price: open=true! | Limits: open=true! | Refunds: open=false :: Nobody. No item knows about the others.",
            "Price: open=true! | Limits: open=true! :: !!A rule about the whole list cannot live in one item.",
        ]],
        one: ["One openId in the parent", [
            "parent: openId=null* | Price: closed | Limits: closed | Refunds: closed :: The list owns one value.",
            "parent: openId=1* | Price: open+ | Limits: closed | Refunds: closed :: Click on Price: the parent stores its ID.",
            "parent: openId=2* | Price: closed | Limits: open+ | Refunds: closed :: Click on Limits: the value is replaced. Price closes by itself.",
            "parent: openId=null* | Price: closed | Limits: closed | Refunds: closed :: Click on Limits again: nothing is open.",
            "parent: openId=2+ | Limits: open+ :: !!One value can hold only one ID. The forbidden state does not exist any more.",
        ]],
    }, "changed|as wanted|breaks the rule");

    rows("q-derived-total", "Adding an item for 5 to a cart of 30", {
        effect: ["Total in its own state", [
            "items: 10 20 | total: 30+ :: Two states that must match.",
            "items: 10 20 5* | total: 30? :: Click. The items change first.",
            "render_1: items_35_worth total_30! :: React renders and paints this. The total is wrong for a moment.",
            "effect: setTotal(35)* :: Only after painting does the effect run and correct it.",
            "render_2: items_35_worth total_35+ :: A second render repairs the first.",
            "renders: 2! | wrong_pictures: 1! :: !!Two states for one fact must be kept in sync, and for a moment they are not.",
        ]],
        derived: ["Total calculated", [
            "items: 10 20 | total: calculated~ :: One state. The total does not exist as a state.",
            "items: 10 20 5* :: Click. The items change.",
            "render_1: items* reduce()* total=35+ :: While rendering, the total is calculated from the new items.",
            "effect: none~ :: There is nothing to synchronise.",
            "renders: 1+ | wrong_pictures: 0+ :: !!What can be calculated cannot be out of date.",
        ]],
    }, "now|right|wrong|out of date");

    flow("rs-controlled", "Who remembers the text?", "", "", {
        controlled: ["Controlled", [
            "u i+ s+ i=\"\" s=name_=_\"\" :: React state is the only memory.",
            "u* u>i* i* s i=key_A s=name_=_\"\" :: The user presses A.",
            "i* i>s* s* i=onChange s=setName(\"A\") u :: The input reports it, and your handler sets the state.",
            "s+ s>i* i* s=name_=_\"A\" i=value_=_\"A\" u :: React renders, and the input shows the state.",
            "s* s=limit_or_check i u :: In between you can format, limit or check. That is the power of this way.",
            "i! s i=no_onChange s=name_=_\"\" u* u>i* :: Without `onChange` the state stays \"\", so the input refuses every key.",
            "u+ i+ s+ :: !!Controlled: the input shows the state and nothing else. You get every key, and pay with a render per key.",
        ], "u:User@0,0.6 i:Input@1.5,0.6 s:State@3,0.6", "u>i i>s s>i"],
        uncontrolled: ["Uncontrolled", [
            "u i+ f~ i>f~ i=\"\" :: The browser keeps the text itself.",
            "u* u>i* i* f~ i>f~ i=\"A\" :: The user types. No React code runs.",
            "u* u>i* i* f~ i>f~ i=\"Ann\" :: Three keys, zero renders.",
            "u* i+ f* i>f~ i=\"Ann\" f=submit :: The user presses Save.",
            "i* i>f* f* f={_name:_\"Ann\"_} u :: Now `FormData` collects the values of all inputs with a `name`.",
            "f+ i+ u+ f=sent :: !!Uncontrolled: read the letter when it is handed in. Less code, but no feedback while typing.",
        ], "u:User@0,0.6 i:Input@1.5,0.6 f:FormData@3,0.6", "u>i i>f"],
    }, { px: 180, legend: "active|in order|blocked" });

    bars("q-six-fields", "Renders while typing 40 characters into a form", [
        "Six_useState=40* :: Each key sets one state, and the whole form renders: 40 renders.",
        "Six_useState=40 One_object=40* :: One object needs less code, but still one render per key.",
        "Six_useState=40 One_object=40 FormData=0+ :: With `FormData` the browser keeps the text. No render at all.",
        "One_object=40+ :: Is 40 bad? No. A small form renders in well under a millisecond.",
        "One_object=40 FormData=0 :: Choose by need: live feedback asks for state, a simple Save asks for `FormData`.",
        "One_object=40+ FormData=0+ :: !!The number of renders is not the question. Ask whether the screen must react to each key.",
    ], "counting|fine");

    rows("q-uncontrolled-switch", "Why the warning appears with the first key", [
        "user: {} | user.name: not_set* | input: ? :: The object is empty at first.",
        "user.name: not_set | value: not_set* | input: uncontrolled? :: An undefined `value` means \"no value given\". The browser takes over.",
        "key: A* | setUser: {name:_\"A\"}* | input: uncontrolled :: The user types A, and the state gets a string.",
        "value: \"A\"* | input: controlled! :: Now there is a value. The input changes sides, and React warns.",
        "user.name_??_\"\": \"\"+ | input: controlled+ :: With `?? \"\"` the input gets a string from the first render.",
        "key: A | value: \"A\"+ | input: controlled+ :: It was controlled before and is controlled now. No warning.",
        "start_value: \"\"+ :: !!Decide on one side for the whole life of the input. An empty string is a value, `undefined` is not.",
    ], "now|good|changed sides|unclear");

    rows("rs-ref-vs-state", "The same change in a state and in a ref", [
        "state: 0 | ref: 0 | page: 0 | renders: 1 :: One state and one ref. The page shows the state.",
        "state: 0 | ref: 1* | page: 0 | renders: 1 :: `ref.current = 1`. Stored at once, and nothing else happens.",
        "state: 0 | ref: 2* | page: 0 | renders: 1 :: Again. The ref always holds the newest value.",
        "state: 1* | ref: 2 | page: 0? | renders: 1 :: `setState(1)` stores a value and asks for a render.",
        "state: 1 | ref: 2 | page: 1+ | renders: 2* :: React renders, and the page shows 1.",
        "ref: 3! | page: shows_ref.current? 2! :: What if the page shows a ref? It stays old until something else causes a render.",
        "state: for_the_board+ | ref: for_the_pocket+ :: !!Shown on the screen: state. Only needed by your code: ref.",
    ], "changed|right place|out of date|waiting");

    rows("q-stopwatch", "Where does the timer ID live?", {
        variable: ["let timer", [
            "render_1: timer=empty | interval: none :: The variable is created when the component runs.",
            "render_1: timer=#7* | interval: #7+ :: Start: the ID is stored in the variable of render 1.",
            "tick: setTicks(1)* | interval: #7+ :: The first tick changes the state, so the component runs again.",
            "render_1: gone~ | render_2: timer=empty* | interval: #7+ :: A new run, a new empty variable.",
            "stop: clearInterval(empty)! | interval: #7_still_runs! :: Stop clears nothing. The clock goes on for ever.",
            "interval: #7_still_runs! :: !!Variables inside a component live for one render only.",
        ]],
        ref: ["useRef", [
            "ref: current=null | interval: none :: React keeps the box outside of your function.",
            "ref: current=#7* | interval: #7+ :: Start: the ID goes into the box.",
            "tick: setTicks(1)* | ref: current=#7 :: The tick causes a new render.",
            "render_2: useRef()* | ref: current=#7+ :: `useRef` returns the same box with the same content.",
            "stop: clearInterval(#7)+ | interval: stopped+ :: Stop finds the right ID.",
            "interval: stopped+ :: !!Must survive renders, is never shown: this is the job of a ref.",
        ]],
    }, "now|works|broken");
    flow("rs-effect-life", "The life of an effect with [roomId]", "r:Render@0,0.6 p:Page@1.3,0.6 e:Effect@2.6,0.6 m:music@4.1,0 t:travel@4.1,1.3", "r>p p>e e>m e>t", [
        "r* r=room=music p e m t :: React renders the component with the room \"music\".",
        "r+ r>p* p* r=room=music e m t :: The page is updated first. The user already sees the chat.",
        "p+ p>e* e* e=setup(music) r=room=music r+ m t :: Then the effect runs.",
        "e+ e>m+ m+ m=connected r+ p+ r=room=music t :: The connection to \"music\" is open.",
        "r* r=room=music,_new_text p m+ m=connected e+ e=nothing_to_do t e>m+ :: A render with the same room: the list has not changed, so the effect rests.",
        "r* r=room=travel r>p* p* e m+ m=connected t e>m+ :: Now the room changes.",
        "e* e=cleanup(music) e>m! m! m=disconnected p+ r+ r=room=travel t :: First the **cleanup** with the old value: close \"music\".",
        "e+ e=setup(travel) e>t+ t+ t=connected m~ e>m~ p+ r+ r=room=travel :: Then the setup with the new value: open \"travel\".",
        "r~ p~ r>p~ p>e~ e* e=cleanup(travel) t! t=disconnected e>t! m~ e>m~ :: The component leaves the page: the last cleanup runs.",
        "e+ m~ t~ e>m~ e>t~ r~ p~ r>p~ p>e~ :: !!Setup and cleanup always come in pairs. At any time, exactly one light is on.",
    ], { px: 150, py: 74, legend: "running|connected / done|closed" });

    rows("q-two-rooms", "Moving from music to travel", {
        leaky: ["Without cleanup", [
            "room: music | open: music+ :: The first setup opens a connection.",
            "room: travel* | open: music? :: The room changes, and React looks for a cleanup function.",
            "room: travel | cleanup: none! | open: music! :: There is none. The old connection stays open.",
            "room: travel | open: music! travel+ :: The new setup opens a second one.",
            "room: cooking | open: music! travel! cooking+ :: Every move adds one more. Messages come from everywhere.",
            "open: music! travel! cooking+ :: !!Whatever a setup starts must be stopped by its cleanup.",
        ]],
        clean: ["With cleanup", [
            "room: music | open: music+ :: The first setup opens a connection and returns `disconnect`.",
            "room: travel* | open: music? :: The room changes.",
            "room: travel | cleanup: disconnect(music)* | open: none~ :: React calls the returned function first.",
            "room: travel | open: travel+ :: Then the new setup runs.",
            "room: cooking | open: cooking+ :: However often the user moves, there is only one connection.",
            "open: cooking+ :: !!Undo first, then do. The cleanup belongs to the values of its own setup.",
        ]],
    }, "now|open and wanted|left behind|old one");

    flow("q-effect-loop", "Why does the effect never stop?", "r:Render@0,0.2 e:Effect@1.8,0.2 s:setState@0.9,1.6", "r>e e>s s>r", {
        object: ["Object in the list", [
            "r* e s r=options_=_{_} :: The component renders and creates the object `options`.",
            "r+ r>e* e* s e=first_run :: The effect runs after the first render.",
            "e+ e>s* s* r s=setLog(...) :: It sets a state.",
            "s+ s>r* r* e r=new_{_} :: The state causes a render, and the render creates a **new** object.",
            "r! r>e! e! s e=old_!==_new :: React compares: different object, so run again.",
            "e! e>s! s! s>r! r! r>e! :: And again, and again.",
            "r! e! s! r>e! e>s! s>r! :: !!Same content is not enough. React compares the reference, and that is new each time.",
        ]],
        string: ["String in the list", [
            "r* e s r=room_=_\"music\" :: Now the list contains the string `room`.",
            "r+ r>e* e* s e=first_run :: The effect runs after the first render and creates its object inside.",
            "e+ e>s* s* r s=setLog(...) :: It sets a state.",
            "s+ s>r* r* e r=room_=_\"music\" :: The component renders again.",
            "r+ r>e+ e+ s+ e=same_string :: React compares `\"music\"` with `\"music\"`: equal. The effect rests.",
            "r+ e+ s+ :: !!Strings and numbers are compared by value. The circle is broken.",
        ]],
    }, { legend: "now|calm|loop" });

    flow("rs-hook-recipe", "One hook, two components", "h:useCounter@1.3,0 a:Header@0.3,1.3 b:Sidebar@2.3,1.3 x:state_A@0.3,2.6 y:state_B@2.3,2.6", "h>a h>b a>x b>y", [
        "h* h=the_recipe a b x~ y~ a>x~ b>y~ :: The hook is only code. It holds no data itself.",
        "h>a* a* h+ x* a>x* x=0 b y~ b>y~ :: `Header` calls it and gets its own state.",
        "h>b* b* h+ y* b>y* y=0 a+ x+ x=0 :: `Sidebar` calls it too and gets another one.",
        "a* a=click x* a>x* x=1 b y y=0 h+ :: A click in `Header` changes state A.",
        "a+ x+ x=1 b+ y+ y=0 h+ :: State B is still 0. Two cakes from one recipe.",
        "a+ b+ x+ y+ h* h=code_improved x=1 y=0 :: If you improve the hook, both components profit.",
        "h+ a+ b+ x+ y+ x=1 y=0 :: !!A custom hook shares logic. To share state, call it once and hand the result down.",
    ], { py: 72, legend: "active|ready" });

    rows("q-debounce", "Typing \"react\" with a delay of 300 ms", [
        "key: r* | timer: r_in_300ms? | request: none~ :: The first key starts a timer.",
        "key: r e* | timer: r! re_in_300ms? | request: none~ :: The next key comes after 80 ms. The cleanup cancels the old timer, and a new one starts.",
        "key: r e a* | timer: re! rea_in_300ms? | request: none~ :: Again: cancel and start.",
        "key: r e a c* | timer: rea! reac_in_300ms? | request: none~ :: And again.",
        "key: r e a c t* | timer: reac! react_in_300ms? | request: none~ :: The last key.",
        "key: silence | timer: react_in_300ms? | request: none~ :: Nobody enters the lift any more ...",
        "timer: react+ | request: GET_?q=react* :: ... and after 300 ms the only surviving timer fires.",
        "keys: 5 | cancelled: 4 | requests: 1+ :: !!The cleanup of the effect does the work: each new value cancels the plan of the old one.",
    ], "now|done|cancelled|waiting");

    flow("q-two-carts", "Who owns the cart?", "", "", {
        two: ["useCart() called twice", [
            "h p x y h=shows_0 x=[_] y=[_] :: Each component calls the hook, so there are two carts.",
            "p* p>y* y* y=[_book_] h x h=shows_0 x=[_] :: The user adds a book. `Product` fills **its** cart.",
            "h! h>x x h=shows_0 x=[_] p y+ y=[_book_] :: `Header` looks into the other cart.",
            "h! x! x=[_] y+ y=[_book_] h=shows_0 p :: It is empty, and it will always be empty.",
            "h! x! y+ p :: !!Same recipe, different cakes. Nothing is broken: the state just has two owners.",
        ], "h:Header@0,0 p:Product@2,0 x:Cart_1@0,1.4 y:Cart_2@2,1.4", "h>x p>y"],
        one: ["One owner", [
            "s* s=[_] h p s>h* s>p* :: `Shop` calls the hook once and hands the result to both.",
            "p* p=add(book) h s s=[_] :: The user adds a book.",
            "p* p>s* s* s=[_book_] h :: The function changes the one cart in `Shop`.",
            "s+ s>h* h* h=shows_1 p s=[_book_] :: `Shop` renders and hands down the new cart.",
            "s+ h+ p+ h=shows_1 s=[_book_] :: !!One owner, one truth. For long distances, put it into context or a store.",
        ], "s:Shop@1,0 h:Header@0,1.4 p:Product@2,1.4", "s>h s>p p>s"],
    }, { legend: "active|has the book|looks in the wrong place" });

    flow("rs-context-radio", "Handing down or broadcasting", "", "", {
        props: ["Props through every level", [
            "a* a=theme p s b :: `App` owns the theme. Only `Button` needs it.",
            "a+ a>p* p* p=theme s b :: `Page` takes the prop, but does not use it.",
            "a+ p>s* s* p? s=theme b p=only_carries :: `Sidebar` takes it too, and does not use it either.",
            "s>b* b* b=uses_it s? p? a+ :: At last it reaches `Button`.",
            "p? s? b+ a* a=+_language :: A second value? Change every component on the way again.",
            "a+ p? s? b+ :: !!Two levels are fine. Five levels are a sign to look for another way.",
        ], "a:App@0,0.6 p:Page@1.3,0.6 s:Sidebar@2.6,0.6 b:Button@3.9,0.6", "a>p p>s s>b"],
        context: ["Context", [
            "c* c=\"dark\" p s b h :: The provider sends the theme.",
            "c+ b* c>b* b=useContext p s h :: `Button` listens and gets the value directly.",
            "c+ h* c>h* h=useContext b+ p s :: `Header` listens too.",
            "p+ s+ p=knows_nothing s=knows_nothing c+ b+ h+ :: The components in between are not involved.",
            "c* c=\"light\" c>b* c>h* b* h* p s :: The value changes: **every** listener renders again.",
            "c+ b+ h+ p+ s+ :: !!A broadcast is perfect for news that everybody needs and that changes rarely.",
        ], "c:ThemeContext@1.5,0 h:Header@0,1.3 p:Page@1.2,1.3 s:Sidebar@2.4,1.3 b:Button@3.6,1.3", "c>h c>b"],
    }, { px: 165, legend: "active|fine|failed|only passes it on" });

    rows("q-context-split", "Three clicks on the counter", {
        one: ["One big context", [
            "value: {name,_count:0} | listeners: UserName Counter | renders_of_UserName: 1 :: Both listen to the same station.",
            "value: {name,_count:1}* | listeners: UserName Counter :: Click. The value is a new object.",
            "value: {name,_count:1} | listeners: UserName! Counter+ | renders_of_UserName: 2! :: Every listener is informed, even though the name is the same.",
            "value: {name,_count:3} | listeners: UserName! Counter+ | renders_of_UserName: 4! :: After three clicks: four renders for a name that never changed.",
            "renders_of_UserName: 4! :: !!Context has no filter. A new value wakes up everybody who reads it.",
        ]],
        two: ["Two contexts", [
            "UserContext: Ann | CountContext: 0 | renders_of_UserName: 1 :: Two stations.",
            "UserContext: Ann | CountContext: 1* :: Click. Only the second station has news.",
            "UserContext: Ann+ | CountContext: 1 | listeners: Counter+ | renders_of_UserName: 1+ :: `UserName` does not listen there, so it sleeps on.",
            "UserContext: Ann+ | CountContext: 3 | renders_of_UserName: 1+ :: After three clicks it still has one render.",
            "renders_of_UserName: 1+ :: !!Split values by how often they change.",
        ]],
    }, "changed|needed|wasted");

    rows("q-quiz-reducer", "Events run through the reducer", [
        "state: running index_0 score_0 | event: - :: The start state.",
        "event: answered_(right)* | state: running index_0 score_1+ :: The first event. The reducer returns a new state with one point more.",
        "event: next* | state: running index_1+ score_1 :: The next question.",
        "event: answered_(wrong)* | state: running index_1 score_1 :: A wrong answer: no point.",
        "event: finished* | state: finished+ index_1 score_1 :: The quiz ends.",
        "event: answered_(right)! | state: finished index_1 score_1+ :: Too late! The first line of the reducer returns the old state.",
        "state: finished+ score_1+ :: !!Events in, state out. The rule stands in one place, and you can test it without a browser.",
    ], "event|new state|ignored");

    flow("rs-router", "The URL decides what is in the middle", "u:URL@0,0.8 r:Router@1.3,0.8 l:Layout@2.7,0.8 h:Home@4.2,0 p:Product@4.2,0.85 n:NotFound@4.2,1.7", "u>r r>l l>h l>p l>n", [
        "u* u=/ r l h p n :: The user opens the start page.",
        "u+ u>r* r* u=/ r=matches_\"/\" l h p n :: The router searches its list for a route that fits.",
        "r+ r>l* l* u=/ l=menu_+_Outlet h p n u+ :: The parent route draws the layout.",
        "l+ l>h+ h+ u=/ h=in_the_Outlet u+ r+ p n :: The child fills the `<Outlet />`.",
        "u* u=/products/7 l+ h p n r :: Click on `<Link to=\"/products/7\">`. The URL changes without a reload.",
        "u+ u>r* r* r=:id_=_\"7\" u=/products/7 l+ h p n :: Match: `products/:id`.",
        "r+ u+ l+ l=stays h~ l>h~ l>p+ p+ p=id_\"7\" u=/products/7 n :: The layout stays, with its state. Only the middle is exchanged.",
        "u* u=/xyz u>r* r* r=nothing_fits l>n+ n+ l+ h~ p~ l>h~ l>p~ :: An unknown address ends at `*`.",
        "u+ r+ l+ h+ p+ n+ :: !!The URL is state too: the part of the state that the user can share, save and go back to.",
    ], { px: 150, py: 74, legend: "active|shown" });

    flow("q-doorman", "One doorman for all protected pages", "u:Visitor@0,0.8 d:RequireUser@1.5,0.8 o:/orders@3.2,0.1 l:/login@3.2,1.5", "u>d d>o d>l l>o", [
        "u* u=wants_/orders d o l :: A visitor opens `/orders` without being logged in.",
        "u+ u>d* d* d=session? o l u=wants_/orders :: The route around it asks for a session.",
        "d! d>l* l* o l=from:_/orders d=no_session :: None. Redirect to `/login`, and remember where the visitor wanted to go.",
        "l* l=logs_in d o :: The visitor logs in.",
        "l+ l>o* o* d l=navigate(from) :: Back to the remembered page.",
        "l>o~ d>o+ d+ o+ d=session_=_Ann l :: The doorman checks again and opens the door.",
        "d+ o+ d=session_=_Ann l :: More protected pages? Put them inside the same parent route.",
        "d+ o+ l+ :: !!One check, many pages. But it is only a convenience: real protection happens on the server.",
    ], { legend: "active|allowed|stopped" });

    rows("q-route-key", "From product 7 to product 8", {
        plain: ["Without key", [
            "url: /products/7 | place: <Product> | state: amount_5 :: The user chose 5 pieces.",
            "url: /products/8* | place: <Product> | state: amount_5 :: Click on another product.",
            "compare: same_component?+ same_place?+ :: React compares old and new: `<Product>` in the same place.",
            "url: /products/8 | prop: id_=_8+ | state: amount_5! :: So it is the \"same\" component with a new prop. The state is kept.",
            "url: /products/8 | state: amount_5! :: !!React keeps state by position in the tree, not by meaning.",
        ]],
        keyed: ["With key={id}", [
            "url: /products/7 | place: <Product_key=7> | state: amount_5 :: The user chose 5 pieces.",
            "url: /products/8* | place: <Product_key=8>* :: Click on another product. The name tag is different.",
            "compare: same_component?+ same_key?! :: Same component, but another key.",
            "old: key_7,_removed~ | new: key_8+ amount_1+ :: React removes the old one and builds a new one.",
            "url: /products/8 | state: amount_1+ :: !!A key means: \"this is another thing, start fresh\".",
        ]],
    }, "changed|as expected|wrong");

    seq("rs-query-cache", "Two components, one cache", "Header|Profile|Cache|Server", [
        "0>2 [\"user\"]? :: `Header` asks for the key `[\"user\"]`.",
        "2>3 GET /user :: The cache has nothing yet, so it asks the server.",
        "1>2 [\"user\"]? :: `Profile` asks for the same key while the request is running. No second request.",
        "3>2 Ann :: The answer arrives and is stored under the key.",
        "2>0 Ann :: Both components get it ...",
        "2>1 Ann :: ... at the same time.",
        "0>2 [\"user\"]? (later) :: Later `Header` appears again.",
        "2>0 Ann, at once :: The cache answers immediately with what it has.",
        "2>3 GET /user (background) :: The data may be old, so the cache checks quietly.",
        "3>2 Ann B. :: !!Show what you have, check in the background, update if needed. The user almost never waits.",
    ], { gap: 200 });

    seq("q-invalidate", "Adding a todo", "Screen|Cache|Server", [
        "1>0 [read] :: The list comes from the cache.",
        "0>2 POST \"buy milk\" :: The mutation goes directly to the server.",
        "2>0 201 Created :: The server has two todos now. The cache still has one!",
        "@1 still [read] :: Without help, the screen would stay old.",
        "0>1 invalidate [\"todos\"] :: `onSuccess` tells the cache: this key is out of date.",
        "1>2 GET /todos :: The list is visible, so it is loaded at once.",
        "2>1 [read, buy milk] :: The server is the source of truth.",
        "1>0 [read, buy milk] :: !!Change on the server, mark as old, load again. You never edit the list by hand.",
    ], { gap: 250 });

    rows("q-query-key", "Changing the category", {
        short: ["key: [\"products\"]", [
            "category: books | key: products | cache: products=books :: The first category is loaded and stored under \"products\".",
            "category: pens* | key: products | cache: products=books :: The user changes the filter.",
            "category: pens | key: products! | cache: products=books! :: The key is the same, so the cache says: \"I have that already\".",
            "page: books! :: The page shows books although pens are selected.",
            "key: products! :: !!An incomplete name leads to the wrong data.",
        ]],
        full: ["key: [\"products\", { category }]", [
            "category: books | key: products/books | cache: books+ :: The key contains the category.",
            "category: pens* | key: products/pens* | cache: books+ pens? :: A new key, so a new entry and a new request.",
            "category: pens | cache: books+ pens+ | requests: 2 :: Both lists are in the cache.",
            "category: books* | key: products/books+ | cache: books+ pens+ | requests: 2+ :: Back to books: found in the cache, no request.",
            "key: complete+ :: !!Whatever the function uses belongs in the key. Then caching and reloading happen by themselves.",
        ]],
    }, "changed|right|wrong|loading");

    flow("rs-basic-map", "Where does this value go?", "q:New_value@0,1.2 c:Calculate_it@2,0 s:useQuery@2,0.8 u:URL@2,1.6 o:useState@2,2.4", "q>c q>s q>u q>o", [
        "q* c s u o :: A new value appears in your design. Ask four questions.",
        "q>c* c* c=total,_filtered_list q+ s u o :: Can I calculate it? Then it is not state at all.",
        "q>s* s* s=products,_user q+ c~ u o q>c~ :: Does it belong to the server? Into the query cache.",
        "q>u* u* u=search,_page,_tab q+ c~ s~ o q>c~ q>s~ :: Should it survive a reload or be in a link? Into the URL.",
        "q>o* o* o=open_menu,_draft q+ c~ s~ u~ q>c~ q>s~ q>u~ :: Everything else is `useState`, in the closest common parent.",
        "q+ c+ s+ u+ o+ q>c+ q>s+ q>u+ q>o+ :: Many values, rarely changing, needed everywhere? Offer them through context.",
        "q+ c+ s+ u+ o+ :: !!Ask in this order. After the first three questions, surprisingly little `useState` is left.",
    ], { py: 62, legend: "question|decided" });
    flow("rs-reconcile", "Comparing old fibers with new elements", "d:div@1.5,0 h:h1@0.4,1.1 u:ul@1.6,1.1 b:button@2.8,1.1 x:li_a@1,2.2 y:li_b@2.1,2.2", "d>h d>u d>b u>x u>y", [
        "d h u b x y :: The fiber tree that is on the screen. Now a new element tree arrives.",
        "d* h u b x y d=div_=_div :: Start at the top. Same type: keep the element and compare its props.",
        "d+ d>h* h* u b x y h=text_changed :: `h1` is `h1`: keep it and note \"change the text\".",
        "d+ h? h=update_text d>u* u* b x y u=same :: `ul` is `ul`: keep it and look at the children.",
        "d+ h? u+ u>x* x* u>y* y* b x=key_a_found y=key_b_missing :: Children are matched by key. `a` is there, `b` is not.",
        "d+ h? u+ x+ y! y=remove b h=update_text :: Note \"remove li b\".",
        "d+ h? u+ x+ y! d>b* b* b=button_->_a h=update_text y=remove :: Here a `button` became an `a`. Another type!",
        "d+ h? u+ x+ y! b! b=rebuild h=update_text y=remove :: No further comparison: remove the button with everything in it, and build the link.",
        "d+ h+ u+ x+ y~ u>y~ b+ b=a :: Commit: three small changes to the page. The rest is untouched.",
        "d+ h+ u+ x+ y~ u>y~ b+ :: !!Two rules make this fast: another type means rebuild, and in lists the key decides.",
    ], { py: 74, legend: "comparing|kept|removed / rebuilt|to update" });

    rows("q-diff-four", "Four changes, four decisions", [
        "A: <b>1</b> <b>2</b>* | React: same_type+ update_the_text :: Same place, same type. Only the text is new.",
        "B: <b>1</b> <i>1</i>* | React: other_type! rebuild! :: The text is equal, but `b` is not `i`. Everything below is rebuilt.",
        "C: [A,_B] [B]* | position_0: A_->_B! | position_1: B_->_nothing! :: No keys, so position counts. At position 0 the type changed ...",
        "C: [A,_B] [B] | React: replace_A_by_B! remove_old_B! :: ... so React builds a **new** B and removes the old one. Its state is lost.",
        "D: [A_a,_B_b] [B_b]* | key_b: found+ :: With keys: `b` is found, no matter where it is now.",
        "D: [A_a,_B_b] [B_b] | React: keep_B+ remove_A :: B keeps its state.",
        "rule: type_first key_or_position_second :: !!Same type and same key (or position): keep. Everything else: rebuild.",
    ], "looking|kept|rebuilt");

    rows("q-inner-component", "Typing into a component that is defined inside", [
        "render_1: Field_#1 | page: input_A focus:_yes+ :: `Page` runs and creates the function `Field`. Call it number 1.",
        "key: h* | state: \"h\" :: The first letter changes the state.",
        "render_2: Field_#2* | page: input_A :: `Page` runs again and creates a **new** function: number 2.",
        "compare: Field_#1_===_Field_#2? no! :: For React these are two different types.",
        "page: input_A! input_B* | focus: lost! :: So it removes input A and builds input B. B has never been clicked.",
        "key: e l l o | goes_to: nowhere! :: The next letters go nowhere.",
        "fix: Field_at_the_top_of_the_file+ | render_2: same_Field+ | focus: stays+ :: One function for the whole life of the file, one type, one input.",
        "rule: never_define_a_component_in_a_component :: !!A component is a type. Create types once, not once per render.",
    ], "now|good|lost");

    flow("q-stable-shape", "Changing the structure or changing a prop", "", "", {
        structure: ["Structure changes", [
            "r p r>p d~ q~ r>d~ d>q~ :: Small view: `Player` hangs directly below the root.",
            "r* p! r>p! d~ q~ r>d~ d>q~ r=wide_=_true :: Now the code returns a `div`. At this place there was a `Player`.",
            "r+ p~ r>p~ d* r>d* q* d>q* q=new_video :: Another type: the old player goes, and a new one is built inside the `div`.",
            "r+ d+ q! r>d d>q p~ r>p~ q=starts_at_0:00 :: The video starts from the beginning.",
            "r d+ q! p~ r>p~ :: !!A different parent means a different place, and a different place means new state.",
        ], "r:root@1,0 p:Player@0,1.2 d:div@2,1.2 q:Player@2,2.4", "r>p r>d d>q"],
        prop: ["Only a prop changes", [
            "r r>d d d>q q d=small q=playing_4:20 :: The `div` is always there.",
            "r* r>d* d* d>q q d=small_->_wide q=playing_4:20 :: Same type in the same place: only the class changes.",
            "r+ r>d+ d+ d>q* q* d=wide q=same_component? :: `Player` still has the same parent.",
            "r+ d+ q+ r>d+ d>q+ d=wide q=playing_4:21 :: The video plays on.",
            "r+ d+ q+ q=playing :: !!Keep the shape of the tree and change the props.",
        ], "r:root@1,0 d:div@1,1.2 q:Player@1,2.4", "r>d d>q"],
    }, { py: 66, legend: "now|kept|rebuilt" });

    rows("rs-two-phases", "One update from click to pixels", [
        "event: click* setState | render: - | commit: - | screen: 1 :: The click calls `setN(2)`.",
        "event: click | schedule: lane_=_urgent* | screen: 1 :: React notes the update and its priority.",
        "render: Parent()* | screen: 1 :: **Render phase.** React calls the components from top to bottom.",
        "render: Parent() Child()* | changes: text_1_->_2? | screen: 1 :: It collects the differences. The page is still untouched, so everything can be thrown away.",
        "render: finished+ | commit: change_the_page* | screen: 1 :: **Commit phase.** No more interruptions.",
        "commit: change_the_page+ useLayoutEffect* | screen: 1 :: The page is changed, but the browser has not painted yet. This is the moment to measure.",
        "commit: change_the_page+ useLayoutEffect+ paint* | screen: 2+ :: The browser paints. The user sees 2.",
        "after: useEffect* | screen: 2+ :: Now the normal effects run, without delaying anything.",
        "order: render page layout_effect paint effect :: !!Render calculates and can be repeated. Commit changes and happens once.",
    ], "now|done|failed|planned");

    flow("q-who-renders", "Who renders after a click?", "", "", {
        inside: ["Heavy is created inside", [
            "p c h p=n_=_0 :: `Parent` owns the state and writes `<Heavy />` in its own JSX.",
            "p* p=n_=_1 c h :: Click: `Parent` renders.",
            "p+ p>c* c* h c=shows_1 :: The button gets a new text.",
            "p+ c+ p>h! h! h=new_element :: `Parent` also created a **new** `<Heavy />` element, so `Heavy` runs too.",
            "p+ c+ h! h=4_calls :: Every click costs one heavy render.",
            "p+ c+ h! :: !!When a component renders, everything it creates renders with it.",
        ], "p:Parent@1,0 c:button@0,1.3 h:Heavy@2,1.3", "p>c p>h"],
        outside: ["Heavy comes in as children", [
            "a p c h a=creates_<Heavy/> :: `App` creates the heavy element once and passes it on.",
            "a p* p=n_=_1 c h :: Click: only `Counter` renders.",
            "a p+ p>c* c* h c=shows_1 :: The button gets a new text.",
            "a p+ c+ p>h+ h+ h=same_object :: `children` is the **same object** as before. React skips it.",
            "a+ p+ c+ h+ h=1_call :: `Heavy` has run once in total.",
            "a+ p+ c+ h+ :: !!Pass heavy parts in from outside. No memo needed.",
        ], "a:App@1,0 p:Counter@1,1 c:button@0,2.2 h:Heavy@2,2.2", "a>p p>c p>h"],
    }, { py: 66, legend: "runs|fine|wasted" });

    rows("q-tooltip-jump", "Where does the browser paint?", {
        effect: ["useEffect", [
            "1: render_top=0* :: The position is not known yet, so the first render uses 0.",
            "1: render_top=0 2: commit | page: top_0 :: The page is changed.",
            "2: commit 3: paint* | user_sees: wrong_place! :: The browser paints. The tooltip is in the wrong place.",
            "4: useEffect:_measure_=_40* | user_sees: wrong_place! :: Only now is it measured.",
            "5: render_top=40 commit paint* | user_sees: right_place+ :: A second picture. The user has seen a jump.",
            "pictures: 2! :: !!`useEffect` runs after painting. For measuring, this is too late.",
        ]],
        layout: ["useLayoutEffect", [
            "1: render_top=0* :: The same start.",
            "2: commit | page: top_0 :: The page is changed, but not painted.",
            "3: useLayoutEffect:_measure_=_40* | user_sees: nothing_new :: The effect runs before the paint and sets the state.",
            "4: render_top=40 commit* | user_sees: nothing_new :: React renders again at once.",
            "5: paint* | user_sees: right_place+ :: Now the browser paints for the first time.",
            "pictures: 1+ :: !!`useLayoutEffect` corrects the page before anybody looks. Use it only for that, because it delays the paint.",
        ]],
    }, "now|right|wrong");

    rows("q-lanes", "Four updates, three lanes", [
        "sync: empty~ | transition: empty~ | idle: empty~ | done: - :: Each update gets a lane, depending on where it came from.",
        "sync: empty~ | transition: filter_rows* | idle: empty~ :: `startTransition` puts the filter into the transition lane.",
        "sync: letter* | transition: filter_rows | idle: empty~ :: A key press: the sync lane.",
        "sync: letter open_menu* | transition: filter_rows | idle: hidden_tab* :: A click and the preparation of hidden content.",
        "sync: letter* open_menu* | transition: filter_rows? | idle: hidden_tab? :: React takes the most urgent lane and renders **all** its updates together.",
        "transition: filter_rows* | idle: hidden_tab? | done: letter+ open_menu+ :: Then the transition, in small slices.",
        "sync: new_letter* | transition: filter_rows? | done: letter+ open_menu+ :: A new letter arrives: the transition is interrupted.",
        "idle: hidden_tab* | done: letter+ open_menu+ new_letter+ filter_rows+ :: At the end, the work nobody is waiting for.",
        "rule: urgent_first together_per_lane :: !!A lane says how long the user is willing to wait.",
    ], "now|done|interrupted|waiting");

    rows("rs-hook-list", "The hook list of a component", [
        "code: useState(\"Ann\") useState(30) useEffect | list: empty~ | cursor: 0 :: First render. React sets the cursor to 0.",
        "code: useState(\"Ann\")* | list: 0:Ann* | cursor: 0 :: The first call creates entry 0.",
        "code: useState(30)* | list: 0:Ann 1:30* | cursor: 1 :: The second call creates entry 1.",
        "code: useEffect* | list: 0:Ann 1:30 2:effect* | cursor: 2 :: The third call creates entry 2.",
        "event: setAge(31)* | list: 0:Ann 1:31* 2:effect :: A click. The setter knows its entry and changes it.",
        "code: useState(\"Ann\")* | list: 0:Ann* 1:31 2:effect | cursor: 0 :: Second render: the cursor is back at 0. The start value \"Ann\" is ignored.",
        "code: useState(30)* | list: 0:Ann 1:31* 2:effect | cursor: 1 :: The second call reads entry 1: 31.",
        "code: useEffect* | list: 0:Ann 1:31 2:effect* | cursor: 2 :: The effect compares its own list with the old one.",
        "list: 0:Ann+ 1:31+ 2:effect+ :: !!No names, only order. That is the whole reason for the rules of hooks.",
    ], "now|stable");

    rows("q-hook-in-if", "A hook inside an if", [
        "loggedIn: yes | calls: name age | list: 0:Ann+ 1:30+ :: First render: two calls, two entries.",
        "loggedIn: no* | calls: name~ age | list: 0:Ann 1:30 :: Second render: the first call is skipped.",
        "calls: age* | cursor: 0* | list: 0:Ann 1:30 :: `age` is now the **first** call, so it gets entry 0.",
        "age: \"Ann\"! | list: 0:Ann! 1:30 :: And entry 0 is \"Ann\".",
        "screen: guest_is_Ann! :: The mini version shows nonsense. Real React stops with an error.",
        "fix: call_all_hooks+ then_if+ :: Call every hook on every render, and use the condition afterwards.",
        "rule: same_hooks same_order every_render :: !!The order is the address. Skipping one call moves all the others.",
    ], "now|right|wrong");

    rows("q-mini-memo", "useMemo looks into its entry", [
        "call: Report(items,_A) | entry: empty~ :: First render: the entry is empty.",
        "entry: value_6* deps_[items]* | work: calculated* :: Calculate, and store the value together with its list.",
        "call: Report(items,_B)* | entry: value_6 deps_[items] :: Second render with another title.",
        "compare: items_===_items+ | work: none+ | result: 6 :: The same array: return the stored value.",
        "call: Report([4,_5],_B)* | entry: value_6 deps_[items] :: Now a new array comes in.",
        "compare: [4,5]_===_items? no! | work: calculated* | entry: value_9* :: Different reference: calculate again and overwrite the entry.",
        "memory: one_value_only :: !!`useMemo` remembers only the last result. It saves work when the inputs stay the same between two renders.",
    ], "now|saved|different|empty");

    rows("rs-identity", "Ann stands up, Bob sits down", {
        same: ["Same place, no key", [
            "place_1: Score_Ann state:_7 :: Ann has scored 7 points.",
            "place_1: Score_Bob* state:_7? :: Now it is Bob's turn. The JSX returns `<Score name=\"Bob\" />` at the same place.",
            "compare: type_Score_=_Score+ key_none_=_none+ :: Same type, same place, no key: React keeps the component.",
            "place_1: Score_Bob state:_7! :: Bob starts with Ann's 7 points.",
            "rule: state_belongs_to_the_seat :: !!React does not read names. It remembers the place.",
        ]],
        key: ["Same place, with key", [
            "place_1: Score_key=ann state:_7 :: The same start, but with a name tag.",
            "place_1: Score_key=bob* :: Bob's turn: the key is different.",
            "compare: type_Score_=_Score+ key_ann_=_bob! :: Another key: another component.",
            "removed: ann_7~ | place_1: Score_key=bob state:_0+ :: Ann's state is gone, and Bob starts at 0.",
            "rule: key_=_identity+ :: !!A new key is the cleanest reset there is.",
        ]],
        two: ["Two places", [
            "place_1: Score_Ann state:_7 | place_2: false~ :: `{isAnn && ...}{!isAnn && ...}` has two places.",
            "place_1: false* | place_2: Score_Bob* :: Bob's turn: place 1 becomes empty, and place 2 is filled.",
            "place_1: removed~ | place_2: Score_Bob state:_0+ :: Bob is new at his place, so he starts at 0.",
            "place_1: Score_Ann* state:_0! | place_2: false :: Back to Ann: her 7 points are gone too.",
            "rule: removed_=_forgotten :: !!`false` keeps the place free, but it does not keep the state.",
        ]],
    }, "changed|as expected|surprise / different|open question");

    rows("q-edit-form", "From customer Ann to customer Bob", {
        effect: ["Copy in an effect", [
            "prop: Ann | state: Ann+ | screen: Ann+ :: The form shows Ann.",
            "prop: Bob* | state: Ann! | screen: ? :: A new prop. `useState(customer.name)` ignores it.",
            "prop: Bob | state: Ann! | screen: Ann! :: The first render shows Bob's form with Ann's name.",
            "effect: setName(Bob)* | screen: Ann! :: After painting, the effect repairs it.",
            "prop: Bob | state: Bob+ | screen: Bob+ :: The second render is right.",
            "forgot: e-mail? phone? :: !!Two renders, one wrong picture, and one more line for each new field.",
        ]],
        key: ["key={customer.id}", [
            "prop: Ann | state: Ann+ | screen: Ann+ | key: 1 :: The form shows Ann.",
            "prop: Bob* | key: 2* :: A new customer, a new key.",
            "old_form: removed~ | new_form: useState(Bob)* :: React builds a new form, and `useState` runs with the new start value.",
            "prop: Bob | state: Bob+ | screen: Bob+ :: The very first render is right, for all fields.",
            "code: one_word+ :: !!Do not synchronise. Say that it is another form.",
        ]],
    }, "now|right|wrong|open");

    rows("q-keep-draft", "The text \"draft\" when the panel closes", [
        "open: panel text:_draft+ | closed: ? :: The user has typed something and closes the panel.",
        "{open_&&_<Panel/>}: removed! | text: lost! :: Way 0: the component leaves the tree, and the text goes with it.",
        "lift: text_in_the_parent* | panel: removed~ | text: kept+ :: Way 1: the parent owns the text. Good when others need it too.",
        "Activity: panel_hidden* | text: kept+ | effects: paused :: Way 2: the panel stays, but out of view. Good when there is a lot of state, or state you cannot reach.",
        "store_/_URL: text_outside_React* | text: kept+ | reload: survives+ :: Way 3: outside of the tree. It can even survive a reload.",
        "question: who_else_needs_it? :: Nobody: Activity. The parent: lift. Everybody, or tomorrow: store.",
        "answer: three_good_ways+ :: !!State dies with its place in the tree. Move the state, or keep the place.",
    ], "now|kept|lost|question");

    seq("rs-race", "Two answers overtake each other", "User|Effect|Server", [
        "0>1 types \"re\" :: The first effect run starts.",
        "1>2 search re :: The request is on its way. This one will be slow.",
        "0>1 types \"react\" :: The user goes on typing. The cleanup of the first run is called ...",
        "@1 cleanup: ignore = true :: ... and marks the **first** run as out of date.",
        "1>2 search react :: The second request starts.",
        "2>1 results for react :: It is faster. Its own flag is still `false`, so the results are shown.",
        "1>0 shows \"react\" :: The page is right.",
        "2>1 results for re (late) :: Now the slow answer arrives.",
        "@1 ignore is true: thrown away :: !!Answers do not arrive in the order of the questions. Every run needs a way to be cancelled.",
    ], { gap: 260 });

    rows("q-ignore-flag", "Slow answer for \"re\", fast answer for \"react\"", {
        none: ["Without protection", [
            "run_1: re 40_ms? | screen: empty :: The first request starts.",
            "run_1: re 40_ms? | run_2: react 10_ms? | screen: empty :: The second request starts.",
            "run_1: re? | run_2: react_arrived+ | screen: react+ :: The fast one arrives. Everything looks good.",
            "run_1: re_arrived! | screen: re! :: The slow one arrives and overwrites it.",
            "input: react | screen: re! :: !!The last answer wins, not the last question.",
        ]],
        flag: ["ignore flag", [
            "run_1: re ignore=false? | screen: empty :: Each run has its own variable.",
            "run_1: re ignore=true* | run_2: react ignore=false? :: The cleanup of run 1 sets **its** flag.",
            "run_2: react_arrived+ | screen: react+ :: Run 2 may show its result.",
            "run_1: re_arrived ignored~ | screen: react+ :: Run 1 sees its flag and does nothing.",
            "server: 2_searches :: !!Right on the screen, but the server has worked twice.",
        ]],
        abort: ["AbortController", [
            "run_1: re signal? | screen: empty :: The request gets a signal.",
            "run_1: abort()* | run_2: react? :: The cleanup cancels the request itself.",
            "run_1: AbortError~ | run_2: react? :: The promise fails with an `AbortError`, which we ignore on purpose.",
            "run_2: react_arrived+ | screen: react+ :: Only one answer ever arrives.",
            "network: freed+ :: !!Right on the screen, and no wasted download.",
        ]],
    }, "now|right|wrong|under way");

    rows("q-stale-interval", "An interval with an empty list", {
        stale: ["setCount(count + 1)", [
            "render_1: count=0+ | interval: holds_photo_1* :: The effect runs once. Its function remembers `count = 0`.",
            "tick_1: set_to_0+1* | state: 1+ :: The first second: 1. Looks right.",
            "render_2: count=1 | interval: still_photo_1! :: The list is empty, so there is no new effect. The old function stays.",
            "tick_2: set_to_0+1! | state: 1! :: The second second: again 0 + 1.",
            "tick_3: set_to_0+1! | state: 1! :: And so on, for ever.",
            "screen: 1! :: !!An old function sees old values. This is called a stale closure.",
        ]],
        fresh: ["setCount(c => c + 1)", [
            "interval: c_=>_c_+_1+ | state: 0 :: The function no longer needs the photo.",
            "tick_1: 0_->_1* | state: 1+ :: React hands in the current value.",
            "tick_2: 1_->_2* | state: 2+ :: And again.",
            "tick_3: 2_->_3* | state: 3+ :: And again.",
            "screen: 3+ :: !!Describe the step, and old photos do not matter.",
        ]],
    }, "now|right|stuck");

    rows("q-page-view", "Which value starts the effect?", [
        "list: url cart.length | log: 0 :: Both values are in the list, so both start the effect.",
        "url: /books* | cart: 0 | log: visit_/books+ :: The visit is logged. Correct.",
        "url: /books | cart: 1* | log: visit_/books visit_/books! :: The user adds an item, and it counts as a visit.",
        "roles: url_=_reason* cart_=_extra_information? :: Two values with two roles.",
        "list: url+ | effect_event: reads_cart+ :: `url` stays in the list. The cart is read in the effect event.",
        "url: /books | cart: 2* | log: visit_/books+ :: Adding items does nothing any more.",
        "url: /checkout* | cart: 2 | log: visit_/books visit_/checkout_(2)+ :: A new page: one log, with the newest cart size.",
        "rule: reason_->_list information_->_event :: !!Ask for each value: should a change of this start everything again?",
    ], "changed|right|wrong|extra");

    rows("rs-memo", "Three rows, one click in the parent", [
        "parent: n=0 | rows: plain with_function with_stable_function :: Three `memo` rows. The first render draws them all.",
        "parent: n=1* | rows: plain? with_function? with_stable_function? :: A click: the parent renders, and `memo` checks each row.",
        "plain: name_===_name+ | result: skip+ :: Only a string. Equal, so the render is skipped.",
        "with_function: onPick_===_onPick? no! | result: render! :: `() => {}` is a new function each time. `memo` cannot help.",
        "with_stable_function: onPick_===_onPick+ | result: skip+ :: `useCallback` has returned the same function.",
        "compiler: does_this_for_every_value+ :: The React Compiler keeps functions, objects and even pieces of JSX stable.",
        "before_memo: move_state_down pass_children :: But first check whether the structure can solve it.",
        "rule: memo_needs_stable_props :: !!`memo` compares references. One new object per render makes it useless.",
    ], "now|skipped|rendered|checking");

    grid("q-memo-props", "What memo compares", [
        "prop,last render,this render,equal?; user,object #1,object #1,?; style,object #2,object #7,?; onOpen,function #3,function #8,? :: `memo` has the props of the last render and of this one.",
        "prop,last render,this render,equal?; user,object #1*,object #1*,yes+; style,object #2,object #7,?; onOpen,function #3,function #8,? :: `user` comes from the state: the same object.",
        "prop,last render,this render,equal?; user,object #1,object #1,yes+; style,object #2*,object #7*,NO!; onOpen,function #3,function #8,? :: `{ color: \"red\" }` in the JSX creates a new object each time.",
        "prop,last render,this render,equal?; user,object #1,object #1,yes+; style,object #2,object #7,NO!; onOpen,function #3*,function #8*,NO! :: The same for the arrow function.",
        "prop,last render,this render,equal?; user,object #1,object #1,yes+; style,constant,constant,yes+; onOpen,function #3,function #8,NO! :: Fix 1: move the constant out of the component.",
        "prop,last render,this render,equal?; user,object #1,object #1,yes+; style,constant,constant,yes+; onOpen,stable,stable,yes+ :: Fix 2: `useCallback`, or let the compiler do it.",
        "prop,last render,this render,equal?; all,stable,stable,yes+ :: !!One unequal prop is enough to render. Check them one by one.",
    ], "comparing|equal|different");

    rows("q-compiler", "Two ticks of the clock", {
        without: ["Without compiler", [
            "tick: 0 | App: render | visible: new_array | List: render :: The first render draws everything.",
            "tick: 1* | App: render* | visible: new_array! | List: render! :: The clock ticks. `App` runs, `filter` creates a new array, and `List` renders.",
            "tick: 2* | App: render* | visible: new_array! | List: render! :: The next tick: the same again.",
            "useful_work: 0! :: The list has not changed at all.",
            "List_renders: 3! :: !!Normal React: the parent renders, so everything below renders.",
        ]],
        with: ["With compiler", [
            "tick: 0 | App: render | visible: stored* | List: stored* :: The first render draws everything and stores the pieces with their inputs.",
            "tick: 1* | App: render* | all_changed?: no+ :: The clock ticks. `App` runs. Has `all` changed? No.",
            "tick: 1 | visible: from_store+ | List: from_store+ :: So `visible` comes from the store, and so does the finished `<List>` element.",
            "tick: 2* | visible: from_store+ | List: from_store+ :: The next tick: the same.",
            "List_renders: 1+ :: !!The same source code. The build has added what you would have written by hand.",
        ]],
    }, "now|reused|wasted");

    rows("rs-concurrent", "Typing \"ab\" above a slow list", {
        blocking: ["Normal update", [
            "input: a* | list: old | main_thread: free :: The user types a.",
            "input: a? | list: rendering_a* | main_thread: blocked_300_ms! :: One update for input and list. Everything waits for the slow list.",
            "input: b_waits! | list: rendering_a* | main_thread: blocked! :: The user types b. Nothing happens.",
            "input: a+ | list: a+ | main_thread: free :: After 300 ms the letter a appears.",
            "input: b? | list: rendering_b* | main_thread: blocked! :: Then the same again for b.",
            "feeling: stuck! :: !!The slow part decides the speed of the whole update.",
        ]],
        transition: ["Deferred list", [
            "input: a* | list: old | main_thread: free :: The user types a.",
            "input: a+ | list: old? | main_thread: free :: Urgent part first: the letter appears at once, above the old list.",
            "input: a+ | list: rendering_a* | main_thread: 5_ms_slices+ :: In the background React renders the list in small slices.",
            "input: b* | list: rendering_a! | main_thread: 5_ms_slices :: The user types b. React stops the background work and throws it away.",
            "input: b+ | list: old? :: The letter b appears at once.",
            "input: b+ | list: rendering_b* | main_thread: 5_ms_slices+ :: Then the list starts again, with the newest text.",
            "input: b+ | list: b+ :: Finished. The list for a was never shown, and nobody missed it.",
            "feeling: smooth+ :: !!Not faster, but in a better order.",
        ]],
    }, "now|visible / free|blocked / dropped|waiting");

    flow("q-slow-tab", "Switching tabs in a transition", "a:About@0,0.6 p:Posts@1.6,0.6 c:Contact@3.2,0.6", "a>p p>c a>c", [
        "a+ p c a=visible a>p~ p>c~ a>c~ :: The About tab is open.",
        "a+ p* a>p* a=visible,_isPending p=rendering c p>c~ a>c~ :: Click on Posts. React prepares it in the background, and About stays on the screen.",
        "a+ p* a>p* a=visible p=rendering_40% c p>c~ a>c~ :: `isPending` makes the button grey. The page still reacts.",
        "a+ p! c* a>c* a>p! p=dropped a=visible c=clicked p>c~ :: The click was a mistake. The user clicks on Contact, and React drops the work for Posts.",
        "a+ c* a>c* c=rendering p a>p~ p>c~ a=visible :: Contact is fast.",
        "c+ a p a>c+ c=visible a>p~ p>c~ :: Contact is open. Posts never got in the way.",
        "c+ a p a>p~ p>c~ :: !!A transition can be cancelled by something newer. A normal update cannot.",
    ], { legend: "now|visible|dropped" });

    rows("q-transition-order", "When does the code inside startTransition run?", [
        "handler: before* | inside: - | render: - :: The click handler starts.",
        "handler: startTransition(fn)* | inside: fn_runs_NOW* | render: - :: `fn` is called at once, like any normal function.",
        "inside: calculateFor400ms()! | page: blocked! :: A long calculation here blocks the page. React has no chance to pause it.",
        "inside: setValue(new)* | render: planned,_low_priority? :: Only this line is special: the update gets a low priority.",
        "handler: after+ | render: planned? :: The handler ends. Nothing has been rendered yet.",
        "render: value_=_new* | slices: 5_ms+ :: Now React renders, and this part can be interrupted.",
        "low_priority: rendering+ | not: your_calculation! :: !!Put heavy work into rendering components or into a worker, not into the transition function.",
    ], "now|fine|blocks|planned");

    flow("rs-suspense", "Who catches what?", "p:Page@1.5,0 e:ErrorBoundary@0.3,1 s:Suspense@2.7,1 a:Ads@0.3,2.1 c:Comments@2.7,2.1", "p>e p>s e>a s>c c>s a>e", [
        "p* e s a c c>s~ a>e~ :: React renders the page from top to bottom.",
        "p+ p>s* s* s>c* c* c=use(promise) c>s~ a>e~ e a :: `Comments` reads a promise that is still open.",
        "c? c>s* s* s=fallback c=suspended p+ a>e~ e a :: It suspends. The closest `Suspense` shows its fallback.",
        "p+ s? s=fallback c? c>s~ p>e* e* e>a* a* a>e~ :: The rest of the page goes on.",
        "a! a>e! e! e=\"no_ads_today\" a=throws p+ s? s=fallback c? c>s~ :: `Ads` throws an error. The closest error boundary catches it.",
        "p+ e+ e=\"no_ads_today\" a~ e>a~ a>e~ s? c? c>s~ s=fallback :: Only this box is replaced. The page is alive.",
        "c+ s>c+ s+ c=ready p+ e+ a~ e>a~ a>e~ c>s~ :: The promise is ready. React tries `Comments` again and swaps the fallback for the content.",
        "p+ e+ s+ c+ a~ e>a~ a>e~ c>s~ :: !!Not ready goes up to `Suspense`, broken goes up to the error boundary. The components themselves stay simple.",
    ], { py: 70, legend: "rendering|visible|error|waiting" });

    rows("q-waterfall", "User and posts, 30 ms each", {
        fall: ["Waterfall", [
            "0_ms: user_starts* | posts: unknown~ :: `User` renders and starts its request.",
            "0-30_ms: user? | posts: unknown~ :: While it waits, `Posts` does not exist. Nobody knows that it needs data.",
            "30_ms: user+ | posts: starts* :: `User` is ready and renders `Posts`, which starts its request now.",
            "30-60_ms: user+ | posts: waiting? :: Waiting again.",
            "60_ms: user+ posts+ :: Finished after 30 + 30 ms.",
            "total: 60_ms! :: !!The requests form stairs, because reading and starting happen in the same place.",
        ]],
        parallel: ["Start early, read late", [
            "0_ms: user_starts* posts_starts* :: Both requests start before the first render.",
            "0-30_ms: user? posts? :: The components wait for both at the same time.",
            "30_ms: user+ posts+ :: Both answers are here.",
            "render: User+ Posts+ :: One render, and everything is visible.",
            "total: 30_ms+ :: !!Start all requests as early as possible, and read them where you need them.",
        ]],
    }, "starts|ready|slow|waiting");

    flow("q-one-widget", "An error looks for the closest boundary", "", "", {
        none: ["No boundary", [
            "p+ h+ c+ :: The dashboard works.",
            "p+ h+ c! p>c c=null.map() :: The chart gets bad data and throws.",
            "c! c=throws p! p=no_boundary h+ :: The error travels up. Nobody catches it.",
            "p! h! c! p=removed h=removed c=removed :: React removes the whole app: better nothing than something wrong.",
            "p! h! c! :: !!One broken widget, one white page.",
        ], "p:App@1,0 h:Menu@0,1.3 c:Chart@2,1.3", "p>h p>c"],
        net: ["Boundary per widget", [
            "p+ h+ b+ c+ :: A net hangs directly above the chart.",
            "p+ h+ b c! c=throws :: The same error.",
            "p+ h+ b* b=catches_it c! :: The boundary catches it after one step.",
            "p+ h+ b? b=\"Retry\"_button c~ b>c~ :: It shows its own picture. Menu and page are untouched.",
            "p+ h+ b* b=reset c* b>c* :: The user clicks Retry, and the chart is rendered again.",
            "p+ h+ b+ c+ :: !!The place of the boundary decides how much of the page is lost.",
        ], "p:App@1,0 h:Menu@0,1.1 b:Boundary@2,1.1 c:Chart@2,2.2", "p>h p>b b>c"],
    }, { py: 70, legend: "now|works|broken|fallback" });

    rows("rs-action", "One form, two attempts", [
        "input: Al | pending: false | state: {} :: The user has typed a name and clicks Save.",
        "input: Al | pending: true* | button: Saving... disabled* | state: {} :: React starts the action. `pending` is true at once.",
        "action: rename(prev,_data)* | server: checking? :: The function receives the previous state and the form data.",
        "action: return_{_error_}* | pending: false | state: too_short! :: It **returns** the error. That is the new state.",
        "input: Al | message: \"Al\"_is_too_short! :: The form shows the message. `defaultValue` brings the text back after the reset.",
        "input: Alice* | pending: true* | state: too_short :: The second attempt.",
        "action: return_{_savedAs_}+ | pending: false | state: Alice+ :: This time it works.",
        "you_wrote: action+ state_shape+ | react_did: pending+ reset+ order+ :: !!You describe what saving means. React does the bookkeeping around it.",
    ], "now|ok|error|waiting");

    rows("q-optimistic", "A click on Like", {
        ok: ["The server says yes", [
            "real_value: 10 | on_top: nothing~ | user_sees: 10 :: Two layers. The upper one is empty.",
            "real_value: 10 | on_top: +1* | user_sees: 11+ :: Click. The hope is put on top, and the user sees 11 at once.",
            "real_value: 10 | on_top: +1 | server: working? | user_sees: 11+ :: The request is running.",
            "real_value: 11* | on_top: +1 | server: 11+ :: The answer arrives, and the real value changes.",
            "real_value: 11+ | on_top: nothing~ | user_sees: 11+ :: The action ends, and the upper layer disappears. Nobody notices.",
            "wait_time_felt: 0_ms+ :: !!The user sees the result before the server knows about it.",
        ]],
        fail: ["The server says no", [
            "real_value: 10 | on_top: nothing~ | user_sees: 10 :: The same start.",
            "real_value: 10 | on_top: +1* | user_sees: 11+ :: Click. The user sees 11.",
            "real_value: 10 | on_top: +1 | server: 500! :: The server fails.",
            "real_value: 10 | on_top: nothing~ | user_sees: 10? :: The action ends, and the upper layer disappears.",
            "user_sees: 10 message:_try_again* :: The old value is visible again. Tell the user why.",
            "rollback_code: 0_lines+ :: !!The real value was never touched, so nothing has to be repaired.",
        ]],
    }, "now|good|failed|waiting");

    seq("q-double-click", "A double click on Buy", "User|Form|Server", [
        "0>1 click 1 :: The first click starts the action.",
        "@1 isPending: button disabled :: The button is locked at once.",
        "0>1! click 2 :: The second click hits a locked button. Nothing happens.",
        "1>2 order, id = order-1 :: One request, with a unique number for this order.",
        "2>1 ordered :: Saved under `order-1`.",
        "0>1 second tab: Buy :: In another tab the same form is sent again.",
        "1>2 order, id = order-1 :: The button cannot protect against that ...",
        "2>1 already ordered :: !!... but the server can. Disable the button for people, and check the number for safety.",
    ], { gap: 240 });

    rows("rs-activity", "Three ways to hide a video panel", {
        cond: ["{open && <Panel />}", [
            "panel: visible+ | state: 4:20+ | effects: running+ :: The panel is open.",
            "panel: removed* | state: lost! | effects: cleaned_up :: Close: React removes everything.",
            "memory: free+ :: Nothing is left. Good for rare things.",
            "panel: visible+ | state: 0:00! :: Open again: it starts from the beginning.",
            "for: rare_and_without_state :: !!Simple and clean, but it forgets everything.",
        ]],
        css: ["hidden with CSS", [
            "panel: visible+ | state: 4:20+ | effects: running+ :: The panel is open.",
            "panel: invisible* | state: kept+ | effects: still_running! :: Close: only the CSS changes.",
            "timer: ticks! | socket: open! | sound: plays! :: Everything goes on in the dark.",
            "panel: visible+ | state: kept+ :: Open again: everything is there.",
            "for: tiny_things_without_effects :: !!Keeps the state, but also the costs.",
        ]],
        activity: ["<Activity>", [
            "panel: visible+ | state: 4:20+ | effects: running+ :: The panel is open.",
            "panel: invisible* | state: kept+ | effects: cleaned_up+ :: Close: hidden, and the effects are cleaned up.",
            "updates: low_priority+ :: Hidden content may still be updated, when there is nothing better to do.",
            "panel: visible+ | state: 4:20+ | effects: set_up_again+ :: Open again: the state is there, and the effects start.",
            "for: tabs_and_panels+ :: !!It remembers like CSS and rests like removal.",
        ]],
    }, "now|good|lost / costly");

    flow("q-portal-bubble", "Two trees, one click", "", "", {
        page: ["The page (DOM)", [
            "b c d k :: On the page, the dialog hangs in `body`, next to the card.",
            "k* k=click b c d :: The user clicks OK.",
            "k+ d* k>d* c b :: A normal browser event would travel from the button to the dialog ...",
            "d+ b* d>b* c k+ :: ... and on to `body`.",
            "k+ d+ b+ c :: On this way it never meets the card.",
            "k+ d+ b+ c :: !!Looking at the page alone, the card should hear nothing.",
        ], "b:body@1,0 c:Card@0,1.1 d:Dialog@2,1.1 k:OK@2,2.2", "c>b d>b k>d"],
        react: ["The React tree", [
            "a c d k :: In your code, the dialog is a child of the card.",
            "k* k=click a c d :: The user clicks OK.",
            "k+ k>d* d* a c :: React passes the event along **its own** tree: first the dialog ...",
            "d+ d>c* c! c=onClick_fires a k+ :: ... then the card. Its `onClick` runs.",
            "d* d=stopPropagation d>c! c a k+ :: `stopPropagation()` in the dialog ends the journey.",
            "k+ d+ c a :: !!A portal changes the place on the page, not the family.",
        ], "a:App@1,0 c:Card@1,0.9 d:Dialog@1,1.8 k:OK@1,2.7", "c>a d>c k>d"],
    }, { py: 66, legend: "now|passed|surprise" });

    rows("q-hide-how", "Two questions decide", [
        "help_text: keep_state? keep_running? | answer: - :: Take the first part and ask two questions.",
        "help_text: state_no running_no | answer: {open_&&_...}+ :: It has no state. Remove it.",
        "chat_draft: state_yes* | answer: ? :: The chat: the text must survive.",
        "chat_draft: state_yes running_no* | answer: <Activity>+ :: But its connection may pause.",
        "audio: state_yes running_yes* | answer: ? :: The player must go on playing.",
        "audio: state_yes running_yes | answer: mounted_in_the_layout+ :: So it must not be hidden from React. Put it above the tabs.",
        "answer: remove Activity layout :: !!First ask what must survive, then choose the tool.",
    ], "answered now|decision|no|question");
    flow("rs-state-homes", "Five questions for every value", "v:Value@0,1.6 a:Calculate@1.6,0 b:Query_cache@1.6,0.8 c:URL@1.6,1.6 d:useState@1.6,2.4 e:Context@3.2,1.2 f:Store@3.2,2", "v>a v>b v>c v>d d>e d>f", [
        "v* a b c d e~ f~ d>e~ d>f~ v=sum_of_the_cart v>a* a* :: \"Sum of the cart\": I can calculate it. No state at all.",
        "v* a+ b* v>b* c d e~ f~ d>e~ d>f~ v=product_list :: \"Product list\": the server owns it. Into the query cache.",
        "v* a+ b+ c* v>c* d e~ f~ d>e~ d>f~ v=search_filter :: \"Search filter\": a link should bring it back. Into the URL.",
        "v* a+ b+ c+ d* v>d* e~ f~ d>e~ d>f~ v=menu_is_open :: \"Menu is open\": only one component cares. `useState`.",
        "v* a+ b+ c+ d? v>d* d>e* e* f v=language d=too_far_away :: \"Language\": needed everywhere, changes rarely. Context.",
        "v* a+ b+ c+ d? v>d* d>f* f* e+ v=canvas_selection d=too_far_away :: \"Canvas selection\": distant readers, changes all the time. A store with selectors.",
        "a+ b+ c+ d+ e+ f+ v :: !!The store is the **last** answer, not the first. After the other questions, little is left for it.",
    ], { py: 62, px: 175, legend: "chosen now|has its home|no|not enough" });

    rows("q-shop-state", "Emptying the big store", [
        "store: products user category cart panel total review dark :: The old app keeps everything in one store.",
        "store: products* user* category cart panel total review dark | cache: products+ user+ :: The server owns these two. Out they go.",
        "store: category* cart panel total review dark | cache: products+ user+ | URL: category+ :: A link to a category must work.",
        "store: cart panel* total review* dark | URL: category+ | useState: panel+ review+ :: Only one component cares.",
        "store: cart total* dark | useState: panel+ review+ | calculated: total+ :: The total follows from the cart.",
        "store: cart+ dark+ :: Two values are left: really shared, really owned by the client.",
        "store: cart+ dark+ | library: almost_any_will_do :: !!Sort first, choose the library afterwards. The choice has suddenly become unimportant.",
    ], "moves out|at home");

    rows("q-two-copies", "One product, two copies", {
        copies: ["Two slices", [
            "server: 10 | list_slice: 10 | detail_slice: 10 :: Both pages have loaded the product into their own slice.",
            "server: 12* | list_slice: 10 | detail_slice: 10 :: The price is changed on the detail page.",
            "server: 12 | list_slice: 10 | detail_slice: 12+ :: The edit page updates its slice.",
            "server: 12 | list_slice: 10! | detail_slice: 12+ :: Nobody thinks of the list.",
            "truths: 2! :: !!Every copy needs somebody who keeps it up to date. Usually nobody does.",
        ]],
        cache: ["One cache entry", [
            "server: 10 | cache_[product,7]: 10 | readers: list detail :: Both pages read the same entry.",
            "server: 12* | cache_[product,7]: 10? :: The price is changed.",
            "server: 12 | cache_[product,7]: old! | action: invalidate* :: The mutation marks the entry as old.",
            "server: 12 | cache_[product,7]: 12+ | readers: list+ detail+ :: It is loaded again once, and both see 12.",
            "truths: 1+ :: !!One entry per thing, any number of readers.",
        ]],
    }, "changes|right|old|not checked yet");

    flow("rs-store-selectors", "Who hears about a change?", "s:Store@1.4,0 b:Badge@0,1.4 p:Panel@1.4,1.4 h:Header@2.8,1.4", "s>b s>p s>h", [
        "s s=items,_open,_user b p h :: One store. Three components subscribe, each with a selector.",
        "s b* p* h* s>b* s>p* s>h* b=items.length p=open h=user.name :: Each selector says exactly what the component wants to know.",
        "s* s=open:_true b p h b=2 p=false h=Ann :: `setState({ open: true })`.",
        "s+ b? p? h? s>b* s>p* s>h* b=2_===_2 p=false_!==_true h=Ann_===_Ann :: The store calls all listeners, and each selector runs again.",
        "s+ b p* s>p* h p=renders b=sleeps h=sleeps :: Only the value of `Panel` is different. Only `Panel` renders.",
        "s* s=items:_3 b* s>b* p h b=renders p=sleeps h=sleeps :: Another item: only `Badge` renders.",
        "s+ b+ p+ h+ :: !!A selector is a question to the store. If the answer is the same, the component sleeps on.",
    ], { legend: "active|fine|no|checking" });

    rows("q-own-store", "store.set({ count: 1 })", [
        "state: user_Ann count_0 | listeners: Name Count :: Both components have subscribed.",
        "set: {_count:_1_}* | state: NEW_{_Ann,_1_}* :: A new state object is created.",
        "listeners: Name* Count* :: Every listener is called. In each, React asks for the snapshot again.",
        "Name: Ann_===_Ann+ | Count: ? :: `Name`: the same value. No render.",
        "Name: sleeps+ | Count: 0_!==_1* :: `Count`: a different value. Render.",
        "Name: sleeps+ | Count: shows_1+ :: The page is up to date.",
        "parts: value listeners selector :: !!Fifteen lines: a value, a list of listeners, and a comparison per component.",
    ], "now|done");

    rows("q-selector-loop", "A selector that builds an object", {
        bad: ["New object", [
            "selector: {_items,_total_}_#1* :: First render: the selector returns an object.",
            "check: selector_again* {_items,_total_}_#2* :: React checks whether the snapshot is stable.",
            "compare: #1_===_#2? no! :: Same content, different object.",
            "React: render_again! #3! render_again! #4! :: It believes that the store has changed, and renders again and again.",
            "error: Maximum_update_depth_exceeded! :: !!A selector must return the same reference as long as nothing has changed.",
        ]],
        good: ["useShallow", [
            "selector: {_items,_total_}_#1* :: The same selector, wrapped in `useShallow`.",
            "check: {_items,_total_}_#2* | compare_content: items+ total+ :: It compares the content, one level deep.",
            "result: hands_back_#1+ :: Everything is equal, so the **old** object is returned.",
            "compare: #1_===_#1+ | React: calm+ :: Stable. No further render.",
            "store: total_=_12* | result: new_object+ | React: one_render+ :: Only a real change creates a new object.",
            "tool: useShallow+ :: !!Or select each value on its own. Then you do not need it at all.",
        ]],
    }, "now|stable|different");

    flow("rs-redux-flow", "One click through Redux", "u:Component@0,1.4 d:dispatch@1.3,0.4 r:Reducers@2.7,0.4 s:Store@2.7,2.2 q:useSelector@1.3,2.2", "u>d d>r r>s s>q q>u", [
        "u s+ d r q s=cart:_[_] u=0_items :: The component shows what is in the store.",
        "u* u>d* d* r s q d={_type:_cart/added_} s=cart:_[_] :: Click. The component dispatches an action: \"this happened\".",
        "d+ d>r* r* u s q r=(state,_action) s=cart:_[_] :: The store calls the reducer with the old state and the action.",
        "r* r=[...items,_book] u s q d s=cart:_[_] :: The reducer calculates a **new** state. The old one is untouched.",
        "r+ r>s* s* s=cart:_[_book_] u d q :: The store keeps the new state.",
        "s+ s>q* q* q=length:_1 s=cart:_[_book_] u d r :: The selectors run again.",
        "q+ q>u* u* u=1_item s+ s=cart:_[_book_] d r :: The value has changed, so this component renders.",
        "u+ d+ r+ s+ q+ :: !!Always the same circle, always in one direction. That is why you can follow every change.",
    ], { px: 160, py: 60, legend: "now|done" });

    rows("q-impure-reducer", "Replaying two actions", {
        bad: ["Impure", [
            "state: [_]_#1 | action: added_a* :: The first action arrives.",
            "state: [_a_]_#1! :: `push` changes the same array. The reference is still #1.",
            "compare: #1_===_#1! | screen: not_updated! :: React Redux sees no change.",
            "id: 0.4711 | replay: 0.0815! :: And a second run creates another ID.",
            "problems: mutates! random! :: !!A reducer must return something new and must not ask the outside world.",
        ]],
        good: ["Pure", [
            "action: added_a_id_x1* :: The action creator has made the ID **before**. It is part of the event.",
            "state: [_]_#1 -> [_a_]_#2+ :: The reducer returns a new array.",
            "compare: #1_===_#2? no | screen: updated+ :: The change is visible.",
            "replay: x1+ x1+ :: The same actions always give the same state.",
            "rule: random_and_time_go_into_the_action+ :: !!Whatever is not predictable belongs in the action.",
        ]],
    }, "now|right|wrong");

    rows("q-undo", "A reducer around a reducer", [
        "past: empty~ | present: 0 :: The wrapper keeps the old states in `past`.",
        "action: add_5* | past: 0* | present: 5+ :: The inner reducer calculates 5. The old state goes to `past`.",
        "action: add_3* | past: 0 5* | present: 8+ :: Again.",
        "action: unknown* | past: 0 5 | present: 8 :: The inner reducer returns the same state, so nothing is stored.",
        "action: undo* | past: 0 | present: 5+ :: Take the last state out of `past`.",
        "action: undo* | past: empty~ | present: 0+ :: And once more.",
        "action: undo | past: empty~ | present: 0 :: !!All changes go through one function, so one wrapper gives undo to everything.",
    ], "now|current");

    flow("q-event-actions", "An order has been paid", "c:Component@0,1.1 a:order/paid@1.5,1.1 o:orders@3.1,0.2 k:cart@3.1,1.1 p:points@3.1,2", "c>a c>o c>k c>p a>o a>k a>p", {
        set: ["Setter actions", [
            "c a~ o k p c>a~ c>o~ c>k~ c>p~ :: The component wants to report that an order was paid.",
            "c* c>o* o* a~ c>a~ k p c>k~ c>p~ o=paid :: It sets the order to paid ...",
            "c* o+ k! c>k~ a~ c>a~ p c>p~ o=paid k=still_full :: ... and for a moment the state is wrong: paid, but the cart is full.",
            "c* c>k* k* o+ a~ c>a~ p c>p~ k=empty :: Then it empties the cart.",
            "c! p! c>p~ o+ k+ a~ c>a~ p=forgotten :: The new bonus points? Nobody changed this component.",
            "c! p! o+ k+ a~ c>a~ :: !!The component must know every consequence.",
        ]],
        event: ["One event", [
            "c a o k p c>o~ c>k~ c>p~ a>o~ a>k~ a>p~ :: The same situation.",
            "c* c>a* a* a=order/paid o k p c>o~ c>k~ c>p~ a>o~ a>k~ a>p~ :: The component reports only what happened.",
            "c+ a+ a>o* a>k* a>p* o* k* p* c>o~ c>k~ c>p~ :: Every reducer hears the same event ...",
            "c+ a+ a>o+ a>k+ a>p+ o+ k+ p+ o=paid k=empty p=+10 c>o~ c>k~ c>p~ :: ... and reacts by itself, in one step.",
            "c+ a+ o+ k+ p+ c>o~ c>k~ c>p~ :: !!Say what happened. New consequences need no change in the component.",
        ]],
    }, { legend: "now|right|wrong" });

    flow("rs-immer", "state.items[1].done = true", "r:state@1,0 u:user@0,1.1 i:items@2,1.1 a:item_0@1.2,2.2 b:item_1@2.8,2.2", "r>u r>i i>a i>b", [
        "r u i a b b=done:_false :: The state is a tree. It is frozen.",
        "r u i a b* b=draft :: Immer hands you a draft. It looks like the state and records your changes.",
        "r u i a b* b=done:_true :: You write `draft.items[1].done = true`.",
        "r* i* b* r>i* i>b* u a b=done:_true :: The path from the change to the root must be new ...",
        "r+ i+ b+ r>i+ i>b+ u a b=new i=new r=new :: ... so these three objects are copied.",
        "r+ i+ b+ r>i+ i>b+ u? a? u=reused a=reused b=new i=new r=new :: Everything else is taken over: the same objects as before.",
        "r+ i+ b+ u? a? r>i+ i>b+ :: `state.user === old.user` is still true, so components that show the user do not render.",
        "r+ i+ b+ u? a? :: !!You write as if you changed it, and get an exact copy with one new path.",
    ], { py: 70, legend: "changing|new object|no|reused" });

    rows("q-memo-selector", "The theme changes, the todos do not", {
        plain: ["filter in useSelector", [
            "action: theme/changed* | selector: filter()* :: Any action runs all selectors again.",
            "result_before: [_1_]_#5 | result_now: [_1_]_#6* :: `filter` builds a new array with the same content.",
            "compare: #5_===_#6? no! | component: renders! :: For `useSelector` this is a change.",
            "todos: unchanged+ | component: rendered_for_nothing! :: And so it goes with every action in the whole app.",
            "wasted: always! :: !!A selector that creates something new always says \"changed\".",
        ]],
        memo: ["createSelector", [
            "action: theme/changed* | input: state.todos* :: First the small input selector runs.",
            "input: todos_#1_===_todos_#1+ :: The input is the same as last time.",
            "calculation: skipped+ | result: [_1_]_#5+ :: So the stored result comes back.",
            "compare: #5_===_#5+ | component: sleeps+ :: No change, no render.",
            "todos_change: calculate_once* | component: renders+ :: Only a real change costs something.",
            "work: only_when_needed+ :: !!Select small inputs, and derive the rest with memory.",
        ]],
    }, "now|good|wasted");

    grid("q-entities", "Finding product 3 among many", [
        "list position,id,name; 0,9,Atlas; 1,7,Pen; 2,3,Book :: A list. Where is ID 3?",
        "list position,id,name; 0,9*,Atlas; 1,7,Pen; 2,3,Book :: Look at position 0. No.",
        "list position,id,name; 0,9,Atlas; 1,7*,Pen; 2,3,Book :: Position 1. No.",
        "list position,id,name; 0,9,Atlas; 1,7,Pen; 2,3+,Book+ :: Position 2. Found after three steps. With 10,000 rows it takes 5,000 steps on average.",
        "ids,entities; [9 7 3],entities[9] = Atlas; ,entities[7] = Pen; ,entities[3] = Book :: The adapter stores the order and the objects separately.",
        "ids,entities; [9 7 3],entities[9] = Atlas; ,entities[7] = Pen; ,entities[3] = Book+ :: `entities[3]`: one step, no matter how many there are.",
        "ids,entities; order+,lookup+ :: !!A list answers \"in which order?\", an object answers \"which one?\". Keep both.",
    ], "looking|found");

    rows("q-zustand-vs-redux", "What do you get for your code?", [
        "need: shared_cart | zustand: create()* | redux: slice* store* Provider* :: Zustand starts with less.",
        "need: select_a_part | zustand: selector+ | redux: selector+ :: Both render only what has changed.",
        "need: who_changed_it? | zustand: search_the_code | redux: action_list+ :: Redux gives each change a name.",
        "need: replay_a_bug | zustand: with_devtools_middleware | redux: built_in+ :: And a history.",
        "need: 30_developers,_one_style | zustand: you_need_rules | redux: given_by_the_library+ :: Freedom is good for small teams and hard for big ones.",
        "need: 2_shared_values | zustand: perfect+ | redux: too_much! :: Two values do not need an institution.",
        "ask: team_size rules history :: !!Not \"which one is better?\" but \"what do we need the ceremony for?\".",
    ], "cost|strong|oversized");

    flow("rs-middleware", "Everything passes the post room", "c:Component@0,0.8 l:logger@1.35,0.8 t:thunk@2.6,0.8 r:Reducer@3.9,0.8 a:API@2.6,2", "c>l l>t t>r t>a a>t", [
        "c l t r a a>t~ t>a~ :: Between `dispatch` and the reducer there is a chain of middleware.",
        "c* c>l* l* t r a a>t~ t>a~ c={_type:_add_} :: A normal action goes in.",
        "l+ l>t* t* t=an_object?_next r a a>t~ t>a~ :: Each one looks at it and passes it on with `next(action)`.",
        "t+ t>r* r* r=new_state a a>t~ t>a~ l+ :: The reducer calculates.",
        "c* c>l* l>t* t* t=a_function!_call_it r a a>t~ t>a~ c=loadUser(7) l :: Now a **function** arrives. The thunk middleware does not pass it on, it calls it.",
        "t* t>a* a* a=GET_/users/7 t>r* r* r=pending c l a>t~ :: The thunk dispatches `pending` and starts the request.",
        "a+ a>t* t* t>r* r* r=fulfilled c l :: The answer comes back, and `fulfilled` is dispatched.",
        "c+ l+ t+ r+ a+ :: !!The reducer stays pure, because everything impure happens in the middleware.",
    ], { px: 158, legend: "now|done" });

    flow("q-logger", "store => next => action", "d:dispatch@0,0.6 p:onlyPositive@1.4,0.6 l:logger@2.8,0.6 r:Reducer@4.1,0.6", "d>p p>l l>r", [
        "d* d=add_2 p l r r=0 :: The first action: add 2.",
        "d+ d>p* p* p=2_>=_0 l r r=0 :: The guard lets it through with `next(action)`.",
        "p+ p>l* l* l=before:_0 r r=0 :: The logger notes the state **before** `next`.",
        "l* l>r* r* r=0_->_2 l=before:_0 p+ :: The reducer runs.",
        "r+ r=2 l* l=add:_0_->_2 p+ :: The code after `next` sees the new state.",
        "d* d=add_-5 d>p* p* p=-5_<_0 l r r=2 :: The second action: add -5.",
        "p! p=stopped d l~ p>l~ r r=2 :: The guard does not call `next`. The journey ends here, and the logger hears nothing.",
        "d+ p+ l+ r+ r=2 :: !!Before `next` is the way in, after `next` is the way out. Without `next`, the action does not arrive.",
    ], { px: 160, legend: "now|passed|stopped" });

    rows("q-thunk-phases", "One dispatch, two actions", [
        "status: idle | screen: Load_button :: Nothing has happened yet.",
        "dispatch: loadUser(1)* | action: user/load/pending* | status: loading? :: The first action comes at once.",
        "status: loading? | screen: spinner | server: working? :: The request is running.",
        "action: user/load/fulfilled+ | status: ready+ | screen: Ann+ :: Success: the second action brings the data.",
        "dispatch: loadUser(0)* | action: pending* | status: loading? :: A second call, with a wrong ID.",
        "action: user/load/rejected! | status: error! | screen: no_such_user! :: `rejectWithValue` brings the message of the server.",
        "status: idle loading ready error :: !!One `status` field with four values. Contradictions are impossible.",
    ], "now|ok|error|waiting");

    rows("q-listener", "Three changes, one save", [
        "actions: added_book* | listener: wait_20_ms? | saved: - :: The first change. The listener starts and waits.",
        "actions: added_book added_pen* | listener: cancelled! wait_20_ms? | saved: - :: The second one cancels the first plan.",
        "actions: added_book added_pen removed_book* | listener: cancelled! cancelled! wait_20_ms? :: And the third.",
        "actions: silence | listener: wait_20_ms? :: Nothing more comes.",
        "listener: runs* | reads: getState().cart* :: Now it reads the newest state ...",
        "saved: [\"pen\"]+ :: ... and saves once.",
        "components_changed: 0+ :: !!\"Always when X happens, do Y\" belongs in a listener. No component has to remember it.",
    ], "now|saved|cancelled|waiting");

    rows("rs-query-life", "staleTime 1 min, gcTime 5 min", [
        "0:00 loading* | entry: empty~ | users: 1 :: A component asks for the first time.",
        "0:01 loaded | entry: fresh+ | users: 1 :: The data is here and counts as fresh for one minute.",
        "0:30 second_component* | entry: fresh+ | requests: 0+ :: Within that minute, everyone gets it without a request.",
        "1:01 time_is_up | entry: stale? | requests: 0 :: Now the data is stale. That alone starts nothing.",
        "1:30 window_gets_focus* | entry: stale? shown+ | requests: 1* :: A reason to check: old data stays visible, and a request runs in the background.",
        "1:31 loaded | entry: fresh+ :: Fresh again.",
        "2:00 last_component_leaves* | entry: inactive? | users: 0 :: Nobody uses the entry. The five minutes begin.",
        "7:00 nobody_came | entry: removed! :: The entry is thrown away.",
        "staleTime: when_to_check | gcTime: when_to_forget :: !!Two clocks with two jobs. You will change `staleTime` often and `gcTime` rarely.",
    ], "event|fresh|removed|old but usable");

    seq("q-optimistic-cache", "Optimistic update with rollback", "Screen|Cache|Server", [
        "0>1 click: tick :: The user ticks the todo.",
        "@1 1 cancelQueries :: First stop running requests. An old answer must not overwrite the change.",
        "@1 2 backup = [open] :: Keep the old list.",
        "@1 3 setQueryData: done :: Change the cache.",
        "1>0 done :: The screen shows it at once.",
        "0>2 PATCH /todos/1 :: The real request is on its way.",
        "2>0 500 error :: It fails.",
        "@1 4 setQueryData(backup) :: `onError` puts the old list back.",
        "1>0 open :: The tick disappears. Tell the user why.",
        "1>2 GET /todos :: !!At the end always load again: the server has the last word.",
    ], { gap: 250 });

    rows("q-keep-previous", "From page 1 to page 2", {
        none: ["Default", [
            "key: rows/1 | table: page_1+ :: Page 1 is visible.",
            "key: rows/2* | entry: empty? | table: Loading...! :: A new key, an empty entry. The table disappears.",
            "layout: jumps! :: The page gets shorter, and the scroll position is lost.",
            "key: rows/2 | table: page_2+ :: 200 ms later the table is back.",
            "feeling: flickers! :: !!Right, but restless.",
        ]],
        keep: ["keepPreviousData", [
            "key: rows/1 | table: page_1+ :: Page 1 is visible.",
            "key: rows/2* | entry: empty? | table: page_1? :: The old page stays as a placeholder.",
            "table: page_1? | isPlaceholderData: true* :: It is shown slightly grey, so everybody knows that something is coming.",
            "key: rows/2 | table: page_2+ | isPlaceholderData: false :: The new rows replace the old ones.",
            "feeling: calm+ :: !!The entry is still empty. You only show something better than a spinner meanwhile.",
        ]],
    }, "now|current|unpleasant|old / empty");

    flow("q-key-folders", "Keys are paths", "r:cache@1.4,0 t:todos@0.6,1 u:user@2.6,1 a:todos/7@0,2 b:todos/done@1.4,2", "r>t r>u t>a t>b", [
        "r t+ u+ a+ b+ :: Four entries. A key works like a path to a file.",
        "r t* a* b* r>t* t>a* t>b* u+ :: `invalidateQueries([\"todos\"])` means the folder with everything in it.",
        "r t! a! b! u+ t=old a=old b=old :: Three entries are marked as old. `user` is not touched.",
        "r t* r>t* a+ b+ u+ :: With `exact: true` you mean the folder alone.",
        "r t! a+ b+ u+ t=old :: One entry.",
        "r t+ t>a* a! b+ u+ a=old :: `[\"todos\", 7]` hits only this detail.",
        "r t+ u+ a+ b+ :: !!Build keys from general to special. Then one call reaches exactly what belongs together.",
    ], { py: 66, legend: "selected|fresh|marked as old" });

    rows("rs-loader", "Opening /projects/7", {
        fetch: ["Fetching in components", [
            "0_ms: JavaScript* :: First the code is loaded.",
            "200_ms: JavaScript+ Layout_renders user* :: The layout appears and asks for the user.",
            "400_ms: user+ Page_renders project* :: Only now does the page appear and ask for the project.",
            "600_ms: project+ Tasks_renders tasks* :: And only now the task list.",
            "800_ms: user+ project+ tasks+ :: Finished, after three round trips.",
            "requests: one_after_the_other! :: !!Components find out too late what they need.",
        ]],
        loader: ["Loaders in routes", [
            "0_ms: JavaScript* :: First the code is loaded.",
            "200_ms: JavaScript+ match:_/projects/7* :: The router looks at the URL and knows **all** routes at once.",
            "200_ms: user* project* tasks* :: All loaders start together.",
            "400_ms: user+ project+ tasks+ :: One round trip.",
            "400_ms: page_with_all_data+ :: The components render once, with everything they need.",
            "requests: at_the_same_time+ :: !!The URL is known before the first component runs. Loaders use this advantage.",
        ]],
    }, "running|finished|slow");

    flow("q-url-filters", "The URL as state", "u:URL@0,0.8 r:read()@1.4,0.1 s:Screen@2.9,0.8 w:update()@1.4,1.6", "u>r r>s s>w w>u", [
        "u* u=?page=3 r s w :: The user opens a saved link.",
        "u+ u>r* r* r=sort:_name,_page:_3 s w u=?page=3 :: The reading function fills in the default for `sort` and checks `page`.",
        "r+ r>s* s* s=page_3,_by_name u+ w u=?page=3 :: The screen shows exactly this view.",
        "s* s>w* w* w=sort:_price,_page:_- u r :: The user sorts by price. Page 3 makes no sense any more, so it is removed.",
        "w+ w>u* u* u=?sort=price r s :: The address changes.",
        "u+ u>r* r* r>s* s* s=page_1,_by_price w u=?sort=price :: The same way again: read, show.",
        "u! u=?page=abc r+ r=page:_1 s+ w :: What if somebody writes nonsense? The reading function returns the default.",
        "u+ r+ s+ w+ :: !!No `useState` anywhere. Reload, back button and shared links work by themselves.",
    ], { legend: "now|done|bad input" });

    rows("q-parallel-loaders", "layout 30 ms, page 30 ms", [
        "0_ms: layout? page? | URL: /* :: The router matches the URL: two routes with loaders.",
        "0_ms: layout_starts* page_starts* :: Both start in the same moment.",
        "15_ms: layout? page? :: Both are on their way.",
        "30_ms: layout+ page+ :: Both are finished.",
        "30_ms: render+ :: The page is rendered once.",
        "instead_of: 60_ms! | now: 30_ms+ :: !!The slowest loader decides, not the sum of all.",
    ], "starts|ready|slow|running");

    seq("q-fetcher", "Clicking the star", "Star|Fetcher|Server", [
        "@0 shows an empty star :: The loader said: not starred.",
        "0>1 submit on = true :: Click. The fetcher takes the form. The page does not change.",
        "1>0 formData: on = true :: While it is sending, the star reads `fetcher.formData` ...",
        "@0 shows a full star :: ... and shows the expected result at once.",
        "1>2 POST on = true :: The action runs on the server.",
        "2>1 saved :: Done.",
        "1>2 loaders again :: The router reloads the data of the page by itself.",
        "2>0 starred: true :: !!Now the real value is there. If saving had failed, the star would have gone back by itself.",
    ], { gap: 240 });

    flow("rs-schema", "One schema, two guards", "i:Input@0,0.5 b:Browser_check@1.5,0.5 s:Server_check@3.2,0.5 d:Database@4.8,0.5 z:Schema@2.35,1.9 x:Attacker@1.5,1.9", "i>b b>s s>d z>b z>s x>s", [
        "z* z=mail,_age_>=_18 b s i d x~ x>s~ :: The rules stand in one file.",
        "z+ z>b+ z>s+ b* s* i d x~ x>s~ :: Browser and server import the same schema.",
        "i* i=age_17 i>b* b! b=\"must_be_18\" s d z x~ x>s~ :: A mistake: the browser says so at once. No request.",
        "i* i=age_30 i>b* b+ b>s* s* d z x~ x>s~ :: Corrected. The request goes out.",
        "s+ s>d* d+ d=saved b+ i+ z x~ x>s~ :: The server checks **again** and saves.",
        "x* x=curl_without_a_form x>s* s! s=400 b d i z :: Somebody sends a request without your page. The browser check never runs ...",
        "s+ s=400 x! d+ z b i :: ... but the server check does.",
        "z+ b+ s+ d+ i+ x~ x>s~ :: !!The browser checks for comfort, the server for safety. Both with the same rules.",
    ], { px: 145, legend: "now|valid|rejected" });

    rows("q-refine", "Checking a new password", [
        "password: short | repeat: x | rules: length? equal? :: Two rules: one for a field, one for the whole object.",
        "password: short! | rules: length! equal? :: Too short. The message belongs to `password`.",
        "password: short! | repeat: x! | rules: length! equal! :: They are different too. `path: [\"repeat\"]` puts this message at the second field.",
        "password: long_enough+ | repeat: long_enuff! | rules: length+ equal! :: The length is fine now, but there is a typing mistake.",
        "password: long_enough+ | repeat: long_enough+ | rules: length+ equal+ :: Everything is fine.",
        "one_field: rule_at_the_field | two_fields: rule_at_the_object :: !!`path` decides where the user sees the message.",
    ], "now|ok|error|open");

    rows("q-field-array", "Delete the first line of an invoice", [
        "fields: id_a:design :: `useFieldArray` gives each row an ID.",
        "fields: id_a:design id_b:code* :: `append` adds a second row.",
        "click: remove(0)* | fields: id_a:design! id_b:code :: The user deletes the first one.",
        "fields: id_b:code+ :: Row `id_b` keeps its ID, its input and its text.",
        "with_index_as_key: row_0_shows_the_wrong_text! :: With the index as key, the wrong input would disappear.",
        "submit: lines_[{_code_}]+ :: The data is right.",
        "key: field.id+ :: !!The same rule as in every list. The library only gives you the IDs.",
    ], "now|right|removed / wrong");

    rows("rs-pagination", "A new row arrives while you read", {
        offset: ["Offset: skip 3", [
            "database: E D C B A | seen: - :: Five rows, newest first. A page has three rows.",
            "database: E* D* C* B A | seen: E D C :: Page 1: skip 0, take 3.",
            "database: F* E D C B A | seen: E D C :: Somebody adds F at the top. Everything moves down by one.",
            "database: F~ E~ D~ C! B* A* | seen: E D C :: Page 2: skip 3. But now C is in fourth place.",
            "seen: E D C C! B A :: C appears twice.",
            "counts: places! :: !!An offset counts places, and places move.",
        ]],
        cursor: ["Cursor: after C", [
            "database: E D C B A | seen: - :: The same rows.",
            "database: E* D* C* B A | seen: E D C | bookmark: C+ :: Page 1. The server returns a bookmark: C.",
            "database: F* E D C B A | seen: E D C | bookmark: C+ :: F arrives.",
            "database: F~ E~ D~ C~ B* A* | bookmark: C+ :: Page 2: \"after C\". It does not matter what is above.",
            "seen: E D C B+ A+ :: No row twice, none missing.",
            "knows: the_last_row+ :: !!A cursor holds on to a row, not to a place. The price: no jump to page 7.",
        ]],
    }, "read now|right|duplicate");

    rows("q-offset-cursor", "Two requests with an insert in between", [
        "rows: E D C B A | request_1: E* D* :: Both methods start with the same first page.",
        "rows: F* E D C B A :: Then a new row comes in.",
        "offset_2: skip_F,_E take_D! C :: Offset: skip two rows. D comes again.",
        "cursor_D: find_D* take_C+ B+ :: Cursor: find D and continue after it.",
        "needs: unique_order* | example: (created_at,_id)+ :: The order must be unique. With equal times, the ID decides.",
        "tables_with_page_numbers: offset | feeds: cursor+ :: !!Use offset where people want to jump, and a cursor where rows arrive all the time.",
    ], "now|right|repeated");

    flow("q-socket-cache", "Requests and messages meet in the cache", "s:Socket@0,0 a:API@0,1.6 c:Cache@1.6,0.8 x:Price@3.2,0.1 y:Chart@3.2,1.5", "s>c a>c c>x c>y", [
        "x* c a s x=needs_gold y :: A component asks for `[\"price\", \"gold\"]`.",
        "a* a>c* c* a=GET_->_70 s x y :: The first value comes from a normal request.",
        "c+ c>x* c>y* x* y* x=70 y=70 c=gold:_70 a s :: All readers of this key get it.",
        "s* s={_gold:_71_} a c x y x=70 y=70 c=gold:_70 :: A message arrives.",
        "s* s>c* c* c=setQueryData:_71 a x y :: One place writes it into the cache.",
        "c+ c>x* c>y* x* y* x=71 y=71 c=gold:_71 s+ a :: The components render. They do not know where the value came from.",
        "s! s=offline a* a>c* c* a=load_again x y :: After a lost connection: invalidate once, because you have missed messages.",
        "s+ a+ c+ x+ y+ :: !!Several sources, one cache. Components read, and do not care about sockets.",
    ], { py: 72, legend: "now|up to date|problem" });

    rows("q-live-choice", "The simplest tool that is enough", [
        "need: how_fresh? who_speaks? | tools: polling SSE WebSocket :: Two questions, three tools.",
        "build_status: 10_s_is_fine* | tool: polling+ :: One request every ten seconds. Works everywhere.",
        "mail_counter: 60_s_is_fine* | tool: polling+ :: Same answer.",
        "stock_ticker: at_once* only_the_server_speaks* | tool: SSE+ :: Plain HTTP, and it reconnects by itself.",
        "whiteboard: at_once* both_speak* | tool: WebSocket+ :: Now you need both directions.",
        "WebSocket: reconnect! login_check! scaling! :: It is the most powerful tool, and the one with the most work.",
        "order: polling SSE WebSocket :: !!Start on the left, and move right only when you must.",
    ], "answer|choice|costs");
    grid("rs-union-props", "Which combinations can a caller write?", {
        optional: ["Optional props", [
            "loading,error,data,allowed?; true,-,-,yes :: `{ loading, error?, data? }`. Loading alone: makes sense.",
            "loading,error,data,allowed?; true,-,-,yes; false,-,Ann,yes :: Data alone: makes sense.",
            "loading,error,data,allowed?; true,-,-,yes; false,-,Ann,yes; true!,Offline!,-,yes! :: Loading **and** error: nonsense, but TypeScript accepts it.",
            "loading,error,data,allowed?; true,-,-,yes; false,-,Ann,yes; true!,Offline!,-,yes!; true!,Offline!,Ann!,yes! :: All three together: accepted too.",
            "loading,error,data,allowed?; false!,-!,-!,yes! :: And nothing at all. What should the screen show?",
            "combinations,make sense; 8,3! :: !!Optional props describe fields. They do not describe situations.",
        ]],
        union: ["Discriminated union", [
            "status,other fields,allowed?; loading,-,yes+ :: `{ status: \"loading\" }`: the status decides which other fields exist.",
            "status,other fields,allowed?; loading,-,yes+; error,error: string,yes+ :: With `error` there **must** be a message.",
            "status,other fields,allowed?; loading,-,yes+; error,error: string,yes+; ready,data: User,yes+ :: With `ready` there **must** be data.",
            "status,other fields,allowed?; loading,data: Ann!,NO! :: Loading with data? A type error, while you are typing.",
            "status,other fields,allowed?; ready,(data is missing)!,NO! :: Ready without data? Also an error.",
            "combinations,make sense; 3,3+ :: !!Model the situations. Then nonsense cannot be written at all.",
        ]],
    }, "active|valid|nonsense");

    rows("q-link-or-button", "Four calls, two shapes", [
        "AsLink: href children no_onClick | AsButton: onClick children no_href :: Two shapes. `never` forbids the field of the other.",
        "call: href=/cart* | fits: AsLink+ :: Only `href`: fits the link.",
        "call: onClick* | fits: AsButton+ :: Only `onClick`: fits the button.",
        "call: href onClick* | fits: neither! :: Both: the link forbids `onClick`, the button forbids `href`.",
        "call: nothing* | fits: neither! :: None: each shape misses its required field.",
        "inside: if_href_exists* | TypeScript_knows: AsLink+ :: Inside the component, one check is enough, and all other types follow.",
        "union: A_or_B+ :: !!Write down the allowed shapes, and everything else is forbidden.",
    ], "call|fits|type error");

    flow("q-generic-list", "T connects the ends", "i:items@0,0.8 t:T@1.5,0.8 l:label(item)@3,0.1 p:onPick(item)@3,1.5", "i>t t>l t>p", [
        "i t? l p t=unknown :: `PickList<T>`: the type is still open.",
        "i* i>t* t* i=Product[_] t=Product l p :: You pass products. From them TypeScript finds `T = Product`.",
        "t+ t>l* l* l=item_is_a_Product i+ i=Product[_] t=Product p :: So `item` in `label` is a product, and the editor offers `name` and `price`.",
        "t+ t>p* p* p=item_is_a_Product l+ i+ i=Product[_] t=Product :: The same in `onPick`.",
        "t+ l! l=item.title? i+ i=Product[_] t=Product p+ :: A typing mistake: `title` does not exist on `Product`. Error at once.",
        "i* i>t* t* i=User[_] t=User l p :: Another call with users: now `T = User`. The component has not changed.",
        "i+ t+ l+ p+ :: !!A generic says: \"I do not care what it is, but it stays the same thing from start to end\".",
    ], { legend: "now|known|error|open" });

    flow("q-border-check", "Foreign data at the border", "a:API@0,0.7 g:Border@1.5,0.7 c:Components@3.1,0.7", "a>g g>c", {
        as: ["as User", [
            "a g c a={_full_name_} :: The API has renamed a field.",
            "a+ a>g* g* g=as_User c a={_full_name_} :: `as User` calms the compiler. Nobody looks at the data.",
            "g? g>c* c* c=user.name a={_full_name_} g=as_User :: The wrong object travels through the whole app.",
            "c! c=crash_in_toUpperCase() g? a :: Somewhere deep inside, it crashes. The message says nothing about the API.",
            "c! g? a :: !!`as` is a promise from you, not a check.",
        ]],
        zod: ["schema.parse", [
            "a g c a={_full_name_} g=userSchema :: The same answer meets a schema.",
            "a a>g* g* g=checks_each_field c :: The schema looks at every field.",
            "g! g=name:_expected_string c a={_full_name_} :: Mistake found, with the name of the field, right at the border.",
            "a* a={_name_} a>g* g+ g=ok c :: With correct data it lets the object through.",
            "g+ g>c+ c+ c=user.name_is_safe a+ :: Behind the border, everybody can trust the type.",
            "a+ g+ c+ :: !!Check foreign data once at the entrance, and never again.",
        ]],
    }, { px: 180, legend: "now|safe|error|unchecked" });

    flow("rs-compound", "The parts of <Tabs> talk through context", "t:Tabs@1.6,0 l:TabList@0.7,1.1 a:Tab_info@0,2.2 b:Tab_price@1.3,2.2 p:Panel_info@2.6,2.2 q:Panel_price@3.8,2.2", "t>l l>a l>b t>p t>q b>t", [
        "t* t=value:_info l a b p q b>t~ :: `Tabs` owns the state and offers it through context.",
        "t+ l l>a+ l>b a+ a=selected b p q b>t~ t=value:_info :: Each `Tab` asks: \"Am I the selected one?\"",
        "t+ a+ a=selected p+ t>p+ p=visible q~ t>q~ l b b>t~ t=value:_info :: Each panel asks the same. Only one shows itself.",
        "b* b=click b>t* t* t=value:_price l a p q :: A click on Price: the tab reports it to `Tabs`.",
        "t+ b+ b=selected a q+ t>q+ q=visible p~ t>p~ l b>t~ t=value:_price :: The context changes, and all parts update.",
        "l* l=[Tab]_new!_[Tab] t+ a b+ q+ t>q+ p~ t>p~ b>t~ :: The caller may put anything in between. The parts find each other through context, not through their position.",
        "t+ l+ a+ b+ q+ p~ t>p~ b>t~ :: !!The component guards the state and the rules. The caller decides about order and looks.",
    ], { py: 68, px: 148, legend: "now|active / connected" });

    rows("q-controllable", "Who owns the value?", {
        inner: ["Uncontrolled", [
            "prop_on: missing | internal: on+ | shown: on+ :: `on` was not given, so the component uses its own state.",
            "click: toggle* | wants: off* :: The user clicks.",
            "controlled?: no | internal: off+ | shown: off+ :: It changes its own state ...",
            "onChange: called_if_present | shown: off+ :: ... and tells the parent, if the parent wants to know.",
            "owner: the_component+ :: !!Without `on`, it works alone.",
        ]],
        outer: ["Controlled", [
            "prop_on: true+ | internal: unused~ | shown: on+ :: `on` was given. The parent decides.",
            "click: toggle* | wants: off* :: The user clicks.",
            "controlled?: yes | internal: unused~ | onChange: false* :: The component changes nothing. It only reports the wish.",
            "parent: says_no | shown: on+ :: If the parent does nothing, the toggle stays on. This is right.",
            "parent: setOn(false)* | prop_on: false | shown: off+ :: If the parent agrees, the new prop comes in.",
            "owner: the_parent+ :: !!With `on`, the parent has the last word.",
        ]],
    }, "now|true");

    flow("q-headless", "One behaviour, many looks", "h:useDisclosure@1.4,0 a:Fancy@0,1.4 b:Plain@1.4,1.4 c:Mobile@2.8,1.4", "h>a h>b h>c", [
        "h* h=open,_ids,_aria a b c :: The hook contains state, IDs and ARIA. No JSX, no classes.",
        "h+ h>a* a* a={...buttonProps} b c :: Team 1 spreads the props on its own elements, with icons and colours.",
        "h+ h>b* b* b={...buttonProps} a+ c :: Team 2 uses simple elements.",
        "h+ h>c* c* c={...buttonProps} a+ b+ :: Team 3 builds a list for phones.",
        "h* h=bug_fixed a b c h>a* h>b* h>c* :: A mistake in the keyboard control is repaired once ...",
        "h+ a+ b+ c+ h>a+ h>b+ h>c+ :: ... and is gone in all three.",
        "h+ a+ b+ c+ :: !!Looks change with every redesign, behaviour hardly ever. So keep them apart.",
    ], { legend: "now|working" });

    rows("rs-css-scope", "Two files, both with .title", {
        global: ["Global CSS", [
            "Card.css: .title_red* | page: Card_red :: The card gets its title.",
            "Card.css: .title_red | Dialog.css: .title_blue* :: Someone writes a dialog and uses the same name.",
            "page: Card_blue! Dialog_blue :: Class names apply to the whole page. The later rule wins.",
            "fix: .card_.title_!important! :: Then the arms race begins.",
            "scope: whole_page! :: !!In global CSS, every name must be unique in the whole project.",
        ]],
        modules: ["CSS Modules", [
            "Card.module.css: .title_red* :: The same name in a module file.",
            "build: Card_title_x7k2* | JSX: styles.title :: The build makes the name unique.",
            "Dialog.module.css: .title_blue* | build: Dialog_title_p9q1* :: The dialog gets another one.",
            "page: Card_red+ Dialog_blue+ :: Nothing collides.",
            "scope: one_file+ :: !!Short names, no collisions, and unused styles leave with their component.",
        ]],
        tailwind: ["Tailwind", [
            "JSX: text-red-600* | css: .text-red-600* :: The class says what it does. The build creates it.",
            "Dialog: text-blue-600* | css: .text-red-600 .text-blue-600* :: The dialog uses another one.",
            "third_component: text-red-600* | css: +_0_bytes+ :: The third component reuses a class, and the CSS does not grow.",
            "page: Card_red+ Dialog_blue+ :: Nothing collides, because nobody defines new names.",
            "scope: one_element+ :: !!No names, no files, small CSS. The price is a long class list.",
        ]],
    }, "now|right|collision");

    rows("q-tailwind-scan", "The build reads text, not code", [
        "source: `text-${...}-600` | build: searches_words* :: The build reads your file like plain text.",
        "words: text-$ ?_\"red\" -600 | known: none! :: None of these pieces is a complete class.",
        "css: (nothing)! :: So the rule is not written into the CSS.",
        "development: red+ | why: another_page_uses_it? :: It still worked on your computer, because another file contained the full name.",
        "live: black! :: On the live page the class is missing.",
        "source: \"text-red-600\"* \"text-green-600\"* | known: both+ :: Write both names in full and choose with a ternary.",
        "css: .text-red-600+ .text-green-600+ :: !!A class that is not written out does not exist.",
    ], "now|found|missing|by accident");

    flow("q-dark-tokens", "Roles between components and colours", "c:Card@0,0.2 b:Button@0,1.4 s:--surface@1.6,0.2 t:--brand@1.6,1.4 w:light@3.2,0.2 d:dark@3.2,1.4", "c>s b>t s>w t>w s>d t>d", [
        "c b s t w d s>w~ t>w~ s>d~ t>d~ :: Components know only roles: `--surface` and `--brand`.",
        "c+ b+ s* t* s>w* t>w* w* s=white t=blue d s>d~ t>d~ :: In the light theme, the roles point to light values.",
        "d* d=data-theme_=_dark s t s>w~ t>w~ c b w :: The user switches: one attribute on `<html>` changes.",
        "d+ s>d* t>d* s* t* s=dark_grey t=light_blue s>w~ t>w~ c b w :: The roles now point to other values.",
        "c+ b+ s+ t+ d+ s=dark_grey t=light_blue s>w~ t>w~ w s>d+ t>d+ :: All components follow. None was changed, and React did not even render them.",
        "c+ b+ s+ t+ d+ w+ :: !!Give components roles, not colours. A theme is then just another table of values.",
    ], { legend: "now|valid" });

    rows("rs-a11y-tree", "What reaches a screen reader?", [
        "html: <div_onClick>X</div>* | role: none! | name: X! | keyboard: no! :: A clickable `div`: a letter without meaning.",
        "html: <button>X</button>* | role: button+ | name: X! | keyboard: yes+ :: A real button: role and keyboard for free. But \"X\" is no name.",
        "html: <button_aria-label=Close>* | role: button+ | name: Close+ | keyboard: yes+ :: Now all three are right.",
        "html: <input>* | role: textbox+ | name: none! :: An input without a label: \"edit text\". For what?",
        "html: <label>Mail<input></label>* | role: textbox+ | name: Mail+ :: With a label it has a name.",
        "state: aria-invalid* described_by_error* | read_out: Mail,_invalid,_Please_enter...+ :: Connected errors are read out with the field.",
        "check: role name state keyboard :: !!Ask four questions about every element. Real HTML answers three of them by itself.",
    ], "element|good|missing");

    rows("q-div-button", "Rebuilding a button by hand", [
        "div: onClick+ | role: -! | focus: -! | Enter: -! | Space: -! :: The start: only the mouse works.",
        "div: onClick+ | role: button* | focus: -! | Enter: -! | Space: -! :: `role=\"button\"`: now it is announced.",
        "div: onClick+ | role: button+ | focus: tabIndex_0* | Enter: -! | Space: -! :: `tabIndex={0}`: now Tab reaches it.",
        "div: onClick+ | role: button+ | focus: tabIndex_0+ | Enter: onKeyDown* | Space: onKeyDown* :: Key handling, including `preventDefault`, or Space scrolls the page.",
        "div: disabled?! form_submit?! high_contrast?! :: And there is more: disabled, forms, high contrast.",
        "button: everything+ | code: 1_word+ :: `<button>` can do all this since 1995.",
        "rule: HTML_first ARIA_second :: !!The best ARIA is the ARIA you do not need.",
    ], "added now|works|missing");

    flow("q-dialog-focus", "Where is the focus?", "b:Delete_button@0,0.7 d:dialog@1.7,0.7 y:Cancel@3.3,0.1 z:Delete@3.3,1.3", "b>d d>y y>z z>y d>b", [
        "b* d~ y~ z~ b>d~ d>y~ y>z~ z>y~ d>b~ b=focus :: The user presses Enter on \"Delete\".",
        "b b>d* d* d=showModal() y z y>z~ z>y~ d>y~ d>b~ :: The dialog opens above everything. The page behind is unreachable.",
        "d+ d>y* y* y=focus z b y>z~ z>y~ d>b~ :: The browser moves the focus **into** the dialog.",
        "d+ y>z* z* z=focus y b z>y~ d>b~ :: Tab: the next button.",
        "d+ z>y* y* y=focus z b d>b~ :: Tab again: the focus stays inside. The page behind gets nothing.",
        "d! d=Escape y z b d>b~ y>z~ z>y~ :: Escape closes it and fires `close`, so your state follows.",
        "d~ y~ z~ b>d~ d>y~ y>z~ z>y~ d>b~ b* b=focus_is_back :: The focus returns to the button where it came from.",
        "b+ d+ y+ z+ :: !!Four rules, and `showModal()` keeps them all. Use the platform.",
    ], { legend: "focus|open|closing" });

    seq("q-live-region", "A quiet change on the page", "User|Page|Screen reader", [
        "1>2 role=status, empty :: The region exists from the beginning. The screen reader notes it.",
        "0>1 types \"ap\" :: The focus is in the search field.",
        "1>2 \"a, p\" :: The reader repeats the letters.",
        "@1 list gets shorter :: The list changes. Without help, nobody would notice.",
        "@1 region: \"2 results\" :: The text in the region changes.",
        "1>2 content changed :: The reader hears of the change ...",
        "2>0 \"2 results\" :: !!... and reads it out as soon as the user pauses. First the empty region, then the text.",
    ], { gap: 250 });

    flow("rs-test-flow", "A test uses the page like a person", "t:Test@0,0.8 s:Screen@1.6,0.8 c:Component@3.2,0.2 m:MSW@3.2,1.5", "t>s s>c c>m m>c c>s", [
        "t* t>s s>c c* c=rendered s=form m c>m~ m>c~ c>s :: `render()` puts the component into a page.",
        "t* t>s* s* t=find_\"Log_in\" s=role_+_name c m c>m~ m>c~ c>s~ :: The test searches by role and name, like a person or a screen reader.",
        "t>s* s>c* c* c=onClick t=click s m c>m~ m>c~ c>s~ :: `user.click` performs the whole action.",
        "c+ c>m* m* m=POST_/login t s m>c~ c>s~ :: The component sends a real request. MSW catches it.",
        "m+ m>c* c* c=setName t s c>m~ c>s~ :: The answer comes back.",
        "c+ c>s* s* s=Hello_Ann t m c>m~ m>c~ :: The page changes.",
        "s+ t* t=findByRole(status) t>s+ c m c>m~ m>c~ :: `findBy` waits until the greeting is there.",
        "t+ s+ c? m+ c=black_box :: !!The test never looked into the component. So you may rewrite it, and the test stays valid.",
    ], { legend: "now|ok|no|not looked at" });

    rows("q-brittle-test", "The component is rewritten", [
        "test_A: .cart_div_span | test_B: role_status | V1: span_in_div+ :: Two tests for the same promise: \"after Add there are 2 items\".",
        "test_A: pass+ | test_B: pass+ | V1: works+ :: With version 1 both are green.",
        "V2: reducer* <output>* no_classes* :: Somebody cleans up: other tags, other hooks. For the user nothing changes.",
        "test_A: FAIL! | V2: works+ :: Test A fails although nothing is broken. This is a false alarm.",
        "test_B: pass+ | V2: works+ :: Test B finds the status by its role and stays green.",
        "V3: Add_does_nothing! | test_B: FAIL+ :: And when something really breaks, test B notices it.",
        "good_test: red_when_broken+ green_when_not+ :: !!A test must fail when the behaviour changes, and only then.",
    ], "changed|right|false alarm / broken");

    seq("q-msw", "Where do you cut?", "Component|Query + fetch|MSW", [
        "0>1 useQuery([\"user\"]) :: The component asks for data.",
        "@0 Loading... :: The first test step: the loading state.",
        "1>2 GET /api/user :: Your real `fetch` runs. It leaves the app as in production.",
        "2>1 200 {\"name\":\"Ann\"} :: MSW answers instead of the server.",
        "1>0 Ann :: The normal case is tested, including the parsing.",
        "@2 server.use(500) :: For the next test: the same URL, another answer.",
        "1>2 GET /api/user :: The same code runs again.",
        "2>1 500 :: Now an error.",
        "1>0 Server says 500 :: !!Your error handling has really run. If you had replaced `api.js`, this code would never have been tested.",
    ], { gap: 260 });

    rows("q-test-levels", "Three levels for one cart", [
        "rule: total(items,_coupon)* | feature: - | journey: - :: The rule is a function. Test it with many cases, in milliseconds.",
        "rule: empty+ amount+ rounding+ | feature: Add_shows_total* :: The feature: is the button connected with the total?",
        "rule: 40_cases+ | feature: 6_cases+ | journey: search_add_pay* :: The journey: does everything work together, once?",
        "bug: rounding* | found_by: rule+ | after: 5_ms+ :: A rounding mistake is found on the lowest level, at once.",
        "bug: button_not_connected* | found_by: feature+ | after: 200_ms+ :: A missing connection on the second.",
        "bug: API_field_renamed* | found_by: journey+ | after: 20_s+ :: A wrong agreement with the server only at the top.",
        "amount: many_small some_medium few_large :: !!Test each risk on the lowest level that can show it.",
    ], "now|found");

    rows("rs-e2e-wait", "await expect(cart).toHaveText(\"2 items\")", [
        "page: Loading... | test: looks* | time: 0_ms :: The test looks for the first time.",
        "page: Loading... | test: not_yet? | time: 0_ms :: The text does not fit. A fixed check would fail here.",
        "page: Loading... | test: looks_again* | time: 100_ms :: Playwright tries again, with a **new** search for the element.",
        "page: 1_item | test: not_yet? | time: 250_ms :: Something appears, but it is not right yet.",
        "page: 2_items+ | test: looks_again* | time: 420_ms :: The server has answered.",
        "page: 2_items+ | test: pass+ | time: 420_ms :: It fits. Go on at once, without a wasted second.",
        "limit: 5_s | then: FAIL_with_the_last_text! :: Only after the time limit does it fail, and it says what it saw last.",
        "wait_for: a_condition not_for: a_time :: !!Fast on good days, patient on bad ones.",
    ], "now|fits|fails|not yet");

    bars("q-flaky", "Server time and fixed waiting (ms)", [
        "server=300+ fixed_wait=2000 :: A normal run: the server needs 300 ms. The test waits 2000.",
        "server=300+ fixed_wait=2000? wasted=1700! :: 1.7 seconds are wasted, in every single test.",
        "server=2600! fixed_wait=2000 :: Every tenth run: the server is slow. Now 2000 is too short, and the test fails.",
        "server=2600! fixed_wait=5000? :: \"Then let's wait five seconds!\" Now all tests are slow.",
        "server=300+ condition=350+ :: With a condition, a normal run takes 350 ms ...",
        "server=2600 condition=2650+ :: ... and a slow one 2650. Both pass.",
        "server=2600 condition=2650+ :: !!No fixed number is right for both cases. A condition is.",
    ], "now|good|bad|waiting");

    rows("q-shared-data", "Three tests at the same time", {
        shared: ["One customer", [
            "customer: test@ | orders: 0 :: All tests use the same customer.",
            "test_1: places_an_order* | orders: 1 :: Test 1 orders and expects 1.",
            "test_2: places_an_order* | orders: 2 :: Test 2 runs at the same moment.",
            "test_1: sees_2_expected_1! :: Test 1 counts and fails.",
            "alone: pass+ | together: FAIL! :: Run alone, each of them is green. This is the typical sign.",
            "cause: shared_data! :: !!Tests that share data are not independent.",
        ]],
        own: ["Own customers", [
            "test_1: customer_1* | test_2: customer_2* :: Every test creates its own customer through the API.",
            "customer_1: 1_order+ | customer_2: 1_order+ :: Each one orders.",
            "test_1: sees_1+ | test_2: sees_1+ :: Each one sees only its own data.",
            "order: any+ | parallel: 10_workers+ :: They can run in any order and at the same time.",
            "cleanup: every_night :: !!Own data costs one line per test and saves hours of searching.",
        ]],
    }, "now|good|fails");

    flow("rs-debug-path", "Follow the wrong value backwards", "e:Event@0,0.6 s:State@1.3,0.6 p:Props@2.6,0.6 j:JSX@3.9,0.6 v:Screen@5.1,0.6", "e>s s>p p>j j>v", [
        "e s p j v! v=price_not_a_number :: The screen shows \"not_a_number\". Do not change anything yet.",
        "j* j>v v! j={price_*_amount} e s p :: The JSX multiplies two values. Which one is wrong?",
        "p* p>j j? p=price:_empty v! e s :: DevTools, Components tab: `price` is `undefined`.",
        "s* s>p p! s={_cost:_9_} p=price:_empty j? v! e :: The state has `cost`, but no `price`.",
        "e* e>s s! e=API_answer s={_cost:_9_} p! j? v! :: Where does the state come from? From the API. It renamed the field.",
        "e+ s! s=here_is_the_border p! j? v! :: Before this point everything is right, after it everything is wrong. Found.",
        "e+ s+ p+ j+ v+ s=check_with_Zod v=9 :: Repair it here, and add a check at the border.",
        "e+ s+ p+ j+ v+ :: !!Go backwards until the value is right. The mistake lies between the last right and the first wrong place.",
    ], { px: 145, legend: "looking|right|wrong|affected" });

    rows("q-strict-double", "The second click under StrictMode", {
        impure: ["old.push(item)", [
            "state: A=[book]+ :: After the first click there is one book.",
            "call_1: update(A)* | A: [book,_book]! | result: [book,_book] :: The function changes A **and** returns a copy.",
            "call_2: update(A)* | A: [book,_book,_book]! | result: 3_books! :: StrictMode calls it again, with the same A. But A has already been changed.",
            "screen: 3! | expected: 2 :: React uses the second result.",
            "production: 2? | hidden: yes! :: In production it is called once, and the bug hides, until React repeats a render.",
            "guilty: push! :: !!The double call is a test: a pure function gives the same result twice.",
        ]],
        pure: ["[...old, item]", [
            "state: A=[book]+ :: The same start.",
            "call_1: update(A)* | A: [book]+ | result: [book,_book] :: The function only reads A.",
            "call_2: update(A)* | A: [book]+ | result: [book,_book]+ :: The second call gives exactly the same.",
            "screen: 2+ :: Everything is right.",
            "double_call: harmless+ :: !!Pure functions may be called as often as you like.",
        ]],
    }, "now|right|wrong|by luck");

    bars("q-profiler", "Typing two letters: time per render (ms)", [
        "input=1* :: You record two key presses with the Profiler.",
        "input=1 chart=20! :: The input is fast. The chart needs 20 ms, on every key.",
        "input=1 chart=20! one_frame=16 :: A frame has 16 ms. So every key press costs one picture.",
        "chart=20? :: Why did it render? Not its props, not its state. \"The parent component rendered.\"",
        "input=1* chart=20 :: Its parent holds the text of the input. The chart does not need it.",
        "input=1+ chart=0+ :: Move the state into its own small component. The chart is no longer below it.",
        "input=1+ chart=0+ :: !!Measure, find the widest bar, ask why it rendered, then change the structure.",
    ], "now|good|too slow|why?");
    rows("rs-strategies", "One page, one slow query (800 ms)", {
        csr: ["CSR: browser", [
            "0_ms: request* | user_sees: nothing :: The browser asks for the page.",
            "100_ms: empty_HTML+ | user_sees: white! :: An empty `<div id=\"root\">` arrives.",
            "600_ms: JavaScript* | user_sees: spinner? :: The code is loaded and started. Only now is the query sent.",
            "1500_ms: data* | user_sees: spinner? :: The query takes its 800 ms.",
            "1600_ms: content+ | clickable: yes+ :: Everything appears at the same time.",
            "good_for: behind_a_login :: !!Simple and cheap to operate, but the first view waits for everything.",
        ]],
        ssr: ["SSR: per request", [
            "0_ms: request* | server: query_runs* | user_sees: nothing :: The server starts at once with the query.",
            "800_ms: server_renders* | user_sees: white! :: The user waits for the slowest part.",
            "900_ms: full_HTML+ | user_sees: content+ | clickable: no! :: Everything is visible.",
            "1300_ms: JavaScript+ hydrated+ | clickable: yes+ :: And now it reacts too.",
            "good_for: personal_and_fresh :: !!Content before JavaScript. But the slowest query decides.",
        ]],
        stream: ["Streaming", [
            "0_ms: request* | server: query_runs* :: The query starts at once.",
            "100_ms: shell+ | user_sees: heading+ placeholder? :: The fast part is sent without waiting.",
            "500_ms: JavaScript+ | clickable: shell+ :: The shell already reacts.",
            "900_ms: slow_part+ | user_sees: content+ :: The rest arrives in the **same** response and replaces the placeholder.",
            "good_for: pages_with_slow_parts :: !!Every part arrives as soon as it is ready.",
        ]],
        ssg: ["SSG: while building", [
            "build: query_runs* HTML_file+ :: The work was done long before the visit.",
            "0_ms: request* | from: CDN* :: The file lies on a server near the user.",
            "50_ms: full_HTML+ | user_sees: content+ :: Faster is not possible.",
            "400_ms: JavaScript+ | clickable: yes+ :: And soon it reacts.",
            "but: same_for_everybody? as_old_as_the_build? :: That is the price.",
            "good_for: blog docs landing_page :: !!Do the work once, serve it a million times.",
        ]],
    }, "now|visible|waiting time|placeholder / limit");

    grid("q-shop-strategy", "Two questions per part", [
        "part,same for all?,how old?,strategy; landing page,?,?,?; product page,?,?,?; stock level,?,?,?; order history,?,?,? :: Four parts of a shop.",
        "part,same for all?,how old?,strategy; landing page,yes*,days*,static+; product page,?,?,?; stock level,?,?,?; order history,?,?,? :: The landing page: the same for all, changes with a release.",
        "part,same for all?,how old?,strategy; landing page,yes,days,static+; product page,yes*,1 hour*,cached+; stock level,?,?,?; order history,?,?,? :: The product page: the same for all, may be an hour old.",
        "part,same for all?,how old?,strategy; landing page,yes,days,static+; product page,yes,1 hour,cached+; stock level,yes*,seconds*,streamed+; order history,?,?,? :: The stock level is only a small part of that page. It is streamed into it.",
        "part,same for all?,how old?,strategy; landing page,yes,days,static+; product page,yes,1 hour,cached+; stock level,yes,seconds,streamed+; order history,NO*,-,streamed+ :: The order history is personal.",
        "part,strategy; landing page,static+; product page,cached+; stock level,streamed+; order history,streamed+ :: !!Decide per part, not per app and not even per page.",
    ], "asking|decided");

    seq("q-stream-slow", "The same response in two pieces", "Browser|Server|Database", [
        "0>1 GET /book/7 :: One request.",
        "1>2 reviews? (slow) :: The server starts the slow query ...",
        "@1 heading is ready :: ... and has already rendered the heading.",
        "1>0 <h1>Book</h1> + placeholder :: Because of `<Suspense>` it may send this part now. The connection stays open.",
        "@0 user reads the heading :: The user sees something after a few milliseconds.",
        "2>1 reviews :: The query is finished.",
        "1>0 <p>reviews</p> + tiny script :: The rest follows in the same response. A small script puts it in the right place.",
        "@0 placeholder replaced :: !!The query is as slow as before. But nobody waits for it any more.",
    ], { gap: 260 });

    flow("rs-hydration", "Dead HTML comes to life", "h:Server_HTML@0,0.2 c:React_in_the_browser@0,1.5 d:Compare@2.2,0.85", "h>d c>d", {
        same: ["Both sides agree", [
            "h c~ d~ h>d~ c>d~ h=<button>5</button> :: The server HTML is visible. A click does nothing yet.",
            "h c* d~ h>d~ c>d~ c=JavaScript_loaded :: The JavaScript arrives, and React renders the app.",
            "h* c* d* h>d* c>d* h=5 c=5 d=5_===_5 :: React compares its result with the existing HTML.",
            "h+ c+ d+ h>d+ c>d+ d=equal h=stays :: Equal: the HTML stays as it is.",
            "h+ c+ d+ h=+_onClick :: Only the event handlers are attached.",
            "h+ c+ d+ h=6 :: Now a click works.",
            "h+ c+ d+ :: !!Hydration does not build the page again. It connects what is already there.",
        ]],
        diff: ["Both sides differ", [
            "h c~ d~ h>d~ c>d~ h=10:00:00 :: The server has written its time into the HTML.",
            "h c* d~ h>d~ c>d~ c=10:00:02 :: Two seconds later the browser renders.",
            "h* c* d! h>d* c>d* h=10:00:00 c=10:00:02 d=different :: The texts are not equal: a mismatch.",
            "h! c* d! h>d~ c>d~ h=thrown_away c=10:00:02 :: React no longer trusts the HTML and throws it away.",
            "h* c+ d~ h>d~ c>d~ h=rendered_again :: The part is built from scratch: slower, and it may flicker.",
            "h! d! h>d~ c>d~ c :: !!The first render in the browser must give the same as the server. Time, random numbers and `window` break this.",
        ]],
    }, { legend: "now|fine|mismatch" });

    rows("q-two-pass", "Showing the time without a mismatch", [
        "server: --:--+ | browser: - :: The server renders a neutral placeholder.",
        "server: --:-- | browser: --:--* :: First render in the browser: the state is still `null`, so the same placeholder.",
        "compare: equal+ | hydration: fine+ :: No difference, no mismatch.",
        "effect: setTime(now)* | runs: only_in_the_browser :: After hydration, the effect runs.",
        "browser: 10:00:02+ | second_render: yes :: The second render shows the real time.",
        "layout: reserve_the_width? :: Give the placeholder the same width, or the page jumps.",
        "first: agree+ | then: be_exact+ :: !!Both sides agree on something neutral. The browser adds the truth afterwards.",
    ], "now|good|bad|remember");

    flow("q-browser-only", "One component, two places", "s:Server@0,0.2 p:Suspense@1.6,0.2 c:Chart@3.2,0.2 b:Browser@0,1.7 w:window@3.2,1.7", "s>p p>c c>p b>p c>w", [
        "s* s>p* p c c>p~ b w b>p~ c>w~ :: The server renders the page and comes to the chart.",
        "s p p>c* c* c=use(browser()) c>p~ b w b>p~ c>w~ :: The chart says: \"I need a browser\".",
        "c? c>p* p* p=fallback s b w b>p~ c>w~ :: On the server this suspends. The fallback is sent, without an error.",
        "s+ p+ p=chart_is_loading c~ p>c~ c>p~ b w b>p~ c>w~ :: The HTML contains the placeholder.",
        "b* b>p* p p>c* c* c=use(browser()) c>p~ s w c>w~ :: In the browser the same line does nothing, and the component goes on.",
        "b+ c+ c>w* w* c=1024_px_wide p c>p~ s :: Now `window` is there, and the chart can measure.",
        "b+ p+ c+ w+ s+ c>p~ :: !!Better than crashing and better than `typeof window`: the server knows on purpose that it skips this part.",
    ], { legend: "now|done|error|skipped" });

    bars("q-dead-time", "From visible to clickable on a weak phone (ms)", [
        "download=1800* :: 900 kB of JavaScript over a slow connection.",
        "download=1800 hydrate=1200* :: Then 4,000 components are run once.",
        "total=3000! :: Three seconds in which the page looks ready, but no button works.",
        "total=3000! split_into_areas=1900? :: `<Suspense>` areas are hydrated one by one. The clicked area goes first.",
        "total=3000! split_into_areas=1900 static_parts_on_the_server=450+ :: Static parts stay on the server: 180 kB and 300 components are left.",
        "before=3000! after=450+ :: !!The HTML is not the problem. Send less JavaScript.",
    ], "adding|good|too long|better");

    flow("rs-rsc-border", "What crosses the border?", "d:Database@0,0.2 p:Page@1.4,0.2 l:Date_library@0,1.5 r:Result@2.9,0.2 b:AddToCart@1.4,1.5 u:Browser@4.3,0.8", "d>p l>p p>r p>b r>u b>u", [
        "d p l r b u p=server b=\"use_client\" :: The page runs on the server. The button is marked with `\"use client\"`.",
        "d* d>p* p* p=await_db... l r b u b=\"use_client\" :: The page asks the database directly.",
        "l* l>p* p* l=70_kB d+ p=formats_dates r b u b=\"use_client\" :: It uses a big library.",
        "p+ p>r* r* r=<ul><li>... d l b u b=\"use_client\" :: Only the **result** leaves the server.",
        "r+ r>u* u* u=shows_the_list d~ l~ d>p~ l>p~ p b b=\"use_client\" :: Database and library stay behind. The browser never sees them.",
        "p p>b* b* b>u* u* b=JavaScript_+_{id:7} r+ d~ l~ d>p~ l>p~ :: The button is different: its code and its props are sent.",
        "u+ r+ b+ p+ u=1_small_script d~ l~ d>p~ l>p~ :: The browser gets finished content and one small interactive island.",
        "d+ l+ p+ r+ b+ u+ :: !!`\"use client\"` is the door. Results and data go through it, code only for what really must react.",
    ], { px: 158, legend: "now|done" });

    flow("q-children-hole", "Import or children?", "", "", {
        imp: ["Import in the client file", [
            "p c a c=\"use_client\" :: The box needs state, so it is a client component.",
            "c* c>a* a c=import_Article :: It imports the article.",
            "c a! c>a a=becomes_client_code! p :: Everything that a client file imports becomes client code.",
            "a! a=markdown_library_too! c p :: With all its libraries, and without access to the database.",
            "a! c p :: !!An import pulls code over the border.",
        ], "p:Page@1,0 c:Collapse@1,1.1 a:Article@1,2.2", "p>c c>a"],
        kids: ["Passed as children", [
            "p c a c=\"use_client\" p=server :: The page is a Server Component and knows both.",
            "p* p>a* a* a=rendered_here c :: It renders the article on the server ...",
            "p+ a+ a>c* c* a=finished_result c=children p :: ... and hands the **result** into the hole of the box.",
            "c* c=opens_and_closes a+ p :: The box has state, but does not know what is inside.",
            "c+ a+ p+ c=2_kB a=0_kB_of_code :: Only the code of the box is sent.",
            "p+ c+ a+ :: !!A client component may show server content, if it gets it handed over.",
        ], "p:Page@1,0 c:Collapse@0,1.5 a:Article@2,1.5", "p>c p>a a>c"],
    }, { py: 66, legend: "now|good|unwanted" });

    rows("q-request-cache", "getUser() is called three times", [
        "request_1: Header* | memory: empty~ | queries: 0 :: The header calls `getUser()`.",
        "request_1: Header | memory: user* | queries: 1* :: The first call asks the database, and the result goes into the memory of this request.",
        "request_1: Header Page* Footer* | memory: user+ | queries: 1+ :: Page and footer call it too, and get the stored result.",
        "request_1: finished | memory: thrown_away~ :: The response is sent, and the memory is gone.",
        "request_2: another_visitor* | memory: empty~ :: The next visitor starts with an empty memory.",
        "request_2: Header | memory: other_user+ | queries: 2 :: So nobody can ever see the user of somebody else.",
        "cache(): one_request | \"use_cache\": many_visitors :: !!Load data where you need it. `cache` makes sure that it happens once per request.",
    ], "now|from memory");

    flow("rs-app-router", "From /products/7 to /products/8", "r:layout.js@0,1 s:(shop)/layout@1.5,1 g:loading.js@3.1,0.1 p:page.js@3.1,1 e:error.js@3.1,1.9", "r>s s>g s>p s>e", [
        "r* s g~ p e~ s>g~ s>e~ r=<html> :: The URL is `/products/7`. The outermost frame first.",
        "r+ s* r>s* s=menu_+_footer p g~ e~ s>g~ s>e~ :: Then the layout of the group `(shop)`. The group name is not in the URL.",
        "r+ s+ g* s>g* g=visible p? p=await_... e~ s>e~ :: The page waits for data, so `loading.js` is shown.",
        "r+ s+ p+ s>p+ p=id_7 g~ s>g~ e~ s>e~ :: The data is there, and the page replaces the placeholder.",
        "r+ s+ p* s>p* p=id_8 r=stays s=stays g~ s>g~ e~ s>e~ :: Click on another product: the layouts stay, with their state.",
        "r+ s+ p! e* s>e* p=throws e=\"Try_again\" g~ s>g~ :: If the page fails, `error.js` takes its place. Menu and footer go on working.",
        "r+ s+ g+ p+ e+ :: !!Files with special names become layout, `Suspense` and error boundary. You arrange folders, and Next.js builds the tree.",
    ], { px: 165, py: 72, legend: "now|visible|failed|waiting" });

    rows("q-dashboard-stream", "Three widgets: 1, 2 and 3 seconds", {
        serial: ["await, await, await", [
            "sales: loading* | stock: not_started~ | news: not_started~ | page: empty :: The page waits for sales.",
            "time: 1_s | sales: ready+ | stock: loading* | news: not_started~ :: Only then does it start stock.",
            "time: 3_s | sales: ready+ | stock: ready+ | news: loading* :: And then news.",
            "time: 6_s | sales: ready+ | stock: ready+ | news: ready+ | page: visible+ :: After 1 + 2 + 3 seconds the user sees something.",
            "first_view: 6_s! :: !!Three requests that do not need each other, one after the other.",
        ]],
        together: ["Promise.all", [
            "sales: loading* | stock: loading* | news: loading* | page: empty :: All start together.",
            "time: 1_s | sales: ready? | stock: loading* | news: loading* | page: empty! :: Sales is ready, but must wait.",
            "time: 3_s | sales: ready+ | stock: ready+ | news: ready+ | page: visible+ :: The slowest one decides.",
            "first_view: 3_s? :: Better.",
            "first_view: 3_s? :: !!The sum has become the maximum. But everybody still waits for the slowest.",
        ]],
        stream: ["Suspense for each", [
            "sales: loading* | stock: loading* | news: loading* | page: frame+ :: The frame with three placeholders is visible at once.",
            "time: 1_s | sales: visible+ | stock: loading* | news: loading* :: Sales appears.",
            "time: 2_s | sales: visible+ | stock: visible+ | news: loading* :: Stock follows.",
            "time: 3_s | sales: visible+ | stock: visible+ | news: visible+ :: And news.",
            "first_view: 0_s+ | first_content: 1_s+ :: !!Every widget has its own speed. The slow one bothers nobody.",
        ]],
    }, "loading|visible|too late|could be better");

    flow("q-route-groups", "Pages that share a frame", "r:layout.js@1.6,0 s:(shop)/layout@0.2,1.1 a:(auth)@1.7,1.1 m:admin/layout@3.1,1.1 x:/products@0.2,2.2 y:/login@1.7,2.2 z:/admin@3.1,2.2", "r>s r>a r>m s>x a>y m>z", [
        "r+ s a m x y z r=<html>_only :: The outermost layout contains only what is really the same everywhere.",
        "r+ s* r>s* s=menu,_footer x* s>x* a m y z :: The shop pages get their own group with a frame.",
        "r+ a* r>a* a=no_layout y* a>y* s+ x+ m z :: Login: a group without a layout. No menu, no footer.",
        "r+ m* r>m* m=sidebar,_role_check z* m>z* s+ x+ a+ y+ :: Admin: a real folder, because `/admin` should be in the URL.",
        "x* x=URL:_/products y* y=URL:_/login r s a m z :: `(shop)` and `(auth)` do not appear in the address.",
        "m? m=check_is_not_enough z* z=check_again r s a x y :: Important: the layout check hides pages. The data needs its own check.",
        "r+ s+ a+ m+ x+ y+ z+ :: !!First ask which pages share a frame. The folders follow from that.",
    ], { py: 70, px: 158, legend: "now|done|no|careful" });

    seq("rs-server-function", "Renaming a product", "Browser|Next.js|Database|Attacker", [
        "0>1 submit: id 1, \"Atlas\" :: The form calls the Server Function. In truth it is a POST request.",
        "@1 who? valid? allowed? :: First the three checks.",
        "1>2 UPDATE product 1 :: Then the change.",
        "@1 updateTag(product-1) :: The cached entry expires.",
        "1>2 SELECT product 1 :: The page is rendered again with the new value.",
        "1>0 { ok: true } + new page :: Answer and new view come back together.",
        "3>1 curl: id 1, \"Hacked\" :: Somebody calls the same address without your form.",
        "@1 who? nobody! :: The checks are **inside** the function, so they run here too.",
        "1>3 { error: Please log in } :: !!Convenient like a local call, public like an API. Never forget the second part.",
    ], { gap: 215 });

    rows("q-object-check", "User 2 calls deleteInvoice(1)", {
        unsafe: ["Only a login check", [
            "caller: user_2 | wants: delete_invoice_1 | owner: user_1 :: User 2 has guessed the number.",
            "logged_in?: yes+ :: The function asks: is somebody logged in? Yes.",
            "delete(1): done! :: And deletes.",
            "invoice_1: gone! | owner: user_1! :: The invoice of another customer is gone.",
            "ids: 1! 2! 3! 4! ... :: A loop is enough to delete all.",
            "question: wrong! :: !!\"Are you logged in?\" is not \"may you do this?\".",
        ]],
        safe: ["Check the object", [
            "caller: user_2 | wants: delete_invoice_1 | owner: user_1 :: The same attack.",
            "logged_in?: yes+ :: First question: yes.",
            "action: load_invoice_1* | owner_===_caller?: 1_===_2* :: Second question: does it belong to you?",
            "answer: not_found+ | invoice_1: safe+ :: No. The answer is the same as for a number that does not exist, so nothing is given away.",
            "query: WHERE_id=1_AND_owner=2* | rows: 0+ :: Even safer: put the owner into the query. Then the check cannot be forgotten.",
            "question: right+ :: !!Check each object, each time, on the server.",
        ]],
    }, "now|ok|damage");

    flow("q-redirect", "Who catches the redirect?", "", "", {
        wrong: ["redirect inside try", [
            "c r k n c=create() r=redirect k=your_catch n=Next.js :: `redirect()` works by throwing a special error.",
            "c+ c>r* r* r=throws k n :: The post is saved, and `redirect` throws.",
            "r* r>k* k* k=catches_it! n :: The closest `catch` is yours.",
            "k! k=\"Could_not_save\" n~ k>n~ r c+ :: It believes that there was a real error.",
            "k! n~ k>n~ c+ c=saved! :: The user reads \"Could not save\", tries again, and creates a second post.",
            "k! c+ r k>n~ n~ :: !!A wide `try` catches things that are not errors.",
        ], "c:create@0,0.6 r:redirect@1.4,0.6 k:catch@2.8,0.6 n:framework@4.2,0.6", "c>r r>k k>n"],
        right: ["redirect after try", [
            "c k r n c=create() :: Only the risky step is inside `try`.",
            "c+ c>r* r* r=throws k n c>k~ k=only_for_create() :: Saved. `redirect` stands behind the block.",
            "r+ r>n* n* n=catches_it k c+ c>k~ :: Nothing is in the way: Next.js gets the special error.",
            "n+ n=/posts/7 r+ c+ k c>k~ :: The browser goes to the new page.",
            "c! c>k* k* k=\"Could_not_save\" r~ c>r~ r>n~ n :: If saving really fails, your `catch` reacts. And only then.",
            "c+ k+ r+ n+ :: !!Keep `try` blocks small, and `redirect` outside.",
        ], "c:create@0,0.2 k:catch@1.6,1.6 r:redirect@1.6,0.2 n:framework@3.2,0.2", "c>r c>k r>n"],
    }, { px: 150, legend: "now|good|wrong" });

    rows("rs-ppr", "How /products/7 is delivered", [
        "build: nav* h1* product_7_(cached)* cart? :: While building, Next.js renders everything that does not need a visitor.",
        "build: shell:_nav_+_h1_+_product+ hole:_cart? :: The cart needs cookies. In its place there is a hole with the fallback.",
        "visit_0_ms: request* | from: CDN_or_cache :: A visitor comes.",
        "visit_20_ms: shell+ | user_sees: Book+ Loading_your_cart...? :: The shell is delivered at once.",
        "visit_20_ms: server: cookies()* Cart* :: At the same time, the server works on the hole.",
        "visit_120_ms: cart:_3+ | response: the_same+ :: The result is streamed into the same response.",
        "one_hour_later: product_7? | renewed: in_the_background* :: `cacheLife(\"hours\")` renews the cached part.",
        "parts: static+ cached+ dynamic+ | on: one_page+ :: !!You no longer choose per page. Each part gets the strategy that fits.",
    ], "now|ready|-|hole / old");

    rows("q-update-revalidate", "The product is renamed from v1 to v2", {
        update: ["updateTag", [
            "cache: v1+ | database: v1 :: The cache holds the old value.",
            "action: rename* | database: v2* :: The user renames their product.",
            "updateTag: product-7* | cache: expired! :: The entry is no longer valid at all.",
            "same_response: loads_v2* | user_waits: a_moment? :: The page is rendered again and must load.",
            "user_sees: v2+ | cache: v2+ :: The user sees their own change at once.",
            "for: own_changes+ :: !!Right immediately, and somebody waits a moment for it.",
        ]],
        reval: ["revalidateTag(tag, \"max\")", [
            "cache: v1+ | database: v1 :: The cache holds the old value.",
            "job: import* | database: v2* :: At night, 5,000 products are imported.",
            "revalidateTag: products* | cache: v1_(old)? :: The entries are marked as old, but kept.",
            "visitor_1: gets_v1_at_once? | background: loads_v2* :: The first visitor gets the old value, and the new one is loaded in the background.",
            "visitor_2: v2+ | cache: v2+ :: The next one gets the new value.",
            "for: background_changes+ :: !!Nobody waits, and one visitor sees the old value once more.",
        ]],
    }, "now|current|invalid|old");

    rows("q-foreign-cache", "Two visitors, one cached greeting", [
        "key: (no_arguments)* | cache: empty~ :: The function has no arguments, so there is only **one** key.",
        "visitor: Ann* | cache: Hello_Ann* | sees: Hello_Ann+ :: Ann comes first and fills the entry.",
        "visitor: Bob* | key: (no_arguments) | cache: Hello_Ann :: Bob comes. The same key.",
        "visitor: Bob | sees: Hello_Ann! :: He sees the name of a stranger. With invoices this would be a disaster.",
        "key: (Ann)* | cache: (Ann)_Hello_Ann+ | visitor: Ann :: Better: the person is an argument, so it is part of the key.",
        "key: (Bob)* | cache: (Ann)_Hello_Ann+ (Bob)_Hello_Bob+ :: Everyone has their own entry.",
        "best: do_not_cache+ stream_it+ :: Even better for personal things: do not cache them at all.",
        "ask: may_everyone_with_these_arguments_see_this? :: !!Ask this question at every `\"use cache\"`.",
    ], "now|right|foreign data");

    flow("q-page-plan", "A news page, part by part", "h:Header@0,0 a:Article@0,0.95 r:Readers_now@0,1.9 g:Hello_Ann@1.7,0 l:Related@1.7,0.95 f:Footer@1.7,1.9 s:Shell@3.5,0.5 d:Streamed@3.5,1.6", "h>s a>s l>s f>s g>d r>d", [
        "h a r g l f s d h>s~ a>s~ l>s~ f>s~ g>d~ r>d~ :: Six parts. Ask for each: personal? How old may it be?",
        "h* f* h=static f=static h>s* f>s* s* a r g l d a>s~ l>s~ g>d~ r>d~ :: Header and footer: the same for all, never old. Nothing to do.",
        "a* a=cacheTag a>s* s* h+ f+ r g l d l>s~ g>d~ r>d~ :: The article changes when somebody edits it: cache it, with a tag.",
        "l* l=cacheLife(hours) l>s* s* h+ f+ a+ r g d g>d~ r>d~ :: Related articles: calculated once per hour.",
        "g* g=reads_cookies g>d* d* h+ f+ a+ l+ s+ r r>d~ :: The greeting is personal: a `<Suspense>` hole.",
        "r* r=live r>d* d* g+ h+ f+ a+ l+ s+ :: The number of readers is live: also a hole.",
        "h+ a+ r+ g+ l+ f+ s+ d+ s=arrives_at_once d=follows :: !!Four parts in the shell, two streamed. This plan takes five minutes and saves days.",
    ], { py: 74, legend: "deciding|planned" });
    rows("rs-perf-split", "Two kinds of slow", {
        load: ["Slow to load", [
            "0_s: click_on_a_link* | user_sees: white! :: A user opens the page on a phone.",
            "0-3_s: 1.2_MB_JavaScript* | user_sees: white! :: The whole app is downloaded, including pages nobody has opened.",
            "3-4_s: running_it* | user_sees: white! | LCP: 4.1_s! :: The phone needs a second to execute it.",
            "split_by_page: 0.3_MB+ | LCP: 2.2_s? :: Only the code of this page: much better.",
            "add: server_HTML+ image_right_size+ | LCP: 1.4_s+ :: HTML from the server and a smaller image do the rest.",
            "medicine: send_less send_earlier :: !!Loading problems are solved by sending less, and by starting earlier.",
        ]],
        react: ["Slow to react", [
            "key: a* | work: whole_page_renders* :: The page is loaded. The user types a letter.",
            "key: a | work: 5,000_rows* | INP: 380_ms! :: Five thousand rows are calculated for one letter.",
            "state: moved_down* | work: only_the_table? | INP: 260_ms! :: Step one: the state lives only where it is needed.",
            "rows: only_30_visible* | INP: 40_ms+ :: Step two: only the visible rows.",
            "INP: 40_ms+ | feeling: immediate+ :: Below 100 ms it feels immediate.",
            "medicine: do_less do_it_later :: !!Reaction problems are solved by doing less work per click. A smaller download changes nothing here.",
        ]],
    }, "now|good|too slow|better");

    bars("q-bundle", "JavaScript on the first page (kB)", [
        "all=1200! :: Everything in one file.",
        "all=1200 charts=420* :: Who needs the charts? Only `/reports`. They move to that page.",
        "all=1200 without_charts=780? :: One line of code: `lazy: () => import(...)`.",
        "without_charts=780 editor=280* :: The editor? Only after a click on \"edit\".",
        "without_editor=500? pages=260* :: Eight pages, but only one is open.",
        "all=1200! first_page=273+ :: A quarter is left. The rest comes when it is needed.",
        "all=1200! first_page=273+ :: !!Ask for each block: does everybody need it on the first page?",
    ], "asking|result|too much|on the way", " kB");

    bars("q-perf-ladder", "Milliseconds until the letter appears", [
        "start=140! one_frame=16 :: 140 ms per key. You feel that clearly.",
        "start=140 state_down=100? one_frame=16 :: Step 1: the state moves next to the table. The rest of the page rests.",
        "state_down=100 visible_rows=0.6+ one_frame=16 :: Step 2: 30 rows instead of 5,000. Far below one frame.",
        "state_down=100 deferred=0.5+ one_frame=16 :: Step 3 would be an alternative: the letter at once, the table later.",
        "visible_rows=0.6+ one_frame=16 :: Which one? Step 2 also makes scrolling faster, so it wins.",
        "visible_rows=0.6+ one_frame=16 :: !!Go from cheap to expensive, measure after each step, and stop when it is good enough.",
    ], "now|good enough|too slow|better", " ms");

    rows("q-layout-shift", "An image arrives late", {
        without: ["Without a size", [
            "page: title text button | image: unknown_size? :: The HTML is here. The browser does not know how high the image will be.",
            "page: title [0_px] text* button* :: So it reserves nothing. The user starts to read.",
            "image: arrives_600_px* | text: pushed_down! | button: pushed_down! :: The image comes, and everything below jumps.",
            "finger: taps_on_Cancel* | hits: Buy! :: In the worst case the user taps on something else.",
            "CLS: 0.35! :: !!Whatever arrives late and has no place reserved pushes the rest away.",
        ]],
        with: ["With width and height", [
            "page: title text button | image: 1200_x_600+ :: The size stands in the HTML.",
            "page: title [reserved]+ text button :: The browser calculates the shape and keeps the place free.",
            "image: arrives* | text: stays+ | button: stays+ :: The image appears in its frame. Nothing moves.",
            "advert: min-height_250+ :: The same trick for adverts and late parts.",
            "CLS: 0+ :: !!Two attributes. Hardly any improvement is cheaper.",
        ]],
    }, "now|stable|jumps|unknown");

    flow("rs-xss", "A comment with a surprise", "u:Attacker@0,0.8 d:Database@1.4,0.8 r:React@2.8,0.1 h:raw_HTML@2.8,1.6 v:Visitor@4.3,0.8", "u>d d>r d>h r>v h>v", [
        "u* u=<img_onerror=steal()> d r h v :: An attacker writes a comment that contains HTML.",
        "u+ u>d* d* d=saved_as_text r h v :: It is saved. In the database it is only text, so nothing bad has happened yet.",
        "d+ d>r* r* r={comment} h v d>h~ h>v~ :: Way 1: `{comment}` in JSX.",
        "r+ r>v+ v+ v=reads_strange_text r=shown_as_text d+ d>h~ h>v~ h :: React escapes the `<`. The visitor reads strange text, and nothing runs.",
        "d* d>h* h* h=dangerouslySet... d>r~ r>v~ r v :: Way 2: the comment is inserted as raw HTML.",
        "h! h>v! v! v=script_runs! d>r~ r>v~ r d :: The browser creates the image, the image fails, and the code runs in the name of the visitor.",
        "h* h=DOMPurify h>v+ v+ v=safe_HTML d>r~ r>v~ r d+ :: If you need HTML, clean it first. The dangerous part is removed.",
        "r+ h+ v+ d+ :: !!Text is safe by default. For everything else, somebody has to clean first.",
    ], { px: 150, legend: "now|safe|attack works" });

    grid("q-token-place", "Three places, two attacks", [
        "place,script on your page (XSS),form on another page (CSRF),after reload; localStorage,?,?,?; memory,?,?,?; HttpOnly cookie,?,?,? :: Where should the token live?",
        "place,script on your page (XSS),form on another page (CSRF),after reload; localStorage*,can be stolen!,?,?; memory,?,?,?; HttpOnly cookie,?,?,? :: Any script on the page may read `localStorage`. One hole, and the token is gone.",
        "place,script on your page (XSS),form on another page (CSRF),after reload; localStorage,can be stolen!,blocked+,ok+; memory*,can be stolen!,blocked+,logged out!; HttpOnly cookie,?,?,? :: In memory it is harder to find, but every reload logs the user out.",
        "place,script on your page (XSS),form on another page (CSRF),after reload; localStorage,can be stolen!,blocked+,ok+; memory,can be stolen!,blocked+,logged out!; HttpOnly cookie*,not readable+,?,ok+ :: JavaScript cannot see an `HttpOnly` cookie.",
        "place,script on your page (XSS),form on another page (CSRF),after reload; HttpOnly cookie,not readable+,sent along!,ok+ :: But the browser sends cookies by itself, even when another page starts the request.",
        "place,script on your page (XSS),form on another page (CSRF),after reload; + SameSite=Lax*,not readable+,blocked+,ok+ :: `SameSite=Lax` stops this for POST requests.",
        "place,XSS,CSRF,after reload; HttpOnly + Secure + SameSite,good+,good+,good+ :: !!A cookie with three attributes wins in every column.",
    ], "looking at|safe|weak");

    seq("q-hidden-button", "Bob is not an admin", "Bob|Page|Server", [
        "1>0 page without the button :: The page hides \"Delete user\" from Bob. Good for the interface.",
        "@0 opens the console :: But Bob is curious.",
        "0>2 DELETE /users/7 :: He sends the request himself, without the page.",
        "@2 variant A: trusts the page :: If the server believes \"only admins see the button\" ...",
        "2>0 200 deleted :: ... the user is gone.",
        "0>2 DELETE /users/7 :: The same request to a server that checks.",
        "@2 role of Bob? user :: It looks up the role itself.",
        "2>0 403 Forbidden :: !!Hiding is for the eyes, checking is for safety. You need both.",
    ], { gap: 240 });

    flow("q-leaky-props", "What is in the page source?", "d:Database@0,0.7 s:Server_Component@1.6,0.7 h:HTML@3.4,0.7 v:Visitor@4.8,0.7", "d>s s>h h>v", [
        "d* d>s* s* s=user_(all_fields) h v :: The server loads the user with all columns.",
        "s* s>h* h* h=name,_mail,_hash! d v :: `<Profile user={user} />` sends the **whole** object over the border.",
        "h! h>v v v=sees_\"Ann\" d s :: On the page you see only the name.",
        "h! h>v! v! v=view_source:_hash! d s :: But in the source everything can be read.",
        "d s* s=toProfile(user) h v :: Better: choose the fields before the border.",
        "s+ s>h+ h+ h=id,_name v d :: Only two fields are sent.",
        "d s+ h+ h>v+ v+ v=nothing_to_find :: And a new secret column tomorrow? It is not on the list, so it stays inside.",
        "d+ s+ h+ v+ :: !!Say what may go out, not what must stay in.",
    ], { px: 160, legend: "now|safe|leaked" });

    flow("rs-feature-folders", "Who may import whom?", "a:app@1.5,0 c:cart@0.3,1.2 k:catalog@2.7,1.2 s:shared@1.5,2.4", "a>c a>k c>s k>s c>k s>c", [
        "a c k s c>k~ s>c~ :: Three levels: `app` on top, the features in the middle, `shared` at the bottom.",
        "a* a>c+ a>k+ c k s c>k~ s>c~ a=connects_features :: `app` may know the features. It connects them.",
        "a+ c* k* c>s+ k>s+ s c>k~ s>c~ s=button,_api-client :: The features may use `shared`.",
        "a c! c>k! k s s>c~ c=wants_a_price :: The cart reaches into the catalog? Forbidden: soon nobody can change the catalog alone.",
        "a* a>c+ a>k+ c k c>k~ s s>c~ a=hands_over_the_price :: Instead, `app` loads both and hands the value over.",
        "s! s>c! c a k c>k~ s=knows_the_cart :: `shared` uses a feature? Then it is not shared any more.",
        "a+ c+ k+ s+ a>c+ a>k+ c>s+ k>s+ c>k~ s>c~ :: All arrows point down. You can delete a feature by deleting its folder.",
        "a+ c+ k+ s+ c>k~ s>c~ :: !!The direction of the arrows matters more than the names of the folders. Let a lint rule watch over it.",
    ], { py: 66, legend: "now|allowed|forbidden" });

    seq("q-white-after-deploy", "An old index.html meets a new release", "Browser|CDN|Server", [
        "0>1 GET / :: A user opens the app before the release.",
        "1>0 index.html -> a1b2.js :: The page refers to `index-a1b2.js`. It is cached for one hour.",
        "@2 release: c3d4.js :: You publish a new version. The old files are deleted.",
        "0>1 GET / (again) :: Ten minutes later the user comes back.",
        "1>0 old index.html :: The cache still delivers the old page.",
        "0>2 GET a1b2.js :: It asks for a file that no longer exists.",
        "2>0 404 :: White page. After an hour the problem disappears by itself, which makes it hard to find.",
        "@2 keep old files :: !!Two rules: check `index.html` each time, and keep old assets for a few days.",
    ], { gap: 240 });

    flow("q-spa-fallback", "Reload on /products/7", "b:Browser@0,0.8 s:Server@1.5,0.8 f:Files@3,0.1 r:Router@3,1.5", "b>s s>f s>r", {
        plain: ["Normal file server", [
            "b s f r~ s>r~ f=index.html,_assets :: On the server there are only a few files.",
            "b* b=reload_/products/7 b>s* s* f r~ s>r~ :: The user presses reload. The browser asks the **server** for this path.",
            "s* s>f* f* f=products/7? b r~ s>r~ :: The server looks for a file with this name.",
            "f! s! s=404 b r~ s>r~ :: There is none.",
            "b! b=404_page s! f r~ s>r~ :: The user sees an error, although the page exists in the router.",
            "b! s! r~ s>r~ :: !!The server knows files. Only the browser knows your routes.",
        ]],
        fallback: ["With a fallback", [
            "b s f r s=no_file?_->_index.html :: One rule more: unknown paths get `index.html`.",
            "b* b=reload_/products/7 b>s* s* f r :: The same request.",
            "s* s>f* f* f=not_found r b :: No such file ...",
            "s+ s=200_index.html b* s>r* r f~ s>f~ :: ... so the server sends `index.html`.",
            "r* r=matches_products/:id s+ b f~ s>f~ s>r+ :: The app starts, the router reads the URL and shows the product.",
            "b+ b=product_7 r+ s+ f~ s>f~ :: The reload works.",
            "b+ s+ r+ f=old.js:_404 :: !!The exception: missing assets stay a 404, or the browser gets HTML instead of JavaScript.",
        ]],
    }, { px: 175, legend: "now|works|fails" });

    bars("q-rollout", "Users with the new checkout (%)", [
        "deployed=0+ :: The new code is on the server, but the flag is off. Nobody sees it.",
        "team=1* :: Day 1: only 1%. That is enough to see serious mistakes.",
        "team=1+ next=10* :: Error rate unchanged? On to 10%.",
        "users=10! errors=4! :: The error rate rises: some cards are rejected.",
        "users=0+ :: The flag is switched off. After ten seconds everybody has the old version again, without a new build.",
        "users=10* errors=0+ :: Repaired, and again 10%.",
        "users=50* :: Then half of them.",
        "users=100+ :: !!Bringing code to the server and showing it to users are two decisions. Afterwards delete the flag and the old code.",
    ], "now|good|problem", " %");

    flow("rs-board-arch", "Three ways into one cache", "u:Me@0,0.9 c:Query_cache@1.7,0.9 b:Board@3.5,0.1 s:Server@1.7,2.3 o:Others@3.5,2.3", "u>c c>b c>s s>c o>s", [
        "c* c>b* b* b=2,000_cards u s o c=board_7 :: All cards live in the query cache. The board only reads.",
        "u* u=drops_a_card u>c* c* b s o :: I move a card. The cache changes at once.",
        "c+ c>b* b* b=card_is_there c>s* s* s=POST_/moves u+ o :: The board shows it immediately. The request runs at the same time.",
        "s+ s=saved,_version_8 u+ c+ b+ o :: The server confirms.",
        "o* o=Bob_moves_a_card o>s* s* s=version_9 u c b :: Bob moves another card.",
        "s+ s>c* c* c>b* b* b=Bob's_card_moves u o+ :: The server sends a message. It goes into the **same** cache.",
        "s! s=connection_lost c? b? u o :: The connection breaks. We may miss messages.",
        "s+ s>c* c* c=load_the_board_again c>b+ b+ u o :: After reconnecting: load once, and nothing is missing.",
        "u+ c+ b+ s+ o+ :: !!My moves, foreign moves and reloads end in one place. So the board needs only one way of drawing.",
    ], { py: 72, px: 160, legend: "now|up to date|problem|maybe old" });

    seq("q-same-card", "Ann and Bob move card 42", "Ann|Server|Bob", [
        "@0 done (at once) :: Ann drags the card to \"done\". Her screen shows it immediately.",
        "@2 review (at once) :: In the same moment Bob drags it to \"review\".",
        "0>1 move to done :: Ann's request arrives first.",
        "@1 version 2: done :: The server gives it the number 2.",
        "2>1 move to review :: Then Bob's.",
        "@1 version 3: review :: Number 3. Now there is **one** order.",
        "1>2 v2 done, v3 review :: Bob gets both. In the end his card is in \"review\".",
        "1>0 v3 review :: Ann gets number 3 first ...",
        "1>0 v2 done (late) :: ... and the older message later. 2 is smaller than 3, so she ignores it.",
        "@1 both screens: review :: !!Whoever gives out the numbers decides the order. Then the order of the messages does not matter.",
    ], { gap: 250 });

    rows("q-board-undo", "Undo is a normal move backwards", [
        "board: card_a_in_todo | undo: empty~ :: The start.",
        "action: move_a_to_done* | undo: a_back_to_todo* | board: card_a_in_done+ :: Every move notes how to get **back**.",
        "action: move_b_to_review* | undo: a_back_to_todo b_back_to_todo* :: The next move is put on top.",
        "key: Ctrl+Z* | taken: b_back_to_todo* | undo: a_back_to_todo :: Undo takes the top note ...",
        "request: POST_move_b_to_todo* | others: see_it_too+ :: ... and sends it as a normal move. So the others see it as well.",
        "Bob: deleted_card_a! | undo: a_back_to_todo? :: What if Bob has deleted card a meanwhile?",
        "server: 404 | message: card_no_longer_exists+ | undo: empty~ :: The server says no, and we tell the user.",
        "undo: my_moves_only+ :: !!With several people you undo your **own** move, not the last state of the board.",
    ], "now|good|surprise|what now?");

    rows("q-board-render", "One card moves from column 0 to column 1", {
        naive: ["Build all lists anew", [
            "lists: col0 col1 col2 col3 ... col7 :: Eight columns with 250 cards each.",
            "drop: card_0_to_col1* :: One card moves.",
            "group(): new_list! new_list! new_list! new_list! ... :: `group` creates a new array for **every** column.",
            "memo: different! different! different! different! :: For `memo`, all columns are different.",
            "renders: 2,000_cards! :: One move, two thousand cards.",
            "wasted: 6_of_8_columns! :: !!New arrays with the same content are the enemy of `memo`.",
        ]],
        reuse: ["Keep unchanged lists", [
            "lists: col0 col1 col2 col3 ... col7 :: The same board.",
            "drop: card_0_to_col1* :: The same move.",
            "group(): col0* col1* col2_same+ col3_same+ ... :: Compare with the old lists, and take over what is equal.",
            "memo: different* different* equal+ equal+ :: `memo` skips six columns.",
            "renders: 500_cards? :: Better. In the two columns, `memo` on each card skips almost all again.",
            "renders: 1_card+ :: !!Stable references are the condition, `memo` is only the tool.",
        ]],
    }, "changed|skipped|wasted|better");

    flow("rs-problem-types", "First the question, then the tool", "p:Problem@0,1.6 a:Wrong_screen@1.9,0 b:State_location@1.9,0.8 c:Server_data@1.9,1.6 d:Outside_React@1.9,2.4 e:Too_slow@1.9,3.2", "p>a p>b p>c p>d p>e", [
        "p* a b c d e :: Something is wrong, or something new has to be built. Resist the first idea.",
        "p* p>a* a* a=where_is_it_still_right? b c d e :: Is a value wrong, old or in the wrong row? Follow it backwards.",
        "p* p>b* b* b=who_owns_the_truth? a c d e :: Do you pass things through everywhere, or keep copies in step?",
        "p* p>c* c* c=how_old_may_it_be? a b d e :: Spinners, double requests, old lists?",
        "p* p>d* d* d=what_must_be_undone? a b c e :: A socket, a timer, a map?",
        "p* p>e* e* e=loading_or_reacting? a b c d :: Is it too slow?",
        "a+ b+ c+ d+ e+ p :: Each question leads to a small number of known solutions.",
        "p+ a+ b+ c+ d+ e+ :: !!Naming the type is half of the solution. Forms, components for others and whole features have their own first questions too.",
    ], { py: 56, legend: "asking|known way" });

    rows("q-autocomplete-steps", "From naive to finished", [
        "version_1: fetch_in_onChange* | weakness: request_per_key! :: The simplest version. It works, on your computer.",
        "version_2: debounce+ | weakness: old_answers_win! :: Fewer requests. But the slow answer for \"re\" overwrites \"react\".",
        "version_3: useQuery_with_key+ | weakness: list_flickers! :: Each text has its own entry, so no race. Between two texts the list is empty.",
        "version_4: keepPreviousData+ | weakness: mouse_only! :: Calm. But without a mouse nobody can choose.",
        "version_5: combobox_role+ arrow_keys+ | weakness: no_error_state! :: Now it works with the keyboard and a screen reader.",
        "version_6: loading+ empty+ error+ :: Finished.",
        "each_step: one_weakness -> one_cure :: !!Good solutions are not guessed. They grow from the question \"what can still go wrong?\".",
    ], "now|solved|next weakness");

    rows("q-offline", "The same app without a network", [
        "online: yes+ | change: rename* | queue: empty~ | server: rename+ :: Normal case: every change goes to the server at once.",
        "online: no! | change: move_42* | queue: move_42* | server: rename :: The train goes into a tunnel. The change is kept in a queue.",
        "online: no! | queue: move_42 add_card* | screen: shows_both+ :: The user goes on working. The screen shows the local state.",
        "Bob: deletes_card_42* | server: rename deleted_42 :: Meanwhile Bob deletes the card. He is online.",
        "online: yes+ | queue: move_42* add_card | server: ? :: Back in the network. The queue is sent in order.",
        "server: move_42? card_is_gone! :: Conflict! Two people changed the same thing without knowing of each other.",
        "rule: ask_the_user? last_one_wins? merge? :: Now you need a rule. It is a product decision, not a technical one.",
        "owners: 2! :: !!Offline means: the client owns data too. Two owners need a rule for conflicts, and that is a new architecture.",
    ], "now|fine|problem|open");

    rows("rs-pictures", "Which picture for which problem?", [
        "problem: old_value_in_a_timer* | picture: photo+ | invariant: values_in_a_render_never_change :: Draw one box per render.",
        "problem: who_renders_and_why?* | picture: tree+ | invariant: data_down,_requests_up :: Draw the components and mark the owner.",
        "problem: wrong_row* | picture: name_tag+ | invariant: same_key_=_same_thing :: Draw the old and the new list.",
        "problem: two_open_sockets* | picture: light_switch+ | invariant: each_on_has_one_off :: Draw a time line with on and off.",
        "problem: old_list_after_saving* | picture: newspaper_stand+ | invariant: one_key,_one_entry :: Draw component, cache and server.",
        "problem: wrong_search_result* | picture: time_line+ | invariant: answers_come_in_any_order :: Draw a bar for each request.",
        "problem: secret_in_the_bundle* | picture: border+ | invariant: what_crosses_can_be_read :: Draw the wall and label each arrow.",
        "problem: spinner_and_error_together* | picture: state_machine+ | invariant: one_state_at_a_time :: Draw circles and arrows.",
        "method: draw say_the_invariant find_the_line :: !!A bug is always a broken invariant. The picture shows you which one.",
    ], "problem|picture");

    flow("q-which-picture", "From the bug to the repair", "b:Bug@0,0.6 i:Invariant@1.5,0.6 p:Picture@3,0.6 r:Repair@4.4,0.6", "b>i i>p p>r", [
        "b* b=always_shows_1 i p r :: Bug A. Do not think of functions yet.",
        "b+ b>i* i* i=values_never_change b=always_shows_1 p r :: Which sentence explains it? The values of one render never change.",
        "i+ i>p* p* p=photo b+ i=values_never_change r :: That is the photo: the interval holds an old one.",
        "p+ p>r* r+ r=c_=>_c_+_1 b+ i+ p=photo :: So do not use the photo: updater function.",
        "b* b=two_open_sockets i* i=on_and_off_in_pairs b>i* p r :: Bug C: which sentence is broken now?",
        "b+ i+ p* p=light_switch i>p* r* r=cleanup p>r* b=two_open_sockets :: An \"on\" without an \"off\". The repair follows by itself.",
        "b+ i+ p+ r+ :: !!Bug, broken sentence, picture, repair. With some practice this takes ten seconds.",
    ], { px: 165, legend: "now|clear" });

    rows("rs-pitfall-map", "Ten classics in four groups", [
        "state: copied_props! mutated! derived_stored! | cure: calculate+ copy+ :: Group 1: state that is stored twice, or changed in place.",
        "effects: missing_cleanup! wrong_deps! used_for_clicks! | cure: pairs+ handler+ :: Group 2: effects with the wrong job.",
        "lists: index_key! lonely_0! | cure: id+ >_0+ :: Group 3: small things in lists.",
        "platform: div_button! token_in_localStorage! | cure: <button>+ cookie+ :: Group 4: ignoring what the browser offers.",
        "common_root: two_truths! :: Look closer: copied props, stored totals and synchronising effects are the same mistake. One fact lives in two places.",
        "common_cure: one_owner+ calculate_the_rest+ :: And they have the same cure.",
        "remember: one_sentence+ :: !!Most pitfalls disappear with one habit: before storing something, ask who already owns it.",
    ], "now|cure|pitfall");

    rows("q-review", "Six findings in seven lines", [
        "line_2: useState([])* | finding: can_be_calculated! :: 1. `visible` follows from `items` and `filter`.",
        "line_3: useEffect* | finding: not_needed! :: 2. So the effect that fills it is superfluous too.",
        "line_3: [items]* | finding: filter_is_missing! :: 3. And it has a bug: a new filter changes nothing.",
        "line_4: visible.length_&&* | finding: shows_0! :: 4. An empty list shows a 0.",
        "line_5: key={n}* | finding: index! :: 5. After removing a row, state and focus are in the wrong place.",
        "line_5: <div_onClick>* <img>* | finding: no_button! no_alt! :: 6. Not usable with a keyboard or screen reader.",
        "after: const+ id+ <button>+ empty_text+ :: The new version is shorter, although it does more.",
        "order: data list elements :: !!Review in this order: where does the data come from, how are lists built, which elements are used?",
    ], "reading|repaired|finding");

    flow("rs-final-map", "The whole stack on one page", "e:Event@0,1 s:State_or_URL@1.4,1 r:Render@2.8,1 c:Commit@4.1,1 q:Query_cache@1.4,2.2 v:Server@2.8,2.2 f:Effects@4.1,2.2", "e>s s>r r>c q>r q>v v>q c>f c>e", [
        "e* e=click s r c q v f c>e~ :: Everything starts with an event.",
        "e+ e>s* s* s=set()_or_navigate() r c q v f c>e~ :: The handler changes the smallest fact: state or URL.",
        "s+ s>r* r* r=components_run c q v f c>e~ :: React calls the components. They calculate a description.",
        "r* q* q>r* q=useQuery c v f s+ c>e~ :: Server data comes from the cache.",
        "q* q>v* v* v=GET_... r+ c f v>q~ c>e~ :: If it is old, the cache asks the server in the background.",
        "r+ r>c* c* c=changes_the_page q+ v+ f c>e~ :: Commit: only the differences are written to the page.",
        "c+ c>f* f* f=connect,_measure q+ v+ r+ c>e~ :: Then the effects synchronise with the outside world.",
        "c+ c>e* e* e=next_click f+ r+ s+ q+ v+ :: The user sees the result, and the circle starts again.",
        "e+ s+ r+ c+ q+ v+ f+ :: !!You now know every box and every arrow. When something breaks, ask: at which arrow?",
    ], { px: 158, py: 72, legend: "now|done" });
});
