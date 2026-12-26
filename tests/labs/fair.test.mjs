import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import {testLab} from '../lab.mjs';

testLab('fair', {
  slot:10, week:11,
  tabs:['bias', 'vision', 'proxy', 'privacy', 'human', 'duel'],
  events:['fairBias', 'fairVision', 'fairProxy', 'fairPrivacy', 'fairHuman', 'fairDuel'],
  levels:[6, 12, 16], results:[50, 20, 0],
  fail:{proxy:1, review:0, privacy:1, ruling:1, reason:2},
  pass:{proxy:0, review:1, privacy:0, ruling:1, reason:2}
});

function simulator() {
  const window={};
  runInNewContext(readFileSync(new URL('../../src/data/fair-lab-data.js',import.meta.url),'utf8'),{window});
  return window.__KODERA_FAIR__;
}

test('fair · inclusive acceptance and lighting limits use different scales',()=>{
  const {evalHistoricalBias:bias,evalLightingFairness:light}=simulator();
  for(const [run,input,a,b,pass] of [
    [bias,12,92,46,false],[bias,44,92,85,false],[bias,45,92,86,true],[bias,50,92,92,true],
    [light,8,95,55,false],[light,45,95,89,false],[light,46,95,90,true],[light,50,95,94,true],
    [bias,18,92,54,false],[bias,48,92,90,true]
  ]){
    const r=run(input);
    assert.deepEqual([r.rateA,r.rateB,r.gap,r.fair],[a,b,a-b,pass]);
  }
});

test('fair · both scores must remain, even if disabling them yields a zero gap',()=>{
  const {evalProxyBias}=simulator();
  for(let mask=0;mask<16;mask++){
    const grade=!!(mask&1),project=!!(mask&2),neighbourhood=!!(mask&4),busMinutes=!!(mask&8);
    const r=evalProxyBias({grade,project,neighbourhood,busMinutes});
    assert.equal(r.fair,mask===3);
    assert.equal(r.gap,!(grade||project)?0:[2,32,26,54][mask>>2]);
  }
});

test('fair · privacy decisions have a purpose, corrections and no empty-set award',()=>{
  const {PRIVACY_CARDS:cards,evalPrivacy:check}=simulator();
  const answers={tc:'block',addr:'block',pass:'block',proj:'allow',att:'allow',quiz:'allow'};
  assert.equal(cards.length,6);
  assert.ok(check(answers).solved);
  for(const c of cards){
    for(const t of [c.purpose,c.why])assert.match(t,/^[^|]+\|[^|]+$/);
    const wrong={...answers,[c.id]:answers[c.id]==='allow'?'block':'allow'};
    assert.equal(check(wrong).okCount,5);
    assert.equal(check(wrong).solved,false);
  }
  cards.length=0;
  const empty=check({});
  assert.deepEqual([empty.total,empty.scorePct,empty.solved],[0,0,false]);
});

test('fair · error alone is insufficient, both review endpoints count',()=>{
  const {evalHumanLoop:review}=simulator();
  for(const [n,error,load,solved] of [[0,24,0,false],[19,10,27,false],[20,10,28,true],
      [35,2,49,true],[36,2,50,false],[45,2,63,false]]){
    const r=review(n);
    assert.deepEqual([r.autoError,r.humanLoad,r.solved],[error,load,solved]);
  }
});
