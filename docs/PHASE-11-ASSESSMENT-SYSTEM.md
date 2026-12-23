# Aşama 11 — Ölçme ve Değerlendirme Sisteminin Geliştirilmesi

Bu doküman, Kodera AI Lab platformunun ölçme-değerlendirme altyapısında yapılan pedagojik, bilişsel analitik ve arayüz geliştirmelerini özetler.

---

## 1. Tespit Edilen Sorunlar ve İyileştirme Alanları

1. **Hatalı “İlgili deney” Eşlemesi (`e % 6`):** Mevcut sınav penceresi (`gF`) her soruyu kazanım haritasına göre değil `soruIndeksi % 6` işlemine göre rastgele bir göreve bağlıyor ve tıklanamaz metin olarak gösteriyordu (ör. Model Atölyesi S6 sınıf dengesizliği sorusu `L0-O2` yerine M6’ya yönleniyordu).
2. **Sınav İçi Bilişsel ve Kazanım Görünürlüğü Eksikliği:** 144 sorunun tamamı düzenli bir Bloom dağılımına (2 Temel Kavram, 3 Neden–Sonuç, 3 Deney Yorumlama, 2 Günlük Hayat, 1 Hata Bulma, 1 Yeni Duruma Aktarım) sahip olmasına karşın öğrenci sınav sırasında hangi beceriyi ve kazanımı ölçtüğünü göremiyordu.
3. **Kısıtlı Değerlendirme Modları:** Yalnızca sıralı A (S1–6), B (S7–12) ve Yanlışlarım modları bulunuyordu; 4 kazanımın tamamını tek seferde örnekleyen hızlı bir tanılayıcı tarama veya tek kazanıma odaklanma seçeneği yoktu.
4. **Sınav Sonu İncelemede Çeldirici Geri Bildirimi Eksikliği:** Yanlış yanıt verilen sorularda inceleme akordeonu yalnızca genel doğru cevabı (`item[4]`) gösteriyor, öğrencinin seçtiği yanlış çeldiriciye özgü yanılgı açıklamasını (`item[5]`/`item[6]`) göstermiyordu.
5. **Üstbilişsel Eminlik Kalibrasyonu (Confidence Calibration) ve Çıkış Bileti Eksikliği:** Öğrencinin cevabından ne kadar emin olduğunu ölçen isteğe bağlı kalibrasyon ve laboratuvar içi öz-değerlendirme çıkış bileti bulunmuyordu.
6. **Bloom Profili ve Çeldirici Bazlı Yanılgı Radarı:** Öğrenci ve öğretmen panellerinde bilişsel beceri dağılımı ve sınıfın en sık düştüğü somut çeldirici yanılgıları ayrıştırılmıyordu.

---

## 2. Aşama 11 Geliştirmeleri

### 2.1. 144 Soruluk Bilişsel Taksonomi ve Tanılayıcı Motor ([`src/data/phase11.js`](file:///home/antigravity/kerimasik1577/kodera-ai-lab/src/data/phase11.js))

- **6 Bilişsel Boyut (`k11Skills`):**
  - `Temel kavram` (Anla · Q1–Q2 · 24 soru)
  - `Neden–sonuç` (Anla · Q3–Q5 · 36 soru)
  - `Deney yorumlama` (Analiz Et · Q6–Q8 · 36 soru)
  - `Günlük hayat` (Uygula · Q9–Q10 · 24 soru)
  - `Hata bulma` (Değerlendir · Q11 · 12 soru)
  - `Yeni duruma aktarım` (Yarat/Uygula · Q12 · 12 soru)
- **Kesin Kazanım–Görev Eşlemesi (`k11QuestionMeta`):** 144 sorunun tamamını `__KODERA_P5_OUTCOME_MAP__` üzerinden gerçek `L{i}-O{1..4}` kazanımına ve o kazanımı öğreten kesin görev indeksine bağlar.
- **Yeni Biçimlendirici Modlar:**
  - **Kazanım Taraması (`D`, 4 soru):** 4 kazanımın her birinden 1 soru seçer; önce yanıtlanmamış, sonra yanlış yapılmış soruları önceliklendirir.
  - **Kazanım Odağı (3 soru):** Öğrenci sınav başlangıç ekranındaki 4 kazanım kartından herhangi birine tıklayarak o kazanımın 3 sorusunu çalışabilir.
  - **Tam Değerlendirme (`12`, 12 soru):** Tüm 12 soruyu 4 kazanım arasında dengeli sırayla (ilk 4 soruda tüm 4 kazanım örneklenecek biçimde) sunar.
  - Mevcut `A`, `B` ve `Yanlışlarım` modları ve geçmiş turlar %100 korunur.

