REEL(7, { slug: 'one-tap', scenes: [
  { say: ['You tap Buy.', '*What happens in the next second?'],
    hook: (at, D) => ({ side: 'r', face: [[0, 'l-m-buy'], [at('second', .2), 'l-m-done']], taps: [[.35, .5, .93]], nums: [{ count: { from: 0, to: 1, t: [.45, at('second', .3)], fmt: (n) => n.toFixed(2) }, lab: 'seconds' }, { v: [[0, '?', '--mute2'], [at('second', .3), '4', '--second']], lab: 'stops on the way' }] }) },
  { fade: .5, say: ['Your tap may arrive late, arrive twice,', '*or never arrive.'],
    draw: (at, D, cam) => { const l = at('late'), w = at('twice'), n = at('never'), p = S.phone(-5.2, 5.4, 'm-wait', '5 GB, 30 days', 'Buying…', { icon: 'wait' }), g = S.gate(4.6, -1, 'Front door'), mid = [1.4, 1.6, 4];
      return [link(p, g), p, g, go('buy', .3, 1.7, [p, g]), note(g, 'late', l, w - .3), go('buy', w - .5, .8, [p, g]), go('buy', w - .15, .8, [p, g]), note(g, 'twice', w + .2, n - .1, 'hot'), TK('buy', [[n - .2, p.a], [n + .5, mid]], 'bad'), note(mid, 'or never', n + .4, TT, 'bad')]; } },
  { say: ['The front door checks who you are,', '*and how often you ask.'],
    draw: (at, D, cam) => { const w = at('who'), h = at('often'), g = S.gate(-4.6, 5.4, 'Front door', { fx: [['hot', .7, w], ['ok', h + .1, TT]] }), b = S.board(4, -.6, 'Two quick checks', 'BEFORE ANYTHING', [[[.3, 'pass'], [w, '^pass     valid']], [[.3, 'visits'], [h, '^visits   3 of 10']]], 6.8, 3);
      return [link(g, b), g, b, go('buy', .1, .7, [[0, 9, 2], g]), note(g, 'come in', h + .3, TT, 'ok')]; } },
  { say: ['Then one write to the database.', '*That’s all you wait for.'],
    draw: (at, D, cam) => { const t = at('write'), w = at('wait'), p = S.phone(-5.6, 6.8, [[0, 'm-wait'], [w, 'm-done']], '5 GB, 30 days', [[0, 'Buying…'], [w, '^Done']], { icon: [[0, 'wait'], [w, 'ok']] }), s = S.server(5.2, 3, 'Packages', 'Packages'), d = S.db(1, -4.4, 'Database', 'DB', { fx: [['ok', t + .5, TT]] });
      return [link(p, s, d), p, s, d, go('buy', t - .2, .7, [s, d]), note(d, 'saved in 30 ms', t + .5, TT, 'ok'), go('done', w - .8, .8, [s, p], 'ok')]; } },
  { say: ['The slow work begins', '*after your screen says Done.'],
    draw: (at, D, cam) => { const a = at('after'), q = S.tray(-1, -2.6, 'Queue', 4), w = S.server(6, 4.6, 'Worker', 'Worker', { fx: [['hot', a + .8, TT]] }), t = S.tower(8.4, -3.6, 'Partner', { fx: [['ok', a + 1.7, TT]] }), p = S.phone(-5, 8.6, 'm-done', '5 GB, 30 days', '^Done', { icon: 'ok' }), k = q.sl(0);
      return [link(q, w, t), q, w, t, p, q.job(0, 0, a), q.job(1, 0, TT), note(k, 'activate, send a text', .4, a - .1), go('', a, .7, [k, w]), go('activate', a + .9, .8, [w, t]), note(w, 'no one is waiting', a + 1.1, TT, 'ok')]; } },
  { fade: .6, say: ['*One tap, four stops.', 'Follow it yourself. The link’s in my bio.'] },
] });

