// reels 32 to 38: walls, honest data, reading and writing, and TOGAF
REEL(32, { slug: 'one-leak', scenes: [
  { say: ['One small leak.', '*Why did the whole ship sink?'],
    draw: (at) => { const w = at('whole'), c = crew(0, 2, 'One big room', 15, 5, (k) => [['bad', k === 7 ? .5 : w - .3 + Math.abs(k - 7) * .11, TT]]);
      return [c, note(c.at(7), 'a leak', .5, w, 'bad'), note(c, 'no walls', w + .4, TT, 'bad')]; } },
  { fade: .5, say: ['{10|Ten} workers share every job.', '*One slow partner takes them all.'],
    draw: (at) => { const s = at('slow'), a = at('all'), c = crew(-2.4, -.6, 'All your workers', 10, 5, (k) => [['bad', s - .1 + k * (a - s + .1) / 10, TT]]), t = S.tower(7.6, -6, 'A slow partner', { fx: [['bad', s - .2, TT]] }), q = K(-5.4, 8, 'A quick job', 'balance?');
      return [link(c, t), link(q, c), c, t, q, [0, 1, 2].map((i) => go('', s - .1 + i * .3, .7, [c.at(i * 3 + 2), t], 'bad')), go('balance?', a - .3, .7, [q, c.at(5)]), note(q, 'nobody is free', a + .3, TT, 'bad')]; } },
  { say: ['So build walls. {4|Four} for the partner,', '*{6|six} for everyone else.'],
    draw: (at) => { const f = at('4'), x = at('6'), a = crew(-.6, -3.6, 'For the partner', 4, 4, () => [['hot', f, TT]]), b = crew(.6, 5, 'For everyone else', 6, 3, () => [['ok', x, TT]]);
      return [a, b, note(a, 'four, and no more', f, TT, 'hot'), note(b, 'always kept free', x, TT, 'ok')]; } },
  { say: ['The partner’s room fills up.', '*The other six don’t even notice.'],
    draw: (at) => { const f = at('fills'), o = at('other'), a = crew(-2.6, -3.8, 'For the partner', 4, 4, (k) => [['bad', f - .3 + k * .2, TT]]), b = crew(-2, 4.8, 'For everyone else', 6, 3, (k) => k % 2 ? [] : [['ok', o + k * .2, TT]]), t = S.tower(8, -7.4, 'A slow partner', { fx: [['bad', 0, TT]] }), d = S.db(8.4, 3.4, 'Database', 'DB');
      return [link(a, t), link(b, d), a, b, t, d, note(a, 'full, and that is all', f + .4, TT, 'bad'), [0, 2, 4].map((k) => [go('', o - .3 + k * .2, .5, [b.at(k), d]), go('', o + .3 + k * .2, .5, [d, b.at(k)], 'ok')])]; } },
  { say: ['The price? Sometimes a worker sits idle.', '*That’s what a quiet night costs.'],
    draw: (at) => { const i = at('idle'), q = at('quiet'), a = crew(-.6, -3.6, 'For the partner', 4, 4, (k) => [['off', i - .3, TT]]), b = crew(.6, 5, 'For everyone else', 6, 3, () => [['ok', .2, TT]]);
      return [a, b, note(a, 'nothing to do', i - .3, q), note(b, 'nobody woke you up', q, TT, 'ok')]; } },
  { fade: .6, say: ['*That’s a Bulkhead.', BIO] },
] });

