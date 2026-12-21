# Kodera AI Lab — Aşama 1 Pedagojik, Ölçme-Değerlendirme ve Teknik Denetim Raporu

**Tarih:** 21 Aralık 2026  
**Denetlenen Başlangıç Sürümü:** `dcc3000` (12 Haftalık / 12 Laboratuvarlı Akademi)  
**Hedef Kitle:** 5, 6, 7 ve 8. sınıf öğrencileri (10–14 yaş)  
**Program Yapısı:** 12 hafta × 2 × 40 dk · 48 ana görev · 24 ek deney · 144 çift dilli (TR/EN) soru

---

## 1. Mimari ve Dosya Yapısı Özeti

Kodera AI Lab, GitHub Pages uyumlu tek-dosya dağıtım (`index.html`) üreten modüler bir kaynak mimarisine sahiptir:

- **Kaynak çekirdek:** `src/core/app-base.js`, `src/template.html`, `src/styles/base.css`, `src/styles/enhancements.css`
- **Laboratuvar motorları ve verileri:** `src/data/*.js` (`reels-catalog.js`, `rl-lab-data.js`, `nn-lab-data.js`, `gal-lab-data.js`, `snd-lab-data.js`, `diff-lab-data.js`, `det-lab-data.js`, `fair-lab-data.js`, `swarm-lab-data.js`)
- **3B WebGL sahneleri ve etkileşimli arayüzler:** `src/features/*-3d-scene.js`, `src/features/*-lab.js`, `src/features/social-reels.js`
- **Entegrasyon yamaları:** `src/patches/bugfixes.js`, `rl-lab-integration.js`, `nn-lab-integration.js`, `gal-lab-integration.js`, `academy12-integration.js`
- **Otomatik üretilen çıktı:** `index.html` (`scripts/build.mjs` tarafından üretilir, `scripts/verify.mjs` tarafından doğrulanır).
- **Depolama indeks haritası (`localStorage` uyumluluğu korunmuştur):**
  - `0` Model Atölyesi (Hafta 1) · `6` Anlam Galaksisi (Hafta 2) · `5` Yapay Beyin Stüdyosu (Hafta 3)
  - `1` Otonom Şehir (Hafta 4) · `7` Ses Dalgası & Müzik AI (Hafta 5) · `4` Oyun Zekâsı Arenası (Hafta 6)
  - `2` Dil Modelinin İçinde (Hafta 7) · `8` Hayalden Görsele (Hafta 8) · `3` Sosyal Medya Algoritması (Hafta 9)
  - `9` Gerçek mi, Yapay mı? (Hafta 10) · `10` Adil Yapay Zekâ Mahkemesi (Hafta 11) · `11` Akıllı Sistem Mucidi (Hafta 12)

---

## 2. Başlangıç Soru Bankası Denetimi (144 Soru)

Kaynak kod üzerinden yapılan otomatik ölçümle önceki inceleme bulguları birebir doğrulandı:

| Ölçüt | Başlangıç (TR) | Başlangıç (EN) | Kritik Bulgu |
|---|---:|---:|---|
| Toplam soru sayısı | 144 | 144 | 12 lab × 12 soru korunuyor |
| Doğru seçeneğin kesinlikle en uzun olduğu sorular (144 üzerinden) | **115 / 144 (%79,9)** | **117 / 144 (%81,3)** | Öğrenci "en uzun şıkkı seç" stratejisiyle %80 başarı alabiliyordu |
| Yeni 6 laboratuvarda (indeks 6–11) doğru seçeneğin en uzun olması | **70 / 72 (%97,2)** | **70 / 72 (%97,2)** | Neredeyse her soruda uzunluk ipucu vardı |
| Ortalama karakter uzunluğu (Doğru vs Çeldirici) | 58,5 vs 28,0 (+30,5) | 55,9 vs 28,0 (+27,9) | Doğru cevap çeldiricinin 2 katı uzunluktaydı |
| Seçeneğe özgü yanlış geri bildirim | **0 / 144 (%0)** | **0 / 144 (%0)** | Yanlış seçenekte tek genel açıklama gösteriliyordu |
| Alakasız / komik çeldiriciler | Yaygın (Lab 5–12) | Yaygın (Lab 5–12) | Örn: *"kasasının koyu renk olması"*, *"internet faturasını öder"*, *"elektrik prizi"* |

---

## 3. Laboratuvar Bazında Tespit Edilen Kritik Hatalar

### Hafta 1 · Lab 1 — Model Atölyesi (`idx 0`)
- Arayüzde tek nesne tahmin güven puanı ile görmediği test verisindeki genel doğruluk/yakalama oranı arasındaki kavramsal ayrım yeterince vurgulanmıyordu.
- Soru bankasında 8/12 TR soruda doğru cevap en uzun şıktı ve seçeneğe özgü yanlış geri bildirim yoktu.

