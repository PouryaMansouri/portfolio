// reels 17 to 24: creating objects, fitting parts together
const grp = (l, a, o) => Object.assign(l, { a }, o || {});
const fz = (f, m) => Math.min(m || 15, 56 / (.62 * Math.max(...(typeof f === 'string' ? [f] : f.map((v) => v[1])).map((x) => x.length))));
const K = (u, v, label, face, pal, o) => S.block(u, v, label, face, Object.assign({ pal: pal || 'cream', size: fz(face) }, o || {}));
const BIO = 'Play the lesson yourself. The link’s in my bio.';
// a slab in a pile: k = 0 is the lowest
const slab = (k, face, pal, o) => B(-4.6, -3.4, k * 1.75, 9.6, 6.6, .8, pal || 'cream', Object.assign({ face, size: 14, L: 1, d: k * 40 }, o || {}));
// n small workers on one island
const crew = (u, v, label, n, cols, fx) => { const [x, y] = G(u, v), rows = Math.ceil(n / cols), w = cols * 1.75 + .9, d = rows * 1.75 + .9, i = I(x - w / 2, y - d / 2, w, d, label), b = []; for (let k = 0; k < n; k++) b.push(B(x - w / 2 + .6 + (k % cols) * 1.75, y - d / 2 + .55 + Math.floor(k / cols) * 1.75, 0, 1.3, 1.3, 1.5, 'cream', { fx: fx ? fx(k) : [] })); return grp([i, b], [x, y, 1.7], { g: i.a, at: (k) => [x - w / 2 + 1.25 + (k % cols) * 1.75, y - d / 2 + 1.2 + Math.floor(k / cols) * 1.75, 1.6] }); };

REEL(17, { slug: 'three-places', scenes: [
  { say: ['One small change.', '*Three places to fix.'],
    draw: (at) => { const t = at('three'), N = [['Checkout', 'pay', -5, -3.6], ['Login', 'code', 1, 1.6], ['Bills', 'bill', -4.4, 7]], c = K(7, 7.4, 'The change', 'v2', 'hot', { size: 22 }), k = N.map(([l, f, u, v], i) => K(u, v, l, f, 'cream', { fx: [['bad', t + i * .3, TT]] }));
      return [k.map((x) => link(c, x)), c, k, k.map((x, i) => go('', t - .6 + i * .3, .6, [c, x])), k.map((x, i) => note(x, 'open, change, test', t + i * .3, TT, 'bad'))]; } },
  { fade: .5, say: ['Three parts of the app send a text,', '*and each one builds its own sender.'],
    draw: (at) => { const b = at('builds'), N = [['Checkout', 'pay', -5.6, -4.6], ['Login', 'code', -5.6, 1.8], ['Bills', 'bill', -5.6, 8.2]], k = N.map(([l, f, u, v]) => K(u, v, l, f)), s = N.map((n, i) => S.server(5.4, n[3], 'A sender', 'SMS', { fx: [['hot', b + i * .3, TT]] }));
      return [k.map((x, i) => link(x, s[i])), k, s, k.map((x, i) => go(i ? '' : 'new SMS()', b - .6 + i * .3, .7, [x, s[i]]))]; } },
  { say: ['So build it in one place, and just ask:', '*give me a sender.'],
    draw: (at) => { const o = at('one'), g = at('ask'), k = [['Checkout', 'pay', -4.6], ['Login', 'code', 1.6], ['Bills', 'bill', 7.8]].map(([l, f, v]) => K(-6, v, l, f)), f = K(5, 1.6, 'One place', 'sender()', 'hot', { fx: [['ok', g + .5, TT]] });
      return [k.map((x) => link(x, f)), k, f, note(f, 'only I know how', o, g + .1, 'hot'), k.map((x, i) => [go(i ? '' : 'a sender?', g - .3 + i * .2, .6, [x, f]), go(i ? '' : 'SMS', g + .7 + i * .2, .7, [f, x], 'ok')])]; } },
  { say: ['Another part needs a different kind?', '*It asks the same way.'],
    draw: (at) => { const d = at('different'), a = at('asks'), k = K(-6, 6.8, 'Night alerts', 'quiet'), f = K(0, 0, 'One place', 'sender()', 'hot'), s = S.server(5.8, -5, 'One kind', 'SMS'), p = S.server(7.2, 5.6, 'Another kind', 'Push', { fx: [['ok', a + .7, TT]] });
      return [link(k, f), link(f, s), link(f, p), k, f, s, p, note(k, 'I need a silent one', d, a), go('a sender?', a - .3, .7, [k, f]), go('', a + .4, .5, [f, p], 'ok'), go('push', a + .9, .55, [p, f, k], 'ok')]; } },
  { say: ['Only one kind, and it never changes?', '*Then you don’t need this.'],
    draw: (at) => { const n = at('then'), k = K(-4.8, 4.6, 'Checkout', 'pay'), s = S.server(4.8, -1.4, 'The only kind', 'SMS', { fx: [['ok', n, TT]] });
      return [link(k, s), k, s, go('SMS', at('kind') - .3, .8, [k, s]), note(k, 'just build it', n, TT, 'ok')]; } },
  { fade: .6, say: ['*That’s the Factory Method.', BIO] },
] });

