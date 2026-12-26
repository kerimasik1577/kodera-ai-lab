import {test} from 'node:test';
import assert from 'node:assert/strict';
import {testLab} from '../lab.mjs';
import {runtime} from '../runtime.mjs';

testLab('city', {
  slot:1, week:4,
  discovery:['town', 'bus', 'code', 'replay'],
  events:['roadSign', 'roadSign', 'replay', 'replay', 'difficultWeather', 'replay'],
  levels:[40, 65, 85], results:[5, 3, 1],
  fail:{weather:2, threshold:60},
  pass:{weather:0, threshold:50}
});

const api = runtime();
const city = api.city;

test('city · threshold below, equal and above relations + real brake rules', () => {
  assert.ok(city, '__KODERA_CITY__ helper API exposed');

  // Below threshold
  const rBelow = city.thresholdRelation(0.7999, 80);
  assert.equal(rBelow.rel, 'below');
  assert.equal(rBelow.below, true);
  assert.equal(rBelow.equal, false);
  assert.equal(rBelow.above, false);

  // Equal to threshold (must NOT trigger low-confidence stop)
  const rEqual = city.thresholdRelation(0.8, 80);
  assert.equal(rEqual.rel, 'equal');
  assert.equal(rEqual.below, false);
  assert.equal(rEqual.equal, true);
  assert.equal(rEqual.above, false);

  // Above threshold
  const rAbove = city.thresholdRelation(0.8001, 80);
  assert.equal(rAbove.rel, 'above');
  assert.equal(rAbove.below, false);
  assert.equal(rAbove.equal, false);
  assert.equal(rAbove.above, true);

  // Exact 100% boundary
  assert.equal(city.thresholdRelation(1, 100).equal, true);
  assert.equal(city.thresholdRelation(0.999, 100).below, true);

  // Brake rule for Speed 30 (y=1, no mandatory traffic stop): below stops, equal & above proceed
  const ruleIds = res => Array.from(res.rules, r => r.id);

  const bBelow = city.brakeRule({y:1, b:1, confidence:0.79, threshold:80});
  assert.equal(bBelow.wrong, false);
  assert.equal(bBelow.unc, true);
  assert.equal(bBelow.stop, true);
  assert.deepEqual(ruleIds(bBelow), ['low_confidence']);

  const bEqual = city.brakeRule({y:1, b:1, confidence:0.8, threshold:80});
  assert.equal(bEqual.wrong, false);
  assert.equal(bEqual.unc, false);
  assert.equal(bEqual.stop, false);
  assert.deepEqual(ruleIds(bEqual), ['proceed']);

  const bAbove = city.brakeRule({y:1, b:1, confidence:0.92, threshold:80});
  assert.equal(bAbove.wrong, false);
  assert.equal(bAbove.unc, false);
  assert.equal(bAbove.stop, false);
  assert.deepEqual(ruleIds(bAbove), ['proceed']);

  // At 100% threshold: separate low confidence (correct sign) from misclassification (wrong sign)
  const c100Correct = city.brakeRule({y:1, b:1, confidence:0.95, threshold:100});
  assert.equal(c100Correct.wrong, false);
  assert.equal(c100Correct.unc, true);
  assert.equal(c100Correct.stop, true);
  assert.deepEqual(ruleIds(c100Correct), ['low_confidence']);

  const c100Wrong = city.brakeRule({y:1, b:0, confidence:0.72, threshold:100});
  assert.equal(c100Wrong.wrong, true);
  assert.equal(c100Wrong.unc, true);
  assert.equal(c100Wrong.stop, true);
  assert.deepEqual(ruleIds(c100Wrong), ['low_confidence', 'misclassification']);

  const highConfWrong = city.brakeRule({y:1, b:0, confidence:0.88, threshold:65});
  assert.equal(highConfWrong.wrong, true);
  assert.equal(highConfWrong.unc, false);
  assert.equal(highConfWrong.stop, true);
  assert.deepEqual(ruleIds(highConfWrong), ['misclassification']);

  // Stop & Crossing signs always include traffic_sign rule even with high confidence
  const stopRule = city.brakeRule({y:0, b:0, confidence:0.95, threshold:65});
  assert.equal(stopRule.stop, true);
  assert.deepEqual(ruleIds(stopRule), ['traffic_sign']);

  const crossRule = city.brakeRule({y:2, b:2, confidence:0.95, threshold:65});
  assert.equal(crossRule.stop, true);
  assert.deepEqual(ruleIds(crossRule), ['traffic_sign']);

  // Trial evaluation boundary check (below, equal, above)
  const evalRes = city.evalThresholdTrials({
    trials: [
      {confidence:0.79, wrong:false},
      {confidence:0.80, wrong:false},
      {confidence:0.80, wrong:true},
      {confidence:0.81, wrong:false}
    ]
  }, 80);
  assert.equal(evalRes.stops, 1);
  assert.equal(evalRes.correctLow, 1);
  assert.equal(evalRes.confident, 3);
  assert.equal(evalRes.wrongHigh, 1);
});

