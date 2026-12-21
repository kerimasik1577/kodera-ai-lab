// Internal lab indices. Each row has three classroom contexts, a controlled variable,
// two outcomes, a mechanism, a misconception and two new applications.
const k6Cases=[
 [
 ['Atık kutusu|Recycling bin','Meyve kasası|Fruit crate','Kuş fotoğrafı|Bird photo'],
 'Az görülen sınıfa örnek ekle|Add examples of the rare class','Doğru sınıflandırma|Correct classifications',
 'Çeşitli örnekler eksik sınıfı tanımaya yardım eder.|Varied examples help identify the rare class.',
 'Sık sınıfı kopyalamak iki sınıfı da öğretir.|Copying the common class teaches both classes.',
 'Tek sınıfa yönelen bir robot nasıl yüksek doğruluk gösterebilir?|How can always choosing one class give high accuracy?',
 'Eğitim ve sınama görsellerini neden ayırırsın?|Why separate training and test images?',
 ['Sepette 18 elma ve 2 armut var. Robot hepsine elma dedi. Hangi meyve için riskli?|A robot calls all 18 apples and 2 pears apples. Which fruit is at risk?', 'Armut için 0/2. İki sınıfı ayrı raporla.|Pears score 0/2. Report each class separately.', 'Dengeli yeni bir sepetle sına.|Test a new balanced basket.'],
 ['Kamera 40 sarı yaprağı güneşte, 40 yeşili gölgede gördü. Rengi öğrendi mi?|A camera saw 40 yellow leaves in sun and 40 green ones in shade. Did it learn color?', 'Işık ile renk karışmış. İki rengi iki ışıkta sına.|Light and color are confounded. Cross both conditions.', 'Aynı ışıkta yeni örnekleri karşılaştır.|Compare fresh examples under identical light.']
 ],
 [
 ['Sisli kavşak|Foggy junction','Islak yol|Wet road','Gece geçidi|Night crossing'],
 'Engel algılama eşiğini düşür|Lower the obstacle threshold','Fark edilen engel|Detected obstacles',
 'Daha zayıf sinyaller de fren kararı doğurabilir.|Weaker signals can trigger braking.',
 'Eşiği düşürmek kamerayı daha net yapar.|A lower threshold sharpens the camera.',
 'Gereksiz fren ile kaçırılan engel nasıl farklıdır?|How does a false stop differ from a missed obstacle?',
 'Tek hava koşulunda deneme neden yetmez?|Why is testing in one weather condition insufficient?',
 ['Depo robotu 8 koliden 2’sini kaçırdı. Düşük eşikte hepsini gördü ve 3 boş koridorda durdu. Ne önerirsin?|A robot missed 2 of 8 boxes. A lower threshold found all but stopped in 3 empty aisles. What next?', 'Kaçırma azaldı ama gereksiz durma var. İki hatayı birlikte ölç.|Misses fell but false stops remain. Measure both.', 'Ara eşik ve ek sensör dene.|Try an intermediate threshold and a second sensor.'],
 ['Otomatik kapı güneşte 9/10, karanlıkta 4/10 kez açılıyor. Test tasarla.|A gate opens 9/10 times in sunlight and 4/10 in darkness. Design a test.', 'Aynı geçişleri iki ışıkta tekrarla.|Repeat identical passages under both lights.', 'Işık sensörünü ayrıca doğrula.|Validate the light sensor separately.']
 ],
 [
 ['Müze bilgi botu|Museum bot','Okul takvimi|School calendar','Spor kulübü|Sports club'],
 'Güncel kaynak metni ekle|Supply current reference text','Kaynakla uyumlu yanıt|Answers supported by the source',
 'Kaynak, yanıtla karşılaştırılabilir bilgi sağlar.|The source supplies evidence to check the answer against.',
 'Akıcı bir yanıt zaten doğru bilgi içerir.|A fluent answer already contains accurate facts.',
 'Olası kelimeyi bulmak neden doğrulama sayılmaz?|Why is predicting a likely word insufficient verification?',
 'Bir belge güncel değilse yanıt nasıl etkilenebilir?|How might a stale document affect an answer?',
 ['Bot konser için cuma diyor. Yeni afişte cumartesi, eski afişte cuma yazıyor. Kararın ne?|A bot says Friday. A new concert poster says Saturday, an old one Friday. Decide.', 'Yeni afişin tarihini ve düzenleyiciyi doğrula.|Check the date and organizer of the new poster.', 'Organizatörden teyit iste.|Confirm with the organizer.'],
 ['Kütüphane metninde 08.00 açılışı var. Bot 19.00 kapanışı ekledi. Neyi aktarırsın?|A library notice gives an 08.00 opening. A bot adds a 19.00 closing. What do you share?', 'Açılış destekli, kapanış doğrulanmadı.|Opening is supported, closing is unverified.', 'Tam çizelgeyi bulana dek kapanışı belirtme.|Withhold closing until the full schedule is found.']
 ],
 [
 ['Spor akışı|Sports feed','Müzik önerisi|Music picks','Bilim videoları|Science videos'],
 'Yeni konulara daha çok yer ayır|Reserve more slots for exploration','Farklı konuya ait öneri|Off-topic recommendations',
 'Keşif, geçmişte izlenmeyen alanlara yer açar.|Exploration leaves room for unfamiliar topics.',
 'Sadece uzun izlenenleri göstermek çeşitliliği korur.|Only showing long watches preserves diversity.',
 'İzleme süresi hangi durumda ilgiyi yanlış gösterir?|When can watch time misrepresent interest?',
 'Öneri döngüsü hangi sinyali büyütebilir?|Which signal can a recommendation loop amplify?',
 ['Kitap uygulaması 10 önerinin 9’unda polisiye gösteriyor. İki yeni türe nasıl yer açarsın?|A book app shows 9 mysteries in 10 recommendations. Make room for two new genres.', 'İki keşif yeri ayır ve tür sayısını karşılaştır.|Reserve two slots and compare genre counts.', 'Tür başına sınır belirle.|Cap recommendations per genre.'],
 ['Bir şarkı arka planda 6 kez çaldı ama hiç beğeni almadı. İlgi nasıl sınanır?|A song played 6 times in the background without a like. How can interest be checked?', 'Otomatik dinlemeyi bilinçli seçimden ayır.|Separate autoplay from active choice.', 'Atlama ve kaydetme verilerini karşılaştır.|Compare skips and saves.']
 ],
 [
 ['Labirent ajanı|Maze agent','Paket dağıtımı|Parcel delivery','Hazine avı|Treasure hunt'],
 'Tekrarlanan ödülü bir kez ver|Reward a repeated action only once','Hedefe varış|Goal arrivals',
 'Ödül döngüsü yerine bitiş cazip olabilir.|Finishing may become preferable to looping.',
 'Her ödül artışı hedefe varmak demektir.|Every reward increase implies arrival.',
 'Ajanın puanı artarken hedef neden kaçabilir?|Why can a higher score hide a missed goal?',
 'Keşif yeni bir yol bulmaya nasıl yardım eder?|How does exploration help find a new route?',
 ['Süpürge aynı odaya her girişte 2, tüm evi bitirince 5 puan alıyor. Kuralı düzelt.|A vacuum earns 2 per room entry and 5 for finishing the house. Fix the rule.', 'İlk temizlik için ödül ver. Tekrarlar puan getirmesin.|Reward first cleaning only. Repeats earn nothing.', 'Tamamlama ödülü ve adım maliyeti kullan.|Use completion reward and step cost.'],
 ['Bir oyun ajanı 8 tur aynı çıkmazı seçti. İki yeni yol var. Ne denersin?|An agent chose a dead end for 8 rounds. Two routes remain. What would you try?', 'Keşfi artır ve ulaşma sayısını ölç.|Increase exploration and measure arrivals.', 'Her yolu eşit kez denet.|Test each path equally often.']
 ],
 [
 ['Çiçek ağı|Flower network','El yazısı ağı|Handwriting network','Şekil tanıma|Shape recognition'],
 'Ayrı doğrulama verisine göre eğitimi durdur|Stop training using validation data','Yeni örnekte doğru yanıt|Correct predictions on fresh examples',
 'Erken durmak ezberlemeyi sınırlayabilir.|Early stopping can limit overfitting.',
 'Eğitim başarısı tek başına genellemeyi kanıtlar.|Training accuracy alone proves generalization.',
 'Eğitim hatası düşerken test hatası neden artabilir?|Why might test error rise while training error falls?',
 'Bir ağırlık değişince tahmin nasıl etkilenebilir?|How might changing a weight affect prediction?',
 ['A ağı alıştırmada 100, yeni sorularda 60 puan aldı. B için 90 ve 85. Hangisi daha iyi genelliyor?|Network A scores 100 in practice and 60 on new items. B scores 90 and 85. Which generalizes better?', 'B yeni sorularda 25 puan önde.|B leads by 25 on new items.', 'Ayrı bir sınama setiyle doğrula.|Verify with another holdout.'],
 ['Çizim ağı 10. turda 3, 20. turda 7 doğrulama hatası yapıyor. Hangi sürümü tutarsın?|A sketch network makes 3 validation errors at round 10 and 7 at round 20. Which version would you keep?', '10. turda doğrulama hatası daha az.|Round 10 has fewer validation errors.', 'Ara turlardaki en düşük hatayı ara.|Check intermediate rounds for lower error.']
 ],
 [
 ['Yıldız grupları|Star groups','Okuma alışkanlıkları|Reading habits','Spor profilleri|Sports profiles'],
 'Özellikleri ortak ölçeğe getir|Rescale features to comparable ranges','Yakın komşularla aynı grupta örnek|Samples grouped with nearby peers',
 'Büyük birimlerin uzaklığa baskısı azalabilir.|Large units can dominate distance less.',
 'Kümeleme için tüm doğru etiketler zorunludur.|Clustering requires all correct labels.',
 'Ölçü birimi komşuluğu nasıl değiştirebilir?|How can a unit change nearest neighbors?',
 'Aykırı bir nokta neden hemen silinmemeli?|Why should an outlier not be removed immediately?',
 ['Rota süresi 1–5 saat, uzunluğu 100–900 km. Hangisi ham uzaklığı baskılar?|Routes take 1–5 hours and span 100–900 km. What dominates raw distance?', 'Kilometre farkı baskın. Ölçekleri eşitle.|Kilometers dominate. Rescale both.', 'Gerekçeli ağırlık kullan.|Use justified weights.'],
 ['Sıcaklıklar 20, 21, 22, 80 derece. Son kaydı nasıl incelersin?|Readings are 20, 21, 22 and 80 degrees. Investigate the last one.', 'Aykırı kaydı cihaz ve olay bilgisiyle doğrula.|Verify the outlier against the device and event.', 'İkinci sensörle karşılaştır.|Compare with another sensor.']
 ],
 [
 ['Tren anonsu|Train announcement','Sınıf komutu|Class command','Kapı zili|Doorbell'],
 'Parazit bandını bastır|Attenuate the noise band','Doğru tanınan ses|Correctly recognized sounds',
 'Önemli bant korunursa parazit etkisi azalabilir.|Noise may matter less if the important band survives.',
 'Bütün bantları kısmak ayırt etmeyi sağlar.|Muting every band ensures recognition.',
 'Filtre yararlı bir sesi nasıl silebilir?|How can a filter erase a useful sound?',
 'Tek bir yüksek güven değeri neden yeterli değildir?|Why is a single high confidence score insufficient?',
 ['Düdük 3. bantta, fan 1. bantta. Hangi bandı kısarsın?|Whistle is in band 3, fan in band 1. Which would you reduce?', '1. bandı azalt ve 3’ü koru.|Reduce band 1 and preserve 3.', 'Fan dururken karşılaştır.|Compare while the fan is off.'],
 ['Robot sessizlikte 9/10, kantinde 5/10 komut biliyor. Nasıl sınarsın?|A robot recognizes 9/10 commands in silence, 5/10 in a cafeteria. How do you test it?', 'Aynı yeni kayıtları farklı parazitlerde dene.|Test the same fresh clips under different noise.', 'Hangi komutların karıştığına bak.|Inspect confused commands.']
 ],
 [
 ['Roket çizimi|Rocket drawing','Deniz manzarası|Seascape','Poster tasarımı|Poster design'],
 'İstem ve tohumu koruyup adım sayısını artır|Increase steps with prompt and seed fixed','Hedef biçime uyan çıktı|Outputs matching the target shape',
 'Daha çok adım ayrıntıları değiştirebilir.|More steps can change detail.',
 'Tohum aynıysa diğer ayarlar etkisizdir.|With a fixed seed other settings have no effect.',
 'Tohum kontrollü deneyde ne işe yarar?|What does a seed do in a controlled trial?',
 'Neden yalnız bir ayarı değiştirirsin?|Why change only one setting?',
 ['İki logo hem tohum hem adım bakımından farklı. Adımın etkisini nasıl ayırırsın?|Two logos differ in seed and steps. Isolate the step effect.', 'Tohum ve istemi sabitle, adımı değiştir.|Fix seed and prompt, vary steps.', 'Aynı karşılaştırmayı birkaç eşlenmiş tohumla yap.|Repeat over several paired seeds.'],
 ['Afiş taslakları aynı ayarda 4 farklı tohumla üretildi. Birini nasıl tekrar edersin?|Four posters use different seeds. How do you repeat one?', 'Seçilen tohumu, modeli ve ayarları kaydet.|Record its seed, model and settings.', 'Aynı sürümde kayıtlı deneyi çalıştır.|Replay saved settings in the same version.']
 ],
 [
 ['Haber karesi|News photo','Etkinlik videosu|Event video','Profil görseli|Profile image'],
 'İlk kaynağı ve tarihi kontrol et|Check original source and date','Doğru bağlamı saptanan paylaşım|Posts put in the correct context',
 'Gerçek görüntü başka olaydan alınmış olabilir.|Genuine footage may depict another event.',
 'Filigransız her görüntü gerçektir.|Every unmarked image is real.',
 'Bir gölge neden tek başına kanıt değildir?|Why is a shadow alone inconclusive?',
 'Hangi durumda kararsız kalmak daha güvenilir?|When is uncertainty more reliable?',
 ['Bugün çekildi denilen kar fotoğrafı 2 yıl önce de yayımlanmış. Ne söyleyebilirsin?|A snow picture claimed to be from today appeared 2 years ago. What can you say?', 'Tarih iddiası çelişkili. Üretim yöntemi belirsiz.|Date claim conflicts. Creation method is unknown.', 'İlk yayını doğrulayana dek paylaşma.|Wait for source verification.'],
 ['Kırpılmış karede tek bozuk yansıma var. Kaynak yok. Nasıl karar verirsin?|One reflection looks odd in a cropped photo. Source unknown. Decide.', 'Yetersiz kanıt. Tam kareyi ara.|Insufficient evidence. Seek the full image.', 'Bağımsız görüntülerle doğrula.|Check independent footage.']
 ],
 [
 ['Kulüp seçimi|Club selection','Burs sıralaması|Scholarship ranking','Kurs başvurusu|Course admissions'],
 'İlgisiz bir vekil değişkeni kaldır|Remove an irrelevant proxy variable','Ölçütlere uygun karar|Decisions aligned with the criteria',
 'Vekil değişken grup bilgisini dolaylı taşıyabilir.|A proxy can indirectly encode group information.',
 'Grup adını silmek tüm yanlılığı önler.|Deleting group names prevents all bias.',
 'Kabul sayısı ve kabul oranı neden farklıdır?|Why do counts differ from admission rates?',
 'Bir itiraz yolu neyi ortaya çıkarabilir?|What could an appeal reveal?',
 ['A grubunda 10/20, B’de 10/40 kabul var. Eşit sayılar yeterli mi?|A admits 10/20, B admits 10/40. Are equal counts enough?', 'Oranlar %50 ve %25. Ölçütleri incele.|Rates are 50% and 25%. Inspect criteria.', 'Benzer başvuruların sonuçlarını karşılaştır.|Compare comparable applications.'],
 ['Yarışmada yetenek yerine mahalleye 4 puan veriliyor. Kuralı değerlendir.|A contest awards 4 points for neighborhood instead of skill. Assess the rule.', 'Mahalle bir vekil olabilir. Beceri ölçütü kullan.|Neighborhood can be a proxy. Use skill.', 'Kuralı çıkararak tekrar puanla.|Rescore without the rule.']
 ],
 [
 ['Ada kurtarma|Island rescue','Kargo sürüsü|Delivery fleet','Orman taraması|Forest survey'],
 'Dönüş için pil payı bırak|Reserve battery for the return',
 'Güvenle tamamlanan görev|Missions completed safely',
 'Gidiş kadar dönüş maliyeti de hesaba girer.|Both outbound and return costs matter.',
 'Hedefe varmak tek başına güvenli seferdir.|Reaching the target alone means a safe trip.',
 'Daha çok araç neden her zaman hızlı değildir?|Why are more drones not always faster?',
 'Çarpışma önleme ile kısa rota çatışırsa ne yaparsın?|What if the shortest route risks a collision?',
 ['Bir araçta 15 dk pil var. Gidiş 6, dönüş 7, yedek 3 dk. Uçabilir mi?|A drone has 15 min. Outbound 6, return 7, reserve 3. Can it fly?', '16 dakika gerekir. Uçuşu ertele.|16 minutes needed. Delay departure.', 'Daha kısa güvenli yol seç.|Find a shorter safe route.'],
 ['İki araç aynı dar noktadan 4. saniyede geçiyor. Planı düzelt.|Two drones cross one narrow point at second 4. Fix the plan.', 'Geçişleri farklı zamanlara al ve pili kontrol et.|Stagger crossings and recheck battery.', 'Birini ayrı güvenli yola yönlendir.|Reroute one safely.']
 ]
];
