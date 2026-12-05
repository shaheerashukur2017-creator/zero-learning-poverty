// Subjects for Class 1 to 5 as listed in the NCTB primary curriculum, with a 4-week practice plan for each.
// Text is written "English|Bangla". When there is no "|", the same text is used in both languages.
// In every question the first option is the right answer; the app shuffles the options before showing them.

const L = (s) => (s.includes('|') ? s.split('|') : [s, s]);
const Q = (q, ...opts) => ({ q: L(q), o: opts.map(L) });
const W = (topic, ...qs) => ({ topic: L(topic), qs });
const P = (topic, passage, ...qs) => ({ topic: L(topic), passage: L(passage), qs });

export const SUBJECT_INFO = {
  bangla: { ic: '📖', name: L('Bangla|বাংলা') },
  english: { ic: '🔤', name: L('English (English for Today)|ইংরেজি (English for Today)') },
  math: { ic: '🔢', name: L('Mathematics|প্রাথমিক গণিত') },
  socsci: { ic: '🌏', name: L('Social Science & Primary Science|সমাজ ও প্রাথমিক বিজ্ঞান') },
  env: { ic: '🌿', name: L('Environment, Society & Science|পরিবেশ, সমাজ ও বিজ্ঞান পরিচিতি') },
  science: { ic: '🔬', name: L('Elementary Science|প্রাথমিক বিজ্ঞান') },
  bgs: { ic: '🗺️', name: L('Bangladesh and Global Studies|বাংলাদেশ ও বিশ্বপরিচয়') },
  religion: { ic: '🕊️', name: L('Religion & Moral Education|ধর্ম ও নৈতিক শিক্ষা') },
  health: { ic: '🏃', name: L('Physical & Mental Health Education|শারীরিক ও মানসিক স্বাস্থ্য শিক্ষা') },
  arts: { ic: '🎨', name: L('Arts & Crafts|চারু ও কারুকলা') },
};

const BOOK = L('With textbook|পাঠ্যবই আছে');
const GUIDED = L('Teacher-guided|শিক্ষক-নির্দেশিত');

// [subject, mode] in the order the curriculum lists them for each class.
export const CLASS_SUBJECTS = {
  1: [['bangla', BOOK], ['english', BOOK], ['math', BOOK], ['socsci', GUIDED], ['health', GUIDED], ['arts', GUIDED], ['religion', GUIDED]],
  2: [['bangla', BOOK], ['english', BOOK], ['math', BOOK], ['env', GUIDED], ['health', GUIDED], ['arts', GUIDED], ['religion', GUIDED]],
  3: [['bangla', BOOK], ['english', BOOK], ['math', BOOK], ['science', BOOK], ['bgs', BOOK], ['religion', BOOK], ['health', GUIDED], ['arts', null]],
  4: [['bangla', BOOK], ['english', BOOK], ['math', BOOK], ['science', BOOK], ['bgs', BOOK], ['religion', BOOK], ['health', GUIDED], ['arts', null]],
  5: [['bangla', BOOK], ['english', BOOK], ['math', BOOK], ['science', BOOK], ['bgs', BOOK], ['religion', BOOK], ['health', GUIDED], ['arts', GUIDED]],
};

// Religion & Moral Education: the child takes the one that matches their faith.
export const FAITHS = ['islam', 'hindu', 'christian', 'buddhist'];
export function faithName(f, cls) {
  const lower = {
    islam: 'Islam & Moral Education|ইসলাম ও নৈতিক শিক্ষা',
    hindu: 'Hinduism & Moral Education|হিন্দুধর্ম ও নৈতিক শিক্ষা',
    christian: 'Christianity & Moral Education|খ্রিষ্টধর্ম ও নৈতিক শিক্ষা',
    buddhist: 'Buddhism & Moral Education|বৌদ্ধধর্ম ও নৈতিক শিক্ষা',
  };
  const upper = {
    islam: 'Islamic Studies|ইসলাম শিক্ষা',
    hindu: 'Hindu Religion Studies|হিন্দুধর্ম শিক্ষা',
    christian: 'Christian Religion Studies|খ্রিষ্টধর্ম শিক্ষা',
    buddhist: 'Buddhist Religion Studies|বৌদ্ধধর্ম শিক্ষা',
  };
  return L((cls <= 2 ? lower : upper)[f]);
}

