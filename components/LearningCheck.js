'use client';
import { useEffect, useRef, useState } from 'react';
import { useT } from '../lib/lang';
import { SKILLS, TASKS } from '../lib/data';
import { align, words } from '../lib/align';
import { speak, stopSpeaking } from '../lib/speech';
import { useMicListener, requestMicPermission, micAlreadyAllowed } from '../lib/useMicListener';
import { SkillRow } from './ui';

const starsFor = (s) => (s >= 100 ? 3 : s >= 70 ? 2 : s > 0 ? 1 : 0);

export default function LearningCheck({ student, toast, onFinish }) {
  const t = useT();
  const mic = useMicListener();
  const [micReady, setMicReady] = useState(null); // null = checking, false = ask, true = ready
  const [gateMsg, setGateMsg] = useState(null);
  const [ti, setTi] = useState(0);
  const [phase, setPhase] = useState('idle'); // idle | heard | nohear | result | done
  const [heard, setHeard] = useState(null);
  const [result, setResult] = useState(null);
  const [chosen, setChosen] = useState(null);
  const attempts = useRef(0);
  const first = useRef({});
  const mistakes = useRef([]);
  const starTotal = useRef(0);
  const [final, setFinal] = useState(null);

  useEffect(() => { micAlreadyAllowed().then(setMicReady); }, []);
  useEffect(() => () => stopSpeaking(), []);

  const task = TASKS[ti];

  const hear = (text, lang) => {
    stopSpeaking();
    if (!speak(text, lang)) {
      toast(t(`This device has no ${lang === 'bn' ? 'Bangla' : 'English'} voice installed. Turn on text-to-speech for this language in your phone settings.`,
              `এই ডিভাইসে ${lang === 'bn' ? 'বাংলা' : 'ইংরেজি'} ভয়েস নেই। ফোনের সেটিংসে এই ভাষার টেক্সট-টু-স্পিচ চালু করুন।`));
    }
  };

  const blockedMsg = t('Microphone permission was blocked. Tap the 🔒 icon next to the web address, set Microphone to "Allow", then tap the button again.',
                       'মাইক্রোফোনের অনুমতি বন্ধ আছে। ওয়েব ঠিকানার পাশের 🔒 চিহ্নে চাপ দিয়ে Microphone "Allow" করো, তারপর আবার বোতামে চাপ দাও।');
  const errorMsg = (code) => ({
    blocked: blockedMsg,
    nomic: t('No microphone was found on this device. Connect one and try again.', 'এই ডিভাইসে কোনো মাইক্রোফোন পাওয়া যায়নি। সংযুক্ত করে আবার চেষ্টা করো।'),
    unsupported: t('This browser cannot use the microphone here. Open the app link in Chrome on your phone or computer.', 'এই ব্রাউজারে এখানে মাইক্রোফোন চালানো যাচ্ছে না। অ্যাপের লিংকটি ফোন বা কম্পিউটারের Chrome-এ খোলো।'),
  }[code]);

  const askMic = async () => {
    const r = await requestMicPermission();
    if (r === 'granted') { setMicReady(true); setGateMsg(null); toast(t('Microphone is ready ✓', 'মাইক্রোফোন প্রস্তুত ✓')); }
    else setGateMsg(errorMsg(r));
  };

  const resetTask = () => { attempts.current = 0; setPhase('idle'); setHeard(null); setResult(null); setChosen(null); };

  const onMic = () => {
    if (mic.listening) { mic.stop(); return; }
    setPhase('idle'); setHeard(null); setResult(null);
    mic.start(
      ({ spoke, seconds }) => {
        if (!spoke) { setPhase('nohear'); return; }
        const info = { seconds };
        if (task.type === 'read') {
          info.count = words(task.text).length;
          info.wpm = Math.round((info.count / seconds) * 60);
        }
        setHeard(info);
        setPhase('heard');
      },
      (code) => { setMicReady(false); setGateMsg(errorMsg(code)); },
    );
  };

  const record = (score, found) => {
    attempts.current += 1;
    if (attempts.current === 1) {
      first.current[task.skill] = score;
      mistakes.current.push(...found);
      starTotal.current += starsFor(score);
    }
  };

  const judge = (opt) => {
    const said = opt.s;
    let score; const found = []; let res;
    if (task.type === 'read') {
      const a = align(task.text, said);
      score = a.score;
      a.ops.forEach((o) => {
        if (o.t === 'bad') found.push([`Said "${o.s}" instead of "${o.w}"`, `"${o.w}"-এর বদলে বলেছে "${o.s}"`]);
        if (o.t === 'miss') found.push([`Skipped "${o.w}"`, `"${o.w}" বাদ দিয়েছে`]);
      });
      res = { kind: 'read', ops: a.ops, score };
    } else {
      if (said === task.answer) score = 100;
      else if (/[ঀ-৿]/.test(said)) { score = 50; found.push([`Named the cat picture in Bangla ("${said}") instead of English`, `বিড়ালের ছবি ইংরেজির বদলে বাংলায় বলেছে ("${said}")`]); }
      else { score = 0; found.push([`Called the cat picture "${said}"`, `বিড়ালের ছবিকে বলেছে "${said}"`]); }
      res = { kind: 'say', said, score };
    }
    record(score, found);
    setResult(res);
    setPhase('result');
  };

  const pick = (i) => {
    const c = task.choices[i];
    const right = c.v === task.answer;
    setChosen(i);
    record(right ? 100 : 0, right ? [] : [[`Chose ${c.v} apples in the Bangla story (answer: 1)`, `বাংলা গল্পে ${c.lab}টি আপেল বেছে নিয়েছে (উত্তর: ১)`]]);
    setResult({ kind: 'understand', right, score: right ? 100 : 0 });
    setPhase('result');
  };

  const retry = () => { setPhase('idle'); setHeard(null); setResult(null); setChosen(null); };

  const next = () => {
    if (ti < TASKS.length - 1) { setTi(ti + 1); resetTask(); return; }
    const patch = { s: { ...first.current }, m: mistakes.current, when: ['today', 'আজ'] };
    onFinish(patch);
    setFinal({ scores: { ...student.s, ...first.current }, stars: starTotal.current });
    setPhase('done');
  };

  const restart = () => {
    first.current = {}; mistakes.current = []; starTotal.current = 0;
    setFinal(null); setTi(0); resetTask();
  };

  if (micReady === null) return <div className="card" id="taskcard" />;

  if (!micReady) {
    return (
      <div className="card" id="taskcard">
        <div style={{ textAlign: 'center', padding: '10px 0' }}>
          <div style={{ fontSize: '3.4rem' }}>🎤</div>
          <h2>{t('Allow the microphone', 'মাইক্রোফোনের অনুমতি দাও')}</h2>
          <p style={{ color: 'var(--muted)', maxWidth: 440, margin: '0 auto 14px' }}>
            {t('This check listens while you read aloud. Your voice is used only to check your reading.', 'এই যাচাই তোমার জোরে পড়া শোনে। তোমার কণ্ঠ শুধু পড়া যাচাইয়ের জন্য ব্যবহার হয়।')}
          </p>
          <button className="btn" id="allowmic" onClick={askMic}>{t('Allow microphone', 'মাইক্রোফোন চালু করো')}</button>
          <p className="note">{t('Your browser will ask for permission. Tap "Allow".', 'তোমার ব্রাউজার অনুমতি চাইবে। "Allow" চাপো।')}</p>
          {gateMsg && <div className="nohear" style={{ textAlign: 'left' }}>{gateMsg}</div>}
        </div>
      </div>
    );
  }

  if (phase === 'done' && final) {
    return (
      <div className="card" id="taskcard">
        <div className="progress"><i style={{ width: '100%' }} /></div>
        <h2>{t(`All done, ${student.en}! 🎉`, `সব শেষ, ${student.bn}! 🎉`)}</h2>
        <div className="stars">{'⭐'.repeat(final.stars)}</div>
        {SKILLS.map((k) => <SkillRow key={k.k} skill={k} score={final.scores[k.k]} showScore />)}
        <p className="fb" style={{ marginTop: 12 }}>✓ {t('Results sent to your parent and teacher', 'ফল তোমার অভিভাবক ও শিক্ষকের কাছে পাঠানো হয়েছে')}</p>
        <div className="row-btns"><button className="btn alt" onClick={restart}>↻ {t('Start again', 'আবার শুরু')}</button></div>
      </div>
    );
  }

  return (
    <div className="card" id="taskcard">
      <div className="progress"><i style={{ width: `${(ti / TASKS.length) * 100}%` }} /></div>
      <div className="stepno">{t(`Step ${ti + 1} of ${TASKS.length}`, `ধাপ ${ti + 1} / ${TASKS.length}`)}</div>

      {task.type === 'read' && (<>
        <p className="ask">{t('Tap the microphone and read this aloud:', 'মাইক্রোফোনে চাপ দিয়ে এটি জোরে পড়ো:')}</p>
        <div className="sentence">{task.text}</div>
      </>)}
      {task.type === 'say' && (<>
        <p className="ask">{t('What is this? Tap the microphone and say it in English.', 'এটা কী? মাইক্রোফোনে চাপ দিয়ে ইংরেজিতে বলো।')}</p>
        <div className="bigpic">{task.pic}</div>
      </>)}
      {task.type === 'understand' && (<>
        <p className="ask">{t('Listen to the story, then tap the answer.', 'গল্পটি শোনো, তারপর উত্তরে চাপ দাও।')}</p>
        <div className="story">{task.story}
          <div style={{ marginTop: 8 }}><button className="hear" onClick={() => hear(task.story, 'bn')}>🔊 {t('Hear the story', 'গল্পটি শোনো')}</button></div>
        </div>
        <p className="ask" style={{ textAlign: 'center' }}>{task.q}</p>
        <div className="choices">
          {task.choices.map((c, i) => (
            <button key={i} id={`ch${i}`} className={`choice ${chosen === i ? (c.v === task.answer ? 'right' : 'wrong') : ''}`} onClick={() => pick(i)}>
              {c.pic}<small>{c.lab}</small>
            </button>
          ))}
        </div>
      </>)}

      {task.type !== 'understand' && (<>
        <div className="micwrap">
          <button className={`mic ${mic.listening ? 'rec' : ''}`} id="micbtn" onClick={onMic} aria-label="Microphone">🎤</button>
          <div className={`meter ${mic.listening ? 'on' : ''}`}><i style={{ width: `${mic.levelPct}%`, background: mic.loud ? 'var(--green)' : '#c4c8cf' }} /></div>
          <div className="micmsg">
            {mic.listening ? t('Listening… read aloud now. Tap again when you finish.', 'শুনছি… এখন জোরে পড়ো। শেষ হলে আবার চাপ দাও।')
              : phase === 'idle' ? t('Tap the microphone to start', 'শুরু করতে মাইক্রোফোনে চাপ দাও') : ''}
          </div>
        </div>
        {phase === 'nohear' && (
          <div className="nohear">🔈 {t("I didn't hear anything. Hold the phone closer, tap the microphone and read aloud.", 'কিছু শুনতে পাইনি। ফোনটি কাছে ধরো, মাইক্রোফোনে চাপ দিয়ে জোরে পড়ো।')}</div>
        )}
        {heard && (phase === 'heard' || phase === 'result') && (
          <div className="heard" id="heard">
            ✓ {t(`I heard you for ${heard.seconds.toFixed(1)} seconds`, `তোমার কথা ${heard.seconds.toFixed(1)} সেকেন্ড শুনেছি`)}
            {heard.wpm ? t(` · ${heard.count} words in ${heard.seconds.toFixed(1)} s ≈ ${heard.wpm} words per minute`, ` · ${heard.seconds.toFixed(1)} সেকেন্ডে ${heard.count}টি শব্দ ≈ মিনিটে ${heard.wpm}টি শব্দ`) : ''}
          </div>
        )}
        {phase === 'heard' && (
          <div className="demo on" id="demo">
            <div className="lab">{t('What did you say? Tap the closest match.', 'তুমি কী বলেছ? সবচেয়ে কাছেরটিতে চাপ দাও।')}</div>
            <div className="opts">{task.opts.map((o, i) => <button key={i} onClick={() => judge(o)}>{t(o.l[0], o.l[1])}</button>)}</div>
          </div>
        )}
      </>)}

      {phase === 'result' && result && (
        <div className="result on" id="result">
          {result.kind === 'read' && (<>
            <div className="words">
              {result.ops.map((o, i) => (
                o.t === 'ok' ? <span key={i} className="wd ok">{o.w}</span>
                : o.t === 'bad' ? <span key={i} className="wd bad">{o.w}<small>{t('you said: ', 'তুমি বলেছ: ')}{o.s}</small></span>
                : o.t === 'miss' ? <span key={i} className="wd miss">{o.w}<small>{t('skipped', 'বাদ পড়েছে')}</small></span>
                : <span key={i} className="wd extra">+{o.s}<small>{t('extra', 'বাড়তি')}</small></span>
              ))}
            </div>
            <p className="note" style={{ textAlign: 'center' }}>
              {t(`Word accuracy: ${result.score}%`, `শব্দের শুদ্ধতা: ${result.score}%`)}
              {heard && heard.wpm ? t(` · reading speed ${heard.wpm} words per minute`, ` · পড়ার গতি মিনিটে ${heard.wpm}টি শব্দ`) : ''}
            </p>
            {result.score === 100
              ? <p className="fb">{t('Perfect reading!', 'চমৎকার পড়েছ!')}</p>
              : (<>
                  <p className="fb">{t('Good try! Listen to the right way, then try again.', 'ভালো চেষ্টা! সঠিকভাবে শুনে আবার চেষ্টা করো।')}</p>
                  <div style={{ textAlign: 'center' }}><button className="hear" onClick={() => hear(task.text, task.lang)}>🔊 {t('Hear it read correctly', 'সঠিক পড়া শোনো')}</button></div>
                </>)}
          </>)}
          {result.kind === 'say' && (<>
            <div className="words">
              <span className={`wd ${result.score === 100 ? 'ok' : 'bad'}`}>{result.said}
                {result.score === 50 && <small>{t('Bangla word', 'বাংলা শব্দ')}</small>}
                {result.score === 0 && <small>{t('not right', 'সঠিক নয়')}</small>}
              </span>
            </div>
            <p className="fb">{result.score === 100 ? t('Yes! It is a cat.', 'হ্যাঁ! এটা cat।')
              : result.score === 50 ? t('You know it! In English we say "cat".', 'তুমি জানো! ইংরেজিতে বলে "cat"।')
              : t('Not quite. This is a "cat".', 'হয়নি। এটা "cat"।')}</p>
            {result.score < 100 && <div style={{ textAlign: 'center' }}><button className="hear" onClick={() => hear('cat', 'en')}>🔊 {t('Hear "cat"', '"cat" শোনো')}</button></div>}
          </>)}
          {result.kind === 'understand' && (
            <p className="fb">{result.right ? t('Correct! Rina gave one apple away, so one is left.', 'ঠিক! রিনা একটি আপেল দিয়ে দিয়েছে, তাই একটি আছে।')
              : t('Not quite. Listen again and think: she gave one away.', 'হয়নি। আবার শোনো, ভাবো: সে একটি দিয়ে দিয়েছে।')}</p>
          )}
          <div className="stars">{'⭐'.repeat(starsFor(result.score))}</div>
          {attempts.current > 1 && <p className="note" style={{ textAlign: 'center' }}>{t('Practice try: the report keeps your first try.', 'অনুশীলনের চেষ্টা: রিপোর্টে প্রথম চেষ্টাই থাকে।')}</p>}
          <div className="row-btns">
            {result.score < 100 && <button className="btn alt" id="retry" onClick={retry}>↻ {t('Try again', 'আবার চেষ্টা করো')}</button>}
            <button className="btn" id="next" onClick={next}>{ti < TASKS.length - 1 ? t('Next ➜', 'পরেরটি ➜') : t('Finish ✓', 'শেষ ✓')}</button>
          </div>
        </div>
      )}
    </div>
  );
}

