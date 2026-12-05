'use client';
import { useState } from 'react';
import { useT } from '../lib/lang';
import { SKILLS, level } from '../lib/data';
import { Tabs, SkillRow } from './ui';
import WeeklyCheck from './WeeklyCheck';
import SubjectPractice, { SubjectProgress } from './SubjectPractice';
import { CLASS_BN } from '../lib/roster';
import { loadProgress, saveProgress, loadFaith, saveFaith } from '../lib/progress';

const FACE = { g: '😀', y: '🙂', r: '😕' };

export default function StudentApp({ student, classInfo, toast, onFinish, onRecord }) {
  const t = useT();
  const { cls, sec } = classInfo;
  const [tab, setTab] = useState('practice');
  const [progress, setProgress] = useState(() => loadProgress(cls, sec, student));
  const [faith, setFaithState] = useState(() => loadFaith(cls, sec, student));

  const onResult = (subject, week, r) => {
    setProgress((p) => {
      const next = { ...p, [subject]: { ...(p[subject] || {}), [week]: r } };
      saveProgress(cls, sec, student, next);
      return next;
    });
  };
  const onCheck = (subject, r) => {
    setProgress((p) => {
      const next = { ...p, _checks: { ...(p._checks || {}), [subject]: r } };
      saveProgress(cls, sec, student, next);
      return next;
    });
  };
  const setFaith = (f) => { setFaithState(f); if (f) saveFaith(cls, sec, student, f); };

  return (
    <section>
      <h1>{t(`Hi ${student.en}! 👋`, `হ্যালো ${student.bn}! 👋`)}</h1>
      <p className="lead">
        {t(`Class ${cls} · Section ${sec} · ${student.v === 'bn' ? 'Bangla' : 'English'} version`,
           `${CLASS_BN[cls]} শ্রেণি · শাখা ${classInfo.secBn} · ${student.v === 'bn' ? 'বাংলা' : 'ইংরেজি'} ভার্সন`)}
      </p>
      <Tabs active={tab} onChange={setTab} tabs={[
        ['practice', t('Practice', 'অনুশীলন')],
        ['check', t('Weekly check', 'সাপ্তাহিক যাচাই')],
        ['progress', t('My progress', 'আমার অগ্রগতি')],
      ]} />
      {tab === 'practice' && (
        <SubjectPractice cls={cls} progress={progress} onResult={onResult} faith={faith} setFaith={setFaith}
          toast={toast} onStartCheck={() => setTab('check')} />
      )}
      {tab === 'check' && (
        <WeeklyCheck cls={cls} progress={progress} faith={faith} onCheck={onCheck} student={student}
          toast={toast} onFinish={onFinish} onRecord={onRecord} onPractice={() => setTab('practice')} />
      )}
      {tab === 'progress' && (
        <div className="grid two">
          <div className="card">
            <h2>{t('My subjects', 'আমার বিষয়গুলো')}</h2>
            <SubjectProgress cls={cls} progress={progress} faith={faith} />
          </div>
          <div className="card">
            <h2>{t('Reading and speaking', 'পড়া ও বলা')}</h2>
            {SKILLS.map((k) => (
              <SkillRow key={k.k} skill={k} score={student.s[k.k]} right={<span className="face">{FACE[level(student.s[k.k])]}</span>} />
            ))}
            <p className="note">{t("😀 great · 🙂 keep practising · 😕 let's practise together", '😀 দারুণ · 🙂 অনুশীলন চালিয়ে যাও · 😕 চলো একসাথে অনুশীলন করি')}</p>
          </div>
        </div>
      )}
    </section>
  );
}