REEL(33, { slug: 'paid-but-sold-out', scenes: [
  { say: ['Your money is taken.', '*Then the last one sells out.'],
    hook: (at) => ({ side: 'r', face: [[0, 'l-g-product']], nums: [{ v: [[0, '?', '--mute2'], [at('taken', -.05), 'Paid', '--accent', 'win']], lab: 'your order' }, { v: [[0, '1', '--second'], [at('last', .1), '0', '--bad', 'bad']], lab: 'left in stock' }] }) },
  { fade: .5, say: ['Order, payment, stock. {3|Three} databases,', '*and no single undo.'],
    draw: (at) => { const T = ['order', 'payment', 'stock'].map((w) => at(w)), n = at('single'), k = [['Order', 'saved', -5, -4], ['Payment', 'money taken', 1, 1.6], ['Stock', 'none left', 7, 7.2]].map(([l, r, u, v], i) => S.desk(u, v, l, 'DB', l.toUpperCase(), [[[T[i], (i === 2 ? '`' : '^') + r]]], { db: 1, h: 2.2, fx: [[i === 2 ? 'bad' : 'ok', T[i], TT]] }));
      return [link(...k), k, note(k[1], 'each one is already real', n, TT, 'bad')]; } },
  { say: ['So make a chain of small steps.', '*Each one tells the next.'],
    draw: (at) => { const m = at('chain'), e = at('each'), k = [['Order', 'order', -5.4, -4.4], ['Payment', 'pay', .6, 1.6], ['Stock', 'stock', 6.6, 7.6]].map(([l, f, u, v], i) => S.server(u, v, l, f, { fx: [['ok', e + i * .6 - .1, TT]] }));
      return [link(...k), k, note(k[0], 'done, really', m, e), go('order placed', e, .6, [k[0], k[1]], 'ok'), go('paid', e + .6, .6, [k[1], k[2]], 'ok'), note(k[2], 'your turn', e + 1.1, TT, 'ok')]; } },
  { say: ['Stock says no? Walk backwards.', '*Refund, then cancel.'],
    draw: (at) => { const n = at('no'), r = at('refund'), c = at('cancel'), k = [['Order', 'order', -5.4, -4.4, c + .2], ['Payment', 'pay', .6, 1.6, r + .2], ['Stock', 'stock', 6.6, 7.6, n]].map(([l, f, u, v, t], i) => S.server(u, v, l, f, { fx: [[i === 2 ? 'bad' : 'hot', t, TT]] }));
      return [link(...k), k, note(k[2], 'none left', n, TT, 'bad'), go('', r - .5, .6, [k[2], k[1]], 'bad'), note(k[1], 'money back', r + .2, TT, 'hot'), go('', c - .4, .6, [k[1], k[0]], 'bad'), note(k[0], 'cancelled, sorry', c + .2, TT, 'hot')]; } },
  { say: ['You can’t erase what happened.', '*You can make it right.'],
    draw: (at) => { const e = at('erase'), m = at('make'), b = S.board(1, 4, 'What the bank sees', 'YOUR ACCOUNT', [[[0, '10:02   money out']], [[m, '^10:03   money back']], [[m + .5, '^owed    nothing']]], 8.8, 4.6);
      return [b, note(b.on, 'this stays', e, m - .1), note(b.on, 'and this puts it right', m, TT, 'ok')]; } },
  { fade: .6, say: ['*That’s a Saga.', BIO] },
] });

