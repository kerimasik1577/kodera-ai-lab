# Kodera AI Lab — Bilimsel Doğruluk ve Pedagojik Doğrulama Raporu

**Referans Çerçeveler:**
- **AI4K12 Five Big Ideas in AI** (Perception, Representation & Reasoning, Learning, Natural Interaction, Societal Impact — Grades 6–8 band)
- **UNESCO AI Competency Framework for Students** (Human-centred mindset, Ethics of AI, AI techniques & applications, AI system design)
- **MEB Yapay Zekâ Uygulamaları Dersi Öğretim Programı** (Ortaokul düzeyi: veri okuryazarlığı, makine öğrenmesi, etik ve güvenli kullanım)

---

## 1. Temel 38 Kavramın Öğretim Kapsamı ve Bilimsel Doğrulama

| # | Kavram | Öğretildiği Lab(lar) | Bilimsel Doğruluk ve Yaş Grubu (10–14) Kontrolü |
|---|---|---|---|
| 1 | Yapay zekâ | Tüm 12 Lab | İnsan gibi düşünen sihir değil; veri, matematik ve insan tasarımıyla çalışan sistem olarak tanımlanır. |
| 2 | Makine öğrenmesi | Lab 1, 2, 3, 5, 6 | Açık kural yazmak yerine örnek verilerden örüntü çıkarma süreci olarak öğretilir. |
| 3 | Algoritma | Lab 1, 4, 9, 12 | Her algoritmanın yapay zekâ olmadığı; sabit kurallı algoritmalar ile öğrenen modellerin farkı vurgulanır. |
| 4 | Veri | Lab 1, 2, 3, 5, 11 | Nitelik, çeşitlilik ve temsil dengesi somut örneklerle (atık, ses, ışık, başvuru) işlenir. |
| 5 | Özellik (Feature) | Lab 1, 2, 11 | Modelin karar için kullandığı ölçülebilir girdi boyutları (renk/doku, frekans bandı, başarı puanı). |
| 6 | Etiket (Label) | Lab 1, 2, 3 | Gözetimli öğrenmede doğru sınıf bilgisi; hatalı etiketlerin test başarısını düşürdüğü deneyle gösterilir. |
| 7 | Eğitim ve test verisi | Lab 1, 3, 5 | Eğitim verisinde yüksek puan almanın görmediği test başarısı demek olmadığı ayrı veri setleriyle ölçülür. |
| 8 | Gözetimli öğrenme | Lab 1, 3, 4, 5 | Etiketli örneklerden sınıf/komut öğrenme süreci. |
| 9 | Gözetimsiz öğrenme | Lab 2, 12 | Etiketsiz veride benzerlik/uzaklık temelli kümeleme ve aykırı değer keşfi. |
| 10 | Pekiştirmeli öğrenme | Lab 6, 12 | Çevreyle etkileşim, ödül/ceza geri bildirimi ve politika öğrenimi (Q-Learning). |
| 11 | Sınıflandırma | Lab 1, 4, 5 | Girdileri önceden tanımlı kategorilere ayırma ve hata matrisi/yakalama oranı yorumlama. |
| 12 | Kümeleme | Lab 2 | K-Means atama–merkez güncelleme döngüsü ve dirsek (Elbow) analizi; tek mutlak K yanılgısı önlenir. |
| 13 | Aykırı değer (Anomali) | Lab 2 | Normal kümelerden uzak düşen noktalar ve yanlış alarm / kaçırılan anomali dengesi. |
| 14 | Sinir ağları | Lab 3, 12 | Katmanlı nöron yapılarının doğrusal olmayan karar sınırlarını oluşturması. |
| 15 | Nöron | Lab 3 | Girdileri ağırlıklarla çarpıp eşik (bias) ve aktivasyonla dönüştüren matematiksel birim. |
| 16 | Ağırlık | Lab 3 | Bağ kalınlığı/işareti ile karar yüzeyinin eğimini belirleyen öğrenilen parametreler. |
| 17 | Hata ve kayıp (Loss) | Lab 3 | Tahmin ile gerçek etiket arasındaki ölçülebilir fark; eğitim boyunca eğride izlenir. |
| 18 | Geri yayılım (Backprop) | Lab 3 | Çıktı hatasının geriye taşınarak sorumlu ağırlıkların güncellenmesi; canlı sayısal kayıp düşüşüyle eşleşir. |
| 19 | Aşırı öğrenme (Overfitting) | Lab 3 | Gürültülü eğitim örneklerini ezberleyip görmediği testte başarısız olma; gerçek 29/32 vs 24/32 deneyiyle gösterilir. |
| 20 | Bilgisayarlı görü | Lab 4, 11 | Kamera görüntülerinden nesne/işaret algılama; ışık ve hava koşullarının algılamaya etkisi. |
| 21 | Ses tanıma | Lab 5 | Sesin 12 frekans bandına (spektrogram) dönüşümü, gürültü filtresi ve 6 yeni test kaydıyla ölçüm. |
| 22 | Ödül sistemi | Lab 6, 12 | Ödül/ceza tasarımının ajan davranışını şekillendirmesi ve ödül tuzağı (reward hacking). |
| 23 | Dil modelleri (LLM) | Lab 7 | Önceki bağlama göre sonraki token olasılığını tahmin eden istatistiksel modeller. |
| 24 | Token | Lab 7 | Metnin alt-kelime/parçacıklara bölünmesi. |
| 25 | Olasılık | Lab 1, 4, 7 | Kesin bilgi değil olasılıksal tahmin; yüksek olasılık ≠ kesin doğruluk. |
| 26 | Halüsinasyon | Lab 7 | Dil modelinin kulağa akıcı ama olgusal olarak yanlış veya kaynaksız yanıt üretmesi. |
| 27 | RAG | Lab 7 | Yanıtı dış kaynak belgelerine dayandırma; hataları azaltır ama tamamen sıfırlamaz. |
| 28 | Difüzyon | Lab 8 | Rastgele gürültüden adım adım arıtma; 60 küreli 3B modelin öğretici simülasyon olduğu açıkça belirtilir. |
| 29 | Seed (Tohum) | Lab 8 | Başlangıç gürültüsünü belirleyen sayı; aynı tohum + aynı ayar = tekrarlanabilir sonuç. |
| 30 | CFG (Prompt gücü) | Lab 8 | İstem uyumu ile görsel doğallık arasındaki denge (aşırı değerde yanık/bozuk doku). |
| 31 | Öneri sistemleri | Lab 9 | İzleme/beğeni/geçme sinyalleriyle içerik sıralayan öğretici model; sinyallerin belirsiz niyet taşıyabileceği vurgulanır. |
| 32 | Filtre balonu | Lab 9 | Dar etkileşim geri beslemesinin kullanıcıya hep benzer içerikleri göstermesi. |
| 33 | Deepfake & Doğrulama | Lab 10 | Sentetik görsel/ses manipülasyonları, kanıt yetersizliği durumları, C2PA kapsamı ve bağlam doğrulama. |
| 34 | Veri önyargısı | Lab 1, 11 | Eksik temsil veya geçmiş adaletsiz kararların modele yansıması; yüzde puanı (`yp/pp`) ile ölçülür. |
| 35 | Algoritmik adalet | Lab 11 | Alt grup farkları, gizli proxy değişkenler ve tek ölçütün tüm adalet sorunlarını çözmediği bilinci. |
| 36 | Gizlilik & Veri minimizasyonu | Lab 5, 11, 12 | Kişisel veri (PII) ve biyometrik ses gizliliğinin korunması, yalnızca gerekli anonim özelliklerin kullanımı. |
| 37 | Sürü zekâsı | Lab 12 | Merkezi lider olmadan 3 yerel Boids kuralıyla kendiliğinden düzen (emergence) ve hata toleransı. |
| 38 | İnsan denetimi | Lab 11, 12 | Kritik/belirsiz vakalarda insan onayı, şeffaf gerekçe, itiraz hakkı ve acil güvenlik freni. |

