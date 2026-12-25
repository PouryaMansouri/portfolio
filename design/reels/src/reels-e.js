// reels 25 to 31: sharing the work, and a partner that stops answering
REEL(25, { slug: 'one-more-if', scenes: [
  { say: ['Just one more if.', '*What could go wrong?'],
    draw: (at) => { const w = at('what'), L = ['if courier', 'elif post', 'elif pickup', 'elif night', 'elif same day', 'elif … again'], b = S.board(1, 4, 'One function', 'SHIPPING PRICE', L.map((x, i) => i < 2 ? x : [[.3 + (i - 2) * .55, (i > 3 ? '`' : '!') + x]]), 8.4, 7);
      return [b, note(b.on, 'and one more', w, TT, 'bad')]; } },
  { fade: .5, say: ['Every new way opens the same file,', '*and can break the old ones.'],
    draw: (at) => { const n = at('new'), b = at('break'), f = S.board(-3.2, 5.6, 'One file', 'SHIPPING', ['courier', 'post', [[n + .4, '!night']]], 6.4, 3.8), c = K(5.6, -4.6, 'Monday', 'night', 'hot'), k = S.phone(6.8, 6.8, 'g-product', 'Shipping, by post', [[0, '40,000'], [b, '`error']], { icon: [[0, 'ok'], [b, 'bad']], label: 'A customer' });
      return [link(c, f), link(f, k), c, f, k, go('add night', n - .3, .7, [c, f]), go('', b - .5, .5, [f, k], 'bad'), note(k, 'post worked yesterday', b + .2, TT, 'bad')]; } },
  { say: ['So give each way its own box.', '*Same shape, different price.'],
    draw: (at) => { const g = at('own'), s = at('same'), d = at('different'), N = [['Courier', '90,000', -5.4, -3.6], ['Post', '40,000', .6, 1.8], ['Pickup', 'free', 6.6, 7.2]], b = N.map(([l, f, u, v], i) => K(u, v, l, [[0, 'price()'], [d + i * .15, f]], 'hot', { size: 12, on: [g - .4 + i * .25, TT] }));
      return [b, note(b[1], 'they all answer: price()', s, d - .1), note(b[1], 'each in its own way', d, TT, 'ok')]; } },
  { say: ['The customer changes their mind?', '*Swap the box. The code stays.'],
    draw: (at) => { const c = at('changes'), s = at('swap'), st = at('stays'), p = S.phone(-6.2, 6, 'g-product', 'Shipping', [[0, '40,000'], [s + .8, '^free']], { icon: 'tag' }), k = K(-.2, -.4, 'Checkout', 'price?', 'cream', { fx: [['ok', st, TT]] }), i = I(...((q) => [q[0] - 2.1, q[1] - 2.1])(G(6.4, 3.6)), 4.2, 4.2, 'The empty place'), [x, y] = G(6.4, 3.6), a = B(x - 1.2, y - 1.2, 0, 2.4, 2.4, 2.4, 'hot', { face: 'post', size: 15, on: [0, s + .1] }), b = B(x - 1.2, y - 1.2, 0, 2.4, 2.4, 2.4, 'hot', { face: 'pickup', size: 14, on: [s + .5, TT] });
      return [link(p, k), link(k, [x, y, 0]), p, k, i, mv(a, [[s - .5, [0, 0, 0]], [s + .1, [0, 0, 5]]]), mv(b, [[s + .5, [0, 0, 3]], [s + .9, [0, 0, 0]]]), go('pickup', c, .7, [p, k]), note(k, 'not one line changed', st, TT, 'ok')]; } },
  { say: ['Two ways that never change?', '*Keep the if. It’s fine.'],
    draw: (at) => { const k = at('keep'), b = S.board(1, 4, 'Two ways, forever', 'PRICE', ['if member: 0', 'else: 40,000'], 8, 3.6);
      return [b, note(b.on, 'leave it alone', k, TT, 'ok')]; } },
  { fade: .6, say: ['*That’s the Strategy pattern.', BIO] },
] });

