/*
 * Kodera AI Lab — Curated Open-License Real Video Catalog for Social Media Reels
 *
 * Hybrid video strategy:
 *   1. User/teacher-selected local MP4/WebM files in browser memory (URL.createObjectURL)
 *   2. Curated open-license stock MP4 videos (Mixkit Stock Video Free License, permitted for
 *      educational & social media projects, plus Pexels free license) with 720p -> 360p fallback
 *   3. Automatic seamless fallback to the 64 procedural 9:16 canvas animations when offline
 *      or if external video hosts are blocked by a school firewall.
 */
(function initKoderaReelsCatalog() {
  function mixkit(id, label, startAt) {
    return {
      id: "mixkit-" + id,
      label: label,
      license: "Mixkit Free License",
      poster: "https://assets.mixkit.co/videos/" + id + "/" + id + "-thumb-720-0.jpg",
      sources: [
        "https://assets.mixkit.co/videos/" + id + "/" + id + "-720.mp4",
        "https://assets.mixkit.co/videos/" + id + "/" + id + "-360.mp4"
      ],
      startAt: startAt || 0
    };
  }

  // Indexed by topic 0..7:
  // 0: Uzay|Space, 1: Spor|Sports, 2: Müzik|Music, 3: Doğa|Nature,
  // 4: Robotik|Robotics, 5: Sanat|Art, 6: Okyanus|Ocean, 7: Oyun|Games
  var TOPIC_VIDEO_POOLS = [
    // 0 · Uzay / Space
    [
      mixkit(18145, "Uzay ve yıldızlar|Space & stars", 0),
      mixkit(99544, "Kozmik ışıklar|Cosmic lights", 0),
      mixkit(18145, "Uzay yolculuğu|Space voyage", 3),
      mixkit(99544, "Yörünge parıltısı|Orbital glow", 3)
    ],
    // 1 · Spor / Sports
    [
      mixkit(44452, "Basketbol ve saha|Court sports", 0),
      mixkit(40893, "Bisiklet antrenmanı|Cycling track", 0),
      mixkit(44340, "Yarış parkuru|Track race", 0),
      mixkit(15400, "Kaykay ve paten|Skate park", 0)
    ],
    // 2 · Müzik / Music
    [
      mixkit(51924, "Elektro gitar solo|Electric guitar solo", 0),
      mixkit(51924, "Stüdyo ritmi|Studio rhythm", 3),
      {
        id: "pexels-3129957",
        label: "Ses dalgaları ve ışık|Sound waves & light",
        license: "Pexels Free License",
        poster: "",
        sources: [
          "https://videos.pexels.com/video-files/3129957/3129957-uhd_2560_1440_25fps.mp4",
          "https://assets.mixkit.co/videos/51924/51924-360.mp4"
        ],
        startAt: 0
      },
      mixkit(51924, "Sahne ışıkları|Stage lights", 6)
    ],
    // 3 · Doğa / Nature
    [
      mixkit(51106, "Yeşil orman|Green forest", 0),
      mixkit(44407, "Dağ zirveleri|Mountain peaks", 0),
      mixkit(25065, "Alp dağları|Alpine peaks", 0),
      mixkit(8616, "Bulutlu dağlar|Misty mountains", 0),
      mixkit(32761, "Vadi manzarası|Valley view", 0),
      mixkit(13849, "Ormanda gün doğumu|Forest sunrise", 0),
      mixkit(3311, "Kış çam ormanı|Winter pine forest", 0),
      mixkit(3352, "Karlı orman|Snowy forest", 0)
    ],
    // 4 · Robotik / Robotics
    [
      mixkit(44707, "Drone ve kontrol|Drone & robotics", 0),
      mixkit(7705, "Otonom drone uçuşu|Autonomous drone flight", 0),
      mixkit(44707, "Mekanik sistemler|Mechanical systems", 3),
      mixkit(7705, "Hava taraması|Aerial scan", 4)
    ],
    // 5 · Sanat / Art
    [
      mixkit(5261, "Fırça ve tuval|Brush & canvas", 0),
      mixkit(2846, "Yağmur dokuları|Raindrop textures", 0),
      mixkit(5261, "Renk atölyesi|Colour studio", 3),
      mixkit(2846, "Işık yansımaları|Light reflections", 3)
    ],
    // 6 · Okyanus / Ocean
    [
      mixkit(48855, "Okyanus dalgaları|Ocean waves", 0),
      mixkit(1164, "Açık deniz|Open sea swells", 0),
      mixkit(1078, "Kıyı dalgaları|Shoreline surf", 0),
      mixkit(18312, "Su halkaları|Water ripples", 0),
      {
        id: "pexels-25961000",
        label: "Dikey deniz yolculuğu|Vertical sea voyage",
        license: "Pexels Free License",
        poster: "",
        sources: [
          "https://videos.pexels.com/video-files/25961000/11924316_360_640_60fps.mp4",
          "https://assets.mixkit.co/videos/1164/1164-360.mp4"
        ],
        startAt: 0
      }
    ],
    // 7 · Oyun / Games
    [
      mixkit(2976, "Oyun kumandası|Game controller", 0),
      mixkit(41913, "VR oyun deneyimi|VR gaming", 0),
      mixkit(2976, "Konsol parkuru|Console play", 3),
      mixkit(41913, "Sanal gerçeklik|Virtual reality", 3)
    ]
  ];

  // Runtime browser-memory local uploads: clipId -> { url, name, isLocal: true }
  var localClipMap = new Map();
  var listeners = new Set();

  function emitChange() {
    listeners.forEach(function (fn) {
      try {
        fn();
      } catch (err) {}
    });
  }

  function subscribe(fn) {
    listeners.add(fn);
    return function () {
      listeners.delete(fn);
    };
  }

  function setLocalClip(clipId, file) {
    if (!file) return null;
    var prev = localClipMap.get(clipId);
    if (prev && prev.url) {
      try {
        URL.revokeObjectURL(prev.url);
      } catch (err) {}
    }
    var url = URL.createObjectURL(file);
    var entry = {
      id: "local-" + clipId + "-" + Date.now(),
      url: url,
      name: file.name || "video.mp4",
      isLocal: true,
      license: "Yerel dosya (tarayıcı belleği)|Local file (browser memory)",
      poster: "",
      sources: [url],
      startAt: 0
    };
    localClipMap.set(clipId, entry);
    emitChange();
    return entry;
  }

  function addLocalFilesForClip(clip, fileList) {
    var files = Array.from(fileList || []).filter(function (f) {
      return f && (!f.type || f.type.indexOf("video/") === 0 || /\.(mp4|webm|mov|m4v|ogv)$/i.test(f.name || ""));
    });
    if (!files.length) return 0;
    // First file maps directly to the currently open clip; extra files map to other variants in the same topic
    files.forEach(function (file, idx) {
      var targetId = idx === 0 ? clip.id : clip.topic + (((clip.variant + idx) % 8) * 8);
      setLocalClip(targetId, file);
    });
    return files.length;
  }

  function clearLocalClips() {
    localClipMap.forEach(function (entry) {
      if (entry && entry.url) {
        try {
          URL.revokeObjectURL(entry.url);
        } catch (err) {}
      }
    });
    localClipMap.clear();
    emitChange();
  }

  function getMediaForClip(clip) {
    if (localClipMap.has(clip.id)) {
      return localClipMap.get(clip.id);
    }
    var pool = TOPIC_VIDEO_POOLS[clip.topic] || TOPIC_VIDEO_POOLS[0];
    var item = pool[clip.variant % pool.length];
    return {
      id: item.id + "-v" + clip.variant,
      label: item.label,
      license: item.license,
      poster: item.poster || "",
      sources: item.sources.slice(),
      startAt: item.startAt || 0,
      isLocal: false
    };
  }

  window.__KODERA_REELS_CATALOG__ = {
    TOPIC_VIDEO_POOLS: TOPIC_VIDEO_POOLS,
    subscribe: subscribe,
    setLocalClip: setLocalClip,
    addLocalFilesForClip: addLocalFilesForClip,
    clearLocalClips: clearLocalClips,
    getMediaForClip: getMediaForClip,
    getLocalCount: function () {
      return localClipMap.size;
    },
    hasLocal: function (clipId) {
      return localClipMap.has(clipId);
    }
  };
})();
