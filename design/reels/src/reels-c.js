REEL(12, { slug: 'nobody-noticed', scenes: [
  { say: ['How do you change an app', '*while people are using it?'],
    hook: (at) => ({ side: 'r', face: [[0, 'l-w-home']], nums: [{ v: [[0, 'v1', '--second'], [at('change'), 'v2', '--main']], lab: 'the new version' }, { v: [[0, '?', '--mute2'], [at('using'), '0', '--second']], lab: 'minutes closed' }] }) },
  { fade: .5, say: ['One copy first,', '*while the others keep serving.'],
    draw: (at, D, cam) => { const f = at('first'), o = at('others'), p = S.phone(-6.4, 7.8, 'w-home', 'World Cup', 'Predict', { icon: 'ball' }), s = [[-2.6, -5], [4, -1.6], [6.4, 5]].map(([u, v], i) => S.server(u, v, 'Copy ' + (i + 1), i ? 'v1' : [[0, 'v1'], [f + .5, 'v2']], { fx: i ? [] : [['off', f - .3, f + .5], ['hot', f + .5, TT]] }));
      return [s.map((k) => link(p, k)), p, s, note(s[0], 'updating', f - .3, f + .5), note(s[0], 'version 2', f + .5, TT, 'hot'), [0, 1, 2, 3].map((i) => go('', .4 + i * .7, .7, [p, s[1 + i % 2]])), note(s[1], 'still open', o, TT, 'ok'), note(s[2], 'still open', o + .2, TT, 'ok')]; } },
  { say: ['Each new copy answers two questions:', '*are you alive, and are you ready?'],
    draw: (at, D, cam) => { cam(0, [1, 1.4, 3, 330]); const a = at('alive'), r = at('ready'), d = S.desk(1, 2, 'Copy 1, version 2', 'v2', 'HEALTH CHECK', [[[0, 'alive?'], [a + .3, '^alive?   yes']], [[0, 'ready?'], [r + .3, '^ready?   yes']]], { fx: [['hot', 0, r + .3], ['ok', r + .3, TT]] });
      return [d, note(d, 'warming up', at('new'), a), note(d, 'open for visitors', r + .4, TT, 'ok')]; } },
  { say: ['Only ready copies get visitors,', '*so nobody finds a closed door.'],
    draw: (at, D, cam) => { const n = at('nobody'), p = S.phone(-6.4, 7.8, 'w-home', 'World Cup', '^Always open', { icon: 'ok' }), s = [[-2.6, -5], [4, -1.6], [6.4, 5]].map(([u, v], i) => S.server(u, v, 'Copy ' + (i + 1), i === 1 ? [[0, 'v1'], [n, 'v2']] : i ? 'v1' : 'v2', { fx: i === 1 ? [['off', .3, n], ['hot', n, TT]] : i ? [] : [['hot', 0, TT]] }));
      return [s.map((k) => link(p, k)), p, s, note(s[1], 'not ready', .3, n - .1, 'bad'), [0, 1, 2, 3].map((i) => go('', .3 + i * .55, .65, [p, s[i % 2 ? 2 : 0]], 'ok')), go('', n + .3, .7, [p, s[1]], 'ok'), note(s[1], 'ready now', n, TT, 'ok')]; } },
  { say: ['Errors jump to {4%?|four percent?} One command,', '*and the old version is back.'],
    draw: (at, D, cam) => { const j = at('jump'), o = at('and', .1), b = S.board(1, 4, 'Production', [[0, 'VERSION 2'], [o, 'VERSION 1']], [[[0, 'errors   0.1%'], [j, '`errors   4.0%'], [o, '^errors   0.1%']], [[at('one'), '> rollback']], [[o, '^version 1 is live']]], 8.6, 4.4);
      return [b, note(b.on, 'something is wrong', j, at('one') - .1, 'bad'), note(b.on, 'undone, and boring', o + .1, TT, 'ok')]; } },
  { fade: .6, say: ['*The best release is the one nobody notices.', 'Play the lesson yourself. The link’s in my bio.'] },
] });

