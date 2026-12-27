/*
 * Kodera AI Lab — Real-Time Three.js 3D WebGL Floating Eco-Island & Boids Drone Swarm (Lab 12)
 *
 * Pixar/Blender-inspired interactive 3D diorama matching swarm-cover.webp:
 *   - Sculpted white-and-gold LatheGeometry tech pedestal with glowing gold LED rim
 *   - Animated crystalline turquoise ocean ShaderMaterial with shimmering wave foam
 *   - Lush Eco-Island with sandy shore, coastal boulders, rolling hills, winding trails,
 *     clay pine/round trees, solar-roofed white eco-cottages & spinning wind turbine
 *   - 4 striped coastal Lighthouse Rescue Beacons with volumetric light beams (amber -> emerald!)
 *   - Animated swirling Fresnel 3D Storm Vortex Domes (when storm mode active)
 *   - Up to 14 adorable 3D Quadcopter Koda Rescue Drones with dark glass visors, glowing cyan eyes,
 *     4 spinning aqua rotor rings & dynamic flight banking!
 */

function swarm3DStage({
  droneCount = 10,
  separation = 60,
  alignment = 65,
  cohesion = 60,
  showStorms = !1,
  avoidStorms = !0,
  avoidRadius = 1.35,
  rescuedMask = [0, 0, 0, 0],
  showBeaconLabels = !1,
  rescueRan = !1,
  compact = !1,
  expanded = !1,
  onToggleExpand = null,
  badgeText = "",
  storyText = ""
}) {
  let mountRef = x.useRef(null);
  let camApiRef = x.useRef(null);
  let lblFleetRef = x.useRef(null);
  let lblIslandRef = x.useRef(null);
  let lblBeaconRefs = x.useRef([]);

  let [camMode, setCamMode] = x.useState(0);
  let [showLabels, setShowLabels] = x.useState(!compact);
  let [webglFailed, setWebglFailed] = x.useState(!1);

  let stateRef = x.useRef({
    droneCount: droneCount,
    separation: separation,
    alignment: alignment,
    cohesion: cohesion,
    showStorms: showStorms,
    avoidStorms: avoidStorms,
    avoidRadius: avoidRadius,
    rescuedMask: rescuedMask,
    showBeaconLabels: showBeaconLabels,
    camMode: camMode,
    showLabels: showLabels
  });
  stateRef.current = {
    droneCount: droneCount,
    separation: separation,
    alignment: alignment,
    cohesion: cohesion,
    showStorms: showStorms,
    avoidStorms: avoidStorms,
    avoidRadius: avoidRadius,
    rescuedMask: rescuedMask,
    showBeaconLabels: showBeaconLabels,
    camMode: camMode,
    showLabels: showLabels
  };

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
    let bgHex = darkMode ? 0x091620 : 0xf9f1dc;
    scene.background = new Q(bgHex);
    scene.fog = new s2(bgHex, 22, 54);

    let camera = new vx(compact ? 41 : 38, 1.45, 0.1, 110);

    // Warm golden-hour sunlit studio 3-point lighting
    let hemi = new ox(darkMode ? 0xfef3c7 : 0xfffdf5, darkMode ? 0x102836 : 0x9acbc8, darkMode ? 1.15 : 1.38);
    let keyLight = new Cx(0xfff8e6, darkMode ? 1.6 : 1.78);
    keyLight.position.set(8, 14.5, 9.5);
    keyLight.castShadow = !0;
    keyLight.shadow.mapSize.set(1024, 1024);
    Object.assign(keyLight.shadow.camera, { left: -6.5, right: 6.5, top: 6.5, bottom: -6.5, near: 2, far: 30 });
    keyLight.shadow.camera.updateProjectionMatrix();
    let rimLight = new Cx(0x38bdf8, darkMode ? 1.05 : 0.62);
    rimLight.position.set(-8.5, 7, -7);
    let fillLight = new Cx(0xfde68a, darkMode ? 0.42 : 0.34);
    fillLight.position.set(4, 3.5, -8);
    scene.add(hemi, keyLight, keyLight.target, rimLight, fillLight);

    // Warm cream & sky-mint cyclorama studio dome matching swarm-cover.webp
    let skyGeo = new Cb(44, 28, 18);
    let skyMat = new o8({
      side: 1,
      depthWrite: !1,
      uniforms: {
        topCol: { value: new Q(darkMode ? 0x05101c : 0x9bd7df) },
        midCol: { value: new Q(darkMode ? 0x102938 : 0xdfeee8) },
        botCol: { value: new Q(darkMode ? 0x091a24 : 0xfaefd9) }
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

    // Lush Eco-Island grass & winding sandy footpath texture
    let islandTex = makeTex(512, 512, (ctx, w, h) => {
      let g = ctx.createRadialGradient(w * 0.5, h * 0.5, 24, w * 0.5, h * 0.5, w * 0.52);
      g.addColorStop(0, darkMode ? "#1f6a46" : "#86dc68");
      g.addColorStop(0.7, darkMode ? "#165238" : "#5ac456");
      g.addColorStop(0.92, darkMode ? "#786245" : "#eed8a1");
      g.addColorStop(1, darkMode ? "#635037" : "#e3c582");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      // Soft meadow texture speckles
      for (let i = 0; i < 360; i++) {
        let ang = i * 2.399;
        let rad = Math.sqrt(i / 360) * 205;
        ctx.fillStyle = i % 2 === 0 ? "rgba(255,255,210,0.09)" : "rgba(15,80,35,0.08)";
        ctx.beginPath();
        ctx.arc(w / 2 + Math.cos(ang) * rad, h / 2 + Math.sin(ang) * rad, 3 + (i % 5), 0, Math.PI * 2);
        ctx.fill();
      }
      // Winding village dirt footpaths connecting the eco-cottages and wind turbine
      ctx.strokeStyle = darkMode ? "#8b7355" : "#e9d4a2";
      ctx.lineWidth = 18;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(w * 0.28, h * 0.68);
      ctx.quadraticCurveTo(w * 0.44, h * 0.52, w * 0.5, h * 0.5);
      ctx.quadraticCurveTo(w * 0.64, h * 0.42, w * 0.74, h * 0.58);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(w * 0.5, h * 0.5);
      ctx.quadraticCurveTo(w * 0.45, h * 0.34, w * 0.36, h * 0.28);
      ctx.stroke();
    });

    // Solar panel roof texture
    let solarTex = makeTex(128, 128, (ctx, w, h) => {
      ctx.fillStyle = "#1d4ed8";
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = "#93c5fd";
      ctx.lineWidth = 4;
      for (let x = 16; x < w; x += 32) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
      }
      for (let y = 16; y < h; y += 32) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
      }
    });

    let softShadowTex = makeTex(128, 128, (ctx, w, h) => {
      let g = ctx.createRadialGradient(w / 2, h / 2, 8, w / 2, h / 2, w * 0.48);
      g.addColorStop(0, "rgba(15,40,52,0.65)");
      g.addColorStop(0.55, "rgba(15,40,52,0.28)");
      g.addColorStop(1, "rgba(15,40,52,0.0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    });

    // Sculpted Multi-tiered White-and-Gold Tech Pedestal (LatheGeometry)
    let island = new Ey();
    let pedProfile = [
      new X(0.0, -0.58),
      new X(4.62, -0.58),
      new X(4.78, -0.49),
      new X(4.78, -0.3),
      new X(4.56, -0.26),
      new X(4.56, -0.09),
      new X(4.38, 0.02),
      new X(4.06, 0.02),
      new X(4.0, -0.05),
      new X(0.0, -0.05)
    ];
    let pedBody = new E3(
      new xb(pedProfile, 64),
      new c8({ color: darkMode ? 0x162b38 : 0xfffdf8, shininess: 92, specular: 0xffffff })
    );
    pedBody.receiveShadow = !0;

    let pedGold = new E3(new wb(4.6, 0.074, 12, 72), new m3({ color: 0xfbbf24, transparent: !0, opacity: 0.92 }));
    pedGold.rotation.x = Math.PI / 2;
    pedGold.position.y = -0.27;

    let pedInnerGold = new E3(new wb(4.06, 0.044, 10, 72), new c8({ color: 0xf59e0b, emissive: 0x92400e, emissiveIntensity: 0.25, shininess: 120 }));
    pedInnerGold.rotation.x = Math.PI / 2;
    pedInnerGold.position.y = 0.01;

    let pedDropShadow = new E3(
      new Sb(11.2, 11.2),
      new m3({ map: softShadowTex, transparent: !0, opacity: darkMode ? 0.45 : 0.24, depthWrite: !1 })
    );
    pedDropShadow.rotation.x = -Math.PI / 2;
    pedDropShadow.position.y = -0.59;

    // Animated Crystalline Turquoise Ocean Shader with gentle wave sparkles & shoreline foam!
    let oceanUniforms = {
      uTime: { value: 0 },
      uDeep: { value: new Q(darkMode ? 0x065f73 : 0x1aa6be) },
      uShallow: { value: new Q(darkMode ? 0x0e8da4 : 0x5eead4) }
    };
    let oceanMat = new o8({
      uniforms: oceanUniforms,
      vertexShader: "varying vec2 vUv; varying vec3 vLocal; void main(){ vUv = uv; vLocal = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
      fragmentShader:
        "uniform float uTime; uniform vec3 uDeep; uniform vec3 uShallow; varying vec2 vUv; varying vec3 vLocal; void main(){ float r = length(vLocal.xz) / 4.02; float w1 = sin(r * 24.0 - uTime * 2.6 + atan(vLocal.z, vLocal.x) * 3.0); float w2 = cos(vLocal.x * 4.5 + uTime * 1.9) * sin(vLocal.z * 4.5 - uTime * 1.6); float wave = 0.5 + 0.5 * (w1 * 0.55 + w2 * 0.45); vec3 col = mix(uShallow, uDeep, smoothstep(0.68, 1.0, r)); col += vec3(0.16, 0.24, 0.24) * smoothstep(0.74, 0.96, wave); float foam = smoothstep(0.75, 0.81, r) * (1.0 - smoothstep(0.81, 0.86, r)) * (0.55 + 0.45 * sin(atan(vLocal.z, vLocal.x) * 14.0 + uTime * 2.2)); col = mix(col, vec3(0.95, 0.99, 1.0), clamp(foam * 0.85, 0.0, 0.85)); gl_FragColor = vec4(col, 1.0); }"
    });
    let ocean = new E3(new _b(4.02, 4.02, 0.09, 64), oceanMat);
    ocean.position.y = -0.04;

    // Sandy beach base + lush grass island terrain + rolling hills
    let sandShore = new E3(new _b(3.16, 3.38, 0.14, 48), new c8({ color: darkMode ? 0x8c7352 : 0xf1daa5, shininess: 26 }));
    sandShore.position.y = 0.04;
    sandShore.receiveShadow = !0;

    let landMain = new E3(new _b(2.96, 3.12, 0.22, 48), new c8({ map: islandTex, shininess: 32 }));
    landMain.position.y = 0.14;
    landMain.receiveShadow = !0;

    let hillMat1 = new c8({ color: darkMode ? 0x15803d : 0x4ade80, shininess: 36 });
    let hillMat2 = new c8({ color: darkMode ? 0x166534 : 0x22c55e, shininess: 34 });
    let hillSpecs = [
      [-0.62, 0.22, -0.48, 1.25, 0.48, 1.15, hillMat2],
      [0.85, 0.2, 0.35, 1.08, 0.42, 0.98, hillMat1],
      [0.08, 0.26, -0.08, 0.92, 0.56, 0.88, hillMat1]
    ];
    for (let i = 0; i < hillSpecs.length; i++) {
      let [hx, hy, hz, sx, sy, sz, hm] = hillSpecs[i];
      let h = new E3(new Cb(1.0, 20, 14), hm);
      h.scale.set(sx, sy, sz);
      h.position.set(hx, hy, hz);
      h.receiveShadow = !0;
      island.add(h);
    }

    // Coastal boulders for Pixar diorama realism
    let rockMat = new c8({ color: darkMode ? 0x64748b : 0x94a3b8, shininess: 22, flatShading: !0 });
    let rocks = [
      [-2.85, 0.1, 0.65, 0.26], [-2.6, 0.12, 0.95, 0.18],
      [2.82, 0.1, -0.58, 0.24], [2.52, 0.11, -0.88, 0.17],
      [0.42, 0.1, 2.86, 0.25], [-0.45, 0.1, -2.82, 0.26]
    ];
    for (let i = 0; i < rocks.length; i++) {
      let rk = new E3(new Cb(rocks[i][3], 8, 6), rockMat);
      rk.scale.set(1.25, 0.72, 1.05);
      rk.position.set(rocks[i][0], rocks[i][1], rocks[i][2]);
      rk.rotation.y = i * 1.1;
      rk.castShadow = !0;
      island.add(rk);
    }

    // Cute Clay Trees (mix of tiered pine trees & round leaf trees matching swarm-cover.webp)
    let barkMat = new c8({ color: 0x854d0e, shininess: 20 });
    let pineMat1 = new c8({ color: 0x16a34a, shininess: 35 });
    let pineMat2 = new c8({ color: 0x22c55e, shininess: 40 });
    let roundMat = new c8({ color: 0x4ade80, shininess: 42 });

    function addPineTree(tx, ty, tz, sc) {
      let tg = new Ey();
      let tr = new E3(new _b(0.055, 0.075, 0.26, 10), barkMat);
      tr.position.y = 0.13;
      let c1 = new E3(new vb(0.24, 0.34, 12), pineMat1);
      c1.position.y = 0.36;
      c1.castShadow = !0;
      let c2 = new E3(new vb(0.19, 0.28, 12), pineMat2);
      c2.position.y = 0.56;
      c2.castShadow = !0;
      let c3 = new E3(new vb(0.13, 0.22, 12), roundMat);
      c3.position.y = 0.73;
      tg.add(tr, c1, c2, c3);
      tg.position.set(tx, ty, tz);
      tg.scale.setScalar(sc);
      island.add(tg);
    }
    function addRoundTree(tx, ty, tz, sc) {
      let tg = new Ey();
      let tr = new E3(new _b(0.055, 0.08, 0.32, 10), barkMat);
      tr.position.y = 0.16;
      let f1 = new E3(new Cb(0.24, 14, 12), pineMat2);
      f1.position.y = 0.44;
      f1.castShadow = !0;
      let f2 = new E3(new Cb(0.17, 12, 10), roundMat);
      f2.position.set(0.12, 0.52, 0.08);
      tg.add(tr, f1, f2);
      tg.position.set(tx, ty, tz);
      tg.scale.setScalar(sc);
      island.add(tg);
    }
    addPineTree(-1.35, 0.34, -0.78, 0.95);
    addPineTree(-1.05, 0.46, -1.08, 0.82);
    addRoundTree(-0.22, 0.52, -1.32, 1.05);
    addPineTree(1.22, 0.36, -0.82, 0.88);
    addRoundTree(1.48, 0.36, 0.62, 0.94);
    addPineTree(0.45, 0.38, 1.28, 0.86);
    addRoundTree(-1.25, 0.32, 0.85, 0.9);
    addPineTree(-2.05, 0.26, -0.15, 0.78);

    // 3 Cute Miniature White Eco-Cottages with Blue Solar Panel Roofs!
    let cottageWhite = new c8({ color: 0xfffdf9, shininess: 78 });
    let roofWarm = new c8({ color: 0xf97316, shininess: 48 });
    let solarMat = new c8({ map: solarTex, shininess: 120, specular: 0xe0f2fe });
    let winGlow = new m3({ color: 0xfef08a });

    function addEcoCottage(cx, cy, cz, rotY, sc) {
      let cg = new Ey();
      let walls = new E3(new gb(0.42, 0.28, 0.34), cottageWhite);
      walls.position.y = 0.14;
      walls.castShadow = !0;
      let roof = new E3(new vb(0.32, 0.22, 4), roofWarm);
      roof.rotation.y = Math.PI / 4;
      roof.scale.set(1.06, 1, 0.88);
      roof.position.y = 0.39;
      roof.castShadow = !0;
      // Tilted solar panel mounted on roof face
      let panel = new E3(new gb(0.24, 0.025, 0.16), solarMat);
      panel.position.set(0, 0.41, 0.09);
      panel.rotation.x = 0.62;
      let door = new E3(new gb(0.09, 0.14, 0.02), barkMat);
      door.position.set(0, 0.08, 0.175);
      let wL = new E3(new gb(0.07, 0.07, 0.02), winGlow);
      wL.position.set(-0.12, 0.16, 0.175);
      let wR = new E3(new gb(0.07, 0.07, 0.02), winGlow);
      wR.position.set(0.12, 0.16, 0.175);
      cg.add(walls, roof, panel, door, wL, wR);
      cg.position.set(cx, cy, cz);
      cg.rotation.y = rotY;
      cg.scale.setScalar(sc);
      island.add(cg);
    }
    addEcoCottage(-0.88, 0.36, 0.48, 0.55, 1.0);
    addEcoCottage(0.95, 0.38, -0.22, -0.78, 0.92);
    addEcoCottage(0.18, 0.34, 0.96, 0.15, 0.86);

    // Sleek Aerodynamic Eco-Wind Turbine on hilltop!
    let turbineWhite = new c8({ color: 0xfdfefe, shininess: 115, specular: 0xffffff });
    let mast = new E3(new _b(0.048, 0.092, 1.72, 16), turbineWhite);
    mast.position.set(0.08, 1.24, -0.08);
    mast.castShadow = !0;
    let nacelle = new E3(new _b(0.08, 0.09, 0.24, 14), turbineWhite);
    nacelle.rotation.x = Math.PI / 2;
    nacelle.position.set(0.08, 2.08, -0.04);
    let hubCap = new E3(new Cb(0.095, 14, 12), new c8({ color: 0xfbbf24, emissive: 0xb45309, emissiveIntensity: 0.25, shininess: 140 }));
    hubCap.position.set(0.08, 2.08, 0.09);

    let rotorHub = new Ey();
    rotorHub.position.set(0.08, 2.08, 0.11);
    let bladeGeo = new _b(0.016, 0.055, 0.78, 8);
    let bladeMat = new c8({ color: 0xfffbeb, shininess: 120 });
    for (let b = 0; b < 3; b++) {
      let bg = new Ey();
      bg.rotation.z = (b / 3) * Math.PI * 2;
      let bm = new E3(bladeGeo, bladeMat);
      bm.scale.set(1.1, 1, 0.35);
      bm.position.y = 0.39;
      bm.castShadow = !0;
      bg.add(bm);
      rotorHub.add(bg);
    }

    island.add(pedBody, pedGold, pedInnerGold, pedDropShadow, ocean, sandShore, landMain, mast, nacelle, hubCap, rotorHub);
    scene.add(island);

    // 4 Sculpted Coastal Lighthouse Rescue Beacons with animated holographic signal cones!
    let SW = window.__KODERA_SWARM__;
    let beaconMeshes = [];
    for (let i = 0; i < SW.BEACONS.length; i++) {
      let bc = SW.BEACONS[i];
      let g = new Ey();
      let base = new E3(new _b(0.24, 0.3, 0.12, 18), new c8({ color: 0xe2e8f0, shininess: 80 }));
      base.position.y = 0.06;
      let lower = new E3(new _b(0.15, 0.2, 0.28, 16), new c8({ color: 0xffffff, shininess: 95 }));
      lower.position.y = 0.24;
      lower.castShadow = !0;
      let stripeMat = new c8({ color: 0xf59e0b, emissive: 0xb45309, emissiveIntensity: 0.3, shininess: 100 });
      let stripe = new E3(new _b(0.135, 0.155, 0.16, 16), stripeMat);
      stripe.position.y = 0.44;
      let lantern = new E3(new Cb(0.135, 14, 12), new m3({ color: 0xfde047 }));
      lantern.position.y = 0.62;
      let cap = new E3(new vb(0.16, 0.14, 14), stripeMat);
      cap.position.y = 0.76;
      let beamMat = new m3({ color: 0xfbbf24, transparent: !0, opacity: 0.26, depthWrite: !1, side: 2 });
      let beam = new E3(new _b(0.12, 0.34, 1.15, 20, 1, !0), beamMat);
      beam.position.y = 1.05;
      let ring = new E3(new wb(0.32, 0.024, 8, 28), new m3({ color: 0xfde047, transparent: !0, opacity: 0.85 }));
      ring.rotation.x = Math.PI / 2;
      ring.position.y = 0.14;
      g.add(base, lower, stripe, lantern, cap, beam, ring);
      g.position.set(bc.x, 0.24, bc.z);
      scene.add(g);
      beaconMeshes.push({ group: g, stripeMat: stripeMat, beamMat: beamMat, lantern: lantern, ring: ring });
    }

    // 2 Swirling Fresnel 3D Storm Hazard Vortex Domes + dark storm cloud caps
    let stormsRoot = new Ey();
    scene.add(stormsRoot);
    let stormUniformsList = [];
    let stormRings = [];
    let avoidRings = [];
    let avoidTickGeo = new gb(0.11, 0.032, 0.044);
    for (let s = 0; s < SW.STORMS.length; s++) {
      let st = SW.STORMS[s];
      let su = { uTime: { value: 0 } };
      stormUniformsList.push(su);
      let domeMat = new o8({
        transparent: !0,
        depthWrite: !1,
        side: 2,
        uniforms: su,
        vertexShader: "varying vec3 vN; varying vec3 vV; varying vec3 vPos; void main(){ vPos = position; vec4 mv = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }",
        fragmentShader:
          "uniform float uTime; varying vec3 vN; varying vec3 vV; varying vec3 vPos; void main(){ float fres = pow(1.0 - abs(dot(vN, vV)), 1.6); float swirl = 0.5 + 0.5 * sin(atan(vPos.z, vPos.x) * 6.0 + vPos.y * 5.0 - uTime * 4.5); vec3 col = mix(vec3(0.95, 0.24, 0.24), vec3(1.0, 0.65, 0.18), swirl * 0.65); float alpha = clamp(0.12 + fres * 0.55 + swirl * 0.14, 0.0, 0.72); gl_FragColor = vec4(col, alpha); }"
      });
      let dome = new E3(new Cb(st.r, 24, 18), domeMat);
      dome.position.set(st.x, st.y, st.z);

      let sRing1 = new E3(new wb(st.r * 1.04, 0.042, 10, 36), new m3({ color: 0xf97316, transparent: !0, opacity: 0.9 }));
      sRing1.rotation.x = Math.PI / 2;
      sRing1.position.set(st.x, st.y - 0.1, st.z);
      let sRing2 = new E3(new wb(st.r * 0.78, 0.032, 8, 32), new m3({ color: 0xfef08a, transparent: !0, opacity: 0.72 }));
      sRing2.rotation.x = Math.PI / 2;
      sRing2.position.set(st.x, st.y + st.r * 0.52, st.z);

      // Dynamic avoidance distance halo ring (shown only when storm sensor is active)
      let avoidGroup = new Ey();
      avoidGroup.position.set(st.x, st.y + 0.08, st.z);
      let avoidMat = new m3({ color: 0x0284c7, transparent: !0, opacity: 0.88 });
      let avoidTorus = new E3(new wb(1.0, 0.026, 8, 56), avoidMat);
      avoidTorus.rotation.x = Math.PI / 2;
      avoidGroup.add(avoidTorus);
      for (let tk = 0; tk < 16; tk++) {
        let ang = (tk / 16) * Math.PI * 2;
        let tick = new E3(avoidTickGeo, avoidMat);
        tick.position.set(Math.cos(ang), 0.01, Math.sin(ang));
        tick.rotation.y = -ang;
        avoidGroup.add(tick);
      }
      avoidGroup.visible = !1;

      // Cute storm cloud cap atop the vortex
      let cloudMat = new c8({ color: 0x475569, emissive: 0x7f1d1d, emissiveIntensity: 0.24, shininess: 30 });
      let c1 = new E3(new Cb(st.r * 0.34, 12, 10), cloudMat);
      c1.position.set(st.x - 0.14, st.y + st.r * 0.92, st.z);
      let c2 = new E3(new Cb(st.r * 0.28, 12, 10), cloudMat);
      c2.position.set(st.x + 0.18, st.y + st.r * 0.88, st.z + 0.08);

      stormsRoot.add(dome, sRing1, sRing2, avoidGroup, c1, c2);
      stormRings.push(sRing1, sRing2);
      avoidRings.push({ group: avoidGroup, mat: avoidMat, baseR: st.r });
    }

    // Translucent Golden Flight Flow Halo hovering gracefully above the island (matching swarm-cover.webp)
    let flightTrail1 = new E3(new wb(2.25, 0.022, 8, 64), new m3({ color: 0xfde047, transparent: !0, opacity: 0.42 }));
    flightTrail1.rotation.x = Math.PI / 2 + 0.12;
    flightTrail1.position.y = 1.92;
    let flightTrail2 = new E3(new wb(1.85, 0.018, 8, 56), new m3({ color: 0x67e8f9, transparent: !0, opacity: 0.34 }));
    flightTrail2.rotation.x = Math.PI / 2 - 0.1;
    flightTrail2.position.y = 2.15;
    scene.add(flightTrail1, flightTrail2);

    // Pool of 14 Adorable 3D Quadcopter Koda Rescue Drones (matching swarm-cover.webp — NO flat fried-egg discs!)
    let MAX_DRONES = 14;
    let drones = [];
    let droneWhiteMat = new c8({ color: 0xfdfefe, shininess: 125, specular: 0xffffff });
    let droneGoldMat = new c8({ color: 0xfbbf24, emissive: 0x92400e, emissiveIntensity: 0.26, shininess: 145, specular: 0xfffbeb });
    let droneVisorMat = new c8({ color: 0x0f172a, shininess: 150, specular: 0x94a3b8 });
    let droneEyeMat = new m3({ color: 0x38f8ff });
    let rotorRingMat = new m3({ color: 0x38f8ff, transparent: !0, opacity: 0.88 });
    let rotorDiscMat = new m3({ color: 0xa5f3fc, transparent: !0, opacity: 0.34, side: 2, depthWrite: !1 });

    let hullGeo = new Cb(0.185, 18, 14);
    let visorGeo = new Cb(0.13, 14, 10);
    let eyeGeo = new Cb(0.025, 8, 6);
    let armGeo = new _b(0.024, 0.028, 0.24, 8);
    let rotorRingGeo = new wb(0.125, 0.018, 8, 20);
    let rotorDiscGeo = new _b(0.11, 0.11, 0.012, 16);
    let hubGeo = new _b(0.028, 0.032, 0.05, 8);
    let skidGeo = new _b(0.016, 0.016, 0.24, 6);

    function buildQuadDrone() {
      let dg = new Ey();

      // Glossy rounded white pod chassis
      let body = new E3(hullGeo, droneWhiteMat);
      body.scale.set(1.12, 0.86, 1.2);
      body.castShadow = !0;

      // Sculpted golden top crest cap
      let crest = new E3(hullGeo, droneGoldMat);
      crest.scale.set(0.76, 0.32, 0.82);
      crest.position.y = 0.125;

      // Dark glossy front visor (+Z is forward!)
      let visor = new E3(visorGeo, droneVisorMat);
      visor.scale.set(1.18, 0.78, 0.52);
      visor.position.set(0, -0.01, 0.175);

      // Cute glowing cyan eyes + tiny smile arc
      let eL = new E3(eyeGeo, droneEyeMat);
      eL.position.set(-0.055, 0.01, 0.238);
      let eR = new E3(eyeGeo, droneEyeMat);
      eR.position.set(0.055, 0.01, 0.238);
      let sm = new E3(new wb(0.032, 0.009, 6, 12, Math.PI), droneEyeMat);
      sm.rotation.z = Math.PI;
      sm.position.set(0, -0.028, 0.236);

      // Twin subtle golden landing skids underneath
      for (let sx of [-0.095, 0.095]) {
        let sk = new E3(skidGeo, droneGoldMat);
        sk.rotation.x = Math.PI / 2;
        sk.position.set(sx, -0.155, 0);
        dg.add(sk);
      }

      // 4 Outrigger Quadcopter Arms + Glowing Spinning Aqua Rotor Rings!
      let rotors = [];
      let corners = [
        [-1, 1],
        [1, 1],
        [-1, -1],
        [1, -1]
      ];
      for (let c = 0; c < corners.length; c++) {
        let [cx, cz] = corners[c];
        let arm = new E3(armGeo, droneWhiteMat);
        arm.position.set(cx * 0.16, 0.04, cz * 0.16);
        arm.rotation.z = -cx * Math.PI / 2;
        arm.rotation.y = Math.atan2(cx, cz) + Math.PI / 2;

        let rx = cx * 0.245;
        let rz = cz * 0.245;
        let hub = new E3(hubGeo, droneGoldMat);
        hub.position.set(rx, 0.065, rz);

        let rGroup = new Ey();
        rGroup.position.set(rx, 0.095, rz);
        let ring = new E3(rotorRingGeo, rotorRingMat);
        ring.rotation.x = Math.PI / 2;
        let disc = new E3(rotorDiscGeo, rotorDiscMat);
        rGroup.add(ring, disc);
        dg.add(arm, hub, rGroup);
        rotors.push(rGroup);
      }

      dg.add(body, crest, visor, eL, eR, sm);
      return { group: dg, rotors: rotors };
    }

    for (let d = 0; d < MAX_DRONES; d++) {
      let built = buildQuadDrone();
      scene.add(built.group);

      let ang = (d / MAX_DRONES) * Math.PI * 2;
      let r0 = 1.45 + (d % 3) * 0.55;
      drones.push({
        group: built.group,
        rotors: built.rotors,
        pos: new Z(Math.cos(ang) * r0, 1.72 + (d % 3) * 0.34, Math.sin(ang) * r0),
        vel: new Z(-Math.sin(ang) * 0.045, 0, Math.cos(ang) * 0.045),
        prevYaw: ang
      });
    }

    // Floating warm golden studio sparkles
    let spPos = new Float32Array(60 * 3);
    for (let i = 0; i < 60; i++) {
      let ang = i * 0.85;
      let rad = 3.2 + (i % 7) * 0.42;
      spPos[i * 3] = Math.cos(ang) * rad;
      spPos[i * 3 + 1] = 0.75 + ((i * 23) % 100) * 0.036;
      spPos[i * 3 + 2] = Math.sin(ang) * rad;
    }
    let spGeo = new n3();
    spGeo.setAttribute("position", new _4(spPos, 3));
    let sparkles = new lb(spGeo, new ib({ color: 0xfde047, size: 0.11, transparent: !0, opacity: 0.76 }));
    scene.add(sparkles);
    let lastEco6;

    let orbitYaw = 0.52;
    let orbitPitch = 0.45;
    let orbitDist = compact ? 10.8 : 9.8;
    let drag = null;
    let dom = renderer.domElement;
    // Phase 12: shared zoom / keyboard orbit / reset helpers
    const baseYaw = orbitYaw, basePitch = orbitPitch, baseDist = orbitDist;
    const camApi = {
      zoom: k => { orbitDist = Math.max(baseDist * 0.6, Math.min(baseDist * 1.5, orbitDist * k)); },
      nudge: (dy, dp) => { orbitYaw += dy; orbitPitch = Math.max(0.16, Math.min(1.36, orbitPitch + dp)); },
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
      orbitPitch = Math.max(0.16, Math.min(1.36, drag.pitch + (ev.clientY - drag.y) * 0.007));
    };
    dom.onpointerup = () => { drag = null; };

    let ancFleet = new Z(0, 2.85, 0);
    let ancIsland = new Z(0, 0.35, 2.75);
    let ancBeacons = SW.BEACONS.map(bc => new Z(bc.x, 1.38, bc.z));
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

      if(lastEco6!==perf6.economy){
        lastEco6=perf6.economy;
        sparkles.visible=!lastEco6;
        for(const d of drones)for(const part of d.group.children){
          if(part.geometry===skidGeo||part.geometry===hubGeo||part.geometry===armGeo)part.visible=!lastEco6;
          if(d.rotors.includes(part))part.children[1].visible=!lastEco6;
        }
      }
      oceanUniforms.uTime.value = elapsed;
      rotorHub.rotation.z = -elapsed * 2.4;
      sparkles.rotation.y = elapsed * 0.045;
      flightTrail1.rotation.z = elapsed * 0.4;
      flightTrail2.rotation.z = -elapsed * 0.55;

      stormsRoot.visible = !!st.showStorms;
      for (let su = 0; su < stormUniformsList.length; su++) stormUniformsList[su].uTime.value = elapsed;
      for (let sr = 0; sr < stormRings.length; sr++) stormRings[sr].rotation.z = elapsed * (sr % 2 === 0 ? 1.8 : -2.4);
      for (let ar = 0; ar < avoidRings.length; ar++) {
        let ring = avoidRings[ar];
        let showRing = !!(st.showStorms && st.avoidStorms);
        ring.group.visible = showRing;
        if (showRing) {
          let safeR = ring.baseR + (st.avoidRadius || 0.75) * 0.45;
          ring.group.scale.set(safeR, 1, safeR);
          ring.group.rotation.y = elapsed * 0.32 * (ar % 2 === 0 ? 1 : -1);
          ring.mat.color.setHex((st.avoidRadius || 0) >= 1.25 ? 0x0d9488 : 0x0284c7);
        }
      }

      // Update Coastal Lighthouse Beacons (Urgent Amber -> Radiant Emerald when rescued!)
      let mask = st.rescuedMask || [0, 0, 0, 0];
      for (let bi = 0; bi < beaconMeshes.length; bi++) {
        let ok = !!mask[bi];
        let bm = beaconMeshes[bi];
        bm.stripeMat.color.setHex(ok ? 0x10b981 : 0xf59e0b);
        bm.stripeMat.emissive.setHex(ok ? 0x059669 : 0xb45309);
        bm.beamMat.color.setHex(ok ? 0x34d399 : 0xfbbf24);
        bm.lantern.material.color.setHex(ok ? 0x6ee7b7 : 0xfde047);
        bm.ring.material.color.setHex(ok ? 0x34d399 : 0xfde047);
        let sPulse = 1 + Math.sin(elapsed * 3.8 + bi) * 0.14;
        bm.ring.scale.set(sPulse, sPulse, 1);
      }

      // Real-time 3D Boids Flocking Physics!
      let activeN = Math.max(1, Math.min(MAX_DRONES, st.droneCount || 10));
      let wSep = (st.separation / 100) * 0.016;
      let wAli = (st.alignment / 100) * 0.055;
      let wCoh = (st.cohesion / 100) * 0.0045;
      let centerSum = new Z();

      for (let i = 0; i < MAX_DRONES; i++) {
        let d = drones[i];
        d.group.visible = i < activeN;
        if (i >= activeN) continue;

        if(!perf6.delta&&d.group.userData.positioned){
          centerSum.add(d.pos);
          continue;
        }
        d.group.userData.positioned=true;
        let sepF = new Z();
        let aliF = new Z();
        let cohF = new Z();
        let nCnt = 0;

        for (let j = 0; j < activeN; j++) {
          if (i === j) continue;
          let other = drones[j];
          let dx = d.pos.x - other.pos.x;
          let dy = d.pos.y - other.pos.y;
          let dz = d.pos.z - other.pos.z;
          let dist = Math.sqrt(dx * dx + dy * dy + dz * dz) + 0.001;
          if (dist < 1.9) {
            if (dist < 0.92) {
              sepF.x += (dx / dist) * (0.92 - dist);
              sepF.y += (dy / dist) * (0.92 - dist);
              sepF.z += (dz / dist) * (0.92 - dist);
            }
            aliF.add(other.vel);
            cohF.add(other.pos);
            nCnt++;
          }
        }

        if (nCnt > 0) {
          aliF.multiplyScalar(1 / nCnt).sub(d.vel);
          cohF.multiplyScalar(1 / nCnt).sub(d.pos);
        }

        let swirlX = -d.pos.z * 0.0022;
        let swirlZ = d.pos.x * 0.0022;
        d.vel.x += sepF.x * wSep + aliF.x * wAli + cohF.x * wCoh + swirlX;
        d.vel.y += sepF.y * wSep + aliF.y * wAli + (1.92 - d.pos.y) * 0.003;
        d.vel.z += sepF.z * wSep + aliF.z * wAli + cohF.z * wCoh + swirlZ;

        if (st.showStorms && st.avoidStorms) {
          for (let si = 0; si < SW.STORMS.length; si++) {
            let stm = SW.STORMS[si];
            let sx = d.pos.x - stm.x;
            let sz = d.pos.z - stm.z;
            let sd = Math.hypot(sx, sz) + 0.001;
            let safeR = stm.r + (st.avoidRadius || 1.2) * 0.45;
            if (sd < safeR) {
              d.vel.x += (sx / sd) * 0.014;
              d.vel.z += (sz / sd) * 0.014;
            }
          }
        }

        let rHoriz = Math.hypot(d.pos.x, d.pos.z);
        if (rHoriz > 2.65) {
          d.vel.x -= (d.pos.x / rHoriz) * 0.008;
          d.vel.z -= (d.pos.z / rHoriz) * 0.008;
        }

        let spd = d.vel.length();
        if (spd > 0.068) d.vel.multiplyScalar(0.068 / spd);
        else if (spd < 0.028) d.vel.multiplyScalar(0.028 / (spd + 0.001));

        d.pos.addScaledVector(d.vel, Math.min(3, perf6.delta * .06));
        d.pos.y = Math.max(1.25, Math.min(2.75, d.pos.y));
        d.group.position.copy(d.pos);
        d.group.position.y += Math.sin(elapsed * 4.5 + i) * 0.032;

        let yaw = Math.atan2(d.vel.x, d.vel.z);
        let dYaw = Math.atan2(Math.sin(yaw - d.prevYaw), Math.cos(yaw - d.prevYaw));
        d.prevYaw = yaw;
        d.group.rotation.y = yaw;
        d.group.rotation.x = 0.14; // Forward cruise pitch
        d.group.rotation.z = Math.max(-0.35, Math.min(0.35, -dYaw * 6.0)); // Smooth turn banking!

        for (let ri = 0; ri < d.rotors.length; ri++) {
          d.rotors[ri].rotation.y = elapsed * (ri % 2 === 0 ? 14 : -14);
        }
        centerSum.add(d.pos);
      }

      if (activeN > 0) {
        ancFleet.set(centerSum.x / activeN, centerSum.y / activeN + 0.72, centerSum.z / activeN);
      }

      let dist = st.camMode === 1 ? (compact ? 7.6 : 6.8) * (orbitDist / baseDist) : orbitDist;
      let pitch = st.camMode === 2 ? 1.28 : st.camMode === 1 ? 0.32 : orbitPitch;
      let lookY = st.camMode === 2 ? 0.8 : 1.28;
      let horiz = dist * Math.cos(pitch);
      camera.position.lerp(new Z(Math.sin(orbitYaw) * horiz, lookY + dist * Math.sin(pitch), Math.cos(orbitYaw) * horiz), 0.12);
      camera.lookAt(0, lookY, 0);

      renderer.render(scene, camera);

      if (!compact && w > 0 && h > 0) {
        let on = !!st.showLabels;
        placeLbl(lblFleetRef.current, ancFleet, on && !st.showBeaconLabels, w, h);
        placeLbl(lblIslandRef.current, ancIsland, on && !st.showBeaconLabels, w, h);
        for (let bi = 0; bi < ancBeacons.length; bi++) {
          placeLbl(lblBeaconRefs.current[bi], ancBeacons[bi], on && !!st.showBeaconLabels, w, h);
        }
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
  }, [compact, U.settings.dark, k6quality(), webglFailed]);

  if (webglFailed || k6Flat()) return W.jsx(K6Map,{kind:"swarm",droneCount,showStorms,avoidStorms,rescuedMask,rescueRan,separation,alignment,cohesion,avoidRadius,badgeText,storyText});

  let SWb = window.__KODERA_SWARM__;

  return W.jsxs("div", {
    className: "nnStageWrap",
    children: [
      W.jsxs("div", {
        className: "rl3DStage nn3DStage swarm3DStage" + (compact ? " compact" : "") + (expanded ? " expanded" : ""),
        children: [
          W.jsx("div", { ref: mountRef, className: "rl3DMount", role: "img", "aria-label": G("3B Eko-Ada Kurtarma Drone Sürüsü|3D Eco-Island Rescue Drone Swarm") }),
          !compact &&
            W.jsxs("div", {
              className: "nn3DLabelsLayer",
              "aria-hidden": "true",
              children: [
                W.jsxs("span", { ref: lblFleetRef, className: "nn3DTag", children: [W.jsx("b", { children: G("Koda Sürüsü|Koda Swarm") }), " · ", droneCount, " drone"] }),
                W.jsxs("span", { ref: lblIslandRef, className: "nn3DTag tagOut", children: [W.jsx("b", { children: G("3B Eko-Ada|3D Eco-Island") }), " · 4 ", G("hedef|beacons")] }),
                showBeaconLabels && SWb && SWb.BEACONS.map((bc, bi) => {
                  let ok = !!rescuedMask[bi];
                  let sym = ok ? "✓" : rescueRan ? "✕" : "○";
                  return W.jsxs("span", {
                    ref: el => { lblBeaconRefs.current[bi] = el; },
                    className: "nn3DTag swarmBeaconTag" + (ok ? " isReached" : rescueRan ? " isMissed" : ""),
                    children: [W.jsx("b", { children: (bi + 1) + " · " + G(bc.name) }), " ", sym]
                  }, bc.id);
                })
              ]
            }),
          W.jsxs("div", {
            className: "rl3DOverlayTop",
            children: [
              W.jsxs("span", { className: "rl3DPill swarm3DPill", children: [W.jsx("i", {}), G("3B WebGL|3D WebGL"), badgeText ? " · " + badgeText : ""] }),
              !compact &&
                W.jsxs("div", {
                  className: "nnTopRightCtrls",
                  children: [
                    W.jsx(K12CamTools, { apiRef: camApiRef, onResetExtra: () => setCamMode(0) }),
                    W.jsxs("div", {
                      className: "rl3DCamGroup swarm3DCamGroup",
                      role: "group",
                      "aria-label": G("3B Kamera açısı|3D Camera angle"),
                      children: [
                        ["3B Ada|3D Island", "Yakın|Close", "Üstten|Top"].map((lbl, idx) =>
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
              children: W.jsx("small", { children: G("Sürükle: 3B Eko-Adayı ve drone sürüsünü döndür|Drag: orbit 3D Eco-Island & swarm") })
            })
        ]
      }),
      !compact &&
        storyText &&
        W.jsxs("div", { className: "nnStoryBar", children: [W.jsx(li, { className: "acSvg" }), W.jsx("span", { children: G(storyText) })] })
    ]
  });
}
