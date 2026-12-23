# Aşama 10 — 72 Görevin Pedagojik Olarak Yeniden Düzenlenmesi

Bu doküman, Kodera AI Lab platformunun 12 haftalık müfredatındaki **72 görevin (48 ana görev + 24 ek deney)** pedagojik denetimini, yapılan yapısal ve etkileşimsel geliştirmeleri ve otomatik doğrulama sonuçlarını özetler.

---

## 1. Kapsam ve Korunan İlkeler

- **İç indeks ve ilerleme uyumluluğu:** 12 laboratuvarın iç dizinleri (`ff[0..11]`), görev indeksleri (`marks[0..5]`), XP kuralları (4 ana görev × 50 XP + 2 ek deney × 25 XP = 250 XP/lab), öğrenci `localStorage` kayıtları ve Aşama 1–9 özellikleri eksiksiz korundu.
- **İki dilli tutarlılık:** Tüm yeni başlıklar, gerçek hayat merak soruları, tahmin seçenekleri, yansıtma kartları, güncellenen ipuçları ve gözlem kontrolleri tek ayraçlı `TR|EN` biçiminde eklendi.
- **2B ve Akıllı Tahta uyumluluğu:** `k7FlatView()` aktifken tüm Aşama 10 metinleri `k7FlatCopy` süzgecinden geçerek `3B/3D` yerine `2B/2D` diline uyarlanır; Akıllı Tahta projeksiyon modunda (`k6Projection`) bireysel tahmin/rehber bileşenleri gizli kalır.

---

## 2. Denetimde Tespit Edilen Temel Pedagojik Sorunlar ve Çözümler

### 2.1. İpucu ve Yönergelerdeki Sayısal Cevap Sızıntılarının (Spoiler) Kaldırılması

Önceki sürümde birçok keşif görevi, öğrencinin deneyle keşfetmesi gereken hedef sayıları veya doğrudan doğru ayarı yönerge/ipucu içinde veriyordu. Aşama 10 kapsamında bu sızıntılar temizlenerek **gözlem → karşılaştırma → sonuç çıkarımı** yaklaşımına geçirildi:

| Laboratuvar & Görev | Önceki Sorun (Spoiler) | Aşama 10 Pedagojik Düzeltme |
|---|---|---|
| **H4 · Otonom Şehir M3 & M6** | Yaya tabelası sırası (`3. rotada gelir`) ve sabit ayar reçetesi | Güven eşiği ile temkinli duruş ilişkisine ve güven ≠ doğruluk kavramına odaklanan kavramsal ipuçları |
| **H6 · Oyun Zekâsı M2 & M3** | Sabit `A (%5) ve B (%35)` ve doğrudan yıldız düzeltme tarifi | En az 15 yp farkla açık keşif ve önce ödül tuzağını tanıyıp sonra kuralı uyarlama yaklaşımı |
| **H3 · Yapay Beyin M4** | Doğrudan düğme reçetesi (`Sade beyin` / `L2 aç`) | Eğitim–test farkını inceleyip karmaşıklık veya yumuşatma kararı verme rehberliği |
| **H8 · Hayalden Görsele M3** | `CFG ≤ 5 veya ≥ 11` sınır sızıntısı | Düşük ayarı gözlemleyip komuta uyum–doğallık dengesini kalite ölçütüyle keşfetme |
| **H9 · Sosyal Medya M4** | Sabit `Çeşitliliği 60 yap` tarifi | Eksik kalan profil ölçütüne göre ilgi ağırlığı ile konu sınırını dengeleme rehberi |
| **H11 · Adil AI M1, M4 & M5** | `%45–50`, `(3 Engelle + 3 İzin Ver)` ve `%20–35` sızıntıları (`fair-lab.js`, `fair-lab-data.js`, `lab-start.js`) | Gözlemlenebilir kabul farkı (`≤ 6 yp`), veri minimizasyonu ilkesi ve hata–iş yükü dengesi (`≤ %10` hata + yönetilebilir iş yükü) |
| **H12 · Akıllı Sistem Mucidi M1–M3** | Kaydırıcı etiketlerinde ve ipuçlarında `40–90`, `50+`, `40–92`, `≥ 1.25 m`, `Paralel Görev Paylaşımı` sızıntıları | İşlevsel etiketler, sayısal eşik sızdırmayan tanısal uyarılar ve hata nedenine dayalı karar rehberliği |

### 2.2. Pasif / Tek Tıkla Tamamlanan Görevlerin Güçlendirilmesi

Beş laboratuvar sekmesinde pasif tıklama veya yarım karşılaştırma ile görev tamamlama durumu kaldırıldı:

