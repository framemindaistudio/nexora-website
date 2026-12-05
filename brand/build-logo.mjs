// Nexora Creative — logo builder.
// Every export in brand/export/ is generated from the exact geometry below.
// Run:  cd brand && npm run build
//
// Units: the N monogram is 100 units tall (top y=0, baseline y=100).
//        The wordmark cap height is 100 units.
// No texture in any logo file (brand rule: grain lives on the website, never over the logo).

import { writeFile, mkdir } from 'node:fs/promises';
import sharp from 'sharp';
import pngToIco from 'png-to-ico';

const OUT = new URL('./export/', import.meta.url);
await mkdir(OUT, { recursive: true });

// ── Brand tokens (snapped from the colour-picker pass, see docs/plan.md §3.3) ──
export const C = {
  sand: '#D1C5B5', // letterforms
  coral: '#C47B61', // swoosh, X, warm aperture blades
  forest: '#758A83', // arrow
  ink: '#22232A', // background / letterforms on light
  black: '#000000', // circular avatar only
  white: '#FFFFFF',
};

// ── tiny geometry kit ──
const r = (n) => +n.toFixed(2);
const P = (x, y) => ({ x, y });
const add = (a, b) => P(a.x + b.x, a.y + b.y);
const lerp = (a, b, t) => P(a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t);
const S2 = Math.SQRT2;
// intersection of lines  x+y=s  and  x−y=d
const xd = (s, d) => P((s + d) / 2, (s - d) / 2);
const cubicAt = ([p0, p1, p2, p3], t) => {
  const a = lerp(p0, p1, t), b = lerp(p1, p2, t), c = lerp(p2, p3, t);
  const d = lerp(a, b, t), e = lerp(b, c, t);
  return lerp(d, e, t);
};
// de Casteljau split → [left, right]
const splitCubic = ([p0, p1, p2, p3], t) => {
  const a = lerp(p0, p1, t), b = lerp(p1, p2, t), c = lerp(p2, p3, t);
  const d = lerp(a, b, t), e = lerp(b, c, t), f = lerp(d, e, t);
  return [[p0, a, d, f], [f, e, c, p3]];
};
// first t in [0,1] where g(cubic(t)) crosses 0 (bisection after a coarse scan)
const solveT = (cub, g) => {
  let prev = g(cubicAt(cub, 0)), lo = 0;
  for (let i = 1; i <= 400; i++) {
    const t = i / 400, v = g(cubicAt(cub, t));
    if (Math.sign(v) !== Math.sign(prev)) {
      let a = lo, b = t;
      for (let k = 0; k < 60; k++) {
        const m = (a + b) / 2;
        if (Math.sign(g(cubicAt(cub, m))) === Math.sign(g(cubicAt(cub, a)))) a = m; else b = m;
      }
      return (a + b) / 2;
    }
    prev = v; lo = t;
  }
  throw new Error('no crossing');
};
const M = (p) => `M${r(p.x)} ${r(p.y)}`;
const L = (p) => `L${r(p.x)} ${r(p.y)}`;
const Cc = (c) => `C${r(c[1].x)} ${r(c[1].y)} ${r(c[2].x)} ${r(c[2].y)} ${r(c[3].x)} ${r(c[3].y)}`;
const poly = (pts) => pts.map((p, i) => (i ? L(p) : M(p))).join('') + 'Z';
// clip a convex polygon by half-plane  f(p) >= 0  (Sutherland–Hodgman)
const clipHalf = (pts, f) => {
  const out = [];
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length], fa = f(a), fb = f(b);
    if (fa >= 0) out.push(a);
    if ((fa >= 0) !== (fb >= 0)) out.push(lerp(a, b, fa / (fa - fb)));
  }
  return out;
};

// ═════════════════════════  MONOGRAM  ═════════════════════════
// Grid: stems 28 wide, diagonal at exactly 45°, gaps 4 (perpendicular).
const G = {
  stem: 28,
  diag: 38, // horizontal width of the 45° diagonal band (≈ 27 perpendicular)
  gap: 4,
  rStem: 142, // x of the right (arrow) stem
  shaft: 22, // arrow shaft thickness, perpendicular
  head: 50, // arrowhead leg length (right-angled head, legs vertical + horizontal)
  rise: 26, // how far the arrow tip rises above the N's top
};
const W = G.rStem + G.stem; // monogram width (170)
const g2 = G.gap * S2; // a perpendicular gap expressed along x−y / x+y