REEL(26, { slug: 'goal', scenes: [
  { say: ['Goal! Thousands of phones must know.', '*Who tells them?'],
    hook: (at) => ({ side: 'r', face: [[0, 'l-w-home']], nums: [{ v: [[0, '1 – 1', '--second'], [.35, '2 – 1', '--main', 'win']], lab: 'the score' }, { v: [[0, '?', '--mute2']], lab: 'who should hear it' }] }) },
  { fade: .5, say: ['If the match calls each one by name,', '*every new listener changes the match.'],
    draw: (at) => { const c = at('calls'), n = at('new'), g = at('changes'), m = S.desk(-4, -1.6, 'The match', 'Match', 'I MUST CALL', [[[c, 'the table']], [[c + .4, 'the phones']], [[g, '`statistics']]], { h: 3.6, fx: [['bad', g, TT]] }), t = [['The table', 'table', 5, -5.6], ['Phones', 'phones', 7, 1], ['Statistics', 'stats', 5, 7.4]].map(([l, f, u, v], i) => K(u, v, l, f, i === 2 ? 'dark' : 'cream', i === 2 ? { on: [n - .1, TT] } : {}));
      return [link(m, t[0]), link(m, t[1]), link(m, t[2]), m, t, [0, 1].map((i) => go('goal', c - .1 + i * .4, .6, [m, t[i]])), note(t[2], 'me too, please', n, TT, 'hot')]; } },
  { say: ['Turn it round. Whoever cares', '*signs up.'],
    draw: (at) => { const w = at('round', .1), s = at('signs'), m = S.desk(-4, -1.6, 'The match', 'Match', 'MY LIST', [[[0, '~empty'], [w + .5, '^1 listener'], [w + .85, '^2 listeners'], [w + 1.2, '^3 listeners']], [[s, 'names? no idea']]], { h: 2.9 }), t = [['The table', 'table', 5, -5.6], ['Phones', 'phones', 7, 1], ['Statistics', 'stats', 5, 7.4]].map(([l, f, u, v]) => K(u, v, l, f));
      return [t.map((x) => link(m, x)), m, t, t.map((x, i) => go(i ? '' : 'tell me', w - .1 + i * .35, .6, [x, m], 'ok'))]; } },
  { say: ['Then the match says one thing: goal.', '*Everyone hears it.'],
    draw: (at) => { const g = at('goal'), e = at('everyone'), m = S.server(-6, 1.4, 'The match', 'Match', { fx: [['hot', g - .1, TT]] }), t = [['The table', 'table', 3.6, -5.4], ['Phones', 'phones', 6.4, 1.4], ['Statistics', 'stats', 3.6, 8]].map(([l, f, u, v], i) => K(u, v, l, f, 'cream', { fx: [['ok', e + i * .12, TT]] }));
      return [t.map((x) => link(m, x)), m, t, note(m, 'goal!', g - .1, TT, 'hot'), t.map((x, i) => go(i ? '' : 'goal', e - .6 + i * .12, .6, [m, x])), note(t[0], 'you’re 3rd now', e + .3, TT, 'ok'), note(t[1], 'buzz', e + .45, TT, 'ok'), note(t[2], 'one more goal', e + .6, TT, 'ok')]; } },
  { say: ['One of them is slow? Use a queue,', '*so the others don’t wait.'],
    draw: (at) => { const s = at('slow'), q = at('queue'), o = at('others'), m = S.server(-6, -3.6, 'The match', 'Match'), a = K(4.6, -5.6, 'The table', 'table', 'cream', { fx: [['ok', o, TT]] }), y = S.tray(-1, 4, 'Queue', 4), p = K(7.4, 7.8, 'Phones', 'phones', 'cream', { fx: [['bad', s, q], ['hot', o + .4, TT]] }), k = y.sl(0);
      return [link(m, a), link(m, y, p), m, a, y, p, note(p, 'slow today', s, q, 'bad'), go('goal', q - .3, .6, [m, k]), y.job(0, q + .3, o + .4), y.job(1, q + .45, TT), y.job(2, q + .6, TT), go('goal', o - .5, .5, [m, a]), note(a, 'already done', o, TT, 'ok'), go('', o + .4, .7, [k, p])]; } },
  { fade: .6, say: ['*That’s the Observer.', BIO] },
] });

