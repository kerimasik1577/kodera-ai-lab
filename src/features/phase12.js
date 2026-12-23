// Phase 12 — Unified Interactive Stage Bar (Visual Legend, Live Mode Telemetry, Wide Stage Focus)
// and Accessible 3D Camera Helpers (Zoom In/Out, Reset, Double-Click, Keyboard Orbit, Ctrl+Wheel).

function k12AttachCamera(dom, api, opts) {
  if (!dom || !api) return () => {};
  const useDbl = !(opts && opts.dblclick === false);
  const onDblClick = () => { if (useDbl) api.reset?.(); };
  const onWheel = ev => {
    if (!ev.ctrlKey && !ev.metaKey) return;
    ev.preventDefault();
    api.zoom?.(ev.deltaY > 0 ? 1.12 : 0.89);
  };
  const onKeyDown = ev => {
    if (ev.key === 'ArrowLeft') { ev.preventDefault(); api.nudge?.(-0.22, 0); }
    else if (ev.key === 'ArrowRight') { ev.preventDefault(); api.nudge?.(0.22, 0); }
    else if (ev.key === 'ArrowUp') { ev.preventDefault(); api.nudge?.(0, 0.14); }
    else if (ev.key === 'ArrowDown') { ev.preventDefault(); api.nudge?.(0, -0.14); }
    else if (ev.key === '+' || ev.key === '=') { ev.preventDefault(); api.zoom?.(0.88); }
    else if (ev.key === '-' || ev.key === '_') { ev.preventDefault(); api.zoom?.(1.14); }
    else if (ev.key === '0' || ev.key === 'r' || ev.key === 'R') { ev.preventDefault(); api.reset?.(); }
  };
  dom.tabIndex = 0;
  dom.addEventListener('dblclick', onDblClick);
  dom.addEventListener('wheel', onWheel, { passive: false });
  dom.addEventListener('keydown', onKeyDown);
  return () => {
    dom.removeEventListener('dblclick', onDblClick);
    dom.removeEventListener('wheel', onWheel);
    dom.removeEventListener('keydown', onKeyDown);
  };
}

function K12CamTools({ apiRef, onResetExtra }) {
  const hEl = x.createElement;
  return hEl('div', { className: 'k12camTools', role: 'group', 'aria-label': G('Kamera kontrolleri|Camera controls') },
    hEl('button', {
      type: 'button',
      className: 'k12camBtn',
      title: G('Yakınlaş (+)|Zoom in (+)'),
      'aria-label': G('Yakınlaş|Zoom in'),
      onClick: () => apiRef.current?.zoom?.(0.86)
    }, '+'),
    hEl('button', {
      type: 'button',
      className: 'k12camBtn',
      title: G('Uzaklaş (−)|Zoom out (−)'),
      'aria-label': G('Uzaklaş|Zoom out'),
      onClick: () => apiRef.current?.zoom?.(1.16)
    }, '−'),
    hEl('button', {
      type: 'button',
      className: 'k12camBtn',
      title: G('Kamera açısını sıfırla (0)|Reset camera view (0)'),
      'aria-label': G('Kamera açısını sıfırla|Reset camera view'),
      onClick: () => { apiRef.current?.reset?.(); onResetExtra?.(); }
    }, '↺'));
}

function K12StageBar({ slug, wide, onToggleWide, project }) {
  const hEl = x.createElement;
  const [legendOpen, setLegendOpen] = x.useState(() => !(typeof window !== 'undefined' && window.matchMedia?.('(max-width:760px)')?.matches));
  if (k6Projection) return null;
  if(project)return hEl('div',{className:'k13bar'},
    hEl('small',null,G('12. hafta · Akıllı Sistem Mucidi|Week 12 · Smart System Inventor')),
    hEl('button',{type:'button',className:'k12wideBtn','aria-pressed':wide,onClick:onToggleWide},
      G(wide?'← Standart görünüm|← Standard view':'⤢ Geniş sahne|⤢ Wide stage')));
  const spec = k12LabVisuals[slug];
  if (!spec) return null;

  const flat = k7FlatView();
  const cbPalette = !!U.settings?.palette6;
  const cue = flat ? spec.cue2D : spec.cue3D;
  const speedTag = k6Time.paused
    ? G('Duraklatıldı|Paused')
    : k6Time.rate !== 1
      ? k6Time.rate + '×'
      : '';

  return hEl('div', { className: 'k12bar', role: 'region', 'aria-label': G('Sahne görsel anahtarı ve kontrolleri|Stage visual legend and controls') },
    hEl('div', { className: 'k12barTop' },
      hEl('button', {
        type: 'button',
        className: 'k12legToggle',
        'aria-expanded': legendOpen,
        onClick: () => setLegendOpen(v => !v)
      }, G('Görsel anahtar|Visual key'), legendOpen ? ' −' : ' +'),
      legendOpen && hEl('ul', { className: 'k12legend' },
        spec.legend.map(([sym, col, cbCol, label], idx) =>
          hEl('li', { key: idx, className: 'k12legItem' },
            hEl('span', {
              className: 'k12swatch',
              'aria-hidden': true,
              style: { color: cbPalette ? cbCol : col, borderColor: cbPalette ? cbCol : col }
            }, sym),
            hEl('span', null, G(label))))),
      hEl('div', { className: 'k12barRight' },
        spec.has3D && hEl('span', { className: 'k12modeTag ' + (flat ? 'is2d' : 'is3d') },
          flat ? G('2B Sahne|2D View') : G('3B Sahne|3D View')),
        speedTag && hEl('span', { className: 'k12modeTag isRate' }, speedTag),
        cbPalette && hEl('span', { className: 'k12modeTag isCb' }, G('Yüksek ayrım|CB palette')),
        typeof onToggleWide === 'function' && hEl('button', {
          type: 'button',
          className: 'k12wideBtn' + (wide ? ' isActive' : ''),
          'aria-pressed': !!wide,
          onClick: onToggleWide
        }, G(wide ? '← Standart görünüm|← Standard view' : '⤢ Geniş sahne|⤢ Wide stage')))),
    hEl('small', { className: 'k12cue' }, G(cue)));
}