// 45° diagonal: outer edge Lo: x−y = diag, inner edge Li: x−y = 0
// Swoosh — ONE cubic Bézier is the growth line. It starts just under the
// diagonal's inner edge running at 45°, and flattens onto the baseline.
const S = P(40, 40 + g2); // on the line x−y = −gap·√2 (parallel to Li, one gap below)
const swoosh = [S, add(S, P(22, 22)), P(100, 100), P(134, 100)];
// The same curve, moved one gap up-and-right, trims the bottom of the diagonal.
const off = P(G.gap / S2, -G.gap / S2);
const trim = swoosh.map((p) => add(p, off));
const tLo = solveT(trim, (p) => p.x - p.y - G.diag);
const [trimToLo] = splitCubic(trim, tLo);
const X = trimToLo[3];
const trimBack = [X, trimToLo[2], trimToLo[1], trimToLo[0]]; // reversed, ends on Li

const nBody =
  M(P(0, 100)) + L(P(0, 0)) + L(P(G.diag, 0)) + L(X) + Cc(trimBack) +
  L(P(G.stem, G.stem)) + L(P(G.stem, 100)) + 'Z';

// Swoosh shape: the cubic on top, a straight lower edge (~48° like the source), baseline.
const swooshFoot = P(S.x + (100 - S.y) * 0.88, 100);
const swooshPath = M(S) + Cc(swoosh) + L(swooshFoot) + 'Z';

// Arrow: right-angled 45° head whose vertical leg sits on the stem's outer edge.
const T = P(W, -G.rise);
const A = P(W - G.head, -G.rise);
const B = P(W, -G.rise + G.head);
const axis = T.x + T.y; // shaft centre line  x+y = axis
const hyp = A.x - A.y; // head base (hypotenuse)  x−y = hyp
const sh = G.shaft / S2;
const capD = G.diag + g2; // shaft end is cut parallel to the diagonal, one gap away
const arrow = poly([
  xd(axis - sh, capD), xd(axis - sh, hyp), A, T, B, xd(axis + sh, hyp), xd(axis + sh, capD),
]);
// Right stem: its top is notched to sit one gap under the shaft and the head.
const sCut = axis + sh + g2; // below shaft:  x+y >= sCut
const hCut = hyp - g2; //        below head:   x−y <= hCut
const peak = xd(sCut, hCut);
const stem = poly([
  P(G.rStem, 100), P(G.rStem, sCut - G.rStem), peak, P(W, W - hCut), P(W, 100),
]);

export const MARK = { w: W, top: -G.rise, h: 100 + G.rise };
const markPaths = (c) => [
  { d: nBody, fill: c.letter },
  { d: swooshPath, fill: c.accent },
  { d: arrow + stem, fill: c.arrow },
];
// favicon-simple: no swoosh, so the diagonal runs clean to the baseline
const markSimplePaths = (c) => [
  { d: poly([P(0, 100), P(0, 0), P(G.diag, 0), P(G.rStem - G.gap, G.rStem - G.gap - G.diag), P(G.rStem - G.gap, 100), P(100, 100), P(G.stem, G.stem), P(G.stem, 100)]), fill: c.letter },
  { d: arrow + stem, fill: c.arrow },
];