REEL(18, { slug: 'pretend-bank', scenes: [
  { say: ['You’re only testing the shop.', '*But the bank is real.'],
    hook: (at) => ({ side: 'l', face: [[0, 'l-m-buy'], [.7, 'l-m-done']], taps: [[.25, .5, .93]], nums: [{ v: [[0, 'Test', '--second']], lab: 'says your screen' }, { v: [[0, '?', '--mute2'], [at('real', -.05), 'Real', '--bad', 'bad']], lab: 'says the bank' }] }) },
  { fade: .5, say: ['One forgotten part, and a real customer', '*pays for your test.'],
    draw: (at) => { const p = at('pays'), t = K(-5.4, 5, 'Your test', 'TEST', 'dark'), s = S.server(4.4, 6.8, 'Text messages', 'SMS'), b = S.tower(3.4, -3, 'The bank', { fx: [['bad', at('forgotten'), TT]] });
      return [link(t, s), link(t, b), t, s, b, note(s, 'pretend', .5, TT, 'ok'), note(b, 'real', at('forgotten'), p), go('20,000', p - .5, .8, [t, b], 'bad'), note(b, 'real money, really taken', p + .2, TT, 'bad')]; } },
  { say: ['So don’t pick parts one by one.', '*Choose a whole family, once.'],
    draw: (at) => { const c = at('choose'), o = at('once'), a = K(-6, 1.6, 'At the start', [[0, '?'], [c, 'TEST']], 'dark'), t = K(.6, -3.6, 'Test kit', 'TEST', 'cream', { fx: [['hot', c + .3, TT]] }), l = K(1.6, 6.8, 'Live kit', 'LIVE', 'cream'), x = S.server(8, -6.4, 'Pretend bank', 'Bank', { fx: [['hot', o, TT]] }), y = S.server(9.4, .4, 'Pretend SMS', 'SMS', { fx: [['hot', o + .15, TT]] });
      return [link(a, t), link(a, l), link(t, x), link(t, y), a, t, l, x, y, note(a, 'one choice', c, TT, 'hot'), go('', c - .1, .45, [a, t]), go('', o - .45, .45, [t, x]), go('', o - .3, .45, [t, y])]; } },
  { say: ['The test kit gives you pretend parts.', '*The live kit gives you real ones.'],
    draw: (at) => { const p = at('pretend'), r = at('real'), t = K(-5.6, -3, 'Test kit', 'TEST', 'cream', { fx: [['hot', .2, r - .5]] }), l = K(-5.6, 6, 'Live kit', 'LIVE', 'cream', { fx: [['ok', r - .5, TT]] }), q = [[1, -7, 'Pretend bank', 'Bank'], [7.4, -3.6, 'Pretend SMS', 'SMS'], [1, 4.4, 'Real bank', 'Bank'], [7.4, 7.8, 'Real SMS', 'SMS']].map(([u, v, n, f], i) => S.server(u, v, n, f, { fx: i < 2 ? [['hot', p + i * .2, r - .5]] : [['ok', r + (i - 2) * .2, TT]] }));
      return [link(t, q[0]), link(t, q[1]), link(l, q[2]), link(l, q[3]), t, l, q, [0, 1].map((i) => go('', p - .5 + i * .2, .5, [t, q[i]])), [2, 3].map((i) => go('', r - .5 + (i - 2) * .2, .5, [l, q[i]], 'ok'))]; } },
  { say: ['The shop never knows which.', '*And nothing can be mixed.'],
    draw: (at) => { const n = at('nothing'), s = K(-5.4, 4.8, 'The shop', 'shop'), k = K(1, .4, 'The kit', 'KIT', 'hot'), b = S.server(6.2, -5, 'From the kit', 'Bank', { fx: [['ok', n, TT]] }), m = S.server(8, 3.8, 'From the kit', 'SMS', { fx: [['ok', n + .15, TT]] });
      return [link(s, k), link(k, b), link(k, m), s, k, b, m, go('a bank?', .3, .6, [s, k, b]), go('a text?', .9, .6, [s, k, m]), note(s, 'I only ask', at('knows'), n), note(k, 'always one family', n, TT, 'ok')]; } },
  { fade: .6, say: ['*That’s an Abstract Factory.', BIO] },
] });

