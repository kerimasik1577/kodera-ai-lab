# Kodera AI Lab — 144 Soruluk Soru Bankası Analizi (Önce vs Sonra)

**Kapsam:** 12 Laboratuvar × 12 Soru = **144 Türkçe + 144 İngilizce soru**  
**Kaynak Dosyalar:** `src/data/qb-labs-1-6.js`, `src/data/qb-labs-7-12.js`, `src/patches/phase1-pedagogy.js`

---

## 1. Genel Karşılaştırma Özeti (Önce vs Sonra)

| Ölçüm Göstergesi | Önce (TR) | Sonra (TR) | Önce (EN) | Sonra (EN) | Değerlendirme |
|---|---:|---:|---:|---:|---|
| Toplam soru sayısı | 144 | **144** | 144 | **144** | Tam korundu |
| Doğru cevabın kesinlikle en uzun olduğu soru sayısı | 115 (%79,9) | **48 (%33,3)** | 117 (%81,3) | **48 (%33,3)** | İdeal rastgele şans bandında (%33,3) |
| Doğru cevabın orta uzunlukta olduğu soru sayısı | 22 (%15,3) | **40 (%27,8)** | 21 (%14,6) | **48 (%33,3)** | Dengeli dağılım |
| Doğru cevabın kesinlikle en kısa olduğu soru sayısı | 7 (%4,9) | **56 (%38,9)** | 6 (%4,2) | **48 (%33,3)** | Uzunluk stratejisi tamamen etkisiz |
| Yeni 6 labda (indeks 6–11) doğrunun en uzun olması | 70/72 (%97,2) | **25/72 (%34,7)** | 70/72 (%97,2) | **25/72 (%34,7)** | −62,5 yüzde puanı düzelme |
| Ortalama karakter uzunluğu (Doğru / Çeldirici) | 58,5 / 28,0 | **57,8 / 58,7** | 55,9 / 28,0 | **56,3 / 55,4** | Fark +30,5 → −0,9 karakter (TR) |
| Ortalama kelime sayısı (Doğru / Çeldirici) | 7,9 / 3,9 | **7,9 / 8,0** | 8,9 / 4,6 | **9,0 / 9,0** | Birebir paralel cümle derinliği |
| Seçeneğe özgü yanlış geri bildirim | 0/144 (%0) | **144/144 (%100)** | 0/144 (%0) | **144/144 (%100)** | Her yanlış seçenekte hedefli açıklama |
| `hF()` karıştırma sonrası A/B/C konumu dağılımı | Dengeli | **48 / 48 / 48** | Dengeli | **48 / 48 / 48** | Karıştırma ve geri bildirim %100 uyumlu |
| Yakın/tekrar eden soru çifti (Jaccard ≥ 0,85) | — | **0** | — | **0** | Her soru benzersiz kazanım ölçer |

> **Önemli Metodoloji Notu:** Uzunluk dengesi anlamsız dolgu kelimeleri eklenerek değil; gereksiz açıklayıcı ifadeleri doğru şıktan geri bildirim metnine taşıyıp her çeldiriciyi öğrencinin gerçekte kurabileceği tam, dil bilgisi açısından paralel bir kavram yanılgısına dönüştürerek sağlandı.

---

## 2. Laboratuvar Bazında Önce vs Sonra Karşılaştırma Tablosu

