// WHEEP prototype: tabs, forecast content, map, trends, profile. All data is demo data.
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* ── micro-interactions: everything that changes says so, briefly ── */
  const fx = (el, cls) => { if (!el || reduced) return; el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); el.addEventListener('animationend', () => el.classList.remove(cls), { once: true }); };
  const countTo = (el, from, to, ms = 700) => {
    if (!el) return;
    if (reduced || from === to) { el.textContent = to.toLocaleString('he-IL'); return; }
    const t0 = performance.now();
    const step = (t) => { const k = Math.min(1, (t - t0) / ms), e = 1 - (1 - k) ** 4; el.textContent = Math.round(from + (to - from) * e).toLocaleString('he-IL'); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  };
  // the points fly from where they were earned to the stars tab
  const flyPts = (txt, from) => {
    if (reduced) return;
    const ph = document.querySelector('.phone'), box = ph.getBoundingClientRect(), sc = box.width / ph.offsetWidth || 1;
    const tab = document.querySelector('#tab-gain'), src = (from && from.offsetParent ? from : tab).getBoundingClientRect(), dst = tab.getBoundingClientRect();
    const el = document.createElement('span');
    el.className = 'fly-pts num'; el.textContent = txt;
    el.style.left = `${(src.left + src.width / 2 - box.left) / sc}px`; el.style.top = `${(src.top + src.height / 2 - box.top) / sc}px`;
    el.style.setProperty('--dx', `${(dst.left + dst.width / 2 - src.left - src.width / 2) / sc}px`);
    el.style.setProperty('--dy', `${(dst.top + dst.height / 2 - src.top - src.height / 2) / sc}px`);
    ph.appendChild(el);
    el.addEventListener('animationend', () => ph.removeChild(el), { once: true });
  };
  // WHEEP palette: five feelings, five colours, read from shape.js (EMO). Colour means a feeling, never decoration;
  // UI, people and stars stay neutral. Mirrored as --m-* in wheep.css.
  const KEYS = Object.keys(EMO);                                   // joy, cry (sadness), shame, anger, fear (anxiety)
  const PAL = { ...Object.fromEntries(KEYS.map((k) => [k, EMO[k].c])), mute: '#B0AEAB', person: '#2F2B25' };
  /* one shape language (shape.js): every feeling has its own family (n = EMO[x].n) in six stages.
     k = 0 the plain base shape (shown) … 1 its extreme, sharp or choked (held in). Holding in is a stage, not a colour:
     wherever there is data (out %, a tagged moment) the shape takes its stage from the data. */
  const FN = Object.fromEntries(KEYS.map((k) => [k, EMO[k].n]));
  const ID_K = .4;   // no data: the third stage, where each family reads on its own even at 14 px
  // success moves the shape: k is the target, SHAPE_K the drawn value; morph() eases one toward the other
  const SHAPE_K = new Map();
  const shapeEl = (id, n, k, r, cx, cy, fill, extra = '') => {
    const k0 = SHAPE_K.get(id) ?? k;
    return `<path data-id="${id}" data-n="${n}" data-k="${k.toFixed(3)}" data-r="${r}" data-cx="${cx}" data-cy="${cy}" d="${shapePath(n, k0, r, cx, cy, 0, 120)}" fill="${fill}"${extra}/>`;
  };
  const fig = (key, color, cls = 'fig', x, y, size = 48, k = ID_K, tag = '') => {
    const pos = x == null ? '' : ` x="${x}" y="${y}" width="${size}" height="${size}"`;
    return `<svg class="${cls}" viewBox="-52 -52 104 104"${pos} aria-hidden="true">${shapeEl(`${cls}:${key}:${x ?? ''}${tag}`, FN[key], k, 50, 0, 0, color)}</svg>`;
  };

  // the morph: every visible shape eases toward its target sharpness and keeps a slow breath, so none ever freezes
  const morph = (t) => {
    $$('.screen:not([hidden]) path[data-k], .setup:not([hidden]) path[data-k], .talk-sheet:not([hidden]) path[data-k]').forEach((p) => {
      const id = p.dataset.id, tgt = +p.dataset.k;
      let cur = SHAPE_K.get(id) ?? tgt;
      cur = reduced ? tgt : cur + (tgt - cur) * .045;
      SHAPE_K.set(id, cur);
      const ph = [...id].reduce((h, ch) => (h * 31 + ch.charCodeAt(0)) % 997, 7) / 997 * 2 * Math.PI;
      const k = reduced ? cur : Math.min(1, Math.max(0, cur + .035 * Math.sin(t / 1100 + ph)));
      p.setAttribute('d', shapePath(+p.dataset.n, k, +p.dataset.r, +p.dataset.cx, +p.dataset.cy, 0, 120));
    });
    requestAnimationFrame(morph);
  };
  requestAnimationFrame(morph);

  /* ── the logo: lowercase wheep in Greta, plus the shape mark. It never holds one form. ── */
  const LOGO = ['cry', 'joy', 'fear', 'anger', 'shame'];
  // hold a feeling for 55% of its beat, then change over the other 45%
  const logoState = (t) => {
    const pos = (t / 4200) % LOGO.length, i = Math.floor(pos), f = pos - i;
    const A = LOGO[i], B = LOGO[(i + 1) % LOGO.length], m = f < .55 ? 0 : (f - .55) / .45, e = m * m * m * (m * (6 * m - 15) + 10);   // smootherstep
    return { nA: FN[A], nB: FN[B], e, k: .5 + .5 * Math.sin(t / 2200), c: mixHex(PAL[A], PAL[B], e), t };
  };
  const mixHex = (x, y, e) => '#' + [1, 3, 5].map((j) => Math.round(parseInt(x.substr(j, 2), 16) * (1 - e) + parseInt(y.substr(j, 2), 16) * e).toString(16).padStart(2, '0')).join('');
  // one family melts into the next point by point (both outlines are sampled at the same angles)
  const nums = (d) => d.match(/-?[\d.]+/g).map(Number);
  const logoPath = (s, R = 50, rot = 0, steps = 240) => {
    const A = nums(shapePath(s.nA, s.k, R, 0, 0, rot, steps)), B = s.e ? nums(shapePath(s.nB, s.k, R, 0, 0, rot, steps)) : A;
    return A.reduce((d, v, j) => d + (j % 2 ? ' ' : j ? 'L' : 'M') + (v + (B[j] - v) * s.e).toFixed(2), '') + 'Z';
  };
  $$('[data-logo]').forEach((el) => { el.innerHTML = `<svg viewBox="-52 -52 104 104" aria-hidden="true"><path/></svg><span class="lk-word">${[...'wheep'].map((c, j) => `<span style="--i:${j}">${c}</span>`).join('')}</span>`; });
  // every lockup shares the font and the letters, so one visible word gives the width (in em) for all of them
  document.fonts.ready.then(() => {
    const words = $$('[data-logo] .lk-word'), w = words.find((x) => x.offsetParent);
    if (!w) return;
    [...w.children].forEach((s) => { s.style.fontVariationSettings = "'wght' 100"; });
    const em = (w.getBoundingClientRect().width / parseFloat(getComputedStyle(w).fontSize) + .04).toFixed(3);
    words.forEach((x) => { x.style.width = `${em}em`; });
  });
  const paintLogo = (t) => {
    const s = logoState(t), d = logoPath(s, 50, t / 12000);
    $$('[data-logo] path, [data-mark] path').forEach((p) => { p.setAttribute('d', d); p.setAttribute('fill', s.c); });
    $$('[data-logo] .lk-word').forEach((w) => [...w.children].forEach((sp, j) => { sp.style.fontVariationSettings = `'wght' ${(100 * (.5 - .5 * Math.sin(t / 1700 - j * .55))).toFixed(1)}`; }));
    if (introT0 != null) {
      const p = Math.min(1, Math.max(0, (t - introT0 - 150) / 1500)), e = 1 - (1 - p) ** 4;
      $('#su-splash path').setAttribute('d', logoPath({ ...s, k: 1 - e * (1 - s.k) }, 50 * e, t / 12000 - (1 - e) * Math.PI));
      if (p === 1) introT0 = null;
    }
    if (!reduced) requestAnimationFrame(paintLogo);
  };
  let introT0 = null;
  requestAnimationFrame(paintLogo);
  const SECOLO_SEL = '.page-title, .dnav-day > span, .su-h, .panel-h, .ab-title, .call-name, .metric b, .gain-bal b, .post-stats dd, .emo-det .panel-val b, .dial-read b, .rings-mid b, .emo-h, .talk-h, .ts-h, .more > summary span';
  let secTick = 0;
  const secolo = () => {
    secTick++;
    $$(SECOLO_SEL).forEach((el) => {
      if (!el.offsetParent) return;
      // split any fresh text (the app rewrites numbers) into one span per letter
      [...el.childNodes].forEach((nd) => {
        if (nd.nodeType !== 3 || !nd.textContent.trim()) return;
        // one inline wrapper per text run, so a flex heading still sees one item
        const wrap = document.createElement('span'); wrap.className = 'sw';
        [...nd.textContent].forEach((ch) => {
          if (ch === ' ') { wrap.append(' '); return; }
          const s = document.createElement('span'); s.className = `sl c${19 + Math.floor(Math.random() * 4)}`; s.textContent = ch; wrap.append(s);
        });
        nd.replaceWith(wrap);
      });
      if (reduced) return;
      // each letter snaps on its own beat: a quarter of them every 100 ms, so every letter every 0.4 s
      el.querySelectorAll(':scope > .sw > .sl').forEach((s, i) => {
        if ((i + secTick) % 4) return;
        const cur = +s.className.slice(-2); let nx = 19 + Math.floor(Math.random() * 3); if (nx >= cur) nx++;
        s.className = `sl c${nx}`;
      });
    });
  };
  setInterval(secolo, 100);

  // static shapes in the markup (the necklace's pendant): "n k r cx cy"
  $$('[data-shape]').forEach((p) => { const [n, k, r, cx, cy] = p.dataset.shape.split(' ').map(Number); p.setAttribute('d', shapePath(n, k, r, cx, cy)); });

  const GHOST = { today: FN.anger, emo: FN.fear, crew: FN.joy, gain: FN.joy, trends: FN.cry, profile: FN.shame };
  Object.entries(GHOST).forEach(([id, n]) => {
    const sc = $(`#screen-${id}`); if (!sc) return;
    sc.insertAdjacentHTML('afterbegin', `<svg class="ghost" viewBox="-52 -52 104 104" aria-hidden="true">${shapeEl(`ghost:${id}`, n, .5, 50, 0, 0, '#26221C')}</svg>`);
  });
  const ghostK = (id, k, n) => { const p = $(`[data-id="ghost:${id}"]`); if (!p) return; p.dataset.k = Math.min(1, Math.max(0, k)).toFixed(3); if (n) p.dataset.n = n; };

  /* ── device scaling (desktop presentation) ── */
  const device = $('#device');
  const fit = () => {
    if (innerWidth <= 500) { device.style.transform = ''; return; }
    device.style.transform = `scale(${Math.min(1, (innerHeight - 32) / 868, (innerWidth - 32) / 414)})`;
  };
  addEventListener('resize', fit); fit();

  // a feeling's mark in a list: its family, at the stage the moment was held at
  const glyph = (key, cls = 'glyph', held = ID_K, tag = '') => fig(key, PAL[key], cls, undefined, undefined, 48, held, tag);
  // a flat shape of one feeling; round 1 = shown (base shape) … 0 = held in (the extreme)
  let miniN = 0;
  const mini = (round, cls = 'mini', dashed = false, label = '', key = 'cry', fill = PAL[key], id = `${cls}:${key}:${++miniN}`) =>
    `<svg class="${cls}" viewBox="0 0 48 48" ${label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"'}>${shapeEl(id, FN[key], 1 - round, 19, 24, 24, fill, dashed ? ' opacity=".4"' : '')}</svg>`;
  // the six stages of one feeling, the current one lit: shown on the right, held in on the left
  const stageRow = (key, k) => {
    const cur = Math.round(Math.min(1, Math.max(0, k)) * 5);
    return `<ol class="stages" aria-label="שלב ${cur + 1} מתוך 6">${STAGE_K.map((sk, i) => `<li${i === cur ? ' class="is-on"' : ''}>${fig(key, PAL[key], 'fig', undefined, undefined, 48, sk, `:st${i}`)}</li>`).join('')}</ol>
      <p class="stages-axis"><span>יצא החוצה</span><b>שלב <span class="num">${cur + 1}</span> מתוך <span class="num">6</span></b><span>נשאר בפנים</span></p>`;
  };

  /* ── the 16 days: 3.12 (last cry) → 18.12 (forecast); index 12 is today ── */
  const DAYS = ['ה׳ 3.12', 'ו׳ 4.12', 'ש׳ 5.12', 'א׳ 6.12', 'ב׳ 7.12', 'ג׳ 8.12', 'ד׳ 9.12', 'ה׳ 10.12',
    'ו׳ 11.12', 'ש׳ 12.12', 'א׳ 13.12', 'ב׳ 14.12', 'ג׳ 15.12', 'ד׳ 16.12', 'ה׳ 17.12', 'ו׳ 18.12'];
  const TODAY = 12;
  const FLOW = [1, .72, .5, .36, .27, .21, .17, .14, .12, .1, .09, .08, .07, .07, .08, .62];
  const mpl = (p) => Math.round((p - 1000) * 25);            // MPL · מדד לחץ גבריות, 0–1000
  const BARO = [1009, 1011, 1013, 1014, 1016, 1018, 1020, 1022, 1024, 1025, 1027, 1029, 1031, 1032, 1033, 1018];
  const at = (arr, d) => { const i = Math.max(0, Math.min(arr.length - 1, d)), a0 = Math.floor(i), a1 = Math.min(arr.length - 1, a0 + 1); return arr[a0] + (arr[a1] - arr[a0]) * (i - a0); };
  const flowAt = (d) => at(FLOW, d);
  // the composite of the four measures per day (crying is one of four)
  const DAYR = [.86, .7, .58, .5, .46, .3, .36, .4, .27, .44, .2, .3, .33, .34, .36, .66];
  const roundAt = (d) => at(DAYR, d);
  const stateWord = (r) => (r > .7 ? 'לחץ נמוך' : r > .35 ? 'לחץ בינוני' : 'לחץ גבוה');

  // December 2026, by date. Every marked day carries its feeling (g), the stage it was held at (k) and one line of context.
  const DAYLOG = {
    3:  { g: 'cry', k: .05, text: '11 דק׳ בכי · ברמזור בדרך הביתה.' },
    6:  { g: null, gap: true, text: 'החיישן הוסר בין 02:10 ל-07:40. לא תויג.' },
    8:  { g: 'anger', k: .9, text: 'כעס מופנם · ישיבת צוות.' },
    9:  { g: 'cry', unverified: true },
    10: { g: 'shame', k: .9, text: 'בושה ×2 · "הכל טוב, אחי".' },
    11: { g: 'fear', k: 1, text: 'חרדה ×3 · ארוחת שישי. לא אמרת כלום.' },
    13: { g: 'anger', k: .95, text: 'כעס מופנם · 40 דקות בפקק באיילון.' },
    14: { g: 'cry', k: .85, text: 'עצב · אבא שאל מה נשמע. "סבבה".' },
    15: { g: 'fear', k: .8, text: 'חרדה ×2 · עד עכשיו.' },
    18: { g: null, d: 'cry', fc: true, text: 'תחזית · 60% · ארוחת ערב משפחתית.' },
  };
  // the feeling that led each day: the one that was logged, else what the necklace read most
  const domOf = (date) => DAYLOG[date]?.g || DAYLOG[date]?.d || ['fear', 'shame', 'anger', 'joy', 'fear'][date % 5];

  /* ── today: 7-day forecast (the chance of crying) ── */
  const DAYROWS = [
    ['היום', 'clear', 5, 1024, 1031, 1031, ''],
    ['ד׳', 'cloud', 10, 1026, 1033],
    ['ה׳', 'cloud', 20, 1028, 1035],
    ['ו׳', 'rain', 60, 1012, 1034, null, 'ארוחת ערב משפחתית', 'cry'],
    ['ש׳', 'drizzle', 35, 1008, 1020],
    ['א׳', 'cloud', 15, 1010, 1018],
    ['ב׳', 'cloud', 10, 1012, 1019],
  ];
  // one encoding per row: the shape and its chance; the cause in the hand's mark
  $('#days').innerHTML = DAYROWS.map(([n, k, p, lo, hi, now, why, g]) => `
    <li><span class="d-name">${n}</span>${mini(Math.min(1, p / 60), 'mini mini-f', n !== 'היום', `${p}% סיכוי לבכי`, 'cry')}
      <span class="d-pct num${p < 15 ? ' is-low' : ''}">${p}%</span>
      <span class="d-why">${why ? `${g ? glyph(g, 'glyph glyph-cause') : ''}${why}` : ''}</span></li>`).join('');

  /* ── alert expand ── */
  const alertBtn = $('#alert');
  alertBtn.addEventListener('click', () => {
    const open = alertBtn.getAttribute('aria-expanded') === 'true';
    alertBtn.setAttribute('aria-expanded', String(!open));
    $('#alert-more').hidden = open;
  });

  /* ── tabs ── */
  const tabs = $$('[role="tab"]');
  const show = (name, focusTab = false) => {
    tabs.forEach((t) => {
      const on = t.dataset.tab === name;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      if (on && focusTab) t.focus();
    });
    $$('.screen').forEach((s2) => {
      const on = s2.id === `screen-${name}`;
      if (on && s2.hidden) {
        s2.hidden = false;
        s2.classList.remove('is-entering'); void s2.offsetWidth; s2.classList.add('is-entering');
        s2.scrollTop = 0;
      } else if (!on) s2.hidden = true;
      $('.phone').classList.remove('is-scrolled');
      $('.phone').classList.toggle('on-today', name === 'today');
      $('.phone').classList.toggle('on-profile', name === 'profile');
    });
    if (name === 'trends') drawTrends();
  };
  tabs.forEach((t) => t.addEventListener('click', () => show(t.dataset.tab)));
  $('.tabbar').addEventListener('keydown', (e) => {
    const i = tabs.findIndex((t) => t.getAttribute('aria-selected') === 'true');
    const step = { ArrowLeft: 1, ArrowRight: -1 }[e.key]; // RTL: left is "next"
    if (step) { e.preventDefault(); show(tabs[(i + step + tabs.length) % tabs.length].dataset.tab, true); }
  });
  $$('[data-go]').forEach((b) => b.addEventListener('click', () => show(b.dataset.go)));

  const wetness = (d) => Math.max(0, Math.min(1, (flowAt(d) - .08) / .55));

  /* ── "מה זה WHEEP": the info button opens the explanation ── */
  const intro = $('#intro');
  const openInfo = () => {
    intro.hidden = false;
    intro.classList.add('is-info', 'is-midnight', 'is-about');
    $('#ab-go').focus({ preventScroll: true });
  };
  const closeIntro = () => {
    intro.hidden = true;
    intro.classList.remove('is-info');
    if (location.hash === '#about') history.replaceState(null, '', location.pathname + location.search);
    $('.screen:not([hidden])').focus({ preventScroll: true });
  };
  $('#ab-go').addEventListener('click', closeIntro);
  intro.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeIntro(); });
  $('#info-btn').addEventListener('click', openInfo);
  // the explanation is the system itself: five feelings, six stages each
  $('#ab-sys').innerHTML = KEYS.map((key) => `<li><span>${EMO[key].he}</span>${STAGE_K.map((sk, i) => fig(key, PAL[key], 'fig', undefined, undefined, 48, sk, `:ab${i}`)).join('')}</li>`).join('');

  // deep links for presenting and recording: #trends, #profile, #about
  const fromHash = () => {
    const h = location.hash.slice(1);
    if (h === 'about') return openInfo();
    if (h && $(`#screen-${h}`)) show(h);
  };
  addEventListener('hashchange', fromHash);
  // the info button steps aside once a screen scrolls, so it never sits on top of content
  $$('.screen').forEach((sc) => sc.addEventListener('scroll', () => $('.phone').classList.toggle('is-scrolled', sc.scrollTop > 24), { passive: true }));

  /* ── what the man inside needs (said in the third person on purpose: the app keeps him like a pet) ── */
  const NEEDS = [{ id: 'talk', v: 20 }, { id: 'move', v: 45 }, { id: 'sleep', v: 35 }, { id: 'write', v: 10 }];
  const needsAvg = () => NEEDS.reduce((n, x) => n + x.v, 0) / NEEDS.length / 100;
  const NEEDS0 = needsAvg();
  const care = () => Math.max(0, needsAvg() - NEEDS0) * .6;


  /* ── five feelings, five goals: how many of each were shown this week, out of how many were felt ── */
  const WEEK = { joy: [5, 6], cry: [0, 1], shame: [1, 4], anger: [1, 3], fear: [1, 5] };   // [shown, felt]
  const GOALN = { joy: 'שמחה שהראית', cry: 'בכי', shame: 'בושה שסיפרת', anger: 'כעס ששיתפת', fear: 'חרדה שאמרת בקול' };
  const SUB = { cry: '1 לא מאומת' };
  const outWeek = (k) => Math.max(.06, WEEK[k][0] / WEEK[k][1]);
  const leftIn = (k) => { const n = WEEK[k][1] - WEEK[k][0]; return n === 0 ? 'הכל יצא' : n === 1 ? '1 נשאר בפנים' : `${n} נשארו בפנים`; };
  const composite = () => KEYS.reduce((n, k) => n + outWeek(k), 0) / KEYS.length;
  // designed for five: the feeling that is most held in leads on a wide card, the other four sit two by two
  const renderMetrics = () => {
    const prev = Object.fromEntries($$('#metric-grid .metric').map((li) => [li.dataset.k, li.querySelector('b').textContent]));
    const order = KEYS.slice().sort((a, b) => outWeek(a) - outWeek(b));
    $('#metric-grid').innerHTML = order.map((k, i) => `
      <li class="metric${i ? '' : ' is-top'}" data-k="${k}" style="--mc:${PAL[k]}">${fig(k, PAL[k], 'fig metric-shape', undefined, undefined, 48, 1 - WEEK[k][0] / WEEK[k][1])}
        <span class="m-name">${GOALN[k]}</span><b class="num">${WEEK[k][0]}/${WEEK[k][1]}</b>
        <span class="m-bar" aria-hidden="true"><i style="width:${Math.round(outWeek(k) * 100)}%"></i></span>
        <small><span>${SUB[k] || leftIn(k)}</span>${i ? '' : '<span class="m-goal">הכי בפנים השבוע</span>'}</small></li>`).join('');
    $$('#metric-grid .metric').forEach((li) => { if (prev[li.dataset.k] && prev[li.dataset.k] !== li.querySelector('b').textContent) fx(li, 'is-up'); });
    const m = liveMpl();
    ghostK('today', m / 1000);
    if (isToday()) { paintDialNums(true); coachLine(); }
    // every 25 MPL let go of is worth 10 points
    if (m <= lastMpl - 25) { const steps = Math.floor((lastMpl - m) / 25); earn(`MPL ירד ב-${steps * 25}`, steps * 10); lastMpl -= steps * 25; }
  };

  /* ── the tracker's rings ──
     A performance tracker opens on concentric rings and one big number. WHEEP keeps the rings
     and changes what fills them: one ring per feeling, filled by how much of it was shown. */
  let shapeDay = TODAY, lastMpl = 775;
  const heroTarget = () => Math.min(1, composite() + care());
  const H0 = composite();
  // MPL today moves with everything he does: talks, care, whatever got out
  const liveMpl = () => Math.max(0, Math.min(1000, Math.round(775 - (heroTarget() - H0) * 700)));
  const curTarget = () => (Math.round(shapeDay) === TODAY ? heroTarget() : roundAt(shapeDay));
  const isToday = () => Math.round(shapeDay) === TODAY;
  const mplNow = () => (isToday() ? liveMpl() : mpl(at(BARO, shapeDay)));
  // crying against the weekly goal: 3.12 was the full cry, today nothing has come out
  const cryNow = () => Math.max(0, Math.round((flowAt(shapeDay) - .07) / .93 * 100));
  // how much of feeling k was shown on the day in view, 0–1 (today: this week's count, lifted by what he does)
  const outAt = (k) => {
    const v = outWeek(k) * curTarget() / composite();
    return Math.min(1, k === 'cry' ? Math.max(v, cryNow() / 100) : v);
  };
  const DIALS = KEYS.map((k) => ({ id: k, name: EMO[k].he, unit: '%', frac: () => outAt(k), round: () => outAt(k), val: () => String(Math.round(outAt(k) * 100)) }));
  // a tracker ring, as on the wrist and in the health app: thin track, thick round-capped arc, number inside.
  // Bouba/Kiki lives in the arc's line itself: a saw edge while the measure is held in, a clean stroke once it gets out.
  const RING = 44, TEETH = 44;
  const ringArc = (frac, round, phase = 0, r0 = RING, c = 60, amp0 = 3.4, teeth = TEETH) => {
    const f = Math.max(0, Math.min(.999, frac));
    if (f < .004) return '';
    const amp = Math.max(0, 1 - round) * amp0, N = Math.max(8, Math.round(240 * f));
    let d = '';
    for (let j = 0; j <= N; j++) {
      const a = -Math.PI / 2 + (j / N) * f * Math.PI * 2;
      const u = (j / N) * f * teeth * 2 + phase;
      const r = r0 + amp * (Math.abs((u % 2 + 2) % 2 - 1) * 2 - 1);   // triangle wave: the teeth
      d += `${j ? 'L' : 'M'}${(c + r * Math.cos(a)).toFixed(2)} ${(c + r * Math.sin(a)).toFixed(2)}`;
    }
    return d;
  };
  // five concentric rings, outside in: joy, sadness, shame, anger, anxiety. Each ring, its legend and its mark share
  // the feeling's colour; the mark at the head of the ring moves along the six stages as the ring fills.
  const RCOL = PAL;
  const RR = [112, 97, 82, 67, 52], RC0 = 120;
  $('#dials').innerHTML = `
    <button type="button" class="rings-btn" id="rings-btn" aria-label="מגמות">
      <svg class="rings-svg" viewBox="0 0 240 240" aria-hidden="true">
        ${DIALS.map((g, i) => `<g class="ring" data-ring="${g.id}" style="--rc:${RCOL[g.id]}">
          <circle class="ring-track" cx="${RC0}" cy="${RC0}" r="${RR[i]}"/>
          <path class="ring-ol"/><path class="ring-arc"/>
          ${fig(g.id, '#16130F', 'ring-icon', RC0 - 5.5, RC0 - RR[i] - 5.5, 11)}
        </g>`).join('')}
      </svg>
      <span class="rings-mid"><b class="num" id="rings-mpl">775</b><small>MPL</small></span>
    </button>
    <ul class="ring-legend">${DIALS.map((g) => `
      <li><button type="button" class="dial" data-dial="${g.id}" style="--rc:${RCOL[g.id]}">
        ${fig(g.id, RCOL[g.id], 'fig dial-fig', undefined, undefined, 48, 1 - g.round())}
        <span class="dial-read"><b class="num" id="dial-${g.id}">${g.val()}</b><small class="num">${g.unit}</small></span>
        <span class="dial-name">${g.name}</span>
      </button></li>`).join('')}
    </ul>`;
  const dialEls = DIALS.map((g, i) => {
    const li = $(`[data-dial="${g.id}"]`), ring = $(`[data-ring="${g.id}"]`);
    return { g, r: RR[i], cur: g.round(), fr: g.frac(), arc: $('.ring-arc', ring), ol: $('.ring-ol', ring), num: $('.dial-read b', li), li, ic: $('.ring-icon path', ring), lf: $('.dial-fig path', li) };
  });
  // as in the tracker: the rings, or any reading, open the deep dive (the trends)
  [$('#rings-btn'), ...dialEls.map((D) => D.li)].forEach((b) => b.addEventListener('click', () => show('trends')));
  const paintDialNums = (animate = false) => {
    $('#rings-mpl').textContent = mplNow();
    dialEls.forEach((D) => {
      const v = D.g.val();
      D.li.setAttribute('aria-label', `${D.g.name}: ${v}% יצא החוצה · מגמות`);
      if (D.num.textContent === v) return;
      if (animate) countTo(D.num, +D.num.textContent, +v);
      else D.num.textContent = v;
    });
  };
  const frame = (t) => {
    if (!$('#screen-today').hidden) dialEls.forEach((D, i) => {
      D.cur += (D.g.round() - D.cur) * .08; D.fr += (D.g.frac() - D.fr) * .1;
      const d = ringArc(D.fr, 1, 0, D.r, RC0, 0);                    // a clean, still arc: the reading, nothing else
      D.arc.setAttribute('d', d); D.ol.setAttribute('d', d);
      D.ic.dataset.k = D.lf.dataset.k = (1 - D.cur).toFixed(3);      // the feeling's mark moves toward its base shape as the ring fills
    });
    else dialEls.forEach((D) => { D.cur = D.g.round(); D.fr = D.g.frac(); });
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);

  /* ── the day's log: like "activity detected", each line arrives on its own ── */
  const LOG = [
    ['08:40', 'fear', 'חרדה', 'הודעה מהבנק', '6 דק׳', .8],          // [time, feeling, what, context, value, held in 0–1]
    ['10:20', 'anger', 'כעס מופנם', 'ישיבת צוות', '14 דק׳', .92],
    ['13:10', 'cry', 'דמעה?', '0.4 מ״ל · לא מאומת', null, .45],
    ['17:45', 'joy', 'שמחה', 'הבן צחק בטלפון', '2 דק׳', .1],
    ['19:40', 'shame', 'בושה שנבלעה', 'מיכל שאלה איך היה היום', '3 דק׳', 1],
  ];
  const renderLog = () => {
    $('#log').innerHTML = LOG.map(([time, g, what, ctx, v, held], i) => `
      <li class="log-row">${glyph(g, 'glyph log-g', held, `:${i}`)}
        <span class="log-what"><b>${what}</b><small>${ctx}</small></span>
        <span class="log-time num">${time}</span>
        ${v ? `<span class="log-v num" dir="ltr">${v}</span>` : `<button type="button" class="log-tag" data-i="${i}">לתייג</button>`}</li>`).join('');
  };
  renderLog();
  // the coach line: the tracker's one instruction, tied to how much got out today
  const GOAL = 60;
  let goalMet = false;
  const coachLine = () => {
    const i = Math.round(shapeDay), rel = Math.max(1, Math.round(curTarget() * 99));
    const pct = `<bdi class="num">${rel}%</bdi>`, today = i === TODAY, met = rel >= GOAL;
    $('#hero-note').innerHTML = !today ? (NOTES[i] || 'אין רישום.')
      : met ? `${pct} ממה שהרגשת יצא החוצה. היעד של היום הושג.`
      : `רק ${pct} ממה שהרגשת יצא החוצה. כל שיחה מעל 5 דק׳ מקרבת ליעד.`;
    // goal-gradient: the distance left is drawn, and the bar starts already part-full
    $('#goal').hidden = !today;
    $('#goal-fill').style.width = `${Math.min(100, rel / GOAL * 100)}%`;
    $('#goal-t').innerHTML = met ? 'הושג' : `<bdi class="num">${rel}/${GOAL}</bdi> · עד <bdi class="num">20:00</bdi>`;
    $('#coach-help').hidden = !today;
    if (today && met && !goalMet) { goalMet = true; fx($('.rings-card'), 'is-done'); }
  };
  $('#coach-help').addEventListener('click', () => { $('#more').open = true; setTimeout(() => $('#acts-h').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' }), 30); });
  $('#dnav-prev').addEventListener('click', () => { stopPlay(); const d = Math.max(0, Math.round(shapeDay) - 1); dayInput.value = d; setDay(d); });
  $('#dnav-next').addEventListener('click', () => { stopPlay(); const d = Math.min(DAYS.length - 1, Math.round(shapeDay) + 1); dayInput.value = d; setDay(d); });
  $('#log').addEventListener('click', (e) => {
    const b = e.target.closest('.log-tag'); if (!b) return;
    LOG[+b.dataset.i] = ['13:10', 'cry', 'בכי · תויג', '0.4 מ״ל · ממתין לאימות', 'ממתין', .15];   // tagged: it came out, the shape softens
    renderLog(); fx($('#log').children[+b.dataset.i], 'is-up');
  });
  /* ── shape tab: 16 days of one shape ── */
  const NOTES = {
    0: '11 דק׳ בכי ברמזור בדרך הביתה. MPL ירד ל-310.',
    3: 'החיישן הוסר בין 02:10 ל-07:40. הצורה נמדדה חלקית.',
    5: 'כעס מופנם · ישיבת צוות. קוץ ראשון.',
    6: 'דמעה לא מאומתת · 0.4 מ״ל. סיבה אפשרית: בצל.',
    8: 'ארוחת שישי. שלוש פעמים "לא משנה".',
    10: 'פקק באיילון. 40 דקות של שתיקה. קוץ חדש.',
    11: 'אבא שאל מה נשמע. "סבבה".',
    12: '12 ימים בלי בכי. 11 רגשות נשארו בפנים השבוע.',
    15: 'תחזית: 60% לבכי. ארוחת ערב משפחתית.',
  };
  const strip = $('#shape-strip');
  strip.innerHTML = DAYS.map((d, i) => `<button type="button" class="sday${i > TODAY ? ' is-fc' : ''}${i === TODAY ? ' is-today' : ''}" data-i="${i}" aria-label="${d}">${mini(roundAt(i), 'mini', i > TODAY || i === 6, '', domOf(3 + i))}<span>${d.split(' ')[1].split('.')[0]}</span></button>`).join('');
  const dayInput = $('#day');
  const setDay = (d) => {
    shapeDay = d;
    const i = Math.round(d), r = roundAt(d);
    const label = i === TODAY ? 'היום' : i > TODAY ? `תחזית · ${DAYS[i]}` : DAYS[i];
    const [wd, dt] = DAYS[i].split(' ');
    $('#hero-day').innerHTML = i === TODAY ? 'היום' : i > TODAY ? 'תחזית' : i === TODAY - 1 ? 'אתמול' : `<span class="num">${dt}</span>`;
    $('#dnav-date').innerHTML = i < TODAY - 1 ? `${wd} · לפני <span class="num">${TODAY - i}</span> ימים` : `${wd} <span class="num">${dt}</span>`;
    $('#dnav-prev').disabled = i <= 0; $('#dnav-next').disabled = i >= DAYS.length - 1;
    dayInput.setAttribute('aria-valuetext', label);
    paintDialNums();
    coachLine();
    strip.querySelectorAll('.sday').forEach((b) => b.classList.toggle('is-sel', +b.dataset.i === i));
  };
  dayInput.addEventListener('input', () => { stopPlay(); setDay(+dayInput.value); });
  strip.addEventListener('click', (e) => { const b = e.target.closest('.sday'); if (!b) return; stopPlay(); dayInput.value = b.dataset.i; setDay(+b.dataset.i); });

  const play = $('#play');
  let playing = null;
  const stopPlay = () => { cancelAnimationFrame(playing); playing = null; play.setAttribute('aria-pressed', 'false'); play.setAttribute('aria-label', 'הפעלת מעבר על הימים'); };
  play.setAttribute('aria-pressed', 'false');
  play.addEventListener('click', () => {
    if (playing) return stopPlay();
    play.setAttribute('aria-pressed', 'true');
    play.setAttribute('aria-label', 'עצירה');
    let d = +dayInput.value >= 15 ? 0 : +dayInput.value;
    let last = performance.now();
    const tick = (t) => {
      d += (t - last) / 450; last = t;       // ~0.45s per day
      if (d >= 15) { d = 15; dayInput.value = d; setDay(d); return stopPlay(); }
      dayInput.value = d; setDay(d);
      playing = requestAnimationFrame(tick);
    };
    playing = requestAnimationFrame(tick);
  });
  setDay(TODAY);

  renderMetrics();

  /* ── talk now: the quick fix is a conversation (and WHEEP still counts it) ── */
  const PEOPLE = ([
    { id: 'ido', name: 'עידו', rel: 'חבר מהצבא', init: 'ע', fill: PAL.person },
    { id: 'shiri', name: 'שירי', rel: 'בת זוג', init: 'ש', fill: PAL.person },
    { id: 'dad', name: 'אבא', rel: 'לא דיברתם 9 ימים', init: 'א', fill: PAL.person },
    { id: 'guys', name: "החבר'ה", rel: 'שיחה קבוצתית · 5', init: '5', fill: PAL.person, group: true },
    { id: 'mom', name: 'אמא', rel: 'דיברתם ביום רביעי', init: 'א', fill: PAL.person, contact: true },
    { id: 'yoav', name: 'יואב', rel: 'אח', init: 'י', fill: PAL.person, contact: true },
    { id: 'ron', name: 'רון', rel: 'מהעבודה', init: 'ר', fill: PAL.person, contact: true },
  ]);
  const OPENERS = ['יש לך 5 דקות?', 'אני לא ממש בסדר השבוע.', 'רציתי לשמוע מה איתך באמת.'];
  const GROUP_OPENERS = ['מישהו פנוי לשיחה הערב?', 'אני צריך לדבר על משהו.', 'בלי בדיחות הפעם, טוב?'];
  let who = null, opener = 0, callTimer = 0, callSecs = 0, callStart = 0;
  const personBtn = (p) => `<button type="button" class="person" data-id="${p.id}"><span class="avatar" style="background:${p.fill}">${p.init}</span><b>${p.name}</b><small>${p.rel}</small></button>`;
  const FIND_I = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 5 5"/></svg>';
  $('#talk-people').innerHTML = PEOPLE.slice(0, 3).map(personBtn).join('')
    + `<button type="button" class="person person-find" id="talk-find-btn" aria-expanded="false" aria-controls="talk-find"><span class="avatar">${FIND_I}</span><b>חפש</b><small>באנשי הקשר</small></button>`;
  const findHits = () => { const q = $('#talk-q').value.trim(); $('#talk-hits').innerHTML = PEOPLE.filter((p) => !p.group && (!q || p.name.includes(q))).map(personBtn).join('') || '<p class="talk-none">אין איש קשר בשם הזה.</p>'; };
  $('#talk-find-btn').addEventListener('click', (e) => { const f = $('#talk-find'); f.hidden = !f.hidden; e.currentTarget.setAttribute('aria-expanded', String(!f.hidden)); if (!f.hidden) { findHits(); $('#talk-q').focus(); } });
  $('#talk-q').addEventListener('input', findHits);
  $('#talk-hits').addEventListener('click', (e) => { const b = e.target.closest('.person'); if (b) openSheet(b.dataset.id); });
  const sheet = $('#talk-sheet');
  const MSGS = ['חשבתי עליך היום.', 'מה איתך באמת?', 'בא לך לקפוץ הערב?'];
  let sheetMode = 'call';
  const openSheet = (id, mode = 'call') => {
    who = [...PEOPLE, ...CREW].find((p) => p.id === id); opener = 0; sheetMode = mode;
    $('#ts-who').innerHTML = `<span class="avatar" style="background:${who.fill}">${who.init}</span>${who.name} · ${who.rel}`;
    const lines = mode === 'msg' ? MSGS : who.group ? GROUP_OPENERS : OPENERS;
    $('#ts-lines').innerHTML = lines.map((l, i) => `<button type="button" role="radio" aria-checked="${i === 0}" data-i="${i}">${l}</button>`).join('');
    $('#ts-h').textContent = mode === 'msg' ? 'מה לכתוב?' : 'איך לפתוח?';
    $('#ts-go').textContent = mode === 'msg' ? `שלח ל${who.name}` : who.group ? 'פתח שיחה קבוצתית' : `התקשר ל${who.name}`;
    sheet.hidden = false;
    $('#ts-lines button').focus();
  };
  const closeSheet = () => { sheet.hidden = true; };
  $('#talk-people').addEventListener('click', (e) => { const b = e.target.closest('.person[data-id]'); if (b) openSheet(b.dataset.id); });
  $('#ts-lines').addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    opener = +b.dataset.i;
    $$('#ts-lines button').forEach((x) => x.setAttribute('aria-checked', String(x === b)));
  });
  $('#ts-close').addEventListener('click', closeSheet);
  sheet.addEventListener('click', (e) => { if (e.target === sheet) closeSheet(); });
  sheet.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeSheet(); });

  const call = $('#call');
  const mmss = (sec) => `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`;
  $('#ts-go').addEventListener('click', () => {
    if (sheetMode === 'msg') {
      closeSheet();
      $('#crew-out').textContent = `נשלח ל${who.name}: "${MSGS[opener]}" הודעה לא נחשבת שיחת עומק.`;
      return;
    }
    const line = (who.group ? GROUP_OPENERS : OPENERS)[opener];
    closeSheet();
    call.hidden = false; call.classList.remove('is-live', 'is-done');
    $('#call-avatar').textContent = who.init; $('#call-avatar').style.background = who.fill;
    $('#call-name').textContent = who.group ? "החבר'ה · 5 משתתפים" : who.name;
    $('#call-line').textContent = `"${line}"`;
    $('#call-state').textContent = who.group ? 'מחבר את הקבוצה…' : 'מתקשר…';
    $('#call-time').textContent = '00:00'; $('#call-out').textContent = '';
    callSecs = 0;
    $('#call-end').focus();
    callStart = setTimeout(() => {
      call.classList.add('is-live');
      $('#call-state').textContent = who.group ? '3 מתוך 5 הצטרפו' : 'בשיחה';
      // demo time: each tick is half a real minute, so a long talk fits in a few seconds
      callTimer = setInterval(() => { callSecs += 31; $('#call-time').textContent = mmss(callSecs); }, 100);
    }, 1400);
  });
  const endCall = () => {
    clearTimeout(callStart); clearInterval(callTimer);
    const mins = Math.floor(callSecs / 60);
    call.classList.add('is-done');
    if (mins > 5) {                                        // a deep talk: more than 5 minutes
      // a long talk lets one held-in thing out: the feeling that is most stuck (crying is its own measure)
      const k = KEYS.filter((x) => x !== 'cry' && WEEK[x][0] < WEEK[x][1]).sort((a, b) => outWeek(a) - outWeek(b))[0];
      if (k) WEEK[k][0] += 1;
      $('#call-out').textContent = `שיחה של ${mins} דק׳ נרשמה.${k ? ` ${GOALN[k]} +1.` : ''}`;
      NEEDS[0].v = Math.min(100, NEEDS[0].v + 30);
      // a long talk rounds the people on it too: the friend, or the whole crew
      (who.group ? CREW : CREW.filter((f) => f.id === who.id)).forEach((f) => { f.r = Math.min(1, f.r + .15); });
      earn(who.group ? `שיחה קבוצתית · ${mins} דק׳` : `שיחה עם ${who.name} · ${mins} דק׳`, who.group ? 40 : 30, $('#call-end'));
      $('#call-out').textContent += ` +${who.group ? 40 : 30} כוכבים.`;
      renderMetrics(); renderEmo(); renderCrew();
    } else {
      $('#call-out').textContent = callSecs ? `שיחה של ${mins} דק׳. קצרה מדי כדי להיחשב כשיחת עומק.` : 'השיחה לא נענתה. לא נרשם דבר.';
    }
    $('#call-state').textContent = 'השיחה הסתיימה';
    setTimeout(() => { call.hidden = true; $('.screen:not([hidden])').focus({ preventScroll: true }); }, 2600);
  };
  $('#call-end').addEventListener('click', endCall);

  /* ── shape tab: what he needs, and four small ways to give it ── */
  const ACTS = [
    ['talk', 'להתקשר לעידו', '20 דק׳ · +30 שיחה', 30],
    ['move', 'הליכה בלי אוזניות', '20 דק׳ · +25 תנועה', 25],
    ['sleep', 'לישון ב-23:00', 'הלילה · +30 שינה', 30],
    ['write', 'כתיבת יומן', '10 דק׳ · +20 כתיבה', 20],
  ];
  $('#acts').innerHTML = ACTS.map(([id, t, sub], i) => `<button type="button" class="act" data-i="${i}"><b>${t}</b><small>${sub}</small></button>`).join('');
  $('#acts').addEventListener('click', (e) => {
    const b = e.target.closest('.act'); if (!b) return;
    const [id, t, , add] = ACTS[+b.dataset.i];
    fx(b, 'is-tap');
    if (id === 'talk') return openSheet('ido');               // the talk is a real call, counted only if it is long
    const need = NEEDS.find((x) => x.id === id);
    need.v = Math.min(100, need.v + add);
    renderMetrics();
    earn(t, 15, b);
    $('#acts-out').textContent = `${t} · נרשם, +15 כוכבים. הלחץ ירד קצת.`;
  });

  /* ── emotions: the necklace maps five feelings; a radar like a player card, without a score ── */
  const FEEL = [
    { id: 'joy', v: 41, prev: 52, states: [['הקלה', 3], ['צחוק', 2], ['גאווה', 1]], trigger: 'שיחה עם עידו', did: 'צחקת' },
    { id: 'cry', v: 48, prev: 35, states: [['בדידות', 4], ['אכזבה', 3], ['אבל', 0]], trigger: 'אבא שאל מה נשמע', did: 'לא תויג' },
    { id: 'shame', v: 57, prev: 49, states: [['מבוכה', 4], ['השפלה', 2], ['חוסר ערך', 1]], trigger: 'ביקשת עזרה בעבודה', did: 'צחקת על זה' },
    { id: 'anger', v: 64, prev: 71, states: [['עצבנות', 6], ['תסכול', 4], ['זעם', 1]], trigger: 'פקק באיילון', did: 'שתקת 40 דקות' },
    { id: 'fear', v: 82, prev: 70, states: [['דאגה', 8], ['לחץ', 5], ['בהלה', 1]], trigger: 'הכסף לחתונה', did: 'אמרת "הכל טוב"' },
  ].map((e) => ({ ...e, name: EMO[e.id].he, fill: PAL[e.id] }));
  // an emotion's mark: its own shape from the set
  const picto = (e, cls = 'picto', x, y, size) => fig(e.id, e.fill, cls, x, y, size || 48, 1 - outWeek(e.id));
  let emoSel = 'fear';
  const RC = { x: 170, y: 200, R: 110 };
  const rPt = (i, v) => {
    const a = -Math.PI / 2 + i * (2 * Math.PI / FEEL.length);
    return [RC.x + Math.cos(a) * RC.R * v / 99, RC.y + Math.sin(a) * RC.R * v / 99];
  };
  const pts = (vals) => vals.map((v, i) => rPt(i, v).map((n) => n.toFixed(1)).join(',')).join(' ');
  const renderEmo = () => {
    let g = '';
    [20, 40, 60, 80, 99].forEach((v) => { g += `<polygon class="r-grid${v === 99 ? ' is-edge' : ''}" points="${pts(FEEL.map(() => v))}"/>`; });
    FEEL.forEach((_, i) => { const [x, y] = rPt(i, 99); g += `<line class="r-grid" x1="${RC.x}" y1="${RC.y}" x2="${x}" y2="${y}"/>`; });
    [20, 40, 60, 80].forEach((v) => { const [, y] = rPt(0, v); g += `<text x="${RC.x - 4}" y="${y + 3.5}" text-anchor="end" class="r-tick num">${v}</text>`; });
    // each ray: the whole length is what was felt (dim), the solid part from the centre is what got out
    FEEL.forEach((e, i) => {
      const [x, y] = rPt(i, e.v), [ox, oy] = rPt(i, e.v * outWeek(e.id)), on = e.id === emoSel, w = on ? 17 : 13;
      g += `<line x1="${RC.x}" y1="${RC.y}" x2="${x}" y2="${y}" stroke="${e.fill}" stroke-width="${w}" stroke-linecap="round" opacity=".3"/>`;
      g += `<line x1="${RC.x}" y1="${RC.y}" x2="${ox}" y2="${oy}" stroke="${e.fill}" stroke-width="${w}" stroke-linecap="round"/>`;
      g += `<circle class="r-ring" cx="${x}" cy="${y}" r="${on ? 13 : 11}"/>`;
    });
    g += `<circle cx="${RC.x}" cy="${RC.y}" r="10" fill="#24211C"/>`;
    FEEL.forEach((e, i) => {
      const [x, y] = rPt(i, e.v), on = e.id === emoSel;
      const [lx, ly] = rPt(i, 99 * 1.3);
      g += `<g class="r-label${on ? ' is-on' : ''}" data-emo="${e.id}" transform="translate(${lx.toFixed(1)} ${(ly - 8).toFixed(1)})">
        ${picto(e, 'picto', -20, -32, 40)}
        <text y="32" text-anchor="middle" class="r-name">${e.name} <tspan class="num">${e.v}</tspan></text></g>`;
    });
    const R = $('#radar');
    R.innerHTML = g;
    R.setAttribute('aria-label', `עוצמת הרגשות השבוע: ${FEEL.map((e) => `${e.name} ${e.v}, יצא ${Math.round(outWeek(e.id) * 100)}%`).join(', ')}`);
    $('#emo-pick').innerHTML = FEEL.map((e) => `<button type="button" role="radio" aria-checked="${e.id === emoSel}" data-emo="${e.id}">${picto(e)}<span>${e.name}</span></button>`).join('');
    const e = FEEL.find((x) => x.id === emoSel);
    const out = outWeek(e.id);
    ghostK('emo', 1 - out, FN[e.id]);
    $('#emo-det').innerHTML = `<div class="panel-row"><h2 class="panel-h emo-h">${picto(e)}${e.name}</h2>
      <span class="panel-val"><b class="num">${e.v}</b> מתוך <span class="num">99</span></span></div>
      <p class="emo-out">יצא החוצה <b class="num">${Math.round(WEEK[e.id][0] / WEEK[e.id][1] * 100)}%</b> · ${leftIn(e.id)}</p>
      ${stageRow(e.id, 1 - WEEK[e.id][0] / WEEK[e.id][1])}
      <ul class="emo-states">${e.states.map(([n, v]) => `<li><span>${n}</span><span class="bar"><i style="width:${v * 10}%;background:${e.fill}"></i></span><b class="num">${v}</b></li>`).join('')}</ul>
      <div class="emo-facts"><p><small>מה הדליק</small><b>${e.trigger}</b></p><p><small>מה עשית עם זה</small><b>${e.did}</b></p></div>`;
  };
  $('#screen-emo').addEventListener('click', (e) => { const b = e.target.closest('[data-emo]'); if (b) { emoSel = b.dataset.emo; renderEmo(); } });
  renderEmo();

  /* ── the crew: a shared shape, no ranks; you can see who is sharp and reach him ── */
  const CREW = ([
    { id: 'ido', name: 'עידו', init: 'ע', fill: PAL.person, f: 'fear', r: .22, last: 'שקט 4 ימים. גם ה-MPL שלו עולה.' },
    { id: 'doron', name: 'דורון', init: 'ד', fill: PAL.person, f: 'joy', r: .7, last: 'דיבר עם אבא שלו אתמול, 40 דק׳.' },
    { id: 'alon', name: 'אלון', init: 'א', fill: PAL.person, f: 'shame', r: .5, last: 'שלח "בוא נדבר" בקבוצה. אף אחד לא ענה.' },
    { id: 'yoni', name: 'יוני', init: 'י', fill: PAL.person, f: 'anger', r: .38, last: 'במילואים. החיישן לא מסונכרן.', off: true },
  ]);
  /* ── שיתוף: the running apps' feed, card for card (who, when, title, three stats, the trace, applause).
     The trace is the man's shape; the applause is a hug; the app posts his streaks for him, the bad ones too. ── */
  const POSTS = [
    { id: 'doron', when: 'אתמול · 21:40 · רמת גן', title: 'שיחה עם אבא', stats: [['משך', '40:12'], ['יצא', '71%'], ['עומס', '−3.8']], hugs: 14, talk: 3 },
    { id: 'ido', when: 'היום · 06:10 · פורסם אוטומטית', title: 'שיא אישי: 4 ימים שכלום לא יצא', badge: 'שיא אישי', stats: [['רצף', '4 ימים'], ['יצא', '9%'], ['עומס', '17.9']], hugs: 11, talk: 0 },
    { id: 'alon', when: 'אתמול · 23:02', title: 'כתב "בוא נדבר" בקבוצה', stats: [['נקרא', '5/5'], ['תשובות', '0'], ['עומס', '12.4']], hugs: 0, talk: 0 },
    { id: 'yoni', when: 'לפני 3 ימים · מילואים', title: 'פעילות לא סונכרנה', stats: [['חיישן', 'מנותק'], ['יצא', '—'], ['עומס', '—']], hugs: 2, talk: 0 },
  ];
  // the hug: two half-rings holding each other (wheep-shapes, node 28:56)
  const HUG_I = '<svg viewBox="0 0 183 214" aria-hidden="true"><path d="M91 47.5a75.5 75.5 0 0 0 0 151"/><path d="M91.5 166.5a75.5 75.5 0 0 0 0-151"/></svg>';
  const CALL_I = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 3.75h3l1.5 4-2 1.25a10 10 0 0 0 4.5 4.5l1.25-2 4 1.5v3a2 2 0 0 1-2.2 2A15.75 15.75 0 0 1 4.5 5.95a2 2 0 0 1 2-2.2z"/></svg>';
  const statsHtml = (st) => `<dl class="post-stats">${st.map(([k, v]) => `<div><dt>${k}</dt><dd class="num"><bdi>${v}</bdi></dd></div>`).join('')}</dl>`;
  const mine = { shared: false, hugs: 0 };
  const renderMine = () => {
    const rel = Math.max(1, Math.round(heroTarget() * 99)), st = [['יצא', `${rel}%`], ['עומס', (liveMpl() * 21 / 1000).toFixed(1)], ['בלי בכי', '12 ימים']];
    $('#post-mine').innerHTML = `
      <header class="post-head"><span class="avatar avatar-me">אני</span><p><b>${mine.shared ? 'אתה' : 'היום שלך'}</b><small>${mine.shared ? 'היום · עכשיו' : 'טיוטה · רק אתה רואה'}</small></p></header>
      <h3 class="post-title">${mine.shared ? '12 ימים בלי בכי' : 'עוד לא שיתפת היום'}</h3>
      ${statsHtml(st)}
      ${mine.shared
        ? `<footer class="post-foot"><span class="hug is-static">${HUG_I}<b class="num">${mine.hugs}</b> חיבוקים</span><span class="post-talk">${mine.hugs ? 'עידו ראה' : 'נשלח לחבר\'ה'}</span></footer>`
        : '<button type="button" class="post-share" id="post-share">לשתף עם החבר\'ה</button>'}`;
  };
  const renderCrew = () => {
    renderMine();
    $('#feed').innerHTML = POSTS.map((p) => {
      const f = CREW.find((c) => c.id === p.id);
      return `<li class="post${f.off ? ' is-off' : ''}">
        <header class="post-head"><span class="avatar" style="background:${f.fill}">${f.init}</span><p><b>${f.name}</b><small>${p.when}</small></p>
          <button type="button" class="post-call" data-crew-call="${f.id}" aria-label="להתקשר ל${f.name}">${CALL_I}</button></header>
        <h3 class="post-title">${p.badge ? `<span class="post-badge is-win">${p.badge}</span>` : ''}${p.title}</h3>
        ${statsHtml(p.stats)}
        <div class="post-trace">${mini(f.r, 'mini post-shape', !!f.off, `הצורה של ${f.name}: ${EMO[f.f].he}`, f.f)}</div>
        <footer class="post-foot"><button type="button" class="hug" data-hug="${p.id}" aria-pressed="${!!p.mine}">${HUG_I}<b class="num">${p.hugs}</b> חיבוקים</button>
          <span class="post-talk">${p.talk ? `${p.talk} תגובות` : 'אין תגובות'}</span></footer></li>`;
    }).join('');
  };
  $('#screen-crew').addEventListener('click', (e) => {
    const c = e.target.closest('[data-crew-call]'); if (c) return openSheet(c.dataset.crewCall);
    if (e.target.closest('[data-crew-group]')) return openSheet('guys');
    const h = e.target.closest('[data-hug]');
    if (h) {
      const p = POSTS.find((x) => x.id === h.dataset.hug);
      p.mine = !p.mine; p.hugs += p.mine ? 1 : -1;
      renderCrew(); fx($(`[data-hug="${p.id}"]`), p.mine ? 'is-hug' : 'is-let');   // the two halves close into one, or let go
      return;
    }
    if (e.target.closest('#post-share')) {
      mine.shared = true; renderMine(); fx($('#post-mine'), 'is-up');
      setTimeout(() => { mine.hugs = 1; renderMine(); fx($('#post-mine .hug'), 'is-up'); }, 2200);
    }
  });
  $('#crew-invite').addEventListener('click', () => { $('#crew-out').textContent = 'קוד הזמנה: WHP-4417. בתוקף 24 שעות. מי שמצטרף רואה את הצורה שלך.'; });
  renderCrew();

  /* ── כוכבים: points for what came out. Personal only: no table, no ranks, nobody sees the balance ── */
  const GAIN = { bal: 340, led: [] };
  const EARN = [
    ['בכי מאומת', 50, 'נמדד אוטומטית'],
    ['שיחה עם עידו · מעל 5 דק׳', 30, 'talk'],
    ['שיחה קבוצתית', 40, 'group'],
    ['טיפול עצמי', 15, 'care'],
    ['כל ירידה של 25 ב-MPL', 10, 'נמדד אוטומטית'],
  ];
  const SHOP = [
    { t: 'ערב זוגי · מסעדה לשניים', c: 300, n: 'שולחן שקט, בלי מסך' },
    { t: 'סדנת שליטה בכעסים · 4 מפגשים', c: 400, n: `לפי השרשרת: ${WEEK.anger[1] - WEEK.anger[0]} כעסים נשארו בפנים השבוע` },
    { t: 'מנוי חודשי ליוגה או לבריכה', c: 450, n: 'תנועה: 45 מתוך 100 היום' },
    { t: 'מפגש עם מטפל · 50 דק׳', c: 500, n: 'בלי הפניה, בלי תור' },
    { t: 'סדנת זוגיות · לדבר בלי לנצח', c: 650, n: 'ערב אחד, שניכם' },
    { t: 'עיסוי זוגי', c: 700, n: '60 דק׳ · שתי מיטות' },
    { t: 'יום לעצמך, בלי טלפון', c: 1200, n: 'יום שלם, בלי להסביר לאף אחד' },
  ];
  let tick = 0;
  const clock = () => { const m = 41 + tick++ * 3; return `${9 + Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`; };
  const renderGain = () => {
    $('#gain-bal').textContent = GAIN.bal.toLocaleString('he-IL');
    const next = SHOP.find((x) => !x.done && x.c > GAIN.bal) || SHOP.find((x) => !x.done);
    $('#gain-bar').style.width = next ? `${Math.min(100, GAIN.bal / next.c * 100)}%` : '100%';
    ghostK('gain', next ? 1 - Math.min(1, GAIN.bal / next.c) : 0);
    $('#gain-next-t').innerHTML = next ? (next.c > GAIN.bal ? `עוד <b class="num">${next.c - GAIN.bal}</b> ל${next.t}` : `אפשר לממש: ${next.t}`) : 'מימשת הכל.';
    const sum = GAIN.led.reduce((n, l) => n + l[1], 0);
    $('#led-sum').innerHTML = sum ? `<span class="num">+${sum}</span> היום` : '';
    $('#ledger').innerHTML = GAIN.led.length
      ? GAIN.led.map(([t, p, at]) => `<li><span class="num l-at">${at}</span><span class="l-t">${t}</span><b class="num l-p">+${p}</b></li>`).join('')
      : '<li class="l-empty">עוד לא הרווחת היום. מה שנשאר בפנים לא שווה כוכבים.</li>';
    $('#earn').innerHTML = EARN.map(([t, p, how]) => `<li><span class="e-t">${t}</span><b class="num e-p">+${p}</b>${['talk', 'group', 'care'].includes(how) ? `<button type="button" class="crew-btn e-go" data-earn="${how}">${how === 'group' ? 'לפתוח' : how === 'talk' ? 'להתקשר לעידו' : 'לטפל'}</button>` : `<span class="e-how">${how}</span>`}</li>`).join('');
    $('#shop').innerHTML = SHOP.map((x, i) => `<li class="${x.done ? 'is-done' : ''}"><span class="s-t">${x.t}<small>${x.n}</small></span><span class="num s-c">${x.c}</span><button type="button" class="crew-btn" data-buy="${i}" ${x.done || x.c > GAIN.bal ? 'disabled' : ''}>${x.done ? 'מומש' : 'לממש'}</button></li>`).join('');
    // three at a time (Hick): the closest rewards first, the rest one tap away
    const more = $('#shop-more'), hiddenN = Math.max(0, SHOP.length - 3);
    more.hidden = !hiddenN || $('#shop').classList.contains('is-all');
    more.textContent = `עוד ${hiddenN} הטבות`;
  };
  const earn = (t, pts, from) => {
    const was = GAIN.bal;
    GAIN.bal = Math.min(5000, GAIN.bal + pts); GAIN.led.unshift([t, pts, clock()]); renderGain();
    countTo($('#gain-bal'), was, GAIN.bal);
    flyPts(`+${pts}`, from);
    fx($('#tab-gain'), 'is-bump'); fx($('#ledger li'), 'is-new');
  };
  $('#screen-gain').addEventListener('click', (e) => {
    const g = e.target.closest('[data-earn]');
    if (g) {
      if (g.dataset.earn === 'group') return openSheet('guys');
      if (g.dataset.earn === 'talk') return openSheet('ido');
      show('today');
      const target = g.dataset.earn === 'talk' ? '#talk-h' : '#acts-h';
      $('#more').open = true;
      return setTimeout(() => $(target).scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' }), 60);
    }
    const b = e.target.closest('[data-buy]'); if (!b) return;
    const x = SHOP[+b.dataset.buy];
    if (x.done || x.c > GAIN.bal) return;
    if (!b.classList.contains('is-armed')) {                // first tap: say who gets told
      $$('#shop .is-armed').forEach((o) => { o.classList.remove('is-armed'); o.textContent = 'לממש'; });
      b.classList.add('is-armed'); b.textContent = 'לאשר';
      $('#gain-out').textContent = `${x.t} · ${x.c} כוכבים. הקשה נוספת מממשת.`;
      return fx(b, 'is-tap');
    }
    const was = GAIN.bal;
    GAIN.bal -= x.c; x.done = true; x.code = `WHP-${1000 + Math.floor(Math.random() * 9000)}`; x.at = clock();
    renderGain(); renderPerks();
    countTo($('#gain-bal'), was, GAIN.bal);
    fx($(`#shop [data-buy="${SHOP.indexOf(x)}"]`).closest('li'), 'is-stamped');
    flyPts(`−${x.c}`, b);
    $('#gain-out').textContent = `מומש: ${x.t}. הקוד ${x.code} נשמר ב"ההטבות שלי" בפרופיל.`;
  });
  $('#shop-more').addEventListener('click', () => { $('#shop').classList.add('is-all'); $('#shop-more').hidden = true; });
  // the profile keeps what he redeemed
  const renderPerks = () => {
    const mine = SHOP.filter((x) => x.done);
    $('#my-perks').innerHTML = mine.length
      ? mine.map((x) => `<li><span class="p-t">${x.t}<small>מומש היום ב-<span class="num">${x.at}</span> · בתוקף עד <span class="num">31.1.2027</span></small></span><b class="num p-code">${x.code}</b></li>`).join('')
      : '<li class="p-empty">עוד לא מימשת כלום. <button type="button" class="link-btn" data-go="gain">לכוכבים</button></li>';
    $('#perks-n').textContent = mine.length ? `${mine.length}` : '';
  };
  $('#my-perks').addEventListener('click', (e) => { if (e.target.closest('[data-go]')) show('gain'); });
  renderGain(); renderPerks();

  /* ── trends ── */
  // 16.11 → 15.12 (i = 0…29). Dry since a cry on 14.11, one cry on 3.12 (i = 17), rising every day since.
  // 6.12 (i = 20) is a sensor gap: the necklace was off overnight.
  const noise = (i) => Math.sin(i * 12.9898) * 43758.5453 % 1;
  const month = Array.from({ length: 30 }, (_, i) => {
    const base = i < 17 ? 1012 + i * .7 : 1009 + (i - 17) * 1.83;
    return mpl(base + (i < 17 ? noise(i) * 1.2 : 0));           // after the cry it only climbs
  });
  month[29] = mpl(1031);
  month[20] = null;
  // each day's roundness: right after a cry the shape is round, it sharpens with every dry day
  const monthRound = month.map((_, i) => Math.min(1, Math.exp(-(i < 17 ? i + 2 : i - 17) / 3.2) * 1.05));
  const RANGES = {
    week: { mpl: month.slice(-7), round: monthRound.slice(-7), unverified: 0, gap: null, mark: null,
      labels: [[0, 'ד׳ 9.12'], [3, 'ש׳ 12.12'], [6, 'היום']], since: 'בשבוע' },
    month: { mpl: month, round: monthRound, unverified: 23, gap: 20, mark: 17,
      labels: [[0, '16.11'], [15, '1.12'], [29, 'היום']], since: 'ב-30 יום' },
  };
  let range = 'month';
  let tearState = 'pending';                              // pending | confirmed | rejected

  const W = 340;
  // one line, one fill: MPL over time (right = oldest, as Hebrew reads); events sit in their own lane under the axis
  const drawTrends = () => {
    const r = RANGES[range];
    const P = r.mpl, n = P.length;
    const L = 30, R = W - 6, top = 14, base = 150, lane = 172;
    const x = (i) => R - (i / (n - 1)) * (R - L);
    const y = (v) => top + (1 - v / 1000) * (base - top);
    const step = (R - L) / (n - 1);
    let g = '';
    [250, 500, 750, 1000].forEach((v) => {
      g += `<line x1="${L}" x2="${R}" y1="${y(v)}" y2="${y(v)}" class="c-grid"/><text x="0" y="${y(v) + 4}" class="c-y num" direction="ltr" text-anchor="start">${v}</text>`;
    });
    if (r.gap != null) g += `<rect x="${x(r.gap) - step / 2}" y="${top}" width="${step}" height="${base - top}" fill="url(#g-hatch)" class="c-gap"/>`;
    // contiguous runs (the sensor gap breaks the line)
    const runs = []; let cur = [];
    P.forEach((v, i) => { if (v == null) { if (cur.length) runs.push(cur); cur = []; } else cur.push(i); });
    if (cur.length) runs.push(cur);
    runs.forEach((run) => {
      const line = run.map((i, k) => `${k ? 'L' : 'M'}${x(i).toFixed(1)} ${y(P[i]).toFixed(1)}`).join('');
      g += `<path d="${line}L${x(run[run.length - 1]).toFixed(1)} ${base}L${x(run[0]).toFixed(1)} ${base}Z" class="c-area"/>`;
      g += `<path d="${line}" class="c-line"/>`;
    });
    g += `<line x1="${L}" x2="${R}" y1="${base}" y2="${base}" class="c-base"/>`;
    // the event lane: what happened, under the day it happened
    const ev = [];
    if (r.mark != null) ev.push([r.mark, 'בכי', `<path d="${shapePath(FN.cry, .1, 7, x(r.mark), lane)}" fill="${PAL.cry}" class="c-ev"/>`]);
    if (r.gap != null) ev.push([r.gap, 'חיישן', `<rect x="${x(r.gap) - 6}" y="${lane - 6}" width="12" height="12" rx="3" fill="url(#g-hatch)" class="c-ev"/>`]);
    if (r.unverified != null && tearState !== 'rejected') ev.push([r.unverified, tearState === 'confirmed' ? 'בבדיקה' : 'דמעה?', `<circle cx="${x(r.unverified)}" cy="${lane}" r="6.5" fill="#FFFFFF" class="c-ev" stroke-dasharray="${tearState === 'confirmed' ? '0' : '3 2'}"/>`]);
    ev.forEach(([i, label, mark], k) => {
      g += `<line x1="${x(i)}" x2="${x(i)}" y1="${P[i] == null ? top : y(P[i])}" y2="${lane - 8}" class="c-drop"/>${mark}<text x="${x(i)}" y="${lane + 20 + (k % 2) * 15}" text-anchor="middle" class="c-ev-t">${label}</text>`;
    });
    // today: the one point that is called out
    g += `<circle cx="${x(n - 1)}" cy="${y(P[n - 1])}" r="6" class="c-now"/>`;
    g += r.labels.map(([i, l]) => `<text x="${x(i)}" y="${ev.length ? lane + 56 : lane + 4}" direction="ltr" text-anchor="${i === 0 ? 'end' : i === n - 1 ? 'start' : 'middle'}" class="c-x">${l}</text>`).join('');
    const svg = $('#chart-mpl');
    svg.setAttribute('viewBox', `0 0 340 ${ev.length ? 234 : 182}`);
    svg.innerHTML = `<defs><pattern id="g-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="6" stroke="rgba(0,0,0,.45)" stroke-width="1.5"/></pattern></defs>${g}`;
    $('#mpl-now').textContent = P[n - 1];
    const first = P.find((v) => v != null), delta = P[n - 1] - first;
    $('#mpl-delta').innerHTML = `<span dir="ltr" class="num">${delta >= 0 ? '+' : '−'}${Math.abs(delta)}</span> ${r.since}`;
    $$('#screen-trends [data-only]').forEach((el) => { el.hidden = el.dataset.only !== range; });
  };
  $$('#range button').forEach((b) => b.addEventListener('click', () => {
    range = b.dataset.range;
    $$('#range button').forEach((x) => x.setAttribute('aria-checked', String(x === b)));
    drawTrends();
  }));

  // five feelings across the last four weeks: one row per feeling, one tile per week; the tile's shape is the stage it was held at
  const WEEK_LABELS = ['16.11', '23.11', '30.11', '7.12'];
  const WEEKS = {                                            // r: how much got out, 0–1 · v: shown / felt
    joy: { r: [.6, .71, .75, .83], v: ['3/5', '5/7', '3/4', '5/6'] },
    cry: { r: [.33, .06, 1, .06], v: ['1/3', '0/2', '2/2', '0/1'] },
    shame: { r: [.5, .4, .33, .25], v: ['2/4', '2/5', '1/3', '1/4'] },
    anger: { r: [.5, .4, .25, .33], v: ['2/4', '2/5', '1/4', '1/3'] },
    fear: { r: [.5, .33, .25, .2], v: ['2/4', '2/6', '1/4', '1/5'] },
  };
  const trendWord = (a2) => { const d = a2[a2.length - 1] - a2[0]; return d > .08 ? 'נפתח' : d < -.08 ? 'נאגר' : 'יציב'; };
  $('#measures-weeks').innerHTML = `<colgroup><col class="c-name"><col span="4"><col class="c-trend"></colgroup><thead><tr><th scope="col"><span class="sr">רגש</span></th>${WEEK_LABELS.map((w, i) => `<th scope="col" class="num">${i === WEEK_LABELS.length - 1 ? 'השבוע' : w}</th>`).join('')}<th scope="col"><span class="sr">מגמה</span></th></tr></thead><tbody>`
    + KEYS.map((k) => {
      const w = WEEKS[k], t = trendWord(w.r);
      return `<tr><th scope="row">${fig(k, PAL[k], 'fig mw-icon')}<span>${EMO[k].he}</span></th>${w.v.map((v, i) => `<td><span class="mw-tile">${mini(w.r[i], 'mini mw-shape', false, '', k)}<b class="num">${v}</b></span></td>`).join('')}<td><span class="mw-trend is-${t === 'נפתח' ? 'up' : t === 'נאגר' ? 'down' : 'flat'}">${t}</span></td></tr>`;
    }).join('') + '</tbody>';

  // the key reads the same rule: sharp = stayed in, soft = got out
  $('#mw-key').innerHTML = `${mini(1, 'mini mk-shape', false, '', 'cry', PAL.mute)}יצא${mini(.5, 'mini mk-shape', false, '', 'cry', PAL.mute)}באמצע${mini(0, 'mini mk-shape', false, '', 'cry', PAL.mute)}נשאר בפנים`;

  const TEAR = {
    pending: 'דמעה לא מאומתת · <span class="num">0.4</span> מ״ל · סיבה אפשרית: בצל.',
    confirmed: 'נשלח לאימות ידני. זמן טיפול משוער: 14 ימי עסקים.',
    rejected: 'נמחק. הרצף נשמר.',
  };
  const cal = $('#cal');
  let calSel = null;
  const renderCal = () => {
    cal.innerHTML = ['א׳', 'ב׳', 'ג׳', 'ד׳', 'ה׳', 'ו׳', 'ש׳'].map((d) => `<span class="dow">${d}</span>`).join('')
      + '<span></span><span></span>'
      + Array.from({ length: 31 }, (_, i) => {
        const day = i + 1, log = DAYLOG[day];
        const hideTear = day === 9 && tearState === 'rejected';
        const cls = [
          day === 3 ? 'rain' : '', day === 15 ? 'today' : '', day > 15 ? (log?.fc ? 'fc' : 'future') : '',
          log?.gap ? 'gap' : '', log?.unverified && !hideTear ? 'unverified' : '', calSel === day ? 'is-sel' : '',
        ].join(' ');
        const r0 = day <= 15 ? monthRound[day + 14] : day === 18 ? .66 : null;
        const shape = r0 != null && !log?.gap ? mini(r0, 'mini cal-shape', day > 15 || (day === 9 && !hideTear), '', domOf(day)) : '';
        const label = `${day} בדצמבר${log?.unverified && !hideTear ? ', דמעה לא מאומתת' : log?.text ? `, ${log.text}` : ''}`;
        return `<button type="button" class="c ${cls}" data-day="${day}" aria-pressed="${calSel === day}" aria-label="${label}">${shape}<span class="num">${day}</span></button>`;
      }).join('');
  };
  const renderDetail = () => {
    const box = $('#cal-detail');
    if (!calSel) { box.innerHTML = '<p class="cal-hint">הקש על יום כדי לראות מה נרשם בו.</p>'; return; }
    const log = DAYLOG[calSel];
    const date = `<span class="cd-date num">${calSel}.12</span>`;
    if (calSel === 9 && log) {
      box.innerHTML = `<p class="cd-line">${date}${glyph('cry', 'glyph glyph-detail', tearState === 'confirmed' ? .1 : .45)}<span>${TEAR[tearState]}</span></p>`
        + (tearState === 'pending' ? `<div class="cd-actions"><button type="button" data-tear="confirmed">אשר</button><button type="button" data-tear="rejected">דחה</button></div>` : '');
      return;
    }
    const text = log?.text || (calSel > 15 ? 'עוד לא נמדד.' : 'אין רישום.');
    box.innerHTML = `<p class="cd-line">${date}${log?.g ? glyph(log.g, 'glyph glyph-detail', log.k) : ''}<span>${text}</span></p>`;
  };
  cal.addEventListener('click', (e) => {
    const b = e.target.closest('[data-day]');
    if (!b) return;
    calSel = +b.dataset.day === calSel ? null : +b.dataset.day;
    renderCal(); renderDetail();
    cal.querySelector(`[data-day="${b.dataset.day}"]`)?.focus();
  });
  $('#cal-detail').addEventListener('click', (e) => {
    const b = e.target.closest('[data-tear]');
    if (!b) return;
    tearState = b.dataset.tear;
    // the decision follows him everywhere: Today's measure, the shape tab note, the week in words
    SUB.cry = tearState === 'rejected' ? 'הדמעה נמחקה' : 'בבדיקה';
    NOTES[6] = tearState === 'rejected' ? 'הדמעה נמחקה. הרצף נשמר.' : 'דמעה לא מאומתת · נשלחה לאימות ידני.';
    renderMetrics();
    const storyRow = $('#story li');
    if (storyRow && tearState === 'rejected') storyRow.querySelector('.st-text').textContent = 'נמחק. הרצף נשמר.';
    $('#pending-badge').hidden = true;
    renderCal(); renderDetail(); drawTrends();
  });
  $('#cal-key').innerHTML = `<li>${mini(.05, 'mini ck-shape', false, '', 'cry', PAL.mute)}נשאר בפנים</li><li>${mini(1, 'mini ck-shape', false, '', 'cry', PAL.mute)}יצא</li>`
    + '<li><i class="ck-unv"></i>לא מאומת</li><li><i class="ck-gap"></i>חיישן מנותק</li>';
  renderCal();

  // small data: the week as the man tagged it himself
  const STORY = [                                            // [day, feeling, held in 0–1, his words]
    ['ד׳ 9.12', 'cry', .45, 'אולי בצל. אולי לא.'],
    ['ה׳ 10.12', 'shame', .9, 'אמרתי "הכל טוב, אחי" פעמיים.'],
    ['ו׳ 11.12', 'fear', 1, 'ארוחת שישי. שלוש פעמים "לא משנה".'],
    ['ש׳ 12.12', null, 0, 'ישנתי עד 11.'],
    ['א׳ 13.12', 'anger', .95, 'פקק באיילון. 40 דקות של שתיקה.'],
    ['ב׳ 14.12', 'cry', .85, 'אבא שאל מה נשמע. "סבבה".'],
    ['היום', null, 0, 'לא תויג.'],
  ];
  $('#story').innerHTML = STORY.map(([d, g, k, t], i) => `
    <li><span class="st-day">${d}</span><span class="st-mark">${g ? glyph(g, 'glyph', k, `:s${i}`) : '<i class="st-empty" aria-hidden="true"></i>'}</span><span class="st-text${t === 'לא תויג.' ? ' is-empty' : ''}">${t}</span></li>`).join('');

  /* ── profile: goal stepper ── */
  const goal = $('#goal-rain');
  const stepBtns = $$('[data-step]');
  const syncGoal = () => {
    const v = +goal.value;
    stepBtns[0].disabled = v <= 0;
    stepBtns[1].disabled = v >= 7;
    $('#goal-note').textContent = v === 0 ? 'יעד אפס כבוי. המעקב ממשיך.' : `הושלמו 0 מתוך ${v}.`;
  };
  stepBtns.forEach((b) => b.addEventListener('click', () => { goal.value = String(Math.max(0, Math.min(7, +goal.value + +b.dataset.step))); syncGoal(); }));
  syncGoal();
  /* ── setup: the tracker's own onboarding, step for step (update → pair → profile → permission → goals → calibrate).
     Nothing is explained; each familiar step asks one thing it never asked before. ── */
  const setup = $('#setup'), suSteps = $$('.su-step', setup);
  let suAt = 0, pairT = 0, calT = 0, calRaf = 0;
  const suGo = (n) => {
    suAt = n;
    suSteps.forEach((s, i) => { s.hidden = i !== n; });
    $$('#su-prog li').forEach((li, i) => li.classList.toggle('is-on', i <= n));
    $('#su-back').style.visibility = n < 5 ? 'visible' : 'hidden';
    clearTimeout(pairT); clearTimeout(calT); cancelAnimationFrame(calRaf);
    const step = suSteps[n];
    if (n === 1) {                                         // pairing: a short search, then connected
      const st = $('#su-pair'), go = $('.su-go', step);
      step.classList.remove('is-paired'); st.textContent = 'מחפש שרשרת…'; go.disabled = true;
      pairT = setTimeout(() => { step.classList.add('is-paired'); st.textContent = 'מחוברת · סוללה 64%'; go.disabled = false; go.focus(); }, 1600);
    }
    if (n === 5) {                                         // calibration: five rings, one per feeling, look for a baseline and find none
      $('#su-cal').textContent = '';
      $('#su-dials').innerHTML = DIALS.map(() => `<svg viewBox="0 0 120 120"><circle class="dial-track" cx="60" cy="60" r="${RING}"/><path class="dial-arc"/></svg>`).join('');
      const arcs = $$('#su-dials .dial-arc');
      const t0 = performance.now();
      const spin = (t) => {
        arcs.forEach((el, i) => {
          const k = (t - t0) / 1000, r = .5 + .5 * Math.sin(k * 1.4 + i * 1.6);   // it keeps changing its mind, feeling by feeling
          el.setAttribute('d', ringArc(.28, 1, 0));
          el.style.stroke = PAL[KEYS[i]]; el.style.opacity = (.3 + .7 * r).toFixed(2);
          el.style.transform = `rotate(${((k * 220 + i * 70) % 360).toFixed(1)}deg)`;
        });
        calRaf = requestAnimationFrame(spin);
      };
      if (reduced) spin(t0 + 400), cancelAnimationFrame(calRaf); else calRaf = requestAnimationFrame(spin);
      // a short calibration: the line at 1.6s, into the app at 2.8s
      calT = setTimeout(() => {
        $('#su-cal').textContent = 'לילה 1 · לא נמצאו נתונים לכיול. ממשיך לנסות.';
        calT = setTimeout(closeSetup, 1200);
      }, 1600);
    }
    (step.querySelector('button:not(:disabled), input') || step).focus({ preventScroll: true });
  };
  // setup opens on the logo crying once, then the first step
  // the two screens before onboarding: new or returning, then what WHEEP is
  const suPre = (id) => {
    setup.classList.add('is-pre');
    suSteps.forEach((s) => { s.hidden = true; });
    $$('.su-pre', setup).forEach((s) => { s.hidden = s.id !== id; });
    $(`#${id} button`).focus({ preventScroll: true });
  };
  const suBegin = () => { setup.classList.remove('is-pre'); $$('.su-pre', setup).forEach((s) => { s.hidden = true; }); suGo(0); };
  $('#su-new').addEventListener('click', () => suPre('su-intro'));
  $('#su-start').addEventListener('click', suBegin);
  let introTs = [];
  const openSetup = () => {
    setup.hidden = false; suPre('su-welcome');
    const sp = $('#su-splash'), lk = $('.lockup', sp), to = $('#su-welcome .su-mark');
    introTs.forEach(clearTimeout); lk.style.transform = '';
    sp.hidden = false; sp.classList.remove('is-out', 'is-hand', 'is-play'); setup.classList.remove('su-enter'); void sp.offsetWidth;   // restart the entrance
    if (reduced) {
      setTimeout(() => sp.classList.add('is-out'), 600);
      setTimeout(() => { sp.hidden = true; }, 900);
      return;
    }
    // 1. the mark grows out of a point, sharp to soft; 2. the letters rise one by one;
    // 3. the whole lockup glides into its place on the welcome screen and the screen comes up around it
    setup.classList.add('is-intro'); sp.classList.add('is-play'); introT0 = performance.now();
    introTs = [setTimeout(() => {
      const a = lk.getBoundingClientRect(), b = to.getBoundingClientRect(), z = sp.getBoundingClientRect().width / sp.offsetWidth;   // z: the device frame's scale
      lk.style.transform = `translate(${(b.left + b.width / 2 - a.left - a.width / 2) / z}px, ${(b.top + b.height / 2 - a.top - a.height / 2) / z}px) scale(${b.width / a.width})`;
      sp.classList.add('is-hand'); setup.classList.add('su-enter');
    }, 2600),
    setTimeout(() => { sp.hidden = true; lk.style.transform = ''; sp.classList.remove('is-play', 'is-hand'); setup.classList.remove('is-intro'); }, 3500)];
  };
  const closeSetup = () => {
    setup.hidden = true;
    clearTimeout(pairT); clearTimeout(calT); cancelAnimationFrame(calRaf);
    if (location.hash === '#setup') history.replaceState(null, '', location.pathname + location.search);
    show('today');
  };
  setup.addEventListener('click', (e) => {
    const go = e.target.closest('.su-step .su-go, [data-perm]');
    if (!go) return;
    if (suAt === 5) return closeSetup();
    suGo(suAt + 1);
  });
  // the profile question gates the step: he has to answer it
  // details: continue once every number is in range and a crying answer is picked
  const suDetails = () => { $('.su-go', suSteps[2]).disabled = !($$('input', suSteps[2]).every((i) => i.checkValidity()) && $('input[name="su-cry"]:checked')); };
  suSteps[2].addEventListener('input', suDetails);
  suSteps[2].addEventListener('change', suDetails);
  // back from the first step returns to what WHEEP is; skip passes over one step, never the whole setup
  $('#su-back').addEventListener('click', () => (suAt === 0 ? suPre('su-intro') : suGo(suAt - 1)));
  $('#su-skip').addEventListener('click', () => (suAt === 5 ? closeSetup() : suGo(suAt + 1)));
  $('#su-user').addEventListener('click', closeSetup);
  setup.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeSetup(); });
  $$('[data-setup]').forEach((b) => b.addEventListener('click', openSetup));

  // the app opens on setup, or where the style switch left it
  /* Paper: the wrapped's grain tile (a copy of v2/story.js → grainTile()) over the whole phone, overlay at 20%, half scale.
     Overlay leaves near-black and white almost untouched, so it shows on the feeling colours and small text stays sharp. */
  function grainTile() {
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
    return c.toDataURL('image/png');
    }
  {
    const g = document.createElement('div'); g.setAttribute('aria-hidden', 'true');
    g.style.cssText = `position:absolute;inset:0;z-index:99;border-radius:inherit;pointer-events:none;mix-blend-mode:overlay;opacity:.2;background:url(${grainTile()}) 0 0/256px 256px`;
    $('.phone').append(g);
  }

  const back = sessionStorage.getItem('wheepTab'); sessionStorage.removeItem('wheepTab');
  if (back && $(`#screen-${back}`)) show(back);
  else openSetup(); // every refresh recalibrates; only the style switch skips it
  addEventListener('hashchange', () => { if (location.hash === '#setup') openSetup(); });
})();
