'use client';
import { useEffect, useRef, useState } from 'react';
import { useT } from '../lib/lang';
import { speak, stopSpeaking } from '../lib/speech';
import { useMicListener } from '../lib/useMicListener';

const starsFor = (s) => (s >= 100 ? 3 : s >= 70 ? 2 : s > 0 ? 1 : 0);

let seq = 0;
const newId = () => `rec-${Date.now()}-${seq++}`;

// A short voice check in one language only. "tasks" is BN_TASKS or EN_TASKS
// from lib/data.js. Reading and naming tasks are recorded and queued for a
// teacher or parent to mark (onRecord) rather than marked by the child;
// listening-comprehension tasks are multiple choice, so they are graded here.
export default function LearningCheck({ tasks, student, toast, onFinish, onRecord }) {
  const t = useT();
  const mic = useMicListener();
  const [micErr, setMicErr] = useState(null);
  const [ti, setTi] = useState(0);
  const [phase, setPhase] = useState('idle'); // idle | heard | nohear | recorded | skipped | result | done
  const [heard, setHeard] = useState(null);
  const [result, setResult] = useState(null);
  const [chosen, setChosen] = useState(null);
  const attempts = useRef(0);
  const first = useRef({});
  const mistakes = useRef([]);
  const starTotal = useRef(0);
  const recorded = useRef(0);
  const [final, setFinal] = useState(null);

  useEffect(() => () => stopSpeaking(), []);

  const task = tasks[ti];

  const hear = (text, lang) => {
    stopSpeaking();
    if (!speak(text, lang)) {
      toast(t(`This device has no ${lang === 'bn' ? 'Bangla' : 'English'} voice installed. Turn on text-to-speech for this language in your phone settings.`,
              `এই ডিভাইসে ${lang === 'bn' ? 'বাংলা' : 'ইংরেজি'} ভয়েস নেই। ফোনের সেটিংসে এই ভাষার টেক্সট-টু-স্পিচ চালু করুন।`));
    }
  };

  const blockedMsg = t('Microphone permission was blocked. Tap the 🔒 icon next to the web address, set Microphone to "Allow", then tap the microphone again. If you opened this link inside another app, open it in Chrome instead.',
                       'মাইক্রোফোনে অনুমতি বন্ধ আছে। ওয়েব ঠিকানার পাশের 🔒 চিহ্নে চাপ দিয়ে Microphone "Allow" করো, তারপর আবার মাইক্রোফোনে চাপ দাও। অন্য কোনো অ্যাপের ভেতরে খুললে লিংকটি Chrome-এ খোলো।');
  const errorMsg = (code) => ({
    blocked: blockedMsg,
    nomic: t('No microphone was found on this device. Connect one and try again.', 'এই ডিভাইসে কোনো মাইক্রোফোন পাওয়া যায়নি। সংযুক্ত করে আবার চেষ্টা করো।'),
    unsupported: t('This browser cannot use the microphone here. Open the app link in Chrome on your phone or computer.', 'এই ব্রাউজারে এখানে মাইক্রোফোন চালানো যাচ্ছে না। অ্যাপের লিংকটি ফোন বা কম্পিউটারের Chrome-এ খোলো।'),
  }[code]);

  const resetTask = () => { attempts.current = 0; setPhase('idle'); setHeard(null); setResult(null); setChosen(null); setMicErr(null); };

  const queueRecording = (info) => {
    recorded.current += 1;
    onRecord({
      id: newId(),
      when: ['today', 'আজ'],
      lang: task.lang,
      kind: task.type,
      skill: task.skill,
      text: task.text,
      pic: task.pic,
      answer: task.answer,
      audioUrl: info.audioUrl,
      seconds: info.seconds,
      wpm: info.wpm,
    });
  };

  const withoutMic = () => { mic.cancel(); setMicErr(null); setHeard(null); setPhase('skipped'); };

  const onMic = () => {
    if (mic.listening) { mic.stop(); return; }
    setPhase('idle'); setHeard(null); setResult(null); setMicErr(null);
    mic.start(
      ({ spoke, seconds, audioUrl }) => {
        if (!spoke) { setPhase('nohear'); return; }
        const info = { seconds, audioUrl };
        setHeard(info);
        if (task.type === 'read' || task.type === 'say') {
          queueRecording(info);
          setPhase('recorded');
        }
      },
      (code) => { setMicErr(errorMsg(code)); },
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

  const pick = (i) => {
    const c = task.choices[i];
    const right = c.v === task.answer;
    setChosen(i);
    record(right ? 100 : 0, right ? [] : [[`Chose ${c.v} in the story (answer: ${task.answer})`, `গল্পে ${c.lab} বেছে নিয়েছে (উত্তর: ${task.choices.find((x) => x.v === task.answer).lab})`]]);
    setResult({ kind: 'understand', right, score: right ? 100 : 0 });
    setPhase('result');
  };

  const retry = () => { setPhase('idle'); setHeard(null); setResult(null); setChosen(null); setMicErr(null); };

  const next = () => {
    if (ti < tasks.length - 1) { setTi(ti + 1); resetTask(); return; }
    const patch = { s: { ...first.current }, m: mistakes.current, when: ['today', 'আজ'] };
    if (Object.keys(patch.s).length) onFinish(patch);
    setFinal({ recordedCount: recorded.current, stars: starTotal.current, hasGraded: Object.keys(first.current).length > 0 });
    setPhase('done');
  };

  const restart = () => {
    first.current = {}; mistakes.current = []; starTotal.current = 0; recorded.current = 0;
    setFinal(null); setTi(0); resetTask();
  };

  if (phase === 'done' && final) {
    return (
      <div className="card" id="taskcard">
        <div className="progress"><i style={{ width: '100%' }} /></div>
        <h2>{t(`All done, ${student.en}! 🎉`, `সব শেষ, ${student.bn}! 🎉`)}</h2>
        {final.stars > 0 && <div className="stars">{'⭐'.repeat(final.stars)}</div>}
        {final.recordedCount > 0 && (
          <p className="fb" style={{ marginTop: 12 }}>
            🎤 {t(`${final.recordedCount} recording${final.recordedCount > 1 ? 's' : ''} sent to your teacher or parent to check.`,
                 `${final.recordedCount}টি রেকর্ডিং তোমার শিক্ষক বা অভিভাবকের কাছে যাচাইয়ের জন্য পাঠানো হয়েছে।`)}
          </p>
        )}
        {final.hasGraded && <p className="fb">✓ {t('Results sent to your parent and teacher', 'ফল তোমার অভিভাবক ও শিক্ষকের কাছে পাঠানো হয়েছে')}</p>}
        <div className="row-btns"><button className="btn alt" onClick={restart}>↻ {t('Start again', 'আবার শুরু')}</button></div>
      </div>
    );
  }

  return (
    <div className="card" id="taskcard">
      <div className="progress"><i style={{ width: `${(ti / tasks.length) * 100}%` }} /></div>
      <div className="stepno">{t(`Step ${ti + 1} of ${tasks.length}`, `ধাপ ${ti + 1} / ${tasks.length}`)}</div>

      {task.type === 'read' && (<>
        <p className="ask">{t('Tap the microphone and read this aloud:', 'মাইক্রোফোনে চাপ দিয়ে এটি জোরে পড়ো:')}</p>
        <div className="sentence">{task.text}</div>
      </>)}
      {task.type === 'say' && (<>
        <p className="ask">{task.lang === 'bn' ? t('এটা কী? মাইক্রোফোনে চাপ দিয়ে বাংলায় বলো।', 'এটা কী? মাইক্রোফোনে চাপ দিয়ে ইংরেজিতে বলো।')
          : t('What is this? Tap the microphone and say it in English.', 'এটা কী? মাইক্রোফোনে চাপ দিয়ে ইংরেজিতে বলো।')}</p>
        <div className="bigpic">{task.pic}</div>
      </>)}
      {task.type === 'understand' && (<>
        <p className="ask">{t('Listen to the story, then tap the answer.', 'গল্পটি শোনো, তারপর উত্তরে চাপ দাও।')}</p>
        <div className="story">{task.story}
          <div style={{ marginTop: 8 }}><button className="hear" onClick={() => hear(task.story, task.lang)}>🔊 {t('Hear the story', 'গল্পটি শোনো')}</button></div>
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
        {micErr && (
          <div className="nohear" id="micerr" style={{ textAlign: 'left' }}>
            {micErr}
            <div style={{ marginTop: 8 }}><button className="btn small" id="nomic" onClick={withoutMic}>{t('Continue without the microphone', 'মাইক্রোফোন ছাড়াই চালিয়ে যাও')}</button></div>
          </div>
        )}
        {phase === 'idle' && !micErr && !mic.listening && (
          <p className="note" style={{ textAlign: 'center' }}>
            <button className="hear" id="skipmic" onClick={withoutMic}>{t('No microphone? Continue without it', 'মাইক্রোফোন নেই? এটি ছাড়াই চালিয়ে যাও')}</button>
          </p>
        )}
        {phase === 'nohear' && (
          <div className="nohear">🔈 {t("I didn't hear anything. Hold the phone closer, tap the microphone and read aloud.", 'কিছু শুনতে পাইনি। ফোনটি কাছে ধরো, মাইক্রোফোনে চাপ দিয়ে জোরে পড়ো।')}</div>
        )}
        {phase === 'skipped' && (
          <div className="nohear">{t('No recording this time, so your teacher or parent cannot check this one.', 'এবার রেকর্ডিং হয়নি, তাই শিক্ষক বা অভিভাবক এটি যাচাই করতে পারবেন না।')}</div>
        )}
        {heard && phase === 'recorded' && (
          <div className="heard" id="heard">
            ✓ {t(`Recorded for ${heard.seconds.toFixed(1)} seconds. Sent to your teacher or parent to check.`,
                 `${heard.seconds.toFixed(1)} সেকেন্ড রেকর্ড হয়েছে। শিক্ষক বা অভিভাবকের কাছে যাচাইয়ের জন্য পাঠানো হয়েছে।`)}
          </div>
        )}
        {heard && heard.audioUrl && phase === 'recorded' && (
          <div style={{ textAlign: 'center', marginTop: 10 }}>
            <audio controls src={heard.audioUrl} style={{ width: '100%', maxWidth: 360 }} />
            <div className="note" style={{ marginTop: 2 }}>{t('Recording of the child, kept only on this device', 'শিশুর রেকর্ডিং, শুধু এই ডিভাইসে রাখা')}</div>
          </div>
        )}
        {(phase === 'recorded' || phase === 'skipped') && (
          <div className="row-btns" style={{ marginTop: 10 }}>
            <button className="btn" id="next" onClick={next}>{ti < tasks.length - 1 ? t('Next ➜', 'পরেরটি ➜') : t('Finish ✓', 'শেষ ✓')}</button>
          </div>
        )}
      </>)}

      {phase === 'result' && result && (
        <div className="result on" id="result">
          {result.kind === 'understand' && (
            <p className="fb">{result.right ? t('Correct!', 'ঠিক!') : t('Not quite. Listen again and think.', 'হয়নি। আবার শোনো এবং ভাবো।')}</p>
          )}
          <div className="stars">{'⭐'.repeat(starsFor(result.score))}</div>
          <div className="row-btns">
            {result.score < 100 && <button className="btn alt" id="retry" onClick={retry}>↻ {t('Try again', 'আবার চেষ্টা করো')}</button>}
            <button className="btn" id="next" onClick={next}>{ti < tasks.length - 1 ? t('Next ➜', 'পরেরটি ➜') : t('Finish ✓', 'শেষ ✓')}</button>
          </div>
        </div>
      )}
    </div>
  );
}