REEL(8, { slug: 'saying-no', scenes: [
  { say: ['A good server says no.', '*On purpose.'],
    hook: (at) => ({ side: 'l', face: [[0, 'l-w-login']], nums: [{ v: [[0, '?', '--mute2'], [at('no', -.1), '429', '--bad', 'bad']], lab: 'too many requests' }, { v: [[0, '30 s', '--second']], lab: 'then try again' }] }) },
  { fade: .5, say: ['A script sends thousands of requests.', '*A player sends one.'],
    draw: (at, D, cam) => { const b = S.block(-1, -4.6, 'A script', 'BOT'), p = S.phone(-5.6, 6.8, 'w-home', 'World Cup', 'Predict', { icon: 'ball', label: 'A player' }), g = S.gate(5.6, 2.6, 'Front door', { fx: [['hot', .8, TT]] }), o = [link(b, g), link(p, g), b, p, g]; for (let i = 0; i < 13; i++) o.push(go('', .15 + i * .23, .75, [b, g], 'dark'));
      return o.concat([note(b, 'thousands', at('thousands'), TT, 'bad'), go('predict', at('player'), .9, [p, g]), note(p, 'just one', at('one'), TT, 'ok')]); } },
  { say: ['So the front door counts.', '*{5|Five} tries, and the script hits a wall.'],
    draw: (at, D, cam) => { const c = at('counts'), h = at('hits'), b = S.block(-5.4, 5.6, 'A script', 'BOT'), g = S.desk(3.6, -.6, 'Front door', 'GATE', 'TRIES THIS MINUTE', [[[0, '0'], [c, '1'], [c + .35, '2'], [c + .7, '3'], [c + 1.05, '4'], [c + 1.4, '!5']], [[0, ''], [h, '`blocked']]], { fx: [['bad', h, TT]] }), o = [link(b, g), b, g];
      for (let i = 0; i < 5; i++) o.push(go('', c - .6 + i * .35, .6, [b, g], 'dark')); const m = [1.8, 1.2, 4]; return o.concat([TK('try 6', [[h - .3, b.a], [h + .3, m], [h + .8, b.a]], 'bad'), note(g, 'no more for now', h + .1, TT, 'bad')]); } },
  { say: ['The reply says when to come back.', '*A polite client waits, then asks again.'],
    draw: (at, D, cam) => { const w = at('waits'), g = at('again'), s = S.server(-4.6, 5, 'Match sync', 'Sync', { fx: [['hot', w, g - .3]] }), t = S.tower(4.8, -1.6, 'Results feed', { fx: [['bad', .8, w]] });
      return [link(s, t), s, t, go('results?', .1, .6, [s, t]), go('429', .9, .8, [t, s], 'bad'), note(t, 'come back in 30 s', at('when'), w - .1, 'bad'), note(s, 'waiting 30 s', w - .1, g - .4), go('results?', g - .5, .5, [s, t]), go('2 – 1', g + .1, .6, [t, s], 'ok'), note(s, 'got the results', g + .6, TT, 'ok')]; } },
  { say: ['If everyone returns at once, it falls again.', '*So add a little randomness.'],
    draw: (at, D, cam) => { const f = at('falls'), r = at('randomness'), c = [[-6.6, 1.4], [-2.8, 7.4], [5.2, 8.2]].map(([u, v], i) => S.block(u, v, 'Client ' + (i + 1), String(i + 1), { size: 20 })), s = S.server(4.2, -1.4, 'Service', 'API', { fx: [['bad', f, at('so')], ['ok', r, TT]] }), o = [c.map((k) => link(k, s)), c, s];
      c.forEach((k, i) => o.push(go('', f - .75, .75, [k, s]), go('', at('add') + i * .7, .7, [k, s], 'ok'))); return o.concat([note(s, 'all at once', f, at('so'), 'bad'), note(s, 'spread out', r, TT, 'ok')]); } },
  { fade: .6, say: ['*That’s rate limiting.', 'Play the lesson yourself. The link’s in my bio.'] },
] });