REEL(19, { slug: 'nine-values', scenes: [
  { say: ['One order. {9|Nine} values. No names.', '*Which one is the gift?'],
    draw: (at) => { const w = at('which'), b = S.board(1, 4, 'One line of code', 'ORDER(', [[[.1, '5, 30, None,'], [w, '~5, 30, None,']], [[.45, '"0935…", None,'], [w, '~"0935…", None,']], [[.8, 'True, None,'], [w, '!True? None?']], [[1.15, '0, "fa")'], [w, '~0, "fa")']]], 8.8, 5.4);
      return [b, note(b.on, 'good luck', w + .3, TT, 'bad')]; } },
  { fade: .5, say: ['Swap two numbers and nobody complains.', '*You get {5|five} days instead of {30|thirty}.'],
    draw: (at) => { const s = at('swap'), g = at('5'), b = S.board(3, -3, 'The code', 'ORDER(', [[[0, '5, 30, None'], [s + .4, '!30, 5, None']]], 7.2, 2.4), p = S.phone(-4, 7, [[0, 'm-wait'], [g, 'm-done']], '30 GB', [[0, '~waiting…'], [g, '`5 days']], { icon: [[0, 'wait'], [g, 'bad']] });
      return [link(b, p), b, p, note(b.on, 'swapped', s + .4, g, 'hot'), go('', g - .7, .7, [b, p]), note(p, 'not what you bought', at('instead'), TT, 'bad')]; } },
  { say: ['A builder takes one named step at a time:', '*size, days, gift.'],
    draw: (at) => { const a = at('size'), d = at('days'), g = at('gift'), y = K(-6, 6.6, 'You', 'you', 'dark'), b = S.desk(3.4, -.6, 'The builder', 'Builder', 'SO FAR', [[[a, 'size    5 GB']], [[d, 'days    30']], [[g, 'gift    yes']]], { h: 3.6, fx: [['hot', a, TT]] });
      return [link(y, b), y, b, go('size 5 GB', a - .5, .55, [y, b]), go('days 30', d - .45, .5, [y, b]), go('gift', g - .4, .5, [y, b])]; } },
  { say: ['Then it checks everything, once.', '*A gift for nobody? It refuses.'],
    draw: (at) => { const c = at('checks'), n = at('nobody'), r = at('refuses'), b = S.desk(1, 1, 'The builder', 'Builder', 'CHECK', [[[0, 'size    5 GB'], [c + .1, '^size    5 GB']], [[0, 'days    30'], [c + .4, '^days    30']], [[0, 'gift    yes'], [n, '`gift for   ?']]], { h: 3.6, fx: [['bad', r - .1, TT]] });
      return [b, note(b, 'who is it for?', r - .1, TT, 'bad')]; } },
  { say: ['Only a complete order is ever made.', '*Nobody has to check it later.'],
    draw: (at) => { const m = at('made'), n = at('nobody'), b = S.desk(-3.4, -3, 'The builder', 'Builder', 'CHECK', [[[0, '^size    5 GB']], [[0, '^days    30']], [[0, '^gift for  Sara']]], { h: 3.6, fx: [['ok', .2, TT]] }), o = K(4.6, 5.8, 'The order', 'ORDER', 'hot', { on: [m - .1, TT] });
      return [link(b, o), b, o, go('build', m - .9, .8, [b, o], 'ok'), note(o, 'right from the start', n, TT, 'ok')]; } },
  { fade: .6, say: ['*That’s the Builder.', BIO] },
] });

