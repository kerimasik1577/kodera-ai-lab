# Kodera AI Lab — Aşama 1 Uygulanan Değişiklikler Raporu

**Tarih:** 21 Aralık 2026  
**Kapsam:** 12 laboratuvarın tamamı · 144 soru · 48 ana görev + 24 ek deney · puanlama/XP/ilerleme sistemi · build & test altyapısı

---

## 1. Platform Geneli ve Çekirdek Değişiklikler

| Bileşen | Değiştirilen / Eklenen Dosyalar | Yapılan İyileştirmeler |
|---|---|---|
| **144 Soruluk Soru Bankası (TR + EN)** | `src/data/qb-labs-1-6.js`, `src/data/qb-labs-7-12.js` | 12 laboratuvarın tamamındaki 144 soru 7 elemanlı şemaya (`[soru, doğru, ç1, ç2, doğruGD, ç1GD, ç2GD]`) yükseltildi. Uzunluk ipucu ortadan kaldırıldı (%79,9 → %33,3 TR; %81,3 → %33,3 EN), komik/alakasız çeldiriciler gerçek kavram yanılgılarıyla değiştirildi. |
| **Seçeneğe Özgü Geri Bildirim & Puanlama** | `src/patches/phase1-pedagogy.js` | Quiz modalı (`gF`) yanlış seçilen şıkka göre `_[5]` veya `_[6]` geri bildirimini gösterecek biçimde güncellendi (`hF()` karıştırmasıyla tam uyumlu). `vf()` ve `_f()` NaN/negatif/taşma korumasına alındı; `u()` zaman damgası ve yinelenen XP koruması kazandı. |
| **Build, Doğrulama ve Test Altyapısı** | `scripts/build.mjs`, `scripts/verify.mjs`, `scripts/test-phase1.mjs`, `package.json` | Soru bankaları ve Faz 1 yamaları tek-dosya üretim build sürecine bağlandı; 38 yapısal doğrulama kontrolü ve 74 otomatik birim/simülasyon/ölçme testi (`npm test`) eklendi. |

---

## 2. Laboratuvar Bazında Değişiklik Özeti (Hafta 1 → Hafta 12)

### Hafta 1 · Lab 1 — Model Atölyesi (`idx 0`)
- **Değiştirilen dosyalar:** `src/data/qb-labs-1-6.js`, `src/patches/phase1-pedagogy.js`
- **Yapılan değişiklikler:**
  - Eğitim/test ayrımı ve tek nesne güven puanının genel test doğruluğu olmadığı uyarısı arayüze eklendi.
  - 12/12 soru (TR+EN) yenilendi; dengesiz veri, etiket gürültüsü, güven vs doğruluk kavram yanılgıları seçeneğe özgü geri bildirimle kapsandı.
- **Düzeltilen görevler:** Tüm 6 görev (4 ana + 2 ek) veri/test doğrulaması korundu; puanlama/XP tekilleştirildi.
- **Yenilenen soru sayısı:** 12 (TR + EN) · **Kalan sorun:** Yok.

### Hafta 2 · Lab 2 — Anlam Galaksisi (`idx 6`)
- **Değiştirilen dosyalar:** `src/data/gal-lab-data.js`, `src/features/gal-lab.js`, `src/data/qb-labs-7-12.js`
- **Yapılan değişiklikler:**
  - `GAL_MISSIONS[1]` ve `GAL_MISSIONS[3]` içindeki *"4 gizli aile"*, *"K=4"* ve *"1.15–1.40"* spoiler ifadeleri kaldırıldı.
  - `galElbowChart` önceden çizilmiş eğri yerine yalnızca öğrencinin deneyerek seçtiği K değerlerini canlı çizecek biçimde yenilendi; karar vermek için en az **3 farklı K** denenmesi zorunlu kılındı.
  - Gerçek veri kümelerinde tek ve mutlak bir doğru K değeri bulunmayabileceği, 3B kelime konumlarının öğretim amaçlı önceden konumlandırıldığı eklendi.
  - `galEmbedTab` hem kelime keşfi hem vektör analojisi gerektiriyor; `galDuelTab` zayıf çeldiricisi kavram yanılgısıyla değiştirildi; tüm sekmeler görev indeksini (`0..5`) `u()`'nun 3. argümanıyla gönderiyor.
- **Düzeltilen görevler:** Görev 1, 2 (Doğru K Avı), 3 (Anlam Uzayı), 4 (Anomali Radarı), Ek 1, Ek 2.
- **Yenilenen soru sayısı:** 12 (TR + EN) · **Kalan sorun:** Yok.

