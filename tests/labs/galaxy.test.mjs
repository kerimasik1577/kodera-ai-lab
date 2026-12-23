import {testLab} from '../lab.mjs';

testLab('galaxy', {
  slot:6, week:2,
  tabs:['cluster', 'elbow', 'embed', 'anomaly', 'sandbox', 'duel'],
  events:['galStep', 'galElbow', 'galEmbed', 'galAnomaly', 'galCustom', 'galDuel'],
  levels:[40, 80, 120], results:[2, 4, 6],
  fail:{groups:[0,1,2,0,2,1,0,1,2,-1], reveal:0},
  pass:{groups:[0,1,2,0,2,1,0,1,2,-1], reveal:1}
});
