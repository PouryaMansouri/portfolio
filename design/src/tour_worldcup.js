/*CSS
.sim .two{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.sim .sl{display:flex;flex-direction:column;gap:6px;padding:14px 16px;border:1px solid var(--line);border-radius:14px;background:#FFFFFF}
.sim .sl label{font-size:15px;font-weight:600}.sim .sl output{font-size:24px;letter-spacing:-.02em;font-variant-numeric:tabular-nums}.sim .sl input{width:100%;height:34px;margin:0;accent-color:#FD7F2D;cursor:pointer}
.sim .sl div{display:flex;justify-content:space-between;font-size:13px;color:var(--mute)}
CSS*/
    // ---------- World Cup: play a match night, and run it ----------
    const JP = '#3E7BFA', NO = '#E5484D', ALL = 30000, T0 = 20, SPIN = '<i class="sp2"></i>';
    const hhmm = (m) => { const v = ((m % 1440) + 1440) % 1440; return String(Math.floor(v / 60)).padStart(2, '0') + ':' + String(v % 60).padStart(2, '0'); };
    class Tour extends Sim {
      constructor(root) {
        super(root, 'worldcup', [
          { tab: 'Sign in', title: 'Get into the game', open: 'No password. Just your phone number and a code.', goal: 'Ask for a code, then type it in. When you are inside, send a bot to guess somebody else\u2019s.',
            steps: [['sent', 'Ask for a code'], ['right', 'Type it and get in'], ['bot', 'Let a bot try to guess one']],
            learn: ['A code nobody can wait out', 'Only a scrambled copy is stored, it expires in minutes, and wrong guesses are counted. In return you got a signed token, so any server can recognise you next time.'], lesson: [13, 'Signing in without a password'] },
          { tab: 'Your call', title: 'Call the score', open: 'Japan against Norway. What will it be?', goal: 'Set a score and submit it. Then do what everybody does on a slow network: hit the button again and again.',
            steps: [['send', 'Submit your score'], ['mash', 'Submit it five times'], ['edit', 'Change your mind and submit again']],
            learn: ['The database has the last word', 'One row per player per match. That single rule holds however often you tap, and even when two taps arrive at the same instant.'], lesson: [7, 'Idempotency'] },
          { tab: 'Kickoff', title: '30,000 people, 20 seconds', open: 'Everybody predicts in the last seconds. Get ready for them.', goal: 'You are on call. Open the doors and add copies of the API before the crowd peaks. A new copy needs a moment before it can serve.',
            steps: [['rush', 'Open the doors'], ['in', 'Get 95% of them in before kickoff']],
            learn: ['Scale before the whistle', 'A new copy is alive at once but ready only later, so it has to be there before you need it. After kickoff the server\u2019s clock says no, whatever the phone thinks.'], lesson: [15, 'Shipping without stopping'] },
          { tab: 'Live', title: 'Keep the score moving', open: 'The match is on. One pod asks for the score and tells everyone.', goal: 'The mast shows the true score. Watch it travel to your phone, then unplug the pod that is doing the asking.',
            steps: [['goal', 'See a goal reach your phone'], ['kill', 'Unplug the pod that leads'], ['take', 'Watch the other one take over']],
            learn: ['Always one, never two', 'Only one pod asks, and its lock runs out by itself. When it died nobody led for a few seconds, then the other took over. Your phone was late, never wrong.'], lesson: [8, 'Locks and leaders'] },
          { tab: 'Final whistle', title: 'Score 30,000 people', open: 'It is over. Everyone wants to know their points, now.', goal: 'Give every player their points. Try it the obvious way first, then the fast way. Then ask the phone for your rank.',
            steps: [['one', 'Score players one by one'], ['batch', 'Score them in batches'], ['rank', 'Ask for your rank']],
            learn: ['Travel less, sort once', 'Batches save thousands of trips. A ranking that is always kept in order turns \u201cwhere am I?\u201d into a look-up instead of a count.'], lesson: [10, 'A live leaderboard'] },
          { tab: 'Midnight', mini: true, title: 'Whose midnight is it?', open: 'Come back every day and your streak grows. But when does a day end?', goal: 'Check in before midnight. Then slide the clock past midnight in Tehran and check in again.',
            steps: [['eve', 'Check in before midnight'], ['night', 'Slide past midnight, check in again'], ['tz', 'Fix the day, then check in']],
            learn: ['A day belongs to the player', 'The server lived in UTC, where it was still yesterday. The game counts days in Tehran time, so a streak only breaks when the player really missed one.'], lesson: [14, 'Trust at the edge'] }
        ]);
        this.nextHref = 'Courses.dc.html'; this.nextName = 'Open the lessons';
        this.pred = [1, 1]; this.final = null; this.inside = false;
        const m = /^#\/(\d)$/.exec(window.location.hash || ''); this.mission(m && this.missions[m[1] - 1] ? Number(m[1]) - 1 : 0);
      }
      enter(i) {
        this.pace = 0.75; this.msg = ['', '']; this.sms = '';
        this['go' + i]();
      }
      repaint() { this.put(this.el.meters, this.meters().map((x) => '<div class="' + (x[2] || '') + '"><small>' + x[0] + '</small><b>' + x[1] + '</b></div>').join('')); }
      meters() { return [this.m0, this.m1, this.m2, this.m3, this.m4, this.m5][this.mi].call(this); }
      status() { const a = this.mi === 0 && this.auth !== 'in'; return { light: a, time: this.mi === 5 ? hhmm(22 * 60 + this.clock) : ['21:12', '21:26', '21:29', '21:30', '23:24'][this.mi], id: this.mi === 5 ? 'clk' : '' }; }
      note2(fa, at) { const m = this.msg; return m[1] ? this.toast(m[0] || 'wait', fa || '', m[1], at) : ''; }
      screen() { return [this.p0, this.p1, this.p2, this.p3, this.p4, this.p5][this.mi].call(this); }
      controls() { const f = [this.c0, null, this.c2, this.c3, this.c4, this.c5][this.mi]; return f ? f.call(this) : ''; }

      // ======== 1. sign in ========
      go0() {
        this.auth = 'num'; this.typed = ''; this.tries = 0; this.code = ''; this.ttl = 0; this.locked = false; this.hint = 'code';
        this.live.scene([
          { id: 'r', draw: () => W([[2, 10.8], [8.2, 7.2], [11.8, -1.4]]) }, { id: 'r2', draw: () => W([[8.2, 7.2], [15.6, 6]]) },
          { id: 'iG', draw: () => I(0, 9, 4.4, 3.8, 'Front door') }, { id: 'iA', draw: () => I(6.2, 5.2, 4, 4, 'Sign-in') }, { id: 'iM', draw: () => I(7.4, -3.4, 8.6, 3.4, 'Memory') }, { id: 'iT', draw: () => I(13.8, 4.2, 3.7, 3.7, 'SMS provider') },
          { id: 'gw', draw: (s) => GATE(0.7, 10.2, 'GATEWAY', s.pal), info: ['The gateway', 'It also counts how many codes are asked for per phone number and per address. Every SMS costs money, so this limit is a budget as much as a defence.'] },
          { id: 'api', draw: (s) => SV(6.9, 6, 0, 'Sign-in', s), info: ['The sign-in service', 'Makes the code, scrambles it, and compares guesses in constant time, so a near miss looks exactly like a wild one.'] },
          { id: 'st', st: { a: '~empty', b: '', c: '' }, draw: (s) => BD(7.9, -1.6, 0, 7.6, 3.6, 'CODE STORE', [s.a, s.b, s.c]), info: ['The code store', 'It never sees your code, only a scrambled version of it. After a few minutes it forgets even that.'] },
          { id: 'tw', draw: (s) => TW(14.9, 5.3, 0, '', s), info: ['An SMS provider', 'Another company. Your code leaves the platform here and comes back through your own hands.'] }
        ]);
        this.live.every(1000, () => { if (this.ttl > 0 && !this.locked) { this.ttl--; if (this.ttl === 0) { this.live.set('st', { a: '~expired', b: '', c: '' }); } this.store(); } });
      }
      store() { if (!this.ttl && !this.locked) return; this.live.set('st', { a: 'scrambled 9f2c\u2026e1', b: this.locked ? '`number is locked' : 'expires in ' + Math.floor(this.ttl / 60) + ':' + String(this.ttl % 60).padStart(2, '0'), c: (this.tries ? '`' : '') + 'wrong tries ' + this.tries + ' of 5' }); }
      c0() { return this.auth === 'in' && !this.won ? this.btn('bot', 'Now let a bot guess', 'go') : ''; }
      m0() { return [['Signed in', this.auth === 'in' ? 'yes' : 'not yet', this.auth === 'in' ? 'ok' : ''], ['Wrong guesses', this.tries + ' of 5', this.tries > 2 ? 'bad' : ''], ['Codes a bot must try', '100,000', '']]; }
      p0() {
        const a = this.auth, bot = a === 'bot';
        if (a === 'num' || a === 'wait') return WC.wrap('<div class="logo" style="width:92px;height:92px;margin-bottom:20px"></div><h3>جام جهانی جی\u200cاس\u200cام</h3><p style="margin:0">پیش\u200cبینی جام جهانی ' + WC.fa(2026) + '</p><h4>شماره\u200cت رو بزن و وارد رقابت پیش\u200cبینی شو!</h4><p style="margin-top:28px">شماره موبایل برای شروع رقابت</p><div class="fld"><i>+98</i>912 \u2022\u2022\u2022 \u2022\u2022 48</div>' + this.btn('code', a === 'wait' ? SPIN + 'در حال ارسال کد\u2026' : 'شروع مسابقه ' + WC.ic('left', 21, 2.6), 'wb dn', null, ' data-en="Send me a code" aria-label="Send me a code"' + (a === 'wait' ? ' disabled' : '')) + '<div class="hbar" style="background:#fff"></div>', 'auth');
        if (a === 'in') return WC.wrap(WC.head('جام جهانی جی\u200cاس\u200cام', 'پیش\u200cبینی جام جهانی ' + WC.fa(2026)) + '<div class="hero nv"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px"><span class="pill">مسابقهٔ بعدی</span><span style="font-size:13px;font-weight:700;opacity:.85">گروه A</span></div>' + WC.vs() + '<div class="wb" style="margin-top:18px;height:52px;font-size:16px;box-shadow:none">' + WC.ic('spark', 19) + 'ثبت پیش\u200cبینی</div></div><div class="rank"><div><small>رتبه کل</small><b dir="ltr">#' + WC.fa(312) + '</b><small>بالاتر از ' + WC.fa(99) + '٪ کاربران</small></div>' + WC.ic('cup', 46, 1.7) + '</div>' + WC.tabs(0)) + this.toast('ok', 'خوش آمدی!', 'Signed in. Your phone carries a signed token now.', 'bottom:96px');
        const n = this.typed.length;
        return WC.wrap('<div style="display:flex;align-items:center;gap:12px;margin-top:-26px"><div class="logo" style="width:48px;height:48px"></div><div><b style="font-size:19px;font-weight:800">جام جهانی جی\u200cاس\u200cام</b></div></div><h3 style="margin-top:26px;font-size:29px">' + (bot ? 'شمارهٔ یک نفر دیگر' : 'کد ورود به بازی') + '</h3><p>' + (bot ? 'یک ربات دارد کدها را حدس می\u200cزند.' : 'پاس ' + WC.fa(5) + ' رقمی به شماره <span dir="ltr">' + WC.fa('0912 \u2022\u2022\u2022 \u2022\u2022 48') + '</span> پیامک شد.') + '</p><div class="otp">' + [0, 1, 2, 3, 4].map((i) => '<i class="' + (i < n ? 'f' : i === n && !this.locked ? 'c' : '') + '">' + (this.typed[i] || '') + '</i>').join('') + '</div><div class="err" role="status">' + (this.msg[0] === 'bad' ? (this.locked ? 'شماره قفل شد' : 'کد تأیید نامعتبر است') + '<br><span dir="ltr" style="font:500 15px Geist">' + this.msg[1] + '</span>' : '') + '</div><div class="kb">' + [1, 2, 3, 4, 5, 6, 7, 8, 9, '', 0, 'x'].map((d) => d === '' ? '<span></span>' : this.btn('key', d === 'x' ? '\u232b' : d, d === 'x' ? 'bl' : '', d, (bot || this.locked ? ' disabled' : '') + (d === 'x' ? ' aria-label="Delete"' : ''))).join('') + '</div><div class="hbar"></div>', 'auth') +
          (this.sms ? this.btn('fill', '<i><svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M12 4c5 0 9 3.200 9 7.200s-4 7.200-9 7.200c-1 0-2-.1-2.900-.4L4.500 20l1.300-3.300C4 15.400 3 13.400 3 11.200 3 7.200 7 4 12 4z"/></svg></i><span><b>GSM WorldCup</b>Your code is ' + this.sms + '. Tap to fill it in.</span>', 'nsms') : '');
      }
      async do_code() {
        if (this.busy) return; this.busy = true; this.hint = null; this.auth = 'wait'; this.paint(); const L = this.live;
        await this.hop('send a code', ['phone', 'gw', 'api'], 'hot', 'Your number goes in. The gateway checks you are not asking too often.', 'POST /auth/otp/send   { phone }');
        this.code = String(10000 + Math.floor(Math.random() * 89999)); this.ttl = 120; this.tries = 0;
        await this.hop('scrambled', ['api', 'st'], 'hot', 'A code is made. Only a scrambled copy is kept.', 'SET otp:\u2026 sha256(code)  EX 120'); this.store();
        await this.hop('SMS', ['api', 'tw'], 'hot', 'The real code goes to the SMS company\u2026', 'POST provider/send');
        await this.hop('\u2022\u2022\u2022\u2022\u2022', ['tw', 'phone'], 'ok', '\u2026and comes back to your hand. Type it, or tap the message.', 'SMS delivered');
        this.sms = this.code; this.auth = 'code'; this.typed = ''; this.busy = false; this.msg = ['', 'Type the code']; this.hint = 'fill'; this.tick('sent'); this.paint();
      }
      do_fill() { if (this.busy || this.auth !== 'code') return; this.typed = this.code; this.sms = ''; this.verify(); }
      do_key(d) { if (this.busy || this.auth !== 'code') return; this.hint = null; if (d === 'x') this.typed = this.typed.slice(0, -1); else this.typed += d; this.paint(); if (this.typed.length === 5) this.verify(); }
      async verify() {
        this.busy = true; this.paint(); const L = this.live, good = this.typed === this.code, was = this.typed;
        await this.hop(was, ['phone', 'gw', 'api'], 'hot', 'Your answer goes to the server.', 'POST /auth/otp/verify   { phone, code }');
        await this.hop('same?', ['api', 'st'], 'hot', 'It is scrambled the same way and the two are compared.', 'hmac.compare_digest(stored, sha256(guess))');
        if (good) { this.sms = ''; L.set('st', { a: '~used, forgotten', b: '', c: '' }); this.ttl = 0; await this.hop('signed token', ['api', 'gw', 'phone'], 'ok', 'It matches. You get a signed token instead of a session.', '\u2190 { access_token, refresh_token }'); L.burst('gw', 'ok', 12); this.auth = 'in'; this.msg = ['ok', 'Signed in']; this.hint = 'bot'; this.tick('right'); }
        else { this.tries++; this.store(); L.note('api', 'wrong. Counted.', 'bad'); await L.send('401', ['api', 'phone'], 'bad'); this.typed = ''; this.msg = ['bad', 'Wrong code. ' + (5 - this.tries) + ' tries left.']; if (this.tries >= 5) { this.locked = true; this.store(); this.msg = ['bad', 'Locked. Start over to try again.']; } }
        this.busy = false; this.paint();
      }
      async do_bot() {
        if (this.busy) return; this.busy = true; this.auth = 'bot'; this.hint = null; this.tries = 0; this.locked = false; this.ttl = 120; this.store(); this.say('A bot has 100,000 codes to try and all the patience in the world.'); this.paint(); const L = this.live;
        for (let i = 0; i < 5; i++) {
          this.typed = ''; const g = String(10000 + Math.floor(Math.random() * 89999)); for (const c of g) { this.typed += c; this.put(this.el.screen, this.face()); await L.wait(60); }
          await L.send(g, ['phone', 'gw', 'api'], 'bad'); this.tries++; this.store(); L.note('api', 'wrong ' + this.tries, 'bad', 900); this.log('Guess ' + (i + 1) + ': ' + g + '. Wrong, and counted.', 'verify \u2192 401   attempts=' + this.tries, 'bad'); this.repaint(); await L.wait(200);
        }
        this.locked = true; this.store(); L.note('st', 'locked after five', 'ok', 4000); this.say('Five guesses, and the number locks. 99,995 codes were never tried.'); this.msg = ['bad', 'Too many tries. Locked.']; this.busy = false; this.tick('bot'); this.paint();
      }

      // ======== 2. the prediction ========
      go1() {
        this.row = null; this.sent = 0; this.hint = 'submit'; this.edits = 0;
        this.live.scene([
          { id: 'r', draw: () => W([[2, 10.8], [8.2, 7.2], [12, 0]]) }, { id: 'iG', draw: () => I(0, 9, 4.4, 3.8, 'Front door') }, { id: 'iA', draw: () => I(6.2, 5.2, 4, 4, 'Game API') }, { id: 'iD', draw: () => I(8, -4.4, 9.6, 6.6, 'Database') },
          { id: 'gw', draw: (s) => GATE(0.7, 10.2, 'GATEWAY', s.pal), info: ['The gateway', 'Checks the signature on your token. It does not need to ask anyone who you are.'] },
          { id: 'api', draw: (s) => SV(6.9, 6, 0, 'Game API', s), info: ['The game API', 'It hides nothing behind the button: after kickoff the server refuses, even if a phone still shows \u201csubmit\u201d.'] },
          { id: 'db', draw: (s) => DB(15.4, -2.4, 0, 'DB', s), info: ['The database', 'Its rule is simple: one row per player per match. Two requests can race; only one row can win.'] },
          { id: 'bd', st: { r: '~no rows yet', n: '' }, draw: (s) => BD(8.4, 0.8, 0, 8.6, 2.9, 'PREDICTIONS', ['~player   match   score', s.r]), info: ['The table', 'Unique on player and match. A second submit cannot add a row, so it becomes an edit.'] }
        ]);
      }
      m1() { return [['Taps sent', String(this.sent), ''], ['Rows in the table', this.row ? '1' : '0', this.row && this.sent > 1 ? 'ok' : ''], ['Closes in', '04:12', '']]; }
      p1() {
        const p = this.pred, w = p[0] === p[1] ? 'مساوی' : 'برد ' + WC.name(p[0] > p[1] ? 0 : 1), nm = ['Japan', 'Norway'];
        return WC.wrap('<div class="hdr" style="border-bottom:1px solid #DFE7F3"><div class="logo" style="width:36px;height:36px"></div><div style="font-size:13.5px;color:#64748B">گروه A \u00b7 ' + WC.fa(21) + ' خرداد \u00b7 <b style="display:inline;font-size:13.5px;color:#0F172A">' + WC.fa('21:30') + '</b></div><div class="sq">' + WC.ic('x', 19) + '</div></div><div class="hero" style="margin-top:16px"><div style="text-align:center;font-size:12.5px;font-weight:700;opacity:.74;margin-bottom:10px">نتیجه پیش\u200cبینی</div>' + WC.vs(p[0], p[1], 34) + '<div style="text-align:center;margin-top:12px"><span class="pill">' + WC.ic('spark', 14) + w + '</span></div><div class="dials">' + [0, 1].map((i) => '<div class="dial">' + WC.dial(p[i], i) + '<div class="pm" style="color:' + (i ? '#22E3FF' : '#B9FF3C') + '">' + this.btn('down', WC.ic('minus', 22), '', i, ' aria-label="One less for ' + nm[i] + '"') + this.btn('up', WC.ic('plus', 22), '', i, ' aria-label="One more for ' + nm[i] + '"') + '</div></div>').join('') + '</div></div>' + WC.others() + '<div class="sub">' + this.btn('submit', WC.ic('ok', 21, 2.6) + 'ثبت پیش\u200cبینی <span dir="ltr">' + WC.fa(p[0] + ' - ' + p[1]) + '</span>', 'cta', null, ' data-en="Submit ' + p[0] + ' \u2013 ' + p[1] + '" aria-label="Submit ' + p[0] + ' to ' + p[1] + '"') + '</div><div class="hbar"></div>') + this.note2(this.msg[0] === 'ok' ? 'پیش\u200cبینی ثبت شد' : 'در حال ثبت', 'bottom:118px');
      }
      do_up(i) { this.pred[i] = Math.min(9, this.pred[i] + 1); this.paint(); }
      do_down(i) { this.pred[i] = Math.max(0, this.pred[i] - 1); this.paint(); }
      async do_submit() {
        const L = this.live, sc = this.pred[0] + '\u2013' + this.pred[1]; this.sent++; this.hint = null; const n = this.sent; this.msg = ['', 'Sending\u2026']; if (n === 1) this.say('Off it goes.'); this.paint();
        await L.send(sc, ['phone', 'gw', 'api', 'db'], 'hot');
        if (!this.row) { this.row = sc; L.set('bd', { r: '!you      m12     ' + sc }); L.note('bd', 'one row', 'ok'); this.log('Your prediction is saved as one row.', 'INSERT INTO predictions \u2026   \u2192 1 row'); this.say('Saved. Now hit submit again. And again.'); this.tick('send'); }
        else if (this.row !== sc) { this.row = sc; L.set('bd', { r: '!you      m12     ' + sc }); L.note('bd', 'same row, new score', 'hot'); this.log('A new score for the same match. The row is changed, not added.', 'UNIQUE (user_id, match_id) \u2192 UPDATE'); if (this.sent > 1) { this.say('An edit. Still one row.'); this.tick('edit'); } }
        else { L.note('bd', 'already there', '', 900); this.log('The same tap again. Nothing changes.', 'UNIQUE (user_id, match_id) \u2192 no new row'); }
        if (this.sent >= 5) { this.tick('mash'); if (!this.won) this.say(this.sent + ' taps, one row. Now change the score.'); }
        L.send('ok', ['db', 'api', 'phone'], 'ok', { quiet: true }); this.msg = ['ok', 'Saved: ' + this.row]; this.paint();
      }

      // ======== 3. kickoff ========
      go2() {
        this.t = -1; this.pods = [2, 0, 0, 0]; this.inn = 0; this.wait2 = 0; this.came = 0; this.hint = 'doors'; this.over = false; this.acc = 0; this.shown = 0;
        const at = [[7.1, 0.9], [10.7, 0.9], [7.1, 4.5], [10.7, 4.5]];
        this.live.scene([
          { id: 'r', draw: () => W([[2, 10.8], [10.2, 4.2], [18.4, -0.6]]) }, { id: 'iG', draw: () => I(0, 9, 4.4, 3.8, 'Front door') }, { id: 'iA', draw: () => I(6.5, 0.3, 7.3, 7, 'Copies of the API') }, { id: 'iD', draw: () => I(16.4, -2.6, 4, 4, 'Database') },
          { id: 'gw', draw: (s) => GATE(0.7, 10.2, 'GATEWAY', s.pal), info: ['The front door', 'It only sends people to copies that say they are ready.'] },
          { id: 'db', draw: (s) => DB(18.4, -0.6, 0, 'DB', s), info: ['The database', 'One row per prediction, thirty thousand rows in the last minute.'] }
        ].concat(at.map((p, i) => ({ id: 'p' + i, off: i > 0, st: { s: i ? 1 : 2 }, draw: (s) => SV(p[0], p[1], 0, s.s === 1 ? 'starting' : 'Copy ' + (i + 1), { pal: s.pal || (s.s === 1 ? 'off' : 'cream'), led: s.s === 1 ? '#FFC08F' : null }), info: ['A copy of the API', 'All copies are the same and none of them remembers you, so any of them can take your request.'] }))));
      }
      ready() { return this.pods.filter((p) => p === 2).length; }
      m2() { return [['Kickoff in', this.t < 0 ? T0 + ' s' : this.over ? '0 s' : Math.ceil(T0 - this.t) + ' s', !this.over && this.t > T0 - 6 ? 'bad' : ''], ['Waiting outside', nf(this.wait2), this.wait2 > 1500 ? 'bad' : ''], ['Predictions in', nf(this.inn), ''], ['Copies ready', this.ready() + ' of 4', '']]; }
      p2() {
        return WC.wrap(WC.head('جام جهانی جی\u200cاس\u200cام', 'پیش\u200cبینی جام جهانی ' + WC.fa(2026)) + '<div class="hero nv">' + WC.vs() + '<div class="cd" data-b="cd">' + WC.fa(T0) + '</div><div class="ce" style="opacity:.85">' + (this.over ? 'بازی شروع شد. پیش\u200cبینی بسته است.' : 'ثانیه تا شروع بازی') + '</div><div class="pb"><i data-b="bar" style="transform:scaleX(0)"></i></div><div class="ce" data-b="in">' + WC.fa('0') + ' از ' + WC.fa('30,000') + ' نفر ثبت کردند</div></div><div class="rank"><div><small>پیش\u200cبینی تو</small><b dir="ltr">' + WC.fa(this.pred.join(' - ')) + '</b></div>' + WC.ic('ok', 44, 2) + '</div>' + WC.others() + WC.tabs(0)) + this.note2(this.over ? 'وقت تمام شد' : '', 'bottom:100px');
      }
      c2() { return this.t < 0 ? this.btn('doors', 'Open the doors', 'go') : this.over ? '' : this.btn('pod', 'Add a copy (' + this.pods.filter((p) => p).length + ' of 4)', 'go', null, this.pods.every((p) => p) ? ' disabled' : ''); }
      extra() { return this.mi === 2 && this.over && !this.won ? this.btn('again', 'Try again', 'go') : this.mi === 2 && this.t < 0 ? this.btn('pod', 'Add a copy first', 'alt', null, this.pods.every((p) => p) ? ' disabled' : '') : ''; }
      do_doors() { this.t = 0; this.hint = 'pod'; this.say('Here they come. Slowly at first.'); this.tick('rush'); this.log('The doors open. One copy can take about 800 people a second.', 'replicas: ' + this.ready()); this.paint(); }
      async do_pod() {
        const i = this.pods.indexOf(0); if (i < 0) return; this.pods[i] = 1; if (this.pods.every((p) => p)) this.hint = null; this.live.set('p' + i, { s: 1 }); this.live.show('p' + i, true); this.live.note('p' + i, 'alive, not ready', '', 2300); this.log('Copy ' + (i + 1) + ' starts. It is alive, but not ready to serve.', 'GET /live 200   GET /ready 503'); this.paint();
        await this.live.wait(2500); this.pods[i] = 2; this.live.set('p' + i, { s: 2 }); this.live.note('p' + i, 'ready', 'ok', 1200); this.log('Copy ' + (i + 1) + ' is ready and takes its share.', 'GET /ready 200'); this.paint();
      }
      s2(dt) {
        if (this.t < 0 || this.over) return; const d = dt / 1000, x = Math.min(1, this.t / T0), rate = (ALL / T0) * (0.3 + 3 * x * x) / 1.3; this.t += d;
        const come = Math.min(ALL - this.came, rate * d); this.came += come; this.wait2 += come; const done = Math.min(this.wait2, this.ready() * 800 * d); this.wait2 -= done; this.inn += done;
        this.acc += dt; const gap = 1000 / (4 + rate / 170);
        while (this.acc > gap) { this.acc -= gap; const on = this.pods.map((p, i) => (p === 2 ? i : -1)).filter((v) => v >= 0), p = 'p' + on[Math.floor(Math.random() * on.length)], from = [-4 + Math.random() * 2, 14 + Math.random() * 3, 0]; if (Math.random() < clamp(this.ready() * 800 / rate, 0.15, 1)) this.live.send('', [from, 'gw', p, 'db'], 'ok', { small: true, quiet: true }); else this.live.send('', [from, [0.4 + Math.random() * 3, 12.6 + Math.random() * 2.4, 0]], 'dark', { small: true, quiet: true }); }
        if (this.wait2 > 1500 && this.live.now - (this.wn || 0) > 1200) { this.wn = this.live.now; this.live.note('gw', nf(this.wait2) + ' waiting', 'bad', 1300); if (this.pods.some((p) => !p)) this.say('The line is growing. Add a copy.'); }
        this.repaint(); const q = (k) => this.el.screen.querySelector('[data-b=' + k + ']'); if (q('cd')) { q('cd').textContent = WC.fa(Math.max(0, Math.ceil(T0 - this.t))); q('bar').style.transform = 'scaleX(' + (this.inn / ALL).toFixed(3) + ')'; q('in').textContent = WC.fa(nf(this.inn)) + ' از ' + WC.fa('30,000') + ' نفر ثبت کردند'; }
        if (this.t >= T0) {
          this.over = true; const pc = Math.round((this.inn / ALL) * 100), late = nf(ALL - this.inn); this.hint = null; const ok = pc >= 95; this.msg = [ok ? 'ok' : 'bad', pc + '% made it in time'];
          this.log('Kickoff. ' + late + ' people were still outside and are refused.', '409 match already started   \u00d7 ' + late, 'bad'); this.live.note('gw', 'closed by the server\u2019s clock', 'hot', 5000);
          this.say(ok ? pc + '% are in. The other ' + late + ' were a moment too late.' : 'Only ' + pc + '% got in. Add the copies earlier: each one needs time before it can help.'); if (ok) this.tick('in'); else this.hint = 'again'; this.paint();
          if (this.el.screen.querySelector('[data-b=cd]')) { q('cd').textContent = WC.fa(0); q('bar').style.transform = 'scaleX(' + (this.inn / ALL).toFixed(3) + ')'; q('in').textContent = WC.fa(nf(this.inn)) + ' از ' + WC.fa('30,000') + ' نفر ثبت کردند'; }
        }
      }

      // ======== 4. live ========
      go3() {
        this.pw = [true, true]; this.lead = 0; this.lock = 5; this.min = 0; this.real = [0, 0]; this.seen = [0, 0]; this.ev = []; this.age = 0; this.killed = false; this.ball = [50, 32]; this.goalAt = 0; this.goals = this.plan(); this.hint = null; this.syncing = 0;
        this.live.scene([
          { id: 'r', draw: () => W([[4.2, 9.6], [11.1, 0.2], [17.6, -3.6]]) }, { id: 'r2', draw: () => W([[11.1, 0.2], [14.5, 8]]) },
          { id: 'iA', draw: () => I(2.2, 7.6, 4, 4, 'Game API') }, { id: 'iS', draw: () => I(9.2, -4.2, 3.9, 8.8, 'Sync pods', 'r') }, { id: 'iL', draw: () => I(11.6, 7, 7.8, 2.8, 'Shared lock') }, { id: 'iF', draw: () => I(16.6, -4.6, 3.7, 3.7, 'Football data') },
          { id: 'api', draw: (s) => SV(2.9, 8.4, 0, 'Game API', s), info: ['The game API', 'Tells every phone the latest score it knows. It never invents one.'] },
          { id: 'a0', st: { on: true, l: true }, draw: (s) => SV(9.9, -3.5, 0, 'Pod A', { pal: s.pal || (!s.on ? 'bad' : s.l ? 'hot' : 'cream'), led: s.on ? null : '#F0666A' }), info: ['Pod A', ''] },
          { id: 'a1', st: { on: true, l: false }, draw: (s) => SV(9.9, 0.9, 0, 'Pod B', { pal: s.pal || (!s.on ? 'bad' : s.l ? 'hot' : 'cream'), led: s.on ? null : '#F0666A' }), info: ['Pod B', ''] },
          { id: 'lk', st: { h: '!holder   pod A', e: 'expires in 5 s' }, draw: (s) => BD(12, 8.3, 0, 7, 2.9, 'JOB-LOCK', [s.h, s.e]), info: ['The shared lock', 'Whoever has their name here does the job. The name fades after a few seconds unless its owner keeps renewing it, so a dead pod cannot hold it.'] },
          { id: 'fd', st: { t: '0 \u2013 0' }, draw: (s) => TW(17.7, -3.5, 0, s.t, s), info: ['The football data service', 'It belongs to someone else and it knows the true score. Ask it too often and it answers 429: come back later.'] }
        ]);
        this.live.every(2600, () => this.sync()); this.live.every(1000, () => this.beat()); this.live.after(400, () => this.sync());
      }
      plan() { const g = [[7 + Math.floor(Math.random() * 5), Math.random() < 0.6 ? 0 : 1], [26 + Math.floor(Math.random() * 8), Math.random() < 0.5 ? 0 : 1], [49 + Math.floor(Math.random() * 10), Math.random() < 0.5 ? 0 : 1]]; if (Math.random() < 0.5) g.push([74 + Math.floor(Math.random() * 10), Math.random() < 0.5 ? 0 : 1]); return g; }
      m3() { const l = this.lead; return [['True score', this.real.join(' \u2013 '), ''], ['On your phone', this.seen.join(' \u2013 '), this.real.join() !== this.seen.join() ? 'bad' : 'ok'], ['Who is asking', l < 0 ? 'nobody' : 'Pod ' + 'AB'[l], l < 0 ? 'bad' : '']]; }
      p3() {
        return WC.wrap(WC.head('مسابقات', 'جام جهانی ' + WC.fa(2026)) + '<div class="bx2" style="margin-top:4px"><div class="lv"><span>گروه A \u00b7 ' + WC.fa(21) + ' خرداد</span><em>زنده</em></div><div class="sco"><div>' + WC.flag(0, 46) + 'ژاپن</div><b data-b="s">' + WC.fa('0 - 0') + '</b><div>' + WC.flag(1, 46) + 'نروژ</div></div><div class="mn" data-b="m">' + WC.fa(1) + '\u2032</div>' +
          '<svg class="pitch" viewBox="0 0 100 64" aria-hidden="true"><rect width="100" height="64" fill="#1E6B45"/><path d="M0 0h14v64H0zM28 0h14v64H28zM56 0h14v64H56zM84 0h16v64H84z" fill="#227850"/><g fill="none" stroke="rgba(255,255,255,.55)" stroke-width=".8"><rect x="3" y="3" width="94" height="58"/><path d="M50 3v58"/><circle cx="50" cy="32" r="9"/><rect x="3" y="18" width="13" height="28"/><rect x="84" y="18" width="13" height="28"/></g><g data-b="men"></g><circle data-b="ball" r="2" fill="#FFFFFF" stroke="#15110E" stroke-width=".5" cx="50" cy="32"/></svg><div style="margin-top:10px;text-align:center;font-size:14px;color:#64748B" data-b="age">همین الان به\u200cروز شد</div></div><div class="bx2"><b style="font-size:15px">رویدادهای بازی</b><ul class="ev" data-b="ev"></ul></div>' + WC.tabs(1));
      }
      c3() { return '<div class="two">' + [0, 1].map((i) => this.btn('plug', (this.pw[i] ? 'Unplug pod ' : 'Plug in pod ') + 'AB'[i], 'alt', i)).join('') + '</div>'; }
      nodeTap(id) { if (this.mi === 3 && (id === 'a0' || id === 'a1')) { this.do_plug(id[1]); return true; } return false; }
      do_plug(v) {
        const i = Number(v); this.pw[i] = !this.pw[i]; const L = this.live; L.set('a' + i, { on: this.pw[i], l: this.pw[i] && this.lead === i }); L.shake('a' + i);
        if (!this.pw[i]) { L.note('a' + i, 'unplugged', 'bad', 1600); if (this.lead === i) { this.killed = true; this.say('Pod ' + 'AB'[i] + ' is gone, but its name is still on the lock. Wait for it to fade.'); this.log('The leader dies. Nobody asks for the score now.', 'pod-' + 'ab'[i] + ' terminated   lock ttl=' + this.lock + 's', 'bad'); this.dead = true; this.hint = null; this.tick('kill'); } else this.log('A pod that was only waiting is unplugged. Nothing happens.', 'standby terminated'); }
        else if (this.lead === i) { L.note('a' + i, 'back in time', '', 1600); this.say('Pod ' + 'AB'[i] + ' came back before the lock ran out, so it still leads. Unplug it and wait.'); this.hint = 'plug:' + i; }
        else { L.note('a' + i, 'back, waiting its turn', '', 1600); }
        this.paint();
      }
      beat() {
        const L = this.live, up = this.lead >= 0 && this.pw[this.lead]; if (up) this.lock = 5; else if (this.lead >= 0) { this.lock--; if (this.lock <= 0) { this.lead = -1; } }
        if (this.lead < 0) { const n = this.pw.indexOf(true); if (n >= 0 && this.lock <= -1) { this.lead = n; this.lock = 5; L.send('my turn', ['a' + n, 'lk'], 'hot'); L.set('a' + n, { l: true }); this.say('The lock ran out, and pod ' + 'AB'[n] + ' wrote its own name on it.'); this.log('The lock expires by itself. Pod ' + 'AB'[n] + ' takes over.', 'SET job-lock pod-' + 'ab'[n] + ' NX EX 5   \u2192 OK'); if (this.killed) this.tick('take'); this.sync(); this.paint(); } else this.lock--; }
        L.set('lk', this.lead < 0 ? { h: '`holder   nobody', e: '~expired' } : { h: (up ? '!' : '`') + 'holder   pod ' + 'AB'[this.lead], e: (up ? '' : '`') + 'expires in ' + this.lock + ' s' });
        this.age++; this.repaint(); const a = this.el.screen.querySelector('[data-b=age]'); if (a) a.textContent = this.age < 2 ? 'همین الان به\u200cروز شد' : WC.fa(this.age) + ' ثانیه پیش به\u200cروز شد';
      }
      async sync() {
        const l = this.lead, L = this.live, gm = this.game || 0; if (l < 0 || !this.pw[l]) return;
        await L.send('score?', ['a' + l, 'fd'], 'hot'); if (!this.pw[l]) return; const got = this.real.slice();
        await L.send(got.join('\u2013'), ['fd', 'a' + l], 'ok'); if (!this.pw[l]) return; await L.send(got.join('\u2013'), ['a' + l, 'api', 'phone'], 'ok'); if (gm !== (this.game || 0)) return;
        const news = got.join() !== this.seen.join(); this.age = 0; if (got[0] + got[1] < this.seen[0] + this.seen[1]) return;
        if (news) { this.seen = got; this.ev.unshift(this.lastGoal || ''); this.log('A goal travels: feed, pod, API, your phone.', 'GET /matches/m12 \u2192 ' + got.join('-')); this.say(this.killed && this.dead && l !== 0 ? 'Late, but right. Your phone caught up.' : 'Goal! And your phone knows.'); this.dead = false; L.burst('api', 'ok', 10); if (this.ev[0]) this.tick('goal'); if (!this.killed) this.hint = 'plug:' + l; this.paint(); }
        this.livePhone();
      }
      livePhone() { const q = (k) => this.el.screen.querySelector('[data-b=' + k + ']'); if (!q('s')) return; q('s').textContent = WC.fa(this.seen.join(' - ')); q('ev').innerHTML = this.ev.filter(Boolean).length ? this.ev.filter(Boolean).slice(0, 3).map((e) => '<li>' + e + '</li>').join('') : '<li style="font-weight:400;color:#64748B">هنوز گلی به ثمر نرسیده</li>'; }
      s3(dt) {
        if (this.min >= 90) { this.rest = (this.rest || 0) + dt; if (this.rest > 5000 && !this.won) { this.rest = 0; this.min = 0; this.game = (this.game || 0) + 1; this.real = [0, 0]; this.seen = [0, 0]; this.ev = []; this.goals = this.plan(); this.live.set('fd', { t: '0 \u2013 0' }); this.livePhone(); } return; }
        const was = Math.floor(this.min); this.min = Math.min(90, this.min + dt / 520); const m = Math.floor(this.min);
        if (this.goalAt > 0) this.goalAt -= dt;
        const g = this.goals[0], near = g && g[0] - this.min < 2.2, tx = near ? (g[1] ? 5 : 95) : 50 + 38 * Math.sin(this.min * 0.9) * Math.cos(this.min * 0.37), ty = near ? 32 : 32 + 24 * Math.sin(this.min * 1.31 + 1), k = 1 - Math.exp(-dt / (near ? 260 : 420)); this.ball[0] += (tx - this.ball[0]) * k; this.ball[1] += (ty - this.ball[1]) * k;
        const b = this.el.screen.querySelector('[data-b=ball]'); if (b) { b.setAttribute('cx', this.ball[0].toFixed(1)); b.setAttribute('cy', this.ball[1].toFixed(1)); const mm = this.el.screen.querySelector('[data-b=men]'); if (!mm.firstChild) mm.innerHTML = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => '<circle r="1.9" fill="' + (i % 2 ? NO : JP) + '" stroke="#0B1430" stroke-width=".5"/>').join(''); Array.from(mm.children).forEach((c, i) => { const hx = 14 + (i % 5) * 17 + (i % 2) * 6, hy = 12 + ((i * 23) % 42); c.setAttribute('cx', (hx + (this.ball[0] - hx) * 0.24 + 2 * Math.sin(this.min * 1.7 + i)).toFixed(1)); c.setAttribute('cy', (hy + (this.ball[1] - hy) * 0.24 + 2 * Math.cos(this.min * 1.3 + i)).toFixed(1)); }); }
        if (m !== was) {
          const e = this.el.screen.querySelector('[data-b=m]'); if (e) e.textContent = m >= 90 ? 'پایان بازی' : WC.fa(m) + '\u2032';
          if (g && m >= g[0]) { this.goals.shift(); this.real[g[1]]++; this.lastGoal = WC.fa(m) + '\u2032 \u00a0 گل برای ' + WC.name(g[1]); this.live.set('fd', { t: this.real.join(' \u2013 ') }); this.live.note('fd', 'goal!', 'hot', 1500); this.live.burst('fd', g[1] ? 'cream' : 'hot', 16); this.ball = [50, 32]; if (this.lead < 0 || !this.pw[this.lead]) this.say('A goal! But nobody is asking for the score right now.'); this.final = this.real.slice(); this.repaint(); }
          if (m >= 90) { this.final = this.real.slice(); if (!this.won) this.say('Full time. Another match is about to start.'); }
        }
      }

      // ======== 5. the final whistle ========
      go4() {
        if (!this.final) this.final = [2, 1]; const f = this.final, p = this.pred, ex = f[0] === p[0] && f[1] === p[1], w = Math.sign(f[0] - f[1]) === Math.sign(p[0] - p[1]);
        this.pts2 = ex ? 5 : w ? 2 : 0; this.word = ex ? 'Exact score!' : w ? 'Right winner' : 'Not this time'; this.rk = ex ? 312 : w ? 4870 : 21640; this.trips = 0; this.scored = 0; this.mode = ''; this.shownRank = false; this.hint = 'one'; const nm = ['ali', 'sara', 'reza', 'mina', 'you'];
        this.live.scene([
          { id: 'r', draw: () => W([[5.6, 8.4], [12.8, -0.8]]) }, { id: 'r2', draw: () => W([[5.6, 8.4], [15.4, 8.4]]) }, { id: 'r3', draw: () => W([[12.8, -0.8], [15.4, 8.4]]) },
          { id: 'iA', draw: () => I(3.4, 6.4, 4, 4, 'Scoring job') }, { id: 'iD', draw: () => I(8.2, -4.4, 9, 6.6, 'Database') }, { id: 'iR', draw: () => I(10.8, 6.8, 9.6, 3.6, 'Ranking, in memory') },
          { id: 'sc', draw: (s) => SV(4.1, 7.2, 0, 'Scoring', s), info: ['The scoring job', 'Safe to run twice. If someone presses the button again, totals stay the same and nobody gets a second message.'] },
          { id: 'db', draw: (s) => DB(15.2, -2.4, 0, 'DB', s), info: ['The database', 'The truth about every point. If the fast ranking is ever lost, it is rebuilt from here.'] },
          { id: 'bd', st: { a: 'trips      0', b: 'scored     0' }, draw: (s) => BD(8.6, 0.8, 0, 8, 2.9, 'PROGRESS', [s.a, s.b]), info: ['Progress', 'Every trip to the database costs time, however little it carries.'] },
          { id: 'rk', st: { o: [4, 3, 2.4, 1.8, 0.9] }, draw: (s) => join(nm.map((n, i) => B(11.3 + i * 1.75, 7.8, 0, 1.4, 1.8, s.o[i], n === 'you' ? 'hot' : 'cream', { face: s.o[i] > 1 ? n : '', top: s.o[i] > 1 ? '' : n, size: 11.5 }))), info: ['The ranking', 'Kept in order all the time. Asking for a place is a look-up, not a count of everybody above you.'] }
        ]);
      }
      m4() { return [['Players scored', nf(this.scored), this.scored >= ALL ? 'ok' : ''], ['Trips to the database', nf(this.trips), this.trips > 0 && this.mode === 'one' ? 'bad' : ''], ['Time it would take', this.mode === 'one' ? '50 min' : this.mode === 'batch' ? '6 s' : '\u2013', this.mode === 'one' ? 'bad' : this.mode ? 'ok' : '']]; }
      p4() {
        const f = this.final, me = 12 + this.pts2, F = WC.fa, L = this.shownRank ? [[1, 'علی', 48, 0], [2, 'سارا', 47, 1], null, [nf(this.rk), 'تو', me, 2], [nf(this.rk + 1), 'مینا', me - 1, 4]] : [[1, 'علی', 48, 0], [2, 'سارا', 47, 1], null, ['؟', 'تو', this.scored >= ALL ? me : 12, 2]];
        return WC.wrap(WC.head('رده\u200cبندی', 'کل کاربران: ' + F('30,412')) + '<div class="bx2" style="margin-top:4px"><div class="lv"><span>پایان بازی</span><span>پیش\u200cبینی تو: <b dir="ltr" style="color:#1D4ED8">' + F(this.pred.join(' - ')) + '</b></span></div><div class="sco"><div>' + WC.flag(0, 42) + 'ژاپن</div><b>' + F(f.join(' - ')) + '</b><div>' + WC.flag(1, 42) + 'نروژ</div></div></div><div class="lb">' + L.map((r) => r ? '<div class="' + (r[1] === 'تو' ? 'me' : '') + '"><i>' + F(r[0]) + '</i><u style="background-position:' + r[3] * 20 + '% 0"></u><span>' + r[1] + '</span>' + F(r[2]) + '</div>' : '<div class="gap">\u2022 \u2022 \u2022</div>').join('') + '</div><div style="margin:14px 16px 0">' + this.btn('rank', WC.ic('cup', 22) + 'رتبهٔ من کجاست؟', 'cta', null, ' data-en="Where am I?" aria-label="Where am I?"' + (this.scored >= ALL ? '' : ' disabled')) + '</div>' + WC.tabs(4)) + this.note2(this.msg[0] === 'ok' ? 'امتیازت حساب شد' : '', 'bottom:98px');
      }
      c4() { return this.scored >= ALL ? '' : this.btn('one', 'Score one by one', this.ticks.one ? 'alt' : 'go', null, this.busy ? ' disabled' : '') + this.btn('batch', 'Score in batches of 500', this.ticks.one ? 'go' : 'alt', null, this.busy ? ' disabled' : ''); }
      board() { this.live.set('bd', { a: (this.mode === 'one' ? '`' : '^') + 'trips  ' + nf(this.trips).padStart(8), b: 'scored ' + nf(this.scored).padStart(7) }); this.repaint(); }
      async do_one() {
        if (this.busy) return; this.busy = true; this.mode = 'one'; this.hint = null; this.trips = 0; this.scored = 0; this.say('One player, one trip. Then the next one.'); this.paint();
        for (let i = 0; i < 9; i++) { await this.live.send(i < 3 ? '1 player' : '', ['sc', 'db'], 'dark', { dur: 330, quiet: i > 2 }); this.trips++; this.scored++; this.board(); await this.live.send('', ['db', 'sc'], 'dark', { dur: 260, quiet: true, small: true }); }
        this.live.note('sc', '29,991 to go', 'bad', 3500); this.log('Nine trips for nine players. Most of the time is spent travelling.', 'UPDATE users \u2026 WHERE id = ?   \u00d7 30,000', 'bad'); this.say('At this speed it takes most of an hour. Nobody will wait that long.'); this.busy = false; this.hint = 'batch'; this.tick('one'); this.paint();
      }
      async do_batch() {
        if (this.busy) return; this.busy = true; this.mode = 'batch'; this.hint = null; this.trips = 0; this.scored = 0; this.say('Five hundred players in every trip.'); this.paint();
        for (let i = 0; i < 60; i++) { if (i % 4 === 0) this.live.send(i % 12 === 0 ? '500 players' : '', ['sc', 'db'], 'hot', { dur: 420, quiet: true }); this.trips++; this.scored += 500; this.board(); await this.live.wait(62); }
        this.log('Sixty trips for thirty thousand players.', 'bulk update, 500 rows a batch \u00d7 60'); this.live.burst('db', 'ok', 18); this.msg = [this.pts2 ? 'ok' : '', this.word + ' +' + this.pts2 + ' points']; this.tick('batch'); this.paint();
        await this.hop('new totals', ['db', 'rk'], 'ok', 'The new totals are pushed into the ranking, which keeps itself in order.', 'ZADD board \u2026');
        const up = this.pts2 === 5 ? 3.4 : this.pts2 ? 2 : 0.9; for (let k = 1; k <= 8; k++) { this.live.set('rk', { o: [4, 3, 2.4, 1.8, Math.round((0.9 + (up - 0.9) * k / 8) * 10) / 10] }); await this.live.wait(60); }
        this.busy = false; this.hint = 'rank'; this.say('Done. Ask your phone where you are.'); this.paint();
      }
      async do_rank() {
        if (this.busy) return; this.busy = true; this.hint = null; this.paint(); await this.hop('my rank?', ['phone', 'rk'], 'hot', 'Your phone asks for one place in a sorted list.', 'ZREVRANK board you'); await this.hop('#' + nf(this.rk), ['rk', 'phone'], 'ok', 'Here you are, in about a millisecond.', '\u2190 ' + nf(this.rk)); this.shownRank = true; this.busy = false; this.live.burst('rk', 'hot', 14); this.msg = ['ok', 'You are number ' + nf(this.rk)]; this.tick('rank'); this.paint();
      }

      // ======== 6. midnight ========
      go5() {
        this.clock = 0; this.tz = false; this.days = {}; this.streak = 6; this.hint = 'check'; this.tried = false;
        this.live.scene([
          { id: 'r', draw: () => W([[4.2, 9.6], [11, 6], [13, -1]]) }, { id: 'iA', draw: () => I(2.2, 7.6, 4, 4, 'Game API') }, { id: 'iC', draw: () => I(8.4, 4.6, 8.6, 5.6, 'Two clocks, one moment') }, { id: 'iD', draw: () => I(8, -4.6, 9.6, 3.4, 'Check-ins') },
          { id: 'api', draw: (s) => SV(2.9, 8.4, 0, 'Game API', s), info: ['The game API', 'Before it saves a check-in it asks a simple question: which day is it? The answer depends on who you ask.'] },
          { id: 'c0', st: { t: '20:00', d: 'Monday', on: true }, draw: (s) => BD(8.9, 5.4, 0, 6.6, 2.5, 'SERVER CLOCK, UTC', [(s.on ? '!' : '~') + s.t + '  ' + s.d]), info: ['The server\u2019s clock', 'Servers usually run on UTC, three and a half hours behind Tehran.'] },
          { id: 'c1', st: { t: '23:30', d: 'Monday', on: false }, draw: (s) => BD(9.9, 8.6, 0, 6.6, 2.5, 'PLAYER\u2019S CLOCK', [(s.on ? '!' : '~') + s.t + '  ' + s.d]), info: ['The player\u2019s clock', 'The one on the kitchen wall in Tehran. When it says midnight, a new day has begun.'] },
          { id: 'bd', st: { a: '~Sunday     \u2713', b: '' }, draw: (s) => BD(8.4, -2.8, 0, 8.6, 2.9, 'ONE CHECK-IN A DAY', [s.a, s.b]), info: ['The check-ins', 'One per player per day. The rule is fine. The word \u201cday\u201d is the problem.'] }
        ]); this.clocks();
      }
      day(tz) { return tz ? (22 * 60 + this.clock >= 1440 ? 1 : 0) : 0; }
      clocks() { const T = 22 * 60 + this.clock, n = ['Monday', 'Tuesday']; this.live.set('c0', { t: hhmm(T - 210), d: 'Monday', on: !this.tz }); this.live.set('c1', { t: hhmm(T), d: n[T >= 1440 ? 1 : 0], on: this.tz }); }
      m5() { return [['Time in Tehran', hhmm(22 * 60 + this.clock), ''], ['The game thinks it is', ['Monday', 'Tuesday'][this.day(this.tz)], !this.tz && this.clock >= 120 ? 'bad' : ''], ['Your streak', this.streak + ' days', this.streak > 6 ? 'ok' : '']]; }
      p5() {
        return WC.wrap(WC.head('جام جهانی جی\u200cاس\u200cام', 'پیش\u200cبینی جام جهانی ' + WC.fa(2026)) + '<div class="hero nv"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px"><span class="pill">مسابقهٔ بعدی</span><span style="font-size:13px;font-weight:700;opacity:.85">گروه A</span></div>' + WC.vs() + '</div><div class="rank"><div><small>رتبه کل</small><b dir="ltr">#' + WC.fa(312) + '</b></div>' + WC.ic('cup', 44, 1.7) + '</div><div class="duo"><div><small>روز متوالی</small><b>' + WC.fa(this.streak) + ' \ud83d\udd25</b><div class="dots" aria-hidden="true">' + [0, 1, 2, 3, 4, 5, 6].map((i) => '<i class="' + (i < this.streak - (this.streak > 7 ? 1 : 0) ? 'on' : '') + '"></i>').join('') + '</div>' + this.btn('check', 'ثبت امروز', 'ob dn', null, ' data-en="Check in for today" aria-label="Check in for today"' + (this.busy ? ' disabled' : '')) + '</div><div><small>مأموریت امروز</small><b>' + WC.fa('2/4') + '</b><div class="dots"><i style="background:#1D4ED8;flex:2"></i><i style="flex:2"></i></div></div></div><div class="mis"><i>' + WC.ic('spark', 22) + '</i><div><small>مأموریت بعدی</small><b>پیش\u200cبینی ' + WC.fa(3) + ' بازی امروز</b></div><em>+' + WC.fa(5) + ' امتیاز</em></div>' + WC.tabs(0)) + this.note2(this.msg[0] === 'ok' ? 'ثبت شد' : 'امروز ثبت شده', 'bottom:98px');
      }
      c5() { return '<div class="sl"><label for="ck">Time in Tehran</label><output id="ck-o">22:00</output><input id="ck" type="range" min="0" max="240" step="10" value="0" data-in="clock" aria-label="Time in Tehran"><div><span>22:00</span><span>midnight</span><span>02:00</span></div></div>' + this.sw('tz', 'Count days in Tehran time', 'Instead of the server\u2019s UTC', this.tz, 'fix'); }
      in_clock(v) { this.clock = v; this.clocks(); this.repaint(); const o = this.el.s2.querySelector('#ck-o'); if (o) o.textContent = hhmm(22 * 60 + v); const c = this.el.screen.querySelector('[data-b=clk]'); if (c) c.textContent = hhmm(22 * 60 + v); if (v >= 120 && !this.past) { this.past = true; this.say('It is Tuesday in Tehran. The server has not noticed.'); if (this.hint !== 'sw:tz') { this.hint = 'check'; this.put(this.el.screen, this.face()); const k = this.el.screen.querySelector('[data-b=clk]'); if (k) k.textContent = hhmm(22 * 60 + v); } } if (v < 120) this.past = false; }
      paint() { super.paint(); const r = this.el.s2.querySelector('#ck'); if (r && Number(r.value) !== this.clock) r.value = this.clock; if (r) this.el.s2.querySelector('#ck-o').textContent = hhmm(22 * 60 + this.clock); if (this.mi === 3) this.livePhone(); if (this.mi === 2 && this.t >= 0 && !this.over) { const q = this.el.screen.querySelector('[data-b=bar]'); if (q) q.style.transform = 'scaleX(' + (this.inn / ALL).toFixed(3) + ')'; } }
      do_sw() { this.tz = !this.tz; this.clocks(); this.live.hop(this.tz ? 'c1' : 'c0'); this.say(this.tz ? 'Now the game reads the player\u2019s clock.' : 'Back to the server\u2019s clock.'); this.log(this.tz ? 'Days are now counted where the player lives.' : 'Days are counted in UTC again.', this.tz ? 'today = now(tz="Asia/Tehran").date()' : 'today = utcnow().date()'); this.hint = 'check'; this.paint(); }
      async do_check() {
        if (this.busy) return; this.busy = true; this.hint = null; this.paint(); const L = this.live, d = this.day(this.tz), nm = ['Monday', 'Tuesday'][d], late = this.clock >= 120;
        await this.hop('check in', ['phone', 'api'], 'hot', 'You check in at ' + hhmm(22 * 60 + this.clock) + '.', 'POST /checkin'); await this.hop('which day?', ['api', this.tz ? 'c1' : 'c0', 'api'], 'hot', 'The game asks its clock what day it is. ' + nm + ', it says.', 'today \u2192 ' + nm);
        if (this.days[d]) { await this.hop('refused', ['api', 'phone'], 'bad', late ? 'Already checked in on Monday, it says. But it is Tuesday where you live.' : 'You already checked in on ' + nm + '.', '409 already checked in for ' + nm); this.msg = ['bad', 'You already checked in today.']; L.note('bd', nm + ' is taken', 'bad'); if (late && !this.tz) { this.tick('night'); this.hint = 'sw:tz'; } }
        else { await this.hop(nm, ['api', 'bd'], 'ok', nm + ' is free, so it is saved.', 'INSERT checkins (you, ' + nm + ')'); this.days[d] = 1; this.streak++; L.set('bd', d ? { a: '~Monday     \u2713', b: '^Tuesday    \u2713' } : { b: '^Monday     \u2713' }); L.burst('bd', 'ok', 14); this.msg = ['ok', this.streak + ' days in a row']; if (!d) { this.tick('eve'); this.say('Seven in a row. Now stay up past midnight.'); } if (d && this.tz) { if (!this.ticks.night) this.tick('night'); this.tick('tz'); } }
        this.busy = false; this.paint();
      }
      step(dt) { if (this.mi === 2) this.s2(dt); else if (this.mi === 3) this.s3(dt); }
    }
