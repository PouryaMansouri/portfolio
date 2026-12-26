const big = (n) => Math.round(n).toLocaleString('en-US');
REEL(2, { slug: 'leaderboard', scenes: [
  { say: ['{30,000|Thirty thousand} players.', '*How does your phone know your rank?'],
    hook: (at, D) => ({ side: 'l', face: [[0, 'l-w-rk3']], nums: [{ count: { from: 0, to: 30000, t: [0, 1.3], fmt: big }, lab: 'players' }, { v: [[0, '?', '--mute2'], [at('rank', -.1), '#3', '--second']], lab: 'your rank' }] }) },
  { fade: .5, say: ['The slow way is to count everyone above you,', '*every single time.'],
    draw: (at, D, cam) => { const p = S.phone(-5.2, 5.6, 'w-rk4', 'Your rank', [[0, '~counting…']], { icon: 'wait' }), c = at('count'), d = S.desk(4, -1, 'Database', 'DB', 'ABOVE YOU', [[[0, '~counting…'], [c, '8,000 players'], [c + .7, '19,000 players'], [c + 1.4, '30,000 players']], [[0, ''], [c + 1.5, '`took 0.9 s']]], { fx: [['hot', c - .2, TT]] });
      return [link(p, d), p, d, go('my rank?', .3, .8, [p, d]), note(p, 'still waiting', at('every'), TT, 'bad')]; } },
  { say: ['A sorted set keeps every player in order,', '*so your rank is one quick look.'],
    draw: (at, D, cam) => { cam(0, [1.5, -1.6, 2.4, 330]); cam(at('so', -.5), 'all'); const i = I(-5.6, -3.4, 12, 4.4, 'Sorted set, in memory'), N = ['Ali 98', 'Sara 96', 'Mahdi 93', 'You 92'], b = N.map((n, k) => B(-5 + k * 2.75, -2.4, 0, 2.5, 2.3, 4.2 - k * .7, k === 3 ? 'hot' : 'cream', { face: n, size: 12.5 })), p = S.phone(-6, 6.6, 'w-rk4', 'Your rank', [[0, '~counting…'], [at('one', .1), '^number 4']], { icon: [[0, 'wait'], [at('one', .1), 'cup']] });
      return [link(p, [0, -1, 0]), i, b, p, go('my rank?', at('so', -.3), .55, [p, b[3]]), go('4', at('rank', .15), .5, [b[3], p], 'ok'), note(b[3], '1 ms', at('one'), TT, 'ok')]; } },
  { say: ['Win {3|three} points, and you climb one place.', '*The rest stay where they are.'],
    draw: (at, D, cam) => { const t = at('climb'), i = I(-5.6, -3.4, 12, 4.4, 'Sorted set, in memory'), e = t + 1.2, bl = (n, k, h, pal, on) => B(-5 + k * 2.75, -2.4, 0, 2.5, 2.3, h, pal, Object.assign({ face: n, size: 12.5 }, on ? { on } : {})), b = [bl('Ali 98', 0, 4.2, 'cream'), bl('Sara 96', 1, 3.5, 'cream'), bl('Mahdi 93', 3, 2.1, 'cream', [e - .1, TT]), bl('You 95', 2, 2.8, 'hot', [e - .1, TT])];
      const y = mv(B(-5 + 3 * 2.75, -2.4, 0, 2.5, 2.3, 2.1, 'hot', { face: [[0, 'You 92'], [at('points', -.3), 'You 95']], size: 12.5, d: 9, on: [0, e + .2] }), [[t, [0, 0, 0]], [t + .35, [0, 2.7, .3]], [t + .85, [-2.75, 2.7, .7]], [t + 1.2, [-2.75, 0, .7]]]);
      const m = mv(bl('Mahdi 93', 2, 2.8, 'cream', [0, e + .2]), [[t + .3, [0, 0, 0]], [t + .8, [2.75, 0, -.7]]]), p = S.phone(-6, 7, [[0, 'w-rk4'], [t + 1.2, 'w-rk3']], 'Your rank', [[0, 'number 4'], [t + 1.2, '^number 3']], { icon: 'cup' });
      return [link(p, [0, -1, 0]), i, b, m, y, p, go('+3 points', .2, .5, [p, [4.5, -1.2, 2.4]]), note([1.75, -1.2, 2.9], 'you, 3rd place', t + 1.3, TT, 'hot')]; } },
  { say: ['Lose the memory? It is rebuilt from the database.', '*That’s where the truth lives.'],
    draw: (at, D, cam) => { const t = at('rebuilt'), i = I(-5.6, -3.6, 12, 4.4, 'Sorted set, in memory'), N = ['Ali 98', 'Sara 96', 'You 95', 'Mahdi 93'], b = N.map((n, k) => [B(-5 + k * 2.75, -2.6, 0, 2.5, 2.3, .3, 'dark', { on: [.7, t + .6 + k * .3] }), B(-5 + k * 2.75, -2.6, 0, 2.5, 2.3, 4.2 - k * .7, k === 2 ? 'hot' : 'cream', { face: n, size: 12.5, on: [0, .7] }), B(-5 + k * 2.75, -2.6, 0, 2.5, 2.3, 4.2 - k * .7, k === 2 ? 'hot' : 'cream', { face: n, size: 12.5, on: [t + .6 + k * .3, TT] })]), d = S.db(-1.4, 6.4, 'Database', 'DB', { fx: [['ok', at("that's") - .1, TT]] });
      return [link(d, [0, -1, 0]), i, b, d, note([0, -1.4, 1], 'memory lost', .5, t + .5, 'bad'), N.map((n, k) => go('', t + k * .3, .6, [d, [-3.8 + k * 2.75, -1.4, 1]], 'ok')), note(d, 'the truth', at("that's"), TT, 'ok')]; } },
  { fade: .6, say: ['*That’s a live leaderboard.', BIO] },
] });