### Hafta 3 · Lab 3 — Yapay Beyin Stüdyosu (`idx 5`)
- **Değiştirilen dosyalar:** `src/data/nn-lab-data.js`, `src/features/nn-lab.js`, `src/data/qb-labs-1-6.js`
- **Yapılan değişiklikler:**
  - `NN_MISSIONS[3]` içindeki yanlış *"%100 eğitim"* vaadi ve *"4 nöron"* hatası düzeltildi; gerçek değerler (`correct/total (%acc)`) dinamik gösteriliyor.
  - `nnOverfitTab` sabit `"%75"` ifadesi kaldırıldı; görevin tamamlanması için en az **2 farklı mimari/L2 ayarının** karşılaştırılması (ör. Dev 8+8 vs Sade 3 nöron / L2) ve testte ≥ %90 genelleme başarısı gerekiyor.
  - `nnDuelTab` komik çeldiricileri gerçek sinir ağı yanılgılarıyla değiştirildi; tüm 6 sekme 3. argümanla zaman damgalı görev işaretlemesine geçirildi.
- **Düzeltilen görevler:** Görev 1, 2, 3, 4 (Aşırı Öğrenme), Ek 1, Ek 2.
- **Yenilenen soru sayısı:** 12 (TR + EN) · **Kalan sorun:** Yok.

### Hafta 4 · Lab 4 — Otonom Şehir (`idx 1`)
- **Değiştirilen dosyalar:** `src/data/qb-labs-1-6.js`, `src/patches/phase1-pedagogy.js`
- **Yapılan değişiklikler:**
  - Araç inceleme kartında (`xL`) **Model Tahmini** (sınıf + güven) ile **Fren Kararı** (Dur / Yavaşla vs Devam et) görsel olarak ayrı kutulara bölündü.
  - 12/12 soru (TR+EN) yanlış pozitif/negatif, eşik ayarı ve hava koşullarının algılama üzerindeki etkisini ölçecek biçimde yenilendi.
- **Düzeltilen görevler:** Görev 1–4 ve Ek 1–2 güvenlik karar ayrımı ve XP koruması doğrulandı.
- **Yenilenen soru sayısı:** 12 (TR + EN) · **Kalan sorun:** Yok.

### Hafta 5 · Lab 5 — Ses Dalgası & Müzik AI (`idx 7`)
- **Değiştirilen dosyalar:** `src/data/snd-lab-data.js`, `src/features/snd-lab.js`, `src/data/qb-labs-7-12.js`
- **Yapılan değişiklikler:**
  - Eğitim prototiplerinden tamamen ayrı **6 yeni test kaydı** (`TEST_UTTERANCES`, komut başına 2 farklı akustik varyasyon) eklendi.
  - `applyAcousticNoise` ve `evaluateCommandBatch` yazıldı: sessiz odada (%6 gürültü) `%100 (6/6)` doğruluk / `%96` güven, gürültülü sınıfta (%58 gürültü) `%67 (4/6)` doğruluk / `%29` güven canlı hesaplanıyor.
  - `sndCommandTab`: Gürültü kaydırıcısı eklendi; **Test Doğruluğu** ve **Ortalama Güven** ayrı kartlarda gösteriliyor; görev 3 komutun eğitilip 6 test kaydında ≥ %80 başarı alınmasıyla tamamlanıyor (tek tıkla tamamlama kaldırıldı). Mikrofon erişimi istenmediği ve kişisel ses toplanmadığı açıkça belirtildi.
  - `sndDuelTab` sabit `%96/%44` değerleri canlı hesaplamaya bağlandı; `sndComposeTab` en az 6 nota ve ≥ 2 farklı nota gerektiriyor.
- **Düzeltilen görevler:** Görev 1, 2 (Komut Tanıma), 3, 4 (AI Besteci), Ek 1, Ek 2 (Düello).
- **Yenilenen soru sayısı:** 12 (TR + EN) · **Kalan sorun:** Yok.

### Hafta 6 · Lab 6 — Oyun Zekâsı Arenası (`idx 4`)
- **Değiştirilen dosyalar:** `src/features/rl-lab.js`, `src/data/qb-labs-1-6.js`
- **Yapılan değişiklikler:**
  - `rlExploreTab` ilk tahmini yanlış yapan öğrencinin görevden kalması engellendi; ≥ 15 puan farklı iki keşif oranı karşılaştırıldığında öğrenme gerçekleşmiş sayılıyor.
  - `rlHackTab` içinde **Toplam Ödül Puanı** ile **Gerçek Hedef Başarısı** ayrı kartlara ayrıldı.
  - `rlPolicyTab` sorusundaki anlamsız *"Kareyi duvara çevirir"* çeldiricisi değiştirildi.
