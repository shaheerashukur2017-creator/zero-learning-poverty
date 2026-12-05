'use client';
import { useMemo, useState } from 'react';
import { useT } from '../lib/lang';
import { CLASSES, SECTIONS, CLASS_BN, rosterFor } from '../lib/roster';

const PICS = ['🐶', '🍎', '🚗', '⭐', '🐟', '🌸', '🐱', '🌳', '⚽', '🎈', '🦋', '🌙'];

export default function SignIn({ role, inst, students, toast, onBack, onEnter }) {
  const t = useT();
  const [cls, setCls] = useState(3);
  const [sec, setSec] = useState('A');
  const [name, setName] = useState(0);
  const [pics, setPics] = useState(['🐶', '⭐']);
  const [phone, setPhone] = useState('01712345678');
  const [codeSent, setCodeSent] = useState(false);
  const [code, setCode] = useState('1234');
  const [tid, setTid] = useState(role === 'head' ? 'H-0001' : 'T-3021');
  const [pw, setPw] = useState('demo123');

  const isLiveClass = cls === 3 && sec === 'A';
  const roster = useMemo(() => (isLiveClass ? students : rosterFor(cls, sec)), [cls, sec, isLiveClass, students]);

  const togglePic = (p) => setPics((cur) => (cur.includes(p) ? cur.filter((x) => x !== p) : [...cur, p].slice(-2)));
  const secBn = (s) => SECTIONS.find((x) => x.en === s).bn;

  const head = {
    student: ['🧒', t('Student sign in', 'শিক্ষার্থী সাইন ইন')],
    parent: ['👪', t('Parent sign in', 'অভিভাবক সাইন ইন')],
    teacher: ['👩‍🏫', t('Teacher sign in', 'শিক্ষক সাইন ইন')],
    head: ['🏫', t('Head teacher sign in', 'প্রধান শিক্ষক সাইন ইন')],
  }[role];

  const sendCode = () => {
    if (phone.replace(/\D/g, '').length < 11) { toast(t('Please enter an 11-digit mobile number', '১১ অঙ্কের মোবাইল নম্বর দিন')); return; }
    setCodeSent(true);
    toast(t('Code sent by SMS', 'এসএমএসে কোড পাঠানো হয়েছে'));
  };

  const enterStudent = () => {
    const student = roster[name];
    onEnter({ cls, sec, secBn: secBn(sec), idx: isLiveClass ? name : null, student: isLiveClass ? null : student });
  };

  return (
    <section>
      <button className="back" onClick={onBack}>← {t('Back', 'পেছনে')}</button>
      <div className="card narrow" id="loginbox">
        <div style={{ fontSize: '2.4rem', textAlign: 'center' }}>{head[0]}</div>
        <h2 style={{ textAlign: 'center' }}>{head[1]}</h2>
        <p className="hint" style={{ textAlign: 'center', marginTop: -4 }}>{t(inst.en, inst.bn)}</p>
        <div className="demo">{t('Demo: sample details are filled in. Press Sign in.', 'ডেমো: নমুনা তথ্য দেওয়া আছে। সাইন ইন চাপুন।')}</div>

        {role === 'student' && (
          <>
            <div className="grid two" style={{ gap: 10 }}>
              <div>
                <label>{t('Your class', 'তোমার শ্রেণি')}</label>
                <select id="lg-class" value={cls} onChange={(e) => { setCls(+e.target.value); setName(0); setPics(['🐶', '⭐']); }}>
                  {CLASSES.map((c) => <option key={c} value={c}>{t(`Class ${c}`, `${CLASS_BN[c]} শ্রেণি`)}</option>)}
                </select>
              </div>
              <div>
                <label>{t('Your section', 'তোমার শাখা')}</label>
                <select id="lg-sec" value={sec} onChange={(e) => { setSec(e.target.value); setName(0); setPics(['🐶', '⭐']); }}>
                  {SECTIONS.map((s) => <option key={s.en} value={s.en}>{t(`Section ${s.en}`, `শাখা ${s.bn}`)}</option>)}
                </select>
              </div>
            </div>
            <label>{t('Your name', 'তোমার নাম')}</label>
            <select id="lg-name" value={name} onChange={(e) => { setName(+e.target.value); setPics(['🐶', '⭐']); }}>
              {roster.map((s, i) => <option key={`${s.en}${i}`} value={i}>{t(s.en, s.bn)}</option>)}
            </select>
            <label>{t('Tap your 2 secret pictures', 'তোমার ২টি গোপন ছবিতে চাপ দাও')}</label>
            <div className="picgrid" id="pics">
              {PICS.map((p) => <button key={p} className={pics.includes(p) ? 'on' : ''} onClick={() => togglePic(p)}>{p}</button>)}
            </div>
            <p className="hint">{t('Forgot your pictures? Ask your class teacher.', 'ছবি ভুলে গেছ? শ্রেণি শিক্ষককে জিজ্ঞেস করো।')}</p>
            <button className="btn full" id="lg-go" disabled={pics.length !== 2} onClick={enterStudent}>{t('Sign in', 'সাইন ইন')}</button>
          </>
        )}

        {role === 'parent' && (
          <>
            <label>{t('Mobile number', 'মোবাইল নম্বর')}</label>
            <input type="tel" id="lg-phone" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="01XXXXXXXXX" />
            <button className="btn alt full" id="sendcode" onClick={sendCode}>{t('Send code', 'কোড পাঠান')}</button>
            {codeSent && (
              <>
                <label>{t('4-digit code', '৪ অঙ্কের কোড')}</label>
                <input type="tel" id="lg-code" maxLength={4} value={code} onChange={(e) => setCode(e.target.value)} placeholder="1234" />
                <p className="hint">{t('Enter the code we sent to your phone by SMS.', 'এসএমএসে পাঠানো কোডটি লিখুন।')}</p>
                <button className="btn full" id="parent-go" onClick={() => {
                  if (code.replace(/\D/g, '').length !== 4) { toast(t('Please enter 4 digits', '৪টি অঙ্ক দিন')); return; }
                  onEnter();
                }}>{t('Sign in', 'সাইন ইন')}</button>
              </>
            )}
          </>
        )}

        {(role === 'teacher' || role === 'head') && (
          <>
            <label>{t('Teacher ID', 'শিক্ষক আইডি')}</label>
            <input type="text" value={tid} onChange={(e) => setTid(e.target.value)} />
            <label>{t('Password', 'পাসওয়ার্ড')}</label>
            <input type="password" value={pw} onChange={(e) => setPw(e.target.value)} placeholder="••••••" />
            <button className="btn full" id="teacher-go" onClick={() => onEnter()}>{t('Sign in', 'সাইন ইন')}</button>
          </>
        )}
      </div>
    </section>
  );
}
