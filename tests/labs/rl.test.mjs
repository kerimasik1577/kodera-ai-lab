import {testLab} from '../lab.mjs';

testLab('rl', {
  slot:4, week:6,
  tabs:['arena', 'explore', 'hack', 'builder', 'duel', 'policy'],
  events:['rlRollout', 'rlExplore', 'rlHack', 'rlCustom', 'rlDuel', 'rlPolicy'],
  levels:[1, 3, 5], results:[4, 12, 20],
  fail:{reward:8, repeat:1},
  pass:{reward:0, repeat:0}
});
