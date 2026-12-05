'use client';
import { useState } from 'react';
import { useT } from '../lib/lang';

const PICS = ['🐶', '🍎', '🚗', '⭐', '🐟', '🌸'];

export default function SignIn({ role, inst, students, toast, onBack, onEnter }) {
  const t = useT();
  const [name, setName] = useState(0);
  const [pics, setPics] = useState([]);
  const [phone, setPhone] = useState('');
  const [codeSent, setCodeSent] = useState(false);
  const [code, setCode] = useState('');
  const [tid, setTid] = useState('T-3021');
  const [pw, setPw] = useState('');

  const togglePic = (p) => setPics((cur) => (cur.includes(p) ? cur.filter((x) => x !== p) : [...cur, p].slice(-2)));

  const head = {
    student: ['🧒', t('Student sign in', 'শিক্ষার্থী সাইন ইন')],
    parent: ['👪', t('Parent sign in', 'অভিভাবক সাইন ইন')],
    teacher: ['👩‍🏫', t('Teacher sign in', 'শিক্ষক সাইন ইন')],
  }[role];

  const sendCode = () => {
    if (phone.replace(/\D/g, '').length < 11) { toast(t('Please enter an 11-digit mobile number', '১১ অঙ্কের মোবাইল নম্বর দিন')); return; }
    setCodeSent(true);
    toast(t('Code sent by SMS', 'এসএমএসে কোড পাঠানো হয়েছে'));
  };

  return (
    <section>
      <button className="back" onClick={onBack}>← {t('Back', 'পেছনে')}</button>
      <div className="card narrow" id="loginbox">
        <div style={{ fontSize: '2.4rem', textAlign: 'center' }}>{head[0]}</div>
        <h2 style={{ textAlign: 'center' }}>{head[1]}</h2>
        <p className="hint" style={{ textAlign: 'center', marginTop: -4 }}>{t(inst.en, inst.bn)}</p>

        {role === 'student' && (
          <>
            <label>{t('Your class', 'তোমার শ্রেণি')}</label>
            <select><option>{t('Class 3 · Section A', 'তৃতীয় শ্রেণি · শাখা ক')}</option></select>
            <label>{t('Your name', 'তোমার নাম')}</label>
            <select id="lg-name" value={name} onChange={(e) => setName(+e.target.value)}>
              {students.map((s, i) => <option key={s.en} value={i}>{t(s.en, s.bn)}</option>)}
            </select>
            <label>{t('Tap your 2 secret pictures', 'তোমার ২টি গোপন ছবিতে চাপ দাও')}</label>
            <div className="picgrid" id="pics">
              {PICS.map((p) => <button key={p} className={pics.includes(p) ? 'on' : ''} onClick={() => togglePic(p)}>{p}</button>)}
            </div>
            <p className="hint">{t('Young children use pictures instead of a password.', 'ছোটরা পাসওয়ার্ডের বদলে ছবি ব্যবহার করে।')}</p>
            <button className="btn full" id="lg-go" disabled={pics.length !== 2} onClick={() => onEnter(name)}>{t('Sign in', 'সাইন ইন')}</button>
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

        {role === 'teacher' && (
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