1. **H5 · Ses Dalgası M1 (`sndWaveTab`):** Başlangıçta 1. enstrüman önceden işaretli sayılıyor ve yalnızca 2 ek tıkla görev tamamlanıyordu. Artık öğrencinin en az **3 sesi aktif olarak dinlemesi** ve ardından açılan **Gözlem Kontrolünü** (*grafiğin sağ tarafındaki yüksek frekans çubuklarını hangi seslerin yükselttiği*) yanıtlaması gerekiyor; yanlış seçimde Koda rehberi (`k9Check`) yönlendirici geri bildirim veriyor.
2. **H8 · Hayalden Görsele M1 (`diffDenoiseTab`):** Tek düğme tıklamasıyla pasif tamamlanıyordu. Artık Adım 0’a ulaşıldığında açılan **Gözlem Kontrolü** ile öğrencinin difüzyonun hazır fotoğraf kopyalama değil adım adım gürültü azaltma olduğunu doğrulaması gerekiyor.
3. **H8 · Hayalden Görsele M2 (`diffLatentTab`):** Başlangıçta `end` işaretli olduğu için tek kaydırmada bitiyordu. Artık hem **Uç A (%0)** hem **Ara Melez (%30–%70)** hem de **Uç B (%100)** bölgelerinin üçünü birden karşılaştırmak gerekiyor.
4. **H8 · Hayalden Görsele M5 (`diffStudioTab`):** Bozuk CFG ayarlarıyla (ör. CFG=16) bile tamamlanabiliyordu. Artık eser her CFG’de görselleştiriliyor, ancak görevin tamamlanması için dengeli CFG ile **≥ %90 kalite** şartı aranıyor; dengesizse Koda geri bildirimi öğrenciyi CFG’yi dengelemeye yönlendiriyor.
5. **H12 · Akıllı Sistem Mucidi M5 (`swarmScaleTab`):** Yalnızca `8` ve `14` düğmelerine tıklamak yetiyordu. Artık üç boyut (`2`, `8`, `14`) denendikten sonra ölçülen süreler yan yana gösteriliyor ve **azalan getiri / koordinasyon sınırı Gözlem Kontrolü** ile tamamlanıyor.

---

## 3. Birleşik 6 Aşamalı Sorgulama Çerçevesi ve Arayüz Bütünleştirmesi

