import {testLab} from '../lab.mjs';

testLab('llm', {
  slot:2, week:7,
  discovery:['mini', 'rag', 'news', 'attention'],
  events:['tokenize', 'tempTrial', 'verdict', 'cite', 'windowTest', 'customTest'],
  levels:[1, 3, 9], results:[25, 50, 75],
  fail:{stage:3, source:0, answer:1},
  pass:{stage:3, source:0, answer:2}
});
