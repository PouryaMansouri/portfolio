    // ---------- live stage: the drawing kit, driven by what the visitor does ----------
    const NS = 'http://www.w3.org/2000/svg';
    const calm = (() => { try { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (err) { return false; } })();
    const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
    const nf = (v) => Math.round(v).toLocaleString('en-US');
    const join = (list) => { const a = list.reduce((o, v) => o.concat(v), []); return { L: a[0].L, d: a[a.length - 1].d, s: a.map((i) => i.s).join(''), a: a[a.length - 1].a }; };
    const GATE = (x, y, name, pal) => { const p = pal || 'cream'; return join([B(x, y, 0, 0.7, 1.3, 2.9, p), B(x + 2.3, y, 0, 0.7, 1.3, 2.9, p), B(x, y, 2.9, 3, 1.3, 0.8, p, { face: name, size: 10.5 })]); };
    const tray = (x, y, w) => B(x, y, 0, w, 1.8, 0.3, 'dark', { L: 0.5 });
    const cubeSvg = (pal, q) => '<circle cy="' + -q + '" r="' + q * 2.8 + '" fill="url(#' + gp + 'g-' + pal + ')"/>' + boxAt([0, -2.2 * q], q * 1.2, q * 1.2, q * 1.2, q / 3, pal);
    const pegSvg = (c, bag) => '<g stroke="#2B1B12" stroke-width="1.2" stroke-linejoin="round"><ellipse cx="0" cy="0" rx="6.5" ry="3.4" fill="' + c[2] + '"/><path d="M-6.5,0V-11a6.5,4.4 0 0 1 13,0V0a6.5,3.4 0 0 1 -13,0z" fill="' + c[1] + '"/><circle cx="0" cy="-19" r="5.6" fill="' + c[0] + '"/>' + (bag ? '<path d="M6,-10h9v10h-9z" fill="#FBF4E8"/><path d="M8,-10a2.5,3 0 0 1 5,0" fill="none"/>' : '') + '</g>';

    class Live {
      constructor(host) {
        this.host = host; this.nodes = new Map(); this.movers = []; this.timers = []; this.loops = [];
        this.speed = 1; this.now = 0; this.raf = 0; this.on = false;
        this.pad = { l: 40, r: 40, t: 40, b: 40 }; this.cam = null; this.focus = null; this.focusAt = -9e9;
        host.innerHTML = '<svg role="group" aria-label="Live diagram. Parts can be selected." style="display:block;width:100%;height:100%">' + defs('L') + '<path class="grid" stroke="rgba(246,239,228,.06)" stroke-width="1" fill="none"/><g></g><g></g><g></g><g></g></svg>';
        this.svg = host.firstChild; const g = this.svg.querySelectorAll('g');
        this.gRoad = g[0]; this.gProp = g[1]; this.gTok = g[2]; this.gNote = g[3];
        if (window.ResizeObserver) { this.ro = new ResizeObserver(() => this.fit()); this.ro.observe(host); }
        if (window.IntersectionObserver) { this.io = new IntersectionObserver((e) => { if (e[0].isIntersecting) this.start(); else this.stop(); }); this.io.observe(host.closest('.stage') || host); } else this.start();
      }
      start() { if (this.on) return; this.on = true; this.last = performance.now(); this.raf = requestAnimationFrame((t) => this.tick(t)); }
      stop() { this.on = false; cancelAnimationFrame(this.raf); }
      destroy() { this.stop(); if (this.ro) this.ro.disconnect(); if (this.io) this.io.disconnect(); this.clear(); }
      // ---- parts ----
      scene(defs) {
        this.clear(); this.nodes.forEach((n) => n.g.remove()); this.nodes.clear();
        bb = [1e9, 1e9, -1e9, -1e9];
        defs.forEach((d) => { const n = { id: d.id, draw: d.draw, st: Object.assign({}, d.st), info: d.info, g: document.createElementNS(NS, 'g'), off: !!d.off }; n.g.setAttribute('data-id', d.id); this.nodes.set(d.id, n); const keep = bb.slice(); this.redraw(n); if (n.it.L < 0) bb = keep; });
        this.box = bb.slice();
        this.nodes.forEach((n) => { if (n.info) { n.g.setAttribute('tabindex', '0'); n.g.setAttribute('role', 'button'); n.g.setAttribute('aria-label', n.info[0]); n.g.setAttribute('class', 'tap'); } });
        this.sort(); this.cam = null; this.fit();
        if (!calm) { let i = 0; Array.from(this.gProp.children).forEach((g) => { g.animate([{ transform: 'translateY(-46px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 520, delay: 45 * i++, easing: 'cubic-bezier(.23,1,.32,1)', fill: 'backwards' }); }); }
      }
      sort() {
        const a = Array.from(this.nodes.values()).filter((n) => !n.off).sort((p, q) => p.it.L - q.it.L || p.it.d - q.it.d);
        a.forEach((n) => (n.it.L < 0 ? this.gRoad : this.gProp).appendChild(n.g));
      }
      redraw(n) { n.it = n.draw(n.flash ? Object.assign({}, n.st, { pal: n.flash }) : n.st); n.g.innerHTML = n.it.s; }
      get(id) { return this.nodes.get(id); }
      set(id, patch) { const n = this.nodes.get(id); if (!n) return; let same = true; for (const k in patch) if (JSON.stringify(n.st[k]) !== JSON.stringify(patch[k])) same = false; if (same) return; Object.assign(n.st, patch); this.redraw(n); }
      show(id, yes) {
        const n = this.nodes.get(id); if (!n || n.off === !yes) return; n.off = !yes;
        if (yes) { this.sort(); if (!calm) n.g.animate([{ transform: 'translateY(-90px)', opacity: 0 }, { transform: 'translateY(0)', opacity: 1, offset: 0.7 }, { transform: 'translateY(-7px)', offset: 0.84 }, { transform: 'none' }], { duration: 620, easing: 'ease-out' }); }
        else n.g.remove();
      }
      flash(id, pal, ms) { const n = this.nodes.get(id); if (!n || n.off) return; n.flash = pal || 'hot'; this.redraw(n); n.fl = (n.fl || 0) + 1; const k = n.fl; this.after(ms || 520, () => { if (n.fl === k) { n.flash = null; this.redraw(n); } }); }
      shake(id) { const n = this.nodes.get(id); if (n && !calm) n.g.animate([0, -5, 5, -4, 3, 0].map((x) => ({ transform: 'translateX(' + x + 'px)' })), { duration: 380 }); }
      hop(id) { const n = this.nodes.get(id); if (n && !calm) n.g.animate([{ transform: 'none' }, { transform: 'translateY(-12px)' }, { transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.34,1.4,.64,1)' }); }
      // ---- places ----
      pt(p) {
        if (typeof p === 'string') { if (p === 'phone') return this.phonePt ? this.phonePt() : [0, 0]; const n = this.nodes.get(p); const a = n.it.a; return P(a[0], a[1], a[2]); }
        return Array.isArray(p) ? P(p[0], p[1], p[2] || 0) : [p.sx, p.sy];
      }
      fromPx(px, py) { const v = this.cam || { x: 0, y: 0, s: 1 }; return [v.x + px / v.s, v.y + py / v.s]; }
      toPx(p) { const v = this.cam || { x: 0, y: 0, s: 1 }; return [(p[0] - v.x) * v.s, (p[1] - v.y) * v.s]; }
      view() {
        const W = this.host.clientWidth || 800, H = this.host.clientHeight || 600, b = this.box, p = this.narrow ? { l: 12, r: 12, t: 76, b: 62 } : this.pad;
        const bw = b[2] - b[0], bh = b[3] - b[1], s = Math.min((W - p.l - p.r) / bw, (H - p.t - p.b) / bh, 1.3);
        return { s: s, x: (b[0] + b[2]) / 2 - (p.l + (W - p.l - p.r) / 2) / s, y: (b[1] + b[3]) / 2 - (p.t + (H - p.t - p.b) / 2) / s, W: W, H: H };
      }
      fit() { if (!this.box) return; this.home = this.view(); if (!this.cam || !this.narrow) this.cam = Object.assign({}, this.home); this.frame(); }
      frame() {
        const v = this.cam, W = this.home.W / v.s, H = this.home.H / v.s;
        this.svg.setAttribute('viewBox', v.x.toFixed(1) + ' ' + v.y.toFixed(1) + ' ' + W.toFixed(1) + ' ' + H.toFixed(1));
        const gk = Math.round(v.x / 60) + ':' + Math.round(v.y / 60) + ':' + Math.round(W / 60); if (gk === this.gk) return; this.gk = gk;
        let d = ''; const x0 = v.x - 80, x1 = v.x + W + 80, y0 = v.y - 80, y1 = v.y + H + 80;
        for (let c = Math.floor((y0 - x1 * 0.5774) / 52) * 52; c < y1 - x0 * 0.5774; c += 52) d += 'M' + x0.toFixed(0) + ',' + (x0 * 0.5774 + c).toFixed(0) + 'L' + x1.toFixed(0) + ',' + (x1 * 0.5774 + c).toFixed(0);
        for (let c = Math.floor((y0 + x0 * 0.5774) / 52) * 52; c < y1 + x1 * 0.5774; c += 52) d += 'M' + x0.toFixed(0) + ',' + (-x0 * 0.5774 + c).toFixed(0) + 'L' + x1.toFixed(0) + ',' + (-x1 * 0.5774 + c).toFixed(0);
        this.svg.querySelector('.grid').setAttribute('d', d);
      }
      // ---- time ----
      after(ms, fn) { this.timers.push({ at: this.now + ms, fn: fn }); }
      wait(ms) { return new Promise((ok) => this.after(ms, ok)); }
      every(ms, fn) { const l = { ms: ms, next: this.now + ms, fn: fn }; this.loops.push(l); return l; }
      halt(l) { this.loops = this.loops.filter((x) => x !== l); }
      clear() { this.movers.forEach((m) => m.g.remove()); this.movers = []; this.timers = []; this.loops = []; this.gNote.innerHTML = ''; this.gTok.innerHTML = ''; this.nodes.forEach((n) => { if (n.flash) { n.flash = null; this.redraw(n); } }); }
      // ---- things that travel ----
      send(label, path, pal, o) {
        o = o || {};
        const c = PAL[pal || 'hot'], g = document.createElementNS(NS, 'g');
        let s = o.peg ? pegSvg(c, o.bag) : cubeSvg(pal || 'hot', o.small ? 5 : 9);
        if (label) { const wd = label.length * 7.5 + 20; s += '<g><rect x="' + -wd / 2 + '" y="-50" width="' + wd + '" height="24" rx="12" fill="#120B08" stroke="' + c[1] + '" stroke-width="1.6"/><text y="-37.5" font-size="12.5" fill="#F6EFE4" font-weight="500" text-anchor="middle" dominant-baseline="central" font-family="\'Geist Mono\',monospace">' + esc(label) + '</text></g>'; }
        g.innerHTML = s; if (o.dim) g.setAttribute('opacity', '.5'); this.gTok.appendChild(g);
        const pts2 = path.map((p) => this.pt(p));
        const m = { g: g, p: pts2, ids: path, i: 0, t: 0, o: o, big: !!label };
        m.durs = pts2.slice(1).map((q, i) => o.dur || clamp(Math.hypot(q[0] - pts2[i][0], q[1] - pts2[i][1]) * 3.1, 420, 1050));
        this.place(m, pts2[0], 0);
        return new Promise((ok) => { m.ok = ok; this.movers.push(m); });
      }
      place(m, p, lift) { m.at = p; m.g.setAttribute('transform', 'translate(' + p[0].toFixed(1) + ',' + (p[1] - lift).toFixed(1) + ')'); if (m.big) { this.focus = p; this.focusAt = this.now; } }
      burst(id, pal, n) {
        if (calm) return; const p = typeof id === 'object' && id.sx != null ? [id.sx, id.sy] : this.pt(id), c = PAL[pal || 'ok'];
        for (let i = 0; i < (n || 14); i++) {
          const e = document.createElementNS(NS, 'rect'); e.setAttribute('width', 6); e.setAttribute('height', 6); e.setAttribute('x', p[0] - 3); e.setAttribute('y', p[1] - 3); e.setAttribute('fill', c[i % 2]); this.gTok.appendChild(e);
          const a = Math.random() * 6.28, r = 34 + Math.random() * 52;
          e.animate([{ transform: 'none', opacity: 1 }, { transform: 'translate(' + (Math.cos(a) * r).toFixed(0) + 'px,' + (Math.sin(a) * r * 0.7 - 34).toFixed(0) + 'px)', opacity: 1, offset: 0.55 }, { transform: 'translate(' + (Math.cos(a) * r * 1.25).toFixed(0) + 'px,' + (Math.sin(a) * r * 0.7 + 22).toFixed(0) + 'px)', opacity: 0 }], { duration: 850, easing: 'cubic-bezier(.23,1,.32,1)' }).onfinish = () => e.remove();
        }
      }
      note(id, text, kind, ms) {
        const p = this.pt(id), wd = text.length * 7.4 + 26, y = p[1] - 34;
        const col = { bad: '#F0666A', ok: '#4FC48F', hot: '#FD7F2D' }[kind] || '#FFFDF8', g = document.createElementNS(NS, 'g');
        const key = typeof id === 'string' ? id : p.join(); Array.from(this.gNote.children).forEach((c) => { if (c.getAttribute('data-k') === key) c.remove(); });
        g.setAttribute('data-k', key);
        g.innerHTML = '<path d="M' + (p[0] - 6) + ',' + (y - 1) + 'l6,9l6,-9z" fill="' + col + '"/><rect x="' + (p[0] - wd / 2) + '" y="' + (y - 28) + '" width="' + wd + '" height="28" rx="14" fill="' + col + '"/><text x="' + p[0] + '" y="' + (y - 13.5) + '" font-size="13.5" fill="#120B08" font-weight="600" text-anchor="middle" dominant-baseline="central" font-family="\'Geist\',sans-serif">' + esc(text) + '</text>';
        this.gNote.appendChild(g); this.focus = p; this.focusAt = this.now;
        if (!calm) g.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 200, easing: 'cubic-bezier(.23,1,.32,1)' });
        if (ms !== 0) this.after(ms || 1900, () => g.remove());
        return g;
      }
      tick(t) {
        if (!this.on) return;
        const real = Math.min(60, t - this.last); this.last = t;
        const dt = real * this.speed; this.now += dt;
        if (this.timers.length) { const due = this.timers.filter((x) => x.at <= this.now); if (due.length) { this.timers = this.timers.filter((x) => x.at > this.now); due.forEach((x) => x.fn()); } }
        this.loops.slice().forEach((l) => { if (this.now >= l.next) { l.next = this.now + l.ms; l.fn(); } });
        const list = this.movers; let gone = false;
        for (let k = 0; k < list.length; k++) {
          const m = list[k]; if (m.dead) { gone = true; continue; }
          m.t += dt; let d = m.durs[m.i];
          while (d != null && m.t >= d) { m.t -= d; m.i++; const id = m.ids[m.i]; if (typeof id === 'string' && id !== 'phone' && !m.o.quiet) this.flash(id, m.o.mark, 420); d = m.durs[m.i]; }
          if (d == null) { m.dead = gone = true; m.g.remove(); m.ok('there'); continue; }
          const a = m.p[m.i], b = m.p[m.i + 1], u = m.t / d, e = m.o.peg ? u : u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
          if (m.o.lose && m.i === m.durs.length - 1 && u > m.o.lose) { m.dead = gone = true; const at = m.at; m.g.remove(); this.burst({ sx: at[0], sy: at[1] }, 'bad', 10); m.ok('lost'); continue; }
          const dist = Math.hypot(b[0] - a[0], b[1] - a[1]), lift = calm ? 0 : m.o.peg ? Math.abs(Math.sin(u * d / 90)) * 2.4 : Math.sin(Math.PI * u) * Math.min(34, dist * 0.18);
          this.place(m, calm ? (u < 0.5 ? a : b) : [a[0] + (b[0] - a[0]) * e, a[1] + (b[1] - a[1]) * e], lift);
        }
        if (gone) this.movers = this.movers.filter((m) => !m.dead);
        if (this.narrow && this.home && this.cam) {
          const near = this.focus && this.now - this.focusAt < 2600, z = Math.max(this.home.s, 0.92);
          const to = near ? { s: z, x: this.focus[0] - this.home.W / 2 / z, y: this.focus[1] - this.home.H * 0.52 / z } : this.home, q = 1 - Math.exp(-real / 300), c = this.cam;
          if (Math.abs(to.x - c.x) + Math.abs(to.y - c.y) > 0.6 || Math.abs(to.s - c.s) > 0.002) { c.s += (to.s - c.s) * q; c.x += (to.x - c.x) * q; c.y += (to.y - c.y) * q; this.frame(); }
        }
        if (this.onTick) this.onTick(dt);
        this.raf = requestAnimationFrame((n) => this.tick(n));
      }
    }

    // ---------- the simulator around it: phone, missions, meters, narration, trace ----------
    const TICK = '<svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 6.3l2.4 2.4 4.6-5.2"/></svg>';
    class Sim {
      constructor(root, id, missions) {
        this.id = id; this.missions = missions; this.eng = false; this.trace = []; this.pace = 1; this.gen = 0;
        this.saved = {}; try { this.saved = JSON.parse(window.localStorage.getItem('pm-tour-' + id) || '{}') || {}; } catch (err) { /* storage is optional */ }
        root.innerHTML = '<div class="tabs" role="tablist" aria-label="Missions"></div><div class="stage"><div class="view"><div class="scene"></div><div class="meters"></div><div class="say" aria-live="polite"><span></span></div><div class="pop" hidden></div></div><div class="phone"><div class="screen"></div></div><div class="side"><div class="side-in"><div class="s1"></div><div class="s2"></div><div class="s3"></div></div></div><div class="tools"><button type="button" data-act="speed">Speed 1\u00d7</button><button type="button" data-act="again">Start over</button></div></div><div class="under"><div class="trace"></div><div class="earned"></div></div>';
        const q = (s) => root.querySelector(s);
        this.root = root; this.el = { tabs: q('.tabs'), stage: q('.stage'), scene: q('.scene'), meters: q('.meters'), say: q('.say span'), phone: q('.phone'), screen: q('.screen'), side: q('.side'), s1: q('.s1'), s2: q('.s2'), s3: q('.s3'), pop: q('.pop'), trace: q('.trace'), earned: q('.earned') };
        this.live = new Live(this.el.scene);
        this.live.phonePt = () => this.phoneAt();
        this.live.onTick = (dt) => { if (this.step) this.step(dt); };
        this.mq = window.matchMedia('(max-width: 1120px)');
        const size = () => { this.live.narrow = this.mq.matches; const w = this.el.stage.clientWidth; this.live.pad = w > 1250 ? { l: 372, r: 356, t: 104, b: 104 } : { l: 334, r: 322, t: 104, b: 104 }; this.live.fit(); };
        this.size = size; size(); if (this.mq.addEventListener) this.mq.addEventListener('change', size); window.addEventListener('resize', size);
        root.addEventListener('click', (e) => this.click(e));
        root.addEventListener('keydown', (e) => { const g = e.target.closest && e.target.closest('g.tap'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); this.tapNode(g.getAttribute('data-id')); } if (e.key === 'Escape') this.closePop(); });
        root.addEventListener('input', (e) => { const n = e.target.getAttribute('data-in'); if (n && this['in_' + n]) this['in_' + n](Number(e.target.value)); });
        this.el.stage.addEventListener('pointermove', (e) => { if (calm || this.live.narrow || e.pointerType === 'touch') return; const r = this.el.stage.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5; this.el.phone.style.transform = 'perspective(1300px) rotateY(' + (9 + x * 11).toFixed(1) + 'deg) rotateX(' + (-y * 8).toFixed(1) + 'deg)'; });
        this.el.stage.addEventListener('pointerleave', () => { this.el.phone.style.transform = ''; });
      }
      destroy() { this.live.destroy(); window.removeEventListener('resize', this.size); }
      phoneAt() {
        const s = this.el.scene.getBoundingClientRect(), p = this.el.phone.getBoundingClientRect();
        if (this.live.narrow) { const v = this.live.home, w = this.live.fromPx(this.live.home.W * 0.12, v.H - 40); return w; }
        return this.live.fromPx(p.right - s.left - 18, p.top - s.top + p.height * 0.5);
      }
      // ---- painting ----
      put(el, html) {
        if (el.__h === html) return; el.__h = html;
        const f = document.activeElement, act = f && el.contains(f) ? f.getAttribute('data-act') + '|' + f.getAttribute('data-arg') : null, top = el.scrollTop;
        el.innerHTML = html; el.scrollTop = top;
        if (act) { const b = Array.from(el.querySelectorAll('[data-act]')).find((x) => x.getAttribute('data-act') + '|' + x.getAttribute('data-arg') === act); if (b) b.focus({ preventScroll: true }); }
      }
      btn(act, label, cls, arg, more) { return '<button type="button" data-act="' + act + '"' + (arg != null ? ' data-arg="' + arg + '"' : '') + ' class="' + (cls || '') + (this.hint === act + (arg != null ? ':' + arg : '') ? ' hint' : '') + '"' + (more || '') + '>' + label + '</button>'; }
      // the phone face is drawn at 390 x 844 and scaled down; status bar and island are the same for every app
      face() { return '<div class="face">' + this.screen() + this.top() + '</div>'; }
      top() { const o = this.status ? this.status() : {}, c = o.light ? '#fff' : '#111', b = o.bars == null ? 4 : o.bars; return '<div class="st" style="color:' + c + '" aria-hidden="true"><b' + (o.id ? ' data-b="' + o.id + '"' : '') + '>' + (o.time || '21:04') + '</b><i></i><svg width="70" height="14" viewBox="0 0 70 14" fill="currentColor">' + [[0, 8.4], [4.9, 6], [9.8, 3.4], [14.7, 0.8]].map((v, i) => '<rect x="' + v[0] + '" y="' + v[1] + '" width="3.2" height="' + (13 - v[1]) + '" rx=".9"' + (i < b ? (b === 1 ? ' fill="#E5484D"' : '') : ' opacity=".25"') + '/>').join('') + '<path d="M31.7 3.2c2.4 0 4.6.9 6.3 2.500l1.2-1.300A10.900 10.900 0 0 0 31.700 1.400c-2.900 0-5.600 1.100-7.500 3l1.200 1.300a9.100 9.100 0 0 1 6.300-2.500zm0 3.800c1.400 0 2.700.500 3.700 1.400l1.200-1.300a7.200 7.200 0 0 0-9.800 0L28 8.400a5.400 5.400 0 0 1 3.700-1.400zm-2.300 3 2.300 2.600L34 10a3.400 3.400 0 0 0-4.600 0z"' + (b === 1 ? ' opacity=".25"' : '') + '/><rect x="45.600" y="1.400" width="20.600" height="11" rx="3.200" fill="none" stroke="currentColor" stroke-opacity=".45"/><rect x="47.200" y="3" width="15" height="7.800" rx="1.900"/></svg></div>'; }
      // a line of feedback that belongs to the app itself, with an English line for the reader
      toast(kind, fa, en, at) { return '<div class="tst ' + kind + '" role="status" style="' + (at || 'bottom:112px') + '"><i>' + (kind === 'ok' ? '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg>' : kind === 'wait' ? '<u class="sp2"></u>' : '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M12 5.500v8M12 18.400h.01"/></svg>') + '</i><span>' + (fa ? '<b>' + fa + '</b>' : '') + '<small lang="en" dir="ltr">' + en + '</small></span></div>'; }
      sw(arg, name, sub, on, kind) { if (this.mini) kind += ' mini'; return '<button type="button" role="switch" aria-checked="' + on + '" data-act="sw" data-arg="' + arg + '" class="sw ' + kind + (on ? ' on' : '') + (this.hint === 'sw:' + arg ? ' hint' : '') + '"><span class="sw-t"><b>' + name + '</b><small>' + sub + '</small></span><i aria-hidden="true"></i></button>'; }
      paint() {
        const M = this.missions, m = M[this.mi], st = this.saved;
        this.put(this.el.tabs, M.map((x, i) => '<button type="button" role="tab" aria-selected="' + (i === this.mi) + '" data-act="mission" data-arg="' + i + '" class="tab' + (i === this.mi ? ' on' : '') + (st[i] ? ' got' : '') + '"><span class="n">' + (st[i] ? TICK : i + 1) + '</span>' + x.tab + '</button>').join(''));
        const cur = m.steps.find((s) => !this.ticks[s[0]]);
        let h = '<div class="k">Mission ' + (this.mi + 1) + ' of ' + M.length + '</div><h2>' + (this.won ? m.learn[0] : m.title) + '</h2>';
        if (this.won) h += '<p class="won">' + m.learn[1] + '</p>';
        else h += '<p>' + m.goal + '</p>';
        this.mini = !!m.mini; if (!(this.won && this.mini)) h += '<ol class="steps">' + m.steps.map((s) => '<li class="' + (this.ticks[s[0]] ? 'ok' : s === cur ? 'cur' : '') + '"><span>' + (this.ticks[s[0]] ? TICK : '') + '</span>' + s[1] + '</li>').join('') + '</ol>';
        const c = this.controls ? this.controls(m) : ''; this.put(this.el.s1, h); this.put(this.el.s2, c); h = this.extra ? this.extra(m) : '';
        if (this.won) h += this.mi + 1 < M.length ? this.btn('mission', 'Next: ' + M[this.mi + 1].title + ' \u2192', 'go', this.mi + 1) : '<a class="go" href="' + this.nextHref + '">' + this.nextName + ' \u2192</a>';
        this.put(this.el.s3, h);
        this.put(this.el.screen, this.face());
        this.put(this.el.meters, this.meters().map((x) => '<div class="' + (x[2] || '') + '"><small>' + x[0] + '</small><b>' + x[1] + '</b></div>').join(''));
        this.paintUnder(); if (!this.busy) this.guide();
      }
      // on small screens, bring the next thing to press into view
      guide() {
        if (!this.live.narrow || this.hint === this.hintWas) return; this.hintWas = this.hint; const e = this.root.querySelector('.hint'); if (!e) return;
        const r = e.getBoundingClientRect(), top = this.el.scene.getBoundingClientRect().bottom; if (r.top < top + 8 || r.bottom > window.innerHeight - 8) window.scrollBy({ top: r.top - top - Math.max(20, (window.innerHeight - top) * 0.42), behavior: calm ? 'auto' : 'smooth' });
      }
      paintUnder() {
        const t = this.trace.slice(-9);
        this.put(this.el.trace, '<div class="uh"><h3>What just happened</h3><div class="seg" role="group" aria-label="Wording"><button type="button" data-act="words" data-arg="0" aria-pressed="' + !this.eng + '">Plain words</button><button type="button" data-act="words" data-arg="1" aria-pressed="' + this.eng + '">Engineer</button></div></div>' + (t.length ? '<ol>' + t.map((r) => '<li class="' + (r.kind || '') + '"><span class="tn">' + r.n + '</span><span class="' + (this.eng && r.code ? 'code' : '') + '">' + esc(this.eng && r.code ? r.code : r.plain) + '</span></li>').join('') + '</ol>' : '<p class="empty">Do something on the stage. Every hop your request makes is written down here.</p>'));
        const got = this.missions.filter((m, i) => this.saved[i]).length;
        this.put(this.el.earned, '<div class="uh"><h3>What you have learned</h3><span class="cnt">' + got + ' of ' + this.missions.length + '</span></div><div class="cards">' + this.missions.map((m, i) => this.saved[i] ? '<a class="card got" href="Courses.dc.html#/' + m.lesson[0] + '/1"><b>' + m.learn[0] + '</b><small>Lesson: ' + m.lesson[1] + ' \u2192</small></a>' : '<button type="button" class="card" data-act="mission" data-arg="' + i + '"><b>' + m.tab + '</b><small>Not played yet</small></button>').join('') + '</div>');
      }
      say(text) { if (this.said === text) return; this.said = text; const e = this.el.say; e.textContent = text; if (!calm && e.animate) e.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 240, easing: 'cubic-bezier(.23,1,.32,1)' }); }
      log(plain, code, kind) { if (!plain) return; this.trace.push({ n: this.trace.length + 1, plain: plain, code: code, kind: kind }); this.paintUnder(); }
      // one hop: say it, write it down, move it, and leave time to read it
      async hop(label, path, pal, plain, code, o) {
        const t0 = this.live.now;
        if (plain) { this.say(plain); this.log(plain, code, pal === 'bad' ? 'bad' : ''); }
        const r = await this.live.send(label, path, pal, o);
        if (plain) { const read = (700 + plain.split(' ').length * 210) * this.pace, left = read - (this.live.now - t0); if (left > 0) await this.live.wait(left); }
        return r;
      }
      // ---- missions ----
      mission(i) {
        this.mi = i; this.won = false; this.ticks = {}; this.trace = []; this.hint = null; this.busy = false; this.gen++; this.closePop();
        this.live.speed = this.live.speed || 1; this.enter(i); this.say(this.missions[i].open); this.hintWas = this.hint; this.paint(); const on = this.el.tabs.querySelector('.on'); if (on) this.el.tabs.scrollLeft = on.offsetLeft - 24;
        try { window.history.replaceState(null, '', '#/' + (i + 1)); } catch (err) { /* sandboxed preview: no history */ }
      }
      tick(id) {
        const m = this.missions[this.mi]; if (this.ticks[id] || !m.steps.some((s) => s[0] === id)) return; this.ticks[id] = 1;
        if (!this.won && m.steps.every((s) => this.ticks[s[0]])) { this.won = true; this.hint = this.mi + 1 < this.missions.length ? 'mission:' + (this.mi + 1) : null; this.saved[this.mi] = 1; try { window.localStorage.setItem('pm-tour-' + this.id, JSON.stringify(this.saved)); } catch (err) { /* storage is optional */ } if (!calm) this.el.side.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.025)' }, { transform: 'scale(1)' }], { duration: 420 }); }
        this.paint();
      }
      // ---- input ----
      click(e) {
        const b = e.target.closest('[data-act]');
        if (b && this.root.contains(b)) {
          const a = b.getAttribute('data-act'), v = b.getAttribute('data-arg');
          if (a === 'mission') { this.mission(Number(v)); if (this.live.narrow || this.el.stage.getBoundingClientRect().top < -60) this.el.tabs.scrollIntoView({ block: 'start', behavior: calm ? 'auto' : 'smooth' }); return; }
          if (a === 'again') { this.mission(this.mi); return; }
          if (a === 'speed') { const s = { 1: 2, 2: 0.5, 0.5: 1 }[this.live.speed]; this.live.speed = s; b.textContent = 'Speed ' + (s === 0.5 ? '\u00bd' : s) + '\u00d7'; return; }
          if (a === 'words') { this.eng = v === '1'; this.paintUnder(); return; }
          if (a === 'close') { this.closePop(); return; }
          if (this['do_' + a]) this['do_' + a](v); return;
        }
        const g = e.target.closest('g.tap'); if (g) this.tapNode(g.getAttribute('data-id')); else if (!e.target.closest('.pop')) this.closePop();
      }
      tapNode(id) {
        if (this.nodeTap && this.nodeTap(id)) return;
        const n = this.live.get(id); if (!n || !n.info) return;
        const p = this.live.toPx(this.live.pt(id)), e = this.el.pop, W = this.el.stage.clientWidth;
        e.innerHTML = '<button type="button" data-act="close" aria-label="Close">\u00d7</button><b>' + n.info[0] + '</b><p>' + n.info[1] + '</p>';
        e.hidden = false; const w = 264; e.style.left = clamp(p[0] - w / 2, 12, W - w - 12) + 'px'; e.style.top = clamp(p[1] + 14, 12, this.el.scene.clientHeight - 190) + 'px';
        this.live.hop(id);
      }
      closePop() { this.el.pop.hidden = true; }
    }
