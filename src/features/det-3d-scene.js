/*
 * Kodera AI Lab — Real-Time Three.js 3D WebGL Forensic Studio Diorama (Lab 10: Gerçek mi, Yapay mı?)
 *
 * Pixar/Blender-inspired interactive 3D forensic scenes matching det-cover.webp:
 *   - "shadow_fake" / "shadow_real" / "shadow_ambiguous": Sunlit Park diorama with cobblestone path,
 *     multi-lobe clay tree, park bench, flowers, high-detail Koda robot, feathered shadows,
 *     floating 3D golden Magnifying Glass & animated holographic scan cone!
 *   - "mirror_fake" / "mirror_real" / "mirror_ambiguous": Gallery floor with standing beveled mirror,
 *     display plinths, glowing faceted orb, sculpted golden star & real vs mismatched reflection!
 *   - "watermark": Illustrated CanvasTexture photo card inside a 3D laser C2PA forensic scanner arch!
 *   - "bot": 3D holographic social hub with orbiting rings, satellite beacons & live traffic pulses!
 */

function detSceneDescription(p) {
  let sk = p.sceneKind || "shadow_fake";
  let on = !!p.scannerOn;
  if (sk === "shadow_fake") {
    return on
      ? G("Sarı ışık yönü çizgileri güneşten ağaç ve robota sağa doğru iniyor; mavi gölge çizgileri ağaçta sağa, robotta sola uzanıyor.|Amber light-direction lines run from the sun toward the tree and robot to the right; blue shadow lines extend right for the tree and left for the robot.")
      : G("Güneş sol üstte görülüyor. Ağacın gölgesi sağa, robotun gölgesi sola uzanıyor.|The sun appears at top-left. The tree shadow extends right while the robot shadow extends left.");
  }
  if (sk === "shadow_real") {
    return on
      ? G("Sarı ışık yönü çizgileri güneşten sağa doğru iniyor; mavi gölge çizgileri hem ağaçta hem robotta sağa uzanıyor.|Amber light-direction lines run from the sun to the right; blue shadow lines extend right for both the tree and the robot.")
      : G("Güneş sol üstte görülüyor. Hem ağacın hem robotun gölgesi sağa uzanıyor.|The sun appears at top-left. Both the tree shadow and the robot shadow extend right.");
  }
  if (sk === "shadow_ambiguous") {
    return on
      ? G("Bulutlu gökyüzünden dağınık ışık iniyor; tek yönlü ışık çizgisi yok, ağaç ve robotun altında yalnızca yumuşak ve yönsüz gölge görülüyor.|Diffuse light comes from the overcast sky; there is no single light-direction line, and only soft directionless shading sits beneath the tree and robot.")
      : G("Gökyüzü bulutlarla kaplı, tek bir güneş görünmüyor. Ağacın ve robotun altında yalnızca yumuşak ve kısa gölge var.|The sky is overcast with no single visible sun. Only soft, short shading appears beneath the tree and robot.");
  }
  if (sk === "mirror_fake") {
    return on
      ? G("Eşleştirme kılavuzu ön sahnedeki mavi küreyi aynadaki mercan kırmızı yansımaya, altın yıldızı ise aynadaki altın yıldıza bağlıyor.|The matching guide connects the front cyan sphere to the coral-red reflection and the gold star to the gold star reflection.")
      : G("Aynanın önünde mavi küre ve altın yıldız var. Tam boy aynada yıldız altın, küre ise mercan kırmızı görünüyor.|In front of the mirror are a cyan sphere and a gold star. In the full mirror, the star looks gold while the sphere looks coral red.");
  }
  if (sk === "mirror_real") {
    return on
      ? G("Eşleştirme kılavuzu ön sahnedeki mavi küreyi mavi yansımaya, altın yıldızı altın yıldıza bağlıyor.|The matching guide connects the front cyan sphere to the cyan reflection and the gold star to the gold reflection.")
      : G("Aynanın önünde mavi küre ve altın yıldız var. Aynada küre mavi, yıldız altın görünüyor.|In front of the mirror are a cyan sphere and a gold star. In the mirror, the sphere looks cyan and the star looks gold.");
  }
  if (sk === "mirror_ambiguous") {
    return on
      ? G("Eşleştirme kılavuzu sağdaki altın yıldızı aynadaki soluk yıldıza bağlıyor; soldaki mavi kürenin doğrultusu dar ayna çerçevesinin dışından geçiyor.|The matching guide connects the gold star to its faint reflection; the line from the front cyan sphere passes outside the narrow mirror frame.")
      : G("Ön solda mavi küre, sağda altın yıldız var. Ayna dar ve buğulu; yalnızca sağdaki altın yıldızın soluk yansıması seçiliyor, sol taraf ayna çerçevesi dışında kalıyor.|A cyan sphere sits at front-left and a gold star on the right. The mirror is narrow and frosted; only a faint reflection of the star appears while the left side stays outside the frame.");
  }
  if (sk === "watermark") {
    if (!on) {
      return G("Fotoğraf kartı tarama kemerinin altında bekliyor; C2PA geçmiş kaydı ve dijital filigran henüz incelenmedi.|The photo card waits under the inspection arch; its C2PA history record and digital watermark have not been inspected yet.");
    }
    if (p.watermarkPattern === "clean") {
      return G("Örnek kayıtta uyumlu kamera için C2PA geçmiş kaydı görülüyor; yapay üretim filigranı saptanmadı.|The sample record shows a C2PA camera history record; no AI watermark was detected.");
    }
    if (p.watermarkPattern === "grid") {
      return G("Örnek kayıtta yapay üretim bildiren C2PA geçmiş kaydı ve piksellere gömülü görünmez filigran görülüyor.|The sample record shows an AI-declared C2PA history record and an invisible pixel watermark.");
    }
    return G("Örnek kayıtta C2PA / EXIF geçmiş kaydı bulunamadı ve görünmez filigran saptanmadı.|No C2PA / EXIF history record was found and no invisible watermark was detected.");
  }
  if (sk === "bot") {
    let hrs = Array.isArray(p.hourly) ? p.hourly : null;
    let hasRest = hrs ? hrs.some(v => v === 0) : !p.isBotAccount;
    let rate = p.postsPerHour != null ? p.postsPerHour : p.isBotAccount ? 78 : 1.2;
    let night = p.nightActivity != null ? p.nightActivity : p.isBotAccount ? 96 : 8;
    let rep = p.copyPasteRate != null ? p.copyPasteRate : p.isBotAccount ? 95 : 12;
    return G(
      "Saatlik ortalama " + rate + " paylaşım, gece paylaşım payı %" + night + ", mesaj tekrarı %" + rep + (hasRest ? "; gün içinde 0 paylaşımlı dinlenme aralığı görülüyor." : "; 24 saat boyunca tüm saat bloklarında paylaşım sürüyor.") +
      "|Average " + rate + " posts/hour, night share " + night + "%, message repetition " + rep + "%" + (hasRest ? "; zero-post rest intervals appear across the 24-hour cycle." : "; posting continues across every hour block for 24 hours.")
    );
  }
  return G("Adli inceleme sahnesi.|Forensic inspection scene.");
}