/* ---------------- Bangla ---------------- */
const BANGLA = {
  1: [
    W('Vowels (Shorborno)|স্বরবর্ণ',
      Q('Which letter comes after অ?|অ-এর পরে কোন বর্ণ?', 'আ', 'ই', 'উ'),
      Q('Which letter comes after ই?|ই-এর পরে কোন বর্ণ?', 'ঈ', 'উ', 'এ'),
      Q('Which letter comes after উ?|উ-এর পরে কোন বর্ণ?', 'ঊ', 'ঋ', 'এ'),
      Q('Which letter comes after এ?|এ-এর পরে কোন বর্ণ?', 'ঐ', 'ও', 'ঔ')),
    W('Consonants (Byanjonborno)|ব্যঞ্জনবর্ণ',
      Q('Which letter comes after ক?|ক-এর পরে কোন বর্ণ?', 'খ', 'গ', 'ঘ'),
      Q('Which letter comes after চ?|চ-এর পরে কোন বর্ণ?', 'ছ', 'জ', 'ঝ'),
      Q('Which letter comes after প?|প-এর পরে কোন বর্ণ?', 'ফ', 'ব', 'ভ'),
      Q('Which letter comes after ম?|ম-এর পরে কোন বর্ণ?', 'য', 'র', 'ল')),
    W('Picture words|ছবি দেখে শব্দ',
      Q('🐟 What is this called in Bangla?|🐟 এটি কী?', 'মাছ', 'মা', 'মামা'),
      Q('🌸 What is this called in Bangla?|🌸 এটি কী?', 'ফুল', 'ফল', 'বল'),
      Q('🌳 What is this called in Bangla?|🌳 এটি কী?', 'গাছ', 'গান', 'মাছ'),
      Q('🐱 What is this called in Bangla?|🐱 এটি কী?', 'বিড়াল', 'বাঘ', 'বক')),
    W('First letter of a word|শব্দের প্রথম বর্ণ',
      Q('What is the first letter of "মাছ"?|"মাছ" শব্দের প্রথম বর্ণ কোনটি?', 'ম', 'ছ', 'আ'),
      Q('What is the first letter of "বই"?|"বই" শব্দের প্রথম বর্ণ কোনটি?', 'ব', 'ই', 'দ'),
      Q('What is the first letter of "কলা"?|"কলা" শব্দের প্রথম বর্ণ কোনটি?', 'ক', 'ল', 'খ'),
      Q('What is the first letter of "আম"?|"আম" শব্দের প্রথম বর্ণ কোনটি?', 'আ', 'অ', 'ম')),
  ],
  2: [
    W('Picture words|ছবি দেখে শব্দ',
      Q('🐘 What is this called in Bangla?|🐘 এটি কী?', 'হাতি', 'হাঁস', 'হরিণ'),
      Q('🦆 What is this called in Bangla?|🦆 এটি কী?', 'হাঁস', 'হাতি', 'মুরগি'),
      Q('🌙 What is this called in Bangla?|🌙 এটি কী?', 'চাঁদ', 'তারা', 'সূর্য'),
      Q('🥭 What is this called in Bangla?|🥭 এটি কী?', 'আম', 'জাম', 'কলা')),
    W('Opposite words|বিপরীত শব্দ',
      Q('Opposite of "দিন"|"দিন"-এর বিপরীত শব্দ', 'রাত', 'সকাল', 'আলো'),
      Q('Opposite of "বড়"|"বড়"-এর বিপরীত শব্দ', 'ছোট', 'লম্বা', 'মোটা'),
      Q('Opposite of "সাদা"|"সাদা"-এর বিপরীত শব্দ', 'কালো', 'লাল', 'নীল'),
      Q('Opposite of "ভালো"|"ভালো"-এর বিপরীত শব্দ', 'মন্দ', 'সুন্দর', 'নতুন')),
    W('Complete the sentence|বাক্য পূরণ',
      Q('Fill the gap: আকাশে ___ ওঠে।|শূন্যস্থান পূরণ করো: আকাশে ___ ওঠে।', 'সূর্য', 'মাছ', 'বই'),
      Q('Fill the gap: আমি স্কুলে ___ যাই।|শূন্যস্থান পূরণ করো: আমি স্কুলে ___ যাই।', 'পড়তে', 'ঘুমাতে', 'রাঁধতে'),
      Q('Fill the gap: গরু ___ খায়।|শূন্যস্থান পূরণ করো: গরু ___ খায়।', 'ঘাস', 'বই', 'পাথর'),
      Q('Fill the gap: পাখি আকাশে ___।|শূন্যস্থান পূরণ করো: পাখি আকাশে ___।', 'ওড়ে', 'পড়ে', 'রাঁধে')),
    W('One and many|এক ও অনেক',
      Q('Which word means many?|কোন শব্দটি অনেক বোঝায়?', 'বইগুলো', 'বই', 'বইটি'),
      Q('Which word means many?|কোন শব্দটি অনেক বোঝায়?', 'ছেলেরা', 'ছেলে', 'ছেলেটি'),
      Q('Which word means many?|কোন শব্দটি অনেক বোঝায়?', 'ফুলগুলো', 'ফুল', 'ফুলটি'),
      Q('Which word means many?|কোন শব্দটি অনেক বোঝায়?', 'পাখিরা', 'পাখি', 'পাখিটি')),
  ],
  3: [
    W('Words with the same meaning|সমার্থক শব্দ',
      Q('Another word for "সূর্য"|"সূর্য"-এর সমার্থক শব্দ', 'রবি', 'শশী', 'জল'),
      Q('Another word for "চাঁদ"|"চাঁদ"-এর সমার্থক শব্দ', 'শশী', 'রবি', 'বায়ু'),
      Q('Another word for "পানি"|"পানি"-এর সমার্থক শব্দ', 'জল', 'ফুল', 'মাটি'),
      Q('Another word for "মা"|"মা"-এর সমার্থক শব্দ', 'জননী', 'ভগিনী', 'বন্ধু')),
    W('Opposite words|বিপরীত শব্দ',
      Q('Opposite of "সত্য"|"সত্য"-এর বিপরীত শব্দ', 'মিথ্যা', 'সুন্দর', 'সরল'),
      Q('Opposite of "শুরু"|"শুরু"-এর বিপরীত শব্দ', 'শেষ', 'মাঝ', 'আগে'),
      Q('Opposite of "জয়"|"জয়"-এর বিপরীত শব্দ', 'পরাজয়', 'বিজয়', 'আনন্দ'),
      Q('Opposite of "আলো"|"আলো"-এর বিপরীত শব্দ', 'অন্ধকার', 'আকাশ', 'রোদ')),
    W('Complete the sentence|বাক্য পূরণ',
      Q('Fill the gap: আমাদের দেশের নাম ___।|শূন্যস্থান পূরণ করো: আমাদের দেশের নাম ___।', 'বাংলাদেশ', 'ঢাকা', 'পদ্মা'),
      Q('Fill the gap: বর্ষাকালে খুব ___ হয়।|শূন্যস্থান পূরণ করো: বর্ষাকালে খুব ___ হয়।', 'বৃষ্টি', 'শীত', 'তুষারপাত'),
      Q('Fill the gap: কৃষক মাঠে ___ চাষ করেন।|শূন্যস্থান পূরণ করো: কৃষক মাঠে ___ চাষ করেন।', 'ধান', 'মাছ', 'বই'),
      Q('Fill the gap: শিক্ষক আমাদের ___ পড়ান।|শূন্যস্থান পূরণ করো: শিক্ষক আমাদের ___ পড়ান।', 'ক্লাসে', 'নদীতে', 'গাছে')),
    P('Read and answer|পড়ে বুঝি',
      'রিনা রোজ সকালে বাগানে যায়। সেখানে সে গাছে পানি দেয়। বাগানে লাল আর হলুদ ফুল ফোটে।',
      Q('When does Rina go to the garden?|রিনা কখন বাগানে যায়?', 'রোজ সকালে', 'রাতে', 'দুপুরে'),
      Q('What does she do in the garden?|সে বাগানে কী করে?', 'গাছে পানি দেয়', 'ঘুমায়', 'বই পড়ে'),
      Q('What colour are the flowers?|বাগানে কোন রঙের ফুল ফোটে?', 'লাল আর হলুদ', 'নীল আর সাদা', 'শুধু কালো')),
  ],
  4: [
    W('Words with the same meaning|সমার্থক শব্দ',
      Q('Another word for "ফুল"|"ফুল"-এর সমার্থক শব্দ', 'পুষ্প', 'পত্র', 'ফল'),
      Q('Another word for "গাছ"|"গাছ"-এর সমার্থক শব্দ', 'তরু', 'নদী', 'পাখি'),
      Q('Another word for "আকাশ"|"আকাশ"-এর সমার্থক শব্দ', 'গগন', 'সাগর', 'ভূমি'),
      Q('Another word for "বাতাস"|"বাতাস"-এর সমার্থক শব্দ', 'বায়ু', 'জল', 'অগ্নি')),
    W('Naming and describing words|বিশেষ্য ও বিশেষণ',
      Q('Which word describes something (adjective)?|কোনটি বিশেষণ (গুণ বোঝায়)?', 'লাল', 'ফুল', 'দৌড়'),
      Q('Which word describes something (adjective)?|কোনটি বিশেষণ (গুণ বোঝায়)?', 'সুন্দর', 'বাড়ি', 'খায়'),
      Q('Which word is a name (noun)?|কোনটি বিশেষ্য (নাম বোঝায়)?', 'ঢাকা', 'মিষ্টি', 'যাওয়া'),
      Q('Which word is a name (noun)?|কোনটি বিশেষ্য (নাম বোঝায়)?', 'নদী', 'ঠান্ডা', 'হাসে')),
    W('Punctuation marks|যতিচিহ্ন',
      Q('Which mark ends a question?|প্রশ্নের শেষে কোন চিহ্ন বসে?', '?', '।', '!'),
      Q('Which mark ends an ordinary Bangla sentence?|সাধারণ বাংলা বাক্যের শেষে কোন চিহ্ন বসে?', '। (দাঁড়ি)', '?', '!'),
      Q('Which mark shows surprise or joy?|বিস্ময় বা আনন্দ বোঝাতে কোন চিহ্ন বসে?', '!', '।', '?'),
      Q('Which mark goes here: তুমি কেমন আছ___|এখানে কোন চিহ্ন বসবে: তুমি কেমন আছ___', '?', '।', '!')),
    P('Read and answer|পড়ে বুঝি',
      'আমাদের গ্রামের পাশ দিয়ে একটি নদী বয়ে গেছে। নদীর নাম মেঘনা। বর্ষাকালে নদীতে অনেক পানি থাকে, আর জেলেরা নৌকা নিয়ে মাছ ধরে।',
      Q('What is the name of the river?|নদীর নাম কী?', 'মেঘনা', 'পদ্মা', 'যমুনা'),
      Q('When is there a lot of water in the river?|কখন নদীতে অনেক পানি থাকে?', 'বর্ষাকালে', 'শীতকালে', 'বসন্তকালে'),
      Q('What do the fishermen do?|জেলেরা কী করে?', 'মাছ ধরে', 'ধান কাটে', 'স্কুলে পড়ায়')),
  ],
  5: [
    W('One word for a phrase|এক কথায় প্রকাশ',
      Q('One word for "যে কৃষিকাজ করে"|"যে কৃষিকাজ করে" এক কথায়', 'কৃষক', 'শিক্ষক', 'লেখক'),
      Q('One word for "যিনি শিক্ষা দেন"|"যিনি শিক্ষা দেন" এক কথায়', 'শিক্ষক', 'ছাত্র', 'গায়ক'),
      Q('One word for "যে গান গায়"|"যে গান গায়" এক কথায়', 'গায়ক', 'নায়ক', 'পাঠক'),
      Q('One word for "যে লেখে"|"যে লেখে" এক কথায়', 'লেখক', 'পাঠক', 'কৃষক')),
    W('Correct spelling|শুদ্ধ বানান',
      Q('Which spelling is correct?|কোন বানানটি শুদ্ধ?', 'পরীক্ষা', 'পরিক্ষা', 'পরীখ্যা'),
      Q('Which spelling is correct?|কোন বানানটি শুদ্ধ?', 'পৃথিবী', 'প্রিথিবী', 'পৃথীবি'),
      Q('Which spelling is correct?|কোন বানানটি শুদ্ধ?', 'ইতিহাস', 'ইতিহাশ', 'ইতিহাষ'),
      Q('Which spelling is correct?|কোন বানানটি শুদ্ধ?', 'বিদ্যালয়', 'বিদ্দালয়', 'বিদ্যালই')),
    W('Same and opposite meanings|সমার্থক ও বিপরীত শব্দ',
      Q('Opposite of "দেশ"|"দেশ"-এর বিপরীত শব্দ', 'বিদেশ', 'স্বদেশ', 'প্রদেশ'),
      Q('Another word for "নদী"|"নদী"-এর সমার্থক শব্দ', 'তটিনী', 'গিরি', 'অনল'),
      Q('Opposite of "ধনী"|"ধনী"-এর বিপরীত শব্দ', 'দরিদ্র', 'ধনবান', 'সুখী'),
      Q('Another word for "পাহাড়"|"পাহাড়"-এর সমার্থক শব্দ', 'পর্বত', 'সাগর', 'বন')),
    P('Read and answer|পড়ে বুঝি',
      '১৯৫২ সালের ২১ ফেব্রুয়ারি মাতৃভাষা বাংলার মর্যাদার জন্য ছাত্ররা মিছিল করেছিল। সেই দিনটিকে আমরা শহীদ দিবস হিসেবে পালন করি। এখন সারা বিশ্বে দিনটি আন্তর্জাতিক মাতৃভাষা দিবস।',
      Q('For which language did the students march?|ছাত্ররা কোন ভাষার জন্য মিছিল করেছিল?', 'বাংলা', 'ইংরেজি', 'উর্দু'),
      Q('In which year did this happen?|ঘটনাটি কোন সালের?', '১৯৫২', '১৯৭১', '১৯৪৭'),
      Q('What is the day called around the world now?|সারা বিশ্বে দিনটি কী নামে পালিত হয়?', 'আন্তর্জাতিক মাতৃভাষা দিবস', 'বিজয় দিবস', 'স্বাধীনতা দিবস')),
  ],
};

