    // ---------- ready-made sets for lessons 17 to 38 ----------
    // places are given as seen on screen: u runs left to right, v runs away from us to towards us
    const gv = (u, v) => [v + u / 2, v - u / 2], grp = (l, a, o) => Object.assign(l, { a: a }, o || {});
    const St = {
      phone: (u, v, face, cap, val, o) => { const [x, y] = gv(u, v); o = o || {}; const i = I(x - 2.3, y - 1.65, 4.6, 3.3, o.label || 'Your phone'), p = PH(x - 1.8, y - 0.45, 0, face, cap, val, Object.assign({ k: 0.82 }, o)); return grp([i, p], p.a, { g: i.a }); },
      server: (u, v, label, name, o) => { const [x, y] = gv(u, v), i = I(x - 2.2, y - 2.1, 4.4, 4.2, label), p = SV(x - 1.25, y - 1.1, 0, name, o); return grp([i, p], p.a, { g: i.a }); },
      desk: (u, v, label, name, title, rows, o) => { const [x, y] = gv(u, v); o = o || {}; const i = I(x - 3.8, y - 2.8, 7.6, 5.6, label), p = o.db ? DB(x - 1.6, y - 1.1, 0, name, o) : SV(x - 3.1, y - 2.1, 0, name, o), b = BD(x - 3.3, y + 1.5, 0, 6.6, o.h || 2.9, title, rows); return grp([i, p, b], p.a, { g: i.a, on: up(b.a, 0.2) }); },
      board: (u, v, label, title, rows, w, h) => { const [x, y] = gv(u, v), i = I(x - w / 2 - 0.6, y - 1.6, w + 1.2, 3.2, label), b = BD(x - w / 2, y - 0.2, 0, w, h, title, rows); return grp([i, b], up(b.a, 0.2), { g: i.a }); },
      db: (u, v, label, name, o) => { const [x, y] = gv(u, v), i = I(x - 2.1, y - 2.1, 4.2, 4.2, label), p = DB(x, y, 0, name, o); return grp([i, p], p.a, { g: i.a }); },
      gate: (u, v, label, o) => { const [x, y] = gv(u, v), i = I(x - 2.3, y - 1.9, 4.6, 3.8, label), p = GW(x - 1.5, y - 0.65, o); return grp([i, p], p.a, { g: i.a }); },
      tower: (u, v, label, o) => { const [x, y] = gv(u, v), i = I(x - 1.9, y - 1.9, 3.8, 3.8, label), p = TW(x - 0.75, y - 0.75, 0, '', o); return grp([i, p], up(p.a, 0.6), { g: i.a }); },
      // an object in the program: a labelled block; o.on makes the block (not its plate) appear and leave
      obj: (u, v, label, face, o) => { const [x, y] = gv(u, v); o = o || {}; const i = I(x - 2.1, y - 2.1, 4.2, 4.2, label), h = o.h || 2.4, p = B(x - 1.25, y - 1.25, 0, 2.5, 2.5, h, o.pal || 'cream', Object.assign({}, o, { face: face, size: Math.min(o.size || 12.5, 56 / (0.6 * Math.max.apply(null, (Array.isArray(face) ? face.map((f) => f[1]) : [String(face)]).map((f) => f.length)))) })); return grp([i, p], p.a, { g: i.a }); },
      tray: (u, v, label, n) => { const [x, y] = gv(u, v), w = n * 1.25 + 1, i = I(x - w / 2 - 0.5, y - 1.7, w + 1, 3.4, label), t = B(x - w / 2, y - 0.9, 0, w, 1.8, 0.3, 'dark', { L: 0.5 }), p = (k) => [x + w / 2 - 1.4 - k * 1.25, y - 0.4]; return grp([i, t], [x, y, 0.9], { g: i.a, sl: (k) => [p(k)[0] + 0.4, p(k)[1] + 0.4, 0.9], job: (k, a, b, pal) => B(p(k)[0], p(k)[1], 0.3, 0.8, 0.8, 0.6, pal || 'hot', { on: [a, b] }) }); }
    };
    // a plate with a grid of small blocks: f(n) gives each block's look, or nothing to leave the place empty
    St.grid = (u, v, cols, rows, label, f, o) => { o = o || {}; const c = o.c || 2.4, b = c - 0.55, [x, y] = gv(u, v), w = cols * c + 0.65, d = rows * c + 0.65, i = I(x - w / 2, y - d / 2, w, d, label), at = (n) => [x - w / 2 + 0.6 + (n % cols) * c, y - d / 2 + 0.6 + Math.floor(n / cols) * c], h = (n) => (f(n) || {}).h || o.h || 1.3, it = []; for (let n = 0; n < cols * rows; n++) { let e = f(n); if (e && rows > 1 && e.face) { e = Object.assign({ top: e.face }, e); delete e.face; } if (e) it.push(B(at(n)[0], at(n)[1], 0, b, b, h(n), e.pal || 'cream', Object.assign({ size: Math.min(12, (b * 26 - 6) / (0.6 * Math.max(1, String(e.face || e.top || '').length))) }, e))); } return grp([i, it], [x, y, o.h || 1.3], { g: i.a, w: (n) => [at(n)[0] + b / 2, at(n)[1] + b / 2, h(n)] }); };
    // Q(wide, tall): the lessons page is wide, the reels are tall. Each scene says where its parts stand in both
    const Q = (u, v) => [u, v];
    const pt = (p) => p.a || p;
    const go = (label, t, dt, list, pal) => TK(label, list.map((p, i) => [t + i * dt, pt(p)]), pal);
    const say = (p, text, a, b, kind) => NT(pt(p), text, a, b == null ? TT : b, kind);
    const link = (...l) => W(l.map((p) => p.g || p));
    // a drawn thing that slides: [[second, [dx, dy, dz]], ...]
    const slide = (it, way) => Object.assign({}, it, { s: '<g data-w="' + [[-9, [0, 0, 0]], ...way].map(([t, d]) => [t, ((d[0] - d[1]) * KX * U).toFixed(1), ((d[0] + d[1]) * KY * U - (d[2] || 0) * U).toFixed(1)].join(',')).join(' ') + '" data-stay="1">' + it.s + '</g>' });