REEL(9, { slug: 'five-digits', scenes: [
  { say: ['Your login code has only {5|five} digits.', '*Why is that safe?'],
    hook: (at) => ({ side: 'r', face: [[0, 'l-w-otp4']], nums: [{ v: [[0, '5', '--main']], lab: 'digits' }, { count: { from: 0, to: 100000, t: [at('5'), at('safe')], fmt: big }, c: '--second', lab: 'possible codes' }] }) },
  { fade: .5, say: ['The server keeps only a scrambled copy,', '*for a few minutes.'],
    draw: (at, D, cam) => { const s = at('scrambled'), f = at('few'), p = S.phone(-5.4, 5.8, 'w-otp', 'Text message', '48210', { icon: 'lock' }), d = S.desk(4, -1, 'Server', 'Login', 'STORED COPY', [[[0, '48210'], [s, '!8f3c a91e 07d2']], [[0, ''], [f, 'expires  2:00'], [f + .5, 'expires  1:59'], [f + 1, 'expires  1:58'], [f + 1.5, 'expires  1:57']]]);
      return [link(p, d), p, d, go('48210', .1, .8, [d, p]), note(d, 'unreadable, even to us', s, f - .1, 'hot'), note(d, 'then it’s gone', f, TT, 'ok')]; } },
  { say: ['It counts every wrong guess.', '*A few misses, and the number locks.'],
    draw: (at, D, cam) => { const l = at('locks'), c = at('counts'), b = S.block(-5.4, 5.6, 'A guesser', 'BOT'), d = S.desk(3.6, -.6, 'Server', 'Login', 'WRONG GUESSES', [[[0, '0'], [c, '1'], [c + .6, '2'], [c + 1.2, '!3']], [[0, ''], [l, '`locked']]], { fx: [['bad', l, TT]] }), g = ['10000', '10001', '10002'];
      return [link(b, d), b, d, g.map((x, i) => go(x, c - .55 + i * .6, .55, [b, d], 'dark')), TK('10003', [[l - .3, b.a], [l + .3, [1.8, 1.2, 4]], [l + .8, b.a]], 'bad'), note(d, 'no more guesses', l + .1, TT, 'bad')]; } },
  { say: ['Get it right, and your phone', '*receives a signed pass.'],
    draw: (at, D, cam) => { const r = at('receives'), s = at('signed'), p = S.phone(-5.4, 5.8, [[0, 'w-otp4'], [s + .5, 'w-home']], 'World Cup', [[0, '~checking…'], [s + .5, '^You’re in']], { icon: [[0, 'lock'], [s + .5, 'ball']] }), d = S.desk(4, -1, 'Server', 'Login', 'CHECK', [[[0, '~comparing…'], [at('right'), '^it matches']], [[0, ''], [r, 'signed for: you']]], { fx: [['ok', at('right'), TT]] });
      return [link(p, d), p, d, go('48210', 0, .6, [p, d]), go('pass', s - .3, .8, [d, p], 'ok'), note(p, 'your pass', s + .6, TT, 'ok')]; } },
  { say: ['Any copy of the server can check it alone.', '*Nobody has to look you up.'],
    draw: (at, D, cam) => { const c = at('check'), p = S.phone(-6.4, 7.8, 'w-home', 'World Cup', '^You’re in', { icon: 'ball' }), s = [[-2.6, -5], [4, -1.6], [6.4, 5]].map(([u, v], i) => S.server(u, v, 'Copy ' + (i + 1), 'API', { fx: [['ok', c + i * .6, TT]] }));
      return [s.map((k) => link(p, k)), p, s, s.map((k, i) => go('pass', c - .7 + i * .6, .7, [p, k])), s.map((k, i) => note(k, 'valid', c + i * .6, TT, 'ok'))]; } },
  { fade: .6, say: ['*That’s how sign-in works.', 'Play the lesson yourself. The link’s in my bio.'] },
] });

