import {testLab} from '../lab.mjs';

testLab('fair', {
  slot:10, week:11,
  tabs:['bias', 'vision', 'proxy', 'privacy', 'human', 'duel'],
  events:['fairBias', 'fairVision', 'fairProxy', 'fairPrivacy', 'fairHuman', 'fairDuel'],
  levels:[6, 12, 16], results:[50, 20, 0],
  fail:{proxy:1, review:0, privacy:1, ruling:1, reason:2},
  pass:{proxy:0, review:1, privacy:0, ruling:1, reason:2}
});
