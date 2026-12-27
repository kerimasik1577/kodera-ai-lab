// Each lab has six missions. The first three labs also have named workspaces.
const koderaStartGuides = {
  training: [
    [
      "İstersen puansız gösterimi dene. Sonra dört malzemenin örneklerine bak.|Try the optional unscored demo, then look at the four materials’ examples.",
      "Hazır olduğunda Modeli eğit’i aç. Eğitimi başlat, bitince Test bandı’na geç.|Open Train model when ready. Start training, then open Test belt.",
      "Aynı modelle 3 farklı nesneyi sına.|Test 3 different objects with the same model."
    ],
    [
      "“Hatalı” paketi düzeltmeden eğit.|Train the “Noisy” pack as it is.",
      "Veri masasında “Etiket kontrolü”nü aç. Yanlış etiketleri düzelt.|Open the label check at the data desk. Fix each wrong label.",
      "Ayarları değiştirmeden yeniden eğit. Hatalı etiket kalmasın.|Retrain with the same settings and no wrong labels left."
    ],
    [
      "“Dengesiz” paketi seçip modeli eğit.|Train the model on the imbalanced pack.",
      "Aynı ayarlarla “Dengeli” paketi eğit.|Train on the balanced pack with the same settings.",
      "“Karşılaştır”da iki sürümü seç. Sonuçları karşılaştır.|Select both versions in “Compare” and compare the results."
    ],
    [
      "Temiz bir pakette “Sen etiketle” kutularına bak.|Start with a clean set. Check the boxes under Your turn.",
      "Dört malzemenin her biri için yeni bir örneği doğru etiketle. Modeli eğit.|Label one new item for each of the 4 materials correctly. Train the model.",
      "Sonuçlardaki hata tablosunda dolu bir hücreyi aç.|Open a non-empty cell in the confusion matrix under results."
    ],
    [
      "Girdi olarak silueti seç. Modeli eğit.|Choose the silhouette input. Train the model.",
      "Yalnızca girdiyi “Sensör” yapıp yeniden eğit.|Change only the input to “Sensor” and retrain.",
      "“Karşılaştır”da iki sürümün doğruluklarına bak.|Compare both versions’ accuracy in “Compare”."
    ],
    [
      "Eğitimi başlat. Bitmeden “Duraklat”a bas.|Start training and pause before it finishes.",
      "Ağdaki bir bağlantıyı seç. Ağırlığını incele.|Select a connection in the network and inspect its weight.",
      "“Devam et”e bas. Eğitimin bitmesini bekle.|Press “Resume” and wait for training to finish."
    ]
  ],
  city: [
    [
      "“Eğit ve araca yükle”ye bas.|Press “Train and deploy”.",
      "“Sürüşü başlat”ı seç. Araç ilk kontrol noktasında dursun.|Start the drive and reach the first checkpoint.",
      "Açılan akışta kamera karesi → tahmin → güven → karar adımlarını incele.|Inspect the camera frame → prediction → confidence → decision flow."
    ],
    [
      "Hava durumunu “Sis” yap. Sis örneği eklemeden bir tabela okut.|Select fog. Read a sign before adding fog samples.",
      "“Bu havayı ekle”ye bas. Yeni örnekler için yeniden eğit ve yükle.|Add this weather, then retrain and deploy so the new examples apply.",
      "Sis açıkken tekrar sür; aynı tabeladaki gerçek farkı öncesi ve sonrası karşılaştır.|Drive again in fog and compare the real before/after difference on the same sign."
    ],
    [
      "Sürüşten önce “Karar için gereken en düşük güven”i değiştir.|Change “Minimum confidence to act” before driving.",
      "Yaya tabelasına kadar sür. “Karar kaydı”nı aç.|Drive to a pedestrian sign. Open the decision log.",
      "Vurgulanan eşik sonrası yaya olayını seç; tahmin ve eşiği aynı çizgide kıyasla.|Select the highlighted post-change crossing event and compare confidence to the threshold line."
    ],
    [
      "Sürüşü başlat. Duruşlarda “Devam et”e basarak 8 kontrol noktasını tamamla.|Start driving and press “Resume” after stops across all 8 checkpoints.",
      "198 metreyi bitirince öne çıkan “Rapor”u aç.|Finish 198 metres and open the highlighted report.",
      "Bir olay seçip kamera karesini ve uygulanan kuralı birlikte incele.|Select an event to inspect its linked camera frame and applied rule."
    ],
    [
      "Modeli eğitip yükle. “Hava testi”ni aç.|Train and deploy. Open the weather test.",
      "“Dört havayı test et”e bas. Aynı sürümün dört doğru/toplam sonucunu karşılaştır.|Test all four conditions and compare the same version’s four correct/total scores.",
      "En düşük doğru/toplam değerine sahip havayı seç (eşitlik varsa hepsi geçerli).|Pick the weather with the lowest correct/total score (ties are all accepted)."
    ],
    [
      "“Karar için gereken en düşük güven”i %100 yap. Bir sonraki tabelaya kadar sür.|Set “Minimum confidence to act” to 100%. Drive to the next sign.",
      "“Karar kaydı”nda düşük güven ile yanlış sınıflandırmayı ayırt et.|In “Decision log”, distinguish low confidence from misclassification.",
      "“Araç neden böyle davrandı?” kartında gerçek fren kuralını incele.|Inspect the actual brake rule in the “Why did the car act this way?” card."
    ]
  ],
  llm: [
    [
      "“2026!” örneğini seçip “Metni incele”ye bas.|Choose “2026!” and press “Inspect text”.",
      "“Hava”yı seç. Bu metni de incele.|Select “Weather” and inspect that text too.",
      "Sayaç 2/2 olsun. Rakam veya işaretin yanında onay gör.|Reach 2/2 with the digit or symbol check marked."
    ],
    [
      "Adayların şanslarına bak. “Model bir kelime seçsin”e bas.|Inspect the chances. Let the model pick a word.",
      "Aynı başlangıcı diğer sıcaklıkla dene.|Try the same start at another temperature.",
      "İki sıcaklıkta birden fazla çekiliş yapıp sonuçları karşılaştır.|Compare repeated draws at both temperatures."
    ],
    [
      "İlk iddiayı oku. İlgili belgeyi aç.|Read the first claim and open its document.",
      "Belgenin iddiayı destekleyip desteklemediğine karar ver.|Decide what the document tells you about the claim.",
      "3 farklı iddiada doğru kararı ver.|Get 3 different claims right."
    ],
    [
      "Bir araştırma sorusu seç. Anahtar sözcükle ara.|Pick a research question. Search by keyword.",
      "Belgeyi aç. Yanıtı destekliyorsa soruyla eşleştir.|Open a document. Match it to the question if it supports the answer.",
      "2 soruya kanıt bul. Kanıtı yetersiz 1 soruyu da doğru belirle.|Find evidence for 2 questions and identify 1 with insufficient evidence."
    ],
    [
      "“Bağlam”da A penceresini kısa, B’yi uzun tut.|In “Context”, set a short window for A and a longer one for B.",
      "Aynı metinle “Pencereleri karşılaştır”a bas.|Compare the windows using the same text.",
      "İkisinde de aday olsun. Olasılıklar aynıysa pencereyi değiştirip tekrar dene.|Both need candidates. Adjust a window until the probabilities differ."
    ],
    [
      "Aynı sözle başlayan en az 2 yeni cümle yaz.|Write at least 2 new sentences with a shared beginning.",
      "“Koleksiyonu güncelle”ye bas. Ortak başlangıcı yaz.|Update the collection. Type the shared start.",
      "“Yeni sözcük ara”ya bas. Hazır metinlerde olmayan bir aday bul.|Look for a new word. Find a candidate absent from the built-in texts."
    ]
  ],
  social: [
    [
      "İlk klipte “Beğen”e, sonra “Sonraki klip”e bas.|Like the first clip, then press “Next clip”.",
      "İkinci klibi kaydet. “Sonraki klip”e bas.|Save the second clip and press “Next clip”.",
      "Üçüncüde “Geç”i seç. Üç karar da işaretlensin.|Skip the third clip. Check that all 3 choices are marked."
    ],
    [
      "A ve B için farklı izleme süreleri seç.|Set different watch times for A and B.",
      "Kimin ilgi puanı daha yüksek olur? Tahminini seç.|Predict who will have a higher interest score.",
      "“Deneyi çalıştır”a bas. Tahminin tutmazsa puanlara bakıp tekrar dene.|Run the experiment. If your guess was off, compare scores and try again."
    ],
    [
      "“Turları oynat”a bas. En az 6 tur ilerle.|Play at least 6 rounds.",
      "İki akışta da farklı konu renklerini say.|Count distinct topic colours in each feed.",
      "Daha çok konu gösteren akışı seç. Sayılar aynıysa “Eşit”i seç.|Pick the feed with more topics, or “Equal” for a tie."
    ],
    [
      "Sıralama masasında konu başına kart sınırını değiştir.|Change the card limit per topic at the ranking desk.",
      "“Kuralları sına”ya bas. Eksik hedefler için ayarları değiştirip tekrar sına.|Test your rules. Adjust and retest for unmet goals.",
      "İki profilde toplam 4/4 olunca “Akışıma uygula”ya bas.|Reach 4/4 across both profiles and apply the rules to your feed."
    ],
    [
      "Bir profil ve iki farklı sıralama seç.|Choose a profile and two different rankings.",
      "İlk 8 kartta iki listede de bulunan klipleri birer kez say.|Count each clip shared by both top-eight lists once.",
      "Sayıyı seçip “Ortakları göster”e bas. Yeşil kartlarla kontrol et.|Select your count and reveal the overlap. Check the green cards."
    ],
    [
      "“Örnek geçmiş”i aç. Bir kararı seç.|Open “Sample history” and choose a decision.",
      "Bu karar varken ve yokken önerileri karşılaştır.|Compare suggestions with and without that decision.",
      "İzleme süresinin kesin olarak ne gösterdiğini doğru seç.|Choose what watch time tells you for certain."
    ]
  ],
  rl: [
    [
      "İlk denemeyi izle. “+20 tur eğit”e iki kez bas. 20 ve 40 turu karşılaştır.|Watch the first attempt. Press “+20 episodes” twice. Compare 20 and 40.",
      "“Öğrenilen yolu oynat”ı seç.|Choose “Play learned path”.",
      "40 turdan sonra robot bayrağa ulaşsın. Ulaşamazsa biraz daha eğit.|Reach the flag after at least 40 episodes. Train more if needed."
    ],
    [
      "A ve B’nin keşif oranlarını en az 15 yüzde puan farklı ayarla.|Set the exploration rates at least 15 percentage points apart.",
      "Hangi robot kazanır? Tahminini seç.|Predict which robot will win.",
      "“Deneyi çalıştır”a bas. İki sonucu karşılaştır. Tahminin yanlış olabilir.|Run the experiment and compare results. Your guess can be wrong."
    ],
    [
      "“120 tur eğit ve sına”ya bas. Robotun yıldızın yanında ne yaptığına bak.|Train and test for 120 episodes. Watch the robot near the star.",
      "Yalnızca yıldız ödülünü düşür. Yeniden eğit ve sına.|Lower only the star reward. Train and test again.",
      "Son yol bayrağa varsın. Son 20 turda en az 12/20 (%60) başarı olsun.|Reach the flag on the final run and in at least 12/20 (60%) of the last 20 episodes."
    ],
    [
      "Haritaya en az 3 duvar ve 1 tuzak yerleştir.|Place at least 3 walls and 1 hazard.",
      "Başlangıçtan bayrağa yol bırak. “80 tur eğit ve sına”ya bas.|Leave a path to the flag. Train and test for 80 episodes.",
      "Robot bayrağa ulaşsın. Takılırsa yolu değiştirip tekrar dene.|Reach the flag. If stuck, change the path and retry."
    ],
    [
      "“100 tur yarıştır”a bas.|Start the 100-episode race.",
      "100 turdaki başarı, adım ve tuzak sayılarını karşılaştır.|Compare successes, steps and hazard hits over 100 episodes.",
      "Sonuçlara bakarak risk ve hız sorusunu doğru yanıtla.|Use the results to answer the risk and speed question correctly."
    ],
    [
      "Haritada bir kare seç. Dört yönün puanlarına bak.|Select a square and read the scores for all 4 directions.",
      "İlerideki ödüllerin önemini değiştir. Yeni puanlara bak.|Change how much future rewards matter. Compare the new scores.",
      "En iyi hareketle ilgili soruyu doğru yanıtla.|Answer the best-move question correctly."
    ]
  ],
  brain: [
    [
      "Önce çizgiyi dene, sonra “Robotu 30 adım eğit”e bas.|Try the line first, then press “Train robot 30 steps”.",
      "Önceki kesik çizgi ile yeni çizgiyi ve sarı halkaları karşılaştır. Gerekirse “+10 adım”ı dene.|Compare the previous dashed line with the new line and yellow rings. Try “+10 steps” if needed.",
      "Doğruluk en az %90 olsun.|Reach at least 90% accuracy."
    ],
    [
      "Tahminini seç. Önce “Tek çizgiyle ayır”ı dene.|Make a prediction. Try “Separate with one line” first.",
      "“Yardımcılarla ayır”ı seç, eğit ve farklı kararları incele.|Select “Separate with helpers”, train and inspect different decisions.",
      "İki sonucu karşılaştır. Yardımcı katmanla en az %90 doğruluğa ulaş.|Compare the results. Reach at least 90% with a hidden layer."
    ],
    [
      "Bir top seç. “Tahmin et” (İleri geçiş) adımına bas.|Pick a ball and run a forward pass (Predict).",
      "“Hatayı düzelt” (Geri yayılım) adımına bas. Aynı topun önceki ve yeni tahminini karşılaştır.|Run backpropagation (Fix error) and compare the same ball’s previous and new guess.",
      "“Tahmin et → Hatayı düzelt” döngüsünü iki kez tamamla.|Complete the “Predict → Fix error” loop twice."
    ],
    [
      "8+8 ağı (Dev beyin) seç. Eğit ve çalıştığı/ilk kez gördüğü puanlara bak.|Choose the 8+8 net (Huge). Train and compare studied vs unseen scores.",
      "Aynı ayrımda küçük ağı (Sade beyin) eğitip iki sonucu karşılaştır.|Train the small net (Simple) on the same split and compare both results.",
      "İki ağı kıyasla. İlk kez gördüklerinde en az %90 doğruluğa ulaş.|Compare both nets and reach at least 90% on unseen examples."
    ],
    [
      "Renk seçip sahneye tıklayarak veya X–Y girerek iki renkten toplam en az 4 yeni nokta ekle.|Pick a colour and add at least 4 new points across both colours by clicking or typing X–Y.",
      "“90 adım eğit”e bas.|Press “Train 90 steps”.",
      "En az %85 doğruluğa ulaş. Altındaysa çakışan noktaları incele.|Reach at least 85% accuracy. If below, inspect overlapping points."
    ],
    [
      "Halka veya sarmal seç. Aynı veride “İki beyni 3B yarıştır”a bas.|Choose Ring or Spiral and race both networks on the same data.",
      "İki ağın farklı karar verdiği örneği yakından incele.|Inspect the close-up example where both networks disagreed.",
      "Yarışın altındaki soruyu sonuçlara göre doğru yanıtla.|Use the results to answer the question below the race correctly."
    ]
  ],
  galaxy: [
    [
      "“Yıldızları bağla”ya bas. Renkleri izle.|Press “Assign stars”. Watch the colours.",
      "“Mıknatısları ortaya kaydır”a bas.|Press “Move magnets”.",
      "Bir tur elle yap, sonra otomatik grupla veya elle devam et.|Run one round by hand, then auto-cluster or continue manually."
    ],
    [
      "Grup sayısı (K) için 2, 3 ve 4 değerlerini dene.|Try 2, 3 and 4 groups (K).",
      "Grafiğin hızla düşüp sonra düzleştiği yeri bul.|Find where the graph drops steeply and then flattens.",
      "Grafiğin kıvrıldığı yere karşılık gelen grup sayısını seç.|Select the number of groups at that bend."
    ],
    [
      "İki meyveyi ve iki hayvanı eşleştir. Sonra bir kelime seç.|Match the two fruits and the two animals, then select a word.",
      "Ok deneyinde başlangıçtan varışa ilerle.|Follow the arrow from start to destination.",
      "Bir kelimenin komşularını bul ve okun hangi kelimeye ulaştığını gör.|Find a word’s neighbours and follow the arrow to its destination."
    ],
    [
      "Radar eşiğini biraz kaydır.|Move the radar threshold slightly.",
      "Yanlış alarmları ve kaçan yıldızları say. Eşiği tekrar ayarla.|Check false alarms and missed stars. Adjust the threshold again.",
      "Gruba uymayan 4 yıldızı bul. Yanlış alarm kalmasın.|Find all 4 stars that do not fit, with no false alarms."
    ],
    [
      "Sahneye dokun veya “Nokta ekle” ile 6 yeni yıldız oluştur.|Tap the scene or use “Add point” to place 6 new stars.",
      "Mıknatıs sayısını seç. “Galaksimi grupla”ya bas.|Choose the number of magnets. Press “Cluster my galaxy”.",
      "Eklediğin yıldızların gruplara ayrıldığını gör.|See your stars grouped into clusters."
    ],
    [
      "3B sahnelerde ilk merkezlere bak, sonra “İki sonucu göster”e bas.|Inspect the first centres in the 3D scenes, then press “Show both results”.",
      "Aynı yıldızlarla başlayan iki yöntemin toplam uzaklıklarını karşılaştır.|Compare the total distances for the same stars.",
      "Başlangıç konumunun etkisiyle ilgili soruyu doğru yanıtla.|Answer the question about starting positions correctly."
    ]
  ],
  sound: [
    [
      "“Bas Davul”u çal. Frekans dağılımında en yüksek sütun hangi bölgede?|Play the bass drum. Which region holds the tallest bar in the frequency distribution?",
      "Piyanoyu ve flütü de çal. Kalın, orta ve ince bölgeleri karşılaştır.|Play the piano and flute too. Compare the low, mid and high regions.",
      "3 sesi dinledikten sonra “En yüksek sütun hangi bölgede?” sorusunu yanıtla.|After trying 3 sounds, answer “Which region has the tallest bar?”."
    ],
    [
      "“Başla”, “Dur” ve “Zıpla” komutlarını öğret; her birinde Öğretildi işaretini gör.|Teach start, stop and jump; check the Trained badge on each.",
      "“6 Yeni Test Kaydını Sına”ya bas. Beklenen ve tanınan komutları eşleştir.|Test the 6 unseen recordings and match expected vs recognized commands.",
      "6 kaydın en az 5’i doğru tanınsın. Gerekirse gürültüyü azaltıp yeniden sına.|Get at least 5 of 6 right. Reduce noise and retry if needed."
    ],
    [
      "“Uğultuyu azalt”ı kaydır. Aynı örneği Önce/Sonra dinleyip farkı gör.|Move “Reduce rumble” and compare the same clip Before/After.",
      "“Cızırtıyı azalt”la cızırtıyı düşür. Orta melodi bantlarını (4–9) koru.|Lower hiss with “Reduce hiss” while keeping middle melody bands (4–9).",
      "Korunan melodi ile netliği ayrı izle ve netliği en az %90’a çıkar.|Track melody kept and clarity separately and reach at least 90% clarity."
    ],
    [
      "6 nota sayacı dolana kadar notalara bas (en az 2 farklı nota).|Click notes until the 6-note counter fills (at least 2 distinct notes).",
      "“Önceki notadan sonra hangi nota gelmiş?” örneğine bakıp “AI Bestelesin!”e bas.|Check “Which note came after the previous note?” and press “Let AI Compose!”.",
      "Senin dizin ile üretilen devamı karşılaştır.|Compare your sequence with the generated continuation."
    ],
    [
      "İlk kaydı seç. Nefes ve ritim ipuçlarını birlikte incele.|Select the first sample and inspect both breath and rhythm clues.",
      "Tek bir ipucunun kesin kanıt olmadığını unutma; örnek kaydın bilinen kaynağına göre karar ver.|Remember a single clue is not proof; decide for each sample’s known source.",
      "Üç örneği de doğru sınıflandır. Sayaç 3/3 olsun.|Classify all 3 examples correctly to reach 3/3."
    ],
    [
      "“İki ortamı karşılaştır”a bas.|Press “Compare both”.",
      "Aynı 6 kayıtta sessiz ve gürültülü sonuçları eşleştir; değişen komutları gör.|Match all 6 clips across quiet and noisy rooms and spot changed commands.",
      "Gürültünün etkisiyle ilgili soruyu doğru yanıtla.|Answer the question about noise correctly."
    ]
  ],
  diff: [
    [
      "Gürültüyü temizle.|Denoise.",
      "20, 10 ve 0 anlarındaki noktaları karşılaştır.|Compare the dots at steps 20, 10 and 0.",
      "20, 10 ve 0 anlarını karşılaştırıp gözlem sorusunu yanıtla.|Compare steps 20, 10 and 0 and answer the observation question."
    ],
    [
      "%0’daki şekli incele. %50’yi ve %100’ü seç.|Inspect the shape at 0%. Select 50% and 100%.",
      "Hangi özellik ilk şekilden kaldı?|Which feature of the first shape remains?",
      "Aynı çiftte %0, %30–70 ve %100 için üç gözlem işaretini topla.|Collect three marks for the same pair at 0%, 30–70% and 100%."
    ],
    [
      "Aynı robotta 3, 8 ve 16’yı karşılaştır.|Compare 3, 8 and 16 on the same robot.",
      "Önce 3 veya 16’yı dene. Uyum ve doğallığı ayrı incele.|First try 3 or 16. Examine fit and naturalness separately.",
      "Dengesiz bir ayardan sonra bu simülasyonda en az %90 puan al.|Try an unbalanced setting, then reach at least 90% in this simulation."
    ],
    [
      "Bir başlangıç numarası seç.|Choose a starting number.",
      "Ayarları değiştirmeden iki farklı numara daha dene.|Try two other numbers using the same settings.",
      "Üç farklı numaradan sonra ilkine dön. İki görüntüyü karşılaştır.|After three distinct numbers return to the first and compare both images."
    ],
    [
      "Önce bir şekil, sonra bir palet seç.|Choose a shape, then a palette.",
      "Tarife bağlılığı ayarla. “Görselimi üret” düğmesine bas.|Set prompt guidance. Press “Generate my image”.",
      "Şekil, palet ve bağlılığı seçip bu simülasyonda en az %90 puanla görsel üret.|Choose shape, palette and guidance and make an image scoring at least 90% in this simulation."
    ],
    [
      "“4 ve 20 adımı karşılaştır” düğmesine bas.|Press “Compare 4 and 20 steps”.",
      "İşlem sayılarını ve roketlerin ayrıntılarını ayrı incele.|Examine operation counts and rocket details separately.",
      "Aynı başlangıçtan çıkan iki görüntüyü karşılaştırıp soruyu yanıtla.|Compare both images from the same starting point and answer the question."
    ]
  ],
  detective: [
    [
      "Önce tahminini seç, sonra “Işık Tarayıcısını Aç”a bas.|Pick a prediction first, then press “Enable Light Scanner”.",
      "Sarı ışık yönü ile mavi gölge çizgilerini karşılaştır. Gölge yokluğunu sahtecilik kanıtı sayma.|Compare amber light lines with blue shadow lines. Do not treat missing shadows as proof of fakery.",
      "Güneşli Park ve Bulutlu Kapalı Hava vakalarında kanıta göre doğru karar ver (2/2).|Choose evidence-backed verdicts in both Sunlit Park and Overcast Sky cases (2/2)."
    ],
    [
      "Vaka A’yı seç. Nesneyle yansımasını eşleştiren kılavuz çizgiyi açıp kapat.|Select Case A. Toggle the guide line matching each object to its reflection.",
      "Görünen yansımaları karşılaştır; Vaka B’de görünmeyen ayrıntı hakkında sonuç üretme.|Compare visible reflections; in Case B avoid drawing conclusions about unseen details.",
      "İki vakada da kanıtın desteklediği kararı bul. Hedefin 2/2.|Choose a supported verdict in both cases for 2/2."
    ],
    [
      "İlk kartı seç ve “Kaydı incele”ye bas.|Select the first card and press “Inspect record”.",
      "C2PA geçmiş kaydı ile dijital filigranı ayrı oku. Kayıt yokluğu sahtecilik, kayıt varlığı olayın doğruluğu demek değildir.|Read the C2PA record and watermark separately. Neither missing nor present records settle everything alone.",
      "Her 3 kartta kaydı inceleyip kanıta göre sınıflandır (3/3).|Inspect and classify all 3 cards using the evidence (3/3)."
    ],
    [
      "Üç hesapta saatlik örüntü ve mesaj tekrarını karşılaştır.|Compare hourly patterns and message repetition across all 3 accounts.",
      "Gece paylaşımını tek başına bot kanıtı sayma; her hesapta iki gözlemi ayrı seçip karar ver.|Do not treat night posting alone as bot proof; separate both observations before deciding.",
      "Üç hesabı da iki gözlem ve karar adımlarıyla doğru değerlendir (3/3).|Complete both observations and the verdict accurately for all 3 accounts (3/3)."
    ],
    [
      "İlk vakayı aç. Sahneyi ve paylaşım notunu inceleyip önce cevabını ver.|Open the first case. Inspect the scene and note, then answer first.",
      "“Ne gördün? Bundan ne çıkarabilirsin?” açıklamasını oku; yanlışta ilgili ipucuna dön.|Read “What did you observe? What can you conclude?”; on a miss, return to the relevant clue.",
      "4 vakayı da doğru değerlendir; önceki doğruların korunur (4/4).|Get all 4 cases right; earlier correct answers stay saved (4/4)."
    ],
    [
      "“İki sahneyi eş ölçekte tara”ya bas.|Press “Scan both at equal scale”.",
      "İki parktaki ışık ve gölge çizgilerini karşılaştır; montaj gibi başka açıklamaları da düşün.|Compare light and shadow lines in both parks; consider alternative explanations like montage.",
      "“Kesin yapay”a atlamadan alttaki soruyu kanıta göre yanıtla.|Answer the question below from evidence without jumping to “definitely AI”."
    ]
  ],
  fair: [
    [
      "Grup B’nin eğitimdeki payını artır.|Raise Group B’s share of training examples.",
      "A’nın kabul oranından B’ninkini çıkar.|Subtract B’s acceptance rate from A’s.",
      "Kabul farkı en fazla 6 yüzde puan olsun.|Keep the acceptance gap at or below 6 percentage points."
    ],
    [
      "Yalnızca loş eğitim örneklerinin sayısını artır.|Increase only the dim training examples.",
      "Aydınlık ve loş ortamdaki başarı oranlarını karşılaştır.|Compare success rates in bright and dim light.",
      "İki oran arasındaki farkı en fazla 5 yüzde puana indir.|Reduce the gap to 5 percentage points or less."
    ],
    [
      "Önce mahalleyi, sonra servis süresini kapat.|Turn off neighbourhood, then bus time.",
      "Her adımda kabul farkını kontrol et.|Check the acceptance gap after each step.",
      "Ders ve proje açık kalsın. Fark en fazla 5 yüzde puan olsun.|Keep course and project scores on. Gap at most 5 percentage points."
    ],
    [
      "Kartın amacını oku. Bu bilgi gerekli mi?|Read the purpose. Is this information needed?",
      "Her kart için “Engelle” veya “İzin ver”i seç.|Choose whether to block or allow each card.",
      "6 kartı da doğru ayır. Hedefin 6/6.|Sort all 6 cards correctly for 6/6."
    ],
    [
      "Bir insan kaç kararı kontrol etsin?|How many decisions should a person check?",
      "İncelenen karar sayısını artır. Hatayı ve iş yükünü izle.|Increase the number reviewed. Watch errors and workload.",
      "100 karardan 20–35’i incelensin. Hata en fazla %10, iş yükü en fazla %49 olsun.|Review 20–35 in 100. Keep errors at most 10% and workload at most 49%."
    ],
    [
      "“İki sistemi karşılaştır”a bas.|Press “Compare both systems”.",
      "Eski ve yeni sistemdeki kabul farklarını karşılaştır.|Compare the acceptance gaps in the two systems.",
      "Yakın oranların neyi göstermediğini bul.|Identify what close rates cannot tell you."
    ]
  ],
  swarm: [
    [
      "Vurgulanan “1. Mesafeni koru” ayarını çarpışma uyarısı kalkana dek artır.|Adjust the highlighted “1. Keep your distance” slider until the collision warning clears.",
      "Sırayla “2. Aynı yöne uç” ve “3. Takıma yakın kal” kurallarını dengele.|Next, balance “2. Fly the same way” and “3. Stay close to the team” one by one.",
      "Üç güvenlik işareti de onaylansın ve sürü uyumu en az %85 olsun.|Satisfy all 3 safety checks and reach at least 85% harmony."
    ],
    [
      "Fırtına sensörünü aç ve sahnedeki kaçınma halkasını incele.|Turn on the storm sensor and inspect the avoidance ring on stage.",
      "“Tehlikeden ne kadar uzakta dönsün?” mesafesini ayarla ve “Uçuşu dene”ye bas.|Set “How far from danger should it turn?” and press “Test flight”.",
      "Uçuş sonucunda fırtına çarpışması 0 olsun.|Reach 0 storm collisions in a tested flight."
    ],
    [
      "Sırayla 1) Sensör, 2) Kaçınma mesafesi ve 3) Görev paylaşımını ayarla.|Configure in order: 1) Sensor, 2) Avoidance distance, and 3) Task sharing.",
      "4. adımda “Kurtarma Uçuşunu Simüle Et”e bas ve 4 hedefin her birini izle.|In step 4, press “Simulate Rescue Flight” and watch all 4 targets.",
      "Çarpışma 0 olsun ve 4 hedefin hepsine ulaşılsın (4/4).|Reach all 4 targets (4/4) with 0 collisions."
    ],
    [
      "Beş konudan birini seç. Gerekirse her adımda “Bir örnek göster”i incele.|Pick one of five topics. Open “Show an example” on any step if needed.",
      "İki veri, karar eşiği, iki model (A/B) ve insan kontrolü gerekçeni tamamla.|Complete two signals, a threshold, two models (A/B), and your human oversight rationale.",
      "En az 6/8 doğru veren sürümü seçip gerçek seçimlerini portfolyo özetine kaydet.|Choose a version with at least 6/8 correct and save your real choices to your portfolio summary."
    ],
    [
      "2, 8 ve 14 dronluk filoları dene; tarama süreleri otomatik kaydedilir.|Try 2, 8, and 14 drones; scan times are recorded automatically.",
      "2→8 ile 8→14 geçişlerinde kazanılan süre kartlarını karşılaştır.|Compare the separate time-saved cards for 2→8 and 8→14.",
      "Üç boyutu da kaydettikten sonra gözlem sorusunu doğru yanıtla.|After recording all 3 sizes, answer the observation check correctly."
    ],
    [
      "“Final Yarışını Başlat”a bas.|Press “Start Finale Race”.",
      "Aynı adada 1 drone ile 10 dronun sonucunu karşılaştır.|Compare how 1 drone and 10 drones perform on the same island.",
      "Sonuca göre dayanıklılığı ve senaryonun sınırlarını doğru değerlendir.|Evaluate resilience and the scenario’s limits from the result."
    ]
  ],
  photo: [
    [
      "“Örnek seti yükle”ye bas. Plastik ve metal örneklerini incele.|Load the demo set. Look at the plastic and metal samples.",
      "“Modeli eğit”e bas. Ardından “Banttan sına”yı seç.|Train the model. Then choose “Test factory item”.",
      "Yeni nesne için tahmin görünsün. Malzemeyi doğru bildi mi?|Find the prediction for the new object. Was it right?"
    ]
  ],
  factory: [
    [
      "İlk fabrika görevini seç. Hattın hedefine bak.|Choose the first factory task. Read the target.",
      "Bir ayarı değiştir. “Eğit ve karşılaştır”a bas.|Change one setting. Press “Train and compare”.",
      "Her hatta “Hedefe ulaşıldı” yazısını gör. Üçünü de tamamla.|Meet the target on all 3 lines."
    ]
  ],
  league: [
    [
      "Önce fabrika veya temel deneyde bir model eğit.|First train a model in the factory or core lab.",
      "Kendi modelini ve farklı bir rakibi seç. “Yarışı başlat”a bas.|Choose your model and another competitor. Start the race.",
      "Yarış bitince doğru tahmin sayılarını karşılaştır.|Finish the race and compare correct predictions."
    ]
  ],
  town: [
    [
      "“Sürüşe başla”ya bas.|Press “Start driving”.",
      "Yaklaşan kavşakta yön seç. Aracın nasıl döndüğünü izle.|Choose a direction at a junction. Watch the car turn.",
      "“Kavşak geçildi” sayacı 2’ye ulaşsın.|Reach 2 on the “Junctions passed” counter."
    ]
  ],
  bus: [
    [
      "Okul servisinde “Sürüşe başla”ya bas.|Start driving the school bus.",
      "Durakları takip et. Duraklatırsan “Devam”a bas.|Follow the stops. Resume if paused.",
      "“Tüm öğrenciler okulda” mesajını gör.|Look for the message that all students are at school."
    ]
  ],
  code: [
    [
      "“Bloklar”ı aç. İlk koşulu ve eylemini oku.|Open “Blocks”. Read the first condition and its action.",
      "“8 senaryoyu çalıştır”a bas. Beklenenle uyuşmayan kuralı düzelt.|Run all 8 scenarios. Fix any rule that misses the expected action.",
      "Tekrar sına. 8 senaryonun hepsinde beklenen kararı al.|Test again. Match the expected action in all 8 scenarios."
    ]
  ],
  replay: [
    [
      "“Bisiklet örneği”ni seç. “Fren anına git”e bas.|Select the cyclist example. Jump to the braking moment.",
      "Nesne kutularını aç. Aracın önündeki nesneleri incele.|Show object boxes. Look in front of the car.",
      "Frenlemeyi tetikleyen nesneyi doğru seç.|Identify what triggered the brake."
    ]
  ],
  mini: [
    [
      "“Robot” örneğini seç. “Mini modeli eğit”e bas.|Choose “Robot”. Press “Train mini model”.",
      "Eğitim bitince “Üret”e bas. Üstteki cümleyi izle.|After training, press “Generate”. Watch the sentence above.",
      "En az 3 yeni parça üretilsin. Erken biterse başka bir başlangıç seç.|Generate at least 3 new tokens. If it ends early, try another first word."
    ]
  ],
  rag: [
    [
      "Bir hazır soru seç. “İstemleri karşılaştır”a bas.|Choose a sample question. Compare the prompts.",
      "A ve B’nin bulduğu belgeleri oku. Bir kaynağı çıkarıp değişime bak.|Read the sources for A and B. Remove one and see what changes.",
      "Kaynak çıkarınca neyi kontrol etmen gerektiğini doğru seç.|Choose what you should check after removing a source."
    ]
  ],
  news: [
    [
      "Haber taslağını oku. Arşivden ilgili belgeyi seç.|Read the draft. Choose the matching archive document.",
      "Kararını ver. “Kanıtı kontrol et”e bas. Sonraki habere geç.|Choose a verdict. Check the evidence and move to the next story.",
      "Üç farklı karar türünün her birinde doğru bir örnek bul.|Get a correct example for each of the 3 verdict types."
    ]
  ],
  attention: [
    [
      "Cümlenin son parçasını seç. Okların kalınlığına bak.|Select the last token. Look at the thickness of the arrows.",
      "“Sorgu” bölümündeki bir kaydırıcıyı değiştir.|Move one of the query sliders.",
      "Dikkat yüzdelerini karşılaştır. Hangi parça en büyük payı aldı?|Compare attention percentages. Which token got the largest share?"
    ]
  ]
};