### Hafta 2 · Lab 2 — Anlam Galaksisi (`idx 6`, `gal-lab-data.js`, `gal-lab.js`)
- **Görev spoiler'ı:** `GAL_MISSIONS[1]` ve arayüz metinleri *"4 gizli uzay ailesi var!"* ve *"K=4"* yanıtını öğrenciye baştan veriyordu; `GAL_MISSIONS[3]` eşik aralığını (`1.15–1.40`) doğrudan söylüyordu.
- **Önceden çizilmiş dirsek grafiği:** Öğrenci hiçbir deney yapmadan K=1..6 dirsek eğrisinin tamamını görüyordu; yalnızca K=4'e tek tıkla görev tamamlanıyordu.
- **Bilimsel sınır eksikliği:** Kelime 3B konumlarının ders için önceden yerleştirildiği ve gerçek veri kümelerinde tek mutlak K değeri bulunmadığı açıklanmıyordu.
- **İşaretleme hatası:** `marks: { ...s.marks, k: !0 }` kullanımı zaman damgası yerine `true` yazıyor, öğretmen paneli `"mission"` olayını ve XP bildirimini atlıyordu.

### Hafta 3 · Lab 3 — Yapay Beyin Stüdyosu (`idx 5`, `nn-lab-data.js`, `nn-lab.js`)
- **Matematiksel tutarsızlık (Aşırı Öğrenme):** `NN_MISSIONS[3]` yönergesi büyük ağın eğitimde **%100** alacağını ve **"4 nöron"** düğmesini vaat ediyordu; gerçek hesaplama 260 adımda (L2 kapalı) eğitimde **29/32 (%91)**, testte **24/32 (%75)** üretiyor, düğme ise **3 nöron** olarak tanımlıydı.
- `nnOverfitTab` hikâye metninde `"%75"` değeri sabit kodlanmıştı ve tek denemeyle (karşılaştırma yapmadan) görev tamamlanabiliyordu.
- `nnDuelTab` sorusunda zayıf çeldiriciler (*"yalnızca daha parlak renk kullanması"*, *"veri toplarının yarısını silmesi"*) vardı.
- Görev işaretleri 3. argüman yerine `marks: { ...s.marks, k: !0 }` ile yazılıyordu.

### Hafta 4 · Lab 4 — Otonom Şehir (`idx 1`)
- `xL` bileşeninde **Model Tahmini** ile **Fren Kararı** aynı blokta birleşik görünüyordu; öğrencinin tahmin belirsizliği ile güvenlik kararını ayrı okuyabilmesi gerekiyordu.

### Hafta 5 · Lab 5 — Ses Dalgası & Müzik AI (`idx 7`, `snd-lab-data.js`, `snd-lab.js`)
- **Veri sızıntısı (Train = Test):** `sndCommandTab`, eğitimde kullanılan şablon vektörlerini (`cmd.pattern`) test aşamasında aynen yeniden kullanıyordu.
- **Tek tıkla tamamlama:** Yalnızca 1 doğru tahminle bütün Komut Tanıma görevi tamamlanıyordu.
- **Gürültü etkisizliği ve sabit düello skorları:** Gürültü seviyesi yüksek olsa bile test doğruluğu düşmüyor, `sndDuelTab` gerçek hesaplama yerine sabit `%96` ve `%44` etiketleri gösteriyordu.
- **Güven vs Doğruluk:** Model güven puanı ile görmediği test doğruluğu ayrı gösterilmiyordu.
- **Gizlilik açıklaması:** Mikrofon gerektirmeden sentetik seslerle çalışıldığı açıkça belirtilmiyordu.

### Hafta 6 · Lab 6 — Oyun Zekâsı Arenası (`idx 4`, `rl-lab.js`)
- **İlk tahmin kilidi:** `rlExploreTab`, öğrencinin ilk tahmini yanlışsa (`guess === winner ? 1 : null`) deneyi tamamlamasına rağmen görevi saymıyordu.
- **Ödül vs Gerçek Amaç ayrımı:** `rlHackTab` toplam ödül puanı ile gerçek hedef başarısını yan yana ayrı istatistik kartlarında vurgulamıyordu.
- `rlPolicyTab` sorusunda anlamsız çeldirici (*"Kareyi duvara çevirir"*) bulunuyordu.

### Hafta 7 · Lab 7 — Dil Modelinin İçinde (`idx 2`)
- Yüksek kelime olasılığının bilginin doğruluğunu garanti etmediği ve RAG kullanımının halüsinasyon/hataları azaltsa da sıfırlamadığı arayüz uyarısı güçlendirilmeliydi.