REEL(13, { slug: 'the-shop-never-closed', scenes: [
  { say: ['{10 times|Ten times} the products, in {6 months.|six months.}', '*And the shop never closed.'],
    hook: (at) => ({ side: 'l', face: [[0, 'l-g-product'], [at('6months', -.2), 'l-g-laptop'], [at('never'), 'l-g-home']], nums: [{ v: [[0, '10×', '--main']], lab: 'product variety' }, { v: [[0, '?', '--mute2'], [at('6months', -.1), '6', '--second']], lab: 'months' }] }) },
  { fade: .5, say: ['Cut where the business cuts:', '*catalogue, search, payment.'],
    draw: (at, D, cam) => { const N = ['catalogue', 'search', 'payment'], i = I(-5.2, -3, 11.8, 6, 'The old shop'), b = N.map((n, k) => { const t = at(n); return mv(B(-4.2 + k * 3.2, -2, 0, 3.2, 4, 3.2, 'cream', { face: n[0].toUpperCase() + n.slice(1), size: 13.5, fx: [['hot', t, t + .8]] }), [[at('cuts', -.3), [0, 0, 0]], [at('cuts', .3), [(k - 1) * .5, 0, 0]]]); });
      return [i, b, N.map((n, k) => note([-2.6 + k * 3.2 + (k - 1) * .5, 0, 3.2], ['what we sell', 'finding it', 'paying for it'][k], at(n), k < 2 ? at(N[k + 1]) - .05 : TT, 'hot'))]; } },
  { say: ['Give every fact one owner.', '*Only the catalogue can change a price.'],
    draw: (at, D, cam) => { const c = at('catalogue'), h = at('change'), a = S.desk(3.8, -2, 'Catalogue', 'Catalog', 'PRICE', [[[0, '249'], [h, '!239']]], { h: 2.1, fx: [['hot', c, TT]] }), s = S.desk(-3.8, 5.6, 'Search', 'Search', 'PRICE (COPY)', [[[0, '249'], [h + 1, '^239']]], { h: 2.1 });
      return [link(a, s), a, s, note(a, 'the only owner', at('one'), TT, 'hot'), go('239', h + .3, .7, [a, s]), note(s, 'just a copy', at('one', .4), TT)]; } },
  { say: ['Send a little traffic to the new part.', '*Then half. Then all of it.'],
    draw: (at, D, cam) => { const h = at('half'), l = at('all'), r = S.cache(-5.6, 6, 'Router', 'ROUTER'), o = S.block(-4.4, -3.4, 'Old part', 'OLD', { pal: 'cream', size: 16, fx: [['off', l + .3, TT]] }), n = S.server(5.2, 1.6, 'New part', 'NEW', { fx: [['ok', l + .3, TT]] }), out = [link(r, o), link(r, n), r, o, n];
      for (let t = .2, i = 0; t < D - .5; t += .3, i++) { const w = t < h - .3 ? i % 5 === 3 : t < l - .2 ? i % 2 : 1; out.push(go('', t, .65, [r, w ? n : o], w ? 'hot' : 'dark')); }
      return out.concat([note(n, '10%', .4, h - .1), note(n, '50%', h, l - .1, 'hot'), note(n, '100%', l, TT, 'ok')]); } },
  { say: ['That’s how a phone shop at {GSM|G S M}', '*became a marketplace.'],
    draw: (at, D, cam) => { const b = at('became'), p = S.phone(-4.4, 5, [[0, 'g-product'], [b, 'g-laptop'], [b + .8, 'g-home']], 'GSM sells', [[0, 'Phones'], [b, '^Everything']], { icon: 'tag' }), N = ['Phones', 'Laptops', 'Watches', 'TVs', 'Audio', 'Home'], i = I(-3, -7.2, 10.4, 7.2, 'The shop');
      return [link(p, [2, -3.4, 0]), i, N.map((n, k) => B(-2.2 + (k % 3) * 3, -6.4 + Math.floor(k / 3) * 3.1, 0, 2.7, 2.7, 1.5, k ? 'hot' : 'cream', { top: n, size: 13, on: k ? [b + k * .15, TT] : null })), p]; } },
  { fade: .6, say: ['*One boundary at a time.', 'Rebuild the shop yourself. The link’s in my bio.'] },
] });

