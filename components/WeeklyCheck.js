'use client';
import { useState } from 'react';
import { useT } from '../lib/lang';
import { SUBJECT_INFO, CLASS_SUBJECTS, faithName, getWeeks, weekTopics, bnNum } from '../lib/curriculum';
import { pct, summarise, checkOf } from '../lib/progress';
import { BN_TASKS, EN_TASKS } from '../lib/data';
import { LevelPill } from './ui';
import LearningCheck from './LearningCheck';
import MathQuickCheck from './MathQuickCheck';

const shuffle = (arr) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};
const subjectName = (sub, cls, faith) => (sub === 'religion' && faith ? faithName(faith, cls) : SUBJECT_INFO[sub].name);
const weeksLabel = (n) => (n === 1 ? ['Week 1', 'সপ্তাহ ১'] : [`Weeks 1 to ${n}`, `সপ্তাহ ১ থেকে ${bnNum(n)}`]);

// A short check on everything the child has finished so far in one subject: about 6 to 8 questions, spread over the finished weeks.
function CheckQuiz({ subject, cls, faith, upto, onBack, onDone }) {
  const t = useT();
  const [qs] = useState(() => {
    const weeks = getWeeks(subject, cls, faith);
    const perWeek = Math.max(2, Math.ceil(6 / upto));
    const pool = [];
    for (let w = 0; w < upto; w++) {
      shuffle(weeks[w].qs).slice(0, perWeek).forEach((q) => pool.push({ q: q.q, right: q.o[0], o: shuffle(q.o), passage: weeks[w].passage, week: w }));
    }
    return shuffle(pool).slice(0, 8);
  });
  const [qi, setQi] = useState(0);
  const [picked, setPicked] = useState(null);
  const [right, setRight] = useState(0);
  const total = qs.length;
  const cur = qs[qi];
  const name = subjectName(subject, cls, faith);

  const next = () => {
    const last = qi === total - 1;
    setPicked(null);
    setQi(qi + 1);
    if (last) onDone({ right, total });
  };

  if (qi >= total) {
    const score = Math.round((100 * right) / total);
    return (
      <div className="card" id="check-result" style={{ textAlign: 'center' }}>
        <h2>{t('Check finished ✓', 'যাচাই শেষ ✓')}</h2>
        <p className="fb">{t(`${name[0]}: ${right} out of ${total} right.`, `${name[1]}: ${bnNum(total)}টির মধ্যে ${bnNum(right)}টি ঠিক।`)}</p>
        <p><LevelPill score={score} /></p>
        <p className="note">{t('Saved. Your teacher and parent can see this result.', 'সংরক্ষিত হয়েছে। তোমার শিক্ষক ও অভিভাবক এই ফল দেখতে পাবেন।')}</p>
        <div className="row-btns"><button className="btn" id="back-checks" onClick={onBack}>{t('Back to all checks', 'সব যাচাইয়ে ফেরো')}</button></div>
      </div>
    );
  }

  return (
    <div className="card" id="check-quiz">
      <button className="back" onClick={onBack}>← {t('All checks', 'সব যাচাই')}</button>
      <div className="stepno">{SUBJECT_INFO[subject].ic} {t(`${name[0]} · check on ${weeksLabel(upto)[0]}`, `${name[1]} · ${weeksLabel(upto)[1]}-এর যাচাই`)}</div>
      <div className="progress"><i style={{ width: `${(qi / total) * 100}%` }} /></div>
      <div className="stepno">{t(`Question ${qi + 1} of ${total} · from Week ${cur.week + 1}`, `প্রশ্ন ${bnNum(qi + 1)} / ${bnNum(total)} · সপ্তাহ ${bnNum(cur.week + 1)} থেকে`)}</div>
      {cur.passage && <div className="passage">{t(cur.passage[0], cur.passage[1])}</div>}
      <p className="ask" id="cq-text">{t(cur.q[0], cur.q[1])}</p>
      <div className="opts">
        {cur.o.map((o, i) => (
          <button key={i} className={`opt ${picked ? (o === cur.right ? 'right' : o === picked ? 'wrong' : '') : ''}`}
            onClick={() => { if (picked) return; setPicked(o); if (o === cur.right) setRight((r) => r + 1); }}>
            {t(o[0], o[1])}
          </button>
        ))}
      </div>
      {picked && (
        <div className="result on">
          <p className="fb">{picked === cur.right ? t('Correct! ⭐', 'ঠিক! ⭐') : t(`Not quite. The answer is "${cur.right[0]}".`, `হয়নি। সঠিক উত্তর "${cur.right[1]}"।`)}</p>
          <div className="row-btns"><button className="btn" id="cq-next" onClick={next}>{qi < total - 1 ? t('Next ➜', 'পরেরটি ➜') : t('Finish ✓', 'শেষ ✓')}</button></div>
        </div>
      )}
    </div>
  );
}

