/*
 * Kodera AI Lab — Real-Time Three.js 3D WebGL Floating Eco-Island & Boids Drone Swarm (Lab 12)
 *
 * Renders:
 *   - Glowing circular white-and-gold pedestal holding a lush 3D turquoise-ocean & green-hills Eco-Island
 *   - Spinning white wind turbine, 4 glowing rescue distress beacons (amber -> emerald when rescued!)
 *   - Translucent pulsing red 3D Storm Domes (when storm mode active)
 *   - Up to 14 animated 3D Koda Rescue Drones with spinning cyan rotor rings flying real 3D Boids flocking!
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
  compact = !1,
  expanded = !1,
  onToggleExpand = null,
  badgeText = "",
  storyText = ""
}) {
  let mountRef = x.useRef(null);
  let lblFleetRef = x.useRef(null);
  let lblIslandRef = x.useRef(null);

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
    camMode: camMode,
    showLabels: showLabels
  };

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
    let bgHex = darkMode ? 0x091620 : 0xfff4d9;
    scene.background = new Q(bgHex);
    scene.fog = new s2(bgHex, 20, 48);

    let camera = new vx(compact ? 42 : 40, 1.45, 0.1, 100);

    let hemi = new ox(darkMode ? 0xfde68a : 0xfffcf0, darkMode ? 0x122634 : 0xa3c9c7, darkMode ? 1.15 : 1.48);
    let keyLight = new Cx(0xfff9e6, darkMode ? 1.6 : 1.9);
    keyLight.position.set(8, 14, 9);
    keyLight.castShadow = !0;
    let rimLight = new Cx(0x34d399, darkMode ? 1.0 : 0.65);
    rimLight.position.set(-8, 7, -6);
    scene.add(hemi, keyLight, keyLight.target, rimLight);

    // Sunny gold & sky-aqua studio sky dome
    let skyGeo = new Cb(40, 24, 16);
    let skyMat = new o8({
      side: 1,
      depthWrite: !1,
      uniforms: {
        topCol: { value: new Q(darkMode ? 0x05101c : 0x7acde6) },
        midCol: { value: new Q(darkMode ? 0x102938 : 0xd5f2eb) },
        botCol: { value: new Q(darkMode ? 0x091a24 : 0xfff4d6) }
      },
      vertexShader: "varying vec3 vPos; void main(){ vPos = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
      fragmentShader:
        "uniform vec3 topCol; uniform vec3 midCol; uniform vec3 botCol; varying vec3 vPos; void main(){ float h = normalize(vPos).y; vec3 col = h > 0.0 ? mix(midCol, topCol, pow(h, 0.65)) : mix(midCol, botCol, clamp(-h * 2.5, 0.0, 1.0)); gl_FragColor = vec4(col, 1.0); }"
    });
    scene.add(new E3(skyGeo, skyMat));

    // Glowing White-and-Gold Tech Pedestal + Floating 3D Future Eco-Island!
    let island = new Ey();
    let pedBase = new E3(new _b(4.35, 4.6, 0.36, 56), new c8({ color: darkMode ? 0x162b38 : 0xfffdf6, shininess: 76 }));
    pedBase.position.y = -0.3;
    let pedGold = new E3(new wb(4.48, 0.075, 10, 64), new m3({ color: 0xfbbf24, transparent: !0, opacity: 0.9 }));
    pedGold.rotation.x = Math.PI / 2;
    pedGold.position.y = -0.28;
    let ocean = new E3(new _b(3.95, 4.05, 0.16, 56), new c8({ color: 0x22d3ee, emissive: 0x0284c7, emissiveIntensity: 0.2, shininess: 110 }));
    ocean.position.y = -0.08;
    let landMain = new E3(new _b(3.05, 3.35, 0.28, 40), new c8({ color: 0x34d399, shininess: 42 }));
    landMain.position.y = 0.08;
    let hill1 = new E3(new Cb(1.15, 18, 12), new c8({ color: 0x10b981, shininess: 36 }));
    hill1.scale.set(1.2, 0.52, 1.1);
    hill1.position.set(-0.7, 0.25, -0.5);
    let hill2 = new E3(new Cb(0.95, 18, 12), new c8({ color: 0x22c55e, shininess: 36 }));
    hill2.scale.set(1.1, 0.48, 1.0);
    hill2.position.set(0.95, 0.24, 0.45);

    // Cute spinning Eco-Wind Turbine in center!
    let mast = new E3(new _b(0.06, 0.09, 1.55, 12), new c8({ color: 0xf8fafc, shininess: 90 }));
    mast.position.set(0, 0.95, 0);
    let rotorHub = new Ey();
    rotorHub.position.set(0, 1.68, 0.12);
    let bladeGeo = new gb(0.09, 0.72, 0.03);
    let bladeMat = new c8({ color: 0xfef3c7, shininess: 100 });
    for (let b = 0; b < 3; b++) {
      let bg = new Ey();
      bg.rotation.z = (b / 3) * Math.PI * 2;
      let bm = new E3(bladeGeo, bladeMat);
      bm.position.y = 0.36;
      bg.add(bm);
      rotorHub.add(bg);
    }
    island.add(pedBase, pedGold, ocean, landMain, hill1, hill2, mast, rotorHub);
    scene.add(island);

    // 4 Glowing Rescue Beacons around the Eco-Island
    let SW = window.__KODERA_SWARM__;
    let beaconMeshes = [];
    for (let i = 0; i < SW.BEACONS.length; i++) {
      let bc = SW.BEACONS[i];
      let g = new Ey();
      let pad = new E3(new _b(0.32, 0.36, 0.12, 16), new c8({ color: 0xf59e0b, emissive: 0xb45309, shininess: 90 }));
      let beam = new E3(new _b(0.14, 0.26, 1.1, 16, 1, !0), new m3({ color: 0xfbbf24, transparent: !0, opacity: 0.34, depthWrite: !1, side: 2 }));
      beam.position.y = 0.58;
      let orb = new E3(new Cb(0.15, 12, 10), new m3({ color: 0xfde047 }));
      orb.position.y = 0.75;
      g.add(pad, beam, orb);
      g.position.set(bc.x, 0.26, bc.z);
      scene.add(g);
      beaconMeshes.push({ group: g, pad: pad, beam: beam, orb: orb });
    }

    // 2 Red Translucent 3D Storm Hazard Domes
    let stormsRoot = new Ey();
    scene.add(stormsRoot);
    let stormRings = [];
    for (let s = 0; s < SW.STORMS.length; s++) {
      let st = SW.STORMS[s];
      let dome = new E3(new Cb(st.r, 18, 14), new m3({ color: 0xef4444, transparent: !0, opacity: 0.28, depthWrite: !1, side: 2 }));
      dome.position.set(st.x, st.y, st.z);
      let sRing = new E3(new wb(st.r * 1.05, 0.045, 8, 32), new m3({ color: 0xf97316, transparent: !0, opacity: 0.85 }));
      sRing.rotation.x = Math.PI / 2;
      sRing.position.set(st.x, st.y, st.z);
      stormsRoot.add(dome, sRing);
      stormRings.push(sRing);
    }

    // Pool of 14 Adorable 3D Koda Rescue Drones with glowing cyan rotor rings!
    let MAX_DRONES = 14;
    let drones = [];
    let bodyGeo = new Cb(0.18, 16, 12);
    let rotorGeo = new wb(0.27, 0.03, 8, 22);
    let capGeo = new _b(0.11, 0.14, 0.08, 12);
    let droneWhiteMat = new c8({ color: 0xf8fafc, shininess: 115 });
    let droneGoldMat = new c8({ color: 0xfbbf24, emissive: 0xb45309, shininess: 120 });
    let rotorMat = new m3({ color: 0x38f8ff, transparent: !0, opacity: 0.88 });

    for (let d = 0; d < MAX_DRONES; d++) {
      let dg = new Ey();
      let b = new E3(bodyGeo, droneWhiteMat);
      b.scale.set(1.1, 0.78, 1.25);
      let cap = new E3(capGeo, droneGoldMat);
      cap.position.y = 0.14;
      let rot = new E3(rotorGeo, rotorMat);
      rot.rotation.x = Math.PI / 2;
      rot.position.y = 0.08;
      dg.add(b, cap, rot);
      scene.add(dg);

      let ang = (d / MAX_DRONES) * Math.PI * 2;
      let r0 = 1.4 + (d % 3) * 0.55;
      drones.push({
        group: dg,
        pos: new Z(Math.cos(ang) * r0, 1.65 + (d % 3) * 0.35, Math.sin(ang) * r0),
        vel: new Z(-Math.sin(ang) * 0.045, 0, Math.cos(ang) * 0.045)
      });
    }

    // Sparkles
    let spPos = new Float32Array(54 * 3);
    for (let i = 0; i < 54; i++) {
      let ang = i * 0.85;
      let rad = 3.2 + (i % 7) * 0.42;
      spPos[i * 3] = Math.cos(ang) * rad;
      spPos[i * 3 + 1] = 0.7 + ((i * 23) % 100) * 0.036;
      spPos[i * 3 + 2] = Math.sin(ang) * rad;
    }
    let spGeo = new n3();
    spGeo.setAttribute("position", new _4(spPos, 3));
    let sparkles = new lb(spGeo, new ib({ color: 0xfde047, size: 0.115, transparent: !0, opacity: 0.76 }));
    scene.add(sparkles);

    let orbitYaw = 0.52;
    let orbitPitch = 0.46;
    let orbitDist = compact ? 10.8 : 10.0;
    let drag = null;
    let dom = renderer.domElement;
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
    let ancIsland = new Z(0, 0.35, 2.65);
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

      rotorHub.rotation.z = -elapsed * 2.4;
      sparkles.rotation.y = elapsed * 0.05;
      stormsRoot.visible = !!st.showStorms;
      for (let sr = 0; sr < stormRings.length; sr++) stormRings[sr].rotation.z = elapsed * 2.1;

      // Color rescue beacons (Gold -> Radiant Emerald when rescued!)
      let mask = st.rescuedMask || [0, 0, 0, 0];
      for (let bi = 0; bi < beaconMeshes.length; bi++) {
        let ok = !!mask[bi];
        let bm = beaconMeshes[bi];
        bm.pad.material.color.setHex(ok ? 0x10b981 : 0xf59e0b);
        bm.beam.material.color.setHex(ok ? 0x34d399 : 0xfbbf24);
        bm.orb.material.color.setHex(ok ? 0x6ee7b7 : 0xfde047);
        bm.orb.position.y = 0.72 + Math.sin(elapsed * 3.5 + bi) * 0.1;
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
            if (dist < 0.85) {
              sepF.x += (dx / dist) * (0.85 - dist);
              sepF.y += (dy / dist) * (0.85 - dist);
              sepF.z += (dz / dist) * (0.85 - dist);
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

        // Gentle orbital breeze around the island + keep inside safe island dome
        let swirlX = -d.pos.z * 0.0022;
        let swirlZ = d.pos.x * 0.0022;
        d.vel.x += sepF.x * wSep + aliF.x * wAli + cohF.x * wCoh + swirlX;
        d.vel.y += sepF.y * wSep + aliF.y * wAli + (1.85 - d.pos.y) * 0.003;
        d.vel.z += sepF.z * wSep + aliF.z * wAli + cohF.z * wCoh + swirlZ;

        // Avoid 3D Storm Domes when sensor enabled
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

        // Soft island boundary tether
        let rHoriz = Math.hypot(d.pos.x, d.pos.z);
        if (rHoriz > 2.65) {
          d.vel.x -= (d.pos.x / rHoriz) * 0.008;
          d.vel.z -= (d.pos.z / rHoriz) * 0.008;
        }

        // Speed clamp
        let spd = d.vel.length();
        if (spd > 0.068) d.vel.multiplyScalar(0.068 / spd);
        else if (spd < 0.028) d.vel.multiplyScalar(0.028 / (spd + 0.001));

        d.pos.add(d.vel);
        d.pos.y = Math.max(1.15, Math.min(2.7, d.pos.y));
        d.group.position.copy(d.pos);
        d.group.rotation.y = Math.atan2(d.vel.x, d.vel.z);
        centerSum.add(d.pos);
      }

      if (activeN > 0) {
        ancFleet.set(centerSum.x / activeN, centerSum.y / activeN + 0.65, centerSum.z / activeN);
      }

      let dist = st.camMode === 1 ? (compact ? 7.8 : 7.0) : orbitDist;
      let pitch = st.camMode === 2 ? 1.28 : st.camMode === 1 ? 0.32 : orbitPitch;
      let lookY = st.camMode === 2 ? 0.8 : 1.25;
      let horiz = dist * Math.cos(pitch);
      camera.position.lerp(new Z(Math.sin(orbitYaw) * horiz, lookY + dist * Math.sin(pitch), Math.cos(orbitYaw) * horiz), 0.12);
      camera.lookAt(0, lookY, 0);

      renderer.render(scene, camera);

      if (!compact && w > 0 && h > 0) {
        let on = !!st.showLabels;
        placeLbl(lblFleetRef.current, ancFleet, on, w, h);
        placeLbl(lblIslandRef.current, ancIsland, on, w, h);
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

  return W.jsxs("div", {
    className: "nnStageWrap",
    children: [
      W.jsxs("div", {
        className: "rl3DStage nn3DStage swarm3DStage" + (compact ? " compact" : "") + (expanded ? " expanded" : ""),
        children: [
          W.jsx("div", { ref: mountRef, className: "rl3DMount", role: "application", "aria-label": G("3B Eko-Ada Kurtarma Drone Sürüsü|3D Eco-Island Rescue Drone Swarm") }),
          !compact &&
            W.jsxs("div", {
              className: "nn3DLabelsLayer",
              "aria-hidden": "true",
              children: [
                W.jsxs("span", { ref: lblFleetRef, className: "nn3DTag", children: [W.jsx("b", { children: G("Koda Sürüsü|Koda Swarm") }), " · ", droneCount, " drone"] }),
                W.jsxs("span", { ref: lblIslandRef, className: "nn3DTag tagOut", children: [W.jsx("b", { children: G("3B Eko-Ada|3D Eco-Island") }), " · 4 ", G("hedef|beacons")] })
              ]
            }),
          W.jsxs("div", {
            className: "rl3DOverlayTop",
            children: [
              W.jsxs("span", { className: "rl3DPill swarm3DPill", children: [W.jsx("i", {}), "3B WebGL", badgeText ? " · " + badgeText : ""] }),
              !compact &&
                W.jsxs("div", {
                  className: "nnTopRightCtrls",
                  children: [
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
