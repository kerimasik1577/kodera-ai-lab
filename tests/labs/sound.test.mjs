import {testLab} from '../lab.mjs';

testLab('sound', {
  slot:7, week:5,
  tabs:['wave', 'command', 'denoise', 'compose', 'clone', 'duel'],
  events:['sndWaveCheck', 'sndCmd', 'sndDenoise', 'sndCompose', 'sndClone', 'sndDuel'],
  levels:[2, 5, 8], results:[5, 3, 1],
  fail:{sample:0, guess:2},
  pass:{sample:0, guess:0}
});
