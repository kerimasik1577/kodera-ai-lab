# Kodera AI Lab — Aşama 1 Test ve Kalite Kontrol Sonuçları

**Tarih:** 21 Aralık 2026  
**Test Edilen Sürüm:** Aşama 1 (Üretim paketi `index.html`, 6,82 MB)  
**Test Komutları:** `npm run build && npm run verify && npm test`

---

## 1. Otomatik Test ve Doğrulama Özeti

| Test Paketi | Komut | Sonuç | Kapsam |
|---|---|---|---|
| **Üretim Build & V8 Sözdizimi** | `npm run build` | **GEÇTİ** | 12 lab, 144 soru bankası, 143 yama (bugfix + RL/NN/GAL/Academy12 + Faz 1), V8 parser doğrulaması |
| **Paket Bütünlük Kontrolleri** | `npm run verify` | **38 / 38 GEÇTİ** | 12 rota, 3B WebGL sahneleri, WebP gömülü görseller, Reels video, 144 soru bağlantısı, seçeneğe özgü geri bildirim, XP koruması, deterministik kurtarma fiziği |
| **Aşama 1 Otomatik Test Paketi** | `npm test` | **75 / 75 GEÇTİ** | 144 soru (TR+EN), 72 görev statik/spoiler denetimi, tüm simülasyon sınır/determinizm testleri, XP/localStorage uyumluluğu |

### 1.1 Soru Bankası Otomatik Testleri (`scripts/test-phase1.mjs`)
- **Şema & Çift Dil:** 144/144 soru 7 elemanlı (`[soru, doğru, ç1, ç2, doğruGD, ç1GD, ç2GD]`) ve eksiksiz `TR|EN`.
- **Tekillik & Tekrar:** Her soruda 3 benzersiz şık; 144 soru arasında Jaccard ≥ 0,85 benzerlikte **0** kopya/yakın tekrar.
- **Karıştırma & Seçeneğe Özgü Geri Bildirim:** `hF(lab, q, attempt)` tüm 144 soruda geçerli `[0,1,2]` permütasyonu üretti; doğru cevap A/B/C şıklarına **48 / 48 / 48** eşit dağıldı; `v===0/1/2` geri bildirim eşleştirmesi %100 korundu.
- **Uzunluk & Kelime Dengesi:**
  - TR: En uzun / Orta / En kısa = **48 / 40 / 56 (%33,3 en uzun)** · Ort. karakter **57,8 vs 58,7** · Ort. kelime **7,9 vs 8,0**.
  - EN: En uzun / Orta / En kısa = **48 / 48 / 48 (%33,3 en uzun)** · Ort. karakter **56,3 vs 55,4** · Ort. kelime **9,0 vs 9,0**.
- **Anlamsız Çeldirici Taraması:** Yasaklı anlamsız ifade sayısı **0**.

