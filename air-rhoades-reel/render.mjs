#!/usr/bin/env node
// render.mjs — deterministic frame-by-frame render of index.html to MP4.
// Technique from iart-ai/motion-skills tools/showcase-to-gif.mjs (MIT): never record the
// screen; seek the paused GSAP master timeline to each frame time, screenshot, then ffmpeg.
//
//   node render.mjs [out.mp4] [--fps 30] [--vw 1920] [--vh 1080] [--from 0] [--to END] [--step 1]
//   (needs `playwright` resolvable + ffmpeg on PATH; --step N renders every Nth frame for quick checks)
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

// Resolve playwright from the cwd, this folder, or NODE_PATH (ESM import ignores NODE_PATH).
const req = createRequire(import.meta.url);
const paths = [process.cwd(), path.dirname(fileURLToPath(import.meta.url)), ...(process.env.NODE_PATH || '').split(path.delimiter).filter(Boolean)];
const { chromium } = req(req.resolve('playwright', { paths }));

const a = process.argv.slice(2);
const out = a.find(x => !x.startsWith('--') && /\.(mp4|gif)$/.test(x)) ?? 'air-rhoades-reel.mp4';
const flag = (n, d) => { const i = a.indexOf('--' + n); return i >= 0 ? Number(a[i + 1]) : d; };
const fps = flag('fps', 30), vw = flag('vw', 1920), vh = flag('vh', 1080), step = flag('step', 1);
const here = path.dirname(fileURLToPath(import.meta.url));
const tmp = mkdtempSync(path.join(tmpdir(), 'arr-'));

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: vw, height: vh }, deviceScaleFactor: 1 });
await page.goto('file://' + path.join(here, 'index.html') + '#render', { waitUntil: 'load' });
await page.waitForFunction(() => window.__master && document.fonts.status === 'loaded');
await page.evaluate(() => document.fonts.ready);
const dur = await page.evaluate(() => window.__master.duration());
const from = flag('from', 0), to = Math.min(flag('to', dur), dur);
const n = Math.floor((to - from) * fps);
console.log(`duration ${dur.toFixed(2)}s → rendering ${Math.ceil(n / step)} frames @ ${fps}fps (${vw}x${vh})`);
let k = 0;
for (let i = 0; i < n; i += step) {
  await page.evaluate(t => { window.__master.time(t, false); }, from + i / fps);   // braces: do not return the timeline (unserialisable)
  await page.screenshot({ path: path.join(tmp, `f${String(k++).padStart(5, '0')}.jpg`), type: 'jpeg', quality: 93 });
}
await browser.close();
execFileSync('ffmpeg', ['-y', '-framerate', String(fps / step), '-i', path.join(tmp, 'f%05d.jpg'),
  '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', '-movflags', '+faststart', out], { stdio: 'ignore' });
rmSync(tmp, { recursive: true, force: true });
console.log('done →', out);
