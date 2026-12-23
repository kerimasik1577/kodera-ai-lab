# Aşama 12 — Laboratuvarların Görsel ve Etkileşimsel Geliştirilmesi

Bu aşama 12 laboratuvarın mevcut 3B sahnelerini, animasyonlarını, renk paletini ve görev akışını
koruyarak her laboratuvara ortak bir **görsel dil** ve **etkileşim katmanı** ekler.
Öğrenci verisi, XP, `localStorage` anahtarları ve lab sırası (`k7Weeks`) değişmez.

## 1. Sahne Çubuğu (`K12StageBar`) — 12 laboratuvarın tamamı

`K8Lab` içindeki `.k8stage` alanının üstünde gösterilir (Akıllı Tahta modunda gizlenir).

| Öğe | Açıklama |
|---|---|
| Görsel anahtar | Her lab için 4 öğe: **şekil + renk + metin**. Bilgi yalnızca renge dayanmaz. Renk körlüğü paleti açıkken renkler `cbColor` ile değişir. Mobilde (≤760px) varsayılan olarak kapalıdır, "Görsel anahtar" düğmesiyle açılır. |
| Mod rozeti | `3B Sahne` / `2B Sahne`, animasyon hızı (`0.5×`, `Duraklatıldı`) ve `Yüksek ayrım` (renk körlüğü paleti). |
| Geniş sahne | `⤢ Geniş sahne` düğmesi yan paneli gizleyip sahneyi tam genişliğe açar. `Esc` veya `← Standart görünüm` ile çıkılır; lab değişince otomatik kapanır. |
| Yönerge | 3B ve 2B görünüme göre değişen tek satırlık kısa yönerge. |

Veri kaynağı: [`src/data/phase12.js`](../src/data/phase12.js) (`k12LabVisuals`).

## 2. Ortak 3B Kamera Kontrolleri — 8 Three.js sahnesi

`rl`, `nn`, `gal`, `snd`, `diff`, `det`, `fair`, `swarm` sahnelerine eklendi
([`src/features/phase12.js`](../src/features/phase12.js)):

- **`+` / `−` / `↺` araç çubuğu** (`K12CamTools`) — mevcut kamera açısı düğmelerinin yanında.
- **Klavye:** sahne odaklıyken `←` `→` döndür, `↑` `↓` eğ, `+` `−` yakınlaş/uzaklaş, `0` veya `R` sıfırla.
- **Ctrl/Cmd + tekerlek** ile yakınlaştırma. Normal tekerlek sayfayı kaydırmaya devam eder (kaydırma kilitlenmez).
- **Çift tık ile sıfırlama** — tıklayarak nokta/kare yerleştirilen sahnelerde (Oyun Zekâsı, Yapay Beyin, Anlam Galaksisi)
  çift yerleştirmeyi önlemek için kapalıdır; bu lablarda `↺` veya `0` kullanılır.
- Yakınlaştırma, "Yakın" / "Üstten" gibi hazır kamera modlarında da orantılı çalışır.
- Tüm dinleyiciler sahne kapanırken temizlenir; Aşama 6 performans işaretleri (`k6Flat()`, `perf6.advance`, `perf6.close`, `cancelAnimationFrame`) korunur.

## 3. 2B Uyumluluk Diyagramları (`K6Map`)

2B görünüm (veya WebGL yoksa) için 7 diyagram yenilendi ([`src/features/phase6.js`](../src/features/phase6.js)):

| Lab | Yenilik |
|---|---|
| Yapay Beyin (`nn`) | Ağın canlı karar sınırı ısı haritası (16×10), `x₁/x₂` eksenleri, ● / ▲ sınıf şekilleri, hatalı tahmin halkaları |
| Anlam Galaksisi (`gal`) | Izgara, küme şekilleri (● ▲ ◆ ■), `✚` merkezler, Anomali Radarı görevinde yarıçap halkası |
| Ses Dalgası (`snd`) | Pes / Orta / Tiz bölgeleri, filtre geçiş bandı vurgusu, bölge renkli sütunlar |
| Adil YZ Mahkemesi (`fair`) | Kabul oranı farkına göre eğilen terazi kolu, `Δ yp` rozeti, adil olduğunda düz ve yeşil |
| Hayalden Görsele (`diff`) | Karanlık stüdyo, ışıltılı parçacıklar, canlı netlik çubuğu |
| Akıllı Sistem Mucidi (`swarm`) | Eko-ada silueti, fırtına kaçınma yarıçapı halkaları, yönlü drone üçgenleri |
| Gerçek mi, Yapay mı? (`det`) | Güneş ışınları (gölge), ayna ekseni, bot ritim grafiğinde alarm bandı |

## 4. Erişilebilirlik

- Yüksek kontrast, azaltılmış hareket ve renk körlüğü modları yeni öğelerin tümünde desteklenir ([`src/styles/phase12.css`](../src/styles/phase12.css)).
- Tüm düğmelerin `aria-label` / `aria-pressed` / `aria-expanded` nitelikleri vardır; 3B tuval klavye ile odaklanabilir.
- Tüm metinler `TR|EN` tek-ayraç biçimindedir.

## 5. Testler

`node scripts/test-phase12.mjs` (`npm test` içinde):

1. 12 lab × 4 görsel anahtar öğesi: farklı şekiller, geçerli renk + renk körlüğü rengi, iki dilli etiketler.
2. Kamera yardımcısı: çift tık (ve kapatma seçeneği), klavye, Ctrl+tekerlek, normal tekerleğin serbest kalması, temizleme.
3. 8 sahnede bağlantı ve Aşama 6 işaretlerinin korunması.
4. Sahne çubuğu: 12 lab × TR/EN × 3B/2B × renk körlüğü, hız/duraklatma rozetleri, geniş sahne, Akıllı Tahta'da gizlenme, öğrenci verisinin değişmemesi.
5. 7 adet 2B diyagramın TR/EN ve iki palette çizimi.
