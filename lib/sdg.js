// SDG indicator 4.1.1: the share of children who reach at least a MINIMUM level of proficiency
// in (i) reading and (ii) mathematics.
//   4.1.1(a) = in Grade 2 or 3
//   4.1.1(b) = at the end of primary (Grade 5 in Bangladesh)
// Source: UNESCO Institute for Statistics (UIS), SDG 4 metadata for indicator 4.1.1.
//
// How this app decides "minimum proficiency" for one child (prototype rule, to be checked
// against the national NSA / UIS levels in the pilot):
//   Reading: Bangla reading AND Bangla understanding are both 60% or more
//            (the child is not in the red "Needs help" band in either).
//   Maths:   the child's average score in the weekly maths practice is 60% or more.
import { CLASSES, SECTIONS, rosterFor } from './roster';
import { loadProgress, summarise } from './progress';

export const MIN = 60;

export const readingOk = (s) => s.s.bnRead >= MIN && s.s.bnUnd >= MIN;

export function mathOk(cls, sec, s) {
  const avg = summarise(loadProgress(cls, sec, s).math).avg;
  return avg !== null && avg >= MIN;
}

const share = (n, d) => (d ? Math.round((100 * n) / d) : 0);

// One row per class: students, % at minimum in reading and in maths.
export function schoolProficiency(liveClass3A) {
  return CLASSES.map((cls) => {
    let n = 0; let read = 0; let math = 0;
    SECTIONS.forEach(({ en: sec }) => {
      const list = cls === 3 && sec === 'A' ? liveClass3A : rosterFor(cls, sec);
      list.forEach((s) => {
        n++;
        if (readingOk(s)) read++;
        if (mathOk(cls, sec, s)) math++;
      });
    });
    return { cls, n, read: share(read, n), math: share(math, n) };
  });
}