/* ---------------- English ---------------- */
const ENGLISH = {
  1: [
    W('Letters A to Z|A থেকে Z বর্ণ',
      Q('Which letter comes after B?|B-এর পরে কোন বর্ণ?', 'C', 'D', 'A'),
      Q('Which letter comes after M?|M-এর পরে কোন বর্ণ?', 'N', 'O', 'L'),
      Q('Which letter comes before F?|F-এর আগে কোন বর্ণ?', 'E', 'G', 'D'),
      Q('Which letter comes after X?|X-এর পরে কোন বর্ণ?', 'Y', 'Z', 'W')),
    W('Picture words|ছবি দেখে শব্দ',
      Q('🐱 What is this?|🐱 ইংরেজিতে এটি কী?', 'cat', 'dog', 'cow'),
      Q('🍎 What is this?|🍎 ইংরেজিতে এটি কী?', 'apple', 'ball', 'egg'),
      Q('☀️ What is this?|☀️ ইংরেজিতে এটি কী?', 'sun', 'moon', 'star'),
      Q('📖 What is this?|📖 ইংরেজিতে এটি কী?', 'book', 'bag', 'pen')),
    W('Capital and small letters|বড় ও ছোট হাতের বর্ণ',
      Q('Small letter for G?|G-এর ছোট হাতের বর্ণ কোনটি?', 'g', 'q', 'j'),
      Q('Small letter for B?|B-এর ছোট হাতের বর্ণ কোনটি?', 'b', 'd', 'p'),
      Q('Capital letter for e?|e-এর বড় হাতের বর্ণ কোনটি?', 'E', 'F', 'A'),
      Q('Capital letter for r?|r-এর বড় হাতের বর্ণ কোনটি?', 'R', 'P', 'B')),
    W('Greetings|শুভেচ্ছা',
      Q('What do we say in the morning?|সকালে দেখা হলে কী বলি?', 'Good morning', 'Good night', 'Goodbye'),
      Q('Someone helps you. You say...|কেউ সাহায্য করলে বলো...', 'Thank you', 'Sorry', 'Hello'),
      Q('You are leaving. You say...|বিদায় নেওয়ার সময় বলো...', 'Goodbye', 'Good morning', 'Thank you'),
      Q('You made a mistake. You say...|ভুল করলে বলো...', 'Sorry', 'Hello', 'Good night')),
  ],
  2: [
    W('Picture words|ছবি দেখে শব্দ',
      Q('🐟 What is this?|🐟 ইংরেজিতে এটি কী?', 'fish', 'frog', 'fan'),
      Q('🌳 What is this?|🌳 ইংরেজিতে এটি কী?', 'tree', 'three', 'train'),
      Q('🚗 What is this?|🚗 ইংরেজিতে এটি কী?', 'car', 'cat', 'cap'),
      Q('🥚 What is this?|🥚 ইংরেজিতে এটি কী?', 'egg', 'leg', 'bag')),
    W('a or an|a না an',
      Q('___ apple|শূন্যস্থানে কী বসবে? ___ apple', 'an', 'a'),
      Q('___ cat|শূন্যস্থানে কী বসবে? ___ cat', 'a', 'an'),
      Q('___ egg|শূন্যস্থানে কী বসবে? ___ egg', 'an', 'a'),
      Q('___ ball|শূন্যস্থানে কী বসবে? ___ ball', 'a', 'an')),
    W('One and many|এক ও অনেক',
      Q('One cat, two ___|একটি cat, দুটি ___', 'cats', 'cat', 'cates'),
      Q('One box, two ___|একটি box, দুটি ___', 'boxes', 'boxs', 'box'),
      Q('One pen, three ___|একটি pen, তিনটি ___', 'pens', 'penes', 'pen'),
      Q('One bus, two ___|একটি bus, দুটি ___', 'buses', 'buss', 'bus')),
    W('Opposite words|বিপরীত শব্দ',
      Q('Opposite of big|big-এর বিপরীত', 'small', 'tall', 'long'),
      Q('Opposite of hot|hot-এর বিপরীত', 'cold', 'warm', 'wet'),
      Q('Opposite of up|up-এর বিপরীত', 'down', 'on', 'in'),
      Q('Opposite of happy|happy-এর বিপরীত', 'sad', 'glad', 'good')),
  ],
  3: [
    W('Opposite words|বিপরীত শব্দ',
      Q('Opposite of fast|fast-এর বিপরীত', 'slow', 'quick', 'far'),
      Q('Opposite of old (for things)|old-এর বিপরীত (জিনিসের ক্ষেত্রে)', 'new', 'big', 'young'),
      Q('Opposite of early|early-এর বিপরীত', 'late', 'soon', 'first'),
      Q('Opposite of full|full-এর বিপরীত', 'empty', 'fat', 'open')),
    W('Special plurals|বিশেষ বহুবচন',
      Q('One man, two ___|একজন man, দুজন ___', 'men', 'mans', 'mens'),
      Q('One child, many ___|একটি child, অনেক ___', 'children', 'childs', 'childrens'),
      Q('One foot, two ___|একটি foot, দুটি ___', 'feet', 'foots', 'feets'),
      Q('One mouse, two ___|একটি mouse, দুটি ___', 'mice', 'mouses', 'mices')),
    W('Correct sentences|সঠিক বাক্য',
      Q('Which sentence is correct?|কোন বাক্যটি সঠিক?', 'I am a student.', 'I is a student.', 'I are a student.'),
      Q('Which sentence is correct?|কোন বাক্যটি সঠিক?', 'She has a red bag.', 'She have a red bag.', 'She having a red bag.'),
      Q('Which sentence is correct?|কোন বাক্যটি সঠিক?', 'They are playing.', 'They is playing.', 'They am playing.'),
      Q('Which sentence is correct?|কোন বাক্যটি সঠিক?', 'We go to school.', 'We goes to school.', 'We going school.')),
    W('Action words|কাজের শব্দ',
      Q('She ___ to school every day.|শূন্যস্থানে কী বসবে? She ___ to school every day.', 'goes', 'go', 'going'),
      Q('Birds ___ in the sky.|শূন্যস্থানে কী বসবে? Birds ___ in the sky.', 'fly', 'flies', 'flying'),
      Q('He ___ rice for lunch.|শূন্যস্থানে কী বসবে? He ___ rice for lunch.', 'eats', 'eat', 'eating'),
      Q('I ___ my teeth every morning.|শূন্যস্থানে কী বসবে? I ___ my teeth every morning.', 'brush', 'brushes', 'brushing')),
  ],
  4: [
    W('Past tense|অতীত কাল',
      Q('Past tense of go|go-এর অতীত রূপ', 'went', 'goed', 'gone'),
      Q('Past tense of eat|eat-এর অতীত রূপ', 'ate', 'eated', 'eaten'),
      Q('Past tense of see|see-এর অতীত রূপ', 'saw', 'seed', 'seen'),
      Q('Past tense of write|write-এর অতীত রূপ', 'wrote', 'writed', 'written')),
    W('in, on, under, at|in, on, under, at',
      Q('The fish is ___ the water.|শূন্যস্থানে কী বসবে? The fish is ___ the water.', 'in', 'on', 'under'),
      Q('The bird sits ___ the branch.|শূন্যস্থানে কী বসবে? The bird sits ___ the branch.', 'on', 'in', 'under'),
      Q('The cat hides ___ the bed.|শূন্যস্থানে কী বসবে? The cat hides ___ the bed.', 'under', 'on', 'at'),
      Q('School starts ___ 9 o\'clock.|শূন্যস্থানে কী বসবে? School starts ___ 9 o\'clock.', 'at', 'on', 'in')),
    W('Words with the same meaning|সমার্থক শব্দ',
      Q('Same meaning as big|big-এর সমার্থক', 'large', 'small', 'thin'),
      Q('Same meaning as happy|happy-এর সমার্থক', 'glad', 'angry', 'tired'),
      Q('Same meaning as start|start-এর সমার্থক', 'begin', 'stop', 'end'),
      Q('Same meaning as quick|quick-এর সমার্থক', 'fast', 'slow', 'late')),
    P('Read and answer|পড়ে উত্তর দাও',
      'Mina has a cow. The cow is white. Every morning Mina gives it fresh grass and water.',
      Q('What colour is the cow?|গরুটির রং কী?', 'White', 'Black', 'Brown'),
      Q('What does Mina give the cow?|মিনা গরুকে কী দেয়?', 'Grass and water', 'Rice and milk', 'Bread'),
      Q('When does she feed it?|সে কখন খাওয়ায়?', 'Every morning', 'Every night', 'Once a week')),
  ],
  5: [
    W('Past tense|অতীত কাল',
      Q('Past tense of buy|buy-এর অতীত রূপ', 'bought', 'buyed', 'brought'),
      Q('Past tense of teach|teach-এর অতীত রূপ', 'taught', 'teached', 'thought'),
      Q('Past tense of run|run-এর অতীত রূপ', 'ran', 'runned', 'run'),
      Q('Past tense of think|think-এর অতীত রূপ', 'thought', 'thinked', 'taught')),
    W('Comparing things|তুলনা',
      Q('big → ?|big-এর তুলনামূলক রূপ', 'bigger', 'more big', 'biggest'),
      Q('tall → ?|tall-এর তুলনামূলক রূপ', 'taller', 'more tall', 'tallest'),
      Q('good → ?|good-এর তুলনামূলক রূপ', 'better', 'gooder', 'best'),
      Q('Dhaka is the ___ city in Bangladesh.|শূন্যস্থানে কী বসবে? Dhaka is the ___ city in Bangladesh.', 'largest', 'larger', 'large')),
    W('Capital letters and full stops|বড় হাতের বর্ণ ও দাঁড়ি',
      Q('Which is written correctly?|কোনটি সঠিকভাবে লেখা?', 'My name is Rina.', 'my name is rina.', 'My name is rina'),
      Q('Which is written correctly?|কোনটি সঠিকভাবে লেখা?', 'We live in Dhaka.', 'we live in dhaka.', 'We live in dhaka'),
      Q('Which is written correctly?|কোনটি সঠিকভাবে লেখা?', 'Where do you live?', 'Where do you live.', 'where do you live?'),
      Q('Which is written correctly?|কোনটি সঠিকভাবে লেখা?', 'Today is Friday.', 'today is friday.', 'Today is friday')),
    P('Read and answer|পড়ে উত্তর দাও',
      'Rahim lives in a village near a river. He goes to school by boat. After school, he helps his father catch fish.',
      Q('How does Rahim go to school?|রহিম কীভাবে স্কুলে যায়?', 'By boat', 'By bus', 'By train'),
      Q('Where does Rahim live?|রহিম কোথায় থাকে?', 'In a village near a river', 'In a big city', 'On a hill'),
      Q('What does he do after school?|স্কুলের পরে সে কী করে?', 'Helps his father catch fish', 'Plays cricket', 'Watches TV')),
  ],
};