72 görevin tamamı [`src/data/phase10.js`](file:///home/antigravity/kerimasik1577/kodera-ai-lab/src/data/phase10.js) içinde standart pedagojik alanlarla tanımlandı:

- **6 Sorgulama Aşaması (`k10Stages`):** `Keşfet`, `Neden–Sonuç`, `Hata Avı`, `Tasarla`, `Sına & Aktar`, `Değerlendir`
- **5 Bloom Bilişsel Düzeyi (`k10Blooms`):** `Anla`, `Uygula`, `Analiz Et`, `Değerlendir`, `Yarat`
- **48 Ölçülebilir Kazanım Eşlemesi:** Her görev, Aşama 5 kazanım haritasındaki (`__KODERA_P5_OUTCOME_MAP__`) kesin `L{i}-O{1..4}` kazanımına bağlıdır.
- **Gerçek Hayat Merak Sorusu (`hook`):** 72 görevin tamamında 10–14 yaş grubuna uygun özgün günlük hayat bağlamı (TR+EN toplam 144 benzersiz merak sorusu).
- **İsteğe Bağlı “Önce Tahmin Et” Mikro-Kontrolü (`K10Predict`):** Deney öncesinde öğrenciyi hipotez kurmaya teşvik eder; yanlış tahmini cezalandırmaz, görev tamamlamayı kilitlemez ve öğrenci kaydını/XP’sini değiştirmez. Görev tamamlandığında öğrencinin önceki tahmini ile **Günlük Hayat Bağı (`reflect`)** kartını yan yana göstererek `Defterim`’e aktarma olanağı sunar.
- **Zenginleştirilmiş Görev Seçici (`K10PickerRow`):** Görev listesi penceresinde her görevin sorgulama aşaması, Bloom düzeyi, kazanım kodu ve merak sorusu görünür.

---

## 4. 12 Haftalık 72 Görev Pedagojik Haritası

| Hafta | Laboratuvar | M1 (Ana) | M2 (Ana) | M3 (Ana) | M4 (Ana) | M5 (Ek) | M6 (Ek) |
|---|---|---|---|---|---|---|---|
| **H1** | Model Atölyesi (`training`) | Keşfet · Anla · `L0-O1` | Hata Avı · Analiz · `L0-O2` | Neden–Sonuç · Analiz · `L0-O2` | Tasarla · Uygula · `L0-O3` | Sına & Aktar · Analiz · `L0-O3` | Değerlendir · Anla · `L0-O4` |
| **H2** | Anlam Galaksisi (`galaxy`) | Keşfet · Anla · `L6-O1` | Neden–Sonuç · Analiz · `L6-O2` | Keşfet · Anla · `L6-O3` | Tasarla · Uygula · `L6-O4` | Sına & Aktar · Yarat · `L6-O2` | Değerlendir · Değerlendir · `L6-O4` |
| **H3** | Yapay Beyin Stüdyosu (`brain`) | Keşfet · Anla · `L5-O1` | Neden–Sonuç · Analiz · `L5-O2` | Neden–Sonuç · Anla · `L5-O3` | Hata Avı · Değerlendir · `L5-O4` | Sına & Aktar · Yarat · `L5-O2` | Değerlendir · Değerlendir · `L5-O4` |
| **H4** | Otonom Şehir (`city`) | Keşfet · Anla · `L1-O1` | Hata Avı · Analiz · `L1-O2` | Neden–Sonuç · Analiz · `L1-O3` | Değerlendir · Değerlendir · `L1-O3` | Sına & Aktar · Analiz · `L1-O2` | Hata Avı · Değerlendir · `L1-O4` |
| **H5** | Ses Dalgası & Müzik AI (`sound`) | Keşfet · Anla · `L7-O1` | Tasarla · Uygula · `L7-O2` | Tasarla · Uygula · `L7-O3` | Sına & Aktar · Yarat · `L7-O4` | Hata Avı · Analiz · `L7-O1` | Değerlendir · Değerlendir · `L7-O4` |
| **H6** | Oyun Zekâsı Arenası (`rl`) | Keşfet · Anla · `L4-O1` | Neden–Sonuç · Analiz · `L4-O2` | Hata Avı · Analiz · `L4-O3` | Tasarla · Yarat · `L4-O4` | Değerlendir · Değerlendir · `L4-O2` | Sına & Aktar · Analiz · `L4-O4` |
| **H7** | Dil Modelinin İçinde (`llm`) | Keşfet · Anla · `L2-O1` | Neden–Sonuç · Analiz · `L2-O2` | Hata Avı · Değerlendir · `L2-O2` | Tasarla · Uygula · `L2-O3` | Sına & Aktar · Analiz · `L2-O3` | Sına & Aktar · Yarat · `L2-O4` |
| **H8** | Hayalden Görsele (`diff`) | Keşfet · Anla · `L8-O1` | Neden–Sonuç · Anla · `L8-O2` | Tasarla · Analiz · `L8-O3` | Neden–Sonuç · Uygula · `L8-O4` | Sına & Aktar · Yarat · `L8-O2` | Değerlendir · Değerlendir · `L8-O4` |
| **H9** | Sosyal Medya Algoritması (`social`) | Keşfet · Anla · `L3-O1` | Neden–Sonuç · Analiz · `L3-O1` | Hata Avı · Analiz · `L3-O2` | Tasarla · Yarat · `L3-O3` | Sına & Aktar · Analiz · `L3-O2` | Değerlendir · Değerlendir · `L3-O4` |
| **H10** | Gerçek mi, Yapay mı? (`detective`) | Hata Avı · Analiz · `L9-O1` | Hata Avı · Analiz · `L9-O1` | Neden–Sonuç · Değerlendir · `L9-O2` | Hata Avı · Analiz · `L9-O3` | Sına & Aktar · Değerlendir · `L9-O2` | Değerlendir · Değerlendir · `L9-O4` |
| **H11** | Adil Yapay Zekâ Mahkemesi (`fair`) | Hata Avı · Analiz · `L10-O1` | Neden–Sonuç · Analiz · `L10-O2` | Hata Avı · Analiz · `L10-O3` | Tasarla · Uygula · `L10-O4` | Tasarla · Değerlendir · `L10-O2` | Değerlendir · Değerlendir · `L10-O4` |
| **H12** | Akıllı Sistem Mucidi (`swarm`) | Keşfet · Uygula · `L11-O1` | Neden–Sonuç · Analiz · `L11-O1` | Tasarla · Uygula · `L11-O2` | Tasarla · Yarat · `L11-O3` | Sına & Aktar · Analiz · `L11-O2` | Değerlendir · Değerlendir · `L11-O4` |

---

## 5. Değiştirilen ve Eklenen Dosyalar

- **Yeni dosyalar:**
  - `src/data/phase10.js` — 72 görevlik iki dilli pedagojik veri katmanı
  - `src/features/phase10.js` — `K10MissionMeta`, `K10Predict`, `K10PickerRow` bileşenleri
  - `src/styles/phase10.css` — Erişilebilir, yüksek kontrastlı ve mobil uyumlu Aşama 10 stilleri
  - `scripts/phase10-build.mjs` — Build entegrasyonu
  - `scripts/test-phase10.mjs` — Tekrar çalıştırılabilir Aşama 10 otomatik test paketi
  - `docs/PHASE-10-PEDAGOGICAL-MISSIONS.md` — Bu doküman
- **Güncellenen dosyalar:**
  - `src/features/lab-start.js` — Spoiler temizlenmiş rehber adımları ve 26 geliştirilmiş kavramsal ipucu
  - `src/data/fair-lab-data.js`, `src/data/swarm-lab-data.js` — Sayısal spoiler temizliği
  - `src/features/fair-lab.js`, `src/features/swarm-lab.js`, `src/features/snd-lab.js`, `src/features/diff-lab.js` — Pasif görev kontrolleri ve tanısal geri bildirimler
  - `scripts/build.mjs`, `package.json` — Build ve test hattı bağlantısı

---

## 6. Doğrulama Komutları

```bash
npm run build
npm run verify
npm test
node scripts/test-phase6.mjs
node scripts/test-phase10.mjs
```
