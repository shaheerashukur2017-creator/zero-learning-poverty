'use client';
import { useEffect, useRef, useState } from 'react';
import { LangContext } from '../lib/lang';
import { initialStudents, initialLessons, initialNotices } from '../lib/data';
import { warmUpVoices, stopSpeaking } from '../lib/speech';
import Header from '../components/Header';
import InstitutionPicker from '../components/InstitutionPicker';
import RolePicker from '../components/RolePicker';
import SignIn from '../components/SignIn';
import StudentApp from '../components/StudentApp';
import ParentApp from '../components/ParentApp';
import TeacherApp from '../components/TeacherApp';

export default function Home() {
  const [lang, setLang] = useState('en');
  const [view, setView] = useState('institution'); // institution → role → signin → student | parent | teacher
  const [inst, setInst] = useState(null);
  const [role, setRole] = useState(null);
  const [studentIdx, setStudentIdx] = useState(0);
  const [students, setStudents] = useState(initialStudents);
  const [lessons, setLessons] = useState(initialLessons);
  const [notices, setNotices] = useState(initialNotices);
  const [toastMsg, setToastMsg] = useState(null);
  const toastTimer = useRef(null);

  useEffect(() => { warmUpVoices(); }, []);
  useEffect(() => {
    document.documentElement.lang = lang;
    document.body.classList.toggle('bn', lang === 'bn');
  }, [lang]);

  const toast = (msg) => {
    setToastMsg(msg);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToastMsg(null), 3000);
  };

  const go = (v) => { stopSpeaking(); setView(v); window.scrollTo({ top: 0 }); };

  const signOut = () => { setRole(null); setInst(null); go('institution'); };

  const updateStudent = (idx, patch) =>
    setStudents((list) => list.map((s, i) => (i === idx ? { ...s, ...patch, s: { ...s.s, ...(patch.s || {}) } } : s)));

  const signedIn = ['student', 'parent', 'teacher'].includes(view);

  return (
    <LangContext.Provider value={lang}>
      <Header lang={lang} setLang={setLang} inst={inst} role={signedIn ? role : null} onSignOut={signOut} />
      <main>
        {view === 'institution' && (
          <InstitutionPicker onPick={(i) => { setInst(i); go('role'); }} />
        )}
        {view === 'role' && (
          <RolePicker inst={inst} onBack={() => go('institution')} onPick={(r) => { setRole(r); go('signin'); }} />
        )}
        {view === 'signin' && (
          <SignIn
            role={role}
            inst={inst}
            students={students}
            toast={toast}
            onBack={() => go('role')}
            onEnter={(idx) => { if (role === 'student') setStudentIdx(idx); go(role); }}
          />
        )}
        {view === 'student' && (
          <StudentApp student={students[studentIdx]} toast={toast} onFinish={(patch) => updateStudent(studentIdx, patch)} />
        )}
        {view === 'parent' && (
          <ParentApp child={students[0]} students={students} lessons={lessons} notices={notices} toast={toast} />
        )}
        {view === 'teacher' && (
          <TeacherApp
            students={students}
            toast={toast}
            onAddLesson={(l) => setLessons((ls) => [...ls, l])}
            onAddNotice={(n) => setNotices((ns) => [...ns, n])}
          />
        )}
      </main>
      <div id="toast" className={toastMsg ? 'on' : ''}>{toastMsg}</div>
    </LangContext.Provider>
  );
}