REEL(27, { slug: 'one-missing-digit', scenes: [
  { say: ['One missing digit. The price falls', '*from {249|two hundred and forty-nine} to {24.|twenty-four.}'],
    draw: (at) => { const t = at('24', -.1), b = S.board(2, -.6, 'The price tag', 'LAPTOP', [[[0, 'price'], [t, '`price']], [[0, '249 million'], [t, '`24 million']]], 7.8, 3.6), c = K(-4.8, 7.4, 'One click', 'save', 'dark', { fx: [['hot', at('falls', -.2), TT]] });
      return [link(c, b), c, b, go('24', t - .7, .7, [c, b], 'bad'), note(b.on, 'oh no', t, TT, 'bad')]; } },
  { fade: .5, say: ['The click did its work and left no trace.', '*Nobody remembers the old price.'],
    draw: (at) => { const c = at('click'), n = at('nobody'), b = K(-5.4, 5.4, 'A click', 'click', 'dark'), s = S.desk(4, -1, 'The shop', 'Shop', 'PRICE', [[[0, '249'], [c + .4, '`24']], [[n, '~before:  ?']]], { fx: [['bad', c + .4, TT]] });
      return [link(b, s), b, s, go('24', c - .3, .7, [b, s], 'bad'), note(s, 'what was it before?', n, TT, 'bad')]; } },
  { say: ['So turn every click into a thing you keep:', '*what to do, and how to undo it.'],
    draw: (at) => { const t = at('thing'), d = at('keep', -.3), u = at('how', -.2), c = S.board(-2.4, -2.4, 'A command', 'SET PRICE', [[[d, '^do      249 to 24']], [[u, '!undo    24 to 249']]], 8.4, 3.4), h = S.tray(2.4, 6.4, 'History', 5);
      return [link(c, h), c, h, h.job(4, 0, TT, 'cream'), h.job(3, 0, TT, 'cream'), go('', u + .3, .7, [c, h.sl(2)]), h.job(2, u + 1, TT), note(h.sl(2), 'kept', u + 1, TT, 'hot')]; } },
  { say: ['Press undo. The last one comes off the pile,', '*and the price is back.'],
    draw: (at) => { const p = at('press'), l = at('last'), b = at('back'), u = K(-6, -3.6, 'Undo', '↶', 'dark', { size: 30, fx: [['hot', p, l]] }), h = S.tray(-2.6, 6, 'History', 5), s = S.desk(5.4, -.4, 'The shop', 'Shop', 'PRICE', [[[0, '`24'], [b - .1, '^249']]], { h: 2.2, fx: [['ok', b - .1, TT]] }), k = h.sl(2);
      return [link(u, h), link(h, s), u, h, s, h.job(4, 0, TT, 'cream'), h.job(3, 0, TT, 'cream'), h.job(2, 0, l), go('', p, .5, [u, k]), go('24 to 249', l, Math.max(.5, b - l - .1), [k, s], 'ok'), note(s, 'nobody had to guess', b + .1, TT, 'ok')]; } },
  { say: ['But a sent message can’t be unsent.', '*Some buttons can only say sorry.'],
    draw: (at) => { const m = at('message'), u = at("can't"), y = at('sorry'), s = S.server(-5.4, -2.4, 'The shop', 'Shop'), p = S.phone(4.8, 6, 'w-otp', 'Text message', [[0, '~nothing yet'], [m + .3, 'Price: 24'], [y, '!Sorry: 249']], { icon: 'bell', label: 'Her phone' }), q = [1, 2.4, 4.6];
      return [link(s, p), s, p, go('24', m - .4, .7, [s, p]), TK('undo', [[u - .3, s.a], [u + .4, q], [u + 1, s.a]], 'bad'), go('sorry', y - .5, .6, [s, p]), note(p, 'a second message', y + .1, TT, 'hot')]; } },
  { fade: .6, say: ['*That’s the Command pattern.', BIO] },
] });

