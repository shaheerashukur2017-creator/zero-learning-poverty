'use client';
import { useState } from 'react';
import { useT } from '../lib/lang';
import { SUBJECT_INFO, CLASS_SUBJECTS, FAITHS, WEEKS, faithName, getWeeks, weekTopics, bnNum } from '../lib/curriculum';
import { pct, summarise, checkOf } from '../lib/progress';
import { stopSpeaking } from '../lib/speech';
import { LevelPill } from './ui';
import { PictureQuiz, SentenceBuilder } from './PracticeActivities';

const shuffle = (arr) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};

const subjectName = (sub, cls, faith) => (sub === 'religion' && faith ? faithName(faith, cls) : SUBJECT_INFO[sub].name);

// One week's practice: a few questions, one at a time.
function WeekQuiz({ subject, cls, faith, week, onBack, onDone }) {
  const t = useT();
  const [data] = useState(() => {
    const w = getWeeks(subject, cls, faith)[week];
    return { ...w, qs: w.qs.map((q) => ({ q: q.q, right: q.o[0], o: shuffle(q.o) })) };
  });
  const [qi, setQi] = useState(0);
  const [picked, setPicked] = useState(null);
  const [right, setRight] = useState(0);
  const total = data.qs.length;
  const finished = qi >= total;
  const cur = data.qs[qi];

  const choose = (o) => {
    if (picked) return;
    setPicked(o);
    if (o === cur.right) setRight((r) => r + 1);
  };
  const next = () => {
    const last = qi === total - 1;
    setPicked(null);
    setQi(qi + 1);
    if (last) onDone({ right, total });
  };

  if (finished) {
    const score = Math.round((100 * right) / total);
    return (
      <div className="card" id="week-result" style={{ textAlign: 'center' }}>
        <h2>{t(`Week ${week + 1} done! 🎉`, `সপ্তাহ ${bnNum(week + 1)} শেষ! 🎉`)}</h2>
        <div className="stars">{'⭐'.repeat(Math.max(1, Math.round(score / 34)))}</div>
        <p className="fb">{t(`You got ${right} out of ${total} right.`, `${bnNum(total)}টির মধ্যে ${bnNum(right)}টি ঠিক হয়েছে।`)}</p>
        <p><LevelPill score={score} /></p>
        <p className="note">{week < WEEKS - 1
          ? t(`Week ${week + 2} is now open. Your teacher and parent can see this result.`, `সপ্তাহ ${bnNum(week + 2)} এখন খোলা। তোমার শিক্ষক ও অভিভাবক এই ফল দেখতে পাবেন।`)
          : t('You finished all 4 weeks of this subject. Your teacher and parent can see this result.', 'এই বিষয়ের ৪ সপ্তাহই শেষ। তোমার শিক্ষক ও অভিভাবক এই ফল দেখতে পাবেন।')}</p>
        <div className="row-btns"><button className="btn" id="back-weeks" onClick={onBack}>{t('Back to the weekly plan', 'সাপ্তাহিক পরিকল্পনায় ফেরো')}</button></div>
      </div>
    );
  }

  return (
    <div className="card" id="week-quiz">
      <button className="back" onClick={onBack}>← {t('Weekly plan', 'সাপ্তাহিক পরিকল্পনা')}</button>
      <div className="stepno">{t(`Week ${week + 1} · ${data.topic[0]}`, `সপ্তাহ ${bnNum(week + 1)} · ${data.topic[1]}`)}</div>
      <div className="progress"><i style={{ width: `${(qi / total) * 100}%` }} /></div>
      <div className="stepno">{t(`Question ${qi + 1} of ${total}`, `প্রশ্ন ${bnNum(qi + 1)} / ${bnNum(total)}`)}</div>
      {data.passage && <div className="passage">{t(data.passage[0], data.passage[1])}</div>}
      <p className="ask" id="q-text">{t(cur.q[0], cur.q[1])}</p>
      <div className="opts">
        {cur.o.map((o, i) => (
          <button key={i} className={`opt ${picked ? (o === cur.right ? 'right' : o === picked ? 'wrong' : '') : ''}`} onClick={() => choose(o)}>
            {t(o[0], o[1])}
          </button>
        ))}
      </div>
      {picked && (
        <div className="result on">
          <p className="fb">{picked === cur.right ? t('Correct! ⭐', 'ঠিক! ⭐') : t(`Not quite. The answer is "${cur.right[0]}".`, `হয়নি। সঠিক উত্তর "${cur.right[1]}"।`)}</p>
          <div className="row-btns"><button className="btn" id="q-next" onClick={next}>{qi < total - 1 ? t('Next ➜', 'পরেরটি ➜') : t('Finish ✓', 'শেষ ✓')}</button></div>
        </div>
      )}
    </div>
  );
}

