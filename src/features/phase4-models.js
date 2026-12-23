// Domain calculations are independent of rendering and student storage.
function koderaPracticeModels(lib) {
  const clamp = (x,lo,hi) => Math.max(lo,Math.min(hi,x));
  const count = (items,fn) => items.filter(fn).length;
  const sum = a => a.reduce((v,n)=>v+n,0);
  const pct = (n,d) => Math.round(100*n/d);

  function swarm({fleet,sensor,battery}) {
    const cost = [2,8][fleet]+[0,2,2][sensor]+[0,2,4][battery];
    const plan = {strategy:fleet?'parallel':'single',sensorOn:sensor>0,
      avoidRadius:[0.75,0.75,1.6][sensor],maxSteps:[40,55,96][battery]};
    // No flights are reported for a design that cannot be purchased.
    const flight = cost<=12 ? lib.__KODERA_SWARM__.simulateRescueMission(plan) : null;
    return {cost,plan,flight,pass:!!flight && flight.rescuedCount===4 && flight.collisions===0};
  }

  function sound({noise,sample,guess}) {
    const snd=lib.__KODERA_SND__;
    const ids=snd.COMMANDS.map(c=>c.id);
    // Six held-out spectra, never passed to the classifier as templates.
    const clean=snd.evaluateCommandBatch(snd.TEST_UTTERANCES,ids,0);
    const test=snd.evaluateCommandBatch(snd.TEST_UTTERANCES,ids,noise/100);
    const item=test.items[sample];
    return {clean,test,item,pass:guess===ids.indexOf(item.expected)};
  }

  function diff({mode,value}) {
    const df=lib.__KODERA_DIFF__;
    const settings=[['seed',[101,207,313]],['steps',[3,10,20]],['cfg',[3,8,16]]];
    const [variable,options]=settings[mode];
    const base={seed:101,steps:20,cfg:8};
    function draw(set){
      const {seed,steps,cfg}=set;
      const dots=df.computeDiffusedCloud('rocket','rocket',0,20-steps,cfg,seed,'original');
      const ref=df.computeDiffusedCloud('rocket','rocket',0,0,8,seed,'original');
      const error=sum(dots.map((p,i)=>Math.hypot(p.x-ref[i].x,p.y-ref[i].y,p.z-ref[i].z)))/dots.length;
      const quality=df.evaluateCfgQuality(cfg);
      return {...set,dots,quality,error,score:Math.round(quality.score/(1+error))};
    }
    const a=draw(base), b=draw({...base,[variable]:options[value]});
    const same=a.dots.every((p,i)=>['x','y','z','c','s'].every(k=>p[k]===b.dots[i][k]));
    return {a,b,same,variable,options,pass:b.score>=90};
  }

  function galaxy({groups,outlier,k,reveal}) {
    const points=[[12,21],[62,78],[52,15],[28,30],[74,25],[86,78],[11,45],[74,57],[52,38]];
    if(outlier)points.push([9,87]);
    const xyz=points.map(([x,y])=>({x,y,z:0}));
    const fit=n=>lib.__KODERA_GAL__.runKMeansFull(xyz,n,'smart',77,30);
    const runs=[2,3,4].map(fit);
    // Compare pairs, so changing the names of groups never changes agreement.
    const r=runs[k], ready=points.every((p,i)=>groups[i]>=0);
    let agree=0,total=0;
    points.forEach((v,i)=>{for(let j=0;j<i;j++){
      total++;
      if((groups[i]===groups[j])===(r.assignments[i]===r.assignments[j]))agree++;
    }});
    const canCompare=ready && new Set(groups.slice(0,points.length)).size>=2;
    return {points,runs,r,ready,agree,total,canCompare,pass:canCompare && reveal===1};
  }

  // Case file for a fictional school. Equal eligibility, different access to transport.
  function fair({proxy,review,privacy,ruling,reason}) {
    const records=[[85,1],[74,1],[71,1],[68,1],[62,1],[53,0],[85,1],[74,0],[71,0],[68,0],[62,0],[53,1]];
    const rows=records.map(([score,near],i)=>{
      const eligible=score>=70, auto=score+(proxy?(near?8:-8):0)>=70;
      const manual=!!review && Math.abs(score-70)<=8;
      return {i,score,near,eligible,auto,manual,admit:manual?eligible:auto};
    });
    const stats=[rows.slice(0,6),rows.slice(6)].map(g=>({
      admitted:count(g,r=>r.admit),missed:count(g,r=>r.eligible&&!r.admit),
      falseYes:count(g,r=>!r.eligible&&r.admit),reviewed:count(g,r=>r.manual)
    }));
    const gap=pct(Math.abs(stats[0].admitted-stats[1].admitted),6);
    const safe=!proxy && !!review && !privacy && !gap && stats.every(s=>!s.missed&&!s.falseYes);
    return {rows,stats,gap,safe,pass:safe && ruling===1 && reason===2};
  }

  // The same image can be authentic while its caption is wrong.
  function detective({caseId,opened,verdict}) {
    const primary=!!(opened&2), independent=!!(opened&4);
    const expected=primary && independent ? [1,2,0][caseId] : 0;
    return {expected,pass:primary && independent && verdict===expected};
  }

  // One sigmoid neuron. A second, spurious feature (sticker) changes sign at test time.
  function brain({weight,sticker,epochs}) {
    const train=[-1,-.7,-.25,.25,.7,1].map(a=>[a,Math.sign(a),+(a>0)]);
    const test=[-.9,-.6,-.35,.35,.6,.9].map(a=>[a,-Math.sign(a),+(a>0)]);
    let w=weight, v=0;
    const predict=([a,b])=>1/(1+Math.exp(-(w*a+v*b)));
    const loss=set=>sum(set.map(row=>-Math.log(row[2]?predict(row):1-predict(row))))/set.length;
    const gradient=i=>sum(train.map(row=>(predict(row)-row[2])*row[i]))/train.length;
    const history=[];
    for(let t=0;t<=epochs;t++){
      const dw=-0.8*gradient(0),dv=sticker?-0.8*gradient(1):0;
      history.push({w,v,dw,dv,loss:loss(train),testLoss:loss(test)});
      if(t<epochs){w+=dw;v+=dv}
    }
    const accuracy=set=>count(set,r=>+(predict(r)>=.5)===r[2]);
    return {history,last:history[epochs],train:accuracy(train),test:accuracy(test),p:predict(test[4]),
      pass:epochs>0 && accuracy(test)===6 && history[epochs].loss<history[0].loss};
  }

  function training({metals,wrong,object}) {
    // Two material classes, one magnetic response feature, three-neighbour vote.
    const set=[9,18,28,43,...[72,61,84,92].slice(0,metals)].map((x,i)=>({x,y:+(i>=4 && !(wrong&&i===4))}));
    const test=[13,32,41,57,70,89].map((x,i)=>{
      const near=[...set].sort((a,b)=>Math.abs(x-a.x)-Math.abs(x-b.x)).slice(0,3);
      const pred=+(sum(near.map(n=>n.y))>=2), actual=+(i>=3);
      return {x,near,actual,pred,ok:pred===actual};
    });
    const correct=count(test,r=>r.ok);
    return {set,test,correct,selected:test[object],pass:correct===test.length && !wrong};
  }

  function rl({reward,repeat,explore}) {
    const R=lib.__KODERA_RL__;
    function agent(starReward,repeatableStars,epsilon){
      const opt={starReward,repeatableStars,epsilon,seed:123,goalReward:30,stepCost:-1,maxSteps:42};
      const {Q,history}=R.trainEpisodes(R.HACK_MAP,null,90,opt);
      return {...R.runGreedyRollout(R.HACK_MAP,Q,opt),wins:count(history,h=>h.goal),
        visited:new Set(history.flatMap(h=>h.path)).size};
    }
    const a=agent(8,true,.2),b=agent(reward,!!repeat,explore/100);
    return {a,b,grid:R.HACK_MAP,pass:b.goal&&!b.hazards};
  }

  function city({weather,drift,threshold}) {
    const rows=[93,79,67,54,45,34,22,12].map((base,i)=>{
      const obstacle=i<4;
      const signal=clamp(base+drift+(obstacle?-1:1)*[0,7,16][weather],0,100);
      const brake=signal>=threshold;
      return {base,obstacle,signal,brake,fp:brake&&!obstacle,fn:!brake&&obstacle};
    });
    const fp=count(rows,r=>r.fp),fn=count(rows,r=>r.fn);
    return {rows,fp,fn,pass:!fn && fp<=1};
  }

  // A small count-based predictor and a transparent local document retrieval exercise.
  function llm({topic,context,stage,prediction,source,answer}) {
    const corpus=[[0,0],[0,0],[0,1],[1,1],[1,1],[1,1],[1,0]];
    const rows=corpus.filter(([club])=>!context || club===topic);
    const breakdown=[0,1].filter(club=>!context || club===topic).map(club=>({
      club,counts:[0,1].map(day=>count(rows,r=>r[0]===club && r[1]===day))
    }));
    const votes=[0,1].map(day=>sum(breakdown.map(v=>v.counts[day])));
    const next=+(votes[1]>votes[0]);
    const docs=[{club:0,day:2},{club:1,day:0},{club:0,day:1,old:true}];
    const retrieved=docs.find(d=>d.club===topic&&!d.old);
    const match=docs[source]===retrieved;
    return {breakdown,votes,next,docs,retrieved,match,pass:stage===3 && match && answer===retrieved.day};
  }

  function social({left,right,diversity}) {
    function feed(events){
      const scores=[0,0,0,0],counts=[0,0,0,0];
      for(const [topic,watch] of events)scores[topic]+=[-1,1,4][watch];
      const order=[];
      for(let n=0;n<12;n++){
        const rank=scores.map((s,i)=>s-counts[i]*(.25+diversity*1.5));
        const pick=rank.indexOf(Math.max(...rank));
        counts[pick]++;order.push(pick);
      }
      return {scores,counts,order,unique:new Set(order).size,share:pct(Math.max(...counts),12)};
    }
    const a=feed(left),b=feed(right);
    return {a,b,pass:left.length>0&&right.length>0&&a.unique===4&&b.unique===4};
  }
  return {swarm,sound,diff,galaxy,fair,detective,brain,training,rl,city,llm,social};
}