REEL(28, { slug: 'shipped-not-paid', scenes: [
  { say: ['Shipped: yes. Paid: no.', '*How did that happen?'],
    draw: (at) => { const h = at('how'), b = S.board(1, 4, 'One order', 'ORDER 1042', [[[at('shipped') - .2, 'shipped     yes']], [[at('paid') - .2, 'paid        no'], [h, '`paid        no']], [[at('paid') + .1, 'delivered   no']]], 8.6, 4.6);
      return [b, note(b.on, 'sent, but never paid for', h + .1, TT, 'bad')]; } },
  { fade: .5, say: ['{3|Three} yes-or-no flags make {8|eight} mixes.', '*Only {4|four} of them make sense.'],
    draw: (at) => { const e = at('8'), o = at('4'), i = I(-6.6, -4.2, 13.4, 9.4, 'Paid, Shipped, Delivered'), good = [0, 1, 3, 7], b = [0, 1, 2, 3, 4, 5, 6, 7].map((k) => { const f = (k & 1 ? 'P' : '–') + ' ' + (k & 2 ? 'S' : '–') + ' ' + (k & 4 ? 'D' : '–'); return B(-6 + (k % 4) * 3.2, -3.4 + Math.floor(k / 4) * 4.2, 0, 2.7, 2.7, 2.4, 'cream', { face: f, size: 15, on: [e - .5 + k * .07, TT], fx: [[good.includes(k) ? 'ok' : 'bad', o + .1, TT]] }); });
      return [i, b]; } },
  { say: ['So give the order one stage.', '*New, paid, shipped, delivered.'],
    draw: (at) => { const T = ['new', 'paid', 'shipped', 'delivered'].map((w) => at(w)), N = ['NEW', 'PAID', 'SHIPPED', 'DELIVERED'], k = N.map((n, i) => K(-6 + i * 4.2, -5.2 + i * 4.2, n[0] + n.slice(1).toLowerCase(), n, 'cream', { size: fz(n), fx: [['hot', T[i], i < 3 ? T[i + 1] : TT]] }));
      return [link(...k), k, k.slice(1).map((x, i) => go('', T[i + 1] - .35, .35, [k[i], x])), note(k[3], 'one place at a time', T[3] + .3, TT, 'ok')]; } },
  { say: ['Now the stage answers. Cancel while it’s paid?', '*You get your money back.'],
    draw: (at) => { const c = at('cancel'), m = at('money'), p = K(-4.6, -2.6, 'The stage', 'PAID', 'hot'), y = K(-5, 7, 'You', 'cancel', 'dark'), r = S.phone(5.8, 4.4, 'm-home', 'Your wallet', [[0, '~30,000'], [m, '^50,000']], { icon: [[0, 'wait'], [m, 'ok']] });
      return [link(y, p), link(p, r), p, y, r, go('cancel?', c - .1, .7, [y, p]), go('20,000', m - .6, .6, [p, r], 'ok'), note(p, 'yes, of course', c + .7, TT, 'ok')]; } },
  { say: ['Cancel once it’s shipped?', '*Too late. It’s on its way.'],
    draw: (at) => { const c = at('cancel'), l = at('too'), p = K(3.6, -2.2, 'The stage', 'SHIPPED', 'hot', { size: 12.5, fx: [['bad', l, TT]] }), y = K(-5, 5.6, 'You', 'cancel', 'dark'), q = [-1.2, 1.6, 3.6];
      return [link(y, p), p, y, TK('cancel?', [[c, y.a], [l, p.a], [l + .7, y.a]], 'bad'), note(p, 'too late', l, TT, 'bad')]; } },
  { fade: .6, say: ['*That’s the State pattern.', BIO] },
] });

REEL(29, { slug: 'three-questions', scenes: [
  { say: ['Before the real work begins,', '*every request answers {3|three} questions.'],
    hook: (at) => ({ side: 'r', face: [[0, 'l-w-login']], nums: [{ v: [[0, '?', '--mute2'], [at('3', -.05), '3', '--main', 'tap']], lab: 'questions first' }, { v: [[0, '1', '--second']], lab: 'real job, at the end' }] }) },
  { fade: .5, say: ['One big function asks them all.', '*Add one more, and you risk the rest.'],
    draw: (at) => { const a = at('asks'), n = at('add'), r = at('risk'), b = S.board(1, 4, 'One function', 'HANDLE REQUEST', [[[a - .3, 'who are you?']], [[a, 'too often?']], [[a + .3, 'complete?']], [[n, '!from where?']], [[a + .6, 'do the work'], [r, '`do the work']]], 8.6, 6);
      return [b, note(b.on, 'everything in one place', r, TT, 'bad')]; } },
  { say: ['So hang them in a row. Each one answers,', '*or passes it on.'],
    draw: (at) => { const h = at('row'), p = at('answers'), g = [['WHO?', -6.4, -5], ['OFTEN?', -2, -1.2], ['WHOLE?', 2.4, 2.6]].map(([f, u, v], i) => S.gate(u, v, 'Link ' + (i + 1), { face: f, size: 13, fx: [['ok', p + i * .4, TT]] })), w = S.server(7, 6.6, 'The work', 'Buy', { fx: [['ok', p + 1.3, TT]] });
      return [link(...g, w), g, w, go('buy', p - .5, .44, [[-8.6, -1.6, 2], ...g, w])]; } },
  { say: ['No ticket? The first one says no.', '*The rest never hear about it.'],
    draw: (at) => { const n = at('no', 0, 1), r = at('rest'), q = K(-7, 2.4, 'A request', 'buy', 'dark'), g = [['WHO?', -3, -3.4], ['OFTEN?', 1.6, .6], ['WHOLE?', 6.2, 4.6]].map(([f, u, v], i) => S.gate(u, v, 'Link ' + (i + 1), { face: f, size: 13, fx: i ? [['off', r, TT]] : [['bad', n, TT]] }));
      return [link(q, ...g), q, g, TK('no ticket', [[.2, q.a], [n - .1, g[0].a], [n + .8, q.a]], 'bad'), note(g[0], '401', n, TT, 'bad'), note(g[2], 'nothing to do', r, TT)]; } },
  { say: ['Put the cheap checks first,', '*and never leave the end open.'],
    draw: (at) => { const c = at('cheap'), e = at('never'), b = S.board(1, 4, 'The order', 'COST OF A CHECK', [[[c - .3, '^1  look at a card']], [[c, '^2  count to ten']], [[c + .3, '!3  read it all']], [[e, '4  always answer']]], 9.2, 5);
      return [b, note(b.on, 'or it’s lost in silence', e + .4, TT, 'hot')]; } },
  { fade: .6, say: ['*That’s the Chain of Responsibility.', BIO] },
] });

