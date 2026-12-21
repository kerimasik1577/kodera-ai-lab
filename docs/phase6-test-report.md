# Aşama 6 doğrulaması

Mevcut affb6ea sürümünün derlenmiş çıktısıyla yerel başlangıç dosyası aynı Git nesne kimliğini verdi. Testler kontrollü yerel tarayıcı profillerinde, örnek kullanıcılarla çalıştı. Öğrenci katılımı veya etkililik bulgusu yoktur.

| Komut | Gözlem |
|---|---|
| node scripts/build.mjs | Üretim belgesi, ayrı görseller ve eğitim paketi oluştu. |
| node scripts/verify.mjs | Mevcut paket kontrolleri ve V8 ayrıştırması geçti. |
| node scripts/test-phase1.mjs | 75 başarılı |
| node scripts/test-phase3.mjs | 24 deney rotası başarılı |
| node --test scripts/test-phase4.mjs | 14 başarılı |
| node --test scripts/test-phase5.mjs | 19 başarılı |
| node --test scripts/test-phase6.mjs | 14 başarılı |
| python scripts/test-phase6-browser.py | 154 rota, ayrı deneme alanı ve 5 dosya başarılı |
| node scripts/build.mjs --offline | İndirme düğmesinin ürettiği HTML ile dosya karşılaştırması eşleşti. |

Tarayıcı denetimi için Python 3.10 üzeri, Playwright ve Chromium gerekir. Kurulu Chromium yolu CHROME_PATH ile tanımlanabilir. Betik geçici sunucu kullanır, dış medya ağını engeller ve dışa aktarılan geçici dosyaları temizler. npm test mevcut temel paketi çalıştırır. Diğer testler tablodaki ayrı komutlarla çalışır.

## Ek senaryolar

- Beş grafik profili, WebGL kaybı ve kamera alanının temizlenmesi. Düşük profilde örnek tuval 478 × 316, aynı cihazın dengeli profilinde 664 × 439 piksel oldu.
- Hatalı JSON, depolama sınırı, ikinci sekme değişikliği, bilinmeyen yedek anahtarı, yinelenen geri yükleme ve başarısız yazmayı geri alma kontrol edildi. Ana ilerleme kaydındaki koruma ikincil kayıtların eşzamanlı düzenlemelerini birleştirmez.
- Türkçe denemede yanlış yanıt, ipucu, doğru yanıt, son test, açık yanıt, öğretmen ve öğrenci formları, katılımcı değişimi, PDF metni ve dışa aktarma denetlendi. Kalıcılık kilidi için yalnız sentetik son test tarihi sekiz gün geriye taşındı.
- 12 laboratuvarın üç formu ve iki dilinde seçenek tekilliği, puan sınırları, boş değer, eşleştirme ve yıl değişimindeki 7 gün kuralı denetlendi.
- Kamera/mikrofonla gerçek öğrenci kaydı yapılmadı. Canlı video akışının dış sunucuya bağlı kısmı test ortamında kapalıydı. Çevrim dışı alternatif kullanıldı.

Ayrıntılar [performans](phase6-performance-report.md), [erişilebilirlik](phase6-accessibility-report.md) ve [pilot hazırlık](phase6-pilot-readiness.md) raporlarında.