REEL(3, { slug: 'done-before-its-done', scenes: [
  { say: ['Your phone says Done.', '*But the work hasn’t started yet.'],
    hook: (at) => ({ side: 'r', face: [[0, 'l-m-buy'], [.55, 'l-m-done']], taps: [[.1, .5, .93]], nums: [{ v: [[0, 'Done', '--accent']], lab: 'on your screen' }, { v: [[0, '0%', '--second'], [at('started'), '0%', '--main']], lab: 'of the work' }] }) },
  { fade: .5, say: ['Only one thing must finish first:', '*saving your order.'],
    draw: (at, D, cam) => { const t = at('first') - .1, p = S.phone(-5.6, 6.8, [[0, 'm-wait'], [t + 1.1, 'm-done']], 'Your order', [[0, 'Buying…'], [t + 1.1, '^Done']], { icon: [[0, 'wait'], [t + 1.1, 'ok']] }), a = S.server(5.2, 3, 'Shop service', 'API'), d = S.db(1, -4.4, 'Database', 'DB', { fx: [['ok', t + .1, TT]] });
      return [link(p, a, d), p, a, d, go('buy', .3, .8, [p, a]), go('save', t - .7, .7, [a, d]), note(d, 'saved', t, TT, 'ok'), go('done', t + .4, .7, [a, p], 'ok'), note(p, 'you wait only for this', t + 1.1, TT, 'ok')]; } },
  { say: ['The slow part, like the text message,', '*waits in a queue.'],
    draw: (at, D, cam) => { const t = at('waits'), a = S.server(-5.6, -3.2, 'Shop service', 'API'), q = S.tray(0, 2.2, 'Queue', 5), w = S.server(6.2, 6.6, 'Worker', 'Worker', { fx: [['hot', t + 2.1, TT]] }), k = q.sl(0);
      return [link(a, q, w), a, q, w, go('send text', t - .9, .9, [a, k]), q.job(0, t, t + 1.1), note(k, 'not urgent', t, t + 1.1), go('', t + 1.1, .9, [k, w]), note(w, 'a second later', t + 2, TT, 'hot')]; } },
  { say: ['When a crowd arrives, nothing breaks.', '*The line just gets longer.'],
    draw: (at, D, cam) => { const a = S.server(-5.6, -3.2, 'Shop service', 'API', { fx: [['hot', .3, 2.6]] }), q = S.tray(0, 2.2, 'Queue', 7), w = S.server(6.4, 7.4, 'Worker', 'Worker'), o = [link(a, q, w), a, q, w]; const t = at('line');
      for (let i = 0; i < 6; i++) o.push(go('', .3 + i * .28, .7, [a, q.sl(i)]), q.job(i, 1 + i * .28, i < 2 ? t + .8 + i * .8 : TT)); [0, 1].forEach((i) => o.push(go('', t + .8 + i * .8, .7, [q.sl(i), w])));
      return o.concat([note(a, 'a crowd', .3, 2.4, 'hot'), note(q.sl(3), '6 waiting, 0 lost', t, TT, 'ok')]); } },
  { say: ['And if a worker crashes, its job', '*goes back in the line.'],
    draw: (at, D, cam) => { const c = at('crashes'), g = at('goes'), q = S.tray(-1.6, -2.6, 'Queue', 5), w1 = S.server(-5.4, 5, 'Worker 1', 'Worker', { fx: [['bad', c, TT]], led: '#F0666A' }), w2 = S.server(5.6, 5, 'Worker 2', 'Worker', { fx: [['ok', g + .85, TT]] }), k = q.sl(0);
      return [link(q, w1), link(q, w2), q, w1, w2, q.job(0, 0, .3), go('job 41', .3, c - .4, [k, w1]), note(w1, 'crashed', c, TT, 'bad'), go('job 41', g - .5, .5, [w1, k]), q.job(0, g, g + .35), go('job 41', g + .35, .5, [k, w2]), note(w2, 'done by another', g + .85, TT, 'ok')]; } },
  { fade: .6, say: ['*That’s a message queue.', BIO] },
] });