// ═════════════════════════  WORDMARK  ═════════════════════════
// Cap height 100. Vertical stems 22, horizontals 18 (geometric contrast).
const ST = 22, HZ = 18;
const letters = [];
// N — single polygon, diagonal corner to corner
{
  const x = 0, w = 108, dw = 30, k = (w - dw) / 100; // diagonal edges: x = dw + k·y and x = k·y
  const yR = (w - ST - dw) / k, yL = ST / k;
  letters.push({ fill: 'letter', d: poly([P(x, 100), P(x, 0), P(x + dw, 0), P(x + w - ST, yR), P(x + w - ST, 0), P(x + w, 0), P(x + w, 100), P(x + w - dw, 100), P(x + ST, yL), P(x + ST, 100)]) });
}
// E
{
  const x = 146, w = 90;
  letters.push({ fill: 'letter', d: poly([P(x, 0), P(x + w, 0), P(x + w, HZ), P(x + ST, HZ), P(x + ST, 50 - HZ / 2), P(x + w - 12, 50 - HZ / 2), P(x + w - 12, 50 + HZ / 2), P(x + ST, 50 + HZ / 2), P(x + ST, 100 - HZ), P(x + w, 100 - HZ), P(x + w, 100), P(x, 100)]) });
}
// X — two equal rotated rectangles, trimmed to cap height. The "\" stroke is cut
// around the "/" stroke by one gap, so the X reads as two crossing strokes.
{
  const x = 260, w = 133, dw = 31; // dw = horizontal width of each stroke
  const fwd = [P(x, 100), P(x + w - dw, 0), P(x + w, 0), P(x + dw, 100)]; // "/"
  const back = [P(x, 0), P(x + dw, 0), P(x + w, 100), P(x + w - dw, 100)]; // "\"
  // "/" edges are lines  y = m(x − x0) with slope  m = −100/(w − dw)
  const m = -100 / (w - dw);
  const side = (x0) => (p) => p.y - (100 + m * (p.x - x0)); // >0 below/right of the line through (x0,100)
  const gx = 2.6 * Math.sqrt(1 + m * m) / Math.abs(m); // perpendicular gap → horizontal offset
  const upper = clipHalf(back, (p) => -side(x - gx)(p)); // left of "/" left edge
  const lower = clipHalf(back, side(x + dw + gx)); // right of "/" right edge
  letters.push({ fill: 'accent', d: poly(fwd) + poly(upper) + poly(lower) });
}
// O — aperture: a ring with 6 identical blades rotated 60° apart.
// Shared with the website's <Aperture> component via components/brand/geometry.ts.
export function aperture(cx, cy, { R = 52, ring = 16, gap = 3.4, r0 = 9 } = {}) {
  const Rb = R - ring - gap; // blade disc radius
  const ringD = `M${r(cx + R)} ${cy}A${R} ${R} 0 1 0 ${r(cx - R)} ${cy}A${R} ${R} 0 1 0 ${r(cx + R)} ${cy}Z` +
    `M${r(cx + R - ring)} ${cy}A${R - ring} ${R - ring} 0 1 1 ${r(cx - R + ring)} ${cy}A${R - ring} ${R - ring} 0 1 1 ${r(cx + R - ring)} ${cy}Z`;
  // blade i = disc(Rb) ∩ {u·n_i ≥ r0 + gap/2} ∩ {u·n_(i+1) ≤ r0 − gap/2}
  const blades = [];
  for (let i = 0; i < 6; i++) {
    const a0 = (-90 + i * 60) * Math.PI / 180, a1 = a0 + Math.PI / 3;
    const n0 = P(Math.cos(a0), Math.sin(a0)), n1 = P(Math.cos(a1), Math.sin(a1));
    const k0 = r0 + gap / 2, k1 = r0 - gap / 2;
    const det = n0.x * n1.y - n0.y * n1.x;
    const V = P((k0 * n1.y - k1 * n0.y) / det, (n0.x * k1 - n1.x * k0) / det);
    const hit = (Vp, dir) => { // smallest positive s with |V + s·dir| = Rb
      const b = Vp.x * dir.x + Vp.y * dir.y, c = Vp.x ** 2 + Vp.y ** 2 - Rb * Rb;
      const s = -b + Math.sqrt(b * b - c);
      return P(Vp.x + s * dir.x, Vp.y + s * dir.y);
    };
    let d0 = P(-n0.y, n0.x); if (d0.x * n1.x + d0.y * n1.y > 0) d0 = P(-d0.x, -d0.y);
    let d1 = P(-n1.y, n1.x); if (d1.x * n0.x + d1.y * n0.y < 0) d1 = P(-d1.x, -d1.y);
    const Q0 = hit(V, d0), Q1 = hit(V, d1);
    const o = (p) => P(cx + p.x, cy + p.y);
    const sweep = (Q0.x * Q1.y - Q0.y * Q1.x) > 0 ? 1 : 0;
    // outward direction of the blade (unit vector through its middle), used to open the aperture
    const mid = P((V.x + Q0.x + Q1.x) / 3, (V.y + Q0.y + Q1.y) / 3), ml = Math.hypot(mid.x, mid.y);
    blades.push({ i, d: M(o(V)) + L(o(Q0)) + `A${Rb} ${Rb} 0 0 ${sweep} ${r(o(Q1).x)} ${r(o(Q1).y)}` + 'Z',
      dir: [r(mid.x / ml), r(mid.y / ml)] });
  }
  return { R, Rb, ringD, blades };
}
{
  const { ringD, blades } = aperture(472.6, 50);
  letters.push({ fill: 'letter', d: ringD, rule: 'evenodd' });
  // warm half / light half, like the source (light blades on the left, clay on the right)
  letters.push({ fill: 'accent', d: blades.filter((b) => b.i < 3).map((b) => b.d).join('') });
  letters.push({ fill: 'letter', d: blades.filter((b) => b.i >= 3).map((b) => b.d).join('') });
}
// R — stem, bowl (outer radius 30, bowl height 60), straight leg
{
  const x = 557, bw = 70, bh = 60, ro = bh / 2, ri = ro - HZ;
  const bowl = M(P(x, 100)) + L(P(x, 0)) + L(P(x + bw, 0)) + `A${ro} ${ro} 0 0 1 ${x + bw} ${bh}` + L(P(x + ST, bh)) + L(P(x + ST, 100)) + 'Z' +
    M(P(x + ST, HZ)) + L(P(x + ST, bh - HZ)) + L(P(x + bw, bh - HZ)) + `A${ri} ${ri} 0 0 0 ${x + bw} ${HZ}` + 'Z';
  const leg = poly([P(x + 38, bh - 2), P(x + 64, bh - 2), P(x + 100, 100), P(x + 74, 100)]);
  letters.push({ fill: 'letter', d: bowl, rule: 'evenodd' });
  letters.push({ fill: 'letter', d: leg });
}
// A — crossbar-less Λ, as in the source
{
  const x = 671, w = 129, lw = 26, apex = x + w / 2;
  const k = (w / 2) / 100; // outer edge dx per dy
  const innerY = 100 - lw / k / 1; // where the inner edges meet
  letters.push({ fill: 'letter', d: poly([P(x, 100), P(apex, 0), P(x + w, 100), P(x + w - lw, 100), P(apex, 100 - (w / 2 - lw) / k), P(x + lw, 100)]) });
}
// round letters (the aperture O) overshoot the cap height by OV above and below
export const OV = 2;
export const WORD = { w: 800, h: 100 };
const wordPaths = (c) => letters.map((l) => ({ d: l.d, fill: c[l.fill], rule: l.rule }));

