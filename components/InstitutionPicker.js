'use client';
import { useState } from 'react';
import { useT } from '../lib/lang';
import { DIVISIONS } from '../lib/schools';

export default function InstitutionPicker({ onPick }) {
  const t = useT();
  const [div, setDiv] = useState(null);
  const [q, setQ] = useState('');
  const query = q.trim().toLowerCase();
  const schools = div ? div.schools.filter((s) => !query || s.toLowerCase().includes(query)) : [];

  const pickSchool = (name) => onPick({
    en: name,
    bn: name,
    city: [`${div.en} Division`, `${div.bn} বিভাগ`],
  });

  return (
    <section>
      {!div ? (
        <div className="card">
          <h2>{t('Step 1: Choose your division', 'ধাপ ১: আপনার বিভাগ বেছে নিন')}</h2>
          <div className="grid three" style={{ marginTop: 10 }}>
            {DIVISIONS.map((d) => (
              <button key={d.en} className="inst" data-division={d.en} onClick={() => { setDiv(d); setQ(''); }}>
                <div><b>{t(`${d.en} Division`, `${d.bn} বিভাগ`)}</b><small>{t(`${d.schools.length} schools`, `${d.schools.length}টি স্কুল`)}</small></div>
                <span>➜</span>
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="card narrow">
          <button className="back" onClick={() => setDiv(null)}>← {t('Change division', 'বিভাগ পরিবর্তন')}</button>
          <h2>{t(`Step 2: Choose your school in ${div.en} Division`, `ধাপ ২: ${div.bn} বিভাগে আপনার স্কুল বেছে নিন`)}</h2>
          <label htmlFor="instq">{t("Search by your school's name", 'স্কুলের নাম লিখে খুঁজুন')}</label>
          <input type="text" id="instq" autoComplete="off" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t('Type part of the name', 'নামের কিছু অংশ লিখুন')} />
          <div className="instlist" style={{ maxHeight: 420, overflowY: 'auto' }}>
            {schools.length ? schools.map((s) => (
              <button key={s} className="inst" onClick={() => pickSchool(s)}>
                <div><b>{s}</b><small>{t(`${div.en} Division`, `${div.bn} বিভাগ`)}</small></div>
                <span>➜</span>
              </button>
            )) : <p className="hint">{t('No school found with that name.', 'এই নামে কোনো স্কুল পাওয়া যায়নি।')}</p>}
          </div>
          <p className="hint">{t('Not listed? Ask your school office to register your school.', 'তালিকায় নেই? আপনার স্কুল অফিসকে স্কুল নিবন্ধন করতে বলুন।')}</p>
        </div>
      )}

    </section>
  );
}
