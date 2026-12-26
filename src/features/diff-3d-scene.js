/*
 * Kodera AI Lab — Real-Time Three.js 3D WebGL Diffusion Sculpture Stage (Lab 9: Hayalden Görsele)
 *
 * Smoothly animates 60 glossy 3D clay/crystal orbs flying from chaotic rainbow noise dust
 * into adorable 3D sculptures (Rocket, Cat, Robot, Saturn Planet, Heart) surrounded by
 * shimmering golden diffusion energy rings over a glowing white-and-coral turntable pedestal!
 */

function diff3DStage({
  orbs = [],
  noiseStep = 0,
  conceptLabel = "",
  cfgVal = 7,
  showClarity = false,
  compact = !1,
  expanded = !1,
  onToggleExpand = null,
  badgeText = "",
  storyText = ""
}) {
  let mountRef = x.useRef(null);
  let camApiRef = x.useRef(null);
  let lblTopRef = x.useRef(null);
  let lblNoiseRef = x.useRef(null);

  let [camMode, setCamMode] = x.useState(0); // 0: 3B Heykel, 1: Yakın, 2: Üstten
  let [showLabels, setShowLabels] = x.useState(false);
  let [webglFailed, setWebglFailed] = x.useState(!1);

  let stateRef = x.useRef({ orbs: orbs, noiseStep: noiseStep, camMode: camMode, showLabels: showLabels });
  stateRef.current = { orbs: orbs, noiseStep: noiseStep, camMode: camMode, showLabels: showLabels };

  let noisePct = Math.round((Math.max(0, Math.min(20, noiseStep)) / 20) * 100);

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
    let bgHex = darkMode ? 0x1a0c0a : 0xfdece0;
    scene.background = new Q(bgHex);
    scene.fog = new s2(bgHex, 20, 48);

    let camera = new vx(compact ? 42 : 40, 1.45, 0.1, 100);

    let hemi = new ox(darkMode ? 0xfdba74 : 0xfff8f0, darkMode ? 0x32140f : 0xd6b09a, darkMode ? 1.15 : 1.48);
    let keyLight = new Cx(0xfff8ec, darkMode ? 1.6 : 1.88);
    keyLight.position.set(7.5, 14, 9);
    keyLight.castShadow = !0;
    keyLight.shadow.mapSize.set(1024, 1024);
    Object.assign(keyLight.shadow.camera, { left: -7, right: 7, top: 7, bottom: -7, near: 2, far: 30 });
    keyLight.shadow.camera.updateProjectionMatrix();

    let rimLight = new Cx(0xfb7185, darkMode ? 1.0 : 0.65);
    rimLight.position.set(-8, 7, -7);
    scene.add(hemi, keyLight, keyLight.target, rimLight);

    // Warm pastel peach-apricot studio sky dome matching diff-cover.webp
    let skyGeo = new Cb(40, 24, 16);
    let skyMat = new o8({
      side: 1,
      depthWrite: !1,
      uniforms: {
        topCol: { value: new Q(darkMode ? 0x120709 : 0xf3b89b) },
        midCol: { value: new Q(darkMode ? 0x2c1215 : 0xfad8c4) },
        botCol: { value: new Q(darkMode ? 0x180a0c : 0xfff2e8) }
      },
      vertexShader: "varying vec3 vPos; void main(){ vPos = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
      fragmentShader:
        "uniform vec3 topCol; uniform vec3 midCol; uniform vec3 botCol; varying vec3 vPos; void main(){ float h = normalize(vPos).y; vec3 col = h > 0.0 ? mix(midCol, topCol, pow(h, 0.65)) : mix(midCol, botCol, clamp(-h * 2.5, 0.0, 1.0)); gl_FragColor = vec4(col, 1.0); }"
    });
    scene.add(new E3(skyGeo, skyMat));

    // Glowing white-and-coral turntable pedestal matching diff-cover.webp
    let pedestal = new Ey();
    let pedBase = new E3(new _b(3.75, 4.05, 0.36, 56), new c8({ color: darkMode ? 0x2e1718 : 0xfffaf6, shininess: 76 }));
    pedBase.position.y = -0.22;
    pedBase.receiveShadow = !0;
    let pedGlow = new E3(new wb(3.9, 0.072, 10, 64), new m3({ color: 0xf97316, transparent: !0, opacity: 0.88 }));
    pedGlow.rotation.x = Math.PI / 2;
    pedGlow.position.y = -0.2;
    let pedRingTop = new E3(new wb(3.32, 0.055, 10, 64), new m3({ color: 0xfb7185, transparent: !0, opacity: 0.78 }));
    pedRingTop.rotation.x = Math.PI / 2;
    pedRingTop.position.y = -0.02;
    pedestal.add(pedBase, pedGlow, pedRingTop);
    scene.add(pedestal);

    // Shimmering golden diffusion energy rings orbiting the sculpture
    let ring1 = new E3(new wb(2.25, 0.032, 8, 56), new m3({ color: 0xfde047, transparent: !0, opacity: 0.65 }));
    ring1.position.y = 1.65;
    ring1.rotation.x = 1.18;
    let ring2 = new E3(new wb(1.88, 0.026, 8, 48), new m3({ color: 0xfb923c, transparent: !0, opacity: 0.55 }));
    ring2.position.y = 1.75;
    ring2.rotation.x = 1.82;
    ring2.rotation.y = 0.6;
    scene.add(ring1, ring2);

    // 60 Glossy 3D Clay/Crystal Sculpture Orbs smoothly gliding to their denoised targets!
    let N = 60;
    let orbGeo = new Cb(0.24, 18, 14);
    let sculptureGroup = new Ey();
    scene.add(sculptureGroup);
    let orbItems = [];
    for (let i = 0; i < N; i++) {
      let mat = new c8({ color: 0xf97316, emissive: 0x000000, shininess: 105, specular: 0xffffff });
      let m = new E3(orbGeo, mat);
      m.castShadow = !0;
      m.receiveShadow = !0;
      let initO = orbs[i] || { x: 0, y: 1.6, z: 0, c: 0xf97316, s: 1 };
      m.position.set(initO.x, initO.y, initO.z);
      m.scale.setScalar(initO.s || 1);
      sculptureGroup.add(m);
      orbItems.push({ mesh: m, mat: mat, curCol: new Q(initO.c || 0xf97316), targetCol: new Q(initO.c || 0xf97316) });
    }

    // Floating golden magic dust sparkles
    let spPos = new Float32Array(60 * 3);
    for (let i = 0; i < 60; i++) {
      let ang = i * 0.9;
      let rad = 2.6 + (i % 7) * 0.42;
      spPos[i * 3] = Math.cos(ang) * rad;
      spPos[i * 3 + 1] = 0.5 + ((i * 27) % 100) * 0.036;
      spPos[i * 3 + 2] = Math.sin(ang) * rad;
    }
    let spGeo = new n3();
    spGeo.setAttribute("position", new _4(spPos, 3));
    let sparkles = new lb(spGeo, new ib({ color: 0xfde047, size: 0.115, transparent: !0, opacity: 0.78 }));
    scene.add(sparkles);

    let orbitYaw = 0.35;
    let orbitPitch = 0.32;
    let orbitDist = compact ? 9.6 : 8.8;
    let drag = null;
    let dom = renderer.domElement;
    // Phase 12: shared zoom / keyboard orbit / reset helpers
    const baseYaw = orbitYaw, basePitch = orbitPitch, baseDist = orbitDist;
    const camApi = {
      zoom: k => { orbitDist = Math.max(baseDist * 0.6, Math.min(baseDist * 1.5, orbitDist * k)); },
      nudge: (dy, dp) => { orbitYaw += dy; orbitPitch = Math.max(0.08, Math.min(1.36, orbitPitch + dp)); },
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
      orbitPitch = Math.max(0.08, Math.min(1.36, drag.pitch + (ev.clientY - drag.y) * 0.007));
    };
    dom.onpointerup = () => { drag = null; };

    let ancTop = new Z(0, 3.65, 0);
    let ancNoise = new Z(0, 0.38, 2.35);
    let tmpP = new Z();
    function placeLbl(el, vec, on, w, h) {
      if (!el) return;
      if (!on) { el.style.opacity = "0"; return; }
      tmpP.copy(vec).project(camera);
      if (tmpP.z > 1) { el.style.opacity = "0"; return; }
      let sx = Math.max(70, Math.min(w - 70, (tmpP.x * 0.5 + 0.5) * w));
      let sy = Math.max(54, Math.min(h - 46, (-tmpP.y * 0.5 + 0.5) * h));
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
      const still = k6Reduced() || compact;
      let elapsed = still ? 0 : perf6.time / 1000;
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

      // Gently spin turntable sculpture & lerp all 60 3D orbs cleanly into place!
      sculptureGroup.rotation.y = Math.sin(elapsed * 0.55) * 0.38;
      sculptureGroup.position.y = Math.sin(elapsed * 2.1) * 0.055;
      ring1.rotation.z = elapsed * 0.85;
      ring2.rotation.z = -elapsed * 1.1;
      sparkles.rotation.y = elapsed * 0.06;

      let list = st.orbs || [];
      // Keep the three reference frames accurate even on slow GPUs.
      const blend = still || (showClarity && st.noiseStep % 10 === 0) ? 1 : 0.16;
      let jitter = still ? 0 : (st.noiseStep / 20) * 0.08;
      for (let i = 0; i < N; i++) {
        let it = orbItems[i];
        let tgt = list[i];
        if (!tgt) continue;
        let jx = jitter ? Math.sin(elapsed * 6 + i * 1.7) * jitter : 0;
        let jy = jitter ? Math.cos(elapsed * 5.5 + i * 2.1) * jitter : 0;
        it.mesh.position.x += (tgt.x + jx - it.mesh.position.x) * blend;
        it.mesh.position.y += (tgt.y + jy - it.mesh.position.y) * blend;
        it.mesh.position.z += (tgt.z - it.mesh.position.z) * blend;
        let curSc = it.mesh.scale.x + ((tgt.s || 1) - it.mesh.scale.x) * blend;
        it.mesh.scale.setScalar(curSc);
        it.targetCol.setHex(tgt.c || 0xf97316);
        it.curCol.lerp(it.targetCol, still ? 1 : 0.14);
        it.mat.color.copy(it.curCol);
        it.mat.emissive.copy(it.curCol).multiplyScalar(0.18);
      }

      let dist = st.camMode === 1 ? (compact ? 7.2 : 6.4) * (orbitDist / baseDist) : orbitDist;
      let pitch = st.camMode === 2 ? 1.25 : st.camMode === 1 ? Math.min(orbitPitch, 0.28) : orbitPitch;
      let lookY = st.camMode === 2 ? 1.1 : 1.65;
      let horiz = dist * Math.cos(pitch);
      camera.position.lerp(new Z(Math.sin(orbitYaw) * horiz, lookY + dist * Math.sin(pitch), Math.cos(orbitYaw) * horiz), still || camera.position.lengthSq() === 0 ? 1 : 0.12);
      camera.lookAt(0, lookY, 0);

      renderer.render(scene, camera);

      if (!compact && w > 0 && h > 0) {
        let on = !!st.showLabels;
        placeLbl(lblTopRef.current, ancTop, on, w, h);
        placeLbl(lblNoiseRef.current, ancNoise, on, w, h);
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

  if (webglFailed || k6Flat()) {
    if (compact) return W.jsx(diffProjection,{orbs,label:conceptLabel+" · "+badgeText,scale:14});
    return W.jsx(K6Map,{kind:"diff",orbs,noiseStep,conceptLabel,cfgVal,badgeText,storyText,showClarity});
  }

  return W.jsxs("div", {
    className: "nnStageWrap",
    children: [
      W.jsxs("div", {
        className: "rl3DStage nn3DStage diff3DStage" + (compact ? " compact" : "") + (expanded ? " expanded" : ""),
        children: [
          W.jsx("div", {
            ref: mountRef,
            className: "rl3DMount",
            role: "img",
            "aria-label": G("3B Difüzyon Sanat Sahnesi|3D Diffusion Art Stage")
          }),
          !compact &&
            W.jsxs("div", {
              className: "nn3DLabelsLayer",
              "aria-hidden": "true",
              children: [
                W.jsxs("span", { ref: lblTopRef, className: "nn3DTag", children: [W.jsx("b", { children: G("Kavram|Prompt") }), " ", conceptLabel || G("Roket|Rocket")] }),
                W.jsxs("span", {
                  ref: lblNoiseRef,
                  className: "nn3DTag tagOut",
                  children: [W.jsx("b", { children: G("Gürültü|Noise") }), " %", noisePct, " · CFG ", cfgVal]
                })
              ]
            }),
          W.jsxs("div", {
            className: "rl3DOverlayTop",
            children: [
              W.jsxs("span", {
                className: "rl3DPill diff3DPill",
                children: [W.jsx("i", {}), G("3B WebGL|3D WebGL"), badgeText ? " · " + badgeText : ""]
              }),
              !compact &&
                W.jsxs("div", {
                  className: "nnTopRightCtrls",
                  children: [
                    W.jsx(K12CamTools, { apiRef: camApiRef, onResetExtra: () => setCamMode(0) }),
                    W.jsxs("div", {
                      className: "rl3DCamGroup diff3DCamGroup",
                      role: "group",
                      "aria-label": G("3B Kamera açısı|3D Camera angle"),
                      children: [
                        ["3B Heykel|3D Sculpt", "Yakın|Close", "Üstten|Top"].map((lbl, idx) =>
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
              children: W.jsx("small", { children: G("Sürükle: 3B heykeli 360° döndür|Drag: orbit 3D sculpture 360°") })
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