// ═════════════════════════  LOCKUPS & FILES  ═════════════════════════
const g = (paths, tx = 0, ty = 0, s = 1) =>
  `<g transform="translate(${r(tx)} ${r(ty)}) scale(${r(s * 1e4) / 1e4})">` +
  paths.map((p) => `<path d="${p.d}" fill="${p.fill}"${p.rule ? ` fill-rule="${p.rule}"` : ''}/>`).join('') +
  '</g>';
// EDGE: a small safety margin so no renderer trims anti-aliased edges (round letters, the arrow tip)
const EDGE = 2;
const svg = (w, h, body, bg, title) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${-EDGE} ${-EDGE} ${r(w + 2 * EDGE)} ${r(h + 2 * EDGE)}" width="${r(w + 2 * EDGE)}" height="${r(h + 2 * EDGE)}" role="img" aria-label="${title}"><title>${title}</title>` +
  (bg ? `<rect width="100%" height="100%" fill="${bg}"/>` : '') + body + '</svg>';

// colour schemes
const SCHEMES = {
  '': { letter: C.sand, accent: C.coral, arrow: C.forest }, // full colour, for dark backgrounds
  '-on-light': { letter: C.ink, accent: C.coral, arrow: C.forest },
  '-mono-white': { letter: C.white, accent: C.white, arrow: C.white },
  '-mono-ink': { letter: C.ink, accent: C.ink, arrow: C.ink },
};

const PAD = 0; // exported files are tight to the artwork; clear space is documented on the sheet
const builders = {
  mark: (c) => ({ w: MARK.w, h: MARK.h, body: g(markPaths(c), 0, -MARK.top) }),
  wordmark: (c) => ({ w: WORD.w, h: WORD.h + 2 * OV, body: g(wordPaths(c), 0, OV) }),
  primary: (c) => {
    const s = 2.5, gapY = 66; // mark is 2.5× the wordmark cap height, as in the source
    const mw = MARK.w * s, mh = MARK.h * s, w = Math.max(WORD.w, mw);
    return { w, h: mh + gapY + WORD.h + OV, body: g(markPaths(c), (w - mw) / 2, -MARK.top * s, s) + g(wordPaths(c), (w - WORD.w) / 2, mh + gapY) };
  },
  horizontal: (c) => {
    const s = 1.45, gapX = 70; // N height 145 vs cap 100; N baseline on the word baseline
    const mw = MARK.w * s, top = -MARK.top * s; // arrow rises above the cap line
    return { w: mw + gapX + WORD.w, h: top + 100 * s + OV, body: g(markPaths(c), 0, top, s) + g(wordPaths(c), mw + gapX, top + 100 * s - 100) };
  },
};

const files = {};
for (const [name, build] of Object.entries(builders)) {
  for (const [suffix, c] of Object.entries(SCHEMES)) {
    const { w, h, body } = build(c);
    files[`nexora-${name}${suffix}.svg`] = svg(w, h, body, null, `Nexora Creative ${name}`);
  }
}

