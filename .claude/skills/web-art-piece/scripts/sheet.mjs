// Contact sheet of screenshots, rendered by headless Chrome (no Python or PIL needed).
// usage: node sheet.mjs <out.png> <cols> <img1> <img2> ... [--w 1600] [--label]
//   - lays the images out in a grid, each cell keeping the first image's aspect ratio
//   - --label prints each file name under its cell
import { writeFileSync, mkdtempSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve, dirname, basename } from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const a = process.argv.slice(2);
const opt = (k, d) => { const i = a.indexOf(k); if (i < 0) return d; const v = a[i + 1]; a.splice(i, 2); return v; };
const flag = k => { const i = a.indexOf(k); if (i < 0) return false; a.splice(i, 1); return true; };
const W = +opt('--w', 1600), label = flag('--label');
const [out, cols, ...imgs] = a;
if (!out || !imgs.length) { console.error('usage: node sheet.mjs <out.png> <cols> <img...> [--w 1600] [--label]'); process.exit(2); }
const C = +cols || 2, gap = 8, cw = (W - gap * (C + 1)) / C;
// read the first image's size from its PNG/JPEG header via sips (macOS) or fall back to 16:10
let ratio = 10 / 16;
try {
  const o = execFileSync('sips', ['-g', 'pixelWidth', '-g', 'pixelHeight', imgs[0]], { encoding: 'utf8' });
  const w = +o.match(/pixelWidth: (\d+)/)[1], h = +o.match(/pixelHeight: (\d+)/)[1]; ratio = h / w;
} catch (e) {}
const ch = cw * ratio + (label ? 22 : 0), rows = Math.ceil(imgs.length / C), H = Math.ceil(rows * ch + gap * (rows + 1));
const cells = imgs.map(p => `<figure><img src="${pathToFileURL(resolve(p))}">${label ? `<figcaption>${basename(p)}</figcaption>` : ''}</figure>`).join('');
const html = `<!doctype html><meta charset="utf-8"><style>
html,body{margin:0;background:#111}body{display:grid;grid-template-columns:repeat(${C},${cw}px);gap:${gap}px;padding:${gap}px}
figure{margin:0}img{display:block;width:${cw}px;height:${cw * ratio}px;object-fit:cover;background:#222}
figcaption{font:12px/22px system-ui;color:#aaa;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}</style>${cells}`;
const dir = mkdtempSync(join(process.env.SHOOT_TMP || tmpdir(), 'sheet-')), page = join(dir, 'sheet.html');
writeFileSync(page, html);
const shoot = join(dirname(fileURLToPath(import.meta.url)), 'shoot.mjs');
const outAbs = resolve(out), name = basename(outAbs).replace(/\.png$/i, '');
execFileSync(process.execPath, [shoot, dirname(outAbs), String(W), String(H), '1', pathToFileURL(page).href, name, '', '600'], { stdio: 'inherit' });
