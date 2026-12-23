import type { ReactNode } from 'react';
import { coreCount, missions, weeks, type Mission } from './catalog';
import { count, points, xp, type Lesson, type Student } from './progress';

// Reuse the React instance already loaded by the offline and hosted builds.
declare const React: typeof import('react');
type Translate = (pair: string) => string;

interface HeaderProps {
  mission: Mission;
  title: string;
  lesson: Lesson;
  exploration: boolean;
  complete: boolean;
  translate: Translate;
  openPicker: () => void;
  menu: ReactNode;
  arrow: ReactNode;
  voice: ReactNode;
}
export function MissionHeader({mission, title, lesson, exploration, complete, translate: t,
  openPicker, menu, arrow, voice}: HeaderProps) {
  const total = missions.length;
  const earned = count(lesson, total);
  return <>
    <div className="k8row">
      {exploration ? <strong>{t('Serbest keşif|Free exploration')}</strong> :
        <button type="button" className="k8picker" onClick={openPicker}
          aria-haspopup="dialog" data-mission={mission}>
          {menu}{t('Görev |Mission ')}{mission+1} / {total}{arrow}
        </button>}
      {voice}
    </div>
    <h2>{t(title)}</h2>
    <div className="k8meter">
      <progress max={total} value={earned} aria-label={t('Biten görevler|Completed missions')} />
      <small>{earned}/{total} {t('bitti|done')}</small>
    </div>
    {complete && <div className="k8success" role="status">✓ {t('Tamamlandı|Completed')}</div>}
  </>;
}

interface ChoiceProps {
  index: Mission;
  title: string;
  description: string;
  done: boolean;
  active: boolean;
  onSelect: (index: Mission) => void;
  check: ReactNode;
  arrow: ReactNode;
  info?: {stage: string; stageLabel: string; outcome: string; outcomeTitle: string; bloom: string; hook: string};
}
export function MissionChoice({index, title, description, done, active, onSelect, check, arrow, info}: ChoiceProps) {
  return <button type="button" className={'listMission k10pickRow ' + (active ? 'here' : '')}
    aria-current={active ? 'step' : undefined} onClick={() => onSelect(index)}>
    <span className={'dotN ' + (done ? 'yes' : '')}>{done ? check : index+1}</span>
    <span className="k10pickMain">
      <span className="k10pickTop">
        <b>{title}</b>
        <span className="k10pickXp">{points(index)} XP</span>
        {info && <span className={'k10chip k10st-' + info.stage}>{info.stageLabel}</span>}
        {info && <span className="k10chip k10bloom" title={info.outcomeTitle || info.outcome}>
          {info.bloom} · {info.outcome}
        </span>}
      </span>
      {info && <em className="k10pickHook">{info.hook}</em>}
      <small>{description}</small>
    </span>
    {arrow}
  </button>;
}

type WeekProps = {user: Student; current?: number; translate: Translate; title: (slot: number) => string};
export function WeekProgress({user, current, translate: t, title}: WeekProps) {
  const total = weeks.reduce((sum,slot) => sum+count(user.labs[slot]), 0);
  const score = weeks.reduce((sum,slot) => sum+xp(user.labs[slot]), 0);
  return <section className="k8week">
    <div className="k8row">
      <h2>{t('Haftalık öğrenme yolculuğum|My weekly learning journey')}</h2>
      <a href="#progress">{total}/{weeks.length*coreCount} {t('ana görev|core missions')} · {score} XP →</a>
    </div>
    <ol>{weeks.map((slot, i) => {
      const earned = count(user.labs[slot]);
      const label = title(slot)+' · '+earned+'/'+coreCount;
      const finished = earned === coreCount;
      return <li key={slot} title={label} aria-current={current===slot ? 'step' : undefined}
        className={finished ? 'k8done' : ''}>
        <span>{t('H|W')}{i+1}{finished ? ' ✓' : ''}</span>
        <progress value={earned} max={coreCount} aria-label={label} />
      </li>;
    })}</ol>
  </section>;
}
