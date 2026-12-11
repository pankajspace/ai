/* ==========================================================================
   TechToday - Database Systems Course Interactive Animations
   94 deterministic step-by-step visualisations for Basic & Advanced Theory
   mechanisms and multi-approach Question walkthroughs.
   ========================================================================== */

window.COURSE_VIZ_PLUGINS = window.COURSE_VIZ_PLUGINS || [];

window.COURSE_VIZ_PLUGINS.push((api) => {
    const {
        VIZ,
        cellsHTML,
        barsHTML,
        dataGridHTML,
        svgHTML,
        boxHTML,
        arrowHTML,
        codeHTML,
        panesHTML,
        rowHTML,
        stackHTML,
    } = api;

    /* Helper: horizontal pipeline of 3-6 boxes with connecting arrows */
    const pipelineSVG = (steps, states = {}, subs = {}, W = 820, H = 116) => {
        const n = steps.length;
        const gap = 22;
        const pad = 16;
        const bw = Math.floor((W - pad * 2 - gap * (n - 1)) / n);
        let body = "";
        steps.forEach((label, i) => {
            const x = pad + i * (bw + gap);
            body += boxHTML(x, 24, bw, 44, label, states[i] || "n-idle", subs[i] || "");
            if (i < n - 1) {
                const es =
                    states[i] === "n-done" && states[i + 1]
                        ? "e-done"
                        : states[i] === "n-act"
                            ? "e-act"
                            : "e-idle";
                body += arrowHTML(x + bw + 3, 46, x + bw + gap - 3, 46, es);
            }
        });
        return svgHTML(W, H, body);
    };

    /* Helper: table dataGridHTML with automatic is-head row 0 */
    const tableHTML = (headers, rows, rowMarks = {}, cellMarks = {}) => {
        const all = [headers, ...rows];
        const marks = {};
        headers.forEach((_, c) => {
            marks[`0,${c}`] = "is-head";
        });
        rows.forEach((r, ri) => {
            const rm = rowMarks[ri];
            if (rm) {
                r.forEach((_, ci) => {
                    marks[`${ri + 1},${ci}`] = rm;
                });
            }
        });
        Object.entries(cellMarks).forEach(([k, v]) => {
            marks[k] = v;
        });
        return dataGridHTML(all, marks);
    };

    /* Helper: B+Tree / hierarchy 2- or 3-level SVG diagram */
    const btreeSVG = (rootLabel, rootState, mids, leaves, activeEdges = {}, W = 800, H = 200) => {
        let s = boxHTML(W / 2 - 90, 12, 180, 36, rootLabel, rootState);
        const mGap = W / Math.max(mids.length, 1);
        mids.forEach((m, mi) => {
            const mx = Math.round(mGap * mi + mGap / 2 - 80);
            s += arrowHTML(W / 2, 48, mx + 80, 78, activeEdges[`r>${mi}`] || "e-idle");
            s += boxHTML(mx, 78, 160, 34, m.label, m.state || "n-idle", m.sub || "");
        });
        if (leaves && leaves.length) {
            const lGap = W / leaves.length;
            leaves.forEach((lf, li) => {
                const lx = Math.round(lGap * li + lGap / 2 - 74);
                const parentIdx = lf.parent ?? Math.min(mids.length - 1, Math.floor((li * mids.length) / leaves.length));
                const pmx = Math.round(mGap * parentIdx + mGap / 2);
                s += arrowHTML(pmx, 112, lx + 74, 144, activeEdges[`m${parentIdx}>l${li}`] || "e-idle");
                s += boxHTML(lx, 144, 148, 36, lf.label, lf.state || "n-idle", lf.sub || "");
                if (li < leaves.length - 1) {
                    const nextLx = Math.round(lGap * (li + 1) + lGap / 2 - 74);
                    s += arrowHTML(lx + 150, 162, nextLx - 2, 162, activeEdges[`sib${li}`] || "e-idle");
                }
            });
        }
        return svgHTML(W, H, s);
    };

    const framesFrom = (arr) => arr.map((f) => ({ stage: f.stage, note: f.note }));

    /* ======================================================================
       BASIC: UNIT 1 — RELATIONAL FOUNDATIONS & CORE SQL (Topics 1–6)
       ====================================================================== */

    VIZ["t01-engine-pipeline"] = {
        title: "5-Stage Database Engine Pipeline: RAM Buffer Pool & WAL Commit",
        legend: [["lg-act", "active stage"], ["lg-done", "complete / cached"], ["lg-cmp", "dirty RAM page"]],
        options: [
            { value: "write", label: "Write Path: UPDATE + Sequential WAL fsync" },
            { value: "read", label: "Read Path: Hot Buffer Hit (~100 ns) vs SSD Miss (~80 us)" },
        ],
        build(opt = "write") {
            const steps = ["1. SQL Parser", "2. Optimizer", "3. Executor", "4. Buffer Pool", "5. WAL / SSD"];
            if (opt === "read") {
                return framesFrom([
                    { stage: pipelineSVG(steps, { 0: "n-act" }, { 0: "AST + Catalog" }), note: "Step 1: Client sends <code>SELECT balance FROM accounts WHERE id = 2</code>; Parser &amp; Binder validate types." },
                    { stage: pipelineSVG(steps, { 0: "n-done", 1: "n-act" }, { 1: "Picks B+Tree PK" }), note: "Step 2: Cost-Based Optimizer estimates 3 B+Tree page hops vs 50,000-page table scan and picks <code>IndexScan</code>." },
                    { stage: stackHTML(pipelineSVG(steps, { 0: "n-done", 1: "n-done", 2: "n-act", 3: "n-act" }, { 3: "Lookup Page #4" }), rowHTML("Buffer Pool", [{ t: "Idx Page #1 (HIT)", c: "is-done" }, { t: "Idx Page #4 (HIT)", c: "is-done" }, { t: "Heap Page #19 (MISS)", c: "is-cmp" }])), note: "Step 3: Executor probes RAM Buffer Pool: B+Tree pages hit in <code>~100 ns</code>, while cold <code>Heap Page #19</code> misses!" },
                    { stage: stackHTML(pipelineSVG(steps, { 0: "n-done", 1: "n-done", 2: "n-done", 3: "n-act", 4: "n-act" }, { 4: "80 us NVMe read" }), rowHTML("Buffer Pool", [{ t: "Idx Page #1", c: "is-done" }, { t: "Idx Page #4", c: "is-done" }, { t: "Heap Page #19 (Loaded 8 KB)", c: "is-act" }])), note: "Step 4: Storage manager fetches <code>8 KB</code> Page #19 from NVMe SSD (<code>~80 us</code> — 800x slower than RAM) into a free frame." },
                    { stage: stackHTML(pipelineSVG(steps, { 0: "n-done", 1: "n-done", 2: "n-done", 3: "n-done", 4: "n-done" }, { 3: "99%+ Hit Target" }), rowHTML("Result Tuple", [{ t: "('Linus', 8200)", c: "is-done" }])), note: "<b>Conclusion.</b> Every query reads strictly through the RAM Buffer Pool; keeping your hot working set in RAM avoids the 800x SSD miss penalty." },
                ]);
            }
            return framesFrom([
                { stage: pipelineSVG(steps, { 0: "n-act", 1: "n-act" }, { 0: "UPDATE id=2", 1: "PK Index Plan" }), note: "Step 1: <code>UPDATE accounts SET balance = 8200 WHERE id = 2</code> parses and plans an indexed lookup." },
                { stage: stackHTML(pipelineSVG(steps, { 0: "n-done", 1: "n-done", 2: "n-act", 3: "n-cmp" }, { 3: "Dirty Page #19" }), panesHTML([{ title: "RAM Buffer Pool", items: [{ text: "Page #19: bal=8200 (DIRTY, LSN=9042)", cls: "is-cmp" }] }, { title: "Sequential WAL Disk", items: [], empty: "not flushed yet" }])), note: "Step 2: Executor acquires row lock and mutates <code>Page #19</code> in RAM (marking it <code>DIRTY</code> with <code>LSN=9042</code>) — data file on disk is NOT touched yet!" },
                { stage: stackHTML(pipelineSVG(steps, { 0: "n-done", 1: "n-done", 2: "n-done", 3: "n-cmp", 4: "n-act" }, { 4: "fsync(LSN 9042)" }), panesHTML([{ title: "RAM Buffer Pool", items: [{ text: "Page #19: bal=8200 (DIRTY)", cls: "is-cmp" }] }, { title: "Sequential WAL Disk", items: [{ text: "LSN 9042: P19 id=2 -> 8200 [FSYNCED]", cls: "is-done" }] }])), note: "Step 3: At <code>COMMIT</code>, only the compact 120-byte redo record appends sequentially to the WAL and calls <code>fsync()</code>." },
                { stage: stackHTML(pipelineSVG(steps, { 0: "n-done", 1: "n-done", 2: "n-done", 3: "n-cmp", 4: "n-done" }, { 4: "COMMIT OK!" }), rowHTML("Client Ack", [{ t: "COMMIT OK returned (~0.8 ms)", c: "is-done" }])), note: "Step 4: Client receives <code>COMMIT OK</code> immediately; even if power fails right now, WAL LSN 9042 replays on reboot!" },
                { stage: stackHTML(pipelineSVG(steps, { 0: "n-done", 1: "n-done", 2: "n-done", 3: "n-done", 4: "n-done" }, { 3: "Clean Page #19", 4: "Async Flush" }), panesHTML([{ title: "RAM Buffer Pool", items: [{ text: "Page #19: bal=8200 (CLEAN)", cls: "is-done" }] }, { title: "Heap Data File (SSD)", items: [{ text: "Page #19 written lazily in background", cls: "is-done" }] }])), note: "<b>Conclusion.</b> Modifying <code>8 KB</code> pages in RAM while sequentially <code>fsync</code>-ing compact WAL records delivers both nanosecond reads and crash-proof durability." },
            ]);
        },
    };

    VIZ["q01-file-vs-db"] = {
        title: "Concurrent Debits ($40 & $35 from $100): Flat JSON File vs ACID Transaction",
        legend: [["lg-act", "running debit"], ["lg-done", "valid state ($25)"], ["lg-out", "lost update ($65)!"]],
        options: [
            { value: "acid", label: "Optimal: Transactional Relative UPDATE ($25)" },
            { value: "file", label: "Baseline: JSON Read-Modify-Write Race ($65 Bug)" },
        ],
        build(opt = "acid") {
            if (opt === "file") {
                return framesFrom([
                    { stage: panesHTML([{ title: "wallet.json", items: [{ text: '{"u1": 100}', cls: "is-done" }] }, { title: "Workers A (-40) & B (-35)", items: ["idle"] }]), note: "Initial state: <code>wallet.json</code> holds <code>$100</code>." },
                    { stage: panesHTML([{ title: "wallet.json", items: ['{"u1": 100}'] }, { title: "Workers A & B", items: [{ text: "Worker A reads snapshot = 100", cls: "is-act" }, { text: "Worker B reads snapshot = 100", cls: "is-act" }] }]), note: "Both workers read <code>wallet.json</code> concurrently before either writes back." },
                    { stage: panesHTML([{ title: "wallet.json", items: [{ text: '{"u1": 60} (A wrote 100-40)', cls: "is-cmp" }] }, { title: "Worker B", items: [{ text: "Computes 100 - 35 = 65 from stale read!", cls: "is-act" }] }]), note: "Worker A writes <code>$60</code>, while Worker B still holds stale <code>$100</code> in memory." },
                    { stage: panesHTML([{ title: "wallet.json", items: [{ text: '{"u1": 65} (A\'s -$40 LOST!)', cls: "is-out" }] }, { title: "Audit", items: [{ text: "Expected $25, got $65!", cls: "is-out" }] }]), note: "<b>Conclusion.</b> Uncoordinated file overwrites suffer <b>Lost Updates</b> (<code>$40</code> vanished) and torn files on mid-write crashes." },
                ]);
            }
            return framesFrom([
                { stage: tableHTML(["user_id", "balance", "row_lock"], [["u1", "100", "unlocked"]], { 0: "is-done" }), note: "Initial state: <code>wallets</code> row <code>u1</code> has <code>balance = 100</code> with <code>CHECK (balance &gt;= 0)</code>." },
                { stage: tableHTML(["user_id", "balance", "row_lock"], [["u1", "60", "X-Lock (Tx A: -40)"]], { 0: "is-act" }), note: "Tx A acquires exclusive lock on <code>u1</code>, applies <code>balance = balance - 40 -> 60</code>; Tx B waits on the row lock." },
                { stage: tableHTML(["user_id", "balance", "row_lock"], [["u1", "60", "Tx A COMMIT -> Wakes Tx B"]], { 0: "is-cmp" }), note: "Tx A flushes WAL and commits <code>60</code>, handing the lock cleanly to waiting Tx B." },
                { stage: tableHTML(["user_id", "balance", "row_lock"], [["u1", "25", "Tx B COMMIT (-35 -> 25)"]], { 0: "is-done" }), note: "<b>Conclusion.</b> Engine row locking + relative <code>balance = balance - ?</code> serializes concurrent debits atomically to exact <code>$25</code>." },
            ]);
        },
    };

    VIZ["t02-constraints-and-nulls"] = {
        title: "Relational Constraints & Three-Valued NULL Filtering (TRUE / FALSE / UNKNOWN)",
        legend: [["lg-done", "TRUE (kept)"], ["lg-out", "FALSE / UNKNOWN (dropped)"], ["lg-act", "evaluating"]],
        build() {
            const hdr = ["id", "email (UNIQUE)", "coupon_code", "!= 'VIP'", "IS NOT 'VIP'"];
            return framesFrom([
                { stage: tableHTML(hdr, [["1", "ada@db.io", "'VIP'", "?", "?"], ["2", "bob@db.io", "'SAVE10'", "?", "?"], ["3", "cat@db.io", "NULL", "?", "?"]]), note: "Three customer rows: Ada has <code>'VIP'</code>, Bob has <code>'SAVE10'</code>, and Cat has <code>NULL</code> (no coupon entered yet)." },
                { stage: tableHTML(hdr, [["1", "ada@db.io", "'VIP'", "FALSE", "FALSE"], ["2", "bob@db.io", "'SAVE10'", "?", "?"], ["3", "cat@db.io", "NULL", "?", "?"]], { 0: "is-act" }), note: "Row 1 (Ada): <code>'VIP' != 'VIP'</code> is <code>FALSE</code> — correctly excluded from non-VIP promo." },
                { stage: tableHTML(hdr, [["1", "ada@db.io", "'VIP'", "FALSE", "FALSE"], ["2", "bob@db.io", "'SAVE10'", "TRUE", "TRUE"], ["3", "cat@db.io", "NULL", "?", "?"]], { 1: "is-done" }), note: "Row 2 (Bob): <code>'SAVE10' != 'VIP'</code> is <code>TRUE</code> — kept by both predicates." },
                { stage: tableHTML(hdr, [["1", "ada@db.io", "'VIP'", "FALSE", "FALSE"], ["2", "bob@db.io", "'SAVE10'", "TRUE", "TRUE"], ["3", "cat@db.io", "NULL", "UNKNOWN (Dropped!)", "TRUE (Kept!)"]], {}, { "3,3": "is-act", "3,4": "is-done" }), note: "Row 3 (Cat): <code>NULL != 'VIP'</code> evaluates to <b>UNKNOWN</b>, which <code>WHERE</code> silently discards! <code>IS NOT 'VIP'</code> (<code>IS DISTINCT FROM</code>) evaluates to <code>TRUE</code>!" },
                { stage: tableHTML(hdr, [["2", "bob@db.io", "'SAVE10'", "TRUE", "TRUE"], ["3", "cat@db.io", "NULL", "dropped by !=", "TRUE (Kept!)"]], { 0: "is-done", 1: "is-done" }), note: "<b>Conclusion.</b> Standard <code>=</code> and <code>!=</code> return <code>UNKNOWN</code> on <code>NULL</code>; always use <code>IS NULL</code>, <code>IS NOT NULL</code>, or <code>IS DISTINCT FROM</code> on nullable columns." },
            ]);
        },
    };

    VIZ["q02-schema-constraints"] = {
        title: "Guarding Domain Invariants: App Pre-Checks vs Engine UNIQUE / FK / CHECK",
        legend: [["lg-done", "valid commit"], ["lg-out", "rejected / corrupted"], ["lg-act", "checking"]],
        options: [
            { value: "schema", label: "Optimal: Engine UNIQUE + REFERENCES + CHECK" },
            { value: "loose", label: "Baseline: Unconstrained Table + App SELECT Check" },
        ],
        build(opt = "schema") {
            if (opt === "loose") {
                return framesFrom([
                    { stage: panesHTML([{ title: "App Pod 1 & Pod 2", items: [{ text: "Both SELECT email='ada@db.io' -> 0 rows", cls: "is-act" }] }, { title: "customers_loose", items: [], empty: "empty" }]), note: "Step 1: Two concurrent signup pods check <code>SELECT</code> at the same millisecond and both see <code>0</code> rows." },
                    { stage: panesHTML([{ title: "customers_loose", items: [{ text: "(1, 'ada@db.io')", cls: "is-cmp" }, { text: "(2, 'ada@db.io') DUPLICATE!", cls: "is-out" }] }, { title: "orders_loose", items: [], empty: "empty" }]), note: "Step 2: Both pods run <code>INSERT</code> and create duplicate accounts for the same email!" },
                    { stage: panesHTML([{ title: "customers_loose", items: ["(1, 'ada@db.io')", "(2, 'ada@db.io')"] }, { title: "orders_loose", items: [{ text: "(101, cust=999, cents=-500)", cls: "is-out" }] }]), note: "Step 3: Buggy checkout worker inserts non-existent <code>customer_id=999</code> and negative <code>-500</code> total without complaint." },
                    { stage: rowHTML("Corrupted State", [{ t: "2 duplicate users + 1 orphan negative order committed!", c: "is-out" }]), note: "<b>Conclusion.</b> Application-only validation cannot stop TOCTOU races or buggy batch scripts from corrupting unguarded tables." },
                ]);
            }
            return framesFrom([
                { stage: tableHTML(["Attempted SQL", "Constraint Checked", "Outcome"], [["INSERT customer 'ada@db.io'", "UNIQUE(email)", "COMMITTED (id=1)"]], { 0: "is-done" }), note: "Step 1: First signup inserts <code>'ada@db.io'</code> into the unique B+Tree index cleanly." },
                { stage: tableHTML(["Attempted SQL", "Constraint Checked", "Outcome"], [["INSERT customer 'ada@db.io'", "UNIQUE(email)", "COMMITTED (id=1)"], ["Concurrent INSERT 'ada@db.io'", "UNIQUE(email)", "ABORT: UNIQUE failed"]], { 0: "is-done", 1: "is-act" }), note: "Step 2: Rival pod hitting the same B+Tree leaf key is atomically rejected with <code>UNIQUE constraint failed</code>." },
                { stage: tableHTML(["Attempted SQL", "Constraint Checked", "Outcome"], [["INSERT order (cust=999, 1500)", "REFERENCES customers(id)", "ABORT: FK failed"], ["INSERT order (cust=1, -500)", "CHECK (total_cents > 0)", "ABORT: CHECK failed"]], { 0: "is-act", 1: "is-act" }), note: "Step 3: Orphan <code>customer_id = 999</code> and negative <code>total_cents = -500</code> abort before touching disk." },
                { stage: tableHTML(["Attempted SQL", "Constraint Checked", "Outcome"], [["INSERT order (cust=1, 4900)", "PK + FK + CHECK pass", "COMMITTED (order 101)"]], { 0: "is-done" }), note: "<b>Conclusion.</b> Declarative <code>UNIQUE</code>, <code>FOREIGN KEY</code>, and <code>CHECK</code> constraints enforce data integrity across all concurrent writers forever." },
            ]);
        },
    };

    VIZ["t03-logical-sql-order"] = {
        title: "Logical SQL Evaluation Order vs Written Clause Order",
        legend: [["lg-act", "executing step"], ["lg-done", "evaluated (aliases exist)"]],
        build() {
            const pipe = ["1. FROM/JOIN", "2. WHERE", "3. GROUP BY", "4. HAVING", "5. SELECT", "6. ORDER/LIMIT"];
            return framesFrom([
                { stage: stackHTML(pipelineSVG(pipe, { 0: "n-act" }, { 0: "Load 4 rows" }), tableHTML(["region", "status", "cents"], [["EU", "paid", "8000"], ["EU", "paid", "5000"], ["EU", "void", "9000"], ["US", "paid", "4000"]])), note: "Step 1 (<code>FROM</code>): Load base relation <code>invoices</code>. Notice <code>SELECT</code> has NOT run yet!" },
                { stage: stackHTML(pipelineSVG(pipe, { 0: "n-done", 1: "n-act" }, { 1: "status='paid'" }), tableHTML(["region", "status", "cents"], [["EU", "paid", "8000"], ["EU", "paid", "5000"], ["US", "paid", "4000"]], { 0: "is-done", 1: "is-done", 2: "is-done" })), note: "Step 2 (<code>WHERE status = 'paid'</code>): Drops void row. Alias <code>rev_cents</code> does NOT exist yet, so <code>WHERE rev_cents &gt; 10000</code> is a scope error!" },
                { stage: stackHTML(pipelineSVG(pipe, { 0: "n-done", 1: "n-done", 2: "n-act", 3: "n-act" }, { 2: "2 buckets", 3: "SUM >= 10000" }), tableHTML(["region", "SUM(cents)"], [["EU", "13000 (Kept >= 10000)"], ["US", "4000 (Dropped by HAVING)"]], { 0: "is-done", 1: "is-act" })), note: "Steps 3–4 (<code>GROUP BY</code> + <code>HAVING</code>): Collapses rows per region and filters aggregated groups." },
                { stage: stackHTML(pipelineSVG(pipe, { 0: "n-done", 1: "n-done", 2: "n-done", 3: "n-done", 4: "n-act" }, { 4: "Bind alias!" }), tableHTML(["region", "rev_cents (Alias Born!)"], [["EU", "13000"]], { 0: "is-act" })), note: "Step 5 (<code>SELECT region, SUM(cents) AS rev_cents</code>): Projects output columns and creates alias <code>rev_cents</code>." },
                { stage: stackHTML(pipelineSVG(pipe, { 0: "n-done", 1: "n-done", 2: "n-done", 3: "n-done", 4: "n-done", 5: "n-done" }, { 5: "Sort by alias" }), tableHTML(["region", "rev_cents"], [["EU", "13000"]], { 0: "is-done" })), note: "<b>Conclusion.</b> Because <code>ORDER BY</code> runs after <code>SELECT</code>, aliases work in <code>ORDER BY</code> — while filtering computed aliases requires a CTE." },
            ]);
        },
    };

    VIZ["q03-atomic-upsert"] = {
        title: "Inventory Upsert: 2-Trip Check-Then-Act vs Atomic ON CONFLICT DO UPDATE RETURNING",
        legend: [["lg-act", "active query"], ["lg-done", "atomic upsert"], ["lg-out", "UNIQUE crash!"]],
        options: [
            { value: "upsert", label: "Optimal: 1-Trip ON CONFLICT DO UPDATE RETURNING" },
            { value: "naive", label: "Baseline: SELECT Then INSERT Race Condition" },
        ],
        build(opt = "upsert") {
            if (opt === "naive") {
                return framesFrom([
                    { stage: panesHTML([{ title: "Scanner A (+12)", items: ["Ready"] }, { title: "Scanner B (+4)", items: ["Ready"] }, { title: "inventory", items: [], empty: "NVME-2TB absent" }]), note: "Step 1: Two scanners scan brand-new SKU <code>NVME-2TB</code> simultaneously." },
                    { stage: panesHTML([{ title: "Scanner A", items: [{ text: "RTT 1: SELECT -> None", cls: "is-act" }] }, { title: "Scanner B", items: [{ text: "RTT 1: SELECT -> None", cls: "is-act" }] }]), note: "Step 2: Both issue <code>SELECT qty WHERE sku = 'NVME-2TB'</code> and both receive <code>None</code>." },
                    { stage: panesHTML([{ title: "Scanner A", items: [{ text: "RTT 2: INSERT 12 -> OK", cls: "is-done" }] }, { title: "Scanner B", items: [{ text: "Preparing INSERT 4...", cls: "is-cmp" }] }]), note: "Step 3: Scanner A's <code>INSERT</code> arrives slightly earlier and commits <code>qty = 12</code>." },
                    { stage: panesHTML([{ title: "Scanner B", items: [{ text: "RTT 2: INSERT 4 -> IntegrityError: UNIQUE failed!", cls: "is-out" }] }]), note: "<b>Conclusion.</b> Two-step check-then-act pays 2 network round-trips and crashes on concurrent first-inserts." },
                ]);
            }
            return framesFrom([
                { stage: tableHTML(["sku (PK)", "qty"], [["SSD-1TB", "10"]]), note: "Step 1: Initial table holds <code>('SSD-1TB', 10)</code>." },
                { stage: stackHTML(rowHTML("Scanner A", [{ t: "INSERT ('NVME-2TB', 12) ON CONFLICT DO UPDATE RETURNING *", c: "is-act" }]), tableHTML(["sku (PK)", "qty"], [["SSD-1TB", "10"], ["NVME-2TB", "12"]], { 1: "is-done" })), note: "Step 2: Key <code>'NVME-2TB'</code> is absent -> inserts <code>12</code> and returns <code>('NVME-2TB', 12)</code> in 1 round-trip." },
                { stage: stackHTML(rowHTML("Scanner B", [{ t: "INSERT ('NVME-2TB', 4) ON CONFLICT SET qty = qty + excluded.qty", c: "is-act" }]), tableHTML(["sku (PK)", "qty"], [["SSD-1TB", "10"], ["NVME-2TB", "16"]], { 1: "is-act" })), note: "Step 3: Scanner B hits the existing key in the B+Tree and atomically transitions to the <code>DO UPDATE</code> branch (<code>12 + 4 = 16</code>)." },
                { stage: rowHTML("Returned Stream", [{ t: "A -> ('NVME-2TB', 12)", c: "is-done" }, { t: "B -> ('NVME-2TB', 16)", c: "is-done" }]), note: "<b>Conclusion.</b> <code>ON CONFLICT DO UPDATE RETURNING</code> resolves insert/update conflicts atomically in 1 statement." },
            ]);
        },
    };

    VIZ["t04-join-mechanics"] = {
        title: "LEFT JOIN Filter Placement: Predicate in ON vs Predicate in WHERE",
        legend: [["lg-done", "preserved row"], ["lg-out", "accidentally dropped!"], ["lg-cmp", "NULL-padded outer row"]],
        options: [
            { value: "on", label: "Correct: Date Filter in LEFT JOIN ... ON" },
            { value: "where", label: "Buggy: Date Filter in WHERE (Destroys Outer Join!)" },
        ],
        build(opt = "on") {
            if (opt === "where") {
                return framesFrom([
                    { stage: panesHTML([{ title: "users", items: ["1: Ada", "2: Bob", "3: Cleo"] }, { title: "purchases", items: ["10: uid=1, 2026-03-01", "11: uid=1, 2026-04-05"] }]), note: "Step 1: Base tables loaded; Bob and Cleo have zero purchases." },
                    { stage: tableHTML(["u.name", "p.id", "p.created_date"], [["Ada", "10", "2026-03-01"], ["Ada", "11", "2026-04-05"], ["Bob", "NULL", "NULL"], ["Cleo", "NULL", "NULL"]], { 2: "is-cmp", 3: "is-cmp" }), note: "Step 2: <code>LEFT JOIN ON p.user_id = u.id</code> pads zero-order users Bob and Cleo with <code>NULL</code>." },
                    { stage: tableHTML(["u.name", "p.created_date", "WHERE p.created_date >= '2026-04-01'"], [["Ada", "2026-03-01", "FALSE (dropped)"], ["Ada", "2026-04-05", "TRUE (kept)"], ["Bob", "NULL", "UNKNOWN (DROPPED!)"], ["Cleo", "NULL", "UNKNOWN (DROPPED!)"]], { 1: "is-done", 2: "is-act", 3: "is-act" }), note: "Step 3: Outer <code>WHERE p.created_date &gt;= '2026-04-01'</code> evaluates <code>NULL &gt;= ...</code> as <code>UNKNOWN</code> and discards Bob and Cleo!" },
                    { stage: tableHTML(["u.name", "COUNT(p.id)"], [["Ada", "1"]], { 0: "is-act" }), note: "<b>Conclusion.</b> Filtering a right-table column in <code>WHERE</code> silently converts your <code>LEFT JOIN</code> into an <code>INNER JOIN</code>." },
                ]);
            }
            return framesFrom([
                { stage: panesHTML([{ title: "users (Left)", items: ["1: Ada", "2: Bob", "3: Cleo"] }, { title: "purchases (Right)", items: ["10: uid=1, 2026-03-01", "11: uid=1, 2026-04-05"] }]), note: "Step 1: Report April order counts for ALL 3 users (including <code>0</code> for Bob and Cleo)." },
                { stage: rowHTML("Join Condition", [{ t: "LEFT JOIN purchases p ON p.user_id = u.id AND p.created_date >= '2026-04-01'", c: "is-act" }]), note: "Step 2: Placing the date filter inside <code>ON</code> scopes it strictly to right-row matching." },
                { stage: tableHTML(["u.name", "ON Match", "p.id"], [["Ada", "Matches purchase #11", "11"], ["Bob", "0 matches -> NULL-padded", "NULL"], ["Cleo", "0 matches -> NULL-padded", "NULL"]], { 0: "is-done", 1: "is-cmp", 2: "is-cmp" }), note: "Step 3: March order #10 is ignored while Bob and Cleo still emit 1 NULL-padded outer row each!" },
                { stage: tableHTML(["u.name", "COUNT(p.id) AS april_orders"], [["Ada", "1"], ["Bob", "0"], ["Cleo", "0"]], { 0: "is-done", 1: "is-done", 2: "is-done" }), note: "<b>Conclusion.</b> Putting optional right-side predicates in <code>ON</code> and counting <code>COUNT(p.id)</code> preserves every left entity cleanly." },
            ]);
        },
    };

    VIZ["q04-anti-join-null-trap"] = {
        title: "Anti-Join Trap: NOT IN (with NULL) vs NOT EXISTS",
        legend: [["lg-done", "returned user"], ["lg-out", "UNKNOWN -> 0 rows!"], ["lg-act", "probing"]],
        options: [
            { value: "not-exists", label: "Optimal: NOT EXISTS Correlated Anti-Join" },
            { value: "not-in", label: "Baseline: WHERE id NOT IN (1, NULL) -> Empty Set!" },
        ],
        build(opt = "not-exists") {
            if (opt === "not-in") {
                return framesFrom([
                    { stage: panesHTML([{ title: "users", items: ["1: Ada", "2: Bob", "3: Cleo"] }, { title: "purchases.user_id", items: ["1 (Ada)", { text: "NULL (guest checkout!)", cls: "is-out" }] }]), note: "Step 1: Subquery <code>SELECT user_id FROM purchases</code> returns <code>[1, NULL]</code>." },
                    { stage: rowHTML("Ada Check", [{ t: "1 NOT IN (1, NULL) -> (1 != 1) AND (1 != NULL) -> FALSE", c: "is-out" }]), note: "Step 2: Ada has an order, so <code>1 != 1</code> short-circuits to <code>FALSE</code>." },
                    { stage: tableHTML(["User", "Expanded NOT IN Formula", "3VL Result"], [["2: Bob", "(2 != 1) AND (2 != NULL)", "TRUE AND UNKNOWN = UNKNOWN!"], ["3: Cleo", "(3 != 1) AND (3 != NULL)", "TRUE AND UNKNOWN = UNKNOWN!"]], { 0: "is-act", 1: "is-act" }), note: "Step 3: For Bob and Cleo, <code>TRUE AND UNKNOWN</code> simplifies to <b>UNKNOWN</b>, which <code>WHERE</code> drops!" },
                    { stage: panesHTML([{ title: "Query Output", items: [], empty: "0 ROWS RETURNED! (Silent bug!)" }]), note: "<b>Conclusion.</b> A single <code>NULL</code> inside a <code>NOT IN</code> subquery causes the entire query to return zero rows." },
                ]);
            }
            return framesFrom([
                { stage: panesHTML([{ title: "users", items: ["1: Ada", "2: Bob", "3: Cleo"] }, { title: "purchases idx(user_id)", items: ["user_id = 1", "user_id = NULL"] }]), note: "Step 1: <code>NOT EXISTS (SELECT 1 FROM purchases p WHERE p.user_id = u.id)</code> probes the index per user." },
                { stage: rowHTML("Probe u.id = 1 (Ada)", [{ t: "Index finds user_id=1 on 1st hop -> EXISTS=TRUE -> NOT EXISTS=FALSE", c: "is-cmp" }]), note: "Step 2: Ada short-circuits immediately on her first matching purchase." },
                { stage: tableHTML(["User", "Index Probe p.user_id = u.id", "NOT EXISTS"], [["2: Bob", "0 rows (NULL never matches = 2)", "TRUE (kept!)"], ["3: Cleo", "0 rows (NULL never matches = 3)", "TRUE (kept!)"]], { 0: "is-done", 1: "is-done" }), note: "Step 3: Unrelated <code>NULL</code> rows never satisfy <code>p.user_id = u.id</code>, so <code>EXISTS</code> returns crisp boolean <code>FALSE</code>!" },
                { stage: rowHTML("Returned Zero-Order Users", [{ t: "Bob", c: "is-done" }, { t: "Cleo", c: "is-done" }]), note: "<b>Conclusion.</b> <code>NOT EXISTS</code> is 100% immune to <code>NULL</code> values and short-circuits on the first index hit." },
            ]);
        },
    };

    VIZ["t05-window-vs-groupby"] = {
        title: "GROUP BY Row Collapse vs Window OVER (PARTITION BY dept)",
        legend: [["lg-act", "partition peer window"], ["lg-done", "detail row preserved"]],
        build() {
            return framesFrom([
                { stage: tableHTML(["name", "dept", "salary"], [["Ada", "Core", "190"], ["Bob", "Core", "175"], ["Cleo", "Core", "175"], ["Dan", "Core", "140"], ["Eve", "Infra", "185"], ["Finn", "Infra", "160"]]), note: "Input: 6 employees across two departments (<code>Core</code> avg = <code>170.0</code>, <code>Infra</code> avg = <code>172.5</code>)." },
                { stage: panesHTML([{ title: "GROUP BY dept (Collapses to 2 rows)", items: ["Core | avg=170.0 (individual names lost!)", "Infra | avg=172.5"] }, { title: "OVER (PARTITION BY dept)", items: [{ text: "Keeps all 6 employee rows!", cls: "is-done" }] }]), note: "<code>GROUP BY</code> destroys individual rows; a Window Function computes peer aggregates alongside every detail row." },
                { stage: tableHTML(["name", "dept", "salary", "DENSE_RANK", "vs_dept_avg"], [["Ada", "Core", "190", "1", "+20.0"], ["Bob", "Core", "175", "2", "+5.0"], ["Cleo", "Core", "175", "2", "+5.0"], ["Dan", "Core", "140", "3", "-30.0"]], { 0: "is-act", 1: "is-act", 2: "is-act", 3: "is-act" }), note: "Partition 1 (<code>Core</code>): <code>DENSE_RANK</code> gives tied <code>175</code> peers rank <code>2</code> (next is <code>3</code>) and subtracts <code>170.0</code> in one pass." },
                { stage: tableHTML(["name", "dept", "salary", "DENSE_RANK", "vs_dept_avg"], [["Ada", "Core", "190", "1", "+20.0"], ["Bob", "Core", "175", "2", "+5.0"], ["Cleo", "Core", "175", "2", "+5.0"], ["Dan", "Core", "140", "3", "-30.0"], ["Eve", "Infra", "185", "1", "+12.5"], ["Finn", "Infra", "160", "2", "-12.5"]], { 0: "is-done", 1: "is-done", 2: "is-done", 3: "is-done", 4: "is-done", 5: "is-done" }), note: "<b>Conclusion.</b> Window functions eliminate expensive self-joins when ranking or comparing rows against partition peers." },
            ]);
        },
    };

    VIZ["q05-top-n-per-group"] = {
        title: "Top-2 Per Department: O(N^2) Correlated Subquery vs O(N log N) ROW_NUMBER()",
        legend: [["lg-act", "ranking partition"], ["lg-done", "rn <= 2 kept"], ["lg-out", "quadratic / filtered"]],
        options: [
            { value: "window", label: "Optimal: CTE + ROW_NUMBER() OVER (PARTITION BY dept)" },
            { value: "corr", label: "Baseline: O(N^2) Correlated COUNT(*) Subquery" },
        ],
        build(opt = "window") {
            if (opt === "corr") {
                return framesFrom([
                    { stage: rowHTML("Outer Row 1 (Ada)", [{ t: "Scans all 4 Core rows to count higher salaries -> 0 < 2", c: "is-act" }]), note: "Step 1: For Ada, inner subquery scans all Core peers." },
                    { stage: rowHTML("Outer Row 2 & 3 (Bob, Cleo)", [{ t: "Re-scans all 4 Core rows AGAIN for Bob and AGAIN for Cleo!", c: "is-cmp" }]), note: "Step 2: Every employee triggers another full peer scan of their department." },
                    { stage: barsHTML([4, 16, 64, 256], { 3: "is-out" }), note: "Step 3: Doubling department size quadruples peer comparisons (<code>O(N^2)</code>)." },
                    { stage: rowHTML("Complexity", [{ t: "10,000 employees -> up to 100,000,000 peer checks!", c: "is-out" }]), note: "<b>Conclusion.</b> Correlated higher-salary counting scales quadratically without an ordered index." },
                ]);
            }
            return framesFrom([
                { stage: tableHTML(["dept", "name", "salary"], [["Core", "Ada", "190"], ["Core", "Bob", "175"], ["Core", "Cleo", "175"], ["Core", "Dan", "140"], ["Infra", "Eve", "185"], ["Finn", "Infra", "160"]]), note: "Step 1: Single partition sort orders rows by <code>(dept, salary DESC, name ASC)</code>." },
                { stage: tableHTML(["dept", "name", "salary", "rn"], [["Core", "Ada", "190", "1"], ["Core", "Bob", "175", "2"], ["Core", "Cleo", "175", "3"], ["Core", "Dan", "140", "4"]], { 0: "is-act", 1: "is-act" }), note: "Step 2: <code>ROW_NUMBER()</code> numbers <code>Core</code> linearly <code>1..4</code> (tie-broken alphabetically: Bob=2, Cleo=3)." },
                { stage: tableHTML(["dept", "name", "salary", "rn"], [["Infra", "Eve", "185", "1"], ["Infra", "Finn", "160", "2"]], { 0: "is-act", 1: "is-act" }), note: "Step 3: Counter resets to <code>1</code> at the <code>Infra</code> partition boundary." },
                { stage: tableHTML(["dept", "name", "salary", "rn"], [["Core", "Ada", "190", "1"], ["Core", "Bob", "175", "2"], ["Infra", "Eve", "185", "1"], ["Infra", "Finn", "160", "2"]], { 0: "is-done", 1: "is-done", 2: "is-done", 3: "is-done" }), note: "<b>Conclusion.</b> Outer CTE filter <code>WHERE rn &lt;= 2</code> extracts Top-N per category in a single <code>O(N log N)</code> pass." },
            ]);
        },
    };

    VIZ["t06-normalization-anomalies"] = {
        title: "3NF Decomposition + Immutable Historical Invoice Price Snapshot",
        legend: [["lg-out", "update anomaly"], ["lg-done", "3NF single truth"], ["lg-cmp", "immutable snapshot"]],
        build() {
            return framesFrom([
                { stage: tableHTML(["order_id", "cust", "tier", "tier_disc_pct", "item_price"], [["900", "Ada", "GOLD", "10%", "10000"], ["901", "Ada", "GOLD", "10%", "10000"], ["902", "Rex", "GOLD", "15% (DRIFT!)", "10000"]], { 2: "is-act" }), note: "Step 1: Denormalized mega-table repeats <code>GOLD -> 10%</code> on every order; partial updates leave contradictory <code>10%</code> vs <code>15%</code>!" },
                { stage: panesHTML([{ title: "tiers (3NF)", items: [{ text: "GOLD -> 10% (1 single row!)", cls: "is-done" }] }, { title: "customers (3NF)", items: ["1: Ada -> tier='GOLD'", "2: Rex -> tier='GOLD'"] }]), note: "Step 2: Move transitive dependency <code>tier_code -> discount_pct</code> into its own <code>tiers</code> table." },
                { stage: panesHTML([{ title: "tiers (Updated Once)", items: [{ text: "GOLD -> 15% (Both Ada & Rex updated!)", cls: "is-done" }] }, { title: "products (Catalog Hike)", items: [{ text: "50: current_price = 12900", cls: "is-cmp" }] }]), note: "Step 3: Updating <code>tiers</code> touches 1 row with zero update anomaly, while catalog price rises from <code>10000 -> 12900</code>." },
                { stage: tableHTML(["order_id", "product_id", "qty", "unit_price_at_purchase_cents"], [["900", "50", "2", "10000 (Frozen Snapshot -> $200 Forever)"]], { 0: "is-done" }), note: "<b>Conclusion.</b> Normalize mutable reference facts (<code>3NF</code>) while snapshotting point-in-time prices onto <code>order_items</code> so catalog hikes never rewrite past invoices." },
            ]);
        },
    };

    VIZ["q06-1nf-junction"] = {
        title: "1NF Tags: CSV LIKE '%sql%' False Positive vs Normalized Junction B+Tree",
        legend: [["lg-out", "false match on 'nosql'!"], ["lg-done", "exact O(log N) PK seek"]],
        options: [
            { value: "junction", label: "Optimal: post_tags(tag, post_id) Junction Table" },
            { value: "csv", label: "Baseline: tags_csv LIKE '%sql%' (False Positive)" },
        ],
        build(opt = "junction") {
            if (opt === "csv") {
                return framesFrom([
                    { stage: tableHTML(["id", "tags_csv"], [["1", "'sql,postgres'"], ["2", "'nosql,redis'"]]), note: "Step 1: Unnormalized column stuffs multiple tags into one string." },
                    { stage: rowHTML("Scan Row 1", [{ t: "'sql,postgres' LIKE '%sql%' -> TRUE (Valid)", c: "is-done" }]), note: "Step 2: Leading wildcard <code>%sql%</code> cannot seek a B+Tree; scans Row 1." },
                    { stage: rowHTML("Scan Row 2", [{ t: "'nosql,redis' LIKE '%sql%' -> TRUE (FALSE POSITIVE!)", c: "is-out" }]), note: "Step 3: Substring <code>'sql'</code> sits inside <code>'nosql'</code>, returning Post 2 by mistake!" },
                    { stage: rowHTML("Outcome", [{ t: "Full O(N) table scan + corrupted search results [1, 2]", c: "is-out" }]), note: "<b>Conclusion.</b> Comma-separated lists violate <code>1NF</code>, disable B+Tree indexes, and cause substring false matches." },
                ]);
            }
            return framesFrom([
                { stage: tableHTML(["tag (PK col 1)", "post_id (PK col 2)"], [["nosql", "2"], ["postgres", "1"], ["redis", "2"], ["sql", "1"]]), note: "Step 1: <code>post_tags</code> stores atomic <code>(tag, post_id)</code> tuples sorted in a clustered B+Tree." },
                { stage: cellsHTML(["nosql|2", "postgres|1", "redis|2", "sql|1"], { 1: "is-cmp" }, { 1: "mid" }), note: "Step 2: Binary search on B+Tree root compares <code>'sql' &gt; 'postgres'</code> and jumps right." },
                { stage: cellsHTML(["nosql|2", "postgres|1", "redis|2", "sql|1"], { 3: "is-done" }, { 3: "HIT!" }), note: "Step 3: Lands directly on <code>('sql', 1)</code> without touching <code>'nosql'</code>!" },
                { stage: rowHTML("EXPLAIN", [{ t: "SEARCH post_tags USING PRIMARY KEY (tag=?) -> [1]", c: "is-done" }]), note: "<b>Conclusion.</b> Atomic M:N junction tables turn slow buggy substring scans into exact <code>O(log N)</code> B+Tree seeks." },
            ]);
        },
    };

    /* ======================================================================
       BASIC: UNIT 2 — INDEXING, QUERY PLANS & ACID TRANSACTIONS (Topics 7–11)
       ====================================================================== */

    VIZ["t07-btree-composite-prefix"] = {
        title: "B+Tree 3-Level Seek & Composite ESR Prefix (tenant_id, status, created_at)",
        legend: [["lg-act", "active B+Tree hop"], ["lg-done", "matched leaf slice"], ["lg-out", "pruned subtrees"]],
        build() {
            return framesFrom([
                {
                    stage: btreeSVG("Root: [ (42,'open') | (99,'closed') ]", "n-act", [
                        { label: "(10..) .. (42,'closed')", state: "n-idle" },
                        { label: "(42,'open','04-01'..'04-09')", state: "n-idle" },
                        { label: "(99,'closed'..'open')", state: "n-idle" },
                    ], [
                        { label: "(10,'open','04-02')", parent: 0 },
                        { label: "(42,'open','04-01')", parent: 1 },
                        { label: "(42,'open','04-03')", parent: 1 },
                        { label: "(99,'closed','04-02')", parent: 2 },
                    ]),
                    note: "Step 1: Query <code>WHERE tenant_id = 42 AND status = 'open' AND created_at &gt;= '2026-04-01'</code> enters the RAM-pinned Root.",
                },
                {
                    stage: btreeSVG("Root: [ (42,'open') | (99,'closed') ]", "n-done", [
                        { label: "(10..) PRUNED", state: "n-out" },
                        { label: "(42,'open', ..) HIT", state: "n-act" },
                        { label: "(99..) PRUNED", state: "n-out" },
                    ], [
                        { label: "(10,'open','04-02')", state: "n-out", parent: 0 },
                        { label: "(42,'open','04-01')", parent: 1 },
                        { label: "(42,'open','04-03')", parent: 1 },
                        { label: "(99,'closed','04-02')", state: "n-out", parent: 2 },
                    ], { "r>1": "e-act" }),
                    note: "Step 2: Equality prefix <code>(42, 'open')</code> prunes Tenants 10 and 99 immediately and descends to internal node #1.",
                },
                {
                    stage: btreeSVG("Root: [ (42,'open') | (99,'closed') ]", "n-done", [
                        { label: "Pruned", state: "n-out" },
                        { label: "(42,'open', ..)", state: "n-done" },
                        { label: "Pruned", state: "n-out" },
                    ], [
                        { label: "Pruned", state: "n-out", parent: 0 },
                        { label: "(42,'open','04-01')", state: "n-act", parent: 1 },
                        { label: "(42,'open','04-03')", state: "n-idle", parent: 1 },
                        { label: "(99,'closed','04-02')", state: "n-out", parent: 2 },
                    ], { "r>1": "e-done", "m1>l1": "e-act" }),
                    note: "Step 3: Range bound <code>'2026-04-01'</code> lands at the first matching leaf and follows sibling links horizontally.",
                },
                {
                    stage: btreeSVG("Root: [ (42,'open') | (99,'closed') ]", "n-done", [
                        { label: "Pruned", state: "n-out" },
                        { label: "(42,'open', ..)", state: "n-done" },
                        { label: "Pruned", state: "n-out" },
                    ], [
                        { label: "Pruned", state: "n-out", parent: 0 },
                        { label: "(42,'open','04-01')", state: "n-done", parent: 1 },
                        { label: "(42,'open','04-03')", state: "n-done", parent: 1 },
                        { label: "Stop != (42,'open')", state: "n-out", parent: 2 },
                    ], { "r>1": "e-done", "m1>l1": "e-done", "m1>l2": "e-done", sib1: "e-done" }),
                    note: "<b>Conclusion.</b> Placing <b>Equality</b> columns before the <b>Range/Sort</b> column clusters all matches into one contiguous leaf run!" },
            ]);
        },
    };

    VIZ["q07-composite-column-order"] = {
        title: "Composite Index Column Order: (created_at, tenant, status) vs (tenant, status, created_at)",
        legend: [["lg-done", "tight tenant slice"], ["lg-out", "wasted cross-tenant leaf scan"]],
        options: [
            { value: "esr", label: "Optimal ESR: (tenant_id, status, created_at)" },
            { value: "bad", label: "Baseline: Range First (created_at, tenant_id, status)" },
        ],
        build(opt = "esr") {
            if (opt === "bad") {
                return framesFrom([
                    { stage: cellsHTML(["04-01|t9", "04-01|t42", "04-02|t7", "04-02|t88", "04-03|t42", "04-04|t15"], { 0: "is-active" }, { 0: "start" }), note: "Step 1: Index sorted by <code>created_at</code> first seeks to <code>'2026-04-01'</code>." },
                    { stage: cellsHTML(["04-01|t9", "04-01|t42", "04-02|t7", "04-02|t88", "04-03|t42", "04-04|t15"], { 0: "is-out", 1: "is-done", 2: "is-out", 3: "is-out" }), note: "Step 2: Must linearly inspect and discard <code>t9</code>, <code>t7</code>, <code>t88</code> across every single day!" },
                    { stage: cellsHTML(["04-01|t9", "04-01|t42", "04-02|t7", "04-02|t88", "04-03|t42", "04-04|t15"], { 0: "is-out", 1: "is-done", 2: "is-out", 3: "is-out", 4: "is-done", 5: "is-out" }), note: "Step 3: Cannot stop early until the very end of the entire table's date range." },
                    { stage: rowHTML("EXPLAIN", [{ t: "SEARCH USING idx_bad_order (created_at>?) -> scans ALL tenants!", c: "is-out" }]), note: "<b>Conclusion.</b> Putting a range column first prevents B+Tree narrowing on trailing equality columns." },
                ]);
            }
            return framesFrom([
                { stage: cellsHTML(["t7|open|04-02", "t42|closed|04-01", "t42|open|04-01", "t42|open|04-03", "t88|open|04-02"]), note: "Step 1: Leaves sorted lexicographically by <code>(tenant_id, status, created_at)</code>." },
                { stage: cellsHTML(["t7|open|04-02", "t42|closed|04-01", "t42|open|04-01", "t42|open|04-03", "t88|open|04-02"], { 3: "is-active" }, { 3: "DESC SEEK" }), note: "Step 2: Reverse scan for <code>ORDER BY created_at DESC</code> jumps directly to the newest <code>(42, 'open')</code> leaf!" },
                { stage: cellsHTML(["t7|open|04-02", "t42|closed|04-01", "t42|open|04-01", "t42|open|04-03", "t88|open|04-02"], { 0: "is-dim", 1: "is-dim", 2: "is-done", 3: "is-done", 4: "is-dim" }, { 2: "STOP", 3: "START" }), note: "Step 3: Reads 2 contiguous entries and stops immediately when prefix leaves <code>(42, 'open')</code>." },
                { stage: rowHTML("EXPLAIN", [{ t: "SEARCH USING idx_good_order (tenant_id=? AND status=? AND created_at>?)", c: "is-done" }]), note: "<b>Conclusion.</b> ESR column ordering binds all 3 predicates and delivers sorted results with zero temp sort." },
            ]);
        },
    };

    VIZ["t08-explain-sargability"] = {
        title: "EXPLAIN SARGability: Wrapping Column in Function vs Half-Open Range Seek",
        legend: [["lg-out", "full index SCAN"], ["lg-done", "O(log N) B+Tree SEARCH"], ["lg-cmp", "evaluating"]],
        build() {
            return framesFrom([
                { stage: cellsHTML(["2024-02", "2024-09", "2025-03", "2025-11", "2026-05", "2027-01"]), note: "Step 1: B+Tree index <code>idx_audit_created</code> holds sorted ISO timestamps." },
                { stage: stackHTML(rowHTML("Non-SARGable", [{ t: "WHERE SUBSTR(created_at, 1, 4) = '2026'", c: "is-out" }]), cellsHTML(["2024-02", "2024-09", "2025-03", "2025-11", "2026-05", "2027-01"], { 0: "is-cmp", 1: "is-cmp", 2: "is-cmp", 3: "is-cmp", 4: "is-active", 5: "is-cmp" })), note: "Step 2: Wrapping the column in <code>SUBSTR()</code> forces a full linear <code>SCAN</code> across every year!" },
                { stage: stackHTML(rowHTML("SARGable Rewrite", [{ t: "WHERE created_at >= '2026-01-01' AND created_at < '2027-01-01'", c: "is-done" }]), cellsHTML(["2024-02", "2024-09", "2025-03", "2025-11", "2026-05", "2027-01"], { 2: "is-cmp" }, { 2: "mid" })), note: "Step 3: Bare column comparison binary-searches the B+Tree root (<code>'2025-03' &lt; '2026-01-01'</code> -> go right)." },
                { stage: cellsHTML(["2024-02", "2024-09", "2025-03", "2025-11", "2026-05", "2027-01"], { 0: "is-dim", 1: "is-dim", 2: "is-dim", 3: "is-dim", 4: "is-done", 5: "is-dim" }, { 4: "SEARCH HIT" }), note: "<b>Conclusion.</b> Half-open date intervals keep columns bare so B+Trees seek in <code>O(log N)</code> without midnight boundary bugs." },
            ]);
        },
    };

    VIZ["q08-sargable-rewrite"] = {
        title: "Expression Index Rescue: LOWER(email) = 'ada@db.io'",
        legend: [["lg-out", "full heap SCAN"], ["lg-done", "expression index SEARCH"]],
        options: [
            { value: "expr", label: "Optimal: CREATE INDEX ON audit_logs(LOWER(email))" },
            { value: "raw", label: "Baseline: Index on Raw email Only" },
        ],
        build(opt = "expr") {
            if (opt === "raw") {
                return framesFrom([
                    { stage: cellsHTML(["'Ada@DB.io'", "'Zoe@DB.io'", "'ada@db.io'", "'bob@db.io'"]), note: "Step 1: Raw <code>idx_email(email)</code> sorts ASCII uppercase <code>'A'..'Z'</code> (65..90) ahead of lowercase <code>'a'..'z'</code> (97..122)." },
                    { stage: cellsHTML(["'Ada@DB.io'", "'Zoe@DB.io'", "'ada@db.io'", "'bob@db.io'"], { 0: "is-active", 2: "is-active" }), note: "Step 2: Matches for <code>LOWER(email) = 'ada@db.io'</code> sit scattered across completely separate parts of the tree!" },
                    { stage: cellsHTML(["'Ada@DB.io'", "'Zoe@DB.io'", "'ada@db.io'", "'bob@db.io'"], { 0: "is-cmp", 1: "is-cmp", 2: "is-cmp", 3: "is-cmp" }), note: "Step 3: Planner abandons <code>idx_email</code> and performs a full table <code>SCAN</code>." },
                    { stage: rowHTML("Plan", [{ t: "SCAN audit_logs (O(N) CPU + I/O)", c: "is-out" }]), note: "<b>Conclusion.</b> A raw case-sensitive index cannot serve <code>LOWER(email) = ?</code> without scanning the table." },
                ]);
            }
            return framesFrom([
                { stage: rowHTML("DDL", [{ t: "CREATE INDEX idx_audit_lower_email ON audit_logs(LOWER(email));", c: "is-act" }]), note: "Step 1: Define an expression index matching the exact function used in <code>WHERE</code>." },
                { stage: cellsHTML(["'ada@db.io'->id=1", "'bob@db.io'->id=2", "'zoe@db.io'->id=3"]), note: "Step 2: Inserts pre-compute <code>LOWER('Ada@DB.io') -> 'ada@db.io'</code> into sorted B+Tree leaves." },
                { stage: cellsHTML(["'ada@db.io'->id=1", "'bob@db.io'->id=2", "'zoe@db.io'->id=3"], { 0: "is-done" }, { 0: "SEEK" }), note: "Step 3: Query <code>WHERE LOWER(email) = 'ada@db.io'</code> seeks straight to slot 0!" },
                { stage: rowHTML("Plan", [{ t: "SEARCH audit_logs USING COVERING INDEX idx_audit_lower_email (<expr>=?)", c: "is-done" }]), note: "<b>Conclusion.</b> Matching the exact <code>WHERE</code> expression inside <code>CREATE INDEX</code> restores <code>O(log N)</code> covering lookups." },
            ]);
        },
    };

    VIZ["t09-acid-transfer"] = {
        title: "ACID Transaction & SAVEPOINT Partial Rollback on $30 Transfer",
        legend: [["lg-act", "uncommitted work"], ["lg-done", "durable commit"], ["lg-out", "rolled back sub-step"]],
        build() {
            return framesFrom([
                { stage: tableHTML(["account", "cents", "tx_status"], [["ada", "10000", "committed"], ["bob", "2000", "committed"]]), note: "Step 1: Initial balances: Ada = <code>10000</code>, Bob = <code>2000</code> (Total invariant = <code>12000</code> cents)." },
                { stage: tableHTML(["account", "cents", "tx_status"], [["ada", "7000 (-3000)", "uncommitted (in BEGIN)"], ["bob", "5000 (+3000)", "uncommitted (in BEGIN)"]], { 0: "is-act", 1: "is-act" }), note: "Step 2: <code>BEGIN</code> debits Ada and credits Bob; concurrent readers still see the old committed snapshot." },
                { stage: stackHTML(rowHTML("SAVEPOINT sp_bonus", [{ t: "INSERT INTO bonus_log VALUES (1, NULL) -> NOT NULL Error!", c: "is-out" }]), rowHTML("Recovery", [{ t: "ROLLBACK TO SAVEPOINT sp_bonus (Transfer stays alive!)", c: "is-act" }])), note: "Step 3: Optional bonus log fails! <code>ROLLBACK TO SAVEPOINT sp_bonus</code> undoes ONLY the bonus insert." },
                { stage: tableHTML(["account", "cents", "tx_status"], [["ada", "7000", "COMMITTED (WAL fsynced)"], ["bob", "5000", "COMMITTED (WAL fsynced)"]], { 0: "is-done", 1: "is-done" }), note: "<b>Conclusion.</b> Explicit <code>BEGIN ... COMMIT</code> + <code>SAVEPOINT</code> preserves the <code>12000</code>-cent invariant atomically across partial side-effect errors." },
            ]);
        },
    };

    VIZ["q09-atomic-transfer"] = {
        title: "Crash Mid-Transfer: Autocommit Money Loss vs Atomic Transaction Rollback",
        legend: [["lg-out", "$30 lost forever!"], ["lg-done", "100% conserved"]],
        options: [
            { value: "tx", label: "Optimal: Explicit BEGIN ... COMMIT / ROLLBACK" },
            { value: "auto", label: "Baseline: Per-Statement Autocommit" },
        ],
        build(opt = "tx") {
            if (opt === "auto") {
                return framesFrom([
                    { stage: tableHTML(["id", "cents"], [["ada", "10000"], ["bob", "2000"]]), note: "Step 1: Connection runs in default per-statement autocommit mode." },
                    { stage: tableHTML(["id", "cents"], [["ada", "7000 (AUTOCOMMITTED!)"], ["bob", "2000"]], { 0: "is-act" }), note: "Step 2: Debit <code>UPDATE</code> commits to WAL immediately on its own." },
                    { stage: rowHTML("Crash Event", [{ t: "App pod OOM-killed before crediting Bob!", c: "is-out" }]), note: "Step 3: Network socket closes before Statement 2 ever reaches the database." },
                    { stage: rowHTML("Audit Total", [{ t: "SUM(cents) = 9000 != 12000 ($30 vanished!)", c: "is-out" }]), note: "<b>Conclusion.</b> Multi-step mutations under autocommit leave permanently half-applied state on crashes." },
                ]);
            }
            return framesFrom([
                { stage: tableHTML(["id", "cents"], [["ada", "10000"], ["bob", "2000"]]), note: "Step 1: Handler opens an explicit <code>BEGIN</code> transaction." },
                { stage: tableHTML(["id", "cents"], [["ada", "7000 (uncommitted XID)"], ["bob", "2000"]], { 0: "is-act" }), note: "Step 2: Debit writes uncommitted state tagged with the in-flight transaction ID." },
                { stage: rowHTML("Crash Event", [{ t: "Socket drops mid-flight -> Engine aborts uncommitted XID!", c: "is-cmp" }]), note: "Step 3: Because no <code>COMMIT</code> was received, the engine rolls back the open transaction." },
                { stage: tableHTML(["id", "cents"], [["ada", "10000 (Restored!)"], ["bob", "2000"]], { 0: "is-done", 1: "is-done" }), note: "<b>Conclusion.</b> Explicit transaction boundaries guarantee all-or-nothing balance conservation." },
            ]);
        },
    };

    VIZ["t10-pessimistic-vs-optimistic"] = {
        title: "Concurrency Control: Pessimistic FOR UPDATE vs Optimistic Compare-And-Swap",
        legend: [["lg-act", "holding / testing"], ["lg-done", "winner"], ["lg-out", "conflict detected"]],
        options: [
            { value: "cas", label: "Optimistic CAS: UPDATE ... WHERE status = 'free'" },
            { value: "pess", label: "Pessimistic: SELECT ... FOR UPDATE Lock Queue" },
        ],
        build(opt = "cas") {
            if (opt === "pess") {
                return framesFrom([
                    { stage: tableHTML(["seat_no", "status", "lock"], [["A1", "free", "none"]]), note: "Step 1: Seat <code>A1</code> is free; Ada and Bob both start checkout transactions." },
                    { stage: panesHTML([{ title: "Tx 1 (Ada)", items: [{ text: "SELECT ... FOR UPDATE -> Holds X-Lock", cls: "is-act" }] }, { title: "Tx 2 (Bob)", items: [{ text: "SELECT ... FOR UPDATE -> WAITING", cls: "is-cmp" }] }]), note: "Step 2: Ada acquires the row lock at read time; Bob blocks in the lock queue." },
                    { stage: panesHTML([{ title: "Tx 1 (Ada)", items: [{ text: "UPDATE status='booked', holder='ada'; COMMIT", cls: "is-done" }] }, { title: "Tx 2 (Bob)", items: ["Waking up after Ada commits..."] }]), note: "Step 3: Ada commits and releases her exclusive lock." },
                    { stage: panesHTML([{ title: "Tx 2 (Bob)", items: [{ text: "Re-reads latest row: status='booked' -> returns Sold Out", cls: "is-out" }] }]), note: "<b>Conclusion.</b> <code>FOR UPDATE</code> serializes high-contention writes safely, at the cost of holding locks while computing." },
                ]);
            }
            return framesFrom([
                { stage: tableHTML(["seat_no", "status", "holder"], [["A1", "free", "NULL"]]), note: "Step 1: Both Ada and Bob view seat <code>A1</code> without acquiring any read locks during user think-time." },
                { stage: rowHTML("Ada Submits First", [{ t: "UPDATE seats SET status='booked', holder='ada' WHERE seat_no='A1' AND status='free'", c: "is-act" }]), note: "Step 2: Ada's atomic Compare-And-Swap checks <code>status = 'free'</code> under the brief row write latch." },
                { stage: tableHTML(["seat_no", "status", "holder"], [["A1", "booked", "ada (RETURNING 1 row -> WINNER!)"]], { 0: "is-done" }), note: "Step 3: Predicate is <code>TRUE</code> -> updates 1 row and confirms Ada's ticket!" },
                { stage: stackHTML(tableHTML(["seat_no", "status", "holder"], [["A1", "booked", "ada"]], { 0: "is-done" }), rowHTML("Bob's Identical CAS", [{ t: "WHERE seat_no='A1' AND status='free' -> 0 rows updated (Clean Sold-Out!)", c: "is-out" }])), note: "<b>Conclusion.</b> Atomic conditional <code>UPDATE ... RETURNING</code> prevents double-booking with zero read-time locks." },
            ]);
        },
    };

    VIZ["q10-seat-booking-cas"] = {
        title: "Final Seat Booking: Read-Then-Write Double-Book Bug vs Atomic CAS",
        legend: [["lg-done", "single winner"], ["lg-out", "double-booked / rejected"]],
        options: [
            { value: "cas", label: "Optimal: Conditional UPDATE ... WHERE status = 'free'" },
            { value: "race", label: "Baseline: App SELECT Check Then Unconditional UPDATE" },
        ],
        build(opt = "cas") {
            if (opt === "race") {
                return framesFrom([
                    { stage: panesHTML([{ title: "Handler 1 (Ada)", items: [{ text: "SELECT status -> 'free'", cls: "is-act" }] }, { title: "Handler 2 (Bob)", items: [{ text: "SELECT status -> 'free'", cls: "is-act" }] }]), note: "Step 1: Both HTTP handlers read <code>'free'</code> under <code>Read Committed</code> before either writes." },
                    { stage: rowHTML("Handler 1 Writes", [{ t: "UPDATE seats SET status='booked', holder='ada' WHERE seat_no='A1'", c: "is-act" }]), note: "Step 2: Ada's handler writes <code>holder='ada'</code> and returns <code>200 Confirmed</code> to Ada." },
                    { stage: rowHTML("Handler 2 Overwrites!", [{ t: "UPDATE seats SET status='booked', holder='bob' WHERE seat_no='A1'", c: "is-out" }]), note: "Step 3: Bob's handler has no <code>AND status = 'free'</code> guard and overwrites Ada!" },
                    { stage: panesHTML([{ title: "Customer Responses", items: [{ text: "Ada: 200 Confirmed!", cls: "is-out" }, { text: "Bob: 200 Confirmed!", cls: "is-out" }] }, { title: "DB Row", items: [{ text: "holder='bob' (Double-booked!)", cls: "is-out" }] }]), note: "<b>Conclusion.</b> Unconditional <code>UPDATE</code> after an application <code>SELECT</code> double-sells inventory under concurrency." },
                ]);
            }
            return framesFrom([
                { stage: tableHTML(["seat_no", "status", "holder"], [["A1", "free", "NULL"]]), note: "Step 1: Seat <code>A1</code> starts <code>'free'</code>." },
                { stage: rowHTML("Ada CAS", [{ t: "UPDATE ... WHERE seat_no='A1' AND status='free' RETURNING * -> ('A1', 'ada')", c: "is-done" }]), note: "Step 2: Ada's atomic predicate matches <code>'free'</code>, updates to <code>'booked'</code>, and returns 1 row." },
                { stage: tableHTML(["seat_no", "status", "holder"], [["A1", "booked", "ada"]], { 0: "is-done" }), note: "Step 3: Row state on page is now <code>status = 'booked'</code>." },
                { stage: rowHTML("Bob CAS", [{ t: "UPDATE ... WHERE seat_no='A1' AND status='free' RETURNING * -> None (409 Sold Out)", c: "is-out" }]), note: "<b>Conclusion.</b> Guarding the <code>UPDATE</code> predicate in SQL guarantees at most 1 winner." },
            ]);
        },
    };

    VIZ["t11-offset-vs-keyset"] = {
        title: "Deep Pagination: O(Offset) Scan-and-Discard vs O(log N) Keyset Cursor Seek",
        legend: [["lg-out", "read & discarded"], ["lg-done", "emitted page rows"], ["lg-act", "B+Tree cursor seek"]],
        options: [
            { value: "keyset", label: "Keyset Seek: WHERE (created_at, id) < ('04-03', 4)" },
            { value: "offset", label: "Baseline: LIMIT 2 OFFSET 2 (+ Live Insert Drift!)" },
        ],
        build(opt = "keyset") {
            if (opt === "offset") {
                return framesFrom([
                    { stage: cellsHTML(["#5 (04-04)", "#4 (04-03)", "#3 (04-02)", "#2 (04-02)", "#1 (04-01)"], { 0: "is-done", 1: "is-done" }), note: "Step 1: Page 1 (<code>LIMIT 2 OFFSET 0</code>) shows posts <code>#5</code> and <code>#4</code>." },
                    { stage: cellsHTML(["#6 (NEW!)", "#5 (04-04)", "#4 (04-03)", "#3 (04-02)", "#2 (04-02)", "#1 (04-01)"], { 0: "is-active" }), note: "Step 2: New post <code>#6</code> arrives at the top of the feed while user reads Page 1." },
                    { stage: cellsHTML(["#6 (NEW!)", "#5 (04-04)", "#4 (DUP!)", "#3 (04-02)", "#2 (04-02)", "#1 (04-01)"], { 0: "is-out", 1: "is-out", 2: "is-active", 3: "is-done" }), note: "Step 3: Page 2 (<code>OFFSET 2</code>) scans &amp; discards <code>#6, #5</code> and re-emits <b>duplicate <code>#4</code></b>!" },
                    { stage: rowHTML("Verdict", [{ t: "O(Offset) linear CPU burn + duplicate feed items on live writes", c: "is-out" }]), note: "<b>Conclusion.</b> Deep <code>OFFSET</code> degrades linearly and drifts whenever new rows arrive at the top." },
                ]);
            }
            return framesFrom([
                { stage: cellsHTML(["#5 (04-04)", "#4 (04-03)", "#3 (04-02)", "#2 (04-02)", "#1 (04-01)"], { 0: "is-done", 1: "is-done" }, { 1: "CURSOR" }), note: "Step 1: Page 1 returns <code>[#5, #4]</code> and encodes last tuple cursor <code>('2026-04-03', 4)</code>." },
                { stage: cellsHTML(["#6 (NEW!)", "#5 (04-04)", "#4 (04-03)", "#3 (04-02)", "#2 (04-02)", "#1 (04-01)"], { 0: "is-dim" }), note: "Step 2: Concurrent post <code>#6</code> inserts at top of feed." },
                { stage: cellsHTML(["#6 (NEW!)", "#5 (04-04)", "#4 (04-03)", "#3 (04-02)", "#2 (04-02)", "#1 (04-01)"], { 0: "is-dim", 1: "is-dim", 2: "is-dim", 3: "is-done", 4: "is-done" }, { 3: "SEEK!" }), note: "Step 3: <code>WHERE (created_at, id) &lt; ('2026-04-03', 4)</code> seeks directly into B+Tree to <code>[#3, #2]</code>!" },
                { stage: rowHTML("Verdict", [{ t: "Constant O(log N) latency at Page 1 or Page 500,000 + zero duplicates!", c: "is-done" }]), note: "<b>Conclusion.</b> Row-value keyset cursors give flat sub-millisecond seeks at arbitrary depth and handle timestamp ties cleanly." },
            ]);
        },
    };

    VIZ["q11-keyset-cursor"] = {
        title: "Tie-Safe Row-Value Cursor on Identical Timestamps ('2026-04-02')",
        legend: [["lg-done", "returned page"], ["lg-out", "skipped by naive <"]],
        options: [
            { value: "tuple", label: "Optimal: (created_at, id) < (last_ts, last_id)" },
            { value: "single", label: "Baseline: created_at < last_ts Only (Skips Ties!)" },
        ],
        build(opt = "tuple") {
            if (opt === "single") {
                return framesFrom([
                    { stage: tableHTML(["id", "created_at"], [["4", "2026-04-03"], ["3", "2026-04-02"], ["2", "2026-04-02"], ["1", "2026-04-01"]]), note: "Step 1: Posts <code>id=3</code> and <code>id=2</code> share timestamp <code>'2026-04-02'</code>." },
                    { stage: tableHTML(["id", "created_at"], [["4", "2026-04-03 (Page 1)"], ["3", "2026-04-02 (Page 1 end)"]], { 0: "is-done", 1: "is-done" }), note: "Step 2: Page 1 returns <code>[4, 3]</code> and records only <code>last_ts = '2026-04-02'</code>." },
                    { stage: tableHTML(["id", "created_at", "created_at < '2026-04-02'"], [["2", "2026-04-02", "FALSE (LOST!)"], ["1", "2026-04-01", "TRUE"]], { 0: "is-act", 1: "is-done" }), note: "Step 3: <code>'2026-04-02' &lt; '2026-04-02'</code> is <code>FALSE</code>, permanently skipping <code>id=2</code>!" },
                    { stage: rowHTML("Buggy Result", [{ t: "id=2 vanished between Page 1 and Page 2!", c: "is-out" }]), note: "<b>Conclusion.</b> Filtering on non-unique <code>created_at</code> alone drops every tied sibling row." },
                ]);
            }
            return framesFrom([
                { stage: tableHTML(["id", "created_at"], [["4", "2026-04-03 (Page 1)"], ["3", "2026-04-02 (Cursor: '04-02', 3)"]], { 0: "is-done", 1: "is-done" }), note: "Step 1: Page 1 records composite cursor <code>('2026-04-02', 3)</code>." },
                { stage: rowHTML("Expanded SQL", [{ t: "created_at < '2026-04-02' OR (created_at = '2026-04-02' AND id < 3)", c: "is-act" }]), note: "Step 2: Row-value comparison tests tie-breaker <code>id &lt; 3</code> whenever timestamps tie." },
                { stage: tableHTML(["id", "created_at", "(ts, id) < ('2026-04-02', 3)"], [["3", "2026-04-02", "FALSE (3 < 3 false)"], ["2", "2026-04-02", "TRUE (tie + 2 < 3!)"], ["1", "2026-04-01", "TRUE (older date)"]], { 1: "is-done", 2: "is-done" }), note: "Step 3: <code>id = 2</code> satisfies the tie-breaker branch cleanly!" },
                { stage: rowHTML("Page 2 Result", [{ t: "id=2 ('2026-04-02')", c: "is-done" }, { t: "id=1 ('2026-04-01')", c: "is-done" }]), note: "<b>Conclusion.</b> Always end cursor <code>ORDER BY</code> and tuple predicates with a unique tie-breaker column (<code>id</code>)." },
            ]);
        },
    };

    /* ======================================================================
       BASIC: UNIT 3 — APP INTEGRATION & CHOOSING THE RIGHT STORE (Topics 12–16)
       ====================================================================== */

    VIZ["t12-pool-and-prepared-stmt"] = {
        title: "Bounded Connection Pool & Parameterized Wire-Protocol AST Separation",
        legend: [["lg-act", "parsing / binding"], ["lg-done", "safe / pooled"]],
        build() {
            const steps = ["App Handler", "Warm Pool (32)", "Parse SQL ($1)", "Bind Bytes", "B+Tree Seek"];
            return framesFrom([
                { stage: pipelineSVG(steps, { 0: "n-act", 1: "n-act" }, { 1: "<0.05 ms checkout" }), note: "Step 1: Handler borrows an already-authenticated TLS connection from the bounded pool (skipping 35 ms TCP/TLS/fork setup)." },
                { stage: pipelineSVG(steps, { 0: "n-done", 1: "n-done", 2: "n-act" }, { 2: "AST Fixed!" }), note: "Step 2: <code>SELECT id FROM users WHERE email = $1</code> compiles into a fixed 1-predicate AST before reading user input." },
                { stage: stackHTML(pipelineSVG(steps, { 0: "n-done", 1: "n-done", 2: "n-done", 3: "n-act" }, { 3: "Literal slot $1" }), rowHTML("Wire Bind", [{ t: "$1 = \"' OR '1'='1\" (sent in binary data frame, never parsed!)", c: "is-act" }])), note: "Step 3: User string binds strictly as typed literal value bytes into slot <code>$1</code>." },
                { stage: stackHTML(pipelineSVG(steps, { 0: "n-done", 1: "n-done", 2: "n-done", 3: "n-done", 4: "n-done" }, { 4: "0 rows, conn recycled" }), rowHTML("Result", [{ t: "0 matches -> connection returned clean to pool", c: "is-done" }])), note: "<b>Conclusion.</b> Bounded pools protect DB CPU/RAM from connection churn, while out-of-band parameter binding makes value SQL injection impossible." },
            ]);
        },
    };

    VIZ["q12-sql-injection-defense"] = {
        title: "SQL Injection AST Hijack vs Parameterized Placeholder Binding",
        legend: [["lg-out", "compromised AST"], ["lg-done", "locked AST"]],
        options: [
            { value: "param", label: "Optimal: Parameterized WHERE email = ?" },
            { value: "interp", label: "Baseline: String Interpolation f\"... '{inp}'\"" },
        ],
        build(opt = "param") {
            if (opt === "interp") {
                return framesFrom([
                    { stage: rowHTML("Attacker Payload", [{ t: "email = \"' OR '1'='1\"", c: "is-act" }]), note: "Step 1: Attacker submits quote-breaking payload into login form." },
                    { stage: codeHTML(["sql = f\"SELECT email FROM users WHERE email = '{inp}'\"", "# Expanded: SELECT email FROM users WHERE email = '' OR '1'='1'"], { 1: "is-out" }), note: "Step 2: String concatenation embeds unescaped quotes straight into SQL source text." },
                    { stage: panesHTML([{ title: "Hijacked AST", items: ["OR", "  ├── email = '' (FALSE)", { text: "  └── '1' = '1' (ALWAYS TRUE!)", cls: "is-out" }] }]), note: "Step 3: SQL parser builds a two-branch <code>OR</code> tree that evaluates to <code>TRUE</code> on every row!" },
                    { stage: rowHTML("Leaked Rows", [{ t: "admin@db.io (COMPROMISED!)", c: "is-out" }, { t: "ada@db.io", c: "is-out" }]), note: "<b>Conclusion.</b> Never build SQL with f-strings or template literals on user data." },
                ]);
            }
            return framesFrom([
                { stage: rowHTML("Static SQL Template", [{ t: "SELECT email FROM users WHERE email = ?", c: "is-done" }]), note: "Step 1: Driver sends static SQL with placeholder <code>?</code> to the parser first." },
                { stage: panesHTML([{ title: "Locked AST", items: [{ text: "Equals(Column('email'), ParamSlot(0))", cls: "is-done" }] }]), note: "Step 2: AST is compiled and frozen with a single <code>Equals</code> node — no <code>OR</code> node can ever be added." },
                { stage: panesHTML([{ title: "Bound Value", items: [{ text: "ParamSlot(0) = \"' OR '1'='1\"", cls: "is-act" }] }]), note: "Step 3: B+Tree searches for an email literally equal to those 12 characters." },
                { stage: rowHTML("Query Result", [{ t: "[] (0 rows — attack neutralized completely)", c: "is-done" }]), note: "<b>Conclusion.</b> Bound parameters separate code from data at the wire-protocol level." },
            ]);
        },
    };

    VIZ["t13-migrations-and-backups"] = {
        title: "Rolling Deploy Schema Compatibility & Physical Base + Continuous WAL PITR",
        legend: [["lg-act", "active phase"], ["lg-done", "zero-downtime / zero-loss"]],
        build() {
            const steps = ["1. Expand Col", "2. v1+v2 Rollout", "3. Contract Col", "4. Base + WAL", "5. PITR Clone"];
            return framesFrom([
                { stage: pipelineSVG(steps, { 0: "n-act" }, { 0: "Nullable full_name" }), note: "Step 1 (Expand): Add nullable <code>full_name</code> while keeping legacy <code>name</code> intact." },
                { stage: pipelineSVG(steps, { 0: "n-done", 1: "n-act" }, { 1: "v1 & v2 coexist!" }), note: "Step 2 (Rollout): Old <code>v1</code> pods and dual-writing <code>v2</code> pods query the database simultaneously with zero errors." },
                { stage: pipelineSVG(steps, { 0: "n-done", 1: "n-done", 2: "n-act", 3: "n-act" }, { 2: "Drop old name", 3: "5s WAL -> S3" }), note: "Step 3–4 (Contract + WAL Archive): Once zero <code>v1</code> pods remain, drop legacy column; WAL streams to S3 every 5 seconds." },
                { stage: pipelineSVG(steps, { 0: "n-done", 1: "n-done", 2: "n-done", 3: "n-done", 4: "n-done" }, { 4: "Replay to 14:02:58!" }), note: "<b>Conclusion.</b> Expand-Contract prevents deploy outages, and physical snapshots + WAL archiving enable exact-second PITR restores." },
            ]);
        },
    };

    VIZ["q13-migration-ledger"] = {
        title: "Idempotent Checksummed Migration Ledger (schema_migrations)",
        legend: [["lg-done", "applied / verified skip"], ["lg-out", "error / tamper caught"]],
        options: [
            { value: "ledger", label: "Optimal: Checksummed schema_migrations Table" },
            { value: "blind", label: "Baseline: Unrecorded Raw DDL Script" },
        ],
        build(opt = "ledger") {
            if (opt === "blind") {
                return framesFrom([
                    { stage: rowHTML("Deploy #1", [{ t: "CREATE TABLE invoices (...) -> OK", c: "is-done" }]), note: "Step 1: First deploy runs raw <code>001.sql</code> without recording state." },
                    { stage: rowHTML("Deploy #2", [{ t: "Re-runs 001.sql -> OperationalError: table invoices already exists!", c: "is-out" }]), note: "Step 2: Second deploy crashes because no ledger tracks applied versions." },
                    { stage: rowHTML("Manual Edit", [{ t: "Dev edits 001.sql in git -> Staging has new col, Prod misses it!", c: "is-out" }]), note: "Step 3: Silent edits to old files create permanent schema drift between staging and prod." },
                    { stage: rowHTML("Outcome", [{ t: "Broken deploys + silent environment drift", c: "is-out" }]), note: "<b>Conclusion.</b> Unrecorded DDL scripts fail on re-runs and hide historical migration tampering." },
                ]);
            }
            return framesFrom([
                { stage: rowHTML("Hash Migration", [{ t: "SHA-256('CREATE TABLE invoices...')[:12] -> 'a94f1c2e8b10'", c: "is-act" }]), note: "Step 1: Runner computes deterministic SHA-256 digest of <code>001_init.sql</code>." },
                { stage: tableHTML(["version", "name", "checksum"], [["1", "init_invoices", "a94f1c2e8b10 (v1:applied)"]], { 0: "is-done" }), note: "Step 2: Applies DDL and records <code>(1, 'init_invoices', 'a94f1c2e8b10')</code> inside one transaction." },
                { stage: rowHTML("Deploy #2 Re-Run", [{ t: "Row v1 exists & digest == 'a94f1c2e8b10' -> v1:skipped!", c: "is-done" }]), note: "Step 3: Subsequent deploys verify matching digest and skip cleanly." },
                { stage: rowHTML("Tamper Guard", [{ t: "Edited 001_init.sql digest != 'a94f1c2e8b10' -> ValueError: Checksum drift!", c: "is-out" }]), note: "<b>Conclusion.</b> Atomic checksum ledgers guarantee idempotent rollouts and block history edits in CI." },
            ]);
        },
    };

    VIZ["t14-cache-aside-flow"] = {
        title: "Cache-Aside Read Miss Population & Write Invalidation (DEL Key)",
        legend: [["lg-act", "cache miss / DB query"], ["lg-done", "cache hit / fresh"], ["lg-cmp", "invalidated"]],
        build() {
            return framesFrom([
                { stage: panesHTML([{ title: "Redis Cache", items: [], empty: "user:42 absent (MISS)" }, { title: "Primary DB", items: [{ text: "user:42 -> plan='pro'", cls: "is-done" }] }]), note: "Step 1 (Read Miss): App checks Redis for <code>user:42</code> -> miss! Queries Primary DB." },
                { stage: panesHTML([{ title: "Redis Cache", items: [{ text: "user:42 = 'pro' (TTL 3600+jitter)", cls: "is-done" }] }, { title: "Primary DB", items: ["user:42 -> plan='pro'"] }]), note: "Step 2 (Populate): App writes <code>'pro'</code> into Redis with jittered TTL; hot reads now resolve in <code>~0.2 ms</code>." },
                { stage: panesHTML([{ title: "Redis Cache", items: [{ text: "DEL user:42 (Invalidated!)", cls: "is-cmp" }] }, { title: "Primary DB", items: [{ text: "COMMIT user:42 -> plan='enterprise'", cls: "is-act" }] }]), note: "Step 3 (Write): App commits <code>'enterprise'</code> in DB FIRST, then issues <code>DEL user:42</code>." },
                { stage: panesHTML([{ title: "Redis Cache", items: [{ text: "user:42 = 'enterprise' (Repopulated!)", cls: "is-done" }] }, { title: "Primary DB", items: [{ text: "user:42 -> plan='enterprise'", cls: "is-done" }] }]), note: "<b>Conclusion.</b> Commit-then-<code>DEL</code> avoids out-of-order dual-write cache poisoning and self-heals on the next read." },
            ]);
        },
    };

    VIZ["q14-cache-invalidation"] = {
        title: "Concurrent Writers A (200) & B (300): Dual-Write SET Race vs Write-Invalidate DEL",
        legend: [["lg-out", "stale cache (200 != 300)"], ["lg-done", "consistent (300 == 300)"]],
        options: [
            { value: "del", label: "Optimal: DB Commit -> cache.delete(key)" },
            { value: "set", label: "Baseline: Dual-Write DB + cache.set(key, val)" },
        ],
        build(opt = "del") {
            if (opt === "set") {
                return framesFrom([
                    { stage: panesHTML([{ title: "Primary DB", items: [{ text: "Writer A commits u1 = 200", cls: "is-act" }] }, { title: "Redis", items: ["u1 = 100"] }]), note: "Step 1: Writer A commits <code>200</code> in DB, then pauses 5 ms on GC before calling Redis." },
                    { stage: panesHTML([{ title: "Primary DB", items: [{ text: "Writer B commits u1 = 300 (Newest!)", cls: "is-done" }] }, { title: "Redis", items: [{ text: "Writer B sets u1 = 300", cls: "is-done" }] }]), note: "Step 2: Writer B commits <code>300</code> in DB and immediately updates Redis to <code>300</code>." },
                    { stage: panesHTML([{ title: "Primary DB", items: ["u1 = 300"] }, { title: "Redis", items: [{ text: "Paused Writer A overwrites u1 = 200!", cls: "is-out" }] }]), note: "Step 3: Delayed Writer A wakes up and runs <code>cache.set('u1', 200)</code>, clobbering <code>300</code>!" },
                    { stage: rowHTML("Divergence", [{ t: "DB = 300, Redis = 200 (Stale for entire 1-hour TTL!)", c: "is-out" }]), note: "<b>Conclusion.</b> Dual-writing values across DB and cache suffers permanent out-of-order stale overwrites." },
                ]);
            }
            return framesFrom([
                { stage: panesHTML([{ title: "Primary DB", items: ["Writer A -> 200", { text: "Writer B -> 300", cls: "is-done" }] }, { title: "Redis", items: ["u1 = 100"] }]), note: "Step 1: Writers A and B commit <code>200</code> then <code>300</code> in the database." },
                { stage: panesHTML([{ title: "Primary DB", items: ["u1 = 300"] }, { title: "Redis", items: [{ text: "B runs DEL u1 -> empty", cls: "is-cmp" }, { text: "Delayed A runs DEL u1 -> still empty!", cls: "is-cmp" }] }]), note: "Step 2: Both writers execute idempotent <code>DEL u1</code>; arrival order no longer matters!" },
                { stage: panesHTML([{ title: "Next Reader", items: [{ text: "Redis MISS -> reads DB (300)", cls: "is-act" }] }, { title: "Primary DB", items: ["u1 = 300"] }]), note: "Step 3: Next reader sees empty cache slot and fetches authoritative <code>300</code> from DB." },
                { stage: panesHTML([{ title: "Primary DB", items: [{ text: "u1 = 300", cls: "is-done" }] }, { title: "Redis", items: [{ text: "u1 = 300 (100% Synced!)", cls: "is-done" }] }]), note: "<b>Conclusion.</b> Idempotent <code>DEL</code> on write + lazy cache-aside repopulation converges cleanly to <code>(300, 300)</code>." },
            ]);
        },
    };

    VIZ["t15-oltp-vs-olap-decision"] = {
        title: "Matching Workload Physics: OLTP Row Pages vs OLAP Columnar Chunks vs S3 Blobs",
        legend: [["lg-done", "optimal engine match"], ["lg-out", "skipped unused bytes"]],
        build() {
            return framesFrom([
                { stage: rowHTML("Workload 1: Checkout Point Write (<2 ms)", [{ t: "PostgreSQL Row Store: 1 B+Tree seek + 1 WAL append", c: "is-done" }]), note: "Step 1 (OLTP): Short ACID point lookups and writes touch whole rows contiguously on <code>8 KB</code> pages." },
                { stage: rowHTML("Workload 2: 5 MiB Invoice PDF Upload", [{ t: "S3 Object Store + 128-byte URI/SHA256 row in Postgres", c: "is-done" }]), note: "Step 2 (Blob Offload): Multi-megabyte files stay out of database RAM and stream directly via CDN." },
                { stage: rowHTML("Workload 3: Rate Limiter / Hot Session Cache", [{ t: "Redis / Valkey In-Memory KV (~0.2 ms)", c: "is-done" }]), note: "Step 3 (Ephemeral KV): Sub-millisecond counters and jittered-TTL caches shield OLTP CPU." },
                { stage: panesHTML([{ title: "Workload 4: 50M-Row Revenue Rollup (Columnar OLAP)", items: [{ text: "Reads col_region + col_cents ONLY (0.19 GiB)", cls: "is-done" }] }, { title: "Unused 38 Columns", items: [{ text: "14.7 GiB skipped completely!", cls: "is-out" }] }]), note: "<b>Conclusion.</b> Start with relational OLTP, offload blobs to S3, cache hot reads in Redis, and route wide scans to columnar OLAP." },
            ]);
        },
    };

    VIZ["q15-blob-vs-object-store"] = {
        title: "1 GiB RAM Buffer Pool Residency: Inline 5 MiB PDFs vs 128-Byte S3 Metadata Rows",
        legend: [["lg-out", "204 rows (cache thrash)"], ["lg-done", "8,388,608 rows cached!"]],
        options: [
            { value: "s3", label: "Optimal: S3 URI + 128-Byte Metadata Row" },
            { value: "blob", label: "Baseline: Inline 5 MiB BLOB Inside OLTP Row" },
        ],
        build(opt = "s3") {
            if (opt === "blob") {
                return framesFrom([
                    { stage: rowHTML("1 GiB RAM Budget", [{ t: "1,073,741,824 bytes total Buffer Pool", c: "is-act" }]), note: "Step 1: Database server has <code>1 GiB</code> dedicated to caching invoice rows." },
                    { stage: rowHTML("Inline PDF Size", [{ t: "5 MiB = 5,242,880 bytes per invoice row!", c: "is-out" }]), note: "Step 2: Every invoice embeds a <code>5 MiB</code> PDF binary directly inside SQL storage." },
                    { stage: rowHTML("Cached Rows", [{ t: "1,073,741,824 // 5,242,880 = ONLY 204 rows fit in RAM!", c: "is-out" }]), note: "Step 3: Downloading 205 PDFs evicts the entire hot B+Tree and customer working set!" },
                    { stage: rowHTML("Backup Tax", [{ t: "1M invoices = 5 TB monolithic pg_dump!", c: "is-out" }]), note: "<b>Conclusion.</b> Inline multi-megabyte blobs thrash the Buffer Pool and bloat database backups by orders of magnitude." },
                ]);
            }
            return framesFrom([
                { stage: panesHTML([{ title: "S3 Bucket", items: [{ text: "s3://invoices/900.pdf (5 MiB immutable)", cls: "is-done" }] }, { title: "Postgres Row", items: [{ text: "(id=900, uri, sha256, bytes) -> 128 Bytes!", cls: "is-done" }] }]), note: "Step 1: Upload PDF to S3 and store only a compact <code>128-byte</code> metadata pointer in SQL." },
                { stage: rowHTML("RAM Capacity", [{ t: "1,073,741,824 // 128 = 8,388,608 rows fit in 1 GiB!", c: "is-done" }]), note: "Step 2: <code>41,000x</code> more rows fit in RAM — all <code>1,000,000</code> invoices take just <code>122 MiB</code>!" },
                { stage: rowHTML("Download Flow", [{ t: "1. Read 128B row (<0.2ms) -> 2. Sign S3/CDN URL -> 3. Client streams from edge", c: "is-act" }]), note: "Step 3: Database NIC never streams megabytes of PDF payload." },
                { stage: rowHTML("Result", [{ t: "99.9% Buffer Hit Ratio + Tiny Fast PITR Backups", c: "is-done" }]), note: "<b>Conclusion.</b> Offloading binary payloads >100 KB to Object Storage keeps OLTP databases small, hot in RAM, and fast to restore." },
            ]);
        },
    };

    VIZ["t16-basic-end-to-end"] = {
        title: "Basic End-to-End Request Flow: Pool -> Cache-Aside -> ESR B+Tree -> ACID WAL",
        legend: [["lg-act", "active hop"], ["lg-done", "completed invariant"]],
        build() {
            const steps = ["1. Param Pool", "2. Redis Check", "3. ESR B+Tree", "4. Buffer Pool", "5. WAL + DEL"];
            return framesFrom([
                { stage: pipelineSVG(steps, { 0: "n-act" }, { 0: "Bound $1, <=2*cores" }), note: "1. Request checks out a warm pooled connection using injection-proof bound parameters." },
                { stage: pipelineSVG(steps, { 0: "n-done", 1: "n-act", 2: "n-act" }, { 1: "Miss / Write", 2: "3-page seek" }), note: "2–3. SARGable predicate seeks the composite <code>ESR</code> B+Tree index in 3 RAM page hops." },
                { stage: pipelineSVG(steps, { 0: "n-done", 1: "n-done", 2: "n-done", 3: "n-act", 4: "n-act" }, { 3: "Short ACID Tx", 4: "fsync + DEL key" }), note: "4–5. Atomic conditional <code>UPDATE</code> mutates the RAM page, flushes sequential WAL, and invalidates Redis." },
                { stage: pipelineSVG(steps, { 0: "n-done", 1: "n-done", 2: "n-done", 3: "n-done", 4: "n-done" }, { 4: "S3 PITR Ready" }), note: "<b>Conclusion.</b> Combining relational constraints, ESR indexes, short transactions, bounded pools, and WAL archiving gives a rock-solid production baseline." },
            ]);
        },
    };

    /* ======================================================================
       ADVANCED: UNIT 4 — STORAGE ENGINES, BUFFER POOLS & INDEXES (Topics 17–23)
       ====================================================================== */

    VIZ["t17-slotted-page-layout"] = {
        title: "Inside an 8,192-Byte Slotted Page: Downward Slot Array & Upward Tuple Arena",
        legend: [["lg-act", "inserting / compacting"], ["lg-done", "stable TID (page, slot)"], ["lg-out", "deleted slot"]],
        build() {
            return framesFrom([
                { stage: cellsHTML(["Hdr 24B", "Slot0->8189", "Slot1->8171", "Slot2->8166", ">>> FREE <<<", "T2:'grace'", "T1:'temp_long'", "T0:'ada'"], { 1: "is-done", 2: "is-done", 3: "is-done" }), note: "Step 1: Slots grow downward from byte 24 while variable-length tuple payloads grow upward from byte 8192." },
                { stage: cellsHTML(["Hdr 24B", "Slot0->8189", "Slot1=DEAD", "Slot2->8166", ">>> FREE <<<", "T2:'grace'", "[18B Hole!]", "T0:'ada'"], { 2: "is-out", 6: "is-out" }), note: "Step 2: Deleting <code>Slot 1</code> sets its line pointer to <code>DEAD</code>, leaving an 18-byte hole between <code>T2</code> and <code>T0</code>." },
                { stage: cellsHTML(["Hdr 24B", "Slot0->8189", "Slot1=DEAD", "Slot2->8184!", ">>> WIDER FREE <<<", "T2:'grace'", "T0:'ada'"], { 3: "is-active", 5: "is-active" }), note: "Step 3: In-page compaction slides <code>T2 ('grace')</code> rightwards to byte <code>8184</code> and updates <code>Slot 2</code>'s internal offset." },
                { stage: rowHTML("External B+Tree Index", [{ t: "TID (page=7, slot=2) STILL resolves to 'grace' with 0 index edits!", c: "is-done" }]), note: "<b>Conclusion.</b> Slotted-page indirection decouples physical byte rearrangement inside a page from external B+Tree index pointers." },
            ]);
        },
    };

    VIZ["q17-slotted-page-compaction"] = {
        title: "Tuple Compaction: Raw Byte-Offset Pointers vs Indirect Slot Array",
        legend: [["lg-done", "valid read"], ["lg-out", "broken pointer!"]],
        options: [
            { value: "slots", label: "Optimal: Indirect (page_id, slot_id) Slotted Page" },
            { value: "raw", label: "Baseline: Direct Byte-Offset Index Pointers" },
        ],
        build(opt = "slots") {
            if (opt === "raw") {
                return framesFrom([
                    { stage: cellsHTML(["[0..101 Free]", "102:'grace'", "107:'temporary_long_row'", "125:'ada'"], { 1: "is-done" }), note: "Step 1: Index records raw byte offset <code>102</code> for <code>'grace'</code> inside a 128-byte page." },
                    { stage: cellsHTML(["[0..101 Free]", "102:'grace'", "[107..124 DELETED]", "125:'ada'"], { 2: "is-out" }), note: "Step 2: Middle 18-byte row is deleted." },
                    { stage: cellsHTML(["[0..119 Free (102=GARBAGE!)]", "120:'grace'", "125:'ada'"], { 0: "is-out", 1: "is-cmp" }), note: "Step 3: Sliding <code>'grace'</code> rightwards to byte <code>120</code> leaves raw index pointer <code>102</code> pointing into free-space garbage!" },
                    { stage: rowHTML("Failure", [{ t: "Every secondary index on the table would have to be hunted down and rewritten!", c: "is-out" }]), note: "<b>Conclusion.</b> Raw byte offsets couple physical page defragmentation to every secondary B+Tree." },
                ]);
            }
            return framesFrom([
                { stage: tableHTML(["slot_id", "offset", "len", "payload"], [["0", "125", "3", "ada"], ["1", "107", "18", "temporary_long_row"], ["2", "102", "5", "grace"]], { 2: "is-done" }), note: "Step 1: External B+Tree stores logical <code>slot_id = 2</code> for <code>'grace'</code>." },
                { stage: tableHTML(["slot_id", "offset", "len", "payload"], [["0", "125", "3", "ada"], ["1", "None", "0", "(deleted)"], ["2", "102", "5", "grace"]], { 1: "is-act" }), note: "Step 2: Deleting <code>slot 1</code> zeroes only slot 1's entry." },
                { stage: tableHTML(["slot_id", "offset", "len", "payload"], [["0", "125", "3", "ada"], ["1", "None", "0", "(deleted)"], ["2", "120 (Updated!)", "5", "grace"]], { 2: "is-act" }), note: "Step 3: <code>compact()</code> moves <code>'grace'</code> to byte <code>120</code>, updating <code>slots[2] = (120, 5)</code> and freeing <code>100</code> contiguous bytes." },
                { stage: rowHTML("Verify Read", [{ t: "page.read(slot_id=2) -> 'grace' (100 B contiguous free space)", c: "is-done" }]), note: "<b>Conclusion.</b> Indirect slot IDs stay immutable across in-page compaction and HOT updates." },
            ]);
        },
    };

    VIZ["t18-clock-sweep-and-lruk"] = {
        title: "Buffer Pool Clock-Sweep Replacement & Pin-Count Protection",
        legend: [["lg-act", "clock hand"], ["lg-cmp", "pinned / decremented"], ["lg-out", "evicted victim"]],
        build() {
            return framesFrom([
                { stage: tableHTML(["Frame", "Page ID", "pin_count", "usage_count"], [["0 (Hand)", "Page 10", "1 (PINNED!)", "0"], ["1", "Page 20", "0", "1"], ["2", "Page 30", "0", "0"]], { 0: "is-act" }), note: "Step 1: Backend needs a free frame; Clock Hand starts at Frame 0 (<code>Page 10</code>)." },
                { stage: tableHTML(["Frame", "Page ID", "pin_count", "usage_count"], [["0", "Page 10", "1 (SKIPPED!)", "0"], ["1 (Hand)", "Page 20", "0", "1 -> 0"], ["2", "Page 30", "0", "0"]], { 0: "is-cmp", 1: "is-act" }), note: "Step 2: Frame 0 has <code>pin_count = 1 &gt; 0</code> (active executor scan!) so it CANNOT be evicted! Hand moves to Frame 1 and decrements <code>usage_count: 1 -&gt; 0</code>." },
                { stage: tableHTML(["Frame", "Page ID", "pin_count", "usage_count"], [["0", "Page 10", "1", "0"], ["1", "Page 20", "0", "0 (second chance)"], ["2 (Hand)", "Page 30", "0", "0 -> VICTIM!"]], { 2: "is-act" }), note: "Step 3: Frame 2 has <code>pin_count == 0</code> AND <code>usage_count == 0</code> -> chosen as eviction victim!" },
                { stage: rowHTML("Eviction Complete", [{ t: "Victim = Page 30; Next Clock Hand = Frame 0 (0 global LRU list locks!)", c: "is-done" }]), note: "<b>Conclusion.</b> Clock-Sweep approximates LRU via lock-free atomic counters while strictly protecting pinned frames." },
            ]);
        },
    };

    VIZ["q18-lru-vs-lru2"] = {
        title: "Sequential Scan Flooding ([10, 11, 12, 13]): Plain LRU vs Scan-Resistant LRU-2",
        legend: [["lg-done", "hot index pages [1,2,3]"], ["lg-out", "cold scan pollution"]],
        options: [
            { value: "lru2", label: "Optimal: LRU-2 (100% Hot Pages Survive!)" },
            { value: "lru", label: "Baseline: Plain LRU (0% Hot Pages Survive!)" },
        ],
        build(opt = "lru2") {
            if (opt === "lru") {
                return framesFrom([
                    { stage: cellsHTML(["P1 (2 hits)", "P2 (2 hits)", "P3 (2 hits)", "(empty)"], { 0: "is-done", 1: "is-done", 2: "is-done" }), note: "Step 1: Hot B+Tree pages <code>[1, 2, 3]</code> sit warmed in a 4-frame pool." },
                    { stage: cellsHTML(["P2 (2 hits)", "P3 (2 hits)", "Scan P10", "Scan P11"], { 0: "is-done", 1: "is-done", 2: "is-out", 3: "is-out" }), note: "Step 2: Sequential scan reads cold pages <code>10, 11</code> — plain LRU evicts hot <code>P1</code>!" },
                    { stage: cellsHTML(["Scan P10", "Scan P11", "Scan P12", "Scan P13"], { 0: "is-out", 1: "is-out", 2: "is-out", 3: "is-out" }), note: "Step 3: Scan pages <code>12, 13</code> evict hot <code>P2</code> and <code>P3</code> too!" },
                    { stage: rowHTML("Cache After Scan", [{ t: "[10, 11, 12, 13] -> 0% of hot B+Tree survived!", c: "is-out" }]), note: "<b>Conclusion.</b> Plain LRU treats one-hit sequential scan pages as 'hot', wiping out OLTP caches." },
                ]);
            }
            return framesFrom([
                { stage: cellsHTML(["P1 (2 hits)", "P2 (2 hits)", "P3 (2 hits)", "Scan P10 (1 hit)"], { 0: "is-done", 1: "is-done", 2: "is-done", 3: "is-cmp" }), note: "Step 1: Cold scan page <code>10</code> fills Frame 3 with only <code>1</code> historical hit (<code>K-distance = inf</code>)." },
                { stage: cellsHTML(["P1 (2 hits)", "P2 (2 hits)", "P3 (2 hits)", "Scan P11 (evicts P10!)"], { 0: "is-done", 1: "is-done", 2: "is-done", 3: "is-active" }), note: "Step 2: When scan page <code>11</code> arrives, <code>LRU-2</code> evicts 1-hit <code>P10</code> ahead of 2-hit <code>[1, 2, 3]</code>!" },
                { stage: cellsHTML(["P1 (2 hits)", "P2 (2 hits)", "P3 (2 hits)", "Scan P13 (recycled!)"], { 0: "is-done", 1: "is-done", 2: "is-done", 3: "is-cmp" }), note: "Step 3: Frame 3 recycles <code>10 -> 11 -> 12 -> 13</code> harmlessly." },
                { stage: rowHTML("Cache After Scan", [{ t: "[1, 2, 3, 13] -> All 3 hot B+Tree pages survived!", c: "is-done" }]), note: "<b>Conclusion.</b> <code>LRU-2</code>, midpoint insertion, and ring buffers shield multi-hit OLTP working sets from one-off table scans." },
            ]);
        },
    };

    VIZ["t19-bplustree-split-and-crabbing"] = {
        title: "B+Tree Leaf Split (Copy-Up Separator 30) & Safe-Node Latch Crabbing",
        legend: [["lg-act", "splitting / X-latched"], ["lg-done", "unlatched safe ancestor"]],
        build() {
            return framesFrom([
                { stage: btreeSVG("Root: [ 60 ] (X-Latch)", "n-act", [{ label: "Int_7: [20 | 55] (2<4 SAFE!)", state: "n-idle" }, { label: "Int_8: [80]", state: "n-idle" }], [{ label: "[10, 20, 40, 50] FULL", parent: 0 }, { label: "[60, 70]", parent: 1 }]), note: "Step 1: <code>INSERT 30</code> descends from Root taking an <code>X</code> latch." },
                { stage: btreeSVG("Root: [ 60 ] (UNLATCHED!)", "n-done", [{ label: "Int_7: [20 | 55] (X-Latch)", state: "n-act" }, { label: "Int_8: [80]", state: "n-idle" }], [{ label: "[10, 20, 40, 50] (X-Latch)", state: "n-act", parent: 0 }, { label: "[60, 70]", parent: 1 }], { "r>0": "e-done", "m0>l0": "e-act" }), note: "Step 2 (Latch Crabbing): Because <code>Int_7</code> has <code>2 &lt; 4</code> keys (cannot split!), Root's <code>X</code> latch is released immediately!" },
                { stage: btreeSVG("Root: [ 60 ] (Free for all!)", "n-done", [{ label: "Int_7: [20 | 30 | 55]", state: "n-act" }, { label: "Int_8: [80]", state: "n-idle" }], [{ label: "[10, 20]", state: "n-done", parent: 0 }, { label: "[30, 40, 50] NEW!", state: "n-act", parent: 0 }, { label: "[60, 70]", parent: 1 }], { "m0>l0": "e-done", "m0>l1": "e-act", sib0: "e-act" }), note: "Step 3 (Leaf Split Copy-Up): Leaf splits into <code>[10, 20]</code> and <code>[30, 40, 50]</code>; middle key <code>30</code> is <b>COPIED up</b> into <code>Int_7</code> while staying in the right leaf!" },
                { stage: rowHTML("Concurrency Win", [{ t: "Root stayed unlatched throughout the split; sibling pointer links [10,20] -> [30,40,50]", c: "is-done" }]), note: "<b>Conclusion.</b> B+Tree Copy-Up keeps 100% of keys in linked leaves while safe-node latch crabbing prevents root bottlenecks." },
            ]);
        },
    };

    VIZ["q19-bplustree-leaf-split"] = {
        title: "Pessimistic Latch Crabbing: Safe Internal Node vs All-Full Path",
        legend: [["lg-done", "released early"], ["lg-act", "still held X-latch"]],
        options: [
            { value: "safe", label: "Case A: Internal Node Has Room (2 < 4) -> Root Freed!" },
            { value: "full", label: "Case B: Every Node Full (4 == 4) -> Full Path Held" },
        ],
        build(opt = "safe") {
            if (opt === "full") {
                return framesFrom([
                    { stage: cellsHTML(["root (4/4 FULL)", "internal_7 (4/4 FULL)", "leaf_42 (4/4 FULL)"], { 0: "is-active" }), note: "Step 1: Acquire <code>X</code> latch on <code>root</code> (<code>4/4</code> full)." },
                    { stage: cellsHTML(["root (HELD)", "internal_7 (4/4 FULL)", "leaf_42 (4/4 FULL)"], { 0: "is-active", 1: "is-active" }), note: "Step 2: Latch <code>internal_7</code> — it is ALSO full (<code>4/4</code>), so a split could cascade up to <code>root</code>! Cannot release <code>root</code>." },
                    { stage: cellsHTML(["root (HELD)", "internal_7 (HELD)", "leaf_42 (HELD)"], { 0: "is-active", 1: "is-active", 2: "is-active" }), note: "Step 3: Latch <code>leaf_42</code> (<code>4/4</code>); split will propagate all the way up and grow tree height by 1." },
                    { stage: rowHTML("Held Latches", [{ t: "['root', 'internal_7', 'leaf_42']", c: "is-act" }]), note: "<b>Conclusion.</b> Ancestor write latches stay held ONLY when every intermediate child is completely full." },
                ]);
            }
            return framesFrom([
                { stage: cellsHTML(["root (4/4)", "internal_7 (2/4 SAFE)", "leaf_42 (4/4)"], { 0: "is-active" }), note: "Step 1: Acquire <code>X</code> latch on <code>root</code>." },
                { stage: cellsHTML(["root (RELEASED!)", "internal_7 (2/4 HELD)", "leaf_42 (4/4)"], { 0: "is-done", 1: "is-active" }), note: "Step 2: Latch <code>internal_7</code> — because <code>2 &lt; 4</code>, any split from below stops right here! Release <code>root</code> immediately." },
                { stage: cellsHTML(["root (FREE)", "internal_7 (HELD)", "leaf_42 (4/4 HELD)"], { 0: "is-done", 1: "is-active", 2: "is-active" }), note: "Step 3: Latch full <code>leaf_42</code>; split promotes separator into <code>internal_7</code> (`3/4`) without touching <code>root</code>." },
                { stage: rowHTML("Held Latches", [{ t: "['internal_7', 'leaf_42'] (99%+ inserts free root immediately!)", c: "is-done" }]), note: "<b>Conclusion.</b> Safe-node latch release keeps upper B+Tree levels open to thousands of concurrent threads." },
            ]);
        },
    };

    VIZ["t20-lsm-memtable-compaction"] = {
        title: "LSM-Tree Write/Read Pipeline: MemTable, Tombstones, Bloom Filters & Leveled SSTables",
        legend: [["lg-act", "active write / probe"], ["lg-done", "hit / compacted"], ["lg-out", "Bloom-skipped / tombstone"]],
        build() {
            return framesFrom([
                { stage: panesHTML([{ title: "1. WAL + RAM MemTable", items: [{ text: "u2 = 'v3' (SkipList insert)", cls: "is-act" }, { text: "u1 = TOMBSTONE (Delete!)", cls: "is-act" }] }, { title: "Disk SSTables", items: ["L0: []", "L1: [u1='v1', u2='v1', u3='v1']"] }]), note: "Step 1 (Write): Updates and deletes append sequentially to WAL + RAM MemTable — zero random disk I/O!" },
                { stage: panesHTML([{ title: "RAM MemTable", items: ["u2 = 'v3'"] }, { title: "L0 SSTable #9 (Flushed!)", items: [{ text: "u1 = TOMBSTONE [Bloom bits set]", cls: "is-cmp" }] }, { title: "L1 SSTable", items: ["u1='v1', u2='v1', u3='v1'"] }]), note: "Step 2 (Flush): Frozen MemTable streams sequentially to immutable <code>L0 SSTable #9</code> along with an in-memory Bloom Filter." },
                { stage: panesHTML([{ title: "GET('u3') Read Path", items: ["MemTable: miss", { text: "L0 Bloom('u3') == 0 -> SKIP DISK!", cls: "is-out" }, { text: "L1 Fence Ptr -> u3='v1' HIT!", cls: "is-done" }] }]), note: "Step 3 (Bloom-Accelerated Read): <code>L0</code>'s Bloom filter says <code>u3</code> is definitely absent in RAM, jumping straight to <code>L1</code>!" },
                { stage: panesHTML([{ title: "Background Compaction (L0 + L1 -> L1')", items: [{ text: "Purges u1='v1' + TOMBSTONE; keeps newest u2='v3', u3='v1'", cls: "is-done" }] }]), note: "<b>Conclusion.</b> LSM-Trees turn random writes into sequential SSTable flushes while Bloom filters and compaction bound read amplification." },
            ]);
        },
    };

    VIZ["q20-lsm-read-tombstone"] = {
        title: "LSM Point Read on Deleted Key 'u1': Zombie Data Bug vs Tombstone Short-Circuit",
        legend: [["lg-out", "zombie leak ('old_v1')!"], ["lg-done", "correct None (deleted)"]],
        options: [
            { value: "short", label: "Optimal: Newest-First Short-Circuit on Tombstone" },
            { value: "zombie", label: "Baseline: Skipping Tombstone Continues to L1 (Zombie Bug!)" },
        ],
        build(opt = "short") {
            if (opt === "zombie") {
                return framesFrom([
                    { stage: panesHTML([{ title: "MemTable", items: ["u2='v3'"] }, { title: "L0 (Newer)", items: ["u1='__DEL__'"] }, { title: "L1 (Older)", items: ["u1='old_v1'"] }]), note: "Step 1: <code>u1</code> was deleted in <code>L0</code>, while its older pre-delete value still sits uncompacted in <code>L1</code>." },
                    { stage: rowHTML("Probe MemTable", [{ t: "'u1' not in MemTable -> check L0", c: "is-act" }]), note: "Step 2: MemTable misses." },
                    { stage: rowHTML("Buggy L0 Check", [{ t: "Sees '__DEL__', ignores it, and keeps searching L1!", c: "is-out" }]), note: "Step 3: Reader mistakenly treats a tombstone like a cache miss." },
                    { stage: rowHTML("Zombie Resurrection!", [{ t: "L1 returns 'old_v1' -> Deleted user data leaked back to API!", c: "is-out" }]), note: "<b>Conclusion.</b> Ignoring tombstones or compacting them away before reaching the bottommost level resurrects deleted keys." },
                ]);
            }
            return framesFrom([
                { stage: panesHTML([{ title: "MemTable", items: ["u2='v3'"] }, { title: "L0 (Newer)", items: ["u1='__DEL__'"] }, { title: "L1 (Older)", items: ["u1='old_v1'"] }]), note: "Step 1: Lookup <code>GET('u1')</code> searches strictly newest layer -> oldest layer." },
                { stage: rowHTML("1. Probe MemTable", [{ t: "'u1' absent -> descend to L0", c: "is-act" }]), note: "Step 2: Active MemTable misses." },
                { stage: rowHTML("2. Probe L0 SSTable", [{ t: "Found key 'u1' == TOMBSTONE ('__DEL__') -> HALT SEARCH!", c: "is-done" }]), note: "Step 3: Tombstone proves <code>u1</code> was deleted more recently than any deeper SSTable; <code>L1</code> is never read!" },
                { stage: rowHTML("Returned Value", [{ t: "None (0 zombie data leaks, 1 fewer disk read)", c: "is-done" }]), note: "<b>Conclusion.</b> Any hit in a newer LSM layer — whether live value or tombstone — immediately terminates the lookup." },
            ]);
        },
    };

    VIZ["t21-gin-and-brin-indexes"] = {
        title: "GIN Inverted Posting-List Intersection & BRIN Block-Range Min/Max Pruning",
        legend: [["lg-done", "matched / scanned"], ["lg-out", "pruned 1 MB range"], ["lg-act", "intersecting"]],
        options: [
            { value: "gin", label: "GIN Inverted Index: Token Posting-List Intersection" },
            { value: "brin", label: "BRIN Index: ~50 KB Min/Max Block-Range Pruning" },
        ],
        build(opt = "gin") {
            if (opt === "brin") {
                return framesFrom([
                    { stage: cellsHTML(["P0..99 [1..100]", "P100..199 [101..200]", "P200..299 [201..300]", "P300..399 [301..400]"]), note: "Step 1: Tiny BRIN index stores only <code>(min_ts, max_ts)</code> per 100-page block range." },
                    { stage: cellsHTML(["P0..99 (max 100 < 220)", "P100..199 (max 200 < 220)", "P200..299 [201..300]", "P300..399 [301..400]"], { 0: "is-out", 1: "is-out" }), note: "Step 2: Query <code>WHERE ts BETWEEN 220 AND 260</code> skips Ranges 0 and 1 immediately." },
                    { stage: cellsHTML(["Skipped", "Skipped", "SCAN P200..299!", "P300..399 (min 301 > 260)"], { 0: "is-out", 1: "is-out", 2: "is-done", 3: "is-out" }), note: "Step 3: Range 3 is also skipped (<code>301 &gt; 260</code>); only Range 2 is read from disk!" },
                    { stage: rowHTML("Footprint Win", [{ t: "75%+ I/O pruned using ~50 KB metadata instead of a 22 GB B+Tree!", c: "is-done" }]), note: "<b>Conclusion.</b> BRIN excels on naturally correlated append-only time-series tables." },
                ]);
            }
            return framesFrom([
                { stage: panesHTML([{ title: "Posting List: 'wal'", items: ["2", "7", "14", "29", "42"] }, { title: "Posting List: 'recovery'", items: ["7", "19", "29", "88"] }]), note: "Step 1: GIN maps each token/JSON path to a sorted list of tuple IDs (TIDs)." },
                { stage: panesHTML([{ title: "'wal' (ptr i)", items: [{ text: "2 (< 7 -> advance)", cls: "is-out" }, { text: "7 == 7 MATCH!", cls: "is-done" }, "14", "29", "42"] }, { title: "'recovery' (ptr j)", items: [{ text: "7 == 7 MATCH!", cls: "is-done" }, "19", "29", "88"] }]), note: "Step 2: Two-pointer sweep advances past <code>2</code> and emits first intersection <code>TID 7</code>." },
                { stage: panesHTML([{ title: "'wal' (ptr i)", items: ["2", { text: "7", cls: "is-done" }, { text: "14 (< 19)", cls: "is-out" }, { text: "29 == 29 MATCH!", cls: "is-done" }, { text: "42", cls: "is-out" }] }, { title: "'recovery' (ptr j)", items: [{ text: "7", cls: "is-done" }, { text: "19 (< 29)", cls: "is-out" }, { text: "29 == 29 MATCH!", cls: "is-done" }, "88"] }]), note: "Step 3: Pointers leapfrog past <code>14, 19</code>, match <code>TID 29</code>, and finish." },
                { stage: rowHTML("Matched Docs", [{ t: "TID 7", c: "is-done" }, { t: "TID 29", c: "is-done" }]), note: "<b>Conclusion.</b> GIN posting-list intersection answers multi-token and <code>JSONB @&gt;</code> containment queries in sub-millisecond linear time." },
            ]);
        },
    };

    VIZ["q21-gin-posting-intersection"] = {
        title: "Two-Pointer GIN Posting Intersection: [2, 7, 14, 29, 42] ∩ [7, 19, 29, 88]",
        legend: [["lg-act", "active pointers"], ["lg-done", "intersection hit"], ["lg-out", "advanced past"]],
        options: [
            { value: "twoptr", label: "Optimal: O(|A| + |B|) Sorted Posting-List Merge" },
            { value: "scan", label: "Baseline: O(N) Full Collection Document Scan" },
        ],
        build(opt = "twoptr") {
            if (opt === "scan") {
                return framesFrom([
                    { stage: cellsHTML(["Doc1", "Doc2", "Doc3", "...", "Doc1,000,000"], { 0: "is-cmp", 1: "is-cmp", 2: "is-cmp", 4: "is-cmp" }), note: "Step 1: Without an inverted index, every document body on disk must be fetched and tokenized." },
                    { stage: rowHTML("I/O Volume", [{ t: "Reads 1,000,000 heap rows even when 'recovery' appears in only 4 rows!", c: "is-out" }]), note: "Step 2: 99.9996% of disk reads are wasted on non-matching rows." },
                    { stage: rowHTML("LIKE Bug", [{ t: "LIKE '%wal%' also falsely matches 'firewall'!", c: "is-out" }]), note: "Step 3: Raw substring scans ignore word boundaries." },
                    { stage: rowHTML("Verdict", [{ t: "Seconds of CPU + disk thrash per search query", c: "is-out" }]), note: "<b>Conclusion.</b> Full document scans cannot scale for multi-tag or full-text search." },
                ]);
            }
            return framesFrom([
                { stage: stackHTML(cellsHTML([2, 7, 14, 29, 42], { 0: "is-active" }, { 0: "i=0" }), cellsHTML([7, 19, 29, 88], { 0: "is-active" }, { 0: "j=0" })), note: "Step 1: Compare <code>A[0]=2 &lt; B[0]=7</code> -> advance <code>i</code>." },
                { stage: stackHTML(cellsHTML([2, 7, 14, 29, 42], { 0: "is-out", 1: "is-done" }, { 1: "HIT" }), cellsHTML([7, 19, 29, 88], { 0: "is-done" }, { 0: "HIT" })), note: "Step 2: <code>A[1]=7 == B[0]=7</code> -> emit <code>7</code> and advance both pointers!" },
                { stage: stackHTML(cellsHTML([2, 7, 14, 29, 42], { 0: "is-out", 1: "is-done", 2: "is-out", 3: "is-active" }, { 3: "i=3" }), cellsHTML([7, 19, 29, 88], { 0: "is-done", 1: "is-out", 2: "is-active" }, { 2: "j=2" })), note: "Step 3: Skip <code>14 &lt; 19</code> and <code>19 &lt; 29</code>, landing on <code>A[3]=29 == B[2]=29</code>!" },
                { stage: rowHTML("Intersection Output", [{ t: "[7, 29] (Computed in 6 integer comparisons, 0 heap scans!)", c: "is-done" }]), note: "<b>Conclusion.</b> Sorted TID posting lists intersect in <code>O(|A| + |B|)</code> pure integer instructions." },
            ]);
        },
    };

    VIZ["t22-columnar-dictionary-rle"] = {
        title: "Columnar Execution: Dictionary + Run-Length Encoding (RLE) Without Decompression",
        legend: [["lg-act", "dictionary lookup"], ["lg-done", "direct RLE run sum"], ["lg-out", "skipped non-matching run"]],
        build() {
            return framesFrom([
                { stage: panesHTML([{ title: "Chunk Dictionary", items: ["'DE' -> code 0", "'US' -> code 1", "'IN' -> code 2"] }, { title: "RLE Stream (2,700 rows in 4 pairs!)", items: ["(code=0, len=400)", "(code=1, len=1200)", "(code=2, len=300)", "(code=1, len=800)"] }]), note: "Step 1: 2,700 string rows compress into a 3-entry dictionary plus 4 <code>(code, run_length)</code> pairs." },
                { stage: rowHTML("1. Resolve Predicate", [{ t: "WHERE country = 'US' -> Dictionary['US'] == code 1", c: "is-act" }]), note: "Step 2: Engine translates string <code>'US'</code> to integer <code>code = 1</code> once in the chunk header." },
                { stage: cellsHTML(["(0, 400) skip", "(1, 1200) +1200!", "(2, 300) skip", "(1, 800) +800!"], { 0: "is-out", 1: "is-done", 2: "is-out", 3: "is-done" }), note: "Step 3: Scan 4 RLE pairs directly: add <code>1200 + 800 = 2000</code> without materializing a single string!" },
                { stage: rowHTML("Result", [{ t: "COUNT(*) = 2000 (4 integer checks instead of 2,700 string allocations!)", c: "is-done" }]), note: "<b>Conclusion.</b> Columnar engines execute filters and aggregates directly on Dictionary, RLE, and Bit-Packed integer vectors." },
            ]);
        },
    };

    VIZ["q22-rle-direct-query"] = {
        title: "Counting 'US' Across 2,700 Rows: Eager Decompression vs Direct RLE Summation",
        legend: [["lg-out", "2,700 string allocs"], ["lg-done", "4 run checks"]],
        options: [
            { value: "rle", label: "Optimal: O(R) Direct Dictionary + RLE Run Sum" },
            { value: "eager", label: "Baseline: O(N) Eager String Decompression" },
        ],
        build(opt = "rle") {
            if (opt === "eager") {
                return framesFrom([
                    { stage: rowHTML("Allocate Array", [{ t: "Inflating 4 runs into 2,700 heap String objects...", c: "is-out" }]), note: "Step 1: Decompressor allocates 2,700 strings in memory." },
                    { stage: cellsHTML(["'DE'x400", "'US'x1200", "'IN'x300", "'US'x800"], { 0: "is-cmp", 1: "is-cmp", 2: "is-cmp", 3: "is-cmp" }), note: "Step 2: CPU executes 2,700 string-equality comparisons." },
                    { stage: barsHTML([2700, 4], { 0: "is-out", 1: "is-done" }), note: "Step 3: 675x more loop iterations and memory traffic than RLE." },
                    { stage: rowHTML("Result", [{ t: "Count = 2000 (after 2,700 string checks)", c: "is-out" }]), note: "<b>Conclusion.</b> Decompressing before filtering forfeits the CPU advantage of columnar codecs." },
                ]);
            }
            return framesFrom([
                { stage: rowHTML("Header Lookup", [{ t: "dict['US'] -> code 1 (O(1))", c: "is-act" }]), note: "Step 1: Map <code>'US'</code> to integer <code>1</code> (if absent, return <code>0</code> immediately in <code>O(1)</code>!)." },
                { stage: cellsHTML(["(0, 400)", "(1, 1200)", "(2, 300)", "(1, 800)"], { 0: "is-out", 1: "is-active" }), note: "Step 2: Run 0 (<code>code 0 != 1</code>) skipped; Run 1 matches -> <code>total = 1200</code>." },
                { stage: cellsHTML(["(0, 400)", "(1, 1200)", "(2, 300)", "(1, 800)"], { 0: "is-out", 1: "is-done", 2: "is-out", 3: "is-done" }), note: "Step 3: Run 2 skipped; Run 3 matches -> <code>total = 1200 + 800 = 2000</code>." },
                { stage: rowHTML("Result", [{ t: "Count = 2000 in 4 integer checks (675x less CPU work!)", c: "is-done" }]), note: "<b>Conclusion.</b> Pushing predicates into RLE and Dictionary codecs turns billion-row rollups into millisecond scans." },
            ]);
        },
    };

    VIZ["t23-hnsw-and-hybrid-filter"] = {
        title: "HNSW Multi-Layer Graph Descent & Multi-Tenant Hybrid Filter Trap",
        legend: [["lg-act", "HNSW greedy hop"], ["lg-done", "tenant=42 match"], ["lg-out", "tenant=1 filtered out"]],
        build() {
            return framesFrom([
                { stage: pipelineSVG(["Layer 2 (Highway)", "Layer 1 (Regional)", "Layer 0 (All Vecs)", "Tenant Filter"], { 0: "n-act" }, { 0: "Long jump" }), note: "Step 1: Query embedding enters sparse top Layer 2 and takes long greedy hops toward the target neighborhood." },
                { stage: pipelineSVG(["Layer 2 (Highway)", "Layer 1 (Regional)", "Layer 0 (All Vecs)", "Tenant Filter"], { 0: "n-done", 1: "n-act", 2: "n-act" }, { 2: "ef_search beam" }), note: "Step 2: Drops through Layer 1 into dense Layer 0, expanding candidate beam <code>ef_search</code>." },
                { stage: tableHTML(["Rank", "Doc ID", "tenant_id", "Similarity"], [["1", "Doc 1", "1 (Giant Tenant)", "0.99"], ["2", "Doc 2", "1 (Giant Tenant)", "0.98"], ["3", "Doc 3", "1 (Giant Tenant)", "0.95"], ["4", "Doc 4", "42 (Target!)", "0.91"], ["5", "Doc 5", "42 (Target!)", "0.85"]], { 0: "is-act", 1: "is-act", 3: "is-done", 4: "is-done" }), note: "Step 3: Notice global Top-2 are both <code>tenant=1</code>! Naive Top-2 + Post-Filter would cut off Ranks 4–5 and return <code>[]</code>!" },
                { stage: rowHTML("Iterative / Pre-Filtered Output", [{ t: "Doc 4 (0.91)", c: "is-done" }, { t: "Doc 5 (0.85)", c: "is-done" }]), note: "<b>Conclusion.</b> Multi-tenant vector search must combine HNSW with iterative filtered traversal (<code>hnsw.iterative_scan</code>) or B+Tree pre-filtering." },
            ]);
        },
    };

    VIZ["q23-hybrid-vector-filter"] = {
        title: "Top-2 Vector Search for Tenant 42: Naive Post-Filter vs Predicate-Aware Search",
        legend: [["lg-out", "0 rows bug!"], ["lg-done", "100% tenant recall"]],
        options: [
            { value: "pre", label: "Optimal: Tenant-Aware Pre-Filter / Iterative Scan" },
            { value: "post", label: "Baseline: Global Top-2 ANN -> Post-Filter WHERE" },
        ],
        build(opt = "pre") {
            if (opt === "post") {
                return framesFrom([
                    { stage: cellsHTML(["D1(t1:0.99)", "D2(t1:0.98)", "D3(t1:0.95)", "D4(t42:0.91)", "D5(t42:0.85)"], { 0: "is-active", 1: "is-active" }), note: "Step 1: Unfiltered global ANN fetches only Top <code>k = 2</code> neighbors: <code>[D1, D2]</code>." },
                    { stage: cellsHTML(["D1(t1!=42)", "D2(t1!=42)"], { 0: "is-out", 1: "is-out" }), note: "Step 2: Outer <code>WHERE tenant_id = 42</code> discards <code>D1</code> and <code>D2</code>." },
                    { stage: panesHTML([{ title: "Returned Rows", items: [], empty: "[] (0 results even though D4 & D5 exist!)" }]), note: "Step 3: Caller receives empty RAG context!" },
                    { stage: rowHTML("Bug", [{ t: "Small tenants suffer 0% recall whenever big tenants dominate top-K!", c: "is-out" }]), note: "<b>Conclusion.</b> Never post-filter a fixed <code>k</code> global ANN slice on selective metadata predicates." },
                ]);
            }
            return framesFrom([
                { stage: cellsHTML(["D1(t1)", "D2(t1)", "D3(t1)", "D4(t42:0.91)", "D5(t42:0.85)"], { 0: "is-out", 1: "is-out", 2: "is-out", 3: "is-active", 4: "is-active" }), note: "Step 1: Scope candidate set (or iterative HNSW beam) to <code>tenant_id == 42</code>." },
                { stage: cellsHTML(["D4 (dot = 0.91)", "D5 (dot = 0.85)"], { 0: "is-cmp", 1: "is-cmp" }), note: "Step 2: Score surviving tenant vectors by dot-product similarity." },
                { stage: cellsHTML(["D4 (Rank 1)", "D5 (Rank 2)"], { 0: "is-done", 1: "is-done" }), note: "Step 3: Take top <code>k = 2</code> tenant matches." },
                { stage: rowHTML("Returned IDs", [{ t: "[4, 5] (Exact Top-2 for Tenant 42)", c: "is-done" }]), note: "<b>Conclusion.</b> Predicate-aware filtering guarantees non-empty, high-recall multi-tenant vector retrieval." },
            ]);
        },
    };

    /* ======================================================================
       ADVANCED: UNIT 5 — QUERY PROCESSING & OPTIMIZATION (Topics 24–29)
       ====================================================================== */

    VIZ["t24-predicate-pushdown-and-unnesting"] = {
        title: "Relational Algebra Rewrite: Selection (σ) & Projection (π) Pushdown",
        legend: [["lg-out", "5,000,000 B unpushed"], ["lg-done", "2,400 B pushed (2,083x smaller!)"]],
        build() {
            return framesFrom([
                { stage: panesHTML([{ title: "Canonical Logical Tree", items: ["1. Join ALL 10,000 R (300B) x S (200B) -> 5,000,000 B!", "2. Filter WHERE tier='VIP' AND cents>5000", "3. Project 24B columns"] }]), note: "Step 1: Unoptimized parse tree joins full wide tables before filtering or pruning columns." },
                { stage: panesHTML([{ title: "Push Selection (σ) Down", items: [{ text: "σ(tier='VIP')(R): 10,000 -> 200 rows!", cls: "is-act" }, { text: "σ(cents>5000)(S): 50% surviving!", cls: "is-act" }] }]), note: "Step 2: Equivalence <code>σ(R ⋈ S) ≡ σ(R) ⋈ σ(S)</code> pushes single-table filters directly onto leaf scans." },
                { stage: panesHTML([{ title: "Push Projection (π) Down", items: [{ text: "R width: 300 B -> 16 B (drop 38 unused cols!)", cls: "is-done" }, { text: "S width: 200 B -> 8 B", cls: "is-done" }] }]), note: "Step 3: Early column pruning strips unused text columns before tuples enter join memory." },
                { stage: rowHTML("Intermediate Join Volume", [{ t: "5,000,000 B -> 2,400 B (Fits in L1 CPU cache!)", c: "is-done" }]), note: "<b>Conclusion.</b> Logical pushdown and subquery unnesting cut intermediate data volume by orders of magnitude before physical costing even begins." },
            ]);
        },
    };

    VIZ["q24-pushdown-rewrite"] = {
        title: "Intermediate Join Memory: Post-Join Filter vs Pushdown Rewrite",
        legend: [["lg-out", "5 MB join buffer"], ["lg-done", "2.4 KB join buffer"]],
        options: [
            { value: "pushed", label: "Optimal: σ + π Pushed Below Join (2,400 B)" },
            { value: "naive", label: "Baseline: Join Full Tables First (5,000,000 B)" },
        ],
        build(opt = "pushed") {
            if (opt === "naive") {
                return framesFrom([
                    { stage: rowHTML("Scan R & S", [{ t: "10,000 rows x 300B + 10,000 rows x 200B", c: "is-act" }]), note: "Step 1: Both tables stream all 40+ columns untouched into the Join operator." },
                    { stage: rowHTML("Materialize Join", [{ t: "10,000 pairs x 500B = 5,000,000 bytes allocated!", c: "is-out" }]), note: "Step 2: Hash table buffers megabytes of rows that will fail <code>WHERE</code> a microsecond later." },
                    { stage: rowHTML("Late Filter", [{ t: "Throws away 99% of rows (9,900 pairs discarded)", c: "is-out" }]), note: "Step 3: Post-join filter discards almost everything just built." },
                    { stage: rowHTML("Total Cost", [{ t: "5,000,000 intermediate bytes", c: "is-out" }]), note: "<b>Conclusion.</b> Deferring filters and projections above joins wastes memory and causes temp disk spills." },
                ]);
            }
            return framesFrom([
                { stage: rowHTML("Leaf Scan R", [{ t: "Filter tier='VIP' (200 rows) + prune to 16B = 3,200 B", c: "is-done" }]), note: "Step 1: Only 200 narrow 16-byte tuples leave <code>Scan(R)</code>." },
                { stage: rowHTML("Leaf Scan S", [{ t: "Filter cents>5000 (50%) + prune to 8B", c: "is-done" }]), note: "Step 2: Only high-value 8-byte tuples leave <code>Scan(S)</code>." },
                { stage: rowHTML("Join Output", [{ t: "100 surviving pairs x (16B + 8B) = 2,400 B", c: "is-done" }]), note: "Step 3: Entire hash table fits inside a 32 KB L1 CPU cache!" },
                { stage: rowHTML("Speedup", [{ t: "2,083x smaller intermediate footprint!", c: "is-done" }]), note: "<b>Conclusion.</b> Pushdown rewrites win unconditionally on every dataset." },
            ]);
        },
    };

    VIZ["t25-visibility-map-and-bitmap-scan"] = {
        title: "Index-Only Scan + Visibility Map (VM) & Bitmap Heap Scan Page Sorting",
        legend: [["lg-done", "0-heap VM hit / seq read"], ["lg-act", "heap check required"]],
        options: [
            { value: "vm", label: "Index-Only Scan + 2-Bit Visibility Map" },
            { value: "bitmap", label: "BitmapAnd + Ascending Sequential Page Sweep" },
        ],
        build(opt = "vm") {
            if (opt === "bitmap") {
                return framesFrom([
                    { stage: panesHTML([{ title: "idx_city TIDs", items: ["(40,2)", "(12,1)", "(40,5)", "(7,3)"] }, { title: "idx_role TIDs", items: ["(40,5)", "(7,3)", "(99,0)", "(40,2)"] }]), note: "Step 1: Two separate single-column indexes produce unsorted matching TIDs." },
                    { stage: rowHTML("BitmapAnd (&)", [{ t: "Common TIDs = {(7,3), (40,2), (40,5)}", c: "is-act" }]), note: "Step 2: Bitwise <code>AND</code> intersects both bitmaps in RAM." },
                    { stage: cellsHTML(["Page 7 (read once)", "Page 40 (read once for BOTH slots 2 & 5!)"], { 0: "is-done", 1: "is-done" }), note: "Step 3: Deduplicating and sorting page IDs visits <code>Page 7</code> then <code>Page 40</code> sequentially once each!" },
                    { stage: rowHTML("I/O Win", [{ t: "Zero backward seeks, zero duplicate page pins!", c: "is-done" }]), note: "<b>Conclusion.</b> Bitmap scans bridge medium-selectivity queries by turning random index hops into sequential heap sweeps." },
                ]);
            }
            return framesFrom([
                { stage: panesHTML([{ title: "Covering Index Leaves", items: ["(t42, 500)->P10", "(t42, 300)->P10", "(t42, 700)->P11", "(t42, 900)->P12"] }, { title: "Visibility Map (L1 RAM)", items: ["P10: all_visible = 1", "P11: all_visible = 1", "P12: all_visible = 0 (dirty!)"] }]), note: "Step 1: Covering index holds all needed columns, while the tiny 2-bit/page Visibility Map tracks MVCC cleanliness." },
                { stage: rowHTML("Pages 10 & 11", [{ t: "VM == 1 -> Emit 3 tuples straight from index (0 Heap Fetches!)", c: "is-done" }]), note: "Step 2: Pages 10 and 11 were vacuumed clean — zero heap I/O!" },
                { stage: rowHTML("Page 12", [{ t: "VM == 0 -> Fetch Heap Page 12 to verify tuple xmin/xmax", c: "is-act" }]), note: "Step 3: Page 12 had a recent update, so only its tuples require a heap visibility check." },
                { stage: rowHTML("Takeaway", [{ t: "Frequent autovacuum keeps VM=1 so Index-Only Scans stay truly heap-free", c: "is-done" }]), note: "<b>Conclusion.</b> Healthy <code>autovacuum</code> is mandatory for fast PostgreSQL <code>Index Only Scan</code> performance." },
            ]);
        },
    };

    VIZ["q25-index-only-vm"] = {
        title: "Index-Only Scan Heap Fetches: Stale Autovacuum vs Fresh Visibility Map",
        legend: [["lg-out", "5 heap fetches"], ["lg-done", "only 2 heap fetches"]],
        options: [
            { value: "fresh", label: "Optimal: Vacuumed VM (Pages 10 & 11 All-Visible)" },
            { value: "stale", label: "Baseline: Unvacuumed VM (All Pages Dirty = 0)" },
        ],
        build(opt = "fresh") {
            if (opt === "stale") {
                return framesFrom([
                    { stage: cellsHTML(["(10,1)", "(10,4)", "(11,2)", "(12,0)", "(12,5)"]), note: "Step 1: Covering index matches 5 TIDs across pages 10, 11, and 12." },
                    { stage: rowHTML("Visibility Map", [{ t: "P10=0, P11=0, P12=0 (autovacuum hasn't run yet!)", c: "is-out" }]), note: "Step 2: Every VM bit is <code>0</code>." },
                    { stage: cellsHTML(["Heap P10", "Heap P10", "Heap P11", "Heap P12", "Heap P12"], { 0: "is-out", 1: "is-out", 2: "is-out", 3: "is-out", 4: "is-out" }), note: "Step 3: Executor performs <code>5 / 5</code> heap tuple visibility checks (`Heap Fetches: 5`)." },
                    { stage: rowHTML("Diagnosis", [{ t: "Covering index secretly degraded into a standard heap-fetching Index Scan!", c: "is-out" }]), note: "<b>Conclusion.</b> When <code>EXPLAIN ANALYZE</code> shows high <code>Heap Fetches</code>, tune per-table <code>autovacuum</code>." },
                ]);
            }
            return framesFrom([
                { stage: rowHTML("Visibility Map", [{ t: "P10=1 (clean), P11=1 (clean), P12=0 (recent write)", c: "is-done" }]), note: "Step 1: Tuned <code>autovacuum</code> keeps <code>all_visible = 1</code> on settled pages 10 and 11." },
                { stage: cellsHTML(["(10,1) 0-Heap!", "(10,4) 0-Heap!", "(11,2) 0-Heap!", "(12,0) Check", "(12,5) Check"], { 0: "is-done", 1: "is-done", 2: "is-done", 3: "is-active", 4: "is-active" }), note: "Step 2: First 3 tuples emit directly from index leaves in RAM." },
                { stage: rowHTML("Page 12 Check", [{ t: "Only 2 tuples on recently modified Page 12 touch the heap", c: "is-act" }]), note: "Step 3: Heap fetches drop by <code>60%</code> (`5 -> 2`)." },
                { stage: rowHTML("Result", [{ t: "Heap Fetches = 2 (approaches 0 across steady-state pages!)", c: "is-done" }]), note: "<b>Conclusion.</b> The 2-bit Visibility Map lets PostgreSQL keep secondary indexes free of MVCC bloat while enabling zero-heap reads." },
            ]);
        },
    };

    VIZ["t26-physical-join-algorithms"] = {
        title: "Physical Join Algorithms: Index Nested Loop vs Hash Join vs Sort-Merge Join",
        legend: [["lg-act", "build / probe / cursor"], ["lg-done", "emitted join match"]],
        options: [
            { value: "hash", label: "Hash Join: O(M + N) Build Small -> Probe Large" },
            { value: "smj", label: "Sort-Merge Join: O(M + N) Zipper Walk on Sorted Streams" },
            { value: "inlj", label: "Index Nested Loop: O(M + m * log N) for Tiny Outer" },
        ],
        build(opt = "hash") {
            if (opt === "inlj") {
                return framesFrom([
                    { stage: panesHTML([{ title: "Tiny Outer R (15 VIPs)", items: [{ text: "vip_id = 42", cls: "is-act" }, "vip_id = 88", "... (15 rows)"] }, { title: "Huge Inner S (50,000 pages)", items: ["B+Tree Index on S(user_id)"] }]), note: "Step 1: Outer relation <code>R</code> has only <code>15</code> rows after filtering." },
                    { stage: rowHTML("B+Tree Probe", [{ t: "vip_id=42 -> 3 B+Tree page hops in S (49,997 pages of S untouched!)", c: "is-done" }]), note: "Step 2: Each outer row probes <code>S</code>'s B+Tree in 3 cached hops." },
                    { stage: rowHTML("Total Cost", [{ t: "2 + (15 * 3) = 47 page reads (vs 50,002 for Hash Join!)", c: "is-done" }]), note: "Step 3: Finishes 1,000x faster than scanning all of <code>S</code>." },
                    { stage: rowHTML("Sweet Spot", [{ t: "INLJ dominates whenever outer row count m is tiny and inner key is indexed", c: "is-done" }]), note: "<b>Conclusion.</b> Index Nested Loop avoids touching huge inner tables when outer selectivity is sharp." },
                ]);
            }
            if (opt === "smj") {
                return framesFrom([
                    { stage: stackHTML(cellsHTML(["1:A1", "1:A2", "3:A3"], { 0: "is-active" }, { 0: "L" }), cellsHTML(["1:B1", "1:B2", "2:B3"], { 0: "is-active" }, { 0: "R" })), note: "Step 1: Both inputs stream already sorted on join key (e.g. straight from B+Tree indexes!)." },
                    { stage: stackHTML(cellsHTML(["1:A1", "1:A2", "3:A3"], { 0: "is-done", 1: "is-done" }), cellsHTML(["1:B1", "1:B2", "2:B3"], { 0: "is-done", 1: "is-done" })), note: "Step 2: Equal-key peer group <code>key = 1</code> cross-products <code>{A1,A2} x {B1,B2}</code> -> 4 pairs!" },
                    { stage: stackHTML(cellsHTML(["1:A1", "1:A2", "3:A3"], { 2: "is-active" }, { 2: "3>2" }), cellsHTML(["1:B1", "1:B2", "2:B3"], { 2: "is-out" }, { 2: "adv R" })), note: "Step 3: <code>R</code> key <code>2 &lt; 3</code> advances past <code>2:B3</code>, reaching EOF." },
                    { stage: rowHTML("Emitted", [{ t: "(1,A1,B1), (1,A1,B2), (1,A2,B1), (1,A2,B2) — pre-sorted output!", c: "is-done" }]), note: "<b>Conclusion.</b> Sort-Merge Join runs in linear memory with zero hash-collision skew and preserves sort order for upstream operators." },
                ]);
            }
            return framesFrom([
                { stage: panesHTML([{ title: "Phase 1: Build Hash Table on Smaller R (2,500 pages)", items: [{ text: "bucket[h(1)] -> [A1, A2]", cls: "is-act" }, { text: "bucket[h(3)] -> [A3]", cls: "is-act" }] }, { title: "Larger S (50,000 pages)", items: ["waiting to stream..."] }]), note: "Step 1 (Build): Scan smaller relation <code>R</code> once into an in-memory hash table." },
                { stage: panesHTML([{ title: "RAM Hash Table (R)", items: [{ text: "bucket[h(1)] -> HIT [A1, A2]!", cls: "is-done" }] }, { title: "Phase 2: Stream Probe S", items: [{ text: "Streaming S row (1, B1) -> O(1) lookup", cls: "is-act" }] }]), note: "Step 2 (Probe): Stream huge <code>S</code> one page at a time without buffering <code>S</code> in RAM!" },
                { stage: rowHTML("Grace Spill Guard", [{ t: "If R > work_mem: partition R & S on disk by h1(k), then join matching buckets with h2(k)", c: "is-cmp" }]), note: "Step 3: Grace Hash Join handles multi-GB tables cleanly in 2 disk passes." },
                { stage: rowHTML("Total Cost", [{ t: "2,500 + 50,000 = 52,500 sequential page reads (11.5x faster than INLJ!)", c: "is-done" }]), note: "<b>Conclusion.</b> Hash Join is the default powerhouse for large unindexed or low-selectivity equi-joins." },
            ]);
        },
    };

    VIZ["q26-join-crossover"] = {
        title: "INLJ vs Hash Join Crossover on 50,000-Page Inner Table S",
        legend: [["lg-done", "cheapest physical plan"], ["lg-out", "602,500 random I/O disaster!"]],
        options: [
            { value: "auto", label: "Optimal: Cost Crossover (INLJ @ 15 rows -> HashJoin @ 200K rows)" },
            { value: "forced-inlj", label: "Baseline: Forced INLJ on 200,000 Outer Rows" },
        ],
        build(opt = "auto") {
            if (opt === "forced-inlj") {
                return framesFrom([
                    { stage: rowHTML("Stale Stats Bug", [{ t: "Planner thinks outer R has 15 rows, actual rows = 200,000!", c: "is-out" }]), note: "Step 1: Outdated statistics trick planner into choosing Index Nested Loop." },
                    { stage: rowHTML("Loop Execution", [{ t: "200,000 outer rows * 3 B+Tree pages = 600,000 random page lookups!", c: "is-out" }]), note: "Step 2: Executor hammers <code>S</code> with 600,000 scattered random reads." },
                    { stage: barsHTML([602500, 52500], { 0: "is-out", 1: "is-done" }), note: "Step 3: <code>602,500</code> random reads vs <code>52,500</code> sequential Hash Join reads!" },
                    { stage: rowHTML("Outcome", [{ t: "11.5x more pages read + random seek latency penalty", c: "is-out" }]), note: "<b>Conclusion.</b> Large outer cardinalities turn Index Nested Loop into the worst bottleneck in SQL." },
                ]);
            }
            return framesFrom([
                { stage: tableHTML(["Regime", "INLJ Cost", "Hash Join Cost", "Winner"], [["m = 15 rows (M=2)", "47", "50,002", "INLJ (1,064x cheaper!)"]], { 0: "is-done" }), note: "Step 1: Below crossover (<code>m * 3 &lt; 50,000</code>, i.e., <code>m &lt; 16,667</code> rows), <code>INLJ</code> wins decisively." },
                { stage: rowHTML("Crossover Point", [{ t: "m = 16,667 outer rows -> INLJ cost equals full scan of S", c: "is-cmp" }]), note: "Step 2: At ~16.7K outer rows, probing <code>S</code>'s index costs more than scanning all 50,000 pages of <code>S</code> sequentially." },
                { stage: tableHTML(["Regime", "INLJ Cost", "Hash Join Cost", "Winner"], [["m = 15 rows (M=2)", "47", "50,002", "INLJ"], ["m = 200,000 (M=2500)", "602,500", "52,500", "HashJoin (11.5x cheaper!)"]], { 0: "is-done", 1: "is-done" }), note: "Step 3: Above crossover, CBO switches cleanly to <code>HashJoin</code>." },
                { stage: rowHTML("Takeaway", [{ t: "Accurate ANALYZE row estimates drive the INLJ <-> HashJoin switch", c: "is-done" }]), note: "<b>Conclusion.</b> Cost-based crossover picks sub-ms index probes for point queries and linear hash sweeps for bulk joins." },
            ]);
        },
    };

    VIZ["t27-external-merge-sort"] = {
        title: "External (B - 1)-Way Merge-Sort: Sorting 100,000 Pages With 512 RAM Frames",
        legend: [["lg-act", "in-RAM sort / min-heap"], ["lg-done", "final sorted output"]],
        build() {
            return framesFrom([
                { stage: panesHTML([{ title: "Unsorted Disk Table", items: ["100,000 pages (800 MB)"] }, { title: "work_mem Budget", items: [{ text: "B = 512 frames (4 MB RAM)", cls: "is-act" }] }]), note: "Step 1: Table is 200x bigger than <code>work_mem</code>; cannot sort in RAM in one shot." },
                { stage: panesHTML([{ title: "Pass 0: Quicksort 512-Page Chunks", items: [{ text: "Produces ceil(100000 / 512) = 196 sorted temp runs on disk", cls: "is-act" }] }]), note: "Step 2 (Pass 0): Read 512 pages, quicksort in RAM, write Run #0..#195 (<code>200,000</code> page I/Os)." },
                { stage: panesHTML([{ title: "Pass 1: 511-Way Tournament Min-Heap", items: [{ text: "511 input frames >= 196 runs -> ALL 196 runs merge in 1 pass!", cls: "is-done" }] }, { title: "Output Frame #511", items: [{ text: "Streams final sorted result!", cls: "is-done" }] }]), note: "Step 3 (Pass 1): Stream 1 page from each of the 196 runs through a min-heap into 1 output frame." },
                { stage: rowHTML("Total Cost", [{ t: "2 passes total (400,000 I/Os) — and if LIMIT 20 is present, Top-N heap uses 0 disk spills!", c: "is-done" }]), note: "<b>Conclusion.</b> High fan-in <code>(B - 1)</code>-way merge sorts hundreds of gigabytes in just 2 passes." },
            ]);
        },
    };

    VIZ["q27-kway-merge-passes"] = {
        title: "External Sort Disk I/O: 2-Way Merge (B = 3) vs 511-Way Merge (B = 512)",
        legend: [["lg-out", "17 passes (3.4M I/Os)"], ["lg-done", "2 passes (400K I/Os)"]],
        options: [
            { value: "kway", label: "Optimal: B = 512 Frames (511-Way Merge -> 2 Passes)" },
            { value: "2way", label: "Baseline: B = 3 Frames (2-Way Merge -> 17 Passes)" },
        ],
        build(opt = "kway") {
            if (opt === "2way") {
                return framesFrom([
                    { stage: rowHTML("Pass 0 (B=3)", [{ t: "ceil(100,000 / 3) = 33,334 sorted runs of 3 pages each", c: "is-act" }]), note: "Step 1: Tiny 3-frame buffer produces 33,334 initial runs." },
                    { stage: rowHTML("Binary Merge Tree", [{ t: "ceil(log2(33,334)) = 16 merge passes (33334 -> 16667 -> ... -> 1)", c: "is-out" }]), note: "Step 2: Merging only 2 runs at a time takes 16 full dataset rewrites!" },
                    { stage: barsHTML([3400000, 400000], { 0: "is-out", 1: "is-done" }), note: "Step 3: <code>17 * 2 * 100,000 = 3,400,000</code> page I/Os (`27.2 GB` temp disk traffic for an `800 MB` table!)." },
                    { stage: rowHTML("Verdict", [{ t: "17 passes, 3,400,000 I/Os", c: "is-out" }]), note: "<b>Conclusion.</b> Starving sort operators of <code>work_mem</code> multiplies temp disk I/O logarithmically." },
                ]);
            }
            return framesFrom([
                { stage: rowHTML("Pass 0 (B=512)", [{ t: "ceil(100,000 / 512) = 196 sorted runs of 4 MB each", c: "is-act" }]), note: "Step 1: 4 MB buffer creates just 196 sorted runs." },
                { stage: rowHTML("Fan-In Check", [{ t: "196 runs <= 511 input frames -> ceil(log_511(196)) = 1 merge pass!", c: "is-done" }]), note: "Step 2: Every single run fits its current head page in RAM simultaneously." },
                { stage: barsHTML([3400000, 400000], { 0: "is-dim", 1: "is-done" }), note: "Step 3: Total I/O drops 8.5x from <code>3,400,000</code> down to <code>400,000</code>!" },
                { stage: rowHTML("Verdict", [{ t: "2 passes, 400,000 I/Os (SET LOCAL work_mem eliminates multi-pass spills)", c: "is-done" }]), note: "<b>Conclusion.</b> Modest <code>work_mem</code> gives massive fan-in `B - 1`, collapsing external sorts to 2 passes." },
            ]);
        },
    };

    VIZ["t28-cbo-cardinality-and-dp"] = {
        title: "Cost-Based Optimizer: Correlated Selectivity Bug & Selinger DP Join Ordering",
        legend: [["lg-out", "9.8x row underestimate / 1M inter rows"], ["lg-done", "exact stats / 200 inter rows"]],
        build() {
            return framesFrom([
                { stage: tableHTML(["Statistic", "Formula on 1,000,000 Orders", "Predicted Rows"], [["Independent Default", "1M * P(DE=0.10) * P(EUR=0.10)", "10,000 (9.8x LOW!)"], ["CREATE STATISTICS", "1M * P(DE=0.10) * P(EUR|DE=0.98)", "98,000 (EXACT!)"]], { 0: "is-act", 1: "is-done" }), note: "Step 1: Multi-column dependency statistics cure correlated-column underestimates." },
                { stage: panesHTML([{ title: "Bad Join Order: (Orders ⋈ Items) ⋈ VIPs", items: [{ text: "Emits 1,000,000 intermediate tuples!", cls: "is-out" }] }, { title: "Selinger DP Optimal: (VIPs ⋈ Orders) ⋈ Items", items: [{ text: "100 VIPs -> 200 Orders -> 1,000 Items!", cls: "is-done" }] }]), note: "Step 2: Bottom-up Dynamic Programming explores 1-table, 2-table, then 3-table subsets." },
                { stage: rowHTML("Interesting Orders", [{ t: "DP retains cheapest overall plan + cheapest pre-sorted plan per subset", c: "is-act" }]), note: "Step 3: Keeping interesting sort orders lets an index scan eliminate downstream <code>ORDER BY</code> sorts for free." },
                { stage: rowHTML("Speedup", [{ t: "5,000x fewer intermediate join tuples (200 vs 1,000,000)!", c: "is-done" }]), note: "<b>Conclusion.</b> Accurate histograms + extended dependency stats let Selinger DP pick selective join prefixes first." },
            ]);
        },
    };

    VIZ["q28-correlated-selectivity"] = {
        title: "WHERE country = 'DE' AND currency = 'EUR': Independent vs Extended Statistics",
        legend: [["lg-out", "10,000 est -> bad INLJ!"], ["lg-done", "98,000 est -> fast HashJoin"]],
        options: [
            { value: "ext", label: "Optimal: Extended Dependency Stats P(A) * P(B | A)" },
            { value: "ind", label: "Baseline: Independent Product P(A) * P(B)" },
        ],
        build(opt = "ext") {
            if (opt === "ind") {
                return framesFrom([
                    { stage: rowHTML("Single-Col Stats", [{ t: "P(country='DE') = 0.10, P(currency='EUR') = 0.10", c: "is-act" }]), note: "Step 1: Planner knows single-column frequencies but nothing about their correlation." },
                    { stage: rowHTML("Multiply", [{ t: "1,000,000 * 0.10 * 0.10 = 10,000 estimated rows", c: "is-out" }]), note: "Step 2: Assumes German orders are no more likely to use Euros than US orders!" },
                    { stage: rowHTML("Bad Plan Choice", [{ t: "10,000 < crossover -> Picks Index Nested Loop for 98,000 actual rows!", c: "is-out" }]), note: "Step 3: Underestimate tricks optimizer into 294,000 random index probes." },
                    { stage: rowHTML("Symptom in EXPLAIN", [{ t: "rows=10000 ... actual rows=98000 (9.8x gap!)", c: "is-out" }]), note: "<b>Conclusion.</b> Correlated predicates cause multiplicative cardinality underestimates." },
                ]);
            }
            return framesFrom([
                { stage: rowHTML("DDL", [{ t: "CREATE STATISTICS s_geo (dependencies) ON country, currency FROM orders;", c: "is-act" }]), note: "Step 1: Register functional dependency statistics and run <code>ANALYZE</code>." },
                { stage: rowHTML("Measured Dependency", [{ t: "country => currency degree = 0.98", c: "is-done" }]), note: "Step 2: Catalog records conditional probability <code>P(EUR | DE) = 0.98</code>." },
                { stage: rowHTML("Estimate", [{ t: "1,000,000 * 0.10 * 0.98 = 98,000 estimated rows (matches actual 98,000!)", c: "is-done" }]), note: "Step 3: Cardinality estimate lands within 1% of reality." },
                { stage: rowHTML("Optimal Plan", [{ t: "98,000 > crossover -> Picks sequential Hash Join!", c: "is-done" }]), note: "<b>Conclusion.</b> Extended multi-column statistics cure correlated-filter plan regressions." },
            ]);
        },
    };

    VIZ["t29-volcano-vs-vectorized"] = {
        title: "Execution Models on 10M Rows: Volcano next() vs 2,048-Row Vectorized SIMD vs LLVM JIT",
        legend: [["lg-out", "40M virtual calls"], ["lg-done", "19,532 L1 SIMD batches / JIT registers"]],
        build() {
            return framesFrom([
                { stage: rowHTML("1. Volcano Iterator (Tuple-at-a-Time)", [{ t: "40,000,000 virtual next() calls (1 row per call, 0 SIMD)", c: "is-out" }]), note: "Step 1: Classic OLTP pull model pays 4 function-pointer dispatches on every single row." },
                { stage: rowHTML("2. Vectorized Engine (Batch = 2,048)", [{ t: "19,532 batch calls (16 KB column vectors fit L1 cache + AVX2 SIMD!)", c: "is-done" }]), note: "Step 2: Processing 2,048 contiguous ints per tight loop cuts dispatch 2,048x and unlocks 8-wide SIMD instructions." },
                { stage: rowHTML("3. LLVM Fused JIT Pipeline", [{ t: "Compiles Scan->Filter->Math->Agg into 1 native CPU-register loop", c: "is-act" }]), note: "Step 3: Fused machine code eliminates intermediate memory writes between pipeline operators." },
                { stage: rowHTML("JIT Cost Gate", [{ t: "Skip 45 ms LLVM compile on 1.2 ms OLTP; enable on 840 ms OLAP (-> 285 ms!)", c: "is-done" }]), note: "<b>Conclusion.</b> Volcano keeps 1-row OLTP lean, while L1 vectorization and cost-gated JIT power billion-row analytics." },
            ]);
        },
    };

    VIZ["q29-batch-dispatch-amortization"] = {
        title: "Virtual Dispatch Amortization (10M Rows, 4 Operators): Batch=1 vs Batch=2,048",
        legend: [["lg-out", "40,000,000 calls"], ["lg-done", "19,532 calls (2,048x fewer)"]],
        options: [
            { value: "vec", label: "Optimal: 2,048-Row Vectorized Columnar Batches" },
            { value: "volcano", label: "Baseline: Volcano 1-Tuple-Per-Call Iterator" },
        ],
        build(opt = "vec") {
            if (opt === "volcano") {
                return framesFrom([
                    { stage: pipelineSVG(["Scan.next()", "Filter.next()", "Proj.next()", "Agg.next()"], { 0: "n-act", 1: "n-act", 2: "n-act", 3: "n-act" }, { 0: "1 row", 1: "1 row", 2: "1 row", 3: "1 row" }), note: "Step 1: Root pulls 1 tuple at a time across 4 virtual operator boundaries." },
                    { stage: rowHTML("CPU Stalls", [{ t: "Indirect vtable jumps prevent compiler loop unrolling & SIMD", c: "is-out" }]), note: "Step 2: Instruction cache and branch predictor thrash between 4 operator implementations." },
                    { stage: rowHTML("Call Count", [{ t: "10,000,000 rows * 4 operators = 40,000,000 virtual calls!", c: "is-out" }]), note: "Step 3: Dispatch instructions outnumber actual arithmetic work." },
                    { stage: rowHTML("Verdict", [{ t: "CPU-bound bottleneck on multi-million-row scans", c: "is-out" }]), note: "<b>Conclusion.</b> Tuple-at-a-time interpretation leaves modern SIMD vector units idle." },
                ]);
            }
            return framesFrom([
                { stage: pipelineSVG(["ScanBatch", "FilterVec", "ProjSIMD", "AggSIMD"], { 0: "n-act", 1: "n-act" }, { 0: "2,048 int64s (16 KB)", 1: "Bitmask sel" }), note: "Step 1: <code>ScanBatch</code> fills a 16 KB column vector fitting right inside 32 KB L1 data cache." },
                { stage: pipelineSVG(["ScanBatch", "FilterVec", "ProjSIMD", "AggSIMD"], { 0: "n-done", 1: "n-done", 2: "n-act", 3: "n-act" }, { 2: "AVX2 / NEON", 3: "Tight C++ loop" }), note: "Step 2: Each operator runs a branchless 2,048-element SIMD loop over hot L1 memory." },
                { stage: rowHTML("Call Count", [{ t: "ceil(10,000,000 / 2048) * 4 = ONLY 19,532 batch dispatches!", c: "is-done" }]), note: "Step 3: Virtual call overhead shrinks by 99.95% (`2,048x`)." },
                { stage: rowHTML("Verdict", [{ t: "10x–50x higher analytical scan throughput per CPU core", c: "is-done" }]), note: "<b>Conclusion.</b> Sizing columnar batches to L1 cache unlocks full hardware memory and SIMD bandwidth." },
            ]);
        },
    };

    /* ======================================================================
       ADVANCED: UNIT 6 — TRANSACTIONS, CONCURRENCY & RECOVERY (Topics 30–35)
       ====================================================================== */

    VIZ["t30-wal-steal-noforce"] = {
        title: "STEAL + NO-FORCE WAL Rules, Group Commit & Fuzzy Checkpoint recLSN",
        legend: [["lg-act", "WAL flush"], ["lg-cmp", "dirty RAM page"], ["lg-done", "durable"]],
        build() {
            return framesFrom([
                { stage: panesHTML([{ title: "RAM Buffer Pool", items: [{ text: "P7 dirty (recLSN=420)", cls: "is-cmp" }, { text: "P9 dirty (recLSN=480)", cls: "is-cmp" }] }, { title: "WAL Stream", items: ["LSN 420: UPD P7", "LSN 480: UPD P9"] }]), note: "Step 1 (<code>NO-FORCE</code>): Dirty pages P7 and P9 stay lazily in RAM without random SSD writes at commit time." },
                { stage: rowHTML("Group Commit (24 Concurrent Threads)", [{ t: "1 single NVMe fsync() flushes all 24 commits -> 19,200 TPS!", c: "is-done" }]), note: "Step 2: Group Commit batches 24 waiting transactions into one <code>1.25 ms</code> WAL flush barrier." },
                { stage: panesHTML([{ title: "Fuzzy Checkpoint @ LSN 500", items: [{ text: "Records DPT = {P7: 420, P9: 480}", cls: "is-act" }] }, { title: "First Post-Checkpoint Touch", items: [{ text: "Writes 8 KB Full-Page Image (FPW) against 4 KB torn writes", cls: "is-done" }] }]), note: "Step 3: Fuzzy checkpoint records Dirty Page Table without halting traffic; first touch logs an FPW." },
                { stage: rowHTML("Crash Redo Start", [{ t: "min(checkpoint 500, min(DPT 420, 480)) = LSN 420!", c: "is-done" }]), note: "<b>Conclusion.</b> <code>STEAL + NO-FORCE</code> + Group Commit + Fuzzy Checkpoints maximize OLTP write speed without sacrificing crash durability." },
            ]);
        },
    };

    VIZ["q30-group-commit"] = {
        title: "NVMe Commit Throughput (1.25 ms fsync): Serial Commits vs 24-Way Group Commit",
        legend: [["lg-out", "800 TPS ceiling"], ["lg-done", "19,200 TPS"]],
        options: [
            { value: "group", label: "Optimal: 24-Thread Group Commit Coalescing" },
            { value: "serial", label: "Baseline: 1-Thread Serial fsync Per Commit" },
        ],
        build(opt = "group") {
            if (opt === "serial") {
                return framesFrom([
                    { stage: cellsHTML(["Tx1 fsync(1.25ms)", "Tx2 fsync(1.25ms)", "Tx3 fsync(1.25ms)"], { 0: "is-active" }), note: "Step 1: Thread 1 blocks <code>1.25 ms</code> waiting for dedicated NVMe flush." },
                    { stage: cellsHTML(["Tx1 done", "Tx2 fsync(1.25ms)", "Tx3 waiting"], { 0: "is-done", 1: "is-active" }), note: "Step 2: Thread 2 pays its own separate <code>1.25 ms</code> flush barrier." },
                    { stage: barsHTML([800, 19200], { 0: "is-out", 1: "is-dim" }), note: "Step 3: <code>1000 ms / 1.25 ms = 800 TPS</code> hard physical ceiling!" },
                    { stage: rowHTML("Bottleneck", [{ t: "99% of disk bandwidth idle while waiting on individual flush barriers", c: "is-out" }]), note: "<b>Conclusion.</b> Single-connection sequential commit loops bottleneck immediately on storage flush RTT." },
                ]);
            }
            return framesFrom([
                { stage: panesHTML([{ title: "Shared WAL Ring Buffer", items: [{ text: "Tx1..Tx24 append LSN 9001..9024 in RAM", cls: "is-act" }] }]), note: "Step 1: 24 concurrent worker threads append compact WAL records into the shared ring buffer simultaneously." },
                { stage: rowHTML("WAL Flush Leader", [{ t: "Leader calls fsync(up_to_LSN=9024) ONCE (1.25 ms)", c: "is-act" }]), note: "Step 2: One leader thread issues a single <code>fsync()</code> covering all 24 records." },
                { stage: rowHTML("Wake All 24", [{ t: "All 24 transactions mark COMMIT OK simultaneously!", c: "is-done" }]), note: "Step 3: Amortized flush time drops to <code>0.052 ms</code> per transaction!" },
                { stage: barsHTML([800, 19200], { 0: "is-dim", 1: "is-done" }), note: "<b>Conclusion.</b> Group Commit scales durable commit throughput linearly with concurrent writers (<code>19,200 TPS</code>)." },
            ]);
        },
    };

    VIZ["t31-aries-three-phases"] = {
        title: "ARIES 3-Phase Crash Recovery: Analysis -> Redo (Repeat History) -> Loser Undo + CLRs",
        legend: [["lg-act", "active recovery pass"], ["lg-done", "winner durable / loser undone"], ["lg-out", "uncommitted loser"]],
        build() {
            return framesFrom([
                { stage: panesHTML([{ title: "WAL on Disk at Crash", items: ["LSN 10: T1 UPD P1 (100->150)", { text: "LSN 20: T2 UPD P2 (200->999) [NO COMMIT]", cls: "is-out" }, { text: "LSN 30: T1 COMMIT", cls: "is-done" }] }, { title: "Stale / Stolen Disk Pages", items: ["P1: (lsn=0, val=100) [NO-FORCE stale]", "P2: (lsn=20, val=999) [STEAL dirty!]"] }]), note: "Crash Scene: Winner <code>T1</code>'s <code>150</code> never flushed to P1, while Loser <code>T2</code>'s uncommitted <code>999</code> WAS stolen to P2!" },
                { stage: rowHTML("Phase 1: Analysis (Forward)", [{ t: "Losers ATT = {T2 @ LSN 20}; Dirty DPT = {P1: 10, P2: 20}", c: "is-act" }]), note: "Phase 1 (Analysis): Scans forward from checkpoint to identify uncommitted loser <code>T2</code> and dirty pages." },
                { stage: panesHTML([{ title: "Phase 2: Redo (Repeat History Forward)", items: [{ text: "LSN 10: P1.lsn(0) < 10 -> Redo P1 = 150!", cls: "is-done" }, "LSN 20: P2.lsn(20) >= 20 -> Skip idempotently!"] }]), note: "Phase 2 (Redo): Repeats history forward guarded by <code>page_lsn &lt; record.lsn</code>, restoring exact crash-time state." },
                { stage: panesHTML([{ title: "Phase 3: Undo Losers Backward + Write CLR", items: [{ text: "Undo T2 LSN 20 -> P2 restored to 200 + CLR(lsn=31, undoNext=None)", cls: "is-done" }] }, { title: "Recovered Disk", items: [{ text: "P1 = 150 (T1), P2 = 200 (T2 rolled back!)", cls: "is-done" }] }]), note: "<b>Conclusion.</b> ARIES Analysis, idempotent Redo, and CLR-guarded Undo recover both <code>NO-FORCE</code> durability and <code>STEAL</code> atomicity." },
            ]);
        },
    };

    VIZ["q31-aries-recovery-sim"] = {
        title: "Crash-During-Recovery: Naive Re-Undo Corruption vs ARIES CLR undoNextLSN Jump",
        legend: [["lg-out", "double-undo bug!"], ["lg-done", "CLR shortcut"]],
        options: [
            { value: "clr", label: "Optimal: Follow CLR.undoNextLSN Past Undone Steps" },
            { value: "naive", label: "Baseline: Re-Walk Raw prevLSN Chain (Double Undo!)" },
        ],
        build(opt = "clr") {
            if (opt === "naive") {
                return framesFrom([
                    { stage: cellsHTML(["LSN 10: UPD", "LSN 20: UPD (Undone!)", "LSN 30: UPD (Undone!)", "CRASH #2!"], { 1: "is-cmp", 2: "is-cmp", 3: "is-out" }), note: "Step 1: First recovery undid LSN 30 and LSN 20 before a second power outage hit." },
                    { stage: cellsHTML(["LSN 30 (RE-UNDONE!)", "LSN 20 (RE-UNDONE!)", "LSN 10"], { 0: "is-out", 1: "is-out" }), note: "Step 2: Without CLRs, second reboot re-walks 30 and 20 all over again!" },
                    { stage: rowHTML("Data Corruption", [{ t: "Relative delta (+40) applied twice -> balance corrupted permanently!", c: "is-out" }]), note: "Step 3: Double-undoing logical deltas breaks data integrity." },
                    { stage: rowHTML("Liveness Bug", [{ t: "Repeated power blips can loop recovery forever!", c: "is-out" }]), note: "<b>Conclusion.</b> Undo without logged Compensation Log Records is neither idempotent nor crash-terminating." },
                ]);
            }
            return framesFrom([
                { stage: cellsHTML(["LSN 10: UPD", "LSN 20: UPD", "LSN 30: UPD", "LSN 40: CLR(undoNext=10)"], { 3: "is-done" }), note: "Step 1: Before Crash #2, undoing 30 and 20 appended <code>CLR 40</code> with <code>undoNextLSN = 10</code>." },
                { stage: rowHTML("Reboot #2 Redo", [{ t: "Redo replays CLR 40 (redo-only!) so 30 & 20 stay undone", c: "is-act" }]), note: "Step 2: ARIES Redo replays CLRs forward just like normal updates." },
                { stage: cellsHTML(["LSN 10: UNDID!", "LSN 20 (skipped)", "LSN 30 (skipped)", "LSN 40 -> jumps to 10!"], { 0: "is-done", 1: "is-dim", 2: "is-dim", 3: "is-active" }), note: "Step 3: Phase 3 Undo reads <code>CLR 40</code> and teleports directly to <code>undoNext = 10</code>!" },
                { stage: rowHTML("Undone Set", [{ t: "Only remaining [10] undone -> recovery terminates cleanly!", c: "is-done" }]), note: "<b>Conclusion.</b> <code>CLR.undoNextLSN</code> guarantees strictly decreasing undo work across arbitrary repeated crashes." },
            ]);
        },
    };

    VIZ["t32-write-skew-and-anomalies"] = {
        title: "The On-Call Doctors Write Skew Under Snapshot Isolation (Repeatable Read)",
        legend: [["lg-act", "concurrent snapshot read"], ["lg-out", "0 doctors on call!"], ["lg-done", "Serializable abort rescues invariant"]],
        build() {
            return framesFrom([
                { stage: tableHTML(["doctor", "on_call", "Invariant: COUNT(on_call) >= 1"], [["doc_ada", "TRUE", "Total = 2 (Valid)"], ["doc_bob", "TRUE", "Total = 2 (Valid)"]], { 0: "is-done", 1: "is-done" }), note: "Step 1: Both Ada and Bob start on call (`count = 2 >= 1`)." },
                { stage: panesHTML([{ title: "Tx 1 (Ada @ Snap t0)", items: [{ text: "SELECT count(*) WHERE on_call -> 2 (Safe!)", cls: "is-act" }] }, { title: "Tx 2 (Bob @ Snap t0)", items: [{ text: "SELECT count(*) WHERE on_call -> 2 (Safe!)", cls: "is-act" }] }]), note: "Step 2: Both transactions open concurrent snapshots at `t0` and both observe `2` doctors on call." },
                { stage: panesHTML([{ title: "Tx 1 Writes {doc_ada}", items: ["UPDATE doc_ada = FALSE; COMMIT -> OK"] }, { title: "Tx 2 Writes {doc_bob}", items: [{ text: "Disjoint row! Snapshot Isolation lets Tx 2 COMMIT too!", cls: "is-out" }] }]), note: "Step 3: Because `{doc_ada} ∩ {doc_bob} == ∅`, Snapshot Isolation sees zero row write conflict!" },
                { stage: stackHTML(tableHTML(["doctor", "on_call"], [["doc_ada", "FALSE"], ["doc_bob", "FALSE"]], { 0: "is-act", 1: "is-act" }), rowHTML("Fix", [{ t: "SERIALIZABLE (SSI) detects rw cycle & aborts Tx 2 with SQLSTATE 40001!", c: "is-done" }])), note: "<b>Conclusion.</b> Snapshot Isolation (`Repeatable Read`) permits disjoint-row <b>Write Skew</b>; multi-row invariants require `SERIALIZABLE` or parent locking." },
            ]);
        },
    };

    VIZ["q32-write-skew-doctors"] = {
        title: "Conflict Detection on Disjoint Writes: Snapshot Isolation vs Serializable",
        legend: [["lg-out", "missed Write Skew"], ["lg-done", "caught Read-Write cycle"]],
        options: [
            { value: "ser", label: "Optimal: Serializable Read-Set vs Write-Set Check" },
            { value: "si", label: "Baseline: Snapshot Isolation Write-Set Intersection Only" },
        ],
        build(opt = "ser") {
            if (opt === "si") {
                return framesFrom([
                    { stage: panesHTML([{ title: "Tx 1 Sets", items: ["Read: {ada, bob}", "Write: {ada}"] }, { title: "Tx 2 Sets", items: ["Read: {ada, bob}", "Write: {bob}"] }]), note: "Step 1: Both transactions read both rows and write disjoint single rows." },
                    { stage: rowHTML("SI Check", [{ t: "Write1 {ada} ∩ Write2 {bob} == Empty Set!", c: "is-act" }]), note: "Step 2: First-Committer-Wins checks ONLY overlapping write sets." },
                    { stage: rowHTML("Both Commit!", [{ t: "ada=OFF, bob=OFF -> 0 doctors remain on call!", c: "is-out" }]), note: "Step 3: Hospital invariant is silently violated." },
                    { stage: rowHTML("Outcome", [{ t: "si_conflict() == False (Blind to disjoint Write Skew)", c: "is-out" }]), note: "<b>Conclusion.</b> Write-write conflict detection alone cannot protect cross-row constraints." },
                ]);
            }
            return framesFrom([
                { stage: panesHTML([{ title: "Tx 1 Sets", items: ["Read1: {ada, bob}", "Write1: {ada}"] }, { title: "Tx 2 Sets", items: ["Read2: {ada, bob}", "Write2: {bob}"] }]), note: "Step 1: Serializable engine tracks predicate `SIREAD` sets alongside `Write` sets." },
                { stage: rowHTML("Dependency 1", [{ t: "Read1 {ada, bob} ∩ Write2 {bob} = {bob} (T1 --rw--> T2)", c: "is-act" }]), note: "Step 2: Tx 2 overwrote `bob`, which Tx 1 depended on." },
                { stage: rowHTML("Dependency 2", [{ t: "Read2 {ada, bob} ∩ Write1 {ada} = {ada} (T2 --rw--> T1 CYCLE!)", c: "is-act" }]), note: "Step 3: Tx 1 overwrote `ada`, which Tx 2 depended on -> unserializable cycle!" },
                { stage: rowHTML("Safe Abort", [{ t: "Tx 2 aborted (40001) -> retries, sees 1 doctor left, and stays ON call!", c: "is-done" }]), note: "<b>Conclusion.</b> Checking `(R1 ∩ W2) ∪ (R2 ∩ W1)` catches Write Skew cleanly." },
            ]);
        },
    };

    VIZ["t33-next-key-locks-and-wfg"] = {
        title: "InnoDB Next-Key Gap Locking & Wait-For Graph (WFG) Deadlock Victim Selection",
        legend: [["lg-act", "locked Next-Key interval"], ["lg-out", "blocked phantom / aborted victim"], ["lg-done", "allowed / survivor"]],
        build() {
            return framesFrom([
                { stage: cellsHTML(["10", "(Gap 10..20 Locked!]", "20 [Locked]", "(Gap 20..30 Locked!]", "30 [Locked]", "(Gap 30..40 Free)", "40"], { 1: "is-active", 2: "is-active", 3: "is-active", 4: "is-active", 5: "is-done" }), note: "Step 1: `WHERE k BETWEEN 18 AND 25 FOR UPDATE` acquires Next-Key intervals `(10, 20]` and `(20, 30]`." },
                { stage: panesHTML([{ title: "Concurrent INSERT k = 15", items: [{ text: "15 in (10, 20] -> BLOCKED (No Phantom!)", cls: "is-out" }] }, { title: "Concurrent INSERT k = 35", items: [{ text: "35 in (30, 40) -> ALLOWED immediately!", cls: "is-done" }] }]), note: "Step 2: Sealing the index gaps blocks phantom inserts inside the range while leaving outside ranges open." },
                { stage: pipelineSVG(["T1 (undo=500)", "T2 (undo=12)", "T3 (undo=180)", "T1 (CYCLE!)"], { 0: "n-act", 1: "n-out", 2: "n-act", 3: "n-act" }, { 1: "Min undo=12!" }), note: "Step 3: When locks form a Wait-For cycle `T1 -> T2 -> T3 -> T1`, DFS spots the cycle." },
                { stage: rowHTML("Deadlock Broken", [{ t: "Aborts cheapest victim T2 (undo=12) so heavy T1 (500) & T3 (180) finish!", c: "is-done" }]), note: "<b>Conclusion.</b> Next-Key locks defeat phantoms in 2PL, while WFG cycle detection breaks deadlocks in milliseconds." },
            ]);
        },
    };

    VIZ["q33-deadlock-wfg"] = {
        title: "Breaking Wait-For Cycle T1 -> T2 -> T3 -> T1: 30s Timeout vs Min-Weight DFS Victim",
        legend: [["lg-out", "30s freeze / aborted"], ["lg-done", "10 ms surgical break"]],
        options: [
            { value: "dfs", label: "Optimal: DFS Cycle Extract + Lowest Undo-Cost Victim (T2)" },
            { value: "timeout", label: "Baseline: Passive 30,000 ms Lock Timeout" },
        ],
        build(opt = "dfs") {
            if (opt === "timeout") {
                return framesFrom([
                    { stage: rowHTML("t = 0 ms", [{ t: "T1->T2->T3->T1 cycle forms; no active WFG detector", c: "is-out" }]), note: "Step 1: All three transactions freeze completely." },
                    { stage: rowHTML("t = 15,000 ms", [{ t: "Upstream callers queue behind locked rows, filling connection pool!", c: "is-out" }]), note: "Step 2: Contending requests pile up behind the frozen cycle for 30 seconds." },
                    { stage: rowHTML("t = 30,000 ms", [{ t: "Timeout kills heavy T1 (500 undo records!) arbitrarily", c: "is-out" }]), note: "Step 3: Expensive 500-row batch rolls back after wasting 30 seconds." },
                    { stage: rowHTML("Impact", [{ t: "30,000 ms tail latency + wasted rollback of largest transaction", c: "is-out" }]), note: "<b>Conclusion.</b> Passive timeouts are an unacceptable substitute for Wait-For Graph cycle detection." },
                ]);
            }
            return framesFrom([
                { stage: cellsHTML(["Visit T1 (cost 500)", "Visit T2 (cost 12)", "Visit T3 (cost 180)"], { 0: "is-active", 1: "is-active", 2: "is-active" }), note: "Step 1: DFS pushes `stack = [T1, T2, T3]`." },
                { stage: rowHTML("Back-Edge Detected!", [{ t: "Edge T3 -> T1 hits active DFS stack at pos[T1] = 0 -> Cycle [T1, T2, T3]", c: "is-act" }]), note: "Step 2: Back-edge into the active recursion stack extracts the exact cycle." },
                { stage: tableHTML(["Tx in Cycle", "Undo Log Weight", "Decision"], [["T1", "500", "Keep alive"], ["T2", "12 (MINIMUM!)", "ABORT VICTIM (40P01)"], ["T3", "180", "Keep alive"]], { 0: "is-done", 1: "is-act", 2: "is-done" }), note: "Step 3: Lock manager picks `T2` (`undo_cost = 12`) to minimize rollback work." },
                { stage: rowHTML("Resolved", [{ t: "T2 rolls back 12 records in <1 ms; T1 and T3 immediately commit!", c: "is-done" }]), note: "<b>Conclusion.</b> WFG cycle detection + minimum-undo victim selection resolves deadlocks with minimal wasted work." },
            ]);
        },
    };

    VIZ["t34-mvcc-visibility-and-vacuum"] = {
        title: "MVCC Snapshot Visibility (xmin / xmax / active_xids) & Old-Snapshot Vacuum Horizon",
        legend: [["lg-done", "VISIBLE in snapshot 105"], ["lg-out", "INVISIBLE / dead bloat"]],
        build() {
            return framesFrom([
                { stage: rowHTML("Snapshot @ my_xid = 105", [{ t: "xmax_horizon = 105, active_xids = {102}, committed = {100,101,103,104,106}", c: "is-act" }]), note: "Step 1: Reader `105` captures snapshot: `102` is still running uncommitted, and `106` started after the snapshot!" },
                { stage: tableHTML(["Tuple", "t_xmin", "t_xmax", "Visible to 105?"], [["Tuple A", "101 (committed <105)", "0", "TRUE (Visible!)"], ["Tuple B", "102 (in active_xids!)", "0", "FALSE (Uncommitted!)"], ["Tuple C", "106 (>= horizon 105!)", "0", "FALSE (Future commit!)"], ["Tuple D", "100 (committed)", "102 (deleter active!)", "TRUE (Still visible!)"]], { 0: "is-done", 3: "is-done" }), note: "Step 2: `Tuple D` deleted by still-running `102` remains VISIBLE to `105` with zero read locks!" },
                { stage: rowHTML("Idle Tx Trap", [{ t: "If session 102 stays 'idle in transaction', oldest_xmin=102 blocks VACUUM on ALL dead tuples >=102!", c: "is-out" }]), note: "Step 3: `VACUUM` cannot recycle dead slots newer than the oldest open snapshot anywhere in the DB." },
                { stage: rowHTML("Healthy Vacuum", [{ t: "idle_in_transaction_session_timeout kills leaked sessions -> autovacuum recycles slots & refreshes VM!", c: "is-done" }]), note: "<b>Conclusion.</b> MVCC gives lock-free consistent snapshots, provided short transactions allow `oldest_xmin` and `autovacuum` to advance." },
            ]);
        },
    };

    VIZ["q34-mvcc-snapshot-rule"] = {
        title: "Snapshot Visibility at my_xid=105 (active={102}): Naive XID <= Check vs Exact Snapshot Rule",
        legend: [["lg-out", "dirty-read bug!"], ["lg-done", "exact snapshot isolation"]],
        options: [
            { value: "exact", label: "Optimal: Exact (xmax_horizon, active_xids, committed) Rule" },
            { value: "naive", label: "Baseline: Naive xmin <= my_xid Integer Check" },
        ],
        build(opt = "exact") {
            if (opt === "naive") {
                return framesFrom([
                    { stage: rowHTML("Tuple B (xmin=102, xmax=0)", [{ t: "102 <= 105 -> Naive check says TRUE (DIRTY READ of active 102!)", c: "is-out" }]), note: "Step 1: Integer comparison misses that `102` hasn't committed yet!" },
                    { stage: rowHTML("Tuple D (xmin=100, xmax=102)", [{ t: "xmax=102 != 0 -> Naive check says FALSE (hides row before 102 commits!)", c: "is-out" }]), note: "Step 2: Prematurely hides a row whose deletion hasn't even committed." },
                    { stage: rowHTML("If 102 Rolls Back", [{ t: "Reader 105 acted on phantom data that never existed!", c: "is-out" }]), note: "Step 3: Violates even basic `Read Committed` isolation." },
                    { stage: rowHTML("Buggy Vector", [{ t: "[True, True, False, False] (2 of 4 wrong!)", c: "is-out" }]), note: "<b>Conclusion.</b> Transaction IDs do not commit in strict numeric order; `active_xids` and commit status are mandatory." },
                ]);
            }
            return framesFrom([
                { stage: rowHTML("Tuple A (101, 0)", [{ t: "101 < 105, not in {102}, committed -> VISIBLE (True)", c: "is-done" }]), note: "Step 1: `101` committed before snapshot `105` began." },
                { stage: rowHTML("Tuple B (102, 0)", [{ t: "102 in active_xids {102} -> INVISIBLE (False)", c: "is-done" }]), note: "Step 2: `102` was in-flight at snapshot creation, so its inserts are hidden." },
                { stage: rowHTML("Tuple C (106, 0)", [{ t: "106 >= xmax_horizon 105 -> INVISIBLE (False)", c: "is-done" }]), note: "Step 3: `106` started after our snapshot, so even though `106` committed later, our snapshot ignores it." },
                { stage: rowHTML("Tuple D (100, 102)", [{ t: "Creator 100 seen AND deleter 102 NOT seen -> VISIBLE (True)!", c: "is-done" }]), note: "<b>Conclusion.</b> `seen(xmin) and not seen(xmax)` delivers rock-solid non-blocking snapshot isolation." },
            ]);
        },
    };

    VIZ["t35-ssi-rw-antidependency"] = {
        title: "Serializable Snapshot Isolation (SSI): Catching Consecutive rw-Antidependency Pivots",
        legend: [["lg-act", "SIREAD predicate lock"], ["lg-out", "rw-antidependency pivot -> 40001"], ["lg-done", "zero reader blocking!"]],
        build() {
            return framesFrom([
                { stage: panesHTML([{ title: "Tx 1 (Ada)", items: [{ text: "SELECT on_call -> SIREAD(Ada, Bob)", cls: "is-act" }] }, { title: "Tx 2 (Bob)", items: [{ text: "SELECT on_call -> SIREAD(Ada, Bob)", cls: "is-act" }] }]), note: "Step 1: Both readers proceed immediately with **zero blocking**, recording lightweight RAM `SIREAD` tags." },
                { stage: rowHTML("Tx 1 Updates Ada=OFF", [{ t: "Overwrites Tx 2's SIREAD(Ada) -> records edge: Tx 2 --rw--> Tx 1", c: "is-act" }]), note: "Step 2: Because Tx 2 read the old version of Ada before Tx 1's write, Tx 2 precedes Tx 1 (`T2 --rw--> T1`)." },
                { stage: rowHTML("Tx 2 Updates Bob=OFF", [{ t: "Overwrites Tx 1's SIREAD(Bob) -> records edge: Tx 1 --rw--> Tx 2 (PIVOT!)", c: "is-out" }]), note: "Step 3: Cahill's dangerous structure detected! `Tx 2` now has BOTH incoming `rw` (`T1->T2`) and outgoing `rw` (`T2->T1`)!" },
                { stage: rowHTML("40001 Retry", [{ t: "Engine aborts Tx 2 (SQLSTATE 40001); app retries closure -> sees 1 doctor -> preserves invariant!", c: "is-done" }]), note: "<b>Conclusion.</b> SSI achieves full `SERIALIZABLE` correctness without 2PL read locks by aborting `in-rw + out-rw` pivots." },
            ]);
        },
    };

    VIZ["q35-ssi-pivot-detector"] = {
        title: "SSI Dangerous Structure Detector: Harmless Serial Chain vs Write-Skew Pivot",
        legend: [["lg-done", "serializable (0 aborts)"], ["lg-out", "pivot flagged -> 40001"]],
        options: [
            { value: "skew", label: "Write Skew: T1 --rw--> T2 and T2 --rw--> T1" },
            { value: "serial", label: "Harmless Single Edge: T1 --rw--> T2 Only" },
        ],
        build(opt = "skew") {
            if (opt === "serial") {
                return framesFrom([
                    { stage: rowHTML("Observed Edge", [{ t: "T1 reads old x; T2 updates x -> edge (T1 --rw--> T2)", c: "is-act" }]), note: "Step 1: Single read-before-overwrite antidependency recorded." },
                    { stage: panesHTML([{ title: "has_incoming_rw", items: ["T2"] }, { title: "has_outgoing_rw", items: ["T1"] }]), note: "Step 2: Compute incoming `{T2}` and outgoing `{T1}` sets." },
                    { stage: rowHTML("Intersection", [{ t: "{T2} ∩ {T1} = [] (No pivot exists!)", c: "is-done" }]), note: "Step 3: Equivalent serial order is simply `T1` followed by `T2`." },
                    { stage: rowHTML("Commit Both", [{ t: "Both T1 and T2 commit with 0 false aborts!", c: "is-done" }]), note: "<b>Conclusion.</b> A single `rw` edge never violates serializability; SSI requires two consecutive `rw` edges." },
                ]);
            }
            return framesFrom([
                { stage: rowHTML("Observed Edges", [{ t: "(T1 --rw--> T2) AND (T2 --rw--> T1)", c: "is-act" }]), note: "Step 1: Disjoint Write Skew creates mutual read-before-overwrite edges." },
                { stage: panesHTML([{ title: "has_incoming_rw", items: ["T1", "T2"] }, { title: "has_outgoing_rw", items: ["T1", "T2"] }]), note: "Step 2: Both transactions appear in both incoming and outgoing `rw` sets." },
                { stage: rowHTML("Intersection", [{ t: "incoming ∩ outgoing = ['T1', 'T2'] (Dangerous Pivots!)", c: "is-out" }]), note: "Step 3: Detector flags the second committer immediately." },
                { stage: rowHTML("Resolution", [{ t: "Second committer receives SQLSTATE 40001 and retries whole closure cleanly", c: "is-done" }]), note: "<b>Conclusion.</b> Intersecting incoming and outgoing `rw` sets spots non-serializable cycles in `O(1)` per edge." },
            ]);
        },
    };

    /* ======================================================================
       ADVANCED: UNIT 7 — DISTRIBUTED DATABASES & CONSENSUS (Topics 36–43)
       ====================================================================== */

    VIZ["t36-single-leader-replication"] = {
        title: "Single-Leader WAL Streaming, Session LSN Read-Your-Writes & Fencing Tokens",
        legend: [["lg-done", "caught-up / fenced OK"], ["lg-out", "lagging replica / zombie rejected"], ["lg-act", "routing"]],
        build() {
            return framesFrom([
                { stage: panesHTML([{ title: "Primary (Epoch 2)", items: [{ text: "User writes bio -> COMMIT @ LSN 920", cls: "is-done" }] }, { title: "Async Replicas", items: ["rep_1: replay_lsn = 890 (lagging)", "rep_2: replay_lsn = 925 (caught up)"] }]), note: "Step 1: Primary commits user's edit at `LSN 920` and returns session token `min_lsn = 920`." },
                { stage: panesHTML([{ title: "Causal LSN Router (min_lsn=920)", items: [{ text: "rep_1 (890 < 920) -> SKIP!", cls: "is-out" }, { text: "rep_2 (925 >= 920) -> ROUTE READ!", cls: "is-done" }] }]), note: "Step 2: Immediate page refresh skips lagging `rep_1` and reads fresh data from `rep_2` (Read-Your-Writes preserved!)." },
                { stage: rowHTML("Zombie Ex-Primary Wakes (Epoch 1)", [{ t: "Sends delayed write with token=1 < storage max_token=2 -> REJECTED!", c: "is-out" }]), note: "Step 3: Monotonic fencing tokens reject delayed packets from paused ex-leaders." },
                { stage: rowHTML("Guarantees", [{ t: "Read-Your-Writes + Replica Read Offload + Zero Split-Brain Corruption", c: "is-done" }]), note: "<b>Conclusion.</b> Session `min_lsn` routing and monotonic fencing tokens make single-leader HA clusters predictable under lag and failover." },
            ]);
        },
    };

    VIZ["q36-read-your-writes-lsn"] = {
        title: "Post-Write Read Routing (Write LSN = 920): Blind Round-Robin vs Causal LSN Gate",
        legend: [["lg-out", "stale avatar bug!"], ["lg-done", "guaranteed >= LSN 920"]],
        options: [
            { value: "lsn", label: "Optimal: replica_lsn >= user_last_write_lsn (Else Primary)" },
            { value: "rr", label: "Baseline: Blind Round-Robin Across Async Replicas" },
        ],
        build(opt = "lsn") {
            if (opt === "rr") {
                return framesFrom([
                    { stage: rowHTML("Write Profile", [{ t: "Primary commits new avatar at LSN = 920", c: "is-done" }]), note: "Step 1: User uploads new avatar; Primary commits `LSN 920`." },
                    { stage: rowHTML("Immediate GET", [{ t: "Round-robin sends user to rep_1 (replay_lsn = 890)", c: "is-out" }]), note: "Step 2: Load balancer ignores replication lag." },
                    { stage: rowHTML("Stale Response", [{ t: "rep_1 serves OLD avatar from LSN 890!", c: "is-out" }]), note: "Step 3: User thinks their upload failed and re-submits repeatedly." },
                    { stage: rowHTML("Violation", [{ t: "Read-Your-Writes broken on 50% of refreshes", c: "is-out" }]), note: "<b>Conclusion.</b> Blind round-robin over async replicas exposes replication lag directly to end users." },
                ]);
            }
            return framesFrom([
                { stage: rowHTML("Session Cookie", [{ t: "last_write_lsn = 920 stamped on write response", c: "is-act" }]), note: "Step 1: HTTP response records the user's latest commit `LSN = 920`." },
                { stage: panesHTML([{ title: "rep_1 (LSN 890)", items: [{ text: "890 < 920 -> Ineligible", cls: "is-out" }] }, { title: "rep_2 (LSN 925)", items: [{ text: "925 >= 920 -> Eligible!", cls: "is-done" }] }]), note: "Step 2: Router checks cached replica heartbeats and selects `rep_2`." },
                { stage: rowHTML("Extreme Lag Case (LSN 950)", [{ t: "Neither 890 nor 925 >= 950 -> Routes safely to 'primary'!", c: "is-done" }]), note: "Step 3: If all replicas lag a brand-new write, router falls back cleanly to `primary`." },
                { stage: rowHTML("Result", [{ t: "100% Read-Your-Writes consistency while still offloading 95%+ reads to replicas", c: "is-done" }]), note: "<b>Conclusion.</b> `LSN`-gated routing gives primary-grade causal consistency at replica scale." },
            ]);
        },
    };

    VIZ["t37-dynamo-quorum-overlap"] = {
        title: "Leaderless Quorum Math (N = 3, W = 2, R = 2 => W + R > N) & Read Repair",
        legend: [["lg-done", "v4='paid' overlap"], ["lg-cmp", "stale v3 -> Read Repair"], ["lg-act", "quorum coordinator"]],
        build() {
            return framesFrom([
                { stage: cellsHTML(["Node 1: v4='paid' (ACK)", "Node 2: v3='pending' (Missed!)", "Node 3: v4='paid' (ACK)"], { 0: "is-done", 1: "is-cmp", 2: "is-done" }), note: "Step 1 (Write `W = 2`): Write `v4 = 'paid'` succeeds on `Node 1` and `Node 3`; `Node 2` missed the packet and still holds `v3`." },
                { stage: cellsHTML(["Node 1: v4='paid' (READ)", "Node 2: v3='pending' (READ)", "Node 3: (not polled)"], { 0: "is-active", 1: "is-active", 2: "is-dim" }), note: "Step 2 (Read `R = 2`): Reader polls `Node 1` and `Node 2`. Because `W + R = 4 > 3`, at least 1 polled node (`Node 1`) MUST have `v4`!" },
                { stage: panesHTML([{ title: "Client Response", items: [{ text: "max(v4, v3) -> returns 'paid'!", cls: "is-done" }] }, { title: "Async Read Repair", items: [{ text: "Coordinator pushes v4='paid' -> Node 2", cls: "is-act" }] }]), note: "Step 3: Coordinator returns `'paid'` immediately and repairs stale `Node 2` in the background." },
                { stage: cellsHTML(["Node 1: v4='paid'", "Node 2: v4='paid' (Repaired!)", "Node 3: v4='paid'"], { 0: "is-done", 1: "is-done", 2: "is-done" }), note: "<b>Conclusion.</b> `W + R > N` guarantees read/write replica overlap while Read Repair and Merkle trees heal divergent replicas." },
            ]);
        },
    };

    VIZ["q37-quorum-read-repair"] = {
        title: "N = 3 Quorum Tuning: Weak (W=1, R=1) vs Strict Quorum (W=2, R=2)",
        legend: [["lg-out", "stale 'pending'"], ["lg-done", "fresh 'paid' + repair ['n2']"]],
        options: [
            { value: "strict", label: "Optimal: W = 2, R = 2 (W + R = 4 > 3 Overlap)" },
            { value: "weak", label: "Baseline: W = 1, R = 1 (W + R = 2 <= 3 Stale Read)" },
        ],
        build(opt = "strict") {
            if (opt === "weak") {
                return framesFrom([
                    { stage: cellsHTML(["n1: v4='paid'", "n2: v3='pending'", "n3: v3='pending'"], { 0: "is-done", 1: "is-cmp", 2: "is-cmp" }), note: "Step 1: `W = 1` returns success after writing `v4` only to `n1`." },
                    { stage: cellsHTML(["n1: v4", "n2: v3 (POLLED R=1)", "n3: v3"], { 1: "is-active" }), note: "Step 2: `R = 1` polls only `n2`." },
                    { stage: rowHTML("Stale Return", [{ t: "strict=False -> returns stale 'pending' (v3)!", c: "is-out" }]), note: "Step 3: Zero overlap between `{n1}` and `{n2}`." },
                    { stage: rowHTML("Loss Risk", [{ t: "If n1 reboots/fails before background gossip, v4 is lost!", c: "is-out" }]), note: "<b>Conclusion.</b> `W + R <= N` trades consistency and single-node durability for lowest local latency." },
                ]);
            }
            return framesFrom([
                { stage: cellsHTML(["n1: v4='paid'", "n2: v3='pending'", "n3: v4='paid'"], { 0: "is-done", 1: "is-cmp", 2: "is-done" }), note: "Step 1: `W = 2` persists `v4` across `{n1, n3}`." },
                { stage: panesHTML([{ title: "R = 2 Responses", items: ["('n1', ver=4, 'paid')", "('n2', ver=3, 'pending')"] }]), note: "Step 2: `R = 2` polls `{n1, n2}` — guaranteed intersection `{n1}`!" },
                { stage: rowHTML("Resolve & Diff", [{ t: "max_ver = 4 ('paid'); stale_nodes = ['n2'] (3 < 4)", c: "is-act" }]), note: "Step 3: Coordinator identifies `n2` as behind `ver 4`." },
                { stage: rowHTML("Outcome", [{ t: "(True, 'paid', ['n2']) -> client gets 'paid', n2 gets repaired!", c: "is-done" }]), note: "<b>Conclusion.</b> `W = 2, R = 2` on `N = 3` tolerates 1 node outage while guaranteeing latest-write visibility." },
            ]);
        },
    };

    VIZ["t38-version-vectors-and-crdts"] = {
        title: "Version Vector Causality Detection & Idempotent PN-Counter CRDT Merge",
        legend: [["lg-act", "comparing vectors"], ["lg-cmp", "concurrent sibling conflict"], ["lg-done", "converged CRDT"]],
        build() {
            return framesFrom([
                { stage: tableHTML(["Pair", "Vector 1", "Vector 2", "Relationship"], [["Causal Edit", "{A:1, B:1}", "{A:1, B:2}", "V1 < V2 (Safe Overwrite!)"]], { 0: "is-done" }), note: "Step 1: `{A:1, B:1} <= {A:1, B:2}` component-wise -> Replica B saw V1 before editing; V2 overwrites V1 cleanly." },
                { stage: tableHTML(["Pair", "Vector 1", "Vector 2", "Relationship"], [["Concurrent!", "{A:2, B:1}", "{A:1, B:2}", "V1 || V2 (A> on A, B> on B!)"]], { 0: "is-cmp" }), note: "Step 2: Neither vector dominates (`2 > 1` on A, `1 < 2` on B) -> **true concurrent conflict** detected without relying on NTP clocks!" },
                { stage: panesHTML([{ title: "Replica 1 PN-Counter", items: ["P = {A:10, B:3}", "N = {A:2, B:0}"] }, { title: "Replica 2 PN-Counter", items: ["P = {A:8, B:7}", "N = {A:2, B:1}"] }]), note: "Step 3: Merge concurrent state-based `PN-Counter` replicas via element-wise `max()`." },
                { stage: rowHTML("Converged Semilattice", [{ t: "P={A:10, B:7}, N={A:2, B:1} -> (10+7) - (2+1) = 14 (Idempotent on retries!)", c: "is-done" }]), note: "<b>Conclusion.</b> Version Vectors separate causal updates from concurrent conflicts, and CRDT semilattices merge conflicts deterministically." },
            ]);
        },
    };

    VIZ["q38-version-vector-compare"] = {
        title: "Conflict Detection Under +50 ms Clock Skew: Wall-Clock LWW vs Version Vectors",
        legend: [["lg-out", "causal write dropped!"], ["lg-done", "accurate causal/concurrent order"]],
        options: [
            { value: "vv", label: "Optimal: Logical Per-Replica Version Vectors" },
            { value: "lww", label: "Baseline: Wall-Clock Timestamp Last-Write-Wins" },
        ],
        build(opt = "vv") {
            if (opt === "lww") {
                return framesFrom([
                    { stage: rowHTML("Write 1 on Node A", [{ t: "A's NTP clock is +50ms fast -> stamps t = 1050 ('draft_1')", c: "is-act" }]), note: "Step 1: User saves `'draft_1'` on skewed Node A (`t = 1050`)." },
                    { stage: rowHTML("Write 2 on Node B (10ms Later!)", [{ t: "User reads 'draft_1', edits to 'final_2' on Node B (true clock t = 1010)", c: "is-act" }]), note: "Step 2: User's causal follow-up hits truthful Node B (`t = 1010`)." },
                    { stage: rowHTML("LWW Comparison", [{ t: "max(1050, 1010) == 1050 -> Node A's old 'draft_1' WINS!", c: "is-out" }]), note: "Step 3: `'final_2'` is silently discarded because `1010 < 1050`!" },
                    { stage: rowHTML("Silent Data Loss", [{ t: "Committed user edit vanished with zero error!", c: "is-out" }]), note: "<b>Conclusion.</b> Wall-clock `LWW` cannot preserve causality across physical servers with NTP drift." },
                ]);
            }
            return framesFrom([
                { stage: rowHTML("Write 1 on Node A", [{ t: "Context {} -> increments A -> V1 = {A: 1, B: 0} ('draft_1')", c: "is-act" }]), note: "Step 1: Node A stamps logical vector `{A: 1}`." },
                { stage: rowHTML("Write 2 on Node B (Carrying V1)", [{ t: "Client passes V1={A:1} -> B increments B -> V2 = {A: 1, B: 1} ('final_2')", c: "is-act" }]), note: "Step 2: Node B increments its own slot on top of the observed `{A: 1}` context." },
                { stage: rowHTML("Compare V1 vs V2", [{ t: "{A:1, B:0} <= {A:1, B:1} -> 'v1_before_v2' regardless of wall clocks!", c: "is-done" }]), note: "Step 3: Component-wise comparison proves V2 causally followed V1." },
                { stage: rowHTML("Preserved", [{ t: "'final_2' cleanly supersedes 'draft_1' (and concurrent edits flag 'concurrent_conflict')", c: "is-done" }]), note: "<b>Conclusion.</b> Logical Version Vectors capture exact causal history immune to NTP clock skew." },
            ]);
        },
    };

    VIZ["t39-consistent-hashing-ring"] = {
        title: "Scaling 4 -> 5 Shards: Modulo hash(k) % N (80% Churn) vs Consistent Hashing Ring (21.6%)",
        legend: [["lg-out", "80.0% keys moved"], ["lg-done", "21.6% keys moved (~1/5 optimum)"]],
        build() {
            return framesFrom([
                { stage: cellsHTML(["Token n0#0", "Token n2#7", "Token n1#3", "Token n3#9"], { 0: "is-done", 1: "is-done", 2: "is-done", 3: "is-done" }), note: "Step 1: 4 nodes place `64` virtual tokens each (`256` points) around the `0 .. 2^32 - 1` hash circle." },
                { stage: cellsHTML(["Token n0#0", "NEW n4#1!", "Token n2#7", "Token n1#3", "NEW n4#2!", "Token n3#9"], { 1: "is-active", 4: "is-active" }), note: "Step 2: Adding `n4` splices `64` new tokens between existing neighbors." },
                { stage: panesHTML([{ title: "Naive hash(k) % 4 -> % 5", items: [{ text: "80.0% of 2,000 keys change shard!", cls: "is-out" }] }, { title: "Consistent Ring (64 vnodes)", items: [{ text: "ONLY 21.6% move (0 keys move between n0..n3!)", cls: "is-done" }] }]), note: "Step 3: Only keys sitting directly counter-clockwise of `n4`'s tokens stream to `n4`; existing nodes stay warm!" },
                { stage: rowHTML("Hot-Key Add-On", [{ t: "For celebrity single keys, append '#0..15' write salt to spread across 16 ring positions!", c: "is-done" }]), note: "<b>Conclusion.</b> Consistent hashing with virtual nodes minimizes rebalancing network churn, while key salting breaks single-key hotspots." },
            ]);
        },
    };

    VIZ["q39-modulo-vs-consistent-hash"] = {
        title: "Shard Rebalance Key Movement (2,000 Keys, 4 -> 5 Nodes): Modulo vs 64-vnode Ring",
        legend: [["lg-out", "1,600 keys moved (80%)"], ["lg-done", "432 keys moved (21.6%)"]],
        options: [
            { value: "ring", label: "Optimal: 64-vnode Consistent Hashing Ring (21.6%)" },
            { value: "mod", label: "Baseline: fnv1a_32(key) % N Modulo Sharding (80.0%)" },
        ],
        build(opt = "ring") {
            if (opt === "mod") {
                return framesFrom([
                    { stage: tableHTML(["hash(k)", "h % 4 (Old)", "h % 5 (New)", "Moved?"], [["12", "0", "2", "YES"], ["13", "1", "3", "YES"], ["14", "2", "4", "YES"], ["15", "3", "0", "YES"], ["20", "0", "0", "no (only 1 in 5 stays!)"]], { 0: "is-act", 1: "is-act", 2: "is-act", 3: "is-act", 4: "is-done" }), note: "Step 1: Changing divisor from `4` to `5` alters the remainder for `4/5` of integers." },
                    { stage: barsHTML([80, 22], { 0: "is-out", 1: "is-dim" }), note: "Step 2: `1,600` of `2,000` keys (`80.0%`) simultaneously invalidate caches and migrate over the network." },
                    { stage: rowHTML("Shuffle Chaos", [{ t: "Keys even shuffle uselessly from n0 -> n2 and n1 -> n3!", c: "is-out" }]), note: "Step 3: Existing nodes pointlessly trade data with each other." },
                    { stage: rowHTML("Verdict", [{ t: "80.0% churn makes live elastic scaling impossible", c: "is-out" }]), note: "<b>Conclusion.</b> Never use raw `hash(key) % physical_node_count` for elastic storage clusters." },
                ]);
            }
            return framesFrom([
                { stage: rowHTML("Build 4-Node Ring", [{ t: "4 nodes * 64 vnodes = 256 sorted uint32 ring tokens", c: "is-act" }]), note: "Step 1: Binary search `bisect_left` maps each key clockwise to its owning token." },
                { stage: rowHTML("Insert Node n4", [{ t: "Add 64 tokens for n4 -> 320 sorted ring tokens", c: "is-act" }]), note: "Step 2: `n4` claims ~1/5 of each existing node's arcs." },
                { stage: barsHTML([80, 22], { 0: "is-dim", 1: "is-done" }), note: "Step 3: Only `432` of `2,000` keys (`21.6%`) move — exclusively *into* `n4`!" },
                { stage: rowHTML("Verdict", [{ t: "21.6% movement (~20% theoretical lower bound) with uniform vnode load balance", c: "is-done" }]), note: "<b>Conclusion.</b> Virtual-node consistent rings scale shards up or down with minimal data movement." },
            ]);
        },
    };

    VIZ["t40-2pc-vs-outbox-saga"] = {
        title: "Cross-Service Consistency: Blocking 2PC vs LIFO Saga vs Transactional Outbox",
        legend: [["lg-act", "executing / relaying"], ["lg-out", "failed step -> LIFO undo"], ["lg-done", "atomic outbox + dedup"]],
        options: [
            { value: "outbox", label: "Transactional Outbox + Idempotent Consumer" },
            { value: "saga", label: "Saga Orchestrator: LIFO Reverse Compensations" },
        ],
        build(opt = "outbox") {
            if (opt === "saga") {
                return framesFrom([
                    { stage: pipelineSVG(["1. reserve_stock", "2. charge_card", "3. ship_label"], { 0: "n-done", 1: "n-done", 2: "n-out" }, { 0: "OK", 1: "OK", 2: "FAIL!" }), note: "Step 1: Local commits 1 and 2 succeed, then step 3 (`ship_label`) fails!" },
                    { stage: pipelineSVG(["1. reserve_stock", "2. undo:refund_card", "3. failed"], { 0: "n-done", 1: "n-act", 2: "n-out" }, { 1: "Compensate #2" }), note: "Step 2: Orchestrator pops compensation stack in **reverse LIFO order**: runs `refund_card` first!" },
                    { stage: pipelineSVG(["1. undo:release_stock", "2. refunded", "3. failed"], { 0: "n-act", 1: "n-done", 2: "n-out" }, { 0: "Compensate #1" }), note: "Step 3: Runs `release_stock` second." },
                    { stage: rowHTML("Clean Semantic Abort", [{ t: "Card refunded & stock released without holding 2PC cross-service row locks!", c: "is-done" }]), note: "<b>Conclusion.</b> Sagas replace blocking cross-service `2PC` locks with fast local commits and idempotent reverse compensations." },
                ]);
            }
            return framesFrom([
                { stage: panesHTML([{ title: "Single Local ACID Transaction", items: [{ text: "INSERT INTO orders (501, 4900)", cls: "is-done" }, { text: "INSERT INTO outbox ('evt_501')", cls: "is-done" }] }]), note: "Step 1: Business row AND outbox event commit atomically in **one** local DB transaction (zero dual-write gap!)." },
                { stage: rowHTML("CDC / Outbox Relay", [{ t: "Tails WAL/outbox -> publishes 'evt_501' to Kafka (at-least-once)", c: "is-act" }]), note: "Step 2: Debezium CDC or polling relay forwards `'evt_501'` and retries safely until Kafka acks." },
                { stage: rowHTML("Consumer Delivery #1", [{ t: "INSERT INTO consumer_seen('evt_501') ON CONFLICT DO NOTHING -> rowcount=1 -> Process!", c: "is-done" }]), note: "Step 3: Consumer records `'evt_501'` inside its own transaction and ships the order." },
                { stage: rowHTML("Consumer Retry #2", [{ t: "ON CONFLICT DO NOTHING -> rowcount=0 -> 'duplicate_ignored'!", c: "is-done" }]), note: "<b>Conclusion.</b> Atomic local Outbox + consumer `event_id` deduplication guarantees zero lost events and zero double-execution." },
            ]);
        },
    };

    VIZ["q40-saga-compensation"] = {
        title: "Step-3 Failure Recovery: Uncompensated RPCs vs LIFO Compensating Saga",
        legend: [["lg-out", "leaked charge & stock!"], ["lg-done", "clean LIFO unwind"]],
        options: [
            { value: "lifo", label: "Optimal: LIFO Reverse Compensation Stack" },
            { value: "none", label: "Baseline: Sequential RPCs Without Compensations" },
        ],
        build(opt = "lifo") {
            if (opt === "none") {
                return framesFrom([
                    { stage: rowHTML("Step 1", [{ t: "do:reserve_stock -> committed locally in Inventory DB", c: "is-done" }]), note: "Step 1: Stock reserved." },
                    { stage: rowHTML("Step 2", [{ t: "do:charge_card -> committed in Billing DB ($49 charged!)", c: "is-done" }]), note: "Step 2: Customer's credit card charged." },
                    { stage: rowHTML("Step 3", [{ t: "fail:ship_label -> Carrier API 503 Error!", c: "is-out" }]), note: "Step 3: Shipping service throws exception." },
                    { stage: rowHTML("Broken State", [{ t: "Customer billed $49 with 0 shipment & locked inventory!", c: "is-out" }]), note: "<b>Conclusion.</b> Multi-service workflows without compensating actions leak money and inventory on partial failure." },
                ]);
            }
            return framesFrom([
                { stage: rowHTML("Forward Steps 1–2", [{ t: "do:reserve_stock, do:charge_card | stack = [release_stock, refund_card]", c: "is-done" }]), note: "Step 1: Each succeeded step pushes its idempotent undo action onto the compensation stack." },
                { stage: rowHTML("Step 3 Fails", [{ t: "fail:ship_label -> switch to LIFO unwind!", c: "is-out" }]), note: "Step 2: `ship_label` fails before committing." },
                { stage: rowHTML("Unwind #1 (Top of Stack)", [{ t: "undo:refund_card", c: "is-act" }]), note: "Step 3: Refund customer's card first." },
                { stage: rowHTML("Unwind #2", [{ t: "undo:release_stock -> status = 'aborted_cleanly'!", c: "is-done" }]), note: "<b>Conclusion.</b> Reverse-order idempotent compensations restore global semantic consistency cleanly." },
            ]);
        },
    };

    VIZ["t41-raft-log-and-readindex"] = {
        title: "Raft Consensus: Majority Log Commit, (lastTerm, lastIndex) Vote Safety & ReadIndex",
        legend: [["lg-done", "majority committed / safe"], ["lg-out", "rejected stale candidate / minority leader"]],
        build() {
            return framesFrom([
                { stage: panesHTML([{ title: "Candidate A (Stale Long Log)", items: [{ text: "len=9, lastTerm=2", cls: "is-out" }] }, { title: "Voter B (Committed Term 3)", items: [{ text: "len=6, lastTerm=3", cls: "is-done" }] }]), note: "Step 1 (Election Safety): Candidate A has a LONGER log (`9 > 6`), but older `lastTerm = 2 < 3` -> Voter B **denies vote** so committed Term-3 entry is never wiped!" },
                { stage: cellsHTML(["Leader n4 (Term 4)", "Follower n2 (ACK)", "Follower n3 (ACK)", "n1 (Partitioned)", "n5 (Slow)"], { 0: "is-done", 1: "is-done", 2: "is-done", 3: "is-out" }), note: "Step 2 (Majority Commit): Leader `n4` replicates `(term=4, idx=7)` to `3 / 5` quorum and advances `commitIndex = 7`." },
                { stage: panesHTML([{ title: "Partitioned Old Leader n1", items: [{ text: "ReadIndex heartbeat gets 2/5 acks -> REJECTS READ!", cls: "is-out" }] }, { title: "True Leader n4", items: [{ text: "ReadIndex heartbeat gets 3/5 acks -> SERVES FRESH!", cls: "is-done" }] }]), note: "Step 3 (Linearizable Read): `ReadIndex` confirms majority leadership before serving RAM state, defeating split-brain stale reads!" },
                { stage: rowHTML("Strict Serializability", [{ t: "Multi-Raft consensus + ReadIndex / Bounded Leases = Linearizable & Fault-Tolerant!", c: "is-done" }]), note: "<b>Conclusion.</b> Raft's `(lastTerm, lastIndex)` voting rule and `ReadIndex` heartbeats guarantee both durability and real-time read linearizability." },
            ]);
        },
    };

    VIZ["q41-raft-vote-safety"] = {
        title: "Raft RequestVote Up-to-Dateness: Log-Length Only vs Lexicographic (lastTerm, lastIndex)",
        legend: [["lg-out", "committed data wiped!"], ["lg-done", "Leader Completeness preserved"]],
        options: [
            { value: "raft", label: "Optimal: Lexicographic (candTerm, candIdx) >= (voterTerm, voterIdx)" },
            { value: "len", label: "Baseline: Naive Log-Length Comparison candIdx >= voterIdx" },
        ],
        build(opt = "raft") {
            if (opt === "len") {
                return framesFrom([
                    { stage: panesHTML([{ title: "Cand A", items: ["9 uncommitted entries from dead Term 2"] }, { title: "Voter", items: ["6 entries ending in COMMITTED Term 3"] }]), note: "Step 1: Partitioned ex-leader A accumulated 9 un-replicated entries in Term 2." },
                    { stage: rowHTML("Buggy Check", [{ t: "9 >= 6 -> Voter grants vote to stale Candidate A!", c: "is-out" }]), note: "Step 2: Comparing length ignores that Term 3 superseded Term 2." },
                    { stage: rowHTML("Catastrophic Overwrite", [{ t: "New leader A forces followers to truncate committed Term 3 entry #6!", c: "is-out" }]), note: "Step 3: Majority-acknowledged transaction permanently lost!" },
                    { stage: rowHTML("Broken Safety", [{ t: "Violates Raft Leader Completeness Theorem", c: "is-out" }]), note: "<b>Conclusion.</b> Log length alone never proves a candidate holds latest committed entries." },
                ]);
            }
            return framesFrom([
                { stage: rowHTML("Compare Term First", [{ t: "Cand A (term=2, idx=9) vs Voter (term=3, idx=6): 2 < 3 -> DENY VOTE!", c: "is-done" }]), note: "Step 1: Higher `lastLogTerm` (`3 > 2`) wins immediately regardless of index `9`." },
                { stage: rowHTML("Candidate B Requests Vote", [{ t: "Cand B (term=3, idx=6) vs Voter (term=3, idx=6)", c: "is-act" }]), note: "Step 2: Candidate B from the majority partition has `lastLogTerm == 3`." },
                { stage: rowHTML("Tie-Break by Index", [{ t: "Terms equal (3 == 3) AND 6 >= 6 -> GRANT VOTE!", c: "is-done" }]), note: "Step 3: Candidate B holds every committed entry and wins Term 4 leadership." },
                { stage: rowHTML("Outcome", [{ t: "A -> False, B -> True (100% Leader Completeness)", c: "is-done" }]), note: "<b>Conclusion.</b> Lexicographic `(lastLogTerm, lastLogIndex)` comparison ensures elected leaders always contain all committed entries." },
            ]);
        },
    };

    VIZ["t42-aurora-disaggregation-vs-spanner"] = {
        title: "Cloud-Native Storage Disaggregation ('The Log IS the Database') vs Traditional Block I/O",
        legend: [["lg-out", "33,168 B page amplification"], ["lg-done", "1,200 B WAL-only 4/6 quorum"]],
        build() {
            return framesFrom([
                { stage: panesHTML([{ title: "Traditional Compute + Mirrored EBS", items: [{ text: "200B WAL + 8192B FPW + 8192B Dirty Page x 2 = 33,168 B!", cls: "is-out" }] }]), note: "Step 1: Traditional cloud block volumes ship full 8 KB pages and torn-page FPWs across the network." },
                { stage: panesHTML([{ title: "Stateless SQL Compute (Aurora / Neon)", items: [{ text: "Ships ONLY 200-Byte WAL records (0 FPW, 0 checkpoints!)", cls: "is-act" }] }, { title: "6 Storage Nodes Across 3 AZs", items: ["AZ1: s1, s2", "AZ2: s3, s4", "AZ3: s5, s6"] }]), note: "Step 2: Disaggregated compute strips out background page flushing and streams only compact redo records." },
                { stage: cellsHTML(["AZ1-s1 ACK", "AZ1-s2 ACK", "AZ2-s3 ACK", "AZ2-s4 ACK", "AZ3-s5 (async)", "AZ3-s6 (async)"], { 0: "is-done", 1: "is-done", 2: "is-done", 3: "is-done" }), note: "Step 3: Commits as soon as **4 of 6** storage nodes acknowledge (`1,200 B` total — `27.6x` less network traffic!)." },
                { stage: rowHTML("Cloud Superpowers", [{ t: "Instant <3s crash recovery + 15 zero-copy read replicas + 1-sec CoW DB branching!", c: "is-done" }]), note: "<b>Conclusion.</b> Offloading page materialization to a multi-AZ WAL storage fleet eliminates network page amplification and checkpoint stalls." },
            ]);
        },
    };

    VIZ["q42-log-is-the-database"] = {
        title: "Network Write Traffic for One 200-Byte Update: Mirrored Block EBS vs Disaggregated WAL",
        legend: [["lg-out", "33,168 bytes"], ["lg-done", "1,200 bytes (27.6x less)"]],
        options: [
            { value: "aurora", label: "Optimal: WAL-Only Storage Disaggregation (6 Copies)" },
            { value: "ebs", label: "Baseline: Mirrored Block Volume (WAL + FPW + Dirty Page)" },
        ],
        build(opt = "aurora") {
            if (opt === "ebs") {
                return framesFrom([
                    { stage: rowHTML("1. WAL Write", [{ t: "200 B redo + 8,192 B Full-Page Image (torn-write guard) = 8,392 B", c: "is-out" }]), note: "Step 1: First edit after checkpoint logs an entire 8 KB page image into WAL." },
                    { stage: rowHTML("2. Checkpointer Flush", [{ t: "+ 8,192 B dirty heap page written to data file = 16,584 B", c: "is-out" }]), note: "Step 2: Background checkpointer flushes the 8 KB data page a second time." },
                    { stage: rowHTML("3. Storage Mirroring (2x)", [{ t: "16,584 B * 2 network block mirrors = 33,168 bytes!", c: "is-out" }]), note: "Step 3: Network block volume replicates every block write across storage mirrors." },
                    { stage: barsHTML([33168, 1200], { 0: "is-out", 1: "is-dim" }), note: "<b>Conclusion.</b> Block-level storage amplifies a 200-byte row edit by 165x on the network." },
                ]);
            }
            return framesFrom([
                { stage: rowHTML("1. Compute Node", [{ t: "Mutates page in RAM; emits ONLY 200-byte logical/physiological WAL record", c: "is-act" }]), note: "Step 1: No Full-Page Images or dirty data-page flushes ever leave compute." },
                { stage: rowHTML("2. Fan-Out to 6 AZ Nodes", [{ t: "6 * 200 B = 1,200 bytes total across 3 Availability Zones!", c: "is-done" }]), note: "Step 2: `4 / 6` write quorum tolerates an entire AZ outage + 1 extra disk failure." },
                { stage: rowHTML("3. Smart Storage Materialization", [{ t: "Storage nodes apply WAL onto 8 KB pages locally in background", c: "is-done" }]), note: "Step 3: Cold buffer misses read ready-made 8 KB pages straight from storage." },
                { stage: barsHTML([33168, 1200], { 0: "is-dim", 1: "is-done" }), note: "<b>Conclusion.</b> Shipping redo logs instead of 8 KB blocks cuts network write bandwidth 27.6x while tripling durability copies." },
            ]);
        },
    };

    VIZ["t43-cdc-to-iceberg-lakehouse"] = {
        title: "Log-Based WAL CDC -> Apache Iceberg Lakehouse Atomic Manifests & Time Travel",
        legend: [["lg-act", "WAL CDC stream"], ["lg-done", "immutable ACID snapshot"]],
        build() {
            return framesFrom([
                { stage: pipelineSVG(["OLTP WAL", "Debezium CDC", "Kafka Stream", "Iceberg Parquet", "Catalog CAS"], { 0: "n-act", 1: "n-act" }, { 1: "op: c / u / d" }), note: "Step 1: Debezium decodes logical WAL stream (`create`, `update`, AND hard `delete`) with zero OLTP polling queries." },
                { stage: pipelineSVG(["OLTP WAL", "Debezium CDC", "Kafka Stream", "Iceberg Parquet", "Catalog CAS"], { 0: "n-done", 1: "n-done", 2: "n-done", 3: "n-act" }, { 3: "Immutable S3 files" }), note: "Step 2: Streaming writer batches events into immutable columnar Parquet data + delete-vector files on S3." },
                { stage: pipelineSVG(["OLTP WAL", "Debezium CDC", "Kafka Stream", "Iceberg Parquet", "Catalog CAS"], { 0: "n-done", 1: "n-done", 2: "n-done", 3: "n-done", 4: "n-done" }, { 4: "Snapshot s300!" }), note: "Step 3: One atomic catalog pointer flip publishes `Snapshot s300` without blocking concurrent readers!" },
                { stage: panesHTML([{ title: "Time Travel (AS OF ts=250)", items: [{ text: "Reads Snapshot s200: [p1.parquet, p2.parquet]", cls: "is-done" }] }, { title: "Live Query (ts=300)", items: [{ text: "Reads Snapshot s300: [p3_compacted.parquet]", cls: "is-done" }] }]), note: "<b>Conclusion.</b> Log-based CDC + Iceberg metadata trees bring full ACID isolation, hard-delete fidelity, and time travel to S3 object storage." },
            ]);
        },
    };

    VIZ["q43-cdc-vs-polling"] = {
        title: "Propagating Hard DELETEs to Analytics: updated_at Polling vs Log-Based WAL CDC",
        legend: [["lg-out", "ghost deleted row!"], ["lg-done", "exact mirror {1: 'paid'}"]],
        options: [
            { value: "cdc", label: "Optimal: WAL CDC Stream ('u' + 'd' Events)" },
            { value: "poll", label: "Baseline: SELECT * WHERE updated_at > last_ts" },
        ],
        build(opt = "cdc") {
            if (opt === "poll") {
                return framesFrom([
                    { stage: panesHTML([{ title: "OLTP Table @ ts=10", items: ["1: 'open'", "2: 'cancelled'"] }, { title: "Warehouse Mirror", items: ["1: 'open'", "2: 'cancelled'"] }]), note: "Step 1: Both stores start synced at `ts = 10`." },
                    { stage: panesHTML([{ title: "OLTP Mutations", items: ["UPDATE id=1 -> 'paid' (ts=20)", { text: "DELETE FROM orders WHERE id=2!", cls: "is-out" }] }]), note: "Step 2: Row 1 updates to `'paid'`, and Row 2 is hard-deleted from OLTP." },
                    { stage: rowHTML("Poll Query", [{ t: "SELECT * FROM orders WHERE updated_at > 10 -> returns ONLY [(1, 'paid', 20)]", c: "is-act" }]), note: "Step 3: Deleted Row 2 is gone from the table, so polling never sees it!" },
                    { stage: rowHTML("Corrupted Mirror", [{ t: "{1: 'paid', 2: 'cancelled'} -> Ghost Row 2 lives forever in BI reports!", c: "is-out" }]), note: "<b>Conclusion.</b> Query-based `updated_at` polling is blind to hard `DELETE` statements." },
                ]);
            }
            return framesFrom([
                { stage: panesHTML([{ title: "Warehouse Mirror @ ts=10", items: ["1: 'open'", "2: 'cancelled'"] }, { title: "WAL Logical Slot", items: ["('u', 1, 'paid')", "('d', 2, None)"] }]), note: "Step 1: WAL records both the `UPDATE` on Row 1 and the `DELETE` tombstone on Row 2." },
                { stage: rowHTML("Replay Event 1", [{ t: "op='u', pk=1 -> mirror[1] = 'paid'", c: "is-act" }]), note: "Step 2: Upsert updates Row 1 in the analytical mirror." },
                { stage: rowHTML("Replay Event 2", [{ t: "op='d', pk=2 -> mirror.pop(2)!", c: "is-done" }]), note: "Step 3: Delete event purges Row 2 cleanly." },
                { stage: rowHTML("Exact Mirror", [{ t: "{1: 'paid'} (100% faithful to OLTP primary)", c: "is-done" }]), note: "<b>Conclusion.</b> Log-based CDC captures every state transition and hard deletion in exact commit order." },
            ]);
        },
    };

    /* ======================================================================
       ADVANCED: UNIT 8 — PRODUCTION OPS, SECURITY & PLAYBOOKS (Topics 44–50)
       ====================================================================== */

    VIZ["t44-rls-multi-tenant-shield"] = {
        title: "Row-Level Security (RLS) + SET LOCAL Multi-Tenant Kernel Shield",
        legend: [["lg-act", "transaction context"], ["lg-done", "tenant=42 allowed"], ["lg-out", "tenant=99 blocked at kernel"]],
        build() {
            return framesFrom([
                { stage: rowHTML("1. Auth Middleware", [{ t: "BEGIN; SET LOCAL app.tenant_id = '42';", c: "is-act" }]), note: "Step 1: Middleware binds authenticated `tenant_id = 42` for the duration of this transaction only." },
                { stage: rowHTML("2. Buggy App Query", [{ t: "SELECT id, cents FROM invoices; (Developer forgot WHERE tenant_id = 42!)", c: "is-out" }]), note: "Step 2: New endpoint runs an unscoped `SELECT *` with zero `WHERE` filter!" },
                { stage: tableHTML(["id", "tenant_id", "cents", "RLS Policy Check (tenant_id == 42)"], [["1", "42", "5000", "ALLOW"], ["2", "99", "88000", "BLOCKED BY KERNEL RLS!"], ["3", "42", "1200", "ALLOW"]], { 0: "is-done", 1: "is-act", 2: "is-done" }), note: "Step 3: PostgreSQL `RLS` automatically injects `WHERE tenant_id = current_setting('app.tenant_id')::int` before scanning!" },
                { stage: rowHTML("3. COMMIT Cleanup", [{ t: "Returns [(1, 5000), (3, 1200)] & SET LOCAL auto-clears for PgBouncer reuse!", c: "is-done" }]), note: "<b>Conclusion.</b> Non-owner `NOBYPASSRLS` roles + `FORCE ROW LEVEL SECURITY` + `SET LOCAL` stop cross-tenant leaks even when app code omits `WHERE`." },
            ]);
        },
    };

    VIZ["q44-rls-policy"] = {
        title: "Unscoped SELECT id, cents FROM invoices: Raw Table vs Session-Scoped RLS Policy",
        legend: [["lg-out", "Tenant 99 leaked!"], ["lg-done", "Tenant 42 isolated"]],
        options: [
            { value: "rls", label: "Optimal: Session-Scoped RLS / Security Barrier Policy" },
            { value: "raw", label: "Baseline: App-Only Filtering (1 Bug Leaks All Tenants)" },
        ],
        build(opt = "rls") {
            if (opt === "raw") {
                return framesFrom([
                    { stage: rowHTML("Session", [{ t: "Caller authenticated as Tenant 42", c: "is-act" }]), note: "Step 1: HTTP request belongs to Tenant 42." },
                    { stage: rowHTML("Unscoped SQL", [{ t: "SELECT id, cents FROM invoices_raw;", c: "is-out" }]), note: "Step 2: Endpoint omits `WHERE tenant_id = ?`." },
                    { stage: tableHTML(["id", "tenant_id", "cents"], [["1", "42", "5000"], ["2", "99 (RIVAL TENANT!)", "88000"], ["3", "42", "1200"]], { 1: "is-act" }), note: "Step 3: Database has no row policy and returns rival Tenant 99's `$880` invoice!" },
                    { stage: rowHTML("Breach", [{ t: "Cross-tenant data breach from a single missing WHERE clause", c: "is-out" }]), note: "<b>Conclusion.</b> Relying purely on human discipline across hundreds of queries invites cross-tenant leaks." },
                ]);
            }
            return framesFrom([
                { stage: rowHTML("Tx Context", [{ t: "session_ctx.tenant_id = 42 (SET LOCAL)", c: "is-act" }]), note: "Step 1: Middleware stamps `42` into transaction context." },
                { stage: rowHTML("Policy Rewrite", [{ t: "Engine rewrites query -> WHERE tenant_id = 42", c: "is-act" }]), note: "Step 2: Security policy attaches tenant predicate automatically inside the query rewriter." },
                { stage: tableHTML(["id", "tenant_id", "cents"], [["1", "42", "5000 (Visible)"], ["3", "42", "1200 (Visible)"]], { 0: "is-done", 1: "is-done" }), note: "Step 3: Tenant 99's row `(2, 99, 88000)` is completely invisible." },
                { stage: rowHTML("Result", [{ t: "[(1, 5000), (3, 1200)] — 0 cross-tenant rows leaked!", c: "is-done" }]), note: "<b>Conclusion.</b> Kernel-level Row-Level Security provides defense-in-depth multi-tenant isolation." },
            ]);
        },
    };

    VIZ["t45-lock-queue-and-expand-contract"] = {
        title: "The FIFO Lock-Queue Death Spiral vs SET lock_timeout = '2s' & Online DDL",
        legend: [["lg-out", "6,000 queued API requests!"], ["lg-act", "2s timeout guard"], ["lg-done", "zero-downtime"]],
        build() {
            return framesFrom([
                { stage: pipelineSVG(["12s Report SELECT", "ALTER TABLE (Waiting!)", "500 QPS App SELECTs", "500 QPS App INSERTs"], { 0: "n-act", 1: "n-out", 2: "n-out", 3: "n-out" }, { 0: "ACCESS SHARE", 1: "Wants EXCLUSIVE", 2: "BLOCKED!", 3: "BLOCKED!" }), note: "Step 1 (The Trap): Waiting `ALTER TABLE` blocks EVERY new `SELECT` and `INSERT` arriving behind it in the FIFO lock queue!" },
                { stage: rowHTML("Guard: SET lock_timeout = '2s'", [{ t: "At 2.0s: ALTER TABLE aborts itself -> 100% of queued API traffic flows immediately!", c: "is-act" }]), note: "Step 2: `lock_timeout = '2s'` aborts the DDL attempt before app pools exhaust, retrying safely 5 seconds later." },
                { stage: panesHTML([{ title: "Safe Index Build", items: [{ text: "CREATE INDEX CONCURRENTLY (0 write blocks)", cls: "is-done" }] }, { title: "Safe Constraint Add", items: [{ text: "ADD ... NOT VALID (1ms) -> VALIDATE online", cls: "is-done" }] }]), note: "Step 3: Online DDL idioms avoid long `ACCESS EXCLUSIVE` scans altogether." },
                { stage: rowHTML("Expand -> Backfill -> Contract", [{ t: "Keyset-chunked backfills (id > last_id LIMIT 5000) keep replication & autovacuum green", c: "is-done" }]), note: "<b>Conclusion.</b> Every production migration must set `lock_timeout`, use `CONCURRENTLY` / `NOT VALID`, and backfill in bounded keyset chunks." },
            ]);
        },
    };

    VIZ["q45-ddl-lock-queue"] = {
        title: "ALTER TABLE Behind a 12s Report (500 QPS): No Timeout vs lock_timeout = 2s",
        legend: [["lg-out", "6,000 requests stalled"], ["lg-done", "fail-fast retry"]],
        options: [
            { value: "guarded", label: "Optimal: SET lock_timeout = '2s' + Retry Loop" },
            { value: "unbounded", label: "Baseline: Unbounded ALTER TABLE Wait" },
        ],
        build(opt = "guarded") {
            if (opt === "unbounded") {
                return framesFrom([
                    { stage: rowHTML("t = 0s", [{ t: "Analyst query holds ACCESS SHARE on orders for 12s", c: "is-act" }]), note: "Step 1: Long read query is completely harmless on its own." },
                    { stage: rowHTML("t = 1s", [{ t: "Deploy runs ALTER TABLE (no lock_timeout) -> enters FIFO wait queue", c: "is-out" }]), note: "Step 2: `ACCESS EXCLUSIVE` request blocks behind the analyst query." },
                    { stage: rowHTML("t = 1s..12s", [{ t: "500 QPS * 12s = 6,000 live customer SELECT/INSERTs freeze behind ALTER TABLE!", c: "is-out" }]), note: "Step 3: Entire production API flatlines with connection-pool timeouts!" },
                    { stage: rowHTML("Outage", [{ t: "(6000, 'OUTAGE_QUEUED')", c: "is-out" }]), note: "<b>Conclusion.</b> An unguarded 1-line `ALTER TABLE` turns one slow `SELECT` into a total site outage." },
                ]);
            }
            return framesFrom([
                { stage: rowHTML("t = 0s", [{ t: "Migration session runs SET lock_timeout = '2s'; ALTER TABLE ...", c: "is-act" }]), note: "Step 1: Migration caps its maximum queue wait to 2 seconds." },
                { stage: rowHTML("t = 2.0s", [{ t: "Lock not acquired -> DDL aborts ('lock timeout') & steps out of queue!", c: "is-done" }]), note: "Step 2: Waiting requests immediately bypass the cancelled DDL with zero outage." },
                { stage: rowHTML("t = 13s (Retry #2)", [{ t: "12s report finished -> ALTER TABLE acquires lock & finishes in 1 ms!", c: "is-done" }]), note: "Step 3: Retry loop lands in a clean gap and completes metadata update instantaneously." },
                { stage: rowHTML("Zero Outage", [{ t: "(0, 'ABORTED_DDL_SAFELY_FOR_RETRY')", c: "is-done" }]), note: "<b>Conclusion.</b> `SET lock_timeout = '2s'` is mandatory insurance on every production DDL deploy." },
            ]);
        },
    };

    VIZ["t46-pgbouncer-and-ha-failover"] = {
        title: "PgBouncer Transaction Multiplexing (2,000 -> 50 Conns) & Patroni + etcd HA Lease",
        legend: [["lg-act", "active 2ms DB tx"], ["lg-done", "healthy multiplexed / fenced HA"]],
        build() {
            return framesFrom([
                { stage: panesHTML([{ title: "2,000 App Pods (100ms HTTP Req)", items: ["98ms app/network idle", { text: "2ms SQL BEGIN..COMMIT", cls: "is-act" }] }, { title: "PgBouncer (pool_mode = transaction)", items: [{ text: "Multiplexes onto ONLY 50 Postgres backends!", cls: "is-done" }] }]), note: "Step 1: Transaction pooling lends a Postgres process only during `BEGIN..COMMIT` (`40x` fewer backend processes!)." },
                { stage: rowHTML("SET LOCAL Discipline", [{ t: "SET LOCAL resets at COMMIT so recycled connections never leak tenant state", c: "is-done" }]), note: "Step 2: Transaction-scoped GUCs keep pooled multiplexing 100% isolated." },
                { stage: pipelineSVG(["Primary (Patroni)", "3-Node etcd Raft", "Demote Watchdog", "Promote Standby 1"], { 0: "n-done", 1: "n-act", 2: "n-act", 3: "n-done" }, { 1: "30s TTL lease", 2: "Fences old primary", 3: "0 data loss!" }), note: "Step 3: If Primary loses `etcd` quorum, local watchdog demotes it *before* TTL expiry, then `etcd` promotes the caught-up semi-sync Standby." },
                { stage: rowHTML("Result", [{ t: "5,000+ client scalability + sub-30s split-brain-free HA + S3 PITR backup", c: "is-done" }]), note: "<b>Conclusion.</b> PgBouncer transaction pooling, Patroni Raft leases, and WAL-G PITR form the canonical production Postgres stack." },
            ]);
        },
    };

    VIZ["q46-pgbouncer-multiplex"] = {
        title: "2,000 App Clients (2 ms DB / 100 ms HTTP): Session Mode vs Transaction Mode",
        legend: [["lg-out", "2,000 backends (OOM)"], ["lg-done", "50 backends (optimal)"]],
        options: [
            { value: "tx", label: "Optimal: PgBouncer Transaction Pooling (50 Backends)" },
            { value: "sess", label: "Baseline: Session Pooling (2,000 Backends)" },
        ],
        build(opt = "tx") {
            if (opt === "sess") {
                return framesFrom([
                    { stage: rowHTML("1:1 Pinning", [{ t: "2,000 open client sockets hold 2,000 dedicated Postgres processes", c: "is-out" }]), note: "Step 1: Every idle app worker pins a `~7.5 MB` backend process." },
                    { stage: rowHTML("Idle Waste", [{ t: "98% of the time (98ms / 100ms), backends sit completely idle!", c: "is-out" }]), note: "Step 2: `15 GB` of RAM wasted on idle sockets." },
                    { stage: barsHTML([2000, 50], { 0: "is-out", 1: "is-dim" }), note: "Step 3: OS scheduler and shared-memory spinlocks thrash across 2,000 processes." },
                    { stage: rowHTML("Meltdown", [{ t: "FATAL: too many clients already / OOM killer", c: "is-out" }]), note: "<b>Conclusion.</b> Session-level pinning cannot scale across hundreds of microservice or serverless instances." },
                ]);
            }
            return framesFrom([
                { stage: rowHTML("Duty Cycle", [{ t: "2.0 ms DB work / 100.0 ms total request = 0.02 (2% active duty cycle)", c: "is-act" }]), note: "Step 1: Average concurrent active transactions = `2,000 * 0.02 = 40`." },
                { stage: rowHTML("Add 1.25x Headroom", [{ t: "ceil(40 * 1.25) = 50 Postgres server connections!", c: "is-done" }]), note: "Step 2: 50 warm backends fit right inside a 24-core primary's peak cache window." },
                { stage: barsHTML([2000, 50], { 0: "is-dim", 1: "is-done" }), note: "Step 3: 40x reduction in backend memory and lock-table contention." },
                { stage: rowHTML("Result", [{ t: "50 server connections smoothly power 2,000+ concurrent clients!", c: "is-done" }]), note: "<b>Conclusion.</b> Transaction multiplexing decouples client socket count from database CPU core count." },
            ]);
        },
    };

    VIZ["t47-incident-lock-tree-triage"] = {
        title: "3 AM Production Incident Triage: Lock-Tree Root Blocker & pg_stat_statements Total Load",
        legend: [["lg-out", "root idle-in-tx blocker"], ["lg-act", "diagnosing"], ["lg-done", "cluster recovered"]],
        build() {
            return framesFrom([
                { stage: pipelineSVG(["PID 203 (Wait)", "PID 201 (Wait)", "PID 105 (Wait)", "PID 88 (IDLE IN TX!)"], { 0: "n-idle", 1: "n-idle", 2: "n-idle", 3: "n-out" }, { 3: "Holders - Waiters!" }), note: "Check 1 (Locks): Never reboot cold! Walk `pg_blocking_pids` (`Holders - Waiters`) to root `PID 88` (`idle in transaction` for 9m) and `pg_terminate_backend(88)`!" },
                { stage: tableHTML(["Query", "calls/min", "mean_ms", "total_ms/min (Rank #1!)"], [["check_session", "25,000", "8 ms", "200,000 ms/min (96% CPU!)"], ["list_orders", "400", "15 ms", "6,000 ms/min"], ["nightly_export", "1", "1,500 ms", "1,500 ms/min"]], { 0: "is-act" }), note: "Check 2 (CPU): Rank `pg_stat_statements` by **`total_exec_time DESC`** — `25,000 * 8 ms` burns 133x more CPU than the `1,500 ms` export!" },
                { stage: rowHTML("Checks 3–6", [{ t: "CREATE INDEX CONCURRENTLY + autovacuum scale_factor=0.005 + XID age + slot WAL lag", c: "is-act" }]), note: "Checks 3–6: Index `check_session` online, verify `XID` age < 500M, and inspect inactive replication slots." },
                { stage: rowHTML("Recovered Live", [{ t: "CPU drops 99% -> 12%, lock queue = 0, RAM Buffer Pool stays 99.8% warm!", c: "is-done" }]), note: "<b>Conclusion.</b> Surgical root-blocker termination and cumulative `pg_stat_statements` indexing resolve 95% of outages live without cold restarts." },
            ]);
        },
    };

    VIZ["q47-root-blocker-finder"] = {
        title: "Lock Dependency Tree [(201->105), (202->105), (203->201), (105->88)]: Leaf Kill vs Root Kill",
        legend: [["lg-out", "jam persists!"], ["lg-done", "1 kill drains entire tree"]],
        options: [
            { value: "root", label: "Optimal: Holders - Waiters -> Terminate Root PID [88]" },
            { value: "leaf", label: "Baseline: Kill Timed-Out Leaf Waiters [202, 203]" },
        ],
        build(opt = "root") {
            if (opt === "leaf") {
                return framesFrom([
                    { stage: cellsHTML(["203->201", "202->105", "201->105", "105->88 (ROOT)"], { 0: "is-out", 1: "is-out", 3: "is-active" }), note: "Step 1: On-call engineer kills timed-out leaf queries `203` and `202`." },
                    { stage: cellsHTML(["201->105 (Still blocked!)", "105->88 (Still idle in tx!)"], { 0: "is-out", 1: "is-out" }), note: "Step 2: `PID 88` still holds the root row lock!" },
                    { stage: cellsHTML(["New 204->201", "New 205->201", "201->105", "105->88"], { 0: "is-out", 1: "is-out", 2: "is-out", 3: "is-out" }), note: "Step 3: Fresh traffic immediately piles right back behind `201 -> 105 -> 88`." },
                    { stage: rowHTML("Failure", [{ t: "Customers see 500 errors while the outage continues unabated", c: "is-out" }]), note: "<b>Conclusion.</b> Killing downstream lock victims never clears the upstream holder." },
                ]);
            }
            return framesFrom([
                { stage: panesHTML([{ title: "Holders Set", items: ["88", "105", "201"] }, { title: "Waiters Set", items: ["105", "201", "202", "203"] }]), note: "Step 1: Extract all lock `holders` and all blocked `waiters` from `pg_blocking_pids`." },
                { stage: rowHTML("Set Difference", [{ t: "Holders {88, 105, 201} - Waiters {105, 201, 202, 203} = [88]!", c: "is-act" }]), note: "Step 2: `PID 88` holds locks while waiting on nobody — it is the sole root blocker!" },
                { stage: rowHTML("Surgical Action", [{ t: "SELECT pg_terminate_backend(88);", c: "is-done" }]), note: "Step 3: Aborting `PID 88` unblocks `105`, which finishes in 1 ms and unblocks `201, 202, 203` in a cascade!" },
                { stage: rowHTML("Drained", [{ t: "All 4 waiting customer transactions succeed in <10 ms!", c: "is-done" }]), note: "<b>Conclusion.</b> `Holders - Waiters` isolates root blockers in `O(E)` across arbitrarily deep lock trees." },
            ]);
        },
    };

    VIZ["t49-architecture-decision-flow"] = {
        title: "The 5-Rung Production Database Scaling & Architecture Playbook",
        legend: [["lg-act", "current bottleneck"], ["lg-done", "earned architecture rung"]],
        build() {
            const rungs = ["1. SQL + ESR Idx", "2. Pool + Keyset", "3. Cache/S3/Replica", "4. Partition/OLAP", "5. Shards/DistSQL"];
            return framesFrom([
                { stage: pipelineSVG(rungs, { 0: "n-done", 1: "n-act" }, { 0: "100x, $0", 1: "PgBouncer + Short Tx" }), note: "Rungs 1–2: Fix SARGability, composite/covering indexes, extended stats, keyset cursors, short transactions, and PgBouncer `transaction` pooling first!" },
                { stage: pipelineSVG(rungs, { 0: "n-done", 1: "n-done", 2: "n-act" }, { 2: "DEL Cache + S3 + LSN RO" }), note: "Rung 3: Offload `>100 KB` blobs to S3, add jittered-TTL Redis cache-aside (`DEL` on write), and route causal `min_lsn` reads to async replicas." },
                { stage: pipelineSVG(rungs, { 0: "n-done", 1: "n-done", 2: "n-done", 3: "n-act" }, { 3: "WAL CDC -> Columnar" }), note: "Rung 4: Partition multi-TB tables locally by range (`BRIN` + instant `DROP` retention) and stream WAL `CDC` to a columnar warehouse/Iceberg lakehouse." },
                { stage: pipelineSVG(rungs, { 0: "n-done", 1: "n-done", 2: "n-done", 3: "n-done", 4: "n-done" }, { 4: "Tenant Shard / Raft" }), note: "<b>Conclusion.</b> Climb to horizontal sharding or multi-region Distributed SQL only after exhausting single-primary indexing, pooling, caching, and partitioning." },
            ]);
        },
    };
});
