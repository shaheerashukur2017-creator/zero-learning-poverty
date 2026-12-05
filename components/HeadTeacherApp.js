'use client';
import { useMemo, useState } from 'react';
import { useT } from '../lib/lang';
import { Tabs } from './ui';
import { CLASS_BN } from '../lib/roster';
import { schoolProficiency, MIN } from '../lib/sdg';

const band = (p) => (p >= 75 ? 'var(--green)' : p >= 50 ? 'var(--yellow)' : 'var(--red)');
const bnDigits = (x) => String(x).replace(/\d/g, (d) => '০১২৩৪৫৬৭৮৯'[d]);

export default function HeadTeacherApp({ inst, students, toast }) {
  const t = useT();
  const [tab, setTab] = useState('sdg');
  const rows = useMemo(() => schoolProficiency(students), [students]);
  const g3 = rows.find((r) => r.cls === 3);
  const g5 = rows.find((r) => r.cls === 5);
  const total = rows.reduce((a, r) => a + r.n, 0);
  const isGov = /gov/i.test(inst.en);
  const num = (x) => t(String(x), bnDigits(x));

  return (
    <section>
      <h1>{t('Head teacher dashboard', 'প্রধান শিক্ষকের ড্যাশবোর্ড')}</h1>
      <p className="lead">{t(`${inst.en} · Class 1 to 5 · ${total} students · sample data`, `${inst.bn || inst.en} · প্রথম থেকে পঞ্চম শ্রেণি · ${bnDigits(total)} জন শিক্ষার্থী · নমুনা তথ্য`)}</p>
      <Tabs active={tab} onChange={setTab} tabs={[
        ['sdg', t('SDG 4.1.1 progress', 'এসডিজি ৪.১.১ অগ্রগতি')],
        ['classes', t('All classes', 'সব শ্রেণি')],
        ['parents', t('Parents & SMS', 'অভিভাবক ও এসএমএস')],
        ['plan', t('Plan & price', 'প্ল্যান ও মূল্য')],
      ]} />

      {tab === 'sdg' && (<>
        <div className="card sdgexplain">
          <h2>{t('What is SDG indicator 4.1.1?', 'এসডিজি সূচক ৪.১.১ কী?')}</h2>
          <p style={{ margin: 0 }}>{t(
            'It is the share of children who reach at least a minimum level in reading and in maths. The UN measures it twice: (a) in Grade 2 or 3, and (b) at the end of primary school, which is Grade 5 in Bangladesh. Bangladesh reports this number to the UN, and this dashboard counts it for your own school every week instead of waiting for a national test.',
            'এটি হলো কত শতাংশ শিশু পড়া ও গণিতে অন্তত ন্যূনতম স্তরে পৌঁছেছে। জাতিসংঘ এটি দুইবার মাপে: (ক) দ্বিতীয় বা তৃতীয় শ্রেণিতে, এবং (খ) প্রাথমিকের শেষে, অর্থাৎ বাংলাদেশে পঞ্চম শ্রেণিতে। এই ড্যাশবোর্ড জাতীয় পরীক্ষার অপেক্ষা না করে প্রতি সপ্তাহে আপনার স্কুলের জন্য এই হার গণনা করে।')}</p>
          <p className="note">{t(
            `How we count one child: Reading = Bangla reading and Bangla understanding both ${MIN}% or more in the weekly check. Maths = average weekly maths practice ${MIN}% or more.`,
            `একজন শিশুকে যেভাবে গণনা করি: পড়া = সাপ্তাহিক যাচাইয়ে বাংলা পড়া ও বাংলা বোঝা দুটিই ${bnDigits(MIN)}% বা বেশি। গণিত = সাপ্তাহিক গণিত অনুশীলনের গড় ${bnDigits(MIN)}% বা বেশি।`)}</p>
        </div>

        <div className="kpis four">
          <div className="kpi"><b>{num(g3.read)}%</b><small>{t('Grade 3 · reading', 'তৃতীয় শ্রেণি · পড়া')}<br />4.1.1(a)</small></div>
          <div className="kpi"><b>{num(g3.math)}%</b><small>{t('Grade 3 · maths', 'তৃতীয় শ্রেণি · গণিত')}<br />4.1.1(a)</small></div>
          <div className="kpi"><b>{num(g5.read)}%</b><small>{t('Grade 5 · reading', 'পঞ্চম শ্রেণি · পড়া')}<br />4.1.1(b)</small></div>
          <div className="kpi"><b>{num(g5.math)}%</b><small>{t('Grade 5 · maths', 'পঞ্চম শ্রেণি · গণিত')}<br />4.1.1(b)</small></div>
        </div>

        <div className="alert">
          <b>{t('What this means: ', 'এর অর্থ: ')}</b>
          {t(`${100 - g3.read} out of every 100 children in Grade 3 cannot yet read and understand a simple Bangla text at the minimum level. These children are named in each class teacher's red list, so they can get help this week.`,
             `তৃতীয় শ্রেণির প্রতি ১০০ জনে ${bnDigits(100 - g3.read)} জন এখনো ন্যূনতম স্তরে সহজ বাংলা লেখা পড়ে বুঝতে পারে না। প্রতিটি শ্রেণি শিক্ষকের লাল তালিকায় তাদের নাম আছে, যাতে এই সপ্তাহেই সাহায্য পায়।`)}
        </div>
      </>)}

      {tab === 'classes' && (
        <div className="card">
          <h2>{t('Children at minimum level, by class', 'শ্রেণি অনুযায়ী ন্যূনতম স্তরে থাকা শিশু')}</h2>
          <div className="legend" style={{ marginBottom: 10 }}>
            <span style={{ '--c': 'var(--teal)' }}>{t('Reading', 'পড়া')}</span><span style={{ '--c': 'var(--amber)' }}>{t('Maths', 'গণিত')}</span>
          </div>
          <div className="bars">
            {rows.map((r) => (
              <div key={r.cls} style={{ display: 'contents' }}>
                <div className="brow"><span>{t(`Class ${r.cls}`, `${CLASS_BN[r.cls]}`)}</span><div className="track"><i style={{ width: `${r.read}%`, background: 'var(--teal)' }} /></div><span>{num(r.read)}%</span></div>
                <div className="brow"><span /><div className="track"><i style={{ width: `${r.math}%`, background: 'var(--amber)' }} /></div><span>{num(r.math)}%</span></div>
              </div>
            ))}
          </div>
          <table className="tbl">
            <thead><tr><th>{t('Class', 'শ্রেণি')}</th><th>{t('Students', 'শিক্ষার্থী')}</th><th>{t('Reading', 'পড়া')}</th><th>{t('Maths', 'গণিত')}</th></tr></thead>
            <tbody>{rows.map((r) => (
              <tr key={r.cls}><td>{t(`Class ${r.cls}`, CLASS_BN[r.cls])}</td><td>{num(r.n)}</td>
                <td><span className="dotc" style={{ background: band(r.read) }} />{num(r.read)}%</td>
                <td><span className="dotc" style={{ background: band(r.math) }} />{num(r.math)}%</td></tr>
            ))}</tbody>
          </table>
          <button className="btn alt" style={{ marginTop: 12 }} onClick={() => toast(t('Report for the Upazila Education Office prepared', 'উপজেলা শিক্ষা অফিসের জন্য রিপোর্ট তৈরি হয়েছে'))}>
            {t('Prepare report for Upazila Education Office', 'উপজেলা শিক্ষা অফিসের জন্য রিপোর্ট তৈরি করুন')}
          </button>
        </div>
      )}

      {tab === 'parents' && (
        <div className="grid two">
          <div className="card">
            <h2>{t('Reaching every family', 'প্রতিটি পরিবারে পৌঁছানো')}</h2>
            <div className="kpis" style={{ gridTemplateColumns: '1fr 1fr' }}>
              <div className="kpi"><b>{num(71)}%</b><small>{t('opened the app report', 'অ্যাপে রিপোর্ট দেখেছেন')}</small></div>
              <div className="kpi"><b>{num(26)}%</b><small>{t('got the SMS report (no smartphone)', 'এসএমএসে রিপোর্ট পেয়েছেন (স্মার্টফোন নেই)')}</small></div>
            </div>
            <p className="note">{t('Families with a smartphone use the app. Families with a basic phone get the same weekly report by SMS. Sample numbers.',
              'স্মার্টফোন থাকলে অ্যাপ, সাধারণ ফোন থাকলে একই সাপ্তাহিক রিপোর্ট এসএমএসে। নমুনা সংখ্যা।')}</p>
          </div>
          <div className="card">
            <h2>{t('SMS a basic phone receives', 'সাধারণ ফোনে যে এসএমএস যায়')}</h2>
            <div className="sms">
              <div className="smsfrom">ZLP · 16xxx</div>
              <div className="smsbody">রাফি (৩য় শ্রেণি): বাংলা পড়া ভালো। ইংরেজি বলা দুর্বল। আজ ৫ মিনিট: ছবি দেখিয়ে cat, dog, fish বলতে বলুন। যাচাই বৃহস্পতিবারের আগে।</div>
            </div>
            <p className="note">{t('A Bangla SMS holds 70 letters, so this is 2 SMS: about Tk 1 per family per week.', 'বাংলা এসএমএসে ৭০ অক্ষর ধরে, তাই এটি ২টি এসএমএস: প্রতি পরিবারে সপ্তাহে প্রায় ১ টাকা।')}</p>
          </div>
        </div>
      )}

      {tab === 'plan' && (
        <div className="grid two">
          <div className="card">
            <h2>{t('Your school plan', 'আপনার স্কুলের প্ল্যান')}</h2>
            {isGov ? (<>
              <p><b>{t('Government school: free pilot', 'সরকারি বিদ্যালয়: বিনামূল্যে পাইলট')}</b></p>
              <p style={{ margin: 0 }}>{t('Free for the first term. After that, the school is covered by a district licence at Tk 15 per student per month, paid through the Directorate of Primary Education or a donor, not by the school.',
                'প্রথম টার্ম বিনামূল্যে। এরপর জেলা লাইসেন্সে প্রতি শিক্ষার্থী মাসে ১৫ টাকা, যা প্রাথমিক শিক্ষা অধিদপ্তর বা দাতা সংস্থা দেয়, স্কুল নয়।')}</p>
            </>) : (<>
              <p><b>{t(`Tk 30 per student per month · ${total} students = Tk ${(30 * total).toLocaleString('en-IN')} a month`, `প্রতি শিক্ষার্থী মাসে ৩০ টাকা · ${bnDigits(total)} জন = মাসে ${bnDigits(30 * total)} টাকা`)}</b></p>
              <p style={{ margin: 0 }}>{t('Includes weekly checks for every child, teacher and head teacher dashboards, and app and SMS reports for every parent.',
                'প্রতিটি শিশুর সাপ্তাহিক যাচাই, শিক্ষক ও প্রধান শিক্ষকের ড্যাশবোর্ড এবং প্রতিটি অভিভাবকের জন্য অ্যাপ ও এসএমএস রিপোর্ট অন্তর্ভুক্ত।')}</p>
            </>)}
          </div>
          <div className="card">
            <h2>{t('Who pays what', 'কে কত দেয়')}</h2>
            <table className="tbl">
              <tbody>
                <tr><td>{t('Private schools and kindergartens', 'বেসরকারি স্কুল ও কিন্ডারগার্টেন')}</td><td>{t('Tk 30 / student / month', '৩০ টাকা / শিক্ষার্থী / মাস')}</td></tr>
                <tr><td>{t('Government primary schools', 'সরকারি প্রাথমিক বিদ্যালয়')}</td><td>{t('Free pilot, then Tk 15 district licence', 'বিনামূল্যে পাইলট, পরে ১৫ টাকা জেলা লাইসেন্স')}</td></tr>
                <tr><td>{t('NGO and madrasa schools', 'এনজিও ও মাদ্রাসা')}</td><td>{t('Partner licence', 'অংশীদার লাইসেন্স')}</td></tr>
                <tr><td>{t('Parents', 'অভিভাবক')}</td><td>{t('Free; optional Tk 49 home pack', 'বিনামূল্যে; ঐচ্ছিক ৪৯ টাকার হোম প্যাক')}</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      )}
    </section>
  );
}