REEL(30, { slug: 'one-of-two-copies', scenes: [
  { say: ['You fixed the bug.', '*In one of the two copies.'],
    draw: (at) => { const f = at('fixed'), c = at('two'), a = S.desk(-3, -3.4, 'Import from a file', 'Files', 'CHECK', [[[0, '`bug'], [f + .2, '^fixed']]], { h: 2.2, fx: [['ok', f + .2, TT]] }), b = S.desk(3.4, 5.4, 'Import from a feed', 'Feed', 'CHECK', [[[0, '~…'], [c, '`the same bug']]], { h: 2.2, fx: [['bad', c, TT]] });
      return [a, b, note(a, 'well done', f + .2, c, 'ok'), note(b, 'still here', c, TT, 'bad')]; } },
  { fade: .5, say: ['Two imports, four steps each.', '*Almost the same code, written twice.'],
    draw: (at) => { const f = at('four'), t = at('twice'), R = ['read', 'check', 'save', 'report'], row = (u0, v0, l, a0) => R.map((r, i) => K(u0 + i * 3.7, v0 + i * 3.7, i ? ' ' : l, r, i ? 'cream' : 'hot', { size: 14, on: [a0 + i * .15, TT], fx: i ? [['bad', t, TT]] : [] }));
      const a = row(-7.4, 0, 'A file', f - .4), b = row(-2.6, -8, 'A feed', f - .1); return [link(...a), link(...b), a, b, note(a[2], 'the same', t, TT, 'bad')]; } },
  { say: ['So write the recipe once,', '*and leave one blank.'],
    draw: (at) => { const w = at('write'), b = at('blank'), N = ['?', 'check', 'save', 'report'], k = N.map((n, i) => K(-6 + i * 4.2, -5.2 + i * 4.2, ['Read', 'Check', 'Save', 'Report'][i], n, i ? 'cream' : 'dark', { size: i ? 15 : 28, on: [w + i * .15, TT], fx: i ? [] : [['hot', b, TT]] }));
      return [link(...k), k, note(k[0], 'where do the rows come from?', b, TT, 'hot')]; } },
  { say: ['A file fills it. Or a feed.', '*The recipe doesn’t care.'],
    draw: (at) => { const f = at('file'), d = at('feed'), r = at('recipe'), k = ['?', 'check', 'save', 'report'].map((n, i) => K(-6 + i * 4.2, -5.2 + i * 4.2, ['Read', 'Check', 'Save', 'Report'][i], i ? n : [[0, '?'], [f, 'file'], [d, 'feed']], i ? 'cream' : 'hot', { size: i ? 15 : 17, fx: i ? [['ok', r + (i - 1) * .3, TT]] : [] }));
      return [link(...k), k, go('', r - .4, .32, k, 'ok'), note(k[3], 'same report', r + 1, TT, 'ok')]; } },
  { say: ['You write one method.', '*The recipe calls you.'],
    draw: (at) => { const w = at('write'), c = at('calls'), y = K(-5.6, 5.6, 'Your part', 'rows()', 'hot'), r = S.desk(4, -1.2, 'The recipe', 'Import', 'STEPS', [[[c, '!read: yours']], '~check, save', '~report'], { h: 3.6, fx: [['ok', c + .8, TT]] });
      return [link(y, r), y, r, note(y, 'only this', w, c, 'hot'), go('your turn', c - .3, .6, [r, y]), go('rows', c + .4, .6, [y, r], 'ok'), note(r, 'the rest is done', c + 1, TT, 'ok')]; } },
  { fade: .6, say: ['*That’s the Template Method.', BIO] },
] });