REEL(34, { slug: 'saved-but-silent', scenes: [
  { say: ['Your order is saved. The message isn’t sent.', '*Nobody will ever know.'],
    hook: (at) => ({ side: 'l', face: [[0, 'l-m-done']], nums: [{ v: [[0, 'Saved', '--accent']], lab: 'your order' }, { v: [[0, '?', '--mute2'], [at('nobody', -.05), '0', '--bad', 'bad']], lab: 'people told' }] }) },
  { fade: .5, say: ['First save, then tell.', '*The crash loves the gap in between.'],
    draw: (at) => { const s = at('save'), c = at('crash'), g = at('gap'), p = S.server(-5.6, 2.6, 'Purchases', 'Service', { fx: [['bad', c, TT]] }), d = S.db(3.6, -4.4, 'Database', 'DB', { fx: [['ok', s + .3, TT]] }), q = S.tray(5, 6.6, 'Queue', 4);
      return [link(p, d), link(p, q), p, d, q, go('order', s - .3, .6, [p, d], 'ok'), note(d, 'saved', s + .3, TT, 'ok'), note(p, 'crash', c, TT, 'bad'), note(q, 'nothing arrives', g, TT, 'bad')]; } },
  { say: ['So write the message down', '*in the same breath as the order.'],
    draw: (at) => { const w = at('write'), s = at('same'), d = S.desk(1, 1, 'One database', 'DB', 'ONE SAVE', [[[w, '~orders    #77'], [s, '^orders    #77']], [[w + .3, '~outbox    #77'], [s, '^outbox    #77']]], { db: 1, h: 2.9, fx: [['ok', s, TT]] });
      return [d, note(d, 'both, or neither', s + .1, TT, 'ok')]; } },
  { say: ['A small postman picks it up,', '*sends it, and ticks it off.'],
    draw: (at) => { const p = at('postman'), s = at('sends'), t = at('ticks'), d = S.desk(-4, -3, 'Database', 'DB', 'OUTBOX', [[[0, '#77   not sent'], [t, '^#77   sent']]], { db: 1, h: 2.2 }), m = K(-1.4, 6, 'The postman', 'post', 'hot'), q = S.tray(6.6, .6, 'Queue', 4);
      return [link(m, d), link(m, q), d, m, q, go('anything?', p - .4, .6, [m, d]), go('#77', p + .5, .6, [d, m]), go('#77', s - .1, .6, [m, q.sl(0)], 'ok'), q.job(0, s + .5, TT, 'ok'), go('', t - .4, .5, [m, d], 'ok')]; } },
  { say: ['Not sure it went? He sends it twice.', '*Better twice than never.'],
    draw: (at) => { const n = at('not'), s = at('sends'), b = at('better'), m = K(-5.4, -1, 'The postman', 'post', 'hot'), q = S.tray(1.4, 3.4, 'Queue', 4), r = K(7.4, 9, 'The receiver', 'once', 'cream', { fx: [['ok', b + .7, TT]] });
      return [link(m, q, r), m, q, r, note(m, 'did it arrive?', n, s, 'hot'), q.job(0, 0, TT), go('#77', s, .6, [m, q.sl(1)]), q.job(1, s + .6, TT), go('', b, .7, [q.sl(0), r], 'ok'), note(r, 'I’ve seen that one', b + .7, TT, 'ok')]; } },
  { fade: .6, say: ['*That’s the Outbox.', BIO] },
] });

REEL(35, { slug: 'one-writes-many-read', scenes: [
  { say: ['One seller changes a price.', '*{50,000|Fifty thousand} shoppers look at it.'],
    hook: (at) => ({ side: 'r', face: [[0, 'l-g-home']], nums: [{ v: [[0, '1', '--second']], lab: 'person writes' }, { count: { from: 0, to: 50000, t: [at('50000', -.2), at('look', .4)], fmt: big }, lab: 'people read' }] }) },
  { fade: .5, say: ['One table does both jobs,', '*and each side slows the other.'],
    draw: (at) => { const b = at('both'), s = at('slows'), w = K(-6, -4, 'The seller', 'edit', 'dark'), d = S.db(1, 1.4, 'One big table', 'DB', { fx: [['bad', s, TT]] }), r = [[-5.4, 6.6], [1.4, 9.4], [7.6, 6]].map(([u, v]) => K(u, v, 'A shopper', 'look')), o = [link(w, d), r.map((x) => link(x, d)), w, d, r, go('249', b - .3, .8, [w, d])];
      for (let i = 0; i < 6; i++) o.push(go('', b - .2 + i * .3, .6, [r[i % 3], d])); return o.concat([note(d, 'everyone waits', s, TT, 'bad')]); } },
  { say: ['So split it. One side checks the rules,', '*the other just answers.'],
    draw: (at) => { const c = at('checks'), a = at('other', .1), w = S.desk(-4, -4, 'Write side', 'DB', 'RULES', [[[c, '^price above 0']], [[c + .3, '^seller owns it']]], { db: 1, h: 2.9, fx: [['hot', c, a - .3]] }), r = S.desk(3.4, 3.4, 'Read side', 'DB', 'READY TO SHOW', [[[0, '~…'], [a - .4, '^phone   249']]], { db: 1, h: 2.2, fx: [['ok', a - .4, TT]] }), p = S.phone(-4.6, 9.6, 'g-product', 'Price', [[0, '~…'], [a + .4, '^249']], { icon: 'tag' });
      return [link(w, r, p), w, r, p, go('news', a - 1, .6, [w, r], 'ok'), go('249', a - .1, .5, [r, p], 'ok')]; } },
  { say: ['For a moment, shoppers see the old price.', '*The till never does.'],
    draw: (at) => { const m = at('moment'), o = at('old'), t = at('till', -.25), w = S.desk(-4, -4, 'Write side', 'DB', 'PRICE', [[[0, '249'], [m - .2, '!239']]], { db: 1, h: 2.2, fx: [['hot', m - .2, m + .5]] }), r = S.desk(4.6, 2, 'Read side', 'DB', 'PRICE', [[[0, '249'], [t + .5, '^239']]], { db: 1, h: 2.2 }), k = K(-5.6, 7.4, 'The till', 'pay', 'cream', { fx: [['ok', t + .3, TT]] });
      return [link(w, r), link(w, k), w, r, k, note(r, 'one second behind', o - .2, t, 'hot'), go('239', t - .2, .5, [w, k], 'ok'), go('239', t, .5, [w, r], 'ok'), note(k, 'always right', t + .3, TT, 'ok')]; } },
  { say: ['A quiet settings page?', '*One table is plenty.'],
    draw: (at) => { const o = at('one'), p = K(-4.8, 4.8, 'Settings', 'page'), d = S.db(4.8, -1.2, 'One table', 'DB', { fx: [['ok', o, TT]] });
      return [link(p, d), p, d, go('save', .3, .7, [p, d]), go('show', 1.1, .7, [d, p], 'ok'), note(d, 'nothing to split', o, TT, 'ok')]; } },
  { fade: .6, say: ['*That’s {CQRS.|C Q R S.}', BIO] },
] });

