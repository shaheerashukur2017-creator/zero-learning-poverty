'use client';
import { useT } from '../lib/lang';

export default function Header({ lang, setLang, inst, role, onSignOut }) {
  const t = useT();
  const roleName = { student: t('Student', 'শিক্ষার্থী'), parent: t('Parent', 'অভিভাবক'), teacher: t('Teacher', 'শিক্ষক'), head: t('Head teacher', 'প্রধান শিক্ষক') };
  return (
    <header>
      <div className="logo">
        Zero Learning Poverty
        <small>{role && inst ? `${t(inst.en, inst.bn)} · ${roleName[role]}` : t('Class 1 to 5', 'প্রথম থেকে পঞ্চম শ্রেণি')}</small>
      </div>
      <div className="hright">
        {role && <button id="signout" onClick={onSignOut}>{t('Sign out', 'সাইন আউট')}</button>}
        <div className="lang">
          <button className={lang === 'en' ? 'on' : ''} onClick={() => setLang('en')}>EN</button>
          <button className={lang === 'bn' ? 'on' : ''} onClick={() => setLang('bn')}>বাংলা</button>
        </div>
      </div>
    </header>
  );
}
