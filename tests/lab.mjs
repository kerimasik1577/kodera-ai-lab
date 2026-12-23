import {test} from 'node:test';
import assert from 'node:assert/strict';
import {runtime} from './runtime.mjs';

// Expected routes, actions, numeric results and student inputs live in each lab's
// test file. Never derive these expectations from the catalog being checked.
export function testLab(slug, {slot,week,discovery=[],tabs,events,levels,results,fail,pass}) {
  const api=runtime();
  const {Academy:A,student,render}=api;
  test(slug+' · mission selection, controller verdicts, XP and persistence',()=>{
    const record=student.labs[slot];
    assert.equal(A.weeks[week-1],slot);
    assert.equal(A.slugs[slot],slug);
    assert.equal(events.length,6);
    for (const [i,event] of events.entries()) {
      let path;
      api.open({user:student,redraw(){},move:p=>path=p},slot,i);
      assert.equal(path,tabs?slug+'/'+tabs[i]:slug);
      const {context,find}=render(path);
      assert.equal(context.idx,slot);
      assert.equal(context.tab||'',tabs?.[i]||'');
      assert.equal(find('k8picker')[0].props['data-mission'],i);
      assert.equal(find('k8success').length,0);
      if (tabs) {
        assert.equal(A.selectedMission(slot,tabs[i],(i+1)%6),i);
        assert.equal(A.discoveryIndex(slot,tabs[i]),0);
      } else if (slug==='training') assert.equal(record.stage,i<4?0:1);
      else if (slug==='city') assert.equal(record.panel,0);
      else assert.equal(A.languageMission(record.page,record.mode),i);
      const score=A.xp(record);
      // A negative verdict, an unrelated action or a raw state patch cannot grant XP.
      context.u({},event,null);
      context.u({},'selectMission',i);
      context.u({marks:{[i]:true}});
      assert.equal(A.done(record,i),false);
      assert.equal(A.xp(record),score);
      context.u({},event,i);
      const timestamp=record.marks[i];
      assert.ok(timestamp>0,event);
      context.u({},event,i);
      assert.equal(record.marks[i],timestamp);
      assert.equal(A.xp(record),score+(i<4?50:25));
      assert.equal(render(path).find('k8success').length,1);
    }
    assert.equal(A.count(record),4);
    assert.equal(A.extraCount(record),2);
    assert.equal(A.xp(record),250);
    assert.equal(record.events.filter(e=>e.code==='mission').length,6);
    const restored=api.validate(JSON.parse(JSON.stringify(api.state)));
    assert.equal(A.xp(restored.users.Ada.labs[slot]),250);
  });

  test(slug+' · discovery and activity routes',()=>{
    assert.deepEqual(Array.from(A.getLab(slot).discovery??[]),discovery);
    for(const [i,tab] of discovery.entries()) {
      assert.equal(A.discoveryIndex(slot,tab),i+1);
      const {find,context}=render(slug+'/'+tab);
      assert.equal(context.tab,tab);
      assert.equal(find('k8picker').length,0);
      assert.equal(find('k8foldGuide').length,1);
      assert.equal(find('k8success').length,0);
    }
    for(const kind of ['trail','practice']){
      assert.equal(render(slug+'/'+kind).context.activity,kind);
      assert.equal(A.discoveryIndex(slot,kind),0);
    }
  });

  test(slug+' · 3 experiment settings, unsuccessful and successful practice',()=>{
    const [,,inputs,,,,calculate]=api.trails[slug];
    assert.deepEqual(Array.from(inputs),levels);
    assert.deepEqual(levels.map(value=>calculate(value)),results);
    const initial=api.practice[slug][2];
    for(const [input,expected] of [[fail,false],[pass,true]]) {
      const state={...initial,...input};
      assert.ok(api.valid(state,initial));
      assert.equal(api.models[slug](state).pass,expected);
      api.storage.setItem('kodera.practice.v1:'+JSON.stringify(['device','Ada',slug]),JSON.stringify(state));
      assert.equal(api.saved('Ada','device',slug).pass,expected);
      assert.equal(api.saved('Other','device',slug).saved,false);
    }
  });

  test(slug+' · 12 questions each link to a unique outcome and a matching task',()=>{
    const outcomes=api.outcomes(slot);
    assert.equal(outcomes.length,4);
    assert.equal(api.quiz[slot].length,12);
    for (let q=0;q<12;q++) {
      const match=outcomes.filter(o=>o.qIdx.includes(q));
      const meta=api.question(slot,q);
      assert.equal(match.length,1);
      assert.equal(meta.outcomeId,match[0].id);
      assert.ok(match[0].marks.includes(meta.missionIdx));
      assert.ok(A.isMission(meta.missionIdx));
      const tuple=api.quiz[slot][q];
      assert.equal(new Set(tuple.slice(1,4)).size,3);
      assert.ok(tuple.slice(0,7).every(text=>text.split('|').length===2 && text.split('|').every(t=>t.trim())));
    }
  });
}
