import {testLab} from '../lab.mjs';

testLab('training', {
  slot:0, week:1,
  discovery:['photo', 'factory', 'league'],
  events:['testItem', 'trained', 'compare', 'inspectCell', 'compare', 'trained'],
  levels:[1, 4, 8], results:[9, 6, 2],
  fail:{metals:4, wrong:1},
  pass:{metals:4, wrong:0}
});