REEL(36, { slug: 'where-did-it-go', scenes: [
  { say: ['Your wallet says {50,000.|fifty thousand.}', '*But how did it get there?'],
    hook: (at) => ({ side: 'l', face: [[0, 'l-m-home']], nums: [{ v: [[0, '50,000', '--main']], lab: 'Toman, right now' }, { v: [[0, '?', '--mute2']], lab: 'what happened' }] }) },
  { fade: .5, say: ['A single number has no memory.', '*Each change rubs out the last one.'],
    draw: (at) => { const c = at('change'), r = at('rubs'), d = S.desk(1, 1, 'Database', 'DB', 'BALANCE', [[[0, '70,000'], [c, '40,000'], [r + .3, '!50,000']], [[r + .3, '~before:  ?']]], { db: 1, h: 2.9, fx: [['hot', c, c + .4], ['hot', r + .3, TT]] });
      return [d, note(d, 'nobody can tell you why', r + .6, TT, 'bad')]; } },
  { say: ['So keep what happened, not the total.', '*Charged. Bought. A gift.'],
    draw: (at) => { const c = at('charged'), b = at('bought'), g = at('gift'), e = S.board(1, 4, 'What happened', 'NEVER CHANGED', [[[0, '~not a total,'], [c, '^+70,000  charged']], [[0, '~but every step'], [b, '`-30,000  5 GB']], [[g, '^+10,000  a gift']]], 9, 4.8);
      return [e, note(e.on, 'only ever added to', g + .3, TT, 'ok')]; } },
  { say: ['Add them up, and there’s your balance.', '*On any day you like.'],
    draw: (at) => { const a = at('add'), b = at('balance'), n = at('on', .1), e = S.board(-3, -3, 'What happened', 'EVENTS', [[[0, '+70,000'], [n, '^+70,000']], [[0, '-30,000'], [n + .4, '^-30,000']], [[0, '+10,000'], [n, '~+10,000']]], 7.2, 4), v = S.desk(4.6, 6, 'Worked out', 'View', [[0, 'TODAY'], [n, '5 MARCH']], [[[0, '~…'], [b, '^50,000'], [n + .6, '!40,000']]], { h: 2.2, fx: [['ok', b, n], ['hot', n + .6, TT]] });
      return [link(e, v), e, v, go('add up', a, .7, [e, v]), go('', n, .6, [e, v]), note(v, 'not a guess', n + .7, TT, 'ok')]; } },
  { say: ['A mistake? Never edit the past.', '*Add a line that puts it right.'],
    draw: (at) => { const m = at('mistake'), a = at('add'), e = S.board(1, 4, 'What happened', 'NEVER CHANGED', ['+70,000  charged', [[0, '-30,000  5 GB'], [m, '`-30,000  5 GB']], '+10,000  a gift', [[a, '^+30,000  refund']]], 9, 5.6);
      return [e, note(e.on, 'both stay on record', a + .4, TT, 'ok')]; } },
  { fade: .6, say: ['*That’s Event Sourcing.', BIO] },
] });

