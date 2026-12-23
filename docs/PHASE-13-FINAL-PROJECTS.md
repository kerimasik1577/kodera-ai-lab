# Aşama 13 · Final projesi ve öğrenci ürünleri

[Final projem](https://kerimasik1577.github.io/kodera-ai-lab/#swarm/architect) ana sayfadan ve 12. haftanın dördüncü görevinden açılır. Öğrenci bir konuyu tamamladığında görev biter. Diğer konularda da ayrı ürünler hazırlayabilir.

## Öğrenci akışı

1. **Problemi tanımla.** Akıllı geri dönüşüm, orman yangını erken uyarısı, okul servisi güvenliği, afet kurtarma veya güvenilir haber doğrulama konusunu seç. Kim için hangi sorunu çözeceğini yaz.
2. **Verileri seç.** Üç işaretten en az ikisini kullan. Gerçek görüntü veya kişisel bilgi girmene gerek yok.
3. **Karar modelini kur.** Kaç işaret bir araya geldiğinde işlem yapılacağını belirle.
4. **A modelini sına.** Sekiz kurgu örnekte beklenen kararı ve modelin verdiği kararı karşılaştır.
5. **B modelini dene.** Veriyi veya eşiği değiştir. Aynı örneklerde kaçan ve gereksiz kararları karşılaştır. En az 6 doğru veren bir sürüm seç ve seçimini gerekçelendir. İlk sürümü de seçebilirsin.
6. **Etik riski değerlendir.** Konuya uygun önlemi seç ve kimi nasıl koruyacağını yaz.
7. **Projeni sun.** Bir sonraki deneyini öner. Raporu oluşturduğunda A4 önizlemesi açılır. Öğrenci baskı penceresinden PDF kaydedebilir, önizlemeyi kapatıp beş sayfalık sunumu başlatabilir.

## Öğretmen için

Bu etkinlik açık bir eşik kuralıyla karar vermeyi öğretir. Her konudaki sekiz örnek, üç ikili işaretin tüm birleşimlerini içerir. Ölçüm aynı örnekler üzerinde tekrarlanır. Bu sonuçlar yeni gözlemlerde başarı veya gerçek dünyada güvenlik garantisi vermez.

Yazılı yanıtlarda en az üç farklı sözcük aranır. Gerekçenin anlamını öğretmen değerlendirir. Kararın test tablosuyla tutarlılığını, gözden kaçan bir örneğin etkisini ve öğrencinin insan denetimini nasıl ele aldığını kontrol edin. Çalışma kâğıdında ve rubrikte bu karşılaştırmaya yer verilir.

Her konunun taslağı ile son oluşturulan raporu ayrı saklanır. Taslağı değiştirmek önceki raporu silmez. Rapor güncellendiğinde aynı konunun önceki sürümünün yerini alır. Tamamlanan raporlar öğrenci portfolyosuna ve öğretmenin bireysel öğrenci raporuna eklenir. Farklı cihazlar için mevcut öğrenci dışa ve içe aktarma işlemleri kullanılır.

Önceki görev işaretleri korunur. Dördüncü görevin 50 XP ödülü yalnızca bir kez verilir. Eski dört bileşenli tasarım, **Mimari alıştırması** içinde tekrar denenebilir. Akıllı tahta modunda kişisel taslaklar gösterilmez. Görev 4 sistem tasarımına, görev 6 sürü ölçeğine bağlanır.

## Kontroller

- `npm run build`, `npm run verify` ve `npm test` ile uygulamayı ve proje akışlarını denetleyin.
- `node scripts/build.mjs --offline` ile bağımsız sürüm oluşturulur.
- `scripts/check-viewport.html` sayfasında her iki ekran ölçüsünü de çalıştırın. Test, bellekte tuttuğu geçici profilde 72 görevi açar ve geri dönüşüm projesini sunum sonuna kadar dener.
