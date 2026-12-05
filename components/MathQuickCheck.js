'use client';
import { useState } from 'react';
import { useT } from '../lib/lang';
import { mathCheckQuestions } from '../lib/curriculum';
import { LevelPill } from './ui';

// A quick, always-available maths check with real calculations for the
// child's class (addition, subtraction, multiplication, division and more,
// depending on class) — separate from the Bangla/English voice check, since
// maths needs working out, not reading aloud.
export default function MathQuickCheck({ cls, onBack, onCheck }) {
  const t = useT();
  const [qs] = useState(() => mathCheckQuestions(cls, 5));
  const [qi, setQi] = useState(0);
  const [picked, setPicked] = useState(null);
  const [right, setRight] = useState(0);
  const total = qs.length;
  const cur = qs[qi];

  const next = () => {
    const last = qi === total - 1;
    setPicked(null);
    setQi(qi + 1);
    if (last) onCheck({ upto: total, right, total });
  };

  if (qi >= total) {
    const score = Math.round((100 * right) / total);
    return (
      <div className="card" id="math-check-result" style={{ textAlign: 'center' }}>
        <h2>{t('Maths check finished ✓', 'গণিত যাচাই শেষ ✓')}</h2>
        <p className="fb">{t(`${right} out of ${total} calculations right.`, `${total}টির মধ্যে ${right}টি হিসাব ঠিক।`)}</p>
        <p><LevelPill score={score} /></p>
        <p className="note">{t('Saved. Your teacher and parent can see this result.', 'সংরক্ষিত হয়েছে। তোমার শিক্ষক ও অভিভাবক এই ফল দেখতে পাবেন।')}</p>
        <div className="row-btns"><button className="btn" onClick={onBack}>{t('Back to all checks', 'সব যাচাইয়ে ফেরো')}</button></div>
      </div>
    );
  }

  return (
    <div className="card" id="math-check-quiz">
      <button className="back" onClick={onBack}>← {t('All checks', 'সব যাচাই')}</button>
      <div className="stepno">🔢 {t('Maths check', 'গণিত যাচাই')}</div>
      <div className="progress"><i style={{ width: `${(qi / total) * 100}%` }} /></div>
      <div className="stepno">{t(`Question ${qi + 1} of ${total}`, `প্রশ্ন ${qi + 1} / ${total}`)}</div>
      <p className="ask" id="mq-text" style={{ textAlign: 'center', fontSize: '1.3rem' }}>{t(cur.q[0], cur.q[1])}</p>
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
          <p className="fb">{picked === cur.right ? t('Correct! ⭐', 'ঠিক! ⭐') : t(`Not quite. The answer is ${cur.right[0]}.`, `হয়নি। সঠিক উত্তর ${cur.right[1]}।`)}</p>
          <div className="row-btns"><button className="btn" id="mq-next" onClick={next}>{qi < total - 1 ? t('Next ➜', 'পরেরটি ➜') : t('Finish ✓', 'শেষ ✓')}</button></div>
        </div>
      )}
    </div>
  );
}
