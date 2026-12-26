import {testLab} from '../lab.mjs';

testLab('rl', {
  slot:4, week:6,
  tabs:['arena', 'explore', 'hack', 'builder', 'duel', 'policy'],
  events:['rlRollout', 'rlExplore', 'rlHack', 'rlCustom', 'rlDuel', 'rlPolicy'],
  levels:[1, 3, 5], results:[4, 12, 20],
  fail:{reward:8, repeat:1},
  pass:{reward:0, repeat:0}
});

import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

const window={};
runInNewContext(readFileSync(new URL('../../src/data/rl-lab-data.js',import.meta.url),'utf8'),{window});
const RL=window.__KODERA_RL__;
const maze=RL.PRESET_MAPS[0].grid;

test('First maze: preview leaves scores untouched, 20/40 checkpoints and recovery',()=>{
  const before=RL.trainEpisodes(maze,null,1,{alpha:0,seed:101});
  assert.deepEqual(before.Q,RL.createEmptyQ());
  assert.equal(before.history[0].goal,false);
  assert.equal(RL.HAZARD_PENALTY,-30);
  for(const alpha of [0.35,0.10]){
    let Q=null;
    for(const n of [0,20,40]){
      const run=RL.trainEpisodes(maze,Q,20,{alpha,seed:101+n*13});
      Q=run.Q;
      if(alpha===0.35&&n<40)assert.equal(run.history.filter(t=>t.goal).length,n===0?9:19);
      assert.equal(RL.runGreedyRollout(maze,Q,{}).goal,n>=(alpha===0.35?20:40));
    }
  }
});
test('Reward trap: only change the star, check counts and exact 60% cutoff',()=>{
  const trap=RL.rewardTrial(18,-1,true), fixed=RL.rewardTrial(0,-1,true);
  assert.deepEqual([trap.visits,trap.flags,trap.last20,trap.fixed],[6,0,0,false]);
  assert.deepEqual([fixed.visits,fixed.flags,fixed.last20,fixed.fixed],[1,104,20,true]);
  assert.equal(RL.rewardMet(true,11),false);
  assert.equal(RL.rewardMet(true,12),true);
  assert.equal(RL.rewardMet(false,20),false);
});
test('Map validation: no diagonal or edge wrap, traps are passable, unique endpoints',()=>{
  const grid=RL.rlInitState().customMap;
  assert.ok(RL.hasOpenPath(grid));
  grid[1]=grid[6]=1;
  assert.ok(!RL.hasOpenPath(grid));
  grid[6]=2;
  assert.ok(RL.hasOpenPath(grid));
  assert.deepEqual(RL.decodeMapCode(RL.encodeMapCode(grid)),grid);
  grid[11]=5;
  assert.equal(RL.decodeMapCode(RL.encodeMapCode(grid)),null);
  grid[11]=4;
  assert.equal(RL.decodeMapCode(RL.encodeMapCode(grid)),null);
  const edge=grid.map(()=>1);
  edge[5]=5;edge[6]=4;
  assert.equal(RL.hasOpenPath(edge),false);
});
test('Direction scores: all tied maxima are eligible after retraining',()=>{
  for(const [gamma,moves] of [[0.90,[1]],[0.10,[1,2]]]){
    const row=RL.trainEpisodes(maze,null,90,{alpha:0.4,gamma,epsilon:0.25,seed:404}).Q[0];
    assert.deepEqual([...RL.bestMoves(row)],moves);
  }
  assert.deepEqual([...RL.bestMoves([0,0,0,0])],[0,1,2,3]);
});
