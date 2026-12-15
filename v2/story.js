/* WHEEP · the wrapped story (web) · 9:16 edit (critique 09-12, point 4): 1080×1920, one ink ground for every poster, the shape always in its feeling's colour, type always in the one foreground colour.
   One day as fifteen stories, like a Wrapped: one idea per poster, and the
   big ones told as tease → reveal → punch (after Spotify Wrapped 2026):
   0 intro   1 the words you said   2 guess: which feeling led your day?   3 the minutes of that feeling: shown and held in
   4 the day in three chapters   5–6 the moment: the most pressured stretch (tease, then its MPL)   7 your daily portrait
   8–10 your type (the question; the name and your two shapes; how much stayed in)   11–12 your friends (who; the one to call)
   13 tomorrow: one thing   14 the share card (also the picture the share button sends).
   One tight grid (6 columns), type sized to fill its measure, one shape layer per poster (shapes have no bands),
   Secolo mixed letter by letter, Greta breathing letter by letter. Timeline in story-core.js; words in copy.js.
   Five feelings, each with its own shape family (shape.js). A shape's stage k is the data: 0 = the plain shape, the feeling
   was shown; 1 = its extreme, the feeling was held in. Every stretch of the day has its own k (gen.js), and the MPL follows it.
   Needs shape.js, motion.js, days.js (palette, SECOLO), copy.js, story-core.js; gen.js for the friends. */

const SW = 1080, SH = 1920, SNS = 'http://www.w3.org/2000/svg';
// the wheep wordmark, outlined (Greta Serif), copied from ביקורת-09-12/לוגו/wheep-wordmark.svg; baseline at y 0, viewBox -5 -703 3039 910
// the W badge, the user's drawing (Figma wheep-shapes, node 137-31), copied from ביקורת-09-12/1-סיכה-ניטרלית-ו-e-badge/w-badge.svg
const W_BADGE = { w: 637.322, h: 487.591, d: 'M97.5641 459.674C49.6783 435.524 1.79247 69.9777 0.00549128 9.58593C-0.151802 4.27011 3.0812 -0.996713 8.27167 0.161638C50.4214 9.56816 107.087 266.774 155.891 292.622C210.94 321.778 319.222 17.1602 407.088 208.597C445.195 291.622 478.912 311.783 501.466 309.782C524.019 307.781 549.415 259.86 580.466 165.782C623.372 35.7819 600.466 29.7819 624.966 29.7819C649.466 29.7819 641.953 266.782 561.85 427.664C476.56 598.964 407.771 350.724 333.984 329.634C252.98 306.48 203.388 513.043 97.5641 459.674Z' };
const WORDMARK_D = 'M53 -384 -5 -409V-459H281V-410L216 -384L289 -123H295L392 -459H501L600 -123H605L687 -373L627 -409V-459H850V-410L792 -381L641 0H504L417 -264H412L329 0H192ZM854.0 -49 920.0 -75V-605H845.0V-657L1007.0 -703H1072.0V-77L1130.0 -50V0H854.0ZM1165.0 -49 1229.0 -76V-249Q1229.0 -310 1203.5 -337.0Q1178.0 -364 1131.0 -364Q1112.0 -364 1089.5 -360.0Q1067.0 -356 1040.0 -348L1045.0 -380Q1094.0 -425 1141.5 -446.5Q1189.0 -468 1243.0 -468Q1305.0 -468 1343.5 -426.5Q1382.0 -385 1382.0 -297V-75L1441.0 -50V0H1165.0ZM1466.0 -217Q1466.0 -295 1502.0 -352.0Q1538.0 -409 1597.0 -438.5Q1656.0 -468 1724.0 -468Q1827.0 -468 1887.0 -404.5Q1947.0 -341 1947.0 -223H1574.0V-276L1783.0 -289Q1782.0 -343 1764.0 -371.5Q1746.0 -400 1712.0 -400Q1682.0 -400 1663.5 -379.5Q1645.0 -359 1637.0 -324.5Q1629.0 -290 1629.0 -247Q1629.0 -198 1647.0 -161.5Q1665.0 -125 1698.5 -105.0Q1732.0 -85 1779.0 -85Q1812.0 -85 1848.5 -92.5Q1885.0 -100 1917.0 -114L1935.0 -90Q1904.0 -51 1837.5 -21.5Q1771.0 8 1704.0 8Q1595.0 8 1530.5 -49.5Q1466.0 -107 1466.0 -217ZM1987.0 -217Q1987.0 -295 2023.0 -352.0Q2059.0 -409 2118.0 -438.5Q2177.0 -468 2245.0 -468Q2348.0 -468 2408.0 -404.5Q2468.0 -341 2468.0 -223H2095.0V-276L2304.0 -289Q2303.0 -343 2285.0 -371.5Q2267.0 -400 2233.0 -400Q2203.0 -400 2184.5 -379.5Q2166.0 -359 2158.0 -324.5Q2150.0 -290 2150.0 -247Q2150.0 -198 2168.0 -161.5Q2186.0 -125 2219.5 -105.0Q2253.0 -85 2300.0 -85Q2333.0 -85 2369.5 -92.5Q2406.0 -100 2438.0 -114L2456.0 -90Q2425.0 -51 2358.5 -21.5Q2292.0 8 2225.0 8Q2116.0 8 2051.5 -49.5Q1987.0 -107 1987.0 -217ZM2482.0 158 2553.0 129V-371H2478.0V-423L2640.0 -468H2680.0L2705.0 -392V-69Q2712.0 -68 2719.5 -67.5Q2727.0 -67 2734.0 -67Q2801.0 -67 2835.0 -110.0Q2869.0 -153 2869.0 -231Q2869.0 -307 2832.0 -344.0Q2795.0 -381 2738.0 -381Q2723.0 -381 2708.5 -378.5Q2694.0 -376 2679.0 -371V-406Q2711.0 -435 2754.5 -451.5Q2798.0 -468 2839.0 -468Q2930.0 -468 2982.0 -413.0Q3034.0 -358 3034.0 -247Q3034.0 -168 2994.0 -110.0Q2954.0 -52 2890.5 -22.0Q2827.0 8 2756.0 8Q2737.0 8 2705.0 6V129L2768.0 157V207H2482.0Z';
const LAYOUT = {};   // kept for old callers
// the five feelings a guess can offer
const GUESS_KEYS = Object.keys(EMO);

// four types on two axes: what you did with the feeling when you were with people (first letter) and when you were alone (second):
// s = you showed it, h = you held it in
const WHEEP_TYPES = {
  ss: { name: 'ספר פתוח', line: 'הצלחת להתבטא ליד אנשים, וגם לבד.' },
  sh: { name: 'צריך קהל', line: 'ליד אנשים הצלחת להתבטא. כשנשארת לבד, לא.' },
  hs: { name: 'מים שקטים', line: 'ליד אנשים לא הצלחת להתבטא. לבד, כן.' },
  hh: { name: 'סיר לחץ', line: 'לא הצלחת להתבטא ליד אנשים, וגם לא לבד.' },
};
// paper grain: one 256×256 tile of grey noise, made once per page and shared by every story
let GRAIN_URL = null;
function grainTile() {
  if (GRAIN_URL) return GRAIN_URL;
  const N = 512, c = document.createElement('canvas'); c.width = c.height = N;
  const x = c.getContext('2d');
  // soft mottling: a coarse random grid drawn up with smoothing, tiled 3×3 so the edges meet
  const m = document.createElement('canvas'); m.width = m.height = 24;
  const mx = m.getContext('2d'), mi = mx.createImageData(24, 24);
  for (let i = 0; i < mi.data.length; i += 4) { const v = 128 + (Math.random() - .5) * 46; mi.data[i] = mi.data[i + 1] = mi.data[i + 2] = v; mi.data[i + 3] = 255; }
  mx.putImageData(mi, 0, 0);
  x.imageSmoothingEnabled = true;
  for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) x.drawImage(m, dx * N, dy * N, N, N);
  // fine grain on top
  const im = x.getImageData(0, 0, N, N);
  for (let i = 0; i < im.data.length; i += 4) { const g = (Math.random() - .5) * 70; im.data[i] += g; im.data[i + 1] += g; im.data[i + 2] += g; }
  x.putImageData(im, 0, 0);
  // fibres: short soft strokes, light and dark
  for (let f = 0; f < 140; f++) {
    const px = Math.random() * N, py = Math.random() * N, a = Math.random() * Math.PI, l = 6 + Math.random() * 22;
    x.strokeStyle = Math.random() < .5 ? 'rgba(255,255,255,.35)' : 'rgba(0,0,0,.3)'; x.lineWidth = .6 + Math.random() * .8;
    x.beginPath(); x.moveTo(px, py); x.quadraticCurveTo(px + Math.cos(a) * l * .5 + (Math.random() - .5) * 6, py + Math.sin(a) * l * .5 + (Math.random() - .5) * 6, px + Math.cos(a) * l, py + Math.sin(a) * l); x.stroke();
  }
  return (GRAIN_URL = c.toDataURL('image/png'));
}
const typeKey = d => (d.kOut >= .5 ? 'h' : 's') + (d.kIn >= .5 ? 'h' : 's');
// how much of the day's leading feeling was held in, 0–1 (minutes weighted)
const heldOf = d => { let m = 0, hd = 0; d.segs.forEach(s => { if (s.emo === d.emo) { m += s.to - s.from; hd += (s.to - s.from) * (s.k ?? .5); } }); return m ? hd / m : .5; };

