      { tr: 5, title: "Search is a different shape", tour: 'G', sum: "Why a shop keeps a second copy of its catalog, arranged by words, and how that copy stays fresh.",
        steps: [
          ["Why not just ask the shop?", "Concept", "The shop database is built to record orders safely. Search needs to match words, rank results and forgive typos. One shape cannot be good at both.", "Use each store for the question it is good at.",
            { c: ["SELECT * FROM products", "WHERE  name LIKE '%red%'", "  AND  name LIKE '%phone%';", "", "-- reads every row, every time"], h: [1, 2], cap: "Teaching SQL. It works on a hundred rows and crawls on a million." }],
          ["An index made for words", "How it works", "A search engine stores products by the words they contain, so \u201cred phone 256\u201d finds candidates in one step.", "It is the index at the back of a book, kept for every word.",
            { t: ["word", "products that contain it"], r: [["red", "12, 40, 77, 91"], ["phone", "12, 13, 40, 52"], ["256", "12, 40, 63"]], cap: "Products 12 and 40 are in all three lists. That is the answer." }],
          ["Kept fresh by events", "How it works", "When the catalog changes, it announces the change. A worker hears it and updates the search copy.", "Search follows the catalog; it never writes to it."],
          ["A little behind, on purpose", "Trade-off", "For a second or two, search may show the old price. Checkout always reads the real one. Choosing where to be exact is the design.", "Exact at the till, fast on the shelf."]],
        scene: (k) => {
          const iP = I(1.6, 12.8, 4.6, 3.6, 'A shopper'), iD = I(0, 3.6, 8, 6, 'Shop database'), iX = I(10.6, 1.6, 8.6, 5, 'Search index'), iQ = I(10.6, 11.6, 8.6, 3.8, 'Events');
          const ph = PH(2.2, 14.5, 0, 'red phone 256', k === 0 ? [[0, '\u00b7 \u00b7 \u00b7'], [7.2, '2 found']] : k === 1 ? [[0, '\u00b7 \u00b7 \u00b7'], [4.4, '2 found']] : k === 3 ? [[0, '249'], [6, '239']] : '2 found', k === 3 ? 'Buy' : 'Search');
          const db = DB(6, 5.4, 0, 'DB');
          const bd = BD(0.4, 8.6, 0, 7.2, 2.9, k === 0 ? 'READING EVERY ROW' : 'PRODUCTS', k === 0 ? [[[1.4, 'row        1 \u2026'], [2.6, 'row   40,000 \u2026'], [3.8, 'row   90,000 \u2026'], [5.2, '`2 found \u00b7 2.1 s']]] : k >= 2 ? ['12  red phone 256', k === 2 ? [[0, 'price  249'], [1.2, '!price  239']] : '!price  239'] : ['12  red phone 256', '40  red phone 256 pro']);
          if (k === 0) return [W([iP.a, iD.a]), iP, iD, ph, db, bd, run('red phone 256', 0.3, 1, [ph.a, db.a]), NT(db.a, 'built for orders, not for words', 1.6, 5.2, 'hot'), run('2 found', 6, 1.1, [db.a, ph.a], 'ok'), NT(ph.a, 'two seconds is a long time', 7.2, TT, 'bad')];
          const words = ['red', 'phone', '256', 'case'];
          const dr = words.map((w, i) => B(11.2 + i * 1.9, 3, 0, 1.6, 2.6, 2.3, 'cream', { face: w, size: 11, fx: k === 1 && i < 3 ? [['hot', 1.7 + i * 0.5, TT]] : k === 2 && i === 0 ? [['hot', 6.4, TT]] : null }));
          const ix = [15, 4.2, 2.6];
          if (k === 1) return [W([iP.a, iX.a]), W([iD.a, iX.a]), iP, iD, iX, ph, db, bd, dr, run('red phone 256', 0.4, 1.2, [ph.a, ix]), NT(ix, 'three drawers, one look each', 1.8, 5), run('2 found \u00b7 3 ms', 3.2, 1.2, [ix, ph.a], 'ok'), NT(ix, 'like the index at the back of a book', 5.4, TT, 'ok')];
          if (k === 2) {
            const tr = tray(11.2, 12.6, 3.4), wk = SV(16, 12.4, 0, 'Worker'), q = [12.9, 13.5, 0.9];
            return [W([iD.a, iQ.a]), W([iQ.a, iX.a]), iP, iD, iX, iQ, ph, db, bd, dr, tr, wk, run('price changed', 1.6, 1.3, [db.a, q]), job(12.5, 13.1, 2.9, 4.2), run('', 4.2, 0.9, [q, wk.a]), run('update 12', 5.3, 1.1, [wk.a, ix]), NT(ix, 'search copy updated', 6.4, TT, 'ok'), NT(db.a, 'the catalog announces, search listens', 1.6, 5.6, 'hot')];
          }
          return [W([iP.a, iX.a]), W([iP.a, iD.a]), iP, iD, iX, ph, db, bd, dr, run('search', 0.4, 1.2, [ph.a, ix]), run('249', 1.8, 1.1, [ix, ph.a], 'dark'), NT(ix, 'shelf: 249, a second old', 1.8, 5), run('checkout', 4.2, 0.9, [ph.a, db.a]), run('239', 5.2, 0.9, [db.a, ph.a], 'ok'), NT(db.a, 'till: 239, exact', 5.4, TT, 'ok')];
        } },

      { tr: 6, title: "Signing in without a password", tour: 'W', sum: "Prove a phone number is yours with a short code, then carry a signed token instead of a session.",
        steps: [
          ["A code by SMS", "Concept", "You prove a phone number is yours by reading back a short code sent to it. Nothing to remember, nothing to leak.", "The code is only as safe as the rules around it."],
          ["Short-lived and hashed", "How it works", "The server keeps only a scrambled form of the code, for a few minutes. Wrong guesses are counted, and the number locks.", "In the World Cup game the comparison is also done in constant time, so timing reveals nothing.",
            { c: ["stored = sha256(code)          # never the code itself", "ok = hmac.compare_digest(", "    stored, sha256(guess))    # constant time"], h: [1, 2], cap: "Teaching code. The comparison takes the same time for a near miss and a wild guess." }],
          ["A signed token", "How it works", "After the code checks out, the server hands the phone a signed note saying who you are. Any service can verify the signature without asking anyone.", "No shared session to look up means any copy of the service can answer.",
            { c: ["header   { \"typ\": \"JWT\" }", "payload  { \"sub\": \"user 42\",", "           \"exp\": 15 minutes,", "           \"jti\": \"77\" }", "signature  9c2e\u2026b41a"], h: [4], cap: "A token\u2019s three parts. Change one letter of the payload and the signature no longer matches." }],
          ["Revoke and refresh", "Practice", "Tokens expire quickly and are swapped for new ones in the background. Logging out puts that token on a short list of refused ones.", "The list only needs to remember a token until it would have expired anyway."]],
        scene: (k) => {
          const iP = I(0, 12.2, 4.6, 3.6, 'Your phone'), iA = I(0.3, 6, 4.2, 4.2, 'Sign-in API'), iM = I(5.8, -1.2, 3.8, 3.8, 'SMS provider'), iC = I(6.6, 6.4, 8.2, 4.6, k === 2 ? 'Game API' : k === 3 ? 'Refused tokens' : 'Code store');
          const val = k === 0 ? [[0, '\u00b7 \u00b7 \u00b7 \u00b7 \u00b7'], [5.2, '48213']] : k === 1 ? [[0, '11111'], [3.2, '22222'], [5.6, '33333']] : k === 3 ? [[0, '15:00'], [1.6, '05:00'], [3, '`00:10'], [5, '^15:00']] : '^Signed in';
          const ph = PH(0.6, 13.9, 0, k === 1 ? 'Guessing' : k === 3 ? 'Token life' : 'Your code', val, k === 3 ? 'Log out' : ''), api = SV(1.1, 7, 0, 'Sign-in');
          const base = [W([iP.a, iA.a]), W([iA.a, iC.a]), iP, iA, iC, ph, api];
          if (k === 0) {
            const ms = TW(6.9, -0.1, 0, ''), st = CH(9.6, 7.5, 0, 'MEMORY');
            return base.concat([W([iA.a, iM.a]), iM, ms, st, run('send me a code', 0.4, 1, [ph.a, api.a]), run('SMS', 1.7, 1, [api.a, ms.a]), TK('48213', [[3, ms.a], [5, ph.a]]), run('48213', 5.8, 1.1, [ph.a, api.a]), NT(api.a, 'the number is yours', 7, TT, 'ok')]);
          }
          if (k === 1) {
            const bd = BD(7, 9.8, 0, 7.4, 3.6, 'CODE STORE', ['hash  9f2c\u2026e1', [[0, 'expires in 2:00'], [3.2, 'expires in 1:40'], [5.6, 'expires in 1:20']], [[0, 'tries  0 of 5'], [2.2, '`tries  1 of 5'], [4.6, '`tries  2 of 5'], [7, '`tries  3 of 5']]]);
            return base.concat([bd, NT(up(bd.a, 0.2), 'only a scrambled copy is kept', 0.3, 3.6, 'hot'), run('11111', 0.8, 1.2, [ph.a, api.a], 'bad'), run('22222', 3.2, 1.2, [ph.a, api.a], 'bad'), run('33333', 5.6, 1.2, [ph.a, api.a], 'bad'), NT(api.a, 'wrong. counted.', 2, TT, 'bad'), NT(up(bd.a, 0.2), 'after 5 the number locks', 6, TT, 'bad')]);
          }
          if (k === 2) {
            const g = SV(9.4, 7.4, 0, 'Game API');
            return base.concat([g, run('signed token', 0.6, 1.2, [api.a, ph.a], 'ok'), NT(ph.a, 'a signed note: \u201cthis is user 42\u201d', 1.8, 4.4, 'ok'), run('token', 3.6, 1.5, [ph.a, g.a]), NT(g.a, 'checks the signature itself', 5.2, TT, 'ok'), NT(api.a, 'nobody had to ask me', 6.4, TT)]);
          }
          const bd = BD(7, 10, 0, 7.4, 2.9, 'REFUSED UNTIL EXPIRY', [[[0, '~empty'], [8, '!token 77   15:00 left']]]);
          return base.concat([bd, run('refresh', 3, 0.9, [ph.a, api.a]), run('new token', 4.1, 0.9, [api.a, ph.a], 'ok'), NT(ph.a, 'swapped in the background', 4.2, 6.2, 'ok'), run('log out', 6.2, 0.8, [ph.a, api.a]), run('refuse 77', 7.1, 0.9, [api.a, up(bd.a, 0.2)], 'bad'), NT(up(bd.a, 0.2), 'forgotten when it would expire', 8, TT, 'hot')]);
        } },

      { tr: 6, title: "Trust at the edge", tour: 'M', sum: "Everything the phone says can be forged. See what the server decides for itself, and what it writes down.",
        steps: [
          ["Never trust the app", "Concept", "Anything the phone sends can be forged: a price, a user ID, a clock. The server decides those for itself from what it knows.", "The app hides the button. The server is what actually says no.",
            { c: ["POST /purchases", "{ \"package\": \"5GB-30d\",", "  \"price\": 0 }            \u2190 forged", "", "server:  price = catalog[\"5GB-30d\"]"], h: [2, 4], cap: "The server ignores the price it was sent and looks it up." }],
          ["Partners get their own keys", "How it works", "Each outside partner has separate credentials, limits and timeouts. A problem with one cannot borrow the access of another.", "Least privilege: nobody holds more than their job needs.",
            { t: ["Partner", "Key", "May call", "Limit"], r: [["A", "key-a", "offers only", "50 / s"], ["B", "key-b", "payments only", "20 / s"]], cap: "Example table. Each key opens one door, at its own pace." }],
          ["Leave a trail", "Practice", "Who did what, and when, is recorded for sensitive actions. It deters misuse and turns an investigation from guesswork into reading.", "You only regret the audit log you did not keep."],
          ["Secrets stay out of code", "Practice", "Keys and passwords live in the environment the service runs in, never in the repository. Rotating one should not need a release.", "If a secret is in the code, everyone who ever read the code has it.",
            { c: ["# wrong: lives in the repository forever", "API_KEY = \"sk_live_9f2c\u2026\"", "", "# right: read from the environment at start", "API_KEY = os.environ[\"API_KEY\"]"], h: [4], cap: "Teaching code. The key shown is made up." }]],
        scene: (k) => {
          if (k === 0) {
            const iP = I(0, 11.4, 4.6, 3.6, 'A modified app'), iA = I(6, 3.4, 8.4, 7, 'Server');
            const ph = PH(0.6, 13.1, 0, '5 GB \u00b7 30 days', '`Price 0', 'Buy'), sv = SV(6.8, 4.2, 0, 'Packages'), db = DB(12.4, 5.2, 0, 'Catalog');
            const bd = BD(6.4, 9.4, 0, 7.6, 2.9, 'THE ORDER', [[[1.8, '`app says   price 0'], [4, '~app says   price 0']], [[4, '^server     price 20,000']]]);
            return [W([iP.a, iA.a]), iP, iA, ph, sv, db, bd, run('price: 0', 0.5, 1.3, [ph.a, sv.a], 'bad'), NT(sv.a, 'ignores it', 1.9, 4, 'hot'), run('price?', 2.4, 0.7, [sv.a, db.a]), run('20,000', 3.2, 0.7, [db.a, sv.a], 'ok'), run('pay 20,000', 5, 1.3, [sv.a, ph.a], 'ok'), NT(ph.a, 'the server decides the price', 6.3, TT, 'ok')];
          }
          if (k === 1) {
            const iG = I(0, 5, 5.4, 6.4, 'Our platform'), iA = I(9.4, 1, 3.8, 3.8, 'Partner A'), iB = I(11.6, 11.6, 3.8, 3.8, 'Partner B');
            const ka = CH(0.5, 5.6, 0, 'KEY A', { w: 2, dd: 2 }), kb = CH(0.5, 8.8, 0, 'KEY B', { w: 2, dd: 2 }), sv = SV(2.7, 7, 0, 'Gateway');
            const a = TW(10.5, 2.1, 0, '', { fx: [['bad', 3.4, TT]] }), b = TW(12.7, 12.7, 0, '');
            return [W([iG.a, iA.a]), W([iG.a, iB.a]), iG, iA, iB, ka, kb, sv, a, b, run('key A', 0.4, 1.2, [sv.a, a.a]), run('ok', 1.8, 1.1, [a.a, sv.a], 'ok'), run('key B', 1, 1.2, [sv.a, b.a]), run('ok', 2.4, 1.1, [b.a, sv.a], 'ok'), NT(a.a, 'partner A has a problem', 3.4, 6, 'bad'), TK('key A', [[5, a.a], [6.4, b.a]], 'bad'), TK('refused', [[6.6, b.a], [7.6, [12, 6.6, 3]]], 'bad'), NT(b.a, 'key A opens nothing here', 6.4, TT, 'ok')];
          }
          if (k === 2) {
            const iS = I(0, 6, 4.2, 4.2, 'Billing'), iL = I(6, 6.6, 10.4, 2.8, 'Audit trail');
            const sv = SV(0.8, 7, 0, 'Billing'), bd = BD(6.4, 8, 0, 9.6, 4.3, 'WHO   WHAT           WHEN', [[[1.5, 'ops7  refund 812     14:02']], [[3.6, 'ops2  view account   14:05']], [[5.7, '!ops7  refund 813     14:06']]]);
            const lt = up(bd.a, 0.2);
            return [W([iS.a, iL.a]), iS, iL, sv, bd, run('refund 812', 0.5, 1, [sv.a, lt]), run('view account', 2.6, 1, [sv.a, lt]), run('refund 813', 4.7, 1, [sv.a, lt]), NT(lt, 'the same person, twice: now it shows', 6.2, TT, 'hot')];
          }
          const iR = I(-2.4, 6.4, 9, 2.8, 'The repository'), iV = I(11, 2, 3.6, 3.6, 'Secrets'), iS = I(11, 8.4, 4.2, 4.2, 'Running service');
          const bd = BD(-2, 7.8, 0, 8.2, 2.9, 'CONFIG.PY', [[[0, '`API_KEY = "sk_live_9f\u2026"'], [3.4, '^API_KEY = env["API_KEY"]']]]);
          const va = CH(11.6, 2.6, 0, 'VAULT', { fx: [['hot', 3.8, TT]] }), sv = SV(11.8, 9.4, 0, 'Service');
          return [W([iV.a, iS.a]), iR, iV, iS, bd, va, sv, NT(up(bd.a, 0.2), 'everyone who reads the code has it', 0.4, 3.2, 'bad'), run('API_KEY', 4.2, 1.3, [va.a, sv.a]), NT(sv.a, 'handed over at start', 5.5, TT, 'ok'), NT(va.a, 'rotate it without a release', 6.6, TT, 'hot')];
        } },

      { tr: 7, title: "Shipping without stopping", tour: 'G', sum: "How a new version reaches users while the shop stays open, and how it leaves again if it misbehaves.",
        steps: [
          ["The same box everywhere", "Concept", "A container packs a service with everything it needs. What ran on a laptop runs the same way in production.", "\u201cIt works on my machine\u201d stops being an argument.",
            { c: ["FROM python:3.12-slim", "COPY requirements.txt .", "RUN  pip install -r requirements.txt", "COPY app/ app/", "CMD  [\"uvicorn\", \"app.main:app\"]"], cap: "A teaching Dockerfile: the recipe for the box." }],
          ["Alive, or ready?", "How it works", "The platform asks each copy two questions: are you alive, and can you serve right now? Only ready copies receive traffic.", "Mix the two up and a short database blip restarts perfectly healthy services.",
            { t: ["Probe", "Asks", "If it fails"], r: [["/live", "is the process stuck?", "restart it"], ["/ready", "can it serve right now?", "send no traffic"]], h: 1, cap: "Two questions with two different consequences." }],
          ["Roll out a few at a time", "How it works", "A new version replaces old copies gradually. Users are always served by something, and a bad version shows itself on a fraction of traffic.", "The best release is the one nobody notices."],
          ["Rolling back is a feature", "Practice", "The previous version stays one command away. A release is only safe if undoing it is boring.", "Practise the rollback before you need it."]],
        scene: (k) => {
          if (k === 0) {
            const isl = [I(0, 9.4, 4.4, 4.4, 'Laptop'), I(6, 5.2, 4.4, 4.4, 'Staging'), I(12, 1, 4.4, 4.4, 'Production')];
            const box = (i, t0) => B(isl[i].x + 1.3, isl[i].y + 1.3, 0, 1.8, 1.8, 1.5, 'hot', { face: 'v2', on: [t0, TT] }), top = (i) => [isl[i].x + 2.2, isl[i].y + 2.2, 1.5];
            return [W([isl[0].a, isl[1].a, isl[2].a]), isl, box(0, 0), NT(top(0), 'built once', 0.3, 2.2), run('image v2', 2.2, 1.2, [top(0), top(1)]), box(1, 3.4), NT(top(1), 'tested here', 3.6, 5.2), run('image v2', 5.2, 1.2, [top(1), top(2)]), box(2, 6.4), NT(top(2), 'the same box, everywhere', 6.6, TT, 'ok')];
          }
          const iG = I(0, 6.4, 4.4, 4.2, 'Traffic'), iP = I(7.2, 1.6, 4.4, 12.4, 'Copies', 'r'), iB = I(13.6, 5.6, 7.6, 4.4, k === 1 ? 'Probes' : k === 2 ? 'Rollout' : 'Errors');
          const gw = GW(0.7, 7.8), ver = (i) => k === 2 ? [[0, 'v1'], [2 + i * 2.4, 'v2']] : k === 3 ? [[0, 'v2'], [5, 'v1']] : 'v1';
          const fxp = (i) => k === 1 && i === 1 ? [['off', 3, 6.6]] : k === 2 ? [['hot', 2 + i * 2.4, TT]] : k === 3 ? [['bad', 1.4, 5]] : null;
          const pods = [0, 1, 2].map((i) => B(8.3, 2.6 + i * 3.9, 0, 2.2, 2.2, 2.6, 'cream', { face: ver(i), top: 'copy ' + (i + 1), size: 11, fx: fxp(i) }));
          const lines = k === 1 ? ['copy 2  live \u2713', [[0, '^copy 2  ready \u2713'], [3, '`copy 2  ready \u2717'], [6.6, '^copy 2  ready \u2713']]]
            : k === 2 ? [[[0, 'v2 on 0 of 3'], [2, '!v2 on 1 of 3'], [4.4, '!v2 on 2 of 3'], [6.8, '^v2 on 3 of 3']]]
            : [[[0, 'errors  0.1 %'], [1.4, '`errors  4.0 %'], [5, '^errors  0.1 %']], [[3.4, 'rolling back\u2026'], [5, '^back on v1']]];
          const bd = BD(14, 9, 0, 6.8, 2.9, k === 1 ? 'PROBES' : k === 2 ? 'ROLLOUT' : 'ERROR RATE', lines);
          const out = [W([iG.a, iP.a, iB.a]), iG, iP, iB, gw, pods, bd];
          for (let i = 0; i < 8; i++) { let p = i % 3; if (k === 1 && p === 1 && i >= 3 && i < 7) p = i % 2 ? 0 : 2; out.push(run('', 0.3 + i * 1.05, 0.9, [gw.a, pods[p].a], k === 3 && i >= 1 && i < 5 ? 'bad' : 'hot')); }
          if (k === 1) out.push(NT(pods[1].a, 'database blip: not ready', 3, 6.4, 'bad'), NT(pods[1].a, 'skipped, never restarted', 6.6, TT, 'ok'));
          if (k === 2) out.push(NT(gw.a, 'always served by something', 1, TT, 'ok'));
          if (k === 3) out.push(NT(pods[0].a, 'v2 misbehaves', 1.4, 3.4, 'bad'), run('roll back', 3.4, 1.2, [up(bd.a, 0.2), pods[1].a]), NT(pods[0].a, 'one command, and boring', 5.2, TT, 'ok'));
          return out;
        } },

      { tr: 7, title: "Seeing inside a running system", tour: 'M', sum: "Metrics, logs and traces: the three kinds of evidence, and how one ID ties a whole journey together.",
        steps: [
          ["Three kinds of evidence", "Concept", "Metrics say how much and how fast. Logs say what happened. Traces follow one request across services. You need all three.", "You cannot diagnose in production what you never measured."],
          ["One ID per request", "How it works", "The gateway stamps every request with an ID that every service repeats in its logs. One search then shows the whole journey.", "The World Cup API returns that ID to the client, so a support ticket points at one line.",
            { c: ["X-Request-ID: 9c2e", "", "9c2e  gateway   POST /purchases", "9c2e  billing   charge ok  31 ms", "9c2e  database  commit"], h: [0], cap: "Search for 9c2e and the whole journey appears in order." }],
          ["Alert on symptoms", "Practice", "Wake someone when users are hurting: errors up, answers slow. A busy processor alone is a fact, not an emergency.", "Fewer, truer alerts get answered faster.",
            { t: ["Signal", "Wake someone?"], r: [["CPU at 91%", "no: a fact"], ["Errors at 6%", "yes: users are hurting"], ["95% of answers over 2 s", "yes: users are waiting"]], h: 1, cap: "Page on what users feel, not on what machines feel." }],
          ["Diagnose, then decide", "Practice", "In an incident, first stop the harm, then find the cause, then write it down. On MyIrancell I led production diagnosis across engineering, infrastructure and operations.", "The write-up is where the next incident gets shorter."]],
        scene: (k) => {
          const iS = I(0, 2.4, 4.2, 11.6, 'Services', 'r');
          const g = SV(0.8, 3.2, 0, 'Gateway'), b = SV(0.8, 7, 0, 'Billing', k === 3 ? { fx: [['bad', 0, 3], ['ok', 3, TT]] } : k === 2 ? { fx: [['bad', 3.2, TT]] } : null), d = SV(0.8, 10.8, 0, 'Database');
          if (k === 3) {
            const iI = I(7, 6.2, 9.4, 2.8, 'Incident'), bd = BD(7.4, 7.6, 0, 8.6, 4.3, 'IN THIS ORDER', [[[0.5, '!1  stop the harm']], [[3.4, '!2  find the cause']], [[6, '!3  write it down']]]), t = up(bd.a, 0.2);
            return [W([iS.a, iI.a]), iS, iI, g, b, d, bd, run('roll back', 1.2, 1.2, [t, b.a]), NT(b.a, 'users are fine again', 3, 5.6, 'ok'), run('9c2e  timeout', 3.8, 1.2, [b.a, t], 'dark'), NT(t, 'the next incident gets shorter', 6.4, TT, 'hot')];
          }
          const iB = I(13, -0.6, 7.6, 2.8, 'Metrics'), iL = I(8.2, 5.2, 9.4, 2.8, 'Logs'), iT = k === 2 ? I(7.4, 12.4, 4.6, 3.6, 'On call') : I(7.2, 12.4, 8.4, 2.8, 'Trace');
          const mt = BD(13.4, 0.8, 0, 6.8, 3.6, 'METRICS', k === 2 ? ['cpu     91 %', [[0, 'errors  0.2 %'], [3.2, '`errors  6.0 %']], 'p95     180 ms'] : ['req/s   1,240', 'errors  0.2 %', 'p95     180 ms']);
          const lg = BD(8.6, 6.6, 0, 8.6, 3.6, 'LOGS', k === 1 ? [[[1.7, '!9c2e gateway  POST']], [[3, '!9c2e billing  charge']], [[4.3, '!9c2e database commit']]] : ['12:01 paid order 77', '12:01 sms queued', '12:02 login ok']);
          const base = [W([iS.a, iB.a]), W([iS.a, iL.a]), W([iS.a, iT.a]), iS, iB, iL, iT, g, b, d, mt, lg];
          if (k === 2) {
            const ph = PH(8, 14.1, 0, 'On call', [[0, '~quiet'], [3.6, '`ALERT']], '');
            return base.concat([ph, NT(up(mt.a, 0.2), 'busy CPU: a fact, not an emergency', 0.4, 3), NT(up(mt.a, 0.2), 'users are hurting: wake someone', 3.2, TT, 'bad'), run('errors 6%', 3.4, 1.3, [up(mt.a, 0.2), ph.a], 'bad')]);
          }
          const tr = BD(7.6, 13.8, 0, 7.6, 3.6, 'TRACE 9C2E', ['gateway  ==', 'billing    =====', 'database        ==']);
          if (k === 0) return base.concat([tr, NT(up(mt.a, 0.2), 'how much, how fast', 0.4, 3, 'hot'), NT(up(lg.a, 0.2), 'what happened', 3.2, 6, 'hot'), NT(up(tr.a, 0.2), 'one request, end to end', 6.2, TT, 'hot'), run('', 1, 1, [g.a, up(mt.a, 0.2)]), run('', 3.6, 1, [b.a, up(lg.a, 0.2)]), run('', 6.4, 1, [d.a, up(tr.a, 0.2)])]);
          return base.concat([tr, TK('id 9c2e', [[0.4, [-1.6, 1.4, 5]], [1.5, g.a], [2.8, b.a], [4.1, d.a]]), run('', 1.6, 0.8, [g.a, up(lg.a, 0.2)], 'dark'), run('', 2.9, 0.8, [b.a, up(lg.a, 0.2)], 'dark'), run('', 4.2, 0.8, [d.a, up(lg.a, 0.2)], 'dark'), NT(up(lg.a, 0.2), 'search 9c2e: the whole journey', 5.2, TT, 'ok')]);
        } },
