// Slots are the permanent keys in saved profiles. Week is the teaching order.
// The first three labs have discovery tabs. The rest have one tab per mission.
export type Mission = 0 | 1 | 2 | 3 | 4 | 5;
export type Six<T> = readonly [T, T, T, T, T, T];
export const missions: Six<Mission> = [0, 1, 2, 3, 4, 5];
export const coreCount = 4;
export const quizSize = 12;
export type Activity = 'trail' | 'practice';
export const activities: readonly Activity[] = ['trail', 'practice'];

type Lab = {
  slug: string;
  week: number;
  scene: string;
  asset: string | null;
  // Only these simulation verdicts can award the corresponding mission.
  events: Six<readonly string[]>;
} & ({ discovery: readonly string[]; tabs?: never } | { tabs: Six<string>; discovery?: never });

export const labs: readonly Lab[] = [
  { slug:'training', week:1, scene:'hI', asset:null, discovery:['photo','factory','league'],
    events:[['testItem'],['trained'],['compare'],['inspectCell'],['compare'],['trained']] },
  { slug:'city', week:4, scene:'EL', asset:null, discovery:['town','bus','code','replay'],
    events:[['roadSign'],['roadSign'],['replay'],['replay'],['difficultWeather'],['replay']] },
  { slug:'llm', week:7, scene:'xP', asset:null, discovery:['mini','rag','news','attention'],
    events:[['tokenize'],['tempTrial'],['verdict'],['cite'],['windowTest'],['customTest']] },
  { slug:'social', week:9, scene:'sm', asset:null, tabs:['feed','signals','bubble','build','compare','history'],
    events:[['feedAction'],['feedWatch'],['feedBubble'],['feedApply'],['feedAB'],['feedTrail']] },
  { slug:'rl', week:6, scene:'rlScene', asset:'rl', tabs:['arena','explore','hack','builder','duel','policy'],
    events:[['rlRollout'],['rlExplore'],['rlHack'],['rlCustom'],['rlDuel'],['rlPolicy']] },
  { slug:'brain', week:3, scene:'nnScene', asset:'nn', tabs:['studio','layers','backprop','overfit','sandbox','duel'],
    events:[['nnFirst','nnTrain'],['nnLayers'],['nnBackprop'],['nnOverfit'],['nnCustom'],['nnDuel']] },
  { slug:'galaxy', week:2, scene:'galScene', asset:'gal', tabs:['cluster','elbow','embed','anomaly','sandbox','duel'],
    events:[['galStep','galAuto'],['galElbow'],['galEmbed','galAnalogy'],['galAnomaly'],['galCustom'],['galDuel']] },
  { slug:'sound', week:5, scene:'sndScene', asset:'snd', tabs:['wave','command','denoise','compose','clone','duel'],
    events:[['sndWaveCheck'],['sndCmd'],['sndDenoise'],['sndCompose'],['sndClone'],['sndDuel']] },
  { slug:'diff', week:8, scene:'diffScene', asset:'diff', tabs:['denoise','latent','cfg','seed','studio','duel'],
    events:[['diffDenoiseCheck'],['diffLatent'],['diffCfg'],['diffSeed'],['diffArt'],['diffDuel']] },
  { slug:'detective', week:10, scene:'detScene', asset:'det', tabs:['shadow','mirror','watermark','bot','cases','duel'],
    events:[['detShadow'],['detMirror'],['detWatermark'],['detBot'],['detExam'],['detDuel']] },
  { slug:'fair', week:11, scene:'fairScene', asset:'fair', tabs:['bias','vision','proxy','privacy','human','duel'],
    events:[['fairBias'],['fairVision'],['fairProxy'],['fairPrivacy'],['fairHuman'],['fairDuel']] },
  { slug:'swarm', week:12, scene:'swarmScene', asset:'swarm', tabs:['boids','avoid','rescue','architect','scale','duel'],
    events:[['swarmBoids'],['swarmAvoid'],['swarmRescue'],['project13'],['swarmScaleCheck'],['swarmDuel']] }
];

export const slugs = labs.map(lab => lab.slug);
export const weeks = labs.map((_,slot) => slot).sort((a,b) => labs[a]!.week - labs[b]!.week);
export const paths = labs.flatMap(lab => [
  lab.slug, ...[...activities, ...(lab.tabs ?? lab.discovery)].map(tab => lab.slug + '/' + tab)
]);

// Older scene components index their first mission by 6 and reserve 0 for the lab.
export const legacyTabs = labs.map(({tabs,discovery}) =>
  tabs ? ['', ...tabs.slice(1), tabs[0]] : ['', ...discovery]);

export function isMission(value: unknown): value is Mission {
  return typeof value === 'number' && Number.isInteger(value) && value >= 0 && value < missions.length;
}
export function missionLabel(n: Mission): string {
  const extraTotal = missions.length - coreCount;
  if (n >= coreCount) {
    const num = n - coreCount + 1;
    return `Ek deney ${num}/${extraTotal}|Extra ${num}/${extraTotal}`;
  }
  const num = n + 1;
  return `Ana görev ${num}/${coreCount}|Core ${num}/${coreCount}`;
}
export function getLab(slot: number): Lab {
  const lab = labs[slot];
  if (!lab) throw new RangeError('Unknown lab slot ' + slot);
  return lab;
}
