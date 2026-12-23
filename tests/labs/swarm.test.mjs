import {testLab} from '../lab.mjs';

testLab('swarm', {
  slot:11, week:12,
  tabs:['boids', 'avoid', 'rescue', 'architect', 'scale', 'duel'],
  events:['swarmBoids', 'swarmAvoid', 'swarmRescue', 'project13', 'swarmScaleCheck', 'swarmDuel'],
  levels:[4, 8, 12], results:[1, 3, 4],
  fail:{fleet:1, sensor:2, battery:2},
  pass:{fleet:1, sensor:2, battery:1}
});