REEL(10, { slug: 'two-seconds', scenes: [
  { say: ['One search takes {2 seconds.|two seconds.}', '*Another takes {3 milliseconds.|three milliseconds.}'],
    hook: (at) => ({ side: 'l', face: [[0, 'l-g-search']], nums: [{ count: { from: 0, to: 2, t: [.1, 1.7], fmt: (n) => n.toFixed(1) + ' s' }, c: '--bad', lab: 'reading every row' }, { v: [[0, '?', '--mute2'], [at('3milliseconds', -.05), '3 ms', '--accent']], lab: 'using an index' }] }) },
  { fade: .5, say: ['The slow one reads every row,', '*looking for your words.'],
    draw: (at, D, cam) => { const R = ['blue case  12', 'green cable', 'red phone  128', 'black phone 256', 'white charger', 'red phone  256'], t = .3, k = (at('words') - t) / 6, b = S.board(1, 4, 'Shop database', 'READING ROW BY ROW', R.map((r, i) => [[0, '~' + r], [t + i * k, '!' + r], [t + (i + 1) * k, (i === 5 ? '^' : '~') + r]]), 8.6, 6.6);
      return [b, note(b.on, 'every row, every time', at('looking'), TT, 'bad')]; } },
  { say: ['The fast one keeps a drawer', '*for every word: red, phone, {256.|two five six.}'],
    draw: (at, D, cam) => { const N = [['red', 'red'], ['phone', 'phone'], ['256', '256']], i = I(-5.4, -2.6, 12.4, 4.8, 'Search index'), b = N.map(([n, w], k) => { const t = at(w); return mv(B(-4.6 + k * 3.7, -1.8, 0, 3.3, 2.6, 2.2, 'cream', { face: n, size: 19, fx: [['hot', t, TT]] }), [[t, [0, 0, 0]], [t + .4, [0, 1.3, 0]]]); });
      return [i, b, N.map(([n, w], k) => note([-2.9 + k * 3.7, .8, 2.2], ['3 products', '5 products', '2 products'][k], at(w, .2), TT))]; } },
  { say: ['Open three drawers.', '*What’s in all three is your answer.'],
    draw: (at, D, cam) => { const r = at('all'), N = ['red', 'phone', '256'], i = I(-5.4, -4.6, 12.4, 4.8, 'Search index'), b = N.map((n, k) => mv(B(-4.6 + k * 3.7, -3.8, 0, 3.3, 2.6, 2.2, 'hot', { face: n, size: 19 }), [[-1, [0, 0, 0]], [-.6, [0, 1.3, 0]]])), p = S.phone(-3.4, 9.2, 'g-search', 'red phone 256', [[0, '~searching…'], [r + .5, '^2 results']], { icon: 'find' });
      return [N.map((n, k) => link([-2.9 + k * 3.7, -2, 0], p)), i, b, p, N.map((n, k) => go('', at('three') - .2 + k * .3, r - at('three') + .5 - k * .3, [[-2.9 + k * 3.7, -1.2, 2.2], p])), note(p, 'in 3 ms', r + .5, TT, 'ok')]; } },
  { say: ['The shelf price may lag a second.', '*The till always asks the original.'],
    draw: (at, D, cam) => { const o = at('original'), s = S.desk(-4.6, 5.6, 'Search', 'Search', 'PRICE (COPY)', [[[0, '`249'], [D - .9, '^239']]], { h: 2.1 }), c = S.desk(3.8, -2, 'Catalogue', 'Catalog', 'PRICE', [[[0, '^239']]], { h: 2.1, fx: [['ok', o - .2, TT]] }), k = S.block(7, 7.2, 'The till', 'PAY', { size: 16 });
      return [link(c, s), link(c, k), s, c, k, note(s, 'a moment behind', at('lag'), at('till')), go('price?', at('asks', -.2), .6, [k, c]), go('239', o - .1, .6, [c, k], 'ok'), note(k, 'the exact price', o + .5, TT, 'ok'), go('239', o + .1, .8, [c, s], 'ok')]; } },
  { fade: .6, say: ['*That’s a search index.', 'Play the lesson yourself. The link’s in my bio.'] },
] });

