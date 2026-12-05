'use client';
import { useState } from 'react';
import { useT } from '../lib/lang';
import { SKILLS, level } from '../lib/data';
import { Tabs, SkillRow } from './ui';
import LearningCheck from './LearningCheck';
import PracticeActivities from './PracticeActivities';

const FACE = { g: '😀', y: '🙂', r: '😕' };

export default function StudentApp({ student, toast, onFinish }) {
  const t = useT();
  const [tab, setTab] = useState('practice');
  return (
    <section>
      <h1>{t(`Hi ${student.en}! 👋`, `হ্যালো ${student.bn}! 👋`)}</h1>
      <p className="lead">
        {t(`Grade 3 · ${student.v === 'bn' ? 'Bangla' : 'English'} version`,
           `তৃতীয় শ্রেণি · ${student.v === 'bn' ? 'বাংলা' : 'ইংরেজি'} ভার্সন`)}
      </p>
      <Tabs active={tab} onChange={setTab} tabs={[
        ['practice', t('Practice', 'অনুশীলন')],
        ['check', t('Weekly check', 'সাপ্তাহিক যাচাই')],
        ['progress', t('My progress', 'আমার অগ্রগতি')],
      ]} />
      {tab === 'practice' && <PracticeActivities toast={toast} onStartCheck={() => setTab('check')} />}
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
