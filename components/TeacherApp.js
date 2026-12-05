'use client';
import { useState } from 'react';
import { useT } from '../lib/lang';
import { SKILLS, GRADE_BARS, level, weakest } from '../lib/data';
import { Tabs, LevelPill } from './ui';
import { CLASS_SUBJECTS, SUBJECT_INFO, weekTopics, bnNum } from '../lib/curriculum';
import { loadProgress, summarise, checkOf, pct } from '../lib/progress';
import ReviewRecordings from './ReviewRecordings';

const COLOR = { g: 'green', y: 'yellow', r: 'red' };

export default function TeacherApp({ students, toast, pending, onMarked, onAddLesson, onAddNotice }) {
  const t = useT();
  const [tab, setTab] = useState('results');
  const [filter, setFilter] = useState('all');
  const [sel, setSel] = useState(null);
  const [skill, setSkill] = useState('bnRead');
  const [topic, setTopic] = useState('');
  const [date, setDate] = useState('2026-12-05');
  const [notice, setNotice] = useState('');
  const [csvMsg, setCsvMsg] = useState('');

  const vLabel = (v) => (v === 'bn' ? t('Bangla', 'বাংলা') : t('English', 'ইংরেজি'));
  const list = students.map((s, i) => ({ ...s, i })).filter((s) => filter === 'all' || s.v === filter);

  let alertSkill = null; let alertCount = 0;
  SKILLS.forEach((k) => { const c = students.filter((s) => level(s.s[k.k]) === 'r').length; if (c > alertCount) { alertCount = c; alertSkill = k; } });
  const avgV = (v, k) => { const g = students.filter((s) => s.v === v); return Math.round(g.reduce((a, s) => a + s.s[k], 0) / g.length); };

  const addLesson = () => {
    if (!topic.trim()) { toast(t('Please write what you taught', 'কী পড়িয়েছেন লিখুন')); return; }
    const d = date ? new Date(`${date}T00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) : '';
    onAddLesson({ skill, topic: [topic.trim(), topic.trim()], date: d });
    setTopic('');
    toast(t("Lesson saved. Parents can now see it next to their child's result.", 'পাঠ সংরক্ষিত। অভিভাবকরা এখন সন্তানের ফলের পাশে এটি দেখতে পাবেন।'));
  };
  const addNotice = () => {
    if (!notice.trim()) { toast(t('Please write a notice', 'নোটিশ লিখুন')); return; }
    onAddNotice(notice.trim()); setNotice('');
    toast(t('Notice sent to parents', 'নোটিশ অভিভাবকদের পাঠানো হয়েছে'));
  };
  const readCsv = (e) => {
    const f = e.target.files[0]; if (!f) return;
    const r = new FileReader();
    r.onload = () => {
      const rows = String(r.result).split(/\r?\n/).filter((x) => x.trim());
      const n = Math.max(0, rows.length - (/name/i.test(rows[0] || '') ? 1 : 0));
      setCsvMsg(t(`✓ Found ${n} students in "${f.name}".`, `✓ "${f.name}" ফাইলে ${n} জন শিক্ষার্থী পাওয়া গেছে।`));
    };
    r.readAsText(f);
  };

  const st = sel !== null ? students[sel] : null;

  return (
    <section>
      <h1>{t('Class 3 · Section A', 'তৃতীয় শ্রেণি · শাখা ক')}</h1>
      <p className="lead">{t('Ms. Farhana Akter · class teacher · tap a student for details', 'মিস ফারহানা আক্তার · শ্রেণি শিক্ষক · বিস্তারিত দেখতে শিক্ষার্থীর নামে চাপুন')}</p>
      <Tabs active={tab} onChange={setTab} tabs={[
        ['results', t('Class results', 'শ্রেণির ফল')],
        ['review', t(`Review recordings${pending.length ? ` (${pending.length})` : ''}`, `রেকর্ডিং যাচাই${pending.length ? ` (${pending.length})` : ''}`)],
        ['subjects', t('By subject', 'বিষয়ভিত্তিক')],
        ['add', t('Add information', 'তথ্য যুক্ত করুন')],
        ['school', t('Whole school', 'পুরো স্কুল')],
      ]} />

      {tab === 'results' && (<>
        <div className="alert">
          {alertSkill
            ? <><b>{t('Needs attention:', 'নজর দরকার:')}</b> {t(`${alertCount} students need help with ${alertSkill.en}. Suggested: a 10-minute small group tomorrow.`, `${alertCount} জন শিক্ষার্থীর ${alertSkill.bn} বিষয়ে সাহায্য দরকার। পরামর্শ: আগামীকাল ১০ মিনিটের ছোট দল।`)}</>
            : <><b>{t('All clear:', 'সব ঠিক আছে:')}</b> {t('no student needs urgent help this week.', 'এই সপ্তাহে কারও জরুরি সাহায্য দরকার নেই।')}</>}
        </div>
        <div className="toolbar">
          <div className="seg" style={{ margin: 0 }}>
            {[['all', t('All', 'সবাই')], ['bn', t('Bangla version', 'বাংলা ভার্সন')], ['en', t('English version', 'ইংরেজি ভার্সন')]].map(([f, l]) => (
              <button key={f} className={filter === f ? 'on' : ''} onClick={() => setFilter(f)}>{l}</button>
            ))}
          </div>
          <button className="btn small" onClick={() => toast(t("This week's check sent to all 20 students", 'এই সপ্তাহের যাচাই ২০ জন শিক্ষার্থীর সবার কাছে পাঠানো হয়েছে'))}>
            {t("Assign this week's check", 'এই সপ্তাহের যাচাই পাঠান')}
          </button>
        </div>
        <div className="card" style={{ overflowX: 'auto' }}>
          <table>
            <thead><tr>
              <th>{t('Student', 'শিক্ষার্থী')}</th>
              {SKILLS.map((k) => <th key={k.k}>{t(k.en, k.bn)}</th>)}
              <th>{t('Version', 'ভার্সন')}</th>
            </tr></thead>
            <tbody id="t-body">
              {list.map((s) => (
                <tr key={s.i} className={sel === s.i ? 'sel' : ''} onClick={() => setSel(s.i)}>
                  <td>{t(s.en, s.bn)}</td>
                  {SKILLS.map((k) => <td key={k.k}><span className={`dot ${level(s.s[k.k])}`} title={`${s.s[k.k]}%`} /></td>)}
                  <td>{vLabel(s.v)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {st && (
          <div className="card detail on">
            <h2>{t(st.en, st.bn)} · {vLabel(st.v)} {t('version', 'ভার্সন')}</h2>
            <p className="note" style={{ marginTop: 0 }}>{t(`Checked on ${st.when[0]}`, `যাচাইয়ের তারিখ: ${st.when[1]}`)}</p>
            <div className="scores">
              {SKILLS.map((k) => <div key={k.k}><b style={{ color: `var(--${COLOR[level(st.s[k.k])]})` }}>{st.s[k.k]}%</b>{t(k.en, k.bn)}</div>)}
            </div>
            <p style={{ margin: '10px 0 4px', fontWeight: 800 }}>{t('Mistakes found', 'যে ভুল পাওয়া গেছে')}</p>
            <ul className="mlist">{st.m.length ? st.m.map((x, i) => <li key={i}>{t(x[0], x[1])}</li>) : <li>{t('None', 'নেই')}</li>}</ul>
            <p style={{ margin: '10px 0 0' }}><b>{t('Suggested next step:', 'পরবর্তী পদক্ষেপ:')}</b>{' '}
              {t(`practise ${weakest(st.s).en} for 10 minutes; a matching home activity has been sent to the parent.`, `${weakest(st.s).bn} ১০ মিনিট অনুশীলন; অভিভাবকের কাছে মিলিয়ে বাড়ির কাজ পাঠানো হয়েছে।`)}</p>
          </div>
        )}
        <div className="tip"><b>{t('By curriculum version:', 'ভার্সন অনুযায়ী:')}</b>{' '}
          {t(`English speaking: Bangla version ${avgV('bn', 'enSpeak')}% vs English version ${avgV('en', 'enSpeak')}%. Bangla reading: Bangla version ${avgV('bn', 'bnRead')}% vs English version ${avgV('en', 'bnRead')}%.`,
             `ইংরেজি বলা: বাংলা ভার্সন ${avgV('bn', 'enSpeak')}% বনাম ইংরেজি ভার্সন ${avgV('en', 'enSpeak')}%। বাংলা পড়া: বাংলা ভার্সন ${avgV('bn', 'bnRead')}% বনাম ইংরেজি ভার্সন ${avgV('en', 'bnRead')}%।`)}</div>
      </>)}

      {tab === 'review' && (
        <>
          <p className="lead">{t('The child never marks their own reading or speaking. Listen to each recording and mark it yourself.', 'শিশু নিজের পড়া বা বলা নিজে যাচাই করে না। প্রতিটি রেকর্ডিং শুনে নিজে যাচাই করুন।')}</p>
          <ReviewRecordings items={pending} onMarked={onMarked} />
        </>
      )}

      {tab === 'subjects' && (() => {
        const all = students.map((s) => loadProgress(3, 'A', s));
        return (
          <div className="card" style={{ overflowX: 'auto' }} id="subject-table">
            <h2>{t('Weekly practice by subject', 'বিষয়ভিত্তিক সাপ্তাহিক অনুশীলন')}</h2>
            <table>
              <thead><tr>
                <th>{t('Subject', 'বিষয়')}</th>
                <th>{t("This week's topic", 'এই সপ্তাহের বিষয়')}</th>
                <th>{t('Finished this week', 'এই সপ্তাহ শেষ করেছে')}</th>
                <th>{t('Class average', 'শ্রেণির গড়')}</th>
                <th>{t('Weekly check average', 'সাপ্তাহিক যাচাইয়ের গড়')}</th>
                <th>{t('Need help', 'সাহায্য দরকার')}</th>
              </tr></thead>
              <tbody>
                {CLASS_SUBJECTS[3].map(([sub]) => {
                  const sums = all.map((p) => summarise(p[sub]));
                  const wk = Math.min(Math.min(...sums.map((x) => x.done)), 3);
                  const finished = sums.filter((x) => x.done > wk || x.done === 4).length;
                  const scored = sums.filter((x) => x.avg !== null);
                  const avg = scored.length ? Math.round(scored.reduce((a, x) => a + x.avg, 0) / scored.length) : 0;
                  const help = scored.filter((x) => x.avg < 60).length;
                  const tp = weekTopics(sub, 3)[wk];
                  const checks = all.map((p) => checkOf(p, sub)).filter(Boolean);
                  const chkAvg = checks.length ? Math.round(checks.reduce((a, c) => a + pct(c), 0) / checks.length) : null;
                  return (
                    <tr key={sub}>
                      <td>{SUBJECT_INFO[sub].ic} {t(SUBJECT_INFO[sub].name[0], SUBJECT_INFO[sub].name[1])}</td>
                      <td>{t(`Week ${wk + 1}: ${tp[0]}`, `সপ্তাহ ${bnNum(wk + 1)}: ${tp[1]}`)}</td>
                      <td>{t(`${finished} of ${students.length}`, `${bnNum(students.length)} জনের ${bnNum(finished)} জন`)}</td>
                      <td><LevelPill score={avg} /> <span className="sc">{avg}%</span></td>
                      <td>{chkAvg === null ? '–' : <><LevelPill score={chkAvg} /> <span className="sc">{t(`${chkAvg}% · ${checks.length} took it`, `${bnNum(chkAvg)}% · ${bnNum(checks.length)} জন দিয়েছে`)}</span></>}</td>
                      <td>{t(`${help} students`, `${bnNum(help)} জন`)}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        );
      })()}

      {tab === 'add' && (
        <div className="grid two">
          <div className="card">
            <h2>{t('Log a lesson you taught', 'পড়ানো পাঠ লিখুন')}</h2>
            <p className="note" style={{ marginTop: 0 }}>{t("Parents see each lesson next to their child's result for that skill.", 'অভিভাবকরা প্রতিটি পাঠ সেই দক্ষতায় সন্তানের ফলের পাশে দেখেন।')}</p>
            <label>{t('Skill', 'দক্ষতা')}</label>
            <select id="l-skill" value={skill} onChange={(e) => setSkill(e.target.value)}>
              {SKILLS.map((k) => <option key={k.k} value={k.k}>{t(k.en, k.bn)}</option>)}
            </select>
            <label>{t('What did you teach?', 'কী পড়িয়েছেন?')}</label>
            <input type="text" id="l-topic" value={topic} onChange={(e) => setTopic(e.target.value)} placeholder="e.g. Reading words that end in -s" />
            <label>{t('Date', 'তারিখ')}</label>
            <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
            <button className="btn full" id="save-lesson" onClick={addLesson}>{t('Save and share with parents', 'সংরক্ষণ করে অভিভাবকদের জানান')}</button>
          </div>
          <div>
            <div className="card">
              <h2>{t('Notice to parents', 'অভিভাবকদের নোটিশ')}</h2>
              <textarea id="n-text" rows={3} value={notice} onChange={(e) => setNotice(e.target.value)} placeholder="e.g. Please do the weekly check before Thursday." />
              <button className="btn full" id="send-notice" onClick={addNotice}>{t('Send notice', 'নোটিশ পাঠান')}</button>
            </div>
            <div className="card">
              <h2>{t('Class list', 'শ্রেণির তালিকা')}</h2>
              <p className="note" style={{ marginTop: 0 }}>{t('Upload a CSV file with one student per row (name, roll, version).', 'প্রতি সারিতে একজন শিক্ষার্থী (নাম, রোল, ভার্সন) দিয়ে CSV ফাইল দিন।')}</p>
              <input type="file" accept=".csv,text/csv" onChange={readCsv} />
              <p className="note">{csvMsg}</p>
            </div>
          </div>
        </div>
      )}

      {tab === 'school' && (<>
        <p className="lead">{t('Share of students at class level, by grade', 'শ্রেণি অনুযায়ী পর্যায়ে থাকা শিক্ষার্থীর হার')}</p>
        <div className="kpis">
          <div className="kpi"><b>62%</b><small>{t('Bangla at class level', 'বাংলা শ্রেণি অনুযায়ী')}</small></div>
          <div className="kpi"><b>41%</b><small>{t('English at class level', 'ইংরেজি শ্রেণি অনুযায়ী')}</small></div>
          <div className="kpi"><b>86%</b><small>{t('Parents who opened the report', 'রিপোর্ট দেখেছেন যে অভিভাবক')}</small></div>
        </div>
        <div className="alert" style={{ background: '#f3faf9', borderColor: '#bfe0dc' }}>
          <b style={{ color: 'var(--teal-d)' }}>SDG 4.1.1: </b>
          {t(`${Math.round(100 * students.filter((x) => x.s.bnRead >= 60 && x.s.bnUnd >= 60).length / students.length)}% of your class reads Bangla at the minimum level (reading and understanding both 60% or more). The head teacher sees this for the whole school.`,
             `আপনার শ্রেণির ${Math.round(100 * students.filter((x) => x.s.bnRead >= 60 && x.s.bnUnd >= 60).length / students.length)}% শিশু ন্যূনতম স্তরে বাংলা পড়ে (পড়া ও বোঝা দুটিই ৬০% বা বেশি)। প্রধান শিক্ষক পুরো স্কুলের জন্য এটি দেখেন।`)}
        </div>
        <div className="card">
          <div className="legend" style={{ marginBottom: 10 }}>
            <span style={{ '--c': 'var(--teal)' }}>Bangla / বাংলা</span><span style={{ '--c': 'var(--amber)' }}>English / ইংরেজি</span>
          </div>
          <div className="bars">
            {GRADE_BARS.map((g) => (
              <div key={g.g[0]} style={{ display: 'contents' }}>
                <div className="brow"><span>{t(g.g[0], g.g[1])}</span><div className="track"><i style={{ width: `${g.bn}%`, background: 'var(--teal)' }} /></div><span>{g.bn}%</span></div>
                <div className="brow"><span /><div className="track"><i style={{ width: `${g.en}%`, background: 'var(--amber)' }} /></div><span>{g.en}%</span></div>
              </div>
            ))}
          </div>
        </div>
      </>)}
    </section>
  );
}