### 2.2. İsteğe Bağlı Eminlik Kalibrasyonu ve Çıkış Bileti ([`src/features/phase11.js`](file:///home/antigravity/kerimasik1577/kodera-ai-lab/src/features/phase11.js))

- **“Ne kadar eminsin? (isteğe bağlı)”** seçicisi (`Tahmin ediyorum`, `Emin gibiyim`, `Çok eminim`): Yanıtlamayı engellemez; seçildiğinde cevabı 4 kalibrasyon bölgesinde sınıflandırır:
  - *Sağlam bilgi* (Emin + Doğru)
  - *Tereddütlü doğru* (Tahmin + Doğru)
  - *Aşırı güvenli yanılgı* (Çok emin + Yanlış — yapay zekâdaki “yüksek güven ≠ doğruluk” kavramıyla doğrudan bağ kurar)
  - *Farkında olunan eksik* (Tereddütlü/Orta + Yanlış)
- **Kişiselleştirilmiş Yanıt ve Tur Sonu Raporu (`K11Quiz`):**
  - Yanlış yanıtta hem seçilen çeldiriciye özgü yanılgı açıklaması hem de **tek tıkla ilgili göreve geçiş** (`Görevi aç`) sunulur.
  - Tur sonunda kazanım bazlı başarı kartları ve kalibrasyon özeti yer alır.
- **Kendini Değerlendir (Çıkış Bileti):** Her laboratuvarda 3 maddelik, XP’yi etkilemeyen, öğrenci ve mod bazlı izole (`kodera.p11.selfcheck.v1`) biçimlendirici öz-değerlendirme.

### 2.3. Öğrenci ve Öğretmen Gelişmiş Ölçme Kartları

- **Öğrenci Paneli → Kazanımlarım (`K11StudentAssessmentCard`):** 6 boyutlu **Bloom Bilişsel Beceri Dağılımı**, öncelikli gelişim becerisi önerisi, **Eminlik Kalibrasyonu** ve **Çıkış Bileti** özeti. Veri yokken asla yapay sıfır üretmez (`Ölçülmedi`).
- **Öğretmen Paneli → Sınıf Analizi (`K11TeacherAssessmentCard`):** **Sınıfın Bloom Beceri Profili**, öğrencilerin gerçekte en çok seçtiği yanlış seçenekleri ve açıklamalarını listeleyen **Çeldirici Bazlı Kavram Yanılgısı Radarı**, ve **Sınıf Eminlik Kalibrasyonu** özeti (mevcut sınıf/öğrenci/laboratuvar/tarih filtreleriyle tam uyumlu).

---

## 3. Eklenen ve Değiştirilen Dosyalar

- **Yeni dosyalar:**
  - `src/data/phase11.js` — Bilişsel taksonomi, tanılayıcı tur üreticileri, kalibrasyon ve sınıf çeldirici analitiği
  - `src/features/phase11.js` — `K11Quiz`, `K11StudentAssessmentCard`, `K11TeacherAssessmentCard`
  - `src/styles/phase11.css` — Erişilebilir, yüksek kontrastlı ve mobil uyumlu stiller
  - `scripts/phase11-build.mjs` — Build bağlantısı
  - `scripts/test-phase11.mjs` — Tekrar çalıştırılabilir Aşama 11 otomatik test paketi
  - `docs/PHASE-11-ASSESSMENT-SYSTEM.md` — Bu doküman
- **Güncellenen dosyalar:**
  - `scripts/build.mjs`, `package.json`, `index.html`

---

## 4. Doğrulama Komutları

```bash
npm run build
npm run verify
npm test
node scripts/test-phase6.mjs
node scripts/test-phase11.mjs
```
