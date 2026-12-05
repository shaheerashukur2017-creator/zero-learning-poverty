'use client';
import { useMemo, useState } from 'react';
import { useT } from '../lib/lang';
import { speak, stopSpeaking } from '../lib/speech';

const LISTEN_WORDS = [
  { w: 'cat', pic: '🐱' }, { w: 'sun', pic: '☀️' }, { w: 'fish', pic: '🐟' },
  { w: 'book', pic: '📖' }, { w: 'tree', pic: '🌳' }, { w: 'apple', pic: '🍎' },
];
const BANGLA_WORDS = [
  { w: 'মাছ', pic: '🐟' }, { w: 'ফুল', pic: '🌸' }, { w: 'বই', pic: '📖' },
  { w: 'আপেল', pic: '🍎' }, { w: 'গাছ', pic: '🌳' }, { w: 'বিড়াল', pic: '🐱' },
];
const SENTENCES = [
  { lang: 'en', words: ['I', 'go', 'to', 'school', 'every', 'day.'] },
  { lang: 'en', words: ['The', 'cat', 'is', 'on', 'the', 'mat.'] },
  { lang: 'en', words: ['We', 'play', 'football', 'after', 'school.'] },
  { lang: 'en', words: ['My', 'mother', 'cooks', 'rice', 'for', 'us.'] },
  { lang: 'bn', words: ['আমি', 'রোজ', 'সকালে', 'বই', 'পড়ি।'] },
  { lang: 'bn', words: ['আমাদের', 'গ্রামে', 'একটি', 'নদী', 'আছে।'] },
  { lang: 'bn', words: ['পাখিরা', 'আকাশে', 'উড়ে', 'বেড়ায়।'] },
  { lang: 'bn', words: ['মা', 'আমাকে', 'গল্প', 'শোনান।'] },
];
const ROUNDS = 4;

const shuffle = (arr) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};

function makeRounds(list) {
  return shuffle(list).slice(0, ROUNDS).map((target) => ({
    target,
    options: shuffle([target, ...shuffle(list.filter((x) => x !== target)).slice(0, 3)]),
  }));
}

// Listen to a word (or read it) and tap the matching picture.
export function PictureQuiz({ mode, onBack, toast }) {
  const t = useT();
  const list = mode === 'listen' ? LISTEN_WORDS : BANGLA_WORDS;
  const [rounds, setRounds] = useState(() => makeRounds(list));
  const [ri, setRi] = useState(0);
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState(0);
  const [showWord, setShowWord] = useState(mode !== 'listen');
  const done = ri >= rounds.length;
  const round = rounds[ri];

  const play = () => {
    stopSpeaking();
    if (!speak(round.target.w, 'en')) {
      setShowWord(true);
      toast(t('No English voice on this device, so the word is shown instead.', 'এই ডিভাইসে ইংরেজি ভয়েস নেই, তাই শব্দটি লেখা দেখানো হলো।'));
    }
  };
  const pick = (opt) => {
    if (picked) return;
    setPicked(opt);
    if (opt === round.target) setScore((s) => s + 1);
  };
  const next = () => { setPicked(null); setRi(ri + 1); setShowWord(mode !== 'listen'); };
  const again = () => { setRounds(makeRounds(list)); setRi(0); setScore(0); setPicked(null); setShowWord(mode !== 'listen'); };

  return (
    <div className="card" id="practice-card">
      <button className="back" onClick={onBack}>← {t('Back', 'পেছনে')}</button>
      {done ? (
        <div style={{ textAlign: 'center' }}>
          <h2>{t('Well done! 🎉', 'দারুণ! 🎉')}</h2>
          <div className="stars">{'⭐'.repeat(score)}</div>
          <p className="fb">{t(`You got ${score} out of ${rounds.length} right.`, `${rounds.length}টির মধ্যে ${score}টি ঠিক হয়েছে।`)}</p>
          <div className="row-btns"><button className="btn" onClick={again}>↻ {t('Play again', 'আবার খেলো')}</button></div>
        </div>
      ) : (
        <>
          <div className="progress"><i style={{ width: `${(ri / rounds.length) * 100}%` }} /></div>
          <div className="stepno">{t(`Question ${ri + 1} of ${rounds.length}`, `প্রশ্ন ${ri + 1} / ${rounds.length}`)}</div>
          {mode === 'listen' ? (
            <>
              <p className="ask">{t('Listen to the English word, then tap the right picture.', 'ইংরেজি শব্দটি শোনো, তারপর সঠিক ছবিতে চাপ দাও।')}</p>
              <div style={{ textAlign: 'center', margin: '8px 0 4px' }}>
                <button className="btn" id="play-word" onClick={play}>🔊 {t('Hear the word', 'শব্দটি শোনো')}</button>
              </div>
              <p className="note" style={{ textAlign: 'center' }}>
                {showWord ? <b style={{ fontSize: '1.6rem', color: 'var(--ink)' }}>{round.target.w}</b>
                  : <button className="hear" onClick={() => setShowWord(true)}>{t('Show the word', 'শব্দটি দেখাও')}</button>}
              </p>
            </>
          ) : (
            <>
              <p className="ask">{t('Which picture matches this Bangla word?', 'এই বাংলা শব্দের সাথে কোন ছবি মেলে?')}</p>
              <div className="sentence">{round.target.w}</div>
            </>
          )}
          <div className="choices">
            {round.options.map((o, i) => (
              <button key={i} className={`choice ${picked ? (o === round.target ? 'right' : o === picked ? 'wrong' : '') : ''}`} onClick={() => pick(o)}>
                {o.pic}{picked && <small>{o.w}</small>}
              </button>
            ))}
          </div>
          {picked && (
            <div className="result on">
              <p className="fb">{picked === round.target ? t('Correct! ⭐', 'ঠিক! ⭐') : t(`Not quite. The answer is "${round.target.w}".`, `হয়নি। সঠিক উত্তর "${round.target.w}"।`)}</p>
              <div className="row-btns"><button className="btn" id="practice-next" onClick={next}>{ri < rounds.length - 1 ? t('Next ➜', 'পরেরটি ➜') : t('Finish ✓', 'শেষ ✓')}</button></div>
            </div>
          )}
        </>
      )}
    </div>
  );
}

