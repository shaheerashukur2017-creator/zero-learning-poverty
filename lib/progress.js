// Weekly practice results for each child, kept on this device.
import { CLASS_SUBJECTS, getWeeks } from './curriculum';
import { SKILLS } from './data';

function seeded(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
  return () => {
    h += 0x6d2b79f5;
    let t = h;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const keyFor = (cls, sec, student) => `zlp-progress-${cls}${sec}-${student.en}`;
const faithKey = (cls, sec, student) => `zlp-faith-${cls}${sec}-${student.en}`;

// Results from the weeks the child already finished this term (Week 1 for everyone, Week 2 for some).
function earlierWeeks(cls, sec, student) {
  const rnd = seeded(`${cls}${sec}${student.en}subjects`);
  const ability = SKILLS.reduce((a, k) => a + student.s[k.k], 0) / SKILLS.length / 100;
  const p = { _checks: {} };
  CLASS_SUBJECTS[cls].forEach(([sub]) => {
    const done = rnd() < 0.4 ? 2 : 1;
    p[sub] = {};
    for (let w = 0; w < done; w++) {
      const total = sub === 'math' ? 5 : getWeeks(sub, cls, 'islam')[w].qs.length;
      let right = 0;
      for (let i = 0; i < total; i++) if (rnd() < ability + 0.05) right++;
      p[sub][w] = { right, total };
    }
    // Children who already finished Week 2 took last week's check on Week 1.
    if (done === 2) {
      let right = 0;
      for (let i = 0; i < 2; i++) if (rnd() < ability + 0.05) right++;
      p._checks[sub] = { upto: 1, right, total: 2 };
    }
  });
  return p;
}

export function loadProgress(cls, sec, student) {
  try {
    const raw = window.localStorage.getItem(keyFor(cls, sec, student));
    if (raw) return JSON.parse(raw);
  } catch (e) { /* storage not available */ }
  return earlierWeeks(cls, sec, student);
}

export function saveProgress(cls, sec, student, progress) {
  try { window.localStorage.setItem(keyFor(cls, sec, student), JSON.stringify(progress)); } catch (e) { /* ignore */ }
}

export function loadFaith(cls, sec, student) {
  try { return window.localStorage.getItem(faithKey(cls, sec, student)) || null; } catch (e) { return null; }
}

export function saveFaith(cls, sec, student, faith) {
  try { window.localStorage.setItem(faithKey(cls, sec, student), faith); } catch (e) { /* ignore */ }
}

// The latest weekly check in one subject: { upto: weeks it covered, right, total }, or null.
export const checkOf = (progress, sub) => ((progress && progress._checks) || {})[sub] || null;

export const pct = (r) => Math.round((100 * r.right) / r.total);

// { done: weeks finished, avg: average score in %, or null if nothing done yet, current: index of this week's topic }
export function summarise(rec) {
  const weeks = Object.values(rec || {});
  const done = Object.keys(rec || {}).length;
  return {
    done,
    avg: weeks.length ? Math.round(weeks.reduce((a, r) => a + pct(r), 0) / weeks.length) : null,
    current: Math.min(done, 3),
  };
}
