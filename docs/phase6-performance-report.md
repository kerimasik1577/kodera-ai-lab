# Performans ölçümü

Başlangıç affb6ea. Test cihazı fiziksel okul bilgisayarı değil, yerel HTTP üzerinde yazılım grafik hızlandırmalı başsız Chromium. Değerler tek karşılaştırma koşusundan gelir. CDN, ağ sıkıştırma ve gerçek öğrenci deneyimi değişebilir.

| Ölçüm | Başlangıç | Aşama 6 |
|---|---:|---:|
| Ana HTML, MiB | 7,88 | 2,91 |
| Yerel ilk içerik, ms | 160 | 44 |
| Yerel LCP, ms | 536 | 228 |
| Tarayıcı yükleme olayı, ms | 500 | 216 |
| 20 geçiş sonunda GC sonrası JS heap, MB | 16,4 | 11,6 |
| Lighthouse mobil performans /100 | 29 | 35 |
| Lighthouse mobil erişilebilirlik /100 | 96 | 100 |
| Lighthouse mobil LCP, sn | 41,2 | 16,0 |
| Lighthouse mobil CLS | — | 0,002 |
| Lighthouse mobil TBT, ms | 1550 | 870 |

İlk beş satır, yerel 6D ölçümüne aittir. Lighthouse 13.9.1, sıkıştırmasız yerel HTTP ve varsayılan mobil yavaşlatma kullandı. Son ölçümde kapak yüklemesi ertelendi ve açılış metni belge akışından çıkarıldı. 2,5 saniyelik mobil LCP ve 90 performans hedefleri karşılanmadı. Gerçek kullanıcı INP verisi yok. TBT onun yerine kullanılamaz.

## İlk geçişte görünüm açılışı ve kare hızı

| Laboratuvar | Giriş ms | Tarayıcı kare/sn |
|---|---:|---:|
| Model | 51 | 60,8 |
| Şehir | 2369 | 59,8 |
| Dil | 36 | 60,7 |
| Sosyal | 106 | 59,8 |
| Oyun | 480 | 38,6 |
| Beyin | 585 | 58,4 |
| Galaksi | 319 | 37,4 |
| Ses | 440 | 42,9 |
| Görsel | 437 | 55,0 |
| Dedektif | 657 | 48,9 |
| Adalet | 492 | 41,4 |
| Sürü | 629 | 23,1 |

Ölçüm 1024 × 768 pencerede rota değişiminden uygulama panelinin bağlanmasına kadar geçen süreyi ve kısa bir requestAnimationFrame örneklemesini gösterir. Gerçek GPU çizim sayısını veya etkileşim gecikmesini ölçmez. Sürü ve şehir öncelikli saha denemesi gerektirir. 45–60 FPS tüm sahnelerde doğrulanmadı. Sürüde düşük moda özel dekor azaltımı eklenmiştir.

## Dağıtım

Ana belge, 12 eğitim görselini, 49 görseli ve öğretmen/gelişim verisini ayrı yükler. Yayın için index.html ve samples dizini birlikte gereklidir. Tek dosya için node scripts/build.mjs --offline komutu veya Görünüm ve ses bölümündeki indirme düğmesi kullanılır. Harici kliplere bağlantı yoksa yerleşik canlandırma devreye girer. Otomatik mod yavaş karelerde çözünürlük ve gölge maliyetini azaltır. İlgili 3B sahnelerin çizimi sayfa veya sahne görünmüyorsa bekler. Sekme geçişinde dinleyiciler ve sahne kaynakları temizlenir. Bu gözlem uzun süreli bellek sızıntısını dışlamaz.