REEL(14, { slug: 'seven-million-phones', scenes: [
  { say: ['{7 million|Seven million} people a day.', '*You can’t update every phone tonight.'],
    hook: (at) => ({ side: 'r', face: [[0, 'l-m-home']], nums: [{ v: [[0, '7M+', '--main']], lab: 'people a day' }, { v: [[0, '?', '--mute2'], [at('phone'), 'v4.1', '--second']], lab: 'an older app' }] }) },
  { fade: .5, say: ['So the app and the server agree in writing:', '*ask this, get that.'],
    draw: (at, D, cam) => { const a = at('ask'), g = at('get'), p = S.phone(-5.4, 6, 'm-home', 'Data left', '12.4 GB', { label: 'The app' }), d = S.desk(4, -1, 'The server', 'Balance', 'THE CONTRACT', [[[a, 'ask:  balance']], [[g, '^get:  GB left']]]);
      return [link(p, d), p, d, note(d.on, 'signed by both teams', at('agree'), a - .1), go('balance', a - .1, .6, [p, d]), go('12.4 GB', g, .6, [d, p], 'ok')]; } },
  { say: ['It grows by adding.', '*Old apps ignore what’s new.'],
    draw: (at, D, cam) => { const n = at('adding'), o = at('ignore'), a = S.phone(-6.6, 4.2, 'm-home', 'App 4.1', '12.4 GB', { label: 'Old app' }), b = S.phone(.6, 7.8, [[0, 'm-home'], [at('new'), 'm-days']], 'App 4.2', [[0, '12.4 GB'], [at('new'), '^30 days']], { label: 'New app' }), d = S.desk(5, -2, 'The server', 'Balance', 'THE CONTRACT', ['amount', 'unit', [[0, ''], [n - .1, '!+ expires_at']]], { h: 3.6 });
      return [link(a, d), link(b, d), d, a, b, go('+ expires', o - .8, .8, [d, a]), go('+ expires', o - .5, .8, [d, b], 'ok'), note(a, 'still works', o, TT, 'ok')]; } },
  { say: ['It has a time limit, too.', '*{800|Eight hundred} milliseconds, then fail fast.'],
    draw: (at, D, cam) => { const f = at('fail'), t = .3, k = (at('milliseconds', .3) - t) / 4, s = S.desk(-3.4, 5.4, 'Balance', 'Balance', 'WAITING', [[[0, '0 ms'], [t + k, '200 ms'], [t + 2 * k, '400 ms'], [t + 3 * k, '600 ms'], [t + 4 * k, '`800 ms']], [[0, ''], [f, '`stop, say so']]], { fx: [['hot', .3, f], ['ok', f + .5, TT]] }), d = S.db(4.8, -2.2, 'Database', 'DB', { fx: [['bad', .6, TT]] });
      return [link(s, d), s, d, go('balance?', .1, .7, [s, d]), note(d, 'slow today', .8, TT, 'bad'), note(s, 'healthy for the next one', f + .5, TT, 'ok')]; } },
  { say: ['And the numbers are agreed first:', '*how fast, how available, how much load.'],
    draw: (at, D, cam) => { const b = S.board(1, 4, 'Before any code', 'AGREED FIRST', [[[at('fast'), 'fast    95% < 300 ms']], [[at('available'), 'up      99.9%']], [[at('much'), 'load    2,000 a sec']]], 9.6, 4.4);
      return [b, note(b.on, 'example numbers', at('fast'), TT)]; } },
  { fade: .6, say: ['*That’s an {API|A P I} contract.', 'Play the lesson yourself. The link’s in my bio.'] },
] });

