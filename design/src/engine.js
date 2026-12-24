    // ---------- scene engine: a small isometric drawing kit (SVG strings) ----------
    const U = 26, KX = 0.866, KY = 0.5, TT = 9;
    let bb = [0, 0, 0, 0], rc = 0;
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
      slab: ['#F6ECDD', '#D9C7AE', '#B9A387', '#2B1B12', '#2B1B12', '#FFFBF3'],
      cream: ['#FFFAF2', '#EDE0CD', '#CDBBA2', '#2B1B12', '#2B1B12', '#FFFFFF'],
      hot: ['#FFB07A', '#FD7F2D', '#D65C14', '#2B1B12', '#2B1B12', '#FFD2B0'],
      dark: ['#5A4635', '#382A1F', '#251A13', '#0E0806', '#F6EFE4', '#8A715C'],
      bad: ['#FA9A9C', '#E5565B', '#B8383E', '#2B1B12', '#2B1B12', '#FFC9CA'],
      ok: ['#A2EFCA', '#4FC48F', '#33966A', '#2B1B12', '#2B1B12', '#D3FBE6'],
      off: ['#96857A', '#73645A', '#5A4D45', '#2B1B12', '#F6EFE4', '#B5A79C']
    };
    // shading shared by every part of one drawing; gp is the id prefix of the drawing in progress
    let gp = 'L', gid = 0, cues = [], acts = [];
    const defs = (p) => '<defs>' + Object.keys(PAL).map((k) => { const c = PAL[k]; return '<linearGradient id="' + p + 't-' + k + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + c[5] + '"/><stop offset=".55" stop-color="' + c[0] + '"/></linearGradient><linearGradient id="' + p + 'c-' + k + '"><stop offset="0" stop-color="' + c[1] + '"/><stop offset=".28" stop-color="' + c[5] + '"/><stop offset=".6" stop-color="' + c[1] + '"/><stop offset="1" stop-color="' + c[2] + '"/></linearGradient><radialGradient id="' + p + 'g-' + k + '"><stop offset="0" stop-color="' + c[1] + '" stop-opacity=".55"/><stop offset="1" stop-color="' + c[1] + '" stop-opacity="0"/></radialGradient>'; }).join('') + '<linearGradient id="' + p + 'scr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#241812"/><stop offset="1" stop-color="#120B08"/></linearGradient><linearGradient id="' + p + 'gls" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".34"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>';
    const n1 = (v) => Math.round(v * 10) / 10;
    const INK = { '!': '#FD7F2D', '^': '#4FC48F', '`': '#F0666A', '~': '#9A8878' };
    const pct = (t) => Math.max(0, Math.min(100, Math.round((t / TT) * 1000) / 10));
    // visible only between t0 and t1 seconds of the scene; the end state shows when nothing drives it
    const fade = (t0, t1) => (t0 <= 0 && t1 >= TT ? '' : ' data-f="' + n1(t0 * 10) / 10 + ',' + n1(t1 * 10) / 10 + '" opacity="' + (t1 >= TT ? 1 : 0) + '"');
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
        return '<text transform="' + m + '" font-size="' + size + '" fill="' + f + '" font-weight="' + (o.w || 600) + '" text-anchor="' + (o.anchor || 'middle') + '" dominant-baseline="central" font-family="' + (o.mono ? "'Geist Mono',monospace" : "'Geist',sans-serif") + '"' + (o.ls ? ' letter-spacing="' + o.ls + '"' : '') + (o.halo ? ' stroke="#2B1B12" stroke-width="3" paint-order="stroke" stroke-linejoin="round"' : '') + (o.mono ? ' xml:space="preserve"' : '') + (a.length > 1 || v[0] > 0 ? fade(v[0], i + 1 < a.length ? a[i + 1][0] : TT) : '') + '>' + esc(str) + '</text>';
      }).join('');
    };
    // a box with rounded corners, drawn at a screen point (the back corner of its top face); sizes in local px
    const boxAt = (p, W, D, H, r, pal) => {
      const c = PAL[pal], id = gp + 'b' + gid++, a = n1(r * 0.2929), k = r * 0.55 + 1.5, e = (W - D) / 2, A = 'A' + r + ',' + r + ' 0 0 0 ';
      return '<g transform="' + mT(p) + '"><linearGradient id="' + id + '" gradientUnits="userSpaceOnUse" x1="' + n1(e - k) + '" y1="' + n1(k - e) + '" x2="' + n1(e + k) + '" y2="' + n1(-e - k) + '"><stop offset="0" stop-color="' + c[1] + '"/><stop offset="1" stop-color="' + c[2] + '"/></linearGradient>'
        + '<path d="M' + a + ',' + n1(D - a) + 'l' + n1(H) + ',' + n1(H) + A + n1(r + H) + ',' + n1(D + H) + 'L' + n1(W - r + H) + ',' + n1(D + H) + A + n1(W + H) + ',' + n1(D - r + H) + 'L' + n1(W + H) + ',' + n1(r + H) + A + n1(W - a + H) + ',' + n1(a + H) + 'l' + n1(-H) + ',' + n1(-H) + 'z" fill="url(#' + id + ')"/>'
        + '<rect width="' + n1(W) + '" height="' + n1(D) + '" rx="' + r + '" fill="url(#' + gp + 't-' + pal + ')"/><rect x=".7" y=".7" width="' + n1(W - 1.4) + '" height="' + n1(D - 1.4) + '" rx="' + n1(r - 0.6) + '" fill="none" stroke="' + c[5] + '" stroke-opacity=".75" stroke-width="1.1"/></g>';
    };
    // soft contact shadow on the ground under a box
    const under = (x, y, z, w, d, r, grow, op) => grow.map((g) => '<rect transform="' + mT(P(x - g, y - g, z)) + '" width="' + n1((w + 2 * g) * U) + '" height="' + n1((d + 2 * g) * U) + '" rx="' + n1(r + g * U) + '" fill="#1A0F08" opacity="' + op + '"/>').join('');
    const prism = (x, y, z, w, d, h, pal) => {
      const slab = pal === 'slab';
      P(x + w, y, z + h); P(x + w, y + d, z + h); P(x, y + d, z + h); P(x, y + d, z); P(x + w, y + d, z); P(x + w, y, z);
      const keep = bb.slice(), r = n1(Math.min(slab ? 13 : 8, w * U / 2 - 0.5, d * U / 2 - 0.5));
      const sh = slab ? under(x, y, z - 1.1, w, d, r, [0.1, 0.4, 0.75, 1.15], 0.1) : z >= 0 && z < 0.05 && h > 0.35 ? under(x, y, z, w, d, r, [0.08, 0.17, 0.27, 0.38], 0.055) : '';
      bb = keep;
      return sh + boxAt(P(x, y, z + h), w * U, d * U, h * U, r, pal);
    };
    // an upright panel (screen, phone, card) with rounded corners; the front faces us. Inner parts use local px.
    const panel = (x, y, z, w, d, h, r, front, top, side, inner) => {
      const W = w * U, H = h * U, s = d * U, id = gp + 'b' + gid++, a = n1(r * 0.2929), k = r * 0.55 + 1.5, A = 'A' + r + ',' + r + ' 0 0 1 ';
      P(x, y, z + h); P(x + w, y, z + h); P(x + w, y + d, z); P(x, y + d, z);
      return '<g transform="' + mL(P(x, y + d, z + h)) + '"><linearGradient id="' + id + '" gradientUnits="userSpaceOnUse" x1="' + n1(W / 2 - k) + '" y1="' + n1(W / 2 - k) + '" x2="' + n1(W / 2 + k) + '" y2="' + n1(W / 2 + k) + '"><stop offset="0" stop-color="' + top + '"/><stop offset="1" stop-color="' + side + '"/></linearGradient>'
        + '<path d="M' + a + ',' + a + 'l' + n1(s) + ',' + n1(-s) + A + n1(r + s) + ',' + n1(-s) + 'L' + n1(W - r + s) + ',' + n1(-s) + A + n1(W + s) + ',' + n1(r - s) + 'L' + n1(W + s) + ',' + n1(H - r - s) + A + n1(W - a + s) + ',' + n1(H - a - s) + 'l' + n1(-s) + ',' + n1(s) + 'z" fill="url(#' + id + ')"/><rect width="' + n1(W) + '" height="' + n1(H) + '" rx="' + r + '" fill="' + front + '"/>' + (inner || '') + '</g>';
    };
    const fx = (o, draw) => ((o && o.fx) || []).map((f) => '<g' + fade(f[1], f[2]) + '>' + draw(f[0]) + '</g>').join('');
    // a quad on a left-facing wall (the plane y = const)
    const fq = (x0, x1, y, z0, z1, fill, stroke) => '<polygon points="' + pts([P(x0, y, z1), P(x1, y, z1), P(x1, y, z0), P(x0, y, z0)]) + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="1.2"' : '') + '/>';
    const item = (L, d, s, a, o) => ({ L: o && o.L != null ? o.L : L, d: o && o.d != null ? o.d : d, s: gOn(o, s), a: a });

    // island: a labelled floor plate
    const I = (x, y, w, d, label, side) => {
      let s = prism(x, y, -0.8, w, d, 0.8, 'slab');
      const fz = n1(Math.min(13.5, ((side === 'r' ? d : w) * U - 18) / (String(label).length * 0.55)));
      if (label) s += side === 'r' ? txt(label, mR(P(x + w, y + d / 2, -0.4)), fz, '#2B1B12', { w: 700 }) : txt(label, mL(P(x + w / 2, y + d, -0.4)), fz, '#2B1B12', { w: 700 });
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
      s += txt(name, mL(P(x + w / 2 - 0.03, y + d, z + h - 0.55)), name.length > 7 ? 10.8 : 12, PAL[pal][4], { w: 700 });
      [1.55, 0.75].forEach((zz) => { s += '<rect transform="' + mL(P(x + 0.25, y + d, z + zz + 0.24)) + '" width="' + n1((w - 0.5) * U) + '" height="12.5" rx="4" fill="#2B1B12"/><rect transform="' + mL(P(x + 0.5, y + d, z + zz + 0.04)) + '" width="24" height="2" rx="1" fill="#8A715C"/>'; const p = P(x + w - 0.52, y + d, z + zz - 0.02); s += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="5" fill="' + (o.led || '#4FC48F') + '" opacity=".28"/><circle cx="' + p[0] + '" cy="' + p[1] + '" r="2.3" fill="' + (o.led || '#4FC48F') + '"/>'; });
      return item(1, x + y + (w + d) / 2 + z * 0.01, s, [x + w / 2, y + d / 2, z + h], o);
    };
    // phone: a real app screen on a real-looking body, with one part of the interface lifted off the glass.
    // face: 'm-home' or [[t, 'm-load'], [t, 'm-home']]; cap and val label the lifted card; o.tap = [t, u, v] shows a finger tap
    const FACE = this.FACES || {};
    const ICON = {
      ring: '<circle cx="12" cy="12" r="9" fill="none" stroke="#F1E7D3" stroke-width="4"/><path d="M12 3a9 9 0 1 1-7.8 13.5" fill="none" stroke="#F9B51C" stroke-width="4" stroke-linecap="round"/>',
      ok: '<circle cx="12" cy="12" r="11" fill="#E0F6EA"/><path d="m7 12.4 3.4 3.4L17.2 9" fill="none" stroke="#219A61" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>',
      wait: '<circle cx="12" cy="12" r="9" fill="none" stroke="#EDE6DA" stroke-width="3.4"/><path d="M12 3a9 9 0 0 1 9 9" fill="none" stroke="#8D8375" stroke-width="3.4" stroke-linecap="round"/>',
      bad: '<circle cx="12" cy="12" r="11" fill="#FBE1E2"/><path d="M12 6.4v6.8M12 17h.01" fill="none" stroke="#C9343A" stroke-width="2.8" stroke-linecap="round"/>',
      find: '<circle cx="10.6" cy="10.6" r="6.6" fill="none" stroke="#3F7DF6" stroke-width="2.8"/><path d="m15.6 15.6 5 5" stroke="#3F7DF6" stroke-width="2.8" stroke-linecap="round"/>',
      tag: '<path d="M3 4.4h8.4L21 14l-7 7-9.6-9.6z" fill="#3F7DF6"/><circle cx="8" cy="9" r="1.9" fill="#fff"/>',
      ball: '<circle cx="12" cy="12" r="10.4" fill="#fff" stroke="#1D4ED8" stroke-width="1.6"/><path d="m12 7.2 4.6 3.3-1.8 5.4H9.2l-1.8-5.4z" fill="#1D4ED8"/>',
      cup: '<path d="M7 3.6h10v6a5 5 0 0 1-10 0z" fill="#F4B323"/><path d="M7 5.4H3.8c0 3 1 5 3.6 5.2M17 5.4h3.2c0 3-1 5-3.6 5.2" fill="none" stroke="#F4B323" stroke-width="1.8"/><path d="M10.8 14h2.4v3.4h-2.4zM7.6 17.4h8.8v2.8H7.6z" fill="#D9920B"/>',
      lock: '<rect x="4.4" y="10" width="15.2" height="10.8" rx="3" fill="#1D4ED8"/><path d="M7.8 10V7.6a4.2 4.2 0 0 1 8.4 0V10" fill="none" stroke="#1D4ED8" stroke-width="2.4"/>',
      bell: '<path d="M5.4 16.6V11a6.6 6.6 0 0 1 13.2 0v5.6l1.6 2H3.8z" fill="#E5484D"/><path d="M9.8 20.4a2.3 2.3 0 0 0 4.4 0" fill="none" stroke="#E5484D" stroke-width="2"/>'
    };
    const PH = (x, y, z, face, cap, val, o) => {
      o = o || {};
      const q = o.k || 1, w = 4.3 * q, d = 0.46 * q, h = 9.3 * q, W = w * U, H = h * U, b = n1(3.4 * q), r = n1(17 * q);
      const frames = typeof face === 'string' ? [[0, face]] : face;
      let inner = '<rect x=".6" y=".6" width="' + n1(W - 1.2) + '" height="' + n1(H - 1.2) + '" rx="' + n1(r - 0.4) + '" fill="none" stroke="#8D8078" stroke-width="1.2"/>';
      frames.forEach((f, i) => { inner += '<image href="' + (FACE['s-' + f[1]] || FACE[f[1]] || '') + '" x="' + b + '" y="' + b + '" width="' + n1(W - 2 * b) + '" height="' + n1(H - 2 * b) + '" preserveAspectRatio="none"' + (i ? fade(f[0], TT) : '') + '/>'; });
      inner += '<path d="M' + b + ',' + n1(r) + 'V' + n1(H * 0.72) + 'L' + n1(W * 0.72) + ',' + b + 'H' + n1(r) + 'A' + r + ',' + r + ' 0 0 0 ' + b + ',' + r + 'z" fill="url(#' + gp + 'gls)" opacity=".5"/>';
      (o.tap && o.tap.length ? (Array.isArray(o.tap[0]) ? o.tap : [o.tap]) : []).forEach((t) => {
        const px = n1(b + (W - 2 * b) * t[1]), py = n1(b + (H - 2 * b) * t[2]);
        cues.push([t[0], 'tap']);
        inner += '<g data-r="' + t[0] + ',' + px + ',' + py + '" opacity="0"><circle r="9" fill="#FD7F2D" fill-opacity=".35" stroke="#FD7F2D" stroke-width="2"/></g>';
      });
      const keep = bb.slice(), sh = under(x, y, z, w, d, 6, [0.1, 0.22, 0.36], 0.08); bb = keep;
      let s = sh + panel(x, y, z, w, d, h, r, '#0B0705', '#A2958C', '#5B4F48', inner);
      const bt = (a, c) => '<polygon points="' + pts([P(x + w, y + d * 0.32, z + a), P(x + w, y + d * 0.68, z + a), P(x + w, y + d * 0.68, z + c), P(x + w, y + d * 0.32, z + c)]) + '" fill="#8D8078"/>';
      s += bt(h * 0.62, h * 0.74);
      // the lifted card
      if (val) {
        const ico = o.icon || 'ring', icons = typeof ico === 'string' ? [[0, ico]] : ico, long = (v, per) => Math.max.apply(null, (typeof v === 'string' ? [[0, v]] : v).map((f) => f[1].replace(/^[\^`~!]/, '').length * per)), cw = o.cw || Math.max(4, (62 + Math.max(long(cap, 6.1), long(val, 10.2))) / U), ch = 2, cx = x + (o.cx == null ? w * 0.5 : o.cx), cz = z + (o.cz == null ? h * 0.13 : o.cz), cy = y + d + 0.62;
        fits(cap, 17, 'phone cap'); fits(val, 12, 'phone val');
        const T = (spec, tx, ty, size, col, wt) => { const a = typeof spec === 'string' ? [[0, spec]] : spec; return a.map((v, i) => { let str = v[1], f = col; const ink = { '^': '#1E9A60', '`': '#CF363C', '~': '#8D8375', '!': '#C9560F' }[str[0]]; if (ink) { f = ink; str = str.slice(1); } return '<text x="' + tx + '" y="' + ty + '" font-size="' + size + '" fill="' + f + '" font-weight="' + wt + '" dominant-baseline="central" font-family="\'Geist\',sans-serif"' + (a.length > 1 || v[0] > 0 ? fade(v[0], i + 1 < a.length ? a[i + 1][0] : TT) : '') + '>' + esc(str) + '</text>'; }).join(''); };
        const body = icons.map((v, i) => '<g' + (icons.length > 1 ? fade(v[0], i + 1 < icons.length ? icons[i + 1][0] : TT) : '') + '><g transform="translate(9,12.5) scale(1.12)">' + ICON[v[1]] + '</g></g>').join('') + T(cap, 45, 17, 11.5, '#7A6E62', 500) + T(val, 45, 35, 17.5, '#15110E', 700);
        s += '<g opacity=".3">' + panel(cx - 0.12, y + d + 0.02, cz - 0.42, cw * 0.62, 0.01, ch, 11, '#0B0705', '#0B0705', '#0B0705') + '</g>' + panel(cx, cy, cz, cw, 0.14, ch, 11, '#FFFFFF', '#FFFFFF', '#CFC3B4', body);
      }
      return item(1, x + y + (w + d) / 2 + z * 0.01, s, [x + w / 2, y + d / 2, z + h], o);
    };
    // board: an upright dark screen with a title and lines of text
    const BD = (x, y, z, w, h, title, lines, o) => {
      const d = 0.35;
      const kb = bb.slice(), sb = under(x, y, z, w, d, 5, [0.08, 0.18, 0.3], 0.07); bb = kb;
      let s = sb + panel(x, y, z, w, d, h, 10, '#33251B', '#7D6654', '#2A1D15', '<rect x="3.4" y="3.4" width="' + n1(w * U - 6.8) + '" height="' + n1(h * U - 6.8) + '" rx="7.4" fill="url(#' + gp + 'scr)"/>' + (title ? '<path d="M11,26H' + n1(w * U - 11) + '" stroke="#F6EFE4" stroke-opacity=".12"/>' : ''));
      if (title) fits(title, ((w - 0.84) * U) / 6.9, 'title');
      (lines || []).forEach((ln) => fits(ln, ((w - 0.84) * U) / 7.5 + 1, 'line'));
      if (title) s += txt(title, mL(P(x + 0.42, y + d, z + h - 0.56)), 10.5, '#FFB37A', { w: 600, anchor: 'start', ls: '.05em' });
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
        let g = '<path d="M' + (t[0] - rx) + ',' + t[1] + 'V' + b[1] + 'A' + rx + ',' + ry + ' 0 0 0 ' + (b[0] + rx) + ',' + b[1] + 'V' + t[1] + 'Z" fill="url(#' + gp + 'c-' + pal + ')"/>';
        [1, 2].forEach((i) => { const yy = t[1] + ((b[1] - t[1]) * i) / 3; g += '<path d="M' + (t[0] - rx + 1) + ',' + yy + 'A' + (rx - 1) + ',' + ry + ' 0 0 0 ' + (t[0] + rx - 1) + ',' + yy + '" fill="none" stroke="#2B1B12" stroke-opacity=".3" stroke-width="1.6"/><path d="M' + (t[0] - rx + 1) + ',' + (yy + 1.6) + 'A' + (rx - 1) + ',' + ry + ' 0 0 0 ' + (t[0] + rx - 1) + ',' + (yy + 1.6) + '" fill="none" stroke="' + c[5] + '" stroke-opacity=".6" stroke-width="1"/>'; });
        return g + '<ellipse cx="' + t[0] + '" cy="' + t[1] + '" rx="' + rx + '" ry="' + ry + '" fill="url(#' + gp + 't-' + pal + ')" stroke="' + c[5] + '" stroke-opacity=".75" stroke-width="1.1"/>';
      };
      let s = '<ellipse cx="' + b[0] + '" cy="' + (b[1] + 2) + '" rx="' + (rx + 5) + '" ry="' + (ry + 4) + '" fill="#1A0F08" opacity=".14"/><ellipse cx="' + b[0] + '" cy="' + (b[1] + 2) + '" rx="' + (rx + 11) + '" ry="' + (ry + 8) + '" fill="#1A0F08" opacity=".1"/>' + draw(o.pal || 'cream') + fx(o, draw);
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
      const c = PAL[pal || 'hot'];
      const cube = '<circle cy="-9" r="25" fill="url(#' + gp + 'g-' + (pal || 'hot') + ')"/>' + boxAt([0, -20], 11, 11, 11, 3, pal || 'hot');
      let pill = '';
      if (label) { const wd = label.length * 7.4 + 18; pill = '<rect x="' + -wd / 2 + '" y="-49" width="' + wd + '" height="22" rx="11" fill="#120B08" fill-opacity=".94" stroke="' + c[1] + '" stroke-width="1.3"/><text y="-37.5" font-size="12" fill="#F6EFE4" font-weight="500" text-anchor="middle" dominant-baseline="central" font-family="\'Geist Mono\',monospace">' + esc(label) + '</text>'; }
      cues.push([way[0][0], pal === 'ok' ? 'back' : pal === 'bad' ? 'bad' : 'go']);
      const pos = way.map((w) => [w[0], P(w[1][0], w[1][1], w[1][2])]);
      acts.push(pos);
      P(way[0][1][0], way[0][1][1], way[0][1][2] + 1.8);
      const last = pos[pos.length - 1];
      return { L: 2, d: last[0], s: '<g data-w="' + pos.map((w) => n1(w[0] * 10) / 10 + ',' + w[1][0] + ',' + w[1][1]).join(' ') + '"' + (o.stay ? ' data-stay="1"' : '') + ' opacity="' + (o.stay ? 1 : 0) + '" transform="translate(' + last[1][0] + ',' + last[1][1] + ')">' + cube + pill + '</g>' };
    };
    // note: a short caption pinned above a point for part of the loop
    const NT = (pt, text, t0, t1, kind) => {
      if (text.length > 38) warn.push('note too long: ' + text);
      const p = P(pt[0], pt[1], (pt[2] || 0) + 1.5), wd = text.length * 7.3 + 24;
      P(pt[0], pt[1], (pt[2] || 0) + 2.9);
      acts.push([[t0 || 0, p], [t1 == null ? TT : t1, p]]);
      const col = { bad: ['#F0666A', '#120B08'], ok: ['#4FC48F', '#120B08'], hot: ['#FD7F2D', '#120B08'] }[kind] || ['#FFFDF8', '#120B08'];
      bb[0] = Math.min(bb[0], p[0] - wd / 2); bb[2] = Math.max(bb[2], p[0] + wd / 2);
      cues.push([t0 || 0, kind === 'ok' ? 'win' : kind === 'bad' ? 'no' : 'note']);
      const s = '<g' + fade(t0 == null ? 0 : t0, t1 == null ? TT : t1) + '><rect x="' + (p[0] - wd / 2) + '" y="' + (p[1] - 23) + '" width="' + wd + '" height="27" rx="13.5" fill="#0B0603" opacity=".34"/><path d="M' + (p[0] - 6) + ',' + (p[1] - 1) + 'l6,9l6,-9z" fill="' + col[0] + '"/><rect x="' + (p[0] - wd / 2) + '" y="' + (p[1] - 27) + '" width="' + wd + '" height="27" rx="13.5" fill="' + col[0] + '"/><text x="' + p[0] + '" y="' + (p[1] - 13) + '" font-size="13" fill="' + col[1] + '" font-weight="600" text-anchor="middle" dominant-baseline="central" font-family="\'Geist\',sans-serif">' + esc(text) + '</text></g>';
      return { L: 3, d: t0 || 0, s: s };
    };
    // draw one step of one lesson
    const renderScene = (fn, k) => {
      bb = [1e9, 1e9, -1e9, -1e9]; cues = []; acts = []; gp = 's' + (rc = (rc + 1) % 1000) + 'k';
      const flat = (a, out) => { a.forEach((v) => { if (Array.isArray(v)) flat(v, out); else if (v && v.s != null) out.push(v); }); return out; };
      const items = flat(fn(k), []);
      items.sort((p, q) => p.L - q.L || p.d - q.d);
      let x0 = bb[0] - 30, y0 = bb[1] - 12, x1 = bb[2] + 30, y1 = bb[3] + 16;
      const mw = 620, mh = 380;
      if (x1 - x0 < mw) { const e = (mw - (x1 - x0)) / 2; x0 -= e; x1 += e; }
      if (y1 - y0 < mh) { const e = (mh - (y1 - y0)) / 2; y0 -= e; y1 += e; }
      let grid = '';
      const gx0 = x0 - 900, gx1 = x1 + 900, gy0 = y0 - 500, gy1 = y1 + 500;
      for (let c = Math.floor((gy0 - gx1 * 0.5774) / 52) * 52; c < gy1 - gx0 * 0.5774; c += 52) grid += 'M' + n1(gx0) + ',' + n1(gx0 * 0.5774 + c) + 'L' + n1(gx1) + ',' + n1(gx1 * 0.5774 + c);
      for (let c = Math.floor((gy0 + gx0 * 0.5774) / 52) * 52; c < gy1 + gx1 * 0.5774; c += 52) grid += 'M' + n1(gx0) + ',' + n1(-gx0 * 0.5774 + c) + 'L' + n1(gx1) + ',' + n1(-gx1 * 0.5774 + c);
      const r = (v) => Math.round(v);
      return '<svg viewBox="' + r(x0) + ' ' + r(y0) + ' ' + r(x1 - x0) + ' ' + r(y1 - y0) + '" preserveAspectRatio="xMidYMid meet" role="img" aria-hidden="true" style="display:block;width:100%;height:100%;overflow:visible">' + defs(gp)  + '<path d="' + grid + '" stroke="rgba(246,239,228,.045)" stroke-width="1" fill="none"/>' + items.map((i) => i.s).join('') + '</svg>';
    };
    // the scene as a function of time: collect the moving parts once, then set them for any second
    const parts = (svg) => {
      const num = (e, a) => e.getAttribute(a).split(/[ ,]/).map(Number), all = (q) => Array.from(svg.querySelectorAll(q));
      return { f: all('[data-f]').map((e) => ({ e: e, v: num(e, 'data-f') })), r: all('[data-r]').map((e) => ({ e: e, v: num(e, 'data-r') })), w: all('[data-w]').map((e) => { const v = num(e, 'data-w'), p = []; for (let i = 0; i < v.length; i += 3) p.push([v[i], v[i + 1], v[i + 2]]); return { e: e, p: p, stay: e.hasAttribute('data-stay') }; }) };
    };
    const op = (x, o) => { o = o < 0.004 ? 0 : o > 0.996 ? 1 : Math.round(o * 100) / 100; if (x.o === o) return; if (o === 0) x.e.setAttribute('visibility', 'hidden'); else if (!x.o) x.e.removeAttribute('visibility'); x.o = o; x.e.setAttribute('opacity', o); };
    const seek = (S, t) => {
      S.f.forEach((x) => { const a = x.v[0], b = x.v[1]; op(x, Math.min(a <= 0 ? 1 : (t - a) / 0.3, b >= TT ? 1 : (b - t) / 0.3, 1)); });
      S.r.forEach((x) => { const u = (t - x.v[0]) / 0.55, o = u < -0.6 || u > 1 ? 0 : u < 0 ? 1 + u / 0.6 : 1 - u; op(x, o); if (o) x.e.setAttribute('transform', 'translate(' + x.v[1] + ',' + x.v[2] + ') scale(' + (u < 0 ? 0.8 - u * 1.4 : 0.8 + 1.5 * u).toFixed(2) + ')'); });
      S.w.forEach((x) => {
        const p = x.p, n = p.length - 1; op(x, Math.min(1, (t - p[0][0]) / 0.3 + 1, x.stay ? 1 : 1 - (t - p[n][0]) / 0.3)); if (!x.o) return;
        let i = 0; while (i < n - 1 && t >= p[i + 1][0]) i++; const a = p[i], b = p[Math.min(i + 1, n)], u = Math.max(0, Math.min(1, (t - a[0]) / Math.max(0.01, b[0] - a[0]))), e = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
        x.e.setAttribute('transform', 'translate(' + (a[1] + (b[1] - a[1]) * e).toFixed(1) + ',' + (a[2] + (b[2] - a[2]) * e - Math.sin(Math.PI * u) * Math.min(34, Math.hypot(b[1] - a[1], b[2] - a[2]) * 0.2)).toFixed(1) + ')');
      });
    };
