/*
 * Kodera AI Lab — Real-Time Three.js 3D WebGL Starlight Cluster Galaxy (Lab 7: Anlam Galaksisi)
 *
 * Renders:
 *   - Glowing circular ceramic astral pedestal + twilight-cyan studio sky + floating stardust
 *   - Oversized glossy 3D star spheres with smooth cluster color assignment & glowing magnet tethers
 *   - Faceted glowing 3D crystal magnet orbs (K-Means centroids) that glide smoothly to cluster centers
 *   - Expanding translucent 3D radar forcefield domes & alert rings (Anomaly Radar tab)
 *   - 3D Word Embedding stars, nearest-neighbour beams, glowing 3D vector analogy arrows & live labels
 *   - Full 60/40 hero layout + one-click Büyüt (Expand) + 3 camera modes + direct 3D click picking
 */

function galRadarMark(point, flag) {
  if (!flag) return "";
  if (flag.flagged) return point.anomaly ? "hit" : "false";
  return point.anomaly ? "miss" : "";
}

function GalStarControls({ add }) {
  const h = x.createElement;
  const [pos, setPos] = x.useState([0, 1.5, 0]);
  return h("div", { className: "galPosition" },
    h("small", null, G("Klavye ile eklemek için ok tuşlarıyla konum seç. X sağa sola, Z ileri geri, Y yukarı aşağı hareket ettirir.|Use the arrow keys to set a position. X moves sideways, Z moves in depth, Y moves up and down.")),
    ...["X", "Y", "Z"].map((name, i) => h("label", { key: name }, name + " " + pos[i],
      h("input", { type: "range", min: i === 1 ? 0.4 : -2, max: i === 1 ? 2.6 : 2, step: 0.1, value: pos[i],
        onChange: e => setPos(pos.map((v, j) => i === j ? +e.target.value : v)) }))),
    h("button", { type: "button", onClick: () => add(...pos) }, G("Nokta ekle|Add point")));
}

