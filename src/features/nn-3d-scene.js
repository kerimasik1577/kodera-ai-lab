/*
 * Kodera AI Lab — Real-Time Three.js 3D WebGL Neural Network & Decision Mountain Studio (Lab 6)
 *
 * Uses the bundled Three.js 0.187.0 symbols in scope inside app-base.js:
 *   mT (WebGLRenderer), c2 (Scene), Ey (Group), E3 (Mesh), vx (PerspectiveCamera),
 *   Q (Color), Z (Vector3), s2 (Fog), gb (BoxGeometry), Cb (SphereGeometry),
 *   _b (CylinderGeometry), vb (ConeGeometry), wb (TorusGeometry), n3 (BufferGeometry),
 *   _4 (Float32BufferAttribute), c8 (MeshPhongMaterial), m3 (MeshBasicMaterial),
 *   o8 (ShaderMaterial), v6 (LineBasicMaterial), rb (LineSegments),
 *   ib (PointsMaterial), lb (Points), Cx (DirectionalLight), ox (HemisphereLight)
 */

function nn3DStage({
  net,
  data = [],
  testData = null,
  showTest = !1,
  sampleIdx = -1,
  sampleActs = null,
  waveSignal = null, // { id: number, kind: "forward" | "backprop" }
  initialView = 0, // 0: Hibrit 3B, 1: 3B Beyin, 2: 3B Yuzey
  compact = !1,
  badgeText = "",
  paintMode = !1,
  onTerrainClick = null,
  onPointClick = null,
  onViewChange = null
}) {
  let mountRef = x.useRef(null);
  let [viewMode, setViewMode] = x.useState(initialView);
  let [webglFailed, setWebglFailed] = x.useState(!1);
  let [hoverCoord, setHoverCoord] = x.useState(null);

  let stateRef = x.useRef({
    net: net,
    data: data,
    testData: testData,
    showTest: showTest,
    sampleIdx: sampleIdx,
    sampleActs: sampleActs,
    waveSignal: waveSignal,
    viewMode: viewMode,
    paintMode: paintMode,
    onTerrainClick: onTerrainClick,
    onPointClick: onPointClick
  });
  stateRef.current = {
    net: net,
    data: data,
    testData: testData,
    showTest: showTest,
    sampleIdx: sampleIdx,
    sampleActs: sampleActs,
    waveSignal: waveSignal,
    viewMode: viewMode,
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

  // World mapping: data coordinates x1, x2 in [-1, 1] <-> 3D terrain XZ in [-2.85, 2.85]
  let HALF_SPAN = 2.85;
  let SURF_RES = compact ? 16 : 22;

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
    let bgHex = darkMode ? 0x061226 : 0xdcebff;
    scene.background = new Q(bgHex);
    scene.fog = new s2(bgHex, 20, 48);

    let camera = new vx(compact ? 42 : 40, 1.45, 0.1, 100);

    // Studio sapphire-periwinkle lighting (warm key + cool cyan rim + sky hemisphere)
    let hemi = new ox(darkMode ? 0x93c5fd : 0xf0f7ff, darkMode ? 0x102040 : 0x8ea9d9, darkMode ? 1.05 : 1.38);
    let keyLight = new Cx(0xfff7ec, darkMode ? 1.55 : 1.82);
    keyLight.position.set(7.5, 14, 9.0);
    keyLight.castShadow = !0;
    keyLight.shadow.mapSize.set(1024, 1024);
    Object.assign(keyLight.shadow.camera, { left: -7, right: 7, top: 7, bottom: -7, near: 2, far: 30 });
    keyLight.shadow.camera.updateProjectionMatrix();
    keyLight.shadow.bias = -0.0008;

    let rimLight = new Cx(0x38bdf8, darkMode ? 1.05 : 0.65);
    rimLight.position.set(-8, 7, -7);
    scene.add(hemi, keyLight, keyLight.target, rimLight);

    // Studio sky gradient dome shader matching nn-cover.webp
    let skyGeo = new Cb(38, 24, 16);
    let skyMat = new o8({
      side: 1,
      depthWrite: !1,
      uniforms: {
        topCol: { value: new Q(darkMode ? 0x040b1d : 0x7aa4ef) },
        midCol: { value: new Q(darkMode ? 0x0e2348 : 0xbdd7fb) },
        botCol: { value: new Q(darkMode ? 0x071329 : 0xe4f1ff) }
      },
      vertexShader: "varying vec3 vPos; void main(){ vPos = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
      fragmentShader:
        "uniform vec3 topCol; uniform vec3 midCol; uniform vec3 botCol; varying vec3 vPos; void main(){ float h = normalize(vPos).y; vec3 col = h > 0.0 ? mix(midCol, topCol, pow(h, 0.65)) : mix(midCol, botCol, clamp(-h * 2.5, 0.0, 1.0)); gl_FragColor = vec4(col, 1.0); }"
    });
    scene.add(new E3(skyGeo, skyMat));

    // Glowing multi-tier ceramic white-and-sapphire circular diorama pedestal
    let pedestal = new Ey();
    let pedWhiteMat = new c8({ color: darkMode ? 0x132645 : 0xf4f8ff, shininess: 68, specular: 0xcbe3ff });
    let pedInnerMat = new c8({ color: darkMode ? 0x0b1933 : 0xe4eefc, shininess: 48 });
    let pedGlowMat = new m3({ color: darkMode ? 0x38bdf8 : 0x3b82f6, transparent: !0, opacity: darkMode ? 0.92 : 0.82 });
    let pedCyanMat = new m3({ color: 0x22d3ee, transparent: !0, opacity: darkMode ? 0.88 : 0.72 });

    let pedBase = new E3(new _b(4.55, 4.78, 0.36, 56), pedWhiteMat);
    pedBase.position.y = -0.34;
    pedBase.receiveShadow = !0;

    let pedRimOuter = new E3(new wb(4.65, 0.068, 10, 64), pedGlowMat);
    pedRimOuter.rotation.x = Math.PI / 2;
    pedRimOuter.position.y = -0.32;

    let pedRimTop = new E3(new wb(4.18, 0.055, 10, 64), pedCyanMat);
    pedRimTop.rotation.x = Math.PI / 2;
    pedRimTop.position.y = -0.14;

    let pedDeck = new E3(new _b(4.02, 4.14, 0.16, 56), pedInnerMat);
    pedDeck.position.y = -0.12;
    pedDeck.receiveShadow = !0;

    let terrainTray = new E3(
      new gb(HALF_SPAN * 2 + 0.34, 0.18, HALF_SPAN * 2 + 0.34),
      new c8({ color: darkMode ? 0x172f56 : 0x99b8e8, shininess: 46 })
    );
    terrainTray.position.y = -0.02;
    terrainTray.receiveShadow = !0;
    terrainTray.castShadow = !0;

    pedestal.add(pedBase, pedRimOuter, pedRimTop, pedDeck, terrainTray);
    scene.add(pedestal);

    // Floating cosmic data sparkles
    let sparkCount = compact ? 38 : 76;
    let sparkPos = new Float32Array(sparkCount * 3);
    for (let i = 0; i < sparkCount; i++) {
      let ang = (i / sparkCount) * Math.PI * 2 * 4.3;
      let rad = 3.2 + (i % 8) * 0.45;
      sparkPos[i * 3] = Math.cos(ang) * rad;
      sparkPos[i * 3 + 1] = 0.5 + ((i * 23) % 100) * 0.042;
      sparkPos[i * 3 + 2] = Math.sin(ang) * rad;
    }
    let sparkGeo = new n3();
    sparkGeo.setAttribute("position", new _4(sparkPos, 3));
    let sparkles = new lb(
      sparkGeo,
      new ib({ color: darkMode ? 0x7dd3fc : 0xfde047, size: 0.105, transparent: !0, opacity: 0.72 })
    );
    scene.add(sparkles);

    // =========================================================================
    // 1. REAL-TIME DEFORMING 3D DECISION TERRAIN (Vertex-colored smooth mesh!)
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
        tPos[vi * 3 + 1] = 0.5;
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
      shininess: 78,
      specular: darkMode ? 0x38bdf8 : 0xffffff,
      side: 2
    });
    let terrainMesh = new E3(terrainGeo, terrainMat);
    terrainMesh.castShadow = !0;
    terrainMesh.receiveShadow = !0;
    terrainRoot.add(terrainMesh);

    // Subtle crisp contour wireframe floating +0.015 above the 3D terrain
    let wirePairs = [];
    let stepW = compact ? 3 : 3;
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
      new v6({ color: darkMode ? 0x7dd3fc : 0xffffff, transparent: !0, opacity: darkMode ? 0.22 : 0.34 })
    );
    terrainRoot.add(wireMesh);

    // Data points container + hover cursor ring for painting
    let pointsRoot = new Ey();
    terrainRoot.add(pointsRoot);

    let paintCursor = new E3(
      new wb(0.24, 0.04, 8, 24),
      new m3({ color: 0xfde047, transparent: !0, opacity: 0.85 })
    );
    paintCursor.rotation.x = Math.PI / 2;
    paintCursor.visible = !1;
    terrainRoot.add(paintCursor);

    // Shared geometries for data spheres, unseen test diamonds, and highlights
    let sphereGeo = new Cb(0.145, 16, 12);
    let testConeGeo = new vb(0.13, 0.19, 4);
    let misRingGeo = new wb(0.21, 0.03, 8, 20);
    let selRingGeo = new wb(0.28, 0.042, 10, 28);
    let cyanPtMat = new c8({ color: 0x06b6d4, emissive: 0x0369a1, shininess: 110, specular: 0xe0f2fe });
    let coralPtMat = new c8({ color: 0xfb7185, emissive: 0xbe123c, shininess: 110, specular: 0xffe4e6 });
    let cyanTestMat = new c8({ color: 0x38bdf8, emissive: 0x0284c7, shininess: 120 });
    let coralTestMat = new c8({ color: 0xfb923c, emissive: 0xc2410c, shininess: 120 });
    let misRingMat = new m3({ color: 0xfef08a, transparent: !0, opacity: 0.9 });
    let selRingMat = new m3({ color: 0xfbbf24, transparent: !0, opacity: 0.95 });

    // =========================================================================
    // 2. FLOATING 3D CRYSTALLINE NEURAL NETWORK SCULPTURE + LIVE PULSES
    // =========================================================================
    let brainRoot = new Ey();
    scene.add(brainRoot);

    let neuronsGroup = new Ey();
    let synapsesGroup = new Ey();
    let pulsesGroup = new Ey();
    brainRoot.add(synapsesGroup, neuronsGroup, pulsesGroup);

    let nodeGeo = new Cb(0.22, 20, 14);
    let nodeHaloGeo = new wb(0.3, 0.028, 8, 24);
    let unitCylGeo = new _b(1, 1, 1, 10);
    let pulseGeo = new Cb(0.075, 10, 8);
    let upVec = new Z(0, 1, 0);

    let brainMeta = {
      archKey: "",
      nodePositions: [], // [layer][idx] -> Z
      nodeMeshes: [],
      nodeMats: [],
      nodeHalos: [],
      synapses: [], // { layer, from, to, mesh, mat, p0, p1 }
      pulses: [] // ambient + wave photon orbs
    };

    let activeWave = null; // { kind: "forward" | "backprop", startSec: number, duration: number }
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
      let totalSpanX = numLayers === 2 ? 3.2 : numLayers === 3 ? 4.4 : 5.2;

      for (let l = 0; l < numLayers; l++) {
        let count = curNet.sizes[l];
        let lx = numLayers === 1 ? 0 : -totalSpanX / 2 + (l / (numLayers - 1)) * totalSpanX;
        let layerPos = [];
        let layerMeshes = [];
        let layerMats = [];
        let layerHalos = [];

        // Arrange neurons in a graceful 3D crystalline arc/cluster so multi-neuron layers look sculptural!
        let maxSpreadZ = Math.min(2.75, (count - 1) * 0.62);
        for (let i = 0; i < count; i++) {
          let frac = count === 1 ? 0 : (i / (count - 1)) * 2 - 1; // -1 .. +1
          let lz = frac * (maxSpreadZ * 0.5);
          // Subtle 3D arch elevation so the neural network feels like a glowing crystal brain!
          let archY = (1 - frac * frac) * (count > 2 ? 0.52 : 0.16) + (l > 0 && l < numLayers - 1 ? 0.22 : 0);
          let pos = new Z(lx, 2.35 + archY, lz);
          layerPos.push(pos);

          let baseCol = l === 0 ? 0xf1f5f9 : l === numLayers - 1 ? 0x38bdf8 : 0x60a5fa;
          let mat = new c8({
            color: baseCol,
            emissive: l === 0 ? 0x1e3a5f : 0x0c4a6e,
            shininess: 115,
            specular: 0xffffff
          });
          let mesh = new E3(nodeGeo, mat);
          mesh.position.copy(pos);
          mesh.scale.setScalar(l === numLayers - 1 ? 1.18 : count >= 7 ? 0.86 : 1.0);
          mesh.castShadow = !0;
          neuronsGroup.add(mesh);

          let haloMat = new m3({
            color: l === numLayers - 1 ? 0x34d399 : l === 0 ? 0x93c5fd : 0x38bdf8,
            transparent: !0,
            opacity: 0.68
          });
          let halo = new E3(nodeHaloGeo, haloMat);
          halo.position.copy(pos);
          halo.scale.setScalar(l === numLayers - 1 ? 1.25 : count >= 7 ? 0.88 : 1.0);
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

      // Create 3D glowing weight synapse tubes between consecutive layers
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
              opacity: 0.72,
              shininess: 90
            });
            let tube = new E3(unitCylGeo, sMat);
            tube.position.set((p0.x + p1.x) * 0.5, (p0.y + p1.y) * 0.5, (p0.z + p1.z) * 0.5);
            tube.quaternion.setFromUnitVectors(upVec, dir);
            tube.scale.set(0.032, len, 0.032);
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

      // Ambient energy photon orbs gliding along synapses
      let pulseTotal = Math.min(compact ? 14 : 28, Math.max(6, brainMeta.synapses.length));
      for (let p = 0; p < pulseTotal; p++) {
        let pm = new m3({ color: 0xe0f2fe, transparent: !0, opacity: 0.92 });
        let orb = new E3(pulseGeo, pm);
        pulsesGroup.add(orb);
        brainMeta.pulses.push({
          orb: orb,
          mat: pm,
          synIdx: p % Math.max(1, brainMeta.synapses.length),
          phase: (p / pulseTotal) * 1.0,
          speed: 0.42 + (p % 5) * 0.09
        });
      }
    }

    // Helper: terrain height from predicted probability p in [0, 1]
    function probToY(p) {
      return 0.14 + p * 1.12;
    }

    // Update 3D decision mountain vertices/colors, 3D data points, and 3D synapse weights/activations
    function syncAll() {
      let st = stateRef.current;
      let NN = window.__KODERA_NN__;
      if (!st.net || !NN) return;

      rebuildBrainArchitecture(st.net);

      // 1. Update smooth 3D Decision Landscape vertices & RGB colors
      let surf = NN.computeSurface(st.net, SURF_RES);
      let posAttr = terrainGeo.attributes.position;
      let colAttr = terrainGeo.attributes.color;
      let pArr = posAttr.array;
      let cArr = colAttr.array;

      for (let vi = 0; vi < vertCount; vi++) {
        let p = surf.values[vi];
        pArr[vi * 3 + 1] = probToY(p);

        // Smooth coral (#f4726a) -> pearl lavender (#edf4ff) -> electric sapphire-cyan (#1ea7f7)
        let r, g, b;
        if (p < 0.5) {
          let t = p * 2; // 0 (coral) -> 1 (pearl boundary)
          r = 0.96 * (1 - t) + (darkMode ? 0.52 : 0.91) * t;
          g = 0.42 * (1 - t) + (darkMode ? 0.58 : 0.94) * t;
          b = 0.45 * (1 - t) + (darkMode ? 0.72 : 0.99) * t;
        } else {
          let t = (p - 0.5) * 2; // 0 (pearl boundary) -> 1 (electric cyan-sapphire)
          r = (darkMode ? 0.52 : 0.91) * (1 - t) + 0.12 * t;
          g = (darkMode ? 0.58 : 0.94) * (1 - t) + 0.66 * t;
          b = (darkMode ? 0.72 : 0.99) * (1 - t) + 0.98 * t;
        }
        cArr[vi * 3] = r;
        cArr[vi * 3 + 1] = g;
        cArr[vi * 3 + 2] = b;
      }
      posAttr.needsUpdate = !0;
      colAttr.needsUpdate = !0;
      terrainGeo.computeVertexNormals();

      // Update floating contour wireframe above surface
      let wPos = wireGeo.attributes.position.array;
      for (let k = 0; k < wirePairs.length; k++) {
        let vi = wirePairs[k];
        wPos[k * 3] = pArr[vi * 3];
        wPos[k * 3 + 1] = pArr[vi * 3 + 1] + 0.016;
        wPos[k * 3 + 2] = pArr[vi * 3 + 2];
      }
      wireGeo.attributes.position.needsUpdate = !0;

      // 2. Rebuild 3D Data Spheres (and unseen exam diamonds if enabled)
      while (pointsRoot.children.length) pointsRoot.remove(pointsRoot.children[0]);
      selectedBeacon = null;

      let pts = st.data || [];
      for (let i = 0; i < pts.length; i++) {
        let pt = pts[i];
        let pred = NN.forward(st.net, pt.x1, pt.x2).prob;
        let wx = pt.x1 * HALF_SPAN;
        let wz = pt.x2 * HALF_SPAN;
        let wy = probToY(pred) + 0.17;
        let wrong = (pred >= 0.5 ? 1 : 0) !== pt.y;

        let sp = new E3(sphereGeo, pt.y === 1 ? cyanPtMat : coralPtMat);
        sp.position.set(wx, wy, wz);
        sp.castShadow = !0;
        pointsRoot.add(sp);

        if (wrong) {
          let ring = new E3(misRingGeo, misRingMat);
          ring.rotation.x = Math.PI / 2;
          ring.position.set(wx, wy - 0.06, wz);
          pointsRoot.add(ring);
        }

        if (i === st.sampleIdx) {
          let sGroup = new Ey();
          let sRing = new E3(selRingGeo, selRingMat);
          sRing.rotation.x = Math.PI / 2;
          let beam = new E3(
            new _b(0.03, 0.06, 1.8, 8, 1, !0),
            new m3({ color: 0xfbbf24, transparent: !0, opacity: 0.35, depthWrite: !1, side: 2 })
          );
          beam.position.y = 0.9;
          sGroup.add(sRing, beam);
          sGroup.position.set(wx, wy, wz);
          pointsRoot.add(sGroup);
          selectedBeacon = sRing;
        }
      }

      // Render unseen test points as glowing 3D diamonds when showTest is active
      if (st.showTest && st.testData && st.testData.length) {
        for (let j = 0; j < st.testData.length; j++) {
          let tp = st.testData[j];
          let tpred = NN.forward(st.net, tp.x1, tp.x2).prob;
          let tx = tp.x1 * HALF_SPAN;
          let tz = tp.x2 * HALF_SPAN;
          let ty = probToY(tpred) + 0.24;
          let dg = new Ey();
          let dMat = tp.y === 1 ? cyanTestMat : coralTestMat;
          let topC = new E3(testConeGeo, dMat);
          topC.position.y = 0.09;
          let botC = new E3(testConeGeo, dMat);
          botC.rotation.x = Math.PI;
          botC.position.y = -0.09;
          dg.add(topC, botC);
          dg.position.set(tx, ty, tz);
          pointsRoot.add(dg);
        }
      }

      // 3. Sync 3D Synapse Tube thickness & color to real MLP weights!
      for (let s = 0; s < brainMeta.synapses.length; s++) {
        let syn = brainMeta.synapses[s];
        let w = st.net.layers[syn.layer].W[syn.to][syn.from];
        let mag = Math.min(1, Math.abs(w) / 3.2);
        let radius = 0.016 + mag * 0.052;
        syn.mesh.scale.set(radius, syn.len, radius);

        if (w >= 0) {
          syn.mat.color.setHex(0x38bdf8);
          syn.mat.emissive.setRGB(0.04 * mag, 0.38 * mag, 0.68 * mag);
        } else {
          syn.mat.color.setHex(0xfb7185);
          syn.mat.emissive.setRGB(0.68 * mag, 0.14 * mag, 0.22 * mag);
        }
        syn.mat.opacity = 0.28 + mag * 0.68;
      }

      // 4. Sync 3D Crystal Neuron brightness to live sample activations (or center probe!)
      let acts = st.sampleActs;
      if (!acts) {
        let probePt = st.sampleIdx >= 0 && pts[st.sampleIdx] ? pts[st.sampleIdx] : { x1: 0.45, x2: 0.35 };
        acts = NN.forward(st.net, probePt.x1, probePt.x2).acts;
      }
      for (let l = 0; l < brainMeta.nodeMats.length; l++) {
        let row = acts[l] || [];
        let isOut = l === brainMeta.nodeMats.length - 1;
        for (let i = 0; i < brainMeta.nodeMats[l].length; i++) {
          let val = row[i] !== undefined ? row[i] : 0;
          let signed = isOut ? val * 2 - 1 : Math.max(-1, Math.min(1, val));
          let m = brainMeta.nodeMats[l][i];
          if (signed >= 0) {
            m.color.setRGB(0.45 - 0.32 * signed, 0.82 + 0.14 * signed, 0.99);
            m.emissive.setRGB(0.04, 0.34 * signed + 0.08, 0.56 * signed + 0.12);
          } else {
            let neg = -signed;
            m.color.setRGB(0.99, 0.62 - 0.22 * neg, 0.66 - 0.22 * neg);
            m.emissive.setRGB(0.55 * neg + 0.08, 0.12 * neg + 0.03, 0.18 * neg + 0.04);
          }
        }
      }
    }

    // Orbit camera + ray-plane terrain picking (for painting points or selecting samples in 3D!)
    let orbitYaw = 0.48;
    let orbitPitch = 0.43;
    let orbitDist = compact ? 13.8 : 13.1;
    let dragState = null;

    function pickDataCoords(clientX, clientY) {
      let rect = renderer.domElement.getBoundingClientRect();
      if (!rect.width || !rect.height) return null;
      let ndcX = ((clientX - rect.left) / rect.width) * 2 - 1;
      let ndcY = -((clientY - rect.top) / rect.height) * 2 + 1;
      let pFar = new Z(ndcX, ndcY, 0.5).unproject(camera);
      let dir = pFar.sub(camera.position).normalize();
      if (Math.abs(dir.y) < 1e-4) return null;
      // Intersect mid-terrain plane y = 0.65
      let tPlane = (0.65 - camera.position.y) / dir.y;
      if (tPlane <= 0) return null;
      let hx = camera.position.x + dir.x * tPlane;
      let hz = camera.position.z + dir.z * tPlane;
      if (Math.abs(hx) > HALF_SPAN * 1.04 || Math.abs(hz) > HALF_SPAN * 1.04) return null;
      let x1 = Math.max(-0.95, Math.min(0.95, hx / HALF_SPAN));
      let x2 = Math.max(-0.95, Math.min(0.95, hz / HALF_SPAN));
      return { x1: +x1.toFixed(2), x2: +x2.toFixed(2), wx: hx, wz: hz };
    }

    let dom = renderer.domElement;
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
          paintCursor.position.set(hit.wx, 0.85, hit.wz);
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
            let bestD = 0.28;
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
        activeWave = { kind: kind, startSec: (performance.now() - t0) * 0.001, duration: kind === "backprop" ? 1.25 : 0.95 };
      }
    };

    let t0 = performance.now();
    syncAll();

    let rafId = 0;
    function animate(now) {
      rafId = requestAnimationFrame(animate);
      let elapsed = (now - t0) * 0.001;
      let st = stateRef.current;

      // Responsive canvas sizing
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

      // Gentle ambient drift
      sparkles.rotation.y = elapsed * 0.055;
      brainRoot.position.y = Math.sin(elapsed * 1.9) * 0.055;
      brainRoot.visible = st.viewMode !== 2;

      // Rotate neuron crystal halos
      for (let l = 0; l < brainMeta.nodeHalos.length; l++) {
        for (let i = 0; i < brainMeta.nodeHalos[l].length; i++) {
          let hMesh = brainMeta.nodeHalos[l][i];
          hMesh.rotation.x = elapsed * 1.1 + l * 0.6 + i * 0.4;
          hMesh.rotation.y = elapsed * 1.4 + i * 0.5;
        }
      }

      if (selectedBeacon) {
        selectedBeacon.rotation.z = elapsed * 2.4;
      }

      // Animate forward & backpropagation photon pulses along 3D synapses!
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
      let numL = Math.max(1, (st.net?.layers?.length || 1));
      for (let p = 0; p < brainMeta.pulses.length; p++) {
        let it = brainMeta.pulses[p];
        if (!syns.length) continue;
        let syn = syns[it.synIdx % syns.length];
        if (waveFrac >= 0) {
          // Coordinated layer-by-layer wave across the 3D neural network!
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
            it.orb.scale.setScalar(1.55);
            it.mat.color.setHex(isBack ? 0xfb7185 : 0x38f8ff);
          } else {
            it.orb.visible = !1;
          }
        } else {
          // Gentle continuous forward signal stream
          let u = (elapsed * it.speed + it.phase) % 1;
          it.orb.visible = !0;
          it.orb.position.set(
            syn.p0.x + (syn.p1.x - syn.p0.x) * u,
            syn.p0.y + (syn.p1.y - syn.p0.y) * u,
            syn.p0.z + (syn.p1.z - syn.p0.z) * u
          );
          it.orb.scale.setScalar(0.85);
          it.mat.color.setHex(0xe0f2fe);
        }
      }

      // Smooth camera transition for Hibrit 3B / 3B Beyin / 3B Yüzey
      let targetLookY = 1.32;
      let targetDist = orbitDist;
      let targetPitch = orbitPitch;
      if (st.viewMode === 1) {
        // 3B Beyin close-up hero angle
        targetLookY = 2.48;
        targetDist = compact ? 9.4 : 8.5;
        targetPitch = Math.min(orbitPitch, 0.34);
      } else if (st.viewMode === 2) {
        // 3B Yüzey terrain-focus angle
        targetLookY = 0.34;
        targetDist = compact ? 11.4 : 10.6;
        targetPitch = Math.max(orbitPitch, 0.62);
      }

      let horiz = targetDist * Math.cos(targetPitch);
      let vy = targetLookY + targetDist * Math.sin(targetPitch);
      camera.position.lerp(new Z(Math.sin(orbitYaw) * horiz, vy, Math.cos(orbitYaw) * horiz), 0.12);
      camera.lookAt(0, targetLookY, 0);

      renderer.render(scene, camera);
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

  // Sync live network / data / sample updates without recreating WebGL context
  x.useEffect(() => {
    sceneApiRef.current && sceneApiRef.current.sync();
  }, [net, data, testData, showTest, sampleIdx, sampleActs]);

  // Trigger dramatic 3D forward or backpropagation wave when waveSignal.id increments
  x.useEffect(() => {
    if (waveSignal && waveSignal.id && waveSignal.id !== lastWaveIdRef.current) {
      lastWaveIdRef.current = waveSignal.id;
      sceneApiRef.current && sceneApiRef.current.triggerWave(waveSignal.kind || "forward");
    }
  }, [waveSignal]);

  if (webglFailed) {
    return W.jsxs("div", {
      className: "nnFallback",
      children: [
        W.jsx("b", { children: G("3B WebGL desteklenmiyor — 2B özet modu|3D WebGL unavailable — 2D summary") }),
        W.jsx("p", {
          children:
            G("Mimari|Architecture") +
            ": [" +
            (net?.sizes || []).join(" → ") +
            "] · " +
            G("Adım|Epoch") +
            ": " +
            (net?.epoch || 0)
        })
      ]
    });
  }

  return W.jsxs("div", {
    className: "rl3DStage nn3DStage" + (compact ? " compact" : ""),
    children: [
      W.jsx("div", {
        ref: mountRef,
        className: "rl3DMount",
        role: "application",
        "aria-label": G("3B etkileşimli Yapay Beyin Stüdyosu|3D interactive Neural Network Studio")
      }),
      W.jsxs("div", {
        className: "rl3DOverlayTop",
        children: [
          W.jsxs("span", {
            className: "rl3DPill nn3DPill",
            children: [W.jsx("i", {}), "3B WebGL", badgeText ? " · " + badgeText : ""]
          }),
          !compact &&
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
            })
        ]
      }),
      !compact &&
        W.jsxs("div", {
          className: "rl3DOverlayBottom",
          children: [
            W.jsx("small", {
              children: hoverCoord && paintMode
                ? "x₁: " + hoverCoord.x1 + ", x₂: " + hoverCoord.x2 + " · " + G("Nokta eklemek için tıkla|Click to place point")
                : onPointClick
                  ? G("Sürükle: 3B döndür · Topa tıkla: örnek seç|Drag: orbit 3D · Click sphere: select sample")
                  : G("Sürükle: 3B döndür · Görünüm seç|Drag: orbit 3D · Switch view")
            })
          ]
        })
    ]
  });
}
