// the reels' shared parts: words that light up as they are spoken, sets built from the site's own drawing kit, a phone with two big numbers, the end card
window.W ||= {}; window.REELS = {};
const REEL = (n, o) => { REELS[n] = o; };
// where the end card sends people: Instagram has a link in the bio, LinkedIn a profile page (PROFILE=1)
const ONPROFILE = !!globalThis.PROFILE, LINK = 'The link’s ' + (ONPROFILE ? 'on my profile.' : 'in my bio.'), BIO = 'Play the lesson yourself. ' + LINK;
const seg = (t, a, b) => Math.max(0, Math.min(1, (t - a) / (b - a))), lerp = (a, b, k) => a + (b - a) * k, eo = (x) => 1 - Math.pow(1 - x, 3), eio = (x) => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2, eob = (x, o = 1.6) => 1 + (o + 1) * Math.pow(x - 1, 3) + o * Math.pow(x - 1, 2);
// scene k of lesson n under these lines; marks = [[second of the lesson scene, 'word', offset], ...]; the scene ends at second `end`
const TALE = (n, k, say, marks, o) => Object.assign({ say, draw: () => LESSON[n - 39].scene(k), warp: (at, D) => { const m = [[(o && o.from) || 0, 0], ...marks.map(([s, w, d]) => [s, at(w, d || 0)])], e = (o && o.end) || 8.8; let last = m[m.length - 1]; if (D - last[1] > .05) m.push([Math.max(e, last[0] + .1), D]); return m.filter((x, i) => !i || x[1] > m[i - 1][1] + .01); } }, o || {});
// "{shown|spoken}" is one word; a line starting with * is the orange one
const tokens = (line) => (line.replace(/^\*/, '').match(/\{[^}]*\}[^\s]*|[^\s]+/g) || []).map((w) => { const m = w.match(/^\{([^|]*)\|([^}]*)\}(.*)$/); return m ? { d: m[1] + m[3], s: m[2] + m[3] } : { d: w, s: w }; });
if (typeof document !== 'undefined') {
  const H = (s) => { const d = document.createElement('div'); d.innerHTML = s; return d.firstElementChild; }, TT = 99, iso = W.iso, { I, B, SV, PH, BD, DB, CH, TW, road, TK, NT, up, shot, parts, seek } = iso;
  const G = (u, v) => [v + u / 2, v - u / 2], grp = (l, a, o) => Object.assign(l, { a }, o || {});
  const S = {
    phone: (u, v, face, cap, val, o) => { const [x, y] = G(u, v); o = o || {}; const i = I(x - 2.3, y - 1.65, 4.6, 3.3, o.label || 'Your phone'), p = PH(x - 1.8, y - .45, 0, face, cap, val, Object.assign({ k: .82 }, o)); return grp([i, p], p.a, { g: i.a }); },
    server: (u, v, label, name, o) => { const [x, y] = G(u, v), i = I(x - 2.2, y - 2.1, 4.4, 4.2, label), p = SV(x - 1.25, y - 1.1, 0, name, o); return grp([i, p], p.a, { g: i.a }); },
    // a server with a board in front of it
    desk: (u, v, label, name, title, rows, o) => { const [x, y] = G(u, v); o = o || {}; const i = I(x - 3.8, y - 2.8, 7.6, 5.6, label), p = o.db ? DB(x - 1.6, y - 1.1, 0, name, o) : SV(x - 3.1, y - 2.1, 0, name, o), b = BD(x - 3.3, y + 1.5, 0, 6.6, o.h || 2.9, title, rows); return grp([i, p, b], p.a, { g: i.a, on: up(b.a, .2) }); },
    board: (u, v, label, title, rows, w, h) => { const [x, y] = G(u, v), i = I(x - w / 2 - .6, y - 1.6, w + 1.2, 3.2, label), b = BD(x - w / 2, y - .2, 0, w, h, title, rows); return grp([i, b], b.a, { g: i.a, on: up(b.a, .2) }); },
    db: (u, v, label, name, o) => { const [x, y] = G(u, v), i = I(x - 2.1, y - 2.1, 4.2, 4.2, label), p = DB(x, y, 0, name, o); return grp([i, p], p.a, { g: i.a }); },
    cache: (u, v, label, name, o) => { const [x, y] = G(u, v), i = I(x - 1.9, y - 1.9, 3.8, 3.8, label), p = CH(x - 1.15, y - 1.15, 0, name, o); return grp([i, p], p.a, { g: i.a }); },
    gate: (u, v, label, o) => { const [x, y] = G(u, v), i = I(x - 2.3, y - 1.9, 4.6, 3.8, label), a = x - 1.5, b = y - .65; const r = [i, B(a, b, 0, .7, 1.3, 2.9, 'cream'), B(a + 2.3, b, 0, .7, 1.3, 2.9, 'cream'), B(a, b, 2.9, 3, 1.3, .8, 'cream', Object.assign({ face: 'GATEWAY', size: 10.5, d: a + b + 4 }, o || {}))]; return grp(r, [x, y, 3.7], { g: i.a }); },
    tower: (u, v, label, o) => { const [x, y] = G(u, v), i = I(x - 1.9, y - 1.9, 3.8, 3.8, label), p = TW(x - .75, y - .75, 0, '', o); return grp([i, p], up(p.a, .6), { g: i.a }); },
    block: (u, v, label, face, o) => { const [x, y] = G(u, v), i = I(x - 2.1, y - 2.1, 4.2, 4.2, label), p = B(x - 1.2, y - 1.2, 0, 2.4, 2.4, 2.4, (o && o.pal) || 'dark', Object.assign({ face }, o)); return grp([i, p], p.a, { g: i.a }); },
    // a tray that holds waiting jobs; slot(0) is the front of the line
    tray: (u, v, label, n) => { const [x, y] = G(u, v), w = n * 1.25 + 1, i = I(x - w / 2 - .5, y - 1.7, w + 1, 3.4, label), t = B(x - w / 2, y - .9, 0, w, 1.8, .3, 'dark', { L: .5 }); const p = (k) => [x + w / 2 - 1.4 - k * 1.25, y - .4]; return grp([i, t], [x, y, .9], { g: i.a, sl: (k) => [p(k)[0] + .4, p(k)[1] + .4, .9], job: (k, a, b, pal) => B(p(k)[0], p(k)[1], .3, .8, .8, .6, pal || 'hot', { on: [a, b] }) }); },
  };
  // one drawn thing that slides: [[second, [dx, dy, dz]], ...]
  const mv = (it, way) => { const q = [[-9, [0, 0, 0]], ...way].map(([t, d]) => [t, ((d[0] - d[1]) * .866 * 26).toFixed(1), ((d[0] + d[1]) * 13 - (d[2] || 0) * 26).toFixed(1)].join(',')).join(' '); return Object.assign({}, it, { s: '<g data-w="' + q + '" data-stay="1">' + it.s + '</g>' }); };
  const go = (label, t, dt, list, pal) => TK(label, list.map((p, i) => [t + i * dt, p.a || p]), pal);
  const note = (p, text, a, b, kind) => NT(p.a || p, text, a, b == null ? TT : b, kind);
  const link = (...l) => road(l.map((p) => p.g || p));
  Object.assign(window, { H, TT, S, mv, go, note, link, G, I, B, SV, PH, BD, DB, CH, TW, road, TK, NT, up });

  const words = (stage, lines) => {
    const box = H('<div class="words" style="left:80px;top:262px;width:880px"></div>'), out = [];
    lines.forEach((l) => { const p = document.createElement('p'); p.className = 'line'; tokens(l).forEach((w, i, a) => { const s = document.createElement('span'); s.textContent = w.d; p.append(s, i < a.length - 1 ? ' ' : ''); out.push([s, l[0] === '*']); }); box.append(p); });
    stage.append(box); return { box, out };
  };
  const speak = (w, tm, t, cut) => {
    w.box.style.opacity = (cut[0] ? seg(t, cut[0], cut[0] + .2) : 1) * (cut[1] ? 1 - seg(t, cut[1] - .2, cut[1]) : 1);
    w.out.forEach(([s, hot], i) => { s.style.color = 'color-mix(in oklab, var(' + (hot ? '--main' : '--second') + ') ' + Math.round(seg(t, tm[i] - .08, tm[i] + .08) * 100) + '%, var(--mute2))'; });
  };
  const finder = (lines, tm, what) => { const all = lines.flatMap(tokens).map((w) => w.d.toLowerCase().replace(/’/g, "'").replace(/[^\p{L}\p{N}%.']/gu, '').replace(/\.$/, '')); return (word, off = 0, nth = 0) => { let k = -1; for (let i = 0; i < all.length; i++) if (all[i] === word.toLowerCase() && nth-- === 0) { k = i; break; } if (k < 0) throw Error(what + ': no word "' + word + '" in ' + all.join(' ')); return Math.max(0, tm[k] + off); }; };
  ['a-alert', 'a-quiet', 'g-home', 'g-laptop', 'g-product', 'g-search', 'm-buy', 'm-days', 'm-done', 'm-forged', 'm-home', 'm-home104', 'm-load', 'm-wait', 'w-home', 'w-otp', 'w-otp4', 'w-otpbad', 'w-predict21', 'w-profile', 'w-rk3', 'w-rk4', 'w-saved'].forEach((n) => { iso.FACE['s-' + n] = 'assets/lessons/s-' + n + '.webp'; });

  const isoShot = (stage, sc, at, D, low) => {
    const cams = [], warp = sc.warp && sc.warp(at, D), to = (t, a, b) => { let i = 0; while (i < warp.length - 2 && t >= warp[i + 1][a]) i++; const p = warp[i], q = warp[i + 1]; return p[b] + (t - p[a]) / (q[a] - p[a]) * (q[b] - p[b]); }, less = (t) => warp ? to(Math.min(t, D), 1, 0) : t, real = (t) => warp ? to(t, 0, 1) : t; iso.real = real; iso.takeCues();
    const el = H('<div class="iso">' + shot(() => sc.draw(at, D, (t, k, dt) => cams.push([t, k, dt || .9]))) + '</div>'), svg = el.querySelector('svg'), b = iso.box(), cues = iso.takeCues().map((c) => [real(c[0])].concat(c.slice(1)));
    const top = low + 78, s = Math.min(1010 / (b[2] - b[0]), (1560 - top) / (b[3] - b[1]), 3.2), all = [(b[0] + b[2]) / 2, (b[1] + b[3]) / 2 - ((top + 1560) / 2 / 1920 - .55) * 1920 / s, 1080 / s];
    const view = (k) => { if (k === 'all') return all; const [u, v, z, w] = k; return [u * 22.52, v * 26 - z * 26 - (1040 / 1920 - .55) * w * 16 / 9, w]; };
    const keys = (cams.length ? cams : [[0, 'all', 1]]).map(([t, k, d]) => [t, view(k), d]);
    const set = (v) => { const h = v[2] * 16 / 9; svg.setAttribute('viewBox', [v[0] - v[2] / 2, v[1] - h * .55, v[2], h].map((n) => n.toFixed(2)).join(' ')); };
    stage.append(H('<div class="ground"></div>'), el); const P = parts(svg);
    return { cues, scale: s, render: (t) => { let v = keys[0][1]; for (let i = 1; i < keys.length; i++) { const u = eio(seg(t, keys[i][0], keys[i][0] + keys[i][2])); if (u > 0) v = v.map((n, j) => lerp(n, keys[i][1][j], u)); } set(v); seek(P, less(t)); } };
  };
  // a whole phone with a real screen, and two big numbers beside it
  const hookShot = (stage, sc, at, D) => {
    const o = sc.hook(at, D), R = o.side === 'r', cues = [], px = R ? 552 : 84, nx = R ? 80 : 596, nw = R ? 430 : 410;
    stage.append(H('<div class="ground"></div>'));
    const ph = H('<div class="hk-phone" style="left:' + px + 'px"></div>'), im = o.face.map(([t, f]) => { const i = H('<img alt="" src="assets/lessons/' + f + '.webp">'); ph.append(i); return [t, i]; }); ph.append(H('<div class="hk-gloss"></div>'));
    const rings = (o.taps || []).map(([t, x, y]) => { const r = H('<div class="hk-ring" style="left:' + x * 100 + '%;top:' + y * 100 + '%"></div>'); ph.append(r); cues.push([t, 'tap']); return [t, r]; });
    stage.append(ph);
    const nums = o.nums.map((n, i) => {
      const y = [660, 1100][i], el = H('<p class="hk-num" style="left:' + nx + 'px"></p>'), lab = H('<p class="hk-lab" style="left:' + (nx + 8) + 'px;width:' + nw + 'px">' + n.lab + '</p>'); stage.append(el, lab);
      const size = (v) => { el.style.fontSize = '330px'; el.textContent = v; return Math.min(330, 330 * nw / el.getBoundingClientRect().width); }, fit = (fs) => { el.style.fontSize = fs + 'px'; el.style.top = (y + 264 - fs * .8) + 'px'; };
      if (n.count) fit(size(n.count.fmt(n.count.to))); else n.v.forEach((v) => { v.fs = size(v[1]); }); lab.style.top = (y + 292) + 'px'; (n.v || []).forEach((v, j) => { if (j) cues.push([v[0], v[3] || 'win']); }); return { n, el, fit };
    });
    return { cues, render: (t) => {
      let press = 0; rings.forEach(([a, r]) => { const u = seg(t, a - .12, a + .42); r.style.opacity = u <= 0 || u >= 1 ? 0 : u < .22 ? u / .22 : 1 - eo((u - .22) / .78); r.style.transform = 'scale(' + (.55 + .75 * eo(u)) + ')'; press = Math.max(press, 1 - Math.min(1, Math.abs(t - a) / .14)); });
      ph.style.transform = 'translateY(' + press * 5 + 'px)'; im.forEach(([a, i], k) => { i.style.opacity = k ? seg(t, a, a + .25) : 1; });
      nums.forEach(({ n, el, fit }) => {
        if (n.count) { const c = n.count, k = eio(seg(t, c.t[0], c.t[1])); el.textContent = c.fmt(lerp(c.from, c.to, k)); el.style.color = 'var(' + (n.c || '--main') + ')'; return; }
        let v = n.v[0]; n.v.forEach((x) => { if (t >= x[0]) v = x; }); const k = v === n.v[0] ? 1 : seg(t, v[0], v[0] + .35); el.textContent = v[1]; fit(v.fs); el.style.color = 'var(' + (v[2] || '--second') + ')'; el.style.transform = 'translateY(' + ((1 - eob(k)) * 28).toFixed(2) + 'px)';
      });
    } };
  };
  const endShot = (stage, sc, at, D) => {
    stage.append(H('<div class="ground"><img alt="" src="design/reels/src/blocks.jpg" style="position:absolute;inset:0;width:1080px;height:1920px;object-fit:cover"><div class="bio-shade"></div></div>'));
    const a = H('<div class="words bio-go"><p class="line" style="font-size:104px;line-height:1">' + (ONPROFILE ? 'Link on my profile' : 'Link in bio') + '</p><p class="sub" style="font-size:44px;color:var(--second)">pouryamansouri.github.io/portfolio</p></div>'), b = H('<div class="words bio-name"><p class="sub">Pourya Mansouri</p></div>'), t0 = at("link's", -.5), t1 = t0 + .7;
    stage.append(a, b); const rise = (el, s, t) => { const k = eo(seg(t, s, s + .5)); el.style.opacity = k; el.style.transform = 'translateY(' + lerp(30, 0, k) + 'px)'; };
    return { cues: [[t0 + .1, 'end']], render: (t) => { rise(a, t0, t); rise(b, t1, t); } };
  };
  document.head.append(H('<style>.hk-phone{position:absolute;top:560px;width:444px;height:948px;border-radius:66px;padding:11px;background:#0B0705;box-shadow:inset 0 0 0 2px #9A8D83,2px 1px 0 #A2958C,4px 2px 0 #8D8078,6px 3px 0 #776B63,8px 4px 0 #6C6159,10px 5px 0 #5B4F48,40px 70px 110px rgba(0,0,0,.65)}.hk-phone img{position:absolute;inset:11px;width:422px;height:926px;border-radius:56px}.hk-gloss{position:absolute;inset:11px;border-radius:56px;background:linear-gradient(118deg,rgba(255,255,255,.14),rgba(255,255,255,.03) 34%,transparent 35%)}.hk-ring{position:absolute;width:120px;height:120px;margin:-60px 0 0 -60px;border-radius:50%;background:color-mix(in srgb,var(--main) 40%,transparent);border:5px solid var(--main)}.hk-num{position:absolute;margin:0;line-height:.8;letter-spacing:-.055em;font-weight:600;font-variant-numeric:tabular-nums;white-space:nowrap}.hk-lab{position:absolute;margin:0;font-size:44px;line-height:1.1;letter-spacing:-.02em;font-weight:500;color:var(--mute)}.bio-shade{position:absolute;inset:0;background:linear-gradient(180deg,var(--deep) 0%,color-mix(in srgb,var(--deep) 88%,transparent) 26%,transparent 44%,transparent 62%,color-mix(in srgb,var(--deep) 86%,transparent) 76%,var(--deep) 100%)}.bio-go{left:80px;top:1216px;width:880px}.bio-name{left:80px;top:1414px}</style>'));

  // TM = [{on, dur, words}] for each scene, from the recorded voice
  window.boot = async (n, TM) => {
    const root = document.getElementById('stage'), R = REELS[n]; let a = 0; window.LIST = [];
    R.scenes.forEach((sc, i) => {
      const stage = document.createElement('div'); stage.className = 'st'; root.append(stage);
      const tm = TM[i], at = finder(sc.say, tm.words, 'reel ' + n + ' scene ' + (i + 1)), w = words(stage, sc.say), x = (sc.hook ? hookShot : sc.draw ? isoShot : endShot)(stage, sc, at, tm.dur, 262 + w.box.offsetHeight), next = TM[i + 1];
      stage.append(w.box); LIST.push({ at: a, dur: tm.dur, fade: tm.fade, stage, x, draw: (t) => { x.render(t); speak(w, tm.words, t, [tm.fade ? tm.fade * .45 : 0, next && next.fade ? tm.dur - .04 : 0]); } }); a += tm.dur;
    });
    await document.fonts.ready; await Promise.all([...document.images].map((i) => i.decode().catch(() => { console.error('picture', i.src); })));
    return { total: a, cues: LIST.flatMap((s) => s.x.cues.filter((c) => c[0] < s.dur - .15).map((c) => [+(s.at + c[0]).toFixed(3), c[1]])), scale: LIST.map((s) => s.x.scale && +s.x.scale.toFixed(2)) };
  };
  window.frame = (t) => {
    let i = LIST.findIndex((s) => t < s.at + s.dur - 1e-6); if (i < 0) i = LIST.length - 1; const s = LIST[i], f = s.fade ? seg(t, s.at, s.at + s.fade) : 1;
    LIST.forEach((x, k) => { x.stage.style.display = k === i || (k === i - 1 && f < 1) ? 'block' : 'none'; });
    if (f < 1) { const p = LIST[i - 1]; p.stage.style.opacity = 1; p.draw(p.dur); } s.stage.style.opacity = f < 1 ? f * f * (3 - 2 * f) : 1; s.draw(t - s.at);
  };
}
