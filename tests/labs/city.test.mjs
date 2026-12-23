import {testLab} from '../lab.mjs';

testLab('city', {
  slot:1, week:4,
  discovery:['town', 'bus', 'code', 'replay'],
  events:['roadSign', 'roadSign', 'replay', 'replay', 'difficultWeather', 'replay'],
  levels:[40, 65, 85], results:[5, 3, 1],
  fail:{weather:2, threshold:60},
  pass:{weather:0, threshold:50}
});