REEL(20, { slug: 'only-one', scenes: [
  { say: ['You wrote: there can be only one.', '*You’re running three.'],
    hook: (at) => ({ side: 'r', face: [[0, 'l-w-home']], nums: [{ v: [[0, '1', '--second']], lab: 'in your code' }, { v: [[0, '?', '--mute2'], [at('three', -.05), '3', '--main', 'bad']], lab: 'on the servers' }] }) },
  { fade: .5, say: ['A database has room for only so many callers,', '*so everyone should share one pool.'],
    draw: (at) => { const r = at('room'), e = at('everyone'), k = [['Orders', 'orders', -4.6], ['Bills', 'bills', 1.6], ['Users', 'users', 7.8]].map(([l, f, v]) => K(-6.6, v, l, f)), p = K(.6, 1.6, 'One pool', 'POOL', 'hot'), d = S.db(7.8, 1.6, 'Database', 'DB', { fx: [['bad', r, e - .2], ['ok', e + .6, TT]] });
      return [k.map((x) => link(x, p)), link(p, d), k, p, d, note(d, 'nearly full', r, e - .2, 'bad'), k.map((x, i) => go('', e - .3 + i * .2, .7, [x, p])), go('', e + .5, .7, [p, d], 'ok'), note(p, '10 lines, shared', e + .4, TT, 'ok')]; } },
  { say: ['The first call builds it.', '*Every call after that gets the same one.'],
    draw: (at) => { const b = at('builds'), e = at('every'), s = at('same'), a = K(-6, -1.6, 'First', 'orders'), c = K(-5, 6.6, 'Next', 'bills'), p = K(5, 1.4, 'One pool', 'POOL', 'hot', { on: [b, TT] });
      return [link(a, p), link(c, p), a, c, p, go('the pool?', b - .8, .8, [a, p]), note(p, 'built now', b, e, 'hot'), go('the pool?', e, .8, [c, p]), go('the same', s - .2, .7, [p, c], 'ok'), note(p, 'the same one', s, TT, 'ok')]; } },
  { say: ['But three copies of your app', '*have three separate memories.'],
    draw: (at) => { const t = at('copies'), m = at('memories'), k = [[-5, -4], [1, 1.6], [7, 7.2]].map(([u, v], i) => S.desk(u, v, 'Copy ' + (i + 1), 'App', 'ITS MEMORY', [[[0, '~empty'], [m - .6 + i * .25, '!its own pool']]], { h: 2.2, fx: [['hot', m - .6 + i * .25, TT]] }));
      return [k, note(k[1], 'one, three times', m + .2, TT, 'bad')]; } },
  { say: ['So “one” means one per program.', '*One for everybody needs a shared lock.'],
    draw: (at) => { const e = at('everybody'), l = at('lock'), k = [-5, 1.4, 7.8].map((v, i) => S.server(-6, v, 'Copy ' + (i + 1), 'App', { fx: i === 0 ? [['ok', l, TT]] : [] })), c = K(5, 1.4, 'A shared lock', 'LOCK', 'hot', { fx: [['ok', l, TT]] });
      return [k.map((x) => link(x, c)), k, c, k.map((x, i) => go('me?', e - .2 + i * .15, .7, [x, c])), go('you', l, .6, [c, k[0]], 'ok'), note(k[0], 'only me', l + .4, TT, 'ok')]; } },
  { fade: .6, say: ['*That’s the Singleton, and its catch.', BIO] },
] });

