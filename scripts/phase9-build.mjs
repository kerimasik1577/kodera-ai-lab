// These controllers are bundled in app-base. Match their existing verdicts exactly,
// including the cases where a correct individual answer is only partial progress.
export function wire9(app,read){
  function once(anchor,replacement){
    if(app.split(anchor).length!==2)throw Error('Phase 9 boundary changed: '+anchor);
    app=app.replace(anchor,()=>replacement);
  }
  const start='function K8Goal({guide,mission})';
  once(start,['src/data/phase9.js','src/features/phase9.js'].map(read).join('\n')+'\n'+start);
  const update='u:function(e={},t=null,n=null,r=null){if(b){';
  once(update,update+'if(t)k9Observe(b,t,n,e);');
  const claim='t({caseLog:{...e.caseLog,';
  const evidence='t({shelf:u,evidence:l},`cite`';
  once(claim,'k9Check(e,2,r);'+claim);
  once(evidence,'k9Check(e,3,r);'+evidence);
  const edit='i({data:a},`edit`,null,SF(o)';
  once(edit,'k9Label(r,e===o%4);'+edit);
  const drag='i({data:r.data.map(n=>n[0]===e?[e,t,n[2]||0]:n)},`edit`)';
  once(drag,'(k9Label(r,t===e%4),'+drag+')');
  const manual='_d(e===k%4?1:3),i({data:[...r.data,[k,e,1]]';
  once(manual,'k9Label(r,e===k%4),'+manual);
  return app;
}
