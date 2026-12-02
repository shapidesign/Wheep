/* WHEEP · every word the wrapped says, in one place. Edit here or in admin.html (which can export this file).
   {pct}, {gap}, {name}, {feel}, {shown} and {held} are filled in by the story. Data (numbers, hours, shapes) lives in gen.js and days.js. */
const COPY_DEFAULT = {
  "feelings": {
    "joy": "שמחה",
    "cry": "עצב",
    "shame": "בושה",
    "anger": "כעס",
    "fear": "חרדה"
  },
  "motion": {
    "amp": 1,
    "spread": 1
  },
  "ui": {
    "intro": "ככה עבר עליך היום.",
    "what": "wheep הוא תליון שמודד מה גבר מרגיש. זה היום שלך: מה הראית, ומה החזקת בפנים.",
    "dailySummary": "סיכום יומי",
    "wordsLead": "היום דיברת",
    "wordsUnit": "מילים",
    "wordsPeak": "הכי הרבה בין {from} ל־{to}",
    "wordsNote": "מילים לפי שעה, 07:00 עד 23:00",
    "guess": "איזה רגש הוביל את היום שלך?",
    "guessNote": "נחש · התשובה בעוד רגע",
    "minutesUnit": "דקות של {feel}",
    "minutesSplit": "{shown} מהן הראית. {held} החזקת בפנים.",
    "minutesNote": "כל צורה: 10 דקות · רגועה: הראית · מתוחה: החזקת בפנים",
    "chapters": "היום שלך, בשלושה פרקים",
    "chaptersNote": "הרגש שהחזיק הכי הרבה זמן בכל פרק, ומה עשית איתו",
    "morning": "בוקר",
    "noon": "צהריים",
    "evening": "ערב",
    "shown": "הראית",
    "held": "החזקת בפנים",
    "top5": "חמשת הרגעים של היום",
    "top5Note": "הקטעים הארוכים של היום. MPL, מדד לחץ הגבריות, עולה כשמחזיקים בפנים",
    "withPeople": "ליד אנשים",
    "alone": "לבד",
    "portrait": "הדיוקן היומי שלך",
    "portraitNote": "כל צורה היא קטע מהיום. גדולה: נמשך יותר. מתוחה: החזקת בפנים.",
    "type": "הטיפוס שלך היום",
    "typePeers": "{pct}% מהגברים היום הם {type}",
    "shownShort": "הראית",
    "heldShort": "החזקת",
    "heldPart": "נשאר בפנים",
    "aloneShown": "לבד · הראית",
    "aloneHeld": "לבד · החזקת",
    "friends": "מה שלום החברים שלך?",
    "friendsNote": "כמה מהרגש של היום כל אחד מהם החזיק בפנים",
    "friendLine": "{feel} · החזיק בפנים {gap}%",
    "friendCall": "אולי תתקשר ל{name}?",
    "friendWhy": "היום הוא החזיק בפנים {gap}% מה{feel} שלו.",
    "next": "לקראת מחר",
    "nextNote": "שלושה צעדים קטנים · MPL, מדד לחץ הגבריות, יורד כשמוציאים",
    "next_hh": "תגיד את זה בקול.",
    "next_hs": "תן שיראו.",
    "next_sh": "תישאר עם זה רגע.",
    "next_ss": "תמשיך ככה.",
    "nextWhy_hh": "החזקת את ה{feel} ליד אנשים, וגם לבד. מחר, משפט אחד על זה, למישהו.",
    "nextWhy_hs": "את ה{feel} הראית רק כשהיית לבד. מחר, שמישהו אחד יראה.",
    "nextWhy_sh": "ליד אנשים הראית את ה{feel}. לבד, החזקת. מחר, דקה עם זה בלי מסך.",
    "nextWhy_ss": "הראית את ה{feel} ליד אנשים, וגם לבד. זה נדיר.",
    "step_write": "לכתוב",
    "step_writeLine": "חמש שורות על היום.|בלי לערוך, בלי להראות.",
    "step_talk": "לדבר",
    "step_talkLine": "חמש דקות עם חבר.|לא על עבודה.",
    "step_breathe": "לנשום",
    "step_breatheLine": "דקה אחת לפני|שאתה עונה.",
    "breatheIn": "פנימה",
    "breatheOut": "החוצה",
    "shareTitle": "ככה עבר עליי היום",
    "shareNote": "wheep · הסיכום היומי",
    "typeLabel": "הטיפוס",
    "ledLabel": "הרגש שהוביל"
  },
  "profiles": {
    "anger": {
      "unit": "פעמים הרמת את הקול",
      "label": "אחת בישיבה, שלוש בארוחת ערב",
      "b": "הרמת את הקול ארבע פעמים, תמיד מול מישהו.",
      "s": "כשנשארת לבד, ה־MPL שלך המשיך לעלות."
    },
    "fear": {
      "unit": "מדד החרדה שלך, בשיא",
      "label": "22:24, כשקיבלת הודעה מהבנק",
      "b": "פתחת הודעה מהבנק בלילה.",
      "s": "לקח לך 40 דקות להירדם."
    },
    "cry": {
      "unit": "דקות שבכית",
      "label": "21:10, בסוף הסרט שראית",
      "b": "בכית בסוף הסרט, כשהיית לבד.",
      "s": "למחרת אמרת שזה מהעייפות."
    },
    "joy": {
      "unit": "פעמים שצחקת",
      "label": "11 צחוקים ליד אנשים, 3 לבד",
      "b": "רוב היום צחקת באמת.",
      "s": "שלוש פעמים צחקת גם כשאף אחד לא ראה."
    },
    "shame": {
      "unit": "פעמים שתקת כשרצית לדבר",
      "label": "בישיבה, ובשיחה עם אבא שלך",
      "b": "היה לך מה להגיד, פעמיים.",
      "s": "בשתי הפעמים בלעת את זה."
    }
  },
  "week": [
    {
      "unit": "פעמים הרמת את הקול",
      "label": "שלוש בפקק, כשהיית לבד באוטו",
      "b": "בפקק צעקת על הנהגים.",
      "s": "במשרד לא הרמת את הקול פעם אחת."
    },
    {
      "unit": "מדד החרדה שלך, בשיא",
      "label": "בישיבת הבוקר, ואחר הצהריים מול המחשב",
      "b": "כששאלו אותך, אמרת שהכל טוב.",
      "s": "מדד החרדה שלך אמר 790."
    },
    {
      "unit": "דקות שבכית",
      "label": "19:40, כשאמא שלך התקשרה",
      "b": "הטלפון צלצל, לא ענית.",
      "s": "העצב נשאר איתך עד שנרדמת."
    },
    {
      "unit": "דקות שבכית",
      "label": "07:30, כשהתקלחת",
      "b": "בכית לפני העבודה, לבד.",
      "s": "בעבודה אף אחד לא ראה."
    },
    {
      "unit": "פעמים שצחקת",
      "label": "11 צחוקים, כולם ליד אנשים",
      "b": "ליד אנשים צחקת 11 פעמים.",
      "s": "לבד, אף פעם."
    },
    {
      "unit": "מילים שאמרת בארוחת שישי",
      "label": "ישבת שם מ־20:00 עד 21:30",
      "b": "ישבת שעה וחצי עם המשפחה.",
      "s": "ולא אמרת כלום."
    },
    {
      "unit": "שעות שהיית רגוע",
      "label": "ה־MPL שלך לא עלה כל היום",
      "b": "היה לך יום שקט.",
      "s": "מה שהרגשת, הראית."
    }
  ]
};

