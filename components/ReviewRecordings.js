'use client';
import { useState } from 'react';
import { useT } from '../lib/lang';

const tokens = (text) => text.replace(/[।.,!?]/g, '').split(/\s+/).filter(Boolean);
const NEXT_MARK = { ok: 'bad', bad: 'miss', miss: 'ok' };
const langLabel = (l, t) => (l === 'bn' ? t('Bangla', 'বাংলা') : t('English', 'ইংরেজি'));

function RecordingCard({ item, onMark }) {
  const t = useT();
  const [marks, setMarks] = useState(() => (item.kind === 'read' ? tokens(item.text).map(() => 'ok') : null));

  const saveRead = () => {
    const ops = tokens(item.text).map((w, i) => ({ t: marks[i] || 'ok', w }));
    const ok = ops.filter((o) => o.t === 'ok').length;
    const score = Math.round((ok / ops.length) * 100);
    const found = [];
    ops.forEach((o) => {
      if (o.t === 'bad') found.push([`Read "${o.w}" wrongly`, `"${o.w}" ভুল পড়েছে`]);
      if (o.t === 'miss') found.push([`Skipped "${o.w}"`, `"${o.w}" বাদ দিয়েছে`]);
    });
    onMark(item, score, found);
  };

  const saySaid = (right) => {
    const score = right ? 100 : 0;
    const found = right ? [] : [[`Could not say "${item.answer}" in ${item.lang === 'bn' ? 'Bangla' : 'English'}`, `${item.lang === 'bn' ? 'বাংলায়' : 'ইংরেজিতে'} "${item.answer}" বলতে পারেনি`]];
    onMark(item, score, found);
  };

  return (
    <div className="card" style={{ marginBottom: 12 }}>
      <div className="top" style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 6 }}>
        <b>{t(item.studentLabel[0], item.studentLabel[1])}</b>
        <small className="note">{langLabel(item.lang, t)} · {t(item.when[0], item.when[1])}</small>
      </div>
      {item.kind === 'read' ? (
        <p style={{ margin: '6px 0' }}>{t('Asked to read aloud:', 'জোরে পড়তে বলা হয়েছিল:')} <span className="sentence" style={{ display: 'inline' }}>{item.text}</span></p>
      ) : (
        <p style={{ margin: '6px 0' }}>{t(`Asked to name this in ${item.lang === 'bn' ? 'Bangla' : 'English'}:`, `এটা ${item.lang === 'bn' ? 'বাংলায়' : 'ইংরেজিতে'} বলতে বলা হয়েছিল:`)} <span style={{ fontSize: '1.6rem' }}>{item.pic}</span></p>
      )}
      {item.audioUrl && (
        <div style={{ margin: '8px 0' }}>
          <audio controls src={item.audioUrl} style={{ width: '100%', maxWidth: 360 }} />
          {item.seconds != null && <div className="note">{t(`${item.seconds.toFixed(1)} seconds`, `${item.seconds.toFixed(1)} সেকেন্ড`)}{item.wpm ? t(` · ${item.wpm} words per minute`, ` · মিনিটে ${item.wpm}টি শব্দ`) : ''}</div>}
        </div>
      )}
      {item.kind === 'read' ? (
        <>
          <p style={{ margin: '0 0 8px' }}>{t('Listen, then tap any word that was read wrong. Tap it again if the word was skipped.', 'শুনুন, তারপর যে শব্দ ভুল পড়েছে তাতে চাপ দিন। শব্দ বাদ দিলে আবার চাপ দিন।')}</p>
          <div className="words" style={{ justifyContent: 'flex-start' }}>
            {tokens(item.text).map((w, i) => (
              <button key={i} className={`wd ${marks[i] || 'ok'}`} style={{ cursor: 'pointer' }} onClick={() => setMarks((m) => m.map((x, j) => (j === i ? NEXT_MARK[x] : x)))}>
                {w}<small>{marks[i] === 'bad' ? t('wrong', 'ভুল') : marks[i] === 'miss' ? t('skipped', 'বাদ') : t('correct', 'ঠিক')}</small>
              </button>
            ))}
          </div>
          <button className="btn small" style={{ marginTop: 8 }} onClick={saveRead}>{t('Save marking ✓', 'মূল্যায়ন সংরক্ষণ করুন ✓')}</button>
        </>
      ) : (
        <div className="opts">
          <button onClick={() => saySaid(true)}>{t(`Said "${item.answer}" correctly`, `সঠিকভাবে "${item.answer}" বলেছে`)}</button>
          <button onClick={() => saySaid(false)}>{t('Said something else, or nothing', 'অন্য কিছু বলেছে, বা কিছুই বলেনি')}</button>
        </div>
      )}
    </div>
  );
}

// Shows the pending recordings a teacher or parent needs to listen to and
// mark by hand, since the child never marks their own reading or speaking.
export default function ReviewRecordings({ items, onMarked }) {
  const t = useT();

  const onMark = (item, score, found) => {
    item.apply({ s: { [item.skill]: score }, m: found });
    onMarked(item.id);
  };

  if (!items.length) {
    return <p className="note">{t('Nothing waiting to be checked right now.', 'এখন যাচাইয়ের জন্য কিছু অপেক্ষা করছে না।')}</p>;
  }
  return (
    <div>
      {items.map((item) => <RecordingCard key={item.id} item={item} onMark={onMark} />)}
    </div>
  );
}