REEL(4, { slug: 'price-zero', scenes: [
  { say: ['What if a hacked app says', '*the price is zero?'],
    hook: (at) => ({ side: 'l', face: [[0, 'l-m-buy'], [.9, 'l-m-forged']], nums: [{ v: [[0, '20,000', '--second'], [.9, '0', '--bad', 'bad']], lab: 'Toman, says the app' }, { v: [[0, '?', '--mute2']], lab: 'says the server' }] }) },
  { fade: .5, say: ['The request looks normal.', '*But anything a phone sends can be faked.'],
    draw: (at, D, cam) => { const p = S.phone(-5.2, 5.6, 'm-forged', 'Hacked app', '`price 0', { icon: 'bad', label: 'A phone' }), d = S.desk(4, -1, 'Server', 'API', 'REQUEST', ['~waiting', '', ''].map((x, i) => [[0, i ? '' : x], [1.3, ['package  5 GB', 'user     you', 'price    0'][i]]].concat(i === 2 ? [[at('faked'), '`price    0']] : [])), { h: 3.6, fx: [['bad', at('faked'), TT]] });
      return [link(p, d), p, d, go('buy, price 0', .4, .9, [p, d]), note(d, 'can’t be trusted', at('faked'), TT, 'bad')]; } },
  { say: ['So the server ignores that number', '*and looks up the real one.'],
    draw: (at, D, cam) => { const t = at('real'), d = S.desk(3.4, 4.6, 'Server', 'API', 'PRICE', [[[0, 'phone says  0'], [at('ignores'), '~phone says  0']], [[0, ''], [t, '^real  20,000']]], { fx: [['ok', t, TT]] }), b = S.db(-3.8, -2.6, 'Price list', 'DB', { fx: [['hot', at('looks'), t]] });
      return [link(d, b), d, b, note(d.on, 'ignored', at('ignores'), at('looks'), 'bad'), go('5 GB = ?', at('looks', -.3), .6, [d, b]), go('20,000', t - .5, .6, [b, d], 'ok'), note(d, '20,000 Toman, please', t + .15, TT, 'ok')]; } },
  { say: ['Every partner gets its own key,', '*so a stolen one opens only one door.'],
    draw: (at, D, cam) => { const s = at('stolen'), o = at('only'), a = S.tower(-4.6, -2.4, 'Partner A', { fx: [['bad', s, TT]] }), b = S.tower(5, -2.4, 'Partner B', { fx: [['ok', o + .5, TT]] }), h = S.block(0, 6, 'A thief', 'THIEF', { on: [s - .6, TT] });
      return [link(h, a), link(h, b), a, b, h, note(a, 'key A', .3, s - .1), note(b, 'key B', .6, o + .3), go('key A', s - .2, .6, [h, a], 'bad'), go('key A', o - .3, .7, [h, b], 'bad'), note(a, 'opened', s + .4, TT, 'bad'), note(b, 'refused', o + .4, TT, 'ok')]; } },
  { say: ['And every sensitive action leaves a line:', '*who, what and when.'],
    draw: (at, D, cam) => { const w = at('who'), b = S.board(1, 4, 'Audit log', 'AUDIT TRAIL', [[[0, '~who   what    when']], [[0, 'sam   refund  3:01']], [[at('sensitive'), 'lena  view    3:02']], [[at('leaves'), 'sam   refund  3:04']], [[w - .1, '`sam   refund  3:05']]], 9.4, 5.2);
      cam(0, 'all'); return [b, note(b.on, 'same person, 3 refunds', at('when'), TT, 'bad')]; } },
  { fade: .6, say: ['*Never trust the client.', BIO] },
] });

