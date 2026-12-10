/* WHEEP v2 · every feeling has its own shape family, in six stages.
   n = the feeling's id (EMO[x].n): 3 sadness (triangle), 4 joy (square), 5 anxiety (trapezoid), 6 anger (hexagon), 7 shame (circle).
   k = quality, 0 = the plain base shape (soft, shown) … 1 = its extreme (sharp or choked, held in).
   The six stages sit at k = 0, .2, .4, .6, .8, 1 (STAGE_K); between them the outline blends point by point.
   After the hand sketches of 2 Dec 2026:
   sadness  triangle  → hollow triangle → three-armed star
   joy      square    → clover → four-point star
   anxiety  trapezoid → bent trapezoid → banana → cashew (9 Dec critique: the end form is a bean, not an M)
   anger    hexagon   → saw → pinwheel sun
   shame    circle    → peanut → 8 → squashed 8 */

// five feelings, five colours (the hexes of the earlier seven; aqua and violet are gone)
const EMO = {
  joy:   { n: 4, he: 'שמחה', en: 'joy',     c: '#FFC02E' },
  cry:   { n: 3, he: 'עצב',  en: 'sadness', c: '#4F9BFF' },   // key stays 'cry': sadness, measured by crying
  shame: { n: 7, he: 'בושה', en: 'shame',   c: '#5CC95A' },
  anger: { n: 6, he: 'כעס',  en: 'anger',   c: '#FF5A36' },
  fear:  { n: 5, he: 'חרדה', en: 'anxiety', c: '#FF8AC2' },   // key stays 'fear': anxiety
};
const STAGE_K = [0, .2, .4, .6, .8, 1];

const TAU = 2 * Math.PI, lerp = (a, b, t) => a + (b - a) * t;
const wrap = a => a - TAU * Math.round(a / TAU);              // → −π … π

/* Radius builders. Angles run clockwise from the top (0 = up). */
// convex polygon from its edges [normal angle, distance]; e = corner sharpness (4 round … 40+ crisp)
const poly = (edges, e) => a => { let s = 0; for (const [f, h] of edges) { const c = Math.cos(a - f); if (c > 0) s += Math.pow(c / h, e); } return Math.pow(s, -1 / e); };
const ngon = (N, e, off = 0) => poly(Array.from({ length: N }, (_, i) => [off + (i + .5) * TAU / N, Math.cos(Math.PI / N)]), e);
// star with N tips (tip at the top): inner radius ri, exponent p, wave w = [round tip/sharp valley, round both, sharp both]
const star = (N, ri, p, w) => a => {
  const f = (((a * N / TAU) % 1) + 1) % 1, d = Math.min(f, 1 - f);
  const g = w[0] * Math.cos(Math.PI * d) + w[1] * (.5 + .5 * Math.cos(TAU * d)) + w[2] * (1 - 2 * d);
  return ri + (1 - ri) * Math.pow(Math.max(g, 0), p);
};
const mix = (f, g, t) => a => lerp(f(a), g(a), t);
const trap = (ht, hb, hr, s, e) => poly([[0, ht], [Math.PI, hb], [Math.PI / 2 - s, hr], [s - Math.PI / 2, hr]], e);
const eight = e => a => Math.sqrt(1 - (1 - e * e) * Math.sin(a) ** 2);   // 1 circle … 0 two touching circles
// radius → point; tw twists the far points round (the pinwheel's bent blades), sx/sy squash
const pol = (rf, tw = 0, sx = 1, sy = 1) => a => { const r = rf(a), b = a + tw * r; return [sx * r * Math.sin(b), -sy * r * Math.cos(b)]; };

// straight-edged star: N tips (tip at the top), valleys at radius ri
const spike = (N, ri) => a => {
  const B = Math.PI / N, f = (((a * N / TAU) % 1) + 1) % 1, th = Math.min(f, 1 - f) * TAU / N;
  return ri * Math.sin(B) / (ri * Math.sin(B) * Math.cos(th) + (1 - ri * Math.cos(B)) * Math.sin(th));
};
// any outline drawn as corners [x, y] (y down) that can be seen whole from its centre
const outline = pts => a => {
  const dx = Math.sin(a), dy = -Math.cos(a); let r = 9;
  pts.forEach((P, i) => {
    const Q = pts[(i + 1) % pts.length], ex = Q[0] - P[0], ey = Q[1] - P[1], den = dx * ey - dy * ex;
    if (!den) return;
    const t = (P[0] * ey - P[1] * ex) / den, u = (P[0] * dy - P[1] * dx) / den;
    if (t > 0 && u >= -1e-9 && u <= 1 + 1e-9 && t < r) r = t;
  });
  return r;
};

