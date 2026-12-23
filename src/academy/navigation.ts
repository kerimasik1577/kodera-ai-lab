import {activities, getLab, isMission, type Activity, type Mission, type Six} from './catalog';

type Workspace = { mission?: Mission; page?: number; mode?: number; stage?: number; panel?: number };
type LabState = {training?: boolean; sorting?: boolean; mounted?: unknown};
const languagePages: Six<number> = [0,1,3,4,2,2];

export function languageMission(page: number, mode: number): Mission | undefined {
  if (page === 2) return mode === 1 ? 5 : 4;
  const n = languagePages.indexOf(page);
  return isMission(n) ? n : undefined;
}

export function activity(tab?: string): Activity | '' {
  return activities.find(name => name === tab) ?? '';
}
export function discoveryIndex(slot: number, tab?: string): number {
  return (getLab(slot).discovery?.indexOf(tab ?? '') ?? -1) + 1;
}
export function selectedMission(slot: number, tab: string | undefined, saved: unknown): Mission {
  const target = getLab(slot).tabs?.indexOf(tab ?? '');
  if (isMission(target)) return target;
  return isMission(saved) ? saved : 0;
}
export function missionPath(slot: number, n: Mission): string {
  const lab = getLab(slot);
  return lab.tabs ? lab.slug + '/' + lab.tabs[n] : lab.slug;
}
export function workspace(slot: number, state: LabState, n: Mission): Workspace {
  if (!isMission(n)) throw new RangeError('Invalid mission');
  const patch: Workspace = {mission:n};
  switch (getLab(slot).slug) {
    case 'training':
      if (!state.training && !state.sorting) patch.stage = n < 4 ? 0 : 1;
      break;
    case 'city':
      patch.panel = n === 4 && state.mounted ? 2 : 0;
      break;
    case 'llm':
      patch.page = languagePages[n];
      if (n >= 4) patch.mode = n-4;
      break;
  }
  return patch;
}