REEL(5, { slug: 'nine-thousand-times', scenes: [
  { say: ['The same question,', '*{9,000|nine thousand} times a second.'],
    hook: (at) => ({ side: 'r', face: [[0, 'l-m-home']], nums: [{ count: { from: 1, to: 9000, t: [.1, 2], fmt: big }, lab: 'times a second' }, { v: [[0, '12.4', '--second']], lab: 'GB left, every time' }] }) },
  { fade: .5, say: ['The database can answer.', '*But each trip takes {20|twenty} milliseconds.'],
    draw: (at, D, cam) => { const s = S.server(-4.6, 4.8, 'Balance service', 'Balance'), d = S.db(4.6, -1.4, 'Database', 'DB', { fx: [['hot', 1, TT]] }), o = [link(s, d), s, d];
      for (let i = 0; i < 4; i++) o.push(go(i % 2 ? '' : 'balance?', .3 + i * .85, .75, [s, d]), go(i % 2 ? '12.4' : '', 1.05 + i * .85, .75, [d, s], 'ok'));
      return o.concat([note(d, '20 ms, again and again', at('20'), TT, 'hot')]); } },
  { say: ['So keep a copy close by, in a cache.', '*Now it takes {1|one}.'],
    draw: (at, D, cam) => { const c = at('copy'), n = at('now'), s = S.server(-5.2, 4.6, 'Balance service', 'Balance'), d = S.db(4.8, -3.4, 'Database', 'DB'), k = S.cache(4.4, 5.4, 'Cache', 'CACHE', { fx: [['ok', c + .5, TT]] });
      return [link(s, d), link(s, k), s, d, k, go('12.4', c - .3, .8, [d, k], 'ok'), note(k, 'a copy: 12.4 GB', c + .5, n), go('balance?', n - .5, .35, [s, k]), go('12.4', n - .1, .35, [k, s], 'ok'), go('', n + .45, .35, [s, k]), go('', n + .85, .35, [k, s], 'ok'), note(k, '1 ms', at('1'), TT, 'ok')]; } },
  { say: ['When the number changes, the copy is wrong.', '*So throw it away.'],
    draw: (at, D, cam) => { const w = at('wrong'), h = at('throw'), d = S.desk(3.6, -1.6, 'Database', 'DB', 'BALANCE', [[[0, '12.4 GB'], [at('changes'), '!10.4 GB']]], { db: 1, h: 2.1, fx: [['hot', at('changes'), w]] }), k = S.desk(-3.4, 6, 'Cache', 'CACHE', 'COPY', [[[0, '12.4 GB'], [w, '`12.4 GB'], [h + .2, '~deleted'], [h + 1.1, '^10.4 GB']]], { h: 2.1, fx: [['bad', w, h + .2]] });
      return [link(d, k), d, k, note(k, 'wrong now', w, h + .1, 'bad'), go('10.4', h + .4, .7, [d, k], 'ok'), note(k, 'fresh again', h + 1.1, TT, 'ok')]; } },
  { say: ['Lose the whole cache?', '*You’re slower for a moment, never wrong.'],
    draw: (at, D, cam) => { const l = at('lose', .2), s = at('slower'), n = at('never'), a = S.server(-5.2, 4.6, 'Balance service', 'Balance', { fx: [['ok', n, TT]] }), d = S.db(4.8, -3.4, 'Database', 'DB'), k = S.cache(4.4, 5.4, 'Cache', 'CACHE', { fx: [['off', l, TT]] });
      return [link(a, d), link(a, k), a, d, k, note(k, 'empty', l, TT, 'bad'), go('balance?', s - .5, .8, [a, d]), go('12.4', s + .4, .8, [d, a], 'ok'), note(a, 'still the right number', n, TT, 'ok')]; } },
  { fade: .6, say: ['*That’s caching.', BIO] },
] });

