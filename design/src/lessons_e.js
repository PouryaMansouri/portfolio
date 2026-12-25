
      { tr: 10, title: "Strategy", tour: 'G', sum: "Several ways to do one job, each in its own small box, so you can swap the way without touching the job.",
        steps: [
          ["The if that keeps growing", "Problem",
            { c: ["def shipping(order, way):", "    if way == \"courier\":  return 90_000", "    elif way == \"post\":   return 40_000 + order.kg * 5_000", "    elif way == \"pickup\": return 0", "    elif way == \"night\":  \u2026          # and the next one", "    elif \u2026"], h: [4], cap: "Teaching code, example prices. Every new way opens this file again." }],
          ["One way, one box", "Pattern"],
          ["Choose while it runs", "Code",
            { c: ["def courier(order): return 90_000", "def post(order):    return 40_000 + order.kg * 5_000", "def pickup(order):  return 0", "", "WAYS = {\"courier\": courier, \"post\": post,", "        \"pickup\": pickup}", "", "price = WAYS[choice](order)     # no if anywhere"], h: [7], cap: "Teaching code. In Python a plain function is enough; no class is needed." }],
          ["When an if is fine", "Trade-off",
            { t: ["Signs", "Choose"], r: [["Two ways, and they never change", "a plain if"], ["New ways keep arriving", "strategies"], ["Each way needs its own tests", "strategies"]], h: 0, cap: "A pattern is a cost. Pay it when the ways really vary." }]],
        scene: (k) => {
          if (k === 0) { const b = St.board(-6, 1, 'One function', 'SHIPPING PRICE', [[[0, 'if courier']], [[1.4, 'elif post']], [[2.6, 'elif pickup']], [[3.8, '!elif night']], [[5, '!elif same day']], [[6.2, '`elif ... again']]], 7, 5.6), c = [St.obj(9, -3, 'Monday', 'post'), St.obj(12, 3.6, 'Friday', 'night')]; return [c.map((x) => link(x, b)), b, c, go('change it', 1, 1.2, [c[0], b]), go('change it', 3.2, 1.2, [c[1], b]), say(b, 'the same file, every time', 6.2, TT, 'bad')]; }
          if (k === 3) { const a = St.board(-9, -0.6, 'Two ways, forever', 'IF', ['if member: 0', 'else: 40,000'], 6.4, 2.7), W3 = ['A', 'B', 'C'].map((n, i) => St.obj(5 + i * 5.5, -2 + i * 3, 'Way ' + n, n, { size: 18, pal: 'hot', on: [4 + i * 0.8, TT] })); return [a, W3, say(a, 'leave it alone', 0.8, TT, 'ok'), say(W3[1], 'new ones keep coming', 5.6, TT, 'hot')]; }
          const o = k === 1 ? St.obj(-14, 1, 'Checkout', 'price?') : St.phone(-15, 3, [[0, 'g-product'], [5, 'g-laptop']], 'Shipping', [[0, '~choose'], [2.4, '40,000'], [6.4, '^free']], { icon: 'tag', label: 'The shop' }), sl = k === 1 ? [gv(-3.5, 1)[0], gv(-3.5, 1)[1], 0] : null, N = [['Courier', '90,000', -5], ['Post', '40,000', 0.8], ['Pickup', 'free', 6.6]];
          const bx = N.map(([n, f, v], i) => St.obj(11 + v * 0.35, v, n, f, { pal: 'hot', fx: k === 2 ? (i === 1 ? [['ok', 1.9, 4]] : i === 2 ? [['ok', 5.9, TT]] : []) : [] }));
          if (k === 1) { const socket = St.obj(-3.5, 1, 'The empty place', '', { h: 0.4, pal: 'dark', L: 0.5 }), d = bx.map((b, i) => { const [ux, uy] = [gv(-3.5, 1)[0] - gv(11 + N[i][2] * 0.35, N[i][2])[0], gv(-3.5, 1)[1] - gv(11 + N[i][2] * 0.35, N[i][2])[1]], t = 0.8 + i * 2.6; return grp([b[0], slide(b[1], [[t, [0, 0, 0]], [t + 1, [ux, uy, 0.4]], [t + 2, [ux, uy, 0.4]]].concat(i < 2 ? [[t + 2.9, [0, 0, 0]]] : []))], b.a, { g: b.g }); }); void sl;
            return [link(o, socket), o, socket, d, say([sl[0], sl[1], 2.8], '90,000', 1.8, 2.9), say([sl[0], sl[1], 2.8], '40,000', 4.4, 5.5), say([sl[0], sl[1], 2.8], 'free', 7, TT, 'ok'), say(o, 'the checkout never changes', 2, TT, 'ok')]; }
          return [bx.map((b) => link(o, b)), o, bx, go('post', 0.7, 1.2, [o, bx[1]]), go('40,000', 2, 0.9, [bx[1], o], 'ok'), go('pickup', 4.6, 1.2, [o, bx[2]]), go('0', 6, 0.9, [bx[2], o], 'ok'), say(o, 'you choose, the code follows', 3, TT, 'hot')];
        } },

      { tr: 10, title: "Observer", tour: 'W', sum: "Let anyone who cares sign up for the news, so the one who makes the news never needs a list of names.",
        steps: [
          ["The scorer who knows everyone", "Problem"],
          ["Sign up for the news", "Pattern"],
          ["In code", "Code",
            { c: ["class Match:", "    def __init__(self): self.fans = []", "    def subscribe(self, f): self.fans.append(f)", "    def goal(self, team):", "        self.score[team] += 1", "        for f in self.fans: f(self)     # tell everyone", "", "match.subscribe(table.update)", "match.subscribe(phones.notify)"], h: [5], cap: "Teaching code. Match has no idea what a table or a phone is." }],
          ["What can go wrong", "Trade-off",
            { t: ["Trouble", "Answer"], r: [["One slow listener holds up the rest", "put it on a queue"], ["Nobody unsubscribes", "remove listeners when they close"], ["Nobody can see who reacts to what", "name events well, and log them"]], h: 0, cap: "Between services, the same idea is called publish and subscribe." }]],
        scene: (k) => {
          const m = St.desk(-11, 0.6, 'The match', 'Match', 'SCORE', [k === 2 ? [[0, '1 - 1'], [1.4, '!2 - 1']] : [[0, '1 - 1'], [k === 0 ? 0.8 : 3.6, '!2 - 1']]], { h: 2.1 }), N = [['The table', 'table', -5.6], ['Phones', 'phones', 0], ['Statistics', 'stats', 5.6]], tb = (f) => N.map(([l, n, v], i) => St.obj(10 + v * 0.5, v, l, n, f ? f(i) : {}));
          if (k === 0) { const r = tb((i) => (i === 2 ? { on: [4.6, TT], fx: [['hot', 4.6, TT]] } : {})); return [r.map((x) => link(m, x)), m, r, go('table.update', 1, 1.3, [m, r[0]]), go('phones.send', 2.3, 1.3, [m, r[1]]), say(m, 'I call each one by name', 0.8, 4.4), say(r[2], 'a new part arrives', 4.8, TT, 'hot'), say(m, 'so the match code changes', 6, TT, 'bad')]; }
          if (k === 3) { const r = tb((i) => (i === 1 ? { fx: [['bad', 2.2, 5]] } : i === 2 ? { fx: [['off', 1, 5.4], ['ok', 6.6, TT]] } : { fx: [['ok', 1.8, TT]] })), q = St.tray(1.5, 6.4, 'Queue', 3); return [r.map((x) => link(m, x)), m, r, q, go('goal', 0.4, 1.2, [m, r[0]]), go('goal', 1, 1.2, [m, r[1]]), say(r[1], 'slow today', 2.2, 5, 'bad'), say(r[2], 'still waiting for its turn', 2.8, 5, 'bad'), go('goal', 5.2, 0.8, [m, q.sl(0)]), q.job(0, 6, TT), go('goal', 5.6, 1, [m, r[2]], 'ok'), say(q.sl(0), 'slow work waits here', 6.2, TT, 'ok')]; }
          const r = tb((i) => ({ fx: [['ok', k === 1 ? 5 + i * 0.25 : 2.9 + i * 0.25, TT]] }));
          if (k === 1) return [r.map((x) => link(m, x)), m, r, r.map((x, i) => go('subscribe', 0.3 + i * 0.7, 1.2, [x, m], 'dark')), say(m, '3 are listening', 2.8, 4), r.map((x, i) => go('goal!', 3.8 + i * 0.25, 1.2, [m, x])), say(m, 'I only say: goal', 4.2, TT, 'hot')];
          return [r.map((x) => link(m, x)), m, r, go('goal', 0.4, 0.9, [[gv(-20, 3)[0], gv(-20, 3)[1], 2], m]), r.map((x, i) => go('', 1.7 + i * 0.25, 1.2, [m, x])), say(r[0], 'moves you up', 3.2, TT, 'ok'), say(r[1], 'buzzes', 3.6, TT, 'ok'), say(r[2], 'counts one more', 4, TT, 'ok')];
        } },

      { tr: 10, title: "Command", tour: 'G', sum: "Turn an action into a thing you can hold: keep it, line it up, write it down, and take it back.",
        steps: [
          ["A click that leaves no trace", "Problem"],
          ["The action becomes a thing", "Pattern"],
          ["Undo", "Code",
            { c: ["class SetPrice:", "    def __init__(self, item, new): self.item, self.new = item, new", "    def do(self):", "        self.old = self.item.price     # remember", "        self.item.price = self.new", "    def undo(self):", "        self.item.price = self.old", "", "history.append(cmd); cmd.do()", "history.pop().undo()"], h: [3, 6], cap: "Teaching code. The command carries what it needs to go back." }],
          ["What cannot be taken back", "Trade-off",
            { t: ["Command", "Undo"], r: [["Change a price", "put the old one back"], ["Send an SMS", "not possible: send a correction"], ["Take a payment", "a second action: a refund"]], h: 1, cap: "For some actions, \u201cundo\u201d is a new action that makes it right." }]],
        scene: (k) => {
          const shop = St.desk(11, 0.4, 'The shop', 'Shop', 'PRICE', [k === 0 ? [[0, '249'], [1.8, '`24']] : k === 1 ? [[0, '249'], [4.2, '239']] : k === 2 ? [[0, '249'], [1.6, '`24'], [6, '^249']] : [[0, '249']]], { h: 2.1, fx: k === 0 ? [['bad', 1.8, TT]] : k === 2 ? [['bad', 1.6, 6], ['ok', 6, TT]] : [] });
          if (k === 0) { const a = St.obj(-13, 1, 'Someone', 'you', { pal: 'dark' }); return [link(a, shop), a, shop, go('price = 24', 0.4, 1.4, [a, shop]), say(shop, 'a missing 9', 1.8, 4.4, 'bad'), say(a, 'what was it before?', 4.4, TT, 'bad'), say(shop, 'nobody wrote it down', 5.4, TT, 'bad')]; }
          if (k === 3) { const a = St.obj(-12, -4.4, 'Change a price', 'price', { fx: [['ok', 1.2, TT]] }), b = St.tower(-1, 0.6, 'Send an SMS', { fx: [['bad', 3.6, TT]] }), c = St.obj(10, 5.6, 'Take a payment', 'pay', { fx: [['hot', 6.2, TT]] }); return [a, b, c, say(a, 'can be taken back', 1.2, TT, 'ok'), TK('Hello Sara', [[2.6, b.a], [3.8, [gv(8, -3)[0], gv(8, -3)[1], 5]]], 'bad'), say(b, 'already on her phone', 3.8, TT, 'bad'), say(c, 'undo is a refund', 6.2, TT, 'hot')]; }
          const a = St.obj(-15, 0.4, 'The button', 'click', { pal: 'dark' }), h = St.tray(-1, 5.6, 'History', 4), c = St.obj(-3, -2.4, 'The command', 'SET 239', { pal: 'hot', on: k === 1 ? [1.6, TT] : null });
          if (k === 1) return [link(a, c, shop), link(c, h), a, c, h, shop, go('', 0.5, 1, [a, c]), say(c, 'do, undo, and what it needs', 1.7, 4.2, 'hot'), go('do', 3, 1.1, [c, shop]), go('keep it', 4.6, 1, [c, h.sl(0)]), h.job(0, 5.6, TT), h.job(1, 0, TT, 'dark'), h.job(2, 0, TT, 'dark'), say(h.sl(1), 'what happened, in order', 5.8, TT, 'ok')];
          return [link(a, h), link(h, shop), a, h, shop, h.job(0, 0.9, 5.2, 'bad'), h.job(1, 0, TT, 'dark'), h.job(2, 0, TT, 'dark'), go('24', 0.5, 1.1, [h.sl(0), shop], 'bad'), say(shop, 'oh no', 1.7, 3.6, 'bad'), go('undo', 3, 1.2, [a, h.sl(0)]), say(h.sl(0), 'I remember: 249', 4.2, 6, 'hot'), go('249', 5, 1, [h.sl(0), shop], 'ok'), say(shop, 'back to normal', 6.2, TT, 'ok')];
        } },

      { tr: 10, title: "State", tour: 'G', sum: "A thing that behaves differently at each stage of its life, without a pile of flags that can disagree.",
        steps: [
          ["Flags that disagree", "Problem",
            { c: ["order.paid      = False", "order.shipped   = True       # how?", "order.delivered = False"], h: [1], cap: "Three yes-or-no flags allow eight mixes. Only four of them make sense." }],
          ["One stage at a time", "Pattern"],
          ["The stage gives the answer", "Code",
            { c: ["class Paid:", "    def cancel(self, order):", "        order.refund()", "        order.state = Cancelled()", "", "class Shipped:", "    def cancel(self, order):", "        raise Error(\"it is on the way\")", "", "order.state.cancel(order)      # no if"], h: [9], cap: "Teaching code. The same call, a different answer at each stage." }],
          ["Draw it before you code it", "Practice",
            { t: ["From", "May go to"], r: [["New", "Paid, Cancelled"], ["Paid", "Shipped, Cancelled"], ["Shipped", "Delivered"], ["Delivered", "nothing"]], cap: "If this table is short and never grows, a simple list of allowed moves is enough." }]],
        scene: (k) => {
          if (k === 0) { const b = St.board(-7, 1, 'One order', 'FLAGS', ['paid       no', [[0, 'shipped    no'], [2, '`shipped    yes']], 'delivered  no'], 7.2, 3.4), p = St.obj(9, 1, 'A parcel', 'BOX', { pal: 'hot', on: [2.6, TT], size: 14 }); return [link(b, p), b, p, go('', 2, 0.8, [b, p], 'bad'), say(p, 'sent, but never paid for', 2.8, TT, 'bad'), say(b, 'three flags, eight mixes', 5.4, TT)]; }
          const N = ['New', 'Paid', 'Shipped', 'Delivered'], at = k === 1 ? [0, 2, 4.2, 6.4] : k === 2 ? [0, 0, 4.4, 99] : [0, 1.4, 2.8, 4.2], s = N.map((n, i) => St.obj(-15 + i * 9.6, -1.6 + i * 1.2, n, n.toUpperCase(), { size: 11.5, fx: k === 1 ? [['hot', at[i], i < 3 ? at[i + 1] : TT]] : k === 2 ? (i === 1 ? [['hot', 0.2, 4.2]] : i === 2 ? [['hot', 4.4, TT]] : []) : [['hot', at[i], TT]] }));
          const base = [link(s[0], s[1], s[2], s[3]), s];
          if (k === 1) return base.concat([go('pay', 1.2, 0.8, [s[0], s[1]]), go('send', 3.4, 0.8, [s[1], s[2]]), go('arrive', 5.6, 0.8, [s[2], s[3]], 'ok'), say(s[0], 'an order is always in one place', 0.3, 2.6), say(s[2], 'and never in two', 4.4, 6.4), say(s[3], 'done', 6.5, TT, 'ok')]);
          const x = St.obj(-3, 7.4, 'Cancelled', 'STOP', { pal: 'dark', fx: k === 2 ? [['ok', 2.4, 4.4]] : [] });
          if (k === 2) return base.concat([link(s[1], x), x, go('cancel', 0.4, 0.9, [[gv(-11, 6)[0], gv(-11, 6)[1], 2], s[1]]), go('refund', 1.5, 1, [s[1], x], 'ok'), say(s[1], 'paid: yes, and money back', 1.4, 4.2, 'ok'), go('cancel', 4.8, 0.9, [[gv(7, 7.4)[0], gv(7, 7.4)[1], 2], s[2]]), say(s[2], 'shipped: too late', 5.8, TT, 'bad')]);
          return base.concat([link(s[0], x), link(s[1], x), x, say(s[0], 'may go to paid, or stop', 0.4, 2.6), say(s[1], 'may go to shipped, or stop', 2.8, 5), say(s[2], 'only forward from here', 5.2, TT, 'hot'), go('', 1, 1.2, [s[0], x], 'dark'), go('', 3.2, 1.2, [s[1], x], 'dark'), go('', 5.6, 1.2, [s[2], s[3]], 'ok')]);
        } },

      { tr: 10, title: "Chain of Responsibility", tour: 'M', sum: "Pass a request along a line of small checks. Each one deals with it, or hands it to the next.",
        steps: [
          ["One function, every check", "Problem"],
          ["Pass it along", "Pattern"],
          ["In code", "Code",
            { c: ["def token(req, next):", "    if not valid(req.token): return 401", "    return next(req)", "", "def limit(req, next):", "    if too_many(req.user): return 429", "    return next(req)", "", "app = chain(token, limit, check_body, buy)"], h: [1, 8], cap: "Teaching code. Most web frameworks call these links \u201cmiddleware\u201d." }],
          ["The order, and the end", "Trade-off",
            { t: ["Rule", "Why"], r: [["Cheap checks first", "most bad requests stop early"], ["Security before work", "nothing runs for a stranger"], ["Someone must answer last", "or the request is lost in silence"]], h: 2, cap: "A chain with no last link is a hole in the floor." }]],
        scene: (k) => {
          if (k === 0) { const b = St.board(1, 1, 'handle_request', 'ONE FUNCTION', ['token?', [[0.8, 'limit?']], [[1.6, 'body ok?']], [[2.4, 'blocked user?']], [[3.2, 'log it']], [[4, '!and then: buy']]], 7.6, 5.6), a = St.obj(-13, 1, 'A new check', 'check', { pal: 'dark', on: [5, TT] }); return [link(a, b), b, a, say(b, 'six jobs, one long function', 1, 4.8), go('where?', 5.2, 1.4, [a, b]), say(b, 'somewhere in the middle...', 6.6, TT, 'bad')]; }
          const N = [['Who are you?', 'TOKEN'], ['Too often?', 'LIMIT'], ['Is it complete?', 'BODY']], ord = k === 3 ? [1, 0, 2] : [0, 1, 2], g = N.map(([l, f], i) => St.gate(-9 + i * 9, 0.4 + i * 0.4, l, { face: f, fx: k === 1 ? [['ok', 1.3 + i * 0.95, 4.2]].concat(i === 1 ? [['bad', 6.3, TT]] : []) : k === 2 ? (i === 0 ? [['bad', 1.4, 3.4], ['ok', 4.8, TT]] : [['ok', 4.8 + i * 0.8, TT]]) : [['hot', 0.6 + i * 1.4, 0.6 + i * 1.4 + 1.6]] })), a = St.obj(-18, 0, 'A request', 'buy', { pal: 'dark' }), e = St.server(18.5, 1.6, 'The work', 'Buy', { fx: k === 1 ? [['ok', 4.2, 5.6]] : k === 2 ? [['ok', 7.2, TT]] : [['ok', 5, TT]] }); void ord;
          const base = [link(a, g[0], g[1], g[2], e), a, g, e];
          if (k === 1) return base.concat([go('buy', 0.4, 0.95, [a, g[0], g[1], g[2], e]), say(g[0], 'fine, next', 1.4, 2.6, 'ok'), say(g[1], 'fine, next', 2.4, 3.6, 'ok'), go('buy', 4.6, 0.9, [a, g[0], g[1]]), say(g[1], 'too many: I answer this one', 6.4, TT, 'bad'), go('429', 6.8, 0.8, [g[1], g[0], a], 'bad')]);
          if (k === 2) return base.concat([go('no token', 0.4, 1, [a, g[0]]), go('401', 1.6, 1, [g[0], a], 'bad'), say(g[0], 'it stops right here', 1.5, 3.4, 'bad'), go('buy', 3.8, 0.85, [a, g[0], g[1], g[2], e]), say(e, 'only good requests arrive', 7.2, TT, 'ok')]);
          return base.concat([say(g[0], 'cheap: a look at a card', 0.6, 2.6), say(g[1], 'cheap: a counter', 2.2, 4), say(g[2], 'costs more: read it all', 3.6, 5.4), say(e, 'and someone always answers', 5.4, TT, 'ok'), go('', 0.6, 1.3, [a, g[0], g[1], g[2], e])]);
        } },

      { tr: 10, title: "Template Method", tour: 'W', sum: "Write the recipe once, with a few blanks in it, and let each version fill in only its own blanks.",
        steps: [
          ["The same recipe, copied", "Problem"],
          ["Fixed steps, open blanks", "Pattern"],
          ["In code", "Code",
            { c: ["class Import:", "    def run(self):                 # the recipe, fixed", "        rows = self.read()", "        good = [r for r in rows if self.check(r)]", "        save(good); report(len(good))", "    def check(self, r): return True  # a default", "", "class FromFile(Import):", "    def read(self): return open_csv(self.path)", "", "class FromFeed(Import):", "    def read(self): return self.api.matches()"], h: [1, 8, 11], cap: "Teaching code. The parent calls the child, not the other way round." }],
          ["What it costs", "Trade-off",
            { t: ["", "Template Method", "Strategy"], r: [["Swaps", "some steps", "the whole way"], ["Chosen", "when you write the class", "while it runs"], ["Joined by", "inheritance", "handing it over"]], h: 1, cap: "If you need to swap while the program runs, choose Strategy." }]],
        scene: (k) => {
          const step = (u, v, n, o) => St.obj(u, v, n, n.toLowerCase(), o), N = ['Read', 'Check', 'Save', 'Report'];
          if (k === 0) { const a = N.map((n, i) => step(-14 + i * 8.6, -4.6 + i * 0.4, n, { fx: i === 1 ? [['bad', 1.8, 4], ['ok', 4, TT]] : [] })), b = N.map((n, i) => step(-12 + i * 8.6, 4.4 + i * 0.4, n, { fx: i === 1 ? [['bad', 1.8, TT]] : [] })); return [link(a[0], a[3]), link(b[0], b[3]), a, b, say(a[0], 'from a file', 0.3, TT), say(b[0], 'from a feed', 0.6, TT), say(a[1], 'the bug is fixed here', 4, TT, 'ok'), say(b[1], 'and forgotten here', 5.6, TT, 'bad')]; }
          if (k === 3) { const p = St.obj(-10, -2, 'Parent', 'recipe', { pal: 'hot', fx: [['bad', 3.8, TT]] }), c = [St.obj(2, -5, 'Child one', 'file', { fx: [['bad', 5, TT]] }), St.obj(5, 1, 'Child two', 'feed', { fx: [['bad', 5.2, TT]] }), St.obj(8, 7, 'Child three', 'test', { fx: [['bad', 5.4, TT]] })]; return [c.map((x) => link(p, x)), p, c, say(p, 'one recipe, shared', 0.6, 3.6, 'ok'), say(p, 'change it carelessly...', 3.8, TT, 'hot'), c.map((x, i) => go('', 4 + i * 0.2, 1, [p, x], 'bad')), say(c[1], '...and every child feels it', 5.4, TT, 'bad')]; }
          const r = N.map((n, i) => { const blank = i === 0; return step(-14 + i * 9.2, 1.4 + i * 0.4, n, blank ? { h: 0.5, pal: 'dark', fx: [] } : { pal: 'cream', fx: [['ok', (k === 1 ? 3.4 : 2) + i * 0.8, k === 1 ? 5.2 : TT]] }); }), [bx, by] = gv(-14, 1.4), f = B(bx - 1.25, by - 1.25, 0.5, 2.5, 2.5, 1.9, 'hot', { face: k === 1 ? [[0, 'file'], [5, 'feed']] : 'file', size: 13, d: bx + by + 3 }), sf = slide(f, k === 1 ? [[-1, [-7, 0, 2]], [0.6, [-7, 0, 2]], [1.8, [0, 0, 0]], [4.6, [0, 0, 0]], [5, [-7, 0, 2]], [6, [0, 0, 0]]] : [[0, [0, 0, 0]]]);
          if (k === 1) return [link(r[0], r[3]), r, sf, say([bx, by, 2.6], 'the only blank', 1.9, 3.8, 'hot'), go('', 2.2, 0.8, [r[0], r[1], r[2], r[3]]), say(r[2], 'these never change', 2.6, 5, 'ok'), go('', 6.2, 0.8, [r[0], r[1], r[2], r[3]]), say([bx, by, 2.6], 'another blank, same recipe', 6.1, TT, 'hot')];
          return [link(r[0], r[3]), r, sf, go('run()', 0.3, 0.7, [[gv(-22, 4)[0], gv(-22, 4)[1], 2], [bx, by, 2.4]]), go('rows', 1.2, 0.8, [[bx, by, 2.4], r[1], r[2], r[3]]), say([bx, by, 2.6], 'the recipe calls you', 1.2, TT, 'hot'), say(r[3], '412 rows saved', 3.8, TT, 'ok')];
        } },