REEL(15, { slug: 'three-a-m', scenes: [
  { say: ['{3 a.m.|Three A M.} Users are hurting.', '*Where do you look first?'],
    hook: (at) => ({ side: 'l', face: [[0, 'l-a-alert']], nums: [{ count: { from: .2, to: 6, t: [0, 1], fmt: (n) => n.toFixed(1) + '%' }, c: '--bad', lab: 'errors' }, { v: [[0, '?', '--second']], lab: 'the cause' }] }) },
  { fade: .5, say: ['Metrics say how much. Logs say what happened.', '*Traces follow one request.'],
    draw: (at, D, cam) => { const m = at('metrics'), l = at('logs'), t = at('traces'), a = S.board(-4.4, -2.4, 'Metrics', 'ERRORS', [[[m + .2, '`6.0%']]], 5, 2.2), b = S.board(4.6, 1.6, 'Logs', '03:04:11', [[[l + .2, 'billing: 503']]], 6, 2.2), c = S.board(-3, 6.6, 'Traces', 'ONE REQUEST', [[[t + .1, 'gateway    4 ms']], [[t + .5, 'billing   12 ms']], [[t + .9, '`database 900 ms']]], 7, 3.7);
      return [a, b, c, note(a.on, 'how much', m + .3, l - .1, 'hot'), note(b.on, 'what happened', l + .3, t - .1, 'hot'), note(c.on, 'where it was slow', t + 1, TT, 'hot')]; } },
  { say: ['Give each request an ID,', '*and every service writes it down.'],
    draw: (at, D, cam) => { const e = at('every'), g = S.gate(-5, 5.6, 'Front door', { fx: [['hot', at('id'), TT]] }), b = S.server(4, 2.4, 'Billing', 'Billing', { fx: [['hot', e + .5, TT]] }), d = S.db(-3.4, -4, 'Database', 'DB', { fx: [['hot', e + 1.2, TT]] });
      return [link(g, b, d), g, b, d, go('', at('request') - .6, .6, [[-3, 9, 2], g]), note(g, 'id 7f3a', at('id'), TT, 'hot'), go('7f3a', e - .2, .7, [g, b]), note(b, 'id 7f3a', e + .5, TT, 'hot'), go('7f3a', e + .5, .7, [b, d]), note(d, 'id 7f3a', e + 1.2, TT, 'hot')]; } },
  { say: ['Search for that ID,', '*and the whole journey appears.'],
    draw: (at, D, cam) => { const w = at('whole'), b = S.board(1, 4, 'All the logs', [[0, 'SEARCH: '], [at('search', .2), 'SEARCH: 7f3a']], [[[w, 'gateway   7f3a  ok']], [[w + .35, 'billing   7f3a  503']], [[w + .7, '`database  7f3a  slow']]], 9.4, 4.4);
      return [b, note(b.on, 'there it is', w + 1, TT, 'ok')]; } },
  { say: ['But first, stop the harm.', '*Roll back, then find the cause.'],
    draw: (at, D, cam) => { const r = at('roll'), f = at('find'), p = S.phone(-5.4, 5.8, [[0, 'a-alert'], [r + .8, 'a-quiet']], 'On call', [[0, '`6.0% errors'], [r + .8, '^0.2% errors']], { icon: [[0, 'bell'], [r + .8, 'ok']] }), d = S.desk(4, -1, 'Production', 'API', [[0, 'VERSION 2'], [r + .4, 'VERSION 1']], [[[0, '`users hurting'], [r + .6, '^users are fine']], [[0, ''], [f, 'cause: slow read']]], { fx: [['bad', 0, r + .4], ['ok', r + .4, TT]] });
      return [link(p, d), p, d, go('rollback', r - .3, .7, [p, d]), note(d, 'harm stopped', r + .6, TT, 'ok')]; } },
  { fade: .6, say: ['*That’s observability.', 'Play the lesson yourself. The link’s in my bio.'] },
] });

