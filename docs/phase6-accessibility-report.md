# Erişilebilirlik ve cihaz kontrolü

## Kontroller

- Görünüm ve ses içinde 2B görünüm, renk paleti, kontrast, hareket azaltma, büyük metin ve geçici akıllı tahta seçenekleri var. Cihazın hareket azaltma tercihi ilk seçim için kullanılır.
- Tahta modunda boş bir gösterim profili kullanılır. Bireysel kayıtlar ve öğrenci panelleri kapalıdır. Önceki veya sonraki laboratuvara geçilebilir, yanıt panelleri gizlenebilir ve gösterim deneyi sıfırlanabilir.
- İlgili laboratuvarlarda Görünüm ve hareket alanında 0,25–2 kat sahne hızı, duraklatma, tek adım ve animasyon başlangıcına dönüş bulunur. Ses, video, model eğitimi ve deney puanları kendi kontrollerini kullanır.
- 2B görünümde sahneye göre liste, koordinat sürgüsü, numaralandırma, simge, grafik, tablo veya düğme sunulur. Ses laboratuvarı bant şiddetini de gösterir. Renk paletinin tüm gerçek dünya renk algısı koşullarını karşıladığı doğrulanmadı.
- Klavyede Tab ve Shift+Tab ile odak, Enter veya boşluk ile seçim, oklar ile sayı ve menü kontrolü, Escape ile pencere kapatma desteklenir. Bazı 3B sürükleme hareketleri yerine 2B seçeneği kullanılabilir.

## Kanıt ve sınırlar

| Test | Bulgular |
|---|---|
| 320, 375, 390, 430, 768, 1024, 1280, 1366, 1440, 1920 px | Ana sayfa, 12 laboratuvar, öğretmen ve gelişim ekranı iki dilde ölçüldü. 300 görünümde belge genişliğinde yatay taşma bulunmadı. |
| 390 px ve WebGL kapalı | İki dilde 77’şer adres açıldı. Toplam 154 görünümde uygulama paneli mevcuttu. |
| axe-core 4.14.1 | Chromium'da 15 başlangıç görünümünde taranan WCAG A/AA kurallarında ihlal bildirilmedi. Pilot ön test ekranı ayrıca tarandı. |
| Chromium ve Firefox | 12 laboratuvar girişleri, öğretmen ve pilot ön testi açıldı. |
| WebKit | GTK 4 ve Graphene eksik olduğundan tarayıcı başlamadı. Safari sonucu yok. |
| Tahta ve WebGL | Öğrenci kaydı değişmeden geri döndü. Sürü laboratuvarında WebGL kayıp olayı 2B görünümü açtı. |

Belge genişliği testi tek tek her etiketin, modalin ya da dokunma hedefinin uygun olduğunu kanıtlamaz. Tam WCAG 2.2 AA uygunluk beyanı yapılmıyor. Gerçek tahta, tablet, ekran okuyucu, anahtarlı erişim, Safari ve yavaş okul ağı saha kontrolleri gereklidir.
