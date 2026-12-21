// Кюи для уроков. Переведены вручную из нот с kazakwa.ucoz.com (раздел «Ноты для домбры»).
//
// Запись: каждый такт — строка ударов через пробел.
//   "B4/G4"  — верхний звук (струна Соль) / нижний звук (струна Ре)
//   "-/D4"   — только струна Ре;  "G4/-" — только струна Соль
//   ":1" шестнадцатая, ":2" восьмая (по умолчанию), ":4" четверть, ":6" четверть с точкой
// Ноты записаны как в нотах (на октаву выше реального звучания домбры).
// transpose — сдвиг в полутонах (Қара жорға записана в строе до–фа, сдвигаем в ре–соль).
// drone — нижний звук, если у удара он не указан.

const P1 = "G4/G4 -/D4 G4/G4 -/D4";   // «соль» с открытой ре
const P5 = "B4/G4 -/D4 B4/G4 -/D4";

const KUIS = [
  {
    id: "kenes2",
    title: "Кеңес (2-түрі)",
    author: "Халық күйі",
    level: "Самый простой",
    tip: "Почти всё — восьмые. Играйте ровно, удар вниз — вверх.",
    tempo: 76, // четвертей в минуту для полного темпа
    bars: [
      "D5/G4:4 D5/G4:4",
      "D5/G4 B4/G4:1 C5/G4:1 D5/G4 D5/G4",
      "D5/G4 D5/G4 D5/G4 D5/G4",
      "E5/A4 D5/A4 C5/A4 D5/A4",
      "B4/G4 A4/D4 B4/G4:4",
      "A4/D4 A4/D4 B4/G4:4",
      "A4/D4 B4/G4 G4/D4:4",
      "G4/D4:4 G4/D4:4",
      "B4/G4 C5/G4:1 D5/G4:1 B4/G4:1 A4/D4:1 B4/G4",
      "A4/D4 A4/D4 B4/G4:4",
      "B4/G4 C5/G4:1 D5/G4:1 B4/G4:1 A4/D4:1 B4/G4",
      "A4/D4 A4/D4 B4/G4:4",
      "A4/D4 B4/G4 G4/D4:4",
      "G4/D4:4 G4/D4:4",
      "C5/G4 D5/G4 B4/G4 B4/G4",
      "A4/D4 A4/D4 B4/G4:4",
      "C5/G4 D5/G4 B4/G4 B4/G4",
      "A4/D4 A4/D4 B4/G4:4",
      "A4/D4 B4/G4 G4/D4:4",
      "G4/D4:4 G4/D4:4",
      "G4/D4:4",
    ],
  },
  {
    id: "kenes1",
    title: "Кеңес (1-түрі), начало",
    author: "Халық күйі",
    level: "Простой",
    tip: "Четверть «соль» звучит вместе со струной Ре, потом отдельно открытая Ре.",
    tempo: 72,
    bars: [
      P1,
      "G4/- G4/- G4/G4 -/D4",
      P1,
      "G4/- G4/- G4/G4 -/D4",
      P5,
      "B4/G4 D5/G4 C5/G4 A4/D4",
      "B4/G4 C5/G4 D5/G4 B4/G4",
      P1,
      "C5/A4:1 C5/A4:1 C5/A4 C5/A4 C5/A4",
      "C5/A4 E5/A4 D5/A4 C5/A4",
      "B4/G4 D5/G4 D5/G4 B4/G4",
      P1,
      "D5/A4:1 D5/A4:1 D5/A4 D5/A4 E5/A4",
      "F5/A4 D5/A4 E5/A4 D5/A4",
      "B4/G4 D5/G4 D5/G4 B4/G4",
      P1,
      P5,
      "B4/G4 D5/G4 C5/G4 A4/D4",
      "B4/G4 C5/G4 D5/G4 B4/G4",
      P1,
      "A4/D4:1 A4/D4:1 A4/D4 A4/D4 G4/D4",
      "A4/D4 B4/G4 C5/G4 B4/G4",
      "C5/G4 D5/G4 D5/G4 B4/G4",
      P1,
      "G4/G4:4",
    ],
  },
  {
    id: "karazhorga",
    title: "Қара жорға",
    author: "Халық күйі",
    level: "Средний: доходит до 14 лада",
    tip: "Струна Ре звучит открытой всё время, мелодия — на струне Соль. Ритм «долго-коротко», как шаг иноходца.",
    tempo: 70, // для 12/8: четвертей в минуту
    transpose: 2,
    drone: "C4",
    bars: [
      "C5:4 C5 C5:4 C5 C5:4 C5 G4 A4 B4",
      "C5:4 C5 C5:4 C5 C5:4 C5 D5 B4 D5",
      "C5:4 C5 C5:4 C5 C5:4 C5 G4 A4 B4",
      "C5:4 C5 C5:4 C5 C5:4 C5 D5 B4 D5",
      "C5:4 C5 C5:4 C5 C5:4 C5 D5 E5 F5",
      "G5:4 G5 G5:4 G5 G5:4 G5 F5 E5 F5",
      "G5:4 G5 G5:4 G5 G5:4 G5 D5 E5 F5",
      "G5:4 G5 G5:4 G5 G5:4 G5 F5 E5 F5",
      "G5:4 G5 G5:4 G5 G5:4 G5 F5 E5 F5",
      "F5:4 E5 G5:4 D5 E5:4 D5 C5:4 E5",
      "F5:4 E5 G5:4 D5 E5:4 D5 C5:4 D5",
      "E5:4 D5 C5:4 D5 E5:4 D5 C5:4 D5",
      "E5:4 D5 C5:4 D5 E5:4 D5 C5:4 D5",
      "E5 F5 E5 E5 F5 E5 E5 F5 E5 E5 F5 E5",
      "E5 F5 E5 E5 F5 E5 E5 F5 E5 E5 F5 E5",
      "C5:4 C5 C5:4 C5 C5:4 C5 D5 B4 D5",
      "C5:4 C5 C5:4 C5 C5:4 C5 G4 A4 B4",
      "C5:4 C5 C5:4 C5 C5:4 C5 D5 B4 D5",
      "C5:4 C5 D5 B4 D5 C5:4 C5 D5 B4 D5",
      "C5:4 C5 C5 B4 C5 C5:4 C5 D5 B4 D5",
      "C5:4 C5 C5:4 C5 C5:4 C5 F4 G4 A4",
      "A4:4 A4 A4:4 A4 A4:4 A4 A4 G4 Bb4",
      "A4:4 A4 A4:4 A4 A4:4 A4 G4 A4 B4",
      "C5:4 C5 C5:4 C5 C5:4 C5 D5 B4 D5",
      "C5:4 C5 C5:4 C5 C5:4 C5 F4 G4 A4",
      "A4:4 A4 A4:4 A4 A4:4 A4 A4 G4 Bb4",
      "A4:4 A4 A4:4 A4 A4:4 A4 G4 A4 B4",
      "C5:4 C5 C5:4 C5 C5:4 C5 D5 B4 D5",
      "C5:4 C5 C5:4 C5 C5:4 C5 D5 E5 F5",
      "F5:4 E5 G5:4 D5 E5:4 D5 C5:4 E5",
      "E5:4 D5 G5:4 D5 E5:4 D5 C5:4 D5",
      "E5:4 D5 C5:4 D5 E5:4 D5 C5:4 D5",
      "E5:4 D5 C5:4 D5 E5:4 D5 C5:4 D5",
      "E5:4 D5 C5:4 C5 C5:4 C5 C5:4 C5",
      "C5:4",
    ],
  },
];