// Tap the words in the right order to build a sentence.
export function SentenceBuilder({ onBack, lang }) {
  const t = useT();
  const list = SENTENCES.filter((x) => !lang || x.lang === lang);
  const [si, setSi] = useState(0);
  const s = list[si];
  const pool = useMemo(() => shuffle(s.words.map((w, i) => ({ w, i }))), [si]); // eslint-disable-line react-hooks/exhaustive-deps
  const [chosen, setChosen] = useState([]);
  const [checked, setChecked] = useState(null);

  const add = (item) => { if (checked) return; setChosen((c) => [...c, item]); };
  const remove = (k) => { if (checked) return; setChosen((c) => c.filter((_, j) => j !== k)); };
  const check = () => setChecked(chosen.every((c, k) => c.w === s.words[k]));
  const reset = () => { setChosen([]); setChecked(null); };
  const nextSentence = () => { setSi((si + 1) % list.length); setChosen([]); setChecked(null); };

  return (
    <div className="card" id="practice-card">
      <button className="back" onClick={onBack}>← {t('Back', 'পেছনে')}</button>
      <p className="ask">{s.lang === 'en' ? t('Tap the words in the right order to make an English sentence.', 'শব্দগুলো সঠিক ক্রমে চাপ দিয়ে একটি ইংরেজি বাক্য বানাও।')
        : t('Tap the words in the right order to make a Bangla sentence.', 'শব্দগুলো সঠিক ক্রমে চাপ দিয়ে একটি বাংলা বাক্য বানাও।')}</p>
      <div className="sentence" style={{ minHeight: 80, fontSize: '1.5rem' }}>
        {chosen.length ? chosen.map((c, k) => (
          <button key={k} className={`wd ${checked === null ? 'ok' : c.w === s.words[k] ? 'ok' : 'bad'}`} style={{ margin: 4, cursor: 'pointer' }} onClick={() => remove(k)}>{c.w}</button>
        )) : <span style={{ color: 'var(--muted)', fontSize: '1rem' }}>{t('Your sentence will appear here', 'তোমার বাক্য এখানে দেখা যাবে')}</span>}
      </div>
      <div className="words">
        {pool.filter((p) => !chosen.includes(p)).map((p) => (
          <button key={p.i} className="wd extra" style={{ cursor: 'pointer' }} onClick={() => add(p)}>{p.w}</button>
        ))}
      </div>
      {checked === null ? (
        <div className="row-btns">
          <button className="btn alt" onClick={reset}>↻ {t('Clear', 'মুছে ফেলো')}</button>
          <button className="btn" id="check-sentence" disabled={chosen.length !== s.words.length} onClick={check}>{t('Check', 'যাচাই করো')}</button>
        </div>
      ) : (
        <div className="result on">
          <p className="fb">{checked ? t('Perfect sentence! ⭐⭐⭐', 'চমৎকার বাক্য! ⭐⭐⭐') : t(`Not quite. The right order is: "${s.words.join(' ')}"`, `হয়নি। সঠিক ক্রম: "${s.words.join(' ')}"`)}</p>
          <div className="row-btns">
            {!checked && <button className="btn alt" onClick={reset}>↻ {t('Try again', 'আবার চেষ্টা করো')}</button>}
            <button className="btn" onClick={nextSentence}>{t('Next sentence ➜', 'পরের বাক্য ➜')}</button>
          </div>
        </div>
      )}
    </div>
  );
}
