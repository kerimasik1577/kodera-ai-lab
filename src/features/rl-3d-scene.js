/*
 * Kodera AI Lab — Real-Time Three.js 3D WebGL Robotics Arena for Lab 5 (Oyun Zekâsı Arenası)
 *
 * Uses the bundled Three.js 0.187.0 classes in scope inside app-base.js:
 *   mT (WebGLRenderer), c2 (Scene), Ey (Group), E3 (Mesh), vx (PerspectiveCamera),
 *   Q (Color), Z (Vector3), s2 (Fog), gb (BoxGeometry), Cb (SphereGeometry),
 *   _b (CylinderGeometry), vb (ConeGeometry), wb (TorusGeometry), Sb (PlaneGeometry),
 *   n3 (BufferGeometry), _4 (Float32BufferAttribute),
 *   c8 (MeshPhongMaterial), l8 (MeshLambertMaterial), m3 (MeshBasicMaterial),
 *   o8 (ShaderMaterial), ib (PointsMaterial), lb (Points),
 *   Cx (DirectionalLight), ox (HemisphereLight)
 */

function rl3DBoard({
  grid,
  Q: qTable,
  agentPos = 0,
  trail = [],
  showHeat = !0,
  showArrows = !0,
  selectedTile = -1,
  onTileClick = null,
  compact = !1,
  celebrate = !1,
  hazardPenalty = null,
  badgeText = ""
}) {
  let mountRef = x.useRef(null);
  const losses = x.useRef(new Map());
  let camApiRef = x.useRef(null);
  let [camMode, setCamMode] = x.useState(0); // 0: Izometrik, 1: Takip, 2: Ustten
  let [webglFailed, setWebglFailed] = x.useState(!1);
  let [hoveredTile, setHoveredTile] = x.useState(-1);

  let stateRef = x.useRef({
    grid: grid,
    Q: qTable,
    agentPos: agentPos,
    trail: trail,
    showHeat: showHeat,
    showArrows: showArrows,
    selectedTile: selectedTile,
    camMode: camMode,
    celebrate: celebrate,
    onTileClick: onTileClick
  });
  stateRef.current = {
    grid: grid,
    Q: qTable,
    agentPos: agentPos,
    trail: trail,
    showHeat: showHeat,
    showArrows: showArrows,
    selectedTile: selectedTile,
    camMode: camMode,
    celebrate: celebrate,
    onTileClick: onTileClick
  };

  let sceneApiRef = x.useRef(null);

  // Helper: map grid index (0..35) <-> 3D world XZ coords centered at origin
  function idxToXZ(idx) {
    let r = Math.floor(idx / 6);
    let c = idx % 6;
    return [(c - 2.5) * 1.12, (r - 2.5) * 1.12];
  }

  function xzToIdx(xVal, zVal) {
    let c = Math.round(xVal / 1.12 + 2.5);
    let r = Math.round(zVal / 1.12 + 2.5);
    if (r < 0 || r >= 6 || c < 0 || c >= 6) return -1;
    return r * 6 + c;
  }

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
    renderer.domElement.className = "rl3DCanvas";
    renderer.domElement.style.touchAction = "none";
    container.innerHTML = "";
    container.append(renderer.domElement);

    let scene = new c2();
    let bgHex = darkMode ? 0x081920 : 0xdaf4ec;
    scene.background = new Q(bgHex);
    scene.fog = new s2(bgHex, 18, 42);

    let camera = new vx(compact ? 42 : 40, 1.4, 0.1, 100);

    // Studio Lighting (warm key light + emerald/sky bounce + rim)
    let hemi = new ox(darkMode ? 0x99f6e4 : 0xf0fdfa, darkMode ? 0x0f2e2c : 0x86c5b5, darkMode ? 1.05 : 1.35);
    let keyLight = new Cx(0xfff6e5, darkMode ? 1.55 : 1.85);
    keyLight.position.set(7.5, 13.5, 8.5);
    keyLight.castShadow = !0;
    keyLight.shadow.mapSize.set(1024, 1024);
    Object.assign(keyLight.shadow.camera, { left: -7, right: 7, top: 7, bottom: -7, near: 2, far: 30 });
    keyLight.shadow.camera.updateProjectionMatrix();
    keyLight.shadow.bias = -0.0008;

    let rimLight = new Cx(0x34d399, darkMode ? 0.85 : 0.55);
    rimLight.position.set(-8, 6, -7);
    scene.add(hemi, keyLight, keyLight.target, rimLight);

    // Studio sky gradient dome shader
    let skyGeo = new Cb(36, 24, 16);
    let skyMat = new o8({
      side: 1,
      depthWrite: !1,
      uniforms: {
        topCol: { value: new Q(darkMode ? 0x05131a : 0x56b9a2) },
        midCol: { value: new Q(darkMode ? 0x0c2c30 : 0xa7e5d2) },
        botCol: { value: new Q(darkMode ? 0x071a1f : 0xdaf5ec) }
      },
      vertexShader: "varying vec3 vPos; void main(){ vPos = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
      fragmentShader:
        "uniform vec3 topCol; uniform vec3 midCol; uniform vec3 botCol; varying vec3 vPos; void main(){ float h = normalize(vPos).y; vec3 col = h > 0.0 ? mix(midCol, topCol, pow(h, 0.65)) : mix(midCol, botCol, clamp(-h * 2.5, 0.0, 1.0)); gl_FragColor = vec4(col, 1.0); }"
    });
    scene.add(new E3(skyGeo, skyMat));

    // Sleek circular tech diorama pedestal matching the 3D cover art!
    let pedestal = new Ey();
    let pedBase = new E3(new _b(5.45, 5.7, 0.34, 48), new c8({ color: darkMode ? 0x162b33 : 0xf4faf8, shininess: 48 }));
    pedBase.position.y = -0.44;
    pedBase.receiveShadow = !0;
    let pedGlowRing = new E3(
      new wb(5.12, 0.065, 10, 64),
      new m3({ color: 0x34d399, transparent: !0, opacity: darkMode ? 0.9 : 0.78 })
    );
    pedGlowRing.rotation.x = Math.PI / 2;
    pedGlowRing.position.y = -0.26;

    let pedInner = new E3(new _b(4.92, 5.06, 0.16, 48), new c8({ color: darkMode ? 0x0f222a : 0xe4f3ee, shininess: 35 }));
    pedInner.position.y = -0.22;
    pedInner.receiveShadow = !0;

    let boardTray = new E3(new gb(7.08, 0.24, 7.08), new c8({ color: darkMode ? 0x123938 : 0x5ca698, shininess: 42 }));
    boardTray.position.y = -0.13;
    boardTray.receiveShadow = !0;
    boardTray.castShadow = !0;

    pedestal.add(pedBase, pedGlowRing, pedInner, boardTray);
    scene.add(pedestal);

    // Floating ambient sparkles around the diorama
    let sparkCount = compact ? 36 : 70;
    let sparkPos = new Float32Array(sparkCount * 3);
    for (let i = 0; i < sparkCount; i++) {
      let ang = (i / sparkCount) * Math.PI * 2 * 3.7;
      let rad = 3.8 + (i % 7) * 0.48;
      sparkPos[i * 3] = Math.cos(ang) * rad;
      sparkPos[i * 3 + 1] = 0.5 + ((i * 19) % 100) * 0.032;
      sparkPos[i * 3 + 2] = Math.sin(ang) * rad;
    }
    let sparkGeo = new n3();
    sparkGeo.setAttribute("position", new _4(sparkPos, 3));
    let sparkles = new lb(sparkGeo, new ib({ color: darkMode ? 0x6ee7b7 : 0xfde047, size: 0.11, transparent: !0, opacity: 0.72 }));
    scene.add(sparkles);

    // Shared geometries & base materials
    let tileGeo = new gb(0.98, 0.2, 0.98);
    let wallGeo = new gb(0.94, 0.74, 0.94);
    let wallCapGeo = new gb(0.84, 0.12, 0.84);
    let wallTrimGeo = new gb(0.97, 0.06, 0.97);
    let hazardBaseGeo = new _b(0.42, 0.48, 0.16, 16);
    let hazardDomeGeo = new Cb(0.3, 16, 12);
    let hazardRingGeo = new wb(0.41, 0.045, 8, 24);
    let starConeGeo = new vb(0.24, 0.34, 4);
    let starRingGeo = new wb(0.32, 0.035, 8, 24);
    let arrowShaftGeo = new _b(0.055, 0.055, 0.3, 10);
    let arrowHeadGeo = new vb(0.145, 0.24, 12);
    let orbGeo = new Cb(0.11, 12, 10);

    let tileMeshes = [];
    let tileMats = [];
    let arrowGroups = [];
    let tilesRoot = new Ey();
    let arrowsRoot = new Ey();
    let propsRoot = new Ey();
    let trailRoot = new Ey();
    scene.add(tilesRoot, arrowsRoot, propsRoot, trailRoot);

    for (let idx = 0; idx < 36; idx++) {
      let [tx, tz] = idxToXZ(idx);
      let isEven = (Math.floor(idx / 6) + (idx % 6)) % 2 === 0;
      let mat = new c8({
        color: isEven ? (darkMode ? 0x19363e : 0xf5f2e4) : darkMode ? 0x132b33 : 0x76bfb0,
        shininess: 46,
        emissive: 0x000000
      });
      let mesh = new E3(tileGeo, mat);
      mesh.position.set(tx, 0, tz);
      mesh.receiveShadow = !0;
      mesh.castShadow = !0;
      tilesRoot.add(mesh);
      tileMeshes.push(mesh);
      tileMats.push(mat);

      // Floating 3D policy arrow for each tile
      let ag = new Ey();
      let aMat = new c8({ color: 0x10b981, emissive: 0x059669, shininess: 90 });
      let shaft = new E3(arrowShaftGeo, aMat);
      shaft.rotation.x = Math.PI / 2;
      shaft.position.z = -0.08;
      let head = new E3(arrowHeadGeo, aMat);
      head.rotation.x = Math.PI / 2;
      head.position.z = 0.16;
      ag.add(shaft, head);
      ag.position.set(tx, 0.26, tz);
      ag.visible = !1;
      arrowsRoot.add(ag);
      arrowGroups.push(ag);
    }

    // Hover & selected 3D neon frame rings
    let hoverFrame = new E3(new gb(1.04, 0.08, 1.04), new m3({ color: 0x38bdf8, transparent: !0, opacity: 0.45 }));
    hoverFrame.visible = !1;
    let selectFrame = new E3(new gb(1.07, 0.1, 1.07), new m3({ color: 0xf59e0b, transparent: !0, opacity: 0.55 }));
    selectFrame.visible = !1;
    scene.add(hoverFrame, selectFrame);

    // Build adorable Koda 3D AI Robot Agent (matches 3D cover art!)
    let robot = new Ey();
    let whiteMat = new c8({ color: 0xf8fafc, shininess: 95, specular: 0x667788 });
    let tealMat = new c8({ color: 0x10b981, emissive: 0x065f46, shininess: 85 });
    let visorMat = new c8({ color: 0x0f172a, shininess: 120, specular: 0x94a3b8 });
    let eyeMat = new m3({ color: 0x38f8ff });

    let torso = new E3(new _b(0.24, 0.2, 0.34, 18), whiteMat);
    torso.position.y = 0.36;
    torso.castShadow = !0;

    let belly = new E3(new _b(0.18, 0.16, 0.16, 16), tealMat);
    belly.position.set(0, 0.35, 0.11);

    let head = new E3(new Cb(0.28, 22, 16), whiteMat);
    head.scale.set(1.08, 0.94, 0.96);
    head.position.y = 0.72;
    head.castShadow = !0;

    let visor = new E3(new gb(0.38, 0.2, 0.12), visorMat);
    visor.position.set(0, 0.72, 0.2);

    let eyeL = new E3(new Cb(0.042, 10, 10), eyeMat);
    eyeL.position.set(-0.085, 0.73, 0.265);
    let eyeR = new E3(new Cb(0.042, 10, 10), eyeMat);
    eyeR.position.set(0.085, 0.73, 0.265);

    let earL = new E3(new _b(0.07, 0.07, 0.08, 12), tealMat);
    earL.rotation.z = Math.PI / 2;
    earL.position.set(-0.31, 0.72, 0);
    let earR = new E3(new _b(0.07, 0.07, 0.08, 12), tealMat);
    earR.rotation.z = Math.PI / 2;
    earR.position.set(0.31, 0.72, 0);

    let antStem = new E3(new _b(0.02, 0.02, 0.18, 8), tealMat);
    antStem.position.set(0, 1.04, 0);
    let antTip = new E3(new Cb(0.055, 12, 12), new m3({ color: 0x34d399 }));
    antTip.position.set(0, 1.14, 0);

    let armL = new E3(new _b(0.055, 0.05, 0.24, 10), whiteMat);
    armL.position.set(-0.29, 0.38, 0.02);
    armL.rotation.z = 0.28;
    let armR = new E3(new _b(0.055, 0.05, 0.24, 10), whiteMat);
    armR.position.set(0.29, 0.38, 0.02);
    armR.rotation.z = -0.28;

    let thrusterRing = new E3(new wb(0.24, 0.036, 10, 24), new m3({ color: 0x38f8ff, transparent: !0, opacity: 0.85 }));
    thrusterRing.rotation.x = Math.PI / 2;
    thrusterRing.position.y = 0.14;

    robot.add(torso, belly, head, visor, eyeL, eyeR, earL, earR, antStem, antTip, armL, armR, thrusterRing);
    robot.scale.setScalar(1.16);
    scene.add(robot);

    let animatedStars = [];
    let animatedHazards = [];
    let animatedGoal = null;
    let lastGridKey = "";
    let lastTrailKey = "";

    function rebuildProps(curGrid) {
      let key = curGrid.join(",");
      if (key === lastGridKey) return;
      lastGridKey = key;

      while (propsRoot.children.length) propsRoot.remove(propsRoot.children[0]);
      animatedStars = [];
      animatedHazards = [];
      animatedGoal = null;

      let wallMat = new c8({ color: darkMode ? 0x224652 : 0x3f757c, shininess: 48 });
      let wallCapMat = new c8({ color: darkMode ? 0x346270 : 0x5b959c, shininess: 65 });
      let wallTrimMat = new m3({ color: 0x2dd4bf, transparent: !0, opacity: 0.45 });
      let hazBaseMat = new c8({ color: 0x1e293b, shininess: 60 });
      let hazDomeMat = new c8({ color: 0xef4444, emissive: 0xb91c1c, shininess: 90 });
      let hazRingMat = new m3({ color: 0xf97316, transparent: !0, opacity: 0.85 });
      let starMat = new c8({ color: 0xfbbf24, emissive: 0xb45309, shininess: 120, specular: 0xfffbeb });
      let starRingMat = new m3({ color: 0xfde047, transparent: !0, opacity: 0.72 });

      for (let idx = 0; idx < 36; idx++) {
        let cell = curGrid[idx];
        let [tx, tz] = idxToXZ(idx);

        if (cell === 1) {
          // Architectural 3D maze wall block
          let wg = new Ey();
          let body = new E3(wallGeo, wallMat);
          body.position.y = 0.47;
          body.castShadow = !0;
          body.receiveShadow = !0;
          let cap = new E3(wallCapGeo, wallCapMat);
          cap.position.y = 0.87;
          cap.castShadow = !0;
          let trim = new E3(wallTrimGeo, wallTrimMat);
          trim.position.y = 0.16;
          wg.add(body, cap, trim);
          wg.position.set(tx, 0, tz);
          propsRoot.add(wg);
        } else if (cell === 2) {
          // Pulsing plasma hazard core
          let hg = new Ey();
          let base = new E3(hazardBaseGeo, hazBaseMat);
          base.position.y = 0.18;
          base.castShadow = !0;
          let dome = new E3(hazardDomeGeo, hazDomeMat);
          dome.scale.set(1, 0.78, 1);
          dome.position.y = 0.28;
          let ring = new E3(hazardRingGeo, hazRingMat);
          ring.rotation.x = Math.PI / 2;
          ring.position.y = 0.3;
          hg.add(base, dome, ring);
          hg.position.set(tx, 0, tz);
          propsRoot.add(hg);
          animatedHazards.push({ group: hg, dome: dome, ring: ring, phase: idx * 0.7 });
        } else if (cell === 3) {
          // Spinning floating golden 3D crystal star
          let sg = new Ey();
          let topCone = new E3(starConeGeo, starMat);
          topCone.position.y = 0.17;
          topCone.castShadow = !0;
          let botCone = new E3(starConeGeo, starMat);
          botCone.rotation.x = Math.PI;
          botCone.position.y = -0.17;
          let halo = new E3(starRingGeo, starRingMat);
          halo.rotation.x = Math.PI / 2;
          sg.add(topCone, botCone, halo);
          sg.position.set(tx, 0.65, tz);
          propsRoot.add(sg);
          animatedStars.push({ group: sg, halo: halo, phase: idx * 0.9 });
        } else if (cell === 4) {
          // Holographic Emerald Goal Beacon & Flag!
          let gg = new Ey();
          let pad = new E3(new _b(0.42, 0.46, 0.14, 24), new c8({ color: 0x059669, emissive: 0x047857, shininess: 90 }));
          pad.position.y = 0.16;
          let beam = new E3(
            new _b(0.24, 0.36, 1.55, 20, 1, !0),
            new m3({ color: 0x34d399, transparent: !0, opacity: 0.24, depthWrite: !1, side: 2 })
          );
          beam.position.y = 0.92;
          let pole = new E3(new _b(0.032, 0.032, 1.38, 10), new c8({ color: 0xa7f3d0, emissive: 0x10b981, shininess: 100 }));
          pole.position.set(-0.08, 0.85, 0);
          let flag = new E3(new gb(0.56, 0.34, 0.04), new c8({ color: 0x34d399, emissive: 0x059669, shininess: 90 }));
          flag.position.set(0.2, 1.28, 0);
          let finial = new E3(new Cb(0.07, 12, 12), new m3({ color: 0xfde047 }));
          finial.position.set(-0.08, 1.56, 0);
          let ring1 = new E3(new wb(0.45, 0.032, 8, 28), new m3({ color: 0x6ee7b7, transparent: !0, opacity: 0.85 }));
          ring1.rotation.x = Math.PI / 2;
          ring1.position.y = 0.28;
          let ring2 = new E3(new wb(0.32, 0.025, 8, 24), new m3({ color: 0x34d399, transparent: !0, opacity: 0.72 }));
          ring2.rotation.x = Math.PI / 2;
          ring2.position.y = 0.62;
          gg.add(pad, beam, pole, flag, finial, ring1, ring2);
          gg.position.set(tx, 0, tz);
          propsRoot.add(gg);
          animatedGoal = { group: gg, flag: flag, ring1: ring1, ring2: ring2, beam: beam };
        } else if (cell === 5) {
          // Luminous Start Launch Pad
          let stRing = new E3(new wb(0.36, 0.042, 8, 24), new m3({ color: 0x38bdf8, transparent: !0, opacity: 0.85 }));
          stRing.rotation.x = Math.PI / 2;
          stRing.position.set(tx, 0.13, tz);
          propsRoot.add(stRing);
        }
      }
    }

    function rebuildTrail(curTrail) {
      let key = (curTrail || []).join(",");
      if (key === lastTrailKey) return;
      lastTrailKey = key;

      while (trailRoot.children.length) trailRoot.remove(trailRoot.children[0]);
      if (!curTrail || curTrail.length < 2) return;

      let orbMat = new m3({ color: 0x34d399, transparent: !0, opacity: 0.9 });
      let segMat = new m3({ color: 0x6ee7b7, transparent: !0, opacity: 0.78 });
      for (let i = 0; i < curTrail.length; i++) {
        let [x1, z1] = idxToXZ(curTrail[i]);
        let orb = new E3(orbGeo, orbMat);
        orb.position.set(x1, 0.2, z1);
        trailRoot.add(orb);
        if (i + 1 < curTrail.length) {
          let [x2, z2] = idxToXZ(curTrail[i + 1]);
          let dx = x2 - x1;
          let dz = z2 - z1;
          let dist = Math.hypot(dx, dz);
          if (dist > 0.05) {
            let seg = new E3(new gb(0.11, 0.045, dist), segMat);
            seg.position.set((x1 + x2) / 2, 0.19, (z1 + z2) / 2);
            seg.rotation.y = Math.atan2(dx, dz);
            trailRoot.add(seg);
          }
        }
      }
    }

    // Update tiles Q-heatmap elevation/emissive and 3D policy arrows
    function syncVisuals() {
      let st = stateRef.current;
      rebuildProps(st.grid);
      rebuildTrail(st.trail);

      let q = st.Q;
      let maxVal = 1;
      let minVal = -1;
      if (q) {
        for (let i = 0; i < 36; i++) {
          if (st.grid[i] === 1) continue;
          let m = Math.max(...q[i]);
          if (m > maxVal) maxVal = m;
          if (m < minVal) minVal = m;
        }
      }

      // Direction rotation in Three.js XZ (0:Up -z, 1:Right +x, 2:Down +z, 3:Left -x)
      let dirAngles = [Math.PI, Math.PI / 2, 0, -Math.PI / 2];

      for (let idx = 0; idx < 36; idx++) {
        let cell = st.grid[idx];
        let mesh = tileMeshes[idx];
        let mat = tileMats[idx];
        let ag = arrowGroups[idx];
        let row = q ? q[idx] : [0, 0, 0, 0];
        let bestQ = Math.max(...row);
        let bestA = row.indexOf(bestQ);
        const unique = window.__KODERA_RL__.bestMoves(row).length===1;
        let learned = row.some(v => Math.abs(v) > 0.05);

        let targetY = 0;
        if (st.showHeat && cell !== 1 && learned) {
          if (bestQ >= 0) {
            let ratio = Math.min(1, bestQ / Math.max(12, maxVal));
            mat.emissive.setRGB(0.03 * ratio, 0.42 * ratio, 0.28 * ratio);
            targetY = ratio * 0.09;
          } else {
            let ratio = Math.min(1, Math.abs(bestQ) / Math.max(12, Math.abs(minVal)));
            mat.emissive.setRGB(0.45 * ratio, 0.06 * ratio, 0.06 * ratio);
          }
        } else {
          mat.emissive.setHex(0x000000);
        }
        mesh.position.y = targetY;

        if (st.showArrows && unique && cell !== 1 && cell !== 4 && learned) {
          ag.visible = !0;
          ag.position.y = targetY + 0.21;
          ag.rotation.y = dirAngles[bestA];
        } else {
          ag.visible = !1;
        }
      }

      if (st.selectedTile >= 0 && st.selectedTile < 36) {
        let [sx, sz] = idxToXZ(st.selectedTile);
        selectFrame.position.set(sx, 0.12, sz);
        selectFrame.visible = !0;
      } else {
        selectFrame.visible = !1;
      }
    }

    // Orbit camera & exact ray-plane tile picking (no Raycaster needed!)
    let orbitYaw = 0.68;
    let orbitPitch = 0.68;
    let orbitDist = compact ? 13.8 : 13.3;
    // Fit the board on the first frame, even when rendering at a low frame rate.
    camera.position.set(Math.sin(orbitYaw)*orbitDist*Math.cos(orbitPitch),orbitDist*Math.sin(orbitPitch),Math.cos(orbitYaw)*orbitDist*Math.cos(orbitPitch));
    let dragState = null;

    function pickTileFromClient(clientX, clientY) {
      let rect = renderer.domElement.getBoundingClientRect();
      if (!rect.width || !rect.height) return -1;
      let ndcX = ((clientX - rect.left) / rect.width) * 2 - 1;
      let ndcY = -((clientY - rect.top) / rect.height) * 2 + 1;
      let pFar = new Z(ndcX, ndcY, 0.5).unproject(camera);
      let dir = pFar.sub(camera.position).normalize();
      if (Math.abs(dir.y) < 1e-4) return -1;
      let tPlane = (0.1 - camera.position.y) / dir.y;
      if (tPlane <= 0) return -1;
      let hitX = camera.position.x + dir.x * tPlane;
      let hitZ = camera.position.z + dir.z * tPlane;
      return xzToIdx(hitX, hitZ);
    }

    let dom = renderer.domElement;
    dom.setAttribute("aria-label",G("Kamera · Oklarla döndür, 0 ile sıfırla|Camera · Rotate with arrows, reset with 0"));
    // Phase 12: shared zoom / keyboard orbit / reset helpers
    const baseYaw = orbitYaw, basePitch = orbitPitch, baseDist = orbitDist;
    const camApi = {
      zoom: k => { orbitDist = Math.max(baseDist * 0.6, Math.min(baseDist * 1.5, orbitDist * k)); },
      nudge: (dy, dp) => { orbitYaw += dy; orbitPitch = Math.max(0.32, Math.min(1.42, orbitPitch + dp)); },
      reset: () => { orbitYaw = baseYaw; orbitPitch = basePitch; orbitDist = baseDist; }
    };
    const detachCam = k12AttachCamera(dom, camApi, { dblclick: false });
    camApiRef.current = camApi;
    dom.onpointerdown = ev => {
      dragState = { x: ev.clientX, y: ev.clientY, yaw: orbitYaw, pitch: orbitPitch, moved: !1 };
      dom.setPointerCapture && dom.setPointerCapture(ev.pointerId);
    };
    dom.onpointermove = ev => {
      if (dragState) {
        let dx = ev.clientX - dragState.x;
        let dy = ev.clientY - dragState.y;
        if (Math.hypot(dx, dy) > 5) dragState.moved = !0;
        if (dragState.moved) {
          orbitYaw = dragState.yaw - dx * 0.009;
          orbitPitch = Math.max(0.32, Math.min(1.42, dragState.pitch + dy * 0.007));
        }
        return;
      }
      if (stateRef.current.onTileClick) {
        let hit = pickTileFromClient(ev.clientX, ev.clientY);
        setHoveredTile(hit);
        if (hit >= 0) {
          let [hx, hz] = idxToXZ(hit);
          hoverFrame.position.set(hx, 0.13, hz);
          hoverFrame.visible = !0;
          dom.style.cursor = "pointer";
        } else {
          hoverFrame.visible = !1;
          dom.style.cursor = "grab";
        }
      }
    };
    dom.onpointerup = ev => {
      if (dragState && !dragState.moved && stateRef.current.onTileClick) {
        let hit = pickTileFromClient(ev.clientX, ev.clientY);
        if (hit >= 0) stateRef.current.onTileClick(hit);
      }
      dragState = null;
    };
    dom.onpointerleave = () => {
      hoverFrame.visible = !1;
      setHoveredTile(-1);
    };

    // Smooth robot interpolation state
    let [initX, initZ] = idxToXZ(stateRef.current.agentPos || 0);
    let curRx = initX;
    let curRz = initZ;
    let curRotY = 0;

    sceneApiRef.current = {
      sync: syncVisuals,
      resetCam: () => {
        orbitYaw = 0.68;
        orbitPitch = 0.68;
        orbitDist = baseDist;
      }
    };
    syncVisuals();

    let rafId = 0;
    const projected = new Z();
    let t0 = performance.now();

    const perf6=k6Clock(dom,renderer,()=>setWebglFailed(true));
    function animate(now) {
      rafId = requestAnimationFrame(animate);
      if(!perf6.advance(now)) return;
      now=t0+perf6.time;
      let elapsed = perf6.time / 1000;
      let st = stateRef.current;

      // Resize responsively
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

      // Smoothly move & turn Koda 3D Robot toward target tile
      let [targetX, targetZ] = idxToXZ(st.agentPos || 0);
      let dx = targetX - curRx;
      let dz = targetZ - curRz;
      if (Math.hypot(dx, dz) > 0.02) {
        let desiredRot = Math.atan2(dx, dz);
        let diff = ((desiredRot - curRotY + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
        curRotY += diff * 0.22;
      }
      curRx += dx * 0.18;
      curRz += dz * 0.18;

      let bob = Math.sin(elapsed * 4.2) * 0.065;
      let cheerJump = st.celebrate ? Math.abs(Math.sin(elapsed * 7.5)) * 0.42 : 0;
      robot.position.set(curRx, 0.13 + bob + cheerJump, curRz);
      robot.rotation.y = st.celebrate ? curRotY + elapsed * 3.5 : curRotY;
      thrusterRing.scale.setScalar(0.92 + Math.sin(elapsed * 9) * 0.12);

      // Animate spinning golden stars
      for (let i = 0; i < animatedStars.length; i++) {
        let it = animatedStars[i];
        it.group.rotation.y = elapsed * 2.1 + it.phase;
        it.group.position.y = 0.62 + Math.sin(elapsed * 3.2 + it.phase) * 0.09;
        it.halo.rotation.z = elapsed * 1.8;
      }

      // Animate pulsing lava hazards
      for (let i = 0; i < animatedHazards.length; i++) {
        let it = animatedHazards[i];
        let pulse = 1 + Math.sin(elapsed * 4.8 + it.phase) * 0.1;
        it.dome.scale.set(pulse, 0.78 * pulse, pulse);
        it.ring.rotation.z = -elapsed * 2.2 + it.phase;
      }

      // Animate holographic Goal beacon
      if (animatedGoal) {
        animatedGoal.flag.rotation.y = Math.sin(elapsed * 4.5) * 0.18;
        animatedGoal.ring1.rotation.z = elapsed * 1.6;
        animatedGoal.ring2.rotation.z = -elapsed * 2.4;
        animatedGoal.ring2.position.y = 0.45 + Math.sin(elapsed * 2.8) * 0.22;
      }

      // Gentle sparkle drift
      sparkles.rotation.y = elapsed * 0.06;

      // Camera mode positioning
      if (st.camMode === 1) {
        // Follow Koda closely
        let cx = curRx + Math.sin(orbitYaw) * 5.4 * (orbitDist / baseDist);
        let cz = curRz + Math.cos(orbitYaw) * 5.4 * (orbitDist / baseDist);
        camera.position.lerp(new Z(cx, 4.5 * (orbitDist / baseDist), cz), 0.1);
        camera.lookAt(curRx, 0.5, curRz);
      } else if (st.camMode === 2) {
        // Top-down tactical view (ideal for painting walls/hazards!)
        camera.position.lerp(new Z(0, (compact ? 14.2 : 13.2) * (orbitDist / baseDist), 0.9), 0.14);
        camera.lookAt(0, 0, 0);
      } else {
        // Classic 3/4 Isometric Diorama orbit
        let horiz = orbitDist * Math.cos(orbitPitch);
        let vy = orbitDist * Math.sin(orbitPitch);
        camera.position.lerp(new Z(Math.sin(orbitYaw) * horiz, vy, Math.cos(orbitYaw) * horiz), 0.14);
        camera.lookAt(0, -0.06, 0);
      }

      renderer.render(scene, camera);
      // Keep each penalty on its own square while the camera moves.
      for (const [i, label] of losses.current) {
        const [tx,tz] = idxToXZ(i);
        projected.set(tx,0.55,tz).project(camera);
        label.hidden = projected.z>1 || Math.abs(projected.x)>1 || Math.abs(projected.y)>1;
        label.style.left = (projected.x+1)*50+"%";
        label.style.top = (1-projected.y)*50+"%";
      }
    }

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      detachCam();
      camApiRef.current = null;
      perf6.close(scene);
      sceneApiRef.current = null;
      try {
        renderer.dispose();
        renderer.forceContextLoss && renderer.forceContextLoss();
      } catch {}
    };
  }, [compact, U.settings.dark, k6quality(), webglFailed]);

  // Sync dynamic props into running Three.js scene without recreating WebGL context
  x.useEffect(() => {
    sceneApiRef.current && sceneApiRef.current.sync();
  }, [grid, qTable, trail, showHeat, showArrows, selectedTile]);

  const h=x.createElement;
  const board=h(rlGridBoard,{grid,Q:qTable,agentPos,trail,showHeat,showArrows,selectedTile,onTileClick,compact,hazardPenalty});
  if (webglFailed || k6Flat()) return board;

  return W.jsxs("div", {
    className: "socFlow rlBoardWrap",
    children: [
      h("div",{className:"rl3DStage"+(compact?" compact":"")},
        h("div",{ref:mountRef,className:"rl3DMount"}),
        hazardPenalty!=null && grid.map((v,i)=>v===2?h("span",{
          key:i,className:"rlPenalty",ref:el=>{if(el) losses.current.set(i,el); else losses.current.delete(i)},
          "aria-label":G("Tuzak |Hazard ")+hazardPenalty
        },String(hazardPenalty).replace("-","−")):null)),
      W.jsxs("div", {
        className: "rlBoardTools",
        children: [
          W.jsxs("span", {
            className: "rl3DPill",
            children: [W.jsx("i", {}), G("3B WebGL|3D WebGL"), badgeText ? " · " + badgeText : ""]
          }),
          !compact && W.jsx(K12CamTools, { apiRef: camApiRef, onResetExtra: () => setCamMode(0) }),
          !compact &&
            W.jsxs("div", {
              className: "rl3DCamGroup",
              role: "group",
              "aria-label": G("3B Kamera açısı|3D Camera angle"),
              children: [
                ["İzometrik|Isometric", "Takip|Follow", "Üstten|Top"].map((lbl, idx) =>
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
            })
        ]
      }),
      !compact && h("small",null,hoveredTile>=0
        ? G("Kare |Tile ")+"("+(Math.floor(hoveredTile/6)+1)+", "+(hoveredTile%6+1)+")"
        : G("Oklarla döndür · 0 ile sıfırla|Arrows rotate · 0 resets")),
      onTileClick && h("details",{className:"rlDetails rlKeys"},
        h("summary",null,G("Klavyeyle kare seç|Choose a tile by keyboard")),
        h("small",null,G("Oklarla ilerle. Seçmek için Enter’a bas.|Move with arrows. Press Enter to select.")),board)
    ]
  });
}
