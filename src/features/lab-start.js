// Each lab has six missions. The first three labs also have named workspaces.
const koderaStartGuides = {
  training: [
    [
      "“Dengeli” paketini seç. “Modeli eğit”i aç.|Select “Balanced” and open “Train model”.",
      "“Eğitimi başlat”a bas. Bitince test bandına geç.|Start training. When it finishes, open the test belt.",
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
      "Temiz bir paketle başla. “Sen etiketle”yi aç.|Start with a clean pack. Open the manual labelling tool.",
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
      "“Sürüşü başlat”ı seç. Aracın tabelayı okumasını izle.|Start the drive. Watch the car read the sign.",
      "Araç ilk kontrol noktasına ulaşsın.|Reach the first checkpoint."
    ],
    [
      "Hava durumunu “Sis” yap. Sis örneği eklemeden bir tabela okut.|Select fog. Read a sign before adding fog samples.",
      "“Bu havayı ekle”ye bas. Modeli yeniden eğit ve yükle.|Add this weather, then retrain and deploy.",
      "Sis açık kalsın. Yeniden sürüp bir tabela daha okut.|Keep the fog on. Drive on and read another sign."
    ],
    [
      "Sürüşten önce güven eşiğini değiştir.|Change the confidence threshold before driving.",
      "Yaya tabelasına kadar sür. “Karar kaydı”nı aç.|Drive to a pedestrian sign. Open the decision log.",
      "Eşiği değiştirdikten sonra kaydedilen yaya kararını seç.|Open the pedestrian decision recorded after your change."
    ],
    [
      "Sürüşü başlat. Duruşlarda “Devam et”e bas.|Start driving. Resume after stops.",
      "198 metreyi bitirince “Rapor”u aç.|Finish all 198 metres and open the report.",
      "8 karardan birini seçip incele.|Open one of the 8 recorded decisions."
    ],
    [
      "Modeli eğitip yükle. “Hava testi”ni aç.|Train and deploy. Open the weather test.",
      "“Dört havayı test et”e bas. Doğrulukları karşılaştır.|Test all four weather conditions and compare accuracy.",
      "Doğruluğun en düşük olduğu havayı seç.|Pick the weather with the lowest accuracy."
    ],
    [
      "Güven eşiğini %100 yap. Bir sonraki tabelaya kadar sür.|Set confidence to 100%. Drive to the next sign.",
      "“Karar kaydı”nda hatalı veya eşik altındaki bir kararı bul.|Find a wrong or low-confidence decision in the log.",
      "O kararı seçip kamera görüntüsünü incele.|Select it to inspect the camera image."
    ]
  ],
  llm: [
    [
      "“2026!” örneğini seçip “Metni incele”ye bas.|Choose “2026!” and press “Inspect text”.",
      "“Hava”yı seç. Bu metni de incele.|Select “Weather” and inspect that text too.",
      "Sayaç 2/2 olsun. Rakam veya işaretin yanında onay gör.|Reach 2/2 with the digit or symbol check marked."
    ],
    [
      "Birden çok adaylı bir başlangıç seç. “Otomatik örnekle”ye bas.|Pick a start with several candidates. Sample automatically.",
      "Geri al. Sıcaklığı değiştirip aynı başlangıçla tekrar örnekle.|Undo, change the temperature and sample again from the same start.",
      "“Sıcaklıkları karşılaştır”ı aç. Bu ikiliyi kullanıp çekilişi çalıştır.|Open the temperature comparison. Use this pair and run the draws."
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
      "“Derlemi güncelle”ye bas. Ortak başlangıcı yaz.|Update the corpus. Type the shared beginning.",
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
      "“+20 tur eğit”e iki kez bas.|Press “+20 episodes” twice.",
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
      "Yıldız ödülünü değiştir. Yeniden eğit ve sına.|Change the star reward. Train and test again.",
      "Robot hedefe ulaşsın. Son 20 turda başarı en az %60 olsun.|Reach the goal with at least 60% success in the last 20 episodes."
    ],
    [
      "Haritaya en az 3 duvar ve 1 tuzak yerleştir.|Place at least 3 walls and 1 hazard.",
      "Başlangıçtan bayrağa yol bırak. “80 tur eğit ve sına”ya bas.|Leave a path to the flag. Train and test for 80 episodes.",
      "Robot bayrağa ulaşsın. Takılırsa yolu değiştirip tekrar dene.|Reach the flag. If stuck, change the path and retry."
    ],
    [
      "“100 tur yarıştır”a bas.|Start the 100-episode race.",
      "İki robotun adımlarını ve tuzağa düşme sayılarını karşılaştır.|Compare steps and traps hit by each robot.",
      "Sonuçlara bakarak risk ve hız sorusunu doğru yanıtla.|Use the results to answer the risk and speed question correctly."
    ],
    [
      "Haritada bir kare seç. Dört yönün puanlarına bak.|Select a square and read the scores for all 4 directions.",
      "“Gelecek önemi”ni değiştir. Puanları yeniden karşılaştır.|Change the discount setting and compare the scores again.",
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
      "Tahminini seç. Aynı veride önce tek çizgiyi (0 gizli katman) eğit.|Make a prediction. Train the single line (0 hidden) on this data first.",
      "Yardımcı katmanlı (1 gizli katman) ağı aynı veride eğitip farklı karar noktalarına bak.|Train the helper-layer network on the same data and inspect disagreed points.",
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
      "Bir ağ seç. “90 adım eğit”e bas.|Choose a network. Train for 90 steps.",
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
      "“3 aileyi bul” işaretlenene kadar bu iki adımı tekrarla.|Repeat both steps until “Find 3 families” is checked."
    ],
    [
      "K, mıknatıs sayısıdır. En az 3 farklı sayı dene.|K counts magnets. Try at least 3 values.",
      "Grafiğin hızla düşüp sonra düzleştiği yeri bul.|Find where the graph drops steeply and then flattens.",
      "Grafiğin kıvrıldığı yere karşılık gelen grup sayısını seç.|Select the number of groups at that bend."
    ],
    [
      "Bir kelime seç. Yakınındaki kelimeleri oku.|Choose a word and read its neighbours.",
      "Bir ok deneyi seç. Okun hangi kelimeye gittiğini izle.|Choose an arrow experiment. See which word the arrow reaches.",
      "Hem kelime seçimi hem ok deneyi işaretlensin.|Check that both the word and arrow tasks are marked."
    ],
    [
      "Radar eşiğini biraz kaydır.|Move the radar threshold slightly.",
      "Yanlış alarmları ve kaçan yıldızları say. Eşiği tekrar ayarla.|Check false alarms and missed stars. Adjust the threshold again.",
      "Tüm aykırı yıldızları bul. Yanlış alarm kalmasın.|Find every unusual star with no false alarms."
    ],
    [
      "Sahneye tıklayarak en az 6 yeni yıldız ekle.|Click the scene to add at least 6 new stars.",
      "Mıknatıs sayısını seç. “Galaksimi grupla”ya bas.|Choose the number of magnets. Press “Cluster my galaxy”.",
      "Eklediğin yıldızların gruplara ayrıldığını gör.|See your stars grouped into clusters."
    ],
    [
      "“İki yöntemi 3B yarıştır”a bas.|Race the two methods.",
      "Aynı yıldızlarla başlayan iki yöntemin toplam uzaklıklarını karşılaştır.|Compare the total distances for the same stars.",
      "Başlangıç konumunun etkisiyle ilgili soruyu doğru yanıtla.|Answer the question about starting positions correctly."
    ]
  ],
  sound: [
    [
      "“Bas Davul”u çal. Grafiğin hangi tarafı yükseldi?|Play the bass drum. Which side of the graph rises?",
      "Piyanoyu ve flütü de çal. En az 3 farklı sesi karşılaştır.|Play the piano and flute too. Compare at least 3 different sounds.",
      "3 sesi dinledikten sonra gözlem sorusunu doğru yanıtla.|After listening to 3 sounds, answer the observation check correctly."
    ],
    [
      "“Başla”, “Dur” ve “Zıpla” komutlarını tek tek öğret.|Teach the start, stop and jump commands one at a time.",
      "“6 Yeni Test Kaydını Sına”ya bas.|Test the 6 new recordings.",
      "6 kaydın en az 5’i doğru tanınsın. Gerekirse gürültüyü azaltıp yeniden sına.|Get at least 5 of 6 right. Reduce noise and retry if needed."
    ],
    [
      "“Sol Kesim”i kaydır. Uğultunun nasıl değiştiğine bak.|Move the low cut and watch the rumble change.",
      "“Sağ Kesim”le cızırtıyı azalt. Ortadaki melodiyi koru.|Reduce hiss with the high cut while keeping the middle melody.",
      "Ses netliğini en az %90’a çıkar.|Reach at least 90% clarity."
    ],
    [
      "Notalara sırayla bas. En az 6 nota gir.|Play a sequence of at least 6 notes.",
      "“AI Bestelesin!”e bas.|Press “Let AI Compose!”.",
      "Yeni melodiyi dinle. Kendi dizinle karşılaştır.|Listen to the new melody and compare it with yours."
    ],
    [
      "İlk kaydı seç. Ses izine ve nefes aralarına bak.|Select the first sample. Look at the sound pattern and pauses.",
      "Bu örnekteki ipuçlarına göre karar ver. Diğer kayıtlara geç.|Use the clues in this example to decide. Check the other samples.",
      "Üç örneği de doğru sınıflandır. Sayaç 3/3 olsun.|Classify all 3 examples correctly to reach 3/3."
    ],
    [
      "“İki ortamı 3B karşılaştır”a bas.|Compare both environments.",
      "Aynı komutun sessiz ve gürültülü ortamdaki sonuçlarına bak.|Compare results for the same command in quiet and noisy rooms.",
      "Gürültünün etkisiyle ilgili soruyu doğru yanıtla.|Answer the question about noise correctly."
    ]
  ],
  diff: [
    [
      "“Gürültüyü temizle (20 → 0)” düğmesine bas.|Press “Denoise (20 → 0)”.",
      "Ara adımlarda gürültü azalırken şeklin netleşmesini izle.|Watch the shape clarify across intermediate steps as noise shrinks.",
      "Adım 0’a ulaşıp gözlem kontrolünü doğru yanıtla.|Reach step 0 and answer the observation check correctly."
    ],
    [
      "İki şekil seç. Kaydırıcıyı hem %0 hem %100 uçlarında incele.|Pick a shape pair. Inspect both the 0% and 100% ends.",
      "Kaydırıcıyı orta bölgeye (%30–70) getir. Melez biçimi karşılaştır.|Move the slider to the middle (30–70%). Compare the hybrid form.",
      "İki ucu ve ortadaki karışımı birlikte incelemiş ol.|Check that both ends and the middle blend are marked."
    ],
    [
      "CFG, modelin komuta bağlılığını ayarlar. Önce düşük bir ayarı gözlemle.|CFG controls how closely the model follows the prompt. Observe a low setting first.",
      "Ayarı kademeli artır. Komuta uyum ile doğallık arasındaki dengeyi izle.|Raise the setting gradually. Watch the balance between prompt fit and naturalness.",
      "İlk denemeden sonra kaliteyi en az %90’a çıkar.|After the first trial, reach at least 90% quality."
    ],
    [
      "Bir tohum numarası seç. Şeklin ayrıntılarına bak.|Pick a seed number and look closely at the shape.",
      "İki farklı numara daha dene. Diğer ayarlar aynı kalsın.|Try two more numbers. Keep other settings the same.",
      "3 farklı tohumdan sonra ilkine dön. Aynı sonuç geldi mi?|After 3 different seeds, return to the first. Did the result repeat?"
    ],
    [
      "Bir şekil ve renk paleti seç.|Pick a shape and colour palette.",
      "CFG ayarını doğallık ve uyum dengesine getir. “3B Eserimi Üret!”e bas.|Balance CFG for prompt fit and naturalness, then generate your artwork.",
      "En az %90 kaliteyle kendi 3B eserini üret.|Generate your artwork with at least 90% quality."
    ],
    [
      "“İki hızı 3B yarıştır”a bas.|Compare the two speeds.",
      "4 ve 20 adımda oluşan şekillerin ayrıntılarına bak.|Compare the details after 4 and 20 steps.",
      "Hız ve ayrıntı sorusunu sonuçlara göre doğru yanıtla.|Use the results to answer the speed and detail question correctly."
    ]
  ],
  detective: [
    [
      "“Işık Tarayıcısını Aç”a bas.|Enable the light scanner.",
      "Gölge yönlerini karşılaştır. Kanıt yeterli mi? İki vakada da karar ver.|Compare shadow directions. Is there enough evidence? Decide in both cases.",
      "İki kararı da kanıta göre doğru ver. Sayaç 2/2 olsun.|Use the evidence to get both decisions right for 2/2."
    ],
    [
      "A vakasını seç. Aynaya farklı açılardan bak.|Choose case A. Look at the mirror from different angles.",
      "Nesneyle yansımasını karşılaştır. B vakasını da incele.|Compare the object with its reflection. Inspect case B too.",
      "İki vakada da kanıtın desteklediği kararı bul. Hedefin 2/2.|Choose a supported verdict in both cases for 2/2."
    ],
    [
      "İlk kartı seç. “C2PA / Görünmez Filigran Tara”ya bas.|Select the first card and scan for C2PA or a watermark.",
      "Kaydı oku. Görüntünün kaynağı hakkında ne söyleyebilirsin?|Read the record. What can you tell about the image’s origin?",
      "Her kartı tarayıp kanıta göre sınıflandır. Hedefin 3/3.|Scan and classify each card using the evidence. Aim for 3/3."
    ],
    [
      "İlk hesabı seç. Saatlik paylaşımlarına bak.|Select the first account. Check posts per hour.",
      "Gece hareketlerini ve tekrar eden mesajları incele. Her hesap için karar ver.|Check overnight activity and repeated posts. Decide for each account.",
      "Üç örneği de ipuçlarına göre doğru değerlendir. Hedefin 3/3.|Use the clues to evaluate all 3 examples correctly for 3/3."
    ],
    [
      "İlk vakayı aç. Sahneyi ve yanındaki notu incele.|Open the first case. Inspect the scene and its note.",
      "Tutarsızlık var mı? Kanıt yeterli mi? Kararını seç.|Is there a mismatch? Is the evidence sufficient? Choose a verdict.",
      "4 vakayı da doğru değerlendir. Hedefin 4/4.|Get all 4 cases right for 4/4."
    ],
    [
      "“İki sahneyi 3B tara”ya bas.|Scan both scenes.",
      "İki parktaki ışık ve gölge yönlerini karşılaştır.|Compare the light and shadow directions in both parks.",
      "Gördüğün kanıta göre alttaki soruyu doğru yanıtla.|Use the evidence to answer the question below correctly."
    ]
  ],
  fair: [
    [
      "“Eğitimdeki Grup B Oranı”nı kademeli artır.|Gradually increase “Group B Share in Data”.",
      "A ve B’nin kabul oranlarını karşılaştır. Fark nasıl değişiyor?|Compare acceptance rates for A and B. How does the gap change?",
      "Temsili dengeleyip kabul farkını en fazla 6 yüzde puana indir.|Balance representation to bring the acceptance gap to 6 percentage points or less."
    ],
    [
      "Loş ışıkta çekilen eğitim örneklerini artır.|Add more dim-light training samples.",
      "Aydınlık ve loş ortamdaki başarı oranlarını karşılaştır.|Compare success rates in bright and dim light.",
      "İki oran arasındaki farkı en fazla 5 yüzde puana indir.|Reduce the gap to 5 percentage points or less."
    ],
    [
      "Açık sütunlardan birini kapat. Kabul farkına bak.|Turn off one active column. Check the acceptance gap.",
      "Sütunları tek tek dene. Başarıyı ölçen bilgileri koru.|Try one column at a time. Keep the measures of achievement.",
      "Başarı bilgileri açıkken fark en fazla 5 yüzde puan olsun.|Keep achievement measures on and reach a gap of at most 5 percentage points."
    ],
    [
      "İlk kartı oku. Bu bilgi öğrenme görevi için gerekli mi?|Read the first card. Is this information needed for learning?",
      "Her kart için “Engelle” veya “İzin ver”i seç.|Choose whether to block or allow each card.",
      "6 kartı da doğru ayır. Hedefin 6/6.|Sort all 6 cards correctly for 6/6."
    ],
    [
      "Önce düşük insan denetiminde haksız otomatik hata oranına bak.|First check the unfair auto-error rate with low human review.",
      "İnceleme bölgesini kademeli artır. Hata düşüşü ile iş yükünü birlikte izle.|Gradually widen the review zone. Watch error drop alongside teacher workload.",
      "Otomatik hatayı ≤ %10’a indirirken öğretmen iş yükünü yönetilebilir tut.|Bring auto-errors to ≤ 10% while keeping teacher workload manageable."
    ],
    [
      "“İki politikayı 3B kıyasla”ya bas.|Compare both policies.",
      "Eski ve yeni sistemdeki kabul farklarını karşılaştır.|Compare the acceptance gaps in the two systems.",
      "Sonuçlara bakıp adalet sorusunu doğru yanıtla.|Use the results to answer the fairness question correctly."
    ]
  ],
  swarm: [
    [
      "Ayrılma kaydırıcısını oynatıp çarpışma uyarısının ne zaman kaybolduğunu gözlemle.|Adjust Separation and watch when the collision warning clears.",
      "Hizalanma ve Birlik ayarlarını sürü tek takım gibi uçana dek dengele.|Tune Alignment and Cohesion until the flock flies smoothly together.",
      "Üç kural da güvenli onay alsın ve sürü uyumu en az %85 olsun.|Satisfy all 3 safety rules and reach at least 85% harmony."
    ],
    [
      "Fırtına sensörünü aç.|Turn on the storm sensor.",
      "Kaçınma yarıçapını kademeli artır. Dronların rotasını ve çarpışma sayısını izle.|Gradually increase the avoidance radius. Watch flight paths and collisions.",
      "Fırtına çarpışması sayısı 0 olsun.|Bring storm collisions down to 0."
    ],
    [
      "Sensörü ve kaçınma mesafesini güvenli uçuşa göre ayarla.|Configure the sensor and avoidance margin for safe flight.",
      "Görev paylaşımını seçip “Kurtarma Uçuşunu Simüle Et”e bas.|Choose a task-sharing mode and simulate the rescue flight.",
      "Çarpışmadan 4 hedefe de ulaş. Sayaç 4/4 olsun.|Reach all 4 targets with no collisions for 4/4."
    ],
    [
      "Beş konudan birini seç. Kimin hangi sorununu çözeceğini yaz.|Pick one of five topics. Explain whose problem you want to solve.",
      "En az iki veri seç. Karar eşiğini belirle ve iki farklı modeli karşılaştır.|Select at least two signals, set a decision threshold and compare two models.",
      "En az 6/8 doğru veren bir model seç. Riskleri açıkla ve proje raporunu oluştur.|Choose a model with at least 6/8 correct. Explain the risks and create your report."
    ],
    [
      "2, 8 ve 14 dronluk filoları tek tek dene. Tarama sürelerini not et.|Try 2, 8 and 14 drones one by one and note each scan time.",
      "2→8 ile 8→14 geçişlerindeki süre kazancını karşılaştır.|Compare the time saved from 2→8 versus 8→14.",
      "Üç boyutu da denedikten sonra gözlem sorusunu doğru yanıtla.|After testing all 3 sizes, answer the observation check correctly."
    ],
    [
      "“Final Yarışını Başlat”a bas.|Start the final race.",
      "Tek dron ile 10 dronun adayı nasıl taradığını karşılaştır.|Compare how one drone and a team of 10 scan the island.",
      "Yarışın sonucuna göre mezuniyet sorusunu doğru yanıtla.|Use the race result to answer the graduation question correctly."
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

// The mission picker and read-aloud control use the same instructions as the guide.
const koderaMissionCopy = hf.map((missions, idx) => missions.map(([title, original, question, hint], m) => {
  const key = ff[idx];
  const steps = koderaStartGuides[key]?.[m];
  if (!steps) return [title, original, question, hint];
  const instructions = [0,1].map(lang => steps.map(step => step.split('|')[lang]).join(' ')).join('|');
  return [title, instructions, question, koderaHint(key, m) || hint];
}));

function koderaHint(lab, m) {
  const hints = {
    'training-0':'Dört sınıfta da eşit örnek olduğunu ve test bandında modelin yeni nesnelerde nasıl tahmin yaptığını izle.|Notice the balanced classes at the desk and check how the trained model predicts unseen items on the test belt.',
    'training-1':'Hatalı paketi önce olduğu gibi eğitip doğruluğa bak; sonra “Etiket kontrolü”ndeki çerçeveli örneklerin malzemesini kontrol et.|Check test accuracy on the noisy pack first, then compare flagged items in “Check labels” with their actual materials.',
    'training-2':'Dengesiz pakette hangi sınıfın çok az örneği olduğuna bak; iki sürümü “Karşılaştır” ekranında sınıf bazında kıyasla.|Notice which class has very few items in the imbalanced pack, then compare both runs side by side in “Compare”.',
    'training-3':'Kendi eklediğin örneklerin malzemesiyle seçtiğin etiketin uyuştuğunu kontrol et; sonuç tablosunda dolu bir hücreyi incele.|Check that each manually labelled item matches its material, then inspect a non-empty cell in the results table.',
    'training-4':'Yalnızca girdi türünü (Siluet → Sensör) değiştirerek iki sürümün aynı örneklerdeki doğruluk farkına bak.|Keep data and settings fixed while switching Silhouette to Sensor, then compare both versions’ accuracy.',
    'training-5':'Eğitimi ortada duraklattığında bir bağlantının gücünü incele ve devam ettirince doğruluk nasıl değişiyor izle.|Pause mid-training to inspect a connection’s strength, then watch how accuracy evolves after resuming.',
    'city-0':'Modeli yükledikten sonra aracın kamera görüntüsünden tabelayı nasıl okuduğuna ve karar kaydına bak.|After loading the model, watch how the car reads the road sign from the camera view and logs its decision.',
    'city-1':'Sisli havada ilk okuma sonucunu not et; sis örnekleri eklendikten sonra aynı havadaki okumayla karşılaştır.|Note how the car reads signs in fog before vs. after adding fog examples to the training set.',
    'city-2':'Güven eşiğini değiştirmek aracın hangi tahminlerde temkinli duracağını belirler. Sürüşten sonra yaya kaydını açıp güven puanıyla eşiği kıyasla.|Changing the threshold controls when the car stops cautiously. After driving, open the crossing log and compare confidence to the threshold.',
    'city-3':'198 metrelik rota boyunca duruşlarda devam et; bitişte rapordaki 8 karardan hangisinin dikkat çektiğini incele.|Resume after stops across the 198 m route, then inspect one of the 8 recorded decisions in the trip report.',
    'city-4':'“Hava testi” sekmesinde dört koşulu aynı modelle sınadığında hangi satırda doğruluğun en çok düştüğüne bak.|In the “Weather test” tab, check which condition shows the lowest accuracy when tested with the same model.',
    'city-5':'Güven puanı yüksek olsa bile çok sıkı bir eşik doğru tahmini durdurabilir. Eşiği en üst düzeye yaklaştırıp kaydı incele.|Even a high-confidence correct reading can trigger a stop under a strict threshold. Raise the threshold near its peak and inspect the log.',
    'llm-0':'Hazır “2026!” ve “Hava” metinlerini ayrı ayrı “Metni incele” ile incelediğinde rakam ve ünlemin parça sayısını nasıl değiştirdiğine bak.|Inspect the “2026!” and “Weather” presets with “Inspect text” and compare how digits and punctuation change the token count.',
    'llm-1':'İki çekiliş de aynı başlangıçta olmalı; ilkinden sonra “Geri al”ı kullanıp sıcaklığın aday olasılıklarını nasıl değiştirdiğine bak.|Start both draws from the same prompt using “Undo” after the first, and watch how temperature shifts candidate probabilities.',
    'llm-2':'İddia ile belgeyi yan yana oku; belgede geçmeyen bilgi için “çelişki” değil “kanıt yetersiz” olup olmadığını kontrol et.|Read the claim beside its source; check whether missing details mean insufficient evidence rather than a contradiction.',
    'llm-3':'Arama benzer sözcükleri bulur; seçtiğin belgedeki cümle soruyu gerçekten yanıtlıyor mu yoksa bilgi eksik mi kontrol et.|Search matches keywords; verify whether the document actually answers the question or leaves evidence insufficient.',
    'llm-4':'Kısa ve uzun bağlam pencerelerinde önceki kaç sözcüğün kullanıldığına ve aday yüzdelerinin değişip değişmediğine bak.|Check how many earlier words each context window sees and whether candidate percentages change between A and B.',
    'llm-5':'Eklediğin iki cümlenin ortak başlangıcından sonra hazır metinlerde olmayan yeni bir sözcük adayı görünüyor mu kontrol et.|Check whether a brand-new candidate word appears after the shared start of your two added sentences.',
    'social-0':'“Geç” klibi hemen değiştirir; beğeni ve kaydı onaylamak için “Sonraki klip”e bas ve öneri sırasındaki değişimi izle.|Skip advances immediately; confirm likes and saves with “Next clip” and watch how upcoming suggestions shift.',
    'social-1':'A ve B aynı klibi görür; yalnızca izleme süreleri farklıyken ilgi puanlarının nasıl ayrıştığına bak.|A and B view the same clip; watch how interest scores diverge when only their watch times differ.',
    'social-2':'En az 6 tur sonunda iki akıştaki kart renklerini say: her farklı renk ayrı bir konuyu gösterir.|After at least 6 rounds, count the distinct card colours in each feed—each colour marks a different topic.',
    'social-3':'Kuralları sınadıktan sonra hangi hedefin eksik kaldığına bak: çeşitlilik eksikse konu sınırını daralt, ilgi düşükse ilgi ağırlığını artır.|After testing your rules, check which goal missed: tighten the topic cap for variety or raise interest weight for relevance.',
    'social-4':'İki sıralamanın ilk 8 kartında aynı klip kimliğinin farklı sıralarda bulunup bulunmadığını karşılaştır.|Compare clip IDs across both top-eight lists—the same clip can appear in different positions.',
    'social-5':'Bir karar varken ve yokken önerilerin nasıl değiştiğine bak; izleme süresinin kesin olarak neyi gösterip neyi göstermediğini düşün.|Compare recommendations with and without one past action, and think about what watch time proves vs. leaves uncertain.',
    'rl-0':'Karelerdeki okların yönüne ve öğrenme eğrisindeki ödül artışına bak; robot bayrağa ulaşmaya yetecek kadar tur eğitildi mi?|Watch the tile arrows and rising reward curve—has the agent trained enough episodes to reach the flag?',
    'rl-1':'İki ajan arasında en az 15 yüzde puan fark bırak; az keşfeden ile daha meraklı ajanın aynı haritada nasıl farklı yollar bulduğunu karşılaştır.|Keep the two rates at least 15 points apart and compare how a cautious vs. curious agent explores the same maze.',
    'rl-2':'Önce robotun neden bayrağa gitmek yerine yıldızın yanında oyalandığına bak; sonra gerçek bayrağı yıldız döngüsünden daha kârlı hâle getir.|First watch why the robot lingers near the star instead of heading to the flag, then adjust the star rule so reaching the flag pays better.',
    'rl-3':'En az 3 duvar ve 1 tuzak varken başlangıçtan bayrağa kesintisiz bir yol kalıp kalmadığını kontrol et.|With at least 3 walls and 1 hazard placed, check that an open path still connects Start to the flag.',
    'rl-4':'İki ajanın adım sayısıyla birlikte tuzağa düşme sayılarını yan yana karşılaştır.|Compare both agents’ step counts alongside how many hazards each hit.',
    'rl-5':'Seçtiğin karedeki 4 yön puanına bak; “Gelecek önemi” değişince uzaktaki bayrağın etkisi nasıl değişiyor?|Inspect the 4 direction scores on your selected tile and watch how changing the discount affects distant rewards.',
    'brain-0':'Sarı halkalı yanlış tahminlerin sayısına ve doğruluk yüzdesine bak; alıştırma adımlarından sonra ayırma çizgisinin nasıl kaydığını izle.|Watch the yellow-ringed mistakes and accuracy percentage as the separating line shifts after training steps.',
    'brain-1':'İki renk çapraz köşelerde. Düz bir sınırla hepsini ayırabilir misin?|The colours sit in opposite corners. Can a straight boundary separate them all?',
    'brain-2':'Her tahminden sonra hatanın ne kadar küçüldüğüne ve hangi bağlantıların en çok değiştiğine bak.|After each prediction, watch how much the error drops and which links change most.',
    'brain-3':'Önce büyük ağda çalışma ve test puanları arasındaki farka bak; sonra ağı sadeleştirerek veya yumuşatma açarak test puanını yükseltmeyi dene.|Compare training vs. test scores on the large network first, then simplify the network or add smoothing to improve unseen test accuracy.',
    'brain-4':'Farklı renkleri üst üste koymak yerine iki ayrı bölgeye yerleştir.|Give each colour its own area so the points do not overlap.',
    'brain-5':'İki ağın da aynı örneklerle çalıştığından emin ol. Hangi sınır desenin şeklini izliyor?|Use the same examples. Which boundary follows the shape of the pattern?',
    'galaxy-0':'“Yıldızları bağla” ve “Mıknatısları ortaya kaydır” adımlarını sırayla tekrarla; mıknatısların yer değiştirmesi durduğunda kümeler dengelenmiş olur.|Alternate “Assign stars” and “Move magnets” until the centers stop moving—that is when clusters converge.',
    'galaxy-1':'Denenen K değerleri arasında toplam uzaklığın önce keskin düşüp sonra neredeyse düzleştiği kırılma noktasına bak.|Look across your tested K values for the bend where total distance drops sharply and then flattens.',
    'galaxy-2':'Seçtiğin kelimenin en yakın 3 komşusuna ve ok deneyinde okun hangi anlam komşusuna ulaştığına bak.|Inspect your chosen word’s 3 closest neighbours and see which related word the arrow reaches.',
    'galaxy-3':'Yanlış alarm sayacı ile kaçan aykırı sayacını birlikte izle; yarıçapı değiştirdikçe ikisi zıt yönde hareket eder.|Watch false alarms and missed outliers together—adjusting the radius moves them in opposite directions.',
    'galaxy-4':'Yıldızlarını birkaç ayrı bölgede topla. “Galaksimi grupla” sonrası mıknatıs sayısına göre renkler nasıl ayrılıyor?|Place stars in separate areas and see how colours group after pressing “Cluster my galaxy”.',
    'galaxy-5':'İki tarafta da aynı yıldızlar ve aynı K sayısı var; yalnızca mıknatısların başlangıç yerleri değişince toplam uzaklık nasıl değişti?|Both sides have identical stars and K; compare how starting magnet positions changed the total distance.',
    'sound-0':'En az üç farklı enstrüman çal; kalın (pes) ve ince (tiz) seslerde hangi tarafın yükseldiğini karşılaştırıp alttaki gözlem sorusunu yanıtla.|Play at least three instruments, compare which side rises for low vs. high pitches, and answer the observation check.',
    'sound-1':'Üç komutun da öğretildiğini kontrol et; yeni test kayıtlarında gürültü düzeyi değiştikçe doğruluk ve güven nasıl etkileniyor bak.|Make sure all three commands are taught, then watch how background noise affects accuracy and confidence on unseen clips.',
    'sound-2':'Sol ve sağ kesimleri dış gürültü bantlarını azaltırken ortadaki melodi bantlarını koruyacak biçimde karşılaştır.|Balance low and high cuts to trim outer noise bands while preserving the middle melody bands.',
    'sound-3':'En az 2 farklı notayla toplam 6 notalık dizi oluşturunca öğrenilen geçiş tablosunda hangi notadan sonra hangisinin geldiğine bak.|Once you enter at least 6 notes across 2+ pitches, check the learned transitions table before composing.',
    'sound-4':'Her kayıtta ton canlılığı ve nefes boşluğu değerlerine birlikte bak: hangi ipuçları insan sesiyle yapay klonu ayırıyor?|Compare pitch life and breath gaps in each clip: which clues distinguish a human voice from an AI clone?',
    'sound-5':'Aynı 6 kaydın temiz ve gürültülü ortamdaki doğruluk ve güven farklarına bak; frekans çubukları nasıl değişti?|Compare accuracy, confidence, and frequency bars for the same 6 clips in quiet vs. noisy rooms.',
    'diff-0':'Gürültü 20’den 0’a inerken ara adımlarda şeklin nasıl netleştiğini izle, sonra alttaki gözlem sorusunu yanıtla.|Watch how the shape clarifies across intermediate steps from 20 to 0, then complete the observation check.',
    'diff-1':'İki uçtaki saf şekilleri (%0 ve %100) ayrı ayrı gördükten sonra orta bölgedeki melez karışımı karşılaştır.|Inspect both pure shapes at 0% and 100%, then compare the hybrid blend in the middle zone.',
    'diff-2':'Önce dengesiz bir CFG değerinde uyum ile doğallığın nasıl ayrıştığını gör, sonra kalite puanı en az %90 olana dek denge noktasını ara.|Observe how adherence and naturalness diverge at unbalanced CFG, then tune until quality reaches at least 90%.',
    'diff-3':'Farklı tohumlarda değişen koordinat imzasını izle; önceki bir tohuma döndüğünde imzanın birebir aynı kaldığını doğrula.|Watch the coordinate signature change across seeds, then revisit an earlier seed to confirm it repeats identically.',
    'diff-4':'Şeklini ve paletini seçtikten sonra kalite puanının en az %90 olacağı dengeli bir CFG ayarıyla üretim yap.|After picking your shape and palette, tune CFG so the quality balance reaches at least 90% before generating.',
    'diff-5':'4 adım ile 20 adımın netlik puanlarını ve kenar ayrıntılarını karşılaştır; fazla adım kalan gürültüyü nasıl etkiledi?|Compare clarity scores and outline detail between 4 steps and 20 steps to see how extra steps reduce noise.',
    'detective-0':'Her vakada güneşin yeri ve gölge yönlerine birlikte bak; ışık belirsizse kesin yargı için kanıt yeterli mi düşün.|Check sun position and both shadow directions in each case; if lighting is unclear, ask whether evidence is sufficient.',
    'detective-1':'Aynanın görünen bölümündeki yansıma ile gerçek nesneyi karşılaştır; görüş engelliyse kanıt yeterli mi kontrol et.|Compare visible reflections with real objects; if the view is blocked or frosted, check whether evidence suffices.',
    'detective-2':'Tarama kaydının ne bildirdiğini oku: doğrulanmış kamera kaydı, AI bildirimi ve eksik kayıt birbirinden farklı kanıtlardır.|Read what each scan reports: verified camera provenance, declared AI, and missing metadata are distinct evidence.',
    'detective-3':'Saatlik paylaşım hızı, kopyala-yapıştır oranı ve gece hareketlerini birlikte değerlendir; tek bir sayıya göre karar verme.|Weigh posts per hour, copy-paste rate, and overnight activity together rather than judging from one metric.',
    'detective-4':'Her vakada hem sahnedeki görsel ipuçlarına hem de yanındaki bağlam notuna birlikte bak.|Evaluate both the visual clues in the scene and the accompanying context note in each case.',
    'detective-5':'Görsel ipuçları tek başına yetmediğinde kaynak, bağlam ve varsa kayıt bilgisini nasıl birleştirirsin?|When visual clues alone are not enough, how can you combine source, context, and provenance records?',
    'fair-0':'Grup B payı çok düşükken oluşan kabul farkına bak; payı kademeli artırıp farkın 6 yüzde puanın altına indiği dengeyi keşfet.|Observe the gap when Group B is scarce, then raise representation gradually until the gap drops to 6 pp or less.',
    'fair-1':'Parlak ve loş ortamdaki doğruluk farkını izle; loş ışık örnekleri arttıkça iki kule arasındaki fark nasıl daralıyor?|Watch the accuracy gap between bright and dim lighting shrink as you add more dim-light examples.',
    'fair-2':'Hangi sütunu kapattığında kabul farkının keskin biçimde düştüğünü test et; başarı ölçütlerini açık tut.|Test which column sharply lowers the acceptance gap while keeping achievement metrics enabled.',
    'fair-3':'Her kartta şu soruyu sor: Bu bilgi öğrenme başarısını ölçmek için şart mı, yoksa öğrencinin kişisel kimliğini mi açığa çıkarıyor?|Ask for each card: is this strictly needed to measure learning, or does it expose personal identity?',
    'fair-4':'Önce hiç insan denetimi yokken oluşan hata riskine bak; sonra hatayı %10 veya altına çekerken iş yükünü aşırılıktan koruyan aralığı bul.|Check error risk at zero review first, then find the band that cuts auto-errors to ≤ 10% without overloading the teacher.',
    'fair-5':'Tek bir genel ortalama yerine her iki grubun kabul farklarını ve insan itiraz yolunu birlikte karşılaştır.|Compare subgroup acceptance gaps and human appeal safeguards rather than looking at a single global average.',
    'swarm-0':'Dronlar çarpışıyorsa Ayrılma’yı, yönleri dağınıksa Hizalanma’yı, sürü kopuyorsa Birlik’i ayarla; üç kural da onaylandığında uyumu kontrol et.|Adjust Separation for collisions, Alignment for scattered headings, and Cohesion for drifting drones until all three rules pass.',
    'swarm-1':'Sensör kapalıyken çarpışmaları gör; sensörü açtıktan sonra dronların fırtınadan erken dönebilmesi için kaçınma yarıçapını kademeli genişlet.|Observe hits with the sensor off; once enabled, widen the avoidance radius gradually until drones steer clear with 0 collisions.',
    'swarm-2':'Simülasyon başarısız olursa uyarıyı oku: çarpışma varsa güvenlik ayarlarını, hedefler bitmiyorsa görev paylaşımını değiştirip tekrar dene.|If a run fails, read the diagnosis: adjust sensing/margin for collisions or task sharing if beacons remain unreached.',
    'swarm-3':'A ve B modellerinde yalnızca bir ayarı değiştirip fazladan işlem ile kaçan kararların nasıl değiştiğini tabloda karşılaştır.|Change one setting between models A and B and compare how extra actions vs. missed cases shift in the table.',
    'swarm-4':'2, 8 ve 14 dronluk tarama sürelerini yan yana karşılaştır; eklenen her yeni dronun aynı hız kazancını verip vermediğine bak.|Compare scan times for 2, 8, and 14 drones side by side and notice whether each added drone yields the same speedup.',
    'swarm-5':'Fırtınada bir drone durduğunda tek araç ile 10’lu sürü arasında görevlerin nasıl etkilendiğini karşılaştır.|Compare what happens to unfinished rescue zones if one drone stops in a solo mission vs. a 10-drone swarm.'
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