const koderaMissionQuestions = {
  'social-0': 'Bir klibi beğenince ilgi puanın ve sıradaki önerilerin nasıl etkilenir?|When you like a clip, how are your interest score and upcoming recommendations affected?'
};

// The mission picker and read-aloud control use the same instructions as the guide.
const koderaMissionCopy = hf.map((missions, idx) => missions.map(([title, original, question, hint], m) => {
  const key = ff[idx];
  const nextQuestion = koderaMissionQuestions[`${key}-${m}`] || question;
  if (nextQuestion !== question && hf[idx]?.[m]) hf[idx][m][2] = nextQuestion;
  const steps = koderaStartGuides[key]?.[m];
  if (!steps) return [title, original, nextQuestion, hint];
  const instructions = [0,1].map(lang => steps.map(step => step.split('|')[lang]).join(' ')).join('|');
  return [title, instructions, nextQuestion, koderaHint(key, m) || hint];
}));

function koderaHint(lab, m) {
  const hints = {
    'training-0':'Eğitimde malzeme etiketi görünür, testte yeni nesnenin etiketi saklanır. İstersen puansız gösterimle başla, sonra dört malzemeyi inceleyip modeli eğit ve üç yeni nesneyle sına.|Training shows the material label; testing hides the label of a new item. Start with the optional unscored demo, then review the four materials, train the model, and test three new items.',
    'training-1':'Hatalı paketi önce olduğu gibi eğitip doğruluğa bak; sonra “Etiket kontrolü”ndeki çerçeveli örneklerin malzemesini kontrol et.|Check test accuracy on the noisy pack first, then compare flagged items in “Check labels” with their actual materials.',
    'training-2':'Dengesiz pakette hangi sınıfın çok az örneği olduğuna bak; iki sürümü “Karşılaştır” ekranında sınıf bazında kıyasla.|Notice which class has very few items in the imbalanced pack, then compare both runs side by side in “Compare”.',
    'training-3':'Kendi eklediğin örneklerin malzemesiyle seçtiğin etiketin uyuştuğunu kontrol et; sonuç tablosunda dolu bir hücreyi incele.|Check that each manually labelled item matches its material, then inspect a non-empty cell in the results table.',
    'training-4':'Yalnızca girdi türünü (Siluet → Sensör) değiştirerek iki sürümün aynı örneklerdeki doğruluk farkına bak.|Keep data and settings fixed while switching Silhouette to Sensor, then compare both versions’ accuracy.',
    'training-5':'Eğitimi ortada duraklattığında bir bağlantının gücünü incele ve devam ettirince doğruluk nasıl değişiyor izle.|Pause mid-training to inspect a connection’s strength, then watch how accuracy evolves after resuming.',
    'city-0':'Modeli yükledikten sonra ilk duruşta açılan kamera karesi → tahmin → güven → karar akışında tanıma ile sürüş kararını ayır.|After loading the model, inspect the camera frame → prediction → confidence → decision flow to separate recognition from driving decisions.',
    'city-1':'Aynı sisli tabelada ek örnek öncesi ve sonrasını karşılaştır; “Bu havayı ekle” sonrası yeniden eğitim gerekir ve başarı artmasa da gerçek farkı incele.|Compare the same foggy sign before and after adding fog samples; retrain after adding fog and check the real difference even if accuracy does not increase.',
    'city-2':'“Karar için gereken en düşük güven” modelin tahminini değil duruş kuralını değiştirir. Vurgulanan yaya olayında tahmin ile eşiği aynı çizgide kıyasla.|“Minimum confidence to act” changes the stopping rule, not the prediction. Compare confidence and threshold on the same line in the highlighted crossing event.',
    'city-3':'198 m boyunca 8 kontrol noktasını tamamla; bitişte öne çıkan raporda seçtiğin olayın kamera karesini ve uygulanan kuralı birlikte incele.|Finish all 8 checkpoints across 198 m, then inspect a selected event’s camera frame and applied rule in the report.',
    'city-4':'“Hava testi”nde aynı model sürümünün dört doğru/toplam sonucunu yan yana karşılaştır; en düşük değer eşitse tüm geçerli yanıtlar kabul edilir.|Compare the same model version’s four correct/total scores in “Weather test”; all tied lowest answers are accepted.',
    'city-5':'%100 eşikte doğru tahmin bile düşük güvenle durabilir; “Araç neden böyle davrandı?” kartında düşük güven ile yanlış sınıflandırmayı ayır.|At 100%, even a correct prediction can stop for low confidence; separate low confidence from misclassification in “Why did the car act this way?”.',
    'llm-0':'Hazır “2026!” ve “Hava” metinlerini ayrı ayrı “Metni incele” ile incelediğinde rakam ve ünlemin parça sayısını nasıl değiştirdiğine bak.|Inspect the “2026!” and “Weather” presets with “Inspect text” and compare how digits and punctuation change the token count.',
    'llm-1':'Başlangıç sabit kalsın. İki sıcaklıkta aynı kelimenin dilimlerini karşılaştır. Eşit sıklıklarda şanslar aynı kalabilir.|Keep the start unchanged. Compare the same word’s slices. Equal counts can keep the chances unchanged.',
    'llm-2':'İddia ile belgeyi yan yana oku; belgede geçmeyen bilgi için “çelişki” değil “kanıt yetersiz” olup olmadığını kontrol et.|Read the claim beside its source; check whether missing details mean insufficient evidence rather than a contradiction.',
    'llm-3':'Arama benzer sözcükleri bulur; seçtiğin belgedeki cümle soruyu gerçekten yanıtlıyor mu yoksa bilgi eksik mi kontrol et.|Search matches keywords; verify whether the document actually answers the question or leaves evidence insufficient.',
    'llm-4':'Kısa ve uzun bağlam pencerelerinde önceki kaç sözcüğün kullanıldığına ve aday yüzdelerinin değişip değişmediğine bak.|Check how many earlier words each context window sees and whether candidate percentages change between A and B.',
    'llm-5':'Eklediğin iki cümlenin ortak başlangıcından sonra hazır metinlerde olmayan yeni bir sözcük adayı görünüyor mu kontrol et.|Check whether a brand-new candidate word appears after the shared start of your two added sentences.',
    'social-0':'“Geç” klibi hemen değiştirir; beğeni ve kaydı onaylamak için “Sonraki klip”e bas. İlgi puanı ve ilk üç öneri değişebilir ya da aynı kalabilir.|Skip advances immediately; confirm likes and saves with “Next clip”. Your interest score and top three recommendations can change or stay the same.',
    'social-1':'A ve B aynı klibi görür; yalnızca izleme süreleri farklıyken ilgi puanlarının nasıl ayrıştığına bak.|A and B view the same clip; watch how interest scores diverge when only their watch times differ.',
    'social-2':'En az 6 tur sonunda iki akıştaki kart renklerini say: her farklı renk ayrı bir konuyu gösterir.|After at least 6 rounds, count the distinct card colours in each feed—each colour marks a different topic.',
    'social-3':'Kuralları sınadıktan sonra hangi hedefin eksik kaldığına bak: çeşitlilik eksikse konu sınırını daralt, ilgi düşükse ilgi ağırlığını artır.|After testing your rules, check which goal missed: tighten the topic cap for variety or raise interest weight for relevance.',
    'social-4':'İki sıralamanın ilk 8 kartında aynı klip kimliğinin farklı sıralarda bulunup bulunmadığını karşılaştır.|Compare clip IDs across both top-eight lists—the same clip can appear in different positions.',
    'social-5':'Bir karar varken ve yokken önerilerin nasıl değiştiğine bak; izleme süresinin kesin olarak neyi gösterip neyi göstermediğini düşün.|Compare recommendations with and without one past action, and think about what watch time proves vs. leaves uncertain.',
    'rl-0':'İlk ve ikinci 20 turda kaç kez bayrağa ulaştı? Öğrendiği yolu oynat.|How often did it reach the flag in each set of 20? Play its learned path.',
    'rl-1':'İki ajan arasında en az 15 yüzde puan fark bırak; az keşfeden ile daha meraklı ajanın aynı haritada nasıl farklı yollar bulduğunu karşılaştır.|Keep the two rates at least 15 points apart and compare how a cautious vs. curious agent explores the same maze.',
    'rl-2':'Yalnızca yıldız ödülünü azalt. Tekrar sayısı ve bayrağa ulaştığı tur sayısı nasıl değişti?|Lower only the star reward. What happened to return visits and successful episodes?',
    'rl-3':'En az 3 duvar ve 1 tuzak varken başlangıçtan bayrağa kesintisiz bir yol kalıp kalmadığını kontrol et.|With at least 3 walls and 1 hazard placed, check that an open path still connects Start to the flag.',
    'rl-4':'İki ajanın adım sayısıyla birlikte tuzağa düşme sayılarını yan yana karşılaştır.|Compare both agents’ step counts alongside how many hazards each hit.',
    'rl-5':'Dört puanı karşılaştır. En yüksek puan birden çok yönde olabilir.|Compare the four scores. Several moves may share the highest score.',
    'brain-0':'Sarı halkalı yanlış tahminlerin sayısına ve doğruluk yüzdesine bak; alıştırma adımlarından sonra ayırma çizgisinin nasıl kaydığını izle.|Watch the yellow-ringed mistakes and accuracy percentage as the separating line shifts after training steps.',
    'brain-1':'İki renk çapraz köşelerde. Düz bir sınırla hepsini ayırabilir misin?|The colours sit in opposite corners. Can a straight boundary separate them all?',
    'brain-2':'Her tahminden sonra hatanın ne kadar küçüldüğüne ve hangi bağlantıların en çok değiştiğine bak.|After each prediction, watch how much the error drops and which links change most.',
    'brain-3':'Önce büyük ağda çalışma ve test puanları arasındaki farka bak; sonra ağı sadeleştirerek veya yumuşatma açarak test puanını yükseltmeyi dene.|Compare training vs. test scores on the large network first, then simplify the network or add smoothing to improve unseen test accuracy.',
    'brain-4':'Farklı renkleri üst üste koymak yerine iki ayrı bölgeye yerleştir.|Give each colour its own area so the points do not overlap.',
    'brain-5':'İki ağın da aynı örneklerle çalıştığından emin ol. Hangi sınır desenin şeklini izliyor?|Use the same examples. Which boundary follows the shape of the pattern?',
    'galaxy-0':'Her yıldız en yakın mıknatısa bağlanır. Bir turdan sonra otomatik gruplamayı dene.|Each star joins its closest magnet. Try automatic clustering after one round.',
    'galaxy-1':'Grup sayısını artırdığında uzaklık puanının önce hızla, sonra yavaş düştüğü yeri bul.|Find where the score starts falling more slowly as you add groups.',
    'galaxy-2':'Seçtiğin kelimenin en yakın 3 komşusuna ve ok deneyinde okun hangi anlam komşusuna ulaştığına bak.|Inspect your chosen word’s 3 closest neighbours and see which related word the arrow reaches.',
    'galaxy-3':'Eşiği değiştirirken yanlış alarmları ve kaçırılan yıldızları birlikte izle.|Watch false alarms and missed stars together as you adjust the threshold.',
    'galaxy-4':'Yıldızlarını birkaç ayrı bölgede topla. “Galaksimi grupla” sonrası mıknatıs sayısına göre renkler nasıl ayrılıyor?|Place stars in separate areas and see how colours group after pressing “Cluster my galaxy”.',
    'galaxy-5':'Yıldızlar ve grup sayısı aynı. Sadece mıknatısların ilk yerleri değişince uzaklık puanı nasıl değişti?|Both sides have identical stars and K; compare how starting magnet positions changed the total distance.',
    'sound-0':'Bas Davul, Piyano ve Flüt çal; frekans dağılımında en yüksek sütunun kalın, orta ve ince bölgelerden hangisinde yükseldiğine bak.|Play Bass Drum, Piano and Flute; check whether the tallest bar rises in the low, mid or high region of the frequency distribution.',
    'sound-1':'Üç komutta da Öğretildi işaretini kontrol et; 6 yeni kayıtta beklenen ve tanınan komutları eşleştirip en az 5/6 doğruya ulaş.|Verify all three commands show Trained, then match expected vs recognized across 6 unseen clips to reach at least 5/6.',
    'sound-2':'“Uğultuyu azalt” ve “Cızırtıyı azalt” kaydırıcılarını orta melodi bantlarını (4–9) koruyacak biçimde ayarla; aynı örneği Önce/Sonra dinle.|Tune “Reduce rumble” and “Reduce hiss” to preserve middle melody bands (4–9), and compare the same clip Before/After.',
    'sound-3':'6 nota sayacını en az 2 farklı notayla doldur; “Önceki notadan sonra hangi nota gelmiş?” örneğine bakıp kendi dizin ile üretilen devamı karşılaştır.|Fill the 6-note counter with 2+ distinct notes, check “Which note came after the previous note?”, and compare your sequence with the continuation.',
    'sound-4':'Her kayıtta nefes ve ritim ipuçlarına birlikte bak; tek bir ipucunun kesin kanıt olmadığını ve yanıtın bu örneğin bilinen kaynağı için geçerli olduğunu unutma.|Inspect both breath and rhythm clues in each clip; remember a single clue is not proof and the answer applies only to the sample’s known source.',
    'sound-5':'Aynı 6 kaydın sessiz ve gürültülü ortamdaki eşleştirmesine bak; hangi komutların değiştiğini incele.|Match the same 6 clips across quiet and noisy rooms and inspect which commands changed.',
    'diff-0':'20’deki dağınık noktalar 10’da ne kadar yaklaştı? 0’da hangi şekil ortaya çıktı?|How close were the dots at 10 compared to 20? What shape appeared at 0?',
    'diff-1':'İki uç sabit. Ortadaki şeklin rengine ve dış çizgisine bak.|The ends stay fixed. Look at the color and outline in the middle.',
    'diff-2':'3’te uyumu, 16’da doğallığı incele. İkisini de 8 ile karşılaştır.|Check fit at 3 and naturalness at 16. Compare both with 8.',
    'diff-3':'İlk numaran ekranda yazıyor. Ayarlar değiştiyse önce onları geri yükle.|Your first number is on screen. Restore your first settings if they changed.',
    'diff-4':'Önce şekil ve paleti seç. Bağlılığı 8 yapıp görselini üret.|Choose shape and palette, set guidance to 8 and generate your image.',
    'diff-5':'İki roket de #101 ile başladı. Burun ve kanatların ne kadar belirgin olduğuna bak.|Both rockets started at #101. Compare the outlines of the nose and fins.',
    'detective-0':'Her vakada önce tahminini seç, sonra ışık yönü ve gölge çizgilerini ayrı incele; gölge yokluğu sahtecilik kanıtı değildir.|Predict first in each case, then inspect light-direction and shadow lines separately; missing shadows do not prove fakery.',
    'detective-1':'Eşleştirme kılavuz çizgisini açıp yalnızca görünen nesneleri karşılaştır; görünmeyen ayrıntı hakkında sonuç üretme.|Toggle the matching guide line and compare only visible objects; never conclude about unseen details.',
    'detective-2':'“Kaydı incele” ile C2PA geçmiş kaydı ve filigranı ayrı oku; kayıt yokluğu sahtecilik, kayıt varlığı ise olayın doğruluğu anlamına gelmez.|Use “Inspect record” to read C2PA history and watermarks separately; neither missing nor present records settle everything alone.',
    'detective-3':'Üç hesapta saatlik örüntü ve mesaj tekrarını karşılaştır; gece paylaşımı tek başına bot kanıtı değildir, iki gözlemi ayrı değerlendir.|Compare hourly patterns and message repetition across all 3 accounts; night posting alone never proves a bot—separate both observations.',
    'detective-4':'Her vakada önce kararını ver, sonra “Ne gördün? Bundan ne çıkarabilirsin?” bölümünü incele; yanlışta ilgili ipucuna dönüp tekrar dene.|Answer first in each case, then read “What did you observe? What can you conclude?”; on a miss, return to the relevant clue and retry.',
    'detective-5':'Eş ölçekli iki parkı tara; gölge uyuşmazlığının fotoğraf montajı gibi başka açıklamaları olabileceğini ve “kesin yapay” sonucunun zorunlu olmadığını unutma.|Scan both equal-scale parks; remember shadow mismatches can have other explanations like photo montage and never force “definitely AI”.',
    'fair-0':'Büyük kabul oranından küçüğünü çıkar. Tam 6 puan da hedefe uyar.|Subtract the lower acceptance rate from the higher one. Exactly 6 points counts.',
    'fair-1':'Aydınlık sabit. Loş başarı oranı yükseldikçe iki oran nasıl değişiyor?|Bright accuracy stays fixed. How does the gap change as dim accuracy rises?',
    'fair-2':'Servis süresi mahalleyi ele verebilir. Ders ve proje puanlarını koru.|Bus time may reveal the neighbourhood. Keep both scores.',
    'fair-3':'Kararını kartın amacına göre ver. Kişiyi tanımak gerekiyor mu?|Consider the purpose on each card. Must you identify the person?',
    'fair-4':'İnceleme azsa hatayı, fazlaysa iş yükünü kontrol et.|Check errors when review is low and workload when it is high.',
    'fair-5':'Aynı sayıda başvuru kabul edilse de yanlış kişi seçilmiş olabilir mi?|Could the wrong person be selected even if the total accepted stays the same?',
    'swarm-0':'Önce vurgulu ayarı düzenle: çarpışma için Mesafeni koru, yön için Aynı yöne uç, kopma için Takıma yakın kal; üç işaret onaylanınca %85+ uyumu kontrol et.|Adjust the highlighted rule first: Keep your distance for collisions, Fly the same way for headings, Stay close to the team for grouping; then check 85%+ harmony.',
    'swarm-1':'Sensörü açıp kaçınma halkasını gör, mesafeyi kademeli artır ve her ayardan sonra “Uçuşu dene”ye bas.|Turn on the sensor to view the avoidance ring, widen the distance gradually, and press “Test flight” after each change.',
    'swarm-2':'Başarısızlık kartlarında çarpışma ile ziyaret edilmeyen hedefi ayrı incele: çarpışma varsa sensör/mesafeyi, eksik hedef varsa görev paylaşımını değiştir.|Inspect collisions separately from unvisited targets: fix sensing/distance for collisions and task sharing for unvisited targets.',
    'swarm-3':'Gerekirse “Bir örnek göster”i oku ama kendi cümleni yaz. A ve B’de tek ayarı değiştirip insan kontrolü gerekçeni açıkla.|Read “Show an example” if helpful, then write your own answer. Change one setting between A and B and explain why human oversight is needed.',
    'swarm-4':'Otomatik kaydedilen 2, 8, 14 drone süreleri ile 2→8 ve 8→14 kazanç kartlarını yan yana karşılaştır.|Compare the auto-recorded times for 2, 8, and 14 drones alongside both transition savings cards (2→8 and 8→14).',
    'swarm-5':'Aynı adada 1 ve 10 dronun sonucunu incele; bir drone durursa görev paylaşımının etkisini düşün ve tek deneyden genel hız garantisi çıkarma.|Compare 1 vs 10 drones on the same island; think about task sharing if one fails without claiming a universal speed guarantee.'
  };
  return hints[lab+'-'+m];
}

function KoderaStart({guide, mission=0, completed, title}) {
  const h = x.createElement;
  const [open, setOpen] = x.useState(!completed);
  const labels = ['İlk adım|First step', 'Sonra|Next', 'Hedef|Goal'];
  const steps = k7GuideSteps(guide,mission);
  if (!steps) return null;
  return h('section', {className:'labStart','aria-label':G('Görev rehberi|Task guide')},
    h('div',{className:'labStartHead'},
      h('strong',null,G(title)),
      h('span',{role:'status'},completed ? G('✓ Tamamlandı|✓ Completed') : ''),
      h('button',{type:'button','aria-expanded':open,onClick:()=>setOpen(!open)},
        G(open ? 'Rehberi gizle|Hide guide' : 'Rehberi aç|Show guide'))),
    open && h('ol',null,steps.map((step,i) =>
      h('li',{key:i},
        h('span',{'aria-hidden':true},i+1),
        h('div',null,h('b',null,G(labels[i])),h('p',null,G(step))))
    ))
  );
}