/* ---------------- Mathematics (questions are made fresh each time) ---------------- */
const BN_DIGITS = '০১২৩৪৫৬৭৮৯';
export const bnNum = (x) => String(x).replace(/\d/g, (d) => BN_DIGITS[d]);
const N = (x) => [String(x), bnNum(x)];
const ri = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

// The right answer plus two different wrong answers.
function numOpts(ans, wrong) {
  const set = [ans];
  for (const w of wrong) if (!set.includes(w) && w >= 0) set.push(w);
  let k = 1;
  while (set.length < 3) { const w = ans + k * (k % 2 ? 1 : -1); if (!set.includes(w) && w >= 0) set.push(w); k++; }
  return set.slice(0, 3).map(N);
}
const MQ = (en, bn, ans, wrong) => ({ q: [en, bn], o: numOpts(ans, wrong) });
const FQ = (en, bn, opts) => ({ q: [en, bn], o: opts.map(N) });
const eq = (s) => [s, bnNum(s)];

const MATH_PLAN = {
  1: [
    ['Counting|গণনা', () => { const n = ri(2, 10); const e = pick(['🍎', '⭐', '🐟', '🎈', '🌸']); return MQ(`How many? ${e.repeat(n)}`, `কয়টি? ${e.repeat(n)}`, n, [n + 1, n - 1]); }],
    ['Adding within 10|১০-এর মধ্যে যোগ', () => { const a = ri(1, 6), b = ri(1, 10 - a); return MQ(`${a} + ${b} = ?`, `${bnNum(a)} + ${bnNum(b)} = ?`, a + b, [a + b + 1, a + b - 1]); }],
    ['Taking away within 10|১০-এর মধ্যে বিয়োগ', () => { const a = ri(4, 10), b = ri(1, a - 1); return MQ(`${a} − ${b} = ?`, `${bnNum(a)} − ${bnNum(b)} = ?`, a - b, [a + b, a - b + 1]); }],
    ['Bigger or smaller|বড় না ছোট', () => { const a = ri(1, 20); let b = ri(1, 20); while (b === a) b = ri(1, 20); let c = ri(1, 20); while (c === a || c === b) c = ri(1, 20); const m = Math.max(a, b, c); return FQ('Which number is the biggest?', 'কোন সংখ্যাটি সবচেয়ে বড়?', [m, ...[a, b, c].filter((x) => x !== m)]); }],
  ],
  2: [
    ['Numbers to 100|১০০ পর্যন্ত সংখ্যা', () => { const n = ri(10, 98); return MQ(`What comes after ${n}?`, `${bnNum(n)}-এর পরের সংখ্যা কোনটি?`, n + 1, [n - 1, n + 10]); }],
    ['Adding to 100|১০০-এর মধ্যে যোগ', () => { const a = ri(10, 60), b = ri(5, 99 - a); return MQ(`${a} + ${b} = ?`, `${bnNum(a)} + ${bnNum(b)} = ?`, a + b, [a + b + 10, a + b - 1]); }],
    ['Subtracting to 100|১০০-এর মধ্যে বিয়োগ', () => { const a = ri(30, 99), b = ri(5, a - 10); return MQ(`${a} − ${b} = ?`, `${bnNum(a)} − ${bnNum(b)} = ?`, a - b, [a - b + 10, a - b + 1]); }],
    ['Tables of 2, 5 and 10|২, ৫ ও ১০-এর নামতা', () => { const a = pick([2, 5, 10]), b = ri(1, 10); return MQ(`${a} × ${b} = ?`, `${bnNum(a)} × ${bnNum(b)} = ?`, a * b, [a * (b + 1), a + b]); }],
  ],
  3: [
    ['Three-digit adding and taking away|তিন অঙ্কের যোগ-বিয়োগ', () => { const a = ri(120, 600), b = ri(100, 399); return Math.random() < 0.5 ? MQ(`${a} + ${b} = ?`, `${bnNum(a)} + ${bnNum(b)} = ?`, a + b, [a + b + 100, a + b - 10]) : MQ(`${a + b} − ${b} = ?`, `${bnNum(a + b)} − ${bnNum(b)} = ?`, a, [a + 10, a - 100]); }],
    ['Multiplication|গুণ', () => { const a = ri(2, 10), b = ri(2, 10); return MQ(`${a} × ${b} = ?`, `${bnNum(a)} × ${bnNum(b)} = ?`, a * b, [a * b + a, a + b]); }],
    ['Division|ভাগ', () => { const b = ri(2, 9), c = ri(2, 10); return MQ(`${b * c} ÷ ${b} = ?`, `${bnNum(b * c)} ÷ ${bnNum(b)} = ?`, c, [c + 1, c + b]); }],
    ['Halves and quarters|অর্ধেক ও এক-চতুর্থাংশ', () => { if (Math.random() < 0.5) { const n = ri(2, 20) * 2; return MQ(`Half of ${n} = ?`, `${bnNum(n)}-এর অর্ধেক = ?`, n / 2, [n / 2 + 2, n * 2]); } const n = ri(2, 10) * 4; return MQ(`One quarter of ${n} = ?`, `${bnNum(n)}-এর চার ভাগের এক ভাগ = ?`, n / 4, [n / 2, n / 4 + 1]); }],
  ],
  4: [
    ['Two-digit times one-digit|দুই অঙ্ক × এক অঙ্ক', () => { const a = ri(11, 49), b = ri(2, 9); return MQ(`${a} × ${b} = ?`, `${bnNum(a)} × ${bnNum(b)} = ?`, a * b, [a * b + 10, a * (b - 1)]); }],
    ['Division|ভাগ', () => { const b = ri(3, 9), c = ri(11, 30); return MQ(`${b * c} ÷ ${b} = ?`, `${bnNum(b * c)} ÷ ${bnNum(b)} = ?`, c, [c + 1, c - 2]); }],
    ['Adding fractions|ভগ্নাংশের যোগ', () => { const d = ri(5, 12), a = ri(1, d - 3), b = ri(1, d - a - 1); const s = eq(`${a}/${d} + ${b}/${d} = ?`); return FQ(s[0], s[1], [`${a + b}/${d}`, `${a + b}/${2 * d}`, `${a + b + 1}/${d}`]); }],
    ['Decimals|দশমিক', () => { const a = ri(1, 5), b = ri(1, 9 - a); const s = eq(`0.${a} + 0.${b} = ?`); return FQ(s[0], s[1], [`0.${a + b}`, `0.${a}${b}`, `${a + b}`]); }],
  ],
  5: [
    ['LCM (lowest common multiple)|ল.সা.গু.', () => { const [a, b, l] = pick([[2, 3, 6], [3, 4, 12], [4, 6, 12], [2, 5, 10], [3, 5, 15], [4, 5, 20], [6, 8, 24], [6, 9, 18]]); return MQ(`LCM of ${a} and ${b} = ?`, `${bnNum(a)} ও ${bnNum(b)}-এর ল.সা.গু. = ?`, l, [a * b === l ? l * 2 : a * b, a + b]); }],
    ['Taking away fractions|ভগ্নাংশের বিয়োগ', () => { const d = ri(5, 12), a = ri(3, d - 1), b = ri(1, a - 1); const s = eq(`${a}/${d} − ${b}/${d} = ?`); return FQ(s[0], s[1], [`${a - b}/${d}`, `${a - b}/${2 * d}`, `${a + b}/${d}`]); }],
    ['Decimals × 10 and × 100|দশমিক × ১০ ও × ১০০', () => { const n = ri(101, 999); const by = pick([10, 100]); const x = n / 100; const ans = by === 10 ? n / 10 : n; const s = eq(`${x} × ${by} = ?`); return FQ(s[0], s[1], [`${ans}`, `${by === 10 ? n : n / 10}`, `${n / 1000}`]); }],
    ['Percentages|শতকরা', () => { const [p, base] = pick([[10, 200], [20, 150], [25, 80], [50, 120], [75, 40], [10, 90], [25, 400], [50, 66]]); const ans = (p * base) / 100; return MQ(`${p}% of ${base} = ?`, `${bnNum(base)}-এর ${bnNum(p)}% = ?`, ans, [ans + 10, base - ans]); }],
  ],
};