- **Düzeltilen görevler:** Görev 2 (Keşif Oranı), Görev 3 (Ödül Tuzağı), Ek 2 (Q-Tablosu).
- **Yenilenen soru sayısı:** 12 (TR + EN) · **Kalan sorun:** Yok.

### Hafta 7 · Lab 7 — Dil Modelinin İçinde (`idx 2`)
- **Değiştirilen dosyalar:** `src/data/qb-labs-1-6.js`, `src/patches/phase1-pedagogy.js`
- **Yapılan değişiklikler:**
  - Yerel dil modeli sınırları, *"yüksek olasılık ≠ doğruluk"* ilkesi ve *"RAG hataları azaltır ama sıfırlamaz"* uyarısı arayüze eklendi; kaynak destekli / çelişen / kanıtsız iddia ayrımı (`vP`) doğrulandı.
  - 12/12 soru (TR+EN) yenilendi.
- **Düzeltilen görevler:** Tüm 6 görevin kanıt/bağlam mantığı ve XP koruması doğrulandı.
- **Yenilenen soru sayısı:** 12 (TR + EN) · **Kalan sorun:** Yok.

### Hafta 8 · Lab 8 — Hayalden Görsele (`idx 8`)
- **Değiştirilen dosyalar:** `src/data/diff-lab-data.js`, `src/features/diff-lab.js`, `src/data/qb-labs-7-12.js`
- **Yapılan değişiklikler:**
  - `evaluateCfgQuality(cfg)` **İstem Uyumu** ve **Görsel Doğallık** bileşenlerinden sürekli kalite puanı üretecek biçimde yenilendi: CFG 4 = `%81` (başarısız), CFG 8 = `%94` (başarılı), CFG 12 = `%77` (başarısız); `solved === (score >= 90) === (6 <= CFG <= 10)`.
  - `diffCfgTab` en az bir dengesiz bölge + dengeli bölge karşılaştırması gerektiriyor; `diffLatentTab` uç nokta (%0/%100) ile orta melez bölge (%30–70) karşılaştırması istiyor.
  - `diffSeedTab` renk paletini sabitleyerek yalnızca Seed değişimini izole etti; 3 farklı Seed denemesi + bir Seed'e geri dönerek koordinat imzasıyla tekrarlanabilirlik doğrulaması eklendi.
  - 60 küreli 3B sahne açıkça **öğretici difüzyon simülasyonu** olarak tanımlandı; gerçek modellerin hazır resmi geri getirmediği vurgulandı.
- **Düzeltilen görevler:** Görev 1, 2 (Kavram Uzayı), 3 (CFG), 4 (Tohum/Seed), Ek 1, Ek 2.
- **Yenilenen soru sayısı:** 12 (TR + EN) · **Kalan sorun:** Yok.

### Hafta 9 · Lab 9 — Sosyal Medya Algoritması (`idx 3`)
- **Değiştirilen dosyalar:** `src/data/qb-labs-1-6.js`, `src/patches/phase1-pedagogy.js`
- **Yapılan değişiklikler:**
  - Mevcut video akışı ve Instagram Reels entegrasyonu korunarak arayüze öğretici öneri simülasyonu notu ve izleme süresinin tek başına kesin niyet göstermediği uyarısı eklendi.
  - 12/12 soru (TR+EN) filtre balonu, davranış sinyalleri ve belirsiz niyet üzerine yenilendi.
- **Düzeltilen görevler:** Tüm 6 görev ve kural/filtre mantığı korundu.
- **Yenilenen soru sayısı:** 12 (TR + EN) · **Kalan sorun:** Yok.

