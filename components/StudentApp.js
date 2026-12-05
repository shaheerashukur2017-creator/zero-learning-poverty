'use client';
import { useState } from 'react';
import { useT } from '../lib/lang';
import { SKILLS, level } from '../lib/data';
import { Tabs, SkillRow } from './ui';
import LearningCheck from './LearningCheck';

const FACE = { g: '😀', y: '🙂', r: '😕' };

export default function StudentApp({ student, toast, onFinish }) {
  const t = useT();
  const [tab, setTab] = useState('check');
  return (
    <section>
      <h1>{t(`Hi ${student.en}! 👋`, `হ্যালো ${student.bn}! 👋`)}</h1>
      <p className="lead">
        {t(`Grade 3 · ${student.v === 'bn' ? 'Bangla' : 'English'} version · today's check takes 3 minutes`,
           `তৃতীয় শ্রেণি · ${student.v === 'bn' ? 'বাংলা' : 'ইংরেজি'} ভার্সন · আজকের যাচাইয়ে ৩ মিনিট লাগবে`)}
      </p>
      <Tabs active={tab} onChange={setTab} tabs={[['check', t("Today's check", 'আজকের যাচাই')], ['progress', t('My progress', 'আমার অগ্রগতি')]]} />
      {tab === 'check' && <LearningCheck student={student} toast={toast} onFinish={onFinish} />}
      {tab === 'progress' && (
        <div className="card">
          <h2>{t('How am I doing?', 'আমি কেমন করছি?')}</h2>
          {SKILLS.map((k) => (
            <SkillRow key={k.k} skill={k} score={student.s[k.k]} right={<span className="face">{FACE[level(student.s[k.k])]}</span>} />
          ))}
          <p className="note">{t("😀 great · 🙂 keep practising · 😕 let's practise together", '😀 দারুণ · 🙂 অনুশীলন চালিয়ে যাও · 😕 চলো একসাথে অনুশীলন করি')}</p>
        </div>
      )}
    </section>
  );
}