---

## 2. Engellenen 14 Kritik Kavram Yanılgısı Kontrol Listesi

| # | Engellenen Kavram Yanılgısı | Platformdaki Önlem ve Doğrulama Yeri |
|---|---|---|
| 1 | *"Yapay zekâ insan gibi düşünür / hisseder."* | Lab 5 (Markov besteci sorusu & metinleri), Lab 7 (olasılıksal token tahmini), Lab 12 final ilkesi. |
| 2 | *"Yapay zekâ her şeyi bilir."* | Lab 7 (yerel kaynak sınırları & kanıtsız iddia), Lab 10–12 soruları. |
| 3 | *"Her algoritma yapay zekâdır."* | Lab 1, Lab 12 (sabit zamanlayıcı/kural vs öğrenen model ayrımı). |
| 4 | *"Daha fazla veri her zaman daha iyi sonuç verir."* | Lab 1 (gürültülü/dengesiz veri deneyi), Lab 11 (veri minimizasyonu ve temsil dengesi). |
| 5 | *"Yüksek güven puanı doğru cevap garantisidir."* | Lab 1 (`phase1-pedagogy.js` notu), Lab 4 (fren eşiği), Lab 5 (Test Doğruluğu vs Güven kartları & Q6). |
| 6 | *"Eğitim başarısı yüksek olan model her zaman başarılıdır."* | Lab 1, Lab 3 (`nnOverfitTab`: 29/32 eğitim vs 24/32 görmediği test), Lab 5 (6 unseen test klibi). |
| 7 | *"Daha büyük sinir ağı her zaman daha iyidir."* | Lab 3 (`nnOverfitTab`: Dev 8+8 ağın gürültüyü ezberleyip Sade 3 nöronlu ağdan düşük test skoru alması). |
| 8 | *"Kümeleme her zaman tek bir doğru sonuç üretir."* | Lab 2 (`galElbowTab` geri bildirimi & Q5/Q11 + K-Means başlangıç hassasiyeti düellosu). |
| 9 | *"En yüksek ödülü alan ajan her zaman doğru davranmıştır."* | Lab 6 (`rlHackTab` ayrı Toplam Ödül vs Gerçek Hedef kartları + Q6/Q7). |
| 10 | *"Dil modeli ürettiği bilgilerin doğruluğunu bilir."* | Lab 7 (`phase1-pedagogy.js` uyarısı + Q3/Q6/Q11). |
| 11 | *"RAG bütün halüsinasyonları ortadan kaldırır."* | Lab 7 (`phase1-pedagogy.js` uyarısı + RAG çelişen/kanıtsız iddia ayrımı & Q7/Q10). |
| 12 | *"Gerçekçi görünen her görüntü gerçektir."* | Lab 10 (bağlam dışı gerçek fotoğraf + C2PA + kaynak doğrulama). |
| 13 | *"Görsel hata bulunan her içerik yapay zekâ üretimidir."* | Lab 10 (`SHADOW_CASES`, `MIRROR_CASES` "Kanıt yetersiz" vakaları + montaj/ışık/açı açıklamaları). |
| 14 | *"Veri gruplarını sayısal olarak eşitlemek bütün adalet sorunlarını çözer."* | Lab 11 (`fairBiasTab` uyarısı + `fairProxyTab` dolaylı değişken testi + `fairHumanTab` insan denetimi ve itiraz hakkı). |

---

## 3. Dil ve İletişim Standartları Kontrolü

- **Yaş grubu (10–14):** Kısa, etken çatılı Türkçe ve İngilizce cümleler; her teknik terimin (ör. *spektrogram*, *proxy değişken*, *yüzde puanı*, *CFG*, *C2PA*, *Boids*) ilk geçtiği yerde sade açıklaması.
- **Destekleyici geri bildirim:** Yanlış tahmin veya başarısız deney öğrenciyi suçlamaz; başarısız deneyin *neden* başarısız olduğunu (ör. fırtına çarpışması, ayrılma `< %40`, yüksek gürültü) açıklar ve yeniden denemeye yönlendirir.
- **İlk tahmin özgürlüğü:** Keşif görevlerinde (ör. Lab 6 Keşif Oranı) ilk tahmin yanlış olsa bile deney sonucunu gözlemleyen öğrenci ilerleyebilir.
