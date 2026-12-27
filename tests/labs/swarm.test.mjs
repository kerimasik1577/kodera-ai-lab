import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import {testLab} from '../lab.mjs';
import {runtime} from '../runtime.mjs';

testLab('swarm', {
  slot:11, week:12,
  tabs:['boids', 'avoid', 'rescue', 'architect', 'scale', 'duel'],
  events:['swarmBoids', 'swarmAvoid', 'swarmRescue', 'project13', 'swarmScaleCheck', 'swarmDuel'],
  levels:[4, 8, 12], results:[1, 3, 4],
  fail:{fleet:1, sensor:2, battery:2},
  pass:{fleet:1, sensor:2, battery:1}
});

function simulator() {
  const window={};
  runInNewContext(readFileSync(new URL('../../src/data/swarm-lab-data.js',import.meta.url),'utf8'),{window});
  return window.__KODERA_SWARM__;
}

function textOf(node) {
  if(node==null||typeof node==='boolean')return '';
  if(typeof node==='string'||typeof node==='number')return String(node);
  if(Array.isArray(node))return node.map(textOf).join(' ');
  if(typeof node.type==='function')return textOf(node.props?.label||'')+' '+textOf(node.props?.children);
  return textOf(node.props?.children);
}

test('swarm · 4/4 targets with collision still fails and separates collision vs unvisited targets',()=>{
  const SW=simulator();
  // 4/4 targets reached WITH storm collisions -> MUST fail and isolate collision error
  const fourWithHits=SW.simulateRescueMission({sensorOn:true,avoidRadius:1.15,strategy:'parallel'});
  assert.equal(fourWithHits.rescuedCount,4);
  assert.equal(fourWithHits.unvisitedCount,0);
  assert.equal(fourWithHits.unvisitedFailed,false);
  assert.ok(fourWithHits.collisions>0);
  assert.equal(fourWithHits.collisionFailed,true);
  assert.equal(fourWithHits.solved,false);
  assert.match(fourWithHits.failReason,/4\/4.*çarpışma/i);

  // 0 collisions with unvisited targets -> isolates unvisited targets error
  const soloMiss=SW.simulateRescueMission({sensorOn:true,avoidRadius:1.4,strategy:'single'});
  assert.equal(soloMiss.collisions,0);
  assert.equal(soloMiss.collisionFailed,false);
  assert.equal(soloMiss.unvisitedFailed,true);
  assert.equal(soloMiss.unvisitedCount,4-soloMiss.rescuedCount);
  assert.equal(soloMiss.solved,false);

  // Both collisions and unvisited targets when sensor is off
  const sensorOff=SW.simulateRescueMission({sensorOn:false,avoidRadius:0.75,strategy:'parallel'});
  assert.equal(sensorOff.collisionFailed,true);
  assert.equal(sensorOff.unvisitedFailed,true);
  assert.equal(sensorOff.solved,false);

  // Safe parallel mission passes cleanly
  const safePass=SW.simulateRescueMission({sensorOn:true,avoidRadius:1.4,strategy:'parallel'});
  assert.equal(safePass.solved,true);
  assert.equal(safePass.collisions,0);
  assert.equal(safePass.unvisitedCount,0);
});

