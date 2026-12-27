/*
 * Kodera AI Lab — Instagram Reels-style 9:16 Real Video Player & Feed
 *
 * Replaces `mp` (clip player) and `bp` (Akışım / My feed) inside the app bundle scope.
 * Uses existing in-scope React (`x`), JSX runtime (`W`), i18n (`G`), icons, and scoring
 * helpers (`Tl`, `tu`, `Cl`, `gf`, `_d`, `tp`, `gl`, `fl`, `pl`, `_l`, etc.).
 */

function mp({
  clip: e,
  onTime: t,
  expanded: n = !1,
  mediaMode: rMode = "video",
  muted: extMuted = !0,
  onToggleMute: onExtToggleMute,
  onDoubleLike,
  onSwipeNext,
  mediaVersion = 0,
  overlaySlot = null
}) {
  let canvasRef = x.useRef(null);
  let videoRef = x.useRef(null);
  let touchStartY = x.useRef(null);
  let lastTapRef = x.useRef(0);
  let wheelLockRef = x.useRef(0);

  let [playing, setPlaying] = x.useState(!1);
  let [pos, setPos] = x.useState(0);
  let [speed, setSpeed] = x.useState(1);
  let [localMuted, setLocalMuted] = x.useState(!0);
  let [srcIdx, setSrcIdx] = x.useState(0);
  let [videoReady, setVideoReady] = x.useState(!1);
  let [videoFailed, setVideoFailed] = x.useState(!1);
  let [heartBurst, setHeartBurst] = x.useState(!1);
  let [clipDur, setClipDur] = x.useState(e.seconds);

  let muted = onExtToggleMute ? extMuted : localMuted;
  let toggleMute = onExtToggleMute || (() => setLocalMuted(m => !m));

  let catalog = window.__KODERA_REELS_CATALOG__;
  let media = x.useMemo(() => {
    return catalog ? catalog.getMediaForClip(e) : { sources: [], poster: "", startAt: 0, isLocal: !1, license: "" };
  }, [e.id, mediaVersion]);

  let wantsVideo = rMode === "video" && media.sources && media.sources.length > 0 && !videoFailed;
  let activeSrc = wantsVideo ? media.sources[Math.min(srcIdx, media.sources.length - 1)] : "";

  let st = x.useRef({
    pos: 0,
    last: 0,
    tick: 0,
    seen: new Set(),
    audio: null,
    beat: -1,
    baseStart: 0,
    prevVideoPos: 0,
    dur: e.seconds
  }).current;

  let onTimeRef = x.useRef(t);
  onTimeRef.current = t;

  // Reset source state when clip, media mode, or local uploads change
  x.useEffect(() => {
    setSrcIdx(0);
    setVideoReady(!1);
    setVideoFailed(!1);
    setPlaying(!1);
    setPos(0);
    setClipDur(e.seconds);
    st.pos = 0;
    st.last = 0;
    st.tick = 0;
    st.seen = new Set();
    st.beat = -1;
    st.baseStart = 0;
    st.prevVideoPos = 0;
    st.dur = e.seconds;
  }, [e.id, rMode, mediaVersion]);

  // Draw procedural animation frame (used in Animation mode, offline fallback, and as instant poster while video buffers)
  function drawCanvas(timeSec) {
    let cvs = canvasRef.current;
    if (!cvs) return;
    let ctx = cvs.getContext("2d");
    if (!ctx) return;
    tp(ctx, e, Math.min(e.seconds, Math.max(0, timeSec)));
  }

  function playSynthBeat() {
    let actx = st.audio;
    if (muted || !actx) return;
    let beat = Math.floor(st.pos * 4);
    if (beat === st.beat) return;
    st.beat = beat;
    try {
      let osc = actx.createOscillator();
      let gain = actx.createGain();
      let now = actx.currentTime;
      osc.type = e.variant % 2 ? "triangle" : "sine";
      osc.frequency.value = [261.63, 329.63, 392, 493.88, 523.25, 659.25, 493.88, 392][(beat + e.variant) % 8] * (beat % 4 === 0 ? 0.5 : 1);
      osc.connect(gain);
      gain.connect(actx.destination);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.085, now + 0.017);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.23);
      osc.start(now);
      osc.stop(now + 0.24);
    } catch {}
  }

  function recordWatchedRange(fromSec, toSec) {
    let d = Math.max(1, st.dur);
    if (toSec <= fromSec || toSec - fromSec > 0.35) return;
    for (let k = Math.round(fromSec * 100); k < Math.round(toSec * 100); k++) {
      if (k >= 0 && k < Math.round(d * 100)) st.seen.add(k);
    }
  }

  function emitWatchRatio() {
    let d = Math.max(1, st.dur);
    let ratio = Math.min(1, st.seen.size / (100 * d));
    onTimeRef.current && onTimeRef.current(ratio);
  }

  function seekTo(sec) {
    let d = st.dur;
    let clamped = Math.max(0, Math.min(d, sec));
    st.pos = clamped;
    st.last = 0;
    st.beat = -1;
    st.prevVideoPos = clamped;
    setPos(clamped);
    drawCanvas(clamped);
    let vid = videoRef.current;
    if (vid && wantsVideo && videoReady) {
      try {
        vid.currentTime = st.baseStart + clamped;
      } catch {}
    }
    if (clamped >= d) setPlaying(!1);
  }

  function togglePlay() {
    if (playing) emitWatchRatio();
    if (st.pos >= st.dur - 0.04) {
      seekTo(0);
    }
    setPlaying(p => !p);
  }

  // Initial poster render & cleanup Web Audio on unmount
  x.useEffect(() => {
    drawCanvas(0);
    return () => {
      try {
        st.audio && st.audio.close();
      } catch {}
    };
  }, [e.id]);

  // Sync HTMLVideoElement play/pause, speed, mute
  x.useEffect(() => {
    let vid = videoRef.current;
    if (!vid || !wantsVideo) return;
    vid.muted = muted;
    vid.playbackRate = speed;
    if (playing && videoReady) {
      if (st.pos >= st.dur - 0.05) {
        try {
          vid.currentTime = st.baseStart;
        } catch {}
        st.pos = 0;
        st.prevVideoPos = 0;
      }
      let pr = vid.play();
      if (pr && typeof pr.catch === "function") {
        pr.catch(() => {});
      }
    } else {
      try {
        vid.pause();
      } catch {}
    }
  }, [playing, wantsVideo, videoReady, muted, speed]);

  // Start Web Audio context for music animation fallback when unmuted
  x.useEffect(() => {
    if (!muted && (!wantsVideo || !videoReady) && e.topic === 2) {
      try {
        let AC = window.AudioContext || window.webkitAudioContext;
        if (AC) {
          st.audio = st.audio || new AC();
          st.audio.resume && st.audio.resume();
        }
      } catch {}
    }
  }, [muted, wantsVideo, videoReady, e.topic]);

  // Timeout fallback if remote video stays stalled when user presses Play
  x.useEffect(() => {
    if (!wantsVideo || videoReady || !playing || media.isLocal) return;
    let timer = setTimeout(() => {
      if (!videoReady) {
        if (srcIdx + 1 < media.sources.length) {
          setSrcIdx(i => i + 1);
        } else {
          setVideoFailed(!0);
        }
      }
    }, 5000);
    return () => clearTimeout(timer);
  }, [wantsVideo, videoReady, playing, srcIdx, media.isLocal]);

  // Main animation / watch-time loop (drives BOTH real <video> time tracking AND canvas fallback!)
  x.useEffect(() => {
    if (!playing) return;
    let rafId;
    st.last = 0;

    function tick(now) {
      if (document.hidden || document.querySelector("dialog[open]")) {
        setPlaying(!1);
        return;
      }
      let vid = videoRef.current;
      let usingLiveVideo = wantsVideo && videoReady && vid && vid.readyState >= 2;

      if (usingLiveVideo) {
        let rel = Math.max(0, vid.currentTime - st.baseStart);
        let d = st.dur;
        if (rel >= d || vid.ended) {
          recordWatchedRange(st.prevVideoPos, d);
          st.pos = d;
          st.prevVideoPos = d;
          setPos(d);
          emitWatchRatio();
          try {
            vid.pause();
          } catch {}
          setPlaying(!1);
          return;
        }
        if (rel > st.prevVideoPos) {
          recordWatchedRange(st.prevVideoPos, rel);
        }
        st.pos = rel;
        st.prevVideoPos = rel;
        if (now - st.tick >= 95) {
          st.tick = now;
          setPos(rel);
          emitWatchRatio();
        }
        rafId = requestAnimationFrame(tick);
        return;
      }

      // Procedural canvas fallback loop (smooth 30+ fps)
      if (st.last && now - st.last < 29) {
        rafId = requestAnimationFrame(tick);
        return;
      }
      let prev = st.pos;
      let d = st.dur;
      let next = Math.min(d, prev + (st.last ? Math.min(0.19, (now - st.last) / 1000) * speed : 0));
      st.pos = next;
      st.last = now;
      drawCanvas(next);
      if (e.topic === 2) playSynthBeat();
      recordWatchedRange(prev, next);
      if (now - st.tick >= 95 || next >= d) {
        st.tick = now;
        setPos(next);
        emitWatchRatio();
      }
      if (next < d) {
        rafId = requestAnimationFrame(tick);
      } else {
        setPlaying(!1);
      }
    }

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [playing, speed, muted, wantsVideo, videoReady, e.id]);

  function handleStageClick() {
    let now = Date.now();
    if (onDoubleLike && now - lastTapRef.current < 300) {
      lastTapRef.current = 0;
      onDoubleLike();
      setHeartBurst(!0);
      setTimeout(() => setHeartBurst(!1), 650);
      return;
    }
    lastTapRef.current = now;
    togglePlay();
  }

  function handleVideoMeta(ev) {
    let vid = ev.currentTarget;
    let rawDur = isFinite(vid.duration) && vid.duration > 0.5 ? vid.duration : e.seconds;
    let startAt = media.startAt || 0;
    let baseStart = rawDur >= startAt + e.seconds ? startAt : 0;
    let effectiveDur = media.isLocal ? Math.min(30, Math.max(3, Math.round(rawDur))) : Math.min(e.seconds, rawDur);
    st.baseStart = baseStart;
    st.dur = effectiveDur;
    setClipDur(effectiveDur);
    if (baseStart > 0) {
      try {
        vid.currentTime = baseStart;
      } catch {}
    }
    setVideoReady(!0);
  }

  function handleVideoError() {
    if (srcIdx + 1 < media.sources.length) {
      setSrcIdx(i => i + 1);
    } else {
      setVideoFailed(!0);
      setVideoReady(!1);
    }
  }

  function handleWheel(ev) {
    if (!onSwipeNext || Math.abs(ev.deltaY) < 42) return;
    let now = Date.now();
    if (now - wheelLockRef.current < 650) return;
    if (ev.deltaY > 42) {
      wheelLockRef.current = now;
      onSwipeNext();
    }
  }

  let sourceStatus = media.isLocal
    ? { cls: "local", text: "Yerel video|Local video" }
    : rMode === "canvas"
    ? { cls: "anim", text: "Animasyon|Animation" }
    : videoReady
    ? { cls: "live", text: "Gerçek video|Real video" }
    : videoFailed
    ? { cls: "fallback", text: "Çevrim dışı · Animasyon|Offline · Animation" }
    : { cls: "loading", text: "Video yükleniyor|Loading video" };

  let pct = clipDur > 0 ? Math.min(100, (pos / clipDur) * 100) : 0;

  return W.jsxs("div", {
    className: "movieBox reelsFrame " + (n ? "wideMovie" : ""),
    onWheel: handleWheel,
    onTouchStart: ev => {
      if (ev.touches && ev.touches[0]) touchStartY.current = ev.touches[0].clientY;
    },
    onTouchEnd: ev => {
      if (touchStartY.current == null || !onSwipeNext) return;
      let endY = ev.changedTouches && ev.changedTouches[0] ? ev.changedTouches[0].clientY : touchStartY.current;
      let delta = touchStartY.current - endY;
      touchStartY.current = null;
      if (delta > 55) onSwipeNext();
    },
    children: [
      W.jsxs("div", {
        className: "reelsViewport",
        children: [
          W.jsxs("button", {
            type: "button",
            className: "screenClip reelsSurface",
            onClick: handleStageClick,
            children: [
              W.jsx("span", {className:"k6sr",children:G(playing ? "Klibi duraklat|Pause clip" : pos >= clipDur ? "Klibi tekrar oynat|Replay clip" : "Klibi oynat|Play clip")}),
              W.jsx("canvas", {
                width: "864",
                height: "648",
                ref: canvasRef,
                className: "reelsCanvas" + (wantsVideo && videoReady ? " isHidden" : ""),
                "aria-label": G(e.title)
              }),
              wantsVideo &&
                W.jsx("video", {
                  ref: videoRef,
                  key: activeSrc,
                  src: activeSrc,
                  poster: media.poster || void 0,
                  className: "reelsVideo" + (videoReady ? " isReady" : ""),
                  playsInline: !0,
                  muted: muted,
                  preload: "metadata",
                  onLoadedMetadata: handleVideoMeta,
                  onCanPlay: () => setVideoReady(!0),
                  onError: handleVideoError
                }),
              W.jsxs("span", {
                className: "screenTop reelsTop",
                children: [
                  W.jsxs("span", {
                    className: "reelsBadge " + sourceStatus.cls,
                    children: [W.jsx("i", {}), G(sourceStatus.text)]
                  }),
                  W.jsxs("span", {
                    className: "reelsMetaPill",
                    children: [ap(e.id), " · ", Math.round(clipDur), " s"]
                  })
                ]
              }),
              !playing &&
                W.jsx("span", {
                  className: "roundPlay reelsPlayBtn",
                  children: pos >= clipDur ? W.jsx(mo, {}) : W.jsx(ba, { fill: "currentColor" })
                }),
              heartBurst &&
                W.jsx("span", {
                  className: "reelsHeartBurst",
                  "aria-hidden": "true",
                  children: W.jsx(wr, { fill: "currentColor" })
                }),
              W.jsxs("span", {
                className: "screenBottom reelsCaption",
                children: [
                  W.jsxs("span", {
                    className: "reelsTagChip",
                    style: cp(e.topic),
                    children: ["#", G(fl[e.topic])]
                  }),
                  W.jsx("strong", { children: G(e.title) }),
                  media.isLocal
                    ? W.jsx("small", { className: "reelsSubNote", children: media.name })
                    : videoReady && media.license
                    ? W.jsx("small", { className: "reelsSubNote", children: media.license })
                    : null
                ]
              })
            ]
          }),
          overlaySlot
        ]
      }),
      W.jsxs("div", {
        className: "movieBar reelsBar",
        children: [
          W.jsx("button", {
            type: "button",
            onClick: togglePlay,
            "aria-label": G(playing ? "Duraklat|Pause" : "Oynat|Play"),
            children: playing ? W.jsx(ga, {}) : W.jsx(ba, {})
          }),
          W.jsx("input", {
            type: "range",
            min: "0",
            max: clipDur,
            step: ".01",
            value: Math.min(pos, clipDur),
            "aria-label": G("Oynatma konumu|Playhead"),
            style: { "--slider": pct + "%" },
            onChange: ev => seekTo(+ev.target.value)
          }),
          W.jsxs("span", {
            className: "reelsTime",
            children: [lp(pos), " / ", lp(clipDur)]
          }),
          W.jsxs("button", {
            type: "button",
            onClick: () => setSpeed(speed === 1 ? 2 : speed === 2 ? 0.5 : 1),
            title: G("Oynatma hızı|Speed"),
            "aria-label": speed+"× · "+G("Oynatma hızı|Playback speed"),
            children: [speed, "×"]
          }),
          W.jsx("button", {
            type: "button",
            onClick: toggleMute,
            "aria-label": G(muted ? "Sesi aç|Unmute" : "Sesi kapat|Mute"),
            "aria-pressed": !muted,
            title: G(muted ? "Sesi aç|Unmute" : "Sesi kapat|Mute"),
            children: muted ? W.jsx(rl, {}) : W.jsx(tl, {})
          })
        ]
      })
    ]
  });
}

