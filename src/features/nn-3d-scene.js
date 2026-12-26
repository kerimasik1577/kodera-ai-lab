/*
 * Kodera AI Lab — Real-Time Three.js 3D WebGL Neural Network & Decision Mountain Studio (Lab 6)
 * Kid-friendly, oversized tactile 3D crystal neurons, bold glowing synapses, taller 3D decision
 * mountain with glowing 50% boundary river, live 3D-projected Turkish/English callout labels,
 * and full-width Expand toggle for classroom smartboards & laptops.
 */

function nn3DStage({
  net,
  prevNet = null,
  data = [],
  testData = null,
  showTrain = !0,
  showTest = !1,
  showTestErrors = !1,
  highlightIndices = null,
  sampleIdx = -1,
  sampleActs = null,
  waveSignal = null, // { id: number, kind: "forward" | "backprop" }
  initialView = 0, // 0: Hibrit 3B, 1: 3B Beyin, 2: 3B Yuzey
  compact = !1,
  badgeText = "",
  storyText = "",
  paintMode = !1,
  expanded = !1,
  onToggleExpand = null,
  onTerrainClick = null,
  onPointClick = null,
  onViewChange = null
}) {
  let mountRef = x.useRef(null);
  let camApiRef = x.useRef(null);
  let labelInRef = x.useRef(null);
  let labelHidRef = x.useRef(null);
  let labelOutRef = x.useRef(null);
  let labelHillRef = x.useRef(null);

  let [viewMode, setViewMode] = x.useState(initialView);
  let [showLabels, setShowLabels] = x.useState(!compact);
  let [webglFailed, setWebglFailed] = x.useState(!1);
  let [hoverCoord, setHoverCoord] = x.useState(null);

  let stateRef = x.useRef({
    net: net,
    prevNet: prevNet,
    data: data,
    testData: testData,
    showTrain: showTrain,
    showTest: showTest,
    showTestErrors: showTestErrors,
    highlightIndices: highlightIndices,
    sampleIdx: sampleIdx,
    sampleActs: sampleActs,
    waveSignal: waveSignal,
    viewMode: viewMode,
    showLabels: showLabels,
    paintMode: paintMode,
    onTerrainClick: onTerrainClick,
    onPointClick: onPointClick
  });
  stateRef.current = {
    net: net,
    prevNet: prevNet,
    data: data,
    testData: testData,
    showTrain: showTrain,
    showTest: showTest,
    showTestErrors: showTestErrors,
    highlightIndices: highlightIndices,
    sampleIdx: sampleIdx,
    sampleActs: sampleActs,
    waveSignal: waveSignal,
    viewMode: viewMode,
    showLabels: showLabels,
    paintMode: paintMode,
    onTerrainClick: onTerrainClick,
    onPointClick: onPointClick
  };

  let sceneApiRef = x.useRef(null);
  let lastWaveIdRef = x.useRef(waveSignal ? waveSignal.id : 0);

  function selectView(idx) {
    setViewMode(idx);
    onViewChange && onViewChange(idx);
  }

  // World mapping: data coordinates x1, x2 in [-1, 1] <-> 3D terrain XZ in [-2.95, 2.95]
  let HALF_SPAN = 2.95;
  let SURF_RES = compact ? 18 : 24;

  // Live output probability for the floating 3D "Karar" callout
  let NN = window.__KODERA_NN__;
  let probePt = sampleIdx >= 0 && data[sampleIdx] ? data[sampleIdx] : { x1: 0.45, x2: 0.35 };
  let liveOutPct = net && NN ? Math.round(NN.forward(net, probePt.x1, probePt.x2).prob * 100) : 50;
  let hiddenCount = net && net.sizes.length > 2 ? net.sizes.slice(1, -1).reduce((a, b) => a + b, 0) : 0;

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
    let bgHex = darkMode ? 0x061226 : 0xdcebff;
    scene.background = new Q(bgHex);
    scene.fog = new s2(bgHex, 22, 52);

    let camera = new vx(compact ? 41 : 39, 1.45, 0.1, 100);

    // Bright Pixar-like studio lighting
    let hemi = new ox(darkMode ? 0x93c5fd : 0xf4f9ff, darkMode ? 0x102040 : 0x8ea9d9, darkMode ? 1.12 : 1.44);
    let keyLight = new Cx(0xfff8ef, darkMode ? 1.6 : 1.88);
    keyLight.position.set(7.5, 14.5, 9.0);
    keyLight.castShadow = !0;
    keyLight.shadow.mapSize.set(1024, 1024);
    Object.assign(keyLight.shadow.camera, { left: -7.5, right: 7.5, top: 7.5, bottom: -7.5, near: 2, far: 32 });
    keyLight.shadow.camera.updateProjectionMatrix();
    keyLight.shadow.bias = -0.0008;

    let rimLight = new Cx(0x38bdf8, darkMode ? 1.15 : 0.72);
    rimLight.position.set(-8.5, 7.5, -7);
    scene.add(hemi, keyLight, keyLight.target, rimLight);

    // Studio sky gradient dome shader
    let skyGeo = new Cb(40, 24, 16);
    let skyMat = new o8({
      side: 1,
      depthWrite: !1,
      uniforms: {
        topCol: { value: new Q(darkMode ? 0x040b1d : 0x739ef0) },
        midCol: { value: new Q(darkMode ? 0x0e2348 : 0xbad6fc) },
        botCol: { value: new Q(darkMode ? 0x071329 : 0xe5f2ff) }
      },
      vertexShader: "varying vec3 vPos; void main(){ vPos = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
      fragmentShader:
        "uniform vec3 topCol; uniform vec3 midCol; uniform vec3 botCol; varying vec3 vPos; void main(){ float h = normalize(vPos).y; vec3 col = h > 0.0 ? mix(midCol, topCol, pow(h, 0.65)) : mix(midCol, botCol, clamp(-h * 2.5, 0.0, 1.0)); gl_FragColor = vec4(col, 1.0); }"
    });
    scene.add(new E3(skyGeo, skyMat));

    // Sleek glowing ceramic circular pedestal
    let pedestal = new Ey();
    let pedWhiteMat = new c8({ color: darkMode ? 0x132645 : 0xf6faff, shininess: 72, specular: 0xdbeafe });
    let pedInnerMat = new c8({ color: darkMode ? 0x0b1933 : 0xe6f0fd, shininess: 48 });
    let pedGlowMat = new m3({ color: darkMode ? 0x38bdf8 : 0x3b82f6, transparent: !0, opacity: darkMode ? 0.94 : 0.84 });
    let pedCyanMat = new m3({ color: 0x22d3ee, transparent: !0, opacity: darkMode ? 0.9 : 0.76 });

    let pedBase = new E3(new _b(4.7, 4.92, 0.38, 56), pedWhiteMat);
    pedBase.position.y = -0.35;
    pedBase.receiveShadow = !0;

    let pedRimOuter = new E3(new wb(4.8, 0.075, 10, 64), pedGlowMat);
    pedRimOuter.rotation.x = Math.PI / 2;
    pedRimOuter.position.y = -0.33;

    let pedRimTop = new E3(new wb(4.32, 0.06, 10, 64), pedCyanMat);
    pedRimTop.rotation.x = Math.PI / 2;
    pedRimTop.position.y = -0.14;

    let pedDeck = new E3(new _b(4.18, 4.28, 0.16, 56), pedInnerMat);
    pedDeck.position.y = -0.12;
    pedDeck.receiveShadow = !0;

    let terrainTray = new E3(
      new gb(HALF_SPAN * 2 + 0.36, 0.2, HALF_SPAN * 2 + 0.36),
      new c8({ color: darkMode ? 0x172f56 : 0x90b2e6, shininess: 48 })
    );
    terrainTray.position.y = -0.02;
    terrainTray.receiveShadow = !0;
    terrainTray.castShadow = !0;

    pedestal.add(pedBase, pedRimOuter, pedRimTop, pedDeck, terrainTray);
    scene.add(pedestal);

    // Floating cosmic sparkles
    let sparkCount = compact ? 36 : 74;
    let sparkPos = new Float32Array(sparkCount * 3);
    for (let i = 0; i < sparkCount; i++) {
      let ang = (i / sparkCount) * Math.PI * 2 * 4.3;
      let rad = 3.5 + (i % 8) * 0.45;
      sparkPos[i * 3] = Math.cos(ang) * rad;
      sparkPos[i * 3 + 1] = 0.6 + ((i * 23) % 100) * 0.045;
      sparkPos[i * 3 + 2] = Math.sin(ang) * rad;
    }
    let sparkGeo = new n3();
    sparkGeo.setAttribute("position", new _4(sparkPos, 3));
    let sparkles = new lb(
      sparkGeo,
      new ib({ color: darkMode ? 0x7dd3fc : 0xfde047, size: 0.12, transparent: !0, opacity: 0.72 })
    );
    scene.add(sparkles);

    // =========================================================================
    // 1. DRAMATIC, TALLER 3D DECISION MOUNTAIN WITH GLOWING 50% BOUNDARY RIVER
    // =========================================================================
    let terrainRoot = new Ey();
    scene.add(terrainRoot);

    let vertCount = SURF_RES * SURF_RES;
    let tPos = new Float32Array(vertCount * 3);
    let tCol = new Float32Array(vertCount * 3);
    let tIndices = [];

    for (let iz = 0; iz < SURF_RES; iz++) {
      let z = -HALF_SPAN + (iz / (SURF_RES - 1)) * (HALF_SPAN * 2);
      for (let ix = 0; ix < SURF_RES; ix++) {
        let px = -HALF_SPAN + (ix / (SURF_RES - 1)) * (HALF_SPAN * 2);
        let vi = iz * SURF_RES + ix;
        tPos[vi * 3] = px;
        tPos[vi * 3 + 1] = 0.6;
        tPos[vi * 3 + 2] = z;
        tCol[vi * 3] = 0.6;
        tCol[vi * 3 + 1] = 0.7;
        tCol[vi * 3 + 2] = 0.9;
      }
    }
    for (let iz = 0; iz < SURF_RES - 1; iz++) {
      for (let ix = 0; ix < SURF_RES - 1; ix++) {
        let a = iz * SURF_RES + ix;
        let b = a + 1;
        let c = a + SURF_RES;
        let d = c + 1;
        tIndices.push(a, c, b, b, c, d);
      }
    }

    let terrainGeo = new n3();
    terrainGeo.setAttribute("position", new _4(tPos, 3));
    terrainGeo.setAttribute("color", new _4(tCol, 3));
    terrainGeo.setIndex(tIndices);
    terrainGeo.computeVertexNormals();

    let terrainMat = new c8({
      vertexColors: !0,
      shininess: 84,
      specular: darkMode ? 0x38bdf8 : 0xffffff,
      side: 2
    });
    let terrainMesh = new E3(terrainGeo, terrainMat);
    terrainMesh.castShadow = !0;
    terrainMesh.receiveShadow = !0;
    terrainRoot.add(terrainMesh);

    // Crisp floating wireframe grid above the 3D surface
    let wirePairs = [];
    let stepW = 3;
    for (let iz = 0; iz < SURF_RES; iz += stepW) {
      for (let ix = 0; ix < SURF_RES - 1; ix++) {
        wirePairs.push(iz * SURF_RES + ix, iz * SURF_RES + ix + 1);
      }
    }
    for (let ix = 0; ix < SURF_RES; ix += stepW) {
      for (let iz = 0; iz < SURF_RES - 1; iz++) {
        wirePairs.push(iz * SURF_RES + ix, (iz + 1) * SURF_RES + ix);
      }
    }
    let wirePos = new Float32Array(wirePairs.length * 3);
    let wireGeo = new n3();
    wireGeo.setAttribute("position", new _4(wirePos, 3));
    let wireMesh = new rb(
      wireGeo,
      new v6({ color: darkMode ? 0x93c5fd : 0xffffff, transparent: !0, opacity: darkMode ? 0.26 : 0.38 })
    );
    terrainRoot.add(wireMesh);

    let pointsRoot = new Ey();
    terrainRoot.add(pointsRoot);

    let boundaryRoot = new Ey();
    terrainRoot.add(boundaryRoot);

    let paintCursor = new E3(
      new wb(0.32, 0.055, 10, 28),
      new m3({ color: 0xfde047, transparent: !0, opacity: 0.92 })
    );
    paintCursor.rotation.x = Math.PI / 2;
    paintCursor.visible = !1;
    terrainRoot.add(paintCursor);

    // CHUNKIER, PLAYFUL 3D DATA SPHERES & EXAM DIAMONDS (45% larger for kids!)
    let sphereGeo = new Cb(0.205, 18, 14);
    let testConeGeo = new vb(0.185, 0.26, 4);
    let misRingGeo = new wb(0.285, 0.042, 8, 22);
    let diffRingGeo = new wb(0.355, 0.046, 8, 24);
    let selRingGeo = new wb(0.38, 0.058, 10, 28);
    let cyanPtMat = new c8({ color: 0x06b6d4, emissive: 0x0284c7, shininess: 120, specular: 0xe0f2fe });
    let coralPtMat = new c8({ color: 0xfb7185, emissive: 0xe11d48, shininess: 120, specular: 0xffe4e6 });
    let cyanTestMat = new c8({ color: 0x38bdf8, emissive: 0x0284c7, shininess: 130 });
    let coralTestMat = new c8({ color: 0xfb923c, emissive: 0xc2410c, shininess: 130 });
    let misRingMat = new m3({ color: 0xfde047, transparent: !0, opacity: 0.96 });
    let diffRingMat = new m3({ color: 0xa855f7, transparent: !0, opacity: 0.95 });
    let selRingMat = new m3({ color: 0xfbbf24, transparent: !0, opacity: 0.98 });
    let curLineMat = new m3({ color: 0xffffff, transparent: !0, opacity: 0.95 });
    let prevDashMat = new m3({ color: 0xf59e0b, transparent: !0, opacity: 0.96 });
    let dashBarGeo = new gb(1, 0.045, 0.085);

    function linearBoundarySegment(netObj) {
      if (!netObj || !netObj.sizes || netObj.sizes.length !== 2 || netObj.sizes[0] !== 2 || netObj.sizes[1] !== 1) return null;
      let w1 = netObj.layers[0].W[0][0];
      let w2 = netObj.layers[0].W[0][1];
      let b = netObj.layers[0].b[0];
      if (Math.hypot(w1, w2) < 1e-4) return null;
      let hits = [];
      function pushHit(x1, x2) {
        if (x1 < -1.001 || x1 > 1.001 || x2 < -1.001 || x2 > 1.001) return;
        x1 = Math.max(-1, Math.min(1, x1));
        x2 = Math.max(-1, Math.min(1, x2));
        for (let k = 0; k < hits.length; k++) {
          if (Math.hypot(hits[k][0] - x1, hits[k][1] - x2) < 0.01) return;
        }
        hits.push([x1, x2]);
      }
      if (Math.abs(w2) > 1e-6) {
        pushHit(-1, -(b - w1) / w2);
        pushHit(1, -(b + w1) / w2);
      }
      if (Math.abs(w1) > 1e-6) {
        pushHit(-(b - w2) / w1, -1);
        pushHit(-(b + w2) / w1, 1);
      }
      if (hits.length < 2) return null;
      return [hits[0], hits[1]];
    }

    function addBoundaryRibbon(seg, curNN, curNet, dashed, mat) {
      if (!seg) return;
      let count = dashed ? 11 : 18;
      let dx = seg[1][0] - seg[0][0];
      let dz = seg[1][1] - seg[0][1];
      for (let i = 0; i < count; i++) {
        let t0 = i / count;
        let t1 = dashed ? (i + 0.56) / count : (i + 1) / count;
        let ax1 = seg[0][0] + dx * t0, ax2 = seg[0][1] + dz * t0;
        let bx1 = seg[0][0] + dx * t1, bx2 = seg[0][1] + dz * t1;
        let ay = probToY(curNN.forward(curNet, ax1, ax2).prob) + (dashed ? 0.068 : 0.048);
        let by = probToY(curNN.forward(curNet, bx1, bx2).prob) + (dashed ? 0.068 : 0.048);
        let p0 = new Z(ax1 * HALF_SPAN, ay, ax2 * HALF_SPAN);
        let p1 = new Z(bx1 * HALF_SPAN, by, bx2 * HALF_SPAN);
        let diff = new Z().subVectors(p1, p0);
        let len = diff.length();
        if (len < 0.02) continue;
        let bar = new E3(dashBarGeo, mat);
        bar.position.set((p0.x + p1.x) * 0.5, (p0.y + p1.y) * 0.5, (p0.z + p1.z) * 0.5);
        bar.lookAt(p1);
        bar.rotateY(Math.PI / 2);
        bar.scale.set(len, dashed ? 1.15 : 0.9, dashed ? 1.15 : 0.85);
        boundaryRoot.add(bar);
      }
    }

    // =========================================================================
    // 2. BIGGER, BOLDER 3D CRYSTALLINE NEURAL NETWORK + BRIGHT ENERGY PULSES
    // =========================================================================
    let brainRoot = new Ey();
    scene.add(brainRoot);

    let neuronsGroup = new Ey();
    let synapsesGroup = new Ey();
    let pulsesGroup = new Ey();
    brainRoot.add(synapsesGroup, neuronsGroup, pulsesGroup);

    // 50% larger crystal neurons & brighter photon orbs!
    let nodeGeo = new Cb(0.32, 22, 16);
    let nodeHaloGeo = new wb(0.42, 0.036, 8, 28);
    let unitCylGeo = new _b(1, 1, 1, 12);
    let pulseGeo = new Cb(0.12, 12, 10);
    let upVec = new Z(0, 1, 0);

    let brainMeta = {
      archKey: "",
      nodePositions: [],
      nodeMeshes: [],
      nodeMats: [],
      nodeHalos: [],
      synapses: [],
      pulses: [],
      anchors: {
        input: new Z(-2.1, 3.25, 0),
        hidden: new Z(0, 3.65, 0),
        output: new Z(2.1, 3.35, 0),
        hill: new Z(0, 0.72, 2.5)
      }
    };

    let activeWave = null;
    let selectedBeacon = null;

    function rebuildBrainArchitecture(curNet) {
      let archKey = curNet.sizes.join("-");
      if (archKey === brainMeta.archKey) return;
      brainMeta.archKey = archKey;

      while (neuronsGroup.children.length) neuronsGroup.remove(neuronsGroup.children[0]);
      while (synapsesGroup.children.length) synapsesGroup.remove(synapsesGroup.children[0]);
      while (pulsesGroup.children.length) pulsesGroup.remove(pulsesGroup.children[0]);

      brainMeta.nodePositions = [];
      brainMeta.nodeMeshes = [];
      brainMeta.nodeMats = [];
      brainMeta.nodeHalos = [];
      brainMeta.synapses = [];
      brainMeta.pulses = [];

      let numLayers = curNet.sizes.length;
      let totalSpanX = numLayers === 2 ? 3.5 : numLayers === 3 ? 4.7 : 5.4;

      for (let l = 0; l < numLayers; l++) {
        let count = curNet.sizes[l];
        let lx = numLayers === 1 ? 0 : -totalSpanX / 2 + (l / (numLayers - 1)) * totalSpanX;
        let layerPos = [];
        let layerMeshes = [];
        let layerMats = [];
        let layerHalos = [];

        let maxSpreadZ = Math.min(3.1, (count - 1) * 0.74);
        for (let i = 0; i < count; i++) {
          let frac = count === 1 ? 0 : (i / (count - 1)) * 2 - 1;
          let lz = frac * (maxSpreadZ * 0.5);
          let archY = (1 - frac * frac) * (count > 2 ? 0.56 : 0.18) + (l > 0 && l < numLayers - 1 ? 0.25 : 0);
          let pos = new Z(lx, 2.7 + archY, lz);
          layerPos.push(pos);

          let baseCol = l === 0 ? 0xf8fafc : l === numLayers - 1 ? 0x38bdf8 : 0x60a5fa;
          let mat = new c8({
            color: baseCol,
            emissive: l === 0 ? 0x1e3a5f : 0x0c4a6e,
            shininess: 120,
            specular: 0xffffff
          });
          let mesh = new E3(nodeGeo, mat);
          mesh.position.copy(pos);
          let sc = l === numLayers - 1 ? 1.24 : count >= 7 ? 0.8 : count >= 5 ? 0.92 : 1.06;
          mesh.scale.setScalar(sc);
          mesh.castShadow = !0;
          neuronsGroup.add(mesh);

          let haloMat = new m3({
            color: l === numLayers - 1 ? 0x34d399 : l === 0 ? 0x93c5fd : 0x38bdf8,
            transparent: !0,
            opacity: 0.75
          });
          let halo = new E3(nodeHaloGeo, haloMat);
          halo.position.copy(pos);
          halo.scale.setScalar(sc * 1.04);
          neuronsGroup.add(halo);

          layerMeshes.push(mesh);
          layerMats.push(mat);
          layerHalos.push(halo);
        }

        brainMeta.nodePositions.push(layerPos);
        brainMeta.nodeMeshes.push(layerMeshes);
        brainMeta.nodeMats.push(layerMats);
        brainMeta.nodeHalos.push(layerHalos);
      }

      // Compute clean label anchor points above each layer!
      let inNodes = brainMeta.nodePositions[0];
      let outNodes = brainMeta.nodePositions[numLayers - 1];
      brainMeta.anchors.input.set(inNodes[0].x, 3.62, 0);
      brainMeta.anchors.output.set(outNodes[0].x, 3.72, 0);
      if (numLayers > 2) {
        let midL = Math.floor(numLayers / 2);
        brainMeta.anchors.hidden.set(brainMeta.nodePositions[midL][0].x, 4.18, 0);
      } else {
        brainMeta.anchors.hidden.set(0, 3.75, 0);
      }

      // Create bolder 3D glowing weight synapse tubes
      for (let l = 0; l < numLayers - 1; l++) {
        let fromNodes = brainMeta.nodePositions[l];
        let toNodes = brainMeta.nodePositions[l + 1];
        for (let o = 0; o < toNodes.length; o++) {
          for (let i = 0; i < fromNodes.length; i++) {
            let p0 = fromNodes[i];
            let p1 = toNodes[o];
            let diff = new Z().subVectors(p1, p0);
            let len = diff.length();
            let dir = diff.clone().normalize();

            let sMat = new c8({
              color: 0x38bdf8,
              emissive: 0x0284c7,
              transparent: !0,
              opacity: 0.78,
              shininess: 95
            });
            let tube = new E3(unitCylGeo, sMat);
            tube.position.set((p0.x + p1.x) * 0.5, (p0.y + p1.y) * 0.5, (p0.z + p1.z) * 0.5);
            tube.quaternion.setFromUnitVectors(upVec, dir);
            tube.scale.set(0.045, len, 0.045);
            synapsesGroup.add(tube);

            brainMeta.synapses.push({
              layer: l,
              from: i,
              to: o,
              mesh: tube,
              mat: sMat,
              len: len,
              p0: p0,
              p1: p1
            });
          }
        }
      }

      // Bright glowing photon orbs traveling along synapses
      let pulseTotal = Math.min(compact ? 14 : 26, Math.max(6, brainMeta.synapses.length));
      for (let p = 0; p < pulseTotal; p++) {
        let pm = new m3({ color: 0xe0f2fe, transparent: !0, opacity: 0.96 });
        let orb = new E3(pulseGeo, pm);
        pulsesGroup.add(orb);
        brainMeta.pulses.push({
          orb: orb,
          mat: pm,
          synIdx: p % Math.max(1, brainMeta.synapses.length),
          phase: p / pulseTotal,
          speed: 0.4 + (p % 5) * 0.08
        });
      }
    }

    // Taller, super readable 3D decision elevation
    function probToY(p) {
      return 0.14 + p * 1.46;
    }

    function syncAll() {
      let st = stateRef.current;
      let curNN = window.__KODERA_NN__;
      if (!st.net || !curNN) return;

      rebuildBrainArchitecture(st.net);

      // 1. Update smooth 3D Decision Mountain with bright glowing white 50% river strip!
      let surf = curNN.computeSurface(st.net, SURF_RES);
      let posAttr = terrainGeo.attributes.position;
      let colAttr = terrainGeo.attributes.color;
      let pArr = posAttr.array;
      let cArr = colAttr.array;

      for (let vi = 0; vi < vertCount; vi++) {
        let p = surf.values[vi];
        pArr[vi * 3 + 1] = probToY(p);

        // Bright glowing white decision border right around p = 0.50!
        let nearBorder = Math.max(0, 1 - Math.abs(p - 0.5) / 0.085);
        let r, g, b;
        if (p < 0.5) {
          let t = p * 2;
          r = 0.97 * (1 - t) + (darkMode ? 0.58 : 0.94) * t;
          g = 0.39 * (1 - t) + (darkMode ? 0.64 : 0.96) * t;
          b = 0.44 * (1 - t) + (darkMode ? 0.78 : 1.0) * t;
        } else {
          let t = (p - 0.5) * 2;
          r = (darkMode ? 0.58 : 0.94) * (1 - t) + 0.08 * t;
          g = (darkMode ? 0.64 : 0.96) * (1 - t) + 0.67 * t;
          b = (darkMode ? 0.78 : 1.0) * (1 - t) + 0.99 * t;
        }
        // Highlight the 50% boundary line cleanly in luminous white
        r = r * (1 - nearBorder * 0.55) + 1.0 * (nearBorder * 0.55);
        g = g * (1 - nearBorder * 0.55) + 1.0 * (nearBorder * 0.55);
        b = b * (1 - nearBorder * 0.55) + 1.0 * (nearBorder * 0.55);
        cArr[vi * 3] = r;
        cArr[vi * 3 + 1] = g;
        cArr[vi * 3 + 2] = b;
      }
      posAttr.needsUpdate = !0;
      colAttr.needsUpdate = !0;
      terrainGeo.computeVertexNormals();

      let wPos = wireGeo.attributes.position.array;
      for (let k = 0; k < wirePairs.length; k++) {
        let vi = wirePairs[k];
        wPos[k * 3] = pArr[vi * 3];
        wPos[k * 3 + 1] = pArr[vi * 3 + 1] + 0.018;
        wPos[k * 3 + 2] = pArr[vi * 3 + 2];
      }
      wireGeo.attributes.position.needsUpdate = !0;

      // 1b. Crisp dividing line (solid) and previous dividing line (dashed) for linear models
      while (boundaryRoot.children.length) boundaryRoot.remove(boundaryRoot.children[0]);
      addBoundaryRibbon(linearBoundarySegment(st.net), curNN, st.net, !1, curLineMat);
      if (st.prevNet) addBoundaryRibbon(linearBoundarySegment(st.prevNet), curNN, st.net, !0, prevDashMat);

      // 2. Rebuild oversized glossy 3D Data Spheres & Exam Diamonds
      while (pointsRoot.children.length) pointsRoot.remove(pointsRoot.children[0]);
      selectedBeacon = null;

      let hlSet = st.highlightIndices
        ? (st.highlightIndices instanceof Set ? st.highlightIndices : new Set(st.highlightIndices))
        : null;
      let pts = st.data || [];
      if (st.showTrain !== !1) {
        for (let i = 0; i < pts.length; i++) {
          let pt = pts[i];
          let pred = curNN.forward(st.net, pt.x1, pt.x2).prob;
          let wx = pt.x1 * HALF_SPAN;
          let wz = pt.x2 * HALF_SPAN;
          let wy = probToY(pred) + 0.23;
          let wrong = (pred >= 0.5 ? 1 : 0) !== pt.y;

          let sp = new E3(sphereGeo, pt.y === 1 ? cyanPtMat : coralPtMat);
          sp.position.set(wx, wy, wz);
          sp.castShadow = !0;
          pointsRoot.add(sp);

          if (wrong) {
            let ring = new E3(misRingGeo, misRingMat);
            ring.rotation.x = Math.PI / 2;
            ring.position.set(wx, wy - 0.08, wz);
            pointsRoot.add(ring);
          }

          if (hlSet && hlSet.has(i)) {
            let dRing = new E3(diffRingGeo, diffRingMat);
            dRing.rotation.x = Math.PI / 2;
            dRing.position.set(wx, wy + 0.05, wz);
            pointsRoot.add(dRing);
          }

          if (i === st.sampleIdx) {
            let sGroup = new Ey();
            let sRing = new E3(selRingGeo, selRingMat);
            sRing.rotation.x = Math.PI / 2;
            let beam = new E3(
              new _b(0.04, 0.08, 2.2, 10, 1, !0),
              new m3({ color: 0xfbbf24, transparent: !0, opacity: 0.42, depthWrite: !1, side: 2 })
            );
            beam.position.y = 1.1;
            sGroup.add(sRing, beam);
            sGroup.position.set(wx, wy, wz);
            pointsRoot.add(sGroup);
            selectedBeacon = sRing;
          }
        }
      }

      if (st.showTest && st.testData && st.testData.length) {
        for (let j = 0; j < st.testData.length; j++) {
          let tp = st.testData[j];
          let tpred = curNN.forward(st.net, tp.x1, tp.x2).prob;
          let tx = tp.x1 * HALF_SPAN;
          let tz = tp.x2 * HALF_SPAN;
          let ty = probToY(tpred) + 0.3;
          let dg = new Ey();
          let dMat = tp.y === 1 ? cyanTestMat : coralTestMat;
          let topC = new E3(testConeGeo, dMat);
          topC.position.y = 0.12;
          let botC = new E3(testConeGeo, dMat);
          botC.rotation.x = Math.PI;
          botC.position.y = -0.12;
          dg.add(topC, botC);
          dg.position.set(tx, ty, tz);
          pointsRoot.add(dg);
          if (st.showTestErrors && (tpred >= 0.5 ? 1 : 0) !== tp.y) {
            let tring = new E3(misRingGeo, misRingMat);
            tring.rotation.x = Math.PI / 2;
            tring.position.set(tx, ty - 0.12, tz);
            pointsRoot.add(tring);
          }
        }
      }

      // 3. Sync bold 3D Synapse Tube thickness & color to real weights
      for (let s = 0; s < brainMeta.synapses.length; s++) {
        let syn = brainMeta.synapses[s];
        let w = st.net.layers[syn.layer].W[syn.to][syn.from];
        let mag = Math.min(1, Math.abs(w) / 3.0);
        let radius = 0.024 + mag * 0.068;
        syn.mesh.scale.set(radius, syn.len, radius);

        if (w >= 0) {
          syn.mat.color.setHex(0x38bdf8);
          syn.mat.emissive.setRGB(0.04 * mag, 0.42 * mag, 0.72 * mag);
        } else {
          syn.mat.color.setHex(0xfb7185);
          syn.mat.emissive.setRGB(0.72 * mag, 0.14 * mag, 0.24 * mag);
        }
        syn.mat.opacity = 0.34 + mag * 0.64;
      }

      // 4. Sync 3D Crystal Neuron brightness to live sample activations
      let acts = st.sampleActs;
      if (!acts) {
        let pPt = st.sampleIdx >= 0 && pts[st.sampleIdx] ? pts[st.sampleIdx] : { x1: 0.45, x2: 0.35 };
        acts = curNN.forward(st.net, pPt.x1, pPt.x2).acts;
      }
      for (let l = 0; l < brainMeta.nodeMats.length; l++) {
        let row = acts[l] || [];
        let isOut = l === brainMeta.nodeMats.length - 1;
        for (let i = 0; i < brainMeta.nodeMats[l].length; i++) {
          let val = row[i] !== undefined ? row[i] : 0;
          let signed = isOut ? val * 2 - 1 : Math.max(-1, Math.min(1, val));
          let m = brainMeta.nodeMats[l][i];
          if (signed >= 0) {
            m.color.setRGB(0.42 - 0.3 * signed, 0.84 + 0.13 * signed, 0.99);
            m.emissive.setRGB(0.04, 0.36 * signed + 0.08, 0.6 * signed + 0.14);
          } else {
            let neg = -signed;
            m.color.setRGB(0.99, 0.6 - 0.22 * neg, 0.64 - 0.22 * neg);
            m.emissive.setRGB(0.6 * neg + 0.08, 0.12 * neg + 0.03, 0.18 * neg + 0.04);
          }
        }
      }
    }

    // Orbit camera + ray-plane picking
    let orbitYaw = 0.46;
    let orbitPitch = 0.42;
    let orbitDist = compact ? 13.6 : 12.8;
    let dragState = null;

    function pickDataCoords(clientX, clientY) {
      let rect = renderer.domElement.getBoundingClientRect();
      if (!rect.width || !rect.height) return null;
      let ndcX = ((clientX - rect.left) / rect.width) * 2 - 1;
      let ndcY = -((clientY - rect.top) / rect.height) * 2 + 1;
      let pFar = new Z(ndcX, ndcY, 0.5).unproject(camera);
      let dir = pFar.sub(camera.position).normalize();
      if (Math.abs(dir.y) < 1e-4) return null;
      let tPlane = (0.78 - camera.position.y) / dir.y;
      if (tPlane <= 0) return null;
      let hx = camera.position.x + dir.x * tPlane;
      let hz = camera.position.z + dir.z * tPlane;
      if (Math.abs(hx) > HALF_SPAN * 1.04 || Math.abs(hz) > HALF_SPAN * 1.04) return null;
      let x1 = Math.max(-0.95, Math.min(0.95, hx / HALF_SPAN));
      let x2 = Math.max(-0.95, Math.min(0.95, hz / HALF_SPAN));
      return { x1: +x1.toFixed(2), x2: +x2.toFixed(2), wx: hx, wz: hz };
    }

    let dom = renderer.domElement;
    // Phase 12: shared zoom / keyboard orbit / reset helpers
    const baseYaw = orbitYaw, basePitch = orbitPitch, baseDist = orbitDist;
    const camApi = {
      zoom: k => { orbitDist = Math.max(baseDist * 0.6, Math.min(baseDist * 1.5, orbitDist * k)); },
      nudge: (dy, dp) => { orbitYaw += dy; orbitPitch = Math.max(0.14, Math.min(1.38, orbitPitch + dp)); },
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
          orbitPitch = Math.max(0.14, Math.min(1.38, dragState.pitch + dy * 0.007));
        }
        return;
      }
      let st = stateRef.current;
      if (st.onTerrainClick || st.onPointClick) {
        let hit = pickDataCoords(ev.clientX, ev.clientY);
        setHoverCoord(hit);
        if (hit && st.paintMode) {
          paintCursor.position.set(hit.wx, 0.95, hit.wz);
          paintCursor.visible = !0;
          dom.style.cursor = "crosshair";
        } else {
          paintCursor.visible = !1;
          dom.style.cursor = hit ? "pointer" : "grab";
        }
      }
    };
    dom.onpointerup = ev => {
      if (dragState && !dragState.moved) {
        let st = stateRef.current;
        let hit = pickDataCoords(ev.clientX, ev.clientY);
        if (hit) {
          if (st.onPointClick && st.data && st.data.length) {
            let bestI = -1;
            let bestD = 0.32;
            for (let i = 0; i < st.data.length; i++) {
              let d = Math.hypot(st.data[i].x1 - hit.x1, st.data[i].x2 - hit.x2);
              if (d < bestD) {
                bestD = d;
                bestI = i;
              }
            }
            if (bestI >= 0) st.onPointClick(bestI);
          } else if (st.onTerrainClick) {
            st.onTerrainClick(hit.x1, hit.x2);
          }
        }
      }
      dragState = null;
    };
    dom.onpointerleave = () => {
      paintCursor.visible = !1;
      setHoverCoord(null);
    };

    sceneApiRef.current = {
      sync: syncAll,
      triggerWave: kind => {
        activeWave = { kind: kind, startSec: perf6.time * 0.001, duration: kind === "backprop" ? 1.35 : 1.0 };
      }
    };

    let t0 = performance.now();
    syncAll();

    // Helper: project a 3D world point to 2D overlay CSS coords (zero React re-renders!)
    let tmpProj = new Z();
    function placeTag(el, worldPos, visible, w, h) {
      if (!el) return;
      if (!visible) {
        el.style.opacity = "0";
        return;
      }
      tmpProj.copy(worldPos).project(camera);
      if (tmpProj.z > 1) {
        el.style.opacity = "0";
        return;
      }
      let sx = (tmpProj.x * 0.5 + 0.5) * w;
      let sy = (-tmpProj.y * 0.5 + 0.5) * h;
      // Keep floating tags cleanly clear of top/bottom HUD pills
      sx = Math.max(66, Math.min(w - 66, sx));
      sy = Math.max(52, Math.min(h - 46, sy));
      el.style.transform = "translate(" + sx.toFixed(1) + "px," + sy.toFixed(1) + "px) translate(-50%,-50%)";
      el.style.opacity = "1";
    }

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

      sparkles.rotation.y = elapsed * 0.055;
      brainRoot.position.y = Math.sin(elapsed * 1.9) * 0.06;
      brainRoot.visible = st.viewMode !== 2;

      for (let l = 0; l < brainMeta.nodeHalos.length; l++) {
        for (let i = 0; i < brainMeta.nodeHalos[l].length; i++) {
          let hMesh = brainMeta.nodeHalos[l][i];
          hMesh.rotation.x = elapsed * 1.1 + l * 0.6 + i * 0.4;
          hMesh.rotation.y = elapsed * 1.4 + i * 0.5;
        }
      }

      if (selectedBeacon) selectedBeacon.rotation.z = elapsed * 2.4;

      // Animate forward & backpropagation energy photons along 3D synapses
      let waveFrac = -1;
      let waveKind = "forward";
      if (activeWave) {
        waveFrac = (elapsed - activeWave.startSec) / activeWave.duration;
        waveKind = activeWave.kind;
        if (waveFrac > 1.05) {
          activeWave = null;
          waveFrac = -1;
        }
      }

      let syns = brainMeta.synapses;
      let numL = Math.max(1, st.net?.layers?.length || 1);
      for (let p = 0; p < brainMeta.pulses.length; p++) {
        let it = brainMeta.pulses[p];
        if (!syns.length) continue;
        let syn = syns[it.synIdx % syns.length];
        if (waveFrac >= 0) {
          let isBack = waveKind === "backprop";
          let layerOrder = isBack ? numL - 1 - syn.layer : syn.layer;
          let segStart = layerOrder / numL;
          let segLen = 1 / numL;
          let localT = (waveFrac - segStart) / segLen;
          if (localT >= 0 && localT <= 1) {
            let u = isBack ? 1 - localT : localT;
            it.orb.visible = !0;
            it.orb.position.set(
              syn.p0.x + (syn.p1.x - syn.p0.x) * u,
              syn.p0.y + (syn.p1.y - syn.p0.y) * u,
              syn.p0.z + (syn.p1.z - syn.p0.z) * u
            );
            it.orb.scale.setScalar(1.65);
            it.mat.color.setHex(isBack ? 0xfb7185 : 0x38f8ff);
          } else {
            it.orb.visible = !1;
          }
        } else {
          let u = (elapsed * it.speed + it.phase) % 1;
          it.orb.visible = !0;
          it.orb.position.set(
            syn.p0.x + (syn.p1.x - syn.p0.x) * u,
            syn.p0.y + (syn.p1.y - syn.p0.y) * u,
            syn.p0.z + (syn.p1.z - syn.p0.z) * u
          );
          it.orb.scale.setScalar(0.95);
          it.mat.color.setHex(0xe0f2fe);
        }
      }

      // Smooth camera transition for Hibrit 3B / 3B Beyin / 3B Yüzey
      let targetLookY = 1.48;
      let targetDist = orbitDist;
      let targetPitch = orbitPitch;
      if (st.viewMode === 1) {
        targetLookY = 2.88;
        targetDist = (compact ? 9.2 : 8.2) * (orbitDist / baseDist);
        targetPitch = Math.min(orbitPitch, 0.3);
      } else if (st.viewMode === 2) {
        targetLookY = 0.45;
        targetDist = (compact ? 11.2 : 10.2) * (orbitDist / baseDist);
        targetPitch = Math.max(orbitPitch, 0.64);
      }

      let horiz = targetDist * Math.cos(targetPitch);
      let vy = targetLookY + targetDist * Math.sin(targetPitch);
      camera.position.lerp(new Z(Math.sin(orbitYaw) * horiz, vy, Math.cos(orbitYaw) * horiz), 0.12);
      camera.lookAt(0, targetLookY, 0);

      renderer.render(scene, camera);

      // Update live 3D-projected floating callout badges
      if (!compact && w > 0 && h > 0) {
        let on = !!st.showLabels;
        let showBrainTags = on && st.viewMode !== 2;
        let hasHidden = (st.net?.sizes?.length || 2) > 2;
        placeTag(labelInRef.current, brainMeta.anchors.input, showBrainTags, w, h);
        placeTag(labelHidRef.current, brainMeta.anchors.hidden, showBrainTags && hasHidden, w, h);
        placeTag(labelOutRef.current, brainMeta.anchors.output, showBrainTags, w, h);
        placeTag(labelHillRef.current, brainMeta.anchors.hill, on && st.viewMode !== 1, w, h);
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

  x.useEffect(() => {
    sceneApiRef.current && sceneApiRef.current.sync();
  }, [net, prevNet, data, testData, showTrain, showTest, showTestErrors, highlightIndices, sampleIdx, sampleActs]);

  x.useEffect(() => {
    if (waveSignal && waveSignal.id && waveSignal.id !== lastWaveIdRef.current) {
      lastWaveIdRef.current = waveSignal.id;
      sceneApiRef.current && sceneApiRef.current.triggerWave(waveSignal.kind || "forward");
    }
  }, [waveSignal]);

  if (webglFailed || k6Flat()) return W.jsx(K6Map,{kind:"nn",net,prevNet,data,showTrain,showTest,showTestErrors,testData,highlightIndices,onPointClick,onTerrainClick,sampleIdx,badgeText,storyText});

  return W.jsxs("div", {
    className: "nnStageWrap",
    children: [
      W.jsxs("div", {
        className: "rl3DStage nn3DStage" + (compact ? " compact" : "") + (expanded ? " expanded" : ""),
        children: [
          W.jsx("div", {
            ref: mountRef,
            className: "rl3DMount",
            role: "img",
            "aria-label": G("3B etkileşimli Yapay Beyin Stüdyosu|3D interactive Neural Network Studio")
          }),
          !compact &&
            W.jsxs("div", {
              className: "nn3DLabelsLayer",
              "aria-hidden": "true",
              children: [
                W.jsxs("span", {
                  ref: labelInRef,
                  className: "nn3DTag tagIn",
                  children: [W.jsx("b", { children: G("1. Girdi|1. Input") }), " x₁, x₂"]
                }),
                W.jsxs("span", {
                  ref: labelHidRef,
                  className: "nn3DTag tagHid",
                  children: [
                    W.jsx("b", { children: G("2. Gizli Beyin|2. Hidden Brain") }),
                    " ",
                    hiddenCount,
                    " ",
                    G("nöron|neurons")
                  ]
                }),
                W.jsxs("span", {
                  ref: labelOutRef,
                  className: "nn3DTag tagOut",
                  children: [W.jsx("b", { children: G("Karar|Decision") }), " %", liveOutPct]
                }),
                W.jsxs("span", {
                  ref: labelHillRef,
                  className: "nn3DTag tagHill",
                  children: [
                    W.jsx("b", { children: G("3B Karar Tepesi|3D Decision Hill") }),
                    " · ",
                    G("Yüksek = Mavi|High = Cyan")
                  ]
                })
              ]
            }),
          W.jsxs("div", {
            className: "rl3DOverlayTop",
            children: [
              W.jsxs("span", {
                className: "rl3DPill nn3DPill",
                children: [W.jsx("i", {}), G("3B WebGL|3D WebGL"), badgeText ? " · " + badgeText : ""]
              }),
              !compact &&
                W.jsxs("div", {
                  className: "nnTopRightCtrls",
                  children: [
                    W.jsx(K12CamTools, { apiRef: camApiRef }),
                    W.jsxs("div", {
                      className: "rl3DCamGroup nn3DCamGroup",
                      role: "group",
                      "aria-label": G("3B Görünüm modu|3D View mode"),
                      children: [
                        ["Hibrit 3B|Hybrid 3D", "3B Beyin|3D Brain", "3B Yüzey|3D Surface"].map((lbl, idx) =>
                          W.jsx(
                            "button",
                            {
                              type: "button",
                              className: viewMode === idx ? "active" : "",
                              "aria-pressed": viewMode === idx,
                              onClick: () => selectView(idx),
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
                      title: G("3B etiketleri aç/kapat|Toggle 3D labels"),
                      children: G(showLabels ? "Etiketler: Açık|Labels: On" : "Etiketler|Labels")
                    }),
                    onToggleExpand &&
                      W.jsxs("button", {
                        type: "button",
                        className: "nnHudBtn" + (expanded ? " on" : ""),
                        onClick: onToggleExpand,
                        title: G(expanded ? "Normal boyuta dön|Exit large view" : "3B sahneyi büyüt|Enlarge 3D stage"),
                        children: [W.jsx(expanded ? xi : _i, {}), G(expanded ? "Küçült|Shrink" : "Büyüt|Enlarge")]
                      })
                  ]
                })
            ]
          }),
          !compact &&
            W.jsxs("div", {
              className: "rl3DOverlayBottom",
              children: [
                W.jsx("small", {
                  children: hoverCoord && paintMode
                    ? "x₁: " + hoverCoord.x1 + ", x₂: " + hoverCoord.x2 + " · " + G("Top bırakmak için tıkla|Click to drop sphere")
                    : onPointClick
                      ? G("Sürükle: 3B döndür · Topa tıkla: örnek seç|Drag: orbit 3D · Click sphere: pick sample")
                      : G("Sürükle: 3B döndür · Yukarıdan görünüm seç|Drag: orbit 3D · Switch views above")
                })
              ]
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
