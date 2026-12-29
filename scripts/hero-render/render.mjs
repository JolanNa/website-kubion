/**
 * Renders the artwork of the homepage hero with a small path tracer
 * (tracer.html), in a headless Chrome. No dependencies beyond Chrome and sharp.
 *
 *   node scripts/hero-render/render.mjs <job|all> [--draft] [--out dir]
 *
 * Set CHROME to the browser's binary if it is not found.
 */
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { homedir, tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import sharp from 'sharp';
import { jobs } from './jobs.mjs';

/** Lets the picture run out over its first and last `width` pixels, where a shadow would end in an edge. */
async function fadeSides(png, width) {
  const { data, info } = await sharp(png).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  for (let i = 0; i < info.width * info.height; i++) {
    const x = i % info.width;
    const t = Math.min(1, Math.min(x, info.width - 1 - x) / width);
    data[i * 4 + 3] *= t * t * (3 - 2 * t);
  }
  return sharp(data, { raw: info }).png().toBuffer();
}

const here = dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const draft = args.includes('--draft');
const out = args.includes('--out') ? args[args.indexOf('--out') + 1] : resolve(here, '../../src/assets/hero');
const wanted = args.find((a, i) => !a.startsWith('--') && args[i - 1] !== '--out') ?? 'all';
mkdirSync(out, { recursive: true });

const chrome = [
  process.env.CHROME,
  join(homedir(), 'Library/Caches/ms-playwright/chromium-1243/chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing'),
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
].find((p) => p && existsSync(p));

const profile = mkdtempSync(join(tmpdir(), 'hero-render-'));
const browser = spawn(chrome, ['--headless=new', '--use-angle=metal', '--remote-debugging-port=0', `--user-data-dir=${profile}`, '--no-first-run', '--disable-gpu-watchdog', pathToFileURL(join(here, 'tracer.html')).href], { stdio: ['ignore', 'ignore', 'pipe'] });
const port = await new Promise((ok, fail) => { let log = ''; browser.stderr.on('data', (d) => { log += d; const m = log.match(/127\.0\.0\.1:(\d+)/); if (m) ok(m[1]); }); setTimeout(() => fail(new Error('Chrome did not start: ' + log)), 20000); });
let page; for (let i = 0; i < 50 && !page; i++) { page = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === 'page'); if (!page) await new Promise((r) => setTimeout(r, 100)); }
const ws = new WebSocket(page.webSocketDebuggerUrl); await new Promise((r) => (ws.onopen = r));
let id = 0; const calls = new Map(); ws.onmessage = ({ data }) => { const m = JSON.parse(data); if (m.id) { calls.get(m.id)(m); calls.delete(m.id); } };
const evaluate = async (expression) => {
  const m = await new Promise((r) => { calls.set(++id, r); ws.send(JSON.stringify({ id, method: 'Runtime.evaluate', params: { expression, awaitPromise: true, returnByValue: true } })); });
  if (m.error || m.result.exceptionDetails) throw new Error(JSON.stringify(m.error ?? m.result.exceptionDetails.exception?.description ?? m.result.exceptionDetails));
  return m.result.result.value;
};

try {
  for (let i = 0; i < 50 && !(await evaluate('typeof render === "function"')); i++) await new Promise((r) => setTimeout(r, 100));
  console.log(await evaluate('gpu()'));
  for (const [name, job] of Object.entries(jobs)) {
    if (wanted !== 'all' && !wanted.split(',').some((w) => name.startsWith(w))) continue;
    const start = Date.now();
    const scale = draft ? job.scale / 2 : job.scale;
    const params = { ...job, unit: 1 / scale, width: Math.round(job.box[2] * scale), height: Math.round(job.box[3] * scale), centre: [job.box[0] + job.box[2] / 2, job.box[1] + job.box[3] / 2], spp: draft ? 40 : job.spp };
    const png = Buffer.from(await evaluate(`render(${JSON.stringify(params)})`), 'base64');
    const picture = job.fade ? sharp(await fadeSides(png, job.fade * job.scale)) : sharp(png);
    if (draft) writeFileSync(join(out, `${name}.png`), png);
    else await (job.flat ? picture.flatten({ background: '#0a265f' }) : picture).avif({ quality: job.quality ?? 70 }).toFile(join(out, `${name}.avif`));
    console.log(name, `${params.width}x${params.height}`, `${((Date.now() - start) / 1000).toFixed(1)}s`);
  }
} finally { ws.close(); browser.kill(); await new Promise((r) => browser.on('exit', r)); rmSync(profile, { recursive: true, force: true }); }