REEL(16, { slug: 'only-a-window', scenes: [
  { say: ['The app on your phone', '*is only a window.'],
    hook: (at) => ({ side: 'r', face: [[0, 'l-m-load'], [at('window'), 'l-m-home']], nums: [{ v: [[0, '1', '--second']], lab: 'app' }, { v: [[0, '?', '--mute2'], [at('window'), '~30', '--main']], lab: 'programs behind it' }] }) },
  { fade: .5, say: ['Your tap goes through a front door,', '*to a service, to a database.'],
    draw: (at, D, cam) => { const f = at('front'), s = at('service'), b = at('database'), p = S.phone(-6, 8.4, 'm-load', 'Data left', '~loading…', { icon: 'wait' }), g = S.gate(4.6, 6.6, 'Front door', { fx: [['hot', f + .2, TT]] }), v = S.server(6, -.6, 'Billing', 'Billing', { fx: [['hot', s, TT]] }), d = S.db(-2, -4.4, 'Database', 'DB', { fx: [['hot', b, TT]] });
      return [link(p, g, v, d), p, g, v, d, go('balance?', f - .5, .7, [p, g]), go('', s - .6, .6, [g, v]), go('', b - .6, .6, [v, d])]; } },
  { say: ['Then the answer takes', '*the same road home.'],
    draw: (at, D, cam) => { const a = at('answer'), h = at('home', .3), k = (h - a) / 3, p = S.phone(-6, 8.4, [[0, 'm-load'], [h, 'm-home']], 'Data left', [[0, '~loading…'], [h, '^12.4 GB']], { icon: [[0, 'wait'], [h, 'ring']] }), g = S.gate(4.6, 6.6, 'Front door'), v = S.server(6, -.6, 'Billing', 'Billing'), d = S.db(-2, -4.4, 'Database', 'DB', { fx: [['ok', 0, TT]] });
      return [link(p, g, v, d), p, g, v, d, go('12.4 GB', a, k, [d, v, g, p], 'ok')]; } },
  { say: ['Each service has one job. If billing breaks,', '*the others keep answering.'],
    draw: (at, D, cam) => { const b = at('breaks'), o = at('others'), N = [['Packages', -5.4, 1.4], ['Billing', 1.2, -2.6], ['Usage', 5.6, 4]], g = S.gate(-1.4, 8, 'Front door'), s = N.map(([n, u, v], i) => S.server(u, v, ['Offers', 'Money', 'Counters'][i], n, { fx: i === 1 ? [['bad', b, TT]] : [['ok', o + i * .1, TT]], led: i === 1 ? '#F0666A' : null }));
      return [s.map((k) => link(g, k)), g, s, note(s[1], 'down', b, TT, 'bad'), [0, 2].map((i) => [go('', o - .5 + i * .15, .6, [g, s[i]]), go('', o + .3 + i * .15, .6, [s[i], g], 'ok'), note(s[i], 'fine', o + i * .1, TT, 'ok')])]; } },
  { say: ['At {MyIrancell|My Irancell}, they answer', '*{7 million|seven million} people a day.'],
    draw: (at, D, cam) => { const m = at('7million'), i = I(-5.4, -5.4, 11.6, 9.6, 'About 30 programs'), o = []; for (let y = 0; y < 5; y++) for (let x = 0; x < 6; x++) { const k = y * 6 + x; o.push(B(-4.8 + x * 1.8, -4.8 + y * 1.75, 0, 1.4, 1.35, 1 + ((k * 7) % 5) * .32, 'cream', { fx: [['hot', .2 + ((k * 11) % 30) * .07, .9 + ((k * 11) % 30) * .07], ['hot', m + ((k * 13) % 30) * .04, TT]] })); }
      return [i, o, note([.4, -.6, 3], '7M+ people a day', m, TT, 'hot')]; } },
  { fade: .6, say: ['*That’s a platform.', 'All the lessons are free. The link’s in my bio.'] },
] });