REEL(11, { slug: 'two-a-m', scenes: [
  { say: ['{2 a.m.|Two A M.} Two servers wake up', '*for the same job.'],
    draw: (at, D, cam) => { const w = at('wake'), a = S.desk(-4.4, 3.2, 'Copy 1', 'Sync', [[0, '02:00']], [[[0, '~asleep'], [w, '!get results']]], { h: 2.1, fx: [['hot', w, TT]] }), b = S.desk(4.6, 0, 'Copy 2', 'Sync', [[0, '02:00']], [[[0, '~asleep'], [w + .25, '!get results']]], { h: 2.1, fx: [['hot', w + .25, TT]] });
      return [a, b, note(a, 'my turn', at('same', -.1), TT, 'hot'), note(b, 'my turn', at('same', .15), TT, 'hot')]; } },
  { say: ['The same data is fetched twice,', '*and the same work is done twice.'],
    draw: (at, D, cam) => { const a = S.server(-5.4, 4.4, 'Copy 1', 'Sync'), b = S.server(5, 5.4, 'Copy 2', 'Sync'), t = S.tower(.4, -3.4, 'Results feed', { fx: [['bad', at('twice'), TT]] });
      return [link(a, t), link(b, t), a, b, t, go('results?', .2, .9, [a, t]), go('results?', .5, .9, [b, t]), note(t, 'asked twice', at('twice'), TT, 'bad'), go('2 – 1', at('and'), .8, [t, a], 'ok'), go('2 – 1', at('and', .2), .8, [t, b], 'ok'), note(a, 'scoring…', at('work'), TT, 'bad'), note(b, 'scoring…', at('work', .2), TT, 'bad')]; } },
  { say: ['So they share one lock.', '*The first to write its name is the leader.'],
    draw: (at, D, cam) => { const w = at('write'), a = S.server(-5.6, 5, 'Copy 1', 'Sync', { fx: [['ok', at('leader'), TT]] }), b = S.server(5.4, 6, 'Copy 2', 'Sync', { fx: [['off', at('leader'), TT]] }), k = S.desk(.6, -2.4, 'Shared lock', 'LOCK', 'LEADER', [[[0, '~nobody'], [w + .2, '!copy 1']]], { h: 2.1, fx: [['hot', w + .2, TT]] });
      return [link(a, k), link(b, k), a, b, k, go('copy 1', w - .6, .8, [a, k]), go('copy 2', w - .1, .8, [b, k], 'dark'), note(b, 'taken, I’ll wait', at('is'), TT), note(a, 'I lead', at('leader'), TT, 'ok')]; } },
  { say: ['The lock has a time limit,', '*so a dead leader can’t keep it.'],
    draw: (at, D, cam) => { cam(0, [.6, -2, 2.6, 310]); cam(at('so', -.4), 'all'); const d = at('dead'), n = [0, 1, 2, 3, 4, 5, 6].map((i) => [.3 + i * (d + 1.2 - .3) / 7, i < 6 ? 'free in ' + (30 - i * 5) + ' s' : '^free']), a = S.server(-5.6, 5, 'Copy 1', 'Sync', { fx: [['bad', d, TT]] }), b = S.server(5.4, 6, 'Copy 2', 'Sync'), k = S.desk(.6, -2.4, 'Shared lock', 'LOCK', 'LEADER', [[[0, '!copy 1'], [d + 1.2, '~nobody']], [[0, 'free in 30 s'], ...n.slice(1)]], { fx: [['hot', 0, d + 1.2]] });
      return [link(a, k), link(b, k), a, b, k, note(a, 'crashed', d, TT, 'bad')]; } },
  { say: ['For a moment nobody leads.', '*Then the next one takes over.'],
    draw: (at, D, cam) => { const t = at('next'), a = S.server(-5.6, 5, 'Copy 1', 'Sync', { fx: [['bad', 0, TT]], led: '#F0666A' }), b = S.server(5.4, 6, 'Copy 2', 'Sync', { fx: [['ok', t + .5, TT]] }), k = S.desk(.6, -2.4, 'Shared lock', 'LOCK', 'LEADER', [[[0, '~nobody'], [t + .1, '!copy 2']]], { h: 2.1, fx: [['hot', t + .1, TT]] });
      return [link(a, k), link(b, k), a, b, k, note(k, 'a short gap', at('nobody'), t - .3, 'bad'), go('copy 2', t - .6, .7, [b, k]), note(b, 'I lead now', t + .5, TT, 'ok')]; } },
  { fade: .6, say: ['*That’s leader election.', 'Play the lesson yourself. The link’s in my bio.'] },
] });