### 1.2 Simülasyon Sınır, Determinizm ve Başarı/Başarısızlık Testleri
- **Lab 2 Anlam Galaksisi:** K=1..6 dirsek eğrisi monoton azalan, K=4 belirgin kırılma; Anomali radarı `r=0.60` ve `r=2.20` başarısız, `r=1.25` 4/4 TP & 0 FP başarılı; görev metinlerinde `K=4` / `4 gizli` / `1.15–1.40` spoiler'ı yok.
- **Lab 3 Yapay Beyin Stüdyosu:** Tek nöron doğrusalda ≥ %90; XOR'da 0 gizli katman ≤ %60, 1 gizli katman ≥ %90; Geri yayılım örnek kaybını düşürür; Aşırı öğrenme (`noisy`) dev ağ `train > test` aşırı öğrenirken sade 3 nöron + L2 testte ≥ %90 geneller.
- **Lab 5 Ses Dalgası & Müzik AI:** 6 benzersiz yeni test kaydı (eğitim prototiplerinden tamamen ayrı); 1 komutla eğitim başarısız (< %50); 3 komutla sessiz ortam (`0.06`) **%100 (6/6)** doğruluk & **%96** güven, gürültülü sınıf (`0.58`) **%67 (4/6)** doğruluk & **%29** güven; bant geçiren filtre `0..11` başarısız, `3..8` başarılı.
- **Lab 6 Oyun Zekâsı Arenası:** Aynı seed ile %100 deterministik Q-tablosu; ödül tuzağı (`repeatableStars: true`) yüksek yıldızla hedefe ulaşmıyor, düzeltilmiş kural (`repeatableStars: false`) hedefe ulaşıyor.
- **Lab 8 Hayalden Görsele:** `CFG = 1..20` aralığının tamamında `solved === (score >= 90) === (6 <= CFG <= 10)`; CFG 4/8/12 skorları ayrı (`81 / 94 / 77`); aynı seed %100 tekrarlanabilir, farklı seed farklı 3B dağılım üretir; 20 adım netliği > 4 adım netliği.
- **Lab 10 Gerçek mi, Yapay mı?:** Gölge ve yansıma vakalarında hem çelişki hem `"Kanıt yetersiz"` vakaları mevcut; C2PA kaydı eksik kart sahtecilik yerine `"Kanıt yetersiz"` olarak sınıflandırılıyor; 4 vakalık sınavda bağlam dışı fotoğraf yer alıyor.
- **Lab 11 Adil Yapay Zekâ Mahkemesi:** `shareB = 10..44` başarısız, `shareB = 45..50` (45 ve 46 dahil) başarılı; loş ışık `5` başarısız / `50` başarılı; proxy deneyinde `busMinutes` açıkken başarısız, kapalı ve başarı sütunları açıkken başarılı, başarı sütunları kapalıyken başarısız; insan denetimi `0%` ve `45%` başarısız, `20–35%` başarılı.
- **Lab 12 Akıllı Sistem Mucidi:** Boids `30/80/80` tutarlı biçimde başarısız (`%76`, `sepSafe=false`), `40/80/80` başarılı (`%94`); fırtına güvenliği sensör + ≥ 1,25 m gerektiriyor; `simulateRescueMission` sensör kapalı (`4` çarpışma, `0/4`), dar yarıçap `0,75 m` (`4` çarpışma, `0/4`) ve tek sıralı drone (`1/4`, süre sınırı) durumlarında gerçek fizikle başarısız, paralel güvenli tüm yarıçaplarda (`1.25–1.80 m`) 0 çarpışmayla `4/4` başarılı ve %100 deterministik; Capstone `16/81` geçerli mühendislik tasarımını kabul ediyor ve başarısız seçimlerde spesifik neden gösteriyor.

### 1.3 Puanlama, XP ve `localStorage` Testleri
- Görev tekrarında yinelenen XP verilmediği, `marks` alanının zaman damgası sakladığı, bozuk/sınır dışı anahtarların `NaN` veya `> 250 XP/lab` üretmediği ve `3..12` laboratuvarlı eski kayıtların kayıpsız taşındığı doğrulandı.

---

## 2. Tarayıcı Arayüz ve Etkileşim Testleri (Ayrı Test Profili: `TestFaz1 · 7A`)

Testler mevcut öğrenci verisine (`Ada · 7A`, 250 XP) dokunmadan yeni oluşturulan `TestFaz1 · 7A` profiliyle gerçekleştirildi:

