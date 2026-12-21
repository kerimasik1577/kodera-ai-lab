/*
 * Kodera AI Lab — Lab 6: Yapay Beyin Stüdyosu (Neural Network & Deep Learning 3D Studio)
 *
 * Self-contained deterministic Multi-Layer Perceptron (MLP) engine running 100% offline:
 *   - Forward propagation, Binary Cross-Entropy loss, Backpropagation + Momentum + L2 regularization
 *   - 5 curated 2D datasets (Linear, XOR, Concentric Ring, Twin Spiral, Overfitting Noisy Exam)
 *   - Step-by-step single-sample forward/backprop inspector for visual 3D error wave explanations
 *   - 6 missions (4 core + 2 extra), 12 bilingual quiz questions, and Teacher Lesson Guide
 */
(function initKoderaNN() {
  function seededRand(seed) {
    var t = (seed >>> 0) + 1013904223;
    return function () {
      t = (Math.imul(t, 1664525) + 1013904223) >>> 0;
      return t / 4294967296;
    };
  }

  function clamp(v, lo, hi) {
    return v < lo ? lo : v > hi ? hi : v;
  }

  function sigmoid(z) {
    var c = clamp(z, -16, 16);
    return 1 / (1 + Math.exp(-c));
  }

  function actFn(name, z) {
    if (name === "relu") return z > 0 ? z : 0.06 * z;
    if (name === "sigmoid") return sigmoid(z);
    return Math.tanh(z);
  }

  function actDeriv(name, z, a) {
    if (name === "relu") return z > 0 ? 1 : 0.06;
    if (name === "sigmoid") return a * (1 - a);
    return 1 - a * a;
  }

  // Generate clean, visually crisp datasets in [-1, 1] x [-1, 1]
  function makeDatasets() {
    var r1 = seededRand(101);
    var linear = [];
    for (var i = 0; i < 16; i++) {
      linear.push({ x1: -0.78 + r1() * 0.62, x2: -0.76 + r1() * 0.68, y: 0 });
      linear.push({ x1: 0.16 + r1() * 0.64, x2: 0.12 + r1() * 0.68, y: 1 });
    }

    var r2 = seededRand(202);
    var xor = [];
    var quads = [
      [-0.56, -0.56, 0],
      [0.56, 0.56, 0],
      [-0.56, 0.56, 1],
      [0.56, -0.56, 1]
    ];
    for (var q = 0; q < quads.length; q++) {
      for (var k = 0; k < 8; k++) {
        xor.push({
          x1: clamp(quads[q][0] + (r2() - 0.5) * 0.44, -0.92, 0.92),
          x2: clamp(quads[q][1] + (r2() - 0.5) * 0.44, -0.92, 0.92),
          y: quads[q][2]
        });
      }
    }

    var r3 = seededRand(303);
    var ring = [];
    for (var j = 0; j < 18; j++) {
      var angIn = (j / 18) * Math.PI * 2 + r3() * 0.25;
      var radIn = 0.08 + r3() * 0.31;
      ring.push({ x1: Math.cos(angIn) * radIn, x2: Math.sin(angIn) * radIn, y: 1 });

      var angOut = (j / 18) * Math.PI * 2 + r3() * 0.22;
      var radOut = 0.68 + r3() * 0.24;
      ring.push({ x1: Math.cos(angOut) * radOut, x2: Math.sin(angOut) * radOut, y: 0 });
    }

    var r4 = seededRand(404);
    var spiral = [];
    for (var s = 0; s < 22; s++) {
      var frac = s / 21;
      var rad = 0.12 + frac * 0.78;
      var theta = frac * Math.PI * 2.15 + (r4() - 0.5) * 0.18;
      spiral.push({ x1: clamp(Math.cos(theta) * rad, -0.92, 0.92), x2: clamp(Math.sin(theta) * rad, -0.92, 0.92), y: 1 });
      spiral.push({
        x1: clamp(Math.cos(theta + Math.PI) * rad, -0.92, 0.92),
        x2: clamp(Math.sin(theta + Math.PI) * rad, -0.92, 0.92),
        y: 0
      });
    }

    // Overfitting dataset: 24 clean training points + 6 deliberate mislabeled outliers,
    // evaluated against 30 clean unseen exam points on true boundary (x1 + 0.65 * x2 > 0)
    var r5 = seededRand(505);
    var noisyTrain = [];
    var noisyTest = [];
    function trueLabel(x1, x2) {
      return x1 + 0.65 * x2 > 0 ? 1 : 0;
    }
    var cleanCoords = [
      [-0.82, -0.58], [-0.72, 0.15], [-0.55, -0.78], [-0.46, -0.22],
      [-0.38, 0.42], [-0.28, -0.68], [-0.18, -0.18], [-0.62, 0.62],
      [-0.84, -0.05], [-0.32, 0.16], [-0.14, -0.55], [-0.64, -0.35],
      [0.82, 0.58], [0.74, -0.18], [0.56, 0.76], [0.46, 0.24],
      [0.36, -0.44], [0.28, 0.66], [0.18, 0.22], [0.64, -0.58],
      [0.84, 0.08], [0.34, -0.14], [0.16, 0.56], [0.62, 0.34]
    ];
    for (var ci = 0; ci < cleanCoords.length; ci++) {
      var px = cleanCoords[ci][0];
      var py = cleanCoords[ci][1];
      noisyTrain.push({ x1: px, x2: py, y: trueLabel(px, py), noisy: false });
    }
    // 8 deliberate mislabeled outlier traps placed where unseen test points also lie
    var outliers = [
      [-0.58, -0.12, 1],
      [-0.26, -0.42, 1],
      [-0.68, 0.34, 1],
      [-0.42, -0.58, 1],
      [0.58, 0.12, 0],
      [0.28, 0.44, 0],
      [0.66, -0.28, 0],
      [0.44, 0.56, 0]
    ];
    for (var oi = 0; oi < outliers.length; oi++) {
      noisyTrain.push({ x1: outliers[oi][0], x2: outliers[oi][1], y: outliers[oi][2], noisy: true });
    }

    // 32 clean unseen exam points spread across the entire domain
    for (var ti = 0; ti < 32; ti++) {
      var tx = -0.86 + r5() * 1.72;
      var ty = -0.86 + r5() * 1.72;
      if (Math.abs(tx + 0.65 * ty) < 0.14) tx += tx >= 0 ? 0.18 : -0.18;
      tx = clamp(tx, -0.9, 0.9);
      noisyTest.push({ x1: tx, x2: ty, y: trueLabel(tx, ty), noisy: false });
    }

    return {
      linear: {
        id: "linear",
        name: "Çift küme|Two clusters",
        desc: "Tek bir düz çizgiyle ayrılabilen iki veri grubu.|Two groups separable by a single straight boundary.",
        data: linear
      },
      xor: {
        id: "xor",
        name: "Çapraz XOR|Cross XOR",
        desc: "Düz çizgiyle çözülemez! Gizli katman şarttır.|Impossible with one line! Requires a hidden layer.",
        data: xor
      },
      ring: {
        id: "ring",
        name: "İç içe halka|Concentric ring",
        desc: "Merkezdeki mavi çekirdeği mercan halka sarar.|A cyan core surrounded by an outer coral ring.",
        data: ring
      },
      spiral: {
        id: "spiral",
        name: "Galaksi sarmalı|Twin spiral",
        desc: "Derin iki gizli katman gerektiren sarmal örüntü.|Swirling pattern that showcases deep hidden layers.",
        data: spiral
      },
      noisy: {
        id: "noisy",
        name: "Gürültülü sınav|Noisy exam",
        desc: "Eğitim verisinde 8 hatalı etiketli gürültü noktası gizli.|Contains 8 mislabeled noisy outliers in the training set.",
        data: noisyTrain,
        test: noisyTest
      }
    };
  }

  var DATASETS = makeDatasets();

  function createNetwork(sizes, act, seed) {
    var rand = seededRand(seed || 77);
    var layers = [];
    for (var l = 0; l < sizes.length - 1; l++) {
      var fanIn = sizes[l];
      var fanOut = sizes[l + 1];
      var scale = act === "relu" ? Math.sqrt(2 / fanIn) : Math.sqrt(2.4 / (fanIn + fanOut));
      var W = [];
      var mW = [];
      var vW = [];
      var b = [];
      var mb = [];
      var vb = [];
      for (var o = 0; o < fanOut; o++) {
        var row = [];
        var mrow = [];
        var vrow = [];
        for (var i = 0; i < fanIn; i++) {
          row.push(+(((rand() * 2 - 1) * scale * 1.25)).toFixed(4));
          mrow.push(0);
          vrow.push(0);
        }
        W.push(row);
        mW.push(mrow);
        vW.push(vrow);
        b.push(+(((rand() * 2 - 1) * 0.3)).toFixed(4));
        mb.push(0);
        vb.push(0);
      }
      layers.push({ W: W, b: b, mW: mW, vW: vW, mb: mb, vb: vb });
    }
    return {
      sizes: sizes.slice(),
      act: act || "tanh",
      layers: layers,
      epoch: 0,
      step: 0,
      lossHistory: [],
      accHistory: [],
      testAccHistory: []
    };
  }

  function cloneNetwork(net) {
    return {
      sizes: net.sizes.slice(),
      act: net.act,
      epoch: net.epoch,
      step: net.step || 0,
      lossHistory: net.lossHistory.slice(),
      accHistory: net.accHistory.slice(),
      testAccHistory: net.testAccHistory.slice(),
      layers: net.layers.map(function (ly) {
        return {
          W: ly.W.map(function (r) { return r.slice(); }),
          b: ly.b.slice(),
          mW: ly.mW.map(function (r) { return r.slice(); }),
          vW: ly.vW.map(function (r) { return r.slice(); }),
          mb: ly.mb.slice(),
          vb: ly.vb.slice()
        };
      })
    };
  }

  function forward(net, x1, x2) {
    var acts = [[x1, x2]];
    var zs = [];
    var cur = [x1, x2];
    var L = net.layers.length;
    for (var l = 0; l < L; l++) {
      var ly = net.layers[l];
      var isOut = l === L - 1;
      var zVec = [];
      var aVec = [];
      for (var o = 0; o < ly.b.length; o++) {
        var sum = ly.b[o];
        var wRow = ly.W[o];
        for (var i = 0; i < cur.length; i++) {
          sum += wRow[i] * cur[i];
        }
        zVec.push(sum);
        aVec.push(isOut ? sigmoid(sum) : actFn(net.act, sum));
      }
      zs.push(zVec);
      acts.push(aVec);
      cur = aVec;
    }
    return { acts: acts, zs: zs, prob: cur[0] };
  }

  function evaluate(net, data) {
    if (!data || !data.length) return { loss: 0, acc: 0, correct: 0, total: 0 };
    var totalLoss = 0;
    var correct = 0;
    for (var i = 0; i < data.length; i++) {
      var pt = data[i];
      var p = clamp(forward(net, pt.x1, pt.x2).prob, 1e-6, 1 - 1e-6);
      totalLoss += -(pt.y * Math.log(p) + (1 - pt.y) * Math.log(1 - p));
      if ((p >= 0.5 ? 1 : 0) === pt.y) correct++;
    }
    return {
      loss: +(totalLoss / data.length).toFixed(4),
      acc: Math.round((correct / data.length) * 100),
      correct: correct,
      total: data.length
    };
  }

  function trainEpochs(net, data, epochs, opts) {
    var cfg = Object.assign({ lr: 0.08, l2: 0, testData: null }, opts || {});
    var model = cloneNetwork(net);
    if (!data || !data.length) return { net: model, train: evaluate(model, data), test: null, layerGrads: [] };

    var L = model.layers.length;
    var n = data.length;
    var lastLayerGrads = new Array(L).fill(0);
    var b1 = 0.88;
    var b2 = 0.992;
    var eps = 1e-7;

    for (var ep = 0; ep < epochs; ep++) {
      var dW = [];
      var db = [];
      for (var l = 0; l < L; l++) {
        var rows = model.layers[l].W.length;
        var cols = model.layers[l].W[0].length;
        dW.push(Array.from({ length: rows }, function () { return new Array(cols).fill(0); }));
        db.push(new Array(rows).fill(0));
      }

      var lossSum = 0;
      var correct = 0;

      for (var idx = 0; idx < n; idx++) {
        var pt = data[idx];
        var fwd = forward(model, pt.x1, pt.x2);
        var p = clamp(fwd.prob, 1e-6, 1 - 1e-6);
        lossSum += -(pt.y * Math.log(p) + (1 - pt.y) * Math.log(1 - p));
        if ((p >= 0.5 ? 1 : 0) === pt.y) correct++;

        // Backpropagation from output to first layer
        var delta = [fwd.prob - pt.y];
        for (var layerIdx = L - 1; layerIdx >= 0; layerIdx--) {
          var prevA = fwd.acts[layerIdx];
          var curW = model.layers[layerIdx].W;
          for (var o = 0; o < delta.length; o++) {
            db[layerIdx][o] += delta[o];
            for (var inp = 0; inp < prevA.length; inp++) {
              dW[layerIdx][o][inp] += delta[o] * prevA[inp];
            }
          }
          if (layerIdx > 0) {
            var nextDelta = new Array(prevA.length).fill(0);
            for (var inp2 = 0; inp2 < prevA.length; inp2++) {
              var s = 0;
              for (var o2 = 0; o2 < delta.length; o2++) {
                s += curW[o2][inp2] * delta[o2];
              }
              nextDelta[inp2] = s * actDeriv(model.act, fwd.zs[layerIdx - 1][inp2], prevA[inp2]);
            }
            delta = nextDelta;
          }
        }
      }

      // Adam update + L2 weight decay
      model.step = (model.step || 0) + 1;
      var b1Corr = 1 - Math.pow(b1, model.step);
      var b2Corr = 1 - Math.pow(b2, model.step);

      for (var u = 0; u < L; u++) {
        var ly = model.layers[u];
        var gradMagSum = 0;
        var gradCount = 0;
        for (var o3 = 0; o3 < ly.W.length; o3++) {
          var gbVal = clamp(db[u][o3] / n, -5, 5);
          ly.mb[o3] = b1 * ly.mb[o3] + (1 - b1) * gbVal;
          ly.vb[o3] = b2 * ly.vb[o3] + (1 - b2) * gbVal * gbVal;
          var mbHat = ly.mb[o3] / b1Corr;
          var vbHat = ly.vb[o3] / b2Corr;
          ly.b[o3] = clamp(ly.b[o3] - (cfg.lr * mbHat) / (Math.sqrt(vbHat) + eps), -16, 16);

          for (var i3 = 0; i3 < ly.W[o3].length; i3++) {
            var gwVal = clamp(dW[u][o3][i3] / n + cfg.l2 * ly.W[o3][i3], -5, 5);
            gradMagSum += Math.abs(gwVal);
            gradCount++;
            ly.mW[o3][i3] = b1 * ly.mW[o3][i3] + (1 - b1) * gwVal;
            ly.vW[o3][i3] = b2 * ly.vW[o3][i3] + (1 - b2) * gwVal * gwVal;
            var mHat = ly.mW[o3][i3] / b1Corr;
            var vHat = ly.vW[o3][i3] / b2Corr;
            ly.W[o3][i3] = clamp(ly.W[o3][i3] - (cfg.lr * mHat) / (Math.sqrt(vHat) + eps), -16, 16);
          }
        }
        lastLayerGrads[u] = gradCount ? +(gradMagSum / gradCount).toFixed(4) : 0;
      }

      model.epoch++;
      var epLoss = +(lossSum / n).toFixed(4);
      var epAcc = Math.round((correct / n) * 100);
      model.lossHistory.push(epLoss);
      model.accHistory.push(epAcc);
      if (cfg.testData) {
        model.testAccHistory.push(evaluate(model, cfg.testData).acc);
      }
      if (model.lossHistory.length > 260) {
        model.lossHistory = model.lossHistory.slice(-260);
        model.accHistory = model.accHistory.slice(-260);
        if (model.testAccHistory.length > 260) model.testAccHistory = model.testAccHistory.slice(-260);
      }
    }

    var trainEval = evaluate(model, data);
    var testEval = cfg.testData ? evaluate(model, cfg.testData) : null;
    return { net: model, train: trainEval, test: testEval, layerGrads: lastLayerGrads };
  }

  // Single-sample forward + backpropagation step for Mission 2 ("Geri yayılım")
  function inspectSampleBackprop(net, sample, lr) {
    var rate = lr || 0.35;
    var beforeFwd = forward(net, sample.x1, sample.x2);
    var pBefore = clamp(beforeFwd.prob, 1e-6, 1 - 1e-6);
    var lossBefore = -(sample.y * Math.log(pBefore) + (1 - sample.y) * Math.log(1 - pBefore));
    var err = beforeFwd.prob - sample.y;

    var updated = cloneNetwork(net);
    var L = updated.layers.length;
    var changes = [];
    var delta = [err];

    for (var l = L - 1; l >= 0; l--) {
      var prevA = beforeFwd.acts[l];
      var origW = net.layers[l].W;
      var newLy = updated.layers[l];
      for (var o = 0; o < delta.length; o++) {
        var bStep = clamp(-rate * delta[o], -1.8, 1.8);
        newLy.b[o] = clamp(newLy.b[o] + bStep, -12, 12);
        for (var inp = 0; inp < prevA.length; inp++) {
          var gw = delta[o] * prevA[inp];
          var step = clamp(-rate * gw, -1.8, 1.8);
          var prevVal = origW[o][inp];
          var nextVal = clamp(prevVal + step, -12, 12);
          newLy.W[o][inp] = nextVal;
          changes.push({
            layer: l,
            from: inp,
            to: o,
            before: +prevVal.toFixed(2),
            after: +nextVal.toFixed(2),
            delta: +(nextVal - prevVal).toFixed(3),
            absDelta: Math.abs(nextVal - prevVal)
          });
        }
      }
      if (l > 0) {
        var nextDelta = new Array(prevA.length).fill(0);
        for (var inp2 = 0; inp2 < prevA.length; inp2++) {
          var s = 0;
          for (var o2 = 0; o2 < delta.length; o2++) {
            s += origW[o2][inp2] * delta[o2];
          }
          nextDelta[inp2] = s * actDeriv(net.act, beforeFwd.zs[l - 1][inp2], prevA[inp2]);
        }
        delta = nextDelta;
      }
    }

    updated.epoch++;
    var afterFwd = forward(updated, sample.x1, sample.x2);
    var pAfter = clamp(afterFwd.prob, 1e-6, 1 - 1e-6);
    var lossAfter = -(sample.y * Math.log(pAfter) + (1 - sample.y) * Math.log(1 - pAfter));

    changes.sort(function (a, b) { return b.absDelta - a.absDelta; });

    return {
      beforeFwd: beforeFwd,
      afterFwd: afterFwd,
      updatedNet: updated,
      probBefore: Math.round(beforeFwd.prob * 100),
      probAfter: Math.round(afterFwd.prob * 100),
      lossBefore: +lossBefore.toFixed(3),
      lossAfter: +lossAfter.toFixed(3),
      error: +err.toFixed(3),
      topChanges: changes.slice(0, 4)
    };
  }

  // Evaluate 2D decision surface grid (res x res) for real-time 3D Decision Mountain
  function computeSurface(net, res) {
    var N = res || 18;
    var vals = new Float32Array(N * N);
    for (var iz = 0; iz < N; iz++) {
      var x2 = -1 + (iz / (N - 1)) * 2;
      for (var ix = 0; ix < N; ix++) {
        var x1 = -1 + (ix / (N - 1)) * 2;
        vals[iz * N + ix] = forward(net, x1, x2).prob;
      }
    }
    return { res: N, values: vals };
  }

  // 3D Clay Diorama Cover & Transparent 3D Gold-Sapphire Enamel Badge (embedded at build time)
  var NN_COVER_SVG = "__KODERA_NN_COVER_WEBP__";
  var NN_BADGE_SVG = "__KODERA_NN_BADGE_WEBP__";

  // 4 core missions + 2 extra experiments (exact hf[] schema: [title, task, question, hint])
  var NN_MISSIONS = [
    [
      "İlk nöron|First neuron",
      "Tek nöronun ağırlıklarını (w₁, w₂) ve eşiğini (b) ayarla ya da eğiterek 3B karar yüzeyini bük ve en az %90 doğruluğa ulaş.|Tune a single neuron’s weights (w₁, w₂) and bias (b) or train it to tilt the 3D decision surface to 90%+ accuracy.",
      "Bir nöronun ağırlıklarını değiştirmek 3B karar yüzeyini nasıl etkiliyor?|How does changing a neuron’s weights affect the 3D decision surface?",
      "Kaydırıcıları oyna ya da '+30 adım eğit' düğmesine bas; 3B sinapsların kalınlaşıp renk değiştirmesini izle.|Move the sliders or click '+30 epochs' and watch the 3D synapses thicken and shift colour."
    ],
    [
      "Gizli katman|Hidden layer",
      "Çapraz XOR deseninde önce 0 gizli katmanlı ağı dene, sonra gizli katman ekleyip 3B karar yüzeyini bükerek %95+ doğruluğa ulaş.|Try 0 hidden layers on Cross XOR first, then add a hidden layer to bend the 3D surface past 95% accuracy.",
      "Tek bir düzlem neden çapraz XOR noktalarını ayıramadı?|Why could a single flat plane not separate the Cross XOR points?",
      "Önce tahminini seç, '0 gizli katmanla dene'ye basıp neden %50'de kaldığını gör; sonra 'Gizli katman ekle (6 nöron)' ile eğit.|Pick your prediction, run 'Try 0 hidden layers' to see it stall at 50%, then add 6 hidden neurons and train."
    ],
    [
      "Geri yayılım|Backprop",
      "Bir veri noktası seçip önce 'İleri geçiş' ile tahmini gör, sonra 'Geri yayılım' ile 3B hata dalgasının ağırlıkları nasıl düzelttiğini izle.|Pick a sample point, run 'Forward pass' to see its prediction, then trigger 'Backprop' to watch the 3D error wave update weights.",
      "Geri yayılım sırasında hangi sinaps bağlantıları daha çok güncellenir?|Which synapse weights change the most during backpropagation?",
      "En az 2 kez 'İleri geçiş → Geri yayılım' adımını uygula ve öğrenme hızı (η) deneyini çalıştır.|Run 'Forward → Backprop' at least twice and test the learning rate (η) comparison."
    ],
    [
      "Aşırı öğrenme|Overfitting",
      "Gürültülü sınavda dev ağın (8+8) çalışma ve gerçek sınav (test) puanlarını karşılaştır. Ardından ağı sadeleştirerek (3 nöron) veya L2 açarak testte %90+ al.|Compare study vs unseen test scores on the noisy exam for the Huge net (8+8), then simplify to 3 neurons or enable L2 to reach 90%+ on test.",
      "Çalışma puanı yüksek ama gerçek sınav puanı düşük kalan bir yapay beyin ne yapmış olabilir?|What happens when a neural net scores high on study examples yet drops on the real unseen exam?",
      "Önce Dev beyin (8+8) ile eğitip çalışma ve test puanları arasındaki farkı gör; sonra 'Sade beyin (3 nöron)' seç veya 'Tepeyi yumuşat (L2)' açıp tekrar eğit.|Train the Huge net (8+8) first to inspect the train-vs-test gap, then switch to 'Simple (3)' or enable 'Smooth (L2)' and retrain."
    ],
    [
      "Kendi verim|My data",
      "3B yüzeye tıklayarak kendi Mavi ve Mercan veri noktalarını yerleştir, katman mimarini seç ve özel yapay beynini %85+ doğruluğa eğit.|Click the 3D surface to plant your own Cyan and Coral data spheres, choose an architecture and train past 85% accuracy.",
      "Kendi çizdiğin karmaşık bir desende gizli katman sayısını artırmak neyi değiştirdi?|How did adding hidden layers change learning on your own custom pattern?",
      "En az 4 yeni nokta ekle (Mavi/Mercan fırçasıyla 3B yüzeye tıkla), sonra '60 adım eğit'e bas.|Place at least 4 custom points on the 3D surface, then press 'Train 60 epochs'."
    ],
    [
      "Ağ düellosu|Net duel",
      "Aynı zorlu veri setinde Sığ (0 gizli katman) ve Derin (6+4 nöron) iki yapay beyni yan yana 3B yarıştır ve soruyu yanıtla.|Race a Shallow (0 hidden) vs Deep (6+4 neurons) neural network side-by-side in 3D on the same dataset and answer the question.",
      "Aynı veri setinde katman derinliği kayıp eğrisini ve 3B karar dağını nasıl değiştirdi?|How did network depth change the loss curve and 3D decision mountain on the same dataset?",
      "Veri setini (Halka veya Sarmal) seç, '120 adım yarıştır'a bas ve alttaki karşılaştırma sorusunu yanıtla.|Choose Ring or Spiral, press 'Race 120 epochs' and answer the comparison question below."
    ]
  ];

  // 12 bilingual quiz questions ([question, correct, wrong1, wrong2, explanation])
  var NN_QUIZZES = [
    [
      "Yapay sinir ağında bir nöronun ağırlığı (weight) ne işe yarar?|What does a neuron’s weight do in a neural network?",
      "Gelen girdinin karar üzerindeki etkisini ve yönünü belirler.|It scales how strongly and in which direction an input affects the output.",
      "Ekranın çözünürlüğünü değiştirir.|It changes the screen resolution.",
      "Veri kümesindeki bütün noktaları siler.|It deletes all points in the dataset.",
      "Pozitif büyük ağırlık girdiyi güçlendirir, negatif ağırlık ters yönde bastırır.|Large positive weights amplify an input; negative weights push the output the opposite way."
    ],
    [
      "Tek nöronlu (0 gizli katmanlı) bir ağ neden Çapraz XOR desenini %100 çözemez?|Why can a single neuron (0 hidden layers) not solve the Cross XOR pattern?",
      "Tek nöron yalnızca düz bir çizgi/düzlem çizebilir; XOR için eğri/bükümlü sınır gerekir.|A single neuron can only form a flat linear boundary; XOR needs a curved boundary.",
      "XOR verisinde hiç sayı yoktur.|XOR data contains no numbers.",
      "Tek nöron yalnızca renkli fotoğraflarda çalışır.|A single neuron only works on colour photos.",
      "Gizli katman + doğrusal olmayan aktivasyon fonksiyonu, karar yüzeyini bükerek XOR’u çözer.|Hidden layers with nonlinear activations bend the decision surface to separate XOR."
    ],
    [
      "Geri yayılım (backpropagation) algoritmasının temel görevi nedir?|What is the core job of backpropagation?",
      "Çıktıdaki hatayı geriye doğru taşıyıp her ağırlığın ne kadar düzeltileceğini hesaplamak|Propagating output error backward to compute how each weight should be adjusted",
      "Ağdaki tüm gizli nöronları kapatmak|Turning off all hidden neurons",
      "Sadece rastgele tahmin üretmek|Generating purely random guesses",
      "Geri yayılım zincir kuralıyla hataya en çok sebep olan bağlantıları bulup günceller.|Backpropagation uses the chain rule to assign blame and update weights to reduce loss."
    ],
    [
      "Kayıp (loss) değerinin eğitim boyunca düşmesi ne anlama gelir?|What does a falling loss value during training mean?",
      "Ağın tahminlerinin gerçek etiketlere giderek daha çok yaklaştığı|The network’s predictions are getting closer to the true labels",
      "Ağın giderek daha çok hata yaptığı|The network is making more mistakes",
      "Bilgisayarın pilinin azaldığı|The computer battery is draining",
      "Düşük kayıp, tahmin olasılıklarının doğru sınıfa daha yüksek güvenle yaklaştığını gösterir.|Lower loss means predicted probabilities align better with the ground-truth labels."
    ],
    [
      "Aşırı öğrenme (overfitting) ne zaman ortaya çıkar?|When does overfitting occur?",
      "Ağ, eğitim verisindeki gürültüyü ezberleyip yeni test verisinde başarısız olduğunda|When the network memorises training noise and performs poorly on unseen test data",
      "Ağ hiç eğitilmeden çalıştırıldığında|When the network is run before any training",
      "Veri kümesi çok temiz ve büyük olduğunda|When the dataset is very clean and large",
      "İyi bir yapay zekâ ezberlemez; görmediği test örneklerinde de genelleme yapar.|A good model generalises to unseen test examples rather than memorising noisy points."
    ],
    [
      "L2 düzenlileştirme (regularization) ağı nasıl iyileştirir?|How does L2 regularization help a neural network?",
      "Ağırlıkların aşırı büyümesini frenleyerek karar yüzeyini pürüzsüzleştirir.|It penalises overly large weights to keep the decision boundary smooth.",
      "Veri noktalarının etiketlerini rastgele değiştirir.|It randomly flips labels of data points.",
      "Eğitim verisini tamamen gizler.|It hides the entire training dataset.",
      "Daha küçük, dengeli ağırlıklar gürültüye aşırı tepki verilmesini önler.|Smaller, balanced weights prevent spiky memorisation around noisy outliers."
    ],
    [
      "Öğrenme hızı (η) çok aşırı yüksek seçilirse ne olabilir?|What can happen if the learning rate (η) is set way too high?",
      "Ağırlık güncellemeleri hedefi aşıp zıplar, kayıp dengesizleşebilir.|Weight updates overshoot the minimum and loss can bounce wildly.",
      "Ağ sıfır adımda mükemmel sonucu bulur.|The network finds the perfect solution in zero steps.",
      "Tüm nöronlar aynı sabit sayıya dönüşür.|All neurons turn into the same constant number.",
      "Çok büyük adımlar vadinin dibine inmek yerine iki yamaç arasında sıçrar.|Oversized steps bounce across the loss valley instead of converging smoothly."
    ],
    [
      "Aktivasyon fonksiyonu (Tanh / ReLU) olmasaydı çok katmanlı bir ağ nasıl davranırdı?|How would a multi-layer network behave without nonlinear activations (Tanh / ReLU)?",
      "Kaç katman olursa olsun yalnızca tek bir düz çizgi gibi davranırdı.|No matter how many layers it has, it would collapse to a single linear line.",
      "Sınırsız karmaşıklıkta şekiller çizerdi.|It would draw infinitely complex curves.",
      "Hiç çarpma işlemi yapmazdı.|It would perform no multiplications.",
      "Doğrusal işlemlerin bileşimi yine doğrusaldır; eğrilik aktivasyon fonksiyonundan gelir.|Composing linear functions stays linear; nonlinearity comes from activation functions."
    ],
    [
      "Eşik değeri (bias, b) bir nöronda neyi kaydırır?|What does the bias (b) shift in a neuron?",
      "Karar sınırını orijinden uzaklaştırarak sağa, sola, yukarı veya aşağı kaydırır.|It shifts the decision boundary away from the origin.",
      "Sadece sinir ağının adını değiştirir.|It only changes the network’s name.",
      "Girdi sayısını iki katına çıkarır.|It doubles the number of inputs.",
      "Bias olmadan tek nöronun karar çizgisi hep (0,0) noktasından geçmek zorunda kalır.|Without bias, a single neuron’s boundary is forced to pass through the origin (0,0)."
    ],
    [
      "Bir modelin gerçekten öğrendiğini ölçmek için neden ayrı bir test (sınav) kümesi kullanırız?|Why do we evaluate a trained network on a separate unseen test set?",
      "Ezberleme ile gerçek genelleme arasındaki farkı görebilmek için|To distinguish true generalisation from memorising training examples",
      "Eğitimi daha yavaş hale getirmek için|To make training slower",
      "Grafikte daha fazla renk göstermek için|To display more colours on the chart",
      "Modelin daha önce hiç görmediği örneklerdeki doğruluğu gerçek başarısını gösterir.|Accuracy on unseen data reveals whether the model learned the underlying pattern."
    ],
    [
      "İç içe halka veya sarmal gibi karmaşık bir desende derinlik (gizli katman) neden işe yarar?|Why does depth (hidden layers) help on complex patterns like rings or spirals?",
      "İlk katman basit kenar/bölge özellikleri çıkarır, sonraki katman bunları birleştirip büker.|Early layers detect simple regions that deeper layers combine into curved boundaries.",
      "Derin ağlar veriye hiç bakmaz.|Deep networks ignore the data.",
      "Sadece daha fazla rastgele sayı üretir.|It only produces more random numbers.",
      "Hiyerarşik özellik birleştirme derin öğrenmenin temel gücüdür.|Hierarchical feature composition is the core strength of deep learning."
    ],
    [
      "İleri geçiş (forward pass) sırasında veri hangi yönde akar?|In which direction does data flow during a forward pass?",
      "Girdi nöronlarından gizli katmanlara, oradan çıktı tahminine doğru|From input neurons through hidden layers to the output prediction",
      "Çıktıdan girdiye doğru geriye|Backward from output to input",
      "Yalnızca çıktı katmanının kendi içinde|Only inside the output layer",
      "İleri geçiş tahmin üretir; ardından hata hesaplanıp geri yayılım ile ağırlıklar güncellenir.|Forward pass produces a prediction; backpropagation then sends error backward to update weights."
    ]
  ];

  var NN_TEACHER_GUIDE = {
    target:
      "Öğrenci, yapay sinir ağlarında ağırlık, eşik (bias), gizli katman, geri yayılım ve aşırı öğrenme kavramlarını 3B karar yüzeyi üzerinde deneyle açıklar.|Explain weights, bias, hidden layers, backpropagation and overfitting using 3D decision surface experiments.",
    prep:
      "Önce 'İlk nöron'da ağırlık kaydırıcılarının 3B düzlemi nasıl eğdiğini gösterin; ardından 'Gizli katman'da XOR sürprizini sınıfla tahmin edin.|Demonstrate how weights tilt the 3D plane in First neuron, then predict the XOR outcome together in Hidden layer.",
    hook:
      "Tek bir yapay nöron sadece düz bir çizgi çizebiliyorsa, yapay zekâ sarmal veya yüz gibi karmaşık şekilleri nasıl tanıyabiliyor?|If a single artificial neuron can only draw a straight line, how can AI recognise spirals or faces?",
    plan: [
      "İlk nöron sekmesinde w₁, w₂ ve b kaydırıcılarıyla öğrencilerin 3B düzlemi elle ayarlayıp %90+ doğruluk denemesi yapmasını sağlayın.|Have students manually tilt the 3D plane with w₁, w₂ and b in First neuron to reach 90%+.",
      "Gizli katman sekmesinde XOR desenini gösterin: 0 gizli katmanlı ağın %50'de tıkanacağını sınıfa tahmin ettirin.|Show Cross XOR in Hidden layer and have students predict whether 0 hidden layers can solve it.",
      "6 gizli nöron ekleyip 3B karar yüzeyinin bir eyer/dağ gibi bükülerek %95+ doğruluğa çıkmasını canlı izletin.|Add 6 hidden neurons and watch the 3D decision surface bend like a saddle to reach 95%+.",
      "Geri yayılım sekmesinde bir noktayı seçtirip 'İleri geçiş' (mavi akış) ve 'Geri yayılım' (kırmızı-altın hata dalgası) adımlarını tek tek uygulatın.|Step through Forward (cyan wave) and Backprop (crimson-gold wave) on a single point.",
      "Aşırı öğrenme sekmesinde dev (8+8) ağın gürültülü noktaları ezberleyip test sınavında nasıl düştüğünü tartışın.|Discuss why the large 8+8 net memorises noisy outliers and drops on the unseen exam.",
      "L2 düzenlileştirme veya daha sade mimariyle 3B yüzeyin pürüzsüzleşip test puanının yükselmesini kaydettirin.|Record how simplifying the net or enabling L2 smooths the 3D surface and boosts test accuracy.",
      "Kendi verim bölümünde öğrencilerin 3B yüzeye kendi noktalarını koyup özel yapay beyinlerini eğitmelerini sağlayın.|Let students plant custom 3D points in My data and train their own neural brain.",
      "Ağ düellosu ve kısa test (12 soru) ile dersi özetleyin.|Wrap up with Net duel and the 12-question quiz."
    ],
    variable: "Gizli katman/nöron sayısı, öğrenme hızı (η) ve L2 düzenlileştirme|Hidden layers/neurons, learning rate (η) and L2 regularization",
    control: "Aynı veri kümesi, başlangıç tohumu ve eğitim adım sayısı|Same dataset, random seed and epoch count",
    rows: ["A · Sığ ağ (0 gizli)|A · Shallow (0 hidden)", "B · Derin ağ (6+4 nöron)|B · Deep (6+4 neurons)"],
    cols: ["Eğitim doğruluğu|Train accuracy", "Son kayıp|Final loss", "3B yüzey şekli|3D surface shape"],
    why: "Aşırı öğrenme deneyinde neden eğitim puanı yerine görmediği test puanına baktık?|Why did we judge the model by unseen test accuracy instead of training accuracy in Overfitting?",
    challenge: "Kendi verim sekmesinde düz çizgiyle ayrılmayan bir desen çiz ve en az %90 doğruluk veren en sade ağı bul.|Draw a non-linearly separable pattern in My data and find the smallest architecture that hits 90%+.",
    exit: "Geri yayılım olmasaydı bir yapay sinir ağı kendi ağırlıklarını nasıl iyileştirebilirdi?|Without backpropagation, how could a neural network improve its weights?",
    answer:
      "Geri yayılım olmadan ağ hangi ağırlığın hataya ne kadar yol açtığını bilemez, yalnızca kör rastgele deneme yapabilirdi. Geri yayılım hatayı katman katman geriye iletip verimli düzeltme sağlar.|Without backpropagation, the network wouldn’t know which weights caused the error and could only guess blindly. Backprop sends error gradients backward for targeted updates.",
    pitfall:
      "Yapay nöronlar biyolojik beyin hücrelerinin birebir kopyası değildir; ağırlıklı çarpım, toplama ve aktivasyon uygulayan matematiksel fonksiyonlardır.|Artificial neurons are not literal biological cells; they are mathematical weighted-sum and activation functions.",
    lower: "İlk nöron sekmesinde mavi ve mercan topları ayıran 3B tepenin hangi kaydırıcıyla döndüğünü birlikte keşfedin.|Explore in First neuron which slider rotates the 3D hill separating cyan and coral spheres.",
    upper: "Geri yayılım sekmesinde η=0.05 ile η=2.20 farkını kayıp grafiği ve ağırlık değişimi (Δw) üzerinden yorumlatın.|Compare η=0.05 vs η=2.20 using the loss curve and exact weight deltas (Δw)."
  };

  function nnInitState() {
    return {
      epochs: 0,
      bestAcc: 0,
      firstDone: false,
      layersDone: false,
      backpropSteps: 0,
      overfitFixed: false,
      testAcc: 0,
      customAcc: 0,
      duelDone: false
    };
  }

  window.__KODERA_NN__ = {
    DATASETS: DATASETS,
    createNetwork: createNetwork,
    cloneNetwork: cloneNetwork,
    forward: forward,
    evaluate: evaluate,
    trainEpochs: trainEpochs,
    inspectSampleBackprop: inspectSampleBackprop,
    computeSurface: computeSurface,
    NN_COVER_SVG: NN_COVER_SVG,
    NN_BADGE_SVG: NN_BADGE_SVG,
    NN_MISSIONS: NN_MISSIONS,
    NN_QUIZZES: NN_QUIZZES,
    NN_TEACHER_GUIDE: NN_TEACHER_GUIDE,
    nnInitState: nnInitState
  };
})();
