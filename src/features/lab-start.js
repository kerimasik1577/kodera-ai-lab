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
      "“+30 adım eğit”e bas.|Press “Train +30 steps”.",
      "İki rengi ayıran sınırı izle. Gerekirse “+10 adım”ı dene.|Watch the boundary between colours. Try “+10 steps” if needed.",
      "Doğruluk en az %90 olsun.|Reach at least 90% accuracy."
    ],
    [
      "Tahminini seç. Önce gizli katman olmadan eğit.|Make a prediction. Train without hidden layers first.",
      "Gizli katmanlı bir ağ seçip yeniden eğit.|Choose a network with a hidden layer and retrain.",
      "İki sonucu karşılaştır. Gizli katmanla en az %90 doğruluğa ulaş.|Compare the results. Reach at least 90% with a hidden layer."
    ],
    [
      "Bir top seç. “İleri geçiş”e bas.|Pick a ball and run a forward pass.",
      "“Geri yayılım”a bas. Hangi bağlantılar değişti?|Run backpropagation. Which connections changed?",
      "Aynı iki adımı tekrarla. Toplam 2 düzeltme yap.|Repeat both steps to make 2 corrections in total."
    ],
    [
      "Büyük ağı (8+8) seç. Eğit ve sınav yap.|Choose the large network (8+8). Train and test.",
      "Daha küçük bir ağ seçip yeniden sına. İki sınav puanını karşılaştır.|Test a smaller network and compare the test scores.",
      "İki ayarı dene. Test puanın en az %90 olsun.|Try two settings and reach at least 90% on the test."
    ],
    [
      "İki rengi de kullanarak en az 4 yeni top ekle.|Add at least 4 new balls using both colours.",
      "Bir ağ seç. “90 adım eğit”e bas.|Choose a network. Train for 90 steps.",
      "En az %85 doğruluğa ulaş. Gerekirse top ekleyip yeniden eğit.|Reach at least 85% accuracy. Add points and retrain if needed."
    ],
    [
      "Bir veri kümesi seç. “İki beyni 3B yarıştır”a bas.|Choose a dataset and race both networks.",
      "İki ağın renkleri nasıl ayırdığını ve doğruluklarını karşılaştır.|Compare how the networks separate colours and their accuracy.",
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
      "Mıknatıs sayısını seç. “K-Means çalıştır”a bas.|Choose the number of magnets. Run K-Means.",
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
      "Piyanoyu ve flütü de çal. Grafiği karşılaştır.|Play the piano and flute. Compare the graph.",
      "En az 3 farklı ses dene. “Görev tamam!” yazısını gör.|Try at least 3 sounds and look for “Mission done!”."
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
      "“Gürültüye dağıt” ile 20. adıma git.|Press “Scatter noise” to reach step 20.",
      "“Gürültüyü temizle”ye bas. Şekli izle.|Press “Denoise”. Watch the shape.",
      "Adım 0’a insin ve şekil yeniden görünsün.|Reach step 0 and see the shape again."
    ],
    [
      "İki şekil seç. Kaydırıcıyı bir uca götür.|Pick a shape pair. Move the slider to one end.",
      "Kaydırıcıyı %30 ile %70 arasına getir.|Move the slider between 30% and 70%.",
      "Uçtaki şekli ve ortadaki karışımı denemiş ol.|Check that both the end shape and the blend are marked."
    ],
    [
      "CFG, modelin komuta bağlılığını ayarlar. Önce 5 veya altını dene.|CFG controls how closely the model follows the prompt. Try 5 or less.",
      "Ayarı artır. Şeklin doğallığını ve komuta uyumunu izle.|Raise the setting. Watch naturalness and prompt match.",
      "İlk denemeden sonra kaliteyi en az %90’a çıkar.|After the first trial, reach at least 90% quality."
    ],
    [
      "Bir tohum numarası seç. Şeklin ayrıntılarına bak.|Pick a seed number and look closely at the shape.",
      "İki farklı numara daha dene. Diğer ayarlar aynı kalsın.|Try two more numbers. Keep other settings the same.",
      "3 farklı tohumdan sonra ilkine dön. Aynı sonuç geldi mi?|After 3 different seeds, return to the first. Did the result repeat?"
    ],
    [
      "Bir şekil ve renk paleti seç.|Pick a shape and colour palette.",
      "Komuta bağlılık ayarını (CFG) dengele. “3B Eserimi Üret!”e bas.|Balance the CFG setting and generate your artwork.",
      "İşlem bitince seçtiğin şekli kendi renklerinle gör.|Wait until the shape appears in your colours."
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
      "“Eğitimdeki Grup B Oranı”nı artır.|Increase “Group B Share in Data”.",
      "A ve B’nin kabul oranlarını karşılaştır. Fark nasıl değişiyor?|Compare acceptance rates for A and B. How does the gap change?",
      "B’nin payı %45–50, kabul farkı en fazla 6 yüzde puan olsun.|Reach 45–50% for group B and a gap of no more than 6 percentage points."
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
      "İnsan incelemesini düşük tut. Hata riskine bak.|Start with little human review. Check the risk of errors.",
      "İnceleme bölgesini genişlet. Öğretmenin iş yükünü izle.|Widen the review zone. Watch the teacher’s workload.",
      "İnsan inceleme bölgesini %20–35 aralığına getir.|Set the review zone between 20% and 35%."
    ],
    [
      "“İki politikayı 3B kıyasla”ya bas.|Compare both policies.",
      "Eski ve yeni sistemdeki kabul farklarını karşılaştır.|Compare the acceptance gaps in the two systems.",
      "Sonuçlara bakıp adalet sorusunu doğru yanıtla.|Use the results to answer the fairness question correctly."
    ]
  ],
  swarm: [
    [
      "“Ayrılma”yı %40–90 arasına getir. Çarpışma uyarısını izle.|Set separation to 40–90%. Watch the collision warning.",
      "“Hizalanma”yı en az %50 yap. “Birlik”i %40–92 arasında tut.|Set alignment to at least 50% and cohesion to 40–92%.",
      "Üç kural da işaretlensin. Sürü uyumu en az %85 olsun.|Meet all 3 rules and reach at least 85% harmony."
    ],
    [
      "Fırtına sensörünü aç.|Turn on the storm sensor.",
      "Kaçınma yarıçapını artır. Dronların rotasını izle.|Increase the avoidance radius. Watch the flight paths.",
      "Fırtına çarpışması sayısı 0 olsun.|Bring storm collisions down to 0."
    ],
    [
      "Sensörü aç. Kaçınma mesafesini ayarla.|Turn on the sensor and set the avoidance distance.",
      "Görev paylaşımını seç. “Kurtarma Uçuşunu Simüle Et”e bas.|Choose how to share tasks. Simulate the rescue flight.",
      "Çarpışmadan 4 hedefe de ulaş. Sayaç 4/4 olsun.|Reach all 4 targets with no collisions for 4/4."
    ],
    [
      "Sensör, model, ödül ve etik için birer seçenek belirle.|Choose a sensor, model, reward rule and ethics setting.",
      "“Sistemimi 3B Sına!”ya bas. Uyarı veren seçimleri değiştirip tekrar sına.|Test your system. Change choices flagged by warnings and retest.",
      "Risk uyarısı kalmasın. Sistem puanın en az 88/100 olsun.|Clear all risk warnings and score at least 88/100."
    ],
    [
      "2 dron seç. Ada tarama süresine bak.|Select 2 drones. Check the island scan time.",
      "8 ve 14 dronu da dene. Süreleri karşılaştır.|Try 8 and 14 drones too. Compare the times.",
      "Üç farklı sürü boyutunu da denemiş ol.|Check that all 3 sizes have been tried."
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
    'brain-1':'İki renk çapraz köşelerde. Düz bir sınırla hepsini ayırabilir misin?|The colours sit in opposite corners. Can a straight boundary separate them all?',
    'brain-2':'Her tahminden sonra hatanın ne kadar küçüldüğüne bak.|After each prediction, watch how much the error drops.',
    'brain-4':'Farklı renkleri üst üste koymak yerine iki ayrı bölgeye yerleştir.|Give each colour its own area so the points do not overlap.',
    'brain-5':'İki ağın da aynı örneklerle çalıştığından emin ol. Hangi sınır desenin şeklini izliyor?|Use the same examples. Which boundary follows the shape of the pattern?',
    'galaxy-4':'Yıldızlarını birkaç ayrı bölgede topla. Mıknatıs sayısını değiştirince renkler nasıl değişiyor?|Place stars in separate areas. How do the colours change with the number of magnets?',
    'llm-1':'İki çekiliş de aynı yerden başlamalı. İlkinden sonra “Geri al”ı kullan.|Start both draws at the same point. Use Undo after the first draw.',
    'social-0':'“Geç” klibi hemen değiştirir. Beğeni ve kaydı “Sonraki klip”le onayla.|Skip changes the clip immediately. Confirm likes and saves with Next clip.'
  };
  return hints[lab+'-'+m];
}

function KoderaStart({guide, mission=0, completed, title}) {
  const h = x.createElement;
  const [open, setOpen] = x.useState(!completed);
  const labels = ['İlk adım|First step', 'Sonra|Next', 'Hedef|Goal'];
  const steps = koderaStartGuides[guide]?.[mission];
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