/* ---------------- Other subjects ---------------- */
const SOCSCI_1 = [
  W('My body|আমার শরীর',
    Q('Which part of the body do we see with?|আমরা শরীরের কোন অঙ্গ দিয়ে দেখি?', 'Eyes|চোখ', 'Ears|কান', 'Nose|নাক'),
    Q('Which part of the body do we hear with?|আমরা কোন অঙ্গ দিয়ে শুনি?', 'Ears|কান', 'Hands|হাত', 'Feet|পা'),
    Q('How many fingers are on one hand?|এক হাতে কয়টি আঙুল?', '5|৫', '4|৪', '10|১০')),
  W('My family|আমার পরিবার',
    Q("What do we call our father's mother?|বাবার মা আমাদের কী হন?", 'Dadi (grandmother)|দাদি', 'Khala (aunt)|খালা', 'Sister|বোন'),
    Q('Good children ___ their elders.|ভালো শিশুরা বড়দের ___ করে।', 'respect|সম্মান', 'ignore|অবহেলা', 'shout at|বকাঝকা'),
    Q('Where does a family live together?|পরিবার একসাথে কোথায় থাকে?', 'At home|বাড়িতে', 'In a shop|দোকানে', 'On the road|রাস্তায়')),
  W('Plants and animals|গাছপালা ও প্রাণী',
    Q('Which one is a plant?|কোনটি গাছ?', 'Mango tree|আমগাছ', 'Cow|গরু', 'Stone|পাথর'),
    Q('Which animal gives us milk?|কোন প্রাণী আমাদের দুধ দেয়?', 'Cow|গরু', 'Cat|বিড়াল', 'Crow|কাক'),
    Q('What does a bird have?|পাখির কী আছে?', 'Wings|ডানা', 'Fins|পাখনা', 'Horns|শিং')),
  W('Our country|আমাদের দেশ',
    Q('What is the name of our country?|আমাদের দেশের নাম কী?', 'Bangladesh|বাংলাদেশ', 'Nepal|নেপাল', 'Japan|জাপান'),
    Q('Our national flag is green and...|আমাদের জাতীয় পতাকা সবুজ আর...', 'Red|লাল', 'Blue|নীল', 'Yellow|হলুদ'),
    Q('What is the capital of Bangladesh?|বাংলাদেশের রাজধানী কোনটি?', 'Dhaka|ঢাকা', 'Sylhet|সিলেট', 'Khulna|খুলনা')),
];

const ENV_2 = [
  W('Seasons and weather|ঋতু ও আবহাওয়া',
    Q('How many seasons does Bangladesh have?|বাংলাদেশে কয়টি ঋতু?', '6|৬', '4|৪', '2|২'),
    Q('In which season does it rain the most?|কোন ঋতুতে সবচেয়ে বেশি বৃষ্টি হয়?', 'Rainy season (Borsha)|বর্ষা', 'Winter (Sheet)|শীত', 'Spring (Boshonto)|বসন্ত'),
    Q('When do we wear warm clothes?|আমরা কখন গরম কাপড় পরি?', 'In winter|শীতকালে', 'In summer|গ্রীষ্মকালে', 'In the rainy season|বর্ষাকালে')),
  W('Water and air|পানি ও বাতাস',
    Q('Which water is safe to drink?|কোন পানি পান করা নিরাপদ?', 'Boiled or filtered water|ফোটানো বা ফিল্টার করা পানি', 'Pond water|পুকুরের পানি', 'Drain water|নালার পানি'),
    Q('Why do we need air?|আমাদের বাতাস কেন দরকার?', 'To breathe|শ্বাস নিতে', 'To read|পড়তে', 'To draw|আঁকতে'),
    Q('Where should we throw rubbish?|ময়লা কোথায় ফেলব?', 'In the dustbin|ডাস্টবিনে', 'In the river|নদীতে', 'On the road|রাস্তায়')),
  W('People who help us|যাঁরা আমাদের সাহায্য করেন',
    Q('Who treats us when we are sick?|অসুস্থ হলে কে চিকিৎসা করেন?', 'Doctor|ডাক্তার', 'Farmer|কৃষক', 'Driver|চালক'),
    Q('Who grows rice?|কে ধান চাষ করেন?', 'Farmer|কৃষক', 'Teacher|শিক্ষক', 'Tailor|দর্জি'),
    Q('Who teaches us at school?|স্কুলে কে আমাদের পড়ান?', 'Teacher|শিক্ষক', 'Fisherman|জেলে', 'Postman|ডাকপিয়ন')),
  W('Symbols of Bangladesh|বাংলাদেশের প্রতীক',
    Q('Our national flower is the...|আমাদের জাতীয় ফুল...', 'Water lily (Shapla)|শাপলা', 'Rose|গোলাপ', 'Sunflower|সূর্যমুখী'),
    Q('Our national fruit is the...|আমাদের জাতীয় ফল...', 'Jackfruit|কাঁঠাল', 'Mango|আম', 'Banana|কলা'),
    Q('Our national animal is the...|আমাদের জাতীয় পশু...', 'Royal Bengal Tiger|রয়েল বেঙ্গল টাইগার', 'Elephant|হাতি', 'Deer|হরিণ')),
];