test('city · weather report accepts all tied lowest scores and fog diff reports honest non-gains', () => {
  // Single lowest
  const single = [{correct:38, N:40}, {correct:26, N:40}, {correct:34, N:40}, {correct:31, N:40}];
  assert.deepEqual(Array.from(city.lowestWeathers(single).indices), [1]);
  assert.equal(city.isLowestWeather(single, 1), true);
  assert.equal(city.isLowestWeather(single, 2), false);

  // Two-way tie
  const tie2 = [{correct:38, N:40}, {correct:27, N:40}, {correct:33, N:40}, {correct:27, N:40}];
  assert.deepEqual(Array.from(city.lowestWeathers(tie2).indices), [1, 3]);
  assert.equal(city.isLowestWeather(tie2, 1), true);
  assert.equal(city.isLowestWeather(tie2, 3), true);
  assert.equal(city.isLowestWeather(tie2, 0), false);

  // Four-way tie
  const tie4 = [{correct:30, N:40}, {correct:30, N:40}, {correct:30, N:40}, {correct:30, N:40}];
  assert.deepEqual(Array.from(city.lowestWeathers(tie4).indices), [0, 1, 2, 3]);
  for (let i = 0; i < 4; i++) assert.equal(city.isLowestWeather(tie4, i), true);

  // Honest fog diff when accuracy does not increase (0 delta and negative delta)
  const noGain = city.fogDiffText({
    beforeCorrect:28, afterCorrect:28, total:40,
    beforePred:0, afterPred:0, beforeConf:0.71, afterConf:0.74
  });
  assert.ok(noGain.includes('28/40 → 28/40'), 'shows real 0-delta counts');
  assert.ok(noGain.includes('artmadı') || noGain.includes('did not increase'), 'explicitly notes no total increase');

  const drop = city.fogDiffText({
    beforeCorrect:30, afterCorrect:27, total:40,
    beforePred:0, afterPred:2, beforeConf:0.62, afterConf:0.55
  });
  assert.ok(drop.includes('30/40 → 27/40'), 'shows real negative counts');
});

test('city · old log snapshots stay immutable and re-drives block false completion from prior events', () => {
  // Record an event snapshot at V1, threshold 65%
  const ev1 = {
    index:2, runId:0, route:0, weather:0, res:48,
    threshold:65, changed:true, model:1,
    y:2, b:2, confidence:0.88, wrong:false, unc:false, stop:true
  };
  const evWrong65 = {
    index:0, runId:0, route:0, weather:3, res:48,
    threshold:65, changed:false, model:1,
    y:0, b:1, confidence:0.70, wrong:true, unc:false, stop:true
  };
  const drive1State = {
    route:0, runId:0, distance:198, threshold:65, changed:true, mounted:1,
    fits:[{id:1, pool:[0]}],
    logs:[evWrong65, {...ev1, index:1, y:1, b:1}, ev1, {...ev1, index:3, y:3, b:3}, {...ev1, index:4}, {...ev1, index:5, y:1, b:1}, {...ev1, index:6, y:3, b:3}, {...ev1, index:7, y:0, b:0}],
    rides:[]
  };

  // Current completed drive: inspecting post-change crossing awards M2 & M3, NOT M5 (threshold was 65, not 100)
  assert.deepEqual(Array.from(city.replayVerdicts(drive1State, 2, -1)), [2, 3]);
  // Inspecting wrong event at 65% threshold awards M3 (route complete), NOT M5
  assert.deepEqual(Array.from(city.replayVerdicts(drive1State, 0, -1)), [3]);

  // Changing threshold & model afterwards must NEVER mutate previously recorded log entries
  const archivedRide = {
    ts:12345, runId:0, route:0, distance:198,
    logs:drive1State.logs.map(l => ({...l}))
  };
  drive1State.rides = [archivedRide];
  drive1State.threshold = 100;
  drive1State.mounted = 2;
  assert.equal(drive1State.logs[2].threshold, 65);
  assert.equal(drive1State.logs[2].model, 1);
  assert.equal(drive1State.rides[0].logs[2].threshold, 65);
  assert.equal(drive1State.rides[0].logs[2].model, 1);

  // Re-driving resets runId, clears logs, and clears changed flag so previous drive cannot leak
  const resetPatch = city.resetDriveState(drive1State, 0);
  assert.equal(resetPatch.runId, 1);
  assert.equal(resetPatch.distance, 0);
  assert.equal(resetPatch.logs.length, 0);
  assert.equal(resetPatch.changed, false);

  const drive2State = {...drive1State, ...resetPatch};
  // Inspecting Drive #1 from rides[0] during Drive #2 must NOT complete any mission
  assert.deepEqual(Array.from(city.replayVerdicts(drive2State, 2, 0)), []);
  assert.deepEqual(Array.from(city.replayVerdicts(drive2State, 0, 0)), []);

  // A stale runId=0 log inside runId=1 state must NOT complete any mission
  drive2State.logs = [{...ev1, runId:0, threshold:100, unc:true}];
  assert.deepEqual(Array.from(city.replayVerdicts(drive2State, 0, -1)), []);

  // On Drive #2 WITHOUT changing threshold again, a fresh pedestrian event does NOT complete M2
  drive2State.logs = [{...ev1, runId:1, changed:false, threshold:65}];
  assert.deepEqual(Array.from(city.replayVerdicts(drive2State, 0, -1)), []);

  // On Drive #2 AFTER setting threshold to 100%, a fresh low-confidence event completes M5
  drive2State.threshold = 100;
  drive2State.changed = true;
  drive2State.logs = [{...ev1, index:0, y:1, b:1, runId:1, changed:true, threshold:100, confidence:0.95, wrong:false, unc:true, stop:true}];
  assert.deepEqual(Array.from(city.replayVerdicts(drive2State, 0, -1)), [5]);

  // Changing route at 0m before driving preserves changed flag
  const startState = {route:0, runId:2, distance:0, logs:[], changed:true};
  const switchAtStart = city.resetDriveState(startState, 2);
  assert.equal(switchAtStart.runId, 2);
  assert.equal('changed' in switchAtStart, false);
});
