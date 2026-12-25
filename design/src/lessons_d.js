
      { tr: 8, title: "Factory Method", tour: 'M', sum: "Ask for the thing you need, and let one small method decide which kind to build.",
        steps: [
          ["New, written everywhere", "Problem"],
          ["One method that builds", "Pattern"],
          ["In code", "Code",
            { c: ["class Checkout:", "    def sender(self):          # the factory method", "        return SmsSender(KEY)", "", "    def done(self, order):", "        self.sender().send(order.user, \"Paid\")", "", "class QuietCheckout(Checkout):", "    def sender(self):", "        return PushSender()"], h: [1, 8], cap: "Teaching code. done() never learns which sender it got." }],
          ["When new is enough", "Trade-off",
            { t: ["Situation", "Do this"], r: [["One kind, and it will stay one", "just create it"], ["The kind depends on who is asking", "a factory method"], ["Several parts must match", "an abstract factory"]], h: 1, cap: "Start simple. Add the factory when the second kind arrives." }]],
        scene: (k) => {
          if (k < 2) {
            const bad = k === 0 ? { fx: [['bad', 5.4, TT]] } : {}, a = St.obj(-13, -4.4, 'Checkout', 'pay', bad), b = St.obj(-17, 1.4, 'Login', 'code', bad), c = St.obj(-11, 5.6, 'Bills', 'bill', bad);
            if (k === 0) { const s = St.server(5, 0, 'The sender', 'SMS', { fx: [['hot', 3.6, TT]] }); return [link(a, s), link(b, s), link(c, s), a, b, c, s, go('new Sms()', 0.4, 1.2, [a, s]), go('new Sms()', 1.1, 1.2, [b, s]), go('new Sms()', 1.8, 1.2, [c, s]), say(s, 'now it needs a key', 3.6, TT, 'hot'), say(a, 'edit me', 5.4, TT, 'bad'), say(b, 'me too', 5.7, TT, 'bad'), say(c, 'and me', 6, TT, 'bad')]; }
            const f = St.obj(1, 0.4, 'The factory method', 'sender()', { pal: 'hot', size: 14 }), s = St.server(13, -3.6, 'One kind', 'SMS', { fx: [['ok', 3.2, 5]] }), p = St.server(15, 4, 'Another kind', 'Push', { fx: [['ok', 7, TT]] });
            return [link(a, f), link(b, f), link(c, f), link(f, s), link(f, p), a, b, c, f, s, p, go('a sender?', 0.5, 1.2, [a, f]), say(f, 'I know how to build it', 1.8, 4, 'hot'), go('', 2.2, 1, [f, s]), go('SMS', 3.3, 1, [s, f, a], 'ok'), go('a sender?', 5.2, 1, [c, f]), go('', 6.2, 0.9, [f, p]), go('push', 7.2, 0.8, [p, f, c], 'ok'), say(b, 'nothing to edit here', 5.6, TT, 'ok')];
          }
          if (k === 2) { const a = St.obj(-12, -3, 'Checkout', 'done()'), b = St.obj(-15, 4.6, 'Quiet checkout', 'done()', { pal: 'hot' }), s = St.server(6, -3.4, 'Its sender', 'SMS', { fx: [['ok', 2.6, TT]] }), p = St.server(3, 4.4, 'Its sender', 'Push', { fx: [['ok', 6.2, TT]] });
            return [link(a, s), link(b, p), a, b, s, p, go('sender()', 0.6, 1.8, [a, s]), go('Paid', 2.8, 1.4, [s, a], 'ok'), say(a, 'the usual way', 0.4, 4), go('sender()', 4.4, 1.6, [b, p]), go('Paid', 6.4, 1.4, [p, b], 'ok'), say(b, 'one method changed', 4.4, TT, 'hot')]; }
          const a = St.obj(-11, 0.6, 'Checkout', 'pay'), s = St.server(1, -3, 'The only kind', 'SMS', { fx: [['ok', 1.8, 4]] }), f = St.obj(1, 4.6, 'Factory method', 'sender()', { pal: 'hot', on: [4.6, TT], size: 14 }), p = St.server(12, 0.6, 'A second kind', 'Push', { on: [5.4, TT] });
          return [link(a, s), link(a, f), link(f, p), a, s, f, p, go('new Sms()', 0.5, 1.3, [a, s]), say(s, 'one kind: just build it', 1.8, 4.4, 'ok'), say(f, 'two kinds: now it pays', 5, TT, 'hot'), go('', 6.6, 0.9, [a, f, p])];
        } },

      { tr: 8, title: "Abstract Factory", tour: 'M', sum: "When several parts must match, choose the whole family once instead of picking the parts one by one.",
        steps: [
          ["A set that does not match", "Problem"],
          ["Choose the family once", "Pattern"],
          ["In code", "Code",
            { c: ["class TestKit:", "    def bank(self):    return FakeBank()", "    def sms(self):     return FakeSms()", "", "class LiveKit:", "    def bank(self):    return RealBank(KEY)", "    def sms(self):     return RealSms(KEY)", "", "kit = LiveKit() if LIVE else TestKit()   # one choice", "shop = Shop(kit.bank(), kit.sms())"], h: [8], cap: "Teaching code. Line 9 is the only place that knows." }],
          ["The price of a new part", "Trade-off",
            { t: ["Change", "What you touch"], r: [["A new family: training", "one new class"], ["A new part: maps", "every family"]], h: 1, cap: "Easy to add a row, hard to add a column." }]],
        scene: (k) => {
          const bank = (u, v, n, o) => St.server(u, v, n, 'Bank', o), sms = (u, v, n, o) => St.server(u, v, n, 'SMS', o);
          if (k === 0) { const t = St.obj(-13, 1, 'A test order', 'TEST', { pal: 'dark' }), b = bank(2, -3.6, 'The real bank', { fx: [['bad', 3.6, TT]] }), s = sms(4, 4.2, 'A pretend SMS', { fx: [['ok', 1.9, 3.4]] }), p = St.phone(16, 1.6, 'm-home', 'Your card', [[0, '50,000'], [4.8, '`30,000']], { icon: [[0, 'ok'], [4.8, 'bad']], label: 'A real customer' });
            return [link(t, b), link(t, s), link(b, p), t, b, s, p, go('hello', 0.5, 1.3, [t, s]), say(s, 'pretend: nothing is sent', 1.9, 3.8, 'ok'), go('pay 20,000', 2.2, 1.3, [t, b]), say(b, 'this one is real', 3.6, TT, 'bad'), go('20,000', 3.8, 1, [b, p], 'bad'), say(p, 'charged by a test', 5, TT, 'bad')]; }
          if (k === 1 || k === 2) { const c = k === 1 ? St.obj(-14, 0.6, 'At start-up', 'LIVE?', { pal: 'dark' }) : St.obj(-14, 0.6, 'The shop', 'Shop', { fx: [['hot', 6.4, TT]] }), t = St.obj(-2, -4, 'Test kit', 'TEST', { pal: 'cream', fx: [['hot', 1.7, 4.2]] }), l = St.obj(-1, 5, 'Live kit', 'LIVE', { pal: 'cream', fx: [['hot', k === 1 ? 5 : 1.6, TT]] });
            const tb = bank(9, -6, 'Pretend bank', { fx: [['ok', 2.8, 4.4]] }), ts = sms(17.5, -2.6, 'Pretend SMS', { fx: [['ok', 3, 4.4]] }), lb = bank(9, 3.4, 'Real bank', { fx: [['ok', k === 1 ? 6.2 : 3, TT]] }), ls = sms(17.5, 6.8, 'Real SMS', { fx: [['ok', k === 1 ? 6.4 : 5.2, TT]] });
            const base = [link(c, t), link(c, l), link(t, tb), link(t, ts), link(l, lb), link(l, ls), c, t, l, tb, ts, lb, ls];
            if (k === 1) return base.concat([go('testing', 0.5, 1.1, [c, t]), go('', 1.8, 1, [t, tb]), go('', 2, 1, [t, ts]), say(t, 'everything pretend', 2.6, 4.6, 'ok'), go('live', 4, 1, [c, l]), go('', 5.2, 1, [l, lb]), go('', 5.4, 1, [l, ls]), say(l, 'everything real', 6.2, TT, 'ok')]);
            return base.concat([go('kit?', 0.5, 1, [c, l]), go('bank()', 1.8, 1, [l, lb]), go('', 3.2, 0.9, [lb, l, c], 'ok'), go('sms()', 4, 1, [l, ls]), go('', 5.3, 0.6, [ls, l, c], 'ok'), say(c, 'a matching set', 6.6, TT, 'hot')]);
          }
          const r = (u, v, n, t0, col) => St.obj(u, v, n, col, { pal: 'cream', on: t0 ? [t0, TT] : null, fx: t0 ? [['hot', t0, TT]] : [] });
          const rows = [['Test', -5.4, 0], ['Live', 0, 0], ['Training', 5.4, 1.4]], o = [];
          rows.forEach(([n, v, t0]) => { o.push(r(-9 + v * 0.9, v, n + ' kit', t0, 'bank'), r(0 + v * 0.9, v, n + ' kit', t0 ? t0 + 0.3 : 0, 'SMS'), r(9 + v * 0.9, v, n + ' kit', 5 + (v + 5.4) * 0.12, 'maps')); });
          return o.concat([say([gv(-14, 5.4)[0], gv(-14, 5.4)[1], 1.6], 'a new family: one new class', 1.6, 4.4, 'ok'), say([gv(4.2, -5.4)[0], gv(4.2, -5.4)[1], 2.4], 'a new part: every family changes', 5.2, TT, 'bad')]);
        } },

      { tr: 8, title: "Builder", tour: 'M', sum: "Put a complicated thing together one named step at a time, check it once, and only then let it exist.",
        steps: [
          ["Which None is which?", "Problem",
            { c: ["order = Order(5, 30, None, None, True, 20000,", "              None, False, \"\u2026\")"], h: [0], cap: "Teaching code. Swap two values, and nobody notices until a customer does." }],
          ["One named step at a time", "Pattern"],
          ["Check once, at the end", "Code",
            { c: ["order = (OrderBuilder()", "         .size(gb=5)", "         .days(30)", "         .gift(to=\"0912\u2026\")", "         .build())        # checked here", "", "def build(self):", "    if self.is_gift and not self.to:", "        raise Error(\"a gift needs a number\")", "    return Order(self)"], h: [4, 7], cap: "Teaching code. A half-made order can never leave build()." }],
          ["When you do not need one", "Trade-off",
            { t: ["Situation", "Do this"], r: [["Three fields, all required", "a plain constructor"], ["Many fields, your language names them", "named arguments"], ["Many steps, with rules between them", "a builder"]], h: 2, cap: "Python and Kotlin name their arguments, so many builders are not needed there." }]],
        scene: (k) => {
          if (k === 0) { const b = St.board(-8, 1, 'One long call', 'ORDER( ... )', [[[0, 'size      5'], [4.2, '`size      30']], [[0, 'days      30'], [4.2, '`days      5']], 'to        None', 'note      None', 'gift      True'], 7.4, 4.7), p = St.phone(10, 1.6, [[0, 'm-buy'], [5.6, 'm-done']], 'You asked for', [[0, '5 GB'], [5.8, '`30 GB']], { icon: [[0, 'ring'], [5.8, 'bad']] });
            return [link(b, p), b, p, say(b, 'nine values, no names', 0.5, 3.8), say(b, 'two of them swapped', 4.2, TT, 'bad'), go('order', 4.6, 1.2, [b, p], 'bad')]; }
          if (k === 1 || k === 2) { const rows = [[[k === 1 ? 1 : 0.8, '!size    5 GB']], [[k === 1 ? 2.6 : 1.6, '!days    30']], [[k === 1 ? 4.2 : 2.4, '!gift    yes']]].concat(k === 2 ? [[[0, ''], [3.4, '`to      missing'], [6, '^to      0912...']]] : []);
            const b = St.desk(-2, 1.4, 'The builder', 'Builder', 'SO FAR', rows, { h: k === 2 ? 4.1 : 3.4, fx: k === 2 ? [['bad', 3.4, 5.6], ['ok', 6.6, TT]] : [['ok', 6, TT]] }), a = St.obj(-16, 1, 'You', 'you', { pal: 'dark' }), o = St.obj(13, -0.6, 'The order', 'ORDER', { pal: 'hot', on: [k === 1 ? 7 : 7.4, TT], size: 14 });
            if (k === 1) return [link(a, b), link(b, o), a, b, o, go('size 5', 0.2, 0.8, [a, b]), go('days 30', 1.8, 0.8, [a, b]), go('gift', 3.4, 0.8, [a, b]), go('build', 5, 0.9, [a, b]), go('', 6.1, 0.9, [b, o], 'ok'), say(o, 'finished, all at once', 7, TT, 'ok')];
            return [link(a, b), link(b, o), a, b, o, go('build', 2.5, 0.9, [a, b]), say(b, 'a gift for whom?', 3.4, 5.6, 'bad'), go('to 0912', 5, 0.9, [a, b]), go('', 6.5, 0.9, [b, o], 'ok'), say(o, 'only now does it exist', 7.4, TT, 'ok')]; }
          const a = St.obj(-12, -1, 'Three fields', 'point', { fx: [['ok', 0.8, TT]] }), b = St.obj(0, 1, 'Many fields', 'profile', { fx: [['ok', 3.2, TT]] }), c = St.obj(12, 3, 'Steps with rules', 'order', { fx: [['hot', 6, TT]] });
          return [a, b, c, say(a, 'a plain constructor', 0.8, TT), say(b, 'named arguments', 3.2, TT), say(c, 'a builder', 6, TT, 'hot')];
        } },

      { tr: 8, title: "Singleton", tour: 'W', sum: "Make sure there is exactly one of something. Then learn why \u201cexactly one\u201d is smaller than it sounds.",
        steps: [
          ["Everyone brings their own", "Problem"],
          ["The shared one", "Pattern",
            { c: ["_pool = None", "", "def pool():", "    global _pool", "    if _pool is None:            # only the first time", "        _pool = Pool(size=10)", "    return _pool"], h: [4, 5], cap: "Teaching code. With several threads, the check needs a lock too." }],
          ["One per copy, not one per platform", "Trade-off",
            { t: ["You want one", "Use"], r: [["inside one program", "a singleton"], ["across every running copy", "a shared lock"], ["for each request", "neither: pass it along"]], h: 1, cap: "Lesson 8 shows the shared lock." }],
          ["The hidden guest", "Practice",
            { c: ["# hidden: who else touches it?", "def buy(order):", "    pool().save(order)", "", "# open: everyone can see what it needs", "def buy(order, db):", "    db.save(order)"], h: [5], cap: "Teaching code. A test can hand buy() a database of its own." }]],
        scene: (k) => {
          if (k < 2) {
            const N = [['Orders', -13, -5], ['Bills', -17, 0], ['Users', -14, 5.4]], parts4 = N.map(([n, u, v]) => St.obj(u, v, n, n.toLowerCase())), d = St.db(12, 0.4, 'Database', 'DB', { fx: k ? [] : [['bad', 5, TT]] });
            if (k === 0) return [parts4.map((p) => link(p, d)), parts4, d, parts4.map((p, i) => [go('connect', 0.4 + i * 0.6, 1.5, [p, d]), go('', 1.2 + i * 0.6, 1.5, [p, d]), go('', 2 + i * 0.6, 1.5, [p, d]), go('', 2.8 + i * 0.6, 1.5, [p, d])]), say(d, 'too many connections', 5, TT, 'bad'), say(parts4[0], 'each opens its own', 0.6, 4.4)];
            const s = St.obj(0, 0.2, 'The only pool', 'POOL', { pal: 'hot', on: [1.5, TT], size: 14, fx: [] });
            return [parts4.map((p) => link(p, s)), link(s, d), parts4, s, d, go('pool()', 0.4, 1.1, [parts4[0], s]), say(s, 'first call: build it', 1.6, 3.4, 'hot'), go('pool()', 3.4, 1, [parts4[1], s]), go('pool()', 4.2, 1, [parts4[2], s]), say(s, 'after that: the same one', 4.4, TT, 'ok'), go('', 5.4, 1.1, [s, d], 'ok'), go('', 6.6, 1.1, [s, d], 'ok')];
          }
          if (k === 2) { const c = [[-13, -1.6], [-1, 0.6], [11, 2.8]].map(([u, v], i) => { const [x, y] = gv(u, v), pl = I(x - 3.8, y - 2.4, 7.6, 4.8, 'Copy ' + (i + 1)), sv = SV(x - 3.2, y - 1.6, 0, 'API'), po = B(x + 0.5, y - 1.2, 0, 2.4, 2.4, 1.7, 'hot', { face: 'POOL', size: 12, on: [0.8 + i * 1.2, TT] }); return grp([pl, sv, po], po.a, { g: pl.a }); });
            return [link(c[0], c[1], c[2]), c, c.map((p, i) => say(p, ['one', 'another one', 'and another'][i], 0.9 + i * 1.2, 5.2, i ? 'bad' : null)), say(c[1], '\u201cexactly one\u201d, three times', 5.4, TT, 'bad')]; }
          const t1 = St.obj(-13, -4, 'Test A', 'test A', { fx: [['ok', 2.4, 4.4]] }), t2 = St.obj(-13, 4.6, 'Test B', 'test B', { fx: [['bad', 3.4, 5.6], ['ok', 7.4, TT]] }), g = St.obj(0, 0.2, 'The shared one', 'POOL', { pal: 'hot', size: 14, fx: [['off', 5.8, TT]] }), a = St.db(13, -4, 'A\u2019s own', 'DB', { on: [5.8, TT] }), b = St.db(13, 4.6, 'B\u2019s own', 'DB', { on: [5.8, TT] });
          return [link(t1, g), link(t2, g), link(t1, a), link(t2, b), t1, t2, g, a, b, go('order 7', 0.5, 1, [t1, g]), go('order 7?!', 2.2, 1, [g, t2], 'bad'), say(t2, 'who put this here?', 3.4, 5.6, 'bad'), go('', 6, 1.2, [t1, a], 'ok'), go('', 6.2, 1.2, [t2, b], 'ok'), say(g, 'hand it over instead', 6, TT)];
        } },

      { tr: 9, title: "Adapter", tour: 'G', sum: "Two good parts that do not fit together, and the small translator that lets them work without changing either one.",
        steps: [
          ["Two plugs that do not fit", "Problem"],
          ["A small translator", "Pattern"],
          ["Swap the partner", "Code",
            { c: ["class BankA:                       # what the shop expects", "    def pay(self, toman): \u2026", "", "class NewBankAdapter:              # speaks both", "    def __init__(self, bank): self.bank = bank", "    def pay(self, toman):", "        r = self.bank.transfer({\"amt\": toman * 10})", "        return r[\"code\"] == \"00\""], h: [6, 7], cap: "Teaching code. Toman to rial, and \u201c00\u201d to true: that is the whole job." }],
          ["Keep it thin", "Trade-off",
            { t: ["Belongs in the adapter", "Does not"], r: [["names and units", "discounts"], ["error codes", "who may buy"], ["dates and formats", "saving the order"]], cap: "An adapter that makes decisions is a second shop in disguise." }]],
        scene: (k) => {
          const s = St.desk(-13, 0.6, 'The shop', 'Shop', 'I SPEAK', ['pay(20,000)', 'in toman', 'true or false'], { h: 3.4 }), b = St.desk(12, k === 2 ? -4 : 0.6, 'The new bank', 'Bank', 'I SPEAK', ['transfer { amt }', 'in rial', 'code "00"'], { h: 3.4, fx: k === 0 ? [['bad', 2.4, TT]] : [['ok', k === 1 ? 4.4 : 3, k === 1 ? TT : 4.6]] });
          if (k === 0) return [link(s, b), s, b, go('pay(20,000)', 0.6, 1.8, [s, b]), say(b, 'pay? amount in what?', 2.4, 5, 'bad'), go('error 41', 3.2, 1.6, [b, s], 'bad'), say(s, 'what is error 41?', 4.8, TT, 'bad'), say(b, 'neither one is wrong', 5.6, TT)];
          const a = St.obj(-0.5, k === 2 ? -1.6 : 0.6, k === 1 ? 'The adapter' : 'Adapter one', '\u21c4', { pal: 'hot', size: 26 });
          if (k === 1) return [link(s, a, b), s, a, b, go('pay(20,000)', 0.5, 1.2, [s, a]), say(a, '20,000 toman = 200,000 rial', 1.7, 4.2, 'hot'), go('amt 200000', 2.8, 1.4, [a, b]), go('"00"', 4.6, 1.2, [b, a], 'ok'), say(a, '"00" means true', 5.8, 7.4, 'hot'), go('true', 6.4, 1.2, [a, s], 'ok'), say(s, 'nothing changed here', 7.6, TT, 'ok')];
          if (k === 2) { const a2 = St.obj(0.5, 5.4, 'Adapter two', '\u21c4', { pal: 'hot', size: 26, on: [4.8, TT] }), w = St.tower(14, 6, 'A second bank', { fx: [['ok', 7.4, TT]] });
            return [link(s, a, b), link(s, a2, w), s, a, b, a2, w, go('pay', 0.5, 1.2, [s, a, b]), go('true', 3.1, 0.8, [b, a, s], 'ok'), say(a2, 'a new adapter, nothing else', 4.8, TT, 'hot'), go('pay', 5.4, 1, [s, a2, w]), say(s, 'the same call', 5.4, TT, 'ok')]; }
          const x = St.obj(12, -4, 'Stays out', 'discount', { pal: 'dark', fx: [['bad', 5.2, TT]] }), y = St.obj(13, 4.4, 'Stays out', 'who?', { pal: 'dark', fx: [['bad', 5.8, TT]] });
          return [link(s, a), s, a, x, y, say(a, 'names, units, error codes', 0.6, 4, 'ok'), TK('10% off', [[4.2, x.a], [5.2, [gv(3.6, -0.6)[0], gv(3.6, -0.6)[1], 4]], [6.2, x.a]], 'bad'), TK('is adult?', [[5, y.a], [6, [gv(4, 2.4)[0], gv(4, 2.4)[1], 4]], [7, y.a]], 'bad'), say(a, 'no decisions in here', 5, TT, 'hot')];
        } },

      { tr: 9, title: "Facade", tour: 'M', sum: "One simple door in front of a busy room, so the people outside do not need to know who does what inside.",
        steps: [
          ["Five calls to buy one thing", "Problem"],
          ["One front desk", "Pattern"],
          ["The inside may change", "Code",
            { c: ["class Purchases:                 # the facade", "    def buy(self, user, package):", "        self.wallet.take(user, package.price)", "        self.offers.reserve(package)", "        self.partner.activate(user, package)", "        self.sms.send(user, \"Done\")", "        self.audit.write(user, package)", "", "purchases.buy(you, five_gb)      # all a screen needs"], h: [1, 8], cap: "Teaching code. Swap the SMS provider, and line 9 stays the same." }],
          ["A desk, not a boss", "Trade-off"]],
        scene: (k) => {
          const N = [['Wallet', 3, -5.6], ['Offers', 11, -3], ['Partner', 17, 1.4], ['SMS', 11, 5.2], ['Audit', 3.5, 7.4]], in5 = (fxs) => N.map(([n, u, v], i) => St.obj(u, v, n, n.toLowerCase(), fxs ? fxs(i) : {}));
          if (k === 0) { const p = St.phone(-13, 2.4, 'm-wait', '5 GB', 'Buying\u2026', { icon: 'wait', label: 'The app' }), r = in5((i) => (i === 3 ? { fx: [['bad', 5.6, TT]] } : {})); return [r.map((x) => link(p, x)), p, r, r.map((x, i) => go(['1 take', '2 reserve', '3 activate', '4 send', '5 write'][i], 0.4 + i * 0.95, 1.3, [p, x])), say(p, 'the app knows everyone', 0.6, 5.2), say(r[3], 'renamed yesterday', 5.6, TT, 'bad'), say(p, 'so the app breaks', 6.2, TT, 'bad')]; }
          if (k === 3) { const f = St.obj(-7, 0.6, 'The front desk', 'buy()', { pal: 'hot', size: 14 }), r = in5(), t = St.obj(-16, -4, 'A screen', 'screen'), e = St.obj(-13, 6.6, 'A monthly report', 'report');
            return [link(t, f), r.map((x) => link(f, x)), link(e, r[4]), t, e, f, r, go('buy', 0.5, 1, [t, f]), go('', 1.6, 0.9, [f, r[1]]), say(f, 'it passes work on', 1.6, 4, 'ok'), go('', 4.4, 1.4, [e, r[4]], 'ok'), say(e, 'may go straight in', 4.4, TT, 'ok'), say(f, 'it holds no rules of its own', 6.4, TT, 'hot')]; }
          const p = St.phone(-17, 3, k === 1 ? [[0, 'm-wait'], [7.8, 'm-done']] : 'm-done', '5 GB', k === 1 ? [[0, 'Buying\u2026'], [7.8, '^Done']] : '^Done', { icon: k === 1 ? [[0, 'wait'], [7.8, 'ok']] : 'ok', label: 'The app' }), f = St.obj(-6.5, 0.6, 'The front desk', 'buy()', { pal: 'hot', size: 14 }), r = in5((i) => (k === 1 ? { fx: [['ok', 2.6 + i * 0.75, TT]] } : i === 3 ? { fx: [['off', 1, 3], ['hot', 3, TT]] } : {}));
          const base = [link(p, f), r.map((x) => link(f, x)), p, f, r];
          if (k === 1) return base.concat([go('buy 5 GB', 0.4, 1.1, [p, f]), r.map((x, i) => go('', 1.7 + i * 0.75, 0.9, [f, x])), say(f, 'I know who to ask', 1.6, 5.6, 'hot'), go('done', 6.7, 1.1, [f, p], 'ok')]);
          return base.concat([say(r[3], 'a new SMS provider', 1, 4.4, 'hot'), go('buy 5 GB', 4, 1, [p, f]), go('', 5.1, 1, [f, r[3]], 'ok'), say(p, 'never noticed', 5.6, TT, 'ok')]);
        } },

      { tr: 9, title: "Decorator", tour: 'M', sum: "Add behaviour by wrapping, one thin layer at a time, instead of writing a new class for every mix.",
        steps: [
          ["A class for every mix", "Problem",
            { t: ["Extras", "Classes you would write"], r: [["none", "1"], ["log", "2"], ["log, retry", "4"], ["log, retry, limit", "8"]], h: 3, cap: "Each extra doubles the list. Layers grow by one." }],
          ["Wrap it in layers", "Pattern"],
          ["In code", "Code",
            { c: ["class Retry:", "    def __init__(self, inner): self.inner = inner", "    def send(self, to, text):", "        for _ in range(3):", "            if self.inner.send(to, text): return True", "        return False", "", "sender = Log(Retry(Sms()))", "sender.send(\"0912\u2026\", \"Done\")"], h: [4, 7], cap: "Teaching code. Every layer has the same send(), so nobody outside can tell." }],
          ["The order is a decision", "Trade-off"]],
        scene: (k) => {
          if (k === 0) { const o = [], N = ['Sms', 'LogSms', 'RetrySms', 'LimitSms', 'LogRetry', 'LogLimit', 'RetryLimit', 'All three']; N.forEach((n, i) => { const u = -14 + (i % 4) * 9.3, v = -2.6 + Math.floor(i / 4) * 6.4 + (i % 4) * 0.5; o.push(St.obj(u, v, n, String(i + 1), { size: 18, pal: i ? 'hot' : 'cream', on: i ? [0.6 + (i < 2 ? 0 : i < 4 ? 1.6 : 3.2) + (i % 4) * 0.18, TT] : null })); }); return o.concat([say(o[1], 'with a log', 0.9, 2.6), say(o[2], 'with retries', 2.6, 4.4), say(o[7], 'eight classes for three extras', 5, TT, 'bad')]); }
          // the sender with see-through layers around it, drawn as gates in a row
          const L = k === 3 ? ['Retry', 'Log'] : ['Log', 'Retry'], c = St.obj(-16, 1, 'The shop', 'shop'), g = [St.gate(-6, 1, 'Layer one', { face: L[0].toUpperCase(), fx: [['hot', 1.4, 3]] }), St.gate(3.5, 1, 'Layer two', { face: L[1].toUpperCase(), fx: [['hot', 2.5, 5.4]] })], s = St.server(14, 1, 'The core', 'SMS', { fx: k === 1 || k === 2 ? [['ok', k === 1 ? 4.4 : 6.6, TT]] : [['ok', 6.8, TT]] });
          const base = [link(c, g[0], g[1], s), c, g, s];
          if (k === 1) return base.concat([go('send', 0.4, 1.2, [c, g[0], g[1], s]), say(g[0], 'write it down', 1.6, 3.6), say(g[1], 'try up to three times', 2.8, 5.4), go('sent', 5, 1.1, [s, g[1], g[0], c], 'ok'), say(c, 'it only sees send()', 6, TT, 'ok')]);
          if (k === 2) return base.concat([go('send', 0.3, 0.9, [c, g[0], g[1], s]), say(s, 'no answer', 3, 4.4, 'bad'), go('', 3.4, 0.9, [s, g[1]], 'bad'), go('again', 4.4, 1, [g[1], s]), say(g[1], 'try 2', 4.4, 6.2, 'hot'), go('sent', 6.6, 0.7, [s, g[1], g[0], c], 'ok'), say(g[0], 'one line in the log', 7, TT, 'ok')]);
          const lg = St.board(3.5, 7.6, 'The log', 'LOG', [[[2.4, 'try 1  failed']], [[4.4, 'try 2  failed']], [[6.6, 'try 3  sent']]], 6.8, 3.4);
          return [link(c, g[0], g[1], s), c, g, s, lg, go('send', 0.3, 0.8, [c, g[0], g[1], s]), go('', 2.9, 0.6, [s, g[1], g[0]], 'bad'), go('again', 3.4, 0.6, [g[0], g[1], s]), go('', 4.8, 0.5, [s, g[1], g[0]], 'bad'), go('again', 5.6, 0.6, [g[0], g[1], s]), say(g[0], 'now retry is outside', 0.5, 4), say(g[1], 'so the log sees every try', 4.6, TT, 'hot')];
        } },

      { tr: 9, title: "Proxy", tour: 'W', sum: "A stand-in with the same face as the real thing, which decides when, and whether, the real thing is used.",
        steps: [
          ["Paying before you look", "Problem"],
          ["A stand-in at the door", "Pattern"],
          ["Three reasons to stand in", "Code",
            { c: ["class LazyReport:                  # same methods as Report", "    def __init__(self, id): self.id, self.real = id, None", "    def rows(self):", "        if self.real is None:", "            self.real = Report(self.id)   # slow, once", "        return self.real.rows()"], h: [3, 4], cap: "Teaching code. The slow part moves to the moment somebody asks." }],
          ["Proxy or decorator?", "Trade-off",
            { t: ["", "Decorator", "Proxy"], r: [["Looks like the inner one", "yes", "yes"], ["Purpose", "add something", "control access"], ["The inner one", "handed to it", "often created by it"]], h: 1, cap: "The same drawing, two different intentions." }]],
        scene: (k) => {
          const you = St.obj(-15, 1, 'The page', 'page');
          if (k === 0) { const R = [[-3, -5], [4, -0.6], [11, 3.8]].map(([u, v], i) => St.db(u, v, 'Report ' + (i + 1), 'DB', { fx: [['bad', 0.9 + i * 0.5, TT]] })); return [R.map((r) => link(you, r)), you, R, R.map((r, i) => go('load all', 0.3 + i * 0.5, 1.2, [you, r])), R.map((r, i) => say(r, '9,000 rows', 1.5 + i * 0.5, 5)), say(you, 'opened none of them', 5.2, TT, 'bad')]; }
          if (k === 1) { const p = St.obj(-2, 1, 'The stand-in', 'report', { pal: 'hot' }), r = St.db(12, 1, 'The real report', 'DB', { on: [5, TT], fx: [['ok', 5, TT]] }); return [link(you, p, r), you, p, r, go('title?', 0.4, 1.1, [you, p]), go('"March"', 1.8, 1.1, [p, you], 'ok'), say(p, 'I can answer that myself', 1.4, 3.4, 'ok'), go('rows?', 3.4, 1, [you, p]), go('load', 4.4, 0.9, [p, r]), say(r, 'only now, only once', 5.3, TT, 'hot'), go('rows', 5.8, 1, [r, p, you], 'ok')]; }
          if (k === 2) { const N = [['Later', 'lazy', -5.4], ['Not you', 'guard', 0.6], ['Far away', 'remote', 6.6]], P3 = N.map(([l, f, v]) => St.obj(-2 + v * 0.3, v, l, f, { pal: 'hot' })), R = [St.db(12, -5.4, 'Slow to load', 'DB', { fx: [['ok', 2.2, 3.4]] }), St.obj(13, 0.6, 'Admin only', 'prices', { pal: 'dark' }), St.tower(14, 6.6, 'Another city', { fx: [['ok', 7.2, TT]] })];
            return [P3.map((p, i) => [link(you, p), link(p, R[i])]), you, P3, R, go('', 0.4, 0.9, [you, P3[0], R[0]]), say(P3[0], 'waits until it must', 0.8, 3), go('', 3, 1, [you, P3[1]]), go('no', 4.2, 1, [P3[1], you], 'bad'), say(P3[1], 'checks who is asking', 3.6, 5.6, 'bad'), go('', 5.6, 0.9, [you, P3[2], R[2]]), say(P3[2], 'hides the network', 6, TT, 'hot')]; }
          const d = St.gate(0, -3.6, 'Decorator', { face: 'ADDS', fx: [['ok', 1.3, 4]] }), p = St.gate(0, 5, 'Proxy', { face: 'DECIDES', fx: [['hot', 4.6, TT]] }), r1 = St.server(13, -3.6, 'The real one', 'Real', { fx: [['ok', 2.3, 4]] }), r2 = St.server(13, 5, 'The real one', 'Real');
          return [link(you, d, r1), link(you, p, r2), you, d, p, r1, r2, go('', 0.4, 1, [you, d, r1]), say(d, 'always passes it on, plus a log', 1.3, 4, 'ok'), go('', 3.8, 0.9, [you, p]), say(p, 'may answer without it', 4.7, TT, 'hot'), go('', 5.4, 1, [p, you], 'ok')];
        } },
