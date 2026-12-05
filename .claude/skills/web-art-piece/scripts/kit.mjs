// Instagram kit: render a set of 1080×1350 stills (and optionally 1080×1920) of a piece, in parallel.
// usage: node kit.mjs <outdir> <base-url> <variants.json> [--story] [--jobs 3]
//   variants.json: [{ "name": "redsea-day", "q": "region=redsea", "js": "<optional JS run before the shot>", "wait": 6000 }, ...]
//   - every URL gets &clean&frame=4x5 (or 9x16 with --story) added, so no UI is in frame
//   - shots are taken at half size with dpr 2, so you get exactly 1080×1350 (or 1080×1920)
//   - each PNG is also saved as a quality-92 JPEG (macOS sips), ready to post
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawn, execFileSync } from 'node:child_process';

const a = process.argv.slice(2);
const flag = k => { const i = a.indexOf(k); if (i < 0) return false; a.splice(i, 1); return true; };
const opt = (k, d) => { const i = a.indexOf(k); if (i < 0) return d; const v = a[i + 1]; a.splice(i, 2); return v; };
const story = flag('--story'), jobs = +opt('--jobs', 3);
const [outdir, base, file] = a;
if (!file) { console.error('usage: node kit.mjs <outdir> <base-url> <variants.json> [--story] [--jobs 3]'); process.exit(2); }
const V = JSON.parse(readFileSync(file, 'utf8'));
const shoot = join(dirname(fileURLToPath(import.meta.url)), 'shoot.mjs');
const [w, h, fr] = story ? [540, 960, '9x16'] : [540, 675, '4x5'];
const run = v => new Promise(res => {
  const url = `${base}${base.includes('?') ? '&' : '?'}${v.q ? v.q + '&' : ''}clean&frame=${fr}`;
  const p = spawn(process.execPath, [shoot, outdir, String(w), String(h), '2', url, v.name, v.js || '', String(v.wait || 6000)], { stdio: ['ignore', 'pipe', 'pipe'] });
  let log = ''; p.stdout.on('data', d => log += d); p.stderr.on('data', d => log += d);
  p.on('exit', code => {
    const png = join(outdir, v.name + '.png');
    try { execFileSync('sips', ['-s', 'format', 'jpeg', '-s', 'formatOptions', '92', png, '--out', png.replace(/\.png$/, '.jpg')], { stdio: 'ignore' }); } catch (e) {}
    console.log(`${code ? '✗' : '✓'} ${v.name}${log.trim() ? '\n  ' + log.trim().split('\n').join('\n  ') : ''}`); res(code);
  });
});
const queue = [...V]; let fails = 0;
await Promise.all(Array.from({ length: Math.min(jobs, V.length) }, async () => { while (queue.length) fails += (await run(queue.shift())) ? 1 : 0; }));
process.exit(fails ? 1 : 0);
