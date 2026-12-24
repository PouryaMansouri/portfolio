      { tr: 3, title: "Idempotency", tour: 'W', sum: "The same request can arrive twice. Build it so the second copy changes nothing.",
        steps: [
          ["The double tap", "Concept", "On a weak signal your phone resends the request. Now the server has two identical messages. Should you be charged twice?", "The network cannot tell you whether the first one arrived. Design as if both did.",
            { t: ["player", "match", "score"], r: [["you", "m12", "2\u20131"], ["you", "m12", "2\u20131"]], h: 1, cap: "Without a guard, the resend becomes a second row." }],
          ["A key that names the request", "How it works", "The app attaches one unique ID to the action. The server remembers the IDs it has handled and returns the first answer for any repeat.", "The same request, received twice, has one effect.",
            { c: ["POST /predictions", "Idempotency-Key: 7f3a-91c2", "", "{ \"match\": \"m12\", \"score\": \"2-1\" }"], h: [1], cap: "Both copies carry the same key, so the server can tell they are one action." }],
          ["Let the database decide", "How it works", "A uniqueness rule in the database is the strongest guard: one prediction per player per match, one payment per order. It holds even when two requests race.", "In the World Cup game, the loser of that race quietly becomes an edit.",
            { c: ["CREATE TABLE predictions (", "  user_id   int,", "  match_id  text,", "  score     text,", "  UNIQUE (user_id, match_id)", ");"], h: [4], cap: "Teaching SQL. Line 5 is the rule that holds when two requests race." }],
          ["Safe to repeat, everywhere", "Practice", "Once writes are idempotent, retries become free: the app can retry, the queue can redeliver, an admin can press the button again.", "Scoring a match twice gives the same totals and no duplicate notifications."]],
        scene: (k) => {
          const iD = I(6.4, 1.6, 9, 6, 'Database');
          if (k === 3) {
            const iQ = I(0, 3.4, 4.6, 8.6, 'Queue and worker', 'r');
            const tr = tray(1.4, 8.6, 1.8), wk = SV(1, 4.4, 0, 'Scoring'), db = DB(12.6, 3.6, 0, 'DB');
            const bd = BD(6.8, 6.6, 0, 8.2, 2.9, 'POINTS', [[[0, 'you    12 pts'], [3, '!you    15 pts'], [6.8, '^you    15 pts   same']]]);
            const q = [2.3, 9.5, 0.9];
            return [W([iQ.a, iD.a]), iQ, iD, tr, wk, db, bd, job(1.9, 9.1, 0, 1), run('score m12', 1, 0.9, [q, wk.a]), run('+3', 2, 1, [wk.a, up(bd.a, 0.2)]), job(1.9, 9.1, 3.8, 4.8), NT(q, 'delivered again', 3.8, 5.6, 'hot'), run('score m12', 4.8, 0.9, [q, wk.a]), run('+3', 5.8, 1, [wk.a, up(bd.a, 0.2)]), NT(up(bd.a, 0.2), 'same total, no second notification', 6.8, TT, 'ok')];
          }
          const iP = I(0, 11.4, 4.6, 3.6, 'Your phone'), iA = I(0.2, 3.6, 4.4, 6.4, 'API');
          const ph = PH(0.6, 13.1, 0, 'Match 12', '2 \u2013 1', 'Submit'), api = SV(1.1, 4.4, 0, 'API'), db = DB(12.6, 3.6, 0, 'DB');
          const keys = k === 1 ? CH(1.2, 7.3, 0, 'SEEN KEYS', { fx: [['hot', 2.2, TT]] }) : null;
          const rows = k === 0 ? [[[2.6, 'you   m12   2\u20131']], [[6.4, '`you   m12   2\u20131  twice']]]
            : k === 1 ? [[[3.4, 'you   m12   2\u20131']]]
            : [[[2.3, 'you   m12   2\u20131'], [5.6, '!you   m12   2\u20131  edit']]];
          const bd = BD(6.8, 6.6, 0, 8.2, 2.9, 'PREDICTIONS', ['~player match score'].concat(rows));
          const base = [W([iP.a, iA.a, iD.a]), iP, iA, iD, ph, api, db, bd, keys];
          if (k === 0) return base.concat([run('POST /predictions', 0.5, 1.3, [ph.a, api.a]), run('', 1.9, 0.8, [api.a, db.a]), NT(ph.a, 'no reply\u2026 weak signal', 2.2, 4.2, 'bad'), run('POST /predictions', 4.3, 1.3, [ph.a, api.a]), run('', 5.7, 0.8, [api.a, db.a]), NT(api.a, 'two identical requests', 5.6, TT, 'hot')]);
          if (k === 1) return base.concat([run('key 7f3a', 0.5, 1.3, [ph.a, api.a]), NT(api.a, 'new key: do the work', 1.9, 3.8), run('INSERT', 2.4, 1, [api.a, db.a]), run('key 7f3a', 4.2, 1.3, [ph.a, api.a]), NT(api.a, 'seen 7f3a: same answer', 5.6, TT, 'ok'), run('200 (same)', 6, 1.4, [api.a, ph.a], 'ok')]);
          return base.concat([run('INSERT', 1, 1.2, [api.a, db.a]), run('INSERT', 1.25, 1.2, [api.a, db.a]), NT(db.a, 'unique (player, match)', 2.3, 5, 'hot'), run('conflict', 2.8, 1, [db.a, api.a], 'bad'), run('UPDATE', 4.4, 1.1, [api.a, db.a]), NT(db.a, 'still one row', 5.6, TT, 'ok')]);
        } },

      { tr: 3, title: "Locks and leaders", tour: 'W', sum: "Run three copies of a service for safety, and make sure a scheduled job still runs once.",
        steps: [
          ["Two workers, one job", "Concept", "Run two copies of a service and both wake up for the same scheduled job. Without coordination, the job runs twice.", "More copies make you safer against crashes and less safe against duplicates."],
          ["A lock that expires", "How it works", "The first worker writes its name under a shared key with a time limit. The second sees the key taken and steps back.", "The expiry is the important part: a dead worker cannot hold the lock forever.",
            { c: ["SET job-lock \"pod-a\" NX EX 30", "", "# NX: only if nobody holds it", "# EX: forget it after 30 seconds"], h: [0], cap: "One command takes the lock and sets its expiry together." }],
          ["Renew, then release", "How it works", "While it works, the leader keeps extending the lock. When it finishes, it removes the key only if the name on it is still its own.", "Releasing someone else\u2019s lock is the classic bug.",
            { c: ["if get(\"job-lock\") == \"pod-a\":", "    delete(\"job-lock\")", "", "# both lines must run as one step"], h: [0], cap: "Teaching code. Check the name and delete in one atomic step, or you may delete a lock that is no longer yours." }],
          ["When the leader dies", "Trade-off", "If the leader crashes, its lock runs out and another worker takes over. For a short time nobody leads, and that gap is the price of safety.", "The World Cup game\u2019s match sync runs exactly this way: one pod leads, the others wait."]],
        scene: (k) => {
          const iW = I(0, 1.4, 4.2, 12.6, 'Sync workers', 'r'), iL = I(7, 5.6, 8, 4.4, 'Shared lock'), iF = I(17, 1.6, 3.8, 3.8, 'Football data');
          const fxA = k === 3 ? { fx: [['bad', 1.6, TT]], led: '#F0666A' } : k === 1 || k === 2 ? { fx: [['hot', 1.8, k === 2 ? 7 : TT]] } : null;
          const pa = SV(0.9, 2.2, 0, 'Pod A', fxA), pb = SV(0.9, 6.4, 0, 'Pod B', k === 3 ? { fx: [['hot', 6.6, TT]] } : null), pc = SV(0.9, 10.6, 0, 'Pod C');
          const ms = TW(18.1, 2.7, 0, '');
          const hold = k === 0 ? 'holder  \u2014' : k === 1 ? [[0, 'holder  \u2014'], [1.8, '!holder  pod A']] : k === 2 ? [[0, '!holder  pod A'], [7, 'holder  \u2014']] : [[0, '!holder  pod A'], [5, 'holder  \u2014'], [6.6, '!holder  pod B']];
          const ttl = k === 0 ? 'expires \u2014' : k === 1 ? [[0, 'expires \u2014'], [1.8, 'expires 30 s'], [4.4, 'expires 27 s'], [7, 'expires 24 s']] : k === 2 ? [[0, 'expires 30 s'], [1.6, 'expires 20 s'], [3, 'expires 10 s'], [4, '^expires 30 s  renewed'], [5.6, 'expires 20 s'], [7, '^released']] : [[0, 'expires 12 s'], [2, 'expires 8 s'], [3.5, '`expires 4 s'], [5, '`expired'], [6.6, 'expires 30 s']];
          const bd = BD(7.4, 9, 0, 7.2, 2.9, 'JOB-LOCK', [hold, ttl]), lk = up(bd.a, 0.2);
          const base = [W([iW.a, iL.a]), W([[2.1, 3.5], [18.9, 3.5]]), iW, iL, iF, pa, pb, pc, ms, bd];
          if (k === 0) return base.concat([NT(pb.a, '02:00, time to sync', 0.2, 2.2), run('GET /matches', 1, 1.6, [pa.a, ms.a]), run('GET /matches', 1.3, 1.6, [pb.a, ms.a]), NT(ms.a, 'asked twice', 2.8, 5.2, 'bad'), run('results', 3.6, 1.6, [ms.a, pa.a], 'ok'), run('results', 3.9, 1.6, [ms.a, pb.a], 'ok'), NT(pa.a, 'the job ran twice', 5.6, TT, 'bad')]);
          if (k === 1) return base.concat([run('lock = pod A', 0.6, 1.2, [pa.a, lk]), run('lock = pod B', 2.6, 1.2, [pb.a, lk], 'dark'), run('taken', 4.2, 1.1, [lk, pb.a], 'bad'), NT(pb.a, 'steps back', 5.4, TT), NT(lk, 'the expiry is the safety', 6.4, TT, 'hot')]);
          if (k === 2) return base.concat([run('GET /matches', 0.4, 1.5, [pa.a, ms.a]), run('results', 2, 1.4, [ms.a, pa.a], 'ok'), run('renew', 3, 1, [pa.a, lk]), NT(lk, 'still working: extend it', 4, 5.8), run('release if mine', 6, 1, [pa.a, lk]), NT(lk, 'delete only if the name is still pod A', 7, TT, 'hot')]);
          return base.concat([NT(pa.a, 'pod A crashes', 1.6, 4.4, 'bad'), NT(lk, 'nobody leads for a moment', 5, 6.5), run('lock = pod B', 5.5, 1.1, [pb.a, lk]), run('GET /matches', 7, 1.5, [pb.a, ms.a]), NT(pb.a, 'pod B takes over', 6.8, TT, 'ok')]);
        } },

      { tr: 4, title: "Caching", tour: 'M', sum: "Keep the answers you are asked for most close at hand, and know exactly when to throw them away.",
        steps: [
          ["Asked a million times", "Concept", "Your balance is read far more often than it changes. Asking the database every time wastes its effort on the same answer.", "The cheapest request is the one the database never sees."],
          ["Remember the answer", "How it works", "The service looks in the cache first. On a miss it asks the database, then leaves a copy in the cache for the next reader.", "Memory is fast because it is close and forgetful.",
            { t: ["Read", "Goes to", "Time"], r: [["1st", "database", "20 ms"], ["2nd", "cache", "1 ms"], ["3rd", "cache", "1 ms"]], h: 0, cap: "Example timings. Only the first reader pays the full price." }],
          ["How wrong, for how long?", "Trade-off", "A cache is a promise to be slightly out of date. After a purchase, the old balance must be thrown away, or you will see money you no longer have.", "Decide what invalidates an entry before you add the cache, not after the first complaint.",
            { c: ["db.update_balance(you, 10.4)", "cache.delete(\"balance:you\")   # invalidate", "", "# the next read refills it from the database"], h: [1], cap: "Teaching code. Line 2 is the one people forget." }],
          ["When the cache is gone", "Practice", "Caches restart and lose everything. The system must still answer, only slower, by going back to the source of truth.", "If losing the cache breaks you, it was never a cache. It was a database you did not back up."]],
        scene: (k) => {
          const iP = I(0, 12.6, 4.6, 3.6, 'Your phone'), iS = I(0.3, 6.4, 4.2, 4.2, 'Billing service'), iC = I(8.2, 10.8, 7.6, 4.4, 'Cache'), iD = I(7.6, 1.2, 7.6, 5.6, 'Database');
          const ph = PH(0.6, 14.3, 0, 'Data left', k === 2 ? [[0, '12.4 GB'], [8.4, '10.4 GB']] : '12.4 GB', k === 2 ? 'Buy 2 GB' : 'Refresh');
          const sv = SV(1.1, 7.4, 0, 'Billing'), db = DB(13.4, 3, 0, 'DB', k === 0 ? { fx: [['hot', 1.6, 4], ['bad', 4, TT]] } : null);
          const mem = CH(13, 11.2, 0, 'MEMORY', k === 3 ? { pal: 'off' } : null);
          const cl = k === 0 ? ['~empty'] : k === 1 ? [[[0, '~empty'], [6.2, '!balance = 12.4 GB']]] : k === 2 ? [[[0, 'balance = 12.4 GB'], [2.8, '`balance = 12.4  old'], [5.2, '~empty'], [7.8, '!balance = 10.4 GB']]] : ['`restarted: empty'];
          const dl = k === 0 ? [[[0, 'reads  1,200 /s'], [1.6, 'reads  4,800 /s'], [4, '`reads  9,000 /s']]] : k === 2 ? [[[0, 'balance = 12.4 GB'], [2, '!balance = 10.4 GB']]] : ['balance = 12.4 GB'];
          const cb = BD(8.6, 14.2, 0, 6.8, 2.2, 'CACHE', cl), dbb = BD(8, 5.8, 0, 6.8, 2.2, 'DATABASE', dl);
          const ct = up(cb.a, 0.2), base = [W([iP.a, iS.a, iD.a]), W([iS.a, iC.a]), iP, iS, iC, iD, ph, sv, db, mem, cb, dbb];
          if (k === 0) { const out = base.concat([NT(db.a, 'the same answer, again and again', 4, TT, 'bad')]); for (let i = 0; i < 7; i++) out.push(run(i === 0 ? 'SELECT balance' : '', 0.4 + i * 0.9, 1.1, [sv.a, db.a])); return out; }
          if (k === 1) return base.concat([run('GET balance', 0.4, 0.9, [sv.a, ct]), run('miss', 1.5, 0.9, [ct, sv.a], 'dark'), run('SELECT', 2.7, 1, [sv.a, db.a]), run('12.4 GB \u00b7 20 ms', 3.9, 1, [db.a, sv.a], 'ok'), run('SET', 5.2, 1, [sv.a, ct]), run('GET balance', 6.6, 0.8, [sv.a, ct]), run('hit \u00b7 1 ms', 7.6, 0.9, [ct, sv.a], 'ok')]);
          if (k === 2) return base.concat([run('buy 2 GB', 0.3, 0.8, [ph.a, sv.a]), run('UPDATE', 1.2, 0.8, [sv.a, db.a]), NT(ct, 'still says 12.4', 2.8, 5, 'bad'), run('DELETE', 4.2, 1, [sv.a, ct]), run('SELECT', 5.6, 0.8, [sv.a, db.a]), run('10.4 GB', 6.5, 0.7, [db.a, sv.a], 'ok'), run('SET', 7.2, 0.6, [sv.a, ct]), NT(ct, 'fresh again', 7.8, TT, 'ok')]);
          return base.concat([run('GET balance', 0.4, 0.9, [sv.a, ct]), run('nothing', 1.5, 0.9, [ct, sv.a], 'dark'), run('SELECT', 2.7, 1, [sv.a, db.a]), run('12.4 GB \u00b7 20 ms', 3.9, 1, [db.a, sv.a], 'ok'), run('12.4 GB', 5.1, 1.1, [sv.a, ph.a], 'ok'), NT(ph.a, 'slower, still correct', 6.2, TT, 'ok')]);
        } },

      { tr: 4, title: "A live leaderboard", tour: 'W', sum: "Thirty thousand players, one ranking, and an answer that has to arrive at once.",
        steps: [
          ["Counting is slow", "Concept", "To find your rank, a database counts everyone with more points than you. With every new player the count gets longer, for every viewer.", "The World Cup game gained 30,000+ players in a month. The table had to stay instant.",
            { c: ["SELECT count(*) + 1 AS rank", "FROM   players", "WHERE  points > 15;", "", "-- walks every player above you"], h: [2], cap: "Teaching SQL. Correct, and slower with every new player." }],
          ["Keep it sorted", "How it works", "A sorted set in memory keeps players ordered by score at all times. Asking for a rank becomes a lookup, not a count.", "Do the sorting once when a score changes, not every time someone looks.",
            { c: ["ZADD      board  15  \"you\"   # on score change", "ZREVRANK  board  \"you\"       # your rank, at once"], h: [1], cap: "Two commands: one when a score changes, one when someone looks." }],
          ["Update on change", "How it works", "When a match is scored, each player\u2019s new total is written to the database, then pushed into the sorted set.", "The database stays the truth; the sorted set is a fast view of it."],
          ["Rebuild from the truth", "Practice", "If the fast view is lost or wrong, it is rebuilt from the database. Until then, the database answers rank questions directly.", "Slower for a moment, never wrong."]],
        scene: (k) => {
          const iP = I(-2.4, 12.4, 4.6, 3.6, 'You'), iD = I(0, 3.4, 8, 6, 'Database'), iS = I(10.4, 4.6, 9.4, 4.4, 'Sorted set');
          const rank = k === 0 ? [[0, '\u00b7 \u00b7 \u00b7'], [6.6, '#4,212']] : k === 1 ? [[0, '\u00b7 \u00b7 \u00b7'], [3, '#4']] : k === 2 ? [[0, '#4'], [4.6, '^#3']] : [[0, '\u00b7 \u00b7 \u00b7'], [4.4, '#3']];
          const ph = PH(-1.8, 14.1, 0, 'Your rank', rank, ''), db = DB(6, 5.2, 0, 'DB');
          const bd = BD(0.4, 8.4, 0, 7.2, 2.9, k === 0 ? 'COUNT PLAYERS ABOVE YOU' : 'PLAYERS', k === 0 ? [[[0.9, 'counting\u2026   8,000'], [2.4, 'counting\u2026  19,000'], [3.9, 'counting\u2026  30,000'], [5.4, '`rank 4,212 \u00b7 900 ms']]] : k === 2 ? [[[0, 'you   12 pts'], [1.8, '!you   15 pts']]] : ['you   15 pts', '~+ 30,000 more rows']);
          const bars = (names, t0, t1, hot) => names.map((n, i) => B(11 + i * 1.7, 5.9, 0, 1.3, 1.8, 3.4 - i * 0.6, n === 'you' ? 'hot' : 'cream', { face: n, size: 11, on: [t0, t1], fx: null }));
          const st = [15, 6.8, 3.6];
          const base = [W([iP.a, iD.a]), W([iP.a, iS.a]), W([iD.a, iS.a]), iP, iD, iS, ph, db, bd];
          if (k === 0) return [W([iP.a, iD.a]), iP, iD, ph, db, bd, run('my rank?', 0.2, 0.9, [ph.a, db.a]), NT(db.a, 'counts everyone above you', 1.2, 5.2, 'hot'), run('#4,212', 5.6, 1, [db.a, ph.a], 'ok'), NT(ph.a, 'slower with every new player', 6.8, TT, 'bad')];
          if (k === 1) return base.concat([bars(['ali', 'sara', 'reza', 'you', 'mina'], 0, TT), run('my rank?', 0.6, 1.2, [ph.a, st]), run('#4 \u00b7 1 ms', 2, 1.1, [st, ph.a], 'ok'), NT(st, 'already in order: just look it up', 3.2, TT, 'ok')]);
          if (k === 2) return base.concat([bars(['ali', 'sara', 'reza', 'you', 'mina'], 0, 3.6), bars(['ali', 'sara', 'you', 'reza', 'mina'], 3.6, TT), TK('you +3', [[0.6, [3, 2, 6]], [1.8, db.a]]), run('you = 15', 2.4, 1.2, [db.a, st]), NT(st, 'one player moves, the rest stay sorted', 3.8, TT, 'hot'), run('#3', 4, 0.9, [st, ph.a], 'ok')]);
          return base.concat([bars(['ali', 'sara', 'you', 'reza', 'mina'], 0, 1.2), NT(st, 'the fast view is lost', 1.2, 4.6, 'bad'), run('my rank?', 2, 1, [ph.a, db.a]), run('#3, slower', 3.3, 1.1, [db.a, ph.a], 'ok'), run('rebuild', 4.8, 1, [db.a, st]), run('', 5.3, 1, [db.a, st]), run('', 5.8, 1, [db.a, st]), bars(['ali', 'sara', 'you', 'reza', 'mina'], 6.8, TT), NT(st, 'rebuilt from the truth', 6.9, TT, 'ok')]);
        } },

      { tr: 5, title: "Transactions", tour: 'M', sum: "Taking money and giving a package are two changes. Make them one, or neither.",
        steps: [
          ["All or nothing", "Concept", "Taking your money and giving you a package are two changes. A transaction makes them one: both happen, or neither does.", "The dangerous state is the one in between.",
            { c: ["BEGIN;", "  UPDATE wallet   SET balance = balance - 20000;", "  INSERT INTO packages VALUES ('5 GB');", "COMMIT;"], h: [0, 3], cap: "Teaching SQL. Nothing between BEGIN and COMMIT is visible to anyone until COMMIT." }],
          ["Charge exactly once", "How it works", "The charge and the record of the charge are written together. A crash a millisecond later leaves either a complete purchase or none.", "At 3M+ financial transactions a day, \u201calmost always\u201d is a lot of support calls."],
          ["Write down what happened", "Practice", "Every step that touches money leaves an entry in an audit log. When a customer asks, there is a record to read.", "An audit log is a kindness to the engineer on call at 3 a.m.",
            { t: ["time", "step", "result"], r: [["14:02:07", "charge", "ok"], ["14:02:07", "package", "ok"], ["14:02:08", "sms", "queued"]], cap: "What the on-call engineer reads when a customer calls." }],
          ["One trip beats ten thousand", "Scale", "Updating many rows one by one spends most of the time travelling to the database. One batch does the same work in a single trip.", "The World Cup scoring run updates every player of a match in batches."]],
        scene: (k) => {
          const iS = I(0, 7.6, 4.2, 4.2, k === 3 ? 'Scoring job' : 'Packages service'), iD = I(6.6, 1.4, 12.4, 7, 'Database');
          const sv = SV(0.8, 8.6, 0, k === 3 ? 'Scoring' : 'Packages', k === 1 ? { fx: [['bad', 3.4, 5.6]] } : null), db = DB(12.2, 3.6, 0, 'DB', k === 0 ? { fx: [['ok', 6, TT]] } : null);
          if (k === 3) {
            const bd = BD(8.6, 7.4, 0, 7.4, 2.9, 'TRIPS TO THE DATABASE', [[[0, 'row by row'], [5.4, 'in batches']], [[0.9, 'trips  1'], [1.7, 'trips  2'], [2.5, 'trips  3'], [3.3, '`trips  \u2026 10,000'], [5.4, '~trips  0'], [7, '^trips  20']]]);
            const out = [W([iS.a, iD.a]), iS, iD, sv, db, bd, NT(db.a, 'most of the time is travel', 2.6, 5.2, 'bad'), run('500 rows at once', 5.8, 1.2, [sv.a, db.a]), NT(db.a, 'same work, far fewer trips', 7, TT, 'ok')];
            for (let i = 0; i < 5; i++) out.push(run(i === 0 ? '1 row' : '', 0.3 + i * 0.8, 0.7, [sv.a, db.a], 'dark'));
            return out;
          }
          const wal = k === 1 ? [[0, 'balance  50,000'], [2.4, '~30,000 pending'], [5.2, '^balance  50,000']] : [[0, 'balance  50,000'], [2.4, '~30,000 pending'], [6, '!balance  30,000']];
          const pak = k === 1 ? ['\u2014'] : [[[0, '\u2014'], [4, '~5 GB pending'], [6, '!5 GB']]];
          const b1 = BD(7, 7.8, 0, 5.8, 2.2, 'WALLET', k === 2 ? ['balance  30,000'] : [wal]), b2 = BD(12.9, 7.8, 0, 5.8, 2.2, 'PACKAGES', k === 2 ? ['5 GB'] : pak);
          const base = [W([iS.a, iD.a]), iS, iD, sv, db, b1, b2];
          if (k === 0) return base.concat([run('BEGIN', 0.5, 0.9, [sv.a, db.a]), run('take 20,000', 1.6, 0.9, [sv.a, up(b1.a, 0.2)]), run('give 5 GB', 3.2, 0.9, [sv.a, up(b2.a, 0.2)]), run('COMMIT', 5.1, 0.9, [sv.a, db.a], 'ok'), NT(db.a, 'both, in the same instant', 6, TT, 'ok')]);
          if (k === 1) return base.concat([run('BEGIN', 0.5, 0.9, [sv.a, db.a]), run('take 20,000', 1.6, 0.9, [sv.a, up(b1.a, 0.2)]), NT(sv.a, 'crash, a millisecond later', 3.4, 5.4, 'bad'), NT(db.a, 'rolled back: no half purchase', 5.2, TT, 'ok')]);
          const iL = I(9.6, 13, 10.4, 2.6, 'Audit log'), log = BD(10, 14.2, 0, 9.6, 3.6, 'AUDIT LOG', [[[1.6, '14:02:07  charge   ok']], [[3.8, '14:02:07  package  ok']], [[6, '14:02:08  sms      queued']]]);
          const lt = up(log.a, 0.2);
          return [W([iS.a, iD.a]), W([iS.a, iL.a]), iS, iD, sv, db].concat([iL, log, run('charged', 0.6, 1, [sv.a, lt]), run('package given', 2.8, 1, [sv.a, lt]), run('sms queued', 5, 1, [sv.a, lt]), NT(lt, 'a record to read when someone asks', 6.4, TT, 'ok')]);
        } },
