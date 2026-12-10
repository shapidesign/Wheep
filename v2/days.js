/* WHEEP daily wrapped: the week's content + three stacked compositions.
   Shared by wrapped.html and the After Effects builder (ae/make.js → ae/build.jsx). */

/* Each day: what the pendant measured, and how much of the leading feeling was held in.
   num/unit: the headline figure, always the feeling's own measure (never pulse): a count, a duration, the anxiety index (0–1000).
   kOut / kIn: how much of the feeling he held in when he was with people (out) and when he was alone (in):
   0 = he showed it (the plain shape), 1 = he held it in (the shape's extreme). Seven days, five feelings: sadness and joy come twice,
   once held and once shown.
   marks / spans / label / b / s: the earlier 24h line and closing lines; the web story no longer draws them. */
const DAYS = [
  { day: 'ראשון', date: '22.11', emo: 'anger', kOut: .86, kIn: .14, num: '3',   count: true,  unit: 'פעמים הרמת את הקול',
    marks: [[8.2, null], [8.7, null], [18.3, 1]], spans: [] },
  { day: 'שני',   date: '23.11', emo: 'fear',  kOut: .9,  kIn: .8,  num: '790', count: true,  unit: 'מדד החרדה שלך, בשיא',
    marks: [], spans: [[9, 11.2], [14, 16]] },
  { day: 'שלישי', date: '24.11', emo: 'cry',   kOut: .9,  kIn: .72, num: '0',   count: false, unit: 'דקות שבכית',
    marks: [[19.67, 1]], spans: [] },
  { day: 'רביעי', date: '25.11', emo: 'cry',   kOut: .8,  kIn: .08, num: '2',   count: false, unit: 'דקות שבכית',
    marks: [[7.5, 0]], spans: [[7.5, 7.6]] },
  { day: 'חמישי', date: '26.11', emo: 'joy',   kOut: .16, kIn: .66, num: '11',  count: true,  unit: 'פעמים שצחקת',
    marks: [[8.5, 0], [10, 1], [11.5, 0], [13, 0], [13.4, 0], [15, 1], [17.5, 0], [19, 0], [20.2, 0], [21, 0], [22.5, 0]], spans: [] },
  { day: 'שישי',  date: '27.11', emo: 'shame', kOut: .94, kIn: .8,  num: '0',   count: false, unit: 'מילים בארוחת שישי',
    marks: [], spans: [[20, 21.5]] },
  { day: 'שבת',   date: '28.11', emo: 'joy',   kOut: .1,  kIn: .04, num: '24',  count: false, unit: 'שעות שהיית רגוע',
    marks: [], spans: [[0, 24]] },
];

// 10-12: every day had a good moment too, and the story stops on it after the hardest one: [when, what it felt like, what happened].
// Made up for the demo; a live day without one takes one of these.
const GOOD = [
  ['16:40', 'גאווה', 'הבן שלך רכב לבד, בלי גלגלי עזר.\nרצת אחריו וצעקת, הפעם משמחה.'],
  ['21:15', 'הקלה', 'התוצאות של הבדיקה יצאו תקינות.\nהדופק שלך ירד ל־62, לראשונה היום.'],
  ['13:05', 'שמחה', 'אבא שלך שלח הודעה קולית ארוכה מדי.\nצחקת עד דמעות, מהסוג הטוב.'],
  ['18:30', 'פרפרים בבטן', 'היא ענתה ״כן״ לדייט ביום חמישי.\nקראת את ההודעה שלוש פעמים.'],
  ['10:20', 'התרגשות', 'קיבלת את התפקיד.\nהדבר הראשון שעשית: התקשרת לאמא.'],
  ['22:40', 'קרבה', 'אחרי הארוחה אחיך אמר ״תודה שבאת״.\nנשארתם לדבר במרפסת עד חצות.'],
  ['07:30', 'ציפייה', 'קמת לפני כולם והכנת קפה.\nחשבת על הטיול של שבוע הבא.'],
];
DAYS.forEach((d, i) => d.good = GOOD[i]);

// the week's words can be edited in copy.js / admin.html (COPY.week[i] overrides unit, label, b, s)
if (typeof COPY !== 'undefined') DAYS.forEach((d, i) => Object.assign(d, COPY.week[i] || {}));

// the weekly demo belongs to one (made-up) person; the live page uses the visitor's own name
const DEMO_NAME = 'אורי';

const SECOLO = ['Secolo19', 'Secolo20', 'Secolo21', 'Secolo22'];   // regular cuts only: the motion is the cut between them

// a poster's five colours, all read as one feeling
function palette(hex) {
  const rgb = h => [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16));
  const mix = (a, b, t) => '#' + rgb(a).map((v, i) => Math.round(v + (rgb(b)[i] - v) * t).toString(16).padStart(2, '0')).join('');
  return { m: hex, a: mix(hex, '#FFFFFF', .55), b: mix(hex, '#16130F', .5), k: '#16130F', w: '#FFFFFF' };
}

if (typeof module !== 'undefined') module.exports = { DAYS, palette, SECOLO, DEMO_NAME };
