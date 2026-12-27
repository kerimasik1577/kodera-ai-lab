// Evidence is recomputed from the recorded decisions. Never trust imported totals.
function k13Count(mask){return (mask&1)+((mask>>1)&1)+((mask>>2)&1)}
function k13Valid(c){
  return Number.isInteger(c?.mask)&&c.mask>=1&&c.mask<=7&&k13Count(c.mask)>=2&&
    Number.isInteger(c.limit)&&c.limit>0&&c.limit<=k13Count(c.mask);
}
function k13Same(a,b){return !!a&&!!b&&a.mask===b.mask&&a.limit===b.limit}
function k13Trial(topic,config){
  if(!k13Valid(config))return null;
  const rows=Array.from(topic.truth,(y,id)=>{
    const count=k13Count(id&config.mask),yes=count>=config.limit,actual=y==='1';
    return {id,count,yes,actual,ok:yes===actual};
  });
  const extra=rows.filter(r=>r.yes&&!r.actual).length,miss=rows.filter(r=>!r.yes&&r.actual).length;
  return {rows,extra,miss,right:rows.length-extra-miss};
}
function k13Text(v){return typeof v==='string'?v.slice(0,200):''}
function k13Sentence(v){
  return new Set((k13Text(v).toLowerCase().match(/[\p{L}]{2,}/gu)||[])).size>=3;
}
function k13Draft(raw){
  const config=c=>k13Valid(c)?{mask:c.mask,limit:c.limit}:null;
  const first=config(raw?.first),second=config(raw?.second);
  return {
    step:Number.isInteger(raw?.step)&&raw.step>=0&&raw.step<7?raw.step:0,
    problem:k13Text(raw?.problem), mask:Number.isInteger(raw?.mask)&&raw.mask>=0&&raw.mask<=7?raw.mask:0,
    limit:config(raw)?.limit||0, first,second:first&&!k13Same(first,second)?second:null,
    choice:raw?.choice===1?1:raw?.choice===0?0:-1,reason:k13Text(raw?.reason),
    guard:[0,1,2].includes(raw?.guard)?raw.guard:-1, ethics:k13Text(raw?.ethics),pitch:k13Text(raw?.pitch),
    updated:Number.isSafeInteger(raw?.updated)?raw.updated:0
  };
}
function k13Checks(topic,d){
  const a=k13Trial(topic,d.first),b=k13Trial(topic,d.second);
  const selected=[a,b][d.choice];
  return [k13Sentence(d.problem),k13Count((d.first||d).mask)>=2,k13Valid(d.first||d),!!a,
    !!(a&&b&&k13Same(d,d.second)&&selected&&selected.right>=6&&k13Sentence(d.reason)),
    d.guard===topic.safe&&k13Sentence(d.ethics),k13Sentence(d.pitch)];
}
function k13Ready(topic,d){return k13Checks(topic,d).every(Boolean)}
function k13Report(topic,raw){
  const d=k13Draft(raw);
  return d.updated>0&&k13Ready(topic,d)?d:null;
}
function k13Outcome(topic,raw){
  const rep=topic&&k13Report(topic,raw);
  if(!rep)return null;
  const a=k13Trial(topic,rep.first),b=k13Trial(topic,rep.second);
  if(!a||!b)return null;
  return {
    topicId:topic.id,
    choice:rep.choice,
    updated:rep.updated,
    rightA:a.right,extraA:a.extra,missA:a.miss,limitA:rep.first.limit,signalsA:k13Count(rep.first.mask),
    rightB:b.right,extraB:b.extra,missB:b.miss,limitB:rep.second.limit,signalsB:k13Count(rep.second.mask)
  };
}
function k13Reports(state){
  return k13Topics.map(t=>[t,k13Report(t,state?.final13?.reports?.[t.id])]).filter(pair=>pair[1]);
}
function k13Merge(left,right){
  const drafts={},reports={};
  for(const t of k13Topics){
    for(const source of [left,right]){
      const draft=k13Draft(source?.drafts?.[t.id]),report=k13Report(t,source?.reports?.[t.id]);
      if(draft.updated>0&&draft.updated>=(drafts[t.id]?.updated||0))drafts[t.id]=draft;
      if(report&&report.updated>=(reports[t.id]?.updated||0))reports[t.id]=report;
    }
  }
  const active=[right?.active,left?.active].find(id=>k13Topics.some(t=>t.id===id&&drafts[id]));
  return {active:active||'',drafts,reports};
}