REEL(21, { slug: 'two-languages', scenes: [
  { say: ['Your shop counts in {Toman.|toe-mahn.}', '*The new bank counts in {Rial.|ree-ahl.}'],
    hook: (at) => ({ side: 'l', face: [[0, 'l-m-buy']], nums: [{ v: [[0, '20,000', '--second']], lab: 'Toman, in your shop' }, { v: [[0, '?', '--mute2'], [at('rial', -.1), '200,000', '--main', 'tap']], lab: 'Rial, at the bank' }] }) },
  { fade: .5, say: ['Both are right. Neither will change.', '*And its error {41|forty-one} means nothing to you.'],
    draw: (at) => { const n = at('neither'), e = at('41'), s = S.desk(-4, 6, 'Your shop', 'Shop', 'I SAY', ['pay(20,000)', 'in Toman']), b = S.desk(4.4, -2.4, 'The new bank', 'Bank', 'I SAY', ['transfer(amt)', 'in Rial', [[e, '`code 41']]], { h: 3.6, fx: [['bad', e, TT]] });
      return [link(s, b), s, b, note(s, 'I won’t change', n, e), note(b, 'nor will I', n + .4, e), go('41', e - .2, .8, [b, s], 'bad'), note(s, '41?', e + .6, TT, 'bad')]; } },
  { say: ['So put a small translator between them.', '*Same money, other words.'],
    draw: (at) => { const p = at('put'), m = at('same'), s = K(-6.4, 6.4, 'Your shop', 'shop'), a = K(0, 1.2, 'The translator', '⇄', 'hot', { size: 26 }), b = S.server(6.4, -4, 'The new bank', 'Bank', { fx: [['ok', m + .9, TT]] });
      return [link(s, a, b), s, a, b, go('20,000 Toman', p, .9, [s, a]), go('200,000 Rial', m - .2, .9, [a, b]), note(a, '× 10, and new names', m, TT, 'hot'), go('00', m + .9, .7, [b, a], 'ok'), go('paid', m + 1.6, .7, [a, s], 'ok')]; } },
  { say: ['A second bank arrives?', '*Write a second translator. That’s all.'],
    draw: (at) => { const b2 = at('second'), w = at('write'), l = at("that's"), s = K(-6.4, 2.2, 'Your shop', 'shop', 'cream', { fx: [['ok', l, TT]] }), a = K(.4, -3, 'Translator 1', '⇄', 'hot', { size: 26 }), c = K(1.6, 6.4, 'Translator 2', '⇄', 'hot', { size: 26, on: [w, TT] }), x = S.server(7.4, -6.6, 'Bank 1', 'Bank'), y = S.server(9, 3, 'Bank 2', 'Bank', { fx: [['hot', b2, w]] });
      return [link(s, a, x), link(s, c, y), s, a, c, x, y, note(y, 'other words again', b2, w, 'hot'), go('pay', w + .3, .6, [s, c, y]), note(s, 'I changed nothing', l, TT, 'ok')]; } },
  { say: ['Keep it boring. It translates.', '*It never decides.'],
    draw: (at) => { const n = at('never'), t = at('translates'), a = S.desk(3.2, -1.4, 'The translator', '⇄', 'ITS JOB', [[[t - .5, '^names']], [[t - .2, '^units']], [[t + .1, '^error codes']]], { h: 3.6 }), d = K(-5.2, 5.8, 'A discount', '10%', 'dark'), m = [-2.4, 3.2, 3.6];
      return [link(d, a), a, d, TK('let me in', [[n - .5, d.a], [n + .1, m], [n + .7, d.a]], 'bad'), note(a, 'not here', n, TT, 'bad')]; } },
  { fade: .6, say: ['*That’s an Adapter.', BIO] },
] });