const R = [1, 0, 0], U = [0, 1, 0], T = [0, 0, 1];
const tr = e => trap(.5, .5, .72, .4, e);
const STAGES = {
  3: [ngon(3, 3.4), ngon(3, 8), ngon(3, 60), spike(3, .36), spike(3, .24), spike(3, .13)].map(f => pol(f)),
  4: [ngon(4, 12, Math.PI / 4), mix(ngon(4, 5, Math.PI / 4), star(4, .42, .55, R), .5), star(4, .42, .55, R),
      star(4, .26, 2.2, U), spike(4, .26), spike(4, .12)].map(f => pol(f)),
  5: [tr(9), tr(60)].map(f => pol(f)),   // stages 3–6 come from anx() below
  6: [pol(ngon(6, 60)), pol(spike(6, .74), .12), pol(spike(6, .62), .35), pol(spike(6, .52), .6),
      pol(spike(6, .44), .85), pol(spike(6, .36), 1.15)],
  7: [pol(eight(1)), pol(eight(.78)), pol(eight(.5)), pol(eight(.32)), pol(eight(.18)), pol(eight(.3), 0, 1.5, .72)],
};
// every stage fills the same radius
for (const S of Object.values(STAGES)) S.forEach((f, i) => {
  let m = 0; for (let j = 0; j < 360; j++) { const p = f(j / 360 * TAU); m = Math.max(m, Math.hypot(p[0], p[1])); }
  S[i] = a => { const p = f(a); return [p[0] / m, p[1] / m]; };
});

// anxiety curls into itself. Each stage is a flat outline (radius round the centre) bent round a centre below it with
// curvature κ, so it arches over (∩) and curls downward. A trapezoid bent is an arch; a lens
// bent is a banana; a blank with fat, uneven ends bent far is a cashew. Between stages the flat radius and κ blend
// (not the bent points), so the curl grows smoothly. Bent shapes are re-centred on their box and scaled to unit radius.
const table = f => { const N = 720, T = Array.from({ length: N + 1 }, (_, i) => f(i / N * TAU));   // sampled once: outline() is slow
  return a => { const x = (((a / TAU) % 1) + 1) % 1 * N, i = Math.floor(x); return lerp(T[i], T[i + 1], x - i); }; };
// flat blank 2 long: half-thickness h·(1−|x|^q)^p·(1 + s·x); p ≈ 1 pointed ends, p < .5 fat round ends, s > 0 right end fatter
const blank = (h, p, q, s) => { const top = [], bot = [];
  for (let i = 0; i <= 120; i++) { const x = -Math.cos(i / 120 * Math.PI),   // denser at the ends
    t = h * Math.pow(Math.max(0, 1 - Math.abs(x) ** q), p) * (1 + s * x); top.push([x, -t]); bot.unshift([x, t]); }
  return table(outline([...top, ...bot.slice(1, -1)])); };
const ANX = [   // [flat outline, κ, tilt (radians, − = anticlockwise)] at k = .2, .4, .6, .8, 1
  [tr(60), 0, 0],
  [blank(.3, .22, 4, 0), .9, 0],                          // the trapezoid softens into a bar and starts to bend
  [blank(.21, .45, 2, 0), 1.5, 0],                        // banana, round ends
  [blank(.24, .55, 2, .2), 2, -.25],                      // thick crescent
  [blank(.27, .4, 2.4, .38), 2.35, -.6],                  // cashew: one fat end on top, a small hook below, curled round
];
function anxRaw(k, a) {
  const x = (k - .2) / .2, i = Math.min(3, Math.floor(x)), t = x - i, [f, c, u] = ANX[i], [g, d, v] = ANX[i + 1];
  const r = lerp(f(a), g(a), t), K = lerp(c, d, t), w = lerp(u, v, t), px = r * Math.sin(a), py = -r * Math.cos(a);
  if (K < 1e-6) return [px, py];
  const th = K * px, rho = 1 / K - py, bx = rho * Math.sin(th), by = 1 / K - rho * Math.cos(th);   // centre below: it arches down
  return [bx * Math.cos(w) - by * Math.sin(w), bx * Math.sin(w) + by * Math.cos(w)];
}
const _anxFit = {};
function anx(k, a) {   // k = .2 … 1
  const key = k.toFixed(3), F = _anxFit[key] || (_anxFit[key] = (() => {
    const P = Array.from({ length: 360 }, (_, j) => anxRaw(k, j / 360 * TAU)), xs = P.map(p => p[0]), ys = P.map(p => p[1]);
    const cx = (Math.min(...xs) + Math.max(...xs)) / 2, cy = (Math.min(...ys) + Math.max(...ys)) / 2;
    return [cx, cy, Math.max(...P.map(p => Math.hypot(p[0] - cx, p[1] - cy)))];
  })());
  const p = anxRaw(k, a); return [(p[0] - F[0]) / F[2], (p[1] - F[1]) / F[2]];
}
STAGES[5].push(...STAGE_K.slice(2).map(k => a => anx(k, a)));