| Kontrol Alanı | Masaüstü (1280×800) | Tablet (768×1024) | Sonuç |
|---|---|---|---|
| Ana Sayfa (4 Ünite × 3 Hafta = 12 Lab, 13/13 görsel) | Doğrulandı | Yatay taşma yok (`753 ≤ 772`) | **GEÇTİ** |
| 12 Laboratuvarın Tamamına Erişim (`#training`..`#swarm`) | 12/12 yüklendi | `#swarm/rescue` doğrulandı | **GEÇTİ** |
| 3B WebGL Sahneleri (Lab 2, 3, 4, 5, 8, 10, 11, 12) | Tüm `<canvas>` aktif ve boyutlu | `667.8 × 441.8` aktif | **GEÇTİ** |
| Lab 2 Anlam Galaksisi (Dinamik Dirsek, 3+ K kuralı, spoiler yok) | 2 K'da kilitli, 3 K'da açıldı, K=4 geçti | — | **GEÇTİ** |
| Lab 3 Yapay Beyin (Aşırı Öğrenme, %100 iddiası yok, 3 nöron) | Doğrulandı | — | **GEÇTİ** |
| Lab 5 Ses & Müzik (6 yeni klip, gürültü, Doğruluk vs Güven, mikrofonsuz) | `6/6 (%100)` vs `%95 güven` | — | **GEÇTİ** |
| Lab 8 Difüzyon CFG (Zayıf 3 / Dengeli 8 / Aşırı 16 ayrı skorlar) | `%75 / %94 / %55` doğrulandı | — | **GEÇTİ** |
| Lab 9 Sosyal Medya Reels video akışı + öğretici simülasyon notu | `64 klip` + `<video>` yüklendi | — | **GEÇTİ** |
| Lab 10 Dedektif (`Vaka B` bulutlu parkta `"Kanıt yetersiz"` doğru) | Doğrulandı (`+50 XP`) | — | **GEÇTİ** |
| Lab 11 Adil AI (`%46 → 5 yp ✓` geçti, Proxy sütunları nötr) | Doğrulandı (`+50 XP`) | — | **GEÇTİ** |
| Lab 12 Sürü Kurtarma (Varsayılan başarısız `0/4 · 1 çarpışma` → Güvenli paralel `4/4 · 0 çarpışma`) | Doğrulandı (`+50 XP`) | Doğrulandı | **GEÇTİ** |
| Quiz Modalı (Karıştırma + Yanlış seçime özgü açıklama) | A yanlış → özel açıklama, C doğru | — | **GEÇTİ** |
| Dil Geçişi (`TR → EN → TR`) | Arayüz anlık güncellendi | — | **GEÇTİ** |
| Gelişimim (`#progress`), Sayfa Yenileme (`reload`), Öğretmen Paneli (`#teacher`) | `300 XP`, `6/48`, `2/144` korundu; `Ada` bozulmadı | — | **GEÇTİ** |
| Konsol / Sayfa JS Hataları | **0 hata** | **0 hata** | **GEÇTİ** |

### Tarayıcı Testinde Yakalanıp Düzeltilen 3 İnce Bulgu
1. Quiz doğru geri bildiriminde `"Doğru! Doğru!"` çift ön eki → 144 sorudan yinelenen ön ek temizlendi.
2. `#fair/bias` 3B terazi üst etiketinde `Δ%5` → `Δ5 yp / pp` olarak düzeltildi.
3. `#swarm/rescue` deneyinde `1.50 m` gibi geniş yarıçaplarda Güney Feneri'nin fırtına itme zarfı içine girmesi → `detectR` tavanı ve hedefe yakın yumuşatma eklendi; `1.25–1.80 m` aralığının tamamı `npm test` taramasıyla doğrulandı.

---

## 3. Test Ortamı Sınırlandırmaları (Şeffaf Bildirim)
- Tarayıcı test yüzeyinde ham HTTP ağ günlüğü (`page.networkRequests()`) API'si desteklenmediği için programatik ağ istek listesi alınamadı; ancak tüm 13/13 kapak görseli, `<video>` akışı ve WebGL 3B kanvasları DOM boyut ve konsol hatası kontrolleriyle doğrulandı.
- Dış sunuculardan yüklenen isteğe bağlı örnek Reels videoları çevrim içi ortam gerektirir; yerel video yükleme ve sentetik simülasyon yedekleri çevrim dışı çalışır.