// The 4-week plan of one subject.
function SubjectPlan({ subject, mode, cls, faith, setFaith, rec, onOpenWeek, onOpenGame, onBack }) {
  const t = useT();
  const topics = weekTopics(subject, cls);
  const sum = summarise(rec);
  const name = subjectName(subject, cls, faith);

  return (
    <div className="card" id="subject-plan">
      <button className="back" onClick={onBack}>← {t('All subjects', 'সব বিষয়')}</button>
      <h2 style={{ marginBottom: 2 }}>{SUBJECT_INFO[subject].ic} {t(name[0], name[1])}</h2>
      {mode && <span className="mode">{t(mode[0], mode[1])}</span>}
      <p className="note">{t('Four weeks, one topic each week. Finish a week to open the next one.', 'চার সপ্তাহ, প্রতি সপ্তাহে একটি বিষয়। এক সপ্তাহ শেষ করলে পরেরটি খুলবে।')}</p>

      {subject === 'religion' && !faith ? (
        <>
          <p className="ask">{t('Which one do you study?', 'তুমি কোনটি পড়ো?')}</p>
          <div className="opts">
            {FAITHS.map((f) => {
              const n = faithName(f, cls);
              return <button key={f} className="opt" data-faith={f} onClick={() => setFaith(f)}>{t(n[0], n[1])}</button>;
            })}
          </div>
        </>
      ) : (
        <>
          {subject === 'religion' && (
            <p className="note" style={{ marginTop: 0 }}><button className="hear" onClick={() => setFaith(null)}>{t('Change subject', 'বিষয় বদলাও')}</button></p>
          )}
          {topics.map((tp, w) => {
            const r = rec && rec[w];
            const open = w <= sum.done;
            const isNow = w === sum.done;
            return (
              <div key={w} className={`wk ${open ? '' : 'locked'}`} data-week={w}>
                <div>
                  <div className="t">{t(`Week ${w + 1}`, `সপ্তাহ ${bnNum(w + 1)}`)}{isNow && <span className="now">{t('This week', 'এই সপ্তাহ')}</span>}</div>
                  <div className="s">{t(tp[0], tp[1])}</div>
                </div>
                {r ? (
                  <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                    <span className="s">{t(`${r.right}/${r.total} right`, `${bnNum(r.total)}টির ${bnNum(r.right)}টি ঠিক`)}</span>
                    <LevelPill score={pct(r)} />
                    <button className="btn small alt" onClick={() => onOpenWeek(w)}>{t('Again', 'আবার')}</button>
                  </div>
                ) : open ? (
                  <button className="btn small" data-start={w} onClick={() => onOpenWeek(w)}>{t('Start ➜', 'শুরু করো ➜')}</button>
                ) : (
                  <span className="s">🔒 {t(`Opens after Week ${w}`, `সপ্তাহ ${bnNum(w)} শেষে খুলবে`)}</span>
                )}
              </div>
            );
          })}
        </>
      )}

      {(subject === 'english' || subject === 'bangla') && (
        <>
          <p className="ask" style={{ marginTop: 16 }}>{t('Extra games', 'বাড়তি খেলা')}</p>
          <div className="row-btns" style={{ justifyContent: 'flex-start' }}>
            {subject === 'english'
              ? <button className="btn alt small" data-game="listen" onClick={() => onOpenGame('listen')}>🎧 {t('Listen and tap', 'শোনো আর চাপ দাও')}</button>
              : <button className="btn alt small" data-game="bangla" onClick={() => onOpenGame('bangla')}>🔤 {t('Word and picture match', 'শব্দ ও ছবি মেলাও')}</button>}
            <button className="btn alt small" data-game="sentence" onClick={() => onOpenGame('sentence')}>🧩 {t('Build a sentence', 'বাক্য বানাও')}</button>
          </div>
        </>
      )}
    </div>
  );
}

