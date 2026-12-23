import {testLab} from '../lab.mjs';

testLab('detective', {
  slot:9, week:10,
  tabs:['shadow', 'mirror', 'watermark', 'bot', 'cases', 'duel'],
  events:['detShadow', 'detMirror', 'detWatermark', 'detBot', 'detExam', 'detDuel'],
  levels:[1, 2, 3], results:[2, 1, 0],
  fail:{opened:2, verdict:1},
  pass:{opened:6, verdict:1}
});