function gal3DStage({
  mode = "cluster", // "cluster" | "embed" | "anomaly" | "sandbox"
  groupCount = null,
  points = [],
  centroids = [],
  previous = null,
  assignments = [],
  showLinks = !0,
  radarRadius = 0,
  anomalyFlags = null,
  selectedWordId = "",
  nearestIds = [],
  analogy = null, // { a, b, c, answer }
  compact = !1,
  expanded = !1,
  onToggleExpand = null,
  badgeText = "",
  storyText = "",
  onDropStar = null,
  onPickWord = null
}) {
  let mountRef = x.useRef(null);
  let camApiRef = x.useRef(null);
  let labelsWrapRef = x.useRef(null);

  let [camMode, setCamMode] = x.useState(0); // 0: 3B Galaksi, 1: Yakın, 2: Üstten
  let [showLabels, setShowLabels] = x.useState(!compact);
  let [webglFailed, setWebglFailed] = x.useState(!1);

  let stateRef = x.useRef({
    mode: mode,
    points: points,
    centroids: centroids,
    assignments: assignments,
    showLinks: showLinks,
    radarRadius: radarRadius,
    anomalyFlags: anomalyFlags,
    selectedWordId: selectedWordId,
    nearestIds: nearestIds,
    analogy: analogy,
    camMode: camMode,
    showLabels: showLabels,
    onDropStar: onDropStar,
    onPickWord: onPickWord
  });
  stateRef.current = {
    mode: mode,
    points: points,
    centroids: centroids,
    previous,
    assignments: assignments,
    showLinks: showLinks,
    radarRadius: radarRadius,
    anomalyFlags: anomalyFlags,
    selectedWordId: selectedWordId,
    nearestIds: nearestIds,
    analogy: analogy,
    camMode: camMode,
    showLabels: showLabels,
    onDropStar: onDropStar,
    onPickWord: onPickWord
  };

  let sceneApiRef = x.useRef(null);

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
    let bgHex = darkMode ? 0x051022 : 0xd9f2fb;
    scene.background = new Q(bgHex);
    scene.fog = new s2(bgHex, 20, 50);

    let camera = new vx(compact ? 42 : 40, 1.45, 0.1, 100);

    // Bright astral studio lighting
    let hemi = new ox(darkMode ? 0x7dd3fc : 0xf0fdff, darkMode ? 0x0f1f3a : 0x94b8da, darkMode ? 1.15 : 1.45);
    let keyLight = new Cx(0xfff9ee, darkMode ? 1.6 : 1.85);
    keyLight.position.set(7.5, 14, 8.5);
    keyLight.castShadow = !0;
    keyLight.shadow.mapSize.set(1024, 1024);
    Object.assign(keyLight.shadow.camera, { left: -7, right: 7, top: 7, bottom: -7, near: 2, far: 30 });
    keyLight.shadow.camera.updateProjectionMatrix();
    keyLight.shadow.bias = -0.0008;

    let rimLight = new Cx(0x22d3ee, darkMode ? 1.1 : 0.7);
    rimLight.position.set(-8, 7, -7);
    scene.add(hemi, keyLight, keyLight.target, rimLight);

    // Astral twilight-cyan studio sky gradient dome matching gal-cover.webp
    let skyGeo = new Cb(40, 24, 16);
    let skyMat = new o8({
      side: 1,
      depthWrite: !1,
      uniforms: {
        topCol: { value: new Q(darkMode ? 0x04091a : 0x89b3f2) },
        midCol: { value: new Q(darkMode ? 0x0b223d : 0xbee8f7) },
        botCol: { value: new Q(darkMode ? 0x061326 : 0xe3f6fc) }
      },
      vertexShader: "varying vec3 vPos; void main(){ vPos = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
      fragmentShader:
        "uniform vec3 topCol; uniform vec3 midCol; uniform vec3 botCol; varying vec3 vPos; void main(){ float h = normalize(vPos).y; vec3 col = h > 0.0 ? mix(midCol, topCol, pow(h, 0.65)) : mix(midCol, botCol, clamp(-h * 2.5, 0.0, 1.0)); gl_FragColor = vec4(col, 1.0); }"
    });
    scene.add(new E3(skyGeo, skyMat));

    // Glowing white-and-cyan circular astral pedestal matching gal-cover.webp
    let pedestal = new Ey();
    let pedWhiteMat = new c8({ color: darkMode ? 0x112540 : 0xf6fbff, shininess: 74, specular: 0xe0f2fe });
    let pedDeckMat = new c8({ color: darkMode ? 0x0b1c33 : 0xe4f2f8, shininess: 52 });
    let pedGlowMat = new m3({ color: 0x22d3ee, transparent: !0, opacity: darkMode ? 0.92 : 0.84 });
    let pedRing2Mat = new m3({ color: 0x67e8f9, transparent: !0, opacity: darkMode ? 0.75 : 0.62 });

    let pedBase = new E3(new _b(4.45, 4.72, 0.36, 56), pedWhiteMat);
    pedBase.position.y = -0.34;
    pedBase.receiveShadow = !0;

    let pedOuterRing = new E3(new wb(4.56, 0.072, 10, 64), pedGlowMat);
    pedOuterRing.rotation.x = Math.PI / 2;
    pedOuterRing.position.y = -0.32;

    let pedTopRing = new E3(new wb(3.98, 0.052, 10, 64), pedRing2Mat);
    pedTopRing.rotation.x = Math.PI / 2;
    pedTopRing.position.y = -0.14;

    let pedDeck = new E3(new _b(3.88, 3.98, 0.14, 56), pedDeckMat);
    pedDeck.position.y = -0.12;
    pedDeck.receiveShadow = !0;

    // Subtle concentric compass rings on pedestal floor for clear 3D depth cues!
    let floorRing1 = new E3(new wb(2.6, 0.022, 8, 56), new m3({ color: 0x38bdf8, transparent: !0, opacity: 0.35 }));
    floorRing1.rotation.x = Math.PI / 2;
    floorRing1.position.y = -0.04;
    let floorRing2 = new E3(new wb(1.3, 0.02, 8, 48), new m3({ color: 0x38bdf8, transparent: !0, opacity: 0.28 }));
    floorRing2.rotation.x = Math.PI / 2;
    floorRing2.position.y = -0.04;

    pedestal.add(pedBase, pedOuterRing, pedTopRing, pedDeck, floorRing1, floorRing2);
    scene.add(pedestal);

    // Floating golden-cyan cosmic stardust
    let sparkCount = compact ? 42 : 84;
    let sparkPos = new Float32Array(sparkCount * 3);
    for (let i = 0; i < sparkCount; i++) {
      let ang = (i / sparkCount) * Math.PI * 2 * 4.7;
      let rad = 3.2 + (i % 9) * 0.44;
      sparkPos[i * 3] = Math.cos(ang) * rad;
      sparkPos[i * 3 + 1] = 0.4 + ((i * 29) % 100) * 0.044;
      sparkPos[i * 3 + 2] = Math.sin(ang) * rad;
    }
    let sparkGeo = new n3();
    sparkGeo.setAttribute("position", new _4(sparkPos, 3));
    let sparkles = new lb(
      sparkGeo,
      new ib({ color: darkMode ? 0x7dd3fc : 0xfde047, size: 0.12, transparent: !0, opacity: 0.75 })
    );
    scene.add(sparkles);

    // Dynamic roots
    let starsRoot = new Ey();
    let magnetsRoot = new Ey();
    let linksRoot = new Ey();
    let domesRoot = new Ey();
    let vectorsRoot = new Ey();
    scene.add(linksRoot, domesRoot, starsRoot, magnetsRoot, vectorsRoot);

    // Shared geometries
    let starGeo = new Cb(0.215, 18, 14);
    let dropLineGeo = new _b(0.012, 0.012, 1, 6);
    let alertRingGeo = new wb(0.32, 0.048, 8, 24);
    const errorShapes = { hit: alertRingGeo, false: new wb(0.48, 0.045, 6, 3), miss: new wb(0.42, 0.045, 6, 4) };
    const markers = [];
    let selRingGeo = new wb(0.34, 0.05, 10, 28);
    let magnetConeGeo = new vb(0.3, 0.36, 6);
    let magnetHalo1Geo = new wb(0.46, 0.036, 8, 28);
    let magnetHalo2Geo = new wb(0.36, 0.026, 8, 24);
    let domeGeo = new Cb(1, 22, 16);
    let domeEquaGeo = new wb(1, 0.022, 8, 48);
    let arrowShaftGeo = new _b(1, 1, 1, 10);
    let arrowHeadGeo = new vb(0.14, 0.32, 12);
    let upVec = new Z(0, 1, 0);

    // Persistent animated state for smooth 3D magnet gliding & floating label projection
    let magnetGroups = []; // { group, targetPos, curPos, halo1, halo2 }
    let animatedRings = [];
    let labelMeta = []; // { el, pos: Z, text, cls }

    function clearGroup(grp) {
      while (grp.children.length) grp.remove(grp.children[0]);
    }

    function add3DArrow(p0, p1, hex, thickness) {
      let diff = new Z().subVectors(p1, p0);
      let len = diff.length();
      if (len < 0.25) return;
      let dir = diff.clone().normalize();
      let headLen = 0.32;
      let shaftLen = Math.max(0.1, len - headLen - 0.38);
      let mat = new m3({ color: hex, depthTest: false });
      let shaft = new E3(arrowShaftGeo, mat);
      let startOff = p0.clone().addScaledVector(dir, 0.12);
      let shaftMid = startOff.clone().addScaledVector(dir, shaftLen * 0.5);
      shaft.position.copy(shaftMid);
      shaft.quaternion.setFromUnitVectors(upVec, dir);
      shaft.scale.set(thickness || 0.055, shaftLen, thickness || 0.055);
      let head = new E3(arrowHeadGeo, mat);
      let headPos = startOff.clone().addScaledVector(dir, shaftLen + headLen * 0.45);
      head.position.copy(headPos);
      head.quaternion.setFromUnitVectors(upVec, dir);
      shaft.renderOrder = head.renderOrder = 6;
      vectorsRoot.add(shaft, head);
    }

    function syncAll() {
      let st = stateRef.current;
      let GAL = window.__KODERA_GAL__;
      if (!GAL) return;
      let palette = GAL.CLUSTER_COLORS;

      clearGroup(starsRoot);
      clearGroup(linksRoot);
      clearGroup(domesRoot);
      clearGroup(vectorsRoot);
      markers.length = 0;
      animatedRings = [];
      labelMeta = [];

      let pts = st.points || [];
      let cents = st.centroids || [];
      let assigns = st.assignments || [];
      let nearSet = new Set(st.nearestIds || []);
      st.previous?.forEach((start, i) => {
        const end = cents[i];
        add3DArrow(new Z(start.x, start.y, start.z), new Z(end.x, end.y, end.z), palette[i].hex, 0.065);
      });
      // 1. Render 3D Star Spheres + vertical height stem to pedestal for effortless 3D depth perception!
      for (let i = 0; i < pts.length; i++) {
        let pt = pts[i];
        let hex = 0xe2e8f0;
        let em = 0x475569;
        let scale = 1.0;

        if (st.mode === "embed") {
          let grpCol = palette[(pt.group || 0) % palette.length].hex;
          hex = grpCol;
          em = grpCol;
          if (pt.id === st.selectedWordId) scale = 1.38;
          else if (nearSet.has(pt.id)) scale = 1.2;
          else if (st.analogy && (pt.id === st.analogy.a || pt.id === st.analogy.b || pt.id === st.analogy.c || st.analogy.reveal && pt.id === st.analogy.answer)) {
            scale = 1.32;
          }
        } else if (st.mode === "anomaly" && st.anomalyFlags && st.anomalyFlags[i]) {
          let fl = st.anomalyFlags[i];
          if (fl.flagged) {
            hex = 0xef4444;
            em = 0xb91c1c;
            scale = 1.24;
          } else {
            let cCol = palette[fl.nearest % palette.length].hex;
            hex = cCol;
            em = cCol;
          }
        } else {
          let cid = assigns[i];
          if (cid !== undefined && cid >= 0) {
            hex = palette[cid % palette.length].hex;
            em = hex;
          }
        }

        let mat = new c8({ color: hex, emissive: em, emissiveIntensity: 0.35, shininess: 118, specular: 0xffffff });
        let sp = new E3(starGeo, mat);
        sp.position.set(pt.x, pt.y, pt.z);
        sp.scale.setScalar(scale);
        sp.castShadow = !0;
        starsRoot.add(sp);

        // Subtle translucent vertical drop-stem to pedestal so kids immediately feel exact 3D height!
        if (pt.y > 0.15) {
          let stem = new E3(
            dropLineGeo,
            new m3({ color: hex, transparent: !0, opacity: darkMode ? 0.22 : 0.25 })
          );
          stem.position.set(pt.x, pt.y * 0.5 - 0.04, pt.z);
          stem.scale.set(1, pt.y, 1);
          starsRoot.add(stem);
        }

        const mark = galRadarMark(pt, st.anomalyFlags?.[i]);
        if (mark) {
          const outline = new E3(errorShapes[mark], new m3({ color: mark === "miss" ? 0x6d28d9 : mark === "false" ? 0xff8700 : 0xfde047, depthTest: false }));
          outline.position.copy(sp.position);
          outline.renderOrder = 5;
          markers.push({ outline, mark });
          starsRoot.add(outline);
        }

        // Highlight halo on selected word or analogy target
        if (st.mode === "embed" && (pt.id === st.selectedWordId || (st.analogy && st.analogy.reveal && pt.id === st.analogy.answer))) {
          let hRing = new E3(selRingGeo, new m3({ color: 0xfbbf24, transparent: !0, opacity: 0.96 }));
          hRing.rotation.x = Math.PI / 2;
          hRing.position.set(pt.x, pt.y, pt.z);
          starsRoot.add(hRing);
          animatedRings.push(hRing);
        }
      }

      // 2. Render / smoothly update 3D Crystal Magnet Orbs (Centroids)
      if (magnetGroups.length !== cents.length) {
        clearGroup(magnetsRoot);
        magnetGroups = [];
        for (let c = 0; c < cents.length; c++) {
          let col = palette[c % palette.length].hex;
          let g = new Ey();
          let cMat = new c8({ color: col, emissive: col, emissiveIntensity: 0.48, shininess: 130, specular: 0xffffff });
          let topCone = new E3(magnetConeGeo, cMat);
          topCone.position.y = 0.18;
          topCone.castShadow = !0;
          let botCone = new E3(magnetConeGeo, cMat);
          botCone.rotation.x = Math.PI;
          botCone.position.y = -0.18;
          let h1 = new E3(magnetHalo1Geo, new m3({ color: 0xffffff, transparent: !0, opacity: 0.85 }));
          let h2 = new E3(magnetHalo2Geo, new m3({ color: col, transparent: !0, opacity: 0.85 }));
          h2.rotation.x = Math.PI / 2;
          g.add(topCone, botCone, h1, h2);
          g.position.set(cents[c].x, cents[c].y, cents[c].z);
          magnetsRoot.add(g);
          magnetGroups.push({
            group: g,
            curPos: new Z(cents[c].x, cents[c].y, cents[c].z),
            targetPos: new Z(cents[c].x, cents[c].y, cents[c].z),
            halo1: h1,
            halo2: h2
          });
        }
      } else {
        for (let c = 0; c < cents.length; c++) {
          magnetGroups[c].targetPos.set(cents[c].x, cents[c].y, cents[c].z);
        }
      }

      // 3. Tether lines linking each star to its assigned 3D magnet
      if (st.showLinks && cents.length && assigns.length === pts.length && st.mode !== "embed") {
        let lineCoords = [];
        for (let i = 0; i < pts.length; i++) {
          let c = assigns[i];
          if (c >= 0 && cents[c]) {
            lineCoords.push(pts[i].x, pts[i].y, pts[i].z, cents[c].x, cents[c].y, cents[c].z);
          }
        }
        if (lineCoords.length) {
          let lg = new n3();
          lg.setAttribute("position", new _4(new Float32Array(lineCoords), 3));
          let lm = new v6({ color: darkMode ? 0x7dd3fc : 0x0284c7, transparent: !0, opacity: darkMode ? 0.42 : 0.34 });
          linksRoot.add(new rb(lg, lm));
        }
      }

      // 4. Translucent 3D Radar Domes in Anomaly Radar mode!
      if (st.mode === "anomaly" && st.radarRadius > 0 && cents.length) {
        for (let c = 0; c < cents.length; c++) {
          let col = palette[c % palette.length].hex;
          let dome = new E3(
            domeGeo,
            new m3({ color: col, transparent: !0, opacity: darkMode ? 0.16 : 0.14, depthWrite: !1, side: 2 })
          );
          dome.position.set(cents[c].x, cents[c].y, cents[c].z);
          dome.scale.setScalar(st.radarRadius);
          let eq = new E3(domeEquaGeo, new m3({ color: col, transparent: !0, opacity: 0.72 }));
          eq.rotation.x = Math.PI / 2;
          eq.position.set(cents[c].x, cents[c].y, cents[c].z);
          eq.scale.setScalar(st.radarRadius);
          domesRoot.add(dome, eq);
          animatedRings.push(eq);
        }
      }

      // 5. Semantic Nearest-Neighbour Beams + 3D Vector Analogy Arrows in Embedding Space!
      if (st.mode === "embed") {
        let byId = {};
        for (let i = 0; i < pts.length; i++) byId[pts[i].id] = pts[i];

        if (st.selectedWordId && byId[st.selectedWordId] && st.nearestIds && st.nearestIds.length) {
          let src = byId[st.selectedWordId];
          let coords = [];
          for (let j = 0; j < st.nearestIds.length; j++) {
            let dst = byId[st.nearestIds[j]];
            if (dst) coords.push(src.x, src.y, src.z, dst.x, dst.y, dst.z);
          }
          if (coords.length) {
            let ng = new n3();
            ng.setAttribute("position", new _4(new Float32Array(coords), 3));
            vectorsRoot.add(new rb(ng, new v6({ color: 0x38bdf8, transparent: !0, opacity: 0.85 })));
          }
        }

        if (st.analogy && byId[st.analogy.a] && byId[st.analogy.b] && byId[st.analogy.c] && byId[st.analogy.answer]) {
          let pA = new Z(byId[st.analogy.a].x, byId[st.analogy.a].y, byId[st.analogy.a].z);
          let pB = new Z(byId[st.analogy.b].x, byId[st.analogy.b].y, byId[st.analogy.b].z);
          let pC = new Z(byId[st.analogy.c].x, byId[st.analogy.c].y, byId[st.analogy.c].z);
          let pAns = new Z(byId[st.analogy.answer].x, byId[st.analogy.answer].y, byId[st.analogy.answer].z);
          // Reference relation arrow (e.g., Erkek -> Kadın) in cyan
          add3DArrow(pB, pC, 0x06b6d4, 0.055);
          // Parallel analogy arrow (e.g., Kral -> Kraliçe) in radiant gold!
          if (st.analogy.reveal) add3DArrow(pA, pAns, 0xfbbf24, 0.068);
        }
      }

      // 6. Rebuild projected DOM callout tags inside labelsWrapRef
      let wrap = labelsWrapRef.current;
      if (wrap && !compact) {
        wrap.innerHTML = "";
        if (st.mode === "embed") {
          for (let i = 0; i < pts.length; i++) {
            let w = pts[i];
            let isFocus =
              w.id === st.selectedWordId ||
              nearSet.has(w.id) ||
              (st.analogy && (w.id === st.analogy.a || w.id === st.analogy.b || w.id === st.analogy.c || st.analogy.reveal && w.id === st.analogy.answer));
            let el = document.createElement("span");
            el.className = "nn3DTag galWordTag" + (isFocus ? " focus" : "");
            el.textContent = G(w.label);
            wrap.append(el);
            labelMeta.push({
              el: el,
              pos: new Z(w.x, w.y + 0.36, w.z),
              magnetIdx: -1,
              focus: !!isFocus,
              estW: Math.max(54, G(w.label).length * 7.8 + 20)
            });
          }
        } else {
          for (let c = 0; c < cents.length; c++) {
            let el = document.createElement("span");
            el.className = "nn3DTag galMagTag";
            let nm = G(palette[c % palette.length].name);
            el.innerHTML =
              "<b>" +
              (st.mode === "anomaly" ? G("Normal Bölge|Normal Zone") : G("Mıknatıs|Magnet")) +
              " " +
              (c + 1) +
              "</b> · " +
              nm;
            wrap.append(el);
            labelMeta.push({
              el: el,
              pos: new Z(cents[c].x, cents[c].y + 0.56, cents[c].z),
              magnetIdx: c,
              focus: !0,
              estW: 132
            });
          }
        }
      }
    }

    // Orbit camera + 3D click picking (word orb selection or star dropping!)
    let orbitYaw = 0.52;
    let orbitPitch = 0.42;
    let orbitDist = compact ? 11.4 : 10.6;
    let dragState = null;

    function pick3DClick(clientX, clientY) {
      let rect = renderer.domElement.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      let ndcX = ((clientX - rect.left) / rect.width) * 2 - 1;
      let ndcY = -((clientY - rect.top) / rect.height) * 2 + 1;
      let st = stateRef.current;

      // In Embedding mode: pick nearest word orb in projected screen space!
      if (st.onPickWord && st.points.length) {
        let bestId = "";
        let bestD = 0.14;
        let tmp = new Z();
        for (let i = 0; i < st.points.length; i++) {
          let p = st.points[i];
          tmp.set(p.x, p.y, p.z).project(camera);
          let d = Math.hypot(tmp.x - ndcX, tmp.y - ndcY);
          if (d < bestD) {
            bestD = d;
            bestId = p.id;
          }
        }
        if (bestId) st.onPickWord(bestId);
        return;
      }

      // In Sandbox mode: intersect y = 1.45 floating galaxy plane to drop a new 3D star!
      if (st.onDropStar) {
        let pFar = new Z(ndcX, ndcY, 0.5).unproject(camera);
        let dir = pFar.sub(camera.position).normalize();
        if (Math.abs(dir.y) < 1e-4) return;
        let tPlane = (1.45 - camera.position.y) / dir.y;
        if (tPlane <= 0) return;
        let hx = camera.position.x + dir.x * tPlane;
        let hz = camera.position.z + dir.z * tPlane;
        if (Math.hypot(hx, hz) > 3.25) return;
        // Slight pleasing vertical variance around y = 1.45
        let hy = 1.15 + ((Math.abs(Math.sin(hx * 3.1 + hz * 2.7)) * 0.95));
        st.onDropStar(+hx.toFixed(2), +hy.toFixed(2), +hz.toFixed(2));
      }
    }

    let dom = renderer.domElement;
    // Phase 12: shared zoom / keyboard orbit / reset helpers
    const baseYaw = orbitYaw, basePitch = orbitPitch, baseDist = orbitDist;
    const camApi = {
      zoom: k => { orbitDist = Math.max(baseDist * 0.6, Math.min(baseDist * 1.5, orbitDist * k)); },
      nudge: (dy, dp) => { orbitYaw += dy; orbitPitch = Math.max(0.14, Math.min(1.42, orbitPitch + dp)); },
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
          orbitPitch = Math.max(0.14, Math.min(1.42, dragState.pitch + dy * 0.007));
        }
        return;
      }
      dom.style.cursor = stateRef.current.onDropStar ? "crosshair" : stateRef.current.onPickWord ? "pointer" : "grab";
    };
    dom.onpointerup = ev => {
      if (dragState && !dragState.moved) {
        pick3DClick(ev.clientX, ev.clientY);
      }
      dragState = null;
    };

    sceneApiRef.current = { sync: syncAll };
    syncAll();

    let t0 = performance.now();
    let tmpProj = new Z();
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

      // Gentle cosmic sparkle rotation + spinning rings + smooth 3D magnet gliding!
      sparkles.rotation.y = elapsed * 0.05;
      for (let i = 0; i < animatedRings.length; i++) {
        animatedRings[i].rotation.z = elapsed * 1.9 + i;
      }
      for (const {outline, mark} of markers) {
        outline.quaternion.copy(camera.quaternion);
        if (mark === "false") outline.rotateZ(Math.PI / 2);
        if (mark === "miss") outline.rotateZ(Math.PI / 4);
      }
      for (let m = 0; m < magnetGroups.length; m++) {
        let mg = magnetGroups[m];
        mg.curPos.lerp(mg.targetPos, 0.12);
        mg.group.position.set(mg.curPos.x, mg.curPos.y + Math.sin(elapsed * 2.6 + m) * 0.06, mg.curPos.z);
        mg.group.rotation.y = elapsed * 1.1 + m;
        mg.halo1.rotation.x = elapsed * 1.5 + m;
        mg.halo2.rotation.z = -elapsed * 1.8;
      }

      // Smooth camera transition across 3 views (3B Galaksi / Yakın / Üstten)
      let lookY = 1.45;
      let dist = orbitDist;
      let pitch = orbitPitch;
      if (st.camMode === 1) {
        dist = (compact ? 8.2 : 7.4) * (orbitDist / baseDist);
        pitch = Math.min(orbitPitch, 0.34);
      } else if (st.camMode === 2) {
        dist = (compact ? 11.4 : 10.6) * (orbitDist / baseDist);
        pitch = 1.32;
        lookY = 0.8;
      }

      let horiz = dist * Math.cos(pitch);
      let vy = lookY + dist * Math.sin(pitch);
      camera.position.lerp(new Z(Math.sin(orbitYaw) * horiz, vy, Math.cos(orbitYaw) * horiz), 0.12);
      camera.lookAt(0, lookY, 0);

      renderer.render(scene, camera);

      // Update projected floating labels at 60fps with 2D collision de-overlap stacking!
      if (!compact && w > 0 && h > 0) {
        let on = !!st.showLabels;
        if (!on) {
          for (let k = 0; k < labelMeta.length; k++) labelMeta[k].el.style.opacity = "0";
        } else {
          let order = labelMeta.map((it, idx) => idx);
          order.sort((a, b) => (labelMeta[b].focus ? 1 : 0) - (labelMeta[a].focus ? 1 : 0));
          let placed = [];
          let offsets = [0, -24, 24, -48, 48, -72];
          for (let oi = 0; oi < order.length; oi++) {
            let item = labelMeta[order[oi]];
            if (item.magnetIdx >= 0 && magnetGroups[item.magnetIdx]) {
              let mp = magnetGroups[item.magnetIdx].curPos;
              tmpProj.set(mp.x, mp.y + 0.62, mp.z).project(camera);
            } else {
              tmpProj.copy(item.pos).project(camera);
            }
            if (tmpProj.z > 1) {
              item.el.style.opacity = "0";
              continue;
            }
            let sx = Math.max(54, Math.min(w - 54, (tmpProj.x * 0.5 + 0.5) * w));
            let baseY = Math.max(54, Math.min(h - 46, (-tmpProj.y * 0.5 + 0.5) * h));
            let lw = item.estW || 72;
            let bestY = baseY;
            let okSlot = !1;
            for (let s = 0; s < offsets.length; s++) {
              let cy = Math.max(54, Math.min(h - 46, baseY + offsets[s]));
              let collides = placed.some(([px, py, pw]) => Math.abs(px - sx) < (pw + lw) * 0.5 + 4 && Math.abs(py - cy) < 23);
              if (!collides) {
                bestY = cy;
                okSlot = !0;
                break;
              }
            }
            if (!okSlot && !item.focus) {
              item.el.style.opacity = "0.28";
            } else {
              item.el.style.opacity = "1";
            }
            placed.push([sx, bestY, lw]);
            item.el.style.transform = "translate(" + sx.toFixed(1) + "px," + bestY.toFixed(1) + "px) translate(-50%,-50%)";
          }
        }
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
  }, [mode, previous, points, centroids, assignments, showLinks, radarRadius, anomalyFlags, selectedWordId, nearestIds, analogy]);

  if (webglFailed || k6Flat()) return W.jsx(K6Map,{kind:"gal",mode,compact,groupCount,previous,analogy,anomalyRadius:mode==="anomaly"?radarRadius:0,points,centroids,assignments,anomalyFlags,onPickWord,onDropStar,nearestIds,selectedWordId,badgeText,storyText});

  return W.jsxs("div", {
    className: "nnStageWrap",
    children: [
      W.jsxs("div", {
        className: "rl3DStage nn3DStage gal3DStage" + (compact ? " compact" : "") + (expanded ? " expanded" : ""),
        children: [
          W.jsx("div", {
            ref: mountRef,
            className: "rl3DMount",
            role: "img",
            "aria-label": G("3B etkileşimli Anlam Galaksisi|3D interactive Meaning Galaxy")
          }),
          !compact && W.jsx("div", { ref: labelsWrapRef, className: "nn3DLabelsLayer", "aria-hidden": "true" }),
          W.jsxs("div", {
            className: "rl3DOverlayTop",
            children: [
              W.jsxs("span", {
                className: "rl3DPill gal3DPill",
                children: [W.jsx("i", {}), G("3B WebGL|3D WebGL"), badgeText ? " · " + badgeText : ""]
              }),
              !compact &&
                W.jsxs("div", {
                  className: "nnTopRightCtrls",
                  children: [
                    W.jsx(K12CamTools, { apiRef: camApiRef, onResetExtra: () => setCamMode(0) }),
                    W.jsxs("div", {
                      className: "rl3DCamGroup gal3DCamGroup",
                      role: "group",
                      "aria-label": G("3B Kamera açısı|3D Camera angle"),
                      children: [
                        ["3B Galaksi|3D Galaxy", "Yakın|Close", "Üstten|Top"].map((lbl, idx) =>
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
            W.jsxs("div", {
              className: "rl3DOverlayBottom",
              children: [
                W.jsx("small", {
                  children: onDropStar
                    ? G("Sürükle: 3B döndür · Boşluğa tıkla: yeni yıldız ekle|Drag: orbit 3D · Click space: plant new star")
                    : onPickWord
                      ? G("Sürükle: 3B döndür · Kelimeye tıkla: komşuları gör|Drag: orbit 3D · Click word: see neighbours")
                      : G("Sürükle: 3B galaksiyi döndür|Drag: orbit 3D galaxy")
                })
              ]
            })
        ]
      }),
      onDropStar && W.jsx(GalStarControls, { add: onDropStar }),
      !compact &&
        storyText &&
        W.jsxs("div", {
          className: "nnStoryBar",
          children: [W.jsx(li, { className: "acSvg" }), W.jsx("span", { children: G(storyText) })]
        })
    ]
  });
}
