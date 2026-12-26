/*
 * Kodera AI Lab — Real-Time Three.js 3D WebGL Neon Spectrogram Mountain (Lab 8: Ses Dalgası & Müzik AI)
 *
 * Renders:
 *   - Glowing circular white-and-magenta studio pedestal + pastel lavender / cosmic midnight sky
 *   - 12 frequency bands x 9 animated time slices = 108 glossy 3D crystal equalizer bars forming a live 3D mountain!
 *   - Translucent glowing filter curtain rails showing active lowCut..highCut band-pass zone
 *   - Pulsing 3D acoustic halo ring floating above the active frequency peak + live 3D labels + Expand toggle
 */

function snd3DStage({
  spectrum = [],
  lowCut = 0,
  highCut = 11,
  showFilter = !1,
  hideBands = !1,
  showHz = !1,
  pulseId = 0,
  compact = !1,
  expanded = !1,
  onToggleExpand = null,
  badgeText = "",
  storyText = ""
}) {
  let mountRef = x.useRef(null);
  let camApiRef = x.useRef(null);
  let lblLowRef = x.useRef(null);
  let lblMidRef = x.useRef(null);
  let lblHighRef = x.useRef(null);

  let [camMode, setCamMode] = x.useState(0); // 0: 3B Dağ, 1: Yakın, 2: Üstten
  let [showLabels, setShowLabels] = x.useState(!compact);
  let [webglFailed, setWebglFailed] = x.useState(!1);

  let stateRef = x.useRef({ spectrum: spectrum, lowCut: lowCut, highCut: highCut, showFilter: showFilter, camMode: camMode, showLabels: showLabels });
  stateRef.current = { spectrum: spectrum, lowCut: lowCut, highCut: highCut, showFilter: showFilter, camMode: camMode, showLabels: showLabels };

  let historyRef = x.useRef(Array.from({ length: 9 }, () => new Array(12).fill(0.12)));
  let lastPulseRef = x.useRef(pulseId);

  // Push new spectrum row into the scrolling 3D spectrogram mountain whenever spectrum or pulseId changes
  x.useEffect(() => {
    if (spectrum && spectrum.length === 12) {
      let prev = historyRef.current;
      let next = [spectrum.slice()].concat(prev.slice(0, 8));
      historyRef.current = next;
      lastPulseRef.current = pulseId;
    }
  }, [spectrum, pulseId]);

  x.useEffect(() => {
    let container = mountRef.current;
    if (!container || k6Flat() || webglFailed) return;

    let renderer;
    try {
      renderer = new mT({ antialias: !k6Low(), alpha: !1, powerPreference: "high-performance" });
    } catch {
      setWebglFailed(!0);
      return;
    }

    let darkMode = !!U.settings.dark;
    renderer.shadowMap.enabled = !k6Low();
    renderer.shadowMap.type = 1;
    renderer.domElement.className = "rl3DCanvas nn3DCanvas";
    renderer.domElement.style.touchAction = "none";
    container.innerHTML = "";
    container.append(renderer.domElement);

    let scene = new c2();
    let bgHex = darkMode ? 0x130824 : 0xf4e4f7;
    scene.background = new Q(bgHex);
    scene.fog = new s2(bgHex, 20, 48);

    let camera = new vx(compact ? 42 : 40, 1.45, 0.1, 100);

    let hemi = new ox(darkMode ? 0xf0abfc : 0xfff5fd, darkMode ? 0x241140 : 0xc09ad8, darkMode ? 1.15 : 1.45);
    let keyLight = new Cx(0xfff7f2, darkMode ? 1.55 : 1.85);
    keyLight.position.set(7.5, 14, 9);
    keyLight.castShadow = !0;
    keyLight.shadow.mapSize.set(1024, 1024);
    Object.assign(keyLight.shadow.camera, { left: -7, right: 7, top: 7, bottom: -7, near: 2, far: 30 });
    keyLight.shadow.camera.updateProjectionMatrix();

    let rimLight = new Cx(0xe879f9, darkMode ? 1.1 : 0.7);
    rimLight.position.set(-8, 7, -7);
    scene.add(hemi, keyLight, keyLight.target, rimLight);

    // Lavender-rose studio sky dome matching snd-cover.webp
    let skyGeo = new Cb(40, 24, 16);
    let skyMat = new o8({
      side: 1,
      depthWrite: !1,
      uniforms: {
        topCol: { value: new Q(darkMode ? 0x0b051c : 0xc497e8) },
        midCol: { value: new Q(darkMode ? 0x241042 : 0xebd0f5) },
        botCol: { value: new Q(darkMode ? 0x140826 : 0xf8ebfb) }
      },
      vertexShader: "varying vec3 vPos; void main(){ vPos = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
      fragmentShader:
        "uniform vec3 topCol; uniform vec3 midCol; uniform vec3 botCol; varying vec3 vPos; void main(){ float h = normalize(vPos).y; vec3 col = h > 0.0 ? mix(midCol, topCol, pow(h, 0.65)) : mix(midCol, botCol, clamp(-h * 2.5, 0.0, 1.0)); gl_FragColor = vec4(col, 1.0); }"
    });
    scene.add(new E3(skyGeo, skyMat));

    // Glowing white-and-magenta circular pedestal
    let pedestal = new Ey();
    let pedBase = new E3(new _b(4.65, 4.9, 0.36, 56), new c8({ color: darkMode ? 0x251442 : 0xfcf8ff, shininess: 72 }));
    pedBase.position.y = -0.34;
    pedBase.receiveShadow = !0;
    let pedRing = new E3(new wb(4.78, 0.072, 10, 64), new m3({ color: 0xe879f9, transparent: !0, opacity: 0.88 }));
    pedRing.rotation.x = Math.PI / 2;
    pedRing.position.y = -0.32;
    let pedRing2 = new E3(new wb(4.18, 0.052, 10, 64), new m3({ color: 0x38bdf8, transparent: !0, opacity: 0.72 }));
    pedRing2.rotation.x = Math.PI / 2;
    pedRing2.position.y = -0.14;
    let pedTray = new E3(new gb(6.2, 0.16, 4.9), new c8({ color: darkMode ? 0x1b0e36 : 0xe9d8f5, shininess: 48 }));
    pedTray.position.y = -0.06;
    pedTray.receiveShadow = !0;
    pedestal.add(pedBase, pedRing, pedRing2, pedTray);
    scene.add(pedestal);

    // 12 Frequency Bands x 9 Time Slices = 108 glossy crystal 3D equalizer bars
    let ROWS = 9;
    let COLS = 12;
    let barGeo = new gb(0.38, 1.0, 0.38);
    let bandPalette = [0x06b6d4, 0x0ea5e9, 0x3b82f6, 0x6366f1, 0x8b5cf6, 0xa855f7, 0xc026d3, 0xd946ef, 0xec4899, 0xf43f5e, 0xf97316, 0xfbbf24];
    let bars = [];
    let barsRoot = new Ey();
    scene.add(barsRoot);

    for (let r = 0; r < ROWS; r++) {
      let rowBars = [];
      let bz = 1.85 - r * 0.46;
      let fade = 1 - r * 0.085;
      for (let c = 0; c < COLS; c++) {
        let bx = (c - 5.5) * 0.48;
        let mat = new c8({
          color: bandPalette[c],
          emissive: bandPalette[c],
          emissiveIntensity: 0.28 * fade,
          shininess: 115,
          specular: 0xffffff,
          transparent: !0,
          opacity: Math.max(0.45, fade)
        });
        let m = new E3(barGeo, mat);
        m.position.set(bx, 0.15, bz);
        m.scale.set(1, 0.25, 1);
        m.castShadow = r < 4;
        m.receiveShadow = !0;
        barsRoot.add(m);
        rowBars.push({ mesh: m, mat: mat, curH: 0.25 });
      }
      bars.push(rowBars);
    }

    // Floating acoustic pulse halo ring hovering above the front spectrum wave
    let haloRing = new E3(new wb(1.15, 0.048, 10, 48), new m3({ color: 0xf0abfc, transparent: !0, opacity: 0.78 }));
    haloRing.rotation.x = Math.PI / 2;
    haloRing.position.set(0, 2.75, 1.4);
    let haloRing2 = new E3(new wb(0.75, 0.036, 10, 40), new m3({ color: 0x38bdf8, transparent: !0, opacity: 0.85 }));
    haloRing2.rotation.x = Math.PI / 2;
    haloRing2.position.set(0, 2.75, 1.4);
    scene.add(haloRing, haloRing2);

    // Filter cut curtains for Band-Pass Filter mode
    let cutGeo = new gb(0.06, 2.5, 4.6);
    let cutMat = new m3({ color: 0x34d399, transparent: !0, opacity: 0.75 });
    let lowWall = new E3(cutGeo, cutMat);
    let highWall = new E3(cutGeo, cutMat);
    lowWall.position.y = 1.25;
    highWall.position.y = 1.25;
    scene.add(lowWall, highWall);

    // Sparkles
    let spPos = new Float32Array(54 * 3);
    for (let i = 0; i < 54; i++) {
      let ang = i * 0.85;
      let rad = 3.4 + (i % 6) * 0.42;
      spPos[i * 3] = Math.cos(ang) * rad;
      spPos[i * 3 + 1] = 0.7 + ((i * 23) % 100) * 0.035;
      spPos[i * 3 + 2] = Math.sin(ang) * rad;
    }
    let spGeo = new n3();
    spGeo.setAttribute("position", new _4(spPos, 3));
    let sparkles = new lb(spGeo, new ib({ color: 0xfde047, size: 0.11, transparent: !0, opacity: 0.7 }));
    scene.add(sparkles);

    let orbitYaw = 0.42;
    let orbitPitch = 0.48;
    let orbitDist = compact ? 12.2 : 11.4;
    let drag = null;

    let dom = renderer.domElement;
    // Phase 12: shared zoom / keyboard orbit / reset helpers
    const baseYaw = orbitYaw, basePitch = orbitPitch, baseDist = orbitDist;
    const camApi = {
      zoom: k => { orbitDist = Math.max(baseDist * 0.6, Math.min(baseDist * 1.5, orbitDist * k)); },
      nudge: (dy, dp) => { orbitYaw += dy; orbitPitch = Math.max(0.18, Math.min(1.38, orbitPitch + dp)); },
      reset: () => { orbitYaw = baseYaw; orbitPitch = basePitch; orbitDist = baseDist; }
    };
    const detachCam = k12AttachCamera(dom, camApi);
    camApiRef.current = camApi;
    dom.onpointerdown = ev => {
      drag = { x: ev.clientX, y: ev.clientY, yaw: orbitYaw, pitch: orbitPitch };
      dom.setPointerCapture && dom.setPointerCapture(ev.pointerId);
    };
    dom.onpointermove = ev => {
      if (!drag) return;
      orbitYaw = drag.yaw - (ev.clientX - drag.x) * 0.009;
      orbitPitch = Math.max(0.18, Math.min(1.38, drag.pitch + (ev.clientY - drag.y) * 0.007));
    };
    dom.onpointerup = () => { drag = null; };

    let ancLow = new Z(-2.5, 2.55, 1.9);
    let ancMid = new Z(0, 2.95, 1.9);
    let ancHigh = new Z(2.5, 2.55, 1.9);
    let tmpP = new Z();
    function placeLbl(el, vec, on, w, h) {
      if (!el) return;
      if (!on) { el.style.opacity = "0"; return; }
      tmpP.copy(vec).project(camera);
      if (tmpP.z > 1) { el.style.opacity = "0"; return; }
      let sx = Math.max(58, Math.min(w - 58, (tmpP.x * 0.5 + 0.5) * w));
      let sy = Math.max(52, Math.min(h - 46, (-tmpP.y * 0.5 + 0.5) * h));
      el.style.transform = "translate(" + sx.toFixed(1) + "px," + sy.toFixed(1) + "px) translate(-50%,-50%)";
      el.style.opacity = "1";
    }

    let t0 = performance.now();
    let rafId = 0;

    const perf6=k6Clock(dom,renderer,()=>setWebglFailed(true));
    function animate(now) {
      rafId = requestAnimationFrame(animate);
      if(!perf6.advance(now)) return;
      now=t0+perf6.time;
      let elapsed = perf6.time / 1000;
      let st = stateRef.current;

      let w = container.clientWidth;
      let h = container.clientHeight;
      if (w > 0 && h > 0) {
        let dpr = Math.min(perf6.cap,1.75, window.devicePixelRatio || 1);
        let tw = Math.floor(w * dpr);
        let th = Math.floor(h * dpr);
        if (dom.width !== tw || dom.height !== th) {
          renderer.setPixelRatio(dpr);
          renderer.setSize(w, h, !1);
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
        }
      }

      // Smoothly animate 3D spectrogram mountain bars
      let hist = historyRef.current;
      let frontPeakBand = 5;
      let frontPeakVal = 0;
      for (let r = 0; r < ROWS; r++) {
        let rowVals = hist[r] || [];
        for (let c = 0; c < COLS; c++) {
          let b = bars[r][c];
          let raw = rowVals[c] !== undefined ? rowVals[c] : 0.1;
          let ripple = 0.08 * Math.sin(elapsed * 4.2 + c * 0.55 - r * 0.65);
          let targetH = Math.max(0.14, (raw + ripple * raw) * 2.55);
          b.curH += (targetH - b.curH) * 0.18;
          b.mesh.scale.y = b.curH;
          b.mesh.position.y = b.curH * 0.5 + 0.02;
          if (r === 0 && raw > frontPeakVal) {
            frontPeakVal = raw;
            frontPeakBand = c;
          }
          if (st.showFilter) {
            let inside = c >= st.lowCut && c <= st.highCut;
            b.mat.opacity = inside ? Math.max(0.55, 1 - r * 0.07) : 0.22;
          } else {
            b.mat.opacity = Math.max(0.45, 1 - r * 0.085);
          }
        }
      }

      // Hover pulsing sound ring above peak frequency column
      let peakX = (frontPeakBand - 5.5) * 0.48;
      haloRing.position.x += (peakX - haloRing.position.x) * 0.14;
      haloRing2.position.x = haloRing.position.x;
      let ringSc = 0.88 + Math.sin(elapsed * 5.2) * 0.14 + frontPeakVal * 0.22;
      haloRing.scale.setScalar(ringSc);
      haloRing2.scale.setScalar(1.05 - Math.sin(elapsed * 5.2) * 0.12);
      sparkles.rotation.y = elapsed * 0.06;

      lowWall.visible = !!st.showFilter;
      highWall.visible = !!st.showFilter;
      if (st.showFilter) {
        lowWall.position.x = (st.lowCut - 5.5) * 0.48 - 0.25;
        highWall.position.x = (st.highCut - 5.5) * 0.48 + 0.25;
      }

      let dist = st.camMode === 1 ? (compact ? 8.8 : 7.9) * (orbitDist / baseDist) : orbitDist;
      let pitch = st.camMode === 2 ? 1.28 : st.camMode === 1 ? Math.min(orbitPitch, 0.36) : orbitPitch;
      let lookY = st.camMode === 2 ? 0.5 : 1.15;
      let horiz = dist * Math.cos(pitch);
      camera.position.lerp(new Z(Math.sin(orbitYaw) * horiz, lookY + dist * Math.sin(pitch), Math.cos(orbitYaw) * horiz), 0.12);
      camera.lookAt(0, lookY, 0);

      renderer.render(scene, camera);

      if (!compact && w > 0 && h > 0) {
        let on = !!st.showLabels;
        placeLbl(lblLowRef.current, ancLow, on, w, h);
        placeLbl(lblMidRef.current, ancMid, on, w, h);
        placeLbl(lblHighRef.current, ancHigh, on, w, h);
      }
    }

    rafId = requestAnimationFrame(animate);
    return () => {
      cancelAnimationFrame(rafId);
      detachCam();
      camApiRef.current = null;
      perf6.close(scene);
      try {
        renderer.dispose();
        renderer.forceContextLoss && renderer.forceContextLoss();
      } catch {}
    };
  }, [compact, U.settings.dark, k6quality(), webglFailed]);

  if (webglFailed || k6Flat()) return W.jsx(K6Map,{kind:"snd",spectrum,lowCut,highCut,showFilter,hideBands,badgeText,storyText});

  return W.jsxs("div", {
    className: "nnStageWrap",
    children: [
      W.jsxs("div", {
        className: "rl3DStage nn3DStage snd3DStage" + (compact ? " compact" : "") + (expanded ? " expanded" : ""),
        children: [
          W.jsx("div", {
            ref: mountRef,
            className: "rl3DMount",
            role: "img",
            "aria-label": G("Frekans dağılımı 3B görünümü|3D Frequency distribution view")
          }),
          !compact &&
            W.jsxs("div", {
              className: "nn3DLabelsLayer",
              "aria-hidden": "true",
              children: [
                W.jsxs("span", { ref: lblLowRef, className: "nn3DTag", children: [W.jsx("b", { children: G("Kalın|Low") }), showHz ? " 100 Hz" : ""] }),
                W.jsxs("span", { ref: lblMidRef, className: "nn3DTag", children: [W.jsx("b", { children: G("Orta|Mid") }), showHz ? " 350 Hz" : ""] }),
                W.jsxs("span", { ref: lblHighRef, className: "nn3DTag tagOut", children: [W.jsx("b", { children: G("İnce|High") }), showHz ? " 850 Hz" : ""] })
              ]
            }),
          W.jsxs("div", {
            className: "rl3DOverlayTop",
            children: [
              W.jsxs("span", {
                className: "rl3DPill snd3DPill",
                children: [W.jsx("i", {}), G("3B WebGL|3D WebGL"), badgeText ? " · " + badgeText : ""]
              }),
              !compact &&
                W.jsxs("div", {
                  className: "nnTopRightCtrls",
                  children: [
                    W.jsx(K12CamTools, { apiRef: camApiRef, onResetExtra: () => setCamMode(0) }),
                    W.jsxs("div", {
                      className: "rl3DCamGroup snd3DCamGroup",
                      role: "group",
                      "aria-label": G("3B Kamera açısı|3D Camera angle"),
                      children: [
                        ["3B Dağ|3D Wave", "Yakın|Close", "Üstten|Top"].map((lbl, idx) =>
                          W.jsx(
                            "button",
                            {
                              type: "button",
                              className: camMode === idx ? "active" : "",
                              "aria-pressed": camMode === idx,
                              onClick: () => setCamMode(idx),
                              children: G(lbl)
                            },
                            idx
                          )
                        )
                      ]
                    }),
                    W.jsx("button", {
                      type: "button",
                      className: "nnHudBtn" + (showLabels ? " on" : ""),
                      onClick: () => setShowLabels(v => !v),
                      children: G(showLabels ? "Etiketler: Açık|Labels: On" : "Etiketler|Labels")
                    }),
                    onToggleExpand &&
                      W.jsxs("button", {
                        type: "button",
                        className: "nnHudBtn" + (expanded ? " on" : ""),
                        onClick: onToggleExpand,
                        children: [W.jsx(expanded ? xi : _i, {}), G(expanded ? "Küçült|Shrink" : "Büyüt|Enlarge")]
                      })
                  ]
                })
            ]
          }),
          !compact &&
            W.jsx("div", {
              className: "rl3DOverlayBottom",
              children: W.jsx("small", { children: G("Sürükle: 3B ses dağını döndür|Drag: orbit 3D sound mountain") })
            })
        ]
      }),
      !compact &&
        storyText &&
        W.jsxs("div", {
          className: "nnStoryBar",
          children: [W.jsx(li, { className: "acSvg" }), W.jsx("span", { children: G(storyText) })]
        })
    ]
  });
}
