
      { tr: 11, title: "Circuit Breaker", tour: 'M', sum: "When a partner stops answering, stop asking for a while. It saves you, and it gives them room to recover.",
        steps: [
          ["Waiting for someone who is not there", "Problem"],
          ["Trip the switch", "Pattern",
            { c: ["def activate(order):", "    if breaker.is_open():", "        return later(order)          # answer now", "    try:", "        return partner.activate(order, timeout=2)", "    except Timeout:", "        breaker.failed()             # 5 in a row: open", "        return later(order)"], h: [1, 6], cap: "Teaching code, example numbers." }],
          ["Try the door again", "How it works",
            { t: ["State", "What passes", "Leaves when"], r: [["Closed", "everything", "too many failures"], ["Open", "nothing", "the pause is over"], ["Half-open", "one test call", "it works, or fails"]], h: 2, cap: "Three states, and only one of them lets the crowd through." }],
          ["What do you say meanwhile?", "Practice",
            { t: ["If this is down", "You can still"], r: [["Activation partner", "take the order, activate later"], ["Prices", "show the last known price"], ["Recommendations", "show nothing at all"], ["Payment", "say so honestly"]], cap: "A breaker without a second plan is only a faster error." }]],
        scene: (k) => {
          const p = St.tower(15, 0.6, 'The partner', { fx: k === 2 ? [['bad', 0, 4], ['ok', 4, TT]] : [['bad', 0.6, TT]] });
          if (k === 0) { const s = St.desk(-10, 0.6, 'Our service', 'Service', 'WORKERS WAITING', [[[0, '2 of 50'], [1.6, '14 of 50'], [3, '!37 of 50'], [4.6, '`50 of 50']], [[0, ''], [5.6, '`nobody is free']]], { fx: [['bad', 4.8, TT]] }), o = [link(s, p), s, p]; for (let i = 0; i < 8; i++) o.push(go(i ? '' : 'activate', 0.3 + i * 0.55, 1.6, [s, p])); return o.concat([say(p, 'no answer', 0.8, TT, 'bad'), say(s, 'each one waits 30 seconds', 1.6, 4.6), say(s, 'now we are down too', 4.8, TT, 'bad')]); }
          const lab = k === 1 ? [[0, 'CLOSED'], [3.6, 'OPEN']] : k === 2 ? [[0, 'OPEN'], [2.6, 'HALF-OPEN'], [5.4, 'CLOSED']] : 'OPEN', g = St.gate(3, 0.6, 'The breaker', { face: lab, fx: k === 1 ? [['bad', 3.6, TT]] : k === 2 ? [['bad', 0, 2.6], ['hot', 2.6, 5.4], ['ok', 5.4, TT]] : [['bad', 0, TT]] });
          if (k === 3) { const ph = St.phone(-14, 3, [[0, 'm-wait'], [2.4, 'm-done']], '5 GB', [[0, 'Buying\u2026'], [2.4, '^Order kept']], { icon: [[0, 'wait'], [2.4, 'ok']] }), s = St.server(-5, -3.4, 'Our service', 'Service', { fx: [['ok', 1.4, TT]] }), q = St.tray(5, 6.8, 'For later', 4); return [link(ph, s, g, p), link(s, q), ph, s, g, p, q, go('buy', 0.3, 0.8, [ph, s, g]), go('', 1.8, 0.8, [s, ph], 'ok'), say(ph, 'paid, and activated soon', 2.6, 5.4, 'ok'), go('activate', 2.6, 1, [s, q.sl(0)]), q.job(0, 3.6, TT), q.job(1, 4.6, TT), q.job(2, 5.6, TT), say(q.sl(1), 'waiting for the partner', 4, TT, 'hot'), say(g, 'nobody waits at a closed door', 5.6, TT)]; }
          const s = St.desk(-11, 0.6, 'Our service', 'Service', k === 1 ? 'FAILURES' : 'BREAKER', k === 1 ? [[[0, '0 in a row'], [1.5, '2 in a row'], [2.5, '!4 in a row'], [3.5, '`5 in a row']], [[0, ''], [3.6, '`stop asking']]] : [[[0, '~pause: 30 s'], [1.3, '~pause: 10 s'], [2.6, '!one test call'], [5.4, '^back to normal']]], { fx: k === 1 ? [['ok', 5, TT]] : [] });
          const b = [link(s, g, p), s, g, p];
          if (k === 1) return b.concat([[0, 1, 2, 3].map((i) => go(i ? '' : 'activate', 0.3 + i * 0.6, 0.8, [s, g, p])), say(p, 'no answer', 1.2, 3.4, 'bad'), go('activate', 4.4, 0.8, [s, g]), go('not now', 5.3, 0.8, [g, s], 'bad'), say(g, 'answered at once: not now', 5.4, TT, 'hot'), say(s, 'still healthy', 6.2, TT, 'ok')]);
          return b.concat([say(p, 'left in peace', 0.3, 2.4), go('test', 2.7, 0.8, [s, g, p]), say(g, 'only this one may pass', 2.8, 4.8, 'hot'), go('ok', 4.5, 0.7, [p, g, s], 'ok'), [0, 1, 2].map((i) => go('', 6 + i * 0.6, 0.7, [s, g, p], 'ok')), say(g, 'open for everyone', 6, TT, 'ok')]);
        } },

      { tr: 11, title: "Bulkhead", tour: 'M', sum: "Ships are built with walls inside, so one leak floods one room. Give each partner its own room, too.",
        steps: [
          ["One leak sinks everything", "Problem"],
          ["Walls inside the ship", "Pattern",
            { c: ["partner_room = Pool(workers=4)", "main_room    = Pool(workers=6)", "", "partner_room.run(activate, order)", "main_room.run(show_balance, user)"], h: [0, 1], cap: "Teaching code. The two rooms cannot borrow from each other." }],
          ["How big is a room?", "How it works",
            { t: ["Work", "Calls a second", "Each takes", "Workers needed"], r: [["Balance", "100", "0.05 s", "5"], ["Activate", "2", "1 s", "2"], ["Activate, slow day", "2", "5 s", "10"]], h: 2, cap: "Calls a second times seconds each. Example numbers." }],
          ["The price of walls", "Trade-off"]],
        scene: (k) => {
          // ten workers as small blocks on one plate, or on two
          const room = (u, v, cols, rows, label, f) => { const [x, y] = gv(u, v), w = cols * 1.9 + 0.7, d = rows * 1.9 + 0.7, i = I(x - w / 2, y - d / 2, w, d, label), o = [i]; for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) o.push(B(x - w / 2 + 0.6 + c * 1.9, y - d / 2 + 0.6 + r * 1.9, 0, 1.4, 1.4, 1.3, 'cream', { fx: f(r * cols + c) })); return grp(o, [x, y, 1.5], { g: i.a, w: (n) => [x - w / 2 + 1.3 + (n % cols) * 1.9, y - d / 2 + 1.3 + Math.floor(n / cols) * 1.9, 1.3] }); };
          const pa = St.tower(16, -4, 'The partner', { fx: k < 2 ? [['bad', k === 0 ? 1.4 : 1.2, TT]] : [] }), db = St.db(17, 4.4, 'Our database', 'DB');
          if (k === 0) { const r = room(0, 0.6, 5, 2, 'Ten workers, shared', (n) => [['bad', 1.8 + n * 0.32, TT]]), a = St.obj(-15, -4, 'Activate', 'slow', { pal: 'dark' }), b = St.obj(-16, 4.6, 'Show balance', 'quick', { fx: [['bad', 6, TT]] }), o = [link(a, r, pa), link(b, r, db), a, b, r, pa, db]; for (let i = 0; i < 6; i++) o.push(go(i ? '' : 'activate', 0.3 + i * 0.6, 1.1, [a, r.w(i)])); return o.concat([say(pa, 'very slow today', 1.4, TT, 'bad'), go('balance?', 5, 1, [b, r]), say(r, 'all ten are waiting', 5, TT, 'bad'), say(b, 'a healthy request, stuck', 6.2, TT, 'bad')]); }
          if (k === 1) { const r1 = room(0, -4, 4, 1, 'Room for the partner', (n) => [['bad', 1.6 + n * 0.5, TT]]), r2 = room(1.5, 4.4, 3, 2, 'Room for the rest', (n) => (n < 3 ? [['ok', 3.4 + n * 1.2, 4.4 + n * 1.2]] : [])), a = St.obj(-15, -4, 'Activate', 'slow', { pal: 'dark' }), b = St.obj(-15, 4.4, 'Show balance', 'quick', { fx: [['ok', 5, TT]] }); return [link(a, r1, pa), link(b, r2, db), a, b, r1, r2, pa, db, [0, 1, 2, 3].map((i) => go('', 0.3 + i * 0.5, 1.2, [a, r1.w(i)])), say(r1, 'full, and that is all', 3.4, TT, 'bad'), [0, 1, 2].map((i) => go(i ? '' : 'balance?', 2.6 + i * 1.2, 0.8, [b, r2.w(i), db])), say(r2, 'never felt a thing', 4.6, TT, 'ok')]; }
          if (k === 2) { const b = St.board(-9, 1, 'The sum', 'WORKERS NEEDED', [[[0.4, '2 calls a second']], [[1.6, 'x 1 second each']], [[2.8, '^= 2 workers']], [[4.8, 'x 5 seconds each']], [[5.8, '`= 10 workers']]], 7.8, 4.7), r = room(9, 1.6, 5, 2, 'The room', (n) => (n < 2 ? [['ok', 2.8, 4.8], ['bad', 5.8, TT]] : [['bad', 5.8 + n * 0.12, TT]])); return [link(b, r), b, r, say(r, 'a normal day', 2.8, 4.6, 'ok'), say(r, 'a slow partner needs five times more', 5.8, TT, 'bad')]; }
          const r1 = room(-9, -1, 4, 1, 'Partner room', () => []), r2 = room(7, 2, 3, 2, 'Main room', (n) => [['hot', 0.8 + n * 0.3, TT]]); return [r1, r2, say(r2, 'busy: all six at work', 1.4, TT, 'hot'), say(r1, 'four idle, and not allowed to help', 3.4, TT), go('', 4.6, 1.2, [r1, [gv(-1, 0.6)[0], gv(-1, 0.6)[1], 4]], 'bad')];
        } },

      { tr: 12, title: "Saga", tour: 'G', sum: "One purchase, three databases, and no single transaction around them. So every step brings its own way back.",
        steps: [
          ["Three databases, one promise", "Problem"],
          ["Step by step, each one real", "Pattern",
            { t: ["Step", "If a later step fails"], r: [["Create the order", "cancel the order"], ["Take the payment", "give the money back"], ["Reserve the stock", "release the stock"]], cap: "Write the right-hand column before you write any code." }],
          ["Undo, in reverse", "How it works"],
          ["Who leads?", "Trade-off",
            { t: ["", "Everyone listens", "One conductor"], r: [["Next step decided by", "events", "a coordinator"], ["Easy to add a step", "yes", "in one place"], ["Easy to see where it is", "no", "yes"]], h: 2, cap: "The usual names are choreography and orchestration." }]],
        scene: (k) => {
          const st = (n, rows, u, v, fxs) => St.desk(u, v, n, 'DB', n.toUpperCase(), [rows], { db: 1, h: 2.1, fx: fxs });
          if (k === 3) { const N = [['Order', -8, -1.4], ['Payment', 3, 2], ['Stock', 14, 5.4]], s = N.map(([n, u, v], i) => St.server(u, v, n, n, { fx: [['ok', 0.8 + i * 0.9, 3.8], ['ok', 5.6 + i * 0.7, TT]] })), c = St.obj(6, -5.4, 'The conductor', 'saga', { pal: 'hot', on: [4.2, TT] }); return [link(s[0], s[1], s[2]), s.map((x) => link(c, x)), s, c, go('ordered', 0.9, 0.9, [s[0], s[1]]), go('paid', 1.9, 0.9, [s[1], s[2]]), say(s[1], 'each one hears the last', 1.6, 3.9), say(c, 'or one of us keeps the list', 4.3, TT, 'hot'), s.map((x, i) => go('', 4.8 + i * 0.7, 0.7, [c, x]))]; }
          const o = st('Order', k === 2 ? [[0, 'waiting'], [6.4, '`cancelled']] : k === 1 ? [[0, ''], [0.9, 'waiting'], [6.2, '^confirmed']] : [[0, ''], [0.9, 'saved']], -13, -1.4, k === 2 ? [['off', 6.4, TT]] : [['ok', 0.9, TT]]), p = st('Payment', k === 2 ? [[0, '20,000 taken'], [4.2, '`given back']] : [[0, ''], [k === 0 ? 2.4 : 2.5, '20,000 taken']], 0, 0.6, k === 2 ? [['off', 4.2, TT]] : [['ok', 2.4, TT]]), s = st('Stock', k === 1 ? [[0, ''], [4.1, '1 reserved']] : [[0, ''], [k === 0 ? 4 : 1.7, '`none left']], 13, 2.6, k === 1 ? [['ok', 4.1, TT]] : [['bad', k === 0 ? 4 : 1.7, TT]]);
          const b = [link(o, p, s), o, p, s];
          if (k === 0) return b.concat([go('1', 0.1, 0.8, [[gv(-21, 1)[0], gv(-21, 1)[1], 3], o]), go('2', 1.4, 1, [o, p]), go('3', 3, 1, [p, s]), say(s, 'the last one is gone', 4, TT, 'bad'), say(p, 'but the money is taken', 5.2, TT, 'bad'), say(o, 'nobody can roll back all three', 6.4, TT)]);
          if (k === 1) return b.concat([go('order', 0.1, 0.8, [[gv(-21, 1)[0], gv(-21, 1)[1], 3], o]), go('ordered', 1.5, 1, [o, p]), go('paid', 3.1, 1, [p, s]), go('reserved', 4.7, 0.8, [s, p, o], 'ok'), say(p, 'finished by itself', 2.6, 4.6, 'ok'), say(o, 'the promise is kept', 6.4, TT, 'ok')]);
          return b.concat([go('paid', 0.6, 1, [p, s]), say(s, 'none left', 1.7, TT, 'bad'), go('out of stock', 2.8, 1.3, [s, p], 'bad'), say(p, 'refund', 4.2, 6.2, 'hot'), go('refunded', 5.1, 1.2, [p, o], 'bad'), say(o, 'sorry: cancelled, money back', 6.4, TT, 'hot')]);
        } },

      { tr: 12, title: "Outbox", tour: 'M', sum: "Save the news in the same breath as the change itself, so nobody ever misses it.",
        steps: [
          ["Saved, but never told", "Problem",
            { c: ["db.save(order)", "                     # the program stops here", "queue.send(\"order paid\")"], h: [1], cap: "Two systems, one gap between them." }],
          ["Write both at once", "Pattern",
            { c: ["with db.transaction():", "    db.save(order)", "    db.save(Outbox(\"order paid\", order.id))"], h: [2], cap: "Teaching code. Both rows are saved, or neither is." }],
          ["Someone carries the post", "How it works",
            { c: ["for row in outbox.unsent():", "    queue.send(row.message, id=row.id)", "    row.mark_sent()"], h: [1], cap: "If it stops between lines 2 and 3, the message goes out twice." }],
          ["What you now own", "Trade-off",
            { t: ["You get", "You pay"], r: [["No lost messages", "a small delay"], ["One simple transaction", "a table that must be cleaned"], ["Order is kept", "receivers must accept repeats"]], cap: "Lesson 7, idempotency, is the other half of this pattern." }]],
        scene: (k) => {
          const rows = k === 0 ? [[[0, 'orders'], [1.2, 'orders   77 paid']]] : k === 1 ? [[[0, 'orders'], [2.6, '^orders   77 paid']], [[0, 'outbox'], [2.6, '^outbox   77 paid']]] : k === 2 ? ['orders   77 paid', [[0, '!outbox   77 paid'], [4.2, '~outbox   77 sent']]] : [[[0, '~outbox   75 sent'], [4.8, '']], [[0, '~outbox   76 sent'], [5.2, '']], '!outbox   77 paid'];
          const d = St.desk(-3, 0.6, 'Our database', 'DB', 'TABLES', rows, { db: 1, h: k === 3 ? 3.4 : 2.9, fx: k === 1 ? [['ok', 2.6, TT]] : [] }), s = St.server(-15, 0.6, 'Purchases', 'Service', { fx: k === 0 ? [['bad', 2.2, TT]] : [], led: k === 0 ? '#F0666A' : null }), q = St.tray(12, k > 1 ? 4.6 : 1.4, 'Queue', 4);
          if (k === 0) return [link(s, d), link(s, q), s, d, q, go('save', 0.2, 1, [s, d]), say(d, 'saved', 1.2, 3.4, 'ok'), say(s, 'stopped, right here', 2.2, TT, 'bad'), TK('order paid', [[2.6, s.a], [3.6, [gv(-9, 5)[0], gv(-9, 5)[1], 3]]], 'bad'), say(q.sl(1), 'nothing ever arrives', 4.6, TT, 'bad'), say(d, 'paid, and nobody knows', 6, TT)];
          if (k === 1) return [link(s, d), link(d, q), s, d, q, go('order', 0.4, 1.8, [s, d]), go('message', 0.7, 1.8, [s, d]), say(d, 'one transaction, two rows', 2.6, 5.6, 'ok'), say(s, 'may stop now, no harm', 5.4, TT, 'ok')];
          const r = St.obj(9, -4.6, 'The postman', 'relay', { pal: 'hot' });
          if (k === 2) return [link(s, d, r, q), s, d, r, q, go('unsent?', 0.5, 1, [r, d]), go('77', 1.7, 1, [d, r]), go('order paid', 2.9, 1, [r, q.sl(0)]), q.job(0, 3.9, TT), say(q.sl(0), 'delivered', 3.9, 6, 'ok'), go('sent', 3.4, 0.8, [r, d], 'ok'), say(r, 'not sure? send it again', 5, TT, 'hot'), go('order paid', 5.6, 1, [r, q.sl(1)]), q.job(1, 6.6, TT, 'bad'), say(q.sl(1), 'maybe twice, never zero', 6.6, TT)];
          return [link(s, d, r, q), s, d, r, q, say(r, 'looks every second', 0.4, 2.8), go('', 1, 1, [d, r, q.sl(0)]), q.job(0, 3, TT), say(q.sl(0), 'a moment late', 3, TT), say(d, 'old rows are swept away', 4.8, TT, 'hot')];
        } },

      { tr: 13, title: "CQRS", tour: 'G', sum: "Writing and reading want different shapes. Give each its own, and keep them in step with events.",
        steps: [
          ["One table, two jobs", "Problem"],
          ["A side for writing, a side for reading", "Pattern",
            { t: ["", "Write side", "Read side"], r: [["Asks", "may I change this?", "show me this"], ["Shape", "small and strict", "wide and ready"], ["Copies", "one", "as many as you need"]], cap: "Command Query Responsibility Segregation. The idea is shorter than its name." }],
          ["A moment behind", "How it works"],
          ["Only where it hurts", "Trade-off",
            { t: ["Screen", "CQRS?"], r: [["Settings", "no: one small table"], ["Product list, seen all day", "yes"], ["Reports joined from nine tables", "yes"]], h: 0, cap: "Use it for one busy corner, not for the whole system." }]],
        scene: (k) => {
          const ad = St.obj(-17, -3, 'The seller', 'edit', { pal: 'dark' });
          if (k === 0) { const d = St.desk(0, 0.6, 'One big table', 'DB', 'PRODUCTS', ['41 columns', '9 joins', [[0, ''], [2.6, '`locked, please wait']]], { db: 1, h: 3.4, fx: [['bad', 2.6, TT]] }), ph = St.phone(15, 3, [[0, 'g-home'], [5.8, 'g-home']], 'Products', [[0, '~loading\u2026'], [4.8, '`waiting']], { icon: [[0, 'wait'], [4.8, 'bad']], label: 'A shopper' }); return [link(ad, d), link(ph, d), ad, d, ph, go('new price', 0.4, 1.4, [ad, d]), [0, 1, 2, 3].map((i) => go(i ? '' : 'list?', 0.8 + i * 0.6, 1.4, [ph, d])), say(d, 'one table for both', 1, 2.6), say(d, 'each one slows the other', 2.8, TT, 'bad')]; }
          const w = St.desk(-6, k === 3 ? -1 : -1.4, 'Write side', 'DB', 'RULES', [k === 2 ? [[0, 'price  249'], [1.2, '!price  239']] : 'price  239'], { db: 1, h: 2.1, fx: k === 1 ? [['hot', 1.4, 3]] : k === 2 ? [['hot', 1.2, 3]] : [] }), r = St.desk(7, 3.4, 'Read side', 'DB', 'READY TO SHOW', [k === 2 ? [[0, 'phone  249'], [5.4, '^phone  239']] : k === 1 ? [[0, 'phone  249'], [3.8, '^phone  239']] : 'phone  239'], { db: 1, h: 2.1, fx: k === 1 ? [['ok', 3.8, TT]] : k === 2 ? [['ok', 5.4, TT]] : [] });
          const ph = St.phone(18, 5.6, 'g-product', 'Price', k === 2 ? [[0, '249'], [3, '`249'], [6.6, '^239']] : k === 1 ? [[0, '249'], [6, '^239']] : '239', { icon: 'tag', label: 'A shopper' });
          if (k === 3) { const x = St.obj(-13, 0.6, 'Settings', 'simple', { fx: [['ok', 0.8, 4]] }), a = St.server(3, -3, 'Write', 'Write', { on: [4, TT] }), b = St.server(12, 1.6, 'Read', 'Read', { on: [4.6, TT] }); return [x, link(a, b), a, b, say(x, 'one table is perfect here', 0.8, TT, 'ok'), say(a, 'a busy corner', 4.4, TT, 'hot'), go('', 5.4, 1, [a, b]), say(b, 'two models, two bills', 5.6, TT)]; }
          const base = [link(ad, w, r, ph), ad, w, r, ph];
          if (k === 1) return base.concat([go('price 239', 0.3, 1.1, [ad, w]), say(w, 'is it allowed? yes', 1.4, 3.4, 'hot'), go('price changed', 2.6, 1.2, [w, r]), say(r, 'one row, all ready', 3.9, TT, 'ok'), go('price?', 4.4, 0.8, [ph, r]), go('239', 5.2, 0.8, [r, ph], 'ok')]);
          return base.concat([go('price 239', 0.1, 1.1, [ad, w]), go('price?', 2, 0.8, [ph, r]), go('249', 2.9, 0.6, [r, ph], 'bad'), say(ph, 'the old price, for a moment', 3.2, 6.2, 'bad'), go('price changed', 4, 1.4, [w, r]), go('239', 5.8, 0.8, [r, ph], 'ok'), say(w, 'the till asks this side', 6, TT, 'hot')]);
        } },

      { tr: 13, title: "Event Sourcing", tour: 'M', sum: "Do not store where you are. Store every step that brought you here, and work out the rest.",
        steps: [
          ["A number with no past", "Problem"],
          ["Keep the steps", "Pattern",
            { c: ["events = [", "    (\"charged\", +50_000),", "    (\"bought 5 GB\", -20_000),", "]", "", "balance = sum(amount for _, amount in events)"], h: [5], cap: "Teaching code. The balance is a result, not a fact you store." }],
          ["Travel in time", "How it works"],
          ["The bill", "Trade-off",
            { t: ["Trouble", "Answer"], r: [["Ten years of events to add up", "save a snapshot now and then"], ["A wrong event", "add a correcting one, never edit"], ["Old events, new code", "keep versions of every event"], ["Private data must be erased", "keep it outside the events"]], cap: "Great for money and orders. Too much for a settings page." }]],
        scene: (k) => {
          if (k === 0) { const d = St.desk(-2, 1, 'A wallet', 'DB', 'BALANCE', [[[0, '50,000'], [2, '!30,000']]], { db: 1, h: 2.1 }), c = St.phone(-16, 3, 'm-home', 'Balance', [[0, '50,000'], [2, '`30,000']], { icon: 'ring', label: 'A customer' }), s = St.obj(12, 1, 'Support', 'why?', { pal: 'dark' }); return [link(c, d, s), c, d, s, go('', 0.9, 1.1, [[gv(-2, -7)[0], gv(-2, -7)[1], 3], d]), say(c, 'where did it go?', 2.8, TT, 'bad'), go('why?', 4, 1.2, [s, d]), say(d, 'it only knows: 30,000', 5.2, TT, 'bad')]; }
          const ev = ['+50,000  charged', '-20,000  5 GB', '+10,000  gift'], tm = k === 1 ? [0.8, 2.4, 4] : [0, 0, 0], b = St.board(-7, 1, k === 3 ? 'Ten years of events' : 'What happened', 'EVENTS, NEVER CHANGED', k === 2 ? [[[0, '01 Mar  +50,000'], [2, '!01 Mar  +50,000']], [[0, '03 Mar  -20,000'], [3, '!03 Mar  -20,000']], [[0, '09 Mar  +10,000'], [3, '~09 Mar  +10,000']]] : k === 3 ? [[[0, '1 ... 9,000'], [2.6, '~1 ... 9,000']], [[0, ''], [2.6, '^snapshot: 40,000']], [[0, '9,001  -20,000']], [[5.4, '^9,002  +20,000']]] : ev.map((e, i) => [[tm[i], e]]), 8.6, k === 3 ? 4.1 : 3.4);
          const r = St.desk(11, 2, k === 2 ? 'On the 5th of March' : 'Worked out', 'View', 'BALANCE', [k === 1 ? [[0, '0'], [1.8, '50,000'], [3.4, '30,000'], [5, '^40,000']] : k === 2 ? [[0, '40,000'], [1.4, '~counting'], [4.6, '^30,000']] : [[0, '~adding 9,000...'], [3.6, '20,000'], [6.4, '^40,000']]], { h: 2.1, fx: k === 1 ? [['ok', 5, TT]] : k === 2 ? [['ok', 4.6, TT]] : [['ok', 3.6, TT]] });
          const base = [link(b, r), b, r];
          if (k === 1) return base.concat([tm.map((t, i) => go(['+50,000', '-20,000', '+10,000'][i], t + 0.1, 0.9, [b, r])), say(b, 'only ever added to', 1, 4.6), say(r, 'add them up', 5, TT, 'ok')]);
          if (k === 2) return base.concat([say(r, 'what was it on the 5th?', 0.4, 2.6), go('+50,000', 2.1, 1, [b, r]), go('-20,000', 3.2, 1, [b, r]), say(b, 'stop here', 3.4, 5.4, 'hot'), say(r, 'the past, exactly', 4.8, TT, 'ok')]);
          return base.concat([say(b, 'too many to add each time', 0.3, 2.6, 'bad'), go('snapshot', 2.7, 1, [b, r], 'ok'), say(b, 'start from here instead', 2.8, 5, 'ok'), go('+20,000', 5.4, 1, [b, r], 'ok'), say(b, 'a mistake is fixed by adding', 5.6, TT, 'hot')]);
        } },

      { tr: 14, title: "What is TOGAF?", tour: 'G', tl: 'See one big change, step by step', sum: "A shared way to plan the whole of an organisation, so that thirty teams end up building one city and not thirty.",
        steps: [
          ["A city, not a building", "Problem"],
          ["A method and a shared language", "Concept",
            { t: ["TOGAF is", "TOGAF is not"], r: [["a method for planning change", "a product you install"], ["shared words and templates", "a drawing tool"], ["something you adapt", "a law you obey line by line"]], h: 2, cap: "The Open Group Architecture Framework. The 10th Edition came out in 2022." }],
          ["Four layers of one plan", "How it works",
            { t: ["Layer", "Its question", "In an online shop"], r: [["Business", "what do we do, for whom?", "sell, deliver, take back"], ["Data", "what must we know?", "products, orders, customers"], ["Application", "which programs do the work?", "shop, search, payment"], ["Technology", "what do they run on?", "servers, network, cloud"]], cap: "Data and Application together are called Information Systems." }],
          ["What you hold at the end", "Practice",
            { t: ["Word", "Meaning", "Example"], r: [["Deliverable", "a document people sign", "the target plan"], ["Artifact", "one view inside it", "a map of programs"], ["Building block", "a part you can reuse", "\u201csign-in\u201d"]], cap: "Three words that sound alike and are not." }]],
        scene: (k) => {
          if (k === 0) { const N = [['Sales', -14, -5], ['Delivery', -3, -5.4], ['Finance', 9, -4.6], ['Support', -11, 4.4], ['Marketing', 1.5, 4.8], ['Stores', 13, 4]], t = N.map(([n, u, v], i) => St.server(u, v, n, n.length > 8 ? 'Market' : n, { on: [i * 0.45, TT], fx: [['bad', 4.6 + i * 0.12, TT]] })); return [t, t.map((x, i) => say(x, 'its own customer list', 3 + i * 0.1, i === 1 || i === 4 ? 4.6 : 3.05)).filter((x, i) => i === 1 || i === 4), say(t[1], 'six lists of the same people', 4.8, TT, 'bad'), go('?', 5.4, 1.2, [t[0], t[5]], 'bad'), go('?', 6, 1.2, [t[3], t[2]], 'bad')]; }
          if (k === 1) { const c = St.board(0, 3.4, 'TOGAF', 'WHAT IS INSIDE', [[[1.6, '!a method, step by step']], [[3.2, 'shared words']], [[4.6, 'templates and advice']]], 9, 3.4), t = [['Business', -15, -2], ['Architects', 0, -5.4], ['Builders', 15, -2]].map(([n, u, v], i) => St.obj(u, v, n, ['why', 'what', 'how'][i], { size: 15, fx: [['ok', 6 + i * 0.2, TT]] })); return [t.map((x) => link(x, c)), t, c, say(c, 'one book, many readers', 0.6, 3.6), t.map((x, i) => go('', 5 + i * 0.2, 1.2, [c, x])), say(t[1], 'now they mean the same thing', 6.4, TT, 'ok')]; }
          if (k === 2) { const L = [['Technology', 'servers, network'], ['Application', 'shop, search, payment'], ['Data', 'products, orders'], ['Business', 'sell, deliver, take back']], o = L.map(([n, e], i) => { const t = 0.5 + (3 - i) * 1.7; return [B(-7, -4.6, i * 2.7, 14, 7, 0.9, 'cream', { face: n + ':  ' + e, size: 14.5, fx: [['hot', t, i ? t + 1.7 : 6.8]] })]; }), a = (i, t) => [7, -1, i * 2.7 + 0.9]; return [o, TK('', [[0.6, a(3)], [2.2, a(3)], [3.2, a(2)], [4.2, a(1)], [5.4, a(0)]]), say([-7, -4.6, 9.2], 'start from why', 0.6, 2.4, 'hot'), say([-7, -4.6, 9.2], 'each layer serves the one above', 6.4, TT, 'ok')]; }
          const d = St.board(-12, 0, 'Deliverable', 'THE TARGET PLAN', ['signed by: board', 'pages: as few', 'as possible'], 7, 3.4), a = St.board(1.5, 1.4, 'Artifact', 'MAP OF PROGRAMS', ['shop -> payment', 'shop -> search'], 6.6, 2.8), b = St.obj(13, 1.6, 'Building block', 'SIGN-IN', { pal: 'hot', size: 13 }); return [link(d, a, b), d, a, b, say(d, 'what people agree on', 0.6, 3), go('', 2.4, 1, [d, a]), say(a, 'one picture inside it', 3.2, 5.6), go('', 5, 1, [a, b]), say(b, 'a part used again and again', 6, TT, 'hot')];
        } },

      { tr: 14, title: "TOGAF at work: the ADM", tour: 'G', tl: 'See one big change, step by step', sum: "The Architecture Development Method: a circle of small steps from \u201cwhy change?\u201d to \u201cdid it work?\u201d, and round again.",
        steps: [
          ["A circle, not a line", "Concept",
            { t: ["Phase", "Its question"], r: [["Preliminary", "are we ready to plan?"], ["A  Vision", "where are we going, and who agrees?"], ["B, C, D  Business, systems, technology", "what is missing?"], ["E, F  Solutions, migration", "in which steps?"], ["G  Governance", "are we building what we agreed?"], ["H  Change", "is it still right?"]], cap: "Requirements sit in the middle and speak to every phase." }],
          ["Draw today, draw tomorrow", "How it works",
            { t: ["", "Today", "Tomorrow", "Gap"], r: [["Business", "sells phones", "sells everything", "new sellers"], ["Data", "phone models", "any product", "one product model"], ["Application", "one big shop", "separate parts", "catalog, search"], ["Technology", "one server", "many copies", "a platform"]], cap: "A teaching example, not a real client document." }],
          ["From gap to finished work", "Practice"],
          ["Take only what you need", "Trade-off",
            { t: ["Healthy", "Unhealthy"], r: [["a plan on a few pages", "a binder nobody opens"], ["short circles", "one circle a year"], ["architects near the teams", "a tower that sends orders"]], h: 0, cap: "The method itself says: adapt it. It does not demand a fixed order." }]],
        scene: (k) => {
          const PHN = [['A', 'Vision'], ['B', 'Business'], ['C', 'Systems'], ['D', 'Technology'], ['E', 'Solutions'], ['F', 'Migration'], ['G', 'Governance'], ['H', 'Change']];
          if (k === 0 || k === 3) { const t0 = (i) => 1.9 + i * 0.52, ring = PHN.map(([l, n], i) => { const q = (-90 + i * 45) * Math.PI / 180, used = [0, 1, 2, 4, 6].indexOf(i) >= 0; return St.obj(13.5 * Math.cos(q), 6.2 * Math.sin(q) + 0.4, n, l, { size: 22, h: 1.8, fx: k === 0 ? [['hot', t0(i), t0(i) + 0.75]] : used ? [['ok', 1 + i * 0.5, TT]] : [['off', 1.2, TT]] }); }), c = St.obj(0, 0.4, 'Requirements', 'needs', { pal: 'hot', size: 13, h: 1.4 }), pre = St.obj(-19, -6, 'Preliminary', 'ready?', { pal: 'dark', size: 12, h: 1.4, fx: k === 0 ? [['hot', 0.4, 1.6]] : [] });
            const rd = ring.map((r, i) => link(r, ring[(i + 1) % 8]));
            if (k === 0) return [rd, link(pre, ring[0]), ring, c, pre, go('', 0.9, 1, [pre, ring[0]]), TK('', ring.map((r, i) => [t0(i) + 0.1, r.a]).concat([[t0(8) + 0.1, ring[0].a]])), say(c, 'asked at every step', 3, 6.2), say(ring[0], 'and round again', 6.6, TT, 'ok')];
            return [rd, ring, c, say(ring[0], 'a small change: five steps', 1, 4.4, 'ok'), say(ring[7], 'skipped, on purpose', 4.2, 5.9), TK('', [0, 1, 2, 4, 6].map((n, i) => [1.4 + i * 0.7, ring[n].a]).concat([[5.2, ring[0].a]])), say(ring[0], 'weeks, not years', 6, TT, 'hot')]; }
          if (k === 1) { const L = ['Technology', 'Application', 'Data', 'Business'], tw = (u, v, lab, pal, t) => { const [x, y] = gv(u, v), i = I(x - 3.4, y - 2.8, 6.8, 5.6, lab); return grp([i].concat(L.map((n, j) => B(x - 2.8, y - 2.2, j * 1.75, 5.6, 4.4, 1.1, j === 1 || j === 3 ? pal : 'cream', { face: n, size: 13, on: [t + (3 - j) * 0.35, TT] }))), [x, y, 6.5], { g: i.a }); }, a = tw(-13, 0.6, 'Today', 'cream', 0), b = tw(12, 0.6, 'Tomorrow', 'ok', 2), g = [['New sellers', 5.8], ['One product model', 4], ['Split the shop', 2.2]].map(([n, z], i) => TK(n, [[4.4 + i * 0.7, [gv(-5, 0.6)[0], gv(-5, 0.6)[1], z]], [5.8 + i * 0.7, [gv(3, 0.6)[0], gv(3, 0.6)[1], z]]], 'hot')); return [link(a, b), a, b, g, say(a, 'the baseline', 0.6, 4), say(b, 'the target', 3.2, TT, 'ok'), say([gv(-0.5, 0.6)[0], gv(-0.5, 0.6)[1], 7.4], 'the gap: this is the work', 4.6, TT, 'hot')]; }
          const g = St.board(-15, -1, 'E: the gaps', 'TO DO', ['new sellers', 'product model', 'split the shop'], 6.6, 3.4), st = [0, 1, 2].map((i) => St.obj(-1.5 + i * 7.6, -3.4 + i * 1, 'F: step ' + (i + 1), String(i + 1), { size: 22, h: 1.2 + i * 0.7, pal: 'cream', on: [1.6 + i * 0.6, TT], fx: [['ok', 4.6 + i * 0.9, TT]] })), c = St.obj(1.5, 6, 'G: governance', 'agreed?', { pal: 'hot', on: [4.2, TT] }), h = St.obj(14, 6.6, 'H: change', 'right?', { pal: 'dark', on: [6.8, TT] });
          return [link(g, st[0], st[1], st[2]), link(c, st[1]), link(h, st[2]), g, st, c, h, go('', 0.8, 1, [g, st[0]]), say(st[1], 'each step works on its own', 3, 4.6, 'ok'), [0, 1, 2].map((i) => go('', 4.3 + i * 0.8, 0.8, [c, st[i]])), say(h, 'the world changed? start again', 7, TT, 'hot')];
        } },