const SCIENCE = {
  3: [
    W('Living and non-living things|জীব ও জড়',
      Q('Which one is living?|কোনটি জীব?', 'Fish|মাছ', 'Chair|চেয়ার', 'Ball|বল'),
      Q('What do living things need to live?|বেঁচে থাকতে জীবের কী দরকার?', 'Food and water|খাদ্য ও পানি', 'Toys|খেলনা', 'Paint|রং'),
      Q('Which one is non-living?|কোনটি জড়?', 'Stone|পাথর', 'Tree|গাছ', 'Bird|পাখি')),
    W('Plants|উদ্ভিদ',
      Q('Plants make their food using...|উদ্ভিদ খাদ্য তৈরি করে কীসের সাহায্যে?', 'Sunlight|সূর্যের আলো', 'Moonlight|চাঁদের আলো', 'Sand|বালি'),
      Q('Which part takes water from the soil?|কোন অংশ মাটি থেকে পানি নেয়?', 'Root|মূল', 'Flower|ফুল', 'Leaf|পাতা'),
      Q('What colour are most leaves?|বেশিরভাগ পাতার রং কী?', 'Green|সবুজ', 'Blue|নীল', 'Black|কালো')),
    W('Animals|প্রাণী',
      Q('Which animal lives in water?|কোন প্রাণী পানিতে থাকে?', 'Fish|মাছ', 'Goat|ছাগল', 'Hen|মুরগি'),
      Q('What does a cow eat?|গরু কী খায়?', 'Grass|ঘাস', 'Meat|মাংস', 'Stones|পাথর'),
      Q('Which animal lays eggs?|কোন প্রাণী ডিম পাড়ে?', 'Hen|মুরগি', 'Cow|গরু', 'Dog|কুকুর')),
    W('Water|পানি',
      Q('Water turns into ice when it gets...|পানি বরফ হয় যখন...', 'Very cold|খুব ঠান্ডা হয়', 'Very hot|খুব গরম হয়', 'Stirred|নাড়া হয়'),
      Q('When water is heated, it becomes...|পানি গরম করলে কী হয়?', 'Vapour (steam)|জলীয় বাষ্প', 'Stone|পাথর', 'Sand|বালি'),
      Q('Why should we save water?|কেন পানি বাঁচাব?', 'Clean water is limited|বিশুদ্ধ পানি সীমিত', 'It is too heavy|এটি খুব ভারী', 'It has no use|এর কোনো কাজ নেই')),
  ],
  4: [
    W('Food and nutrition|খাদ্য ও পুষ্টি',
      Q('Which food helps our body grow (protein)?|কোন খাবার শরীরের বৃদ্ধিতে সাহায্য করে (আমিষ)?', 'Fish and eggs|মাছ ও ডিম', 'Sugar|চিনি', 'Oil|তেল'),
      Q('Rice and bread mainly give us...|ভাত ও রুটি প্রধানত আমাদের দেয়...', 'Energy (carbohydrate)|শক্তি (শর্করা)', 'Only vitamins|শুধু ভিটামিন', 'Nothing|কিছুই না'),
      Q('Fruits and vegetables give us...|ফল ও শাকসবজি আমাদের দেয়...', 'Vitamins and minerals|ভিটামিন ও খনিজ লবণ', 'Plastic|প্লাস্টিক', 'Smoke|ধোঁয়া')),
    W('Solid, liquid and gas|কঠিন, তরল ও বায়বীয়',
      Q('Ice is a...|বরফ হলো...', 'Solid|কঠিন', 'Liquid|তরল', 'Gas|বায়বীয়'),
      Q('Milk is a...|দুধ হলো...', 'Liquid|তরল', 'Solid|কঠিন', 'Gas|বায়বীয়'),
      Q('The air we breathe is a...|আমরা যে বাতাসে শ্বাস নিই তা...', 'Gas|বায়বীয়', 'Solid|কঠিন', 'Liquid|তরল')),
    W('Air|বায়ু',
      Q('Which gas do we need to breathe in?|শ্বাসের সাথে আমাদের কোন গ্যাস দরকার?', 'Oxygen|অক্সিজেন', 'Smoke|ধোঁয়া', 'Dust|ধুলা'),
      Q('Plants take ___ from the air to make food.|খাদ্য তৈরিতে উদ্ভিদ বাতাস থেকে নেয়...', 'Carbon dioxide|কার্বন ডাই-অক্সাইড', 'Dust|ধুলা', 'Smoke|ধোঁয়া'),
      Q('What makes air dirty?|কী বাতাস দূষিত করে?', 'Smoke from vehicles|যানবাহনের ধোঁয়া', 'Planting trees|গাছ লাগানো', 'Rain|বৃষ্টি')),
    W('Earth and sky|পৃথিবী ও আকাশ',
      Q('The Sun is a...|সূর্য একটি...', 'Star|নক্ষত্র', 'Planet|গ্রহ', 'Moon|উপগ্রহ'),
      Q('Day and night happen because the Earth...|দিন-রাত হয় কারণ পৃথিবী...', 'Spins on its axis|নিজ অক্ষে ঘোরে', 'Stands still|স্থির থাকে', 'Is flat|সমতল'),
      Q('The Moon goes around the...|চাঁদ কার চারদিকে ঘোরে?', 'Earth|পৃথিবী', 'Mars|মঙ্গল', 'Stars|তারা')),
  ],
  5: [
    W('Living things and environment|জীব ও পরিবেশ',
      Q('Food chain: grass → deer → ?|খাদ্যশৃঙ্খল: ঘাস → হরিণ → ?', 'Tiger|বাঘ', 'Rice|ধান', 'Water|পানি'),
      Q('Which helps keep the environment healthy?|কোনটি পরিবেশ ভালো রাখে?', 'Planting trees|গাছ লাগানো', 'Burning plastic|প্লাস্টিক পোড়ানো', 'Cutting forests|বন কাটা'),
      Q('Plants that make their own food are called...|যারা নিজের খাদ্য নিজে তৈরি করে তাদের বলে...', 'Producers|উৎপাদক', 'Consumers|খাদক', 'Decomposers|বিয়োজক')),
    W('Force and energy|বল ও শক্তি',
      Q('A magnet pulls...|চুম্বক আকর্ষণ করে...', 'Iron|লোহাকে', 'Wood|কাঠকে', 'Paper|কাগজকে'),
      Q('Our main source of energy is the...|আমাদের শক্তির প্রধান উৎস...', 'Sun|সূর্য', 'Moon|চাঁদ', 'Stars|তারা'),
      Q('A push or a pull is called...|ধাক্কা বা টানকে বলে...', 'Force|বল', 'Heat|তাপ', 'Sound|শব্দ')),
    W('The human body|মানবদেহ',
      Q('Which organ pumps blood?|কোন অঙ্গ রক্ত পাম্প করে?', 'Heart|হৃৎপিণ্ড', 'Lungs|ফুসফুস', 'Stomach|পাকস্থলী'),
      Q('Which organ helps us breathe?|কোন অঙ্গ শ্বাস নিতে সাহায্য করে?', 'Lungs|ফুসফুস', 'Heart|হৃৎপিণ্ড', 'Bones|হাড়'),
      Q('What protects the brain?|মস্তিষ্ককে কী রক্ষা করে?', 'Skull|মাথার খুলি', 'Ribs|পাঁজর', 'Hair|চুল')),
    W('Climate change|জলবায়ু পরিবর্তন',
      Q('Cutting too many trees makes the Earth...|অতিরিক্ত গাছ কাটলে পৃথিবী...', 'Hotter|আরও গরম হয়', 'Colder|আরও ঠান্ডা হয়', 'Bigger|আরও বড় হয়'),
      Q('Rising sea water can flood...|সমুদ্রের পানি বাড়লে কোথায় বন্যা হতে পারে?', 'Coastal areas|উপকূলীয় এলাকায়', 'The Moon|চাঁদে', 'Mountain tops|পাহাড়ের চূড়ায়'),
      Q('Which one saves energy?|কোনটি শক্তি বাঁচায়?', 'Switching off unused lights|অপ্রয়োজনীয় বাতি বন্ধ রাখা', 'Leaving the fan on|ফ্যান চালু রেখে যাওয়া', 'Leaving the tap open|কল খোলা রাখা')),
  ],
};

