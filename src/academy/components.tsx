import type { ReactNode } from 'react';
import { coreCount, missionLabel, missions, weeks, type Mission } from './catalog';
import { count, extraCount, points, totals, type Lesson, type Student } from './progress';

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
  const extraTotal = total - coreCount;
  const isExtra = mission >= coreCount;
  const coreDone = count(lesson, coreCount);
  const extraDone = extraCount(lesson);
  return <>
    <div className="k8row">
      {exploration ? <strong>{t('Serbest keşif|Free exploration')}</strong> :
        <button type="button" className="k8picker" onClick={openPicker}
          aria-haspopup="dialog" data-mission={mission} data-kind={isExtra ? 'extra' : 'core'}>
          {menu}{`${t('Görev seç · |Choose mission · ')}${t(missionLabel(mission))}`}{arrow}
        </button>}
      {voice}
    </div>
    <h2>{t(title)}</h2>
    <div className="k8meter">
      <progress max={coreCount} value={coreDone} aria-label={t('Biten ana görevler|Completed core missions')} />
      <small>
        {coreDone}/{coreCount} {t('ana|core')}
        {extraDone > 0 ? ` · ${extraDone}/${extraTotal} ${t('ek|extra')}` : ''}
      </small>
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
  translate?: Translate;
  info?: {stage: string; stageLabel: string; outcome: string; outcomeTitle: string; bloom: string; hook: string};
}
export function MissionChoice({index, title, description, done, active, onSelect, check, arrow, translate, info}: ChoiceProps) {
  const isExtra = index >= coreCount;
  const num = isExtra ? index - coreCount + 1 : index + 1;
  const tagText = translate ? translate(missionLabel(index)) : missionLabel(index).split('|')[0];
  return <button type="button" className={'listMission k10pickRow ' + (active ? 'here' : '')}
    data-mission={index} data-kind={isExtra ? 'extra' : 'core'} data-outcome={info?.outcome}
    aria-current={active ? 'step' : undefined} onClick={() => onSelect(index)}>
    <span className={'dotN ' + (done ? 'yes' : '')}>{done ? check : num}</span>
    <span className="k10pickMain">
      <span className="k10pickTop">
        <span className="k10chip k10kind">{tagText}</span>
        <b>{title}</b>
        <span className="k10pickXp">{points(index)} XP</span>
        {info && <span className={'k10chip k10st-' + info.stage}>{info.stageLabel}</span>}
        {info && <span className="k10chip k10bloom" title={info.outcomeTitle || undefined} data-outcome={info.outcome}>
          {info.bloom}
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
  const sum = totals(user);
  return <section className="k8week">
    <div className="k8row">
      <h2>{t('Haftalık öğrenme yolculuğum|My weekly learning journey')}</h2>
      <a href="#progress">
        {`${sum.core}/${sum.coreTotal} ${t('ana görev|core missions')} · ${sum.extra}/${sum.extraTotal} ${t('ek (isteğe bağlı)|extra (optional)')} · ${sum.xp} XP →`}
      </a>
    </div>
    <ol>{weeks.map((slot, i) => {
      const earned = count(user.labs[slot]);
      const opt = extraCount(user.labs[slot]);
      const finished = earned === coreCount;
      const label = title(slot)+' · '+earned+'/'+coreCount+' '+t('ana görev|core missions')+(opt?' · '+opt+'/2 '+t('ek|extra'):'');
      return <li key={slot} title={label} aria-current={current===slot ? 'step' : undefined}
        className={finished ? 'k8done' : ''}>
        <span>{t('H|W')}{i+1}{finished ? ' ✓' : ''}</span>
        <progress value={earned} max={coreCount} aria-label={label} />
      </li>;
    })}</ol>
  </section>;
}
