'use client';
import { useEffect, useRef, useState } from 'react';
import { useT } from '../lib/lang';
import { SKILLS, ACTIVITIES, DUTIES, LEVEL, level, weakest } from '../lib/data';
import { speak, stopSpeaking, canSpeak } from '../lib/speech';
import { Tabs, SkillRow, Legend } from './ui';
import { SubjectProgress } from './SubjectPractice';
import { loadProgress, loadFaith } from '../lib/progress';
import ReviewRecordings from './ReviewRecordings';

function summary(c, lang) {
  const good = SKILLS.filter((s) => level(c.s[s.k]) === 'g');
  const w = weakest(c.s);
  const wl = level(c.s[w.k]);
  const isEn = w.k.startsWith('en');
  if (lang === 'bn') {
    const o = [`${c.bn} এই সপ্তাহের শেখার যাচাই শেষ করেছে।`];
    if (good.length) o.push(`যে বিষয়ে ভালো করছে: ${good.map((s) => s.bn).join(' ও ')}।`);
    o.push(wl === 'g' ? 'সব বিষয়েই সে শ্রেণি অনুযায়ী আছে। তাকে অভিনন্দন জানান।' : `${w.bn} বিষয়ে তার ${wl === 'r' ? 'সাহায্য দরকার।' : 'আরও অনুশীলন দরকার।'}`);
    o.push('আজ মাত্র পাঁচ মিনিট নিচের কাজটি একসাথে করুন।');
    o.push(isEn ? 'আপনার নিজের ইংরেজি জানার দরকার নেই, অ্যাপ প্রতিটি শব্দ শুনিয়ে দেবে।' : 'আপনি শুধু পাশে বসে শুনুন ও উৎসাহ দিন।');
    return o;
  }
  const o = [`${c.en} finished this week's learning check.`];
  if (good.length) o.push(`He is doing well in ${good.map((s) => s.en).join(' and ')}.`);
  o.push(wl === 'g' ? 'He is at class level in every skill. Please praise him.' : `${w.en} ${wl === 'r' ? 'needs your help.' : 'needs more practice.'}`);
  o.push("Please spend just five minutes on today's activity together.");
  o.push(isEn ? 'You do not need to know English. The app says every word for you.' : 'Just sit with him, listen and encourage him.');
  return o;
}

function AudioSummary({ child, toast }) {
  const t = useT();
  const [aLang, setALang] = useState('bn');
  const [idx, setIdx] = useState(-1);
  const token = useRef(0);
  const sents = summary(child, aLang);

  const stop = () => { token.current++; stopSpeaking(); setIdx(-1); };
  useEffect(() => () => { token.current++; stopSpeaking(); }, []);

  const play = () => {
    if (idx >= 0) { stop(); return; }
    if (!canSpeak(aLang)) {
      toast(t(`No ${aLang === 'bn' ? 'Bangla' : 'English'} voice on this device, so the summary will play as text. Turn on text-to-speech in your phone settings to hear it.`,
              `এই ডিভাইসে ${aLang === 'bn' ? 'বাংলা' : 'ইংরেজি'} ভয়েস নেই, তাই শুধু লেখা চলবে। শুনতে ফোনের সেটিংসে টেক্সট-টু-স্পিচ চালু করুন।`));
    }
    const my = ++token.current;
    const step = (i) => {
      if (my !== token.current) return;
      if (i >= sents.length) { setIdx(-1); return; }
      setIdx(i);
      speak(sents[i], aLang, () => step(i + 1));
    };
    step(0);
  };

  return (
    <div className="card">
      <h2>{t('Listen to the summary', 'সারসংক্ষেপ শুনুন')}</h2>
      <div className="seg">
        <button className={aLang === 'bn' ? 'on' : ''} onClick={() => { stop(); setALang('bn'); }}>বাংলা</button>
        <button className={aLang === 'en' ? 'on' : ''} onClick={() => { stop(); setALang('en'); }}>English</button>
      </div>
      <div className="audio">
        <button id="play" onClick={play} aria-label="Play">{idx >= 0 ? '⏸' : '▶'}</button>
        <div className="bar"><i style={{ width: `${idx >= 0 ? ((idx + 1) / sents.length) * 100 : 0}%` }} /></div>
        <span style={{ fontWeight: 700, fontSize: '.9rem' }}>{idx >= 0 ? idx + 1 : 0} / {sents.length}</span>
      </div>
      <div className="caps">{sents.map((s, i) => <span key={i} className={i === idx ? 'now' : ''}>{s} </span>)}</div>
      <p className="note">{t('Tap ▶ to hear the report.', 'রিপোর্ট শুনতে ▶ চাপুন।')}</p>
    </div>
  );
}

