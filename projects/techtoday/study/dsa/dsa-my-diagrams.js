/* ==========================================================================
   TechToday - DSA My Course Whiteboard SVG Diagrams (82 Static Diagrams)
   Hydrates <div class="cs-diagram" data-cs-diagram="..."></div> elements
   using the exact same visual language as the Recursion course diagrams.
   ========================================================================== */

(() => {
    const F = 'font-family="ui-monospace,SFMono-Regular,Consolas,monospace"';
    const C = {
        bg: "#0d1116",
        blue: "#8cc8ff",
        blueBg: "rgba(140,200,255,0.12)",
        blueSoft: "rgba(140,200,255,0.08)",
        amber: "#e0af68",
        amberBg: "rgba(224,175,104,0.12)",
        amberSoft: "rgba(224,175,104,0.08)",
        green: "#73c991",
        greenBg: "rgba(115,201,145,0.14)",
        greenSoft: "rgba(115,201,145,0.08)",
        purple: "#c586c0",
        purpleBg: "rgba(197,134,192,0.12)",
        purpleSoft: "rgba(197,134,192,0.08)",
        red: "#f7768e",
        redBg: "rgba(247,118,142,0.12)",
        redSoft: "rgba(247,118,142,0.08)",
        slate: "#8ea0b5",
        muted: "#94a0ad",
        text: "#f3f8fc",
        sub: "#dce4ec",
    };

    const esc = (s) =>
        String(s)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;");

    let svgUid = 0;
    const svgWrap = (W, H, inner) => {
        const uid = "dm" + (++svgUid);
        const scoped = inner
            .replace(/id="arr-/g, `id="${uid}-arr-`)
            .replace(/url\(#arr-/g, `url(#${uid}-arr-`);
        return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg" role="img">${scoped}</svg>`;
    };

    const defsArrows = () => `
        <defs>
            <marker id="arr-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="${C.blue}"/></marker>
            <marker id="arr-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="${C.green}"/></marker>
            <marker id="arr-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="${C.amber}"/></marker>
            <marker id="arr-purple" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="${C.purple}"/></marker>
            <marker id="arr-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="${C.red}"/></marker>
            <marker id="arr-slate" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="${C.slate}"/></marker>
        </defs>`;

    const box = (x, y, w, h, stroke, fill, rx = 8, sw = 1.6, extra = "") =>
        `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" ${extra}/>`;

    const txt = (x, y, s, fill = C.text, size = 11, anchor = "middle", weight = "700") =>
        `<text x="${x}" y="${y}" fill="${fill}" ${F} font-size="${size}" font-weight="${weight}" text-anchor="${anchor}">${esc(s)}</text>`;

    const node = (cx, cy, w, h, lbl, sub, stroke, fill, subC) =>
        box(cx - w / 2, cy - h / 2, w, h, stroke, fill, 9, 1.8) +
        (sub
            ? txt(cx, cy - 3, lbl, C.text, 11.2) + txt(cx, cy + 12, sub, subC || stroke, 9.2)
            : txt(cx, cy + 4, lbl, C.text, 11.2));

    const pill = (x, y, w, h, label, stroke, fill, size = 10.5) =>
        box(x, y, w, h, stroke, fill, 7, 1.4) +
        txt(x + w / 2, y + h / 2 + 4, label, stroke, size);

    const panel = (x, y, w, h, title, stroke, fill) =>
        box(x, y, w, h, stroke, fill, 10, 1.6) +
        txt(x + w / 2, y + 21, title, stroke, 10.6) +
        `<line x1="${x + 12}" y1="${y + 30}" x2="${x + w - 12}" y2="${y + 30}" stroke="${stroke}" stroke-opacity="0.35" stroke-width="1"/>`;

    const arrow = (x1, y1, x2, y2, colName = "blue", stroke = C.blue, sw = 1.8, dash = "") =>
        `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${sw}" ${dash ? `stroke-dasharray="${dash}"` : ""} marker-end="url(#arr-${colName})"/>`;

    /* Reusable complete binary tree / heap renderer */
    const heapTreeSVG = (arr, opts = {}) => {
        const W = opts.W || 700;
        const showArr = opts.showArr || false;
        const showIdx = opts.showIdx !== false;
        const hl = opts.hl || {};
        const colDef = opts.stroke || C.blue;
        const bgDef = opts.fill || C.blueBg;
        const topY = showArr ? 96 : 38;
        const n = arr.length;
        const depth = Math.floor(Math.log2(Math.max(1, n))) + 1;
        const dy = opts.dy || 56;
        const H = topY + (depth - 1) * dy + (opts.footer ? 66 : 36);
        let s = "";

        if (showArr) {
            const cw = Math.min(62, Math.floor((W - 40) / n));
            const ox = (W - cw * n) / 2;
            arr.forEach((v, i) => {
                const st = hl[i] ? hl[i].st : colDef;
                const bg = hl[i] ? hl[i].bg : C.bg;
                s += box(ox + i * cw + 2, 14, cw - 4, 30, st, bg, 6, 1.5);
                s += txt(ox + i * cw + cw / 2, 33, String(v), C.text, 11.5);
                s += txt(ox + i * cw + cw / 2, 57, String(i), C.muted, 9.2);
            });
        }

        const pos = [];
        const usableW = W - 80;
        for (let i = 0; i < n; i++) {
            const lvl = Math.floor(Math.log2(i + 1));
            const idxInLvl = i - (Math.pow(2, lvl) - 1);
            const slots = Math.pow(2, lvl);
            const x = 40 + ((idxInLvl + 0.5) / slots) * usableW;
            const y = topY + lvl * dy;
            pos.push([x, y]);
        }

        for (let i = 1; i < n; i++) {
            const p = Math.floor((i - 1) / 2);
            const eCol = hl[i] ? hl[i].st : colDef;
            s += `<line x1="${pos[p][0]}" y1="${pos[p][1]}" x2="${pos[i][0]}" y2="${pos[i][1]}" stroke="${eCol}" stroke-width="1.6" opacity="0.8"/>`;
        }
        for (let i = 0; i < n; i++) {
            const [x, y] = pos[i];
            const st = hl[i] ? hl[i].st : colDef;
            const bg = hl[i] ? hl[i].bg : bgDef;
            const lbl = showIdx ? `${arr[i]}` : `${arr[i]}`;
            s += `<circle cx="${x}" cy="${y}" r="18" fill="${C.bg}" stroke="${st}" stroke-width="1.8"/>`;
            s += `<circle cx="${x}" cy="${y}" r="18" fill="${bg}" stroke="none"/>`;
            s += txt(x, y + 4, lbl, C.text, 11.5);
            if (showIdx) s += txt(x + 22, y - 10, `[${i}]`, C.muted, 8.8, "start");
        }
        if (opts.footer) {
            s += pill(18, H - 36, W - 36, 26, opts.footer, opts.footerCol || colDef, opts.footerBg || C.blueSoft, 10.2);
        }
        return svgWrap(W, H, s);
    };

    /* Reusable array-only pill strip */
    const heapArrayStripSVG = (arr, label, st = C.green, bg = C.greenBg) => {
        const W = 700, H = 92;
        let s = "";
        s += txt(W / 2, 20, label, st, 10.8);
        const cw = Math.min(66, Math.floor((W - 40) / arr.length));
        const ox = (W - cw * arr.length) / 2;
        arr.forEach((v, i) => {
            s += box(ox + i * cw + 3, 30, cw - 6, 34, i === 0 ? C.amber : st, i === 0 ? C.amberBg : bg, 7, 1.6);
            s += txt(ox + i * cw + cw / 2, 51, String(v), C.text, 12);
            s += txt(ox + i * cw + cw / 2, 78, `idx ${i}`, C.muted, 9);
        });
        return svgWrap(W, H, s);
    };

    /* Reusable general graph renderer (undirected / directed / weighted) */
    const graphSVG = (W, H, nodes, edges, opts = {}) => {
        const r = opts.r || 19;
        let s = defsArrows();
        edges.forEach((e) => {
            const A = nodes[e.u], B = nodes[e.v];
            const col = e.col || C.blue;
            const colName = e.colName || (col === C.green ? "green" : col === C.amber ? "amber" : col === C.purple ? "purple" : col === C.red ? "red" : "blue");
            const dx = B.x - A.x, dy = B.y - A.y;
            const len = Math.hypot(dx, dy) || 1;
            const ux = dx / len, uy = dy / len;
            const x1 = A.x + ux * (A.r || r), y1 = A.y + uy * (A.r || r);
            const x2 = B.x - ux * ((B.r || r) + (e.dir ? 4 : 0)), y2 = B.y - uy * ((B.r || r) + (e.dir ? 4 : 0));
            const dash = e.dash ? `stroke-dasharray="${e.dash}"` : "";
            const marker = e.dir ? `marker-end="url(#arr-${colName})"` : "";
            if (e.curve) {
                const mx = (x1 + x2) / 2 - uy * e.curve;
                const my = (y1 + y2) / 2 + ux * e.curve;
                s += `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${col}" stroke-width="${e.sw || 1.8}" ${dash} ${marker}/>`;
                if (e.w !== undefined) {
                    const lx = (x1 + 2 * mx + x2) / 4, ly = (y1 + 2 * my + y2) / 4;
                    s += box(lx - 14, ly - 10, 28, 18, col, C.bg, 5, 1.2) + txt(lx, ly + 3, String(e.w), col, 9.8);
                }
            } else {
                s += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${col}" stroke-width="${e.sw || 1.8}" ${dash} ${marker}/>`;
                if (e.w !== undefined) {
                    const lx = (x1 + x2) / 2 + (e.ldx || 0), ly = (y1 + y2) / 2 + (e.ldy || 0);
                    const lw = Math.max(24, String(e.w).length * 7 + 12);
                    s += box(lx - lw / 2, ly - 9, lw, 18, col, C.bg, 5, 1.2) + txt(lx, ly + 3, String(e.w), col, 9.8);
                }
            }
        });
        Object.values(nodes).forEach((n) => {
            const st = n.st || C.blue;
            const bg = n.bg || C.blueBg;
            const nr = n.r || r;
            if (n.pill) {
                const w = n.w || 74, h = n.h || 32;
                s += box(n.x - w / 2, n.y - h / 2, w, h, st, C.bg, 9, 1.8);
                s += box(n.x - w / 2, n.y - h / 2, w, h, "none", bg, 9, 0);
                s += txt(n.x, n.y + 4, n.lbl, C.text, 10.5);
            } else {
                s += `<circle cx="${n.x}" cy="${n.y}" r="${nr}" fill="${C.bg}" stroke="${st}" stroke-width="1.8"/>`;
                s += `<circle cx="${n.x}" cy="${n.y}" r="${nr}" fill="${bg}" stroke="none"/>`;
                s += txt(n.x, n.y + 4, n.lbl, C.text, n.lbl.length > 3 ? 9.5 : 11.5);
            }
            if (n.sub) s += txt(n.x, n.y + nr + 13, n.sub, n.subC || C.amber, 9.2);
        });
        if (opts.footer) {
            s += pill(18, H - 34, W - 36, 26, opts.footer, opts.footerCol || C.blue, opts.footerBg || C.blueSoft, 10.2);
        }
        return svgWrap(W, H, s);
    };

    const DIAGRAMS = {
        /* 1. #3 Subarrays starting at 0 and 1 */
        "dm01-subarray-starts": {
            title: "Subarrays Containing Index 1 — Start Choices × End Choices",
            render() {
                const W = 720, H = 166;
                let s = "";
                const rows = [
                    { y: 16, lbl: "start = 0", st: C.blue, bg: C.blueBg, items: ["[0,1]", "[0,2]", "[0,3]", "[0,4]", "[0,5]"] },
                    { y: 66, lbl: "start = 1", st: C.purple, bg: C.purpleBg, items: ["[1,1]", "[1,2]", "[1,3]", "[1,4]", "[1,5]"] },
                ];
                rows.forEach((r) => {
                    s += box(16, r.y, 114, 36, r.st, r.bg, 8, 1.6) + txt(73, r.y + 22, r.lbl, r.st, 11);
                    r.items.forEach((it, i) => {
                        s += box(146 + i * 112, r.y, 98, 36, r.st, C.bg, 7, 1.4) + txt(195 + i * 112, r.y + 22, it, C.text, 11);
                    });
                });
                s += pill(16, 120, 688, 32, "Total subarrays containing index 1  =  2 start choices × 5 end choices  =  10", C.green, C.greenBg, 11);
                return svgWrap(W, H, s);
            },
        },

        /* 2. #4 General Subarray Contribution Formula */
        "dm02-subarray-contrib": {
            title: "Subarray Contribution Formula — Counting Starts & Ends Around Index i",
            render() {
                const W = 720, H = 224;
                let s = "";
                const cells = ["a₀", "a₁", "a₂", "…", "aᵢ", "aᵢ₊₁", "…", "aₙ₋₁"];
                cells.forEach((c, idx) => {
                    const isI = idx === 4;
                    s += box(28 + idx * 83, 18, 75, 36, isI ? C.amber : C.blue, isI ? C.amberBg : C.bg, 7, isI ? 2 : 1.4);
                    s += txt(65 + idx * 83, 40, c, isI ? C.amber : C.text, 11.5);
                });
                // Start bracket 0..i
                s += `<path d="M 32 62 L 32 74 L 432 74 L 432 62" fill="none" stroke="${C.blue}" stroke-width="1.8"/>`;
                s += pill(28, 82, 408, 28, "start in [0..i]  →  (i - 0 + 1) = (i + 1) choices", C.blue, C.blueSoft, 10.2);
                // End bracket i..n-1
                s += `<path d="M 364 118 L 364 130 L 682 130 L 682 118" fill="none" stroke="${C.purple}" stroke-width="1.8"/>`;
                s += pill(278, 136, 414, 28, "end in [i..n-1]  →  (n - 1 - i + 1) = (n - i) choices", C.purple, C.purpleSoft, 10.2);

                s += pill(28, 178, 322, 32, "Total subarrays = (i + 1) × (n - i)", C.amber, C.amberSoft, 10.5);
                s += pill(366, 178, 326, 32, "Contribution = A[i] × (i + 1) × (n - i)", C.green, C.greenBg, 10.5);
                return svgWrap(W, H, s);
            },
        },

        /* 3. #6 Matrix 8x10 cell (3,4) */
        "dm03-matrix-8x10": {
            title: "8 × 10 Matrix Submatrix Contribution — Cell (3, 4) Marked ★",
            render() {
                const W = 720, H = 280;
                let s = "";
                const cw = 36, ch = 22, ox = 54, oy = 32;
                for (let c = 0; c < 10; c++) s += txt(ox + c * cw + cw / 2, 22, String(c), C.muted, 9.5);
                for (let r = 0; r < 8; r++) {
                    s += txt(ox - 14, oy + r * ch + 15, String(r), C.muted, 9.5);
                    for (let c = 0; c < 10; c++) {
                        const isStar = r === 3 && c === 4;
                        const isTL = r <= 3 && c <= 4 && !isStar;
                        const isBR = r >= 3 && c >= 4 && !isStar;
                        const st = isStar ? C.amber : isTL ? C.blue : isBR ? C.green : C.slate;
                        const bg = isStar ? C.amberBg : isTL ? C.blueBg : isBR ? C.greenBg : "rgba(255,255,255,0.02)";
                        const lbl = isStar ? "★" : isTL ? "TL" : isBR ? "BR" : "·";
                        s += box(ox + c * cw + 1, oy + r * ch + 1, cw - 2, ch - 2, st, bg, 4, isStar ? 1.8 : 1);
                        s += txt(ox + c * cw + cw / 2, oy + r * ch + 15, lbl, isStar ? C.amber : isTL ? C.blue : isBR ? C.green : C.muted, 9.5);
                    }
                }
                s += panel(434, 32, 270, 178, "CORNER COUNTS FOR (3, 4)", C.amber, C.amberSoft);
                s += box(448, 72, 242, 38, C.blue, C.blueBg, 7, 1.4) + txt(569, 95, "TL: rows 0..3 × cols 0..4 = 20", C.text, 10);
                s += box(448, 118, 242, 38, C.green, C.greenBg, 7, 1.4) + txt(569, 141, "BR: rows 3..7 × cols 4..9 = 30", C.text, 10);
                s += box(448, 164, 242, 36, C.amber, C.amberBg, 7, 1.6) + txt(569, 186, "Total = 20 × 30 = 600!", C.amber, 11);
                s += pill(18, 236, 686, 30, "Any valid (TL, BR) pair uniquely defines 1 submatrix containing cell (3, 4)!", C.purple, C.purpleSoft, 10.5);
                return svgWrap(W, H, s);
            },
        },

        /* 4. #7 Matrix 4x5 cell (1,2) */
        "dm04-matrix-4x5": {
            title: "4 × 5 Matrix Example — Submatrices Containing Cell (1, 2)",
            render() {
                const W = 720, H = 208;
                let s = "";
                const cw = 48, ch = 30, ox = 56, oy = 32;
                for (let c = 0; c < 5; c++) s += txt(ox + c * cw + cw / 2, 22, String(c), C.muted, 10);
                for (let r = 0; r < 4; r++) {
                    s += txt(ox - 16, oy + r * ch + 19, String(r), C.muted, 10);
                    for (let c = 0; c < 5; c++) {
                        const isStar = r === 1 && c === 2;
                        const isTL = r <= 1 && c <= 2 && !isStar;
                        const isBR = r >= 1 && c >= 2 && !isStar;
                        const st = isStar ? C.amber : isTL ? C.blue : isBR ? C.green : C.slate;
                        const bg = isStar ? C.amberBg : isTL ? C.blueBg : isBR ? C.greenBg : "rgba(255,255,255,0.02)";
                        const lbl = isStar ? "★" : isTL ? "TL" : isBR ? "BR" : "·";
                        s += box(ox + c * cw + 2, oy + r * ch + 2, cw - 4, ch - 4, st, bg, 5, isStar ? 1.8 : 1.1);
                        s += txt(ox + c * cw + cw / 2, oy + r * ch + 19, lbl, isStar ? C.amber : isTL ? C.blue : isBR ? C.green : C.muted, 10.5);
                    }
                }
                s += panel(328, 20, 376, 170, "CALCULATION FOR CELL (1, 2)", C.green, C.greenSoft);
                s += box(344, 58, 344, 34, C.blue, C.blueBg, 7, 1.4) + txt(516, 79, "TL choices: rows 0..1 × cols 0..2 = 2 × 3 = 6", C.text, 10.2);
                s += box(344, 100, 344, 34, C.green, C.greenBg, 7, 1.4) + txt(516, 121, "BR choices: rows 1..3 × cols 2..4 = 3 × 3 = 9", C.text, 10.2);
                s += pill(344, 144, 344, 34, "Submatrices containing (1, 2) = 6 × 9 = 54!", C.amber, C.amberBg, 11);
                return svgWrap(W, H, s);
            },
        },

        /* 5. #8 General N x M Submatrix Formula */
        "dm05-matrix-general": {
            title: "General N × M Matrix Formula — TL Region (i+1)×(j+1) × BR Region (N-i)×(M-j)",
            render() {
                const W = 720, H = 248;
                let s = "";
                // Schematic matrix
                s += box(22, 30, 300, 148, C.slate, C.bg, 8, 1.4);
                s += box(22, 30, 148, 76, C.blue, C.blueBg, 6, 1.6);
                s += txt(96, 62, "TL Region", C.blue, 11);
                s += txt(96, 80, "(i + 1) × (j + 1)", C.text, 10.5);
                s += box(170, 106, 152, 72, C.green, C.greenBg, 6, 1.6);
                s += txt(246, 136, "BR Region", C.green, 11);
                s += txt(246, 154, "(N - i) × (M - j)", C.text, 10.5);
                s += `<circle cx="170" cy="106" r="10" fill="${C.bg}" stroke="${C.amber}" stroke-width="2"/>`;
                s += txt(170, 110, "★", C.amber, 11);
                s += txt(170, 20, "col j", C.amber, 9.5);
                s += txt(24, 20, "col 0", C.muted, 9.2, "start");
                s += txt(320, 20, "col M-1", C.muted, 9.2, "end");

                // Formula cards
                s += box(342, 24, 362, 46, C.blue, C.blueSoft, 8, 1.5);
                s += txt(356, 44, "Top-Left (r1, c1): r1∈[0..i], c1∈[0..j]", C.blue, 10, "start");
                s += txt(356, 61, "count_TL = (i + 1) × (j + 1)", C.text, 10.5, "start");

                s += box(342, 80, 362, 46, C.green, C.greenSoft, 8, 1.5);
                s += txt(356, 100, "Bottom-Right (r2, c2): r2∈[i..N-1], c2∈[j..M-1]", C.green, 10, "start");
                s += txt(356, 117, "count_BR = (N - i) × (M - j)", C.text, 10.5, "start");

                s += box(342, 136, 362, 44, C.amber, C.amberBg, 8, 1.6);
                s += txt(523, 162, "freq(i,j) = (i+1)(j+1)(N-i)(M-j)", C.amber, 11);

                s += pill(22, 198, 682, 34, "contribution(i, j)  =  freq(i, j) × mat[i][j]   →   Total Sum in O(N × M)!", C.purple, C.purpleSoft, 11);
                return svgWrap(W, H, s);
            },
        },

        /* 6. #14 Decimal place value */
        "dm06-decimal-base10": {
            title: "Base-10 Positional Expansion — 1234 (Decimal)",
            render() {
                const W = 720, H = 186;
                let s = defsArrows();
                const digs = [
                    { d: "1", p: "10³", v: "1000" },
                    { d: "2", p: "10²", v: "200" },
                    { d: "3", p: "10¹", v: "30" },
                    { d: "4", p: "10⁰", v: "4" },
                ];
                digs.forEach((g, i) => {
                    const x = 36 + i * 168;
                    s += box(x, 16, 140, 44, C.blue, C.blueBg, 8, 1.6);
                    s += txt(x + 70, 36, `digit = ${g.d}`, C.text, 11.5);
                    s += txt(x + 70, 52, `× ${g.p}`, C.amber, 10);
                    s += arrow(x + 70, 60, x + 70, 84, "green", C.green, 1.6);
                    s += box(x + 16, 86, 108, 34, C.green, C.greenBg, 7, 1.5);
                    s += txt(x + 70, 107, g.v, C.text, 12);
                    if (i < 3) s += txt(x + 154, 107, "+", C.amber, 15);
                });
                s += pill(36, 138, 648, 32, "1000 + 200 + 30 + 4  =  1234 (decimal)", C.green, C.greenBg, 11.5);
                return svgWrap(W, H, s);
            },
        },

        /* 7. #15 Binary place value */
        "dm07-binary-base2": {
            title: "Base-2 Positional Expansion — 1011 (Binary) → 11 (Decimal)",
            render() {
                const W = 720, H = 186;
                let s = defsArrows();
                const bits = [
                    { d: "1", p: "2³ (8)", v: "8", on: true },
                    { d: "0", p: "2² (4)", v: "0", on: false },
                    { d: "1", p: "2¹ (2)", v: "2", on: true },
                    { d: "1", p: "2⁰ (1)", v: "1", on: true },
                ];
                bits.forEach((g, i) => {
                    const x = 36 + i * 168;
                    s += box(x, 16, 140, 44, g.on ? C.blue : C.slate, g.on ? C.blueBg : C.bg, 8, 1.6);
                    s += txt(x + 70, 36, `bit = ${g.d}`, g.on ? C.text : C.muted, 11.5);
                    s += txt(x + 70, 52, `× ${g.p}`, g.on ? C.amber : C.muted, 10);
                    s += arrow(x + 70, 60, x + 70, 84, g.on ? "green" : "slate", g.on ? C.green : C.slate, 1.6);
                    s += box(x + 16, 86, 108, 34, g.on ? C.green : C.slate, g.on ? C.greenBg : C.bg, 7, 1.5);
                    s += txt(x + 70, 107, g.v, g.on ? C.text : C.muted, 12);
                    if (i < 3) s += txt(x + 154, 107, "+", C.amber, 15);
                });
                s += pill(36, 138, 648, 32, "8 + 0 + 2 + 1  =  11 (decimal)", C.green, C.greenBg, 11.5);
                return svgWrap(W, H, s);
            },
        },

        /* 8. #16 Bitwise Truth Table */
        "dm08-bitwise-truth-table": {
            title: "Bitwise Operators Truth Table — AND (&), OR (|), XOR (^), NOT (~a)",
            render() {
                const W = 720, H = 204;
                let s = "";
                const cols = [
                    { x: 20,  w: 96,  t: "a", col: C.blue },
                    { x: 124, w: 96,  t: "b", col: C.blue },
                    { x: 228, w: 112, t: "a & b (AND)", col: C.green },
                    { x: 348, w: 112, t: "a | b (OR)", col: C.amber },
                    { x: 468, w: 112, t: "a ^ b (XOR)", col: C.purple },
                    { x: 588, w: 112, t: "~a (NOT)", col: C.red },
                ];
                cols.forEach((c) => {
                    s += box(c.x, 12, c.w, 30, c.col, C.bg, 6, 1.4);
                    s += txt(c.x + c.w / 2, 31, c.t, c.col, 10.2);
                });
                const rows = [
                    [0, 0, 0, 0, 0, 1],
                    [0, 1, 0, 1, 1, 1],
                    [1, 0, 0, 1, 1, 0],
                    [1, 1, 1, 1, 0, 0],
                ];
                rows.forEach((r, ri) => {
                    const y = 50 + ri * 36;
                    r.forEach((v, ci) => {
                        const c = cols[ci];
                        const hi = ci >= 2 && v === 1;
                        s += box(c.x, y, c.w, 30, hi ? c.col : C.slate, hi ? C.blueSoft : C.bg, 6, hi ? 1.5 : 1);
                        s += txt(c.x + c.w / 2, y + 19, String(v), hi ? c.col : C.text, 11.5);
                    });
                });
                return svgWrap(W, H, s);
            },
        },

        /* 9. #17 Rainwater Histogram */
        "dm09-rainwater-bars": {
            title: "Trapping Rain Water — Elevation Histogram & Trapped Water Units",
            render() {
                const W = 720, H = 236;
                let s = "";
                const heights = [3, 0, 2, 0, 4, 0, 2];
                const water   = [0, 3, 1, 3, 0, 2, 0];
                const ox = 86, baseY = 178, bw = 68, gap = 14, unit = 34;
                // Y axis
                for (let h = 1; h <= 4; h++) {
                    const y = baseY - h * unit;
                    s += `<line x1="${ox - 8}" y1="${y}" x2="${ox + 7 * (bw + gap)}" y2="${y}" stroke="${C.slate}" stroke-opacity="0.2" stroke-dasharray="3 3"/>`;
                    s += txt(ox - 18, y + 4, String(h), C.muted, 10, "end");
                }
                s += `<line x1="${ox - 8}" y1="${baseY}" x2="${ox + 7 * (bw + gap)}" y2="${baseY}" stroke="${C.slate}" stroke-width="1.6"/>`;
                heights.forEach((h, i) => {
                    const x = ox + i * (bw + gap);
                    if (water[i] > 0) {
                        const wy = baseY - (h + water[i]) * unit;
                        s += box(x, wy, bw, water[i] * unit, C.blue, "rgba(140,200,255,0.28)", 4, 1.4);
                        s += txt(x + bw / 2, wy + (water[i] * unit) / 2 + 4, `+${water[i]}`, C.blue, 11);
                    }
                    if (h > 0) {
                        const hy = baseY - h * unit;
                        s += box(x, hy, bw, h * unit, C.amber, C.amberBg, 4, 1.6);
                        s += txt(x + bw / 2, hy + (h * unit) / 2 + 4, `h=${h}`, C.text, 10.5);
                    }
                    s += txt(x + bw / 2, baseY + 18, `idx ${i}`, C.muted, 10);
                });
                s += pill(78, 204, 260, 24, "Amber = Elevation Bar", C.amber, C.amberSoft, 10);
                s += pill(356, 204, 290, 24, "Blue = Trapped Water (Total = 9 units)", C.blue, C.blueBg, 10.2);
                return svgWrap(W, H, s);
            },
        },

        /* 10. #18 Rainwater Per-Index Table */
        "dm10-rainwater-table": {
            title: "Trapping Rain Water — Per-Index Height & Water Breakdown",
            render() {
                const W = 720, H = 176;
                let s = "";
                const idx = [0, 1, 2, 3, 4, 5, 6];
                const ht  = [3, 0, 2, 0, 4, 0, 2];
                const wt  = [0, 3, 1, 3, 0, 2, 0];
                const rows = [
                    { y: 14, lbl: "Index",  arr: idx, st: C.slate, bg: C.bg },
                    { y: 52, lbl: "Height", arr: ht,  st: C.amber, bg: C.amberSoft },
                    { y: 90, lbl: "Water",  arr: wt,  st: C.blue,  bg: C.blueBg },
                ];
                rows.forEach((r) => {
                    s += box(20, r.y, 96, 32, r.st, C.bg, 6, 1.4) + txt(68, r.y + 20, r.lbl, r.st, 10.5);
                    r.arr.forEach((v, i) => {
                        const hi = r.lbl === "Water" && v > 0;
                        s += box(126 + i * 82, r.y, 74, 32, hi ? C.blue : r.st, hi ? C.blueBg : C.bg, 6, hi ? 1.6 : 1.2);
                        s += txt(163 + i * 82, r.y + 20, String(v), hi ? C.blue : C.text, 11.5);
                    });
                });
                s += pill(20, 134, 680, 30, "Total Trapped Water  =  0 + 3 + 1 + 3 + 0 + 2 + 0  =  9 units", C.green, C.greenBg, 11);
                return svgWrap(W, H, s);
            },
        },

        /* 11. #19 Kadane's 2-line recurrence */
        "dm11-kadane-step": {
            title: "Kadane's Algorithm — Two-Variable Recurrence at Each Index i",
            render() {
                const W = 720, H = 148;
                let s = defsArrows();
                s += box(20, 18, 326, 72, C.blue, C.blueSoft, 9, 1.6);
                s += txt(183, 42, "1. EXTEND OR RESTART AT i", C.blue, 10.5);
                s += txt(183, 68, "currentBest = max(arr[i], currentBest + arr[i])", C.text, 10);
                s += arrow(348, 54, 376, 54, "green", C.green, 2);
                s += box(380, 18, 320, 72, C.green, C.greenSoft, 9, 1.6);
                s += txt(540, 42, "2. UPDATE GLOBAL MAXIMUM", C.green, 10.5);
                s += txt(540, 68, "globalBest = max(globalBest, currentBest)", C.text, 10.5);
                s += pill(20, 106, 680, 28, "Drop negative prefix immediately: if currentBest + arr[i] < arr[i], start fresh at arr[i]!", C.amber, C.amberSoft, 10.4);
                return svgWrap(W, H, s);
            },
        },

        /* 12. #22 fact(5) linear chain */
        "dm12-fact5-chain": {
            title: "Linear Recursion Chain — fact(5) Descending to Base Case fact(1)",
            render() {
                const W = 720, H = 148;
                let s = defsArrows();
                const items = ["fact(5)", "fact(4)", "fact(3)", "fact(2)", "fact(1)"];
                items.forEach((lbl, i) => {
                    const isBase = i === 4;
                    const x = 18 + i * 142;
                    s += node(x + 56, 54, 110, 44, lbl, isBase ? "BASE CASE = 1" : `depth ${i + 1}`, isBase ? C.green : C.blue, isBase ? C.greenBg : C.blueBg, isBase ? C.green : C.blue);
                    if (!isBase) s += arrow(x + 112, 54, x + 140, 54, "amber", C.amber, 1.8);
                });
                s += pill(18, 104, 684, 30, "1 recursive call per level → Linear chain of depth N = 5  ⇒  Time O(N), Stack Space O(N)", C.purple, C.purpleSoft, 10.5);
                return svgWrap(W, H, s);
            },
        },

        /* 13. #23 fib(5) recursion tree */
        "dm13-fib5-tree": {
            title: "Exponential Recursion Tree — fib(5) (15 Calls, Heavy Duplicate Subtrees)",
            render() {
                const W = 720, H = 266;
                let s = "";
                const N = {
                    a:  [360, 28, "fib(5)", C.blue],
                    b:  [210, 80, "fib(4)", C.blue],   c: [520, 80, "fib(3)", C.amber],
                    d:  [124, 132, "fib(3)", C.amber], e: [298, 132, "fib(2)", C.purple],
                    f:  [456, 132, "fib(2)", C.purple],g: [586, 132, "fib(1)", C.green],
                    h:  [74,  184, "fib(2)", C.purple],i: [174, 184, "fib(1)", C.green],
                    j:  [254, 184, "fib(1)", C.green], k: [342, 184, "fib(0)", C.green],
                    l:  [416, 184, "fib(1)", C.green], m: [498, 184, "fib(0)", C.green],
                    n:  [42,  234, "f(1)", C.green],   o: [108, 234, "f(0)", C.green],
                };
                [["a","b"],["a","c"],["b","d"],["b","e"],["c","f"],["c","g"],["d","h"],["d","i"],["e","j"],["e","k"],["f","l"],["f","m"],["h","n"],["h","o"]].forEach(([p,q]) => {
                    s += `<line x1="${N[p][0]}" y1="${N[p][1]+12}" x2="${N[q][0]}" y2="${N[q][1]-12}" stroke="${C.slate}" stroke-width="1.4"/>`;
                });
                Object.values(N).forEach(([x, y, l, col]) => {
                    const w = l.length > 4 ? 58 : 44;
                    s += box(x - w / 2, y - 12, w, 24, col, col === C.amber ? C.amberBg : col === C.purple ? C.purpleBg : col === C.green ? C.greenBg : C.blueBg, 6, 1.5);
                    s += txt(x, y + 4, l, C.text, 9.8);
                });
                s += pill(190, 224, 506, 28, "fib(3) computed 2× • fib(2) computed 3× → 15 total calls → O(2ⁿ)!", C.amber, C.amberSoft, 10.2);
                return svgWrap(W, H, s);
            },
        },

        /* 14. #24 Stack grows down one path then backtracks */
        "dm14-fib5-stack-reuse": {
            title: "Call Stack Space = O(N) — Stack Grows Down One Path, Then Reuses Freed Frames",
            render() {
                const W = 720, H = 260;
                let s = defsArrows();
                const steps = [
                    { y: 14,  x: 18,  w: 230, t: "Call fib(5) → push frame", st: C.blue },
                    { y: 48,  x: 46,  w: 230, t: "Call fib(4) → push frame", st: C.blue },
                    { y: 82,  x: 74,  w: 230, t: "Call fib(3) → push frame", st: C.blue },
                    { y: 116, x: 102, w: 230, t: "Call fib(2) → push frame", st: C.amber },
                    { y: 150, x: 130, w: 286, t: "Call fib(1) → push → return → POP", st: C.green },
                    { y: 184, x: 130, w: 286, t: "Call fib(0) → push → return → POP", st: C.green },
                ];
                steps.forEach((st) => {
                    s += box(st.x, st.y, st.w, 26, st.st, C.bg, 6, 1.4);
                    s += txt(st.x + 12, st.y + 17, st.t, C.text, 10, "start");
                });
                s += panel(436, 14, 268, 196, "STACK REUSE ON BACKTRACK", C.purple, C.purpleSoft);
                s += txt(570, 66, "fib(2) returns → POP", C.green, 10.5);
                s += txt(570, 96, "fib(1) pushes into", C.text, 10.5);
                s += txt(570, 114, "FREED frame slot!", C.amber, 10.5);
                s += txt(570, 146, "fib(3) returns → POP", C.green, 10.5);
                s += txt(570, 178, "Peak depth NEVER exceeds N!", C.purple, 10.5);
                s += pill(18, 222, 686, 26, "Max frames alive at once = N (the longest root-to-leaf path)  ⇒  Space = O(N)", C.green, C.greenBg, 10.5);
                return svgWrap(W, H, s);
            },
        },

        /* 15. #28 Memoized fib(5) trace */
        "dm15-fib5-memo-trace": {
            title: "Top-Down Memoization on fib(5) — 9 Calls Instead of 15!",
            render() {
                const W = 720, H = 266;
                let s = defsArrows();
                const N = {
                    f5: { x: 350, y: 30,  w: 112, h: 32, l: "fib(5) → 5", sub: "memo[5]=5", st: C.blue, bg: C.blueBg },
                    f4: { x: 204, y: 92,  w: 112, h: 32, l: "fib(4) → 3", sub: "memo[4]=3", st: C.blue, bg: C.blueBg },
                    f3r:{ x: 520, y: 92,  w: 146, h: 34, l: "fib(3) CACHED!", sub: "hit memo[3]=2 (O(1))", st: C.purple, bg: C.purpleBg },
                    f3l:{ x: 118, y: 156, w: 108, h: 32, l: "fib(3) → 2", sub: "memo[3]=2", st: C.blue, bg: C.blueBg },
                    f2r:{ x: 298, y: 156, w: 142, h: 34, l: "fib(2) CACHED!", sub: "hit memo[2]=1 (O(1))", st: C.purple, bg: C.purpleBg },
                    f2l:{ x: 76,  y: 214, w: 102, h: 30, l: "fib(2)→1", sub: "", st: C.green, bg: C.greenBg },
                    f1m:{ x: 186, y: 214, w: 86,  h: 30, l: "fib(1)=1", sub: "", st: C.green, bg: C.greenBg },
                };
                [["f5","f4",C.blue],["f5","f3r",C.purple],["f4","f3l",C.blue],["f4","f2r",C.purple],["f3l","f2l",C.green],["f3l","f1m",C.green]].forEach(([a,b,col]) => {
                    const A = N[a], B = N[b];
                    s += `<line x1="${A.x}" y1="${A.y+A.h/2}" x2="${B.x}" y2="${B.y-B.h/2}" stroke="${col}" stroke-width="1.7" ${col===C.purple?'stroke-dasharray="4 3"':""}/>`;
                });
                Object.values(N).forEach((n) => { s += node(n.x, n.y, n.w, n.h, n.l, n.sub, n.st, n.bg, n.st); });

                s += box(404, 154, 298, 76, C.green, C.greenSoft, 8, 1.5);
                s += txt(553, 176, "Final memo = {2:1, 3:2, 4:3, 5:5}", C.green, 10.2);
                s += txt(553, 198, "Total calls: 9 (memo) vs 15 (naive)", C.text, 10.2);
                s += txt(553, 218, "fib(2) & fib(3) computed ONLY ONCE!", C.amber, 10);
                return svgWrap(W, H, s);
            },
        },

        /* 16. #29 Bottom-Up Tabulation dp[] fill */
        "dm16-fib5-tabulation": {
            title: "Bottom-Up Tabulation (Iterative DP) — Filling dp[0..5] Left to Right",
            render() {
                const W = 720, H = 206;
                let s = defsArrows();
                const vals = [0, 1, 1, 2, 3, 5];
                const notes = ["base", "base", "1+0", "1+1", "2+1", "3+2"];
                vals.forEach((v, i) => {
                    const x = 36 + i * 112;
                    const isBase = i < 2, isAns = i === 5;
                    const st = isAns ? C.green : isBase ? C.amber : C.blue;
                    const bg = isAns ? C.greenBg : isBase ? C.amberBg : C.blueBg;
                    s += box(x, 42, 92, 50, st, bg, 8, 1.7);
                    s += txt(x + 46, 64, `dp[${i}] = ${v}`, C.text, 11.5);
                    s += txt(x + 46, 82, notes[i], st, 9.5);
                    if (i < 5) s += arrow(x + 93, 67, x + 110, 67, "blue", C.blue, 1.6);
                });
                s += txt(360, 24, "for i in range(2, n + 1):  dp[i] = dp[i - 1] + dp[i - 2]", C.amber, 11);
                s += pill(36, 112, 326, 30, "Zero recursion — simple O(N) loop!", C.blue, C.blueSoft, 10.5);
                s += pill(378, 112, 306, 30, "return dp[5] = 5  (4 iterations)", C.green, C.greenBg, 10.8);
                s += pill(36, 156, 648, 30, "Each dp[i] reads only dp[i-1] and dp[i-2], which are already computed!", C.purple, C.purpleSoft, 10.4);
                return svgWrap(W, H, s);
            },
        },

        /* 17. #40 Infix / Postfix / Prefix */
        "dm17-infix-postfix-prefix": {
            title: "Expression Notations — Infix, Postfix (RPN) & Prefix Evaluation",
            render() {
                const W = 720, H = 204;
                let s = "";
                const rows = [
                    { y: 14,  tag: "INFIX",   st: C.blue,   expr: "1 + 2 + 3 * 4 - 5 / 6 + 7 - 8 * 9", note: "Operators between operands (needs precedence)" },
                    { y: 66,  tag: "POSTFIX", st: C.green,  expr: "1 2 + 3 4 * + 5 6 / - 7 + 8 9 * -", note: "Operators after operands (1 stack pass!)" },
                    { y: 118, tag: "PREFIX",  st: C.purple, expr: "- + - + + 1 2 * 3 4 / 5 6 7 * 8 9", note: "Operators before operands (right-to-left)" },
                ];
                rows.forEach((r) => {
                    s += box(16, r.y, 100, 42, r.st, C.bg, 8, 1.6) + txt(66, r.y + 25, r.tag, r.st, 11);
                    s += box(126, r.y, 578, 42, r.st, C.blueSoft, 8, 1.4);
                    s += txt(140, r.y + 18, r.expr, C.text, 10.8, "start");
                    s += txt(140, r.y + 34, r.note, C.muted, 9.2, "start");
                });
                s += pill(16, 168, 688, 26, "All three evaluate to the exact same value:  -50.833  (with standard precedence)", C.amber, C.amberSoft, 10.5);
                return svgWrap(W, H, s);
            },
        },

        /* 18. #57 Valid BST vs Invalid BST Trap */
        "dm18-bst-valid-vs-invalid": {
            title: "Valid BST vs Invalid BST (Ancestor-Bound Trap!)",
            render() {
                const W = 720, H = 264;
                let s = "";
                s += panel(14, 12, 344, 200, "VALID BST (IN-ORDER SORTED)", C.green, C.greenSoft);
                const V = {
                    n8: [180, 62, "8"], n3: [108, 102, "3"], n10: [252, 102, "10"],
                    n1: [62, 144, "1"], n6: [148, 144, "6"], n14: [298, 144, "14"],
                    n4: [122, 186, "4"], n7: [176, 186, "7"], n13: [268, 186, "13"],
                };
                [["n8","n3"],["n8","n10"],["n3","n1"],["n3","n6"],["n10","n14"],["n6","n4"],["n6","n7"],["n14","n13"]].forEach(([a,b]) => {
                    s += `<line x1="${V[a][0]}" y1="${V[a][1]}" x2="${V[b][0]}" y2="${V[b][1]}" stroke="${C.green}" stroke-width="1.5"/>`;
                });
                Object.values(V).forEach(([x, y, l]) => {
                    s += `<circle cx="${x}" cy="${y}" r="14" fill="${C.bg}" stroke="${C.green}" stroke-width="1.6"/>` + txt(x, y + 4, l, C.text, 10.5);
                });

                s += panel(374, 12, 332, 200, "INVALID BST (ANCESTOR TRAP!)", C.red, C.redSoft);
                const I = {
                    n10: [524, 64, "10", C.blue], n5: [458, 114, "5", C.blue], n15: [590, 114, "15", C.blue],
                    n2: [418, 168, "2", C.blue], n12: [502, 168, "12", C.red],
                };
                [["n10","n5"],["n10","n15"],["n5","n2"],["n5","n12"]].forEach(([a,b]) => {
                    s += `<line x1="${I[a][0]}" y1="${I[a][1]}" x2="${I[b][0]}" y2="${I[b][1]}" stroke="${b==='n12'?C.red:C.slate}" stroke-width="1.6"/>`;
                });
                Object.values(I).forEach(([x, y, l, col]) => {
                    s += `<circle cx="${x}" cy="${y}" r="15" fill="${col===C.red?C.redBg:C.bg}" stroke="${col}" stroke-width="1.8"/>` + txt(x, y + 4, l, C.text, 10.8);
                });
                s += txt(608, 164, "← 12 > 10!", C.red, 10.5);
                s += txt(608, 179, "violates root 10!", C.amber, 9.5);

                s += pill(14, 222, 692, 30, "In-order [1,3,4,6,7,8,10,13,14] is strictly sorted • Always pass (minBound, maxBound) down!", C.amber, C.amberSoft, 10.2);
                return svgWrap(W, H, s);
            },
        },

        /* 19. #58 BST Deletion 3 Cases */
        "dm19-bst-delete-3cases": {
            title: "BST Deletion — All 3 Structural Cases (Leaf, 1-Child, 2-Child Successor)",
            render() {
                const W = 720, H = 204;
                let s = defsArrows();
                const drawMini = (ox, title, st, bg, before, after, note) => {
                    s += panel(ox, 12, 224, 180, title, st, bg);
                    const drawT = (tx, nodes, edges) => {
                        edges.forEach(([a, b]) => s += `<line x1="${tx+nodes[a][0]}" y1="${nodes[a][1]}" x2="${tx+nodes[b][0]}" y2="${nodes[b][1]}" stroke="${C.slate}" stroke-width="1.4"/>`);
                        Object.values(nodes).forEach(([x, y, l, c]) => {
                            s += `<circle cx="${tx+x}" cy="${y}" r="12" fill="${C.bg}" stroke="${c||st}" stroke-width="1.6"/>` + txt(tx + x, y + 4, l, C.text, 10);
                        });
                    };
                    drawT(ox + 12, before.n, before.e);
                    s += arrow(ox + 98, 96, ox + 124, 96, "amber", C.amber, 1.8);
                    drawT(ox + 126, after.n, after.e);
                    s += txt(ox + 112, 178, note, st, 9.4);
                };
                drawMini(14, "CASE 1: LEAF (1)", C.green, C.greenSoft,
                    { n: { a:[44,64,"5"], b:[22,102,"3"], c:[66,102,"7"], d:[10,140,"1",C.red] }, e: [["a","b"],["a","c"],["b","d"]] },
                    { n: { a:[44,64,"5"], b:[22,102,"3"], c:[66,102,"7"] }, e: [["a","b"],["a","c"]] },
                    "Simply unlink leaf node 1");
                drawMini(248, "CASE 2: 1-CHILD (6)", C.blue, C.blueSoft,
                    { n: { a:[44,64,"5"], b:[22,102,"3"], c:[66,102,"6",C.red], d:[80,140,"7",C.green] }, e: [["a","b"],["a","c"],["c","d"]] },
                    { n: { a:[44,64,"5"], b:[22,102,"3"], c:[66,102,"7",C.green] }, e: [["a","b"],["a","c"]] },
                    "Bypass 6 → link parent to 7");
                drawMini(482, "CASE 3: 2-CHILD (5)", C.purple, C.purpleSoft,
                    { n: { a:[44,64,"5",C.red], b:[22,102,"3"], c:[66,102,"7"], d:[52,140,"6",C.amber] }, e: [["a","b"],["a","c"],["c","d"]] },
                    { n: { a:[44,64,"6",C.amber], b:[22,102,"3"], c:[66,102,"7"] }, e: [["a","b"],["a","c"]] },
                    "Replace with in-order successor 6");
                return svgWrap(W, H, s);
            },
        },

        /* 20. #59 Balanced vs Skewed BST */
        "dm20-bst-balanced-vs-skewed": {
            title: "Balanced BST O(log N) vs Skewed BST O(N) Degenerate Chain",
            render() {
                const W = 720, H = 236;
                let s = "";
                s += panel(14, 12, 336, 212, "BALANCED BST (insert: 4,2,6,1,3,5,7)", C.green, C.greenSoft);
                const B = { n4:[182,66,"4"], n2:[114,112,"2"], n6:[250,112,"6"], n1:[80,158,"1"], n3:[148,158,"3"], n5:[216,158,"5"], n7:[284,158,"7"] };
                [["n4","n2"],["n4","n6"],["n2","n1"],["n2","n3"],["n6","n5"],["n6","n7"]].forEach(([a,b]) => s += `<line x1="${B[a][0]}" y1="${B[a][1]}" x2="${B[b][0]}" y2="${B[b][1]}" stroke="${C.green}" stroke-width="1.6"/>`);
                Object.values(B).forEach(([x,y,l]) => { s += `<circle cx="${x}" cy="${y}" r="14" fill="${C.bg}" stroke="${C.green}" stroke-width="1.6"/>` + txt(x, y + 4, l, C.text, 11); });
                s += pill(28, 186, 308, 26, "Height = O(log N)  •  Ops = O(log N)", C.green, C.greenBg, 10.2);

                s += panel(370, 12, 336, 212, "SKEWED BST (insert: 1, 2, 3, 4)", C.red, C.redSoft);
                const S = [[440,62,"1"],[496,94,"2"],[552,126,"3"],[608,158,"4"]];
                for (let i = 0; i < 3; i++) s += `<line x1="${S[i][0]}" y1="${S[i][1]}" x2="${S[i+1][0]}" y2="${S[i+1][1]}" stroke="${C.red}" stroke-width="1.8"/>`;
                S.forEach(([x,y,l]) => { s += `<circle cx="${x}" cy="${y}" r="14" fill="${C.redBg}" stroke="${C.red}" stroke-width="1.6"/>` + txt(x, y + 4, l, C.text, 11); });
                s += pill(384, 186, 308, 26, "Height = O(N) (Linked List!)  •  Ops = O(N)", C.red, C.redBg, 10.2);
                return svgWrap(W, H, s);
            },
        },

        /* 21. #69 Subsets of {1,2,3} */
        "dm21-subsets-example": {
            title: "Subsets of {1, 2, 3} — Order Does NOT Matter (2³ = 8 Subsets)",
            render() {
                const W = 720, H = 152;
                let s = "";
                const items = ["{}", "{1}", "{2}", "{3}", "{1, 2}", "{1, 3}", "{2, 3}", "{1, 2, 3}"];
                items.forEach((it, i) => {
                    const r = Math.floor(i / 4), c = i % 4;
                    s += box(24 + c * 172, 16 + r * 46, 156, 34, C.blue, C.blueBg, 8, 1.5);
                    s += txt(102 + c * 172, 37 + r * 46, it, C.text, 11.5);
                });
                s += pill(24, 112, 672, 28, "Set equality: {2, 1} == {1, 2}  •  {3, 1, 2} == {1, 2, 3}  •  Total = 2ⁿ = 8", C.amber, C.amberSoft, 10.4);
                return svgWrap(W, H, s);
            },
        },

        /* 22. #70 Subsequences of [1,2,3] */
        "dm22-subsequences-example": {
            title: "Subsequences of [1, 2, 3] — Relative Order Maintained, Contiguity Optional (2³ = 8)",
            render() {
                const W = 720, H = 152;
                let s = "";
                const items = ["[]", "[1]", "[2]", "[3]", "[1, 2]", "[1, 3] ★", "[2, 3]", "[1, 2, 3]"];
                items.forEach((it, i) => {
                    const r = Math.floor(i / 4), c = i % 4;
                    const hi = i === 5;
                    s += box(24 + c * 172, 16 + r * 46, 156, 34, hi ? C.amber : C.purple, hi ? C.amberBg : C.purpleBg, 8, 1.5);
                    s += txt(102 + c * 172, 37 + r * 46, it, C.text, 11.5);
                });
                s += pill(24, 112, 672, 28, "★ [1, 3] skips 2 while preserving order 1 before 3  •  Total = 2ⁿ = 8", C.purple, C.purpleSoft, 10.4);
                return svgWrap(W, H, s);
            },
        },

        /* 23. #71 Subarrays of [1,2,3] */
        "dm23-subarrays-example": {
            title: "Subarrays of [1, 2, 3] — Must Be Contiguous (N(N+1)/2 = 6 Non-Empty)",
            render() {
                const W = 720, H = 136;
                let s = "";
                const items = ["[1]", "[2]", "[3]", "[1, 2]", "[2, 3]", "[1, 2, 3]"];
                items.forEach((it, i) => {
                    s += box(24 + i * 114, 20, 102, 42, C.green, C.greenBg, 8, 1.6);
                    s += txt(75 + i * 114, 45, it, C.text, 11.5);
                });
                s += pill(24, 82, 672, 34, "Contiguous slices ONLY: [1, 3] is NOT a subarray!  •  Count = N(N+1)/2 = 6", C.green, C.greenSoft, 10.6);
                return svgWrap(W, H, s);
            },
        },

        /* 24. #88 Morris Traversal Threaded Tree */
        "dm24-morris-threaded-tree": {
            title: "Morris In-Order Traversal — Temporary Predecessor Threads (O(1) Space)",
            render() {
                const W = 720, H = 266;
                let s = defsArrows();
                const T = {
                    n10: [240, 34], n20: [130, 88], n30: [350, 88],
                    n40: [64, 146], n50: [190, 146], n60: [404, 146],
                    n70: [148, 204], n80: [232, 204], n90: [364, 204],
                };
                [["n10","n20"],["n10","n30"],["n20","n40"],["n20","n50"],["n30","n60"],["n50","n70"],["n50","n80"],["n60","n90"]].forEach(([a,b]) => {
                    s += `<line x1="${T[a][0]}" y1="${T[a][1]}" x2="${T[b][0]}" y2="${T[b][1]}" stroke="${C.blue}" stroke-width="1.6"/>`;
                });
                // Dashed amber Morris threads
                s += `<path d="M 76 136 Q 108 122 118 98" fill="none" stroke="${C.amber}" stroke-width="1.8" stroke-dasharray="4 3" marker-end="url(#arr-amber)"/>`;
                s += `<path d="M 162 194 Q 180 176 184 162" fill="none" stroke="${C.amber}" stroke-width="1.8" stroke-dasharray="4 3" marker-end="url(#arr-amber)"/>`;
                s += `<path d="M 244 190 Q 272 114 252 48" fill="none" stroke="${C.amber}" stroke-width="1.8" stroke-dasharray="4 3" marker-end="url(#arr-amber)"/>`;
                s += `<path d="M 378 194 Q 396 176 400 162" fill="none" stroke="${C.amber}" stroke-width="1.8" stroke-dasharray="4 3" marker-end="url(#arr-amber)"/>`;

                Object.entries(T).forEach(([k, [x, y]]) => {
                    s += `<circle cx="${x}" cy="${y}" r="16" fill="${C.bg}" stroke="${C.blue}" stroke-width="1.7"/>` + txt(x, y + 4, k.slice(1), C.text, 10.8);
                });

                s += panel(456, 20, 248, 186, "4 TEMPORARY THREADS", C.amber, C.amberSoft);
                ["40.right ⇢ 20", "70.right ⇢ 50", "80.right ⇢ 10", "90.right ⇢ 60"].forEach((t, i) => {
                    s += box(472, 60 + i * 34, 216, 26, C.amber, C.bg, 6, 1.3) + txt(580, 77 + i * 34, t, C.amber, 10.5);
                });
                s += pill(16, 228, 688, 28, "In-Order Result:  [40, 20, 70, 50, 80, 10, 30, 90, 60]  (Zero recursion stack!)", C.green, C.greenBg, 10.5);
                return svgWrap(W, H, s);
            },
        },

        /* 25. #89 Morris Traversal 13-Step Trace */
        "dm25-morris-trace": {
            title: "Morris Traversal Step-by-Step Execution Trace (Steps 1–13)",
            render() {
                const W = 720, H = 376;
                let s = "";
                const rows = [
                    ["1", "10", "80", "null", "thread 80 → 10, curr = 20", C.amber],
                    ["2", "20", "40", "null", "thread 40 → 20, curr = 40", C.amber],
                    ["3", "40", "-", "-", "no left: VISIT 40, curr = 20 (via thread)", C.green],
                    ["4", "20", "40", "20", "break thread, VISIT 20, curr = 50", C.purple],
                    ["5", "50", "70", "null", "thread 70 → 50, curr = 70", C.amber],
                    ["6", "70", "-", "-", "no left: VISIT 70, curr = 50 (via thread)", C.green],
                    ["7", "50", "70", "50", "break thread, VISIT 50, curr = 80", C.purple],
                    ["8", "80", "-", "-", "no left: VISIT 80, curr = 10 (via thread)", C.green],
                    ["9", "10", "80", "10", "break thread, VISIT 10, curr = 30", C.purple],
                    ["10", "30", "-", "-", "no left: VISIT 30, curr = 60", C.green],
                    ["11", "60", "90", "null", "thread 90 → 60, curr = 90", C.amber],
                    ["12", "90", "-", "-", "no left: VISIT 90, curr = 60 (via thread)", C.green],
                    ["13", "60", "90", "60", "break thread, VISIT 60, curr = null", C.purple],
                ];
                // Header
                const cols = [[14,44,"Step"],[62,54,"curr"],[120,54,"pred"],[178,86,"pred.right"],[268,438,"Action"]];
                cols.forEach(([x,w,t]) => { s += box(x, 10, w, 24, C.slate, C.bg, 5, 1.2) + txt(x+w/2, 26, t, C.amber, 9.5); });
                rows.forEach((r, i) => {
                    const y = 38 + i * 23;
                    s += box(14, y, 44, 20, C.slate, C.bg, 4, 0.8) + txt(36, y+14, r[0], C.muted, 9.5);
                    s += box(62, y, 54, 20, C.blue, C.bg, 4, 0.8) + txt(89, y+14, r[1], C.text, 9.5);
                    s += box(120, y, 54, 20, C.slate, C.bg, 4, 0.8) + txt(147, y+14, r[2], C.sub, 9.5);
                    s += box(178, y, 86, 20, C.slate, C.bg, 4, 0.8) + txt(221, y+14, r[3], C.sub, 9.5);
                    s += box(268, y, 438, 20, r[5], C.bg, 4, 1) + txt(278, y+14, r[4], r[5], 9.5, "start");
                });
                s += pill(14, 342, 692, 26, "Result: [40, 20, 70, 50, 80, 10, 30, 90, 60]  •  Amber = Create Thread | Green = Visit | Purple = Break & Visit", C.green, C.greenBg, 9.8);
                return svgWrap(W, H, s);
            },
        },

        /* 26. #98 Collision Resolution Hierarchy */
        "dm26-hashing-collisions": {
            title: "Hash Table Collision Resolution Techniques",
            render() {
                const W = 720, H = 204;
                let s = defsArrows();
                s += box(220, 14, 280, 36, C.amber, C.amberBg, 9, 1.7) + txt(360, 36, "Collision Resolution Techniques", C.text, 11.2);
                s += arrow(290, 50, 176, 86, "blue", C.blue, 1.8);
                s += arrow(430, 50, 514, 86, "purple", C.purple, 1.8);

                s += panel(18, 88, 316, 102, "OPEN HASHING (SEPARATE)", C.blue, C.blueSoft);
                s += box(46, 134, 260, 38, C.green, C.greenBg, 8, 1.6) + txt(176, 157, "Chaining (Linked Lists / Buckets)", C.text, 10.8);

                s += panel(356, 88, 346, 102, "CLOSED HASHING (OPEN ADDRESSING)", C.purple, C.purpleSoft);
                [["Linear Probing", 368], ["Quadratic Probing", 482], ["Double Hashing", 596]].forEach(([t, x]) => {
                    s += box(x, 134, 102, 38, C.purple, C.bg, 7, 1.4) + txt(x + 51, 157, t, C.text, 9.2);
                });
                return svgWrap(W, H, s);
            },
        },

        /* 27. #99 Separate Chaining Buckets */
        "dm27-hash-chaining": {
            title: "Separate Chaining Hash Table — Buckets 0..9 (key % 10)",
            render() {
                const W = 720, H = 266;
                let s = defsArrows();
                const buckets = [
                    [0, [30, 20]], [1, []], [2, [42, 62]], [3, []], [4, []],
                    [5, [45, 75]], [6, [36]], [7, [37, 67]], [8, []], [9, [99, 59]],
                ];
                buckets.forEach(([idx, chain], i) => {
                    const col = i < 5 ? 0 : 1;
                    const row = i % 5;
                    const ox = col === 0 ? 20 : 374;
                    const y = 16 + row * 48;
                    const has = chain.length > 0;
                    s += box(ox, y, 52, 34, has ? C.blue : C.slate, has ? C.blueBg : C.bg, 6, 1.5);
                    s += txt(ox + 26, y + 21, `[${idx}]`, has ? C.blue : C.muted, 11);
                    if (!has) {
                        s += txt(ox + 88, y + 21, "null", C.muted, 10, "start");
                    } else {
                        chain.forEach((v, ci) => {
                            const nx = ox + 78 + ci * 92;
                            s += arrow(ci === 0 ? ox + 52 : nx - 26, y + 17, nx - 2, y + 17, "amber", C.amber, 1.6);
                            s += box(nx, y, 64, 34, C.green, C.greenBg, 7, 1.5) + txt(nx + 32, y + 21, String(v), C.text, 11.5);
                        });
                    }
                });
                return svgWrap(W, H, s);
            },
        },

        /* 28. #107 Min-Heap vs Max-Heap Properties */
        "dm28-heap-properties": {
            title: "Binary Heap Properties — Complete Binary Tree + Min-Heap vs Max-Heap Order",
            render() {
                const W = 720, H = 266;
                let s = "";
                s += panel(14, 12, 336, 206, "EXAMPLE 1: MIN-HEAP (parent <= children)", C.green, C.greenSoft);
                const minArr = [5, 12, 20, 25, 13, 24, 22, 35, 34];
                const drawSubHeap = (ox, arr, st, bg) => {
                    const pos = [];
                    for (let i = 0; i < arr.length; i++) {
                        const lvl = Math.floor(Math.log2(i + 1));
                        const idx = i - (Math.pow(2, lvl) - 1);
                        const slots = Math.pow(2, lvl);
                        pos.push([ox + 18 + ((idx + 0.5) / slots) * 300, 62 + lvl * 42]);
                    }
                    for (let i = 1; i < arr.length; i++) {
                        const p = Math.floor((i - 1) / 2);
                        s += `<line x1="${pos[p][0]}" y1="${pos[p][1]}" x2="${pos[i][0]}" y2="${pos[i][1]}" stroke="${st}" stroke-width="1.4"/>`;
                    }
                    for (let i = 0; i < arr.length; i++) {
                        const [x, y] = pos[i];
                        s += `<circle cx="${x}" cy="${y}" r="13" fill="${C.bg}" stroke="${i===0?C.amber:st}" stroke-width="1.6"/>`;
                        s += `<circle cx="${x}" cy="${y}" r="13" fill="${i===0?C.amberBg:bg}" stroke="none"/>`;
                        s += txt(x, y + 4, String(arr[i]), C.text, 10);
                    }
                };
                drawSubHeap(14, minArr, C.green, C.greenBg);

                s += panel(370, 12, 336, 206, "EXAMPLE 2: MAX-HEAP (parent >= children)", C.purple, C.purpleSoft);
                drawSubHeap(370, [58, 39, 26, 34, 12, 3, 9, 16, 1], C.purple, C.purpleBg);

                s += pill(14, 228, 692, 26, "1) Complete Binary Tree (filled left→right)   •   2) Heap Order Property holds at every node!", C.amber, C.amberSoft, 10.4);
                return svgWrap(W, H, s);
            },
        },

        /* 29. #108 & #113 Initial Unheapified Array + Tree */
        "dm29-heap-init-array": {
            title: "Initial Unsorted Array Represented as a Complete Binary Tree",
            render: () => heapTreeSVG([8, 10, 1, 6, 12, 19, 15, 3, 7], { showArr: true, stroke: C.blue, fill: C.blueBg, footer: "Parent of i = floor((i-1)/2)  •  Left = 2i + 1  •  Right = 2i + 2" }),
        },

        /* 30. #109 & #114 Min-Heap Array After Heapify */
        "dm30-minheap-array": {
            title: "Min-Heap Array Representation (After Heapify)",
            render: () => heapArrayStripSVG([1, 3, 8, 6, 12, 19, 15, 10, 7], "Min-Heap Array — Minimum Element Always at Index 0", C.green, C.greenBg),
        },

        /* 31. #110 & #115 Min-Heap Tree After Heapify */
        "dm31-minheap-tree": {
            title: "Min-Heap Tree (After Heapify) — Root = 1",
            render: () => heapTreeSVG([1, 3, 8, 6, 12, 19, 15, 10, 7], { stroke: C.green, fill: C.greenBg, hl: { 0: { st: C.amber, bg: C.amberBg } }, footer: "Every parent <= both children  •  Root [0] = 1 (Global Min)" }),
        },

        /* 32. #111 & #116 Max-Heap Array After Heapify */
        "dm32-maxheap-array": {
            title: "Max-Heap Array Representation (After Heapify)",
            render: () => heapArrayStripSVG([19, 10, 15, 7, 8, 1, 12, 3, 6], "Max-Heap Array — Maximum Element Always at Index 0", C.purple, C.purpleBg),
        },

        /* 33. #112 & #117 Max-Heap Tree After Heapify */
        "dm33-maxheap-tree": {
            title: "Max-Heap Tree (After Heapify) — Root = 19",
            render: () => heapTreeSVG([19, 10, 15, 7, 8, 1, 12, 3, 6], { stroke: C.purple, fill: C.purpleBg, hl: { 0: { st: C.amber, bg: C.amberBg } }, footer: "Every parent >= both children  •  Root [0] = 19 (Global Max)" }),
        },

        /* 34. #118 Heap violation check (14, 13, 10, 7, 6, 5, 2, 1, 9) */
        "dm34-heap-violation": {
            title: "Heap Property Check — Spot the Violation at Node 7 → Child 9!",
            render: () => heapTreeSVG([14, 13, 10, 7, 6, 5, 2, 1, 9], { showIdx: false, stroke: C.blue, fill: C.blueBg, hl: { 3: { st: C.amber, bg: C.amberBg }, 8: { st: C.red, bg: C.redBg } }, footer: "VIOLATION: Child 9 > Parent 7! Not a valid Max-Heap until 9 bubbles up!", footerCol: C.red, footerBg: C.redSoft }),
        },

        /* 35. #121 Odd vs Even Length Median */
        "dm35-median-definition": {
            title: "Median Definition — Odd Length vs Even Length Arrays",
            render() {
                const W = 720, H = 228;
                let s = "";
                s += panel(14, 12, 336, 136, "ODD LENGTH (N = 5)", C.green, C.greenSoft);
                [1, 3, 7, 9, 15].forEach((v, i) => {
                    const hi = i === 2;
                    s += box(34 + i * 60, 52, 52, 34, hi ? C.amber : C.green, hi ? C.amberBg : C.bg, 6, hi ? 2 : 1.3);
                    s += txt(60 + i * 60, 73, String(v), hi ? C.amber : C.text, 12);
                });
                s += pill(34, 102, 296, 30, "Single Middle Element → Median = 7", C.green, C.greenBg, 10.5);

                s += panel(370, 12, 336, 136, "EVEN LENGTH (N = 6)", C.blue, C.blueSoft);
                [1, 3, 5, 7, 9, 10].forEach((v, i) => {
                    const hi = i === 2 || i === 3;
                    s += box(386 + i * 51, 52, 45, 34, hi ? C.amber : C.blue, hi ? C.amberBg : C.bg, 6, hi ? 2 : 1.3);
                    s += txt(408 + i * 51, 73, String(v), hi ? C.amber : C.text, 11.5);
                });
                s += pill(386, 102, 304, 30, "Middle Pair (5, 7) → Avg Median = 6", C.blue, C.blueBg, 10.5);

                s += pill(14, 162, 220, 48, "Lower Median: 1st mid (5)", C.purple, C.purpleSoft, 10);
                s += pill(250, 162, 220, 48, "Upper Median: 2nd mid (7)", C.amber, C.amberSoft, 10);
                s += pill(486, 162, 220, 48, "Average: (5 + 7) / 2 = 6", C.green, C.greenSoft, 10);
                return svgWrap(W, H, s);
            },
        },

        /* 36. #123 Heap Insert Step 1 (Initial Min-Heap) */
        "dm36-heap-ins-1": {
            title: "Min-Heap Insert Step 1 — Initial Min-Heap (9 Nodes)",
            render: () => heapTreeSVG([5, 12, 20, 25, 13, 24, 22, 35, 94], { stroke: C.blue, fill: C.blueBg, footer: "Ready to insert 10 at next available leaf index [9]" }),
        },

        /* 37. #124 Heap Insert Step 2 (Append 10 at leaf) */
        "dm37-heap-ins-2": {
            title: "Min-Heap Insert Step 2 — Append 10 at Next Leaf [9] (Violates Parent 13!)",
            render: () => heapTreeSVG([5, 12, 20, 25, 13, 24, 22, 35, 94, 10], { stroke: C.blue, fill: C.blueBg, hl: { 9: { st: C.red, bg: C.redBg }, 4: { st: C.amber, bg: C.amberBg } }, footer: "10 < parent 13 (and 10 < grandparent 12) → Bubble Up (Sift-Up)!", footerCol: C.amber, footerBg: C.amberSoft }),
        },

        /* 38. #125 Heap Insert Step 3 (After Bubble-Up) */
        "dm38-heap-ins-3": {
            title: "Min-Heap Insert Step 3 — After Sift-Up (10 Swapped With 13, Then 12)",
            render: () => heapTreeSVG([5, 10, 20, 25, 12, 24, 22, 35, 94, 13], { stroke: C.green, fill: C.greenBg, hl: { 1: { st: C.amber, bg: C.amberBg }, 4: { st: C.blue, bg: C.blueBg }, 9: { st: C.blue, bg: C.blueBg } }, footer: "10 > root 5 → STOP! Min-Heap property restored in O(log N) swaps!" }),
        },

        /* 39. #127 Heap Delete-Min Step 1 (Initial) */
        "dm39-heap-del-1": {
            title: "Min-Heap Extract-Min Step 1 — Root 2(0) to Remove, Last Leaf = 20(7)",
            render: () => heapTreeSVG([2, 4, 5, 11, 6, 7, 8, 20], { stroke: C.blue, fill: C.blueBg, hl: { 0: { st: C.red, bg: C.redBg }, 7: { st: C.amber, bg: C.amberBg } }, footer: "Swap root 2 with last leaf 20, then pop 2 from the end" }),
        },

        /* 40. #128 Heap Delete-Min Step 2 (20 at Root) */
        "dm40-heap-del-2": {
            title: "Min-Heap Extract-Min Step 2 — 20 Placed at Root (Violates Children 4 & 5!)",
            render: () => heapTreeSVG([20, 4, 5, 11, 6, 7, 8], { stroke: C.blue, fill: C.blueBg, hl: { 0: { st: C.red, bg: C.redBg }, 1: { st: C.amber, bg: C.amberBg } }, footer: "20 > min(4, 5) → Sift-Down by swapping with smaller child (4), then (6)!", footerCol: C.amber, footerBg: C.amberSoft }),
        },

        /* 41. #129 Heap Delete-Min Step 3 (Restored) */
        "dm41-heap-del-3": {
            title: "Min-Heap Extract-Min Step 3 — After Sift-Down (Min-Heap Restored!)",
            render: () => heapTreeSVG([4, 6, 5, 11, 20, 7, 8], { stroke: C.green, fill: C.greenBg, hl: { 0: { st: C.green, bg: C.greenBg }, 4: { st: C.amber, bg: C.amberBg } }, footer: "20 settled at leaf [4] • Root is now 4 • Total work = O(log N)" }),
        },

        /* 42. #133 Running Median Two-Heap Balance */
        "dm42-two-heaps-median": {
            title: "Running Median — Two-Heap Partition (Max-Heap Lower + Min-Heap Upper)",
            render() {
                const W = 720, H = 186;
                let s = "";
                s += panel(16, 14, 316, 110, "MAX-HEAP (LOWER HALF)", C.purple, C.purpleSoft);
                [10, 8, 5].forEach((v, i) => {
                    s += box(42 + i * 92, 60, 78, 42, i === 0 ? C.amber : C.purple, i === 0 ? C.amberBg : C.bg, 7, i === 0 ? 2 : 1.5);
                    s += txt(81 + i * 92, 85, String(v), i === 0 ? C.amber : C.text, 13);
                });
                s += txt(81, 114, "TOP = 10", C.amber, 9.2);

                s += panel(388, 14, 316, 110, "MIN-HEAP (UPPER HALF)", C.blue, C.blueSoft);
                [12, 15, 20].forEach((v, i) => {
                    s += box(414 + i * 92, 60, 78, 42, i === 0 ? C.amber : C.blue, i === 0 ? C.amberBg : C.bg, 7, i === 0 ? 2 : 1.5);
                    s += txt(453 + i * 92, 85, String(v), i === 0 ? C.amber : C.text, 13);
                });
                s += txt(453, 114, "TOP = 12", C.amber, 9.2);

                s += pill(16, 140, 688, 32, "Equal sizes (3 vs 3)  ⇒  Median = (MaxHeap.top + MinHeap.top) / 2 = (10 + 12) / 2 = 11!", C.green, C.greenBg, 10.8);
                return svgWrap(W, H, s);
            },
        },

        /* 43. #134 Activity Selection Timeline */
        "dm43-activity-selection": {
            title: "Greedy Activity Selection — Earliest Finish Time First",
            render() {
                const W = 720, H = 184;
                let s = "";
                const ox = 56, unit = 64;
                for (let t = 1; t <= 10; t++) {
                    const x = ox + (t - 1) * unit;
                    s += `<line x1="${x}" y1="22" x2="${x}" y2="128" stroke="${C.slate}" stroke-opacity="0.2" stroke-dasharray="3 3"/>`;
                    s += txt(x, 142, String(t), C.muted, 9.5);
                }
                const acts = [
                    { a: 1, b: 2, y: 26, pick: true },
                    { a: 2, b: 3, y: 66, pick: false },
                    { a: 3, b: 6, y: 26, pick: true },
                    { a: 6, b: 7, y: 26, pick: true },
                    { a: 8, b: 9, y: 26, pick: true },
                ];
                acts.forEach((iv) => {
                    const x = ox + (iv.a - 1) * unit;
                    const w = (iv.b - iv.a) * unit;
                    s += box(x, iv.y, w, 30, iv.pick ? C.green : C.red, iv.pick ? C.greenBg : C.redSoft, 6, 1.6, iv.pick ? "" : 'stroke-dasharray="4 3"');
                    s += txt(x + w / 2, iv.y + 19, `(${iv.a},${iv.b})`, iv.pick ? C.text : C.red, 10.5);
                });
                s += txt(ox + 1.5 * unit, 112, "skipped / alt", C.muted, 9);
                s += pill(16, 150, 688, 24, "Selected 4 Non-Overlapping Activities: (1,2), (3,6), (6,7), (8,9)", C.green, C.greenBg, 10.4);
                return svgWrap(W, H, s);
            },
        },

        /* 44. #136 Job Scheduling Min-Heap Trace */
        "dm44-job-heap-trace": {
            title: "Greedy Job Scheduling — Min-Heap Trace Sorted by Deadline",
            render() {
                const W = 720, H = 292;
                let s = "";
                s += pill(14, 10, 692, 26, "Sorted (deadline, profit): (1,5), (3,2), (3,7), (3,1), (5,4), (5,3), (6,8), (8,1)", C.blue, C.blueSoft, 10);
                const steps = [
                    ["(1, 5)", "push 5 → [5]", "size 1 <= 1 OK", C.green],
                    ["(3, 2)", "push 2 → [2, 5]", "size 2 <= 3 OK", C.green],
                    ["(3, 7)", "push 7 → [2, 5, 7]", "size 3 <= 3 OK", C.green],
                    ["(3, 1)", "push 1 → size 4 > 3 → POP 1 → [2, 5, 7]", "DROP MIN (1)!", C.red],
                    ["(5, 4)", "push 4 → [2, 4, 7, 5]", "size 4 <= 5 OK", C.green],
                    ["(5, 3)", "push 3 → [2, 3, 7, 5, 4]", "size 5 <= 5 OK", C.green],
                    ["(6, 8)", "push 8 → [2, 3, 7, 5, 4, 8]", "size 6 <= 6 OK", C.green],
                    ["(8, 1)", "push 1 → [1, 3, 2, 5, 4, 8, 7]", "size 7 <= 8 OK", C.green],
                ];
                steps.forEach(([job, act, stTxt, col], i) => {
                    const y = 44 + i * 26;
                    s += box(14, y, 74, 22, C.amber, C.bg, 5, 1.2) + txt(51, y + 15, job, C.amber, 9.8);
                    s += box(94, y, 424, 22, col, C.bg, 5, 1.1) + txt(106, y + 15, act, C.text, 9.8, "start");
                    s += box(524, y, 182, 22, col, col === C.red ? C.redBg : C.greenSoft, 5, 1.2) + txt(615, y + 15, stTxt, col, 9.5);
                });
                s += pill(14, 258, 692, 26, "Total Profit = sum(heap) = 1 + 3 + 2 + 5 + 4 + 8 + 7 = 30!", C.amber, C.amberBg, 11);
                return svgWrap(W, H, s);
            },
        },

        /* 45. #137 Time Slots Capacity Rule */
        "dm45-job-timeslots": {
            title: "Job Scheduling Invariant — Time Slots 1..8 & Min-Heap Capacity Rule",
            render() {
                const W = 720, H = 136;
                let s = "";
                for (let t = 1; t <= 8; t++) {
                    const x = 24 + (t - 1) * 85;
                    s += box(x, 16, 74, 36, C.blue, C.blueBg, 7, 1.5);
                    s += txt(x + 37, 38, `Slot ${t}`, C.text, 10.5);
                }
                s += pill(24, 66, 672, 26, "Choose at most t jobs among all jobs with deadline <= t", C.amber, C.amberSoft, 10.5);
                s += pill(24, 98, 672, 26, "Keep highest profits in a Min-Heap; pop the smallest whenever heap.size > t!", C.green, C.greenBg, 10.5);
                return svgWrap(W, H, s);
            },
        },

        /* 46. #140 DP fib(5) Pure Tree */
        "dm46-dp-fib5-pure": {
            title: "Pure Recursion Tree for fib(5) — Overlapping Subproblems Exposed",
            render() { return DIAGRAMS["dm13-fib5-tree"].render(); },
        },

        /* 47. #141 DP fib(5) Memoized Storage */
        "dm47-dp-fib5-memo": {
            title: "Memoized fib(5) — Cached Subtrees Retrieved in O(1)",
            render() { return DIAGRAMS["dm15-fib5-memo-trace"].render(); },
        },

        /* 48. #144 Climbing Stairs Tree (Stair 4 -> Stair 0) */
        "dm48-climb-stairs-tree": {
            title: "Climbing Stairs Recursion Tree — From Destination (Stair 4) to Source (Stair 0)",
            render() {
                const W = 720, H = 242;
                let s = "";
                const N = {
                    s4:  { x: 360, y: 32,  w: 112, h: 32, l: "Stair 4", sub: "DESTINATION", st: C.blue, bg: C.blueBg },
                    s3:  { x: 204, y: 102, w: 104, h: 32, l: "Stair 3", sub: "-1 step", st: C.blue, bg: C.blueBg },
                    s2r: { x: 516, y: 102, w: 112, h: 32, l: "Stair 2 ★", sub: "DUPLICATE!", st: C.amber, bg: C.amberBg },
                    s2l: { x: 110, y: 174, w: 112, h: 32, l: "Stair 2 ★", sub: "DUPLICATE!", st: C.amber, bg: C.amberBg },
                    s1m: { x: 292, y: 174, w: 94,  h: 32, l: "Stair 1", sub: "base = 1", st: C.green, bg: C.greenBg },
                    s1r: { x: 446, y: 174, w: 94,  h: 32, l: "Stair 1", sub: "base = 1", st: C.green, bg: C.greenBg },
                    s0r: { x: 586, y: 174, w: 94,  h: 32, l: "Stair 0", sub: "SOURCE = 1", st: C.green, bg: C.greenBg },
                };
                [["s4","s3",C.blue],["s4","s2r",C.amber],["s3","s2l",C.amber],["s3","s1m",C.green],["s2r","s1r",C.green],["s2r","s0r",C.green]].forEach(([a,b,col]) => {
                    s += `<line x1="${N[a].x}" y1="${N[a].y+16}" x2="${N[b].x}" y2="${N[b].y-16}" stroke="${col}" stroke-width="1.7"/>`;
                });
                Object.values(N).forEach((n) => { s += node(n.x, n.y, n.w, n.h, n.l, n.sub, n.st, n.bg, n.st); });
                s += pill(18, 206, 684, 26, "ways(n) = ways(n - 1) + ways(n - 2)  •  Overlapping Stair 2 & Stair 1 → Memoize to O(N)!", C.purple, C.purpleSoft, 10.4);
                return svgWrap(W, H, s);
            },
        },

        /* 49. #147 Perfect Squares Tree (n = 12) */
        "dm49-perfect-squares-12": {
            title: "Minimum Perfect Squares Tree for n = 12 — Overlapping States n=7 and n=2!",
            render() {
                const W = 720, H = 258;
                let s = "";
                const N = {
                    r:   [360, 28, "n = 12", C.blue],
                    a:   [164, 98, "n = 11", C.blue],
                    b:   [406, 98, "n = 8", C.blue],
                    c:   [610, 98, "n = 3", C.blue],
                    a1:  [68,  176, "n = 10", C.slate],
                    a2:  [164, 176, "n = 7 ★", C.amber],
                    a3:  [260, 176, "n = 2 ★", C.purple],
                    b1:  [360, 176, "n = 7 ★", C.amber],
                    b2:  [460, 176, "n = 4", C.green],
                    c1:  [610, 176, "n = 2 ★", C.purple],
                };
                const E = [
                    ["r","a","-1²"],["r","b","-2²"],["r","c","-3²"],
                    ["a","a1","-1²"],["a","a2","-2²"],["a","a3","-3²"],
                    ["b","b1","-1²"],["b","b2","-2²"],["c","c1","-1²"],
                ];
                E.forEach(([p, q, lbl]) => {
                    const A = N[p], B = N[q];
                    s += `<line x1="${A[0]}" y1="${A[1]+14}" x2="${B[0]}" y2="${B[1]-14}" stroke="${B[3]}" stroke-width="1.5"/>`;
                    s += txt((A[0]+B[0])/2, (A[1]+B[1])/2, lbl, C.muted, 9);
                });
                Object.values(N).forEach(([x, y, l, col]) => {
                    const w = 78;
                    s += box(x - w / 2, y - 14, w, 28, col, col === C.amber ? C.amberBg : col === C.purple ? C.purpleBg : col === C.green ? C.greenBg : C.blueBg, 7, 1.5);
                    s += txt(x, y + 4, l, C.text, 10.2);
                });
                s += pill(18, 218, 684, 28, "Optimal: 12 = 4 + 4 + 4 (3 squares)  •  Duplicate states (n=7, n=2) collapse to O(N√N) with DP!", C.green, C.greenBg, 10.3);
                return svgWrap(W, H, s);
            },
        },

        /* 50. #152 Unique Paths 3x3 Grid */
        "dm50-unique-paths-3x3": {
            title: "Unique Paths on 3 × 3 Grid — Start S (0,0) to Destination D (2,2)",
            render() {
                const W = 720, H = 204;
                let s = defsArrows();
                const ox = 54, oy = 32, cw = 58, ch = 46;
                for (let c = 0; c < 3; c++) s += txt(ox + c * cw + cw / 2, 22, `col ${c}`, C.muted, 9.5);
                for (let r = 0; r < 3; r++) {
                    s += txt(ox - 16, oy + r * ch + 27, `r${r}`, C.muted, 9.5);
                    for (let c = 0; c < 3; c++) {
                        const isS = r === 0 && c === 0, isD = r === 2 && c === 2;
                        const st = isS ? C.amber : isD ? C.green : C.blue;
                        const bg = isS ? C.amberBg : isD ? C.greenBg : C.bg;
                        s += box(ox + c * cw + 2, oy + r * ch + 2, cw - 4, ch - 4, st, bg, 6, isS || isD ? 2 : 1.3);
                        s += txt(ox + c * cw + cw / 2, oy + r * ch + 27, isS ? "S" : isD ? "D" : `(${r},${c})`, isS ? C.amber : isD ? C.green : C.muted, isS || isD ? 13 : 10);
                    }
                }
                s += panel(262, 16, 442, 170, "EXAMPLE PATHS (ONLY RIGHT → OR DOWN ↓)", C.green, C.greenSoft);
                const paths = [
                    ["Path 1 (R, R, D, D):", "(0,0) → (0,1) → (0,2) → (1,2) → (2,2)", C.blue],
                    ["Path 2 (D, R, D, R):", "(0,0) → (1,0) → (1,1) → (2,1) → (2,2)", C.amber],
                    ["Path 3 (D, D, R, R):", "(0,0) → (1,0) → (2,0) → (2,1) → (2,2)", C.purple],
                ];
                paths.forEach(([t, p, col], i) => {
                    const y = 56 + i * 40;
                    s += box(276, y, 414, 32, col, C.bg, 6, 1.3);
                    s += txt(288, y + 20, `${t}  ${p}`, col, 9.8, "start");
                });
                return svgWrap(W, H, s);
            },
        },

        /* 51. #174 0/1 Knapsack DP Transition */
        "dm51-knapsack-dp-choice": {
            title: "0/1 Knapsack DP Transition — Reject Item i vs Select Item i",
            render() {
                const W = 720, H = 238;
                let s = defsArrows();
                s += box(196, 14, 328, 52, C.blue, C.blueBg, 10, 1.8);
                s += txt(360, 35, "dp[i][j]", C.text, 12.5);
                s += txt(360, 54, "Max happiness using first i items with budget j", C.blue, 9.8);

                s += arrow(290, 66, 180, 114, "purple", C.purple, 2);
                s += arrow(430, 66, 540, 114, "green", C.green, 2);
                s += txt(360, 96, "max( NO , YES )", C.amber, 10.5);

                s += panel(16, 116, 324, 108, "NO CALL — REJECT ITEM i", C.purple, C.purpleSoft);
                s += box(36, 156, 284, 32, C.purple, C.bg, 7, 1.5) + txt(178, 176, "dp[i - 1][j]", C.text, 11.5);
                s += txt(178, 208, "Previous items with the SAME budget j", C.sub, 9.8);

                s += panel(380, 116, 324, 108, "YES CALL — SELECT ITEM i (if j >= cost[i])", C.green, C.greenSoft);
                s += box(396, 156, 292, 32, C.green, C.greenBg, 7, 1.5) + txt(542, 176, "dp[i - 1][j - cost[i]] + happy[i]", C.text, 10.8);
                s += txt(542, 208, "Remaining budget + current item's happiness", C.sub, 9.8);
                return svgWrap(W, H, s);
            },
        },

        /* 52. #179 Graph intro (0-6) */
        "dm52-graph-intro": {
            title: "Graph Structure — Vertices (Nodes) & Edges (Connections)",
            render: () => graphSVG(680, 224, {
                0: { x: 340, y: 34, lbl: "0", st: C.amber, bg: C.amberBg },
                1: { x: 220, y: 94, lbl: "1" },
                3: { x: 440, y: 94, lbl: "3" },
                2: { x: 220, y: 162, lbl: "2" },
                4: { x: 380, y: 158, lbl: "4", st: C.green, bg: C.greenBg },
                5: { x: 510, y: 158, lbl: "5", st: C.green, bg: C.greenBg },
                6: { x: 445, y: 200, lbl: "6", st: C.purple, bg: C.purpleBg },
            }, [
                { u: 0, v: 1 }, { u: 0, v: 3 }, { u: 1, v: 2 },
                { u: 3, v: 4 }, { u: 3, v: 5 }, { u: 4, v: 5, col: C.green },
                { u: 4, v: 6, col: C.purple }, { u: 5, v: 6, col: C.purple },
            ], { r: 17 }),
        },

        /* 53. #180 Undirected Edge */
        "dm53-undirected-edge": {
            title: "Undirected Edge — Bidirectional Connection Between (i) and (j)",
            render: () => graphSVG(680, 108, {
                i: { x: 230, y: 42, lbl: "i", st: C.blue, bg: C.blueBg },
                j: { x: 450, y: 42, lbl: "j", st: C.blue, bg: C.blueBg },
            }, [{ u: "i", v: "j", col: C.amber, w: "bidirectional" }], { footer: "Adjacency list stores BOTH i → j and j → i" }),
        },

        /* 54. #181 Directed Edge */
        "dm54-directed-edge": {
            title: "Directed Edge — One-Way Connection From (i) to (j)",
            render: () => graphSVG(680, 108, {
                i: { x: 230, y: 42, lbl: "i", st: C.blue, bg: C.blueBg },
                j: { x: 450, y: 42, lbl: "j", st: C.green, bg: C.greenBg },
            }, [{ u: "i", v: "j", dir: true, col: C.green, w: "one-way" }], { footer: "Adjacency list stores ONLY i → j" }),
        },

        /* 55. #182 Connected Graph */
        "dm55-connected-graph": {
            title: "Connected Graph — Single Component (Every Node Reachable From Every Other)",
            render: () => graphSVG(680, 186, {
                1: { x: 160, y: 44, lbl: "1", st: C.green, bg: C.greenBg },
                2: { x: 310, y: 44, lbl: "2", st: C.green, bg: C.greenBg },
                3: { x: 460, y: 44, lbl: "3", st: C.green, bg: C.greenBg },
                4: { x: 460, y: 120, lbl: "4", st: C.green, bg: C.greenBg },
                5: { x: 580, y: 120, lbl: "5", st: C.green, bg: C.greenBg },
            }, [
                { u: 1, v: 2, col: C.green }, { u: 2, v: 3, col: C.green },
                { u: 3, v: 4, col: C.green }, { u: 4, v: 5, col: C.green },
            ], { footer: "1 connected component — a path exists between every pair of vertices" }),
        },

        /* 56. #183 Disconnected Graph */
        "dm56-disconnected-graph": {
            title: "Disconnected Graph — Multiple Separate Connected Components",
            render: () => graphSVG(680, 186, {
                1: { x: 130, y: 44, lbl: "1", st: C.blue, bg: C.blueBg },
                2: { x: 250, y: 44, lbl: "2", st: C.blue, bg: C.blueBg },
                3: { x: 130, y: 118, lbl: "3", st: C.amber, bg: C.amberBg },
                4: { x: 430, y: 44, lbl: "4", st: C.purple, bg: C.purpleBg },
                5: { x: 550, y: 44, lbl: "5", st: C.purple, bg: C.purpleBg },
                6: { x: 430, y: 118, lbl: "6", st: C.red, bg: C.redBg },
            }, [
                { u: 1, v: 2, col: C.blue }, { u: 4, v: 5, col: C.purple },
            ], { footer: "4 disconnected components: {1,2}, {3}, {4,5}, {6} — outer loop over all vertices required!" }),
        },

        /* 57. #184 Weighted Edge City A - 6 - City B */
        "dm57-weighted-edge": {
            title: "Weighted Edge — Cost / Distance Label Attached to an Edge",
            render: () => graphSVG(680, 114, {
                a: { x: 200, y: 44, lbl: "City A", pill: true, w: 92, h: 34, st: C.blue, bg: C.blueBg },
                b: { x: 480, y: 44, lbl: "City B", pill: true, w: 92, h: 34, st: C.green, bg: C.greenBg },
            }, [{ u: "a", v: "b", col: C.amber, w: "weight = 6" }], { footer: "Weighted graphs store pairs (neighbor, weight) in adjacency lists" }),
        },

        /* 58. #185 Undirected Cyclic Graph */
        "dm58-cyclic-undirected": {
            title: "Cyclic Undirected Graph — Closed Loop (2 — 4 — 3 — 2)",
            render: () => graphSVG(680, 194, {
                1: { x: 130, y: 52, lbl: "1" },
                2: { x: 270, y: 52, lbl: "2", st: C.amber, bg: C.amberBg },
                4: { x: 420, y: 52, lbl: "4", st: C.amber, bg: C.amberBg },
                5: { x: 560, y: 52, lbl: "5" },
                3: { x: 345, y: 128, lbl: "3", st: C.amber, bg: C.amberBg },
            }, [
                { u: 1, v: 2 }, { u: 2, v: 4, col: C.amber }, { u: 4, v: 5 },
                { u: 2, v: 3, col: C.amber }, { u: 4, v: 3, col: C.amber },
            ], { footer: "Cycle detected: 2 → 4 → 3 → 2 returns to a visited non-parent vertex!" }),
        },

        /* 59. #186 Acyclic Undirected Graph (Tree) */
        "dm59-acyclic-tree": {
            title: "Acyclic Connected Undirected Graph (Tree — Zero Cycles)",
            render: () => graphSVG(680, 194, {
                1: { x: 190, y: 52, lbl: "1", st: C.green, bg: C.greenBg },
                x: { x: 340, y: 52, lbl: "x", st: C.blue, bg: C.blueBg },
                2: { x: 490, y: 52, lbl: "2", st: C.green, bg: C.greenBg },
                4: { x: 270, y: 128, lbl: "4", st: C.green, bg: C.greenBg },
                3: { x: 410, y: 128, lbl: "3", st: C.green, bg: C.greenBg },
            }, [
                { u: 1, v: "x", col: C.green }, { u: "x", v: 2, col: C.green },
                { u: "x", v: 4, col: C.green }, { u: "x", v: 3, col: C.green },
            ], { footer: "A connected acyclic graph with V vertices always has exactly V - 1 edges (a Tree)" }),
        },

        /* 60. #187 Directed Cyclic Graph */
        "dm60-directed-cyclic": {
            title: "Directed Cyclic Graph — Directed Loop (1 → 4 → 3 → 1)",
            render: () => graphSVG(680, 200, {
                1: { x: 240, y: 48, lbl: "1", st: C.red, bg: C.redBg },
                3: { x: 420, y: 48, lbl: "3", st: C.red, bg: C.redBg },
                2: { x: 150, y: 128, lbl: "2" },
                4: { x: 330, y: 128, lbl: "4", st: C.red, bg: C.redBg },
                5: { x: 510, y: 128, lbl: "5" },
            }, [
                { u: 3, v: 1, dir: true, col: C.red },
                { u: 1, v: 2, dir: true },
                { u: 1, v: 4, dir: true, col: C.red },
                { u: 3, v: 4, dir: true, col: C.amber },
                { u: 2, v: 4, dir: true },
                { u: 4, v: 5, dir: true },
            ], { footer: "Directed edges enforce one-way flow — track recursion stack to detect true directed cycles" }),
        },

        /* 61. #188 DAG (Directed Acyclic Graph) */
        "dm61-dag-example": {
            title: "Directed Acyclic Graph (DAG) — All Arrows Flow Forward Without Loops",
            render: () => graphSVG(680, 194, {
                1: { x: 180, y: 50, lbl: "1", st: C.green, bg: C.greenBg },
                2: { x: 340, y: 50, lbl: "2", st: C.green, bg: C.greenBg },
                3: { x: 500, y: 50, lbl: "3", st: C.green, bg: C.greenBg },
                4: { x: 260, y: 128, lbl: "4", st: C.green, bg: C.greenBg },
            }, [
                { u: 1, v: 2, dir: true, col: C.green }, { u: 2, v: 3, dir: true, col: C.green },
                { u: 1, v: 4, dir: true, col: C.green }, { u: 2, v: 4, dir: true, col: C.green },
            ], { footer: "DAG: no directed cycle exists → supports Topological Sorting & DP on Graphs!" }),
        },

        /* 62. #189 Degree of Vertex x (Undirected) */
        "dm62-vertex-degree": {
            title: "Vertex Degree (Undirected) — Degree(x) = 5 Incident Edges",
            render: () => graphSVG(680, 206, {
                18: { x: 250, y: 40, lbl: "18" },
                1:  { x: 430, y: 40, lbl: "1" },
                x:  { x: 340, y: 98, lbl: "x", st: C.amber, bg: C.amberBg },
                2:  { x: 490, y: 98, lbl: "2" },
                4:  { x: 250, y: 152, lbl: "4" },
                3:  { x: 430, y: 152, lbl: "3" },
            }, [
                { u: 18, v: "x", col: C.amber }, { u: 1, v: "x", col: C.amber },
                { u: "x", v: 2, col: C.amber }, { u: "x", v: 4, col: C.amber }, { u: "x", v: 3, col: C.amber },
            ], { footer: "Degree(x) = 5 (number of edges connected to x)  •  Sum of all degrees = 2|E|" }),
        },

        /* 63. #190 In-Degree vs Out-Degree */
        "dm63-indegree-outdegree": {
            title: "Directed Graph Degrees — In-Degree(x) = 2  •  Out-Degree(x) = 2",
            render: () => graphSVG(680, 204, {
                A: { x: 170, y: 48, lbl: "A", st: C.green, bg: C.greenBg },
                x: { x: 340, y: 48, lbl: "x", st: C.amber, bg: C.amberBg },
                B: { x: 510, y: 48, lbl: "B", st: C.green, bg: C.greenBg },
                1: { x: 260, y: 132, lbl: "1", st: C.purple, bg: C.purpleBg },
                2: { x: 420, y: 132, lbl: "2", st: C.purple, bg: C.purpleBg },
                3: { x: 550, y: 132, lbl: "3" },
            }, [
                { u: "A", v: "x", dir: true, col: C.green },
                { u: "B", v: "x", dir: true, col: C.green },
                { u: "x", v: 1, dir: true, col: C.purple },
                { u: "x", v: 2, dir: true, col: C.purple },
                { u: 2, v: 3, dir: true, col: C.blue },
            ], { footer: "Green arrows IN → In-Degree(x) = 2   •   Purple arrows OUT → Out-Degree(x) = 2" }),
        },

        /* 64. #191 Simple 4-cycle A-B-D-C */
        "dm64-simple-square": {
            title: "4-Vertex Undirected Cycle Graph — A — B — D — C — A",
            render: () => graphSVG(680, 180, {
                A: { x: 240, y: 42, lbl: "A" }, B: { x: 440, y: 42, lbl: "B" },
                C: { x: 240, y: 132, lbl: "C" }, D: { x: 440, y: 132, lbl: "D" },
            }, [
                { u: "A", v: "B" }, { u: "B", v: "D" }, { u: "D", v: "C" }, { u: "C", v: "A" },
            ]),
        },

        /* 65. #192 Graph for Adjacency Matrix / List */
        "dm65-graph-repr-1": {
            title: "Sample 6-Vertex Undirected Graph (For Adjacency Representation)",
            render: () => graphSVG(680, 184, {
                1: { x: 160, y: 46, lbl: "1" },
                3: { x: 300, y: 46, lbl: "3" },
                4: { x: 440, y: 46, lbl: "4" },
                6: { x: 560, y: 46, lbl: "6" },
                2: { x: 160, y: 134, lbl: "2" },
                5: { x: 300, y: 134, lbl: "5" },
            }, [
                { u: 1, v: 3 }, { u: 3, v: 4 }, { u: 4, v: 6 },
                { u: 1, v: 2 }, { u: 1, v: 5 }, { u: 2, v: 5 }, { u: 3, v: 5 }, { u: 4, v: 5 },
            ]),
        },

        /* 66. #193 Adjacency List Graph */
        "dm66-graph-repr-2": {
            title: "6-Vertex Undirected Graph — Adjacency List Walkthrough",
            render: () => graphSVG(680, 184, {
                1: { x: 220, y: 46, lbl: "1" },
                2: { x: 340, y: 46, lbl: "2" },
                5: { x: 160, y: 134, lbl: "5" },
                3: { x: 280, y: 134, lbl: "3" },
                4: { x: 410, y: 134, lbl: "4" },
                6: { x: 540, y: 134, lbl: "6" },
            }, [
                { u: 1, v: 2 }, { u: 1, v: 5 }, { u: 1, v: 3 },
                { u: 2, v: 3 }, { u: 5, v: 3 }, { u: 3, v: 4 }, { u: 4, v: 6 },
            ]),
        },

        /* 67. #194 Weighted Adjacency List Graph */
        "dm67-weighted-graph-4": {
            title: "Weighted Undirected Graph — Edge List (u, v, weight)",
            render: () => graphSVG(680, 186, {
                1: { x: 230, y: 46, lbl: "1" },
                2: { x: 450, y: 46, lbl: "2" },
                3: { x: 230, y: 138, lbl: "3" },
                4: { x: 450, y: 138, lbl: "4" },
            }, [
                { u: 1, v: 2, w: 5, col: C.amber },
                { u: 1, v: 3, w: 7, col: C.amber },
                { u: 1, v: 4, w: "wt", col: C.purple },
                { u: 3, v: 4, w: 9, col: C.amber },
            ]),
        },

        /* 68. #195 BFS 7-Node Graph (0..6) */
        "dm68-bfs-graph-7": {
            title: "BFS Level-Order Traversal Graph (Nodes 0..6)",
            render: () => graphSVG(680, 224, {
                0: { x: 190, y: 38, lbl: "0", st: C.amber, bg: C.amberBg },
                1: { x: 340, y: 38, lbl: "1" },
                2: { x: 490, y: 38, lbl: "2" },
                3: { x: 190, y: 112, lbl: "3" },
                4: { x: 340, y: 112, lbl: "4" },
                5: { x: 490, y: 112, lbl: "5" },
                6: { x: 340, y: 186, lbl: "6", st: C.green, bg: C.greenBg },
            }, [
                { u: 0, v: 1 }, { u: 1, v: 2 }, { u: 0, v: 3 }, { u: 1, v: 4 },
                { u: 3, v: 4 }, { u: 4, v: 5 }, { u: 4, v: 6 },
            ]),
        },

        /* 69. #197 Shortest Path Unweighted Graph (0..7) */
        "dm69-shortest-path-8": {
            title: "Unweighted Shortest Path Graph (Nodes 0..7)",
            render: () => graphSVG(680, 214, {
                0: { x: 160, y: 40, lbl: "0", st: C.amber, bg: C.amberBg },
                4: { x: 380, y: 40, lbl: "4" },
                1: { x: 120, y: 108, lbl: "1" },
                3: { x: 310, y: 108, lbl: "3" },
                5: { x: 440, y: 108, lbl: "5" },
                6: { x: 560, y: 108, lbl: "6" },
                2: { x: 240, y: 176, lbl: "2" },
                7: { x: 440, y: 176, lbl: "7", st: C.green, bg: C.greenBg },
            }, [
                { u: 0, v: 4 }, { u: 0, v: 1 }, { u: 1, v: 3 }, { u: 1, v: 2 },
                { u: 4, v: 3 }, { u: 4, v: 5 }, { u: 3, v: 2 }, { u: 3, v: 5 },
                { u: 5, v: 6 }, { u: 5, v: 7 },
            ]),
        },

        /* 70. #199 Multi-Source BFS (S1, S2, S3 -> dst) */
        "dm70-multisource-bfs": {
            title: "Multi-Source BFS — Nearest Source Among S1(10), S2(1), S3(5) to dst(9)",
            render: () => graphSVG(680, 224, {
                12: { x: 100, y: 40, lbl: "12" },
                10: { x: 230, y: 40, lbl: "10", sub: "S1", st: C.amber, bg: C.amberBg },
                11: { x: 360, y: 40, lbl: "11" },
                8:  { x: 230, y: 106, lbl: "8" },
                1:  { x: 360, y: 106, lbl: "1", sub: "S2", st: C.amber, bg: C.amberBg },
                2:  { x: 480, y: 106, lbl: "2" },
                9:  { x: 600, y: 106, lbl: "9", sub: "dst", subC: C.green, st: C.green, bg: C.greenBg },
                7:  { x: 230, y: 174, lbl: "7" },
                6:  { x: 330, y: 174, lbl: "6" },
                5:  { x: 430, y: 174, lbl: "5", sub: "S3", st: C.amber, bg: C.amberBg },
                4:  { x: 525, y: 174, lbl: "4" },
                3:  { x: 615, y: 174, lbl: "3" },
            }, [
                { u: 12, v: 10 }, { u: 10, v: 11 }, { u: 10, v: 8 },
                { u: 8, v: 1 }, { u: 1, v: 2, col: C.green }, { u: 2, v: 9, col: C.green },
                { u: 8, v: 7 }, { u: 7, v: 6 }, { u: 6, v: 5 }, { u: 5, v: 4 }, { u: 4, v: 3 }, { u: 2, v: 5 },
            ], { r: 16 }),
        },

        /* 71. #206 Weighted Graph 1..5 (MST Example 1) */
        "dm71-mst-example-1": {
            title: "Weighted Graph (Nodes 1..5) — MST Edge Selection",
            render: () => graphSVG(680, 200, {
                1: { x: 180, y: 44, lbl: "1" },
                2: { x: 340, y: 44, lbl: "2" },
                3: { x: 500, y: 44, lbl: "3" },
                4: { x: 220, y: 140, lbl: "4" },
                5: { x: 460, y: 140, lbl: "5" },
            }, [
                { u: 1, v: 2, w: 1, col: C.green }, { u: 2, v: 3, w: 1, col: C.green },
                { u: 1, v: 4, w: 1, col: C.green }, { u: 1, v: 5, w: 2, col: C.slate, dash: "4 3" },
                { u: 2, v: 5, w: 1, col: C.green }, { u: 3, v: 5, w: 1, col: C.slate, dash: "4 3" },
                { u: 4, v: 5, w: 1, col: C.slate, dash: "4 3" },
            ], { footer: "Green edges form an MST of 4 edges (V - 1 = 4) with minimum total weight = 4" }),
        },

        /* 72. #207 Weighted Graph 1..5 (Alternate Layout) */
        "dm72-mst-example-2": {
            title: "Weighted 5-Node Graph — Comparing Minimum vs Redundant Edges",
            render: () => graphSVG(680, 210, {
                1: { x: 340, y: 36, lbl: "1", st: C.amber, bg: C.amberBg },
                2: { x: 190, y: 102, lbl: "2" },
                3: { x: 490, y: 102, lbl: "3" },
                4: { x: 220, y: 168, lbl: "4" },
                5: { x: 460, y: 168, lbl: "5" },
            }, [
                { u: 1, v: 2, w: 1, col: C.green }, { u: 1, v: 3, w: 2, col: C.slate, dash: "4 3" },
                { u: 2, v: 3, w: 1, col: C.green }, { u: 2, v: 4, w: 1, col: C.green },
                { u: 3, v: 5, w: 1, col: C.green }, { u: 4, v: 5, w: 1, col: C.amber },
            ], { r: 17 }),
        },

        /* 73. #208 Weighted 8-Node Graph (MST / Shortest Path) */
        "dm73-mst-8node": {
            title: "8-Vertex Weighted Graph (Nodes 1..8) — Multiple Equal-Weight Paths",
            render: () => graphSVG(680, 224, {
                1: { x: 180, y: 40, lbl: "1", st: C.amber, bg: C.amberBg },
                2: { x: 340, y: 40, lbl: "2" },
                3: { x: 500, y: 40, lbl: "3" },
                6: { x: 100, y: 118, lbl: "6" },
                5: { x: 250, y: 118, lbl: "5" },
                4: { x: 410, y: 118, lbl: "4" },
                8: { x: 570, y: 118, lbl: "8" },
                7: { x: 410, y: 188, lbl: "7" },
            }, [
                { u: 1, v: 2, w: 1 }, { u: 2, v: 3, w: 1 }, { u: 1, v: 6, w: 1 },
                { u: 1, v: 5, w: 1 }, { u: 2, v: 4, w: 1 }, { u: 5, v: 4, w: 1 },
                { u: 3, v: 8, w: 1 }, { u: 3, v: 4, w: 1 }, { u: 4, v: 7, w: 1 }, { u: 7, v: 8, w: 1 },
            ], { r: 17 }),
        },

        /* 74. #210 Dijkstra Cities 0..6 */
        "dm74-dijkstra-cities": {
            title: "Dijkstra's Algorithm — Weighted City Road Network (City 0 to City 6)",
            render: () => graphSVG(700, 212, {
                0: { x: 96,  y: 44, lbl: "City 0", pill: true, w: 72, h: 30, st: C.amber, bg: C.amberBg },
                3: { x: 300, y: 44, lbl: "City 3", pill: true, w: 72, h: 30 },
                4: { x: 500, y: 44, lbl: "City 4", pill: true, w: 72, h: 30 },
                1: { x: 96,  y: 140, lbl: "City 1", pill: true, w: 72, h: 30 },
                2: { x: 300, y: 140, lbl: "City 2", pill: true, w: 72, h: 30 },
                5: { x: 470, y: 140, lbl: "City 5", pill: true, w: 72, h: 30 },
                6: { x: 624, y: 140, lbl: "City 6", pill: true, w: 72, h: 30, st: C.green, bg: C.greenBg },
            }, [
                { u: 0, v: 3, w: 40, col: C.red, dash: "4 3" },
                { u: 0, v: 1, w: 10, col: C.green },
                { u: 1, v: 2, w: 10, col: C.green },
                { u: 2, v: 3, w: 10, col: C.green },
                { u: 3, v: 4, w: 2, col: C.green },
                { u: 4, v: 5, w: 3, col: C.green },
                { u: 4, v: 6, w: 8, col: C.amber },
                { u: 5, v: 6, w: 3, col: C.green },
            ], { footer: "Shortest path 0 → 1 → 2 → 3 → 4 → 5 → 6 costs 10+10+10+2+3+3 = 38 (beats direct 40!)" }),
        },

        /* 75. #212 Directed Graph with Cycle (Topo impossible) */
        "dm75-topo-cycle": {
            title: "Directed Graph With Cycle — Topological Sort Impossible!",
            render: () => graphSVG(680, 198, {
                1: { x: 150, y: 46, lbl: "1" },
                3: { x: 340, y: 46, lbl: "3", st: C.red, bg: C.redBg },
                4: { x: 520, y: 46, lbl: "4", st: C.red, bg: C.redBg },
                2: { x: 240, y: 132, lbl: "2", st: C.red, bg: C.redBg },
                5: { x: 430, y: 132, lbl: "5" },
            }, [
                { u: 1, v: 3, dir: true },
                { u: 1, v: 2, dir: true },
                { u: 3, v: 4, dir: true, col: C.red },
                { u: 4, v: 2, dir: true, col: C.red },
                { u: 2, v: 3, dir: true, col: C.red },
                { u: 2, v: 5, dir: true },
            ], { footer: "Cycle 3 → 4 → 2 → 3 has no zero in-degree start → NO valid topological order!" }),
        },

        /* 76. #213 Valid DAG for Topological Sort (1..5) */
        "dm76-topo-dag-5": {
            title: "Valid DAG (Nodes 1..5) — Valid Topological Order: 1 → 2 → 3 → 4 → 5",
            render: () => graphSVG(680, 198, {
                1: { x: 160, y: 48, lbl: "1", st: C.amber, bg: C.amberBg },
                2: { x: 340, y: 48, lbl: "2", st: C.blue, bg: C.blueBg },
                5: { x: 520, y: 48, lbl: "5", st: C.green, bg: C.greenBg },
                3: { x: 230, y: 132, lbl: "3", st: C.blue, bg: C.blueBg },
                4: { x: 420, y: 132, lbl: "4", st: C.green, bg: C.greenBg },
            }, [
                { u: 1, v: 2, dir: true, col: C.green },
                { u: 2, v: 5, dir: true, col: C.green },
                { u: 1, v: 3, dir: true, col: C.blue },
                { u: 2, v: 4, dir: true, col: C.blue },
                { u: 3, v: 4, dir: true, col: C.blue },
            ], { footer: "Every directed edge u → v places u BEFORE v in the topological ordering" }),
        },

        /* 77. #215 Task Dependency DAG (TD -> TA -> TC -> TB) */
        "dm77-topo-tasks": {
            title: "Task Dependency DAG — TD → TA → TC → TB (Unique Topological Order)",
            render: () => graphSVG(680, 198, {
                TD: { x: 140, y: 80, lbl: "TD", pill: true, w: 62, h: 34, st: C.amber, bg: C.amberBg },
                TA: { x: 290, y: 80, lbl: "TA", pill: true, w: 62, h: 34, st: C.blue, bg: C.blueBg },
                TC: { x: 440, y: 44, lbl: "TC", pill: true, w: 62, h: 34, st: C.purple, bg: C.purpleBg },
                TB: { x: 560, y: 112, lbl: "TB", pill: true, w: 62, h: 34, st: C.green, bg: C.greenBg },
            }, [
                { u: "TD", v: "TA", dir: true, col: C.amber },
                { u: "TA", v: "TC", dir: true, col: C.purple },
                { u: "TA", v: "TB", dir: true, col: C.blue },
                { u: "TC", v: "TB", dir: true, col: C.green },
            ], { footer: "Edges: TD→TA, TA→TB, TA→TC, TC→TB  ⇒  Unique valid order: TD, TA, TC, TB!" }),
        },
    };

    const hydrateDsaMyDiagrams = () => {
        document.querySelectorAll(".cs-diagram[data-cs-diagram]").forEach((el) => {
            const spec = DIAGRAMS[el.dataset.csDiagram];
            if (!spec || !spec.render) return;
            const stageHTML = spec.render();
            if (!stageHTML) return;
            el.innerHTML =
                `<div class="cs-diagram-title">${esc(spec.title)}</div>` +
                `<div class="cs-diagram-stage">${stageHTML}</div>`;
        });
    };

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", hydrateDsaMyDiagrams);
    } else {
        hydrateDsaMyDiagrams();
    }
})();
