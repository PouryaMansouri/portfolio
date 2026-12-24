    // ---------- MyIrancell: one purchase, then three bad nights ----------
    const PRICE = 20000;
    class Tour extends Sim {
      constructor(root) {
        super(root, 'irancell', [
          { tab: 'Buy it', title: 'Buy 5 GB', open: 'This is a platform on a good day. Buy something.', goal: 'Tap <b>Buy 5 GB</b> on the phone and watch your tap travel through the platform and back.',
            steps: [['tap', 'Tap Buy 5 GB on the phone'], ['done', 'See the answer come back']],
            learn: ['One tap is a chain', 'The phone asked one question. A gateway, a service, a database and an outside partner answered it together, and you waited for all of them.'], lesson: [2, 'The life of one tap'] },
          { tab: 'Weak signal', title: 'Lose the signal', open: 'Your phone has one bar left. Replies may never arrive.', goal: 'The reply gets lost on the way, so the app sends your tap again. Buy once and look at your wallet.',
            steps: [['twice', 'Buy 5 GB, once'], ['key', 'Switch on the request key'], ['once', 'Buy again and pay once']],
            learn: ['The same request, one effect', 'Every tap now carries its own ID. When the second copy arrives, the platform recognises it and repeats the first answer instead of charging you again.'], lesson: [7, 'Idempotency'] },
          { tab: 'Partner down', title: 'Unplug the partner', open: 'The company that activates packages has gone dark.', goal: 'Someone else\u2019s system is down. Buy a package and see who has to wait for them.',
            steps: [['stuck', 'Buy while the partner is down'], ['queue', 'Switch on the queue'], ['fast', 'Buy again: no waiting'], ['plug', 'Click the partner to plug it back in']],
            learn: ['Slow work can wait. You can\u2019t.', 'The purchase is saved and you get your answer at once. The activation stands in a line and is retried until the partner comes back.'], lesson: [5, 'Queues and workers'] },
          { tab: 'Evening rush', title: 'Everyone at once', open: 'It is nine in the evening and everybody opens the app.', goal: 'Thousands of people ask for the same thing: their balance. Tap <b>Refresh</b> on the phone and feel it.',
            steps: [['slow', 'Refresh your balance in the rush'], ['cache', 'Switch on the cache'], ['quick', 'Refresh again']],
            learn: ['The best query is the one you skip', 'A balance is read far more often than it changes. A copy kept in memory answers almost everyone, and the database can breathe.'], lesson: [9, 'Caching'] },
          { tab: 'The worst night', mini: true, title: 'All of it, together', open: 'Weak signal, dead partner, full rush. Same platform.', goal: 'Everything is broken at once, and your three protections are on. Buy a package. Then switch one off and see which promise breaks.',
            steps: [['survive', 'Buy 5 GB and pay once'], ['off', 'Switch one protection off and buy again']],
            learn: ['Built for the bad night', 'Nothing here stopped the failures. Each protection only made sure that a failure stayed small. That is most of what architecture is.'], lesson: [1, 'What is a platform?'] }
        ]);
        this.nextHref = 'GSM.dc.html'; this.nextName = 'Next tour: GSM';
        this.brk = { weak: false, partner: false, rush: false }; this.fix = { key: false, queue: false, cache: false };
        const m = /^#\/(\d)$/.exec(window.location.hash || ''); this.mission(m && this.missions[m[1] - 1] ? Number(m[1]) - 1 : 0);
      }
      enter(i) {
        const s = this.saved;
        this.brk = { weak: i === 1 || i === 4, partner: i === 2 || i === 4, rush: i === 3 || i === 4 };
        this.fix = i === 4 ? { key: true, queue: true, cache: true } : { key: false, queue: false, cache: false };
        this.wallet = 100000; this.data = 2; this.paid = 0; this.got = 0; this.ms = 0; this.load = 6; this.state = 'idle'; this.sms = ''; this.jobs = 0; this.working = false; this.pace = i === 0 ? 1 : 0.62;
        this.hint = i === 3 ? 'refresh' : 'buy'; this.build(); if (this.brk.rush) this.crowd();
      }
      build() {
        const R = (list) => () => W(list);
        this.live.scene([
          { id: 'r1', draw: R([[2, 10.8], [9.6, 7.3], [11, -1]]) }, { id: 'r2', draw: R([[9.6, 7.3], [18.6, 4.4]]) },
          { id: 'r3', off: !this.fix.queue, draw: R([[9.6, 7.3], [17.4, 11], [18.6, 4.4]]) },
          { id: 'iG', draw: () => I(0, 9, 4.4, 3.8, 'Front door') }, { id: 'iS', draw: () => I(6.2, 5.2, 7, 4.2, 'Services') },
          { id: 'iD', draw: () => I(7.3, -3.2, 7.6, 4.4, 'Data') }, { id: 'iX', draw: () => I(16.8, 2.3, 3.7, 3.7, 'Partner') },
          { id: 'iQ', off: !this.fix.queue, draw: () => I(13.2, 9.3, 8.4, 3.8, 'Queue and worker') },
          { id: 'gw', draw: (s) => GATE(0.7, 10.2, 'GATEWAY', s.pal), info: ['The gateway', 'The only way in. It checks who you are and turns away anyone asking too often, so about 30 services do not each have to.'] },
          { id: 'bill', draw: (s) => SV(6.8, 6, 0, 'Balance', s), info: ['The balance service', 'Knows how much you have left. It has never heard of packages, and that is a good thing.'] },
          { id: 'pack', draw: (s) => SV(10, 6, 0, 'Packages', s), info: ['The packages service', 'Knows the offers and the rules for buying them. It writes the purchase down before it says yes.'] },
          { id: 'db', st: { load: 6 }, draw: (s) => DB(9.2, -1, 0, 'DB', { pal: s.pal || (s.load > 80 ? 'bad' : s.load > 45 ? 'hot' : 'cream') }), info: ['The database', 'Where the truth lives. Wallets, purchases, balances. Everything else on this stage may forget; this may not.'] },
          { id: 'key', off: !this.fix.key, draw: (s) => CH(11.7, -0.8, 0, 'KEYS', { pal: s.pal, w: 2, dd: 1.6 }), info: ['Request keys', 'A short memory of the requests already handled. A repeat gets the first answer, not a second charge.'] },
          { id: 'cache', off: !this.fix.cache, draw: (s) => CH(11.7, -2.9, 0, 'CACHE', { pal: s.pal, w: 2, dd: 1.6 }), info: ['The cache', 'A copy of the popular answers, kept in memory. Slightly old on purpose, and very fast.'] },
          { id: 'tray', st: { n: 0 }, off: !this.fix.queue, draw: (s) => { const a = [tray(13.7, 10.2, 4)]; for (let i = 0; i < Math.min(4, s.n); i++) a.push(B(16.7 - i * 0.95, 10.7, 0.3, 0.8, 0.8, 0.6, 'hot')); const j = join(a); j.a = [17.1, 11.1, 0.9]; return j; }, info: ['The queue', 'Work that can happen a moment later waits here, safely written down.'] },
          { id: 'wk', off: !this.fix.queue, draw: (s) => SV(18.5, 10, 0, 'Worker', s), info: ['The worker', 'Takes one job at a time. If a job fails, it waits a little longer and tries again.'] },
          { id: 'px', st: { down: this.brk.partner }, draw: (s) => TW(17.9, 3.3, 0, s.down ? 'offline' : 'online', { pal: s.pal || (s.down ? 'bad' : 'cream') }), info: ['An outside partner', 'The company that switches your package on. You do not run it, you cannot fix it, and one day it will be down.'] }
        ]);
      }
      controls(m) {
        const i = this.mi, b = this.brk, f = this.fix; let h = '';
        const F = { key: this.sw('key', 'Request key', 'Each tap carries its own ID', f.key, 'fix'), queue: this.sw('queue', 'Queue', 'Slow work waits in a line', f.queue, 'fix'), cache: this.sw('cache', 'Cache', 'Popular answers stay in memory', f.cache, 'fix') };
        if (i === 1) h += F.key; if (i === 2) h += F.queue; if (i === 3) h += F.cache;
        if (i === 4) h += '<div class="grp">Break it</div>' + this.sw('weak', 'Weak signal', 'The first reply gets lost', b.weak, 'brk') + this.sw('partner', 'Partner down', 'Activation does not answer', b.partner, 'brk') + this.sw('rush', 'Evening rush', 'Everybody opens the app', b.rush, 'brk') + '<div class="grp">Protect it</div>' + F.key + F.queue + F.cache;
        return h;
      }
      do_sw(k) {
        if (k in this.fix) {
          this.fix[k] = !this.fix[k]; const on = this.fix[k];
          if (k === 'queue') { ['iQ', 'tray', 'wk', 'r3'].forEach((n) => this.live.show(n, on)); if (!on) { this.jobs = 0; this.live.set('tray', { n: 0 }); } }
          else this.live.show(k, on);
          if (on) { this.say({ key: 'Now every tap has a name of its own.', queue: 'A line, and a worker who never gives up.', cache: 'Most people now get their answer from memory.' }[k]); this.tick(k); this.hint = k === 'cache' ? 'refresh' : 'buy'; if (k !== 'cache' && !this.busy && this.mi < 4) { this.wallet = 100000; this.data = 2; this.paid = 0; this.got = 0; this.state = 'idle'; } }
        } else {
          this.brk[k] = !this.brk[k];
          if (k === 'partner') { this.live.set('px', { down: this.brk.partner }); if (!this.brk.partner) this.back(); }
          if (k === 'rush') { if (this.brk.rush) this.crowd(); else if (this.cl) { this.live.halt(this.cl); this.cl = null; } }
        }
        this.paint();
      }
      nodeTap(id) {
        if (id !== 'px' || (this.mi !== 2 && this.mi !== 4)) return false;
        this.brk.partner = !this.brk.partner; this.live.set('px', { down: this.brk.partner }); this.live.hop('px');
        if (this.brk.partner) this.live.note('px', 'unplugged', 'bad'); else this.back(); this.paint(); return true;
      }
      back() { this.live.note('px', 'back online', 'ok'); this.live.burst('px', 'ok', 10); this.say('The partner is back. The worker will find out by itself.'); if (this.fix.queue && !this.jobs) this.tick('plug'); }
      // ---- the crowd in the evening rush ----
      crowd() {
        let n = 0;
        this.cl = this.live.every(150, () => {
          n++; const from = [-3.5 + Math.random() * 2, 14 + Math.random() * 3, 0], hit = this.fix.cache && n % 12;
          this.live.send('', [from, 'gw', 'bill', hit ? 'cache' : 'db'], hit ? 'ok' : 'dark', { small: true, dim: true, quiet: true });
        });
      }
      step(dt) {
        const want = this.brk.rush ? (this.fix.cache ? 14 : 99) : 6; this.load += (want - this.load) * (1 - Math.exp(-dt / 900));
        const L = Math.round(this.load); if (L !== this.Ls) { this.Ls = L; this.live.set('db', { load: L > 80 ? 90 : L > 45 ? 60 : 10 }); this.put(this.el.meters, this.meters().map((x) => '<div class="' + (x[2] || '') + '"><small>' + x[0] + '</small><b>' + x[1] + '</b></div>').join('')); }
      }
      meters() {
        const bad = this.paid !== this.got && this.state !== 'wait' && !this.jobs;
        return [['Your last answer took', this.ms ? (this.ms >= 1000 ? (this.ms / 1000).toFixed(1) + ' s' : this.ms + ' ms') : '\u2013', this.ms >= 1000 ? 'bad' : this.ms ? 'ok' : ''], ['Database load', Math.round(this.load) + '%', this.load > 80 ? 'bad' : ''], ['Paid / received', this.paid + ' / ' + this.got, this.paid > 1 || bad ? 'bad' : this.paid ? 'ok' : '']];
      }
      // ---- the phone ----
      screen() {
        const s = this.state, w = s === 'wait', bars = this.brk.weak ? 1 : 4, pc = clamp(this.data / 20, 0, 1);
        const msg = { idle: ['', ''], wait: ['', this.waitText || 'Buying\u2026'], ok: ['ok', 'Done. 5 GB is yours.'], soon: ['ok', 'Done. Activating your package\u2026'], twice: ['bad', 'You were charged twice.'], fail: ['bad', 'Something went wrong. Try later.'], fresh: ['ok', 'Balance is up to date.'] }[s];
        return '<div class="ph-bar"><span>21:04</span><span class="sig" aria-label="Signal: ' + bars + ' of 4 bars">' + [1, 2, 3, 4].map((i) => '<i class="' + (i <= bars ? (bars === 1 ? 'low' : 'on') : '') + '" style="height:' + (3 + i * 2.4) + 'px"></i>').join('') + '</span></div>' +
          (this.sms ? '<div class="ph-sms"><b>Message</b>' + this.sms + '</div>' : '') +
          '<div class="ph-h">My line</div>' +
          '<div class="ring"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="50" fill="none" stroke="#EFE7DC" stroke-width="10"/><circle class="arc" cx="60" cy="60" r="50" fill="none" stroke="#FD7F2D" stroke-width="10" stroke-linecap="round" stroke-dasharray="314" stroke-dashoffset="' + (314 * (1 - pc)).toFixed(0) + '" transform="rotate(-90 60 60)"/></svg><div><b>' + this.data.toFixed(1) + '</b><span>GB left</span></div></div>' +
          '<div class="row"><span>Wallet</span><b>' + nf(this.wallet) + ' T</b></div>' +
          this.btn('buy', w ? '<span class="spin"></span>Please wait' : 'Buy 5 GB \u00b7 20,000 T', 'ph-go', null, w ? ' disabled' : '') +
          this.btn('refresh', 'Refresh my balance', 'ph-2', null, w ? ' disabled' : '') +
          '<div class="ph-msg ' + msg[0] + '" role="status">' + msg[1] + '</div>';
      }
      set(state, text) { this.state = state; this.waitText = text; this.paint(); }
      // ---- the journeys ----
      async do_refresh() {
        if (this.busy) return; this.busy = true; this.trace = []; this.hint = null; this.sms = ''; this.set('wait', 'Asking for your balance\u2026'); const rush = this.brk.rush, c = this.fix.cache;
        await this.hop('GET /balance', ['phone', 'gw', 'bill'], 'hot', 'Your phone asks one small question: how much is left?', 'GET /balance   Authorization: Bearer \u2026');
        if (c) {
          await this.hop('balance?', ['bill', 'cache'], 'hot', 'The service looks in memory first.', 'GET balance:you   \u2192 HIT');
          await this.hop('2 GB', ['cache', 'bill'], 'ok', 'It is there. The database never hears about it.', '\u2190 value, age 12 s');
        } else {
          if (rush) { this.live.note('db', 'a long line in front of you', 'bad', 5200); }
          await this.hop('SELECT', ['bill', 'db'], rush ? 'bad' : 'hot', rush ? 'The question joins the line at the database, behind everybody else\u2019s.' : 'The service asks the database.', 'SELECT amount FROM balances WHERE user = :you', { dur: rush ? 3600 : 0 });
          await this.hop('2 GB', ['db', 'bill'], 'ok', rush ? 'Finally, an answer. The same one it gives all evening.' : 'The database answers.', '\u2190 1 row');
        }
        await this.hop('200', ['bill', 'gw', 'phone'], 'ok', 'And back to your screen.', '\u2190 200 OK   { "left": ' + this.data.toFixed(1) + ' }');
        this.ms = c ? 9 : rush ? 4200 : 31; this.busy = false; this.set('fresh');
        if (rush && !c) { this.tick('slow'); this.hint = 'sw:cache'; } if (c) this.tick('quick'); this.paint();
      }
      async attempt(n) {
        const f = this.fix, b = this.brk, L = this.live;
        await this.hop('POST /purchases', ['phone', 'gw'], 'hot', n === 1 ? 'Your tap becomes a message and leaves the phone.' : 'The app heard nothing, so it sends the same tap again.', 'POST /purchases   { "package": "5GB" }' + (f.key ? '   Idempotency-Key: 7f3a' : ''));
        await this.hop('POST /purchases', ['gw', 'pack'], 'hot', 'The gateway checks who you are and points it to the right service.', 'token valid \u00b7 route \u2192 packages');
        if (f.key) {
          await this.hop('7f3a?', ['pack', 'key'], 'hot', n === 1 ? 'Has this exact tap been here before? No.' : 'Has this exact tap been here before? Yes.', n === 1 ? 'key 7f3a \u2192 new' : 'key 7f3a \u2192 already handled');
          if (n > 1) { L.note('key', 'seen it: same answer', 'ok', 2600); await this.hop('same answer', ['key', 'pack', 'gw', 'phone'], 'ok', 'Nothing is charged. You get the first answer again.', '\u2190 200 OK   (stored response)'); return 'ok'; }
        }
        const p0 = this.hop('take 20,000', ['pack', 'db'], 'hot', 'The purchase is written down and your wallet is charged.', 'BEGIN; UPDATE wallet \u2026; INSERT INTO purchases \u2026; COMMIT;'); await p0;
        this.wallet -= PRICE; this.paid++; L.note('db', this.paid > 1 ? 'charged again' : 'saved', this.paid > 1 ? 'bad' : 'ok'); this.paint();
        await L.send('saved', ['db', 'pack'], 'ok');
        if (f.queue) {
          await this.hop('job: activate', ['pack', 'tray'], 'hot', 'Switching it on can wait a second, so it goes in the line.', 'queue.put("activate", purchase_id)'); this.jobs++; L.set('tray', { n: this.jobs }); this.work();
        } else if (b.partner) {
          await this.hop('activate', ['pack', 'px'], 'bad', 'The service calls the partner. Nobody picks up.', 'POST partner/activate   \u2192 timeout');
          for (const t of ['waiting\u2026 2 s', 'waiting\u2026 4 s', 'waiting\u2026 8 s']) { L.note('pack', t, t.indexOf('8') > 0 ? 'bad' : '', 900); await L.wait(800); }
          this.wallet += PRICE; this.paid--; L.note('db', 'charge undone', '', 1800); this.paint();
          await this.hop('503', ['pack', 'gw', 'phone'], 'bad', 'After eight seconds it gives up, returns the money and says sorry.', '\u2190 503 Service Unavailable'); this.ms = 8000; return 'fail';
        } else {
          await this.hop('activate', ['pack', 'px'], 'hot', 'A partner outside the company switches the package on.', 'POST partner/activate   { "msisdn": \u2026 }');
          await this.hop('active', ['px', 'pack'], 'ok', 'It says yes. You are still waiting, by the way.', '\u2190 200 OK   870 ms'); this.got++; this.data += 5;
        }
        const lost = b.weak && n === 1, r = await this.hop('200 Done', ['pack', 'gw', 'phone'], 'ok', lost ? 'The answer heads home\u2026 and the signal drops.' : 'The answer comes home.', lost ? '\u2190 200 OK   (never arrives)' : '\u2190 200 OK', lost ? { lose: 0.55 } : null);
        return r === 'lost' ? 'lost' : 'ok';
      }
      async do_buy() {
        if (this.busy) return; if (this.wallet < PRICE * 2) { this.wallet = 100000; this.paid = 0; this.got = 0; }
        this.busy = true; this.trace = []; this.hint = null; this.sms = ''; const w0 = this.paid, g0 = this.got, f = Object.assign({}, this.fix), all = f.key && f.queue && f.cache; this.paid = 0; this.got = 0; this.tick('tap'); this.set('wait', 'Buying\u2026');
        let r = await this.attempt(1), tries = 1;
        if (r === 'lost') { this.set('wait', 'No answer. Trying again\u2026'); this.live.note('gw', 'the reply is gone', 'bad', 2000); await this.live.wait(1300); r = await this.attempt(2); tries = 2; }
        this.busy = false;
        if (r !== 'fail') this.ms = (f.queue ? 46 : 940) + (tries - 1) * 2000 + (this.brk.rush && !f.cache ? 4100 : 0);
        if (r === 'fail') { this.set('fail'); this.say('You waited eight seconds for someone else\u2019s problem.'); this.tick('stuck'); this.hint = 'sw:queue'; }
        else if (this.paid > 1) { this.set('twice'); this.say('One tap, two charges. Nobody did anything wrong.'); this.live.burst('db', 'bad', 16); this.tick('twice'); this.hint = 'sw:key'; }
        else { this.set(f.queue && this.jobs ? 'soon' : 'ok'); this.say(f.queue ? 'You have your answer. The rest happens behind you.' : tries > 1 ? 'Sent twice, charged once.' : 'Four hops there, four hops back.'); if (this.mi === 0) this.tick('done'); if (f.key && tries > 1) this.tick('once'); if (f.queue) this.tick('fast'); if (all) this.tick('survive'); }
        if (this.mi === 4 && !all) this.tick('off');
        if (this.mi === 2 && f.queue && this.brk.partner) this.say('You have your answer. Click the partner tower to plug it back in.');
        this.paint();
      }
      async work() {
        if (this.working) return; this.working = true; let wait = 1000;
        while (this.jobs) {
          await this.live.send('', ['tray', 'wk'], 'hot');
          const r = await this.live.send('activate', ['wk', 'px'], this.brk.partner ? 'bad' : 'hot');
          if (this.brk.partner) { this.live.note('wk', 'no answer. Again in ' + wait / 1000 + ' s', '', wait); this.log('The worker tries the partner. Still down, so it waits longer.', 'attempt failed \u2192 retry in ' + wait / 1000 + ' s', 'bad'); await this.live.wait(wait); wait = Math.min(8000, wait * 2); continue; }
          await this.live.send('active', ['px', 'wk'], 'ok'); wait = 1000; this.jobs--; this.live.set('tray', { n: this.jobs }); this.got++; this.data += 5; if (this.state === 'soon') this.state = 'ok';
          this.sms = 'Your 5 GB package is active.'; this.live.note('wk', 'done', 'ok'); this.log('The partner answers. The package is on, and you get a message.', 'activated \u2192 notify', ''); this.tick('plug'); this.paint();
        }
        this.working = false;
      }
    }
