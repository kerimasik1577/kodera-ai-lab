/*
 * Kodera AI Lab — Real-Time Three.js 3D WebGL Courthouse Scale of Justice (Lab 11: Adil YZ Mahkemesi)
 *
 * Pixar/Blender-inspired interactive 3D courthouse diorama matching fair-cover.webp:
 *   - Multi-tiered porcelain & veined-marble tech pedestal with glowing violet LED channel
 *   - Lathe-sculpted ornate Golden Balance Scale with curved arms, 3-chain hanging bowls & faceted
 *     translucent Cyan (Group A) and Coral-Pink (Group B) crystal clusters that physically tilt & scale!
 *   - Levitating emerald/crimson Harmony Gem with animated light aura
 *   - Adorable Koda Judge Mini-Robot holding a 3D wooden-and-gold gavel
 *   - Floating holographic cyan Privacy Shield with 3D golden padlock
 */

function fair3DStage({
  rateA = 92,
  rateB = 50,
  measure = "Kabul oranı|Acceptance rate",
  labelA = "Grup A|Group A",
  labelB = "Grup B|Group B",
  fair = !1,
  compact = !1,
  expanded = !1,
  onToggleExpand = null,
  badgeText = "",
  storyText = ""
}) {
  const cameraHint = G("Teraziyi sürükle veya ok tuşlarıyla döndür. 0 ile sıfırla.|Drag or use arrow keys to rotate the scale. Press 0 to reset.");
  let mountRef = x.useRef(null);
  let camApiRef = x.useRef(null);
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
    let bgHex = darkMode ? 0x150a26 : 0xefe5fb;
    scene.background = new Q(bgHex);
    scene.fog = new s2(bgHex, 22, 52);

    let camera = new vx(compact ? 41 : 38, 1.45, 0.1, 110);

    // Rich 3-point studio lighting with shadow casting
    let hemi = new ox(darkMode ? 0xe9d5ff : 0xfcf9ff, darkMode ? 0x261142 : 0xc4aee2, darkMode ? 1.15 : 1.38);
    let keyLight = new Cx(0xfff7e6, darkMode ? 1.6 : 1.78);
    keyLight.position.set(7.5, 14, 9);
    keyLight.castShadow = !0;
    keyLight.shadow.mapSize.set(1024, 1024);
    Object.assign(keyLight.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6, near: 2, far: 30 });
    keyLight.shadow.camera.updateProjectionMatrix();
    let rimLight = new Cx(0xa855f7, darkMode ? 1.1 : 0.68);
    rimLight.position.set(-8.5, 7, -6.5);
    let fillLight = new Cx(0x38bdf8, darkMode ? 0.52 : 0.36);
    fillLight.position.set(-4, 4, 8);
    scene.add(hemi, keyLight, keyLight.target, rimLight, fillLight);

    // Soft lavender-lilac studio cyclorama dome matching fair-cover.webp
    let skyGeo = new Cb(44, 28, 18);
    let skyMat = new o8({
      side: 1,
      depthWrite: !1,
      uniforms: {
        topCol: { value: new Q(darkMode ? 0x0e061d : 0xc7a8ec) },
        midCol: { value: new Q(darkMode ? 0x231040 : 0xe6d6f9) },
        botCol: { value: new Q(darkMode ? 0x140826 : 0xf8f3fe) }
      },
      vertexShader: "varying vec3 vPos; void main(){ vPos = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
      fragmentShader:
        "uniform vec3 topCol; uniform vec3 midCol; uniform vec3 botCol; varying vec3 vPos; void main(){ float h = normalize(vPos).y; vec3 col = h > 0.0 ? mix(midCol, topCol, pow(h, 0.62)) : mix(midCol, botCol, clamp(-h * 2.4, 0.0, 1.0)); gl_FragColor = vec4(col, 1.0); }"
    });
    scene.add(new E3(skyGeo, skyMat));

    // Procedural CanvasTextures
    let textures = [];
    function makeTex(w, h, drawFn) {
      let cv = document.createElement("canvas");
      cv.width = w;
      cv.height = h;
      drawFn(cv.getContext("2d"), w, h);
      let t = new fb(cv);
      textures.push(t);
      return t;
    }

    // Veined white marble + subtle violet/gold geometric courthouse inlay floor texture
    let marbleTex = makeTex(512, 512, (ctx, w, h) => {
      let g = ctx.createRadialGradient(w / 2, h / 2, 16, w / 2, h / 2, w * 0.52);
      g.addColorStop(0, darkMode ? "#2a194a" : "#ffffff");
      g.addColorStop(0.75, darkMode ? "#1f1238" : "#f5f0fc");
      g.addColorStop(1, darkMode ? "#170c2b" : "#e7dcf7");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      // Soft organic marble veins
      ctx.strokeStyle = darkMode ? "rgba(196,181,253,0.12)" : "rgba(139,92,246,0.12)";
      ctx.lineWidth = 2.4;
      for (let v = 0; v < 14; v++) {
        ctx.beginPath();
        let sy = (v * 43) % h;
        ctx.moveTo(0, sy);
        ctx.bezierCurveTo(w * 0.33, sy + ((v % 3) - 1) * 55, w * 0.66, sy - ((v % 2) * 45 - 20), w, (sy + 75) % h);
        ctx.stroke();
      }
      // Subtle futuristic circuit / courthouse rings
      ctx.strokeStyle = darkMode ? "rgba(168,85,247,0.34)" : "rgba(147,51,234,0.22)";
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(w / 2, h / 2, 198, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = darkMode ? "rgba(251,191,36,0.28)" : "rgba(217,119,6,0.22)";
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(w / 2, h / 2, 134, 0, Math.PI * 2); ctx.stroke();
      for (let a = 0; a < 8; a++) {
        let ang = (a / 8) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(w / 2 + Math.cos(ang) * 134, h / 2 + Math.sin(ang) * 134);
        ctx.lineTo(w / 2 + Math.cos(ang) * 198, h / 2 + Math.sin(ang) * 198);
        ctx.stroke();
      }
    });

    let softShadowTex = makeTex(128, 128, (ctx, w, h) => {
      let g = ctx.createRadialGradient(w / 2, h / 2, 8, w / 2, h / 2, w * 0.48);
      g.addColorStop(0, "rgba(30,15,60,0.68)");
      g.addColorStop(0.55, "rgba(30,15,60,0.32)");
      g.addColorStop(1, "rgba(30,15,60,0.0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    });

    // Multi-tiered porcelain courthouse pedestal (LatheGeometry)
    let pedestal = new Ey();
    let pedProfile = [
      new X(0.0, -0.52),
      new X(4.42, -0.52),
      new X(4.56, -0.44),
      new X(4.56, -0.26),
      new X(4.36, -0.22),
      new X(4.36, -0.06),
      new X(4.2, 0.04),
      new X(3.86, 0.04),
      new X(3.82, -0.01),
      new X(0.0, -0.01)
    ];
    let pedBody = new E3(
      new xb(pedProfile, 64),
      new c8({ color: darkMode ? 0x261442 : 0xfdfbff, shininess: 92, specular: 0xffffff })
    );
    pedBody.receiveShadow = !0;

    let pedGlow = new E3(new wb(4.39, 0.072, 12, 72), new m3({ color: 0xa855f7, transparent: !0, opacity: 0.92 }));
    pedGlow.rotation.x = Math.PI / 2;
    pedGlow.position.y = -0.23;

    let pedTopRing = new E3(new wb(3.86, 0.044, 10, 72), new c8({ color: 0xc084fc, emissive: 0x7e22ce, emissiveIntensity: 0.3, shininess: 110 }));
    pedTopRing.rotation.x = Math.PI / 2;
    pedTopRing.position.y = 0.03;

    let marbleTop = new E3(new _b(3.82, 3.82, 0.07, 64), new c8({ map: marbleTex, shininess: 68, specular: 0xffffff }));
    marbleTop.position.y = 0.0;
    marbleTop.receiveShadow = !0;

    let pedShadow = new E3(
      new Sb(10.6, 10.6),
      new m3({ map: softShadowTex, transparent: !0, opacity: darkMode ? 0.45 : 0.22, depthWrite: !1 })
    );
    pedShadow.rotation.x = -Math.PI / 2;
    pedShadow.position.y = -0.53;

    pedestal.add(pedBody, pedGlow, pedTopRing, marbleTop, pedShadow);
    scene.add(pedestal);

    // Rich brushed metallic gold + deep royal violet materials
    let goldMat = new c8({ color: 0xf6c343, emissive: 0x78350f, emissiveIntensity: 0.24, shininess: 155, specular: 0xfffbeb });
    let goldDarkMat = new c8({ color: 0xd9961f, emissive: 0x5c2808, emissiveIntensity: 0.22, shininess: 130, specular: 0xfef3c7 });
    let plumMat = new c8({ color: 0x7e22ce, emissive: 0x3b0764, emissiveIntensity: 0.3, shininess: 105 });

    // Ornate Sculpted Golden Pillar & Base (LatheGeometry matching fair-cover.webp!)
    let pillarPts = [
      new X(0.0, 0.0),
      new X(0.96, 0.0),
      new X(0.98, 0.09),
      new X(0.84, 0.16),
      new X(0.74, 0.26),
      new X(0.46, 0.42),
      new X(0.32, 0.5),
      new X(0.24, 0.62),
      new X(0.3, 0.7),
      new X(0.2, 0.8),
      new X(0.16, 1.55),
      new X(0.24, 1.66),
      new X(0.15, 1.78),
      new X(0.14, 2.52),
      new X(0.26, 2.66),
      new X(0.22, 2.88),
      new X(0.1, 3.04),
      new X(0.0, 3.12)
    ];
    let pillar = new E3(new xb(pillarPts, 36), goldMat);
    pillar.position.y = 0.04;
    pillar.castShadow = !0;
    pillar.receiveShadow = !0;
    let baseTrimRing = new E3(new wb(0.96, 0.045, 10, 42), goldDarkMat);
    baseTrimRing.rotation.x = Math.PI / 2;
    baseTrimRing.position.y = 0.09;
    let centerJewel = new E3(new vb(0.11, 0.24, 4), new c8({ color: 0xfef08a, emissive: 0xf59e0b, emissiveIntensity: 0.55, shininess: 150 }));
    centerJewel.position.set(0, 2.74, 0.23);
    scene.add(pillar, baseTrimRing, centerJewel);

    // Levitating Faceted Harmony Crystal Gem + Glowing Aura (Emerald when fair, Crimson when tilted!)
    let crownGroup = new Ey();
    let crownMat = new c8({ color: 0x10b981, emissive: 0x059669, emissiveIntensity: 0.52, shininess: 160, specular: 0xffffff, flatShading: !0 });
    let crownTop = new E3(new vb(0.25, 0.36, 6), crownMat);
    crownTop.position.y = 0.18;
    let crownBot = new E3(new vb(0.25, 0.36, 6), crownMat);
    crownBot.rotation.x = Math.PI;
    crownBot.position.y = -0.18;
    let crownRing1 = new E3(new wb(0.46, 0.028, 10, 36), new m3({ color: 0x34d399, transparent: !0, opacity: 0.85 }));
    crownRing1.rotation.x = 1.2;
    let crownRing2 = new E3(new wb(0.56, 0.02, 8, 36), new m3({ color: 0xfde047, transparent: !0, opacity: 0.65 }));
    crownRing2.rotation.x = 1.9;
    crownGroup.add(crownTop, crownBot, crownRing1, crownRing2);
    crownGroup.position.set(0, 3.68, 0);
    scene.add(crownGroup);

    // Sculpted Curved Golden Balance Beam (S-curve scroll arms matching fair-cover.webp)
    let beamGroup = new Ey();
    beamGroup.position.set(0, 2.72, 0);
    let beamArchL = new E3(new wb(1.08, 0.085, 12, 28, Math.PI), goldMat);
    beamArchL.position.set(-1.08, -0.04, 0);
    beamArchL.scale.set(1, 0.32, 1);
    beamArchL.castShadow = !0;
    let beamArchR = new E3(new wb(1.08, 0.085, 12, 28, Math.PI), goldMat);
    beamArchR.position.set(1.08, -0.04, 0);
    beamArchR.scale.set(1, 0.32, 1);
    beamArchR.castShadow = !0;
    let beamSpine = new E3(new _b(0.068, 0.068, 4.28, 16), goldMat);
    beamSpine.rotation.z = Math.PI / 2;
    beamSpine.position.y = 0.04;
    let centerBoss = new E3(new Cb(0.22, 18, 14), goldMat);
    beamGroup.add(beamArchL, beamArchR, beamSpine, centerBoss);
    for (let sx of [-2.16, 2.16]) {
      let hook = new E3(new wb(0.14, 0.042, 10, 20), goldMat);
      hook.position.set(sx, 0.04, 0);
      let finial = new E3(new Cb(0.11, 14, 10), goldDarkMat);
      finial.position.set(sx + (sx > 0 ? 0.14 : -0.14), 0.12, 0);
      beamGroup.add(hook, finial);
    }
    scene.add(beamGroup);

    // Helper: Hanging Concave Golden Pan with 3-Chain Tripod & Faceted Translucent Crystal Cluster!
    function buildPan(crystalHex, crystalEm, rimHex) {
      let pg = new Ey();

      // 3 angled suspension chains from hook (0,0,0) down to outer dish rim (y = -1.24, r = 0.9)
      let chainMat = new c8({ color: 0xf6c343, shininess: 140 });
      for (let c = 0; c < 3; c++) {
        let ang = (c / 3) * Math.PI * 2 + Math.PI / 6;
        let rx = Math.cos(ang) * 0.9;
        let rz = Math.sin(ang) * 0.9;
        let len = Math.hypot(rx, 1.24, rz);
        let rod = new E3(new _b(0.024, 0.024, len, 8), chainMat);
        rod.position.set(rx * 0.5, -0.62, rz * 0.5);
        // Aim rod from origin to (rx, -1.24, rz)
        let dir = new Z(rx, -1.24, rz).normalize();
        rod.quaternion.setFromUnitVectors(new Z(0, -1, 0), dir);
        pg.add(rod);
        // Tiny golden chain link beads along rod
        for (let b = 1; b <= 4; b++) {
          let u = b / 5;
          let bead = new E3(new Cb(0.036, 8, 6), goldDarkMat);
          bead.position.set(rx * u, -1.24 * u, rz * u);
          pg.add(bead);
        }
      }

      // Sculpted concave golden dish bowl (LatheGeometry)
      let dishPts = [
        new X(0.0, -1.44),
        new X(0.34, -1.44),
        new X(0.72, -1.37),
        new X(0.96, -1.24),
        new X(0.99, -1.2),
        new X(0.88, -1.21),
        new X(0.66, -1.31),
        new X(0.0, -1.34)
      ];
      let dish = new E3(new xb(dishPts, 36), goldMat);
      dish.castShadow = !0;
      dish.receiveShadow = !0;
      let dishRim = new E3(new wb(0.96, 0.036, 10, 42), new m3({ color: rimHex, transparent: !0, opacity: 0.72 }));
      dishRim.rotation.x = Math.PI / 2;
      dishRim.position.y = -1.21;

      // Multi-shard Faceted Crystal Cluster Group (scales smoothly with rateA / rateB!)
      let cluster = new Ey();
      cluster.position.y = -1.32;
      let cryMat = new c8({
        color: crystalHex,
        emissive: crystalEm,
        emissiveIntensity: 0.34,
        shininess: 165,
        specular: 0xffffff,
        transparent: !0,
        opacity: 0.9,
        flatShading: !0
      });
      let cryCoreMat = new c8({
        color: 0xffffff,
        emissive: crystalHex,
        emissiveIntensity: 0.65,
        shininess: 160,
        transparent: !0,
        opacity: 0.65,
        flatShading: !0
      });

      function addCrystalSpire(x, z, r, h, tiltX, tiltZ, isCore) {
        let g = new Ey();
        let shaft = new E3(new _b(r * 0.85, r, h * 0.72, 6), isCore ? cryCoreMat : cryMat);
        shaft.position.y = h * 0.36;
        shaft.castShadow = !0;
        let tip = new E3(new vb(r * 0.85, h * 0.32, 6), isCore ? cryCoreMat : cryMat);
        tip.position.y = h * 0.72 + h * 0.16;
        g.add(shaft, tip);
        g.position.set(x, 0, z);
        g.rotation.set(tiltX, x * 2.1 + z, tiltZ);
        cluster.add(g);
      }

      // Main tall center spire + 5 angled surrounding shards
      addCrystalSpire(0, 0, 0.24, 1.15, 0, 0, !1);
      addCrystalSpire(0, 0, 0.13, 0.85, 0, 0, !0);
      addCrystalSpire(-0.28, 0.14, 0.16, 0.72, 0.16, 0.26, !1);
      addCrystalSpire(0.29, 0.12, 0.17, 0.78, 0.14, -0.24, !1);
      addCrystalSpire(-0.18, -0.26, 0.15, 0.66, -0.24, 0.16, !1);
      addCrystalSpire(0.22, -0.22, 0.14, 0.62, -0.2, -0.22, !1);
      addCrystalSpire(0.02, 0.32, 0.13, 0.52, 0.28, 0.04, !1);

      pg.add(dish, dishRim, cluster);
      scene.add(pg);
      return { group: pg, cluster: cluster, curH: 0.9 };
    }
    let panL = buildPan(0x22d3ee, 0x0284c7, 0x38f8ff);
    let panR = buildPan(0xfb7185, 0xbe123c, 0xfda4af);

    // Adorable Koda Judge Mini-Robot holding a Wooden & Gold Gavel (front-right, matching fair-cover.webp)
    let judge = new Ey();
    let whiteMat = new c8({ color: 0xfdfefe, shininess: 115, specular: 0xffffff });
    let darkVisor = new c8({ color: 0x0f172a, shininess: 140, specular: 0x94a3b8 });
    let eyeCyan = new m3({ color: 0x38f8ff });
    let woodMat = new c8({ color: 0x8c5228, shininess: 55 });

    let jBody = new E3(new Cb(0.28, 20, 14), whiteMat);
    jBody.scale.set(0.95, 1.1, 0.9);
    jBody.position.y = 0.36;
    jBody.castShadow = !0;
    let jBelly = new E3(new Cb(0.18, 16, 12), plumMat);
    jBelly.scale.set(1.05, 0.92, 0.42);
    jBelly.position.set(0, 0.36, 0.2);
    for (let sx of [-0.14, 0.14]) {
      let foot = new E3(new Cb(0.1, 12, 10), plumMat);
      foot.scale.set(1.0, 0.68, 1.35);
      foot.position.set(sx, 0.08, 0.04);
      judge.add(foot);
    }
    let jHead = new E3(new Cb(0.32, 22, 16), whiteMat);
    jHead.scale.set(1.08, 0.92, 0.98);
    jHead.position.y = 0.84;
    jHead.castShadow = !0;
    for (let sx of [-0.34, 0.34]) {
      let ear = new E3(new _b(0.095, 0.095, 0.07, 14), plumMat);
      ear.rotation.z = Math.PI / 2;
      ear.position.set(sx, 0.84, 0);
      judge.add(ear);
    }
    let jVisor = new E3(new Cb(0.26, 18, 14), darkVisor);
    jVisor.scale.set(1.08, 0.72, 0.55);
    jVisor.position.set(0, 0.83, 0.2);
    let jEyeL = new E3(new Cb(0.048, 10, 8), eyeCyan);
    jEyeL.position.set(-0.09, 0.85, 0.335);
    let jEyeR = new E3(new Cb(0.048, 10, 8), eyeCyan);
    jEyeR.position.set(0.09, 0.85, 0.335);
    let jSmile = new E3(new wb(0.05, 0.014, 8, 14, Math.PI), eyeCyan);
    jSmile.rotation.z = Math.PI;
    jSmile.position.set(0, 0.79, 0.33);

    // Judge's arm + 3D Wooden & Gold Gavel!
    let gavelArm = new Ey();
    gavelArm.position.set(-0.26, 0.48, 0.08);
    let armL = new E3(new _b(0.058, 0.05, 0.26, 10), whiteMat);
    armL.position.set(-0.08, 0.04, 0.06);
    armL.rotation.z = 0.72;
    let gHandle = new E3(new _b(0.028, 0.032, 0.52, 10), woodMat);
    gHandle.position.set(-0.18, 0.18, 0.14);
    gHandle.rotation.z = 0.35;
    let gHead = new E3(new _b(0.11, 0.11, 0.28, 14), woodMat);
    gHead.position.set(-0.27, 0.42, 0.14);
    gHead.rotation.z = 1.92;
    let gBand1 = new E3(new wb(0.112, 0.018, 8, 20), goldMat);
    gBand1.position.set(-0.21, 0.44, 0.14);
    gBand1.rotation.y = Math.PI / 2;
    gBand1.rotation.x = 0.35;
    gavelArm.add(armL, gHandle, gHead, gBand1);

    let armR = new E3(new _b(0.058, 0.05, 0.24, 10), whiteMat);
    armR.position.set(0.3, 0.4, 0.04);
    armR.rotation.z = -0.55;

    judge.add(jBody, jBelly, jHead, jVisor, jEyeL, jEyeR, jSmile, gavelArm, armR);
    judge.position.set(1.58, 0.04, 1.55);
    judge.rotation.y = -0.45;
    scene.add(judge);

    // Floating Holographic Cyan Privacy Shield + Golden Padlock (front-left, matching fair-cover.webp)
    let shieldBase = new E3(new wb(0.56, 0.038, 10, 36), new m3({ color: 0x38bdf8, transparent: !0, opacity: 0.85 }));
    shieldBase.rotation.x = Math.PI / 2;
    shieldBase.position.set(-1.72, 0.09, 1.55);
    scene.add(shieldBase);

    let shieldGroup = new Ey();
    let shieldMat = new c8({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.35, transparent: !0, opacity: 0.42, shininess: 140 });
    let shieldPlate = new E3(new _b(0.52, 0.52, 0.06, 6), shieldMat);
    shieldPlate.rotation.x = Math.PI / 2;
    shieldPlate.scale.set(0.95, 1, 1.15);
    let shieldRim = new E3(new wb(0.52, 0.026, 8, 6), new m3({ color: 0x7dd3fc, transparent: !0, opacity: 0.9 }));
    shieldRim.scale.set(0.95, 1.15, 1);
    let lockBody = new E3(new gb(0.26, 0.22, 0.1), goldMat);
    lockBody.position.set(0, -0.05, 0.05);
    let lockArc = new E3(new wb(0.095, 0.026, 8, 18, Math.PI), goldMat);
    lockArc.position.set(0, 0.07, 0.05);
    shieldGroup.add(shieldPlate, shieldRim, lockBody, lockArc);
    shieldGroup.position.set(-1.72, 0.88, 1.55);
    shieldGroup.rotation.y = 0.42;
    scene.add(shieldGroup);

    // Glowing floating golden & violet studio sparkles
    let spPos = new Float32Array(60 * 3);
    for (let i = 0; i < 60; i++) {
      let ang = i * 0.85;
      let rad = 2.9 + (i % 7) * 0.4;
      spPos[i * 3] = Math.cos(ang) * rad;
      spPos[i * 3 + 1] = 0.65 + ((i * 23) % 100) * 0.036;
      spPos[i * 3 + 2] = Math.sin(ang) * rad;
    }
    let spGeo = new n3();
    spGeo.setAttribute("position", new _4(spPos, 3));
    let sparkles = new lb(spGeo, new ib({ color: 0xfde047, size: 0.11, transparent: !0, opacity: 0.78 }));
    scene.add(sparkles);

    let orbitYaw = 0.24;
    let orbitPitch = 0.27;
    let orbitDist = compact ? 10.2 : 9.3;
    let drag = null;
    let dom = renderer.domElement;
    dom.setAttribute("aria-label", cameraHint);
    // Phase 12: shared zoom / keyboard orbit / reset helpers
    const baseYaw = orbitYaw, basePitch = orbitPitch, baseDist = orbitDist;
    const camApi = {
      zoom: k => { orbitDist = Math.max(baseDist * 0.6, Math.min(baseDist * 1.5, orbitDist * k)); },
      nudge: (dy, dp) => { orbitYaw += dy; orbitPitch = Math.max(0.08, Math.min(1.28, orbitPitch + dp)); },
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
      orbitPitch = Math.max(0.08, Math.min(1.28, drag.pitch + (ev.clientY - drag.y) * 0.007));
    };
    dom.onpointerup = () => { drag = null; };

    let curTilt = 0;
    let tmpP = new Z();
    let ancL = new Z(-2.16, 2.35, 0);
    let ancR = new Z(2.16, 2.35, 0);
    let ancTop = new Z(0, 4.3, 0);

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
    let firstFrame = true;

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

      // Smooth physical beam tilt & hanging crystal cluster scaling
      let diff = (st.rateA - st.rateB) / 100;
      let targetTilt = Math.max(-0.38, Math.min(0.38, diff * 0.82));
      curTilt += (targetTilt - curTilt) * 0.1;
      beamGroup.rotation.z = curTilt;

      let arm = 2.16;
      let lx = -Math.cos(curTilt) * arm;
      let ly = 2.72 - Math.sin(curTilt) * arm;
      let rx = Math.cos(curTilt) * arm;
      let ry = 2.72 + Math.sin(curTilt) * arm;
      panL.group.position.set(lx, ly, 0);
      panR.group.position.set(rx, ry, 0);

      let hA = Math.max(0.34, 0.24 + (st.rateA / 100) * 0.82);
      let hB = Math.max(0.34, 0.24 + (st.rateB / 100) * 0.82);
      panL.curH += (hA - panL.curH) * 0.12;
      panR.curH += (hB - panR.curH) * 0.12;
      panL.cluster.scale.set(0.82 + panL.curH * 0.16, panL.curH, 0.82 + panL.curH * 0.16);
      panR.cluster.scale.set(0.82 + panR.curH * 0.16, panR.curH, 0.82 + panR.curH * 0.16);
      panL.cluster.rotation.y = elapsed * 0.25;
      panR.cluster.rotation.y = -elapsed * 0.25;

      // Harmony gem emerald (balanced) vs crimson (tilted)
      crownMat.color.setHex(st.fair ? 0x10b981 : 0xf43f5e);
      crownMat.emissive.setHex(st.fair ? 0x059669 : 0xbe123c);
      crownRing1.material.color.setHex(st.fair ? 0x34d399 : 0xfb7185);
      crownGroup.rotation.y = elapsed * 1.45;
      crownRing1.rotation.z = elapsed * 1.6;
      crownRing2.rotation.z = -elapsed * 1.2;
      crownGroup.position.y = 3.68 + Math.sin(elapsed * 2.8) * 0.085;

      // Judge gentle bob & gavel tap motion
      judge.position.y = 0.04 + Math.sin(elapsed * 2.4) * 0.028;
      gavelArm.rotation.x = Math.sin(elapsed * (st.fair ? 3.4 : 1.6)) * 0.18;

      // Privacy shield levitation
      shieldGroup.position.y = 0.88 + Math.sin(elapsed * 2.2 + 1.1) * 0.075;
      shieldGroup.rotation.y = 0.42 + Math.sin(elapsed * 0.9) * 0.18;
      sparkles.rotation.y = elapsed * 0.05;

      ancL.set(lx, ly + 0.45, 0);
      ancR.set(rx, ry + 0.45, 0);

      let dist = st.camMode === 1 ? (compact ? 7.6 : 6.8) * (orbitDist / baseDist) : orbitDist;
      let pitch = st.camMode === 2 ? 1.18 : st.camMode === 1 ? 0.22 : orbitPitch;
      let lookY = 1.82;
      // Fit both pans on narrow screens without changing the selected zoom.
      dist *= Math.max(1, 1.48 / camera.aspect);
      let horiz = dist * Math.cos(pitch);
      camera.position.lerp(new Z(Math.sin(orbitYaw) * horiz, lookY + dist * Math.sin(pitch), Math.cos(orbitYaw) * horiz), firstFrame || k6Reduced() ? 1 : 0.12);
      firstFrame = false;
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
      detachCam();
      camApiRef.current = null;
      perf6.close(scene);
      for (let i = 0; i < textures.length; i++) {
        try { textures[i].dispose(); } catch {}
      }
      try {
        renderer.dispose();
        renderer.forceContextLoss && renderer.forceContextLoss();
      } catch {}
    };
  }, [compact, U.settings.dark, k6quality(), webglFailed, cameraHint]);

  if (webglFailed || k6Flat()) return W.jsx(K6Map,{kind:"fair",rateA,rateB,labelA,labelB,measure,fair,badgeText,storyText});

  let gap = Math.abs(rateA - rateB);

  return W.jsxs("div", {
    className: "nnStageWrap",
    children: [
      W.jsxs("div", {
        className: "rl3DStage nn3DStage fair3DStage" + (compact ? " compact" : "") + (expanded ? " expanded" : ""),
        children: [
          W.jsx("div", { ref: mountRef, className: "rl3DMount" }),
          !compact &&
            W.jsxs("div", {
              className: "nn3DLabelsLayer",
              "aria-hidden": "true",
              children: [
                W.jsxs("span", { ref: lblARef, className: "nn3DTag", children: [W.jsx("b", { children: G(labelA) }), " ", fairPct(rateA)] }),
                W.jsxs("span", { ref: lblBRef, className: "nn3DTag tagHill", children: [W.jsx("b", { children: G(labelB) }), " ", fairPct(rateB)] }),
                W.jsxs("span", {
                  ref: lblTopRef,
                  className: "nn3DTag " + (fair ? "tagOut" : "tagHill"),
                  children: [W.jsx("b", { children: fair ? G("Hedefe ulaşıldı|Goal met") : G("Hedefe ulaşılmadı|Goal not met") }), " · ", fairPoints(gap)]
                })
              ]
            })
        ]
      }),
      W.jsxs("div", {
        className: "fairTools",
        children: [
          W.jsxs("span", { className: "rl3DPill fair3DPill", children: [W.jsx("i", {}), G("3B WebGL|3D WebGL"), badgeText ? " · " + badgeText : ""] }),
          !compact &&
            W.jsxs("div", {
              className: "nnTopRightCtrls",
              children: [
                W.jsx(K12CamTools, { apiRef: camApiRef, onResetExtra: () => setCamMode(0) }),
                W.jsxs("div", {
                  className: "rl3DCamGroup fair3DCamGroup",
                  role: "group",
                  "aria-label": G("3B Kamera açısı|3D Camera angle"),
                  children: [
                    ["3B Terazi|3D Scale", "Yakın|Close", "Üstten|Top"].map((lbl, idx) =>
                      W.jsx("button", { type: "button", "aria-pressed": camMode === idx, className: camMode === idx ? "active" : "", onClick: () => setCamMode(idx), children: G(lbl) }, idx)
                    )
                  ]
                }),
                W.jsx("button", { type: "button", "aria-pressed": showLabels, className: "nnHudBtn" + (showLabels ? " on" : ""), onClick: () => setShowLabels(v => !v), children: G(showLabels ? "Etiketler: Açık|Labels: On" : "Etiketler|Labels") }),
                onToggleExpand &&
                  W.jsxs("button", { type: "button", "aria-pressed": expanded, className: "nnHudBtn" + (expanded ? " on" : ""), onClick: onToggleExpand, children: [W.jsx(expanded ? xi : _i, {}), G(expanded ? "Küçült|Shrink" : "Büyüt|Enlarge")] })
              ]
            })
        ]
      }),
      !compact && W.jsx("small", {children: cameraHint}),
      !compact &&
        storyText &&
        W.jsxs("div", { className: "nnStoryBar", children: [W.jsx(li, { className: "acSvg" }), W.jsx("span", { children: G(storyText) })] })
    ]
  });
}
