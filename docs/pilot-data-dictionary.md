# Pilot verisi sözlüğü

Tek JSON dosyası bir pilotu içerir. Dört CSV UTF-8 BOM ve virgül ayırıcı kullanır. Alıntı işaretleri çiftlenir. Formül olarak yorumlanabilecek metinler için başa tek tırnak konur. Boş hücre eksik ölçümdür. Kodların gerçek isimlerle eşlemesini sisteme eklemeyin.

| Alan | Anlam |
|---|---|
| schema, id, demo | kodera.pilot.v1 sürümü, rastgele P kodu ve deneme bayrağı |
| lab | İç sıra 0 model, 1 şehir, 2 dil, 3 sosyal, 4 oyun, 5 beyin, 6 galaksi, 7 ses, 8 görsel, 9 dedektif, 10 adalet, 11 sürü |
| grade, date | 5–8. sınıf ve başlangıç günü YYYY-MM-DD |
| people[].code | Rastgele K kodu. Birleştirmede pilot koduyla birlikte kullanılır. |
| tests, draft | Tamamlanmış ve kilitlenmiş formlar ile henüz gönderilmemiş yanıtlar ayrı tutulur. Form 0 ön, 1 son, 2 kalıcılık. |
| work.d, work.history | Deney rotasında geçerli adım, değişkenler, tahmin, A/B sonucu, kısa açıklama ve geçmiş |
| stats | Görünür süre ms, kare sayısı, sayfa FPS, başlangıç ve bitiş, deneme ve yardım göstergeleri |
| open, ratings | 0–1 kavram, 2–3 transfer. Öğretmen puanı 0–4. Boş puan değerlendirilmedi. |
| obs, source, note | Gözlem maddeleri, tech / concept / ui kaynak kodu ve not |
| feel, comments | Dokuz adet 1–5 derecesi ve üç açık dönüş |

## CSV tabloları

- performance dosyasında pre, post, retention 0–100 puan, gain_pp ve retention_pp eşleşmiş farklardır. pre_at, post_at, retention_at ile start ve finish ISO zaman damgasıdır. due yerel takvim günüdür. active_s yalnız deneyin görünür kaldığı saniyeyi gösterir. stage 0–5 içindeki adım, 5 tamamlanmış demektir. attempts adım geçişi ve hatalı seçimlerin toplamıdır. errors yanlış gerekçe ve uygulama seçimi, hints elle istenen ipucu, restarts baştan başlatma sayısıdır. fps sayfa yenileme tahmini. help öğretmen gözleminden alınır.
- answers dosyasında item laboratuvar, form ve hedefin sıfırdan başlayan birleşik kodudur. answer seçeneğin 0–2 arası görünen sırası, correct 0 veya 1. open satırlarında response açık metin ve rubric öğretmen puanıdır.
- observation dosyasında o0–o9 sırasıyla yönerge, kontrol, tekrar, kavram karışıklığı, yük, dikkat kaybı, yardım, bağımsızlık, teknik sorun ve katılımdır. 0 görülmedi, 1 nadiren, 2 bazen, 3 sıklıkla, 4 gözlem yapılamadı. 4 ortalamadan çıkarılır.
- feedback dosyasında m0–m8 öğrenci formundaki sıradadır. ease m0–m2, motivation m3–m6, aktarım algısı m7, load m8. comment1–3 açık geri bildirimlerdir.

İçe aktarımda aynı P kodu ve aynı pilot içinde yinelenen K kodu reddedilir. Deneme yedeğini gerçek kayıt alanına yükleyemezsiniz. Genel cihaz yedeği pilotları içermez.