REEL(22, { slug: 'front-desk', scenes: [
  { say: ['To sell you one package,', '*the app must call {5|five} systems.'],
    hook: (at) => ({ side: 'r', face: [[0, 'l-m-buy']], taps: [[.3, .5, .93]], nums: [{ v: [[0, '1', '--second']], lab: 'button' }, { v: [[0, '?', '--mute2'], [at('5', -.05), '5', '--main', 'tap']], lab: 'systems to call' }] }) },
  { fade: .5, say: ['In the right order. And when one of them changes,', '*the app breaks too.'],
    draw: (at) => { const c = at('changes'), b = at('breaks'), p = S.phone(-6, 3.4, 'm-wait', [[0, '5 GB, 30 days']], [[0, 'Buying…'], [b, '`Failed']], { icon: [[0, 'wait'], [b, 'bad']] }), N = [['Wallet', 'wallet', 1, -5.6], ['Offers', 'offers', 5.4, -2.2], ['Partner', 'partner', 7.6, 2.4], ['Texts', 'text', 5.4, 7], ['Audit', 'audit', 1, 10.2]], k = N.map(([l, f, u, v], i) => K(u, v, l, f, 'cream', i === 3 ? { fx: [['bad', c, TT]] } : {}));
      return [k.map((x) => link(p, x)), p, k, k.map((x, i) => go(String(i + 1), .2 + i * .3, .6, [p, x])), note(k[3], 'a new name', c, TT, 'bad')]; } },
  { say: ['So give it a front desk.', '*The app says one word: buy.'],
    draw: (at) => { const d = at('desk'), b = at('says'), p = S.phone(-6.4, 6.4, [[0, 'm-buy'], [b + 1.6, 'm-done']], '5 GB, 30 days', [[0, 'Buy'], [b + 1.6, '^Done']], { icon: [[0, 'ring'], [b + 1.6, 'ok']] }), f = K(-.4, .4, 'The front desk', 'buy()', 'hot'), k = [[2.8, -6.4], [6.6, -3.2], [8.2, 1], [6.6, 5.4], [3, 8.8]].map(([u, v], i) => K(u, v, ['Wallet', 'Offers', 'Partner', 'Texts', 'Audit'][i], ['wallet', 'offers', 'partner', 'text', 'audit'][i], 'cream', { fx: [['ok', b + .5 + i * .18, TT]] }));
      return [link(p, f), k.map((x) => link(f, x)), p, f, k, note(f, 'I know who to ask', d, b - .2, 'hot'), go('buy', b - .4, .6, [p, f]), k.map((x, i) => go('', b + .15 + i * .18, .4, [f, x])), go('done', b + 1.1, .6, [f, p], 'ok')]; } },
  { say: ['Behind it, change whatever you like.', '*The app never finds out.'],
    draw: (at) => { const c = at('change'), n = at('never'), p = S.phone(-5.8, 6.4, 'm-done', '5 GB, 30 days', '^Done', { icon: 'ok' }), f = K(0, .6, 'The front desk', 'buy()', 'hot'), o = K(6.2, -4.6, 'Texts', [[0, 'old'], [c + .5, 'new']], 'cream', { size: 18, fx: [['hot', c + .5, TT]] });
      return [link(p, f), link(f, o), p, f, o, note(o, 'swapped', c + .5, n, 'hot'), go('buy', n - .4, .6, [p, f]), go('', n + .2, .5, [f, o]), note(p, 'same as yesterday', n + .1, TT, 'ok')]; } },
  { say: ['But the desk only passes work along.', '*It isn’t the boss.'],
    draw: (at) => { const p = at('passes'), i = at("isn't"), f = S.desk(1, 1, 'The front desk', 'buy()', 'ITS RULES', [[[p, '^ask the right one']], [[p + .4, '^in the right order']], [[i, '`who may buy']]], { h: 3.6 });
      return [f, note(f, 'that rule lives elsewhere', i + .1, TT, 'bad')]; } },
  { fade: .6, say: ['*That’s a Facade.', BIO] },
] });