| Hafta & Laboratuvar | Önce TR En Uzun | Sonra TR En Uzun | Önce TR Ort. (D / Ç) | Sonra TR Ort. (D / Ç) | Önce EN En Uzun | Sonra EN En Uzun | Önce EN Ort. (D / Ç) | Sonra EN Ort. (D / Ç) |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| H1 · Model Atölyesi (`idx 0`) | 8/12 | **1/12** | 33,8 / 27,4 | **50,7 / 54,3** | 5/12 | **3/12** | 35,3 / 28,2 | **52,3 / 51,9** |
| H2 · Anlam Galaksisi (`idx 6`) | 11/12 | **4/12** | 73,6 / 33,0 | **52,7 / 56,3** | 12/12 | **4/12** | 67,3 / 35,3 | **51,8 / 52,0** |
| H3 · Yapay Beyin Stüdyosu (`idx 5`) | 12/12 | **4/12** | 74,0 / 36,0 | **59,8 / 59,0** | 12/12 | **4/12** | 71,8 / 35,8 | **58,9 / 55,6** |
| H4 · Otonom Şehir (`idx 1`) | 6/12 | **5/12** | 34,1 / 26,2 | **60,0 / 60,0** | 6/12 | **4/12** | 31,2 / 26,0 | **59,1 / 59,6** |
| H5 · Ses Dalgası & Müzik AI (`idx 7`) | 12/12 | **4/12** | 73,8 / 30,0 | **58,1 / 61,5** | 12/12 | **4/12** | 73,9 / 28,7 | **55,1 / 57,6** |
| H6 · Oyun Zekâsı Arenası (`idx 4`) | 10/12 | **4/12** | 52,4 / 26,1 | **53,8 / 53,9** | 12/12 | **4/12** | 52,9 / 27,3 | **52,7 / 51,9** |
| H7 · Dil Modelinin İçinde (`idx 2`) | 6/12 | **4/12** | 34,3 / 27,4 | **54,6 / 54,7** | 7/12 | **4/12** | 37,4 / 28,3 | **55,7 / 52,8** |
| H8 · Hayalden Görsele (`idx 8`) | 12/12 | **4/12** | 68,7 / 29,1 | **58,2 / 59,7** | 12/12 | **4/12** | 65,9 / 29,0 | **57,1 / 55,9** |
| H9 · Sosyal Medya Algoritması (`idx 3`) | 3/12 | **5/12** | 19,3 / 14,1 | **61,3 / 59,8** | 5/12 | **4/12** | 19,1 / 13,8 | **55,3 / 54,6** |
| H10 · Gerçek mi, Yapay mı? (`idx 9`) | 11/12 | **6/12** | 79,2 / 31,7 | **60,4 / 59,5** | 11/12 | **5/12** | 68,6 / 30,0 | **57,9 / 54,3** |
| H11 · Adil Yapay Zekâ Mahkemesi (`idx 10`) | 12/12 | **3/12** | 72,6 / 28,5 | **62,3 / 63,6** | 11/12 | **4/12** | 69,6 / 29,0 | **59,6 / 58,2** |
| H12 · Akıllı Sistem Mucidi (`idx 11`) | 12/12 | **4/12** | 80,3 / 32,4 | **61,9 / 62,7** | 12/12 | **4/12** | 73,6 / 28,6 | **60,2 / 60,1** |
| **TOPLAM (144 Soru)** | **115/144 (%79,9)** | **48/144 (%33,3)** | **58,5 / 28,0** | **57,8 / 58,7** | **117/144 (%81,3)** | **48/144 (%33,3)** | **55,9 / 28,0** | **56,3 / 55,4** |

---

## 3. Bloom Yenilenmiş Taksonomisi ve Soru Türü Dağılımı

Her laboratuvardaki 12 soru aşağıdaki pedagojik matris gözetilerek yapılandırılmıştır:

- **Q1–Q2 (2 soru):** Temel kavram bilgisi (Hatırlama / Anlama)
- **Q3–Q5 (3 soru):** Kavrama ve neden-sonuç ilişkisi (Anlama / Analiz)
- **Q6–Q8 (3 soru):** Deney sonucu, tablo ve metrik yorumlama (Analiz / Değerlendirme)
- **Q9–Q10 (2 soru):** Günlük hayat senaryosu ve sorumlu kullanım (Uygulama / Değerlendirme)
- **Q11 (1 soru):** Hata / kavram yanılgısı bulma (Analiz / Değerlendirme)
- **Q12 (1 soru):** Bilgiyi yeni bir bağlama transfer etme (Uygulama / Yaratma)

---

## 4. Çeldirici Kalitesi Dönüşümü (Örnek)

**Önce (Eski Lab 11 Q1):**
- Doğru: *Eğitim verisinde bazı grupların eksik veya geçmişteki adaletsiz kararların aynen yer aldığında* (95 kr)
- Çeldiriciler: *Bilgisayarın kasası koyu renk olduğunda* (38 kr) · *Klavye Türkçe olduğunda* (24 kr)

**Sonra (Yeni Lab 11 Q1):**
- Soru: *Bir burs değerlendirme modeli geçmiş başvuru kayıtlarından eğitildi ve bir bölgenin kabul oranı diğerinden 32 yüzde puanı düşük çıktı. Bunun temel nedeni ne olabilir?*
- Seçenekler (paralel yapı ve uzunluk):
  - *Geçmiş veride o bölgenin örnekleri az veya eski kararlar dengesizdir.* (Doğru)
  - *Bilgisayar programı bölge adını okumadan rastgele sayı üretmektedir.* (Çeldirici 1 — rastgelelik yanılgısı + özel geri bildirim)
  - *Model aynı veriyle ikinci kez eğitildiğinde fark kendiliğinden tersine döner.* (Çeldirici 2 — yeniden eğitim yanılgısı + özel geri bildirim)
