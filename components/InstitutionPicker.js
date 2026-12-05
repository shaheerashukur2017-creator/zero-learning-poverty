'use client';
import { useState } from 'react';
import { useT } from '../lib/lang';
import { INSTITUTIONS } from '../lib/data';

export default function InstitutionPicker({ onPick }) {
  const t = useT();
  const [q, setQ] = useState('');
  const query = q.trim().toLowerCase();
  const list = INSTITUTIONS.filter((i) => !query || i.en.toLowerCase().includes(query) || i.bn.includes(q.trim()));

  return (
    <section>
      <div className="hero">
        <h1>{t('Going to school is not the same as learning.', 'স্কুলে যাওয়া মানেই শেখা নয়।')}</h1>
        <p>{t('A 3-minute voice check shows whether a Grade 1–5 child has really understood Bangla and English, and tells teachers and parents what to do next.',
              '৩ মিনিটের কণ্ঠস্বর যাচাই দেখায় প্রথম থেকে পঞ্চম শ্রেণির শিশু বাংলা ও ইংরেজি সত্যিই বুঝেছে কি না, এবং শিক্ষক ও অভিভাবককে পরবর্তী করণীয় জানায়।')}</p>
      </div>
      <div className="card narrow">
        <h2>{t('Sign in to your institution', 'আপনার প্রতিষ্ঠানে সাইন ইন করুন')}</h2>
        <label htmlFor="instq">{t("Type your school's name", 'আপনার স্কুলের নাম লিখুন')}</label>
        <input type="text" id="instq" autoComplete="off" value={q} onChange={(e) => setQ(e.target.value)} placeholder="e.g. Green Valley" />
        <div className="instlist">
          {list.length ? list.map((i) => (
            <button key={i.en} className="inst" onClick={() => onPick(i)}>
              <div><b>{t(i.en, i.bn)}</b><small>{t(i.city[0], i.city[1])}</small></div>
              <span>➜</span>
            </button>
          )) : <p className="hint">{t('No school found with that name.', 'এই নামে কোনো স্কুল পাওয়া যায়নি।')}</p>}
        </div>
        <p className="hint">{t('Not listed? Ask your school office to register your school.', 'তালিকায় নেই? আপনার স্কুল অফিসকে স্কুল নিবন্ধন করতে বলুন।')}</p>
      </div>
      <p className="foot">{t('Working towards UN Sustainable Development Goal 4.1: every child in school, and every child learning.',
                              'জাতিসংঘ টেকসই উন্নয়ন লক্ষ্য ৪.১-এর পথে: প্রতিটি শিশু স্কুলে, প্রতিটি শিশু শিখছে।')}</p>
    </section>
  );
}
