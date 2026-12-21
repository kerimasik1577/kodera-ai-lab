/*
 * Kodera AI Lab — Real-Time Three.js 3D WebGL Golden Balance Scale of Justice (Lab 11: Adil YZ Mahkemesi)
 *
 * Physical 3D Golden-and-Plum Balance Scale over a glowing white-and-violet courthouse pedestal:
 *   - Left golden pan holds glowing Cyan 3D Crystal Towers (Group A score)
 *   - Right golden pan holds glowing Coral 3D Crystal Towers (Group B score)
 *   - Smoothly tilts physically with (rateA - rateB) and levels to 0° with a radiant emerald harmony crystal when fair!
 */

function fair3DStage({
  rateA = 92,
  rateB = 50,
  labelA = "Grup A|Group A",
  labelB = "Grup B|Group B",
  fair = !1,
  compact = !1,
  expanded = !1,
  onToggleExpand = null,
  badgeText = "",
  storyText = ""
}) {
  let mountRef = x.useRef(null);
  let lblARef = x.useRef(null);
  let lblBRef = x.useRef(null);
  let lblTopRef = x.useRef(null);

  let [camMode, setCamMode] = x.useState(0);
  let [showLabels, setShowLabels] = x.useState(!compact);
  let [webglFailed, setWebglFailed] = x.useState(!1);

  let stateRef = x.useRef({ rateA: rateA, rateB: rateB, fair: fair, camMode: camMode, showLabels: showLabels });
  stateRef.current = { rateA: rateA, rateB: rateB, fair: fair, camMode: camMode, showLabels: showLabels };

  x.useEffect(() => {
    let container = mountRef.current;
    if (!container) return;

    let renderer;
    try {
      renderer = new mT({ antialias: !0, alpha: !1, powerPreference: "high-performance" });
    } catch {
      setWebglFailed(!0);
      return;
    }

    let darkMode = !!U.settings.dark;
    renderer.shadowMap.enabled = !0;
    renderer.shadowMap.type = 1;
    renderer.domElement.className = "rl3DCanvas nn3DCanvas";
    renderer.domElement.style.touchAction = "none";
    container.innerHTML = "";
    container.append(renderer.domElement);

    let scene = new c2();
    let bgHex = darkMode ? 0x150a26 : 0xf1e8fc;
    scene.background = new Q(bgHex);
    scene.fog = new s2(bgHex, 20, 48);

    let camera = new vx(compact ? 42 : 40, 1.45, 0.1, 100);

    let hemi = new ox(darkMode ? 0xd8b4fe : 0xfaf5ff, darkMode ? 0x261142 : 0xbca4dc, darkMode ? 1.15 : 1.46);
    let keyLight = new Cx(0xfff8eb, darkMode ? 1.6 : 1.9);
    keyLight.position.set(7.5, 14, 9);
    keyLight.castShadow = !0;
    let rimLight = new Cx(0xa855f7, darkMode ? 1.05 : 0.65);
    rimLight.position.set(-8, 7, -6);
    scene.add(hemi, keyLight, keyLight.target, rimLight);

    // Lilac-cream studio sky dome
    let skyGeo = new Cb(40, 24, 16);
    let skyMat = new o8({
      side: 1,
      depthWrite: !1,
      uniforms: {
        topCol: { value: new Q(darkMode ? 0x0e061d : 0xc09be8) },
        midCol: { value: new Q(darkMode ? 0x241042 : 0xe4d2f9) },
        botCol: { value: new Q(darkMode ? 0x140826 : 0xf7f0fe) }
      },
      vertexShader: "varying vec3 vPos; void main(){ vPos = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
      fragmentShader:
        "uniform vec3 topCol; uniform vec3 midCol; uniform vec3 botCol; varying vec3 vPos; void main(){ float h = normalize(vPos).y; vec3 col = h > 0.0 ? mix(midCol, topCol, pow(h, 0.65)) : mix(midCol, botCol, clamp(-h * 2.5, 0.0, 1.0)); gl_FragColor = vec4(col, 1.0); }"
    });
    scene.add(new E3(skyGeo, skyMat));

    // Glowing white-and-violet circular courthouse pedestal
    let pedestal = new Ey();
    let pedBase = new E3(new _b(4.1, 4.35, 0.36, 56), new c8({ color: darkMode ? 0x261442 : 0xfbf8ff, shininess: 76 }));
    pedBase.position.y = -0.22;
    pedBase.receiveShadow = !0;
    let pedGlow = new E3(new wb(4.22, 0.072, 10, 64), new m3({ color: 0xa855f7, transparent: !0, opacity: 0.88 }));
    pedGlow.rotation.x = Math.PI / 2;
    pedGlow.position.y = -0.2;
    let pedRingTop = new E3(new wb(3.55, 0.052, 10, 64), new m3({ color: 0xfbbf24, transparent: !0, opacity: 0.78 }));
    pedRingTop.rotation.x = Math.PI / 2;
    pedRingTop.position.y = -0.02;
    pedestal.add(pedBase, pedGlow, pedRingTop);
    scene.add(pedestal);

    // Sculpted 3D Golden Balance Scale of Justice!
    let goldMat = new c8({ color: 0xfbbf24, emissive: 0x78350f, emissiveIntensity: 0.25, shininess: 140, specular: 0xfffbeb });
    let plumMat = new c8({ color: 0x7e22ce, emissive: 0x3b0764, emissiveIntensity: 0.3, shininess: 100 });

    let pillarBase = new E3(new _b(0.75, 0.98, 0.32, 24), plumMat);
    pillarBase.position.y = 0.14;
    let pillar = new E3(new _b(0.18, 0.24, 2.55, 20), goldMat);
    pillar.position.y = 1.48;
    let pivotOrb = new E3(new Cb(0.32, 20, 14), goldMat);
    pivotOrb.position.y = 2.75;
    scene.add(pillarBase, pillar, pivotOrb);

    // Floating Harmony Crown Crystal (emerald when fair, crimson when tilted!)
    let crownGroup = new Ey();
    let crownMat = new c8({ color: 0x10b981, emissive: 0x059669, shininess: 130 });
    let crownTop = new E3(new vb(0.28, 0.36, 4), crownMat);
    crownTop.position.y = 0.18;
    let crownBot = new E3(new vb(0.28, 0.36, 4), crownMat);
    crownBot.rotation.x = Math.PI;
    crownBot.position.y = -0.18;
    let crownHalo = new E3(new wb(0.46, 0.036, 8, 28), new m3({ color: 0x34d399, transparent: !0, opacity: 0.85 }));
    crownHalo.rotation.x = Math.PI / 2;
    crownGroup.add(crownTop, crownBot, crownHalo);
    crownGroup.position.set(0, 3.55, 0);
    scene.add(crownGroup);

    // Tilting Golden Beam
    let beamGroup = new Ey();
    beamGroup.position.set(0, 2.75, 0);
    let beamBar = new E3(new gb(4.4, 0.18, 0.22), goldMat);
    let tipL = new E3(new Cb(0.18, 14, 12), goldMat);
    tipL.position.set(-2.15, 0, 0);
    let tipR = new E3(new Cb(0.18, 14, 12), goldMat);
    tipR.position.set(2.15, 0, 0);
    beamGroup.add(beamBar, tipL, tipR);
    scene.add(beamGroup);

    // Left & Right Hanging Pans + Glowing 3D Crystal Score Towers!
    function buildPan(towerHex, towerEm) {
      let pg = new Ey();
      let rod = new E3(new _b(0.032, 0.032, 1.05, 8), goldMat);
      rod.position.y = -0.52;
      let dish = new E3(new _b(0.88, 0.62, 0.18, 28), goldMat);
      dish.position.y = -1.06;
      let rim = new E3(new wb(0.88, 0.04, 8, 32), new m3({ color: towerHex, transparent: !0, opacity: 0.8 }));
      rim.rotation.x = Math.PI / 2;
      rim.position.y = -0.97;
      let towerMat = new c8({ color: towerHex, emissive: towerEm, shininess: 120, specular: 0xffffff });
      let tower = new E3(new gb(0.62, 1.0, 0.62), towerMat);
      tower.position.y = -0.45;
      pg.add(rod, dish, rim, tower);
      scene.add(pg);
      return { group: pg, tower: tower, curH: 0.9 };
    }
    let panL = buildPan(0x06b6d4, 0x0284c7);
    let panR = buildPan(0xfb7185, 0xbe123c);

    // Sparkles
    let spPos = new Float32Array(54 * 3);
    for (let i = 0; i < 54; i++) {
      let ang = i * 0.85;
      let rad = 3.0 + (i % 7) * 0.4;
      spPos[i * 3] = Math.cos(ang) * rad;
      spPos[i * 3 + 1] = 0.6 + ((i * 23) % 100) * 0.036;
      spPos[i * 3 + 2] = Math.sin(ang) * rad;
    }
    let spGeo = new n3();
    spGeo.setAttribute("position", new _4(spPos, 3));
    let sparkles = new lb(spGeo, new ib({ color: 0xfde047, size: 0.115, transparent: !0, opacity: 0.76 }));
    scene.add(sparkles);

    let orbitYaw = 0.25;
    let orbitPitch = 0.26;
    let orbitDist = compact ? 10.2 : 9.4;
    let drag = null;
    let dom = renderer.domElement;
    dom.onpointerdown = ev => {
      drag = { x: ev.clientX, y: ev.clientY, yaw: orbitYaw, pitch: orbitPitch };
      dom.setPointerCapture && dom.setPointerCapture(ev.pointerId);
    };
    dom.onpointermove = ev => {
      if (!drag) return;
      orbitYaw = drag.yaw - (ev.clientX - drag.x) * 0.009;
      orbitPitch = Math.max(0.08, Math.min(1.28, drag.pitch + (ev.clientY - drag.y) * 0.007));
    };
    dom.onpointerup = () => { drag = null; };

    let curTilt = 0;
    let tmpP = new Z();
    let ancL = new Z(-2.15, 2.3, 0);
    let ancR = new Z(2.15, 2.3, 0);
    let ancTop = new Z(0, 4.15, 0);

    function placeLbl(el, vec, on, w, h) {
      if (!el) return;
      if (!on) { el.style.opacity = "0"; return; }
      tmpP.copy(vec).project(camera);
      if (tmpP.z > 1) { el.style.opacity = "0"; return; }
      let sx = Math.max(66, Math.min(w - 66, (tmpP.x * 0.5 + 0.5) * w));
      let sy = Math.max(54, Math.min(h - 46, (-tmpP.y * 0.5 + 0.5) * h));
      el.style.transform = "translate(" + sx.toFixed(1) + "px," + sy.toFixed(1) + "px) translate(-50%,-50%)";
      el.style.opacity = "1";
    }

    let t0 = performance.now();
    let rafId = 0;

    function animate(now) {
      rafId = requestAnimationFrame(animate);
      let elapsed = (now - t0) * 0.001;
      let st = stateRef.current;

      let w = container.clientWidth;
      let h = container.clientHeight;
      if (w > 0 && h > 0) {
        let dpr = Math.min(1.75, window.devicePixelRatio || 1);
        let tw = Math.floor(w * dpr);
        let th = Math.floor(h * dpr);
        if (dom.width !== tw || dom.height !== th) {
          renderer.setPixelRatio(dpr);
          renderer.setSize(w, h, !1);
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
        }
      }

      // Heavier score (higher rate) sinks slightly, tipping the golden beam smoothly!
      let diff = (st.rateA - st.rateB) / 100;
      let targetTilt = Math.max(-0.42, Math.min(0.42, diff * 0.85));
      curTilt += (targetTilt - curTilt) * 0.1;
      beamGroup.rotation.z = curTilt;

      let arm = 2.15;
      let lx = -Math.cos(curTilt) * arm;
      let ly = 2.75 - Math.sin(curTilt) * arm;
      let rx = Math.cos(curTilt) * arm;
      let ry = 2.75 + Math.sin(curTilt) * arm;
      panL.group.position.set(lx, ly, 0);
      panR.group.position.set(rx, ry, 0);

      let hA = Math.max(0.28, (st.rateA / 100) * 1.42);
      let hB = Math.max(0.28, (st.rateB / 100) * 1.42);
      panL.curH += (hA - panL.curH) * 0.14;
      panR.curH += (hB - panR.curH) * 0.14;
      panL.tower.scale.y = panL.curH;
      panL.tower.position.y = -0.96 + panL.curH * 0.5;
      panR.tower.scale.y = panR.curH;
      panR.tower.position.y = -0.96 + panR.curH * 0.5;

      // Harmony crystal color (Emerald when fair, Crimson when unfair!)
      crownMat.color.setHex(st.fair ? 0x10b981 : 0xf43f5e);
      crownMat.emissive.setHex(st.fair ? 0x059669 : 0xbe123c);
      crownHalo.material.color.setHex(st.fair ? 0x34d399 : 0xfb7185);
      crownGroup.rotation.y = elapsed * 1.8;
      crownGroup.position.y = 3.52 + Math.sin(elapsed * 3.0) * 0.09;
      sparkles.rotation.y = elapsed * 0.055;

      ancL.set(lx, ly + 0.55, 0);
      ancR.set(rx, ry + 0.55, 0);

      let dist = st.camMode === 1 ? (compact ? 7.8 : 7.0) : orbitDist;
      let pitch = st.camMode === 2 ? 1.15 : st.camMode === 1 ? 0.2 : orbitPitch;
      let lookY = 1.82;
      let horiz = dist * Math.cos(pitch);
      camera.position.lerp(new Z(Math.sin(orbitYaw) * horiz, lookY + dist * Math.sin(pitch), Math.cos(orbitYaw) * horiz), 0.12);
      camera.lookAt(0, lookY, 0);

      renderer.render(scene, camera);

      if (!compact && w > 0 && h > 0) {
        let on = !!st.showLabels;
        placeLbl(lblARef.current, ancL, on, w, h);
        placeLbl(lblBRef.current, ancR, on, w, h);
        placeLbl(lblTopRef.current, ancTop, on, w, h);
      }
    }

    rafId = requestAnimationFrame(animate);
    return () => {
      cancelAnimationFrame(rafId);
      try {
        renderer.dispose();
        renderer.forceContextLoss && renderer.forceContextLoss();
      } catch {}
    };
  }, [compact, U.settings.dark]);

  if (webglFailed) {
    return W.jsx("div", { className: "nnFallback", children: G("3B WebGL desteklenmiyor|3D WebGL unavailable") });
  }

  let gap = Math.abs(rateA - rateB);

  return W.jsxs("div", {
    className: "nnStageWrap",
    children: [
      W.jsxs("div", {
        className: "rl3DStage nn3DStage fair3DStage" + (compact ? " compact" : "") + (expanded ? " expanded" : ""),
        children: [
          W.jsx("div", { ref: mountRef, className: "rl3DMount", role: "application", "aria-label": G("3B Adalet Terazisi|3D Balance Scale of Justice") }),
          !compact &&
            W.jsxs("div", {
              className: "nn3DLabelsLayer",
              "aria-hidden": "true",
              children: [
                W.jsxs("span", { ref: lblARef, className: "nn3DTag", children: [W.jsx("b", { children: G(labelA) }), " %", rateA] }),
                W.jsxs("span", { ref: lblBRef, className: "nn3DTag tagHill", children: [W.jsx("b", { children: G(labelB) }), " %", rateB] }),
                W.jsxs("span", {
                  ref: lblTopRef,
                  className: "nn3DTag " + (fair ? "tagOut" : "tagHill"),
                  children: [W.jsx("b", { children: fair ? G("Adil Denge!|Balanced!") : G("Eğik Terazi!|Tilted!") }), " Δ", gap, " ", G("yp|pp")]
                })
              ]
            }),
          W.jsxs("div", {
            className: "rl3DOverlayTop",
            children: [
              W.jsxs("span", { className: "rl3DPill fair3DPill", children: [W.jsx("i", {}), "3B WebGL", badgeText ? " · " + badgeText : ""] }),
              !compact &&
                W.jsxs("div", {
                  className: "nnTopRightCtrls",
                  children: [
                    W.jsxs("div", {
                      className: "rl3DCamGroup fair3DCamGroup",
                      role: "group",
                      "aria-label": G("3B Kamera açısı|3D Camera angle"),
                      children: [
                        ["3B Terazi|3D Scale", "Yakın|Close", "Üstten|Top"].map((lbl, idx) =>
                          W.jsx("button", { type: "button", className: camMode === idx ? "active" : "", onClick: () => setCamMode(idx), children: G(lbl) }, idx)
                        )
                      ]
                    }),
                    W.jsx("button", { type: "button", className: "nnHudBtn" + (showLabels ? " on" : ""), onClick: () => setShowLabels(v => !v), children: G(showLabels ? "Etiketler: Açık|Labels: On" : "Etiketler|Labels") }),
                    onToggleExpand &&
                      W.jsxs("button", { type: "button", className: "nnHudBtn" + (expanded ? " on" : ""), onClick: onToggleExpand, children: [W.jsx(expanded ? xi : _i, {}), G(expanded ? "Küçült|Shrink" : "Büyüt|Enlarge")] })
                  ]
                })
            ]
          }),
          !compact &&
            W.jsx("div", {
              className: "rl3DOverlayBottom",
              children: W.jsx("small", { children: G("Sürükle: 3B Adalet Terazisini döndür|Drag: orbit 3D Scale of Justice") })
            })
        ]
      }),
      !compact &&
        storyText &&
        W.jsxs("div", { className: "nnStoryBar", children: [W.jsx(li, { className: "acSvg" }), W.jsx("span", { children: G(storyText) })] })
    ]
  });
}
