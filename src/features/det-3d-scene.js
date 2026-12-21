/*
 * Kodera AI Lab — Real-Time Three.js 3D WebGL Forensic Hologram Table (Lab 10: Gerçek mi, Yapay mı?)
 *
 * Interactive 3D forensic scenes matching det-cover.webp:
 *   - "shadow_fake" / "shadow_real": 3D Sunlit Park with 3D Sun, Tree, Koda Robot, physical shadows & Golden Ray Scanner!
 *   - "mirror_fake" / "mirror_real": 3D Mirror Room with glass frame, Cyan Sphere + Gold Star & real vs mismatched reflection!
 *   - "watermark": Floating 3D holographic photo card swept by a glowing cyan C2PA/SynthID laser grid!
 *   - "bot": 3D social network hub pulsing calmly (human) vs firing synchronized red spam beams (bot swarm)!
 */

function det3DStage({
  sceneKind = "shadow_fake", // shadow_fake | shadow_real | mirror_fake | mirror_real | watermark | bot
  scannerOn = !1,
  watermarkPattern = "clean", // clean | grid | broken
  isBotAccount = !1,
  clueFound = !1,
  compact = !1,
  expanded = !1,
  onToggleExpand = null,
  badgeText = "",
  storyText = ""
}) {
  let mountRef = x.useRef(null);
  let lbl1Ref = x.useRef(null);
  let lbl2Ref = x.useRef(null);

  let [camMode, setCamMode] = x.useState(0);
  let [showLabels, setShowLabels] = x.useState(!compact);
  let [webglFailed, setWebglFailed] = x.useState(!1);

  let stateRef = x.useRef({
    sceneKind: sceneKind,
    scannerOn: scannerOn,
    watermarkPattern: watermarkPattern,
    isBotAccount: isBotAccount,
    clueFound: clueFound,
    camMode: camMode,
    showLabels: showLabels
  });
  stateRef.current = {
    sceneKind: sceneKind,
    scannerOn: scannerOn,
    watermarkPattern: watermarkPattern,
    isBotAccount: isBotAccount,
    clueFound: clueFound,
    camMode: camMode,
    showLabels: showLabels
  };

  let sceneApiRef = x.useRef(null);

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
    let bgHex = darkMode ? 0x1c0b13 : 0xfcebe7;
    scene.background = new Q(bgHex);
    scene.fog = new s2(bgHex, 20, 48);

    let camera = new vx(compact ? 42 : 40, 1.45, 0.1, 100);

    let hemi = new ox(darkMode ? 0xfda4af : 0xfff8f5, darkMode ? 0x2e121e : 0xd2b3ad, darkMode ? 1.15 : 1.45);
    let keyLight = new Cx(0xfff8eb, darkMode ? 1.55 : 1.85);
    keyLight.position.set(7, 13, 8);
    keyLight.castShadow = !0;
    let rimLight = new Cx(0x38bdf8, darkMode ? 0.95 : 0.6);
    rimLight.position.set(-8, 6, -6);
    scene.add(hemi, keyLight, keyLight.target, rimLight);

    // Rose-ivory studio sky dome matching det-cover.webp
    let skyGeo = new Cb(40, 24, 16);
    let skyMat = new o8({
      side: 1,
      depthWrite: !1,
      uniforms: {
        topCol: { value: new Q(darkMode ? 0x12060d : 0xebb5ad) },
        midCol: { value: new Q(darkMode ? 0x2a101d : 0xf8d9d2) },
        botCol: { value: new Q(darkMode ? 0x1a0a12 : 0xfff1ed) }
      },
      vertexShader: "varying vec3 vPos; void main(){ vPos = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
      fragmentShader:
        "uniform vec3 topCol; uniform vec3 midCol; uniform vec3 botCol; varying vec3 vPos; void main(){ float h = normalize(vPos).y; vec3 col = h > 0.0 ? mix(midCol, topCol, pow(h, 0.65)) : mix(midCol, botCol, clamp(-h * 2.5, 0.0, 1.0)); gl_FragColor = vec4(col, 1.0); }"
    });
    scene.add(new E3(skyGeo, skyMat));

    // Glowing white-and-crimson circular forensic diorama pedestal
    let pedestal = new Ey();
    let pedBase = new E3(new _b(4.1, 4.35, 0.36, 56), new c8({ color: darkMode ? 0x2d1421 : 0xfffaf8, shininess: 74 }));
    pedBase.position.y = -0.22;
    pedBase.receiveShadow = !0;
    let pedGlow = new E3(new wb(4.22, 0.072, 10, 64), new m3({ color: 0xf43f5e, transparent: !0, opacity: 0.88 }));
    pedGlow.rotation.x = Math.PI / 2;
    pedGlow.position.y = -0.2;
    let pedTop = new E3(new _b(3.75, 3.85, 0.14, 56), new c8({ color: darkMode ? 0x1b2d24 : 0xa3d977, shininess: 32 }));
    pedTop.position.y = 0.0;
    pedTop.receiveShadow = !0;
    pedestal.add(pedBase, pedGlow, pedTop);
    scene.add(pedestal);

    let propRoot = new Ey();
    let scanRoot = new Ey();
    scene.add(propRoot, scanRoot);

    let animatedRefs = { scanBeam: null, botPulses: [], alertRing: null, sun: null, card: null };
    let anc1 = new Z(-2.2, 3.0, 0);
    let anc2 = new Z(0.8, 1.2, 1.4);

    function clearG(g) {
      while (g.children.length) g.remove(g.children[0]);
    }

    function buildScene() {
      let st = stateRef.current;
      clearG(propRoot);
      clearG(scanRoot);
      animatedRefs = { scanBeam: null, botPulses: [], alertRing: null, sun: null, card: null };

      // Adjust pedestal top color by scene type
      pedTop.material.color.setHex(
        st.sceneKind.startsWith("shadow")
          ? darkMode ? 0x1c3626 : 0x9bd674
          : darkMode ? 0x1a1e34 : 0xe5ecf8
      );

      if (st.sceneKind === "shadow_fake" || st.sceneKind === "shadow_real" || st.sceneKind === "shadow_ambiguous") {
        let isFake = st.sceneKind === "shadow_fake";
        let isAmb = st.sceneKind === "shadow_ambiguous";
        if (isAmb) {
          // Soft overcast clouds instead of a single directional sun
          let cloudMat = new c8({ color: 0xe2e8f0, emissive: 0x94a3b8, emissiveIntensity: 0.2, shininess: 40 });
          let c1 = new E3(new Cb(0.55, 16, 12), cloudMat);
          c1.position.set(-0.5, 3.05, -0.35);
          let c2 = new E3(new Cb(0.48, 16, 12), cloudMat);
          c2.position.set(0.15, 3.15, -0.25);
          let c3 = new E3(new Cb(0.45, 16, 12), cloudMat);
          c3.position.set(0.75, 3.0, -0.35);
          propRoot.add(c1, c2, c3);
        } else {
          // Bright 3D Sun hovering top-left
          let sun = new E3(new Cb(0.46, 20, 14), new c8({ color: 0xfde047, emissive: 0xf59e0b, shininess: 110 }));
          sun.position.set(-2.6, 3.15, -0.5);
          let sunHalo = new E3(new wb(0.66, 0.04, 8, 28), new m3({ color: 0xfef08a, transparent: !0, opacity: 0.78 }));
          sun.add(sunHalo);
          propRoot.add(sun);
          animatedRefs.sun = sun;
        }

        // Miniature 3D Park Tree (back-center)
        let trunk = new E3(new _b(0.16, 0.22, 1.0, 12), new c8({ color: 0x854d0e, shininess: 25 }));
        trunk.position.set(-0.35, 0.56, -1.25);
        let crown1 = new E3(new Cb(0.68, 18, 14), new c8({ color: 0x22c55e, shininess: 38 }));
        crown1.position.set(-0.35, 1.38, -1.25);
        let crown2 = new E3(new Cb(0.48, 16, 12), new c8({ color: 0x4ade80, shininess: 38 }));
        crown2.position.set(-0.02, 1.72, -1.1);
        let treeShadow = new E3(new _b(0.55, 0.65, 0.03, 20), new m3({ color: 0x1e293b, transparent: !0, opacity: isAmb ? 0.22 : 0.52 }));
        if (isAmb) {
          treeShadow.scale.set(1.05, 1, 1.05);
          treeShadow.position.set(-0.35, 0.09, -1.25);
        } else {
          treeShadow.scale.set(1.75, 1, 0.72);
          treeShadow.position.set(0.85, 0.09, -1.05); // Away from sun (RIGHT!)
        }
        propRoot.add(trunk, crown1, crown2, treeShadow);

        // Cute 3D Koda Robot (front)
        let rob = new Ey();
        let rBody = new E3(new _b(0.28, 0.24, 0.48, 18), new c8({ color: 0xf8fafc, shininess: 95 }));
        rBody.position.y = 0.34;
        let rHead = new E3(new Cb(0.32, 20, 14), new c8({ color: 0xf8fafc, shininess: 100 }));
        rHead.position.y = 0.78;
        let rVisor = new E3(new gb(0.42, 0.22, 0.12), new c8({ color: 0x0f172a, shininess: 120 }));
        rVisor.position.set(0, 0.78, 0.24);
        let rEye1 = new E3(new Cb(0.05, 10, 10), new m3({ color: 0x38f8ff }));
        rEye1.position.set(-0.1, 0.79, 0.31);
        let rEye2 = new E3(new Cb(0.05, 10, 10), new m3({ color: 0x38f8ff }));
        rEye2.position.set(0.1, 0.79, 0.31);
        let rChest = new E3(new gb(0.26, 0.22, 0.14), new c8({ color: 0xf43f5e, shininess: 80 }));
        rChest.position.set(0, 0.36, 0.2);
        rob.add(rBody, rHead, rVisor, rEye1, rEye2, rChest);
        rob.position.set(0.15, 0.06, 0.95);
        propRoot.add(rob);

        // Robot Shadow: diffuse underneath when overcast, RIGHT when real sun, LEFT when inconsistent
        let robShadowX = isAmb ? 0.15 : isFake ? -0.95 : 1.25;
        let robShadow = new E3(new _b(0.42, 0.48, 0.035, 20), new m3({ color: isFake ? 0x1e1b2e : 0x1e293b, transparent: !0, opacity: isAmb ? 0.24 : 0.62 }));
        robShadow.scale.set(isAmb ? 1.0 : 1.7, 1, isAmb ? 1.0 : 0.68);
        robShadow.position.set(robShadowX, 0.095, 0.95);
        propRoot.add(robShadow);

        anc1.set(isAmb ? 0.15 : -2.5, 3.65, -0.4);
        anc2.set(robShadowX, 0.55, 0.95);

        if (st.scannerOn || st.clueFound) {
          if (!isAmb) {
            let rayMat = new v6({ color: 0xfbbf24, transparent: !0, opacity: 0.9 });
            let rGeo = new n3();
            rGeo.setAttribute("position", new _4(new Float32Array([-2.6, 3.15, -0.5, 0.95, 0.12, -1.05, -2.6, 3.15, -0.5, 1.35, 0.12, 0.95]), 3));
            scanRoot.add(new rb(rGeo, rayMat));
          }
          let ringCol = isAmb ? 0xf59e0b : isFake ? 0xf43f5e : 0x10b981;
          let ring = new E3(new wb(0.88, 0.055, 10, 36), new m3({ color: ringCol, transparent: !0, opacity: 0.92 }));
          ring.rotation.x = Math.PI / 2;
          ring.position.set(robShadowX, 0.2, 0.95);
          let beam = new E3(new _b(0.55, 0.85, 1.6, 20, 1, !0), new m3({ color: isAmb ? 0xfbbf24 : isFake ? 0x38bdf8 : 0x34d399, transparent: !0, opacity: 0.22, depthWrite: !1, side: 2 }));
          beam.position.set(robShadowX, 0.95, 0.95);
          scanRoot.add(ring, beam);
          animatedRefs.alertRing = ring;
          animatedRefs.scanBeam = beam;
        }
      } else if (st.sceneKind === "mirror_fake" || st.sceneKind === "mirror_real" || st.sceneKind === "mirror_ambiguous") {
        let isFake = st.sceneKind === "mirror_fake";
        let isAmb = st.sceneKind === "mirror_ambiguous";
        // Sleek 3D standing glass mirror frame along z = 0
        let frameMat = new c8({ color: 0xe2e8f0, shininess: 110 });
        let glassMat = new c8({ color: isAmb ? 0xcbd5e1 : 0xbae6fd, emissive: isAmb ? 0x475569 : 0x0284c7, emissiveIntensity: 0.15, transparent: !0, opacity: isAmb ? 0.68 : 0.34, shininess: isAmb ? 35 : 140 });
        let glass = new E3(new gb(isAmb ? 2.1 : 3.5, 2.35, 0.06), glassMat);
        glass.position.set(isAmb ? 0.55 : 0, 1.28, 0);
        let topBar = new E3(new gb(isAmb ? 2.3 : 3.7, 0.14, 0.14), frameMat);
        topBar.position.set(isAmb ? 0.55 : 0, 2.48, 0);
        let botBar = new E3(new gb(isAmb ? 2.3 : 3.7, 0.14, 0.14), frameMat);
        botBar.position.set(isAmb ? 0.55 : 0, 0.12, 0);
        let leftBar = new E3(new gb(0.14, 2.48, 0.14), frameMat);
        leftBar.position.set(isAmb ? -0.55 : -1.8, 1.3, 0);
        let rightBar = new E3(new gb(0.14, 2.48, 0.14), frameMat);
        rightBar.position.set(isAmb ? 1.65 : 1.8, 1.3, 0);
        propRoot.add(glass, topBar, botBar, leftBar, rightBar);

        // Front REAL objects (z = +1.15): Electric Cyan Sphere + Golden Star Cone
        let realSphere = new E3(new Cb(0.46, 20, 14), new c8({ color: 0x06b6d4, emissive: 0x0284c7, shininess: 120 }));
        realSphere.position.set(isAmb ? -1.15 : -0.72, 0.56, 1.15);
        let realStar = new E3(new vb(0.36, 0.72, 5), new c8({ color: 0xfbbf24, emissive: 0xb45309, shininess: 120 }));
        realStar.position.set(0.85, 0.46, 1.1);
        propRoot.add(realSphere, realStar);

        // Mirror REFLECTED objects (z = -1.15): In ambiguous case, sphere sits outside the narrow frosted mirror!
        if (!isAmb) {
          let refCol = isFake ? 0xf43f5e : 0x06b6d4;
          let refEm = isFake ? 0xbe123c : 0x0284c7;
          let refSphere = new E3(new Cb(0.46, 20, 14), new c8({ color: refCol, emissive: refEm, shininess: 120 }));
          refSphere.position.set(-0.72, 0.56, -1.15);
          propRoot.add(refSphere);
        }
        let refStar = new E3(new vb(0.36, 0.72, 5), new c8({ color: 0xfbbf24, emissive: 0xb45309, shininess: 120, transparent: isAmb, opacity: isAmb ? 0.55 : 1 }));
        refStar.position.set(0.85, 0.46, -1.1);
        propRoot.add(refStar);

        anc1.set(isAmb ? -1.15 : -0.72, 1.35, 1.15);
        anc2.set(isAmb ? 0.55 : -0.72, 1.35, -1.15);

        if (st.scannerOn || st.clueFound) {
          let ring = new E3(new wb(0.68, 0.052, 10, 32), new m3({ color: isAmb ? 0xf59e0b : isFake ? 0xf43f5e : 0x10b981, transparent: !0, opacity: 0.94 }));
          ring.rotation.x = Math.PI / 2;
          ring.position.set(isAmb ? 0.55 : -0.72, 0.56, -1.15);
          let lineGeo = new n3();
          lineGeo.setAttribute("position", new _4(new Float32Array([isAmb ? -1.15 : -0.72, 0.56, 1.15, isAmb ? 0.55 : -0.72, 0.56, -1.15]), 3));
          scanRoot.add(ring, new rb(lineGeo, new v6({ color: isAmb ? 0xf59e0b : 0x38bdf8 })));
          animatedRefs.alertRing = ring;
        }
      } else if (st.sceneKind === "watermark") {
        // Floating 3D Holographic Photo Card with live Laser C2PA/Watermark Scanner
        let card = new Ey();
        let plate = new E3(new gb(3.4, 2.35, 0.14), new c8({ color: 0xf8fafc, shininess: 90 }));
        let picCol = st.watermarkPattern === "clean" ? 0x38bdf8 : st.watermarkPattern === "grid" ? 0xa855f7 : st.watermarkPattern === "missing" ? 0x64748b : 0xf43f5e;
        let pic = new E3(new gb(3.05, 1.98, 0.16), new c8({ color: picCol, shininess: 85 }));
        card.add(plate, pic);
        card.position.set(0, 1.55, 0);
        propRoot.add(card);
        animatedRefs.card = card;

        if (st.scannerOn) {
          let beamCol = st.watermarkPattern === "clean" ? 0x10b981 : st.watermarkPattern === "grid" ? 0xfbbf24 : st.watermarkPattern === "missing" ? 0x94a3b8 : 0xf43f5e;
          let scanBar = new E3(new gb(3.6, 0.1, 0.28), new m3({ color: beamCol, transparent: !0, opacity: 0.92 }));
          scanBar.position.set(0, 1.55, 0.16);
          scanRoot.add(scanBar);
          animatedRefs.scanBeam = scanBar;
          // Hidden watermark pattern dots revealed only when watermark/C2PA is present
          if (st.watermarkPattern !== "missing") {
            let dotCol = beamCol;
            for (let ix = -2; ix <= 2; ix++) {
              for (let iy = -1; iy <= 1; iy++) {
                if (st.watermarkPattern === "broken" && (ix + iy) % 2 === 0) continue;
                let dot = new E3(new Cb(0.08, 10, 8), new m3({ color: dotCol }));
                dot.position.set(ix * 0.58, 1.55 + iy * 0.58, 0.14);
                scanRoot.add(dot);
              }
            }
          }
        }
        anc1.set(0, 2.95, 0);
        anc2.set(0, 0.45, 1.2);
      } else if (st.sceneKind === "bot") {
        // 3D Social Hub: Calm Blue Human Hub vs Pulsing Red Synchronized Bot Swarm!
        let hubCol = st.isBotAccount ? 0xef4444 : 0x06b6d4;
        let hub = new E3(new Cb(0.54, 20, 14), new c8({ color: hubCol, emissive: hubCol, emissiveIntensity: 0.45, shininess: 120 }));
        hub.position.set(0, 1.55, 0);
        propRoot.add(hub);
        let nodeCount = st.isBotAccount ? 10 : 5;
        let lineCoords = [];
        for (let i = 0; i < nodeCount; i++) {
          let ang = (i / nodeCount) * Math.PI * 2;
          let rad = st.isBotAccount ? 2.25 : 1.95;
          let nx = Math.cos(ang) * rad;
          let nz = Math.sin(ang) * rad;
          let ny = st.isBotAccount ? 1.55 : 1.15 + (i % 3) * 0.42;
          let nd = new E3(new Cb(0.24, 14, 12), new c8({ color: st.isBotAccount ? 0xfb7185 : 0x34d399, emissive: st.isBotAccount ? 0xb91c1c : 0x059669, shininess: 100 }));
          nd.position.set(nx, ny, nz);
          propRoot.add(nd);
          lineCoords.push(0, 1.55, 0, nx, ny, nz);
          let pulseOrb = new E3(new Cb(0.11, 10, 8), new m3({ color: st.isBotAccount ? 0xfde047 : 0x38bdf8 }));
          scanRoot.add(pulseOrb);
          animatedRefs.botPulses.push({ orb: pulseOrb, nx: nx, ny: ny, nz: nz, phase: st.isBotAccount ? 0 : i * 0.23, speed: st.isBotAccount ? 1.85 : 0.42 });
        }
        let lg = new n3();
        lg.setAttribute("position", new _4(new Float32Array(lineCoords), 3));
        propRoot.add(new rb(lg, new v6({ color: hubCol, transparent: !0, opacity: 0.55 })));
        anc1.set(0, 2.45, 0);
        anc2.set(0, 0.4, 2.2);
      }
    }

    let orbitYaw = 0.55;
    let orbitPitch = 0.44;
    let orbitDist = compact ? 10.6 : 9.8;
    let drag = null;
    let dom = renderer.domElement;
    dom.onpointerdown = ev => {
      drag = { x: ev.clientX, y: ev.clientY, yaw: orbitYaw, pitch: orbitPitch };
      dom.setPointerCapture && dom.setPointerCapture(ev.pointerId);
    };
    dom.onpointermove = ev => {
      if (!drag) return;
      orbitYaw = drag.yaw - (ev.clientX - drag.x) * 0.009;
      orbitPitch = Math.max(0.16, Math.min(1.38, drag.pitch + (ev.clientY - drag.y) * 0.007));
    };
    dom.onpointerup = () => { drag = null; };

    sceneApiRef.current = { sync: buildScene };
    buildScene();

    let tmpP = new Z();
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

      if (animatedRefs.sun) animatedRefs.sun.rotation.z = elapsed * 0.9;
      if (animatedRefs.alertRing) animatedRefs.alertRing.rotation.z = elapsed * 2.2;
      if (animatedRefs.scanBeam && st.sceneKind === "watermark") {
        animatedRefs.scanBeam.position.y = 1.55 + Math.sin(elapsed * 2.8) * 0.95;
      }
      if (animatedRefs.card) animatedRefs.card.rotation.y = Math.sin(elapsed * 0.9) * 0.22;
      for (let i = 0; i < animatedRefs.botPulses.length; i++) {
        let bp = animatedRefs.botPulses[i];
        let u = (elapsed * bp.speed + bp.phase) % 1;
        bp.orb.position.set(bp.nx * u, 1.55 + (bp.ny - 1.55) * u, bp.nz * u);
      }

      let dist = st.camMode === 1 ? (compact ? 7.6 : 6.8) : orbitDist;
      let pitch = st.camMode === 2 ? 1.3 : st.camMode === 1 ? Math.min(orbitPitch, 0.34) : orbitPitch;
      let lookY = st.camMode === 2 ? 0.6 : 1.15;
      let horiz = dist * Math.cos(pitch);
      camera.position.lerp(new Z(Math.sin(orbitYaw) * horiz, lookY + dist * Math.sin(pitch), Math.cos(orbitYaw) * horiz), 0.12);
      camera.lookAt(0, lookY, 0);

      renderer.render(scene, camera);

      if (!compact && w > 0 && h > 0) {
        let on = !!st.showLabels;
        placeLbl(lbl1Ref.current, anc1, on, w, h);
        placeLbl(lbl2Ref.current, anc2, on, w, h);
      }
    }

    rafId = requestAnimationFrame(animate);
    return () => {
      cancelAnimationFrame(rafId);
      sceneApiRef.current = null;
      try {
        renderer.dispose();
        renderer.forceContextLoss && renderer.forceContextLoss();
      } catch {}
    };
  }, [compact, U.settings.dark]);

  x.useEffect(() => {
    sceneApiRef.current && sceneApiRef.current.sync();
  }, [sceneKind, scannerOn, watermarkPattern, isBotAccount, clueFound]);

  if (webglFailed) {
    return W.jsx("div", { className: "nnFallback", children: G("3B WebGL desteklenmiyor|3D WebGL unavailable") });
  }

  let lbl1Text =
    sceneKind === "shadow_ambiguous"
      ? G("Bulutlu / Dağınık Işık|Overcast / Diffuse Light")
      : sceneKind.startsWith("shadow")
      ? G("Güneş (Sol üst)|Sun (Top-left)")
      : sceneKind === "mirror_ambiguous"
      ? G("Dar & Buğulu Ayna|Narrow Frosted Mirror")
      : sceneKind.startsWith("mirror")
      ? G("Gerçek Top: Mavi|Real Sphere: Cyan")
      : sceneKind === "watermark"
      ? G("C2PA / Filigran Kartı|C2PA / Watermark Card")
      : isBotAccount
      ? G("Yüksek Hızlı Senkron Ağ|High-Speed Sync Network")
      : G("Aralıklı Hesap Akışı|Irregular Account Flow");
  let lbl2Text =
    sceneKind === "shadow_ambiguous"
      ? G("Yönsüz Yumuşak Gölge|Soft Non-Directional Shadow")
      : sceneKind === "shadow_fake"
      ? G("Robot Gölgesi (Sol)|Robot Shadow (Left)")
      : sceneKind === "shadow_real"
      ? G("Robot Gölgesi (Sağ)|Robot Shadow (Right)")
      : sceneKind === "mirror_ambiguous"
      ? G("Kısmi Yansıma Alanı|Partial Reflection Area")
      : sceneKind === "mirror_fake"
      ? G("Ayna Yansıması: Mercan|Mirror Reflection: Coral")
      : sceneKind === "mirror_real"
      ? G("Ayna Yansıması: Mavi|Mirror Reflection: Cyan")
      : G("Dijital Adli Tarayıcı|Forensic Scanner");

  return W.jsxs("div", {
    className: "nnStageWrap",
    children: [
      W.jsxs("div", {
        className: "rl3DStage nn3DStage det3DStage" + (compact ? " compact" : "") + (expanded ? " expanded" : ""),
        children: [
          W.jsx("div", { ref: mountRef, className: "rl3DMount", role: "application", "aria-label": G("3B Dedektif İnceleme Masası|3D Forensic Inspection Table") }),
          !compact &&
            W.jsxs("div", {
              className: "nn3DLabelsLayer",
              "aria-hidden": "true",
              children: [
                W.jsx("span", { ref: lbl1Ref, className: "nn3DTag", children: W.jsx("b", { children: lbl1Text }) }),
                W.jsx("span", { ref: lbl2Ref, className: "nn3DTag tagHill", children: W.jsx("b", { children: lbl2Text }) })
              ]
            }),
          W.jsxs("div", {
            className: "rl3DOverlayTop",
            children: [
              W.jsxs("span", { className: "rl3DPill det3DPill", children: [W.jsx("i", {}), "3B WebGL", badgeText ? " · " + badgeText : ""] }),
              !compact &&
                W.jsxs("div", {
                  className: "nnTopRightCtrls",
                  children: [
                    W.jsxs("div", {
                      className: "rl3DCamGroup det3DCamGroup",
                      role: "group",
                      "aria-label": G("3B Kamera açısı|3D Camera angle"),
                      children: [
                        ["3B Masa|3D Table", "Yakın|Zoom", "Üstten|Top"].map((lbl, idx) =>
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
              children: W.jsx("small", { children: G("Sürükle: 3B sahneyi her açıdan incele|Drag: inspect 3D scene from every angle") })
            })
        ]
      }),
      !compact &&
        storyText &&
        W.jsxs("div", { className: "nnStoryBar", children: [W.jsx(li, { className: "acSvg" }), W.jsx("span", { children: G(storyText) })] })
    ]
  });
}
