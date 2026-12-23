import {testLab} from '../lab.mjs';

testLab('diff', {
  slot:8, week:8,
  tabs:['denoise', 'latent', 'cfg', 'seed', 'studio', 'duel'],
  events:['diffDenoiseCheck', 'diffLatent', 'diffCfg', 'diffSeed', 'diffArt', 'diffDuel'],
  levels:[1, 2, 4], results:[32, 16, 4],
  fail:{mode:2, value:2},
  pass:{mode:1, value:2}
});