export default function ParentApp({ child, students, lessons, notices, toast, pending, onMarked }) {
  const t = useT();
  const [tab, setTab] = useState('report');
  const [done, setDone] = useState(false);
  const [duties, setDuties] = useState(DUTIES.map(() => false));
  const wk = weakest(child.s).k;
  const act = ACTIVITIES[wk];

  const hear = (text, lang) => {
    stopSpeaking();
    if (!speak(text, lang)) toast(t('This device has no voice for this language. Turn on text-to-speech in your phone settings.', 'এই ডিভাইসে এই ভাষার ভয়েস নেই। ফোনের সেটিংসে টেক্সট-টু-স্পিচ চালু করুন।'));
  };
  const avg = (k) => Math.round(students.reduce((a, s) => a + s.s[k], 0) / students.length);

  return (
    <section>
      <h1>{t(`Welcome, ${child.en}'s parent`, `স্বাগতম, ${child.bn}-এর অভিভাবক`)}</h1>
      <p className="lead">{t(`Grade 3 · Bangla version · results from ${child.when[0]}`, `তৃতীয় শ্রেণি · বাংলা ভার্সন · ফল: ${child.when[1]}`)}</p>
      <Tabs active={tab} onChange={setTab} tabs={[
        ['report', t("Child's report", 'সন্তানের রিপোর্ট')],
        ['review', t(`Check recordings${pending.length ? ` (${pending.length})` : ''}`, `রেকর্ডিং যাচাই${pending.length ? ` (${pending.length})` : ''}`)],
        ['taught', t('Taught vs learned', 'পড়ানো বনাম শেখা')],
        ['duties', t('My duties & notices', 'আমার দায়িত্ব ও নোটিশ')],
      ]} />

      {tab === 'report' && (
        <div className="grid two">
          <div>
            <div className="card">
              <h2>{t(`How is ${child.en} doing?`, `${child.bn} কেমন করছে?`)}</h2>
              {SKILLS.map((k) => <SkillRow key={k.k} skill={k} score={child.s[k.k]} />)}
              <Legend />
            </div>
            <div className="card">
              <h2>{t('Weekly practice in each subject', 'প্রতিটি বিষয়ে সাপ্তাহিক অনুশীলন')}</h2>
              <SubjectProgress cls={3} progress={loadProgress(3, 'A', child)} faith={loadFaith(3, 'A', child)} />
            </div>
            <div className="card">
              <h2>{t('Mistakes we found', 'যে ভুলগুলো পাওয়া গেছে')}</h2>
              <ul className="mlist">
                {child.m.length ? child.m.map((m, i) => <li key={i}>{t(m[0], m[1])}</li>)
                  : <li>{t('No mistakes this week. Well done!', 'এই সপ্তাহে কোনো ভুল নেই। দারুণ!')}</li>}
              </ul>
            </div>
          </div>
          <div>
            <AudioSummary child={child} toast={toast} />
            <div className="card">
              <h2>{t("Today's 5-minute activity", 'আজকের ৫ মিনিটের কাজ')}</h2>
              <p style={{ margin: 0 }}>{t(act.en, act.bn)}</p>
              <div className="act">
                {act.items.map((it, i) => <button key={i} onClick={() => hear(it[1], act.lang)}>{it[0] || '🔊'}<small>{it[1]}</small></button>)}
              </div>
              <button className={`btn ${done ? 'done' : ''}`} onClick={() => setDone(true)}>
                {done ? t('Done today ✓ · teacher notified', 'আজকের কাজ শেষ ✓ · শিক্ষককে জানানো হয়েছে') : t('We did it ✓', 'আমরা করেছি ✓')}
              </button>
            </div>
            <div className="card lock">
              <h2>{t('🔒 Home practice pack · Tk 49 a month', '🔒 হোম অনুশীলন প্যাক · মাসে ৪৯ টাকা')}</h2>
              <p style={{ margin: 0 }}>{t('Optional. A new 10-minute activity every day, chosen for your child\'s weakest skill. The weekly report stays free for every parent.',
                'ঐচ্ছিক। প্রতিদিন সন্তানের দুর্বল দক্ষতা অনুযায়ী নতুন ১০ মিনিটের কাজ। সাপ্তাহিক রিপোর্ট সব অভিভাবকের জন্য বিনামূল্যে থাকবে।')}</p>
              <button className="btn alt" style={{ marginTop: 10 }} onClick={() => toast(t('Payment by bKash will open in the full version', 'পূর্ণ সংস্করণে বিকাশে পেমেন্ট খুলবে'))}>{t('Learn more', 'আরও জানুন')}</button>
            </div>
            <div className="card">
              <h2>{t('No smartphone at home?', 'বাসায় স্মার্টফোন নেই?')}</h2>
              <p style={{ margin: 0 }}>{t('The same weekly report also comes by SMS to any basic phone, in Bangla.', 'একই সাপ্তাহিক রিপোর্ট যেকোনো সাধারণ ফোনে বাংলায় এসএমএসেও আসে।')}</p>
              <div className="sms" style={{ marginTop: 10 }}><div className="smsfrom">ZLP · 16xxx</div><div className="smsbody">রাফি (৩য় শ্রেণি): বাংলা পড়া ভালো। ইংরেজি বলা দুর্বল। আজ ৫ মিনিট: ছবি দেখিয়ে cat, dog, fish বলতে বলুন।</div></div>
            </div>
          </div>
        </div>
      )}

      {tab === 'review' && (
        <>
          <p className="lead">{t(`${child.en} recorded these; they are not marked yet. Listen and mark each one yourself, then the report updates.`, `${child.bn} এগুলো রেকর্ড করেছে; এখনও যাচাই হয়নি। শুনে নিজে যাচাই করুন, তারপর রিপোর্ট হালনাগাদ হবে।`)}</p>
          <ReviewRecordings items={pending} onMarked={onMarked} />
        </>
      )}

      {tab === 'taught' && (<>
        <div className="card">
          <h2>{t('Lessons taught this week', 'এই সপ্তাহে পড়ানো পাঠ')}</h2>
          {[...lessons].reverse().map((l, i) => {
            const k = SKILLS.find((s) => s.k === l.skill);
            const cl = level(child.s[l.skill]);
            const a = avg(l.skill);
            const verdict = level(a) === 'r'
              ? t('⚠️ Most of the class is struggling with this. The school has been alerted to review how it is taught.', '⚠️ শ্রেণির বেশিরভাগই এতে পিছিয়ে। কীভাবে পড়ানো হচ্ছে তা দেখতে স্কুলকে জানানো হয়েছে।')
              : cl === 'g' ? t('✓ Taught and learned.', '✓ পড়ানো হয়েছে এবং শিখেছে।')
              : t(`The class is learning this; ${child.en} needs more practice at home.`, `শ্রেণি এটি শিখছে; ${child.bn}-এর বাড়িতে আরও অনুশীলন দরকার।`);
            return (
              <div className="lesson" key={i}>
                <div className="top"><b>{t(l.topic[0], l.topic[1])}</b><small>{l.date}</small></div>
                <div className="note" style={{ marginTop: 2 }}>
                  {t(k.en, k.bn)} · {t(`${child.en}: `, `${child.bn}: `)}
                  <span className={`pill ${cl}`}>{t(LEVEL[cl][0], LEVEL[cl][1])}</span> · {t(`class average ${a}%`, `শ্রেণির গড় ${a}%`)}
                </div>
                <div style={{ marginTop: 4 }}>{verdict}</div>
              </div>
            );
          })}
        </div>
      </>)}

      {tab === 'duties' && (<>
        <div className="card">
          <h2>{t('Notices from the teacher', 'শিক্ষকের নোটিশ')}</h2>
          {[...notices].reverse().map((n, i) => <div className="notice" key={i}>📢 {Array.isArray(n) ? t(n[0], n[1]) : n}</div>)}
        </div>
        <div className="card">
          <h2>{t('My duties as a parent', 'অভিভাবক হিসেবে আমার দায়িত্ব')}</h2>
          {DUTIES.map((d, i) => (
            <label className="check" key={i} style={{ fontWeight: 600, margin: 0 }}>
              <input type="checkbox" checked={duties[i]} onChange={() => setDuties((x) => x.map((v, j) => (j === i ? !v : v)))} />
              {t(d[0], d[1])}
            </label>
          ))}
          <p className="note">{t(`${duties.filter(Boolean).length} of ${DUTIES.length} done this week`, `${DUTIES.length}টির মধ্যে ${duties.filter(Boolean).length}টি এই সপ্তাহে সম্পন্ন`)}</p>
        </div>
        <div className="card">
          <h2>{t('Rules for the weekly check', 'সাপ্তাহিক যাচাইয়ের নিয়ম')}</h2>
          <ul className="mlist">
            <li>{t('Let your child answer alone. Do not tell them the answers, or the report will not show what they really know.', 'সন্তানকে একা উত্তর দিতে দিন। উত্তর বলে দেবেন না, নইলে রিপোর্টে আসল শেখা দেখা যাবে না।')}</li>
            <li>{t('Use a quiet place so the microphone can hear clearly.', 'শান্ত জায়গা বেছে নিন, যাতে মাইক্রোফোন স্পষ্ট শুনতে পায়।')}</li>
            <li>{t('One check per week is enough; it takes about 3 minutes.', 'সপ্তাহে একটি যাচাই যথেষ্ট; প্রায় ৩ মিনিট লাগে।')}</li>
            <li>{t('If a skill stays red for 3 weeks, meet the class teacher.', 'কোনো দক্ষতা টানা ৩ সপ্তাহ লাল থাকলে শ্রেণি শিক্ষকের সাথে দেখা করুন।')}</li>
          </ul>
        </div>
      </>)}
    </section>
  );
}
