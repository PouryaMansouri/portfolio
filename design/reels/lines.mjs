// writes lines.json: every spoken line, split into words, for the voice and the captions
import fs from 'fs'; process.chdir(import.meta.dirname); globalThis.window = globalThis;
globalThis.PROFILE = process.env.PROFILE;
let s = fs.readFileSync('src/lib.js', 'utf8'); for (const f of ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i']) s += '\n' + fs.readFileSync(`src/reels-${f}.js`, 'utf8');
const R = new Function(s + ';return {R:window.REELS,tokens}')();
const o = {}; for (const n in R.R) o[n] = { slug: R.R[n].slug, scenes: R.R[n].scenes.map((x, i) => ({ kind: x.hook ? 'hook' : x.draw ? 'iso' : 'end', fade: x.fade || 0, tokens: x.say.flatMap(R.tokens), lines: x.say.length, first: R.tokens(x.say[0]).length, shown: x.say.map((l) => R.tokens(l).map((w) => w.d).join(' ')).join(' ') })) };
fs.writeFileSync('lines.json', JSON.stringify(o, null, 1)); console.log(Object.keys(o).length, Object.values(o).map((r) => r.scenes.reduce((a, s) => a + s.tokens.length, 0)).join(' '));