// edits saved in this browser by admin.html sit on top of the defaults
function copyMerge(base, over) {
  if (!over || typeof over !== 'object') return base;
  const out = Array.isArray(base) ? base.slice() : { ...base };
  for (const k of Object.keys(over)) out[k] = (base[k] && typeof base[k] === 'object') ? copyMerge(base[k], over[k]) : over[k];
  return out;
}
const COPY_KEY = 'wheep-copy-5';   // -5: the five-feeling copy; edits saved for the seven feelings are left behind
let COPY_SAVED = null;
try { COPY_SAVED = JSON.parse(localStorage.getItem(COPY_KEY) || 'null'); } catch (e) { /* private mode, node: defaults only */ }
const COPY = copyMerge(COPY_DEFAULT, COPY_SAVED);
// the feelings' names are words too: they replace the ones in shape.js wherever the story, summary or app shows them
if (typeof EMO !== 'undefined') for (const k in COPY.feelings) if (EMO[k]) EMO[k].he = COPY.feelings[k];
const copyFill = (s, vals) => String(s).replace(/\{(\w+)\}/g, (m, k) => (k in vals ? vals[k] : m));

if (typeof module !== 'undefined') module.exports = { COPY, COPY_DEFAULT, copyMerge, copyFill, COPY_KEY };