function bp({ s: e, u: t, go: n }) {
  let [r, i] = x.useState(null);
  let [a, o] = x.useState(0);
  let [s, c] = x.useState(!1);
  let [l, u] = x.useState(!1);
  let [d, f] = x.useState(0);
  let [p, m] = x.useState(0);
  let [h, g] = x.useState(!1);
  let [_, v] = x.useState(null);
  let [y, b] = x.useState(!1);
  let [S, C] = x.useState(-1);
  let [w, T] = x.useState(!1);
  let [mediaMode, setMediaMode] = x.useState("video");
  let [muted, setMuted] = x.useState(!0);
  let [mediaVer, setMediaVer] = x.useState(0);
  let [uploadNotice, setUploadNotice] = x.useState("");
  let fileInputRef = x.useRef(null);
  let commitGuardRef = x.useRef(null);
  if (!commitGuardRef.current) commitGuardRef.current = socCreateCommitGuard();

  let E = e.trail;
  let { policy: O, own: k } = e;
  let A = Tl(E);
  let jQueue = x.useMemo(() => tu(E, O, k), [E, O, k]);
  let M = r === null ? jQueue[0] : gl[r];
  let N = { id: M.id, watched: a, like: s, save: l, follow: d, skip: !1, hide: !1 };
  let P = [...E, N].slice(-50);
  let I = !!(a || s || l || d);
  let L = I ? Tl(P) : A;
  let ee = I ? tu(P, O, k) : jQueue.filter(item => item.id !== M.id);
  let guide = socFeedGuideStep(E, s, l);
  let lastImpact = socLastDecisionImpact(E);

  let ne = (clipId = null) => {
    m(xVal => xVal + 1);
    i(clipId);
    o(0);
    c(!1);
    u(!1);
    f(0);
    b(!1);
  };

  let re = log => [
    new Set(log.map(item => item.id)).size >= 3,
    log.some(item => item.like),
    log.some(item => item.save),
    log.some(item => item.skip)
  ];
  typeof k9UseLive === "function" && k9UseLive("social", 0, { likedNow: !!s, savedNow: !!l });

  function ie(actionCode) {
    if (!commitGuardRef.current(p)) return;
    let rec = { ...N, skip: actionCode === 3, hide: actionCode === 2, policy: O };
    if (actionCode === 2) {
      rec.like = !1;
      rec.save = !1;
    }
    let nextLog = [...E, rec].slice(-50);
    ne();
    t({ trail: nextLog, total: e.total + 1 }, "feedAction", re(nextLog).every(Boolean) ? 0 : null);
    (gf(e, 0) && re(nextLog).every(Boolean)) || _d(0);
  }

  function advanceReel() {
    if (I) {
      ie(4);
    } else {
      ie(3);
    }
  }

  let ae = E.at(-1);
  let oe = M.id === jQueue[0].id ? jQueue[0] : null;
  let localCount = window.__KODERA_REELS_CATALOG__ ? window.__KODERA_REELS_CATALOG__.getLocalCount() : 0;

  // Subscribe to browser-memory local video catalog updates
  x.useEffect(() => {
    let cat = window.__KODERA_REELS_CATALOG__;
    if (!cat) return;
    return cat.subscribe(() => setMediaVer(vNum => vNum + 1));
  }, []);

  // Keyboard navigation: ArrowDown to flip to next reel when no modal/input is open
  x.useEffect(() => {
    function onKey(ev) {
      if (w || _ || y) return;
      let tag = ev.target && ev.target.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (document.querySelector("dialog[open]")) return;
      if (ev.key === "ArrowDown") {
        ev.preventDefault();
        advanceReel();
      }
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  });

  // Theatre mode focus trap & Escape handler
  x.useEffect(() => {
    if (!w) return;
    let onKey = ev => {
      if (ev.key === "Escape") T(!1);
      if (ev.key === "Tab") {
        let els = document.querySelectorAll(".inCinema button,.inCinema input");
        let first = els[0];
        let last = els[els.length - 1];
        if (document.activeElement === (ev.shiftKey ? first : last)) {
          ev.preventDefault();
          (ev.shiftKey ? last : first).focus();
        }
      }
    };
    let prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [w]);

  function handleLocalFiles(ev) {
    let cat = window.__KODERA_REELS_CATALOG__;
    let files = ev.target.files;
    if (!cat || !files || !files.length) return;
    let added = cat.addLocalFilesForClip(M, files);
    ev.target.value = "";
    if (added > 0) {
      setMediaMode("video");
      setUploadNotice(
        added === 1
          ? G("1 yerel video bu klibe bağlandı (yalnızca tarayıcı belleğinde).|1 local video attached (browser memory only).")
          : added + " " + G("yerel video bu konudaki kliplere bağlandı.|local videos attached to clips in this topic.")
      );
      setTimeout(() => setUploadNotice(""), 4200);
    }
  }

  let reelsRail = W.jsxs("div", {
    className: "reelsRail",
    role: "group",
    "aria-label": G("Klip etkileşimleri|Clip actions"),
    children: [
      W.jsxs("button", {
        type: "button",
        className: "railBtn" + (s ? " lit likeLit" : "") + (guide.target === "like" ? " socStepHit" : ""),
        "aria-pressed": s,
        "data-guide-target": guide.target === "like" ? "like" : void 0,
        onClick: () => c(!s),
        title: G("Beğen|Like"),
        children: [W.jsx(wr, { fill: s ? "currentColor" : "none" }), W.jsx("span", { children: G("Beğen|Like") })]
      }),
      W.jsxs("button", {
        type: "button",
        className: "railBtn" + (l ? " lit saveLit" : "") + (guide.target === "save" ? " socStepHit" : ""),
        "aria-pressed": l,
        "data-guide-target": guide.target === "save" ? "save" : void 0,
        onClick: () => u(!l),
        title: G("Kaydet|Save"),
        children: [W.jsx(pe, { fill: l ? "currentColor" : "none" }), W.jsx("span", { children: G("Kaydet|Save") })]
      }),
      W.jsxs("button", {
        type: "button",
        className: "railBtn",
        onClick: () => ie(2),
        title: G("Daha az göster|Show less"),
        children: [W.jsx(yn, {}), W.jsx("span", { children: G("Daha az|Less") })]
      }),
      W.jsxs("button", {
        type: "button",
        className: "railBtn" + (guide.target === "skip" ? " socStepHit" : ""),
        "data-guide-target": guide.target === "skip" ? "skip" : void 0,
        onClick: () => ie(3),
        title: G("Geç|Skip"),
        children: [W.jsx(ps, {}), W.jsx("span", { children: G("Geç|Skip") })]
      }),
      oe &&
        W.jsxs("button", {
          type: "button",
          className: "railBtn",
          onClick: () => v(oe),
          title: G("Neden bu klip?|Why this clip?"),
          children: [W.jsx(bo, {}), W.jsx("span", { children: G("Neden?|Why?") })]
        }),
      W.jsx("button", {
        type: "button",
        className: "railBtn railCompact",
        "aria-label": G(w ? "Klip ekranını küçült|Exit theatre" : "Büyüt|Theatre mode"),
        title: G(w ? "Küçült|Exit theatre" : "Büyüt|Theatre mode"),
        onClick: ev => {
          ev.currentTarget.focus();
          T(!w);
        },
        children: W.jsx(_n, {})
      })
    ]
  });

  return W.jsxs(W.Fragment, {
    children: [
      W.jsxs("div", {
        className: "feedGrid reelsFeedGrid",
        children: [
          W.jsxs("section", {
            className: "panel socFlow phonePanel reelsPanel",
            children: [
              W.jsxs("div", {
                className: "line spread reelsHeader",
                children: [
                  W.jsxs("div", {
                    className: "line",
                    children: [
                      W.jsx("span", { className: "socLogo", children: W.jsx(xs, {}) }),
                      W.jsxs("div", {
                        children: [
                          W.jsxs("b", { children: ["Kodera ", W.jsx("em", { children: "Reels" })] }),
                          W.jsxs("small", { children: [gl.length, " ", G("klip|clips"), localCount > 0 ? " · " + localCount + " " + G("yerel|local") : ""] })
                        ]
                      })
                    ]
                  }),
                  W.jsxs("div", {
                    className: "line reelsTools",
                    children: [
                      W.jsxs("div", {
                        className: "reelsModeSwitch",
                        role: "group",
                        "aria-label": G("Görüntü kaynağı|Media mode"),
                        children: [
                          W.jsx("button", {
                            type: "button",
                            className: mediaMode === "video" ? "active" : "",
                            "aria-pressed": mediaMode === "video",
                            onClick: () => setMediaMode("video"),
                            children: G("Video|Video")
                          }),
                          W.jsx("button", {
                            type: "button",
                            className: mediaMode === "canvas" ? "active" : "",
                            "aria-pressed": mediaMode === "canvas",
                            onClick: () => setMediaMode("canvas"),
                            children: G("Animasyon|Canvas")
                          })
                        ]
                      }),
                      W.jsxs("button", {
                        type: "button",
                        className: "reelsMiniBtn",
                        onClick: () => fileInputRef.current && fileInputRef.current.click(),
                        title: G("Cihazından MP4/WebM video ekle|Add local MP4/WebM video"),
                        children: [W.jsx(bc, {}), G("Video ekle|Add video")]
                      }),
                      W.jsx("input", {
                        ref: fileInputRef,
                        type: "file",
                        accept: "video/mp4,video/webm,video/quicktime,video/*",
                        multiple: !0,
                        hidden: !0,
                        "aria-label": G("Yerel video seç|Choose local video"),
                        onChange: handleLocalFiles
                      }),
                      W.jsxs("button", {
                        type: "button",
                        className: "reelsMiniBtn",
                        onClick: () => b(!0),
                        children: [W.jsx(sn, {}), G("Keşfet|Explore")]
                      })
                    ]
                  })
                ]
              }),
              uploadNotice &&
                W.jsxs("div", {
                  className: "reelsNotice",
                  role: "status",
                  children: [
                    W.jsx("span", { children: uploadNotice }),
                    localCount > 0 &&
                      W.jsx("button", {
                        type: "button",
                        className: "textAction",
                        onClick: () => {
                          window.__KODERA_REELS_CATALOG__ && window.__KODERA_REELS_CATALOG__.clearLocalClips();
                          setUploadNotice("");
                        },
                        children: G("Temizle|Clear")
                      })
                  ]
                }),
              W.jsx(
                "div",
                {
                  className: "theater reelsTheater " + (w ? "inCinema" : ""),
                  children: W.jsx(
                    mp,
                    {
                      clip: M,
                      onTime: o,
                      expanded: w,
                      mediaMode: mediaMode,
                      muted: muted,
                      onToggleMute: () => setMuted(vMuted => !vMuted),
                      onDoubleLike: () => c(!0),
                      onSwipeNext: advanceReel,
                      mediaVersion: mediaVer,
                      overlaySlot: reelsRail
                    },
                    p + "-" + M.id
                  )
                }
              ),
              W.jsxs("div", {
                className: "line creator reelsCreatorRow",
                children: [
                  W.jsx("span", { className: "authorImg", style: cp(M.topic), children: M.channel[0] }),
                  W.jsxs("div", {
                    className: "reelsCreatorInfo",
                    children: [
                      W.jsxs("b", { children: ["@", M.channel] }),
                      W.jsxs("small", { children: [M.age, " ", G("sa önce|h ago"), " · ", G("Popülerlik|Popularity"), " ", M.popular, "/100"] })
                    ]
                  }),
                  W.jsxs("button", {
                    type: "button",
                    className: "reelsFollowBtn " + (L.follows.has(M.who) ? "chosen" : ""),
                    "aria-pressed": L.follows.has(M.who),
                    onClick: () => f(d ? 0 : A.follows.has(M.who) ? -1 : 1),
                    children: [L.follows.has(M.who) ? W.jsx(H, {}) : W.jsx(Sa, {}), G(L.follows.has(M.who) ? "Takiptesin|Following" : "Takip et|Follow")]
                  }),
                  W.jsxs("button", {
                    type: "button",
                    className: "accent reelsNextBtn" + (guide.target === "next" ? " socStepHit" : ""),
                    "data-guide-target": guide.target === "next" ? "next" : void 0,
                    disabled: !I,
                    onClick: () => ie(4),
                    children: [G("Sonraki klip|Next clip"), W.jsx(F, {})]
                  })
                ]
              }),
              W.jsxs("div", {
                className: "reelsHintLine",
                children: [
                  W.jsx("small", {
                    children: G(
                      "Çift tıkla beğen · Yukarı kaydır, tekerlek çevir veya ↓ ile geç. Beğeni/kayıt için Sonraki klip'e bas.|Double-tap to like · Swipe up, scroll or press ↓. Use Next clip to confirm likes/saves."
                    )
                  }),
                  localCount > 0 &&
                    !uploadNotice &&
                    W.jsx("button", {
                      type: "button",
                      className: "textAction",
                      onClick: () => window.__KODERA_REELS_CATALOG__ && window.__KODERA_REELS_CATALOG__.clearLocalClips(),
                      children: G("Yerel videoları temizle|Clear local videos")
                    })
                ]
              })
            ]
          }),
          W.jsxs("aside", {
            className: "socFlow profileColumn",
            children: [
              W.jsxs("div", {
                className: "panel socFlow",
                children: [
                  W.jsxs("div", {
                    className: "line spread",
                    children: [W.jsxs("h3", { children: [W.jsx(D, {}), G("İlgi profilin|Your interests")] }), W.jsx(hp, {})]
                  }),
                  W.jsxs("div", {
                    className: "signalStrip",
                    style: cp(M.topic),
                    children: [
                      W.jsxs("div", { children: [W.jsx("small", { children: G("İzlenen|Watched") }), W.jsx("b", { children: K(a) })] }),
                      W.jsxs("div", { children: [W.jsx("small", { children: G("Konu|Topic") }), W.jsx("b", { children: G(fl[M.topic]) })] }),
                      W.jsxs("div", {
                        children: [
                          W.jsx("small", { children: G("Değişim|Change") }),
                          W.jsx("b", { children: sp(Math.round(L.scores[M.topic]) - Math.round(A.scores[M.topic])) })
                        ]
                      }),
                      W.jsxs("button", { onClick: () => g(!h), "aria-expanded": h, children: [G("Hesap|Math"), W.jsx(dt, {})] })
                    ]
                  }),
                  h &&
                    W.jsxs("div", {
                      className: "deltaCalc",
                      children: [
                        W.jsx("b", { children: G("Bu klibin sinyalleri|Signals for this clip") }),
                        Object.values(Cl(N)).map((val, idx) => W.jsxs("span", { children: [G(ip[idx]), " ", W.jsx("b", { children: sp(val) })] }, idx)),
                        W.jsx("small", {
                          children: G("İlgiyi 0–100 arasında tutuyoruz. Bir karar verince önizleme uygulanır.|Interest stays within 0–100. Commit a choice to apply the preview.")
                        })
                      ]
                    }),
                  W.jsx(_p, { before: A.scores, after: L.scores }),
                  W.jsx("small", { children: G("Çizgi önceki puanı gösterir. Renkli çubuk seçiminin önizlemesidir.|The marker shows the previous score. The bar previews your choice.") }),
                  W.jsxs("div", {
                    className: "line spread",
                    children: [
                      W.jsxs("button", {
                        type: "button",
                        disabled: !ae,
                        onClick: function () {
                          let prev = E.at(-1);
                          prev && (ne(prev.id), t({ trail: E.slice(0, -1), total: Math.max(0, e.total - 1) }));
                        },
                        className: "textAction",
                        children: [W.jsx(vc, {}), G("Geri al|Undo")]
                      }),
                      lastImpact
                        ? W.jsx("small", {
                            className: "socLastImpact",
                            role: "status",
                            children:
                              G("Son karar|Last") +
                              " (" +
                              ap(lastImpact.clip.id) +
                              " · " +
                              G(fl[lastImpact.topic]) +
                              "): " +
                              lastImpact.before +
                              " → " +
                              lastImpact.after +
                              " (" +
                              sp(lastImpact.delta) +
                              ")"
                          })
                        : W.jsx("small", { className: "socLastImpact", children: G("Tüm konular 40 ile başlar.|All topics start at 40.") })
                    ]
                  })
                ]
              }),
              W.jsxs("div", {
                className: "panel socFlow checkpoints",
                children: [
                  W.jsxs("div", {
                    className: "line spread",
                    children: [
                      W.jsxs("h3", { children: [W.jsx(oc, {}), G("Adım sırası|Step sequence")] }),
                      W.jsx("span", { className: "tag", children: Math.min(guide.uniq, 3) + "/3 " + G("klip|clips") })
                    ]
                  }),
                  W.jsx("ol", {
                    className: "socStepRail",
                    "aria-label": G("Görev adımları|Mission steps"),
                    children: guide.steps.map((stepObj, idx) =>
                      W.jsxs(
                        "li",
                        {
                          className: (stepObj.done ? "done " : "") + (stepObj.current ? "isCurrent" : ""),
                          "aria-current": stepObj.current ? "step" : void 0,
                          children: [
                            stepObj.done && W.jsx(H, {}),
                            W.jsx("span", { children: G(stepObj.label) }),
                            idx < guide.steps.length - 1 && W.jsx("em", { "aria-hidden": "true", children: "→" })
                          ]
                        },
                        stepObj.key
                      )
                    )
                  }),
                  gf(e, 0) && W.jsxs("button", { type: "button", onClick: () => n(1), children: [G("Süre deneyine geç|Try watch time"), W.jsx(F, {})] })
                ]
              })
            ]
          }),
          W.jsxs("section", {
            className: "panel socFlow queuePanel",
            children: [
              W.jsxs("div", {
                className: "line spread",
                children: [
                  W.jsxs("h3", { children: [W.jsx(ri, {}), G("Sıradaki|Up next")] }),
                  W.jsx("span", { className: "liveScore", children: G(I ? "Önizleme|Preview" : "Sıralama|Ranking") })
                ]
              }),
              W.jsx("select", {
                value: O,
                "aria-label": G("Akış algoritması|Feed algorithm"),
                onChange: ev => {
                  i(M.id);
                  t({ policy: +ev.target.value });
                },
                children: _l.map((label, idx) => W.jsx("option", { value: idx, children: G(label) }, idx))
              }),
              oe &&
                W.jsxs("button", {
                  className: "whyCurrent",
                  onClick: () => v(oe),
                  children: [W.jsx(bo, {}), G("Neden bu klip?|Why this clip?")]
                }),
              !oe && W.jsx("small", { children: G("Ekrandaki klip senin seçimin. Alttaki kartlar yeni kurala göre sıralandı.|You picked the current clip. The cards below use the selected rule.") }),
              (ae || I) && W.jsx(yp, { rows: I ? ee : jQueue, log: I ? P : E, policy: O, own: k, pending: I, currentId: M.id }),
              W.jsx("div", {
                className: "socList",
                children: ee.slice(0, 5).map((row, idx) => W.jsx(vp, { r: row, n: idx + 1, on: () => v(row) }, row.id))
              }),
              W.jsx("small", { children: G("Bir karta dokunarak puanın nasıl oluştuğunu gör.|Tap a card to see how its score was calculated.") }),
              W.jsxs("button", { onClick: () => n(3), children: [W.jsx(hs, {}), G("Kuralımı tasarla|Design my rules")] })
            ]
          })
        ]
      }),
      _ && W.jsx(gp, { row: _, policy: O, own: k, close: () => v(null) }),
      y &&
        W.jsx(Sd, {
          title: "Klipleri keşfet|Explore clips",
          size: "wide",
          kind: "tone3",
          close: () => b(!1),
          children: W.jsxs("div", {
            className: "social socFlow",
            children: [
              W.jsx("div", {
                className: "line",
                children: [-1, ...fl.keys(), 8].map(catIdx =>
                  W.jsx(
                    "button",
                    {
                      className: S === catIdx ? "accent" : "",
                      onClick: () => C(catIdx),
                      children: G(catIdx === -1 ? "Tümü|All" : catIdx === 8 ? "Kaydettiklerim|Saved" : fl[catIdx])
                    },
                    catIdx
                  )
                )
              }),
              W.jsx("small", {
                children: G(
                  "Klip seçince bekleyen kararın iptal edilir. Galeriyi gezmek puanını etkilemez. Kayıtlar son 50 kararı kapsar.|Choosing a clip clears pending changes. Browsing does not affect interest. Saved clips come from your last 50 actions."
                )
              }),
              W.jsx("div", {
                className: "clipLibrary",
                children: gl
                  .filter(item => S === -1 || item.topic === S || (S === 8 && E.some(tr => tr.id === item.id && tr.save)))
                  .map(item =>
                    W.jsxs(
                      "button",
                      {
                        onClick: () => ne(item.id),
                        children: [
                          W.jsx(pp, { clip: item }),
                          W.jsx("b", { children: G(item.title) }),
                          W.jsxs("small", {
                            children: [
                              ap(item.id),
                              " · ",
                              item.seconds,
                              " s",
                              window.__KODERA_REELS_CATALOG__ && window.__KODERA_REELS_CATALOG__.hasLocal(item.id) ? " · " + G("Yerel|Local") : ""
                            ]
                          })
                        ]
                      },
                      item.id
                    )
                  )
              }),
              S === 8 && !E.some(tr => tr.save) && W.jsx(q, { children: "Kaydet düğmesine bas, sonra Sonraki klip ile onayla.|Tap Save, then Next clip to confirm." })
            ]
          })
        })
    ]
  });
}
