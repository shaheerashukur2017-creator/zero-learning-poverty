'use client';
import { useT } from '../lib/lang';
import { LEVEL, level } from '../lib/data';

export function Tabs({ tabs, active, onChange }) {
  return (
    <div className="tabs">
      {tabs.map(([id, label]) => (
        <button key={id} data-tab={id} className={active === id ? 'on' : ''} onClick={() => onChange(id)}>{label}</button>
      ))}
    </div>
  );
}

export function LevelPill({ score }) {
  const t = useT();
  const l = level(score);
  return <span className={`pill ${l}`}>{t(LEVEL[l][0], LEVEL[l][1])}</span>;
}

export function SkillRow({ skill, score, showScore, right }) {
  const t = useT();
  return (
    <div className="skill">
      <div>
        <span className="big">{skill.ic}</span>
        <span className="nm">{t(skill.en, skill.bn)}</span>
        {showScore && <span className="sc">{score}%</span>}
      </div>
      {right || <LevelPill score={score} />}
    </div>
  );
}

export function Legend() {
  const t = useT();
  return (
    <div className="legend" style={{ marginTop: 10 }}>
      <span style={{ '--c': 'var(--green)' }}>{t('Good: at class level', 'ভালো: শ্রেণি অনুযায়ী')}</span>
      <span style={{ '--c': 'var(--yellow)' }}>{t('Needs practice', 'অনুশীলন দরকার')}</span>
      <span style={{ '--c': 'var(--red)' }}>{t('Needs help', 'সাহায্য দরকার')}</span>
    </div>
  );
}