// point on the unit shape of feeling n at quality k
function unit(n, k, a) {
  if (n === 5 && k > .2) return anx(Math.min(1, k), a);
  const S = STAGES[n] || STAGES[4], x = Math.min(1, Math.max(0, k)) * 5, i = Math.min(4, Math.floor(x)), t = x - i;
  const A = S[i](a); if (!t) return A;
  const B = S[i + 1](a); return [lerp(A[0], B[0], t), lerp(A[1], B[1], t)];
}

/* Hand-cut (after Matisse's cut-outs): every feeling has its own cut, the same everywhere it appears.
   Scissors don't repeat themselves: the arms are not equal (each a little longer or shorter, a little early or late
   round the centre), the edge wanders, and the whole is a bit lopsided and squashed.
   The family and k decide the shape; the cut only makes it look made by hand.
   SHAPE_HAND: 0 = the exact geometric drawing, 1 = fully naive; .5 (default). */
var SHAPE_HAND = .5;
const _cuts = {};
function cutOf(n) {
  if (_cuts[n]) return _cuts[n];
  const h = j => { const x = Math.sin(n * 91.7 + j * 47.3) * 43758.5453; return x - Math.floor(x); };
  // radial waves (harmonics 1, 2, 3, 5: uneven arms, a wandering edge) and angle waves (arms early or late)
  const c = { rad: [1, 2, 3, 4, 5].map((m, i) => [m, [.14, .1, .04, .06, .05][i] * (.6 + .4 * h(80 + i)), h(70 + i) * 6.3]),
              ang: [1, 2, 3].map((m, i) => [m, [.16, .12, .08][i] * (.6 + .4 * h(60 + i)), h(50 + i) * 6.3]), sx: 1 + (h(90) - .5) * .2 };
  c.sy = 1 / c.sx;
  return (_cuts[n] = c);
}
function handPoint(n, k, a) {
  const A = SHAPE_HAND;
  if (!A) return unit(n, k, a);
  const c = cutOf(n); let w = 0, f = 1;
  for (const [m, amp, ph] of c.ang) w += amp * Math.sin(m * a + ph);
  const p = unit(n, k, a + A * w);
  // anxiety's bent stages are drawn by a parameter, not by angle: wobble by the point's real direction, or the bend grows a bump
  const b = n === 5 && k > .2 ? a + wrap(Math.atan2(p[0], -p[1]) - a) * Math.min(1, (k - .2) / .2) : a;   // eased in over k .2 → .4: stages 1–2 unchanged
  for (const [m, amp, ph] of c.rad) f += A * amp * Math.sin(m * b + ph);
  return [p[0] * f * lerp(1, c.sx, A), p[1] * f * lerp(1, c.sy, A)];
}

/* SVG path centred on (cx,cy), outer radius r, rotation rot (radians).
   n may be fractional for transitions only (the logo melting between feelings): the two neighbours blend.
   flow (optional): { a, p } makes the outline soft and alive: a slow, low wave along the edge. */
// ponytail: 360 sampled points, plenty for print-size SVG; raise steps for huge posters
function shapePath(n, k, r = 50, cx = 0, cy = 0, rot = 0, steps = 360, flow = null) {
  const n0 = Math.floor(n), f = n - n0, cs = Math.cos(rot), sn = Math.sin(rot);
  let d = '';
  for (let i = 0; i < steps; i++) {
    const a = (i / steps) * TAU;
    let p = handPoint(n0, k, a);
    if (f) { const q = handPoint(n0 + 1, k, a); p = [lerp(p[0], q[0], f), lerp(p[1], q[1], f)]; }
    let s = r;
    if (flow) s *= 1 + flow.a * (.6 * Math.sin(2 * a + flow.p) + .4 * Math.sin(3 * a - 1.3 * flow.p));
    const lx = p[0] * s, ly = p[1] * s;
    d += (i ? 'L' : 'M') + (cx + lx * cs - ly * sn).toFixed(2) + ' ' + (cy + lx * sn + ly * cs).toFixed(2);
  }
  return d + 'Z';
}

if (typeof module !== 'undefined') module.exports = { EMO, STAGE_K, STAGES, shapePath, cutOf };
