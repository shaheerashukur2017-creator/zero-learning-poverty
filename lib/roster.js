// Class lists: Class 1 to 5, sections A, B and C, 20 students in each section.
import { SKILLS } from './data';

export const CLASSES = [1, 2, 3, 4, 5];
export const SECTIONS = [
  { en: 'A', bn: 'ক' },
  { en: 'B', bn: 'খ' },
  { en: 'C', bn: 'গ' },
];
export const CLASS_BN = { 1: 'প্রথম', 2: 'দ্বিতীয়', 3: 'তৃতীয়', 4: 'চতুর্থ', 5: 'পঞ্চম' };

const NAMES = [
  ['Ayaan', 'আয়ান'], ['Nafisa', 'নাফিসা'], ['Arif', 'আরিফ'], ['Sumaiya', 'সুমাইয়া'], ['Fahim', 'ফাহিম'],
  ['Lamia', 'লামিয়া'], ['Rakib', 'রাকিব'], ['Tasnim', 'তাসনিম'], ['Imran', 'ইমরান'], ['Mehjabin', 'মেহজাবিন'],
  ['Shakil', 'শাকিল'], ['Riya', 'রিয়া'], ['Tamim', 'তামিম'], ['Farzana', 'ফারজানা'], ['Naim', 'নাঈম'],
  ['Jannat', 'জান্নাত'], ['Sakib', 'সাকিব'], ['Priya', 'প্রিয়া'], ['Rifat', 'রিফাত'], ['Sadia', 'সাদিয়া'],
  ['Mahin', 'মাহিন'], ['Ayesha', 'আয়েশা'], ['Shuvo', 'শুভ'], ['Rupa', 'রূপা'], ['Hasan', 'হাসান'],
  ['Nabila', 'নাবিলা'], ['Arnob', 'অর্ণব'], ['Moumita', 'মৌমিতা'], ['Siam', 'সিয়াম'], ['Tahmina', 'তাহমিনা'],
  ['Rahat', 'রাহাত'], ['Fariha', 'ফারিহা'], ['Joy', 'জয়'], ['Ishrat', 'ইশরাত'], ['Abir', 'আবির'],
  ['Sanjida', 'সানজিদা'], ['Rony', 'রনি'], ['Afsana', 'আফসানা'], ['Tanim', 'তানিম'], ['Puja', 'পূজা'],
  ['Habib', 'হাবিব'], ['Maliha', 'মালিহা'], ['Sohan', 'সোহান'], ['Raisa', 'রাইসা'], ['Asif', 'আসিফ'],
  ['Nusaiba', 'নুসাইবা'], ['Rashed', 'রাশেদ'], ['Sinthia', 'সিনথিয়া'], ['Pavel', 'পাভেল'], ['Tania', 'তানিয়া'],
  ['Mithun', 'মিঠুন'], ['Shirin', 'শিরিন'], ['Kawsar', 'কাওসার'], ['Lubna', 'লুবনা'], ['Emon', 'ইমন'],
  ['Nishat', 'নিশাত'], ['Rubel', 'রুবেল'], ['Mahi', 'মাহি'], ['Tuhin', 'তুহিন'], ['Orpa', 'অর্পা'],
];

const MISTAKE_BY_SKILL = {
  bnRead: ['Read slowly and missed some Bangla words', 'ধীরে পড়েছে এবং কয়েকটি বাংলা শব্দ বাদ দিয়েছে'],
  bnUnd: ['Could not answer the Bangla story question', 'বাংলা গল্পের প্রশ্নের উত্তর দিতে পারেনি'],
  enRead: ['Mixed up some English words while reading', 'পড়ার সময় কিছু ইংরেজি শব্দ গুলিয়ে ফেলেছে'],
  enSpeak: ['Named the picture in Bangla instead of English', 'ছবির নাম ইংরেজির বদলে বাংলায় বলেছে'],
};

// Small seeded random number generator, so each class always shows the same sample scores.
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

function makeStudent([en, bn], key) {
  const rnd = seeded(key + en);
  const v = rnd() < 0.5 ? 'bn' : 'en';
  const s = {};
  SKILLS.forEach((k) => {
    let base = 45 + Math.round(rnd() * 50);
    if (v === 'bn' && k.k.startsWith('en')) base -= 12;
    if (v === 'en' && k.k.startsWith('bn')) base -= 12;
    s[k.k] = Math.max(25, Math.min(98, base));
  });
  const weak = SKILLS.reduce((a, b) => (s[b.k] < s[a.k] ? b : a)).k;
  return { en, bn, v, s, m: s[weak] < 85 ? [MISTAKE_BY_SKILL[weak]] : [], when: ['5 Dec', '৫ ডিসেম্বর'] };
}

// 20 students for one class and section. Class 3, Section A uses the teacher's live class list instead.
export function rosterFor(cls, sec) {
  const start = ((cls - 1) * 3 + SECTIONS.findIndex((x) => x.en === sec)) * 7;
  return Array.from({ length: 20 }, (_, i) => makeStudent(NAMES[(start + i) % NAMES.length], `${cls}${sec}`));
}

// 12 more students so Class 3, Section A also has 20.
export function extraClass3A() {
  return NAMES.slice(40, 52).map((n) => makeStudent(n, '3A'));
}