export default function SubjectPractice({ cls, progress, onResult, faith, setFaith, toast, onStartCheck }) {
  const t = useT();
  const [subject, setSubject] = useState(null);
  const [week, setWeek] = useState(null);
  const [game, setGame] = useState(null);
  const subjects = CLASS_SUBJECTS[cls];
  const mode = subject && subjects.find(([s]) => s === subject)[1];

  if (subject && game) {
    const back = () => { stopSpeaking(); setGame(null); };
    if (game === 'sentence') return <SentenceBuilder onBack={back} lang={subject === 'english' ? 'en' : 'bn'} />;
    return <PictureQuiz key={game} mode={game} onBack={back} toast={toast} />;
  }
  if (subject && week !== null) {
    return (
      <WeekQuiz key={`${subject}${week}`} subject={subject} cls={cls} faith={faith} week={week}
        onBack={() => setWeek(null)} onDone={(r) => onResult(subject, week, r)} />
    );
  }
  if (subject) {
    return (
      <SubjectPlan subject={subject} mode={mode} cls={cls} faith={faith} setFaith={setFaith} rec={progress[subject]}
        onOpenWeek={setWeek} onOpenGame={setGame} onBack={() => setSubject(null)} />
    );
  }

  return (
    <>
      <p className="note" style={{ marginTop: 0 }}>{t('Every subject in your class has a 4-week plan. Do this week\'s practice in each one.', 'তোমার শ্রেণির প্রতিটি বিষয়ের ৪ সপ্তাহের পরিকল্পনা আছে। প্রতিটিতে এই সপ্তাহের অনুশীলন করো।')}</p>
      <div className="grid three" id="subject-grid">
        {subjects.map(([sub, m]) => {
          const sum = summarise(progress[sub]);
          const name = subjectName(sub, cls, faith);
          const topics = weekTopics(sub, cls);
          return (
            <button key={sub} className="subj" data-subject={sub} onClick={() => setSubject(sub)}>
              <div className="top"><span className="ic">{SUBJECT_INFO[sub].ic}</span><b>{t(name[0], name[1])}</b></div>
              {m && <span><span className="mode">{t(m[0], m[1])}</span></span>}
              <div className="mini"><i style={{ width: `${(sum.done / WEEKS) * 100}%` }} /></div>
              <div className="meta">
                <span>{sum.done >= WEEKS ? t('All 4 weeks done ✓', '৪ সপ্তাহই শেষ ✓')
                  : t(`This week: ${topics[sum.done][0]}`, `এই সপ্তাহ: ${topics[sum.done][1]}`)}</span>
                <span>{t(`${sum.done}/4`, `${bnNum(sum.done)}/৪`)}</span>
              </div>
            </button>
          );
        })}
      </div>
      <div className="card" style={{ marginTop: 16, display: 'flex', gap: 14, alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap' }}>
        <div>
          <b>{t("This week's subject checks", 'এই সপ্তাহের বিষয়ভিত্তিক যাচাই')}</b>
          <div className="note" style={{ marginTop: 2 }}>{t('A short check in each subject on the weeks you have finished. Your teacher and parent see the result.', 'প্রতিটি বিষয়ে শেষ করা সপ্তাহগুলোর ওপর ছোট যাচাই। ফল তোমার শিক্ষক ও অভিভাবক দেখবেন।')}</div>
        </div>
        <button className="btn" id="start-check" onClick={onStartCheck}>{t('Go to weekly checks ➜', 'সাপ্তাহিক যাচাইয়ে যাও ➜')}</button>
      </div>
    </>
  );
}

// Subject-by-subject progress, used by the student, parent and teacher screens.
export function SubjectProgress({ cls, progress, faith }) {
  const t = useT();
  return (
    <div id="subject-progress">
      {CLASS_SUBJECTS[cls].map(([sub]) => {
        const sum = summarise(progress[sub]);
        const name = subjectName(sub, cls, faith);
        const chk = checkOf(progress, sub);
        return (
          <div key={sub} className="skill">
            <div style={{ flex: 1 }}>
              <span className="big">{SUBJECT_INFO[sub].ic}</span>
              <span className="nm">{t(name[0], name[1])}</span>
              <div className="mini" style={{ marginTop: 6, maxWidth: 260 }}><i style={{ width: `${(sum.done / WEEKS) * 100}%` }} /></div>
              <span className="sc" style={{ marginLeft: 0 }}>{t(`${sum.done} of 4 weeks done`, `৪ সপ্তাহের ${bnNum(sum.done)}টি শেষ`)}{sum.avg !== null && ` · ${sum.avg}%`}{chk && t(` · weekly check ${pct(chk)}%`, ` · সাপ্তাহিক যাচাই ${bnNum(pct(chk))}%`)}</span>
            </div>
            {sum.avg !== null ? <LevelPill score={sum.avg} /> : <span className="sc">{t('Not started', 'শুরু হয়নি')}</span>}
          </div>
        );
      })}
    </div>
  );
}