### Hafta 8 · Lab 8 — Hayalden Görsele (`idx 8`, `diff-lab-data.js`, `diff-lab.js`)
- **CFG puanı ve başarı koşulu çelişkisi:** `evaluateCfgQuality(cfg)` CFG 4, 8 ve 12 için aynı `score: 96, status: "ideal"` sonucunu döndürürken görev yalnız `6..10` aralığını kabul ediyordu.
- **Otomatik/Tek tık tamamlama:** `diffCfgTab` başlangıçta `sawBad = true` ile açılıyor; `diffLatentTab` bir çift düğmesine tek tıkla tamamlanıyordu.
- **Seed ve Stil karışıklığı:** `diffSeedTab` tohum değiştirirken aynı anda renk paletini de değiştirerek Seed ile Stil etkisini birbirine karıştırıyordu.
- **Kavram yanılgısı riski:** 60 küreli 3B modelin öğretici bir difüzyon simülasyonu olduğu ve gerçek modellerin hazır resmi geri getirmediği vurgulanmıyordu.

### Hafta 9 · Lab 9 — Sosyal Medya Algoritması (`idx 3`)
- Gerçek platformların gizli algoritması yerine öğretici bir sıralama simülasyonu kullanıldığı ve izleme süresinin tek başına kesin kullanıcı niyeti göstermediği açıklaması eksikti.

### Hafta 10 · Lab 10 — Gerçek mi, Yapay mı? (`idx 9`, `det-lab-data.js`, `det-lab.js`, `det-3d-scene.js`)
- **"Kanıt yetersiz" seçeneği yoktu:** Gölge ve yansıma vakaları yalnızca ikili ("Gerçek" / "Yapay") yargıya zorluyordu; bulutlu/dağınık ışık veya dar/buğulu ayna gibi belirsiz durumlar yoktu.
- **C2PA yanılgısı:** `WATERMARK_CARDS[2]` meta verisi eksik kartı doğrudan `"Şüpheli / Manipüle"` olarak işaretliyordu; C2PA kaydının olmamasının tek başına sahtecilik kanıtı olmadığı ve gerçek fotoğrafların bağlam dışı kullanılabileceği işlenmiyordu.
- 3B sahne etiketleri (`"Şüpheli Ters Gölge!"`, `"Eşzamanlı Bot Ağı!"`) cevabı önceden ele veriyordu.

### Hafta 11 · Lab 11 — Adil Yapay Zekâ Mahkemesi (`idx 10`, `fair-lab-data.js`, `fair-lab.js`)
- **Eşik–Yönerge çelişkisi:** Yönerge `%45–50` aralığını önerirken `evalHistoricalBias(46)` `gap = 7 > 6` (BAŞARISIZ), `48` ise `gap = 4` (BAŞARILI) döndürüyordu.
- **Birim hatası:** Kabul oranları arasındaki fark `%` olarak gösteriliyordu (doğrusu **yüzde puanı / `yp` / `pp`**). Ayrıca `fair-lab.js` satır 115'te `G("Fark: %", "Gap: ")` çift argüman hatası vardı.
- **Proxy spoiler'ları:** `fairProxyTab` sütun etiketlerinde `(Adil)`, `(Hassas)`, `— Gizli Proxy?` ifadeleri cevabı doğrudan ele veriyordu.
- Tek bir sayısal ölçütü eşitlemenin bütün önyargıları çözmediği ve insan denetimiyle birlikte itiraz mekanizmasının gerekliliği eksikti.

### Hafta 12 · Lab 12 — Akıllı Sistem Mucidi (`idx 11`, `swarm-lab-data.js`, `swarm-lab.js`)
- **Boids çelişkisi:** `evalBoidsHarmony(30, 80, 80)` sürü uyumunu **%97** gösteriyor ama `sep >= 40` koşulu nedeniyle başarısız sayıyordu.
- **Sahte otomatik kurtarma zamanlayıcısı:** `swarmRescueTab` başlat düğmesine basıldıktan ~1,28 sn sonra (`(step + 1) * 320`) uçuş sonucundan bağımsız olarak otomatik **4/4 başarı** veriyordu.
- **Tek çözümlü ve spoiler'lı Capstone:** `CAPSTONE_PILLARS` seçeneklerinde `"Kör uçuş"`, `"Ödül tuzağı!"` gibi cevabı ele veren ifadeler vardı ve 16 olası kombinasyondan yalnızca 1'i başarılı olabiliyordu.

---

## 4. Puanlama, XP ve İlerleme Sistemi Denetimi

- Labs 6–12'de (`nn`, `gal`, `snd`, `diff`, `det`, `fair`, `swarm`) görevlerin çoğu `u({ marks: { ...s.marks, k: !0 } }, ..., null)` çağrısıyla tamamlanıyordu. Bu durum:
  1. `marks[k]` alanına zaman damgası (`Date.now()`) yerine `true` boolean değeri yazıyordu.
  2. Öğretmen paneline `"mission"` olayı göndermiyor ve XP toast bildirimini tetiklemiyordu.
- `vf()` fonksiyonunda negatif/geçersiz `marks` anahtarlarına karşı koruma sertleştirilmeliydi.
- `localStorage` geri uyumluluğu 3–12 laboratuvarlı eski profilleri bozmadan korumalıydı.