// ---------- разбор записи ----------
const NOTE_IDX = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
function nameToMidi(n) {
  const m = /^([A-G])(#|b)?(\d)$/.exec(n);
  if (!m) throw new Error("Плохая нота: " + n);
  return 12 * (+m[3] + 1) + NOTE_IDX[m[1]] + (m[2] === "#" ? 1 : m[2] === "b" ? -1 : 0);
}
const G4 = 67, D4 = 62; // открытые струны в записи нот

// Возвращает список ударов: {bar, t (в 16-х), dur, g (лад Соль|null), d (лад Ре|null), mTop, mBot (midi реального звука|null)}
function parseKui(k) {
  const tr = k.transpose || 0;
  const strokes = [];
  let t = 0;
  k.bars.forEach((bar, bi) => {
    bar.trim().split(/\s+/).forEach((tok) => {
      let [notes, dur] = tok.split(":");
      dur = dur ? +dur : 2;
      let [top, bot] = notes.split("/");
      if (bot === undefined) bot = k.drone || "-";
      const mt = top && top !== "-" ? nameToMidi(top) + tr : null;
      const mb = bot && bot !== "-" ? nameToMidi(bot) + tr : null;
      const s = {
        bar: bi, t, dur,
        g: mt === null ? null : mt - G4,
        d: mb === null ? null : mb - D4,
        mTop: mt === null ? null : mt - 12, // домбра звучит на октаву ниже записи
        mBot: mb === null ? null : mb - 12,
      };
      if ((s.g !== null && s.g < 0) || (s.d !== null && s.d < 0)) throw new Error(`Нота ниже открытой струны: ${k.id}, такт ${bi + 1}, ${tok}`);
      strokes.push(s);
      t += dur;
    });
  });
  return strokes;
}