REEL(37, { slug: 'a-bad-city', scenes: [
  { say: ['{30|Thirty} good buildings.', '*One bad city.'],
    draw: (at) => { const o = at('one'), i = I(-6.4, -5.8, 13.2, 11.2, 'Your company'), b = []; for (let y = 0; y < 5; y++) for (let x = 0; x < 6; x++) { const k = y * 6 + x; b.push(B(-5.7 + x * 2.05, -5.1 + y * 2.05, 0, 1.5, 1.5, 1.1 + ((k * 7) % 5) * .75, 'cream', { on: [k < 10 ? 0 : (k - 10) * .05, TT], fx: [['bad', o - .15 + ((k * 11) % 30) * .024, TT]] })); }
      return [i, b, note([0, -.4, 4.4], 'no streets, no plan', o + .7, TT, 'bad')]; } },
  { fade: .5, say: ['Every team built its own system,', '*with its own list of customers.'],
    draw: (at) => { const e = at('every'), l = at('list'), N = [['Sales', -5.4, -4.4], ['Delivery', 4.6, -4], ['Finance', -4.8, 2.6], ['Support', 5.4, 3], ['Marketing', -4.2, 9.4], ['Stores', 6, 9.8]], s = N.map(([n, u, v], i) => S.server(u, v, n, n, { fx: [['bad', l + i * .15, TT]] }));
      return [s, note(s[0], 'my customers', l, TT, 'bad'), note(s[3], 'no, mine', l + .45, TT, 'bad'), note(s[4], 'mine', l + .6, TT, 'bad')]; } },
  { say: ['{TOGAF|Toe-gaff} is a way to plan the whole city', '*before the next building.'],
    draw: (at) => { const p = at('plan'), b = at('before'), k = [['Business', 'why', -5.6, -3.6], ['Architects', 'what', .6, -7], ['Builders', 'how', 6.8, -3.6]].map(([l, f, u, v], i) => K(u, v, l, f, 'cream', { size: 17, fx: [['ok', b + i * .2, TT]] })), t = S.board(.8, 5.4, 'The Open Group', 'TOGAF', [[[p, '!a method, in steps']], [[p + .35, 'shared words']], [[p + .7, 'templates']]], 8.6, 4.4);
      return [k.map((x) => link(x, t)), k, t, k.map((x, i) => go('', b - .4 + i * .2, .5, [t, x], 'ok'))]; } },
  { say: ['Start with the business. Then the data,', '*the applications, and the technology.'],
    draw: (at) => { const W = ['business', 'data', 'applications', 'technology'].map((w) => at(w)), N = ['Business', 'Data', 'Applications', 'Technology'], b = N.map((n, i) => slab(3 - i, n, 'cream', { size: 17, on: [W[i] - .25, TT], fx: [['hot', W[i], i < 3 ? W[i + 1] : W[i] + .9]] }));
      return [I(-5.2, -4, 10.8, 7.8, 'One plan'), b]; } },
  { say: ['It isn’t a product. It’s a shared method,', '*so everyone means the same thing.'],
    draw: (at) => { const m = at('method'), s = at('same'), k = [['Business', 'why', -5.8, -3.6], ['Architects', 'what', 5.8, -3.6], ['Builders', 'how', 0, 6.6]].map(([l, f, u, v], i) => K(u, v, l, f, 'cream', { size: 17, fx: [['ok', s + i * .15, TT]] })), c = K(0, .4, 'One language', 'plan', 'hot', { size: 17 });
      return [k.map((x) => link(x, c)), k, c, k.map((x, i) => go('', m + i * .2, .6, [c, x])), note(c, 'now we agree', s + .4, TT, 'ok')]; } },
  { fade: .6, say: ['*That’s {TOGAF,|Toe-gaff,} in half a minute.', BIO] },
] });

