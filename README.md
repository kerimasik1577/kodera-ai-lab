# Kodera AI Lab

[Uygulamayı aç](https://kerimasik1577.github.io/kodera-ai-lab/)

5–8. sınıflar için 12 haftalık programda 12 etkileşimli yapay zekâ laboratuvarı. Arayüz Türkçe ve İngilizce kullanılabilir.

| Laboratuvar | Deney |
| --- | --- |
| [Model Atölyesi](https://kerimasik1577.github.io/kodera-ai-lab/#training) | Nesneleri etiketle, geri dönüşüm robotunu eğit ve veri dengesinin etkisini karşılaştır. |
| [Anlam Galaksisi](https://kerimasik1577.github.io/kodera-ai-lab/#galaxy) | Yıldızları kümelere ayır ve aykırı örnekleri bul. |
| [Yapay Beyin Stüdyosu](https://kerimasik1577.github.io/kodera-ai-lab/#brain) | Tek nöronu eğit ve gizli katmanın etkisini karşılaştır. |
| [Otonom Şehir](https://kerimasik1577.github.io/kodera-ai-lab/#city) | **Eğit ve sür** ile başla. Tabela modelini farklı hava koşullarında sına. |
| [Ses Dalgası ve Müzik AI](https://kerimasik1577.github.io/kodera-ai-lab/#sound) | Ses bantlarını karşılaştır ve gürültüyü süz. |
| [Oyun Zekâsı Arenası](https://kerimasik1577.github.io/kodera-ai-lab/#rl/arena) | Pekiştirmeli öğrenme (Q-Learning) ile ödül/ceza vererek robotu eğit, ödül tuzağını keşfet ve kendi parkurunu tasarla. |
| [Dil Modelinin İçinde](https://kerimasik1577.github.io/kodera-ai-lab/#llm) | Sözcük olasılıklarını değiştir, metin üret ve iddiaları kurgusal okul arşivindeki belgelerle karşılaştır. |
| [Hayalden Görsele](https://kerimasik1577.github.io/kodera-ai-lab/#diff) | Gürültüyü adım adım azalt ve tohumun etkisini sına. |
| [Sosyal Medya Algoritması](https://kerimasik1577.github.io/kodera-ai-lab/#social/feed) | Dikey 9:16 Reels akışında kısa videoları izle, önerilerin nasıl değiştiğini incele ve kendi sıralama kuralını oluştur. |
| [Gerçek mi, Yapay mı?](https://kerimasik1577.github.io/kodera-ai-lab/#detective) | Gölgeleri, yansımaları ve kaynakları incele. |
| [Adil Yapay Zekâ Mahkemesi](https://kerimasik1577.github.io/kodera-ai-lab/#fair) | Kabul oranlarını karşılaştır ve insan denetimini dene. |
| [Akıllı Sistem Mucidi](https://kerimasik1577.github.io/kodera-ai-lab/#swarm) | Kurtarma uçuşunu planla ve tasarımını sına. |

## Aşama 15 · Öğretmen hesabı ve sınıf yönetimi

[Sınıf sürümü kılavuzunda](docs/PHASE-15-CLASSROOM.md) öğretmen hesabı, öğrenci kartları, görev atama, erişim denetimi, otomatik ilerleme kaydı ve yardım istekleri açıklanır. Bu sürüm ayrı bir sunucuda çalışır. Aşağıdaki GitHub Pages bağlantıları bireysel ve cihazda kayıtlı sürüme aittir.

## 12. hafta · Final projem

[Final projesini aç](https://kerimasik1577.github.io/kodera-ai-lab/#swarm/architect) ve beş konudan birini seç. Karar modelini kur, aynı sekiz örnekte iki sürümü karşılaştır, riskleri değerlendir ve sonuçlarını sun. Raporunu **Gelişimim → Portfolyom** bölümünden yeniden açabilirsin.

[Öğrenci adımları ve öğretmen rehberi](docs/PHASE-13-FINAL-PROJECTS.md)

## Yeni deneyleri doğrudan aç

### Model Atölyesi

- [Fotoğraf stüdyosunda](https://kerimasik1577.github.io/kodera-ai-lab/#training/photo) iki nesne sınıfına en az ikişer örnek ekleyin. Kamera, dosya seçimi ve hazır görüntü seti kullanılabilir. En yakın komşular yöntemiyle yeni bir görüntüyü sınayın. Yalnızca nesneleri çekin. Görüntüler tarayıcı belleğinde işlenir ve bu bölümden çıkınca silinir.
- [Fabrika görevlerinde](https://kerimasik1577.github.io/kodera-ai-lab/#training/factory) geri dönüşüm, ambalaj ve cam hatlarını iyileştirin. İlk görevde en fazla 40 örnekle %90 doğruluğu hedefleyin. Diğer hatlarda yanlış etiketleri ve sınıflar arasındaki farkı inceleyin.
- [Model liginde](https://kerimasik1577.github.io/kodera-ai-lab/#training/league) aynı sınıftaki yerel profillerin modellerini 120 düz ve 88 eğik nesneyle karşılaştırın. Başka bir bilgisayar için **Model kodları** bölümünden A modelinin kodunu kopyalayın ve arkadaşınızın ekranında B alanına yapıştırın. Kod yalnızca hazır verideki örnek numaralarını, etiketleri ve eğitim ayarlarını taşır.

### Otonom Şehir

- [Açık şehirde](https://kerimasik1577.github.io/kodera-ai-lab/#city/town) kavşağa girmeden yön seçin. A ve D dönüşü, W ve S hız sınırını değiştirir. **Drone** kamerasında sahneyi sürükleyin veya haritayı kullanın. W, A, S, D ile uçun ve Q, E ile dönün. LiDAR ışınları, radar ve nesne kutularını açıp kapatabilirsiniz.
- [Blokları](https://kerimasik1577.github.io/kodera-ai-lab/#city/code) sürükleyerek ya da oklarla sıralayın. İlk eşleşen koşul çalışır. Karar ağacını inceleyin ve sekiz senaryoyu deneyin.
- [Okul servisinde](https://kerimasik1577.github.io/kodera-ai-lab/#city/bus) iki duraktan yolcu alıp okula ulaşın. Rota otomatiktir. Hız ve durma kararlarını bloklar yönetir. Simülasyonun güvenlik freni gerektiğinde müdahale eder.
- [Olay tekrarında](https://kerimasik1577.github.io/kodera-ai-lab/#city/replay) örnek kaydı ya da aynı şehir oturumundaki son ani fren kaydını inceleyin. Açık şehirde **Ani geçiş deneyi** ile yeni kayıt oluşturabilirsiniz.

### Dil Modelinin İçinde

- [Mini modelde](https://kerimasik1577.github.io/kodera-ai-lab/#llm/mini) kendi metninizle küçük bir sözcük modeli eğitin. Eğitim kaybını ve her adımın olasılıklarını inceleyin.
- [İstem ve RAG](https://kerimasik1577.github.io/kodera-ai-lab/#llm/rag) iki istemi aynı arşivde karşılaştırır. Hazır sorularda kaynağa bağlı kısa yanıtlar, serbest sorularda ilgili alıntılar sunar. Kendi kurgusal belgenizi de ekleyebilirsiniz.
- [Haber dedektifinde](https://kerimasik1577.github.io/kodera-ai-lab/#llm/news) 20 kurgusal haber taslağını okul belgeleriyle karşılaştırın. Kanıt yetersizliğini çelişkiden ayırın.
- [Dikkat haritasında](https://kerimasik1577.github.io/kodera-ai-lab/#llm/attention) dört parçalı örnekler üzerinde sorgu ağırlıklarını, keskinliği ve gelecek maskesini değiştirin.

### Sosyal Medya Algoritması

Dikey `9:16` **Kodera Reels** akışında sekiz konu (Uzay, Spor, Müzik, Doğa, Robotik, Sanat, Okyanus, Oyun) için açık lisanslı gerçek kısa MP4 videoları oynatılır. İnternet bağlantısı olmadığında ya da ağ engeli varsa sistem otomatik olarak tarayıcıda çizilen 64 prosedürel animasyon yedeğine geçer; istenirse **Video ekle** düğmesiyle cihazdaki `.mp4` / `.webm` dosyaları yalnızca tarayıcı belleğinde geçici olarak oynatılabilir. Gerçek sosyal medya hesaplarına bağlanılmaz. Puanlama kuralları bu deney için tasarlanmıştır.

1. [Akışım](https://kerimasik1577.github.io/kodera-ai-lab/#social/feed) bölümünde oynat tuşuna basın, videoya çift tıklayarak beğenin veya yukarı kaydırarak / tekerlek çevirerek / `↓` tuşuyla sonraki klibe geçin. Sağ kenardaki Reels çubuğundan beğeni, kaydetme, daha az ve geç kararlarını verin; beğeni, kaydetme ve takip kararlarını **Sonraki klip** ile onaylayın. **Neden?** düğmesi önerinin puanını açıklar.
2. [Süre deneyinde](https://kerimasik1577.github.io/kodera-ai-lab/#social/signals) aynı klibin %20 ve %90 izlenmesiyle oluşacak ilgi puanlarını tahmin edip ölçün.
3. [Filtre balonunda](https://kerimasik1577.github.io/kodera-ai-lab/#social/bubble) iki akışı 12 tur izleyin. Soruyu yanıtlayıp konu sınırının önerileri nasıl değiştirdiğini deneyin.
4. [Algoritmam](https://kerimasik1577.github.io/kodera-ai-lab/#social/build) bölümünde beş ağırlığı ve konu sınırını ayarlayın. İki profil üzerinde test edip sonucu kendi akışınıza uygulayın. **Kural kodu** ile ayarlarınızı sınıfta paylaşabilirsiniz. Kod sadece altı sayıyı taşır.
5. [A/B testinde](https://kerimasik1577.github.io/kodera-ai-lab/#social/compare) aynı içerik havuzunu iki farklı kuralla sıralayın ve ortak kartları bulun.
6. [Dijital izlerde](https://kerimasik1577.github.io/kodera-ai-lab/#social/history) tek bir kararı bir kopyadan çıkarın. İlk sekiz önerinin nasıl değiştiğini inceleyin.

Akış son 50 kararı kullanır. İleri sarılan bölümler izlenmiş sayılmaz ve tekrar oynatılan aynı saniyeler ikinci kez puan getirmez. **Dijital izler** bölümünden akış geçmişini temizleyebilirsiniz. Görev ilerlemesi, notlar ve testler korunur.

Tüm hesaplamalar tarayıcıda çalışır. Dil, sürüş ve sosyal medya deneyleri öğretim amaçlı basitleştirilmiş modeller kullanır. Keşiflerin tamamlanma durumu öğrenci ve öğretmen raporlarında, ayrıca CSV çıktısında yer alır.

## Koda ile görev rehberi · Aşama 9

Koda, 12 laboratuvardaki 72 görev için Türkçe ve İngilizce çalışır. **Yerini göster** ilk kontrolü bulur. **İpucu al**, **Vurgula** ve **Örnek gör** ile yardım düzeyini kendiniz seçebilirsiniz. 45 saniye boyunca işlem yapmadığınızda Koda yardım önerir. Rehberi başlığından kapatabilirsiniz.

Yanıt veya deneme sonucu değerlendirilen adımlarda Koda ilk hatada neyi kontrol edeceğinizi açıklar, ikincide ilgili alanı işaretler ve üçüncüde çözümlü bir örnek gösterir. Doğru bir ara karar hata sayacını sıfırlar. Serbest denemeler, kaydırıcı hareketleri ve modelin yanlış tahminleri öğrenci hatası sayılmaz. Tamamlanan görevde kısa bir kavram özeti görünür.

Rehber tarayıcıda çalışır. Öğrenci yanıtlarını bir yapay zekâ hizmetine göndermez. Yardım düzeyi görev ekranından çıkınca sıfırlanır. İpuçları puanları etkilemez.

[Geçici profille ekran ve Koda testini çalıştır](https://kerimasik1577.github.io/kodera-ai-lab/scripts/check-viewport.html)

## Öğrenci ekranı · Aşama 8

**Bugünkü dersim** program sırasındaki ilk eksik ana görevi açar. 48 ana görev bitince sırayı ek görevler alır. **Kaldığım yerden devam et** son açılan laboratuvarı, keşif alanını, deney rotasını veya uygulamayı hatırlar. Henüz kaydedilmemiş bir animasyonun veya simülasyonun ara durumunu saklamaz. **Sınıf görevim** öğretmenin seçtiği görevi açar.

12 haftalık çubuklar her laboratuvardaki dört ana görevi gösterir. **Tüm laboratuvarlar** ile istediğiniz haftaya geçebilir, **Kazandığım rozetler** ile aldığınız rozetleri görebilirsiniz.

Görev numarasına basarak altı görevden birini seçin. İlk üç laboratuvardaki diğer çalışma alanlarına **Diğer deneyler** menüsünden ulaşabilirsiniz. **Deney rotası**, **Uygulama** ve **Görünüm ve hareket** gerektiğinde açılır. Akıllı tahta görünümü ayrı kalır.

## Sınıfta kullanım

Her laboratuvarda dört ana görev ve iki ek deney bulunur. [Öğretmen paneli](https://kerimasik1577.github.io/kodera-ai-lab/?view=teacher#teacher) ders planlarını, çalışma kâğıtlarını ve kısa testleri içerir. [Gelişimim](https://kerimasik1577.github.io/kodera-ai-lab/#progress) bölümünde deney sonuçları ve rozetler görüntülenir.

Öğrencilere uygulamanın ana bağlantısını verin. Öğretmen paneli için yukarıdaki ayrı bağlantıyı kullanın. Öğrenci görünümü cevap anahtarlarını yüklemez. GitHub Pages üzerindeki öğretmen bağlantısı herkese açıktır ve parola gerektirmez. Cihaz yedeğini öğretmen görünümünde, Görünüm ve ses bölümünden alabilirsiniz.

Öğrenci, **Gelişimim → İlerleme Dosyası** ile kayıtlarını dışarı aktarabilir. Öğretmen, hedef sınıfı seçtikten sonra **Sınıf Analizi → Öğrenci Dosyalarını Toplu İçe Aktar** yoluyla önizlemeyi kontrol eder. Yeni dosyalarda öğrenci kimliği korunur. Aynı takma ad farklı bir kimliğe aitse ayrı bir profil açılır. Kimlik içermeyen eski dosyalar kaynak sınıfı ve takma adla eşleştirilir. Aynı sınıfta aynı takma adı kullanan eski dosyaları birlikte aktarmayın.

İlerleme hesabında ana görevler %40, uygulamalar %20, deney rotaları %15, yanıtlanan sorular %15 ve ek görevler %10 ağırlığındadır. Tek soruyla kazanım düzeyi belirlenmez. İleri düzey, üç soru, en az %90 doğruluk, ilgili görev ve başarılı uygulama gerektirir.

Profil ve gözlemler tarayıcıda yerel olarak saklanır. Aynı tarayıcı profilini kullananlar kayıtları görebilir. Takma ad kullanın ve kişisel bilgi girmeyin. Öğretmen paneli cihazlar arasında otomatik eşitleme yapmaz.

## Çevrim dışı kullanım ve geliştirme

İlgili görünümde **Görünüm ve ses → Çevrim dışı HTML indir** seçeneğini kullanın. İndirdiğiniz dosyayı güncel bir tarayıcıda açın. Uygulama ek kurulum veya API anahtarı gerektirmez. Çevrim dışı kullanımda Sosyal Medya Reels akışı otomatik olarak 64 yerleşik animasyon klibiyle, WebGL kullanılamadığında ise şehir simülasyonu 2B haritayla çalışır.

## Aşama 14 · Kod mimarisi ve otomatik testler

[Ortak modüller ve test kılavuzu](docs/PHASE-14-ARCHITECTURE.md) laboratuvar sırasını, sekmeleri, görev puanlamasını ve öğrenci kayıtlarını açıklar. Ortak TypeScript kodu ve React bileşenleri `src/academy/` altında bulunur. Simülasyonlar kendi başarı koşullarını değerlendirir.

Geliştirme için Node.js 22 veya 24 kullanın. Tam yayın testinde Chrome gerekir. Chromium kullanıyorsanız çalıştırılabilir dosya yolunu `KODERA_CHROME` değişkenine yazın.

```bash
npm ci                        # Geliştirme araçlarını kilitli sürümleriyle kurar
npm test                      # Türleri denetler, derler, laboratuvar ve regresyon testlerini çalıştırır
npm run build                 # index.html ve yardımcı kaynakları yeniden üretir
npm run test:lab -- galaxy    # Son derlemede yalnızca Galaksi laboratuvarını sınar
npm run test:release          # npm test ile çevrim dışı ve tarayıcı kontrollerini birlikte çalıştırır
npm run dev                   # Yerel HTTP sunucusunu 8080 portunda başlatır
```

[Üçüncü taraf bileşenler ve lisansları](THIRD-PARTY-NOTICES.txt)


Yerleşimi kontrol etmek için geliştirme sunucusunda [ekran testini](scripts/check-viewport.html) açın. Test, 2B görünümde yalnızca bellekte yaşayan bir öğrenci profiliyle çalışır. 1366 × 768 seçeneği ilk kontrolün görünürlüğünü ve sayfa genişliğini sınar. 390 × 844 seçeneği yatay taşmayı ve kontrolün mevcut olduğunu denetler. Ayrıca Dedektif, Galaksi ve final projesi için seçili öğrenci akışlarını dener. 72 görevin tamamını baştan sona çözmez.
