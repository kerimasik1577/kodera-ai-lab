import { coreCount, getLab, isMission, missions, quizSize, weeks, type Mission } from './catalog';

export type Marks = Partial<Record<Mission, number | boolean>>;
export interface Lesson {
  marks?: Marks;
}
type State = Lesson | null | undefined;
type Change = Record<string,unknown> & Lesson;
export type Student = { labs: readonly Lesson[] };

export const extraLimit = missions.length - coreCount;
export const points = (n: Mission) => n < coreCount ? 50 : 25;
export function done(state: State, n: number): boolean {
  return isMission(n) && mark(state?.marks?.[n]) !== undefined;
}
export function count(state: State, limit = coreCount): number {
  return missions.reduce<number>((sum,n) => sum + Number(n < limit && done(state,n)),0);
}
export function extraCount(state: State): number {
  return count(state,missions.length)-count(state);
}
export function xp(state: State): number {
  return missions.reduce<number>((sum,n) => sum + (done(state,n) ? points(n) : 0),0);
}
export function totals(user: Student) {
  let core = 0, extra = 0, score = 0;
  for (const slot of weeks) {
    const state = user.labs[slot];
    core += count(state);
    extra += extraCount(state);
    score += xp(state);
  }
  return {
    core,
    coreTotal: weeks.length * coreCount,
    extra,
    extraTotal: weeks.length * extraLimit,
    xp: score
  };
}
export function completion(core:number, extra:number, trails:number, practices:number, answers:number, labs=1): number {
  if (labs<=0 || ![core,extra,trails,practices,answers,labs].every(Number.isFinite)) return 0;
  const score = (40*core/coreCount + 10*extra/(missions.length-coreCount) + 15*trails +
    20*practices + 15*answers/quizSize)/labs;
  return Math.min(100, Math.max(0, Math.round(score*10)/10));
}
export function nextLesson(user: Student) {
  // Complete the curriculum in teaching order before returning for extras.
  for (const extra of [false,true]) {
    for (const lab of weeks) {
      const mission = missions.find(n => (n>=coreCount)===extra && !done(user.labs[lab],n));
      if (mission!==undefined) return {lab,mission};
    }
  }
  return null;
}
export function nextMission(state: State, current: Mission): Mission | undefined {
  return missions.find(i => i>current&&!done(state,i)) ?? missions.find(i => !done(state,i));
}

function mark(value:unknown): number | true | undefined {
  if (value===true) return true; // older profiles used flags
  return typeof value==='number'&&Number.isFinite(value)&&value>0 ? value : undefined;
}
export function mergeMarks(left?: Marks, right?: Marks): Marks {
  const result: Marks={};
  for (const n of missions) {
    const a=mark(left?.[n]), b=mark(right?.[n]);
    if (a||b) result[n]=typeof a==='number'&&typeof b==='number' ? Math.min(a,b) : a||b!;
  }
  return result;
}

// A simulation owns its verdict. Only matching verdicts may grant credit.
// City replay and model comparisons can award several missions in one update.
export function applyUpdate(state: Lesson, slot: number, patch: Change, event: string | null,
  verdict: unknown, projection=false, now=Date.now()): Mission[] {
  // Saved marks enter via mergeMarks on import, never through a scene patch.
  const {marks: _ignored,...data}=patch ?? {};
  Object.assign(state,data);
  if (verdict==null || !event) return [];
  const lab=getLab(slot);
  const earned: Mission[]=[];
  for (const n of Array.isArray(verdict)?verdict:[verdict]) {
    if (!isMission(n)||done(state,n)) continue;
    const rehearsal = projection && lab.slug==='swarm' && n===3 && event==='swarmCapstone';
    if (!rehearsal&&!lab.events[n].includes(event)) continue;
    state.marks ??= {};
    state.marks[n]=now;
    earned.push(n);
  }
  return earned;
}