const ring = (o) => ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'].map((n, i) => { const a = -Math.PI / 2 + i * Math.PI / 4; return K(8.4 * Math.cos(a), 1.6 + 8.2 * Math.sin(a), ['Vision', 'Business', 'Systems', 'Technology', 'Solutions', 'Migration', 'Governance', 'Change'][i], n, 'cream', Object.assign({ size: 22 }, o ? o(i) : {})); });
REEL(38, { slug: 'round-in-a-circle', scenes: [
  { say: ['How do you change a whole company?', '*You go round in a circle.'],
    draw: (at) => { const g = at('go'), k = ring((i) => ({ fx: [['hot', g + i * .24, g + i * .24 + .5]] })), c = K(0, 1.6, 'Requirements', 'needs', 'hot');
      return [link(...k, k[0]), k, c, go('', g - .1, .24, [...k, k[0]]), note(c, 'asked at every step', g + 1, TT)]; } },
  { fade: .5, say: ['Draw where you are today. Then draw', '*where you want to be.'],
    draw: (at) => { const t = at('today'), w = at('want'), N = ['Technology', 'Apps', 'Data', 'Business'], p = (u, v, l, a, ok) => { const [x, y] = G(u, v); return [I(x - 3, y - 2.5, 6, 5, l), N.map((n, i) => B(x - 2.4, y - 1.9, i * 1.05, 4.8, 3.8, .8, ok && i % 2 ? 'hot' : 'cream', { face: n, size: 12.5, d: x + y + i * 9, on: [a + i * .13, TT] }))]; };
      return [link(G(-4.6, -1.4), G(4.6, 6)), p(-4.6, -1.4, 'Today', t - .5, 0), p(4.6, 6, 'Tomorrow', w - .3, 1)]; } },
  { say: ['The gap between the two', '*is your list of work.'],
    draw: (at) => { const g = at('gap'), l = at('list'), b = S.board(1, 4, 'The gap', [[0, 'TODAY / TOMORROW'], [l, 'LIST OF WORK']], [[[g, 'phones / everything'], [l, '^1  one product model']], [[g + .3, '1 shop / 40 sellers'], [l + .15, '^2  let sellers in']], [[g + .6, '1 block / 4 parts'], [l + .3, '^3  split the shop']]], 9.2, 4.8);
      return [b, note(b.on, 'now you can plan it', l + .2, TT, 'ok')]; } },
  { say: ['Split it into steps. Each one', '*must work on its own.'],
    draw: (at) => { const s = at('steps'), w = at('work'), k = [0, 1, 2].map((i) => K(-5.4 + i * 5.6, -3.4 + i * 4.8, 'Step ' + (i + 1), String(i + 1), 'cream', { size: 24, on: [s - .2 + i * .2, TT], fx: [['ok', w + i * .35, TT]] }));
      return [link(...k), k, note(k[0], 'the shop stays open', w + .2, TT, 'ok'), note(k[2], 'and here too', w + .9, TT, 'ok')]; } },
  { say: ['Check it. Then start again,', '*because the world has moved.'],
    draw: (at) => { const c = at('check'), s = at('start'), w = at('world'), k = ring((i) => ({ fx: i === 6 ? [['ok', c, TT]] : i === 7 ? [['hot', w, TT]] : i === 0 ? [['hot', w + .5, TT]] : [] })), n = K(0, 1.6, 'Requirements', 'needs', 'hot');
      return [link(...k, k[0]), k, n, note(k[6], 'as agreed?', c, s, 'ok'), go('', s - .2, .6, [k[6], k[7], k[0]]), note(k[0], 'round again', w + .5, TT, 'hot')]; } },
  { fade: .6, say: ['*That’s the {ADM,|A-D-M,} the heart of {TOGAF.|Toe-gaff.}', BIO] },
] });