REEL(6, { slug: 'money-is-gone', scenes: [
  { say: ['The money leaves your account.', '*Then the server crashes.'],
    hook: (at) => ({ side: 'l', face: [[0, 'l-m-buy']], taps: [[.1, .5, .93]], nums: [{ v: [[0, '50,000', '--second'], [at('leaves'), '30,000', '--main', 'tap']], lab: 'Toman in your wallet' }, { v: [[0, '?', '--mute2'], [at('crashes'), '0 GB', '--bad', 'bad']], lab: 'what you received' }] }) },
  { fade: .5, say: ['Paying and receiving are two separate changes.', '*That’s the danger.'],
    draw: (at, D, cam) => { const p = S.phone(-5.4, 6, 'm-wait', 'Your order', 'Buying…', { icon: 'wait' }), d = S.desk(4, -1, 'Database', 'DB', 'TWO CHANGES', [[[at('paying'), 'wallet   −20,000']], [[at('receiving'), 'package    +5 GB']]], { db: 1, fx: [['hot', at('danger') - .4, TT]] });
      return [link(p, d), p, d, go('buy 5 GB', .1, .6, [p, d]), note(d.on, 'what if only one happens?', at("that's"), TT, 'bad')]; } },
  { say: ['A transaction ties them together. Nothing is real', '*until the commit.'],
    draw: (at, D, cam) => { const c = at('commit'), d = S.desk(3, 0, 'Database', 'DB', [[0, 'PENDING'], [c, 'COMMITTED']], [[[0, '~wallet   −20,000'], [c, '^wallet   −20,000']], [[0, '~package    +5 GB'], [c, '^package    +5 GB']]], { db: 1, fx: [['ok', c, TT]] });
      return [d, note(d.on, 'both are only pending', at('nothing'), c - .1), note(d.on, 'both, in the same instant', c, TT, 'ok')]; } },
  { say: ['Crash in the middle, and it all rolls back.', '*Your money never left.'],
    draw: (at, D, cam) => { const r = at('rolls'), y = at('your'), p = S.phone(-5.4, 6, [[0, 'm-wait'], [y, 'm-buy']], 'Your wallet', [[0, '~waiting…'], [y, '^50,000']], { icon: [[0, 'wait'], [y, 'ok']] }), d = S.desk(4, -1, 'Database', 'DB', [[0, 'PENDING'], [r, 'ROLLED BACK']], [[[0, 'wallet   −20,000'], [r, '~wallet         0']], [[0, ''], [r, '~package        0']]], { db: 1, fx: [['bad', at('crash'), r]] });
      return [link(p, d), p, d, note(d.on, 'crash', at('crash', .1), r - .1, 'bad'), go('undone', y - .5, .7, [d, p], 'ok'), note(p, 'nothing was taken', at('never'), TT, 'ok')]; } },
  { say: ['And every step that touches money', '*is written in a log.'],
    draw: (at, D, cam) => { const b = S.board(1, 4, 'Audit log', 'ORDER 1042', [[[0, '10:02:01  charge']], [[at('step'), '10:02:01  package']], [[at('money'), '10:02:02  message']], [[at('written'), '^all three, or none']]], 8.6, 5.2);
      return [b, note(b.on, 'a record to read', at('log'), TT, 'ok')]; } },
  { fade: .6, say: ['*All or nothing. That’s a transaction.', BIO] },
] });

