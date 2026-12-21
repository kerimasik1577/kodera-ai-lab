# Aşama 6 · İlerleme

Başlangıç sürümü affb6ea. Aşama 5D dahil, başlangıç derlemesi GitHub ile aynı. 75 temel test, 24 deney rotası, 14 uygulama ve 19 Aşama 5 testi geçti.

- 6A / Grafik ve yükleme. Beş profil, sahne temizliği, görünürlük ve kare süresi denetimi, 12 ayrı eğitim görseli, 2B geçiş. İlk derleme 7,88 MiB, bu adımda 5,65 MiB. İlk ölçümler yazılımsal Chromium üzerinde. Dört yeni birim testi ve 12 uyumluluk rotası çalıştırıldı. Harici video kaynağına erişim olmadığında yerleşik animasyon devreye giriyor.
- Tek HTML için çevrim içi Görünüm ve ses menüsündeki indirme düğmesi veya `node scripts/build.mjs --offline` kullanılabilir. Statik yayında index.html ile samples dizini birlikte dağıtılır.
- Sonraki adımlar 6B erişilebilirlik, 6C veri ve 6D pilot. Gerçek öğrenci testi yapılmadı.

- 6A ikinci geçişinde 49 görsel daha ve öğretmen/gelişim verileri gerektiğinde yükleniyor. Ana belge 2,85 MiB. İndirme düğmesinin çıktısı çevrim dışı derlemeyle aynı.
- 6B geçici tahta, kontrast, hareket, klavye ve palet denetimleri eklendi. 15 giriş ekranında iki dilde 10 genişlik tarandı. Tahtadan çıkınca öğrenci kaydı bayt bazında değişmedi.

- 6C ana v3 kayıt için biçim ve sekme denetimi, salt okunur kurtarma, geri alınabilir yazma ve ayrı cihaz yedeği eklendi. Chromium denemelerinde bozuk dosya reddedildi, sağlam dosya açıldı, hatalı yerel kayıt korunurken kota uyarısı gösterildi.

- 6D öğrenci pilotu öğretmen ekranına eklendi. 12 laboratuvarda paralel soru formları, kontrollü öğrenme rotası, gözlem, açık uçlu puanlama, transfer, motivasyon ve yedi günlük kalıcılık yer alıyor. Ayrı deneme ve gerçek kayıt alanları, dört CSV, JSON yedek/geri yükleme ve PDF yazdırma uygulandı.
- Son derlemede ana HTML 2,91 MiB. 14 yeni otomatik test ile 154 iki dilli rota kontrolü geçti. Gerçek sınıf, Safari ve hedef mobil performans için [test raporundaki](phase6-test-report.md) açık noktalar geçerli.
