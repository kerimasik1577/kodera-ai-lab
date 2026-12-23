# Aşama 14 · Ortak görev ve ilerleme yönetimi

Kodera'nın 12 laboratuvarı aynı görev, sekme ve puan kurallarını kullanır. Öğrenciler için sayfa adresleri ve tarayıcıdaki v3 kayıt biçimi korunur. TypeScript geçişi ortak işlevler ve üç React bileşeniyle başladı. Simülasyon motorları ve eski uygulama kabuğu JavaScript ile çalışmaya devam eder.

## Hangi değişiklik nerede yapılır?

| Konu | Kaynak |
| --- | --- |
| Laboratuvar kimliği, hafta, sahne, görseller, görev sekmeleri, keşif alanları ve başarı olayları | [catalog.ts](../src/academy/catalog.ts) |
| Göreve giriş, etkin sekme, dil modeli sayfası ve keşif ayrımı | [navigation.ts](../src/academy/navigation.ts) |
| Tamamlama, XP, sıradaki görev, haftalık sıra, ilerleme yüzdesi ve içe aktarılan işaretler | [progress.ts](../src/academy/progress.ts) |
| Görev başlığı, görev seçim satırı, haftalık ilerleme | [components.tsx](../src/academy/components.tsx) |
| Derleme ve mevcut uygulamayla bağlantı | [academy.mjs](../scripts/academy.mjs) |
| Her laboratuvarın beklenen sonuçları | [tests/labs](../tests/labs) |

Laboratuvarın dizideki konumu kayıt anahtarıdır. Örneğin Galaksi, ikinci haftada işlenir ve öğrenci kaydında 6 numaralı konumda kalır. Ders sırasını değiştirmek için ilgili hafta değerlerini değiştirin. Dizi konumlarının değişmesi eski kayıtları yanlış laboratuvarlara bağlar.

İlk üç laboratuvarda keşif sekmeleri vardır. Diğer dokuzunda sekme ilgili görevi seçer. Görevi yeniden seçmek başlangıç çalışma alanını açar. Devam et düğmesi kaydedilen ara adıma döner.

## Puan nasıl verilir?

1. Simülasyon, öğrenci eylemini değerlendirir ve başarı durumunda görev numarasını iletir. Görev numaraları kodda 0 ile 5 arasındadır.
2. Ortak işlev olayın ilgili laboratuvar ve görevle eşleştiğini doğrular. Tek eylemde birden fazla görev tamamlanabilir. Aynı görev ikinci kez puan kazandırmaz.
3. Dört ana görev 50'şer, iki ek görev 25'er XP getirir. Bir laboratuvardaki görevlerden en fazla 250 XP alınır.
4. İlerleme yüzdesinde ana görevler %40, ek görevler %10, deney rotası %15, uygulama %20 ve yanıtlanan sorular %15 ağırlık taşır.

İçe aktarma, eski doğru/yanlış işaretlerini ve pozitif zaman damgalarını okuyabilir. İki zaman damgası birleştiğinde ilk tamamlama zamanı kalır. Sıradan ekran güncellemeleri doğrudan görev işareti yazamaz. Galaksi uygulamasında gruplar hazır olduğunda karşılaştırma düğmesi açılır. Başarı ancak karşılaştırma yapıldığında hem öğrencide hem öğretmen raporunda görünür.

## Test ve yayın

Node.js 22 veya 24 ile depo kökünde çalıştırın. Tarayıcı testi için yerel Chrome kullanılır. Başka bir Chromium çalıştırılacaksa KODERA_CHROME ortam değişkenini tarayıcının çalıştırılabilir dosyasına ayarlayın.

```bash
npm ci
npm run test:release
```

Bu komut tür denetimi, derleme, laboratuvar ve regresyon testleri, çıktı doğrulama, çevrim dışı öğrenci sürümü ve iki ekran boyutundaki tarayıcı testini çalıştırır. GitHub Pages için üretilen index.html ve değişen samples dosyalarını kaynaklarla birlikte kaydedin. Çevrim dışı deneme dosyası Git'e eklenmez.

Tek laboratuvarı incelemek için kaynak değişiminden sonra paketi yeniden derleyin.

```bash
npm run build
npm run test:lab -- galaxy
```

Parametresiz `npm run test:lab` her laboratuvarı ayrı bir süreçte açar ve ortak kontrolleri de çalıştırır. Her testin kendi öğrenci profili ve bellek içi deposu vardır. Örneklerde beklenen sekmeler, olaylar, deney sonuçları ve öğrenci girişleri kurallardan bağımsız olarak tanımlanır.

- 72 görev için başlangıç ekranı, etkin sekme, başarı veya başarısızlık bildiriminin etkisi, tekrarlanan puan ve kayıt kontrol edilir. Üretilen kodda her başarı olayının karşılığı aranır.
- 11 keşif alanı, 144 soru ile 48 kazanımın bağlantısı, 12 deneyde üçer hesaplama ve 12 uygulamada başarılı ve başarısız örnekler sınanır.
- Önceki testler Türkçe ve İngilizce görünümleri, 2B ve 3B bileşenleri, öğretmen ve öğrenci ayrımını, profil aktarımını ve final projelerini kapsar.
- [Tarayıcı testi](../scripts/check-viewport.html) 1366 × 768 ve 390 × 844 boyutlarında 72 görevi açar. İlk kontrolü, yatay taşmayı, ipuçlarını ve etkin görevi denetler. Dedektifin iki gölge vakasını, final projesi ve sunumu ile Galaksi karşılaştırmasını arayüzden yürütür.

Görev puanı testleri simülasyonun ürettiği başarı bildirimini taklit eder. Tarayıcıda her görevin tüm çözüm adımları oynanmaz. Ekran ölçümleri 2B modunda yapılır. 3B kontrolleri sahne bağlantılarını ve kamera davranışlarını sınar. Fiziksel cihazlarda görüntü kalitesi ve kare hızı ayrıca değerlendirilmelidir.
