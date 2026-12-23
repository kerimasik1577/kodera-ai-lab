// Phase 12 build wiring: inject visual legend & camera helpers, mount K12StageBar
// and Wide Stage Focus toggle inside K8Lab (covering all 12 labs).
export function wire12(app, read) {
  function once(anchor, replacement) {
    if (app.split(anchor).length !== 2) throw Error('Phase 12 boundary changed: ' + anchor);
    app = app.replace(anchor, () => replacement);
  }

  const start = 'function K8Goal({guide,mission})';
  once(start, ['src/data/phase12.js', 'src/features/phase12.js'].map(read).join('\n') + '\n' + start);

  // Add wide-stage focus state & Escape exit inside K8Lab + mount K12StageBar cleanly inside .k8stage
  const labState = "const [panel,setPanel]=x.useState(activity||'');";
  once(
    labState,
    labState + "\n  const [wide,setWide]=x.useState(false);\n  x.useEffect(()=>{if(!wide)return;const onKey=e=>{if(e.key==='Escape')setWide(false)};window.addEventListener('keydown',onKey);return ()=>window.removeEventListener('keydown',onKey)},[wide]);\n  x.useEffect(()=>{setWide(false)},[slug]);"
  );

  once(
    "return h('div',{className:'k8lab'},",
    "return h('div',{className:'k8lab'+(wide?' k12wide':'')},"
  );

  once(
    "h('div',{className:'k8stage'},mode?h(aF,{mode}):",
    "h('div',{className:'k8stage'},!mode&&h(K12StageBar,{slug,wide,project:lab===11&&mission===3,onToggleWide:()=>setWide(v=>!v)}),mode?h(aF,{mode}):"
  );

  return app;
}