const BGS = {
  3: [
    W('Family and neighbours|পরিবার ও প্রতিবেশী',
      Q('People who live near our home are our...|আমাদের বাড়ির কাছে যাঁরা থাকেন তাঁরা আমাদের...', 'Neighbours|প্রতিবেশী', 'Teachers|শিক্ষক', 'Classmates|সহপাঠী'),
      Q('If a neighbour is sick, we should...|প্রতিবেশী অসুস্থ হলে আমাদের উচিত...', 'Visit and help|খোঁজ নেওয়া ও সাহায্য করা', 'Laugh|হাসাহাসি করা', 'Make noise|শব্দ করা'),
      Q('Sharing work at home is...|বাড়ির কাজ ভাগ করে করা...', 'Good|ভালো', 'Bad|খারাপ', 'Not needed|অপ্রয়োজনীয়')),
    W('Our school|আমাদের বিদ্যালয়',
      Q('We should keep our classroom...|শ্রেণিকক্ষ কেমন রাখা উচিত?', 'Clean|পরিষ্কার', 'Dirty|নোংরা', 'Noisy|কোলাহলপূর্ণ'),
      Q('To speak in class, we should...|ক্লাসে কথা বলতে আমাদের উচিত...', 'Raise our hand|হাত তোলা', 'Shout|চিৎকার করা', 'Run around|দৌড়াদৌড়ি করা'),
      Q('Who is the head of a primary school?|প্রাথমিক বিদ্যালয়ের প্রধান কে?', 'Head teacher|প্রধান শিক্ষক', 'Guard|দারোয়ান', 'Student|শিক্ষার্থী')),
    W('National symbols|জাতীয় প্রতীক',
      Q('Our national bird is the...|আমাদের জাতীয় পাখি...', 'Magpie robin (Doyel)|দোয়েল', 'Crow|কাক', 'Parrot|টিয়া'),
      Q('Our state language is...|আমাদের রাষ্ট্রভাষা...', 'Bangla|বাংলা', 'English|ইংরেজি', 'Hindi|হিন্দি'),
      Q('Our national anthem is...|আমাদের জাতীয় সংগীত...', 'Amar Shonar Bangla|আমার সোনার বাংলা', 'Twinkle Twinkle|টুইংকেল টুইংকেল', 'Happy Birthday|হ্যাপি বার্থডে')),
    W('Special days|বিশেষ দিন',
      Q('When is Victory Day?|বিজয় দিবস কবে?', '16 December|১৬ ডিসেম্বর', '21 February|২১ ফেব্রুয়ারি', '1 January|১ জানুয়ারি'),
      Q('When is Independence Day?|স্বাধীনতা দিবস কবে?', '26 March|২৬ মার্চ', '16 December|১৬ ডিসেম্বর', '14 April|১৪ এপ্রিল'),
      Q('Pahela Baishakh is the first day of the...|পহেলা বৈশাখ কীসের প্রথম দিন?', 'Bangla year|বাংলা বছরের', 'English year|ইংরেজি বছরের', 'School term|স্কুলের পরীক্ষার')),
  ],
  4: [
    W('Directions and maps|দিক ও মানচিত্র',
      Q('The Sun rises in the...|সূর্য কোন দিকে ওঠে?', 'East|পূর্ব', 'West|পশ্চিম', 'North|উত্তর'),
      Q('How many main directions are there?|প্রধান দিক কয়টি?', '4|৪', '2|২', '6|৬'),
      Q('What does a map show?|মানচিত্রে কী দেখা যায়?', 'Places and directions|স্থান ও দিক', 'Songs|গান', 'Smells|গন্ধ')),
    W('Our divisions and districts|আমাদের বিভাগ ও জেলা',
      Q('How many divisions does Bangladesh have?|বাংলাদেশে কয়টি বিভাগ?', '8|৮', '5|৫', '64|৬৪'),
      Q('How many districts does Bangladesh have?|বাংলাদেশে কয়টি জেলা?', '64|৬৪', '8|৮', '100|১০০'),
      Q('Sylhet is famous for its...|সিলেট কীসের জন্য বিখ্যাত?', 'Tea gardens|চা-বাগান', 'Deserts|মরুভূমি', 'Snow|বরফ')),
    W('The Language Movement|ভাষা আন্দোলন',
      Q('When is Shaheed Dibosh (Language Martyrs\' Day)?|শহীদ দিবস কবে?', '21 February|২১ ফেব্রুয়ারি', '26 March|২৬ মার্চ', '16 December|১৬ ডিসেম্বর'),
      Q('In 1952, people fought for the right to use which language?|১৯৫২ সালে মানুষ কোন ভাষার অধিকারের জন্য লড়েছিল?', 'Bangla|বাংলা', 'English|ইংরেজি', 'Urdu|উর্দু'),
      Q('What else is 21 February called?|২১ ফেব্রুয়ারিকে আর কী বলা হয়?', 'International Mother Language Day|আন্তর্জাতিক মাতৃভাষা দিবস', 'World Health Day|বিশ্ব স্বাস্থ্য দিবস', "Teachers' Day|শিক্ষক দিবস")),
    W('Rights and duties|অধিকার ও কর্তব্য',
      Q('Every child has the right to...|প্রত্যেক শিশুর কীসের অধিকার আছে?', 'Education|শিক্ষা', 'Fighting|মারামারি', 'Skipping school|স্কুল ফাঁকি'),
      Q('Keeping our roads clean is our...|রাস্তা পরিষ্কার রাখা আমাদের...', 'Duty|কর্তব্য', 'Game|খেলা', 'Holiday|ছুটি'),
      Q('Following traffic rules keeps us...|ট্রাফিক আইন মানলে আমরা থাকি...', 'Safe|নিরাপদ', 'Late|দেরিতে', 'Hungry|ক্ষুধার্ত')),
  ],
  5: [
    W('The Liberation War|মুক্তিযুদ্ধ',
      Q("In which year was Bangladesh's Liberation War?|বাংলাদেশের মুক্তিযুদ্ধ কোন সালে?", '1971|১৯৭১', '1952|১৯৫২', '1947|১৯৪৭'),
      Q('About how long did the war last?|মুক্তিযুদ্ধ প্রায় কত দিন চলেছিল?', '9 months|৯ মাস', '9 years|৯ বছর', '9 days|৯ দিন'),
      Q('People who fought for our freedom are called...|যাঁরা স্বাধীনতার জন্য যুদ্ধ করেছেন তাঁদের বলা হয়...', 'Freedom fighters|মুক্তিযোদ্ধা', 'Traders|ব্যবসায়ী', 'Travellers|পর্যটক')),
    W('Geography of Bangladesh|বাংলাদেশের ভূগোল',
      Q("Which is the world's largest mangrove forest?|বিশ্বের বৃহত্তম ম্যানগ্রোভ বন কোনটি?", 'Sundarbans|সুন্দরবন', 'Lawachara|লাউয়াছড়া', 'Madhupur|মধুপুর'),
      Q("Cox's Bazar is famous for its long...|কক্সবাজার কীসের জন্য বিখ্যাত?", 'Sea beach|দীর্ঘ সমুদ্রসৈকত', 'Desert|মরুভূমি', 'Glacier|হিমবাহ'),
      Q('Which is a big river of Bangladesh?|কোনটি বাংলাদেশের বড় নদী?', 'Padma|পদ্মা', 'Nile|নীলনদ', 'Amazon|আমাজন')),
    W('Our resources|আমাদের সম্পদ',
      Q('Which is a natural resource of Bangladesh?|কোনটি বাংলাদেশের প্রাকৃতিক সম্পদ?', 'Natural gas|প্রাকৃতিক গ্যাস', 'Plastic bags|প্লাস্টিক ব্যাগ', 'Mobile phones|মোবাইল ফোন'),
      Q('What is our main food crop?|আমাদের প্রধান খাদ্যশস্য কী?', 'Rice|ধান', 'Apple|আপেল', 'Cotton|তুলা'),
      Q('Jute is known as the...|পাটকে বলা হয়...', 'Golden fibre|সোনালি আঁশ', 'Silver leaf|রুপালি পাতা', 'Black stone|কালো পাথর')),
    W('Bangladesh and the world|বাংলাদেশ ও বিশ্ব',
      Q('Bangladesh is in which continent?|বাংলাদেশ কোন মহাদেশে?', 'Asia|এশিয়া', 'Europe|ইউরোপ', 'Africa|আফ্রিকা'),
      Q('What lies to the south of Bangladesh?|বাংলাদেশের দক্ষিণে কী আছে?', 'Bay of Bengal|বঙ্গোপসাগর', 'Red Sea|লোহিত সাগর', 'Arabian Sea|আরব সাগর'),
      Q('Bangladesh shares borders with India and...|বাংলাদেশের সীমান্ত আছে ভারত ও...', 'Myanmar|মিয়ানমারের সাথে', 'China|চীনের সাথে', 'Nepal|নেপালের সাথে')),
  ],
};

const HEALTH = [
  W('Keeping clean|পরিচ্ছন্নতা',
    Q('When should we wash our hands with soap?|কখন সাবান দিয়ে হাত ধোব?', 'Before eating and after the toilet|খাওয়ার আগে ও টয়লেটের পরে', 'Once a week|সপ্তাহে একবার', 'Never|কখনো না'),
    Q('How often should we brush our teeth?|কতবার দাঁত ব্রাশ করা উচিত?', 'Twice a day|দিনে দুবার', 'Once a month|মাসে একবার', 'Never|কখনো না'),
    Q('Cutting our nails keeps us...|নখ কাটলে আমরা থাকি...', 'Clean and healthy|পরিষ্কার ও সুস্থ', 'Hungry|ক্ষুধার্ত', 'Sleepy|ঘুমঘুম')),
  W('Exercise and play|ব্যায়াম ও খেলাধুলা',
    Q('Playing outside makes our body...|বাইরে খেললে শরীর...', 'Strong|শক্তিশালী হয়', 'Weak|দুর্বল হয়', 'Sick|অসুস্থ হয়'),
    Q('Before running, we should...|দৌড়ানোর আগে আমাদের উচিত...', 'Warm up|হালকা ব্যায়াম করে নেওয়া', 'Eat a big meal|পেট ভরে খাওয়া', 'Sleep|ঘুমানো'),
    Q('How long should a primary school child sleep at night?|প্রাথমিকের একটি শিশুর রাতে কত ঘণ্টা ঘুমানো উচিত?', '9 to 12 hours|৯ থেকে ১২ ঘণ্টা', '3 hours|৩ ঘণ্টা', '1 hour|১ ঘণ্টা')),
  W('Staying safe|নিরাপদ থাকা',
    Q('Where should we cross the road?|রাস্তা কোথায় পার হব?', 'At the zebra crossing|জেব্রা ক্রসিং দিয়ে', 'Anywhere, running|যেকোনো জায়গায় দৌড়ে', 'Between moving cars|চলন্ত গাড়ির ফাঁকে'),
    Q('A stranger offers you sweets. You should...|অপরিচিত কেউ মিষ্টি দিলে তোমার উচিত...', 'Say no and tell a grown-up|না বলা ও বড়দের জানানো', 'Go with them|তার সাথে যাওয়া', 'Keep it secret|গোপন রাখা'),
    Q('Electric sockets are...|বৈদ্যুতিক সকেট...', 'Dangerous to touch|ছোঁয়া বিপজ্জনক', 'Toys|খেলনা', 'Safe to poke|খোঁচানো নিরাপদ')),
  W('Feelings|অনুভূতি',
    Q('When you feel sad, it helps to...|মন খারাপ হলে কী করলে ভালো লাগে?', 'Talk to someone you trust|বিশ্বাসী কারো সাথে কথা বলা', 'Hide it forever|চিরকাল লুকিয়ে রাখা', 'Break things|জিনিস ভাঙা'),
    Q('If a friend is crying, you can...|বন্ধু কাঁদলে তুমি পারো...', 'Ask what is wrong|কী হয়েছে জিজ্ঞেস করতে', 'Laugh at them|হাসতে', 'Walk away|চলে যেতে'),
    Q('Feeling angry is normal. A good way to calm down is to...|রাগ হওয়া স্বাভাবিক। শান্ত হওয়ার ভালো উপায়...', 'Take deep breaths|গভীর শ্বাস নেওয়া', 'Hit someone|কাউকে মারা', 'Shout at people|চিৎকার করা')),
];

