import {testLab} from '../lab.mjs';

testLab('social', {
  slot:3, week:9,
  tabs:['feed', 'signals', 'bubble', 'build', 'compare', 'history'],
  events:['feedAction', 'feedWatch', 'feedBubble', 'feedApply', 'feedAB', 'feedTrail'],
  levels:[5, 15, 25], results:[1, 3, 5],
  fail:{diversity:0},
  pass:{diversity:6}
});