### Hafta 10 · Lab 10 — Gerçek mi, Yapay mı? (`idx 9`)
- **Değiştirilen dosyalar:** `src/data/det-lab-data.js`, `src/features/det-3d-scene.js`, `src/features/det-lab.js`, `src/data/qb-labs-7-12.js`
- **Yapılan değişiklikler:**
  - `det-3d-scene.js` içine **Bulutlu/Dağınık Işık (`shadow_ambiguous`)**, **Dar/Buğulu Ayna (`mirror_ambiguous`)** ve **C2PA Kaydı Yok (`missing`)** sahne varyantları eklendi; cevabı ele veren 3B etiketler nötr gözlem etiketlerine çevrildi.
  - `detShadowTab` ve `detMirrorTab` 2'şer vakalı hale getirildi; her ikisinde de **"Kanıt yetersiz"** seçeneği eklendi ve 2. vakada doğru karar olarak tanımlandı.
  - `WATERMARK_CARDS[2]` ve `EXAM_CASES[2]` aracılığıyla C2PA kaydının olmamasının tek başına sahtecilik kanıtı olmadığı ve gerçek eski fotoğrafların yanlış bağlamda (bağlam dışı) kullanılabileceği öğretildi.
- **Düzeltilen görevler:** Görev 1 (Işık/Gölge), 2 (Yansıma), 3 (C2PA/Filigran), 4 (Bot), Ek 1 (Dedektif Sınavı), Ek 2 (Düello).
- **Yenilenen soru sayısı:** 12 (TR + EN) · **Kalan sorun:** Yok.

### Hafta 11 · Lab 11 — Adil Yapay Zekâ Mahkemesi (`idx 10`)
- **Değiştirilen dosyalar:** `src/data/fair-lab-data.js`, `src/features/fair-lab.js`, `src/data/qb-labs-7-12.js`
- **Yapılan değişiklikler:**
  - `evalHistoricalBias(shareB)` kalibre edildi: `%44` → `7 yp` (başarısız), `%45` → `6 yp` (başarılı), `%46` → `5 yp` (başarılı), `%50` → `0 yp` (başarılı); yönergedeki `%45–50` aralığıyla tam tutarlı.
  - Tüm fark etiketleri `%` yerine doğru birim olan **yüzde puanı (`yp` / `pp`)** ile güncellendi; `G("Fark: %", "Gap: ")` çift-argüman hatası giderildi.
  - `fairProxyTab` sütun etiketlerindeki spoiler ifadeleri (`(Adil)`, `(Hassas)`, `— Gizli Proxy?`) kaldırıldı.
  - Tek bir sayısal ölçütün tüm önyargıları çözmeyeceği ve insan denetimiyle birlikte şeffaflık/itiraz mekanizmasının zorunlu olduğu eklendi.
- **Düzeltilen görevler:** Görev 1 (Veri Önyargısı), 2 (Işık/Temsil), 3 (Proxy), 4 (Gizlilik), Ek 1 (İnsan Denetimi), Ek 2 (Düello).
- **Yenilenen soru sayısı:** 12 (TR + EN) · **Kalan sorun:** Yok.

### Hafta 12 · Lab 12 — Akıllı Sistem Mucidi (`idx 11`)
- **Değiştirilen dosyalar:** `src/data/swarm-lab-data.js`, `src/features/swarm-lab.js`, `src/data/qb-labs-7-12.js`
- **Yapılan değişiklikler:**
  - `evalBoidsHarmony` çarpışma güvenliği (`sepSafe: 40–90%`), hizalanma (`50%+`) ve birlik (`40–92%`) koşullarını ayırdı; `30/80/80` artık `%76` ve başarısız (`failReason` ile), `40/80/80` ise `%94` ve başarılı.
  - `swarmRescueTab` içindeki 1,28 sn'lik sahte otomatik 4/4 başarı zamanlayıcısı tamamen kaldırıldı; yerine deterministik 3B uçuş fiziği motoru `simulateRescueMission` yazıldı. Sensör kapalı, yarıçap dar veya tek sıralı uçuş seçildiğinde gerçek çarpışma/süre sınırı nedeniyle görev başarısız oluyor ve nedenini gösteriyor; güvenli paralel ayarlarda 0 çarpışmayla 4/4 başarı veriyor.
  - `CAPSTONE_PILLARS` spoiler etiketlerinden temizlendi ve sütun başına 3 seçenek (2 geçerli mühendislik ödünleşimi + 1 riskli seçim) ile **16/81 savunulabilir mimarinin** başarılı olabilmesine izin verildi; başarısız seçimlerde spesifik risk tanısı gösteriliyor.
- **Düzeltilen görevler:** Görev 1 (Boids), 2 (Fırtına), 3 (Ada Kurtarma), 4 (Capstone), Ek 1 (Ölçek), Ek 2 (Final Düellosu).
- **Yenilenen soru sayısı:** 12 (TR + EN) · **Kalan sorun:** Final projesinin kapsamlı yeniden tasarımı (plan gereği) Aşama 2'ye bırakılmıştır.