REEL(1, { slug: 'five-taps', scenes: [
  { say: ['You tapped Submit {5|five} times.', '*Why did it only count once?'],
    hook: (at) => { const T = [0, 1, 2, 3, 4].map((k) => .3 + k * .36); return { side: 'l', face: [[0, 'l-w-predict21']], taps: T.map((t) => [t, .47, .925]), nums: [{ v: [[0, '0', '--mute2']].concat(T.map((t, k) => [t, String(k + 1), '--main', 'tap'])), lab: 'tapped' }, { v: [[0, '?', '--mute2'], [at('once'), '1', '--second', 'win']], lab: 'counted' }] }; } },
  { fade: .5, say: ['The signal was weak. Your guess was saved,', '*but the reply never reached your phone.'],
    draw: (at, D) => { const s = at('saved'), r = at('reply'), n = at('never'), p = S.phone(-5.4, 6, 'w-predict21', 'Your guess', [[0, '~waiting…']], { icon: 'wait' }), d = S.desk(4, -1, 'Server', 'API', 'GUESSES', [[[0, ''], [s - .1, '^you      2-1']]], { fx: [['ok', s, TT]] }), m = [-.4, 2.4, 3.2];
      return [link(p, d), p, d, go('2-1', .3, .8, [p, d]), note(d.on, 'saved', s, r, 'ok'), TK('ok', [[r, d.a], [n + .1, m]], 'ok'), NT(m, 'lost on the way', n + .1, TT, 'bad')]; } },
  { say: ['So you tapped again, and the same request', '*arrived {5|five} times.'],
    draw: (at) => { const a = at('again'), f = at('arrived'), p = S.phone(-5.4, 6, 'w-predict21', 'Your guess', [[0, '~waiting…']], { icon: 'wait' }), d = S.desk(4, -1, 'Server', 'API', 'ARRIVED', [0, 1, 2, 3, 4].map((k) => [[0, ''], [a + .75 + k * .3, '`guess 2-1']]), { h: 5.7, fx: [['hot', f, TT]] });
      return [link(p, d), p, d, [0, 1, 2, 3, 4].map((k) => go('2-1', a - .1 + k * .3, .8, [p, d])), note(p, 'tap, tap, tap', a, f, 'hot'), note(d.on, 'the same one, 5 times', f + .5, TT, 'hot')].flat(); } },
  { say: ['A careless server does the job {5|five} times.', '*Now imagine that was a payment.'],
    draw: (at) => { const j = at('job'), n = at('now'), w = at('payment'), d = S.desk(0, 0, 'A careless server', 'API', [[0, 'DONE'], [n, 'CHARGED']], [0, 1, 2, 3, 4].map((k) => [[0, ''], [j + k * .16, '`guess 2-1'], [n + .1 + k * .12, '!−20,000']]), { h: 5.7, fx: [['bad', n, TT]] });
      return [d, note(d.on, 'paid five times', w, TT, 'bad')]; } },
  { say: ['The fix: your phone gives that guess a number,', '*and sends the same number each time.'],
    draw: (at) => { const n = at('number'), s = at('sends'), m = at('same'), p = S.phone(-5.4, 6, 'w-predict21', 'This guess is', [[0, '~no number'], [n, '#7F2A']], { icon: [[0, 'wait'], [n, 'ok']] }), d = S.desk(4, -1, 'Server', 'API', 'SEEN', [[[0, ''], [s + .75, '#7F2A']]], { fx: [['ok', s + .75, TT]] });
      return [link(p, d), p, d, note(p, 'one key per guess', n, s, 'ok'), go('#7F2A', s, .75, [p, d]), go('#7F2A', s + .5, .75, [p, d]), go('#7F2A', s + 1, .75, [p, d]), note(d.on, 'I know this one', Math.max(m + .5, s + 2), TT, 'ok')]; } },
  { say: ['The server has seen it before, so it changes nothing', '*and repeats its first answer.'],
    draw: (at) => { const b = at('before'), c = at('changes'), r = at('repeats'), p = S.phone(-5.4, 6, [[0, 'w-predict21'], [r + .8, 'w-saved']], 'Your guess', [[0, '~waiting…'], [r + .8, '^Saved once']], { icon: [[0, 'wait'], [r + .8, 'ok']] }), d = S.desk(4, -1, 'Server', 'API', 'GUESSES', [[[0, 'you      2-1']], [[0, ''], [c, '^still 1 row']]], { fx: [['ok', c, TT]] });
      return [link(p, d), p, d, go('#7F2A', .1, .8, [p, d]), note(d.on, 'seen before', b, r, 'ok'), go('saved', r + .05, .75, [d, p], 'ok'), note(p, 'counted once', r + 1, TT, 'ok')]; } },
  { fade: .6, say: ['*It’s called idempotency.', 'Try to break it yourself. The link’s on my profile.'] },
] });