REEL(23, { slug: 'eight-classes', scenes: [
  { say: ['{3|Three} small extras.', '*{8|Eight} new classes?'],
    draw: (at) => { const e = at('8'), N = ['send', '+log', '+retry', '+limit', '+log +retry', '+log +limit', '+retry +limit', 'all three'], i = I(-6.6, -4.2, 13.4, 9.4, 'Every mix is a class'), b = N.map((n, k) => B(-6 + (k % 4) * 3.2, -3.4 + Math.floor(k / 4) * 4.2, 0, 2.7, 2.7, 2.4, k ? 'cream' : 'hot', { face: n, size: Math.min(13, 62 / (.6 * n.length)), on: [k < 4 ? k * .12 : e - .35 + (k - 4) * .16, TT], fx: [['bad', e + .85, TT]].slice(0, k ? 1 : 0) }));
      return [i, b]; } },
  { fade: .5, say: ['Don’t write every mix.', '*Wrap the one you already have.'],
    draw: (at) => { const w = at('wrap'), c = S.server(6.4, 5.6, 'The core', 'Send', { fx: [['ok', 0, TT]] }), a = S.gate(0, 1.4, 'Layer one', { face: 'LOG', size: 14, fx: [['hot', w, TT]] }), b = S.gate(-6.4, -2.8, 'Layer two', { face: 'RETRY', size: 13, fx: [['hot', w + .5, TT]] });
      return [link(b, a, c), c, a, b, note(c, 'only knows how to send', .3, w, 'ok'), note(a, 'wrap', w, w + .5, 'hot'), note(b, 'wrap again', w + .5, TT, 'hot')]; } },
  { say: ['Each layer does one small thing,', '*then passes the call on.'],
    draw: (at) => { const p = at('then'), g = [['LIMIT', -6.6, -4.4], ['RETRY', -2, -.8], ['LOG', 2.6, 2.8]].map(([f, u, v], i) => S.gate(u, v, 'Layer ' + (3 - i), { face: f, size: 13, fx: [['hot', p + i * .45, TT]] })), c = S.server(7.4, 6.6, 'The core', 'Send', { fx: [['ok', p + 1.5, TT]] });
      return [link(g[0], g[1], g[2], c), g, c, go('send', p - .5, .48, [[-8.5, -1, 2], g[0], g[1], g[2], c]), note(c, 'sent', p + 1.5, TT, 'ok')]; } },
  { say: ['The first try fails. The outer layer asks again.', '*You never noticed.'],
    draw: (at) => { const f = at('fails'), a = at('again'), n = at('never'), g = S.gate(-3.4, -1.2, 'A layer', { face: 'RETRY', size: 13, fx: [['hot', f, a + .4]] }), c = S.server(5, 5.4, 'The core', 'Send', { fx: [['bad', f, a], ['ok', a + .5, TT]] }), y = K(-7.4, 6.4, 'You', 'you', 'dark');
      return [link(y, g, c), y, g, c, go('send', .1, .5, [y, g, c]), note(c, 'failed', f, a, 'bad'), go('try 2', a - .1, .6, [g, c]), go('ok', a + .6, .6, [c, g, y], 'ok'), note(y, 'worked first time', n + .1, TT, 'ok')]; } },
  { say: ['Swap the layers and the story changes:', '*three lines in the log, or just one.'],
    draw: (at) => { const t = at('three'), o = at('one'), a = S.board(-3, -2.6, 'Log inside', 'EVERY TRY', [[[t - .3, '`try 1 failed']], [[t, '`try 2 failed']], [[t + .3, '^try 3 sent']]], 7.4, 4), b = S.board(3.4, 6.4, 'Log outside', 'THE RESULT', [[[o, '^sent']]], 7.4, 2.4);
      return [a, b, note(b.on, 'both are right', o + .3, TT, 'ok')]; } },
  { fade: .6, say: ['*That’s a Decorator.', BIO] },
] });