REEL(31, { slug: 'fifty-waiting', scenes: [
  { say: ['Your partner is slow.', '*So why is your app down?'],
    hook: (at) => ({ side: 'l', face: [[0, 'l-m-load']], nums: [{ v: [[0, '30 s', '--main']], lab: 'to answer, each time' }, { count: { from: 0, to: 50, t: [.4, at('down', .1)], fmt: (n) => Math.round(n) + '/50' }, c: '--bad', lab: 'workers stuck' }] }) },
  { fade: .5, say: ['Every request waits for an answer,', '*until nobody is left to help you.'],
    draw: (at) => { const w = at('waits'), n = at('nobody'), c = crew(-3, 1, 'Your workers', 12, 4, (k) => [['bad', w - .4 + k * (n - w + .4) / 12, TT]]), t = S.tower(7.4, -5, 'The partner', { fx: [['bad', 0, TT]] });
      return [link(c, t), c, t, [0, 1, 2, 3].map((i) => go('', w - .5 + i * .4, .8, [c.at(i * 3), t], 'bad')), note(t, 'thinking…', w, TT, 'bad'), note(c, 'all of them, waiting', n, TT, 'bad')]; } },
  { say: ['A breaker counts the failures.', '*{5|Five} in a row, and it opens.'],
    draw: (at) => { const c = at('counts'), f = at('5'), o = at('opens'), s = K(-6.6, 5.4, 'Your app', 'app'), b = S.desk(-.4, .4, 'The breaker', 'Breaker', 'FAILURES', [[[0, '0'], [c - .2, '1'], [c + .15, '2'], [c + .5, '3'], [c + .85, '4'], [f, '!5'], [o, '`OPEN']]], { h: 2.2, fx: [['bad', o, TT]] }), t = S.tower(7.4, -5.6, 'The partner', { fx: [['bad', 0, TT]] });
      return [link(s, b, t), s, b, t, [0, 1, 2].map((i) => go('', c - .6 + i * .5, .45, [b, t], 'bad')), note(b, 'stop asking', o, TT, 'bad')]; } },
  { say: ['Now the answer is instant: not now.', '*And your app stays up.'],
    draw: (at) => { const n = at('not'), u = at('stays'), p = S.phone(-6, 6.4, 'm-wait', '5 GB, 30 days', [[0, 'Buying…'], [n, '!In a moment']], { icon: 'wait' }), b = S.gate(1, .6, 'The breaker', { face: 'OPEN', size: 14, fx: [['bad', 0, TT]] }), t = S.tower(7.6, -5.4, 'The partner', { fx: [['off', 0, TT]] });
      return [link(p, b, t), p, b, t, TK('buy', [[n - .8, p.a], [n - .3, b.a], [n + .2, p.a]]), note(b, 'not now', n - .3, TT, 'bad'), note(p, 'still working', u, TT, 'ok'), note(t, 'some peace', u + .3, TT)]; } },
  { say: ['After a while, one call tries the door.', '*It works? Everyone may pass.'],
    draw: (at) => { const o = at('one'), w = at('works'), e = at('everyone'), s = K(-6.4, 5.6, 'Your app', 'app'), b = S.gate(.4, .8, 'The breaker', { face: [[0, 'OPEN'], [w, 'CLOSED']], size: 13, fx: [['bad', 0, w], ['ok', w, TT]] }), t = S.tower(7.4, -4.6, 'The partner', { fx: [['ok', w - .2, TT]] });
      return [link(s, b, t), s, b, t, go('just one', o - .1, .6, [s, b, t]), go('', w - .2, .4, [t, b], 'ok'), [0, 1, 2, 3].map((i) => go('', e - .1 + i * .25, .5, [s, b, t], 'ok')), note(b, 'come in', w, TT, 'ok')]; } },
  { fade: .6, say: ['*That’s a Circuit Breaker.', BIO] },
] });
