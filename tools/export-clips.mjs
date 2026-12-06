#!/usr/bin/env node
/* Capture the Approach effects as PNG frames, one frame per window.seek() call.

   Usage:
     node tools/export-clips.mjs <layers|diagram> <framesDir> [--frames=0,66,132] [--base=http://localhost:4173/]

   It drives an installed Google Chrome in headless mode over the DevTools protocol,
   using only what ships with Node 22+ (fetch, WebSocket). Nothing is installed.
   The site must be served locally first, for example:  python3 -m http.server 4173
*/
import { spawn } from 'node:child_process';
import { mkdir, writeFile, rm } from 'node:fs/promises';
import path from 'node:path';

const args = process.argv.slice(2);
const clip = args[0], outDir = args[1];
if (!['layers', 'diagram'].includes(clip) || !outDir) {
  console.error('usage: node tools/export-clips.mjs <layers|diagram> <framesDir> [--frames=a,b,c] [--base=URL]');
  process.exit(2);
}
const opt = Object.fromEntries(args.slice(2).filter((a) => a.startsWith('--')).map((a) => {
  const i = a.indexOf('=');
  return i < 0 ? [a.slice(2), '1'] : [a.slice(2, i), a.slice(i + 1)];
}));
const BASE = opt.base || 'http://localhost:4173/';
const SIZE = Number(opt.size || 1080), FPS = Number(opt.fps || 30), DUR = 8;
const PORT = Number(opt.port || 9347);
const CHROME = opt.chrome || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

await mkdir(outDir, { recursive: true });
const profile = path.join(path.resolve(outDir), '..', '.chrome-profile-' + clip);
await rm(profile, { recursive: true, force: true });

const chrome = spawn(CHROME, [
  '--headless=new', `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`,
  `--window-size=${SIZE},${SIZE}`, '--force-device-scale-factor=1', '--hide-scrollbars',
  '--no-first-run', '--no-default-browser-check', '--disable-extensions',
  '--disable-background-timer-throttling', '--disable-renderer-backgrounding', '--disable-backgrounding-occluded-windows',
  'about:blank'
], { stdio: 'ignore' });

let exitCode = 0;
try {
  let targets = null;
  for (let i = 0; i < 100 && !targets; i++) {
    try { const r = await fetch(`http://127.0.0.1:${PORT}/json/list`); if (r.ok) targets = await r.json(); } catch { /* not up yet */ }
    if (!targets) await sleep(150);
  }
  if (!targets) throw new Error('Chrome did not start');
  const page = targets.find((t) => t.type === 'page');
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = () => rej(new Error('DevTools socket failed')); });

  let id = 0;
  const pending = new Map();
  ws.onmessage = (ev) => {
    const m = JSON.parse(ev.data);
    if (!m.id || !pending.has(m.id)) return;
    const { res, rej } = pending.get(m.id);
    pending.delete(m.id);
    if (m.error) rej(new Error(m.error.message)); else res(m.result);
  };
  const send = (method, params = {}) => new Promise((res, rej) => {
    const i = ++id;
    pending.set(i, { res, rej });
    ws.send(JSON.stringify({ id: i, method, params }));
  });
  const evaluate = async (expression) => {
    const r = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
    return r.result.value;
  };

  await send('Page.enable');
  await send('Runtime.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: SIZE, height: SIZE, deviceScaleFactor: 1, mobile: false });
  await send('Page.navigate', { url: `${BASE}?render&clip=${clip}` });

  /* wait for the page, its scripts and (for the diagram) the 3D scene */
  const ready = clip === 'diagram'
    ? "document.readyState === 'complete' && typeof window.seek === 'function' && document.getElementById('stage').classList.contains('is-3d')"
    : "document.readyState === 'complete' && typeof window.seek === 'function'";
  let ok = false;
  for (let i = 0; i < 120 && !ok; i++) { ok = await evaluate(ready).catch(() => false); if (!ok) await sleep(250); }
  if (!ok) {
    if (clip === 'diagram') console.warn('warning: the 3D scene did not start; capturing the flat SVG fallback instead');
    else throw new Error('page did not become ready');
  }
  /* draw every font once before the first real frame, so frame 0 is not in a fallback face */
  await evaluate("(async () => { window.seek(4.4); await document.fonts.ready; await new Promise((r) => setTimeout(r, 700)); await document.fonts.ready; return true; })()");

  const frames = opt.frames ? opt.frames.split(',').map(Number) : Array.from({ length: FPS * DUR }, (_, i) => i);
  for (const i of frames) {
    const t = i / FPS;
    await evaluate(`(async () => { window.seek(${t}); await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))); return true; })()`);
    const shot = await send('Page.captureScreenshot', { format: 'png', clip: { x: 0, y: 0, width: SIZE, height: SIZE, scale: 1 } });
    await writeFile(path.join(outDir, `f_${String(i).padStart(4, '0')}.png`), Buffer.from(shot.data, 'base64'));
    if (i % 30 === 0) console.log(`${clip}: frame ${i}`);
  }
  console.log(`${clip}: wrote ${frames.length} frame(s) to ${outDir}`);
  await send('Browser.close').catch(() => {});
} catch (err) {
  console.error('export failed:', err.message);
  exitCode = 1;
} finally {
  chrome.kill();
  await sleep(300);
  await rm(profile, { recursive: true, force: true }).catch(() => {});
}
process.exit(exitCode);
