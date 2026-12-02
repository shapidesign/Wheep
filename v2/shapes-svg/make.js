// node shapes-svg/make.js → 6 stages per feeling (k = 0 … 1 in 5 steps), hand cut as in shape.js, viewBox fitted to the shape
const fs = require('fs'), path = require('path');
const { EMO, STAGE_K, shapePath } = require('../shape.js');
const NAMES = { fear: 'anxiety', joy: 'joy', cry: 'sadness', shame: 'shame', anger: 'anger' };
let n = 0;
for (const [key, e] of Object.entries(EMO)) for (let i = 0; i < 6; i++) {
  const k = STAGE_K[i], d = shapePath(e.n, k, 100, 0, 0, 0, 720);
  const pts = [...d.matchAll(/(-?[\d.]+) (-?[\d.]+)/g)].map(m => [+m[1], +m[2]]);
  const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]), pad = 4;
  const x0 = Math.floor(Math.min(...xs)) - pad, y0 = Math.floor(Math.min(...ys)) - pad;
  const w = Math.ceil(Math.max(...xs)) + pad - x0, h = Math.ceil(Math.max(...ys)) + pad - y0;
  fs.writeFileSync(path.join(__dirname, `${NAMES[key]}-${i + 1}.svg`),
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x0} ${y0} ${w} ${h}" width="${w}" height="${h}"><title>${NAMES[key]} · n ${e.n} · k ${k}</title><path fill="${e.c}" d="${d}"/></svg>\n`);
  n++;
}
console.log(n, 'shapes');
