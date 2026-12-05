// Shared content and starting data for the app.

export const SKILLS = [
  { k: 'bnRead', ic: '📖', en: 'Bangla reading', bn: 'বাংলা পড়া' },
  { k: 'bnUnd', ic: '💡', en: 'Bangla understanding', bn: 'বাংলা বোঝা' },
  { k: 'enRead', ic: '🔤', en: 'English reading', bn: 'ইংরেজি পড়া' },
  { k: 'enSpeak', ic: '🗣️', en: 'English speaking', bn: 'ইংরেজি বলা' },
];

export const LEVEL = {
  g: ['Good', 'ভালো'],
  y: ['Needs practice', 'অনুশীলন দরকার'],
  r: ['Needs help', 'সাহায্য দরকার'],
};

// 85% and above = at class level, 60–84% = needs practice, below 60% = needs help
export const level = (s) => (s >= 85 ? 'g' : s >= 60 ? 'y' : 'r');

export const weakest = (scores) =>
  SKILLS.reduce((a, b) => (scores[b.k] < scores[a.k] ? b : a));

export const INSTITUTIONS = [
  { en: 'Green Valley Primary School', bn: 'গ্রিন ভ্যালি প্রাথমিক বিদ্যালয়', city: ['Sylhet', 'সিলেট'] },
  { en: 'Sunrise Kindergarten', bn: 'সানরাইজ কিন্ডারগার্টেন', city: ['Dhaka', 'ঢাকা'] },
  { en: 'Padma Government Primary School', bn: 'পদ্মা সরকারি প্রাথমিক বিদ্যালয়', city: ['Rajshahi', 'রাজশাহী'] },
  { en: 'Riverside English Version School', bn: 'রিভারসাইড ইংলিশ ভার্সন স্কুল', city: ['Chattogram', 'চট্টগ্রাম'] },
  { en: 'Meghna Ideal School', bn: 'মেঘনা আইডিয়াল স্কুল', city: ['Cumilla', 'কুমিল্লা'] },
];

export function initialStudents() {
  return [
    { en: 'Rafi', bn: 'রাফি', v: 'bn', s: { bnRead: 95, bnUnd: 70, enRead: 72, enSpeak: 40 },
      m: [['Said "rise" instead of "rises"', '"rises"-এর বদলে বলেছে "rise"'],
          ['Named the cat picture in Bangla ("বিড়াল") instead of English', 'বিড়ালের ছবি ইংরেজির বদলে বাংলায় বলেছে ("বিড়াল")']],
      when: ['last week', 'গত সপ্তাহ'] },
    { en: 'Nusrat', bn: 'নুসরাত', v: 'bn', s: { bnRead: 96, bnUnd: 92, enRead: 90, enSpeak: 68 }, m: [['Paused on "beautiful"', '"beautiful" শব্দে থেমে গেছে']] },
    { en: 'Tanvir', bn: 'তানভীর', v: 'en', s: { bnRead: 70, bnUnd: 66, enRead: 95, enSpeak: 92 }, m: [['Read "প্রতিদিন" slowly, letter by letter', '"প্রতিদিন" অক্ষর ধরে ধরে ধীরে পড়েছে']] },
    { en: 'Mim', bn: 'মিম', v: 'en', s: { bnRead: 45, bnUnd: 50, enRead: 94, enSpeak: 96 }, m: [['Skipped two Bangla words', 'দুটি বাংলা শব্দ বাদ দিয়েছে'], ['Could not answer the Bangla story question', 'বাংলা গল্পের প্রশ্নের উত্তর দিতে পারেনি']] },
    { en: 'Sabbir', bn: 'সাব্বির', v: 'bn', s: { bnRead: 93, bnUnd: 74, enRead: 52, enSpeak: 38 }, m: [['Said "sun" as "son"', '"sun"-কে বলেছে "son"']] },
    { en: 'Anika', bn: 'আনিকা', v: 'en', s: { bnRead: 72, bnUnd: 90, enRead: 97, enSpeak: 94 }, m: [['Mixed up "স্কুলে" and "স্কুল"', '"স্কুলে" ও "স্কুল" গুলিয়ে ফেলেছে']] },
    { en: 'Jahid', bn: 'জাহিদ', v: 'bn', s: { bnRead: 91, bnUnd: 88, enRead: 75, enSpeak: 45 }, m: [['Answered the picture question in Bangla', 'ছবির প্রশ্নের উত্তর বাংলায় দিয়েছে']] },
    { en: 'Tisha', bn: 'তিশা', v: 'en', s: { bnRead: 66, bnUnd: 48, enRead: 92, enSpeak: 90 }, m: [['Picked the wrong answer in the Bangla story', 'বাংলা গল্পে ভুল উত্তর বেছে নিয়েছে']] },
  ].map((s) => ({ ...s, when: s.when || ['5 Dec', '৫ ডিসেম্বর'] }));
}

export const initialLessons = [
  { skill: 'bnRead', topic: ['Reading short sentences: স্কুলে, বাড়িতে', 'ছোট বাক্য পড়া: স্কুলে, বাড়িতে'], date: '1 Dec' },
  { skill: 'enSpeak', topic: ['Naming animals in English: cat, dog, fish', 'ইংরেজিতে প্রাণীর নাম: cat, dog, fish'], date: '2 Dec' },
  { skill: 'bnUnd', topic: ['Story questions: who, what, how many', 'গল্পের প্রশ্ন: কে, কী, কয়টি'], date: '3 Dec' },
];

export const initialNotices = [
  ["Please let your child do this week's check before Thursday.", 'বৃহস্পতিবারের আগে সন্তানকে এই সপ্তাহের যাচাই দিতে দিন।'],
];

