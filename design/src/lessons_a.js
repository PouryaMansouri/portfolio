    // ---------- shared pieces ----------
    const run = (label, t0, dt, list, pal, o) => TK(label, list.map((p, i) => [t0 + i * dt, p]), pal, o);
    const GW = (x, y, o) => {
      const r = [B(x, y, 0, 0.7, 1.3, 2.9, 'cream'), B(x + 2.3, y, 0, 0.7, 1.3, 2.9, 'cream'), B(x, y, 2.9, 3, 1.3, 0.8, 'cream', Object.assign({ face: 'GATEWAY', size: 10.5, d: x + y + 4 }, o || {}))];
      r.a = [x + 1.5, y + 0.65, 3.7]; return r;
    };
    const tray = (x, y, w) => B(x, y, 0, w, 1.8, 0.3, 'dark', { L: 0.5 });
    const job = (x, y, t0, t1, pal) => B(x, y, 0.3, 0.8, 0.8, 0.6, pal || 'hot', { on: [t0, t1] });
    const up = (p, dz) => [p[0], p[1], p[2] + (dz || 0)];

    // lesson: { tr: track, title, sum, tour, steps: [[title, tag, body, insight, extra]], scene: (step) => items }
    this.LESSONS = [
      { tr: 0, title: "What is a platform?", tour: 'M', sum: "The app on your phone is a window. Behind it, many small programs answer each tap together.",
        steps: [
          ["Meet the platform", "Concept",
            { c: ["GET /balance            \u2192 gateway", "  gateway   \u2192 billing service", "  billing   \u2192 database", "\u2190 200  { \"data_left\": \"12.4 GB\" }"], h: [3], cap: "One tap, four hops, one answer." }],
          ["The front door", "How it works",
            { c: ["GET /balance", "Authorization: Bearer eyJhbGciOi\u2026", "", "\u2190 200 OK          (token is valid)", "\u2190 401 Unauthorized (no token)"], h: [1, 4], cap: "The gateway answers 401 itself. No service did any work." }],
          ["Services with one job", "Concept",
            { t: ["Service", "Owns", "If it stops"], r: [["Billing", "money", "bills wait"], ["Packages", "offers", "shop waits"], ["Usage", "counters", "charts wait"]], cap: "One job each, so one failure each." }],
          ["Where the truth lives", "How it works",
            { c: ["value = cache.get(\"balance:you\")", "if value is None:              # miss", "    value = db.read_balance(you)", "    cache.set(\"balance:you\", value, ttl=60)", "return value"], h: [1, 3], cap: "Teaching code: read the cache first, fall back to the database." }]],
        scene: (k) => {
          const iP = I(0, 10.3, 5, 3.8, 'Your phone'), iG = I(0.3, 4.6, 4.2, 3.6, 'Front door'), iS = I(0.2, -2.2, 10.6, 4.2, 'Services'), iD = I(8.4, 6.4, 6.5, 4.6, 'Data');
          const ph = PH(0.2, 12, 0, k === 0 ? [[0, 'm-load'], [7.8, 'm-home']] : 'm-home', 'Data left', k === 0 ? [[0, '~loading\u2026'], [7.8, '12.4 GB']] : '12.4 GB', k === 0 ? { icon: [[0, 'wait'], [7.8, 'ring']], tap: [0.4, 0.5, 0.62] } : k === 1 ? { tap: [[0.4, 0.5, 0.62], [3.8, 0.5, 0.62]] } : null);
          const gw = GW(0.9, 5.8, k === 1 ? { fx: [['hot', 1.7, 3.2], ['bad', 5.1, 6.4]] } : null);
          const bill = SV(0.8, -1.2, 0, 'Billing', k === 2 ? { fx: [['bad', 3.2, TT]], led: '#F0666A' } : null), pack = SV(4.1, -1.2, 0, 'Packages'), use = SV(7.4, -1.2, 0, 'Usage');
          const db = DB(10.2, 8.6, 0, 'DB'), ca = CH(12.1, 7, 0, 'CACHE', k === 3 ? { fx: [['hot', 7, TT]] } : null);
          const base = [W([iP.a, iG.a, iS.a]), W([iS.a, iD.a]), iP, iG, iS, iD, ph, gw, bill, pack, use, db, ca];
          if (k === 0) return base.concat([run('GET /balance', 0.5, 1.1, [ph.a, gw.a, bill.a, db.a]), run('12.4 GB', 4.5, 1.1, [db.a, bill.a, gw.a, ph.a], 'ok'), NT(pack.a, 'about 30 small programs', 2.6, 6.4)]);
          if (k === 1) return base.concat([run('GET /balance', 0.5, 1.2, [ph.a, gw.a, bill.a]), NT(gw.a, 'token is valid', 1.7, 3.4, 'ok'), run('no token', 3.9, 1.2, [ph.a, gw.a], 'dark'), run('401', 5.4, 1.2, [gw.a, ph.a], 'bad'), NT(gw.a, 'stopped at the door', 5.1, TT, 'bad')]);
          if (k === 2) return base.concat([run('GET /packages', 0.5, 1.1, [gw.a, pack.a]), run('200', 2, 1.1, [pack.a, gw.a], 'ok'), run('GET /bill', 3.4, 1.1, [gw.a, bill.a]), run('503', 4.8, 1.1, [bill.a, gw.a], 'bad'), NT(bill.a, 'billing is down', 3.2, TT, 'bad'), run('GET /packages', 5.6, 1.1, [gw.a, pack.a]), run('200', 7, 1.1, [pack.a, gw.a], 'ok'), NT(up(use.a, 1.4), 'the others keep answering', 6.2, TT, 'ok')]);
          return base.concat([run('balance?', 0.4, 1, [bill.a, ca.a]), run('miss', 1.7, 0.9, [ca.a, bill.a], 'dark'), run('SELECT', 2.9, 1.1, [bill.a, db.a]), run('12.4 GB', 4.3, 1.1, [db.a, bill.a], 'ok'), run('SET', 5.8, 1.1, [bill.a, ca.a]), NT(ca.a, 'kept close for next time', 7, TT, 'hot')]);
        } },

      { tr: 0, title: "The life of one tap", tour: 'M', sum: "Follow a single \u201cbuy package\u201d from your thumb to the database and back, and see which work you wait for.",
        steps: [
          ["A tap becomes a request", "Concept",
            { c: ["POST /purchases", "Authorization: Bearer eyJhbGciOi\u2026", "Idempotency-Key: 7f3a-91c2", "", "{ \"package\": \"5GB-30d\" }"], h: [2], cap: "The key on line 3 is what makes a resend safe." }],
          ["Checked at the door", "How it works"],
          ["Work that answers now", "How it works",
            { t: ["Step", "You wait?", "Time"], r: [["Check token", "yes", "2 ms"], ["Write purchase", "yes", "30 ms"], ["Activate with partner", "no", "900 ms"], ["Send SMS", "no", "400 ms"]], h: 1, cap: "Example timings. You wait for the first two rows only." }],
          ["Work that can wait", "Pattern"]],
        scene: (k) => {
          const iP = I(0, 10.8, 5, 3.8, 'Your phone'), iG = I(0.3, 5.2, 4.2, 3.6, 'Front door'), iS = I(0.2, -1.6, 9, 4.4, 'Packages service'), iQ = I(6.4, 5.2, 9.6, 3.6, 'Queue and worker'), iX = I(17.6, 5.2, 3.6, 3.6, 'Partner');
          const ph = PH(0.2, 12.5, 0, k === 0 ? [[0, 'm-buy'], [0.8, 'm-wait']] : k === 1 ? 'm-wait' : k === 2 ? [[0, 'm-wait'], [7, 'm-done']] : 'm-done', '5 GB \u00b7 30 days', k === 2 ? [[0, 'Buying\u2026'], [7, '^Done']] : k === 3 ? '^Done' : k === 1 ? 'Buying\u2026' : [[0, 'Buy?'], [0.8, 'Buying\u2026']], { icon: k === 3 ? 'ok' : k === 2 ? [[0, 'wait'], [7, 'ok']] : 'wait', tap: k === 0 ? [0.45, 0.5, 0.92] : [] });
          const gw = GW(0.9, 6.4, k === 1 ? { fx: [['hot', 1.6, 6.6]] } : null), sv = SV(0.9, -0.5, 0, 'Packages'), db = DB(6.9, 0.7, 0, 'DB', k === 2 ? { fx: [['hot', 3, 4.4]] } : null);
          const tr = tray(6.9, 6.1, 4.6), wk = SV(12.6, 5.9, 0, 'Worker'), pa = TW(18.6, 6.2, 0, '');
          const q0 = [8.6, 7, 0.9];
          const base = [W([iP.a, iG.a, iS.a]), W([iS.a, iQ.a, iX.a]), iP, iG, iS, iQ, iX, ph, gw, sv, db, tr, wk, pa];
          if (k === 0) return base.concat([run('POST /purchases', 0.5, 2.6, [ph.a, gw.a]), NT(up(ph.a, 1), 'late\u2026', 0.6, 3.1), run('POST /purchases', 3.9, 1.1, [ph.a, gw.a]), run('POST /purchases', 4.4, 1.1, [ph.a, gw.a]), NT(up(ph.a, 1), 'or twice\u2026', 3.6, 6), TK('POST /purchases', [[6.6, ph.a], [7.5, [0.6, 9.6, 5]]], 'dark'), NT(up(ph.a, 1), 'or never', 6.4, TT, 'bad')]);
          if (k === 1) return base.concat([run('POST /purchases', 0.5, 1.1, [ph.a, gw.a]), NT(gw.a, 'token is valid', 1.7, 3.6, 'ok'), NT(gw.a, 'request 3 of 10 this minute', 3.8, 6.4), run('POST /purchases', 6.6, 1.2, [gw.a, sv.a])]);
          if (k === 2) return base.concat([run('POST /purchases', 0.4, 1, [ph.a, gw.a, sv.a]), run('INSERT', 2.6, 1, [sv.a, db.a]), NT(db.a, 'the only part you wait for', 3, 6.4, 'hot'), run('saved', 4.2, 0.9, [db.a, sv.a], 'ok'), run('200 Done', 5.3, 0.9, [sv.a, gw.a, ph.a], 'ok')]);
          return base.concat([NT(ph.a, 'you already have your answer', 0.3, 4.4, 'ok'), run('job: activate', 0.8, 1.2, [sv.a, q0]), job(8.2, 6.6, 2, 3.6), run('', 3.6, 1, [q0, wk.a]), run('activate 5 GB', 4.9, 1.3, [wk.a, pa.a]), run('ok', 6.5, 1.2, [pa.a, wk.a], 'ok'), NT(wk.a, 'done a second later', 6.4, TT)]);
        } },

      { tr: 1, title: "Contracts between teams", tour: 'M', sum: "A written promise between two teams: what you send, what you get back, and how long it may take.",
        steps: [
          ["A promise in writing", "Concept",
            { c: ["GET /balance", "", "200:", "  amount:  number", "  unit:    \"GB\" | \"MB\""], cap: "A contract, written before either team writes code." }],
          ["Change without breaking", "How it works",
            { c: ["200:", "  amount:      number", "  unit:        \"GB\" | \"MB\"", "+ expires_at:  date      # added, optional", "- unit:        removed   # never do this"], h: [3], cap: "Adding is safe. Removing or renaming breaks old apps." }],
          ["Time is part of the promise", "Trade-off"],
          ["The numbers before the code", "Practice",
            { t: ["Question", "Example answer"], r: [["How fast?", "95% under 300 ms"], ["How available?", "99.9% of the month"], ["How much load?", "2,000 requests a second"]], cap: "Example numbers, to show the shape of the agreement." }]],
        scene: (k) => {
          const iA = I(0, 9.4, 9.4, 4, 'App team'), iC = I(1.2, 3.4, 9, 2.6, 'The contract'), iB = I(6.2, -3.6, 8.6, 4.6, 'Billing team');
          const p1 = PH(0.3, 11.2, 0, 'm-home', 'app 4.1', '12.4 GB', { k: 0.86, cx: 0.5, cw: 4.1, cz: 1 }), p2 = PH(4.6, 11.2, 0, k === 1 ? [[0, 'm-home'], [6.9, 'm-days']] : 'm-home', 'app 4.2', k === 1 ? [[0, '12.4 GB'], [6.9, '^30 days']] : '12.4 GB', { k: 0.86, cx: 0.5, cw: 4.1, cz: 1 });
          const sv = SV(6.9, -2.4, 0, 'Billing', k === 2 ? { fx: [['hot', 1.5, 5]] } : k === 3 ? { on: [5.8, TT] } : null), db = DB(12.4, -1.2, 0, 'DB', k === 2 ? { fx: [['bad', 1.8, TT]] } : k === 3 ? { on: [5.8, TT] } : null);
          const lines = k === 0 ? ['you send:   your number', 'I answer:   amount, unit', 'every time.']
            : k === 1 ? ['amount', 'unit', [[0, ''], [2.6, '^+ expires_at   (new)']]]
            : k === 2 ? ['answer within 800 ms', [[1.5, 'waiting  200 ms'], [2.7, 'waiting  500 ms'], [3.9, '`waiting  800 ms'], [5, '`timeout \u2192 503']]]
            : [[[0.6, 'fast:    95% < 300 ms']], [[2.2, 'up:      99.9%']], [[3.8, 'load:    2,000 req/s']]];
          const bd = BD(1.7, 4.4, 0, 8, k === 2 ? 2.9 : 3.6, k === 1 ? [[0, 'GET /BALANCE  V1'], [2.6, 'GET /BALANCE  V1.1']] : k === 3 ? 'AGREED FIRST' : 'GET /BALANCE', lines);
          const base = [W([iA.a, iC.a, iB.a]), iA, iC, iB, p1, p2, bd, sv, db];
          if (k === 0) return base.concat([run('GET /balance', 0.6, 1.6, [p1.a, sv.a]), run('{ amount, unit }', 2.8, 1.6, [sv.a, p1.a], 'ok'), run('GET /balance', 4.8, 1.6, [p2.a, sv.a]), run('{ amount, unit }', 7, 1.6, [sv.a, p2.a], 'ok')]);
          if (k === 1) return base.concat([run('+ expires_at', 3.4, 1.4, [sv.a, p1.a], 'ok'), NT(p1.a, 'old app: still works', 4.8, 6.8, 'ok'), run('+ expires_at', 5.6, 1.4, [sv.a, p2.a], 'ok'), NT(p2.a, 'new app: uses the new field', 7, TT, 'hot')]);
          if (k === 2) return base.concat([run('GET /balance', 0.3, 1.1, [p1.a, sv.a]), run('SELECT', 1.5, 1, [sv.a, db.a]), NT(db.a, 'slow today', 2.5, 5.4, 'bad'), run('503 try again', 5.2, 1.5, [sv.a, p1.a], 'bad'), NT(sv.a, 'fails fast, stays healthy', 6.2, TT, 'ok')]);
          return base.concat([NT(up(bd.a, 0.2), 'argued on paper', 0.6, 5.4), NT(sv.a, 'then built to fit', 6.2, TT, 'ok')]);
        } },

      { tr: 1, title: "Drawing service boundaries", tour: 'G', sum: "Where to cut one big system into services, and how to move across the cut without closing the shop.",
        steps: [
          ["Cut where the business cuts", "Concept"],
          ["One owner for each fact", "How it works",
            { t: ["Fact", "Owner", "Others"], r: [["Price", "Catalog", "copy, a moment old"], ["Stock", "Inventory", "ask when needed"], ["Paid?", "Payment", "told by event"]], h: 0, cap: "One writer per fact. Everyone else reads." }],
          ["Find the seam", "Practice",
            { c: ["# before: the shop only knows phones", "def price(phone): \u2026", "", "# after: one question, asked in one place", "def price(product): \u2026", "class Phone(Product): \u2026", "class Laptop(Product): \u2026"], h: [4], cap: "Teaching code. The seam is the single place that answers \u201cwhat is a product?\u201d." }],
          ["Move one piece at a time", "Pattern"]],
        scene: (k) => {
          const iO = I(0, 5, 8, 6, 'Old shop'), iC = I(10, -0.6, 6.4, 5.4, 'Catalog service'), iS = I(12.8, 8.6, 6.4, 5.4, 'Search'), iR = I(1.6, 13.6, 4, 4, 'Router');
          const lab = k === 2 ? [[[0, 'Phones'], [4.6, 'Products']], 'Search', 'Payment'] : ['Catalog', 'Search', 'Payment'];
          const fxs = k === 0 ? [[['hot', 0.8, 3.2]], [['hot', 3.6, 6]], [['hot', 6.4, TT]]] : k === 2 ? [[['hot', 4.6, TT]], null, null] : k === 3 ? [[['off', 6.4, TT]], null, null] : [null, null, null];
          const old = [0, 1, 2].map((i) => B(0.7 + i * 2.2, 5.7, 0, 2.2, 4.6, 3.2, 'cream', { face: lab[i], size: 11, fx: fxs[i] }));
          if (k === 0) return [iO, old, NT(old[0].a, 'catalog is not search', 0.8, 3.4), NT(old[1].a, 'search is not payment', 3.6, 6.2), NT(old[2].a, 'follow the lines the business draws', 6.4, TT, 'hot')];
          if (k === 2) return [I(10.4, 7.2, 5, 3.8, 'The shop'), W([[4, 8, 0], [12.9, 8, 0]]), PH(10.6, 8.9, 0, [[0, 'g-product'], [6.6, 'g-laptop']], 'What it sells', [[0, 'Phones'], [6.6, '^Laptops too']], { icon: 'tag' }), iO, old, NT(old[1].a, 'the shop only knows phones', 0.6, 4.2), NT(old[0].a, 'the seam: what is a product?', 4.6, TT, 'hot')];
          const cat = SV(10.7, 0.1, 0, 'Catalog'), cb = BD(10.3, 3.9, 0, 5.8, 2.2, 'PRICE', [k === 1 ? [[0, '249'], [2, '!239']] : '239']);
          if (k === 1) {
            const se = SV(13.5, 9.3, 0, 'Search'), sb = BD(13.1, 13.1, 0, 5.8, 2.2, 'PRICE (COPY)', [[[0, '249'], [4.8, '!239']]]);
            return [W([iC.a, iS.a]), iO, iC, iS, old, cat, cb, se, sb, TK('price = 239', [[0.8, [8.4, -1.4, 5]], [2, cat.a]]), NT(cat.a, 'the only writer', 1, 3.2, 'hot'), run('price changed', 3.4, 1.4, [cat.a, se.a]), NT(se.a, 'a copy, a moment behind', 3.6, 5.6), TK('price = 1', [[6, [11, 9.6, 5]], [7, se.a]], 'bad'), NT(se.a, 'search may not change it', 6.8, TT, 'bad')];
          }
          const ro = CH(2.4, 14.4, 0, 'ROUTER');
          const toOld = (t) => run('', t, 1.1, [ro.a, old[0].a], 'dark'), toNew = (t) => run('', t, 1.3, [ro.a, cat.a]);
          return [W([iR.a, iO.a]), W([iR.a, iC.a]), iO, iC, iR, old, cat, cb, ro, toOld(0.4), toOld(1), toNew(1.6), toOld(2.2), NT(ro.a, '10% to the new service', 0.4, 3), toNew(3.4), toOld(3.9), toNew(4.4), toOld(4.9), NT(ro.a, '50%: compare the answers', 3.2, 6.2), toNew(6.6), toNew(7.2), toNew(7.8), NT(ro.a, '100%: the old part retires', 6.4, TT, 'ok')];
        } },

      { tr: 2, title: "Queues and workers", tour: 'M', sum: "Answer the user now, do the slow work a moment later, and survive the rush in between.",
        steps: [
          ["Now, or in a moment?", "Concept",
            { c: ["save_purchase(order)        # now", "queue.put(\"send_sms\", order) # later", "return 200                  # you are done"], h: [1], cap: "Teaching code: one line moves the slow work out of your wait." }],
          ["The line absorbs the rush", "How it works"],
          ["Delivered at least once", "Trade-off"],
          ["When the work keeps failing", "Practice",
            { t: ["Try", "Wait before it", "Result"], r: [["1", "none", "failed"], ["2", "1 s", "failed"], ["3", "4 s", "failed"], ["\u2014", "set aside", "a person reads it"]], h: 3, cap: "Example schedule. The delays grow so a sick partner gets room to recover." }]],
        scene: (k) => {
          const iP = I(0, 12.2, 5, 3.8, 'Your phone'), iA = I(0.3, 6.4, 4.2, 4, 'API'), iQ = I(5.8, 6.6, 8.4, 3.4, 'Queue'), iW = I(15.4, 3.4, 4.2, 9.8, 'Workers', 'r'), iD = I(7.6, 12, 5.4, 3.2, 'Set aside');
          const ph = PH(0.2, 13.9, 0, k === 0 ? [[0, 'm-wait'], [3.4, 'm-done']] : 'm-done', 'Your order', k === 0 ? [[0, 'Buying\u2026'], [3.4, '^Done']] : '^Done', { icon: k === 0 ? [[0, 'wait'], [3.4, 'ok']] : 'ok', tap: k === 0 ? [0.35, 0.5, 0.92] : [] }), api = SV(1.1, 7.3, 0, 'API');
          const tr = tray(6.3, 7.4, 7.4), w1 = SV(16.2, 4.2, 0, 'Worker 1', k === 2 ? { fx: [['bad', 3, TT]], led: '#F0666A' } : null), w2 = SV(16.2, 9.6, 0, 'Worker 2');
          const slot = (i) => [12.5 - i * 1.15, 7.9], sa = (i) => [slot(i)[0] + 0.4, slot(i)[1] + 0.4, 0.9];
          const base = [W([iP.a, iA.a, iQ.a, iW.a]), iP, iA, iQ, iW, ph, api, tr, w1, w2];
          if (k === 0) return base.concat([run('POST /buy', 0.4, 1.1, [ph.a, api.a]), run('200 OK', 2.1, 1.2, [api.a, ph.a], 'ok'), run('job: send SMS', 2.3, 1.2, [api.a, sa(0)]), job(slot(0)[0], slot(0)[1], 3.5, 5.4), NT(ph.a, 'answered in 40 ms', 3.4, TT, 'ok'), run('', 5.4, 1.1, [sa(0), w1.a]), NT(w1.a, 'the SMS goes a second later', 6.5, TT)]);
          if (k === 1) {
            const out = base.concat([NT(api.a, 'a rush arrives', 0.3, 2.6, 'hot'), NT(sa(2), '6 waiting', 2.6, 4.2), NT(sa(2), '3 waiting', 5.2, 6.6), NT(sa(2), 'empty again', 8, TT, 'ok')]);
            for (let i = 0; i < 6; i++) out.push(run('', 0.4 + i * 0.3, 0.9, [api.a, sa(i)]), job(slot(i)[0], slot(i)[1], 1.3 + i * 0.3, 3 + i * 0.95), run('', 3 + i * 0.95, 0.85, [sa(i), i % 2 ? w2.a : w1.a]));
            return out;
          }
          if (k === 2) return base.concat([job(slot(0)[0], slot(0)[1], 0, 1.4), run('job 41', 1.4, 1.1, [sa(0), w1.a]), NT(w1.a, 'crashed before saying \u201cdone\u201d', 3, 5.4, 'bad'), job(slot(0)[0], slot(0)[1], 4.2, 5.8), NT(sa(0), 'back in the line', 4.2, 5.8), run('job 41', 5.8, 1.1, [sa(0), w2.a]), NT(w2.a, 'the same job, a second time', 6.9, TT, 'hot')]);
          const dt = tray(8.1, 12.7, 4.4), dd = [10, 13.6, 0.9];
          return base.concat([iD, dt, W([iQ.a, iD.a]), job(slot(0)[0], slot(0)[1], 0, 0.8), run('job 41', 0.8, 0.9, [sa(0), w1.a]), run('failed', 1.9, 0.9, [w1.a, sa(0)], 'bad'), NT(sa(0), 'retry in 1 s', 2.8, 3.8), run('job 41', 3.8, 0.9, [sa(0), w1.a]), run('failed', 4.9, 0.9, [w1.a, sa(0)], 'bad'), NT(sa(0), 'retry in 4 s', 5.8, 6.7), run('failed again', 6.8, 1.3, [sa(0), dd], 'bad'), job(9.6, 13.2, 8.1, TT, 'bad'), NT(dd, 'set aside for a person', 8.1, TT, 'bad')]);
        } },

      { tr: 2, title: "Rate limits and backpressure", tour: 'W', sum: "Why a healthy platform refuses some requests, how it says so, and how polite clients come back.",
        steps: [
          ["Why a platform says no", "Concept"],
          ["Limits with a name on them", "How it works",
            { t: ["Counted by", "Stops"], r: [["Phone number", "one number asking for codes all day"], ["IP address", "one machine trying many numbers"], ["Account", "one user hammering an endpoint"]], cap: "Each counter stops a different kind of abuse." }],
          ["429 and Retry-After", "How it works",
            { c: ["HTTP/1.1 429 Too Many Requests", "Retry-After: 30", "", "{ \"error\": \"slow down\" }"], h: [1], cap: "Line 2 tells a polite client exactly how long to wait." }],
          ["Back off, with jitter", "Pattern",
            { c: ["wait = min(cap, base * 2 ** attempt)", "wait = wait * random(0.5, 1.5)   # jitter", "sleep(wait)"], h: [1], cap: "Teaching code. Line 2 is what stops clients retrying in step." }]],
        scene: (k) => {
          if (k < 2) {
            const iB = I(0, 6.6, 4.2, 4.2, 'A script'), iP = I(0, 12.2, 5, 3.8, 'A player'), iG = I(6.2, 7, 6.6, 7.4, 'Front door'), iA = I(14.4, 8.2, 4.2, 4.2, 'API');
            const bot = B(1, 7.6, 0, 2.2, 2.2, 2.4, 'dark', { face: 'BOT' }), ph = PH(0.2, 13.9, 0, 'w-home', 'World Cup', 'Predict', { icon: 'ball' }), gw = GW(8, 8.2), api = SV(15.2, 9.2, 0, 'API');
            const bd = BD(6.6, 13.2, 0, 5.8, 2.9, 'THIS MINUTE', k === 0 ? ['passed   3', [[0, 'refused  0'], [2.3, '`refused  2'], [3.5, '`refused  4']]] : [[[0, 'player  1 / 5'], [1.7, '^player  2 / 5']], [[0, 'script  3 / 5'], [2.9, 'script  4 / 5'], [4.1, 'script  5 / 5'], [5.3, '`script  blocked']]]);
            const base = [W([iB.a, iG.a, iA.a]), W([iP.a, iG.a]), iB, iP, iG, iA, bot, ph, gw, bd, api];
            const pass = (from, t) => run('', t, 1, [from, gw.a, api.a]), stop = (t) => [run('', t, 1, [bot.a, gw.a]), run('429', t + 1.1, 1, [gw.a, bot.a], 'bad')];
            if (k === 0) return base.concat([pass(bot.a, 0.3), stop(1.1), pass(ph.a, 1.6), stop(1.7), stop(2.4), pass(bot.a, 3), stop(3.6), NT(gw.a, 'refuse early, refuse cheaply', 2, 5.4, 'hot'), pass(ph.a, 5.4), NT(api.a, 'still answering everyone else', 5.6, TT, 'ok')]);
            return base.concat([pass(ph.a, 0.6), pass(bot.a, 1.8), pass(bot.a, 3), stop(4.2), stop(5.6), stop(6.8), NT(bot.a, 'hits the wall', 5.4, TT, 'bad'), NT(ph.a, 'never notices', 2.4, 5.2, 'ok')]);
          }
          if (k === 2) {
            const iW = I(0, 7, 4.2, 4.2, 'Match sync'), iR = I(7, 11.2, 8.6, 2.6, 'The reply'), iF = I(12, 3.2, 3.8, 3.8, 'Football data');
            const wk = SV(0.8, 8, 0, 'Sync job'), ms = TW(13.1, 4.3, 0, '');
            const bd = BD(7.4, 12.4, 0, 7.8, 3.6, 'THE REPLY', [[[2.6, '`429 Too Many Requests']], [[2.6, 'Retry-After: 30']], [[3, 'waiting  30 s'], [4.2, 'waiting  20 s'], [5.4, 'waiting  10 s'], [6.4, '^waited. asking again']]]);
            return [W([iW.a, iF.a]), iW, iR, iF, wk, ms, bd, run('GET /matches', 0.4, 1.3, [wk.a, ms.a]), run('429', 1.9, 1.2, [ms.a, wk.a], 'bad'), NT(wk.a, 'told when to come back', 3, 6.2), run('GET /matches', 6.5, 1.1, [wk.a, ms.a]), run('200', 7.8, 1, [ms.a, wk.a], 'ok')];
          }
          const iC = I(0, 3.6, 4.2, 11, 'Clients', 'r'), iS = I(10.4, 7, 4.4, 4.4, 'Service');
          const cs = [0, 1, 2].map((i) => B(1, 4.5 + i * 3.4, 0, 2.2, 2.2, 2.4, 'cream', { face: 'ABC'[i] }));
          const sv = SV(11.3, 8, 0, 'Service', { fx: [['bad', 1.5, 2.6], ['bad', 3.9, 5], ['ok', 6.4, TT]] });
          const out = [W([iC.a, iS.a]), iC, iS, cs, sv, NT(sv.a, 'everyone retries on the same beat', 1, 5, 'bad'), NT(sv.a, 'spread out by a little randomness', 5.6, TT, 'ok'), NT(cs[1].a, 'it just recovered', 0.2, 1.4)];
          cs.forEach((c, i) => out.push(run('retry', 0.5, 1.1, [c.a, sv.a], 'dark'), run('retry', 2.9, 1.1, [c.a, sv.a], 'dark'), run('retry', 5.4 + i * 0.9, 1.1, [c.a, sv.a])));
          return out;
        } },
