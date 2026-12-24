    // ---------- scene engine: a small isometric drawing kit (SVG strings) ----------
    const U = 26, KX = 0.866, KY = 0.5, TT = 9;
    let bb = [0, 0, 0, 0], kf = '', uid = 0, kp = 'k', rc = 0;
    const warn = [];
    const fits = (spec, cap, what) => { (typeof spec === 'string' ? [[0, spec]] : spec).forEach((v) => { if (v[1].length > cap) warn.push(what + ' too long (' + v[1].length + '>' + Math.floor(cap) + '): ' + v[1]); }); };
    const P = (x, y, z) => {
      const sx = (x - y) * KX * U, sy = (x + y) * KY * U - (z || 0) * U;
      if (sx < bb[0]) bb[0] = sx; if (sx > bb[2]) bb[2] = sx; if (sy < bb[1]) bb[1] = sy; if (sy > bb[3]) bb[3] = sy;
      return [Math.round(sx * 10) / 10, Math.round(sy * 10) / 10];
    };
    const pts = (a) => a.map((p) => p[0] + ',' + p[1]).join(' ');
    const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    // palettes: top, left face, right face, outline, ink
    const PAL = {
      slab: ['#EFE3D0', '#D6C4AA', '#C0AB8F', '#2B1B12', '#2B1B12'],
      cream: ['#FBF4E8', '#E6D8C3', '#D0BFA6', '#2B1B12', '#2B1B12'],
      hot: ['#FFA466', '#FD7F2D', '#D9601A', '#2B1B12', '#2B1B12'],
      dark: ['#54402F', '#33251B', '#241912', '#0E0806', '#F6EFE4'],
      bad: ['#F58A8D', '#E5565B', '#BE3D42', '#2B1B12', '#2B1B12'],
      ok: ['#8BE3B8', '#4FC48F', '#379C6E', '#2B1B12', '#2B1B12'],
      off: ['#8A7868', '#6B5B4E', '#574A3F', '#2B1B12', '#F6EFE4']
    };
    const INK = { '!': '#FD7F2D', '^': '#4FC48F', '`': '#F0666A', '~': '#9A8878' };
    const pct = (t) => Math.max(0, Math.min(100, Math.round((t / TT) * 1000) / 10));
    // visible only between t0 and t1 seconds of the loop; without motion, the end state shows
    const fade = (t0, t1) => {
      if (t0 <= 0 && t1 >= TT) return '';
      const n = kp + uid++; let s = '';
      s += t0 <= 0 ? '0%{opacity:1}' : '0%,' + pct(t0) + '%{opacity:0}' + pct(t0 + 0.3) + '%{opacity:1}';
      s += t1 >= TT ? '100%{opacity:1}' : pct(t1 - 0.3) + '%{opacity:1}' + pct(t1) + '%,100%{opacity:0}';
      kf += '@keyframes ' + n + '{' + s + '}';
      return ' style="animation:' + n + ' ' + TT + 's linear infinite;opacity:' + (t1 >= TT ? 1 : 0) + '"';
    };
    const gOn = (o, s) => (o && o.on ? '<g' + fade(o.on[0], o.on[1]) + '>' + s + '</g>' : s);
    const mL = (p) => 'matrix(.866,.5,0,1,' + p[0] + ',' + p[1] + ')';
    const mR = (p) => 'matrix(.866,-.5,0,1,' + p[0] + ',' + p[1] + ')';
    const mT = (p) => 'matrix(.866,.5,-.866,.5,' + p[0] + ',' + p[1] + ')';
    // text that can change during the loop: 'text' or [[t, 'text'], ...]; first char may pick a colour
    const txt = (spec, m, size, fill, o) => {
      o = o || {};
      const a = typeof spec === 'string' ? [[0, spec]] : spec;
      return a.map((v, i) => {
        let str = v[1], f = fill;
        if (INK[str[0]]) { f = INK[str[0]]; str = str.slice(1); }
        if (!str) return '';
        return '<text transform="' + m + '" font-size="' + size + '" fill="' + f + '" font-weight="' + (o.w || 600) + '" text-anchor="' + (o.anchor || 'middle') + '" dominant-baseline="central" font-family="' + (o.mono ? "'Geist Mono',monospace" : "'Geist',sans-serif") + '"' + (o.ls ? ' letter-spacing="' + o.ls + '"' : '') + (o.halo ? ' stroke="#2B1B12" stroke-width="3" paint-order="stroke" stroke-linejoin="round"' : '') + (a.length > 1 || v[0] > 0 ? fade(v[0], i + 1 < a.length ? a[i + 1][0] : TT) : '') + '>' + esc(str) + '</text>';
      }).join('');
    };
    const prism = (x, y, z, w, d, h, pal) => {
      const c = PAL[pal];
      const A = P(x, y, z + h), B = P(x + w, y, z + h), C = P(x + w, y + d, z + h), D = P(x, y + d, z + h), E = P(x, y + d, z), F = P(x + w, y + d, z), G = P(x + w, y, z);
      return '<g stroke="' + c[3] + '" stroke-width="1.5" stroke-linejoin="round"><polygon points="' + pts([D, C, F, E]) + '" fill="' + c[1] + '"/><polygon points="' + pts([B, C, F, G]) + '" fill="' + c[2] + '"/><polygon points="' + pts([A, B, C, D]) + '" fill="' + c[0] + '"/></g>';
    };
    const fx = (o, draw) => ((o && o.fx) || []).map((f) => '<g' + fade(f[1], f[2]) + '>' + draw(f[0]) + '</g>').join('');
    // a quad on a left-facing wall (the plane y = const)
    const fq = (x0, x1, y, z0, z1, fill, stroke) => '<polygon points="' + pts([P(x0, y, z1), P(x1, y, z1), P(x1, y, z0), P(x0, y, z0)]) + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="1.2"' : '') + '/>';
    const item = (L, d, s, a, o) => ({ L: o && o.L != null ? o.L : L, d: o && o.d != null ? o.d : d, s: gOn(o, s), a: a });

    // island: a labelled floor plate
    const I = (x, y, w, d, label, side) => {
      let s = prism(x, y, -0.8, w, d, 0.8, 'slab');
      if (label) s += side === 'r' ? txt(label, mR(P(x + w, y + d / 2, -0.4)), 13.5, '#2B1B12', { w: 700 }) : txt(label, mL(P(x + w / 2, y + d, -0.4)), 13.5, '#2B1B12', { w: 700 });
      return { L: 0, d: x + y + (w + d) / 2, s: s, x: x, y: y, cx: x + w / 2, cy: y + d / 2, a: [x + w / 2, y + d / 2, 0] };
    };
    // plain block; o.top / o.face / o.faceR are labels, o.fx recolours it for a while
    const B = (x, y, z, w, d, h, pal, o) => {
      o = o || {};
      const ink = PAL[pal][4];
      let s = prism(x, y, z, w, d, h, pal) + fx(o, (p) => prism(x, y, z, w, d, h, p));
      if (o.top) s += txt(o.top, mT(P(x + w / 2, y + d / 2, z + h)), o.size || 12, ink, { w: 700 });
      if (o.face) s += txt(o.face, mL(P(x + w / 2, y + d, z + h / 2)), o.size || 12, ink, { w: 700 });
      if (o.faceR) s += txt(o.faceR, mR(P(x + w, y + d / 2, z + h / 2)), o.size || 12, ink, { w: 700 });
      return item(1, x + y + (w + d) / 2 + z * 0.01, s, [x + w / 2, y + d / 2, z + h], o);
    };
    // server: name plate, two drive slots, status lights
    const SV = (x, y, z, name, o) => {
      o = o || {};
      const w = 2.5, d = 2.2, h = 3.1, pal = o.pal || 'cream';
      let s = prism(x, y, z, w, d, h, pal) + fx(o, (p) => prism(x, y, z, w, d, h, p));
      s += txt(name, mL(P(x + w / 2, y + d, z + h - 0.55)), 12, PAL[pal][4], { w: 700 });
      [1.55, 0.75].forEach((zz) => { s += fq(x + 0.25, x + w - 0.25, y + d, z + zz - 0.22, z + zz + 0.22, '#2B1B12'); const p = P(x + w - 0.5, y + d, z + zz); s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="2.4" fill="' + (o.led || '#4FC48F') + '"/>'; });
      return item(1, x + y + (w + d) / 2 + z * 0.01, s, [x + w / 2, y + d / 2, z + h], o);
    };
    // phone standing up, screen towards us: caption, big value, button
    const PH = (x, y, z, cap, val, btn, o) => {
      const w = 3.4, d = 0.4, h = 5.6;
      let s = prism(x, y, z, w, d, h, 'dark') + fq(x + 0.16, x + w - 0.16, y + d, z + 0.45, z + h - 0.3, '#FFF7EC');
      fits(cap, 15, 'phone cap'); fits(val, 10, 'phone val');
      s += txt(cap, mL(P(x + w / 2, y + d, z + h - 1)), 10.5, '#65584D', { w: 600 });
      s += txt(val, mL(P(x + w / 2, y + d, z + h - 1.85)), 15, '#120B08', { w: 700 });
      if (btn) s += fq(x + 0.4, x + w - 0.4, y + d, z + 0.95, z + 1.75, '#FD7F2D', '#2B1B12') + txt(btn, mL(P(x + w / 2, y + d, z + 1.35)), 10.5, '#120B08', { w: 700 });
      return item(1, x + y + (w + d) / 2 + z * 0.01, s, [x + w / 2, y + d / 2, z + h], o);
    };
    // board: an upright dark screen with a title and lines of text
    const BD = (x, y, z, w, h, title, lines, o) => {
      const d = 0.35;
      let s = prism(x, y, z, w, d, h, 'dark') + fq(x + 0.14, x + w - 0.14, y + d, z + 0.14, z + h - 0.14, '#160E0A', '#6B5644');
      if (title) fits(title, ((w - 0.84) * U) / 6.9, 'title');
      (lines || []).forEach((ln) => fits(ln, ((w - 0.84) * U) / 7.5 + 1, 'line'));
      if (title) s += txt(title, mL(P(x + 0.42, y + d, z + h - 0.58)), 10, '#FFB37A', { w: 500, anchor: 'start', mono: 1, ls: '.08em' });
      (lines || []).forEach((ln, i) => { s += txt(ln, mL(P(x + 0.42, y + d, z + h - (title ? 1.3 : 0.62) - i * 0.7)), 12.5, '#F6EFE4', { w: 500, anchor: 'start', mono: 1 }); });
      return item(1, x + y + (w + d) / 2 + z * 0.01, s, [x + w / 2, y + d / 2, z + h], o);
    };
    // database: a stack of discs
    const DB = (cx, cy, z, label, o) => {
      o = o || {};
      const r = 1.25, h = 2.5, rx = Math.round(r * U * 1.2247 * 10) / 10, ry = Math.round(r * U * 0.7071 * 10) / 10;
      P(cx - r, cy + r, z); P(cx + r, cy - r, z + h); P(cx + r, cy + r, z); P(cx - r, cy - r, z + h);
      const b = P(cx, cy, z), t = P(cx, cy, z + h);
      const draw = (pal) => {
        const c = PAL[pal];
        let g = '<g stroke="' + c[3] + '" stroke-width="1.5"><path d="M' + (t[0] - rx) + ',' + t[1] + 'V' + b[1] + 'A' + rx + ',' + ry + ' 0 0 0 ' + (b[0] + rx) + ',' + b[1] + 'V' + t[1] + 'Z" fill="' + c[1] + '"/>';
        [1, 2].forEach((i) => { const yy = t[1] + ((b[1] - t[1]) * i) / 3; g += '<path d="M' + (t[0] - rx) + ',' + yy + 'A' + rx + ',' + ry + ' 0 0 0 ' + (t[0] + rx) + ',' + yy + '" fill="none"/>'; });
        return g + '<ellipse cx="' + t[0] + '" cy="' + t[1] + '" rx="' + rx + '" ry="' + ry + '" fill="' + c[0] + '"/></g>';
      };
      let s = draw(o.pal || 'cream') + fx(o, draw);
      if (label) s += txt(label, 'translate(' + t[0] + ',' + t[1] + ')', 11.5, '#2B1B12', { w: 700 });
      return item(1, cx + cy + z * 0.01, s, [cx, cy, z + h], o);
    };
    // chip: a flat dark tile with its name on top
    const CH = (x, y, z, label, o) => {
      o = o || {};
      const w = o.w || 2.3, d = o.dd || 2.3, h = 0.5;
      const s = prism(x, y, z, w, d, h, o.pal || 'dark') + fx(o, (p) => prism(x, y, z, w, d, h, p)) + txt(label, mT(P(x + w / 2, y + d / 2, z + h)), 11.5, '#F6EFE4', { w: 700, halo: 1 });
      return item(0.5, x + y + (w + d) / 2 + z * 0.01, s, [x + w / 2, y + d / 2, z + h], o);
    };
    // mast: an outside party (SMS provider, partner, data feed)
    const TW = (x, y, z, name, o) => {
      o = o || {};
      const w = 1.5, d = 1.5, h = 3.6;
      const t = P(x + w / 2, y + d / 2, z + h), u = P(x + w / 2, y + d / 2, z + h + 1.3);
      let s = prism(x, y, z, w, d, h, o.pal || 'cream') + fx(o, (p) => prism(x, y, z, w, d, h, p));
      s += '<path d="M' + t[0] + ',' + t[1] + 'L' + u[0] + ',' + u[1] + '" stroke="#F6EFE4" stroke-width="2"/><circle cx="' + u[0] + '" cy="' + u[1] + '" r="3.5" fill="#FD7F2D"/>';
      s += '<path d="M' + (u[0] - 9) + ',' + (u[1] - 6) + 'a11,11 0 0 1 18,0M' + (u[0] - 15) + ',' + (u[1] - 10) + 'a19,19 0 0 1 30,0" fill="none" stroke="#FD7F2D" stroke-width="1.6" stroke-linecap="round"/>';
      if (name) s += txt(name, 'translate(' + u[0] + ',' + (u[1] - 26) + ')', 12, '#F6EFE4', { w: 600, halo: 1 });
      P(x + w / 2, y + d / 2, z + h + 2.6);
      return item(1, x + y + (w + d) / 2 + z * 0.01, s, [x + w / 2, y + d / 2, z + h], o);
    };
    // dashed road between islands, drawn under them; o.flow lights it up
    const W = (list, o) => {
      const d = 'M' + list.map((p) => P(p[0], p[1], -0.8).join(',')).join('L');
      let s = '<path d="' + d + '" fill="none" stroke="rgba(246,239,228,.42)" stroke-width="2.4" stroke-dasharray="2 8" stroke-linecap="round"/>';
      if (o && o.flow) s += '<path class="flow" d="' + d + '" fill="none" stroke="#FD7F2D" stroke-width="2.4" stroke-dasharray="2 8" stroke-linecap="round"/>';
      return { L: -1, d: 0, s: gOn(o, s) };
    };
    // token: a request, reply or job that travels. way = [[t, [x, y, z]], ...]
    const TK = (label, way, pal, o) => {
      o = o || {};
      const c = PAL[pal || 'hot'], q = 9, n = kp + uid++;
      const cube = '<g stroke="#2B1B12" stroke-width="1.2" stroke-linejoin="round"><polygon points="0,' + -q + ' ' + q + ',' + -q / 2 + ' 0,0 ' + -q + ',' + -q / 2 + '" fill="' + c[0] + '" transform="translate(0,' + -q + ')"/><polygon points="' + -q + ',' + -q * 1.5 + ' 0,' + -q + ' 0,0 ' + -q + ',' + -q / 2 + '" fill="' + c[1] + '"/><polygon points="' + q + ',' + -q * 1.5 + ' 0,' + -q + ' 0,0 ' + q + ',' + -q / 2 + '" fill="' + c[2] + '"/></g>';
      let pill = '';
      if (label) { const wd = label.length * 7.4 + 18; pill = '<rect x="' + -wd / 2 + '" y="-49" width="' + wd + '" height="22" rx="11" fill="#120B08" stroke="' + c[1] + '" stroke-width="1.6"/><text y="-37.5" font-size="12" fill="#F6EFE4" font-weight="500" text-anchor="middle" dominant-baseline="central" font-family="\'Geist Mono\',monospace">' + esc(label) + '</text>'; }
      const pos = way.map((w) => [w[0], P(w[1][0], w[1][1], w[1][2])]);
      P(way[0][1][0], way[0][1][1], way[0][1][2] + 1.8);
      const at = (p, dy) => 'transform:translate(' + p[0] + 'px,' + (p[1] - (dy || 0)) + 'px)';
      let s = '';
      if (pos[0][0] > 0) s += '0%,' + pct(pos[0][0] - 0.3) + '%{opacity:0;' + at(pos[0][1]) + '}';
      pos.forEach((w, i) => {
        s += pct(w[0]) + '%{opacity:1;' + at(w[1]) + ';animation-timing-function:ease-in}';
        const nx = pos[i + 1];
        if (nx) { const dist = Math.hypot(nx[1][0] - w[1][0], nx[1][1] - w[1][1]); if (dist > 4 && o.hop !== 0) s += pct((w[0] + nx[0]) / 2) + '%{opacity:1;' + at([(w[1][0] + nx[1][0]) / 2, (w[1][1] + nx[1][1]) / 2], Math.min(34, dist * 0.2)) + ';animation-timing-function:ease-out}'; }
      });
      const last = pos[pos.length - 1];
      if (o.stay) s += '100%{opacity:1;' + at(last[1]) + '}';
      else if (last[0] + 0.3 < TT) s += pct(last[0] + 0.3) + '%,100%{opacity:0;' + at(last[1]) + '}';
      kf += '@keyframes ' + n + '{' + s + '}';
      return { L: 2, d: last[0], s: '<g style="animation:' + n + ' ' + TT + 's linear infinite;opacity:' + (o.stay ? 1 : 0) + ';' + at(last[1]) + '">' + cube + pill + '</g>' };
    };
    // note: a short caption pinned above a point for part of the loop
    const NT = (pt, text, t0, t1, kind) => {
      if (text.length > 38) warn.push('note too long: ' + text);
      const p = P(pt[0], pt[1], (pt[2] || 0) + 1.5), wd = text.length * 7.3 + 24;
      P(pt[0], pt[1], (pt[2] || 0) + 2.9);
      const col = { bad: ['#F0666A', '#120B08'], ok: ['#4FC48F', '#120B08'], hot: ['#FD7F2D', '#120B08'] }[kind] || ['#FFFDF8', '#120B08'];
      bb[0] = Math.min(bb[0], p[0] - wd / 2); bb[2] = Math.max(bb[2], p[0] + wd / 2);
      const s = '<g' + fade(t0 == null ? 0 : t0, t1 == null ? TT : t1) + '><path d="M' + (p[0] - 6) + ',' + (p[1] - 1) + 'l6,9l6,-9z" fill="' + col[0] + '"/><rect x="' + (p[0] - wd / 2) + '" y="' + (p[1] - 27) + '" width="' + wd + '" height="27" rx="13.5" fill="' + col[0] + '"/><text x="' + p[0] + '" y="' + (p[1] - 13) + '" font-size="13" fill="' + col[1] + '" font-weight="600" text-anchor="middle" dominant-baseline="central" font-family="\'Geist\',sans-serif">' + esc(text) + '</text></g>';
      return { L: 3, d: t0 || 0, s: s };
    };
    // draw one step of one lesson
    const renderScene = (fn, k) => {
      bb = [1e9, 1e9, -1e9, -1e9]; kf = ''; uid = 0; kp = 's' + (rc = (rc + 1) % 1000) + 'k';
      const flat = (a, out) => { a.forEach((v) => { if (Array.isArray(v)) flat(v, out); else if (v && v.s != null) out.push(v); }); return out; };
      const items = flat(fn(k), []);
      items.sort((p, q) => p.L - q.L || p.d - q.d);
      let x0 = bb[0] - 46, y0 = bb[1] - 96, x1 = bb[2] + 46, y1 = bb[3] + 54;
      const mw = 660, mh = 490;
      if (x1 - x0 < mw) { const e = (mw - (x1 - x0)) / 2; x0 -= e; x1 += e; }
      if (y1 - y0 < mh) { const e = (mh - (y1 - y0)) / 2; y0 -= e; y1 += e; }
      let grid = '';
      for (let c = Math.floor((y0 - x1 * 0.5774) / 52) * 52; c < y1 - x0 * 0.5774; c += 52) grid += 'M' + x0 + ',' + (x0 * 0.5774 + c) + 'L' + x1 + ',' + (x1 * 0.5774 + c);
      for (let c = Math.floor((y0 + x0 * 0.5774) / 52) * 52; c < y1 + x1 * 0.5774; c += 52) grid += 'M' + x0 + ',' + (-x0 * 0.5774 + c) + 'L' + x1 + ',' + (-x1 * 0.5774 + c);
      const r = (v) => Math.round(v);
      return '<svg viewBox="' + r(x0) + ' ' + r(y0) + ' ' + r(x1 - x0) + ' ' + r(y1 - y0) + '" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Animated diagram for this step" style="display:block;width:100%;height:100%"><style>' + kf + '</style><path d="' + grid + '" stroke="rgba(246,239,228,.055)" stroke-width="1" fill="none"/>' + items.map((i) => i.s).join('') + '</svg>';
    };