function det3DStage({
  sceneKind = "shadow_fake",
  scannerOn = !1,
  watermarkPattern = "clean",
  isBotAccount = !1,
  hourly = null,
  postsPerHour = null,
  nightActivity = null,
  copyPasteRate = null,
  accountName = "",
  clueFound = !1,
  revealDetail = !1,
  sameScale = !1,
  compact = !1,
  expanded = !1,
  onToggleExpand = null,
  badgeText = "",
  storyText = ""
}) {
  let mountRef = x.useRef(null);
  let camApiRef = x.useRef(null);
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
    hourly: hourly,
    postsPerHour: postsPerHour,
    nightActivity: nightActivity,
    copyPasteRate: copyPasteRate,
    clueFound: clueFound,
    revealDetail: revealDetail,
    camMode: camMode,
    showLabels: showLabels
  });
  stateRef.current = {
    sceneKind: sceneKind,
    scannerOn: scannerOn,
    watermarkPattern: watermarkPattern,
    isBotAccount: isBotAccount,
    hourly: hourly,
    postsPerHour: postsPerHour,
    nightActivity: nightActivity,
    copyPasteRate: copyPasteRate,
    clueFound: clueFound,
    revealDetail: revealDetail,
    camMode: camMode,
    showLabels: showLabels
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
    let bgHex = darkMode ? 0x1a0b12 : 0xfbeae4;
    scene.background = new Q(bgHex);
    scene.fog = new s2(bgHex, 22, 52);

    let camera = new vx(compact ? 41 : 38, 1.45, 0.1, 110);

    // Rich 3-point studio lighting
    let hemi = new ox(darkMode ? 0xfecdd3 : 0xfffaf6, darkMode ? 0x2d1320 : 0xdcb9b0, darkMode ? 1.15 : 1.38);
    let keyLight = new Cx(0xfff6e8, darkMode ? 1.55 : 1.72);
    keyLight.position.set(7.5, 13.5, 8.5);
    keyLight.castShadow = !0;
    keyLight.shadow.mapSize.set(1024, 1024);
    Object.assign(keyLight.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6, near: 2, far: 30 });
    keyLight.shadow.camera.updateProjectionMatrix();
    let rimLight = new Cx(0x38bdf8, darkMode ? 1.05 : 0.62);
    rimLight.position.set(-8.5, 6.5, -6.5);
    let fillLight = new Cx(0xfda4af, darkMode ? 0.45 : 0.34);
    fillLight.position.set(4, 4, -8);
    scene.add(hemi, keyLight, keyLight.target, rimLight, fillLight);

    // Warm rose-cream studio cyclorama sky dome matching det-cover.webp
    let skyGeo = new Cb(44, 28, 18);
    let skyMat = new o8({
      side: 1,
      depthWrite: !1,
      uniforms: {
        topCol: { value: new Q(darkMode ? 0x13070e : 0xe9b6aa) },
        midCol: { value: new Q(darkMode ? 0x2b111e : 0xf7dad1) },
        botCol: { value: new Q(darkMode ? 0x1a0b12 : 0xfff3ee) }
      },
      vertexShader: "varying vec3 vPos; void main(){ vPos = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
      fragmentShader:
        "uniform vec3 topCol; uniform vec3 midCol; uniform vec3 botCol; varying vec3 vPos; void main(){ float h = normalize(vPos).y; vec3 col = h > 0.0 ? mix(midCol, topCol, pow(h, 0.6)) : mix(midCol, botCol, clamp(-h * 2.4, 0.0, 1.0)); gl_FragColor = vec4(col, 1.0); }"
    });
    scene.add(new E3(skyGeo, skyMat));

    // Procedural CanvasTextures for tactile Pixar/clay diorama look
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

    // 1) Meadow Park + Cobblestone Path floor texture
    let parkFloorTex = makeTex(512, 512, (ctx, w, h) => {
      let g = ctx.createRadialGradient(w * 0.48, h * 0.48, 20, w * 0.5, h * 0.5, w * 0.52);
      g.addColorStop(0, darkMode ? "#264e36" : "#a8db72");
      g.addColorStop(0.75, darkMode ? "#1b3b29" : "#89c556");
      g.addColorStop(1, darkMode ? "#132c1f" : "#6fa941");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      // Organic grass texture speckles
      for (let i = 0; i < 420; i++) {
        let rx = ((i * 73) % 500) + 6;
        let ry = ((i * 137) % 500) + 6;
        ctx.fillStyle = i % 2 === 0 ? "rgba(255,255,220,0.08)" : "rgba(20,60,25,0.09)";
        ctx.beginPath();
        ctx.arc(rx, ry, 2 + (i % 5), 0, Math.PI * 2);
        ctx.fill();
      }
      // Winding cobblestone path on the right curve (matching det-cover.webp)
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(w * 0.62, h * 0.96);
      ctx.bezierCurveTo(w * 0.58, h * 0.7, w * 0.86, h * 0.62, w * 0.72, h * 0.24);
      ctx.lineWidth = 64;
      ctx.lineCap = "round";
      ctx.strokeStyle = darkMode ? "#4c4743" : "#d9cec1";
      ctx.stroke();
      ctx.lineWidth = 54;
      ctx.strokeStyle = darkMode ? "#3b3633" : "#c7baab";
      ctx.stroke();
      // Cobblestones along the path
      for (let s = 0; s < 22; s++) {
        let t = s / 21;
        let mt = 1 - t;
        let px = mt * mt * mt * (w * 0.62) + 3 * mt * mt * t * (w * 0.58) + 3 * mt * t * t * (w * 0.86) + t * t * t * (w * 0.72);
        let py = mt * mt * mt * (h * 0.96) + 3 * mt * mt * t * (h * 0.7) + 3 * mt * t * t * (h * 0.62) + t * t * t * (h * 0.24);
        for (let k = -1; k <= 1; k++) {
          ctx.fillStyle = (s + k) % 2 === 0 ? (darkMode ? "#5d5752" : "#e3d9cc") : (darkMode ? "#504a46" : "#d1c5b6");
          ctx.beginPath();
          ctx.roundRect(px + k * 15 - 6, py - 5 + (k % 2) * 3, 12, 10, 3);
          ctx.fill();
        }
      }
      ctx.restore();
    });

    // 2) Gallery Marble Tile floor texture for mirror scenes
    let galleryFloorTex = makeTex(512, 512, (ctx, w, h) => {
      ctx.fillStyle = darkMode ? "#1c2238" : "#edf2fb";
      ctx.fillRect(0, 0, w, h);
      let sz = 64;
      for (let y = 0; y < h; y += sz) {
        for (let x = 0; x < w; x += sz) {
          if (((x + y) / sz) % 2 === 0) {
            ctx.fillStyle = darkMode ? "#252c48" : "#dce6f7";
            ctx.fillRect(x, y, sz, sz);
          }
        }
      }
      ctx.strokeStyle = darkMode ? "rgba(148,163,184,0.16)" : "rgba(100,116,139,0.14)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(w / 2, h / 2, w * 0.42, 0, Math.PI * 2);
      ctx.stroke();
    });

    // 3) Cyber Forensic Radar floor texture for watermark & bot scenes
    let cyberFloorTex = makeTex(512, 512, (ctx, w, h) => {
      let g = ctx.createRadialGradient(w / 2, h / 2, 15, w / 2, h / 2, w * 0.5);
      g.addColorStop(0, darkMode ? "#1a243d" : "#e4f0fb");
      g.addColorStop(1, darkMode ? "#111629" : "#cdddf4");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = darkMode ? "rgba(56,189,248,0.22)" : "rgba(14,165,233,0.2)";
      ctx.lineWidth = 2;
      for (let r = 56; r <= 224; r += 56) {
        ctx.beginPath();
        ctx.arc(w / 2, h / 2, r, 0, Math.PI * 2);
        ctx.stroke();
      }
      for (let a = 0; a < 8; a++) {
        let ang = (a / 8) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(w / 2, h / 2);
        ctx.lineTo(w / 2 + Math.cos(ang) * 235, h / 2 + Math.sin(ang) * 235);
        ctx.stroke();
      }
    });

    // 4) Soft feathered shadow texture (no harsh flat circles!)
    let softShadowTex = makeTex(128, 128, (ctx, w, h) => {
      let g = ctx.createRadialGradient(w / 2, h / 2, 8, w / 2, h / 2, w * 0.48);
      g.addColorStop(0, "rgba(15,23,42,0.78)");
      g.addColorStop(0.55, "rgba(15,23,42,0.45)");
      g.addColorStop(1, "rgba(15,23,42,0.0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    });

    // 5) Illustrated photo card textures for Watermark/C2PA lab
    function makePhotoTex(pattern) {
      return makeTex(512, 340, (ctx, w, h) => {
        if (pattern === "clean") {
          // Sunny schoolyard scene
          let sky = ctx.createLinearGradient(0, 0, 0, h * 0.65);
          sky.addColorStop(0, "#38bdf8");
          sky.addColorStop(1, "#bae6fd");
          ctx.fillStyle = sky;
          ctx.fillRect(0, 0, w, h);
          ctx.fillStyle = "#fde047";
          ctx.beginPath(); ctx.arc(92, 74, 34, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = "#ffffff";
          ctx.beginPath(); ctx.arc(230, 72, 24, 0, Math.PI * 2); ctx.arc(258, 66, 28, 0, Math.PI * 2); ctx.arc(286, 74, 22, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = "#4ade80";
          ctx.beginPath(); ctx.ellipse(w * 0.35, h * 0.92, 260, 120, 0, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = "#22c55e";
          ctx.beginPath(); ctx.ellipse(w * 0.78, h * 0.95, 220, 110, 0, 0, Math.PI * 2); ctx.fill();
          // Cute school building
          ctx.fillStyle = "#fef3c7"; ctx.fillRect(195, 130, 145, 95);
          ctx.fillStyle = "#f97316";
          ctx.beginPath(); ctx.moveTo(182, 132); ctx.lineTo(268, 86); ctx.lineTo(354, 132); ctx.closePath(); ctx.fill();
          ctx.fillStyle = "#0ea5e9";
          for (let wx = 212; wx <= 304; wx += 32) ctx.fillRect(wx, 152, 20, 22);
          ctx.fillStyle = "#92400e"; ctx.fillRect(256, 188, 24, 37);
        } else if (pattern === "grid") {
          // Futuristic neon sci-fi poster
          let sky = ctx.createLinearGradient(0, 0, 0, h);
          sky.addColorStop(0, "#1e1b4b");
          sky.addColorStop(0.65, "#6d28d9");
          sky.addColorStop(1, "#ec4899");
          ctx.fillStyle = sky;
          ctx.fillRect(0, 0, w, h);
          // Ringed neon planet
          ctx.fillStyle = "#38bdf8";
          ctx.beginPath(); ctx.arc(340, 118, 48, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = "#fde047"; ctx.lineWidth = 8;
          ctx.beginPath(); ctx.ellipse(340, 120, 86, 20, -0.24, 0, Math.PI * 2); ctx.stroke();
          // Futuristic skyline
          ctx.fillStyle = "#0f172a";
          let heights = [90, 145, 110, 175, 125, 155, 85, 130, 95];
          for (let i = 0; i < heights.length; i++) {
            ctx.fillRect(36 + i * 50, h - heights[i], 38, heights[i]);
            ctx.fillStyle = "#38f8ff";
            for (let wy = h - heights[i] + 12; wy < h - 14; wy += 18) {
              ctx.fillRect(44 + i * 50, wy, 8, 8);
              ctx.fillRect(58 + i * 50, wy, 8, 8);
            }
            ctx.fillStyle = "#0f172a";
          }
        } else if (pattern === "missing") {
          // Dramatic coastal storm photo (no C2PA record)
          let sky = ctx.createLinearGradient(0, 0, 0, h);
          sky.addColorStop(0, "#1e293b");
          sky.addColorStop(0.6, "#475569");
          sky.addColorStop(1, "#0f172a");
          ctx.fillStyle = sky;
          ctx.fillRect(0, 0, w, h);
          ctx.fillStyle = "#334155";
          for (let i = 0; i < 6; i++) {
            ctx.beginPath(); ctx.arc(70 + i * 78, 72 + (i % 2) * 16, 46, 0, Math.PI * 2); ctx.fill();
          }
          // Lightning bolt
          ctx.strokeStyle = "#fef08a"; ctx.lineWidth = 6;
          ctx.beginPath(); ctx.moveTo(295, 86); ctx.lineTo(268, 154); ctx.lineTo(298, 158); ctx.lineTo(258, 232); ctx.stroke();
          // Stormy sea waves
          ctx.fillStyle = "#0284c7"; ctx.fillRect(0, 236, w, h - 236);
          ctx.strokeStyle = "#bae6fd"; ctx.lineWidth = 4;
          for (let wv = 0; wv < 4; wv++) {
            ctx.beginPath(); ctx.arc(90 + wv * 115, 266 + (wv % 2) * 16, 36, Math.PI, 0); ctx.stroke();
          }
        } else {
          // Tampered/broken sunset scene with obvious edit seam
          let g = ctx.createLinearGradient(0, 0, 0, h);
          g.addColorStop(0, "#fb7185");
          g.addColorStop(0.55, "#fdba74");
          g.addColorStop(1, "#334155");
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, w, h);
          ctx.fillStyle = "#fef08a";
          ctx.beginPath(); ctx.arc(150, 145, 42, 0, Math.PI * 2); ctx.fill();
          // Clipped mountain silhouette
          ctx.fillStyle = "#1e293b";
          ctx.beginPath(); ctx.moveTo(0, h); ctx.lineTo(130, 170); ctx.lineTo(255, 240); ctx.lineTo(395, 145); ctx.lineTo(w, h); ctx.closePath(); ctx.fill();
          // Glitch/splice seam strip
          ctx.fillStyle = "rgba(244,63,94,0.35)";
          ctx.fillRect(252, 0, 12, h);
          ctx.strokeStyle = "#f43f5e"; ctx.lineWidth = 3; ctx.setLineDash([8, 6]);
          ctx.beginPath(); ctx.moveTo(258, 0); ctx.lineTo(258, h); ctx.stroke();
        }
      });
    }
    let photoTexMap = {
      clean: makePhotoTex("clean"),
      grid: makePhotoTex("grid"),
      missing: makePhotoTex("missing"),
      broken: makePhotoTex("broken")
    };

    // Sculpted circular multi-tiered porcelain-and-coral diorama pedestal (LatheGeometry)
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
      new c8({ color: darkMode ? 0x2d1723 : 0xfffbf9, shininess: 88, specular: 0xffffff })
    );
    pedBody.receiveShadow = !0;

    let pedGlowRing = new E3(
      new wb(4.39, 0.072, 12, 72),
      new m3({ color: 0xfb7185, transparent: !0, opacity: 0.92 })
    );
    pedGlowRing.rotation.x = Math.PI / 2;
    pedGlowRing.position.y = -0.23;

    let pedInnerTrim = new E3(
      new wb(3.86, 0.045, 10, 72),
      new c8({ color: 0xf43f5e, emissive: 0xbe123c, emissiveIntensity: 0.25, shininess: 110 })
    );
    pedInnerTrim.rotation.x = Math.PI / 2;
    pedInnerTrim.position.y = 0.03;

    let pedFloorMat = new c8({ map: parkFloorTex, shininess: 28, specular: 0x334155 });
    let pedFloor = new E3(new _b(3.82, 3.82, 0.08, 64), pedFloorMat);
    pedFloor.position.y = 0.0;
    pedFloor.receiveShadow = !0;

    // Soft studio drop shadow underneath pedestal
    let pedDropShadow = new E3(
      new Sb(10.6, 10.6),
      new m3({ map: softShadowTex, transparent: !0, opacity: darkMode ? 0.45 : 0.24, depthWrite: !1 })
    );
    pedDropShadow.rotation.x = -Math.PI / 2;
    pedDropShadow.position.y = -0.53;

    pedestal.add(pedBody, pedGlowRing, pedInnerTrim, pedFloor, pedDropShadow);
    scene.add(pedestal);

    // Floating warm studio dust motes
    let spPos = new Float32Array(48 * 3);
    for (let i = 0; i < 48; i++) {
      let ang = i * 0.92;
      let rad = 3.1 + (i % 6) * 0.42;
      spPos[i * 3] = Math.cos(ang) * rad;
      spPos[i * 3 + 1] = 0.65 + ((i * 29) % 100) * 0.032;
      spPos[i * 3 + 2] = Math.sin(ang) * rad;
    }
    let spGeo = new n3();
    spGeo.setAttribute("position", new _4(spPos, 3));
    let sparkles = new lb(spGeo, new ib({ color: darkMode ? 0xfda4af : 0xfffbeb, size: 0.11, transparent: !0, opacity: 0.72 }));
    scene.add(sparkles);

    let propRoot = new Ey();
    let scanRoot = new Ey();
    scene.add(propRoot, scanRoot);

    let animatedRefs = {
      scanBeam: null,
      scanUniforms: null,
      magGlass: null,
      botPulses: [],
      alertRings: [],
      sun: null,
      card: null,
      koda: null,
      clouds: [],
      orbRings: []
    };
    let anc1 = new Z(-2.2, 3.0, 0);
    let anc2 = new Z(0.8, 1.2, 1.4);

    function clearG(g) {
      while (g.children.length) g.remove(g.children[0]);
    }

    // Helper: Cute high-detail Pixar-style Koda Robot
    function buildKodaRobot(accentHex) {
      let rob = new Ey();
      let whiteMat = new c8({ color: 0xfdfefe, shininess: 110, specular: 0xffffff });
      let darkMat = new c8({ color: 0x1e293b, shininess: 130, specular: 0x94a3b8 });
      let accentMat = new c8({ color: accentHex, emissive: accentHex, emissiveIntensity: 0.16, shininess: 95 });
      let eyeMat = new m3({ color: 0x38f8ff });

      // Twin cute tread/hover boots
      for (let side of [-0.17, 0.17]) {
        let foot = new E3(new _b(0.11, 0.12, 0.34, 14), darkMat);
        foot.rotation.x = Math.PI / 2;
        foot.position.set(side, 0.11, 0.02);
        foot.castShadow = !0;
        let hub = new E3(new _b(0.06, 0.06, 0.04, 12), accentMat);
        hub.rotation.z = Math.PI / 2;
        hub.position.set(side > 0 ? side + 0.11 : side - 0.11, 0.11, 0.02);
        rob.add(foot, hub);
      }

      // Rounded clay torso (LatheGeometry)
      let bodyPts = [
        new X(0.0, 0.16),
        new X(0.24, 0.18),
        new X(0.29, 0.34),
        new X(0.26, 0.54),
        new X(0.16, 0.61),
        new X(0.0, 0.61)
      ];
      let torso = new E3(new xb(bodyPts, 24), whiteMat);
      torso.castShadow = !0;
      let chest = new E3(new Cb(0.16, 16, 12), accentMat);
      chest.scale.set(1.15, 0.9, 0.45);
      chest.position.set(0, 0.39, 0.24);
      let neck = new E3(new _b(0.12, 0.14, 0.1, 16), darkMat);
      neck.position.y = 0.62;

      // Cute outstretched arms
      for (let side of [-1, 1]) {
        let arm = new E3(new _b(0.065, 0.055, 0.28, 12), whiteMat);
        arm.position.set(side * 0.34, 0.43, 0.04);
        arm.rotation.z = side * 0.55;
        arm.rotation.x = -0.25;
        arm.castShadow = !0;
        let hand = new E3(new Cb(0.072, 12, 10), accentMat);
        hand.position.set(side * 0.43, 0.34, 0.09);
        rob.add(arm, hand);
      }

      // Big adorable helmet head
      let head = new E3(new Cb(0.35, 24, 18), whiteMat);
      head.scale.set(1.06, 0.94, 0.98);
      head.position.y = 0.94;
      head.castShadow = !0;

      // Ear pods
      for (let side of [-1, 1]) {
        let ear = new E3(new _b(0.11, 0.11, 0.08, 16), accentMat);
        ear.rotation.z = Math.PI / 2;
        ear.position.set(side * 0.37, 0.94, 0);
        rob.add(ear);
      }

      // Curved glossy dark glass visor
      let visor = new E3(new Cb(0.28, 20, 14), darkMat);
      visor.scale.set(1.08, 0.72, 0.55);
      visor.position.set(0, 0.93, 0.22);

      // Glowing cyan eyes + happy smile dot
      let eyeL = new E3(new Cb(0.052, 12, 10), eyeMat);
      eyeL.scale.set(0.95, 1.18, 0.6);
      eyeL.position.set(-0.1, 0.95, 0.365);
      let eyeR = new E3(new Cb(0.052, 12, 10), eyeMat);
      eyeR.scale.set(0.95, 1.18, 0.6);
      eyeR.position.set(0.1, 0.95, 0.365);
      let smile = new E3(new wb(0.055, 0.014, 8, 16, Math.PI), eyeMat);
      smile.rotation.z = Math.PI;
      smile.position.set(0, 0.885, 0.362);

      // Crown antenna
      let antStem = new E3(new _b(0.018, 0.022, 0.16, 10), accentMat);
      antStem.position.set(0, 1.32, 0);
      let antBulb = new E3(new Cb(0.055, 12, 10), eyeMat);
      antBulb.position.set(0, 1.42, 0);

      rob.add(torso, chest, neck, head, visor, eyeL, eyeR, smile, antStem, antBulb);
      return rob;
    }

    // Helper: 3D Golden Magnifying Glass with glass lens & walnut handle (matching det-cover.webp)
    function buildMagnifyingGlass() {
      let mg = new Ey();
      let goldMat = new c8({ color: 0xfbbf24, emissive: 0x78350f, emissiveIntensity: 0.22, shininess: 145, specular: 0xfffbeb });
      let woodMat = new c8({ color: 0x9a5b2c, shininess: 55, specular: 0xfed7aa });
      let glassMat = new c8({ color: 0xbae6fd, emissive: 0x38bdf8, emissiveIntensity: 0.22, transparent: !0, opacity: 0.42, shininess: 160, specular: 0xffffff });

      let rim = new E3(new wb(0.68, 0.095, 16, 40), goldMat);
      rim.castShadow = !0;
      let innerRim = new E3(new wb(0.61, 0.032, 10, 36), new c8({ color: 0xfef3c7, shininess: 140 }));
      let lens = new E3(new _b(0.62, 0.62, 0.06, 32), glassMat);
      lens.rotation.x = Math.PI / 2;

      // Specular crescent reflection inside lens
      let glint = new E3(new wb(0.42, 0.025, 8, 18, Math.PI * 0.48), new m3({ color: 0xffffff, transparent: !0, opacity: 0.65 }));
      glint.position.z = 0.04;
      glint.rotation.z = 0.6;

      // Connector collar + Lathe handle
      let collar = new E3(new _b(0.09, 0.11, 0.22, 16), goldMat);
      collar.position.set(0.56, -0.56, 0);
      collar.rotation.z = Math.PI / 4;

      let handle = new E3(new _b(0.085, 0.115, 0.82, 16), woodMat);
      handle.position.set(0.92, -0.92, 0);
      handle.rotation.z = Math.PI / 4;
      handle.castShadow = !0;

      let pommel = new E3(new Cb(0.118, 14, 12), goldMat);
      pommel.position.set(1.22, -1.22, 0);

      mg.add(rim, innerRim, lens, glint, collar, handle, pommel);
      return mg;
    }

    // Helper: Animated holographic scan cone shader
    function buildHoloCone(topR, botR, height, hexCol) {
      let u = { uTime: { value: 0 }, uCol: { value: new Q(hexCol) } };
      let mat = new o8({
        transparent: !0,
        depthWrite: !1,
        side: 2,
        uniforms: u,
        vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
        fragmentShader:
          "uniform float uTime; uniform vec3 uCol; varying vec2 vUv; void main(){ float scan = 0.55 + 0.45 * sin(vUv.y * 28.0 - uTime * 6.5); float fade = smoothstep(0.0, 0.18, vUv.y) * smoothstep(1.0, 0.12, vUv.y); float alpha = (0.14 + 0.26 * scan) * fade; gl_FragColor = vec4(uCol, alpha); }"
      });
      let mesh = new E3(new _b(topR, botR, height, 32, 1, !0), mat);
      return { mesh: mesh, uniforms: u };
    }

    // Helper: Lush clay multi-lobe park tree
    function buildParkTree() {
      let tg = new Ey();
      let barkMat = new c8({ color: 0x8c5327, shininess: 22 });
      let trunkPts = [
        new X(0.32, 0.0),
        new X(0.22, 0.14),
        new X(0.15, 0.62),
        new X(0.17, 1.15),
        new X(0.11, 1.35)
      ];
      let trunk = new E3(new xb(trunkPts, 18), barkMat);
      trunk.castShadow = !0;
      trunk.receiveShadow = !0;
      tg.add(trunk);

      let leafMats = [
        new c8({ color: 0x22c55e, shininess: 38 }),
        new c8({ color: 0x4ade80, shininess: 42 }),
        new c8({ color: 0x16a34a, shininess: 32 }),
        new c8({ color: 0x86efac, shininess: 48 })
      ];
      let lobes = [
        [0, 1.56, 0, 0.62, 0],
        [-0.46, 1.38, 0.2, 0.44, 2],
        [0.48, 1.42, 0.14, 0.46, 1],
        [0.05, 1.4, -0.44, 0.45, 2],
        [-0.28, 1.88, -0.1, 0.42, 1],
        [0.26, 1.9, 0.15, 0.4, 3],
        [0, 2.18, 0, 0.36, 1]
      ];
      for (let i = 0; i < lobes.length; i++) {
        let [lx, ly, lz, r, mi] = lobes[i];
        let puff = new E3(new Cb(r, 18, 14), leafMats[mi]);
        puff.position.set(lx, ly, lz);
        puff.castShadow = !0;
        puff.receiveShadow = !0;
        tg.add(puff);
      }
      return tg;
    }

    // Helper: Miniature wooden park bench
    function buildParkBench() {
      let bg = new Ey();
      let woodMat = new c8({ color: 0xb47746, shininess: 35 });
      let ironMat = new c8({ color: 0x475569, shininess: 95 });
      for (let sx of [-0.46, 0.46]) {
        let legF = new E3(new _b(0.032, 0.032, 0.34, 8), ironMat);
        legF.position.set(sx, 0.17, 0.15);
        let legB = new E3(new _b(0.032, 0.032, 0.68, 8), ironMat);
        legB.position.set(sx, 0.34, -0.14);
        legB.rotation.x = -0.14;
        let arm = new E3(new gb(0.05, 0.04, 0.34), ironMat);
        arm.position.set(sx, 0.42, 0.02);
        bg.add(legF, legB, arm);
      }
      for (let sz of [-0.04, 0.11]) {
        let seat = new E3(new gb(1.12, 0.055, 0.12), woodMat);
        seat.position.set(0, 0.32, sz);
        seat.castShadow = !0;
        bg.add(seat);
      }
      for (let sy of [0.49, 0.63]) {
        let back = new E3(new gb(1.12, 0.1, 0.045), woodMat);
        back.position.set(0, sy, -0.15);
        back.rotation.x = -0.14;
        back.castShadow = !0;
        bg.add(back);
      }
      return bg;
    }

    // Helper: Cute clay bush with tiny flowers
    function buildFlowerBush(flowerHex) {
      let fg = new Ey();
      let gMat = new c8({ color: 0x22c55e, shininess: 36 });
      let gMat2 = new c8({ color: 0x4ade80, shininess: 40 });
      let fMat = new c8({ color: flowerHex, emissive: flowerHex, emissiveIntensity: 0.18, shininess: 80 });
      let center = new E3(new Cb(0.32, 14, 12), gMat);
      center.scale.set(1.2, 0.85, 1.1);
      center.position.y = 0.22;
      center.castShadow = !0;
      let side = new E3(new Cb(0.22, 12, 10), gMat2);
      side.position.set(0.22, 0.16, 0.12);
      fg.add(center, side);
      let pts = [[-0.14, 0.36, 0.22], [0.12, 0.42, 0.16], [0.26, 0.28, 0.22], [-0.22, 0.28, -0.05]];
      for (let i = 0; i < pts.length; i++) {
        let fl = new E3(new Cb(0.055, 10, 8), fMat);
        fl.position.set(pts[i][0], pts[i][1], pts[i][2]);
        fg.add(fl);
      }
      return fg;
    }

    function buildScene() {
      let st = stateRef.current;
      clearG(propRoot);
      clearG(scanRoot);
      animatedRefs = {
        scanBeam: null,
        scanUniforms: null,
        magGlass: null,
        botPulses: [],
        alertRings: [],
        sun: null,
        card: null,
        koda: null,
        clouds: [],
        orbRings: []
      };

      // Switch textured floor + accent glow ring by forensic scene type
      if (st.sceneKind.startsWith("shadow")) {
        pedFloorMat.map = parkFloorTex;
        pedFloorMat.color.setHex(0xffffff);
        pedGlowRing.material.color.setHex(0xfb7185);
      } else if (st.sceneKind.startsWith("mirror")) {
        pedFloorMat.map = galleryFloorTex;
        pedFloorMat.color.setHex(0xffffff);
        pedGlowRing.material.color.setHex(0x38bdf8);
      } else {
        pedFloorMat.map = cyberFloorTex;
        pedFloorMat.color.setHex(0xffffff);
        pedGlowRing.material.color.setHex(0x22d3ee);
      }
      pedFloorMat.needsUpdate = !0;

      if (st.sceneKind === "shadow_fake" || st.sceneKind === "shadow_real" || st.sceneKind === "shadow_ambiguous") {
        let isFake = st.sceneKind === "shadow_fake";
        let isAmb = st.sceneKind === "shadow_ambiguous";

        if (isAmb) {
          // Fluffy multi-puff overcast clouds floating overhead
          let cMat = new c8({ color: 0xe2e8f0, emissive: 0x94a3b8, emissiveIntensity: 0.22, shininess: 45 });
          let cSpecs = [
            [-0.95, 3.15, -0.45, 0.52],
            [-0.4, 3.3, -0.35, 0.62],
            [0.25, 3.22, -0.4, 0.56],
            [0.88, 3.08, -0.35, 0.46],
            [-0.08, 3.05, 0.05, 0.42]
          ];
          let cg = new Ey();
          for (let i = 0; i < cSpecs.length; i++) {
            let [cx, cy, cz, cr] = cSpecs[i];
            let p = new E3(new Cb(cr, 16, 12), cMat);
            p.scale.set(1.18, 0.78, 0.96);
            p.position.set(cx, cy, cz);
            cg.add(p);
          }
          propRoot.add(cg);
          animatedRefs.clouds.push(cg);
        } else {
          // Sculpted Golden Sun with rotating light rays + warm halos
          let sunG = new Ey();
          let sunCore = new E3(new Cb(0.46, 22, 16), new c8({ color: 0xfef08a, emissive: 0xf59e0b, emissiveIntensity: 0.72, shininess: 120 }));
          let sunHalo = new E3(new wb(0.68, 0.042, 10, 32), new m3({ color: 0xfde047, transparent: !0, opacity: 0.82 }));
          sunG.add(sunCore, sunHalo);
          let rayMat = new c8({ color: 0xfbbf24, emissive: 0xf59e0b, emissiveIntensity: 0.5, shininess: 100 });
          for (let r = 0; r < 8; r++) {
            let ang = (r / 8) * Math.PI * 2;
            let spike = new E3(new vb(0.085, 0.26, 8), rayMat);
            spike.position.set(Math.cos(ang) * 0.68, Math.sin(ang) * 0.68, 0);
            spike.rotation.z = ang - Math.PI / 2;
            sunG.add(spike);
          }
          sunG.position.set(-2.55, 3.25, -0.55);
          propRoot.add(sunG);
          animatedRefs.sun = sunG;
        }

        // Lush Park Tree (back-center) + feathered shadow
        let tree = buildParkTree();
        tree.position.set(-0.45, 0.04, -1.35);
        propRoot.add(tree);

        let treeShadow = new E3(
          new Sb(2.1, 1.35),
          new m3({ map: softShadowTex, transparent: !0, opacity: isAmb ? 0.34 : 0.68, depthWrite: !1 })
        );
        treeShadow.rotation.x = -Math.PI / 2;
        if (isAmb) {
          treeShadow.scale.set(0.82, 0.82, 1);
          treeShadow.position.set(-0.45, 0.06, -1.35);
        } else {
          treeShadow.rotation.z = -0.12;
          treeShadow.position.set(0.68, 0.06, -1.18);
        }
        propRoot.add(treeShadow);

        // Miniature Park Bench + Flower Bushes + Pebbles (matching det-cover.webp)
        let bench = buildParkBench();
        bench.position.set(1.18, 0.04, -0.58);
        bench.rotation.y = -0.55;
        propRoot.add(bench);

        let bush1 = buildFlowerBush(0xfda4af);
        bush1.position.set(-1.95, 0.04, 0.88);
        let bush2 = buildFlowerBush(0xfef08a);
        bush2.position.set(2.15, 0.04, 0.82);
        bush2.scale.setScalar(0.86);
        propRoot.add(bush1, bush2);

        // Decorative pebbles
        let pebMat = new c8({ color: 0x94a3b8, shininess: 28 });
        let pebs = [[-1.32, 0.08, 1.65, 0.14], [-1.14, 0.06, 1.82, 0.09], [1.7, 0.07, 1.55, 0.12]];
        for (let i = 0; i < pebs.length; i++) {
          let p = new E3(new Cb(pebs[i][3], 10, 8), pebMat);
          p.scale.set(1.3, 0.6, 1.0);
          p.position.set(pebs[i][0], pebs[i][1], pebs[i][2]);
          propRoot.add(p);
        }

        // Cute High-Detail Koda Detective Robot
        let koda = buildKodaRobot(0xf43f5e);
        koda.position.set(0.05, 0.04, 0.85);
        koda.rotation.y = 0.25;
        propRoot.add(koda);
        animatedRefs.koda = koda;

        // Feathered Robot Shadow: centered when overcast, RIGHT when real, LEFT when fake!
        let robShadowX = isAmb ? 0.05 : isFake ? -1.02 : 1.15;
        let robShadow = new E3(
          new Sb(isAmb ? 1.15 : 1.85, isAmb ? 1.15 : 0.92),
          new m3({ map: softShadowTex, transparent: !0, opacity: isAmb ? 0.36 : 0.78, depthWrite: !1 })
        );
        robShadow.rotation.x = -Math.PI / 2;
        robShadow.position.set(robShadowX, 0.068, 0.85);
        propRoot.add(robShadow);

        // Always display the signature floating 3D Golden Magnifying Glass hovering above the diorama!
        let mag = buildMagnifyingGlass();
        if (st.scannerOn || st.clueFound) {
          mag.position.set(robShadowX + 0.22, 2.02, 1.02);
          mag.rotation.set(0.92, -0.35, 0.18);
        } else {
          mag.position.set(1.75, 2.38, 0.45);
          mag.rotation.set(0.52, -0.58, 0.15);
        }
        propRoot.add(mag);
        animatedRefs.magGlass = mag;

        anc1.set(isAmb ? 0.1 : -2.5, 3.85, -0.45);
        anc2.set(robShadowX, 0.62, 0.85);

        if (st.scannerOn || st.clueFound) {
          if (!isAmb) {
            // Separate line 1: Light direction lines (amber, from sun to objects and expected ground direction)
            let rayMat = new v6({ color: 0xf59e0b, transparent: !0, opacity: 0.95 });
            let rGeo = new n3();
            rGeo.setAttribute("position", new _4(new Float32Array([
              -2.55, 3.25, -0.55, 0.88, 0.14, -1.16,
              -2.55, 3.25, -0.55, 1.32, 0.14, 0.85
            ]), 3));
            scanRoot.add(new rb(rGeo, rayMat));
            // Arrow cones along light direction
            let lightConeMat = new c8({ color: 0xf59e0b, emissive: 0xd97706, emissiveIntensity: 0.35 });
            for (let pt of [[0.88, 0.18, -1.16], [1.32, 0.18, 0.85]]) {
              let c = new E3(new vb(0.09, 0.24, 10), lightConeMat);
              c.position.set(pt[0], pt[1], pt[2]);
              c.rotation.z = -1.15;
              scanRoot.add(c);
            }
            // Separate line 2: Observed shadow lines (cool sky-blue along the ground from object base to actual shadow tip)
            let shLineMat = new v6({ color: 0x0ea5e9, transparent: !0, opacity: 0.98 });
            let shGeo = new n3();
            let robTipX = isFake ? -1.48 : 1.56;
            shGeo.setAttribute("position", new _4(new Float32Array([
              -0.45, 0.16, -1.35, 1.22, 0.16, -1.12,
              0.05, 0.16, 0.85, robTipX, 0.16, 0.85
            ]), 3));
            scanRoot.add(new rb(shGeo, shLineMat));
            // Raised ground vector rods & tips so shadow lines stand out distinctly from sun rays
            let shBarMat = new c8({ color: 0x0284c7, emissive: 0x0ea5e9, emissiveIntensity: 0.32 });
            let treeBar = new E3(new gb(1.68, 0.045, 0.055), shBarMat);
            treeBar.position.set(0.38, 0.15, -1.24);
            treeBar.rotation.y = -0.14;
            let robBar = new E3(new gb(1.52, 0.045, 0.055), shBarMat);
            robBar.position.set(isFake ? -0.71 : 0.81, 0.15, 0.85);
            let treeTip = new E3(new vb(0.095, 0.26, 10), shBarMat);
            treeTip.position.set(1.22, 0.15, -1.12);
            treeTip.rotation.z = -Math.PI / 2;
            let robTip = new E3(new vb(0.095, 0.26, 10), shBarMat);
            robTip.position.set(robTipX, 0.15, 0.85);
            robTip.rotation.z = isFake ? Math.PI / 2 : -Math.PI / 2;
            scanRoot.add(treeBar, robBar, treeTip, robTip);
            if (st.clueFound) {
              let ringCol = isFake ? 0xf43f5e : 0x10b981;
              let ring1 = new E3(new wb(0.86, 0.048, 12, 42), new m3({ color: ringCol, transparent: !0, opacity: 0.94 }));
              ring1.rotation.x = Math.PI / 2;
              ring1.position.set(robShadowX, 0.18, 0.85);
              let holo = buildHoloCone(0.46, 0.9, 1.55, isFake ? 0x38bdf8 : 0x34d399);
              holo.mesh.position.set(robShadowX, 0.92, 0.85);
              scanRoot.add(ring1, holo.mesh);
              animatedRefs.alertRings.push(ring1);
              animatedRefs.scanUniforms = holo.uniforms;
            }
          } else {
            // Overcast diffuse rays dropping softly from clouds — no single directional light line or fake alert
            let diffMat = new v6({ color: 0x94a3b8, transparent: !0, opacity: 0.7 });
            let dGeo = new n3();
            dGeo.setAttribute("position", new _4(new Float32Array([
              -0.85, 3.05, -0.4, -0.45, 1.5, -1.25,
              -0.1, 3.1, -0.25, 0.05, 1.35, 0.85,
              0.65, 3.05, -0.35, 0.15, 1.35, 0.85
            ]), 3));
            let softRing = new E3(new wb(0.76, 0.036, 10, 36), new m3({ color: 0x94a3b8, transparent: !0, opacity: 0.72 }));
            softRing.rotation.x = Math.PI / 2;
            softRing.position.set(0.05, 0.16, 0.85);
            scanRoot.add(new rb(dGeo, diffMat), softRing);
            animatedRefs.alertRings.push(softRing);
          }
        }
      } else if (st.sceneKind === "mirror_fake" || st.sceneKind === "mirror_real" || st.sceneKind === "mirror_ambiguous") {
        let isFake = st.sceneKind === "mirror_fake";
        let isAmb = st.sceneKind === "mirror_ambiguous";

        // Frosted or gleaming diagonal glass sheen texture for the standing mirror
        let glassTex = makeTex(256, 256, (ctx, w, h) => {
          let g = ctx.createLinearGradient(0, 0, w, h);
          if (isAmb) {
            g.addColorStop(0, "rgba(226,232,240,0.84)");
            g.addColorStop(0.5, "rgba(203,213,225,0.72)");
            g.addColorStop(1, "rgba(148,163,184,0.82)");
          } else {
            g.addColorStop(0, "rgba(186,230,253,0.42)");
            g.addColorStop(0.45, "rgba(255,255,255,0.58)");
            g.addColorStop(0.55, "rgba(125,211,252,0.28)");
            g.addColorStop(1, "rgba(224,242,254,0.48)");
          }
          ctx.fillStyle = g;
          ctx.fillRect(0, 0, w, h);
          // Diagonal reflective glare streaks
          ctx.fillStyle = isAmb ? "rgba(255,255,255,0.18)" : "rgba(255,255,255,0.44)";
          ctx.beginPath(); ctx.moveTo(w * 0.15, 0); ctx.lineTo(w * 0.34, 0); ctx.lineTo(0, h * 0.45); ctx.lineTo(0, h * 0.22); ctx.closePath(); ctx.fill();
          ctx.beginPath(); ctx.moveTo(w * 0.55, 0); ctx.lineTo(w * 0.64, 0); ctx.lineTo(0, h * 0.78); ctx.lineTo(0, h * 0.68); ctx.closePath(); ctx.fill();
        });

        let mW = isAmb ? 2.15 : 3.55;
        let mX = isAmb ? 0.55 : 0;
        let frameMat = new c8({ color: 0xf1f5f9, shininess: 120, specular: 0xffffff });
        let goldTrimMat = new c8({ color: 0xfbbf24, emissive: 0x78350f, emissiveIntensity: 0.2, shininess: 140 });
        let glassMat = new c8({ map: glassTex, transparent: !0, opacity: isAmb ? 0.82 : 0.46, shininess: isAmb ? 30 : 150, side: 2 });

        let glass = new E3(new gb(mW, 2.38, 0.06), glassMat);
        glass.position.set(mX, 1.32, 0);
        let topBar = new E3(new gb(mW + 0.24, 0.14, 0.16), frameMat);
        topBar.position.set(mX, 2.54, 0);
        let botBar = new E3(new gb(mW + 0.24, 0.14, 0.16), frameMat);
        botBar.position.set(mX, 0.12, 0);
        let leftBar = new E3(new gb(0.14, 2.54, 0.16), frameMat);
        leftBar.position.set(mX - mW / 2 - 0.05, 1.33, 0);
        let rightBar = new E3(new gb(0.14, 2.54, 0.16), frameMat);
        rightBar.position.set(mX + mW / 2 + 0.05, 1.33, 0);
        // Mirror easel feet
        for (let sx of [mX - mW / 2 - 0.05, mX + mW / 2 + 0.05]) {
          let foot = new E3(new gb(0.16, 0.08, 0.62), goldTrimMat);
          foot.position.set(sx, 0.06, 0);
          propRoot.add(foot);
        }
        propRoot.add(glass, topBar, botBar, leftBar, rightBar);

        // Helper: Sculpted museum plinth + glowing orb or star
        function buildOrbPedestal(xPos, zPos, hexCol, emHex, faded) {
          let g = new Ey();
          let plinth = new E3(new _b(0.42, 0.48, 0.24, 24), new c8({ color: 0xf8fafc, shininess: 90, transparent: faded, opacity: faded ? 0.55 : 1 }));
          plinth.position.y = 0.14;
          plinth.castShadow = !faded;
          let orb = new E3(new Cb(0.44, 24, 18), new c8({ color: hexCol, emissive: emHex, emissiveIntensity: 0.36, shininess: 140, specular: 0xffffff, transparent: faded, opacity: faded ? 0.55 : 1 }));
          orb.position.y = 0.72;
          orb.castShadow = !faded;
          let halo = new E3(new wb(0.58, 0.028, 10, 36), new m3({ color: hexCol, transparent: !0, opacity: faded ? 0.35 : 0.8 }));
          halo.position.y = 0.72;
          halo.rotation.x = 1.15;
          g.add(plinth, orb, halo);
          g.position.set(xPos, 0.04, zPos);
          animatedRefs.orbRings.push(halo);
          return g;
        }

        function buildStarPedestal(xPos, zPos, faded) {
          let g = new Ey();
          let plinth = new E3(new _b(0.36, 0.42, 0.24, 24), new c8({ color: 0xf8fafc, shininess: 90, transparent: faded, opacity: faded ? 0.55 : 1 }));
          plinth.position.y = 0.14;
          let starMat = new c8({ color: 0xfbbf24, emissive: 0xb45309, emissiveIntensity: 0.32, shininess: 145, specular: 0xfffbeb, transparent: faded, opacity: faded ? 0.55 : 1 });
          let starG = new Ey();
          for (let r = 0; r < 5; r++) {
            let ang = (r / 5) * Math.PI * 2;
            let sp = new E3(new vb(0.14, 0.42, 4), starMat);
            sp.position.set(Math.sin(ang) * 0.2, Math.cos(ang) * 0.2, 0);
            sp.rotation.z = -ang;
            starG.add(sp);
          }
          let core = new E3(new Cb(0.2, 14, 12), starMat);
          starG.add(core);
          starG.position.y = 0.76;
          g.add(plinth, starG);
          g.position.set(xPos, 0.04, zPos);
          return g;
        }

        // Real objects in front of mirror (z = +1.2)
        propRoot.add(buildOrbPedestal(isAmb ? -1.25 : -0.78, 1.2, 0x06b6d4, 0x0284c7, !1));
        propRoot.add(buildStarPedestal(0.92, 1.15, !1));

        // Reflected objects behind mirror (z = -1.2)
        if (!isAmb) {
          propRoot.add(buildOrbPedestal(-0.78, -1.2, isFake ? 0xf43f5e : 0x06b6d4, isFake ? 0xbe123c : 0x0284c7, !1));
        }
        propRoot.add(buildStarPedestal(0.92, -1.15, isAmb));

        // Mini Koda detective standing to the side observing
        let koda = buildKodaRobot(0x06b6d4);
        koda.scale.setScalar(0.74);
        koda.position.set(isAmb ? -2.2 : -2.1, 0.04, 1.55);
        koda.rotation.y = 0.85;
        propRoot.add(koda);
        animatedRefs.koda = koda;

        anc1.set(isAmb ? -1.25 : -0.78, 1.55, 1.2);
        anc2.set(isAmb ? 0.55 : -0.78, 1.55, -1.2);

        if (st.scannerOn) {
          // Toggleable guide lines matching visible objects with their reflections (never guessing unseen details)
          let starGeo = new n3();
          starGeo.setAttribute("position", new _4(new Float32Array([0.92, 0.78, 1.15, 0.92, 0.78, -1.15]), 3));
          scanRoot.add(new rb(starGeo, new v6({ color: 0xfbbf24, transparent: !0, opacity: 0.92 })));
          if (!isAmb) {
            let orbGeo = new n3();
            orbGeo.setAttribute("position", new _4(new Float32Array([-0.78, 0.76, 1.2, -0.78, 0.76, -1.2]), 3));
            let orbGuideBar = new E3(new gb(0.04, 0.04, 2.38), new m3({ color: 0x38bdf8, transparent: !0, opacity: 0.9 }));
            orbGuideBar.position.set(-0.78, 0.76, 0);
            scanRoot.add(new rb(orbGeo, new v6({ color: 0x38bdf8 })), orbGuideBar);
          } else {
            // In narrow frosted case, show sightline from cyan sphere passing outside the left mirror frame
            let outGeo = new n3();
            outGeo.setAttribute("position", new _4(new Float32Array([-1.25, 0.76, 1.2, -1.25, 0.76, 0.0]), 3));
            let outMark = new E3(new wb(0.18, 0.025, 8, 24), new m3({ color: 0x94a3b8, transparent: !0, opacity: 0.85 }));
            outMark.position.set(-1.25, 0.76, 0.0);
            scanRoot.add(new rb(outGeo, new v6({ color: 0x94a3b8 })), outMark);
          }
        }
        if (st.revealDetail || st.clueFound) {
          // Highlight the relevant detail AFTER the student decides (in both Case A and Case B)
          if (!isAmb) {
            let col = isFake ? 0xf43f5e : 0x10b981;
            let backRing = new E3(new wb(0.72, 0.052, 12, 36), new m3({ color: col, transparent: !0, opacity: 0.94 }));
            backRing.rotation.x = Math.PI / 2;
            backRing.position.set(-0.78, 0.76, -1.2);
            let frontRing = new E3(new wb(0.68, 0.04, 12, 36), new m3({ color: 0x38bdf8, transparent: !0, opacity: 0.9 }));
            frontRing.rotation.x = Math.PI / 2;
            frontRing.position.set(-0.78, 0.76, 1.2);
            let holo = buildHoloCone(0.35, 0.72, 1.25, col);
            holo.mesh.position.set(-0.78, 0.76, -1.2);
            scanRoot.add(backRing, frontRing, holo.mesh);
            animatedRefs.alertRings.push(backRing, frontRing);
            animatedRefs.scanUniforms = holo.uniforms;
          } else {
            // Highlight the narrow left edge and frosted glass boundary — NOT an unseen object
            let edgeHighlight = new E3(new gb(0.22, 2.66, 0.24), new m3({ color: 0xf59e0b, transparent: !0, opacity: 0.82 }));
            edgeHighlight.position.set(mX - mW / 2 - 0.05, 1.33, 0);
            let frostOutline = new E3(new gb(mW + 0.08, 2.46, 0.1), new m3({ color: 0xf59e0b, transparent: !0, opacity: 0.22 }));
            frostOutline.position.set(mX, 1.32, 0.04);
            scanRoot.add(edgeHighlight, frostOutline);
          }
        }
      } else if (st.sceneKind === "watermark") {
        // Floating 3D Gallery Photo Card with rich illustrated CanvasTexture + Forensic Inspection Archway
        // Keep arch colour neutral BEFORE scanning so card status never leaks!
        let archMat = new c8({ color: darkMode ? 0x334155 : 0xe2e8f0, shininess: 110 });
        let archGlowCol = !st.scannerOn
          ? 0x38bdf8
          : st.watermarkPattern === "clean"
          ? 0x10b981
          : st.watermarkPattern === "grid"
          ? 0xfbbf24
          : st.watermarkPattern === "missing"
          ? 0x94a3b8
          : 0xf43f5e;
        let arch = new E3(new wb(2.45, 0.085, 12, 48, Math.PI), archMat);
        arch.position.set(0, 0.08, 0);
        let archInner = new E3(new wb(2.34, 0.032, 10, 48, Math.PI), new m3({ color: archGlowCol, transparent: !0, opacity: 0.85 }));
        archInner.position.set(0, 0.08, 0);
        propRoot.add(arch, archInner);

        let card = new Ey();
        let frame = new E3(new gb(3.46, 2.38, 0.14), new c8({ color: 0xfdfefe, shininess: 100 }));
        frame.castShadow = !0;
        let tex = photoTexMap[st.watermarkPattern] || photoTexMap.clean;
        let picF = new E3(new Sb(3.16, 2.08), new c8({ map: tex, shininess: 48 }));
        picF.position.z = 0.08;
        let picB = new E3(new Sb(3.16, 2.08), new c8({ map: tex, shininess: 48 }));
        picB.rotation.y = Math.PI;
        picB.position.z = -0.08;
        // Corner gold clasps
        let claspMat = new c8({ color: 0xfbbf24, shininess: 140 });
        for (let cx of [-1.66, 1.66]) {
          for (let cy of [-1.12, 1.12]) {
            let cl = new E3(new gb(0.18, 0.18, 0.18), claspMat);
            cl.position.set(cx, cy, 0);
            card.add(cl);
          }
        }
        card.add(frame, picF, picB);
        card.position.set(0, 1.56, 0);
        propRoot.add(card);
        animatedRefs.card = card;

        if (st.scannerOn) {
          let scanBar = new E3(new gb(3.7, 0.085, 0.26), new m3({ color: archGlowCol, transparent: !0, opacity: 0.94 }));
          scanBar.position.set(0, 1.56, 0.18);
          let curtain = new E3(new Sb(3.6, 0.42), new m3({ color: archGlowCol, transparent: !0, opacity: 0.24, side: 2, depthWrite: !1 }));
          curtain.position.set(0, 1.56, 0.19);
          scanBar.add(curtain);
          scanRoot.add(scanBar);
          animatedRefs.scanBeam = scanBar;

          if (st.watermarkPattern !== "missing") {
            let wmMat = new c8({ color: archGlowCol, emissive: archGlowCol, emissiveIntensity: 0.55, shininess: 120 });
            for (let ix = -2; ix <= 2; ix++) {
              for (let iy = -1; iy <= 1; iy++) {
                if (st.watermarkPattern === "broken" && (ix + iy) % 2 === 0) continue;
                let crystal = new E3(new vb(0.085, 0.15, 4), wmMat);
                crystal.position.set(ix * 0.58, 1.56 + iy * 0.58, 0.18);
                scanRoot.add(crystal);
              }
            }
          }
        }
        anc1.set(0, 2.95, 0);
        anc2.set(0, 0.42, 1.25);
      } else if (st.sceneKind === "bot") {
        // 3D Holographic 24-Hour Activity Ring (neutral colour across all accounts — no red-is-bot spoiler!)
        let hrs = Array.isArray(st.hourly) && st.hourly.length === 8
          ? st.hourly
          : st.isBotAccount
          ? [78, 76, 79, 77, 78, 79, 77, 78]
          : [0, 0, 0, 1, 2, 2, 3, 1];
        let repRate = st.copyPasteRate != null ? st.copyPasteRate : st.isBotAccount ? 95 : 12;
        let hubCol = 0x0ea5e9;
        let hubEm = 0x0284c7;

        let hubBase = new E3(new _b(0.55, 0.72, 0.26, 24), new c8({ color: darkMode ? 0x1e293b : 0xf8fafc, shininess: 100 }));
        hubBase.position.y = 0.16;
        let hubCore = new E3(new Cb(0.5, 24, 18), new c8({ color: hubCol, emissive: hubEm, emissiveIntensity: 0.45, shininess: 140, specular: 0xffffff }));
        hubCore.position.set(0, 1.48, 0);
        hubCore.castShadow = !0;
        let gyro1 = new E3(new wb(0.74, 0.036, 10, 42), new m3({ color: 0x67e8f9, transparent: !0, opacity: 0.85 }));
        gyro1.position.set(0, 1.48, 0);
        gyro1.rotation.x = 1.1;
        let gyro2 = new E3(new wb(0.9, 0.028, 10, 42), new m3({ color: 0x38bdf8, transparent: !0, opacity: 0.72 }));
        gyro2.position.set(0, 1.48, 0);
        gyro2.rotation.x = 1.9;
        gyro2.rotation.y = 0.7;
        let hubBeam = buildHoloCone(0.28, 0.52, 1.2, hubCol);
        hubBeam.mesh.position.set(0, 0.82, 0);
        propRoot.add(hubBase, hubCore, gyro1, gyro2, hubBeam.mesh);
        animatedRefs.orbRings.push(gyro1, gyro2);
        animatedRefs.scanUniforms = hubBeam.uniforms;

        let lineCoords = [];
        for (let i = 0; i < 8; i++) {
          let ang = (i / 8) * Math.PI * 2 - Math.PI / 2;
          let rad = 2.2;
          let nx = Math.cos(ang) * rad;
          let nz = Math.sin(ang) * rad;
          let val = hrs[i] || 0;
          let barH = val === 0 ? 0.22 : Math.min(2.15, 0.48 + Math.log10(val + 1) * 0.82);

          let podBase = new E3(new _b(0.22, 0.28, 0.14, 14), new c8({ color: darkMode ? 0x334155 : 0xf1f5f9, shininess: 85 }));
          podBase.position.set(nx, 0.1, nz);
          let colMat = new c8({
            color: val === 0 ? 0x94a3b8 : 0x38bdf8,
            emissive: val === 0 ? 0x475569 : 0x0284c7,
            emissiveIntensity: val === 0 ? 0.12 : 0.36,
            shininess: 110
          });
          let col = new E3(new _b(0.14, 0.16, barH, 12), colMat);
          col.position.set(nx, 0.16 + barH * 0.5, nz);
          col.castShadow = !0;
          let cap = new E3(new Cb(val === 0 ? 0.13 : 0.21, 14, 10), colMat);
          cap.position.set(nx, 0.16 + barH, nz);
          propRoot.add(podBase, col, cap);

          if (val > 0) {
            lineCoords.push(0, 1.48, 0, nx, 0.16 + barH, nz);
            let pulseOrb = new E3(new Cb(0.105, 12, 10), new m3({ color: 0x38f8ff }));
            scanRoot.add(pulseOrb);
            animatedRefs.botPulses.push({
              orb: pulseOrb,
              nx: nx,
              ny: 0.16 + barH,
              nz: nz,
              phase: repRate > 70 ? 0 : i * 0.19,
              speed: val > 20 ? 1.65 : 0.46
            });
          }
        }
        if (lineCoords.length) {
          let lg = new n3();
          lg.setAttribute("position", new _4(new Float32Array(lineCoords), 3));
          propRoot.add(new rb(lg, new v6({ color: 0x38bdf8, transparent: !0, opacity: 0.58 })));
        }
        anc1.set(0, 2.55, 0);
        anc2.set(0, 0.45, 2.25);
      }
    }

    let orbitYaw = 0.52;
    let orbitPitch = 0.42;
    let orbitDist = compact ? 10.6 : 9.6;
    let drag = null;
    let dom = renderer.domElement;
    // Phase 12: shared zoom / keyboard orbit / reset helpers
    const baseYaw = orbitYaw, basePitch = orbitPitch, baseDist = orbitDist;
    const camApi = {
      zoom: k => { orbitDist = Math.max(baseDist * 0.6, Math.min(baseDist * 1.5, orbitDist * k)); },
      nudge: (dy, dp) => { orbitYaw += dy; orbitPitch = Math.max(0.14, Math.min(1.36, orbitPitch + dp)); },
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
      orbitPitch = Math.max(0.14, Math.min(1.36, drag.pitch + (ev.clientY - drag.y) * 0.007));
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

      sparkles.rotation.y = elapsed * 0.045;
      if (animatedRefs.sun) animatedRefs.sun.rotation.z = elapsed * 0.65;
      if (animatedRefs.koda) animatedRefs.koda.position.y = 0.04 + Math.sin(elapsed * 2.6) * 0.035;
      if (animatedRefs.magGlass) animatedRefs.magGlass.position.y += Math.sin(elapsed * 2.2) * 0.0018;
      for (let i = 0; i < animatedRefs.clouds.length; i++) {
        animatedRefs.clouds[i].position.x = Math.sin(elapsed * 0.45 + i) * 0.16;
      }
      for (let i = 0; i < animatedRefs.alertRings.length; i++) {
        animatedRefs.alertRings[i].rotation.z = elapsed * (i % 2 === 0 ? 1.8 : -2.4);
      }
      for (let i = 0; i < animatedRefs.orbRings.length; i++) {
        animatedRefs.orbRings[i].rotation.z = elapsed * (i % 2 === 0 ? 1.15 : -1.55);
      }
      if (animatedRefs.scanUniforms) animatedRefs.scanUniforms.uTime.value = elapsed;
      if (animatedRefs.scanBeam && st.sceneKind === "watermark") {
        animatedRefs.scanBeam.position.y = 1.56 + Math.sin(elapsed * 2.6) * 0.92;
      }
      if (animatedRefs.card) animatedRefs.card.rotation.y = Math.sin(elapsed * 0.85) * 0.2;
      for (let i = 0; i < animatedRefs.botPulses.length; i++) {
        let bp = animatedRefs.botPulses[i];
        let u = (elapsed * bp.speed + bp.phase) % 1;
        bp.orb.position.set(bp.nx * u, 1.56 + (bp.ny - 1.56) * u, bp.nz * u);
      }

      let dist = st.camMode === 1 ? (compact ? 7.4 : 6.6) * (orbitDist / baseDist) : orbitDist;
      let pitch = st.camMode === 2 ? 1.28 : st.camMode === 1 ? Math.min(orbitPitch, 0.34) : orbitPitch;
      let lookY = st.camMode === 2 ? 0.65 : 1.18;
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
      detachCam();
      camApiRef.current = null;
      perf6.close(scene);
      sceneApiRef.current = null;
      for (let i = 0; i < textures.length; i++) {
        try { textures[i].dispose(); } catch {}
      }
      try {
        renderer.dispose();
        renderer.forceContextLoss && renderer.forceContextLoss();
      } catch {}
    };
  }, [compact, U.settings.dark, k6quality(), webglFailed]);

  x.useEffect(() => {
    sceneApiRef.current && sceneApiRef.current.sync();
  }, [sceneKind, scannerOn, watermarkPattern, isBotAccount, hourly, copyPasteRate, clueFound, revealDetail]);

  let obsDesc = detSceneDescription({
    sceneKind: sceneKind,
    scannerOn: scannerOn,
    watermarkPattern: watermarkPattern,
    isBotAccount: isBotAccount,
    hourly: hourly,
    postsPerHour: postsPerHour,
    nightActivity: nightActivity,
    copyPasteRate: copyPasteRate
  });

  if (webglFailed || k6Flat()) {
    return W.jsx(K6Map, {
      kind: "det",
      sceneKind: sceneKind,
      scannerOn: scannerOn,
      watermarkPattern: watermarkPattern,
      isBotAccount: isBotAccount,
      hourly: hourly,
      postsPerHour: postsPerHour,
      nightActivity: nightActivity,
      copyPasteRate: copyPasteRate,
      accountName: accountName,
      clueFound: clueFound,
      revealDetail: revealDetail,
      sameScale: sameScale,
      badgeText: badgeText,
      storyText: storyText
    });
  }

  let lbl1Text =
    sceneKind === "shadow_ambiguous"
      ? G("Bulutlu Gökyüzü|Overcast Sky")
      : sceneKind.startsWith("shadow")
      ? G("Güneş (Sol üst)|Sun (Top-left)")
      : sceneKind === "mirror_ambiguous"
      ? G("Dar & Buğulu Ayna|Narrow Frosted Mirror")
      : sceneKind.startsWith("mirror")
      ? G("Ön Küre: Mavi|Front Sphere: Cyan")
      : sceneKind === "watermark"
      ? G("Fotoğraf Dosyası|Photo File")
      : accountName || G("24 Saatlik Akış|24-Hour Activity");
  let lbl2Text =
    sceneKind === "shadow_ambiguous"
      ? G("Yumuşak Gölge|Soft Shading")
      : sceneKind === "shadow_fake"
      ? G("Robot Gölgesi (Sol)|Robot Shadow (Left)")
      : sceneKind === "shadow_real"
      ? G("Robot Gölgesi (Sağ)|Robot Shadow (Right)")
      : sceneKind === "mirror_ambiguous"
      ? G("Görünür Ayna Alanı|Visible Mirror Area")
      : sceneKind === "mirror_fake"
      ? G("Ayna Yansıması: Mercan|Mirror Reflection: Coral")
      : sceneKind === "mirror_real"
      ? G("Ayna Yansıması: Mavi|Mirror Reflection: Cyan")
      : sceneKind === "watermark"
      ? G(scannerOn ? "Örnek Kayıt Açık|Sample Record Open" : "Kayıt Bekleniyor|Awaiting Inspection")
      : G("Saatlik Örüntü|Hourly Pattern");

  return W.jsxs("div", {
    className: "nnStageWrap",
    children: [
      W.jsxs("div", {
        className: "rl3DStage nn3DStage det3DStage" + (compact ? " compact" : "") + (expanded ? " expanded" : ""),
        children: [
          W.jsx("div", { ref: mountRef, className: "rl3DMount", role: "img", "aria-label": obsDesc }),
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
              W.jsxs("span", { className: "rl3DPill det3DPill", children: [W.jsx("i", {}), G("3B WebGL|3D WebGL"), badgeText ? " · " + badgeText : ""] }),
              !compact &&
                W.jsxs("div", {
                  className: "nnTopRightCtrls",
                  children: [
                    W.jsx(K12CamTools, { apiRef: camApiRef, onResetExtra: () => setCamMode(0) }),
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
