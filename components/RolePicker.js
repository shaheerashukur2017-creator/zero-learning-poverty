'use client';
import { useT } from '../lib/lang';

export default function RolePicker({ inst, onBack, onPick }) {
  const t = useT();
  const roles = [
    { r: 'student', ic: '🧒', name: t('Student', 'শিক্ষার্থী'), d: t('Practice and weekly checks', 'অনুশীলন ও সাপ্তাহিক যাচাই') },
    { r: 'parent', ic: '👪', name: t('Parent', 'অভিভাবক'), d: t("See your child's learning and your duties", 'সন্তানের শেখা ও আপনার দায়িত্ব দেখুন') },
    { r: 'teacher', ic: '👩‍🏫', name: t('Teacher', 'শিক্ষক'), d: t('See results and add class information', 'ফল দেখুন ও শ্রেণির তথ্য দিন') },
  ];
  return (
    <section>
      <button className="back" onClick={onBack}>← {t('Change school', 'স্কুল পরিবর্তন')}</button>
      <h1>{t(inst.en, inst.bn)}</h1>
      <p className="lead">{t('Who is signing in?', 'কে সাইন ইন করছেন?')}</p>
      <div className="grid three">
        {roles.map((x) => (
          <button key={x.r} className="rolecard" data-role={x.r} onClick={() => onPick(x.r)}>
            <div className="ic">{x.ic}</div><b>{x.name}</b><span className="d">{x.d}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