export default function WeeklyCheck({ cls, progress, faith, onCheck, student, toast, onFinish, onRecord, onPractice }) {
  const t = useT();
  const [open, setOpen] = useState(null);

  if (open === 'voice-bn' || open === 'voice-en') {
    return (
      <>
        <button className="back" onClick={() => setOpen(null)}>← {t('All checks', 'সব যাচাই')}</button>
        <LearningCheck tasks={open === 'voice-bn' ? BN_TASKS : EN_TASKS} student={student} toast={toast} onFinish={onFinish} onRecord={onRecord} />
      </>
    );
  }
  if (open === 'math-quick') {
    return <MathQuickCheck cls={cls} onBack={() => setOpen(null)} onCheck={(r) => onCheck('math', r)} />;
  }
  if (open) {
    const upto = summarise(progress[open]).done;
    return (
      <CheckQuiz key={open} subject={open} cls={cls} faith={faith} upto={upto}
        onBack={() => setOpen(null)} onDone={(r) => onCheck(open, { upto, ...r })} />
    );
  }

  return (
    <>
      <div className="card" id="check-list">
        {CLASS_SUBJECTS[cls].map(([sub]) => {
          const done = summarise(progress[sub]).done;
          const chk = checkOf(progress, sub);
          const upToDate = chk && chk.upto === done;
          const name = subjectName(sub, cls, faith);
          const topics = weekTopics(sub, cls).slice(0, done);
          const needFaith = sub === 'religion' && !faith && done >= 4;
          return (
            <div key={sub} className="wk" data-check={sub}>
              <div style={{ flex: 1, minWidth: 200 }}>
                <div className="t">{SUBJECT_INFO[sub].ic} {t(name[0], name[1])}</div>
                <div className="s">
                  {done === 0 ? t('Nothing finished yet', 'এখনও কিছু শেষ হয়নি')
                    : t(`Checks ${weeksLabel(done)[0]}: ${topics.map((x) => x[0]).join(', ')}`, `${weeksLabel(done)[1]} যাচাই: ${topics.map((x) => x[1]).join(', ')}`)}
                </div>
                {chk && !upToDate && <div className="s">{t(`Last check (${weeksLabel(chk.upto)[0]}): ${pct(chk)}%`, `আগের যাচাই (${weeksLabel(chk.upto)[1]}): ${bnNum(pct(chk))}%`)}</div>}
              </div>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
                {done === 0 || needFaith ? (
                  <button className="btn small alt" onClick={onPractice}>{t('Practise Week 1 first', 'আগে সপ্তাহ ১ অনুশীলন করো')}</button>
                ) : upToDate ? (
                  <>
                    <span className="s">{t(`${chk.right}/${chk.total}`, `${bnNum(chk.total)}টির ${bnNum(chk.right)}টি`)}</span>
                    <LevelPill score={pct(chk)} />
                    <button className="btn small alt" onClick={() => setOpen(sub)}>{t('Again', 'আবার')}</button>
                  </>
                ) : (
                  <button className="btn small" data-check-start={sub} onClick={() => setOpen(sub)}>{t('Start check ➜', 'যাচাই শুরু করো ➜')}</button>
                )}
                {(sub === 'bangla' || sub === 'english') && (
                  <button className="btn small alt" data-voice={sub} onClick={() => setOpen(sub === 'bangla' ? 'voice-bn' : 'voice-en')}>
                    🎤 {sub === 'bangla' ? t('Bangla speaking check', 'বাংলা বলার যাচাই') : t('English speaking check', 'ইংরেজি বলার যাচাই')}
                  </button>
                )}
                {sub === 'math' && (
                  <button className="btn small alt" data-math-quick onClick={() => setOpen('math-quick')}>🔢 {t('Maths check', 'গণিত যাচাই')}</button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
