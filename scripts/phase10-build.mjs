// Phase 10 build wiring: inject 72-mission pedagogical data + UI into K8Rail and Mission Picker.
export function wire10(app, read) {
  function once(anchor, replacement) {
    if (app.split(anchor).length !== 2) throw Error('Phase 10 boundary changed: ' + anchor);
    app = app.replace(anchor, () => replacement);
  }
  const start = 'function K8Goal({guide,mission})';
  once(start, ['src/data/phase10.js', 'src/features/phase10.js'].map(read).join('\n') + '\n' + start);

  // Mount K10MissionMeta right above K9Coach inside K8Rail (hidden in free discovery & Smart Board)
  const railCoach = '!mode?h(K9Coach,{n,steps,mission:missions[n],show,paused,initialHint:hint,select,key:ff[lab]+\'-\'+n}):h(x.Fragment,null,';
  once(
    railCoach,
    '!mode?h(x.Fragment,null,h(K10MissionMeta,{slug:ff[lab],labIdx:lab,n}),h(K9Coach,{n,steps,mission:missions[n],show,paused,initialHint:hint,select,key:ff[lab]+\'-\'+n}),h(K10Predict,{slug:ff[lab],n,done:complete,show,key:\'p-\'+ff[lab]+\'-\'+n})):h(x.Fragment,null,'
  );

  // Enrich the Mission Picker dialog rows with stage, Bloom level, outcome badge and curiosity hook
  const pickerRow = 'W.jsxs(`button`,{className:`listMission `+(m===r?`here`:``),onClick:()=>_(r),children:[W.jsx(`span`,{className:`dotN `+(gf(n,r)?`yes`:``),children:gf(n,r)?W.jsx(H,{}):r+1}),W.jsxs(`span`,{children:[W.jsx(`b`,{children:G(e)}),` · `,r<4?50:25,` XP`,W.jsx(`small`,{children:G(t)})]}),W.jsx(dt,{})]})';
  once(
    pickerRow,
    'W.jsx(K10PickerRow,{index:r,title:e,desc:t,done:gf(n,r),active:m===r,onSelect:_})'
  );

  return app;
}
