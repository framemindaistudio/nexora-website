// Verifies no artwork crosses the viewBox on any side, for every exported SVG.
import { readdir, readFile } from 'node:fs/promises';
import sharp from 'sharp';
const PAD = 20, PX = 4; // padding in units, pixels per unit
let bad = 0;
for (const f of (await readdir('export')).filter((f) => f.endsWith('.svg'))) {
  let s = await readFile('export/' + f, 'utf8');
  const [x, y, w, h] = s.match(/viewBox="([^"]+)"/)[1].split(' ').map(Number);
  // drop full-bleed backgrounds (rect/circle at the root) so we measure the artwork itself
  s = s.replace(/<rect width="(100%|\d+)" height="(100%|\d+)"[^>]*\/>/, '').replace(/<circle cx="500" cy="500" r="500"[^>]*\/>/, '');
  s = s.replace(/viewBox="[^"]+" width="[^"]+" height="[^"]+"/,
    `viewBox="${x - PAD} ${y - PAD} ${w + 2 * PAD} ${h + 2 * PAD}" width="${(w + 2 * PAD) * PX}" height="${(h + 2 * PAD) * PX}"`);
  const { data, info } = await sharp(Buffer.from(s), { density: 72 }).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  let x0 = 1e9, y0 = 1e9, x1 = -1, y1 = -1;
  for (let j = 0; j < info.height; j++) for (let i = 0; i < info.width; i++)
    if (data[(j * info.width + i) * 4 + 3] > 8) { x0 = Math.min(x0, i); x1 = Math.max(x1, i); y0 = Math.min(y0, j); y1 = Math.max(y1, j); }
  const u = (p) => p / PX - PAD; // pixel → units relative to the viewBox origin
  const over = { left: -u(x0), top: -u(y0), right: u(x1 + 1) - w, bottom: u(y1 + 1) - h };
  const clipped = Object.entries(over).filter(([, v]) => v > 0.3);
  if (clipped.length) bad++;
  console.log((clipped.length ? 'CLIPPED ' : 'ok      ') + f.padEnd(34),
    Object.entries(over).map(([k, v]) => `${k} ${v > 0 ? '+' : ''}${v.toFixed(1)}`).join('  '));
}
console.log(bad ? `\n${bad} file(s) clipped` : '\nAll files: artwork inside the frame on every side');