const ARTS = [
  W('Colours|রং',
    Q('Red + yellow makes...|লাল + হলুদ মিলে হয়...', 'Orange|কমলা', 'Green|সবুজ', 'Purple|বেগুনি'),
    Q('Blue + yellow makes...|নীল + হলুদ মিলে হয়...', 'Green|সবুজ', 'Orange|কমলা', 'Pink|গোলাপি'),
    Q('Which is a primary colour?|কোনটি মৌলিক রং?', 'Red|লাল', 'Brown|বাদামি', 'Grey|ধূসর')),
  W('Shapes|আকৃতি',
    Q('A shape with 3 sides is a...|৩ বাহুর আকৃতিকে বলে...', 'Triangle|ত্রিভুজ', 'Square|বর্গ', 'Circle|বৃত্ত'),
    Q('What shape is a ball?|বলের আকৃতি কেমন?', 'Round|গোলাকার', 'Square|চারকোনা', 'Triangle|ত্রিভুজ'),
    Q('How many sides does a square have?|বর্গের কয়টি বাহু?', '4|৪', '3|৩', '5|৫')),
  W('Folk art|লোকশিল্প',
    Q('Nakshi kantha is a...|নকশিকাঁথা হলো...', 'Hand-stitched quilt|হাতে সেলাই করা কাঁথা', 'Musical instrument|বাদ্যযন্ত্র', 'Kind of food|এক ধরনের খাবার'),
    Q('Where is alpana usually drawn?|আলপনা সাধারণত কোথায় আঁকা হয়?', 'On the floor or ground|মেঝে বা মাটিতে', 'On water|পানিতে', 'In the air|বাতাসে'),
    Q('Which toy is made of clay?|কোন খেলনা মাটি দিয়ে তৈরি?', 'Clay doll (putul)|মাটির পুতুল', 'Plastic car|প্লাস্টিকের গাড়ি', 'Video game|ভিডিও গেম')),
  W('Music and crafts|সংগীত ও কারুকাজ',
    Q('Which instrument has only one string?|কোন বাদ্যযন্ত্রে মাত্র একটি তার থাকে?', 'Ektara|একতারা', 'Tabla|তবলা', 'Flute (bashi)|বাঁশি'),
    Q('How is a tabla played?|তবলা কীভাবে বাজানো হয়?', 'With the hands|হাত দিয়ে', 'With the feet|পা দিয়ে', 'By blowing|ফুঁ দিয়ে'),
    Q('What can we make by folding paper?|কাগজ ভাঁজ করে কী বানানো যায়?', 'A paper boat|কাগজের নৌকা', 'A clay pot|মাটির হাঁড়ি', 'A wooden chair|কাঠের চেয়ার')),
];

const MORAL = [
  W('Honesty|সততা',
    Q("You find someone's money. You should...|কারো টাকা পেলে তোমার উচিত...", 'Give it back|ফেরত দেওয়া', 'Keep it|রেখে দেওয়া', 'Hide it|লুকিয়ে রাখা'),
    Q('Telling the truth is...|সত্য বলা...', 'Always right|সবসময় ঠিক', 'Silly|বোকামি', 'Not needed|অপ্রয়োজনীয়'),
    Q('Copying in an exam is...|পরীক্ষায় নকল করা...', 'Wrong|অন্যায়', 'Smart|বুদ্ধির কাজ', 'Fine|ঠিক আছে')),
  W('Respect|শ্রদ্ধা',
    Q('How should we talk to elders?|বড়দের সাথে কীভাবে কথা বলব?', 'Politely|নম্রভাবে', 'Rudely|রূঢ়ভাবে', 'By shouting|চিৎকার করে'),
    Q('People of other faiths are our...|অন্য ধর্মের মানুষেরা আমাদের...', 'Friends and neighbours|বন্ধু ও প্রতিবেশী', 'Enemies|শত্রু', 'Strangers to avoid|এড়িয়ে চলার মানুষ'),
    Q('Whose advice should we follow?|কাদের উপদেশ মেনে চলা উচিত?', 'Parents and teachers|মা-বাবা ও শিক্ষক', 'No one|কারো না', 'Only strangers|শুধু অপরিচিতদের')),
  W('Kindness|দয়া',
    Q('A classmate has no pencil. You can...|সহপাঠীর পেনসিল নেই। তুমি পারো...', 'Share yours|তোমারটা ভাগ করে দিতে', 'Laugh|হাসতে', 'Ignore them|উপেক্ষা করতে'),
    Q('How should we treat animals?|প্রাণীদের সাথে কেমন আচরণ করা উচিত?', 'Kindly|দয়ার সাথে', 'Cruelly|নিষ্ঠুরভাবে', 'Roughly|রুক্ষভাবে'),
    Q('Helping people in need is...|বিপদে পড়া মানুষকে সাহায্য করা...', 'A good deed|ভালো কাজ', 'A waste of time|সময় নষ্ট', 'Wrong|অন্যায়')),
];

const FAITH_WEEK = {
  islam: W('My faith|আমার ধর্ম',
    Q('The holy book of Islam is the...|ইসলামের পবিত্র গ্রন্থ...', 'Quran|কুরআন', 'Bible|বাইবেল', 'Tripitaka|ত্রিপিটক'),
    Q('Muslims pray together in a...|মুসলমানরা একসাথে নামাজ পড়েন...', 'Mosque|মসজিদে', 'Church|গির্জায়', 'Temple|মন্দিরে'),
    Q('Which festival comes after Ramadan?|রমজানের পরে কোন উৎসব আসে?', 'Eid-ul-Fitr|ঈদুল ফিতর', 'Christmas|বড়দিন', 'Durga Puja|দুর্গাপূজা')),
  hindu: W('My faith|আমার ধর্ম',
    Q('Which is a holy book of Hinduism?|কোনটি হিন্দুধর্মের একটি পবিত্র গ্রন্থ?', 'Gita|গীতা', 'Quran|কুরআন', 'Bible|বাইবেল'),
    Q('Hindus worship in a...|হিন্দুরা উপাসনা করেন...', 'Temple (mandir)|মন্দিরে', 'Mosque|মসজিদে', 'Church|গির্জায়'),
    Q('The biggest Hindu festival in Bangladesh is...|বাংলাদেশে হিন্দুদের সবচেয়ে বড় উৎসব...', 'Durga Puja|দুর্গাপূজা', 'Eid-ul-Adha|ঈদুল আজহা', 'Christmas|বড়দিন')),
  christian: W('My faith|আমার ধর্ম',
    Q('The holy book of Christianity is the...|খ্রিষ্টধর্মের পবিত্র গ্রন্থ...', 'Bible|বাইবেল', 'Gita|গীতা', 'Quran|কুরআন'),
    Q('Christians worship in a...|খ্রিষ্টানরা উপাসনা করেন...', 'Church|গির্জায়', 'Mosque|মসজিদে', 'Temple|মন্দিরে'),
    Q('Christmas (Boro Din) celebrates the birth of...|বড়দিনে কার জন্ম উদযাপন করা হয়?', 'Jesus|যিশু', 'Gautama Buddha|গৌতম বুদ্ধ', 'Krishna|কৃষ্ণ')),
  buddhist: W('My faith|আমার ধর্ম',
    Q('The holy book of Buddhism is the...|বৌদ্ধধর্মের পবিত্র গ্রন্থ...', 'Tripitaka|ত্রিপিটক', 'Bible|বাইবেল', 'Gita|গীতা'),
    Q('Buddhists worship in a...|বৌদ্ধরা উপাসনা করেন...', 'Vihara (monastery)|বৌদ্ধবিহারে', 'Mosque|মসজিদে', 'Church|গির্জায়'),
    Q('Buddha Purnima remembers...|বুদ্ধ পূর্ণিমায় কাকে স্মরণ করা হয়?', 'Gautama Buddha|গৌতম বুদ্ধ', 'Jesus|যিশু', 'Krishna|কৃষ্ণ')),
};

export const WEEKS = 4;

// The 4-week plan for one subject. Each week: { topic, passage?, qs: [{ q:[en,bn], o:[[en,bn], ...] }] }, right answer first.
export function getWeeks(subject, cls, faith) {
  switch (subject) {
    case 'bangla': return BANGLA[cls];
    case 'english': return ENGLISH[cls];
    case 'math': return MATH_PLAN[cls].map(([topic, gen]) => ({ topic: L(topic), qs: Array.from({ length: 5 }, gen) }));
    case 'socsci': return SOCSCI_1;
    case 'env': return ENV_2;
    case 'science': return SCIENCE[cls];
    case 'bgs': return BGS[cls];
    case 'health': return HEALTH;
    case 'arts': return ARTS;
    case 'religion': return [...MORAL, faith ? FAITH_WEEK[faith] : W('My faith|আমার ধর্ম')];
    default: return [];
  }
}

// Topic names only (no question building), for plan and progress screens.
export function weekTopics(subject, cls) {
  if (subject === 'math') return MATH_PLAN[cls].map(([topic]) => L(topic));
  return getWeeks(subject, cls, 'islam').map((w) => w.topic);
}
function shuffle(arr) { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; } export function mathCheckQuestions(cls, n = 5) { const topics = MATH_PLAN[cls]; const out = []; for (let i = 0; i < n; i++) { const [, gen] = topics[i % topics.length]; const q = gen(); out.push({ q: q.q, right: q.o[0], o: shuffle(q.o) }); } return out; }