test('swarm · split entries, single-rule focus, pre-flight storm guard, ordered rescue, scale & neutral duel',()=>{
  const rt=runtime();

  // 1. Sürü kuralları: split entries, plain TR labels, single highlighted rule
  const boids=rt.render('swarm/boids');
  const entries=boids.find('swarmEntry');
  assert.equal(entries.length,2);
  assert.equal(entries[1].props.href,'#swarm/architect');
  const boidsTxt=entries.map(textOf).join(' ');
  assert.ok(boidsTxt.includes('Dron takımım')&&boidsTxt.includes('Final projem'));
  const ruleCards=boids.find('swarmRuleCard');
  assert.equal(ruleCards.length,3);
  assert.equal(ruleCards.filter(n=>n.props['data-focus']==='true').length,1);
  const rulesTxt=ruleCards.map(textOf).join(' ');
  assert.ok(rulesTxt.includes('Mesafeni koru')&&rulesTxt.includes('Aynı yöne uç')&&rulesTxt.includes('Takıma yakın kal'));

  // 2. Fırtınadan kaç: question wording & no pre-flight zero-collision success
  const avoid=rt.render('swarm/avoid');
  const avoidTxt=avoid.find('panel').map(textOf).join(' ');
  assert.ok(avoidTxt.includes('Tehlikeden ne kadar uzakta dönsün?'));
  assert.ok(avoidTxt.includes('Uçuşu dene'));
  assert.ok(avoidTxt.includes('Uçuş yapılmadan sıfır çarpışma başarı sayılmaz'));
  assert.equal(rt.Academy.done(rt.student.labs[11],1),false);

  // 3. Kurtarma görevi: 4 ordered steps & 4 individually marked targets
  const rescue=rt.render('swarm/rescue');
  const stepCards=rescue.find('swarmStepCard');
  assert.equal(stepCards.length,4);
  const stepOrder=stepCards.map(textOf);
  assert.ok(stepOrder[0].includes('Sensör')&&stepOrder[1].includes('Mesafe')&&stepOrder[2].includes('Görev paylaşımı')&&stepOrder[3].includes('Simülasyon'));
  assert.equal(rescue.find('swarmIdx').length,4);

  // 5. Sürü boyutu: auto-recorded table + two separate transition cards
  const scale=rt.render('swarm/scale');
  assert.equal(scale.find('swarmScaleTable').length,1);
  const scaleTxt=scale.find('swarmDeltaRow').map(textOf).join(' ');
  assert.ok(scaleTxt.includes('2 → 8')&&scaleTxt.includes('8 → 14'));

  // 6. Tek vs Sürü: no pre-run warn/good tags and no graduation question/answer before race
  const duel=rt.render('swarm/duel');
  const tags=duel.find('tag');
  assert.equal(tags.length,2);
  assert.ok(tags.every(n=>n.props.className==='tag'));
  const duelTxt=duel.find('panel').map(textOf).join(' ');
  assert.ok(!duelTxt.includes('Mezuniyet sorusu'));
});

test('swarm · #swarm/architect direct route, 5 isolated drafts, reload persistence & profile isolation',()=>{
  const rt=runtime();
  // Direct final project link opens K13Final with all 5 topics
  const arch=rt.render('swarm/architect');
  assert.equal(arch.find('k13topics').length,1);
  assert.equal(rt.topics.length,5);
  for(const t of rt.topics){
    assert.equal(t.samples.length,7);
    for(const sample of t.samples)assert.equal(sample.split('|').length,2);
  }
  assert.ok(rt.topics[0].samples[0].startsWith('Öğrenciler şişeleri yanlış kutuya atıyor'));

  // Create distinct drafts for all 5 topics on Ada, plus one completed report
  const labA=rt.student.labs[11];
  const first={mask:7,limit:1},second={mask:7,limit:2};
  const drafts={};
  rt.topics.forEach((t,i)=>{
    drafts[t.id]=rt.draft({
      step:i===0?6:Math.min(i,5),
      problem:`Taslak ${t.id} problemi özel metin`,
      mask:7,limit:2,first,second,choice:1,
      reason:`${t.id} sürüm seçimi açıklaması`,
      guard:t.safe,
      ethics:`İnsan kontrolü ${t.id} hatalarını önler`,
      pitch:`Yeni ${t.id} denemesi yapacağım`,
      updated:1000+i
    });
  });
  labA.final13={active:'recycle',drafts,reports:{recycle:drafts.recycle}};

  // Reload / validate preserves all 5 drafts and report
  const reloaded=rt.validate(JSON.parse(JSON.stringify(rt.state)));
  const reloadedLabA=reloaded.users.Ada.labs[11];
  assert.equal(Object.keys(reloadedLabA.final13.drafts).length,5);
  for(const t of rt.topics){
    assert.equal(reloadedLabA.final13.drafts[t.id].problem,`Taslak ${t.id} problemi özel metin`);
  }
  assert.equal(rt.reports(reloadedLabA).length,1);

  // Separate profile (Ece) never sees Ada's drafts or portfolio reports
  const freshEce=runtime().student;
  rt.state.users.Ece=freshEce;
  rt.state.who='Ece';
  assert.equal(rt.reports(rt.state.users.Ece.labs[11]).length,0);
  const archB=rt.render('swarm/architect');
  assert.ok(!archB.find('k13project').map(textOf).join(' ').includes('Taslak recycle problemi'));
});