// Avatar: pure black circle (avatar is the one place pure black is allowed), mark centred.
const AV = 1000;
const avatarSvg = (() => {
  const s = 0.56 * AV / MARK.w, mw = MARK.w * s, mh = MARK.h * s;
  // optical centre: centre the N body (not the arrow tip) a little above middle
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${AV} ${AV}" width="${AV}" height="${AV}" role="img" aria-label="Nexora Creative"><title>Nexora Creative</title>` +
    `<circle cx="500" cy="500" r="500" fill="${C.black}"/>` +
    g(markPaths(SCHEMES['']), (AV - mw) / 2, (AV - mh) / 2 + 10 - MARK.top * s, s) + '</svg>';
})();
files['nexora-avatar.svg'] = avatarSvg;

// App icons: ink rounded square, simplified mark (no swoosh) so it survives 16 px.
const iconSvg = (size, rounded, simple = true) => {
  const paths = (simple ? markSimplePaths : markPaths)(SCHEMES['']);
  const s = 0.68 * size / MARK.w, mw = MARK.w * s, mh = MARK.h * s;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}">` +
    `<rect width="${size}" height="${size}" rx="${rounded ? r(size * 0.22) : 0}" fill="${C.ink}"/>` +
    g(paths, (size - mw) / 2, (size - mh) / 2 - MARK.top * s, s) + '</svg>';
};
files['icon.svg'] = iconSvg(512, true, true);
files['icon-full.svg'] = iconSvg(512, true, false);

for (const [name, content] of Object.entries(files)) await writeFile(new URL(name, OUT), content);

// ── raster exports ──
const png = (svgText, w, h = w) => sharp(Buffer.from(svgText), { density: 300 }).resize(w, h).png().toBuffer();
await writeFile(new URL('nexora-avatar-1080.png', OUT), await png(avatarSvg, 1080));
await writeFile(new URL('apple-touch-icon.png', OUT), await png(iconSvg(180, false, true), 180)); // iOS rounds it
await writeFile(new URL('icon-192.png', OUT), await png(iconSvg(512, true, true), 192));
await writeFile(new URL('icon-512.png', OUT), await png(iconSvg(512, true, true), 512));
const icoPngs = await Promise.all([16, 32, 48].map((s) => png(iconSvg(512, true, true), s)));
await writeFile(new URL('favicon.ico', OUT), await pngToIco(icoPngs));
// small-size checks for the logo sheet (full mark vs simplified)
for (const s of [16, 32, 64]) {
  await writeFile(new URL(`check-full-${s}.png`, OUT), await png(iconSvg(512, true, false), s));
  await writeFile(new URL(`check-simple-${s}.png`, OUT), await png(iconSvg(512, true, true), s));
}

// OG default 1200×630: ink, horizontal lockup centred. No text beyond the logo (no fonts needed).
{
  const { w, h, body } = builders.horizontal(SCHEMES['']);
  const s = 860 / w;
  const og = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630">` +
    `<rect width="1200" height="630" fill="${C.ink}"/>` +
    `<g transform="translate(${r((1200 - w * s) / 2)} ${r((630 - h * s) / 2)}) scale(${r(s * 1e4) / 1e4})">${body}</g></svg>`;
  await writeFile(new URL('og-default.png', OUT), await png(og, 1200, 630));
}

// ── geometry for the website's React components (single source of truth) ──
{
  const ap = aperture(0, 0);
  const geo = {
    mark: { viewBox: [0, MARK.top, MARK.w, MARK.h], n: nBody, swoosh: swooshPath, arrow, stem,
      // origin of the arrow's 45° launch, used by the hero animation
      arrowAxis: [r(T.x), r(T.y)] },
    markSimple: { n: markSimplePaths({ letter: 'L', arrow: 'A' })[0].d },
    word: { viewBox: [0, -OV, WORD.w, WORD.h + 2 * OV], letters: letters.map((l) => ({ d: l.d, role: l.fill, ...(l.rule ? { rule: l.rule } : {}) })) },
    aperture: { R: ap.R, Rb: ap.Rb, ring: ap.ringD, blades: ap.blades.map(({ d, dir }) => ({ d, dir })) },
    colors: C,
  };
  const ts = [
    '// GENERATED by brand/build-logo.mjs — do not edit by hand. Run `npm run brand`.',
    `export const GEO = ${JSON.stringify(geo, null, 2)} as const;`,
    '',
  ].join('\n');
  await writeFile(new URL('../components/brand/geometry.ts', import.meta.url), ts);
}

console.log('Built', Object.keys(files).length, 'SVGs + PNG/ICO into brand/export/');
