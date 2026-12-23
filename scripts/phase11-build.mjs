// Phase 11 build wiring: inject assessment engine + upgraded K11Quiz modal
// and mount Bloom cognitive / misconception insight cards in Student & Teacher dashboards.
export function wire11(app, read, outcomeTable = {}) {
  function once(anchor, replacement) {
    if (app.split(anchor).length !== 2) throw Error('Phase 11 boundary changed: ' + anchor);
    app = app.replace(anchor, () => replacement);
  }

  const start = 'function K8Goal({guide,mission})';
  const seed = 'const k11OutcomeTable=' + JSON.stringify(outcomeTable).replaceAll('<', '\\u003c') + ';\n';
  once(start, seed + ['src/data/phase11.js', 'src/features/phase11.js'].map(read).join('\n') + '\n' + start);

  // Swap lab quiz modal from gF to K11Quiz (passing mission selector `_` for 1-click remediation)
  const quizMount = 'l===`quiz`&&W.jsx(gF,{close:g})';
  once(quizMount, 'l===`quiz`&&W.jsx(K11Quiz,{close:g,select:_})');

  // Mount Student Bloom + Calibration card inside P5OutcomesView right before Lab-by-Lab section
  const stuAnchor = 'W.jsx("h3", { children: G("Laboratuvar Bazlı İlerleme ve Başarı|Lab-by-Lab Progress & Mastery") })';
  const stuSection = 'W.jsxs("section", {\n        className: "p5Card",\n        children: [\n          W.jsxs("div", {\n            className: "p5HeadRow",\n            children: [\n              ' + stuAnchor;
  once(stuSection, 'W.jsx(K11StudentAssessmentCard, { labFilter }),\n      ' + stuSection);

  // Mount Teacher Bloom + Distractor Misconception Radar at the end of P5ClassAnalyticsView
  const teacherTail = 'Sınıf testlerinde hata yoğunlaşan konulara ait kavram yanılgıları burada otomatik önerilir.|Relevant misconceptions surface automatically when quiz errors cluster in a lab.") })\n                ]\n              })\n            ]\n          })\n        ]\n      })\n    ]\n  });\n}';
  once(
    teacherTail,
    'Sınıf testlerinde hata yoğunlaşan konulara ait kavram yanılgıları burada otomatik önerilir.|Relevant misconceptions surface automatically when quiz errors cluster in a lab.") })\n                ]\n              })\n            ]\n          })\n        ]\n      }),\n      W.jsx(K11TeacherAssessmentCard, { rows, labFilter, studentFilter, rangeFilter })\n    ]\n  });\n}'
  );

  return app;
}