// The weekly voice check is now split by language, so a child who opens the
// Bangla check only ever sees Bangla, and English only ever sees English.
// Each set has 5 items across three different mechanisms: reading a sentence
// aloud, naming a picture, and listening to a short story and answering a
// question. "read" and "say" are recorded and sent to the teacher or parent
// to mark (see ReviewRecordings.js); "understand" is graded right away
// because it is a multiple-choice answer, not a judgement about speech.
export const BN_TASKS = [
  { type: 'read', skill: 'bnRead', lang: 'bn', text: 'আমি প্রতিদিন স্কুলে যাই।' },
  { type: 'read', skill: 'bnRead', lang: 'bn', text: 'আমার একটি লাল ফুল আছে।' },
  { type: 'say', skill: 'bnUnd', lang: 'bn', pic: '📖', answer: 'বই' },
  { type: 'understand', skill: 'bnUnd', lang: 'bn', story: 'রিনার দুটি আপেল ছিল। সে একটি আপেল মিনাকে দিল।',
    q: 'এখন রিনার কাছে কয়টি আপেল আছে?',
    choices: [{ pic: '🍎', lab: '১', v: 1 }, { pic: '🍎🍎', lab: '২', v: 2 }, { pic: '🚫', lab: '০', v: 0 }], answer: 1 },
  { type: 'understand', skill: 'bnUnd', lang: 'bn', story: 'করিমের তিনটি বল ছিল। সে একটি বল হারিয়ে ফেলল।',
    q: 'এখন করিমের কাছে কয়টি বল আছে?',
    choices: [{ pic: '⚽⚽', lab: '২', v: 2 }, { pic: '⚽', lab: '১', v: 1 }, { pic: '⚽⚽⚽', lab: '৩', v: 3 }], answer: 2 },
];

export const EN_TASKS = [
  { type: 'read', skill: 'enRead', lang: 'en', text: 'The sun rises in the east.' },
  { type: 'read', skill: 'enRead', lang: 'en', text: 'I have a big red ball.' },
  { type: 'say', skill: 'enSpeak', lang: 'en', pic: '🐱', answer: 'cat' },
  { type: 'say', skill: 'enSpeak', lang: 'en', pic: '🐟', answer: 'fish' },
  { type: 'understand', skill: 'enRead', lang: 'en', story: 'Rina had two apples. She gave one apple to Mina.',
    q: 'How many apples does Rina have now?',
    choices: [{ pic: '🍎', lab: '1', v: 1 }, { pic: '🍎🍎', lab: '2', v: 2 }, { pic: '🚫', lab: '0', v: 0 }], answer: 1 },
];

// Home activities, chosen by the child's weakest skill.
export const ACTIVITIES = {
  enSpeak: { en: 'Show each picture. Tap it to hear the English word, then ask your child to say it. You do not need to know English yourself.',
    bn: 'প্রতিটি ছবি দেখান। ছবিতে চাপ দিলে ইংরেজি শব্দটি শোনা যাবে, তারপর সন্তানকে বলতে বলুন। আপনার নিজের ইংরেজি জানার দরকার নেই।',
    items: [['🐱', 'cat'], ['📖', 'book'], ['☀️', 'sun'], ['🌳', 'tree'], ['🐟', 'fish']], lang: 'en' },
  enRead: { en: 'Point to each word and ask your child to read it. Tap the word to check the right sound.',
    bn: 'প্রতিটি শব্দ দেখিয়ে সন্তানকে পড়তে বলুন। সঠিক উচ্চারণ শুনতে শব্দে চাপ দিন।',
    items: [['', 'sun'], ['', 'red'], ['', 'big'], ['', 'run']], lang: 'en' },
  bnUnd: { en: 'Tap to hear the short story together, then ask: "What did Rina get?"',
    bn: 'ছোট গল্পটি একসাথে শুনতে চাপ দিন, তারপর জিজ্ঞেস করুন: "রিনা কী পেল?"',
    items: [['📚', 'রিনা স্কুলে গেল। সে একটি বই পেল।']], lang: 'bn' },
  bnRead: { en: 'Ask your child to read each word aloud. Tap a word to hear it.',
    bn: 'সন্তানকে প্রতিটি শব্দ জোরে পড়তে বলুন। শুনতে শব্দে চাপ দিন।',
    items: [['', 'মা'], ['', 'বই'], ['', 'ফুল'], ['', 'নদী']], lang: 'bn' },
};

export const DUTIES = [
  ['Let my child take the 3-minute check once this week', 'এই সপ্তাহে সন্তানকে একবার ৩ মিনিটের যাচাই দিতে দেওয়া'],
  ['Listen to the weekly summary', 'সাপ্তাহিক সারসংক্ষেপ শোনা'],
  ['Do the 5-minute home activity on at least 3 days', 'অন্তত ৩ দিন ৫ মিনিটের বাড়ির কাজ করা'],
  ['Make sure my child goes to school every day', 'সন্তান প্রতিদিন স্কুলে যায় তা নিশ্চিত করা'],
  ["Reply to the teacher's notices", 'শিক্ষকের নোটিশের উত্তর দেওয়া'],
];

export const GRADE_BARS = [
  { g: ['Grade 1', '১ম'], bn: 74, en: 55 },
  { g: ['Grade 2', '২য়'], bn: 68, en: 46 },
  { g: ['Grade 3', '৩য়'], bn: 61, en: 39 },
  { g: ['Grade 4', '৪র্থ'], bn: 57, en: 35 },
  { g: ['Grade 5', '৫ম'], bn: 52, en: 30 },
];
