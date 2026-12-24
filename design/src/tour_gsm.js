/*CSS
.sim .drag{cursor:grab;touch-action:none}.sim .drag:active{cursor:grabbing}
.sim .shop{display:grid;grid-template-columns:1fr 1fr;gap:7px;margin-top:10px}
.sim .tile{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;min-height:60px;padding:4px;border:1px solid transparent;border-radius:14px;background:#F2EEE9;font-size:13.5px;font-weight:600;text-align:center;line-height:1.15;min-width:0}
.sim .tile svg{flex:0 0 24px}.sim .shop+.ph-msg{min-height:44px}
.sim .tile.no{background:transparent;border:1px dashed #CFC5BA;color:#6B625B}
.sim .tile.new{background:#FFE9D9}
.sim .sl{display:flex;flex-direction:column;gap:6px;padding:14px 16px;border:1px solid var(--line);border-radius:14px;background:#FFFFFF}
.sim .sl label{display:flex;justify-content:space-between;align-items:baseline;font-size:15px;font-weight:600}.sim .sl output{font-size:24px;letter-spacing:-.02em;font-variant-numeric:tabular-nums}
.sim .sl input{width:100%;height:34px;margin:0;accent-color:#FD7F2D;cursor:pointer}
.sim .sl div{display:flex;justify-content:space-between;font-size:13px;color:var(--mute)}
.sim .chart{padding:12px 10px 8px;border:1px solid var(--line);border-radius:14px;background:#FFFFFF}
.sim .chart text{font-family:'Geist',sans-serif;font-size:12px;fill:#6B625B}
CSS*/
    // ---------- GSM: rebuild a shop while customers keep walking in ----------
    const PART = ['Catalog', 'Search', 'Payments', 'Credit', 'Partners'];
    const LOT = [[8.44, -2.67], [12, -6.2], [14.5, -0.22], [18, -3.8], [16.9, 5.8]];
    const GOODS = [['Phones', -1, '<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/>'], ['Laptops', 0, '<rect x="5" y="5" width="14" height="10" rx="1.5"/><path d="M3 19h18"/>'], ['Watches', 0, '<circle cx="12" cy="12" r="5"/><path d="M9.5 7.5L10 3h4l.5 4.500M9.5 16.500L10 21h4l.500-4.5"/>'], ['Headphones', 0, '<path d="M5 15v-3a7 7 0 0 1 14 0v3"/><rect x="3.5" y="14" width="4" height="6" rx="1.5"/><rect x="16.5" y="14" width="4" height="6" rx="1.5"/>'], ['Accessories', 1, '<path d="M8 3v5M16 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4"/>'], ['Gift cards', 2, '<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M3 11h18M9 6v12"/>'], ['Fridges', 3, '<rect x="6" y="3" width="12" height="18" rx="2"/><path d="M6 10h12M9 6v1.500M9 13v3"/>'], ['TVs', 3, '<rect x="3" y="5" width="18" height="12" rx="2"/><path d="M8 21h8"/>'], ['Gold', 4, '<circle cx="12" cy="15" r="5.5"/><path d="M9.5 6.500L12 3l2.5 3.500L12 9.500z"/>'], ['Vacuums', 4, '<path d="M14 3l-4 12"/><path d="M6 21l2.5-6h5L12 21z"/><circle cx="15" cy="4" r="1.5"/>']];
    const WHY = [['needs an IMEI number', 'The old catalog believes everything is a phone. This has no IMEI, so it is refused.', 'ValidationError: imei is required'], ['nobody would find it', 'Thousands of small items, and a search made for a handful of phones. Nobody would find theirs.', 'SELECT \u2026 WHERE name LIKE \'%case%\'   \u2192 too slow, badly ranked'], ['only one way to pay', 'This needs a second payment provider, and the first one is wired into the shop.', 'pay() is hard-coded to one provider'], ['cash only', 'Few people pay for this in one go. The shop has no idea what an instalment is.', 'no credit check, no payment plan'], ['contract: two months', 'This comes from a partner store, and signing one takes about two months of paper.', 'partner onboarding: manual']];
    const GAIN = ['A product is now a category with its own attributes. Laptops, watches and headphones are in.', 'Search has its own copy of the catalog, shaped for words. Small things can be found.', 'Paying is one door with many providers behind it. Gift cards are in.', 'Instalments live in one place. Fridges and TVs start to sell.', 'Partner stores sign up online, in days. Gold and vacuums arrive with them.'];
    class Tour extends Sim {
      constructor(root) {
        super(root, 'gsm', [
          { tab: 'Sell a laptop', title: 'Try to sell something else', open: 'A busy shop that sells one thing very well: phones.', goal: 'The business wants new products. Tap <b>Phones</b> on the phone screen to sell one, then try <b>Laptops</b>.',
            steps: [['phone', 'Sell a phone'], ['laptop', 'Try to sell a laptop']],
            learn: ['Everything here is a phone', 'The shop was written when it sold only phones, and that belief is baked into every part. Try the other dashed tiles: each one is stopped by a different part of the old platform.'], lesson: [4, 'Drawing service boundaries'] },
          { tab: 'First cut', title: 'Pull the catalog out', open: 'Start where the wrong belief lives: the catalog.', goal: 'Drag the <b>Catalog</b> block out of the old platform and drop it on the empty ground. Or just click it.',
            steps: [['pull', 'Drag Catalog out of the old platform'], ['lap', 'Test it: sell yourself a laptop']],
            learn: ['Next to it, not instead of it', 'The new catalog describes a product by its category and attributes. The old one is still running beside it, and so far no customer has noticed anything.'], lesson: [4, 'Drawing service boundaries'] },
          { tab: 'Open slowly', title: 'Open the new door slowly', open: 'Customers still use the old catalog. Let a few of them try the new one.', goal: 'Move the slider to send some customers to the new catalog. New code nearly always hides a bug. Find it while it is cheap.',
            steps: [['ten', 'Send at least 10% to the new catalog'], ['bug', 'See the bug, then fix it'], ['all', 'Go to 100% and retire the old part']],
            learn: ['Let a few find the bug', ''], lesson: [15, 'Shipping without stopping'] },
          { tab: 'Four to go', title: 'Finish the job', open: 'One part is out. Four to go, one a month.', goal: 'Each part you pull out unlocks something the business has been asking for. Take them in any order. Tap a dashed tile to see what it is waiting for.',
            steps: [['p1', 'Pull out Search'], ['p2', 'Pull out Payments'], ['p3', 'Pull out Credit'], ['p4', 'Pull out Partners']],
            learn: ['Ten times the shelf, no closed day', 'Five parts now stand on their own. What is left of the old platform is the part that deserved to stay.'], lesson: [3, 'Contracts between teams'] },
          { tab: 'The other road', mini: true, title: 'What if you had started over?', open: 'Back to the first day. This time, throw it all away and rewrite it.', goal: 'It is the tempting plan: stop, build a clean new shop, switch over in one night. Try it with the same six months.',
            steps: [['freeze', 'Freeze the shop and start the rewrite'], ['open', 'Open the new shop to everyone, tonight'], ['chart', 'Compare the two roads']],
            learn: ['Same destination, different risk', 'The rewrite gave the business nothing for six months and then met every bug on the same night. Steps gave it something new every month, and each mistake was small.'], lesson: [15, 'Shipping without stopping'] }
        ]);
        this.nextHref = 'WorldCup.dc.html'; this.nextName = 'Next tour: World Cup';
        this.dragging();
        const m = /^#\/(\d)$/.exec(window.location.hash || ''); this.mission(m && this.missions[m[1] - 1] ? Number(m[1]) - 1 : 0);
      }
      enter(i) {
        this.out = i === 2 ? [1, 0, 0, 0, 0] : i === 3 ? [2, 0, 0, 0, 0] : [0, 0, 0, 0, 0];
        this.open = GOODS.map((g) => g[1] < 0 || this.out[g[1]] === 2); this.fresh = {}; this.month = [1, 1, 2, 2, 0][i]; this.traffic = 0; this.roll = i === 2 ? 0 : -1; this.bug = i === 2; this.seenBug = false;
        this.served = 0; this.away = 0; this.msg = ['', 'Tap a product to sell it']; this.re = i === 4 ? 'idle' : ''; this.busyPull = false; this.skip = 0; this.built = 0; this.hold = 0; this.pace = 0.7; this.chart = false;
        this.hint = [':', '', '', '', 'freeze'][i] || null; if (i === 0) this.hint = 'sell:0';
        this.build(); if (i === 1) this.live.after(900, () => this.live.note('b0', 'drag me out', 'hot', 0)); if (i === 3) this.live.after(900, () => [1, 2, 3, 4].forEach((k) => this.live.note('b' + k, 'pull', 'hot', 0)));
        this.live.every(430, () => this.walk());
      }
      build() {
        const re = this.mi === 4, defs = [
          { id: 'r0', draw: () => W([[5.4, 19.8], [11.3, 14], [4, 5]]) }, { id: 'rx', draw: () => W([[11.3, 14], [16.9, 5.8], [25, 4.6]]) },
          { id: 'iO', st: { t: 'Old platform' }, draw: (s) => I(0, 1.4, 8.1, 6.2, s.t) }
        ];
        for (let k = 0; k < 6; k++) {
          const x = 0.55 + (k % 3) * 2.35, y = 1.9 + (k > 2 ? 2.6 : 0), h = k > 2 ? 2.1 : 3.3, nm = PART[k] || 'Checkout';
          defs.push({ id: 'b' + k, st: { gone: this.out[k] === 2 }, draw: (s) => (s.gone ? B(x, y, 0, 2.35, 2.6, 0.18, 'slab') : B(x, y, 0, 2.35, 2.6, h, s.pal || (s.old ? 'off' : 'cream'), { top: nm, size: 12.5 })), info: k === 5 ? ['Checkout', 'It works, it is simple, and it earns money every minute. Not everything old needs replacing.'] : ['The old ' + nm.toLowerCase(), 'Part of one big program. Touch it and you touch everything around it.'] });
        }
        if (!re) LOT.forEach((c, k) => {
          defs.push({ id: 'l' + k, st: { s: this.out[k] ? 'built' : 'empty' }, draw: (s) => {
            const x = c[0] - 1.7, y = c[1] - 1.7;
            if (s.s === 'built') return I(x, y, 3.4, 3.4, PART[k]);
            const on = s.s === 'target'; return { L: 0, d: c[0] + c[1], a: [c[0], c[1], 0], s: '<polygon points="' + pts([P(x, y, -0.8), P(x + 3.4, y, -0.8), P(x + 3.4, y + 3.4, -0.8), P(x, y + 3.4, -0.8)]) + '" fill="' + (on ? 'rgba(253,127,45,.22)' : 'rgba(246,239,228,.03)') + '" stroke="' + (on ? '#FD7F2D' : 'rgba(246,239,228,.32)') + '" stroke-width="' + (on ? 2.4 : 1.4) + '" stroke-dasharray="6 7"/>' };
          } });
          defs.push({ id: 's' + k, off: !this.out[k], draw: (s) => SV(c[0] - 1.25, c[1] - 1.1, 0, PART[k], { pal: s.pal || 'cream', led: s.bad ? '#F0666A' : null }), info: ['The new ' + PART[k].toLowerCase(), GAIN[k]] });
        });
        else {
          defs.push({ id: 'iN', st: { t: 'The new shop' }, draw: (s) => I(9.6, -5.6, 8.1, 6.2, s.t) });
          for (let k = 0; k < 6; k++) { const x = 10.15 + (k % 3) * 2.35, y = -5.1 + (k > 2 ? 2.6 : 0); defs.push({ id: 'n' + k, off: true, st: { on: false }, draw: (s) => B(x, y, 0, 2.35, 2.6, k > 2 ? 2.1 : 3.3, s.pal || (s.on ? 'cream' : 'off'), { top: PART[k] || 'Checkout', size: 12.5 }) }); }
        }
        defs.push({ id: 'door', draw: (s) => GATE(9.8, 13.4, 'DOOR', s.pal), info: ['The door', 'Every customer comes through here. That makes it the one place where you can decide who goes to the old shop and who goes to the new one.'] });
        this.live.scene(defs);
        [0, 1, 2, 3, 4].forEach((k) => { const n = this.live.get('b' + k); if (this.can(k)) n.g.classList.add('drag'); });
      }
      can(k) { return !this.busyPull && ((this.mi === 1 && k === 0) || (this.mi === 3 && k > 0)) && !this.out[k]; }
      // ---- customers ----
      async walk() {
        const L = this.live, a = [5.4 + Math.random() * 0.6, 19.8 + Math.random() * 0.8, -0.8], gen = this.gen; let to, bad = false;
        if (this.re === 'open') { to = 'n' + Math.floor(Math.random() * 6); bad = Math.random() < 0.55; }
        else if (this.re) to = 'b' + Math.floor(Math.random() * 6);
        else if (this.roll >= 0 && Math.random() * 100 < this.traffic) { to = 's' + this.roll; bad = this.bug && Math.random() < 0.5; }
        else if (this.roll >= 0) to = 'b' + this.roll;
        else { const o = []; for (let k = 0; k < 5; k++) o.push(this.out[k] === 2 ? 's' + k : 'b' + k); o.push('b5'); to = o[Math.floor(Math.random() * o.length)]; }
        await L.send('', [a, 'door', to], 'cream', { peg: true, quiet: true });
        if (gen !== this.gen) return;
        if (bad) { this.away++; if (this.re !== 'open') { this.meet(to); } else { L.flash(to, 'bad', 500); } } else this.served++;
        this.gauge(); L.send('', [to, [25 + Math.random(), 4.4 + Math.random(), -0.8]], bad ? 'bad' : 'ok', { peg: true, bag: !bad, quiet: true, dur: 1700 });
      }
      meet(to) {
        const L = this.live; L.flash(to, 'bad', 500); L.note(to, 'wrong price', 'bad', 1300);
        if (!this.seenBug) { this.seenBug = true; L.set('s0', { bad: true }); this.hint = 'fixbug'; this.say('Some customers see a wrong price and walk out. There is your bug.'); this.log('A few customers are shown a wrong price in the new catalog.', 'price mismatch: new catalog vs old, some orders', 'bad'); this.paint(); }
        else if (this.traffic >= 50 && this.away % 6 === 0) this.say('Half your customers are meeting your bug. Pull the slider back, or fix it fast.');
      }
      gauge() { this.put(this.el.meters, this.meters().map((x) => '<div class="' + (x[2] || '') + '"><small>' + x[0] + '</small><b>' + x[1] + '</b></div>').join('')); }
      meters() { const n = this.open.filter(Boolean).length; return [['Month', this.month + ' of 6', ''], ['Product variety', n + '\u00d7', n > 1 ? 'ok' : ''], ['Customers served', nf(this.served), ''], ['Turned away', nf(this.away), this.away ? 'bad' : '']]; }
      // ---- the phone: the shop itself ----
      screen() {
        return '<div class="ph-bar"><span>10:20</span><span>' + this.open.filter(Boolean).length + ' of 10 shelves</span></div><div class="ph-h">The shop</div><div class="shop">' +
          GOODS.map((g, i) => this.btn('sell', '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + g[2] + '</svg><span>' + g[0] + '</span>', 'tile' + (this.open[i] ? this.fresh[i] ? ' new' : '' : ' no'), i, this.open[i] ? '' : ' aria-label="' + g[0] + ', not for sale yet"')).join('') +
          '</div><div class="ph-msg ' + this.msg[0] + '" role="status">' + this.msg[1] + '</div>';
      }
      async do_sell(v) {
        const i = Number(v), g = GOODS[i], L = this.live, k = g[1], test = this.mi === 1 && k === 0 && this.out[0] === 1; if (this.busy) return; this.busy = true; if (this.hint === 'sell:' + i) this.hint = null; this.msg = ['', '\u2026']; this.paint();
        if (this.re) { await L.send(g[0], ['phone', 'door', i ? 'b' + k : 'b5'], i ? 'bad' : 'hot'); this.msg = i ? ['bad', 'Wait for the new shop.'] : ['ok', 'Sold.']; L.note(i ? 'b' + k : 'b5', i ? 'wait for the new shop' : 'sold', i ? 'bad' : 'ok'); this.busy = false; this.paint(); return; }
        if (this.open[i] || test) {
          const via = k < 0 ? 'b0' : 's' + k, first = k < 0 && this.out[0] === 2 ? 's0' : via;
          await this.hop(g[0], ['phone', 'door', first], 'hot', 'Someone wants ' + (i ? g[0].toLowerCase() : 'a phone') + '. In through the door.', 'POST /orders   { "category": "' + g[0].toLowerCase() + '" }');
          await this.hop('paid', [first, 'b5'], 'ok', test ? 'The new catalog understands it. Only you can see this so far.' : 'Known, priced and paid for.', '\u2190 201 Created'); L.note('b5', 'sold', 'ok'); L.burst('b5', 'ok', 8);
          this.msg = ['ok', 'Sold: ' + g[0].toLowerCase()]; if (i === 0) { this.tick('phone'); if (this.mi === 0 && !this.ticks.laptop) this.hint = 'sell:1'; } if (test) this.tick('lap');
        } else {
          const w = WHY[k]; await this.hop(g[0], ['phone', 'door', 'b' + k], 'hot', 'The business asks for ' + g[0].toLowerCase() + '.', 'POST /products   { "category": "' + g[0].toLowerCase() + '" }');
          L.shake('b' + k); L.flash('b' + k, 'bad', 1500); L.note('b' + k, w[0], 'bad', 3200); this.say(w[1]); this.log(w[1], w[2], 'bad'); this.msg = ['bad', 'Refused: ' + w[0]]; if (k === 0) this.tick('laptop');
          L.send('no', ['b' + k, 'door', 'phone'], 'bad');
        }
        this.busy = false; this.paint();
      }
      // ---- pulling a part out ----
      dragging() {
        const sc = this.el.scene; let d = null;
        const lots = (on) => PART.forEach((n, k) => { if (!this.out[k]) this.live.set('l' + k, { s: on === k ? 'target' : 'empty' }); });
        sc.addEventListener('pointerdown', (e) => { const g = e.target.closest('g.drag'); if (!g) return; const k = Number(g.getAttribute('data-id').slice(1)); if (!this.can(k)) return; d = { g: g, k: k, x: e.clientX, y: e.clientY, far: 0 }; try { sc.setPointerCapture(e.pointerId); } catch (err) { /* capture is optional */ } });
        sc.addEventListener('pointermove', (e) => { if (!d) return; const s = this.live.cam.s, dx = (e.clientX - d.x) / s, dy = (e.clientY - d.y) / s; d.far = Math.hypot(dx, dy); if (d.far > 5) { if (!d.up) { d.up = true; this.live.gProp.appendChild(d.g); Array.from(this.live.gNote.children).forEach((n) => { if (n.getAttribute('data-k') === 'b' + d.k) n.remove(); }); } d.g.setAttribute('transform', 'translate(' + dx.toFixed(1) + ',' + (dy - 14).toFixed(1) + ')'); lots(d.far > 70 ? d.k : -1); } });
        const end = () => { if (!d) return; const x = d; d = null; this.skip = performance.now() + 60; if (x.far > 70) this.pull(x.k, x.g); else if (x.far <= 5) this.pull(x.k); else { x.g.removeAttribute('transform'); lots(-1); this.live.sort(); } };
        sc.addEventListener('pointerup', end); sc.addEventListener('pointercancel', end);
      }
      nodeTap(id) { if (this.skip > performance.now()) return true; const k = Number(id.slice(1)); if (id[0] === 'b' && k < 5 && this.can(k)) { this.pull(k); return true; } return false; }
      async pull(k, g) {
        const L = this.live, c = LOT[k]; if (this.out[k]) return; this.busyPull = this.mi === 3; this.out[k] = 1; const gen = this.gen;
        Array.from(L.gNote.children).forEach((n) => n.remove());
        const cargo = L.get('b' + k); cargo.g.classList.remove('drag');
        if (!calm) { const from = g && g.getAttribute('transform') ? g.getAttribute('transform').match(/-?[\d.]+/g).map(Number) : [0, 0], p = L.pt('b' + k), q = L.pt([c[0], c[1], 2.4]), to = [q[0] - p[0], q[1] - p[1]]; if (g) g.removeAttribute('transform'); L.gProp.appendChild(cargo.g); cargo.g.animate([{ transform: 'translate(' + from[0] + 'px,' + from[1] + 'px)' }, { transform: 'translate(' + (from[0] + to[0]) / 2 + 'px,' + (Math.min(from[1], to[1]) - 90) + 'px)' }, { transform: 'translate(' + to[0] + 'px,' + to[1] + 'px)' }], { duration: 760, easing: 'cubic-bezier(.45,.05,.3,1)' }); await L.wait(740); } else if (g) g.removeAttribute('transform');
        if (gen !== this.gen) return;
        L.sort(); L.set('l' + k, { s: 'built' }); L.show('s' + k, true); L.burst('s' + k, 'hot', 12); L.set('b' + k, { old: true });
        this.log(PART[k] + ' now has a home of its own. The old one still answers customers.', 'new service: ' + PART[k].toLowerCase() + '   traffic: 0%', '');
        if (this.mi === 1) { this.say('It stands on its own. Test it before anybody else does.'); this.hint = 'sell:1'; this.tick('pull'); return; }
        // later months: the same careful opening, on its own
        this.roll = k; this.bug = false; this.month = Math.min(6, this.month + 1); this.paint();
        for (const t of [10, 50, 100]) { this.traffic = t; L.note('s' + k, t + '% of customers', t === 100 ? 'ok' : 'hot', 1100); this.say(t === 10 ? 'Month ' + this.month + '. A few customers first\u2026' : t === 50 ? 'Then half of them\u2026' : 'Then everybody.'); await L.wait(1100); }
        this.retire(k); this.busyPull = false; [1, 2, 3, 4].forEach((j) => { if (!this.out[j]) L.note('b' + j, 'pull', 'hot', 0); }); this.tick('p' + k); this.paint();
      }
      retire(k) {
        const L = this.live; this.out[k] = 2; this.roll = -1; this.traffic = 0; L.set('b' + k, { gone: true, old: false }); L.burst('b' + k, 'off', 16); L.set('s' + k, { bad: false });
        this.fresh = {}; GOODS.forEach((g, i) => { if (g[1] === k) { this.open[i] = true; this.fresh[i] = 1; } }); this.say(GAIN[k]); this.log(GAIN[k], 'old ' + PART[k].toLowerCase() + ' retired   traffic: 100% new', ''); this.msg = ['ok', 'New on the shelf']; this.paint();
      }
      // ---- the slider ----
      controls() {
        if (this.mi === 2) return '<div class="sl"><label for="tr"><span>Customers on the new catalog</span></label><output id="tr-o">0%</output><input id="tr" type="range" min="0" max="100" step="5" value="0" data-in="traffic" aria-label="Share of customers sent to the new catalog"' + (this.won ? ' disabled' : '') + '><div><span>nobody</span><span>everybody</span></div></div>';
        if (this.mi === 4) {
          let h = '';
          if (this.re === 'idle') h = this.btn('freeze', 'Freeze the shop. Start over.', 'go');
          if (this.re === 'ready') h = this.btn('openall', 'Open it to everyone tonight', 'go');
          if (this.chart) h = '<div class="chart"><svg viewBox="0 0 260 150" width="100%" role="img" aria-label="Product variety by month. In steps it grows from 1 to 10. The rewrite stays at 1 until month six."><path d="M26 124H250" stroke="#D8D0C7"/>' + [1, 2, 3, 4, 5, 6].map((m) => '<text x="' + (26 + m * 34) + '" y="142" text-anchor="middle">' + m + '</text>').join('') + '<path d="M26 114L60 114 94 84 128 74 162 64 196 44 230 24" fill="none" stroke="#FD7F2D" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/><path d="M26 114H230" fill="none" stroke="#8C8279" stroke-width="3" stroke-linecap="round"/><circle cx="230" cy="24" r="5" fill="#FD7F2D"/><circle cx="230" cy="114" r="5" fill="#8C8279"/><text x="222" y="22" text-anchor="end" style="fill:#B4470B;font-weight:600">In steps: 10\u00d7</text><text x="222" y="104" text-anchor="end" style="font-weight:600">Rewrite: 1\u00d7</text></svg></div>';
          return h;
        }
        return '';
      }
      extra() { return this.mi === 2 && this.seenBug && this.bug ? this.btn('fixbug', 'Fix the price bug', 'go') : ''; }
      in_traffic(v) {
        this.traffic = v; this.bump = this.live.now; const o = this.el.side.querySelector('#tr-o'); if (o) o.textContent = v + '%';
        if (v >= 10) this.tick('ten');
        if (v >= 50 && this.bug && !this.seenBug) this.say('That is a lot of people for a door nobody has tested.');
      }
      paint() { super.paint(); const r = this.el.s2.querySelector('#tr'); if (r) { const v = this.won ? 100 : this.traffic; if (Number(r.value) !== v) r.value = v; this.el.s2.querySelector('#tr-o').textContent = v + '%'; } }
      do_fixbug() { this.bug = false; this.hint = null; this.live.set('s0', { bad: false }); this.live.note('s0', 'fixed', 'ok'); this.live.burst('s0', 'ok', 10); this.say('Fixed, while most customers never saw it. Now open it wider.'); this.log('The bug is fixed and released again. Only the new catalog changed.', 'hotfix deployed: catalog 1.0.1', ''); this.tick('bug'); }
      step(dt) {
        if (this.mi === 2 && !this.won && this.out[0] === 1) { if (this.traffic === 100 && !this.bug) { this.hold += dt; if (this.hold > 2200) { this.missions[2].learn[1] = 'You turned away ' + this.away + (this.away === 1 ? ' customer' : ' customers') + ' to find that bug. At 100% from the first minute it would have been half of everyone who walked in.'; this.retire(0); this.tick('all'); } } else this.hold = 0; }
      }
      // ---- the other road ----
      async do_freeze() {
        const L = this.live; this.re = 'frozen'; this.hint = null; this.tick('freeze');
        const ask = ['Laptops?', 'Gold?', 'Instalments?', 'Fridges?', 'Gift cards?', 'Anything?'];
        for (let m = 0; m < 6; m++) { this.month = m + 1; L.show('n' + m, true); L.note('b' + (m % 3), ask[m], 'hot', 1400); this.say(m === 0 ? 'Month 1. Nobody may touch the old shop.' : m === 5 ? 'Month 6. Finished, they say. Nobody has used it yet.' : 'Month ' + (m + 1) + '. \u201c' + ask[m] + '\u201d \u201cWait for the new shop.\u201d'); this.log('Month ' + (m + 1) + ': the business asks for something new. The answer is \u201cwait\u201d.', 'feature freeze: month ' + (m + 1), ''); this.paint(); await L.wait(1500); }
        this.re = 'ready'; this.hint = 'openall'; this.paint();
      }
      async do_openall() {
        const L = this.live; this.re = 'open'; this.hint = null; for (let k = 0; k < 6; k++) { L.set('n' + k, { on: true }); L.set('b' + k, { old: true }); } this.away = 0; this.served = 0; this.say('Everybody at once, through a door nobody has tested.'); this.tick('open');
        const n = [['n0', 'wrong price'], ['n2', 'payment failed'], ['n1', 'nothing found'], ['n3', 'plan lost'], ['n5', 'order stuck'], ['n4', 'partner missing']];
        for (const x of n) { await L.wait(1150); L.note(x[0], x[1], 'bad', 2400); L.shake(x[0]); this.log('New shop, opening night: ' + x[1] + '.', 'incident: ' + x[1], 'bad'); }
        this.say('Six bugs on one night, and the old shop is already switched off.'); await L.wait(2200); this.chart = true; this.tick('chart'); this.paint();
      }
    }