REEL(24, { slug: 'nobody-opened-it', scenes: [
  { say: ['This page loads {9,000|nine thousand} rows.', '*Nobody opens them.'],
    hook: (at) => ({ side: 'l', face: [[0, 'l-w-profile']], nums: [{ count: { from: 0, to: 9000, t: [.1, 1.4], fmt: big }, lab: 'rows loaded' }, { v: [[0, '?', '--mute2'], [at('nobody'), '0', '--bad', 'bad']], lab: 'rows read' }] }) },
  { fade: .5, say: ['So put a stand-in there.', '*It already knows the title.'],
    draw: (at) => { const s = at('standin'), k = at('knows'), p = K(-6, 5.6, 'The page', 'page'), x = K(1, .6, 'A stand-in', 'report', 'hot', { on: [s - .1, TT] }), d = S.db(7.6, -4, 'The real report', 'DB');
      return [link(p, x, d), p, x, d, go('title?', k - .4, .6, [p, x]), go('March', k + .3, .6, [x, p], 'ok'), note(d, 'not touched', k + .2, TT, 'ok')]; } },
  { say: ['Someone opens it?', '*Only now does it fetch the real one.'],
    draw: (at) => { const o = at('opens'), n = at('now'), r = at('real'), p = K(-6, 5.6, 'The page', 'page', 'cream', { fx: [['ok', r + .6, TT]] }), x = K(1, .6, 'A stand-in', 'report', 'hot'), d = S.db(7.6, -4, 'The real report', 'DB', { fx: [['ok', n + .5, TT]] });
      return [link(p, x, d), p, x, d, go('rows?', o, .7, [p, x]), go('', n - .1, .6, [x, d]), note(d, 'now, and only once', n + .5, TT, 'ok'), go('9,000 rows', r, .45, [d, x, p], 'ok')]; } },
  { say: ['A stand-in can also guard the door,', '*and say no.'],
    draw: (at) => { const g = at('guard'), n = at('no'), a = K(-6, 5.4, 'A stranger', '?', 'dark', { size: 26 }), x = K(.8, .8, 'A guard', 'guard', 'hot', { fx: [['bad', n, TT]] }), d = K(7.4, -3.8, 'Admins only', 'prices'), m = [-.6, 2.6, 3];
      return [link(a, x, d), a, x, d, note(x, 'who’s asking?', g, n - .1, 'hot'), TK('prices?', [[g - .2, a.a], [n - .1, m], [n + .6, a.a]], 'bad'), note(x, 'not you', n, TT, 'bad')]; } },
  { say: ['Or speak for something far away,', '*as if it were here.'],
    draw: (at) => { const f = at('far'), h = at('if', -.1), p = K(-6.6, 6.6, 'The page', 'page'), x = K(-1, 1.6, 'A stand-in', 'remote', 'hot', { fx: [['ok', h, TT]] }), t = S.tower(8, -6, 'Another city');
      return [link(p, x), link(x, t), p, x, t, go('ask', f - .7, .5, [p, x]), go('', f - .1, .8, [x, t]), note(t, 'far away', f, h), go('', h - .5, .6, [t, x], 'ok'), go('answer', h + .1, .5, [x, p], 'ok'), note(p, 'feels local', h + .5, TT, 'ok')]; } },
  { fade: .6, say: ['*That’s a Proxy.', BIO] },
] });
