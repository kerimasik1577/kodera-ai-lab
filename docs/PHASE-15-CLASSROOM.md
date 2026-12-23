# Aşama 15 · Öğretmen hesabı ve sınıf yönetimi

Kodera'nın sınıf sürümü kendi sunucusunu ve kalıcı veritabanını kullanır. GitHub Pages üzerindeki bireysel sürüm ve yerel öğretmen görünümü eskisi gibi çalışır. Cihazdaki eski profiller sınıf hizmetine otomatik gönderilmez.

## Öğretmenin ilk dersi

1. Sınıf sitesinden **Öğretmen girişi** seçeneğini açın. ChatGPT hesabınızla oturum açın. Her hesap kendi oluşturduğu sınıfları görür.
2. **Yeni sınıf** ile örneğin 7A adlı bir sınıf oluşturun. Öğrenci adlarını sınıf adına yazmayın.
3. **Öğrenci ekle** üzerinden giriş kartlarını oluşturup yazdırın. Her kartta bir sınıf kodu, öğrenci numarası ve kişisel anahtar bulunur. Kişisel anahtar ilk oluşturulduğunda gösterilir. Kartları tek tek dağıtın. Numaraların hangi öğrenciye ait olduğuna ilişkin eşleştirmeyi okulda tutabilirsiniz.
4. Laboratuvar ve görevi seçin. **Sınıfa uygula** düğmesi açık öğrenci ekranlarını seçilen göreve yönlendirir. Tüm laboratuvarlara izin verebilir, çalışmayı tek laboratuvarla sınırlayabilir veya derse ara verebilirsiniz.
5. Yardım isteyenler listenin başında görünür. **İncele** ile göreve ait hatalı denemeleri ve son yanıtı yanlış olan soru numaralarını inceleyin. Kısa bir ipucu gönderdiğinizde yardım talebi kapanır.
6. Kart kaybolduğunda **Yeni kart ver** seçeneğini kullanın. Önceki kart ve açık oturum geçersiz olur, ilerleme korunur. **Erişimi durdur** mevcut oturumu kapatır. Sınıfı kalıcı olarak silmek için sınıf ayarlarında kodu doğrulayın.

Sınıf başına 60 öğrenci ve tek işlemde 40 kart sınırı vardır. Öğretmen ekranı yaklaşık 5 saniyede bir yenilenir. Öğrenci ekranı değişen ilerlemeyi kısa bir gecikmeyle gönderir ve görünür durumda yaklaşık 6 saniyede bir ders ayarlarını denetler. Bağlantı kesilirse sekmeyi açık tutun. Kaydedildi bilgisini gördükten sonra çıkış yapın.

## Öğrencinin cihazı

Öğrenci kendi kartındaki bilgileri kullanır. Aynı kartla başka cihazdan giriş yapıldığında önceki oturum kapanır. Öğrenci anahtarı başka kişilere verilmemelidir. Ortak cihazlarda ders sonunda **Çıkış** düğmesini kullanın. Öğretmen hesabını öğrenci bilgisayarında açık bırakmayın.

Site erişimiyle ders erişimi farklıdır. Sadece site sahibine açık bir yayında öğrenci kartı, site izninin yerine geçmez. Ayrı öğrenci cihazları için site sahibi sınıf girişinin erişim politikasını ayrıca açmalıdır.

## Kaydedilen bilgiler ve sınırlar

- Sınıf adı, öğretmenin siteye özgü hesap kimliği, yönetim ayarları ve numaralı öğrenci kayıtları tutulur. Öğrenciye uygulama içinde e-posta veya ad sorulmaz.
- 12 laboratuvarın görev işaretleri, keşifler, kısa testlerde soru bazında ilk ve son yanıt kodları, deneme ve hata sayıları, deney ve uygulama başarı durumları aktarılır. XP, görevlerden yeniden hesaplanır.
- Öğretmen panelinde son çalışma alanı, son bağlantı zamanı, yardım durumu ve son öğretmen ipucu bulunur. Çevrim içi göstergesi, son 25 saniyede bağlantı kurmuş etkin öğrenci oturumlarını temel alır.
- Defter metni, kamera verisi, özel taslaklar, final raporunun metni ve deneyin ara adımları sınıf hizmetine gönderilmez. Sekme kapanmadan önce saklamak istediğiniz öğrenci ürünlerini dışa aktarın.
- Sistem, uygulamanın bildirdiği öğrenme sonuçlarını kaydeder. Öğrenci eylemlerini sunucuda yeniden hesaplamaz. Bu göstergeleri sınıf içi dönüt için kullanın. Tek başına sınav veya notlandırma kanıtı saymayın.
- Öğretmen kimliği barındırma hizmetinden gelir. Sunucu her sınıf işleminde sahipliği kontrol eder. Öğrenci anahtarları ve 8 saatlik oturum belirteçleri veritabanında özetleriyle saklanır. Öğrenci yalnızca kendi sonucunu alabilir. Sınıfı silmek ilişkili öğrenci satırlarını da siler.

## Derleme ve denetim

Node.js 24 ile depo kökünden çalıştırın.

```bash
npm ci
npm run build
npm run test:classroom
```

[Öğrenci derlemesi](../classroom/build-lab.mjs) mevcut Kodera paketinden ve aynı görev kataloğundan üretilir. [Sunucu](../classroom/server.mjs) ve [sınıf ekranı](../classroom/portal.js) tek bir Worker modülünde paketlenir. Üretilen dosya `classroom/generated/index.js` konumundadır. Üretim için DB adlı D1 bağlantısı, [şema](../classroom/drizzle/0000_classrooms.sql) ve hesap kimliğini doğrulayan güvenilir barındırma katmanı gerekir. Test için kullanılan bellek içi veritabanını veya önizleme kimliğini üretimde kullanmayın.

`npm run test:release` önceki aşamaların kontrollerini, iki ekran boyutunu, çevrim dışı paketi ve sınıf testlerini birlikte çalıştırır. Sınıf testlerinde farklı kullanıcılarla erişim, oturum yenileme, eşitleme, duraklatma ve veri ayrımı kontrol edilir. 72 görevlik test, ilerleme bildirimlerini taklit eder. Öğrencinin tüm görevleri adım adım çözmesini ölçmez.
