// node app-icons/make.js → one app icon per feeling, two styles, 1024×1024 (scale down freely: it's vector)
// dark: the feeling's shape on the panel tone · color: an ink shape on the feeling's colour (like the posters)
// shape: the stage of each family that still reads at 24 px (STAGE below, 1–6), the feeling's hand cut, 62% of the tile; tile corners 22% (squircle-ish rounded square)
const fs = require('fs'), path = require('path');
const { EMO, STAGE_K, shapePath } = require('../shape.js');
const NAMES = { fear: 'anxiety', joy: 'joy', cry: 'sadness', shame: 'shame', anger: 'anger' };
// joy: the clover · sadness: the hollow triangle · anxiety: the banana · anger: the saw · shame: the 8
const STAGE = { joy: 3, cry: 4, fear: 4, anger: 3, shame: 4 };
const INK = '#16130F', PANEL = '#24211C', S = 1024;
let n = 0;
for (const [key, e] of Object.entries(EMO)) {
  // fit the shape's real bounds into 62% of the tile, centred
  const raw = shapePath(e.n, STAGE_K[STAGE[key] - 1], 100, 0, 0, 0, 720);
  const pts = [...raw.matchAll(/(-?[\d.]+) (-?[\d.]+)/g)].map(m => [+m[1], +m[2]]);
  const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
  const w = Math.max(...xs) - Math.min(...xs), h = Math.max(...ys) - Math.min(...ys);
  const sc = S * .62 / Math.max(w, h), ox = S / 2 - (Math.min(...xs) + w / 2) * sc, oy = S / 2 - (Math.min(...ys) + h / 2) * sc;
  const d = pts.map((p, i) => (i ? 'L' : 'M') + (ox + p[0] * sc).toFixed(1) + ' ' + (oy + p[1] * sc).toFixed(1)).join('') + 'Z';
  for (const [style, bg, fg] of [['dark', PANEL, e.c], ['color', e.c, INK]]) {
    fs.writeFileSync(path.join(__dirname, `${NAMES[key]}-${style}.svg`),
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${S} ${S}" width="${S}" height="${S}"><title>WHEEP · ${NAMES[key]} · ${style}</title><rect width="${S}" height="${S}" rx="${S * .22}" fill="${bg}"/><path fill="${fg}" d="${d}"/></svg>\n`);
    n++;
  }
}
console.log(n, 'icons');
