// the lessons from 39 on, with their scenes in the tall layout: film.py fills in design/src/sets.js and the lesson files.
// A reel uses a lesson's own scene and says which second of it belongs to which spoken word: see TALE in lib.js
window.LESSON = ((iso) => {
  const { I, B, SV, BD, DB, CH, TW, up } = iso, W = iso.road, U = 26, KX = .866, KY = .5, TT = 99, mapped = {};
  ['a-alert', 'a-quiet', 'g-home', 'g-laptop', 'g-product', 'g-search', 'm-buy', 'm-days', 'm-done', 'm-forged', 'm-home', 'm-load', 'w-profile'].forEach((n) => { iso.FACE[n] = 'assets/lessons/s-' + n + '.webp'; });
  const PH = iso.PH, TK = (label, way, pal, o) => iso.TK(label, way, pal, o);
  // a note has to stay long enough to be read
  const NT = (p, text, a, b, kind) => { const x = iso.real(a || 0), y = iso.real(b == null ? TT : b); return y - x < .75 ? [] : iso.NT(p, text, a, b, kind); };
  const GW = (x, y, o) => { const p = [B(x, y, 0, .7, 1.3, 2.9, 'cream'), B(x + 2.3, y, 0, .7, 1.3, 2.9, 'cream'), B(x, y, 2.9, 3, 1.3, .8, 'cream', Object.assign({ face: 'GATEWAY', size: 10.5, d: x + y + 4 }, o || {}))]; p.a = [x + 1.5, y + .65, 3.7]; return p; };
/*SETS*/
  // boards are read on a phone: bigger letters, so bigger boards
  const board = St.board; St.board = (u, v, label, title, rows, w, h) => { const b = board(u, v, label, title, rows, w * 1.17, h * 1.17 + .2); b.a = up(b.a, .9); return b; };
  St.desk = (u, v, label, name, title, rows, o) => { const [x, y] = gv(u, v); o = o || {}; const i = I(x - 4.2, y - 2.8, 8.4, 5.6, label), p = o.db ? DB(x - 1.6, y - 1.1, 0, name, o) : SV(x - 3.3, y - 2.1, 0, name, o), b = BD(x - 3.8, y + 1.5, 0, 7.6, (o.h || 2.9) * 1.12 + .1, title, rows); return grp([i, p, b], p.a, { g: i.a, on: up(b.a, .2) }); };
  return [
/*LESSONS*/
  ];
})(window.W.iso);
