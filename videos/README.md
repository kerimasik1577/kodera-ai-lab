# Yerel Video Klasörü / Local Videos Folder

Sosyal Medya Algoritması (`Kodera Reels`) varsayılan olarak açık lisanslı çevrim içi MP4 videoları (Mixkit Stock Video Free License) kullanır ve internet bağlantısı yoksa ya da engelliyse otomatik olarak tarayıcıdaki 64 prosedürel animasyon yedeğine geçer.

## İsteğe Bağlı: Kendi MP4 / WebM Videolarını Kullanma

1. **Tarayıcıdan anlık yükleme (kurulumsuz):**
   `Sosyal Medya Algoritması → Akışım` ekranındaki **Video ekle** (`+`) düğmesini kullanarak bilgisayarından `.mp4` veya `.webm` dosyaları seçebilirsin. Seçilen videolar yalnızca tarayıcı belleğinde tutulur, hiçbir sunucuya yüklenmez ve sayfa yenilendiğinde silinir.
2. **Kendi video kataloğunu özelleştirme:**
   `src/data/reels-catalog.js` dosyasındaki `TOPIC_VIDEO_POOLS` listesine kendi `videos/*.mp4` dosya yollarını veya açık lisanslı MP4 adreslerini ekleyip `npm run build` çalıştırabilirsin.