// 14-12, the safety net: ?calm=1 holds all type still from the start; otherwise a device that can't keep up (a few seconds of
// slow frames) gets still type by itself. The shapes and the story go on either way. Renders (WHEEP_RENDER) never calm down.
if (typeof location !== 'undefined' && /[?&]calm=1/.test(location.search)) globalThis.WHEEP_CALM = true;
function createStory(svg, day) {
  const e = EMO[day.emo], n = e.n, P = palette(e.c), U = { ...COPY_DEFAULT.ui, ...COPY.ui };
  if (COPY.motion) Object.assign(S_GRETA, COPY.motion);
  const W = SW, H = SH, M = 56, G = 16, COL = (W - 2 * M - 5 * G) / 6, MEAS = W - 2 * M;
  const X = c => W - M - c * (COL + G);
  const TOP = M + 52, BOT = H - M - 96, NSC = SCENES.length - 1;
  const B = 0;   // 15-12: nothing runs past the frame (the pages around it are the same ink)
  const CUT = .4, IN = .65, STAG = .05, INK = '#16130F';
  // ponytail: one ground for the whole story, ink (chosen 09-12 over white); every old `ground` argument is ignored.
  // Colour lives only in the shapes and data; type is always white.
  const BG = INK, FG = '#FFFFFF', PANEL = '#24211C';
  const dim = (c, t = .55) => mixHex(c, BG, t);   // a feeling colour pushed back toward the ground (secondary data)
  const GRAIN_SCALE = .25;   // the paper tile at a quarter size: it stays a fine grain on a 50" screen
  const FPS = 15;   // a little under full motion, like Vox explainers: the eases stay smooth, the frames step
  const TRACK = -.02;   // Secolo tracking, in em
  const ease = x => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 4);
  const outQ5 = x => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 5);
  const osc = (t, a, b, per, ph = 0) => a + (b - a) * (.5 - .5 * Math.cos(2 * Math.PI * t / per + ph));
  const ck = k => Math.max(0, Math.min(1, k));
  const mixHex = (a, b, t) => '#' + [1, 3, 5].map(i => Math.round(parseInt(a.substr(i, 2), 16) + (parseInt(b.substr(i, 2), 16) - parseInt(a.substr(i, 2), 16)) * t).toString(16).padStart(2, '0')).join('');
  const hh = x => String(Math.floor(x)).padStart(2, '0') + ':' + String(Math.round(x % 1 * 60)).padStart(2, '0');
  const fmt = v => Math.round(v).toLocaleString('he-IL');
  const feel = k => (COPY.feelings || {})[k] || EMO[k].he;
  const FEM = { joy: 1, shame: 1, fear: 1 };   // שמחה, בושה, חרדה are feminine: the verbs agree (נשארה)
  const el = (tag, a = {}, txt) => { const x = document.createElementNS(SNS, tag); for (const k in a) x.setAttribute(k, a[k]); if (txt != null) x.textContent = txt; return x; };

  // ——— what the day says (all from the same seed, so a rescan gives the same story) ———
  const h = j => sHash(day.seed || 1, j);
  // a stretch is led by a feeling, not filled by it: the sensor reads the feeling in 12–22% of the stretch's minutes,
  // so a day led by anger comes to an hour or two of anger, not ten
  const mins = Math.round(day.segs.reduce((a, s) => a + (s.emo === day.emo ? s.to - s.from : 0), 0) * 60 * (.12 + h(12) * .1));
  const dayK = heldOf(day), heldMin = Math.round(mins * dayK), heldPct = Math.round(dayK * 100);
  const stg = k => Math.round(ck(k) * 5) / 5;   // the nearest of the six drawn stages: data marks sit on a stage, so the family reads
  // a shape that arrives as its plain form and travels along its family to stage k, then keeps a small sway around it
  const toK = k => (v, TT) => sLerp(0, k, sFlow((v - .35) / 1.2)) + .04 * Math.sin(TT * 1.3 + k * 9);
  const words = day.words ?? Math.round((day.emo === 'shame' ? 1200 : 2600) + h(11) * 5200);
  const perHour = Array.from({ length: 17 }, (_, i) => .25 + h(20 + i) + (i > 4 && i < 8 ? .6 : 0));   // 07–23; lunch is louder
  const sumH = perHour.reduce((a, b) => a + b, 0), wordsAt = perHour.map(v => v / sumH * words), peak = wordsAt.indexOf(Math.max(...wordsAt));
  const overlap = (s, a, b) => Math.max(0, Math.min(s.to, b) - Math.max(s.from, a));
  // a chapter of the day: the feeling that held most of it, and how much of that feeling was held in
  const chapter = (a, b) => {
    const t = {}; day.segs.forEach(s => t[s.emo] = (t[s.emo] || 0) + overlap(s, a, b));
    const emo = Object.entries(t).sort((x, y) => y[1] - x[1])[0][0];
    return { emo, k: day.segs.reduce((q, s) => q + (s.emo === emo ? overlap(s, a, b) * (s.k ?? .5) : 0), 0) / t[emo] };
  };
  // the three chapters, each with a different feeling (the day should not read as one feeling three times): the leading
  // feeling goes to the chapter where it held the biggest share; every other chapter gets the feeling that held the most of it
  // among those not taken yet (one that was there, if any was)
  const chapters = parts => {
    const time = (e, a, b) => day.segs.reduce((q, s) => q + (s.emo === e ? overlap(s, a, b) : 0), 0);
    const kOf = (e, a, b) => { const t = time(e, a, b); return t ? day.segs.reduce((q, s) => q + (s.emo === e ? overlap(s, a, b) * (s.k ?? .5) : 0), 0) / t : .5; };
    const out = [], used = new Set([day.emo]);
    const lead = parts.reduce((bi, p, i) => time(day.emo, p[1], p[2]) / (p[2] - p[1]) > time(day.emo, parts[bi][1], parts[bi][2]) / (parts[bi][2] - parts[bi][1]) ? i : bi, 0);
    out[lead] = { emo: day.emo, k: kOf(day.emo, parts[lead][1], parts[lead][2]) };
    parts.forEach(([, a, b], i) => {
      if (i === lead) return;
      const emo = Object.keys(EMO).filter(e => !used.has(e)).sort((x, y) => time(y, a, b) - time(x, a, b))[0];
      used.add(emo); out[i] = { emo, k: kOf(emo, a, b) };
    });
    return out;
  };
  // MPL (masculinity pressure level, 0–1000) of a stretch of the day: whatever the feeling, holding it in presses it up, showing it brings it down
  const mplOf = (s, j) => Math.round(Math.max(40, Math.min(990, 110 + 800 * (s.k ?? .5) + (h(70 + j) - .5) * 90)));
  // the most pressured stretch of the day's leading feeling: the one with the highest MPL
  const hotI = day.segs.reduce((b, s, j) => s.emo === day.emo && (b < 0 || mplOf(s, j) > mplOf(day.segs[b], b)) ? j : b, -1), hot = day.segs[hotI], hotMpl = mplOf(hot, hotI);
  const type = WHEEP_TYPES[typeKey(day)];
  const typePct = 8 + Math.floor(h(9) * 30);
  const friends = typeof makeDay === 'function' && typeof MOCK_NAMES !== 'undefined'
    ? Object.keys(MOCK_NAMES).filter(f => f !== day.name).slice(0, 4).map(f => makeDay({ name: f, date: new Date() })) : [];
  const need = friends.length ? friends.reduce((a, b) => heldOf(b) > heldOf(a) ? b : a) : null;   // the friend who held in the most today

  svg.setAttribute('viewBox', `0 0 ${SW} ${SH}`);
  svg.setAttribute('role', 'img');
  svg.setAttribute('aria-label', `${day.name}, ${day.day} ${day.date}. ${feel(day.emo)}: ${mins} דקות, ב־${heldPct}% מהן לא הצלחת להתבטא. ${words} מילים. ${type.name}.`);
  svg.textContent = '';
  // 15-12: everything is drawn inside the 9:16 frame. The colour washes and the flying W stop at its edge on every screen.
  const frameId = 'f' + Math.random().toString(36).slice(2, 10), frameClip = el('clipPath', { id: frameId }), frameG = el('g', { 'clip-path': `url(#${frameId})` });
  frameClip.append(el('rect', { width: SW, height: SH })); svg.append(frameClip, frameG); svg = frameG;

  // ——— building blocks: each scene is a group with its own updaters f(u, T) and build-in elements ———
  let S;
  const live = f => S.dyn.push(f);
  // 14-12, for the presentation: the story never stops. An error is kept (window.WHEEP_ERRORS) and logged a few times;
  // the element that threw skips that frame, a scene that fails to build stays an empty ink poster, the rest plays on.
  const report = e => { const E = globalThis.WHEEP_ERRORS = globalThis.WHEEP_ERRORS || []; E.push(String(e && e.stack || e)); if (E.length <= 3) console.error('wheep story:', e); };
  const add = (node, i) => { S.g.append(node); if (i != null) { node.dataset.i = i; S.ins.push(node); } return node; };
  // 09-12: no Greta stands still. Every Greta line breathes letter by letter (breathe(), below) unless o.still; Secolo (o.font) snaps instead.
  const T = (txt, x, y, size, o = {}) => {
    const t = add(el('text', { x, y, 'font-size': size, direction: 'rtl', 'text-anchor': o.anchor || 'start',
      fill: o.fill, 'font-family': o.font || 'Greta, GretaHL', style: `font-variation-settings:'wght' ${o.w ?? 40}` }, txt), o.i ?? 0);
    if (!o.font && !o.still && txt) breathe(t, o.w ?? 40, Math.min(22, 8 + size / 6));   // small type moves less, so it stays readable
    return t;
  };
  // Secolo: every letter on its own cut (19–22), jumping on the beat; tracked TRACK. setText() swaps letters for count-ups.
  const Sx = (txt, x, y, size, o = {}) => {
    const t = T('', x, y, size, { ...o, font: SECOLO[0] }), seed = o.seed ?? 0;
    t.style.letterSpacing = TRACK + 'em'; t._L = [];
    t._set = str => {
      if (str === t._str) return; t._str = str;
      const c = [...String(str)];
      while (t._L.length < c.length) { const s = el('tspan'); t.append(s); t._L.push(s); }
      while (t._L.length > c.length) t._L.pop().remove();
      c.forEach((ch, i) => { t._L[i].textContent = ch; });
    };
    t._set(txt);
    live((u, TT) => { const b = Math.floor(TT / CUT); t._L.forEach((s, i) => s.setAttribute('font-family', SECOLO[(b + Math.floor(sHash(i + seed * 7, 3.1) * 4) + i) % 4])); });
    return t;
  };
  const setText = (t, s) => t._set ? t._set(s) : (t.textContent = s);
  const fit = (t, width, max = 1e4) => {
    const f0 = +t.getAttribute('font-size'); let l = 0;
    if (t._L) { const w = t._L.map(() => 0); SECOLO.forEach(c => t._L.forEach((s, i) => { s.setAttribute('font-family', c); w[i] = Math.max(w[i], s.getComputedTextLength()); })); l = w.reduce((a, b) => a + b, 0); }
    else { t.style.fontVariationSettings = "'wght' 100"; l = t.getComputedTextLength(); }   // Greta at its heaviest
    const f = Math.min(max, f0 * width / (l || 1)); t.setAttribute('font-size', f.toFixed(1)); return f;
  };
  const shrink = (t, w) => { if (t.getComputedTextLength() > w) fit(t, w); return t; };
  const hang = (t, top, f) => t.setAttribute('y', (top + f * .74).toFixed(1));
  let seedN = 0;
  // 14-12, phones: type under 60 px breathes as one line (no per-letter spans), and all type moves at the story's own
  // 15 fps. Every letter of every line re-laid out on every frame held a phone at 4–10 fps; this keeps the motion and frees it.
  const breathe = (t, base, amp = 22, reveal) => {
    if (t._br) { Object.assign(t._br, { base, amp, reveal }); return t; }   // already breathing (T does it by default): retune
    const br = t._br = { base, amp, reveal, f: null };
    const seed = 1.37 * seedN++, line = +t.getAttribute('font-size') < 60;
    if (line) {
      live((u, TT) => {
        const f = Math.round(TT * FPS); if (f === br.f || (globalThis.WHEEP_CALM && br.f !== null)) return; br.f = f;
        const { base, amp } = br, a = sLetter(TT, 0, typeof base === 'function' ? base(u) : base, amp, seed);
        t.style.fontVariationSettings = `'wght' ${a[0].toFixed(0)}, 'wdth' ${a[1].toFixed(0)}, 'OPTI' ${a[2].toFixed(0)}`;
      });
      return t;
    }
    const chars = [...t.textContent]; t.textContent = '';
    const L = chars.map(ch => { const s = el('tspan', {}, ch); t.append(s); return { s, fv: '', o: '' }; }), st = Math.min(.08, 1.6 / Math.max(1, L.length));
    live((u, TT) => {
      const f = Math.round(TT * FPS); if (f === br.f || (globalThis.WHEEP_CALM && br.f !== null && (br.reveal == null || u > br.reveal + 2))) return; br.f = f;
      const { base, amp, reveal } = br, b = typeof base === 'function' ? base(u) : base;
      L.forEach((l, i) => {
        const a = sLetter(TT, i, b, amp, seed), fv = `'wght' ${a[0].toFixed(1)}, 'wdth' ${a[1].toFixed(1)}, 'OPTI' ${a[2].toFixed(1)}`;   // tenths: whole steps made big type jump
        if (fv !== l.fv) { l.fv = fv; l.s.style.fontVariationSettings = fv; }
        if (reveal != null) { const o = ease((u - reveal - i * st) / .35).toFixed(2); if (o !== l.o) { l.o = o; l.s.setAttribute('opacity', o); } }
      });
    });
    return t;
  };
  const rule = (y, c, i = 0, x1 = M, x2 = W - M, hgt = 2) => add(el('rect', { x: x1, y, width: x2 - x1, height: hgt, fill: c }), i);
  // a shape: no bands, just the form. It morphs (kf), sways, breathes; o.at pops it in (overshoot), otherwise it grows in.
  // It sways (± o.spin radians) instead of turning all the way round: the trapezoid, the cashew and the 8 only read upright.
  const shape = (nn, kf, r, cx, cy, fill, o = {}) => {
    const q = add(el('path', { fill })); q._id = Math.random() * 97;
    live((u, TT) => {
      const v = u - (o.at ?? 0), s = o.at != null ? (v < 0 ? 0 : sBack(v / .45)) : (o.grow ?? .7) + (1 - (o.grow ?? .7)) * sFlow(v / .9);
      const br = o.still ? 1 : 1 + (o.breath ?? .025) * Math.sin(2 * Math.PI * TT / (o.breathPer ?? 3.2) + (o.ph || 0));   // o.still: no breath, no turn
      const dx = o.drift ? o.drift * Math.sin(TT * .25 + (o.ph || 0) * 1.9) : 0, dy = o.drift ? o.drift * Math.cos(TT * .2 + (o.ph || 0) * 2.3) : 0;   // o.drift: a slow wander, px
      const j = 0;   // 14-12: no boil (the frame-to-frame tremble read as a jiggle); the breath and the soft edge ripple stay
      // flow: the edge is never quite rigid; it ripples softly, and more while the shape is changing (follow-through)
      const k1 = ck(kf(v, TT)), k0 = ck(kf(v - .15, TT - .15)), fl = o.still ? null : { a: .012 + Math.min(.05, Math.abs(k1 - k0) * .5), p: TT * 1.7 + q._id };
      q.setAttribute('d', s > .01 ? shapePath(nn, k1, r * s * br * (1 + j * .004), cx + dx + j, cy + dy - j * .6, (o.dir || 1) * (o.spin ?? .12) * Math.sin(v * (o.calm ? .3 : .9)) + j * .005, o.steps || 220, fl) : '');
    });
    return q;
  };
  // background shapes: tone on tone, under the frame and the type. Only on posters whose shapes are data, not a hero.
  const ghost = (kf, r, cx, cy, ground, nn = n) => {
    const q = el('path', { fill: ground === INK ? '#26221C' : mixHex(ground, INK, .08) });   // .08: ink text over it keeps ≥4.5:1 on every feeling
    S.g.insertBefore(q, S.g.children[1]);
    live((u, TT) => q.setAttribute('d', shapePath(nn, ck(kf(u, TT)), r * (.85 + .15 * sFlow(u / 1.4)), cx, cy, -TT * .05, 200)));
  };
  const countUp = (t, to, at, dur, suf = '') => live(u => setText(t, fmt(to * sOut((u - at) / dur)) + suf));
  const frame = (s, ground, label) => {
    const fg = FG;
    add(el('rect', { x: -B, y: -B, width: W + 2 * B, height: H + 2 * B, fill: BG }));
    for (let i = 0; i < NSC; i++) {
      const w = (MEAS - (NSC - 1) * 6) / NSC, x = W - M - (i + 1) * w - i * 6, a = SCENES[i], b = SCENES[i + 1];
      add(el('rect', { x, y: M - 24, width: w, height: 4, fill: fg, opacity: .25 }));
      const f = add(el('rect', { x, y: M - 24, width: 0, height: 4, fill: fg }));
      live((u, TT) => { const v = w * sClamp((TT - a) / (b - a)); f.setAttribute('x', x + w - v); f.setAttribute('width', v); });
    }
    shrink(T(day.name, W - M, M + 32, 34, { fill: fg, w: 80 }), X(2) - X(4));
    T(`${day.day} · ${day.date}`, X(2), M + 32, 34, { fill: fg, w: 40 });
    // the logo: the outlined wordmark master (ביקורת-09-12/לוגו/wheep-wordmark.svg), alone, top left, no shape mark. 1000 units = 28 px, on the baseline.
    add(el('path', { d: WORDMARK_D, fill: fg, transform: `translate(${M + 5 * .036} ${M + 32}) scale(.036)` }));
    rule(M + 52, fg); rule(BOT, fg);
    if (label) para(label, W - M, H - M - 6, 34, { fill: fg, w: 40, up: 1 });
    return fg;
  };
  // a small data mark: one fixed stage of a family, drawn once; it pops in at `at` and then holds
  const mark = (nn, k, r, cx, cy, fill, at) => {
    const q = add(el('path', { fill, d: shapePath(nn, k, r, 0, 0, 0, 180) })), id = Math.random() * 97;
    // the path is drawn once (there can be 80 of them), but it boils like every other shape: a faint new tremble on each drawn frame
    live((u, TT) => {
      const s = u < at ? 0 : sBack((u - at) / .35), jx = 0, jy = 0;   // 14-12: no boil
      q.setAttribute('transform', `translate(${(cx + jx * 1.2).toFixed(2)} ${(cy + jy * 1.2).toFixed(2)}) rotate(${(jx * 1.6).toFixed(2)}) scale(${s.toFixed(3)})`);
    });
    return q;
  };
  // ——— cut paper: pieces drawn as if cut with scissors, each trembling a little on every drawn frame ———
  // a rectangle cut by hand: corners a little off, edges not quite straight (seeded, so the same cut every frame), plus the boil
  const paperPath = (x, y, w, hh, sd, TT, jit = 4) => {
    const f = Math.round(TT * FPS), q = (i, a) => (sHash(sd + i, a) - .5) * jit;   // 14-12: the cut stays, the boil goes
    const C = [[x, y], [x + w, y], [x + w, y + hh], [x, y + hh]].map(([px, py], i) => [px + q(i, 1), py + q(i, 2)]);
    let d = '';
    C.forEach((P0, i) => { const P1 = C[(i + 1) % 4]; for (let s2 = 0; s2 < 4; s2++) { const t = s2 / 4, nx = -(P1[1] - P0[1]), ny = P1[0] - P0[0], L = Math.hypot(nx, ny) || 1, o = s2 ? q(10 + i * 4 + s2, 3) * .35 : 0;
      d += (d ? 'L' : 'M') + (P0[0] + (P1[0] - P0[0]) * t + nx / L * o).toFixed(1) + ' ' + (P0[1] + (P1[1] - P0[1]) * t + ny / L * o).toFixed(1); } });
    return d + 'Z';
  };
  // a round piece cut by hand (a blob, not a feeling's shape)
  const blobPath = (cx, cy, r, sd, TT) => {
    const f = Math.round(TT * FPS); let d = '';
    for (let i = 0; i < 48; i++) { const a = i / 48 * 2 * Math.PI, rr = r * (1 + .05 * Math.sin(2 * a + sd) + .035 * Math.sin(3 * a + sd * 2));
      d += (i ? 'L' : 'M') + (cx + rr * Math.cos(a)).toFixed(1) + ' ' + (cy + rr * Math.sin(a)).toFixed(1); }
    return d + 'Z';
  };
  const cut = (fill, dfn) => { const q = add(el('path', { fill })); live((u, TT) => q.setAttribute('d', dfn(u, TT) || '')); return q; };
  const pop = (u, at, d = .35) => (u < at ? 0 : sBack((u - at) / d));   // a piece pops in with a small overshoot
  // the three cards' animations, in card coordinates (w × ih is the picture area); at = when it starts; k0 = the day's stage
  const STEP_ART = {
    // write it down: a page, five lines written one after another by a pencil; the day's shape on the page softens as they fill
    write: (w, ih, at, sd, k0) => {
      const px = w * .16, py = ih * .16, pw = w * .68, ph = ih * .72, rot = -4, LN = 5, per = 5.2;
      const page = el('g', { transform: `rotate(${rot} ${w / 2} ${ih / 2})` }); S.g.append(page); const prev = S.g; S.g = page;
      cut(P.w, (u, TT) => { const s2 = pop(u, at); return s2 ? paperPath(px + pw * (1 - s2) / 2, py + ph * (1 - s2) / 2, pw * s2, ph * s2, sd + 5, TT, 6) : ''; });
      const lineAt = (u, i) => sClamp(((((u - at - .5) % per) + per) % per - i * .75) / .6);   // each line writes in .6 s, .75 s apart; the page clears every 5.2 s
      for (let i = 0; i < LN; i++) {
        const lw = pw * (i === LN - 1 ? .45 : .7 + .1 * sHash(sd, i)), ly = py + 34 + i * 30;
        cut(INK, (u, TT) => { const g = u < at + .5 ? 0 : lineAt(u, i); return g ? paperPath(px + pw - 22 - lw * g, ly, lw * g, 7, sd + 20 + i, TT, 2) : ''; });
      }
      // the pencil rides at the end of the line being written
      const pen = cut(P.m, (u, TT) => (u < at + .5 ? '' : paperPath(-8, -110, 16, 100, sd + 40, TT, 2) + 'M-8 -10L8 -10L0 12Z'));
      live(u => {
        let i = 0; while (i < LN - 1 && lineAt(u, i) >= 1) i++;
        const lw = pw * (i === LN - 1 ? .45 : .7 + .1 * sHash(sd, i)), g = lineAt(u, i);
        pen.setAttribute('transform', `translate(${(px + pw - 22 - lw * g).toFixed(1)} ${(py + 26 + i * 30 + 3 * Math.sin(u * 30)).toFixed(1)}) rotate(28)`);
      });
      const done = u => { if (u < at + .5) return 0; let c = 0; for (let i = 0; i < LN; i++) c += lineAt(u, i); return c / LN; };
      shape(n, (v, TT) => k0 * (1 - done(v + at + .3)), 46, px + 58, py + ph - 54, P.m, { at: at + .3, spin: .05, steps: 120 });
      S.g = prev;
    },
    // talk to a friend: you (the day's shape) and a friend (a plain cut-paper round); speech bubbles pop in turn,
    // and with every one of yours your shape gets a stage softer
    talk: (w, ih, at, sd, k0) => {
      const yy = ih * .7, xr = w * .7, xl = w * .3, r = Math.min(78, w * .23), per = 4.8;
      const turn = u => ((((u - at) % per) + per) % per) / per;
      shape(n, (v, TT) => k0 * (1 - sFlow(sClamp((v - .2) / 3.6))), r, xr, yy, P.m, { at, spin: .08, breath: .05, steps: 140 });
      // the friend: a person cut from paper, head and shoulders (not a round, which would read as shame's circle)
      cut(P.a, (u, TT) => {
        const s2 = pop(u, at + .2); if (!s2) return '';
        const f = Math.round(TT * FPS), bw = r * 1.05 * s2, top = yy + r - bw * 1.1, bot = yy + r;
        let d = blobPath(xl, top - bw * .52, bw * .46, sd, TT) + 'M' + (xl - bw) + ' ' + bot;
        for (let i = 0; i <= 24; i++) { const a2 = Math.PI * (1 - i / 24), w2 = 1;
          d += 'L' + (xl + bw * Math.cos(a2) * w2).toFixed(1) + ' ' + (bot - bw * 1.1 * Math.sin(a2) * w2).toFixed(1); }
        return d + 'Z';
      });
      // four bubbles a loop: yours, theirs, yours, theirs (yours in the feeling's colour, theirs white), with three dots that bounce
      [[0, xr - 10, P.m], [.25, xl + 10, P.w], [.5, xr - 10, P.m], [.75, xl + 10, P.w]].forEach(([t0, bx, col], b) => {
        const bw = w * .42, bh = 64, by = ih * .14 + (b % 2) * 22, left = bx - bw / 2;
        const vis = u => { if (u < at + .5) return 0; const t = turn(u); return t >= t0 && t < t0 + .25 ? pop(t * per, t0 * per, .3) : 0; };
        cut(col, (u, TT) => { const s2 = vis(u); if (!s2) return ''; const cx2 = bx, cy2 = by + bh / 2;
          const sc = (X2, Y2) => [cx2 + (X2 - cx2) * s2, cy2 + (Y2 - cy2) * s2];
          const tail = b % 2 ? [[bx - 30, by + bh], [bx - 52, by + bh + 34], [bx - 6, by + bh]] : [[bx + 6, by + bh], [bx + 52, by + bh + 34], [bx + 30, by + bh]];
          return paperPath(...sc(left, by), bw * s2, bh * s2, sd + 50 + b, TT, 4) + 'M' + tail.map(p2 => sc(...p2).map(v => v.toFixed(1)).join(' ')).join('L') + 'Z'; });
        for (let d2 = 0; d2 < 3; d2++) cut(INK, (u, TT) => { const s2 = vis(u); return s2 > .6 ? blobPath(bx + (d2 - 1) * 24, by + bh / 2 - 5 * Math.max(0, Math.sin(TT * 9 - d2 * .8)), 7, sd + d2, TT) : ''; });
      });
    },
  };
  const TSZ = 84, TTOP = TOP + 64;
  const title = (fg, s) => {
    const t = T(s, W - M, 0, TSZ, { fill: fg, i: 1, still: 1 }), len = x => { t.textContent = x; t.style.fontVariationSettings = "'wght' 100"; return t.getComputedTextLength(); };
    let lines = s.split('\n');   // a title may set its own break
    if (lines.length < 2 && len(s) > MEAS) {   // two lines, split where the longer one is shortest
      const w = s.split(' '); let best = null;
      for (let k = 1; k < w.length; k++) { const a = w.slice(0, k).join(' '), b = w.slice(k).join(' '), m = Math.max(len(a), len(b)); if (!best || m < best[0]) best = [m, a, b]; }
      lines = [best[1], best[2]];
    }
    t.textContent = lines[0]; hang(t, TTOP, TSZ); breathe(t, 70, 18, .1);
    if (lines[1]) { const t2 = T(lines[1], W - M, 0, TSZ, { fill: fg, i: 1, still: 1 }); t2.setAttribute('y', (+t.getAttribute('y') + TSZ * 1.08).toFixed(1)); breathe(t2, 70, 18, .1); }
    return TTOP + TSZ * (.74 + (lines.length - 1) * 1.08) + 44;
  };
  // 14-12, phones: a sentence too long for its measure breaks into two balanced lines instead of shrinking to a whisper.
  // Breathes like any Greta line. Returns how far it grew down (0 for one line); o.up grows it upward instead.
  const para = (txt, x, y, size, o = {}, max = MEAS) => {
    const base = o.w ?? 60, amp = o.amp ?? Math.min(22, 8 + size / 6), lh = size * 1.25;
    const t = T(txt, x, y, size, { ...o, still: 1 }), len = s => { t.textContent = s; t.style.fontVariationSettings = `'wght' ${Math.min(100, base + amp)}`; return t.getComputedTextLength(); };
    let ls = [txt];
    if (len(txt) > max) {
      const w = txt.split(' '); let best = null;
      for (let k = 1; k < w.length; k++) { const a = w.slice(0, k).join(' '), b = w.slice(k).join(' '), m = Math.max(len(a), len(b)); if (!best || m < best[0]) best = [m, a, b]; }
      if (best) ls = [best[1], best[2]];
    }
    t.textContent = ls[0]; t.style.fontVariationSettings = `'wght' ${base}`;
    const out = [t];
    if (ls[1]) { out.push(T(ls[1], x, y, size, { ...o, still: 1 })); out.forEach((l, j) => l.setAttribute('y', (y + (o.up ? j - 1 : j) * lh).toFixed(1))); }
    out.forEach(l => { breathe(l, base, amp); shrink(l, max); });
    return o.up ? 0 : (out.length - 1) * lh;
  };

  const POSTERS = [
    // 1 · intro: the name fills the measure and writes in from hairline; the shape blooms off the bottom
    () => {
      const fg = frame(0, INK, U.dailySummary);
      const nm = T(day.name, W - M, 0, 300, { fill: fg, i: 1 }), f = fit(nm, MEAS, 420); hang(nm, TOP + 48, f);
      breathe(nm, u => 6 + 94 * sFlow(u / 1.6), 10, .2);
      // under the name, two lines: whose this is, and what it is
      const iy = TOP + 48 + f * .74 + 110;
      [U.introLead, U.intro].forEach((l, j) => shrink(breathe(T(l, W - M, iy + j * 92, 76, { fill: fg, i: 2 + j }), 20), MEAS));
      // 09-12: the opening shape is the W badge (the user's own drawing), in white, centred in the room under the type.
      // It grows in, sways and breathes a little, and boils like every shape; it never morphs (it is the brand, not a feeling).
      const top = iy + 120, Ww = MEAS * .9, sc = Ww / W_BADGE.w, cx = W / 2, cy = (top + BOT) / 2, id = Math.random() * 97;
      const wb = add(el('path', { d: W_BADGE.d, fill: P.w }), 4);
      // 09-12, the cut into the next poster: in the last 1.4 s the W flies at the camera, growing around a point on its own
      // middle stroke, so the screen fills white from inside the letter; a white wash makes sure no corner is left. Then the
      // words poster opens out of the day's feeling (TRANS[1] = iris), ink on white.
      const end = SCENES[1] - SCENES[0], fly = u => sFlow((u - (end - 1.4)) / 1.25), FX = 333, FY = 250;   // FX, FY: inside the middle stroke (between its top edge, ~170, and its foot, 330), in W units
      const wash = el('rect', { x: -B, y: -B, width: W + 2 * B, height: H + 2 * B, fill: P.w, opacity: 0 }); S.g.append(wash);
      live((u, TT) => {
        const j = 0, f = fly(u), z = Math.pow(60, f);   // 14-12: no boil
        const s2 = sc * (.6 + .4 * sFlow(u / 1.1)) * (1 + .02 * Math.sin(2 * Math.PI * TT / 3.2) + j * .004) * z;
        const px = sLerp(W_BADGE.w / 2, FX, sClamp(f * 4)), py = sLerp(W_BADGE.h / 2, FY, sClamp(f * 4));   // the pivot moves onto the stroke first
        const tx = sLerp(cx, W / 2, f), ty = sLerp(cy, H / 2, f);
        wb.setAttribute('transform', `translate(${(tx + j).toFixed(2)} ${(ty - j * .6).toFixed(2)}) rotate(${((2.5 * Math.sin(TT * .6) + j * .3) * (1 - f)).toFixed(2)}) scale(${s2.toFixed(4)}) translate(${-px} ${-py})`);
        wash.setAttribute('opacity', sClamp((f - .75) / .2).toFixed(3));
      });
    },
    // 2 · the words: the count fills the measure, then the day as hours of talk
    () => {
      const fg = frame(1, P.m, U.wordsNote);
      const tb = title(fg, U.wordsLead);
      const num = Sx(fmt(words), W - M, 0, 600, { fill: fg, i: 2 }), f = fit(num, MEAS, 520); hang(num, tb + 10, f);
      countUp(num, words, .3, 2);
      const unitY = tb + 10 + f * .74 + 40;
      const un = breathe(T(U.wordsUnit, W - M, 0, 90, { fill: fg, i: 3 }), 70); hang(un, unitY, fit(un, MEAS * .4, 96));
      // words per hour, 07–23: bars over the full measure, the loudest hour in ink
      const y1 = BOT - 70, y0 = unitY + 170, bw = MEAS / 17, top = Math.max(...wordsAt);
      wordsAt.forEach((v, i) => {
        const x = W - M - (i + 1) * bw, hgt = (y1 - y0) * v / top, r = add(el('rect', { x: x + 4, width: bw - 8, fill: i === peak ? P.m : dim(P.m) }));
        live(u => { const g = hgt * sOut((u - 1 - i * .05) / .7); r.setAttribute('y', y1 - g); r.setAttribute('height', g); });
      });
      rule(y1, fg, 4);
      [[0, '07'], [5, '12'], [11, '18'], [16, '23']].forEach(([i, l]) => T(l, W - M - (i + .5) * bw, y1 + 44, 34, { fill: fg, w: 50, anchor: 'middle', i: 4 }));
      para(copyFill(U.wordsPeak, { from: hh(7 + peak), to: hh(8 + peak) }), W - M, y0 - 40, 40, { fill: fg, i: 5, up: 1 });
    },
    // 3 · guess: three shapes, no words. The right one turns ink, the others fade, and its colour floods the poster.
    () => {
      const fg = frame(2, INK, U.guessNote), REVEAL = 3.4, cy = H * .48, cx = [W * .8, W * .5, W * .2];
      const note = S.g.lastElementChild;   // the footer: "the answer in a moment", gone once it is in
      live(u => note.setAttribute('opacity', (1 - sFlow((u - REVEAL) / .4)).toFixed(3)));
      // the question is the poster: larger than the other scenes' titles
      title(fg, U.guess);
      // 9:16 edit: no flood (no colour ground). The right shape settles to its plain form and stays in its colour; the others fade.
      const settle = u => sFlow((u - REVEAL) / .5);
      const pool = GUESS_KEYS.filter(x => x !== day.emo), a = pool[Math.floor(h(1) * pool.length)];
      let b = pool[Math.floor(h(2) * pool.length)]; if (b === a) b = pool[(pool.indexOf(a) + 1) % pool.length];
      const order = [a, day.emo, b], right = Math.floor(h(3) * 3); [order[1], order[right]] = [order[right], order[1]];
      order.forEach((emo, i) => {
        const E = EMO[emo], ok = emo === day.emo;
        // each starts plain and runs its six stages; at the reveal the right one eases back to plain, the others fade
        const sh = shape(E.n, (v, TT) => osc(TT, 0, 1, 5.6) * (ok ? 1 - settle(v + .4 + i * .18) : 1), 150, cx[i], cy, E.c, { at: .4 + i * .18 });
        const fade = u => 1 - .8 * sFlow((u - REVEAL) / .5);
        live(u => sh.setAttribute('opacity', ok ? 1 : fade(u)));
        const lab = Sx(feel(emo), cx[i], cy + 250, 80, { fill: fg, anchor: 'middle', i: 3 + i, seed: i }); fit(lab, W * .28, 80);
        live(u => lab.setAttribute('opacity', ok ? 1 : fade(u)));
      });
      const ans = Sx(feel(day.emo), W - M, BOT - 50, 260, { fill: fg, seed: 4 }); fit(ans, MEAS, 300);
      live(u => ans.setAttribute('opacity', ease((u - REVEAL - 1.5) / .6)));
      // 09-12, the transition: as the scene ends, the day's feeling floods the screen out of its own shape, in its colour,
      // over everything; the next poster then opens out of it (TRANS[3] = iris). Colour as a moment between posters, never a ground.
      const flood = el('path', { fill: P.m }); S.g.append(flood);
      const end = SCENES[3] - SCENES[2], at = .4 + right * .18;
      live(u => { const g = sFlow((u - (end - 1.5)) / 1.3); flood.setAttribute('d', g > 0 ? shapePath(n, 0, 150 * Math.pow(26, g), cx[right], cy, .12 * Math.sin((u - at) * .9) + g * .5) : ''); });
    },
    // 4 · the minutes: how long the feeling held you, and what you did with it. One shape per 10 minutes:
    //     first the minutes you showed (the plain shape), then the ones you held in (the tense one, stage 5: stage 6 is too thin this small)
    () => {
      const fg = frame(3, P.m, U.minutesNote);
      const num = Sx(fmt(mins), W - M, 0, 700, { fill: fg, i: 1 }), f = fit(num, MEAS * .7, 520); hang(num, TOP + 60, f);
      countUp(num, mins, .2, 2.2);
      const lab = Sx(copyFill(U.minutesUnit, { feel: feel(day.emo) }), W - M, 0, 160, { fill: fg, i: 2, seed: 3 }), fl = fit(lab, MEAS, 150);
      hang(lab, TOP + 60 + f * .74 + 44, fl);
      const sy = TOP + 60 + f * .74 + 44 + fl * .74 + 62;
      const sx = para(copyFill(U.minutesSplit, { shown: fmt(mins - heldMin), held: fmt(heldMin) }), W - M, sy, 46, { fill: fg, i: 3 });
      const n10 = Math.max(1, Math.round(mins / 10)), nShown = Math.round(n10 * (1 - dayK)), y0 = sy + 46 + sx, ah = BOT - 24 - y0;
      // the fewest columns (so the biggest marks) whose rows still fit the height left; the measure is always full
      let cols = Math.min(6, Math.max(2, Math.ceil(Math.sqrt(n10)))); while (cols < 14 && Math.ceil(n10 / cols) * (MEAS / cols) * (n === 5 ? .7 : 1) > ah) cols++;   // the trapezoid is half as tall as wide: its rows sit closer
      const cw = MEAS / cols, ch = Math.min(cw * (n === 5 ? .7 : 1), ah / Math.ceil(n10 / cols)), rr = Math.min(cw, ch * (n === 5 ? 1.5 : 1)) * .44;
      for (let b = 0; b < n10; b++)
        mark(n, b < nShown ? 0 : .8, rr, W - M - (b % cols + .5) * cw, y0 + (Math.floor(b / cols) + .5) * ch, P.m, .5 + 2 * b / n10);
    },
    // 5 · three chapters: morning, afternoon, evening as bands in the feeling that held each one
    () => {
      const fg = frame(4, INK, U.chaptersNote), parts = [[U.morning, 7, 12], [U.noon, 12, 17], [U.evening, 17, 23.5]];
      const chs = chapters(parts);
      const y0 = title(fg, U.chapters) - 10, bh = (BOT - y0) / 3;
      parts.forEach(([name, a, b], i) => {
        const { emo, k } = chs[i], E = EMO[emo], y = y0 + i * bh, id = `c${i}${Math.random().toString(36).slice(2, 7)}`;
        if (i) rule(y, fg, 2 + i * 3, M, W - M, 1);   // 9:16 edit: chapters split by a hairline, not by colour bands
        const clip = el('clipPath', { id }); clip.append(el('rect', { x: -B, y, width: W + 2 * B, height: bh })); S.g.append(clip);
        shape(E.n, toK(stg(k)), bh * .4, M + 240, y + bh * .52, E.c, { at: .7 + i * .35, spin: .03 }).setAttribute('clip-path', `url(#${id})`);   // whole inside its band, so the family reads
        breathe(T(`${name} · ${hh(a)} עד ${hh(b)} · ${k >= .5 ? U.held : U.shown}`, W - M, y + 58, 38, { fill: fg, i: 3 + i * 3 }), 70);
        const w = Sx(feel(emo), W - M, 0, 200, { fill: fg, i: 4 + i * 3, seed: i }); hang(w, y + 92, fit(w, MEAS * .62, bh * .6));
      });
    },
    // 6a · the moment, tease: one line, and the shape of the most pressured stretch of the day arriving at its stage. No number yet.
    () => {
      const fg = frame(5, INK, null), E = EMO[hot.emo];
      const tb = title(fg, U['momentTease_' + day.emo] || U.momentTease);
      shape(E.n, toK(stg(hot.k ?? .5)), 400, W / 2, (tb + BOT) / 2, E.c, { grow: .3, spin: .06, breath: .03, breathPer: 6 });
    },
    // 6b · the moment, reveal: its MPL fills the measure (Spotify's "you were / 16 / one line"), then when, what and with whom.
    //      MPL is defined here, once, in the footer.
    () => {
      const E = EMO[hot.emo], fg = frame(6, E.c, U.mplNote);
      const tb = title(fg, U.momentLead);
      const num = Sx(fmt(hotMpl), W - M, 0, 600, { fill: fg, i: 2 }), f = fit(num, MEAS * .8, 560); hang(num, tb + 10, f);
      countUp(num, hotMpl, .3, 1.8);
      const uy = tb + 10 + f * .74 + 40;
      const un = breathe(T(U.momentUnit, W - M, 0, 90, { fill: fg, i: 3 }), 70); hang(un, uy, fit(un, MEAS * .4, 96));
      const mx = para(copyFill(U.momentLine, { from: hh(hot.from), to: hh(hot.to), feel: feel(hot.emo) }), W - M, uy + 190, 52, { fill: fg, i: 4 });
      const st = uy + 250 + mx, sr = Math.min(360, (BOT - st) / 2.3);   // 9:16 edit: the shape gets the room under the text, in its colour
      shape(E.n, toK(stg(hot.k ?? .5)), sr, W / 2, st + (BOT - st) / 2, E.c, { at: .6, spin: .05, breath: .03, breathPer: 6 });
    },
    // 6c · 10-12, a good moment: after the hardest moment, the best one. When, what it felt like (Secolo, like every feeling),
    //      what happened, and joy's shape in its plain form: shown, not held.
    () => {
      const fg = frame(7, INK, null), g = day.good || GOOD[Math.abs(Math.round(hotMpl + day.segs.length)) % GOOD.length], J = EMO.joy;
      const tb = title(fg, U.goodTitle);
      hang(T(g[0], W - M, 0, 40, { fill: fg, w: 70, i: 2 }), tb, 40);
      const w = Sx(g[1], W - M, 0, 260, { fill: fg, i: 3 }), f = fit(w, MEAS, 260); hang(w, tb + 56, f);
      const ly = tb + 56 + f * .74 + 84, ls = g[2].split('\n');
      ls.forEach((s, j) => shrink(T(s, W - M, ly + j * 70, 52, { fill: fg, i: 4 + j }), MEAS));
      const st = ly + (ls.length - 1) * 70 + 60, sr = Math.min(340, (BOT - st) / 2.3);
      shape(J.n, toK(0), sr, W / 2, st + (BOT - st) / 2, J.c, { at: .5, grow: .3, spin: .05, breath: .04, breathPer: 4 });
    },
    // 7 · the daily portrait: every stretch of the day becomes its feeling's shape, sized by how long it lasted,
    //     packed into one form. No two days (or people) make the same portrait.
    () => {
      const fg = frame(6, INK, U.portraitNote);
      const y0 = title(fg, U.portrait), y1 = BOT - 3 * 92 - 36, R = Math.min(MEAS / 2, (y1 - y0) / 2) * .94;   // between the title and the three rows: nothing covers it
      const C = { x: W / 2, y: (y0 + y1) / 2 }, segs = [...day.segs].sort((a, b) => (b.to - b.from) - (a.to - a.from));
      const pack = mPack(day.seed || 1, R, segs.length + 8).sort((a, b) => b.r - a.r);
      pack.forEach((c, j) => {
        const s = segs[j % segs.length], E = EMO[s.emo], k0 = stg(s.k ?? .5), extra = j >= segs.length;   // its stage is the stretch's own: shown or held in
        // each one sweeps through its family's six stages, centred on its own (held ↔ shown), slowly and calmly, each on its own
        // clock (11–18 s; an ease at both ends, so it lingers on the stages), so at any moment the portrait shows many stages
        const per = 11 + h(60 + j) * 7, ph = h(90 + j) * 6.3;
        shape(E.n, (v, TT) => .3 + .4 * k0 + .55 * Math.sin(TT * 2 * Math.PI / per + ph),   // the whole family, leaning toward its own stage
          c.r * (extra ? .8 : 1.02), C.x + c.x, C.y + c.y,
          extra ? dim(E.c) : E.c, { at: .4 + j * .09, spin: (j % 2 ? -1 : 1) * (.05 + h(80 + j) * .06), ph: j, breath: .03, breathPer: 7, drift: Math.min(10, c.r * .1), calm: true });
      });
      let y = BOT - 3 * 92;
      day.shares.slice(0, 3).forEach((s, i) => {
        const E = EMO[s.emo];
        rule(y, fg, 8 + i, M, W - M, 1);
        Sx(feel(s.emo), W - M, y + 74, 72, { fill: fg, i: 8 + i, seed: i });
        countUp(Sx('0%', M, y + 74, 72, { fill: fg, anchor: 'end', i: 8 + i, seed: i + 3 }), s.pct, 1.4 + i * .2, 1, '%');
        y += 92;
      });
    },
    // 8a · your type, tease: the question alone, and your two shapes (with people, alone) running between shown and held in
    () => {
      const fg = frame(8, P.m, null);
      title(fg, U.typeAsk);
      const cy = H * .52;
      [[U.withPeople, W - M - MEAS / 4, 0], [U.alone, M + MEAS / 4, 2.2]].forEach(([lab, cx, ph], j) => {
        shape(n, (v, TT) => osc(TT, 0, 1, 6, ph), 210, cx, cy, P.m, { at: .6 + j * .25, spin: .05, dir: j ? -1 : 1 });
        T(lab, cx, cy + 300, 46, { fill: fg, w: 70, anchor: 'middle', i: 3 + j });
      });
    },
    // 8b · your type, reveal: the name fills the measure, one line, and the two shapes that made it (what showed, what stayed in)
    () => {
      const fg = frame(9, P.m, null);
      const tb = title(fg, U.type);
      const nm = Sx(type.name, W - M, 0, 300, { fill: fg, i: 2 }), f = fit(nm, MEAS, 260); hang(nm, tb + 10, f);
      const nb = tb + 10 + f * .74;
      const lx = para(type.line, W - M, nb + 76, 52, { fill: fg, w: 55, i: 3 });
      const r1 = nb + 140 + lx, sy = r1 + (BOT - r1) / 2 - 60, sr = Math.min(240, (BOT - r1) * .3);   // the shape and its word, centred as one group
      rule(r1, fg, 4);
      [[U.withPeople, day.kOut, W - M - MEAS / 4, .7], [U.alone, day.kIn, M + MEAS / 4, 1]].forEach(([lab, kk, cx, at], j) => {
        T(lab, cx, r1 + 64, 40, { fill: fg, w: 70, anchor: 'middle', i: 5 + j });
        shape(n, toK(stg(kk)), sr, cx, sy, P.m, { at, spin: .05, dir: j ? -1 : 1 });
        const kw = T(kk >= .5 ? U.heldShort : U.shownShort, cx, sy + sr * 1.15 + 72, 50, { fill: fg, w: 70, anchor: 'middle', i: 6 + j });
        shrink(kw, MEAS / 2 - 40);   // 09-12: Greta, close to the shape; the scale words fit their half
        live(u => kw.setAttribute('opacity', ease((u - at - 1.2) / .4)));
      });
    },
    // 8c · your type, punch: how much of the feeling stayed in, as one figure; then how many men were the same today
    () => {
      const fg = frame(10, INK, null);
      const num = Sx('100%', W - M, 0, 600, { fill: fg, i: 1 }), f = fit(num, MEAS * .7, 620); hang(num, TOP + 90, f);   // sized for the widest figure
      countUp(num, heldPct, .3, 1.6, '%');
      const ny = TOP + 90 + f * .74;
      shrink(breathe(T(copyFill(FEM[day.emo] ? U.typeHeldF : U.typeHeld, { feel: feel(day.emo) }), W - M, ny + 110, 76, { fill: fg, i: 2 }), 60), MEAS);
      const px = para(copyFill(U.typePeers, { pct: typePct, type: type.name }), W - M, ny + 196, 46, { fill: fg, w: 45, amp: 12, i: 3 });
      const top = ny + 266 + px, r = Math.min(420, (H - top) / 1.4);
      S.g.insertBefore(shape(n, toK(stg(dayK)), r, W / 2, top + r * 1.05, P.m, { grow: .4, spin: .03, breath: .03, breathPer: 6 }), S.g.children[1]);
    },
    // 9a · how are your friends? Their names and the shape of their day, at the stage of what they held in. Nothing else.
    () => {
      const fg = frame(11, P.a, null);
      const y0 = title(fg, U.friends);
      if (!friends.length) return;
      const rh = (BOT - y0) / friends.length, feels = [];
      friends.forEach((fr, i) => {
        const E = EMO[fr.emo], y = y0 + i * rh, at = .4 + i * .2;
        rule(y, fg, 2 + i, M, W - M, 1);
        shape(E.n, toK(stg(heldOf(fr))), rh * .36, M + rh * .45, y + rh / 2, E.c, { at, spin: .04 });
        const nm = Sx(fr.name, W - M, y + rh * .62, rh * .5, { fill: fg, i: 3 + i, seed: i }); fit(nm, MEAS * .6, rh * .5);
        feels.push([T(feel(fr.emo), 0, y + rh * .62, 46, { fill: fg, w: 50, i: 3 + i }), nm]);
      });
      // 09-12: one column for every feeling word, after the widest name (measured at its widest Secolo cut), so they line up
      const nw = Math.max(...feels.map(([, nm]) => Math.max(...SECOLO.map(c => { nm._L.forEach(s => s.setAttribute('font-family', c)); return nm.getComputedTextLength(); }))));
      feels.forEach(([t]) => t.setAttribute('x', W - M - nw - 36));
    },
    // 9b · the nudge: the friend who held in the most today, his shape, one line of why, one question
    () => {
      const fg = frame(12, INK, null);
      if (!need) return;
      const E = EMO[need.emo];
      const wx = para(copyFill(U.friendWhy, { name: need.name, feel: feel(need.emo), gap: Math.round(heldOf(need) * 100) }), W - M, TOP + 110, 52, { fill: fg, w: 55, i: 1 });
      const t1 = Sx(copyFill(U.friendCall, { name: need.name }), W - M, 0, 160, { fill: fg, i: 2, seed: 5 }), f = fit(t1, MEAS, 170); hang(t1, TOP + 170 + wx, f);
      const top = TOP + 170 + wx + f * .74 + 40, r = Math.min(380, (BOT - top) / 2.1);
      shape(E.n, toK(stg(heldOf(need))), r, W / 2, top + (BOT - top) / 2, E.c, { at: .8, spin: .05, breath: .03, breathPer: 6 });
    },
    // 10 · tomorrow: one thing, for your type. The headline is the action, one line says how small it is,
    //      and one cut-paper card shows it being done (talk to someone, or write it down), the day's shape softening as it goes.
    //      No score: an open book (ss) gets no task, only its shape, plain.
    () => {
      const fg = frame(13, P.m, null), key = typeKey(day), k0 = Math.max(.4, stg(dayK));
      const tb = title(fg, U.next);
      const hd = Sx(copyFill(U['next_' + key], { feel: feel(day.emo) }), W - M, 0, 300, { fill: fg, i: 2 }), f = fit(hd, MEAS, 170); hang(hd, tb + 10, f);
      const nb = tb + 10 + f * .74;
      const yx = para(copyFill(U['nextWhy_' + key], { feel: feel(day.emo) }), W - M, nb + 72, 50, { fill: fg, w: 55, i: 3 });
      const y00 = nb + 132 + yx, ch = Math.min(BOT - 20 - y00, MEAS * .95), y0 = y00 + (BOT - 20 - y00 - ch) / 2, art = { hh: 'talk', hs: 'talk', sh: 'write' }[key];
      if (!art) { shape(n, () => 0, Math.min(300, ch * .45), W / 2, y0 + ch / 2, P.m, { at: .6, spin: .04, breath: .04, breathPer: 6 }); return; }
      const cw = Math.min(MEAS, ch * 1.25), x0 = (W - cw) / 2, at = .6, sd = 31;
      const G = el('g'), prev = S.g; S.g.append(G); S.g = G;
      cut(PANEL, (u, TT) => paperPath(0, 0, cw, ch, sd, TT, 6));
      live(u => {   // dealt from below, lands with a small overshoot
        const p = u < at ? 0 : sBack((u - at) / .55), k = 1 - p;
        G.setAttribute('transform', `translate(${(x0 - 40 * k).toFixed(1)} ${(y0 + 700 * k).toFixed(1)}) rotate(${(-3 * k - .6).toFixed(2)} ${cw / 2} ${ch / 2})`);
        G.setAttribute('opacity', u < at ? 0 : 1);
      });
      // the art is drawn for a narrow card: draw it at 2× so it fills this one, centred and inside it
      const A = el('g', { transform: `translate(${(cw * .08).toFixed(1)} ${(ch * .02).toFixed(1)}) scale(2)` }); S.g.append(A); S.g = A;
      STEP_ART[art](cw * .42, ch * .4, at + .5, sd, k0);
      S.g = prev;
    },
    // 11 · the share card: everything on one poster, made to be sent (the share button sends this one)
    () => {
      const fg = frame(10, P.m, U.shareNote);
      const tb = title(fg, U.shareTitle);
      const nm = T(day.name, W - M, 0, 300, { fill: fg, i: 2 }), f = fit(nm, MEAS, 300); hang(nm, tb, f); breathe(nm, 95, 10);
      // the shape and the type, side by side
      const r1 = tb + f * .74 + 40, hb = 360;
      rule(r1, fg, 3);
      shape(n, toK(stg(dayK)), hb * .44, M + hb * .5, r1 + hb / 2 + 6, P.m, { grow: .5 });   // the day's shape, at the stage of what was held in
      T(U.typeLabel, W - M, r1 + 56, 36, { fill: fg, w: 70, i: 4 });
      const tn = Sx(type.name, W - M, r1 + 170, 130, { fill: fg, i: 4, seed: 2 }); fit(tn, MEAS - hb - 20, 140);
      T(U.ledLabel, W - M, r1 + 236, 36, { fill: fg, w: 70, i: 5 });
      const fw = Sx(feel(day.emo), W - M, r1 + 336, 110, { fill: fg, i: 5, seed: 4 }); fit(fw, MEAS - hb - 20, 120);
      // three figures across the measure
      const r2 = r1 + hb + 20, cw3 = MEAS / 3;
      rule(r2, fg, 6);
      [[U.wordsUnit, fmt(words)], [copyFill(U.minutesUnit, { feel: feel(day.emo) }), fmt(mins)], [day.unit, day.num]].forEach(([lab, val], i) => {
        const x = W - M - i * cw3;
        if (i) add(el('rect', { x: x + 8, y: r2, width: 2, height: 200, fill: fg }), 6);
        const v = Sx(val, x - (i ? 24 : 0), r2 + 120, 120, { fill: fg, i: 7 + i, seed: i + 6 }); fit(v, cw3 - 40, 120);
        shrink(T(lab, x - (i ? 24 : 0), r2 + 176, 32, { fill: fg, w: 60, i: 7 + i }), cw3 - 40);
      });
      // the day in feelings: one bar across the measure, the top three named under it
      const r3 = r2 + 220;
      rule(r3, fg, 10);
      let x = W - M; const by = r3 + 36, bhgt = BOT - by - 90;
      day.shares.forEach((s, i) => {
        const w = MEAS * s.pct / 100;
        add(el('rect', { x: x - w, y: by, width: Math.max(0, w - 3), height: bhgt, fill: EMO[s.emo].c }), 11);
        if (i < 3) shrink(T(`${feel(s.emo)} ${s.pct}%`, x - 6, by + bhgt + 44, 34, { fill: fg, w: i ? 50 : 90, i: 12 }), Math.max(60, w - 10));
        x -= w;
      });
    },
  ];

  // built on the first draw, once the fonts are in.
  // On top of every poster: a light paper grain (one noise tile, made once per page, repeated, blended 'overlay').
  // Between stories, a transition from the posters' own language, a different one per cut (TRANS):
  //   iris     the next poster opens out of its feeling's shape, growing from where the eye already is
  //   columns  the six grid columns drop in one after another, from the reading side
  //   deal     a paper card is dealt in from below, turned, and lands on the stack
  //   push     the new poster slides in from the left (forward, in Hebrew) and pushes the old one out, with parallax
  // Inside each poster the elements build in: lines of type rise out of a mask, rules draw from the reading side,
  // everything else lifts and fades. Enter = ease-out, exit is the cut itself; 50 ms stagger, most important first.
  let scenes = null, grain, grainPat, shadow, clipEl, clipRect, clipPath, clipCols, lastStep = null;
  const uid = 'w' + Math.random().toString(36).slice(2, 8);
  // the cut INTO story i (0 = the loop back). An iris needs a change of ground to be seen, so it goes where colour meets ink.
  const TRANS = ['deal', 'iris', 'columns', 'iris', 'push', 'deal', 'iris', 'push', 'columns', 'iris', 'push', 'deal', 'iris', 'columns', 'iris', 'deal'];
  const TDUR = { iris: .95, columns: .85, deal: .8, push: .75 };
  const inOut = x => x < .5 ? 16 * x ** 5 : 1 - Math.pow(-2 * x + 2, 5) / 2;            // quint in-out: moving between positions
  const outQ = x => 1 - Math.pow(1 - Math.min(1, Math.max(0, x)), 5);                   // quint out: arriving
  const land = x => { const c = 1.1, y = x - 1; return 1 + (c + 1) * y * y * y + c * y * y; };   // back out: a card that lands
  function build() {
    scenes = POSTERS.map(make => {
      S = { g: el('g'), dyn: [], ins: [] }; svg.append(S.g);
      try { make(); } catch (e) { report(e); S.g.replaceChildren(); S.dyn = []; S.ins = []; add(el('rect', { x: -B, y: -B, width: W + 2 * B, height: H + 2 * B, fill: BG })); }
      // build-ins: masks for type, a draw direction for rules
      S.ins.forEach(x => {
        if (x.tagName === 'text') {
          let bb; try { bb = x.getBBox(); } catch (e) { return; } if (!bb.height) return;   // some browsers throw on unrendered text
          const id = uid + 'm' + Math.random().toString(36).slice(2, 8), cp = el('clipPath', { id });
          cp.append(el('rect', { x: -B - 200, y: bb.y - 6, width: W + 2 * B + 400, height: bb.height + 12 }));   // vertical only: counters grow, labels move
          const wrap = el('g', { 'clip-path': `url(#${id})` }); x.replaceWith(wrap); wrap.append(cp, x);
          x._kind = 'mask'; x._h = bb.height + 12;
        } else if (x.tagName === 'rect' && +x.getAttribute('height') <= 2 && +x.getAttribute('width') > 40) {
          x._kind = 'rule'; x._x2 = +x.getAttribute('x') + +x.getAttribute('width');
        } else x._kind = 'lift';
      });
      S.g.style.display = 'none'; return S;
    });
    const defs = el('defs');
    const pat = el('pattern', { id: uid + 'g', width: 512, height: 512, patternUnits: 'userSpaceOnUse' }); grainPat = pat;
    const img = el('image', { width: 512, height: 512, href: grainTile() }); img.setAttributeNS('http://www.w3.org/1999/xlink', 'xlink:href', grainTile());
    pat.append(img); defs.append(pat);
    const blur = el('filter', { id: uid + 's', x: '-20%', y: '-20%', width: '140%', height: '140%' }); blur.append(el('feGaussianBlur', { stdDeviation: 22 })); defs.append(blur);
    clipEl = el('clipPath', { id: uid + 'c' });
    clipRect = el('rect'); clipPath = el('path'); clipCols = Array.from({ length: 6 }, () => el('rect'));
    defs.append(clipEl); svg.prepend(defs);
    shadow = el('rect', { x: 0, y: 24, width: W, height: H, fill: INK, opacity: 0, filter: `url(#${uid}s)` }); svg.append(shadow);
    grain = el('rect', { x: -B, y: -B, width: W + 2 * B, height: H + 2 * B, fill: `url(#${uid}g)`, 'pointer-events': 'none' });
    grain.style.mixBlendMode = 'overlay'; grain.setAttribute('opacity', .2); svg.append(grain);
  }
  const useClip = (...nodes) => { if (clipEl.firstChild !== nodes[0] || clipEl.childNodes.length !== nodes.length) clipEl.replaceChildren(...nodes); };
  const reset = g => { g.removeAttribute('transform'); g.removeAttribute('clip-path'); };
  let shown = -1, under = -1;
  let lastNow = 0, slow = 0;
  function draw(TT) {
    if (!globalThis.WHEEP_RENDER && typeof performance !== 'undefined') {
      const now = performance.now(), gap = now - lastNow; lastNow = now;
      if (gap > 120 && gap < 1500) { if (++slow >= 12 && !globalThis.WHEEP_CALM) { globalThis.WHEEP_CALM = true; console.warn('wheep: a slow device, the type holds still'); } }
      else if (gap < 50) slow = Math.max(0, slow - .2);
    }
    try { drawFrame(TT); } catch (e) { report(e); }
  }
  function drawFrame(TT) {
    if (!scenes) build();
    const step = Math.floor(sWrap(TT) * FPS);
    if (step === lastStep) return;   // same frame: nothing to redraw
    lastStep = step;
    TT = step / FPS;
    grainPat.setAttribute('patternTransform', `translate(${Math.round(sHash(step, 1.7) * 512)} ${Math.round(sHash(step, 3.1) * 512)}) scale(${GRAIN_SCALE})`);   // the paper boils
    let i = 0; while (i < NSC - 1 && TT >= SCENES[i + 1]) i++;
    const sc = scenes[i], u = Math.max(0, TT - SCENES[i]);
    if (i !== shown) {   // the new poster goes on top; the one it covers stays visible under it until the cut is done
      if (under >= 0 && under !== shown) { scenes[under].g.style.display = 'none'; reset(scenes[under].g); }
      under = shown; shown = i;
      sc.g.style.display = '';
      svg.insertBefore(shadow, grain); svg.insertBefore(sc.g, grain);
    }
    const kind = TRANS[i], D = TDUR[kind], q = Math.min(1, u / D), cutting = q < 1 && under >= 0 && under !== i;
    const ug = cutting ? scenes[under].g : null, cx = W / 2, cy = H / 2, X0 = -B, Y0 = -B, WW = W + 2 * B, HH = H + 2 * B;
    shadow.setAttribute('opacity', 0);
    if (cutting) {
      ug.style.display = '';
      sc.g.setAttribute('clip-path', `url(#${uid}c)`);
      if (kind === 'iris') {
        // the feeling's plain shape (k 0, no valleys) opens from the centre; its narrowest reach is .47 of its radius
        // (the trapezoid), so 1.2 × the diagonal covers the corners before the cut ends
        const p = inOut(q), r = 30 + p * (Math.hypot(WW, HH) * 1.2);
        clipPath.setAttribute('d', shapePath(n, 0, r, cx, cy, p * .6)); useClip(clipPath);
        sc.g.removeAttribute('transform');
        ug.setAttribute('transform', `translate(${cx} ${cy}) scale(${(1 + .06 * p).toFixed(4)}) translate(${-cx} ${-cy})`);   // the old one pushes back
      } else if (kind === 'columns') {
        // six columns of the grid, right to left, each falling in with its own ease
        // the columns are the poster's own sixths; the outer two run on to the screen edges
        const cw = W / 6;
        clipCols.forEach((r, j) => {
          const v = outQ((q * D - j * .07) / (D - .35)), x0 = j === 5 ? -B : W - (j + 1) * cw, x1 = j === 0 ? W + B : W - j * cw;
          r.setAttribute('x', x0 - .5); r.setAttribute('width', x1 - x0 + 1); r.setAttribute('y', Y0); r.setAttribute('height', HH * v);
        });
        useClip(...clipCols);
        sc.g.removeAttribute('transform');
        ug.setAttribute('transform', `translate(0 ${(60 * outQ(q)).toFixed(1)})`);
      } else if (kind === 'push') {
        // forward in Hebrew is to the left: the new poster comes from the left, the old one leaves right, slower (parallax)
        const p = inOut(q), off = (W + B) * (1 - p);
        clipRect.setAttribute('x', X0); clipRect.setAttribute('y', Y0); clipRect.setAttribute('width', WW); clipRect.setAttribute('height', HH); useClip(clipRect);
        sc.g.setAttribute('transform', `translate(${(-off).toFixed(1)} 0)`);
        ug.setAttribute('transform', `translate(${(W * .35 * p).toFixed(1)} 0)`);
      } else {   // deal
        const p = land(q), k = 1 - p;
        clipRect.setAttribute('x', 0); clipRect.setAttribute('y', 0); clipRect.setAttribute('width', W); clipRect.setAttribute('height', H); useClip(clipRect);
        const tf = `translate(${(-60 * k).toFixed(1)} ${(H * .85 * k).toFixed(1)}) rotate(${(-9 * k).toFixed(2)} ${cx} ${cy})`;
        sc.g.setAttribute('transform', tf);
        shadow.setAttribute('transform', tf); shadow.setAttribute('opacity', (.4 * Math.max(0, Math.min(1, k * 3))).toFixed(3));
        ug.setAttribute('transform', `translate(${cx} ${cy}) scale(${(1 - .035 * (1 - k)).toFixed(4)}) translate(${-cx} ${-cy})`);
      }
    } else {
      // a dealt card is the frame while it flies; after it lands its ground runs out to the real edge (phone, kiosk)
      const g = kind === 'deal' && B ? outQ((u - D) / .35) : 1;
      if (g < 1 && under >= 0 && under !== i) {
        clipRect.setAttribute('x', -B * g); clipRect.setAttribute('y', -B * g); clipRect.setAttribute('width', W + 2 * B * g); clipRect.setAttribute('height', H + 2 * B * g);
        useClip(clipRect); sc.g.setAttribute('clip-path', `url(#${uid}c)`); sc.g.removeAttribute('transform');
      } else {
        reset(sc.g);
        if (under >= 0 && under !== i) { scenes[under].g.style.display = 'none'; reset(scenes[under].g); under = -1; }
      }
    }
    // build-ins start as the cut settles
    const b0 = under >= 0 && under !== i ? D * .45 : .1;
    sc.ins.forEach(x => {
      const v = outQ((u - b0 - +x.dataset.i * STAG) / IN);
      if (x._kind === 'mask') { x.setAttribute('transform', `translate(0 ${((1 - v) * x._h).toFixed(1)})`); x.setAttribute('opacity', v > 0 ? 1 : 0); }
      else if (x._kind === 'rule') x.setAttribute('transform', `translate(${x._x2} 0) scale(${v.toFixed(4)} 1) translate(${-x._x2} 0)`);
      else { x.setAttribute('opacity', v.toFixed(3)); x.setAttribute('transform', `translate(0 ${((1 - v) * 24).toFixed(1)})`); }
    });
    sc.dyn.forEach(f => { try { f(u, TT); } catch (e) { report(e); } });
  }
  return { draw, day };
}

if (typeof module !== 'undefined') module.exports = { createStory, LAYOUT, WHEEP_TYPES };
