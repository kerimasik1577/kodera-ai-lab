import {testLab} from '../lab.mjs';

testLab('brain', {
  slot:5, week:3,
  tabs:['studio', 'layers', 'backprop', 'overfit', 'sandbox', 'duel'],
  events:['nnTrain', 'nnLayers', 'nnBackprop', 'nnOverfit', 'nnCustom', 'nnDuel'],
  levels:[1, 2, 3], results:[1, 4, 5],
  fail:{epochs:0},
  pass:{epochs:10}
});
