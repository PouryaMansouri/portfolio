    // ---------- the lesson player: narrated scenes, transcript, question, library ----------
    const calm = (() => { try { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (err) { return false; } })();
    const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
    const mmss = (s) => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
    const two = (n) => (n < 10 ? '0' : '') + n;
    const svg = (p, s) => '<svg aria-hidden="true" viewBox="0 0 24 24" width="' + (s || 22) + '" height="' + (s || 22) + '" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + p + '</svg>';
    const IC = {
      play: '<svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M7.5 4.6c0-1 1.1-1.6 2-1.1l11 7.1c.8.5.8 1.7 0 2.2l-11 7.1c-.9.5-2-.1-2-1.1z" transform="translate(-1.4 .3)"/></svg>',
      pause: '<svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><rect x="5.4" y="4" width="4.6" height="16" rx="1.6"/><rect x="14" y="4" width="4.6" height="16" rx="1.6"/></svg>',
      back: svg('<path d="M18 6 9.5 12 18 18z" fill="currentColor"/><path d="M6 6v12"/>', 20), next: svg('<path d="m6 6 8.500 6L6 18z" fill="currentColor"/><path d="M18 6v12"/>', 20),
      cc: svg('<rect x="3" y="5.500" width="18" height="13" rx="3.4"/><path d="M10.4 10.400a2.300 2.300 0 1 0 0 3.200M17 10.400a2.300 2.300 0 1 0 0 3.200"/>'),
      on: svg('<path d="M4 9.600v4.800h3.400L12 18.400V5.600L7.400 9.600z" fill="currentColor"/><path d="M15.400 9.200a4 4 0 0 1 0 5.600M18 6.800a7.400 7.400 0 0 1 0 10.400"/>'),
      off: svg('<path d="M4 9.600v4.800h3.400L12 18.400V5.600L7.400 9.600z" fill="currentColor"/><path d="m16 9.800 4.400 4.400M20.400 9.800 16 14.200"/>'),
      full: svg('<path d="M4 9V5.500A1.500 1.500 0 0 1 5.500 4H9M15 4h3.500A1.500 1.500 0 0 1 20 5.500V9M20 15v3.500a1.500 1.500 0 0 1-1.500 1.500H15M9 20H5.500A1.500 1.500 0 0 1 4 18.500V15"/>'),
      bulb: svg('<path d="M9 17.500h6M10 20.500h4M12 3.500a6 6 0 0 0-3.600 10.800c.4.300.6.800.6 1.300h6c0-.5.2-1 .6-1.300A6 6 0 0 0 12 3.500z"/>'),
      grid: svg('<rect x="4" y="4" width="6.600" height="6.600" rx="1.800"/><rect x="13.400" y="4" width="6.600" height="6.600" rx="1.800"/><rect x="4" y="13.400" width="6.600" height="6.600" rx="1.800"/><rect x="13.400" y="13.400" width="6.600" height="6.600" rx="1.800"/>', 19),
      ok: svg('<path d="m5.500 12.600 4.300 4.300 8.700-9.400"/>', 18)
    };
    // soft sound cues, made on the spot: what each event in the scene sounds like
    class Cues {
      constructor() { this.last = 0; }
      wake() { if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume(); return; } const A = window.AudioContext || window.webkitAudioContext; if (!A) return; try { this.ctx = new A(); this.out = this.ctx.createGain(); this.out.gain.value = 0.55; this.out.connect(this.ctx.destination); } catch (err) { this.ctx = null; } }
      tone(f, at, len, vol, type) { const c = this.ctx, t = c.currentTime + at, o = c.createOscillator(), g = c.createGain(), l = c.createBiquadFilter(); o.type = type || 'sine'; o.frequency.value = f; l.type = 'lowpass'; l.frequency.value = 2400; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + len); o.connect(l); l.connect(g); g.connect(this.out); o.start(t); o.stop(t + len + 0.03); }
      play(kind) {
        if (!this.ctx || this.ctx.state !== 'running') return; const n = performance.now(); if (n - this.last < 170) return; this.last = n;
        const T = (a) => a.forEach((x) => this.tone.apply(this, x));
        T({ go: [[523, 0, 0.2, 0.06, 'triangle']], back: [[659, 0, 0.2, 0.05, 'triangle']], bad: [[208, 0, 0.26, 0.08]], no: [[175, 0, 0.34, 0.09], [165, 0.05, 0.34, 0.06]], win: [[784, 0, 0.28, 0.05], [1047, 0.09, 0.42, 0.045]], note: [[587, 0, 0.24, 0.04]], tap: [[1320, 0, 0.06, 0.045, 'triangle']], page: [[392, 0, 0.5, 0.045], [587, 0.07, 0.55, 0.04]] }[kind] || []);
      }
    }
    class Film {
      constructor(root, D) {
        this.root = root; this.D = D; this.L = D.lessons; this.N = D.narr; this.T = D.time; this.li = 0; this.k = 0; this.mode = 'poster'; this.playing = false; this.rate = 1; this.cc = true; this.sound = true; this.seen = {}; this.right = {};
        try { this.seen = JSON.parse(window.localStorage.getItem('pm-lessons-seen') || '{}') || {}; const p = JSON.parse(window.localStorage.getItem('pm-lessons-set') || '{}') || {}; if (p.cc === false) this.cc = false; if (p.sound === false) this.sound = false; } catch (err) { /* storage is optional */ }
        root.innerHTML = '<div class="head"><div class="crumb"></div><div class="hr"><div class="done"></div><button type="button" class="chip" data-a="all">' + IC.grid + 'All lessons</button></div></div>'
          + '<div class="stage" tabindex="0" aria-label="Lesson player. Space plays and pauses, arrow keys change the step."><div class="glow"></div><div class="tilt"><div class="scene"></div></div><div class="shade"></div><div class="mast"><small></small><b></b></div>'
          + '<div class="cap" aria-hidden="true"><span></span></div>'
          + '<div class="bar"><button type="button" class="ib pp" data-a="toggle"></button><button type="button" class="ib sm" data-a="prev" aria-label="Previous step">' + IC.back + '</button><button type="button" class="ib sm" data-a="next" aria-label="Next step">' + IC.next + '</button><div class="seek" role="slider" tabindex="0" aria-label="Position in the lesson" aria-valuemin="0"></div><span class="tm"></span><button type="button" class="ib tx" data-a="rate" aria-label="Speed">1\u00d7</button><button type="button" class="ib" data-a="cc" aria-label="Captions">' + IC.cc + '</button><button type="button" class="ib" data-a="sound"></button><button type="button" class="ib fs" data-a="full" aria-label="Full screen">' + IC.full + '</button></div>'
          + '<div class="poster"></div><div class="end" hidden></div></div>'
          + '<div class="tabs" role="tablist" aria-label="Steps"></div><div class="read"><div class="words"></div><div class="aside"></div></div><div class="quiz"></div><div class="lib" id="library"></div>';
        const q = (s) => root.querySelector(s); this.el = {};
        ['crumb', 'done', 'stage', 'glow', 'tilt', 'scene', 'mast', 'cap', 'bar', 'seek', 'tm', 'poster', 'end', 'tabs', 'words', 'aside', 'quiz', 'lib', 'pp'].forEach((n) => { this.el[n] = q('.' + n); });
        this.cues = new Cues();
        this.audio = new Audio(); this.audio.preload = 'none'; this.audio.addEventListener('loadedmetadata', () => { if (this.moveTo != null) { const t = this.moveTo; this.moveTo = null; this.move(t); } });
        this.audio.addEventListener('error', () => { if (this.audio.src) this.mute = true; });
        if (!document.fullscreenEnabled && !document.webkitFullscreenEnabled) q('.fs').hidden = true;
        this.v = { x: 0, y: 0, tx: 0, ty: 0 }; this.cam = null;
        root.addEventListener('click', (e) => this.click(e));
        this.key = (e) => this.onKey(e); document.addEventListener('keydown', this.key);
        root.addEventListener('keydown', (e) => { const r = e.target.closest('[data-a][role="button"]'); if (r && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); e.stopPropagation(); this.act(r.getAttribute('data-a'), r.getAttribute('data-i')); } });
        const st = this.el.stage;
        st.addEventListener('pointermove', (e) => { if (e.pointerType === 'touch') return; const r = st.getBoundingClientRect(); this.v.tx = ((e.clientX - r.left) / r.width - 0.5) * 2; this.v.ty = ((e.clientY - r.top) / r.height - 0.5) * 2; this.stir(); this.go2(); });
        st.addEventListener('pointerleave', () => { this.v.tx = 0; this.v.ty = 0; this.idleAt = performance.now() + 500; });
        this.el.seek.addEventListener('pointerdown', (e) => { this.drag = true; this.el.seek.setPointerCapture(e.pointerId); this.seekAt(e); });
        this.el.seek.addEventListener('pointermove', (e) => { if (this.drag) this.seekAt(e); });
        ['pointerup', 'pointercancel'].forEach((n) => this.el.seek.addEventListener(n, () => { this.drag = false; }));
        this.el.seek.addEventListener('keydown', (e) => { const d = { ArrowRight: 5, ArrowLeft: -5, ArrowUp: 5, ArrowDown: -5 }[e.key]; if (d) { e.preventDefault(); e.stopPropagation(); this.jump(this.clock() + d); } });
        this.mq = window.matchMedia('(max-width: 760px)');
        this.vis = () => { if (document.hidden && this.playing) this.pause(); }; document.addEventListener('visibilitychange', this.vis);
        if (window.IntersectionObserver) { this.io = new IntersectionObserver((e) => { this.inView = e[0].isIntersecting; if (this.inView) this.go2(); }, { threshold: 0.05 }); this.io.observe(st); } else this.inView = true;
        const spot = () => { const m = /^#\/(\d+)(?:\/(\d+))?$/.exec(window.location.hash || ''), a = m ? Number(m[1]) - 1 : -1, b = m && m[2] ? Number(m[2]) - 1 : 0; return a >= 0 && a < this.L.length ? [a, b > 0 && b < 4 ? b : 0, b > 0 && b < 4 ? 'loop' : 'poster'] : null; }, s = spot() || [0, 0, 'poster'];
        this.library(); this.open(s[0], s[1], s[2], true);
        this.hop = () => { const h = spot(); if (h && (h[0] !== this.li || h[1] !== this.k)) { if (this.playing) this.pause(); this.open(h[0], h[1], h[2]); this.top(); } }; window.addEventListener('hashchange', this.hop);
      }
      destroy() { window.removeEventListener('hashchange', this.hop); this.audio.pause(); this.audio.removeAttribute('src'); document.removeEventListener('keydown', this.key); document.removeEventListener('visibilitychange', this.vis); if (this.io) this.io.disconnect(); cancelAnimationFrame(this.raf); if (this.cues.ctx) this.cues.ctx.close(); }
      esc(s) { return esc(s); }
      save() { try { window.localStorage.setItem('pm-lessons-seen', JSON.stringify(this.seen)); window.localStorage.setItem('pm-lessons-set', JSON.stringify({ cc: this.cc, sound: this.sound })); } catch (err) { /* storage is optional */ } }
      count(i) { return [0, 1, 2, 3].filter((k) => this.seen[i + ':' + k]).length; }
      // ---- opening a lesson or a step ----
      open(li, k, mode, first) {
        const same = li === this.li && !first; this.pause(); this.li = li; this.vt = 0; this.mute = false;
        const t = this.T[li]; if (!same) { this.audio.removeAttribute('src'); this.src = ''; this.moveTo = null; this.wantT = false; }
        this.vt = t.st[k].a; this.mode = mode; this.el.end.hidden = true;
        if (!first) { try { window.history.replaceState(null, '', '#/' + (li + 1) + (k ? '/' + (k + 1) : '')); } catch (err) { /* sandboxed preview */ } }
        this.el.stage.setAttribute('data-tour', this.L[li].tour); this.head(); this.poster(); this.step(k, true); this.question(); this.marks();
        this.ui(); this.go2();
      }
      step(k, force) {
        if (!force && k === this.k) return; this.k = k;
        if (this.mode !== 'poster') this.seen[this.li + ':' + k] = 1;
        const L = this.L[this.li], s = L.steps[k];
        this.el.scene.innerHTML = this.D.render(L.scene, k); const r = this.D.track(); this.cue = r.cues.slice().sort((a, b) => a[0] - b[0]); this.acts = r.acts;
        this.svg = this.el.scene.firstChild; const vb = this.svg.getAttribute('viewBox').split(' ').map(Number); this.home = { x: vb[0], y: vb[1], w: vb[2], h: vb[3] }; this.cam = null;
        this.parts = this.D.parts(this.svg); this.sT = 0; this.sent = -1; this.hold(this.mode === 'film' ? this.sceneTime(this.clock()) : this.mode === 'loop' && calm ? 8.95 : 0);
        this.el.mast.firstChild.textContent = 'Step ' + (k + 1) + ' of 4'; this.el.mast.lastChild.textContent = s[0];
        if (!calm && !force) { this.el.scene.animate([{ opacity: 0, transform: 'scale(.985)' }, { opacity: 1, transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.23,1,.32,1)' }); this.el.mast.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 380, easing: 'cubic-bezier(.23,1,.32,1)' }); }
        this.words(); this.tabs(); this.libMarks(); this.head(); this.save();
      }
      hold(t) { this.D.seek(this.parts, clamp(t, 0, 8.99)); }
      // narration second -> scene second: each sentence starts exactly when its moment starts in the scene
      sceneTime(t) {
        const st = this.T[this.li].st[this.k], n = this.N[this.li][this.k], a = [], b = [];
        n.s.forEach((x, i) => { a.push(st.s[i][0]); b.push(x[0]); }); a.push(st.i[0]); b.push(n.i[0]); a.push(st.i[1] + 0.3); b.push(9); if (b[0] > 0) { a.unshift(st.a - 0.3); b.unshift(0); }
        if (calm) { let j = 0; while (j < a.length - 1 && t >= a[j]) j++; return Math.max(b[0], b[j] - 0.1); }
        if (t <= a[0]) return b[0]; for (let i = 0; i < a.length - 1; i++) if (t < a[i + 1]) return b[i] + ((b[i + 1] - b[i]) * (t - a[i])) / (a[i + 1] - a[i]); return 9;
      }
      // ---- the clock: the narration track, or a silent clock if the track cannot play ----
      clock() { return this.src && !this.mute && !this.wantT && this.audio.readyState > 0 ? this.audio.currentTime : this.vt; }
      play() {
        const t = this.vt; this.cues.wake(); this.el.end.hidden = true; const was = this.mode; this.mode = 'film'; this.playing = true; this.root.classList.add('seenplay');
        if (was === 'poster') { this.seen[this.li + ':' + this.k] = 1; this.save(); this.tabs(); this.libMarks(); if (this.sound) this.cues.play('page'); if (!calm) this.el.tilt.animate([{ opacity: 0, transform: 'scale(1.08)' }, { opacity: 1, transform: 'none' }], { duration: 900, easing: 'cubic-bezier(.23,1,.32,1)' }); }
        const a = this.audio, url = this.D.audio(this.li); a.muted = !this.sound; a.playbackRate = this.rate;
        if (url && this.src !== url) { this.src = url; a.src = url; }
        if (url && !this.mute) { this.wantT = true; if (a.readyState > 0) this.move(t); else { this.moveTo = t; } this.root.classList.add('wait'); const p = a.play(); if (p) p.then(() => { this.root.classList.remove('wait'); if (!this.playing) a.pause(); this.ui(); }).catch((e) => { this.root.classList.remove('wait'); if (e && e.name === 'AbortError') return; this.wantT = false; this.mute = true; this.ui(); }); }
        this.hold(this.sceneTime(t)); this.last = performance.now(); this.stir(); this.ui(); this.go2();
      }
      // set the track to second t; if the server cannot jump inside a file, load the whole file first and jump then
      move(t) {
        const a = this.audio, s = a.seekable, can = Math.abs(a.currentTime - t) < 0.3 || (s && s.length && s.end(s.length - 1) >= t - 0.1);
        if (can) { a.currentTime = t; this.wantT = false; return; }
        this.wantT = true; this.moveTo = t; if (this.fetching) return; this.fetching = true; const li = this.li;
        fetch(this.D.audio(li)).then((r) => r.blob()).then((b) => { this.fetching = false; if (li !== this.li) return; if (this.ob) URL.revokeObjectURL(this.ob); this.ob = URL.createObjectURL(b); a.src = this.ob; a.playbackRate = this.rate; if (this.playing) a.play().catch(() => {}); else a.load(); }).catch(() => { this.fetching = false; this.wantT = false; this.mute = true; });
      }
      pause() { if (!this.playing) return; this.vt = this.clock(); this.playing = false; this.audio.pause(); this.ui(); }
      toggle() { if (this.playing) this.pause(); else { if (this.mode === 'film' && this.vt >= this.T[this.li].d - 0.4) this.vt = 0.3; this.play(); } }
      jump(t, quiet) {
        const T = this.T[this.li]; t = clamp(t, 0, T.d - 0.05); this.vt = t; if (this.mode !== 'film') { this.mode = 'film'; this.root.classList.add('seenplay'); }
        this.el.end.hidden = true; if (this.src && !this.mute) { if (this.audio.readyState > 0 && !this.fetching) this.move(t); else this.moveTo = t; }
        const k = T.st.findIndex((s) => t < s.b); this.step(k < 0 ? 3 : k); this.sT = this.sceneTime(t); this.hold(this.sT); this.paint(true); if (!quiet) this.ui();
      }
      pick(k) { if (this.mode === 'film' && this.playing) { this.jump(this.T[this.li].st[k].a + 0.01); return; } this.mode = 'loop'; this.vt = this.T[this.li].st[k].a; this.el.end.hidden = true; this.step(k, true); try { window.history.replaceState(null, '', '#/' + (this.li + 1) + '/' + (k + 1)); } catch (err) { /* sandboxed preview */ } this.ui(); this.go2(); }
      finish() { this.pause(); this.vt = this.T[this.li].d; const n = (this.li + 1) % this.L.length; this.el.end.innerHTML = '<div><small>Lesson ' + (this.li + 1) + ' finished</small><h3>Up next: ' + esc(this.L[n].title) + '</h3><p>' + esc(this.L[n].sum) + '</p><div class="row"><button type="button" class="big" data-a="nextplay">' + IC.play + 'Play lesson ' + (n + 1) + '</button><button type="button" class="ghost" data-a="again">Watch again</button></div></div>'; this.el.end.hidden = false; if (this.sound) this.cues.play('win'); this.ui(); }
      // ---- every frame ----
      go2() { if (!this.raf) { this.last = performance.now(); this.raf = requestAnimationFrame((t) => this.tick(t)); } }
      stir() { this.idleAt = performance.now() + 2600; this.root.classList.remove('idle'); }
      tick(now) {
        this.raf = 0; const dt = Math.min(0.1, (now - this.last) / 1000); this.last = now;
        const v = this.v, q = 1 - Math.exp(-dt / 0.16); v.x += (v.tx - v.x) * q; v.y += (v.ty - v.y) * q;
        if (!calm) { if (this.mode === 'poster') { if (this.pg) this.pg.style.transform = 'rotateY(' + (v.x * 9).toFixed(2) + 'deg) rotateX(' + (-v.y * 6).toFixed(2) + 'deg)'; } else this.el.tilt.style.transform = 'perspective(1800px) rotateY(' + (v.x * 2.6).toFixed(2) + 'deg) rotateX(' + (-v.y * 2).toFixed(2) + 'deg)'; }
        if (this.playing) {
          if (!this.src || this.mute) this.vt += dt * this.rate; else if (!this.wantT) this.vt = this.audio.currentTime;
          const T = this.T[this.li];
          if (this.vt >= T.d - 0.06 || (this.src && !this.mute && this.audio.ended)) { this.finish(); return; }
          const k = T.st.findIndex((s) => this.vt < s.b); if (k >= 0 && k !== this.k) { this.step(k); if (this.sound) this.cues.play('page'); }
          const sT = this.sceneTime(this.vt); if (this.sound && sT > this.sT && sT - this.sT < 1) { const c = this.cue.find((x) => x[0] > this.sT && x[0] <= sT); if (c) this.cues.play(c[1]); } this.sT = sT; this.hold(sT); this.paint();
          if (now > this.idleAt && !this.el.bar.contains(document.activeElement)) this.root.classList.add('idle');
        } else if (this.mode === 'loop') { if (!calm) { this.sT = (this.sT + dt) % 9.8; this.hold(this.sT); } else this.sT = 8.95; }
        this.camera(dt);
        if (this.inView !== false && (this.playing || this.mode === 'loop' || Math.abs(v.tx - v.x) + Math.abs(v.ty - v.y) > 0.002)) this.raf = requestAnimationFrame((t) => this.tick(t));
      }
      // the camera leans towards whatever is moving; on a phone it follows it closely
      camera(dt) {
        if (!this.svg || this.mode === 'poster') return; const h = this.home, W = this.el.scene.clientWidth || 1, H = this.el.scene.clientHeight || 1, narrow = this.mq.matches;
        const fit = Math.min(W / h.w, H / h.h), base = { s: fit, x: h.x + h.w / 2, y: h.y + h.h / 2 }; let to = base;
        const act = this.acts.filter((a) => a[0][0] <= this.sT && a[a.length - 1][0] >= this.sT - 0.2).sort((a, b) => (b.length > 2 ? 1 : 0) - (a.length > 2 ? 1 : 0) || b[0][0] - a[0][0])[0];
        if (act && (!calm || narrow)) { let p = act[act.length - 1][1]; for (let i = 0; i < act.length - 1; i++) if (this.sT < act[i + 1][0]) { const u = clamp((this.sT - act[i][0]) / Math.max(0.01, act[i + 1][0] - act[i][0]), 0, 1); p = [act[i][1][0] + (act[i + 1][1][0] - act[i][1][0]) * u, act[i][1][1] + (act[i + 1][1][1] - act[i][1][1]) * u]; break; }
          if (narrow) { const s = Math.max(fit, Math.min(0.92, fit * 1.9)); to = { s: s, x: p[0], y: p[1] + 12 }; const ex = Math.max(0, h.w / 2 - W / 2 / s), ey = Math.max(0, h.h / 2 - H / 2 / s); to.x = clamp(to.x, base.x - ex, base.x + ex); to.y = clamp(to.y, base.y - ey, base.y + ey); }
          else to = { s: fit * 1.07, x: base.x + (p[0] - base.x) * 0.13, y: base.y + (p[1] - base.y) * 0.13 }; }
        if (!this.cam) this.cam = Object.assign({}, narrow && act ? to : base); const c = this.cam, z = calm ? 1 : 1 - Math.exp(-dt / (narrow ? 0.45 : 1.1));
        c.s += (to.s - c.s) * z; c.x += (to.x - c.x) * z; c.y += (to.y - c.y) * z;
        this.svg.setAttribute('viewBox', (c.x - W / 2 / c.s).toFixed(1) + ' ' + (c.y - H / 2 / c.s).toFixed(1) + ' ' + (W / c.s).toFixed(1) + ' ' + (H / c.s).toFixed(1));
      }
      paint(force) {
        const t = this.vt, T = this.T[this.li], st = T.st[this.k], n = this.N[this.li][this.k]; let i = -1;
        st.s.forEach((x, j) => { if (t >= x[0] - 0.05) i = j; }); if (t >= st.i[0] - 0.05) i = st.s.length;
        if (i !== this.sent || force) {
          this.sent = i; this.el.words.querySelectorAll('[data-say]').forEach((e) => { const j = Number(e.getAttribute('data-say')); e.className = (e.className.indexOf('ins') >= 0 ? 'ins ' : '') + (j === i ? 'now' : j < i ? 'was' : 'yet'); });
          const x = i < 0 ? '' : i === st.s.length ? n.i[1] : n.s[i][1], c = this.el.cap.firstChild; if (c.textContent !== x) { c.textContent = x; c.hidden = !x; c.style.maxWidth = this.mq.matches || x.length < 66 ? '' : Math.min(860, Math.round(x.length * 5.6 + 96)) + 'px'; if (!calm && x) c.animate([{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }], { duration: 220, easing: 'cubic-bezier(.23,1,.32,1)' }); }
        }
        this.fills.forEach((f, j) => { const s = T.st[j]; f.style.transform = 'scaleX(' + clamp((t - (j ? s.a : 0)) / (s.b - (j ? s.a : 0)), 0, 1).toFixed(4) + ')'; });
        const p = mmss(t) + ' / ' + mmss(T.d); if (this.tmv !== p) { this.tmv = p; this.el.tm.textContent = p; this.el.seek.setAttribute('aria-valuenow', Math.round(t)); this.el.seek.setAttribute('aria-valuetext', p + ', ' + this.L[this.li].steps[this.k][0]); }
        this.knob.style.left = ((t / T.d) * 100).toFixed(2) + '%';
      }
      // ---- fixed parts ----
      ui() {
        const r = this.root, pl = this.playing; r.setAttribute('data-mode', this.mode); r.classList.toggle('playing', pl); r.classList.toggle('nocc', !this.cc); if (!pl) r.classList.remove('idle');
        this.el.pp.innerHTML = pl ? IC.pause : IC.play; this.el.pp.setAttribute('aria-label', pl ? 'Pause' : 'Play');
        const b = this.root.querySelector('[data-a="sound"]'); b.innerHTML = this.sound ? IC.on : IC.off; b.setAttribute('aria-label', this.sound ? 'Turn the sound off' : 'Turn the sound on'); b.setAttribute('aria-pressed', this.sound); this.root.querySelector('[data-a="cc"]').setAttribute('aria-pressed', this.cc);
        if (this.mode === 'loop') { this.el.words.querySelectorAll('[data-say]').forEach((e) => { e.className = e.className.replace(/now|was|yet/g, '').trim(); }); this.el.cap.firstChild.textContent = ''; this.sent = -1; } this.paintBar();
      }
      paintBar() { this.tmv = ''; if (this.mode === 'film') this.paint(true); else { this.fills.forEach((f) => { f.style.transform = 'scaleX(0)'; }); const T = this.T[this.li]; this.el.tm.textContent = mmss(this.vt < 1 ? 0 : this.vt) + ' / ' + mmss(T.d); this.knob.style.left = ((this.vt < 1 ? 0 : this.vt) / T.d) * 100 + '%'; } }
      marks() { const T = this.T[this.li]; this.el.seek.innerHTML = '<div class="track">' + T.st.map((s, i) => '<i style="flex:' + (s.b - (i ? s.a : 0)).toFixed(2) + '" title="' + esc(this.L[this.li].steps[i][0]) + '"><u></u></i>').join('') + '</div><span class="knob"></span>'; this.el.seek.setAttribute('aria-valuemax', Math.round(T.d)); this.fills = Array.from(this.el.seek.querySelectorAll('u')); this.knob = this.el.seek.querySelector('.knob'); }
      head() { const L = this.L[this.li], n = this.L.filter((l, i) => this.count(i) === 4).length; this.el.crumb.innerHTML = '<span>Lesson ' + (this.li + 1) + ' of ' + this.L.length + '</span><b>' + esc(L.title) + '</b>'; this.el.done.innerHTML = '<svg aria-hidden="true" width="22" height="22" viewBox="0 0 22 22"><circle cx="11" cy="11" r="8.500" fill="none" stroke="rgba(21,17,14,.14)" stroke-width="3"/><circle cx="11" cy="11" r="8.500" fill="none" stroke="#FD7F2D" stroke-width="3" stroke-linecap="' + (n ? 'round' : 'butt') + '" stroke-dasharray="' + (53.4 * n / this.L.length).toFixed(1) + ' 60" transform="rotate(-90 11 11)"/></svg>' + n + ' of ' + this.L.length + ' finished'; }
      poster() {
        const L = this.L[this.li], P = this.D.posters[this.li], T = this.T[this.li];
        this.el.poster.innerHTML = '<div class="pt"><small>' + this.D.tracks[L.tr] + '</small><h1>' + esc(L.title) + '</h1><p>' + esc(L.sum) + '</p><div class="row"><button type="button" class="big" data-a="toggle">' + IC.play + 'Play lesson<span>' + mmss(T.d) + '</span></button><button type="button" class="ghost" data-a="quiet">Step through it</button></div><em>Narrated by a synthetic voice, with captions</em></div><div class="pp3"><div class="pg">' + (typeof P[0] === 'number' ? '<div class="sc">' + this.D.render(L.scene, P[0]) + '</div>' : P.map((f, i) => '<div class="dev d' + i + '"><img alt="" src="' + (this.D.faces['l-' + f] || '') + '" width="720" height="1558"></div>').join('')) + '</div></div>';
        this.el.poster.classList.toggle('s', typeof P[0] === 'number'); this.pg = this.el.poster.querySelector('.pg'); const sc = this.el.poster.querySelector('.sc'); if (sc) this.D.seek(this.D.parts(sc.firstChild), P[1]);
        if (!calm) this.el.poster.querySelectorAll('.dev,.sc,.pt>*').forEach((e, i) => e.animate([{ opacity: 0, translate: '0 26px' }, { opacity: 1, translate: '0 0' }], { duration: 620, delay: 50 * i, easing: 'cubic-bezier(.23,1,.32,1)', fill: 'backwards' }));
      }
      tabs() { this.el.tabs.innerHTML = this.L[this.li].steps.map((s, k) => '<button type="button" role="tab" aria-selected="' + (k === this.k) + '" data-a="step" data-i="' + k + '"><span>' + (this.seen[this.li + ':' + k] && k !== this.k ? IC.ok : k + 1) + '</span>' + esc(s[0]) + '</button>').join(''); }
      words() {
        const L = this.L[this.li], s = L.steps[this.k], n = this.N[this.li][this.k], x = s[2], tour = this.D.tours[L.tour], sp = (c, j, t) => '<span role="button" tabindex="0" data-a="say" data-i="' + j + '" data-say="' + j + '" class="' + c + '">' + esc(t) + '</span>';
        this.el.words.innerHTML = '<div class="tag">' + esc(s[1]) + '</div><h2>' + esc(s[0]) + '</h2><p class="tr">' + n.s.map((v, j) => sp('', j, v[1])).join(' ') + '</p><div class="insw">' + IC.bulb + sp('ins', n.s.length, n.i[1]) + '</div>';
        let h = '';
        if (x && x.c) h = '<div class="xcode" role="img" aria-label="Example">' + x.c.map((l, i) => '<div' + ((x.h || []).indexOf(i) >= 0 ? ' class="hi"' : '') + '>' + (esc(l) || ' ') + '</div>').join('') + '</div>';
        else if (x) h = '<div class="xt"><table><thead><tr>' + x.t.map((c) => '<th>' + esc(c) + '</th>').join('') + '</tr></thead><tbody>' + x.r.map((r, i) => '<tr' + (x.h === i ? ' class="hi"' : '') + '>' + r.map((c) => '<td>' + esc(c) + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>';
        this.el.aside.innerHTML = (h ? '<div class="ex">' + h + (x.cap ? '<p>' + esc(x.cap) + '</p>' : '') + '</div>' : '') + '<a class="tourl" href="' + tour[1] + '"><img alt="" src="' + (this.D.faces['s-' + tour[2]] || '') + '" width="330" height="714" loading="lazy"><span><small>' + (L.tr < 8 ? 'Where it mattered' : L.tl || 'See it in a whole system') + '</small><b>' + tour[0] + '</b><i>Try it yourself in the tour</i></span></a>';
        if (!calm) [this.el.words, this.el.aside].forEach((e) => e.animate([{ opacity: 0.3, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 260, easing: 'cubic-bezier(.23,1,.32,1)' }));
      }
      question() {
        const Q = this.D.quiz[this.li], got = this.right[this.li], next = (this.li + 1) % this.L.length;
        this.el.quiz.innerHTML = '<div class="ql"><small>One question before you go</small><h2>' + esc(Q[0]) + '</h2></div><div class="qa">' + Q[1].map((a, i) => { const c = got == null ? '' : i === Q[2] ? 'good' : i === got ? 'wrong' : 'dim'; return '<button type="button" data-a="answer" data-i="' + i + '" class="' + c + '"' + (got != null ? ' disabled' : '') + '><span>' + (c === 'good' ? IC.ok : 'ABC'[i]) + '</span>' + esc(a) + '</button>'; }).join('') + '<div class="why" aria-live="polite">' + (got == null ? '' : '<p><b>' + (got === Q[2] ? 'That is it.' : 'Not quite.') + '</b> ' + esc(Q[3]) + '</p><button type="button" class="big" data-a="nextplay">' + IC.play + 'Lesson ' + (next + 1) + ': ' + esc(this.L[next].title) + '</button>') + '</div></div>';
      }
      library() {
        const card = (i) => { const l = this.L[i], sh = this.D.sheets.filter((x) => i >= x[1]).pop(), j = i - sh[1]; return '<button type="button" class="card" data-a="open" data-i="' + i + '"><span class="th" style="background-image:url(' + sh[0] + ');background-size:400% ' + sh[2] * 100 + '%;background-position:' + ((j % 4) / 3 * 100).toFixed(2) + '% ' + (Math.floor(j / 4) / (sh[2] - 1) * 100).toFixed(2) + '%"><em>' + mmss(this.T[i].d) + '</em><u></u></span><b>' + (i + 1) + '. ' + esc(l.title) + '</b><small>' + esc(l.sum) + '</small></button>'; };
        const inTrack = (t) => this.L.map((l, i) => i).filter((i) => this.L[i].tr === t), size = (p) => p[2].reduce((a, t) => a + inTrack(t).length, 0);
        this.el.lib.innerHTML = '<div class="lh"><h2>All ' + this.L.length + ' lessons</h2><p>' + Math.round(this.T.reduce((a, t) => a + t.d, 0) / 60) + ' minutes in total, told by a synthetic voice with captions. Start anywhere.</p></div>'
          + '<div class="jump">' + this.D.groups.map((p, i) => '<button type="button" data-a="part" data-i="' + i + '">' + p[3] + '<span>' + size(p) + '</span></button>').join('') + '</div>'
          + this.D.groups.map((p) => { const g = p[2].map(inTrack), row = p[2].length === 1 ? ' p1' : p[2].length === 3 && g.every((x) => x.length === 2) ? ' p3x' : ''; return '<div class="part' + row + '"><header><h3>' + p[0] + '</h3><p>' + p[1] + '</p></header>' + p[2].map((t, k) => '<section class="s' + g[k].length + '"><h4>' + this.D.tracks[t] + '</h4>' + g[k].map(card).join('') + (p[4] ? '<p class="note">' + p[4] + '</p>' : '') + '</section>').join('') + '</div>'; }).join('');
      }
      libMarks() { this.el.lib.querySelectorAll('.card').forEach((c, i) => { const n = Number(c.getAttribute('data-i')); c.classList.toggle('cur', n === this.li); c.querySelector('u').style.transform = 'scaleX(' + this.count(n) / 4 + ')'; }); }
      // ---- input ----
      seekAt(e) { const r = this.el.seek.getBoundingClientRect(); this.stir(); this.jump(clamp((e.clientX - r.left) / r.width, 0, 1) * this.T[this.li].d); }
      top() { const r = this.root.getBoundingClientRect(); if (r.top < -10 || r.top > window.innerHeight * 0.5) this.root.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' }); }
      click(e) {
        const b = e.target.closest('[data-a]'); if (b && !b.disabled) { this.act(b.getAttribute('data-a'), b.getAttribute('data-i')); return; }
        if (this.mode !== 'poster' && this.el.end.hidden && e.target.closest('.tilt,.shade,.cap')) { if (this.mq.matches && this.playing && this.root.classList.contains('idle')) this.stir(); else this.toggle(); }
      }
      act(a, i) {
        const n = Number(i); this.stir();
        if (a === 'toggle') this.toggle(); else if (a === 'quiet') this.pick(0); else if (a === 'step') this.pick(n);
        else if (a === 'prev') { if (this.mode === 'film') this.jump(this.T[this.li].st[Math.max(0, this.k - (this.vt - this.T[this.li].st[this.k].a > 2 ? 0 : 1))].a + 0.01); else this.pick(Math.max(0, this.k - 1)); }
        else if (a === 'next') { if (this.mode === 'poster') this.pick(0); else if (this.k < 3) { if (this.mode === 'film') this.jump(this.T[this.li].st[this.k + 1].a + 0.01); else this.pick(this.k + 1); } else this.finish(); }
        else if (a === 'say') { const st = this.T[this.li].st[this.k]; this.jump((n === st.s.length ? st.i[0] : st.s[n][0]) + 0.01); if (!this.playing) this.play(); this.top(); }
        else if (a === 'rate') { this.rate = { 1: 1.25, 1.25: 1.5, 1.5: 0.8, 0.8: 1 }[this.rate]; this.audio.playbackRate = this.rate; this.root.querySelector('[data-a="rate"]').textContent = this.rate + '\u00d7'; }
        else if (a === 'cc') { this.cc = !this.cc; this.save(); this.ui(); }
        else if (a === 'sound') { this.sound = !this.sound; this.audio.muted = !this.sound; this.cues.wake(); this.save(); this.ui(); }
        else if (a === 'full') { const f = document.fullscreenElement || document.webkitFullscreenElement, s = this.el.stage; if (f) (document.exitFullscreen || document.webkitExitFullscreen).call(document); else (s.requestFullscreen || s.webkitRequestFullscreen).call(s); }
        else if (a === 'all') this.el.lib.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' });
        else if (a === 'part') this.el.lib.querySelectorAll('.part')[n].scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' });
        else if (a === 'open') { this.open(n, 0, 'poster'); this.top(); }
        else if (a === 'again') { this.jump(0.3); this.play(); }
        else if (a === 'nextplay') { this.open((this.li + 1) % this.L.length, 0, 'poster'); this.play(); this.top(); }
        else if (a === 'answer') { this.right[this.li] = n; this.question(); const g = n === this.D.quiz[this.li][2]; this.cues.wake(); if (this.sound) this.cues.play(g ? 'win' : 'no'); }
      }
      onKey(e) {
        if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return; const t = e.target, tag = t && t.tagName, inS = this.el.stage.contains(t), free = t === document.body || inS; if (!free || tag === 'INPUT') return;
        if (e.key === ' ' && tag === 'BUTTON') return; if (!inS && this.inView === false) return;
        const m = { ' ': 'toggle', k: 'toggle', ArrowRight: 'next', ArrowLeft: 'prev', m: 'sound', c: 'cc', f: 'full' }[e.key]; if (!m) return; e.preventDefault(); this.act(m);
      }
    }
