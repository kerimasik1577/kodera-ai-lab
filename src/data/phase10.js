// Phase 10 — Pedagogical mission framework for all 72 missions (12 labs x 6 missions).
// Preserves internal lab indices (ff[0..11]) and mission indices (0..5) so saved progress stays intact.
// Tuple shape per mission:
//   [stage, bloom, outcomeId, concept, hook, predictQ, predictOpts, predictNote, reflect]
// Every text field uses strict single-pipe "TR|EN" format.

const k10Stages = {
  explore:   'Keşfet|Explore',
  cause:     'Neden–Sonuç|Cause & Effect',
  diagnose:  'Hata Avı|Diagnose',
  design:    'Tasarla|Design',
  challenge: 'Sına & Aktar|Challenge',
  evaluate:  'Değerlendir|Evaluate'
};

const k10Blooms = {
  anla:        'Anla|Understand',
  uygula:      'Uygula|Apply',
  analiz:      'Analiz Et|Analyze',
  degerlendir: 'Değerlendir|Evaluate',
  yarat:       'Yarat|Create'
};

const k10Missions = {
  // W1 · Lab 0 · Model Atölyesi (Training / Supervised Classification)
  training: [
    [
      'explore', 'anla', 'L0-O1',
      'Eğitim ve test verisi|Training & test data',
      'Bir geri dönüşüm robotu eğitimde hiç görmediği yeni şişeleri nasıl ayırır?|How does a recycling robot sort new bottles it has never seen during training?',
      'Dört malzeme eşit öğretilirse robot hiç görmediği 3 yeni nesnede ne yapar?|If all four materials are taught equally, what will happen on 3 unseen objects?',
      [
        'Öğrendiği örüntülerle çoğunu doğru ayırır|It sorts most correctly using learned patterns',
        'Yeni nesneleri hiç görmediği için hep rastgele seçer|It always guesses randomly on unseen items',
        'İlk nesneyi bilirse diğerlerinde hiç hata yapmaz|Getting one right guarantees zero future errors'
      ],
      'Tahminin kaydedildi! Modeli eğitip test bandında 3 yeni nesneyle tahminini sına.|Prediction saved! Train the model and test 3 unseen objects on the belt to check.',
      'Bir modelin gerçek başarısı, eğitimde ezberledikleriyle değil hiç görmediği yeni örneklerle ölçülür.|A model’s real skill is measured on unseen test items, not on examples it already memorized.'
    ],
    [
      'diagnose', 'analiz', 'L0-O2',
      'Etiket kalitesi|Label quality',
      'Veri paketindeki bazı plastik ve cam etiketleri yanlış yazılırsa robot ne öğrenir?|What happens when a robot learns from a data pack with mislabeled bottles and jars?',
      'Hatalı etiketleri düzeltmeden eğitilen modelin doğruluğu, temiz veriye göre nasıl değişir?|How will accuracy on mislabeled data compare to the same settings on cleaned data?',
      [
        'Yanlış örnekler sınırı bozduğu için doğruluk düşer|Accuracy drops because bad labels distort patterns',
        'Model hangi etiketin yanlış olduğunu kendiliğinden anlar|The model automatically spots and ignores bad labels',
        'Ayarlar aynıysa iki modelin doğruluğu hep eşit çıkar|Same settings always yield identical accuracy'
      ],
      'Hipotezini aldık! Önce hatalı paketi eğit, sonra yalnızca etiketleri düzeltip iki sonucu kıyasla.|Hypothesis noted! Train the noisy pack first, then fix only the labels and compare both runs.',
      'Gözetimli öğrenmede çöp veri çöp model üretir; model yanlış etiketi gerçek sanıp öğrenir.|In supervised learning, wrong labels teach wrong patterns because the model trusts its labels.'
    ],
    [
      'cause', 'analiz', 'L0-O2',
      'Veri dengesizliği|Class imbalance',
      'Bir sınıftan çok fazla, diğerlerinden çok az örnek verirsek robot hangi nesnelerde zorlanır?|If one material dominates the training set, which items will trip up the robot?',
      'Dengesiz pakette eğitilen modelde genel doğruluk yüksek görünse bile ne gizlenebilir?|Even if overall accuracy looks high on an imbalanced pack, what might stay hidden?',
      [
        'Az örneği olan sınıflarda daha çok hata birikebilir|Errors can pile up on underrepresented classes',
        'Çok örneği olan sınıf hiç tanınamaz|The largest class becomes impossible to recognize',
        'Dengesizlik yalnızca eğitim süresini uzatır|Imbalance only slows down training time'
      ],
      'Güzel tahmin! Dengesiz ve dengeli iki modeli aynı ayarlarla eğitip Karşılaştır ekranında incele.|Great prediction! Train both packs with identical settings and inspect them side by side.',
      'Yüksek genel doğruluk tek başına yeterli değildir; az temsil edilen sınıfları ayrıca incelemek gerekir.|High overall accuracy can hide failures on rare classes unless you inspect each class separately.'
    ],
    [
      'design', 'uygula', 'L0-O3',
      'Etiketleme ve hata tablosu|Labelling & confusion matrix',
      'Kendi etiketlediğin örnekleri ekleyip robotun hangi malzemeleri karıştırdığını nasıl bulursun?|How can you spot exactly which two materials your custom-labeled model confuses?',
      'Hata tablosundaki (karışıklık matrisi) dolu bir hücre sana neyi gösterir?|What does a filled cell in the confusion matrix reveal?',
      [
        'Gerçek sınıf ile modelin tahminini yan yana gösterir|It compares the true class against the prediction',
        'Yalnızca en hızlı sınıflandırılan nesneleri sıralar|It lists only the fastest-sorted objects',
        'Eğitimde kaç tur çalıştığını gösterir|It shows how many training rounds ran'
      ],
      'Tahminin hazır! 4 malzemeyi doğru etiketle, eğit ve sonuçlardaki hata tablosunu aç.|Prediction ready! Label all 4 materials, train, and open a filled cell in the matrix.',
      'Hata tablosu, modelin genel puanının ötesinde hangi iki sınıfı birbiriyle karıştırdığını ortaya çıkarır.|A confusion matrix reveals which specific classes get mixed up beyond a single accuracy number.'
    ],
    [
      'challenge', 'analiz', 'L0-O3',
      'Özellik seçimi|Feature selection',
      'Aynı şişeyi yalnızca dış şekline (siluet) bakarak mı, yoksa renk/doku sensörüyle mi daha iyi tanırsın?|Can a robot tell plastic from glass better with only a silhouette or with color and texture sensors?',
      'Şekli benzeyen iki malzeme (ör. cam ve plastik şişe) için hangi girdi daha az karışıklık üretir?|For two similar shapes like glass and plastic bottles, which input should reduce mix-ups?',
      [
        'Renk ve doku ölçen sensör girdisi daha ayırt edicidir|Sensor input with color/texture separates them better',
        'Siluet her zaman tüm malzemeleri hatasız ayırır|Silhouette alone always separates every material',
        'Girdi türü değişse de modelin tahmini değişmez|Changing input features never affects predictions'
      ],
      'Hipotezin hazır! Diğer tüm ayarları sabit tutup yalnızca Siluet ve Sensör girdilerini kıyasla.|Hypothesis set! Keep everything else fixed and compare Silhouette vs. Sensor runs.',
      'Yapay zekânın başarısı yalnızca algoritmaya değil, nesneden hangi özellikleri ölçtüğümüze de bağlıdır.|AI accuracy depends heavily on which features are measured, not just on the algorithm.'
    ],
    [
      'evaluate', 'anla', 'L0-O4',
      'Ağırlık ve eğitim süreci|Weights & training loop',
      'Eğitim sürerken ağın içindeki sayısal ağırlıklar gerçekte ne işe yarar?|What are the numeric weights inside a model actually doing while training runs?',
      'Eğitimi ortada durdurup bir bağlantıyı incelediğinde ağırlık değeri neyi anlatır?|When you pause mid-training and inspect a connection, what does its weight tell you?',
      [
        'O özelliğin karar üzerindeki etkisini ve yönünü|How strongly and in which direction that input pulls',
        'Test bandındaki toplam nesne sayısını|How many objects sit on the test belt',
        'Modelin kaç saniyede açıldığını|How many seconds the model took to load'
      ],
      'Bakalım! Eğitimi duraklatıp bir bağlantının ağırlığını oku, ardından eğitimi tamamla.|Let’s check! Pause training to inspect a weight, then resume to completion.',
      'Ağırlıklar her eğitim turunda hatayı azaltacak biçimde güncellenir; model böyle öğrenir.|Weights adjust round by round to shrink errors—that is how the model learns.'
    ]
  ],

  // W4 · Lab 1 · Otonom Şehir (Computer Vision & Safety Thresholds)
  city: [
    [
      'explore', 'anla', 'L1-O1',
      'Algılama ve araç kararı|Perception & vehicle action',
      'Sürücüsüz bir araç yol kenarındaki trafik tabelasını okuyup durmaya nasıl karar verir?|How does a self-driving car read a roadside sign and decide whether to brake?',
      'Tabela modelini eğitip sürüşü başlattığında araç ilk kontrol noktasında kararını neye göre verir?|When you deploy the model and start driving, how does the car decide at the first checkpoint?',
      [
        'Kameradan gelen görüntüyü modelin tahminine çevirerek|By turning camera input into a model prediction',
        'Tabelaların haritadaki sırasını önceden okuyarak|By reading a fixed list of signs ahead of time',
        'Yalnızca aracın hızına bakarak|By checking only the car’s speed'
      ],
      'Tahminin kaydedildi! Modeli eğitip araca yükle ve ilk kontrol noktasındaki karar kaydını incele.|Prediction saved! Train and deploy the model, then watch its first checkpoint decision.',
      'Otonom sistemlerde kamera görüntüsünü tahmin etmek bir adımdır; o tahmine göre fren veya devam kararı ayrı bir adımdır.|In autonomous cars, classifying the camera image and choosing an action (brake/go) are distinct steps.'
    ],
    [
      'diagnose', 'analiz', 'L1-O2',
      'Ortam değişimi (Veri kayması)|Environment shift',
      'Yalnızca güneşli havalarda eğitilen bir araç yoğun sise girerse tabelaları aynı başarıyla okuyabilir mi?|If a car is trained only in sunny weather, can it still read signs reliably in thick fog?',
      'Güneşli veride eğitilen modele sisli örnekler ekleyip yeniden eğitince ne beklersin?|What should happen after adding fog examples and retraining the sunny-only model?',
      [
        'Sisli tabelaları tanıma başarısı belirgin biçimde artar|Recognition in fog should improve noticeably',
        'Güneşli örnekler her hava koşuluna zaten yeterlidir|Sunny samples are already enough for every weather',
        'Yeni hava örneği eklemek modeli tamamen durdurur|Adding fog samples stops the car from driving'
      ],
      'Sınayalım! Önce siste mevcut modeli dene, sonra sis örneklerini ekleyip yeniden sür.|Let’s test! Try fog with the current model first, then add fog samples and retest.',
      'Eğitim verisi ile gerçek kullanım ortamı farklılaştığında (veri kayması) modelin doğruluğu hızla düşebilir.|When deployment weather differs from training data (distribution shift), accuracy can drop sharply.'
    ],
    [
      'cause', 'analiz', 'L1-O3',
      'Karar eşiği|Confidence threshold',
      'Araç bir tabeladan tam emin değilse yoluna devam mı etmeli, yoksa temkinli davranıp durmalı mı?|When a car is unsure about a sign, should it keep going or stop cautiously?',
      'Güven eşiğini yükseltmek yaya geçidi gibi noktalarda araç davranışını nasıl etkiler?|How does raising the confidence threshold affect vehicle behavior near crossings?',
      [
        'Eşik altında kalan tahminlerde araç daha sık temkinli durur|More predictions fall below threshold, triggering cautious stops',
        'Eşik yükselince kamera görüntüsü daha netleşir|Raising the threshold makes the camera image sharper',
        'Eşik yalnızca yakıt tüketimini değiştirir|The threshold only changes energy use'
      ],
      'Tahminin hazır! Sürüşten önce eşiği değiştir, yaya tabelasına sür ve karar kaydını incele.|Prediction ready! Adjust the threshold before driving, pass the crossing, and check the log.',
      'Karar eşiği hız ile güvenlik arasındaki dengeyi yönetir: düşük eşik riskli hataları kaçırabilir, yüksek eşik gereksiz duruşları artırır.|Thresholds balance speed against safety: low thresholds risk misses, high thresholds cause extra stops.'
    ],
    [
      'evaluate', 'degerlendir', 'L1-O3',
      'Rota karar denetimi|Route audit',
      'Tek bir tabelada doğru tahmin yapan araç 198 metrelik tüm şehir rotasında aynı güvenliği koruyabilir mi?|If a car reads one sign correctly, does that guarantee safe decisions across an entire 198m route?',
      'Tüm rota bittiğinde rapordaki 8 kararı incelemek tek bir tahmine bakmaktan neden daha değerlidir?|Why is reviewing all 8 route decisions in the final report more informative than checking one sign?',
      [
        'Farklı tabela ve duruş kurallarındaki hataları topluca gösterir|It reveals mistakes across varied signs and stop rules',
        'Tek bir doğru tahmin tüm rotayı zaten kanıtlar|One correct reading already proves full-route safety',
        'Rapor yalnızca en hızlı geçilen tabelayı saklar|The report only keeps the fastest sign'
      ],
      'Bakalım! 198 metrelik sürüşü tamamlayıp rapordaki 8 karardan birini aç ve kanıtı incele.|Let’s see! Finish the 198m drive and inspect one of the 8 recorded decisions in the report.',
      'Güvenlik sistemleri tek bir başarılı örnekle değil, tüm senaryo kayıtları denetlenerek değerlendirilir.|Safety-critical AI must be audited across full trip logs, never judged by a single lucky example.'
    ],
    [
      'challenge', 'analiz', 'L1-O2',
      'Çoklu koşul kıyaslama|Cross-condition testing',
      'Aynı model güneşli, yağmurlu, gece ve sisli yollarda aynı doğruluğu mu verir?|Does the same model achieve the same accuracy in sun, rain, night, and fog?',
      'Dört hava koşulunu aynı anda test ettiğinde en düşük doğruluk genellikle hangi koşulda çıkar?|When testing all four conditions at once, where is accuracy usually lowest?',
      [
        'Eğitim verisinde en az temsil edilen veya görüşü en zor koşulda|In the condition least seen in training or hardest to see',
        'Dört hava koşulunda da her zaman birebir aynı çıkar|It is always identical across all four weather types',
        'Güneşli havada her zaman en düşük çıkar|Sunny weather always scores the lowest'
      ],
      'Test edelim! Dört havayı birden sına ve tablodaki en zayıf halkayı kanıtla belirle.|Let’s test! Run the four-weather benchmark and identify the weakest condition from data.',
      'Aynı yapay zekâ modeli farklı ortamlarda bambaşka başarılar verebilir; zayıf koşulları bulmadan sistem güvenli sayılmaz.|One model can perform very differently across environments; finding weak conditions is essential.'
    ],
    [
      'diagnose', 'degerlendir', 'L1-O4',
      'Güven puanı vs doğruluk|Confidence vs accuracy',
      'Bir model tabelayı doğru bilse bile güven puanı eşiğin altında kalırsa ne olur?|What happens when a model guesses the right sign, yet its confidence score is below the threshold?',
      'Güven eşiğini en üst sınıra çıkardığında ne gözlemlemeyi beklersin?|What do you expect to observe when you push the confidence threshold to its strictest setting?',
      [
        'Doğru tahminler bile eşik altında kalıp güvenlik duruşu tetikleyebilir|Even correct predictions can fall below threshold and trigger a stop',
        'Model artık her tabelayı %100 doğru tahmin eder|The model instantly becomes 100% accurate on every sign',
        'Araç hiç durmadan tüm yolu bitirir|The car finishes the road without ever stopping'
      ],
      'İnceleyelim! Güven eşiğini çok sıkı tutup bir tabelaya sür ve karar kaydındaki kamera görüntüsüne bak.|Let’s check! Raise the threshold to its strictest level, drive to a sign, and inspect the log.',
      'Modelin güven puanı ile tahminin gerçek doğruluğu iki ayrı bilgidir; yüksek güven kesin doğruluk, düşük güven kesin hata demek değildir.|Confidence and correctness are separate: high confidence does not guarantee truth, nor does low confidence mean wrong.'
    ]
  ],

  // W7 · Lab 2 · Dil Modelinin İçinde (Tokenization, Sampling, RAG & Grounding)
  llm: [
    [
      'explore', 'anla', 'L2-O1',
      'Token (metin parçası)|Tokenization',
      'Dil modelleri bir cümleyi bizim gibi anlamlı kelimeler olarak mı, yoksa küçük parçalara bölerek mi okur?|Do language models read sentences as whole meanings like humans, or split them into pieces?',
      'Bir metne “2026!” gibi sayı ve noktalama işareti eklediğinde token sayısı nasıl değişir?|When you inspect text containing digits and punctuation like “2026!”, how are they tokenized?',
      [
        'Sayılar ve noktalama işaretleri de ayrı parçalara bölünebilir|Digits and punctuation can become separate tokens',
        'Model sayıları ve işaretleri tamamen silip atar|The model deletes numbers and punctuation',
        'Her cümle uzunluğundan bağımsız tek token olur|Every sentence is always one single token'
      ],
      'Gözlemleyelim! İki örneği de incele ve rakam ile işaretin nasıl parçalandığına bak.|Let’s observe! Inspect both texts and see how digits and symbols split into tokens.',
      'Dil modelleri metni önce sayılarla temsil edilen token parçalarına böler; noktalama ve sayılar da bu parçalara dahildir.|Language models turn text—including numbers and punctuation—into numeric tokens before predicting.'
    ],
    [
      'cause', 'analiz', 'L2-O2',
      'Sıcaklık ve olasılık|Temperature & probability',
      'Aynı soruyu bir yapay zekâya iki kez sorduğunda neden bazen farklı cümleler kurar?|Why can an AI give two different wordings when asked the exact same prompt twice?',
      'Aynı başlangıç sözüyle sıcaklığı artırdığında aday sözcük dağılımında ne değişir?|When you raise temperature from the exact same prompt, what happens to candidate probabilities?',
      [
        'Daha az olası sözcüklerin seçilme şansı artar, çeşitlilik büyür|Less likely words gain a higher chance, increasing variety',
        'Model her seferinde kesinlikle aynı sözcüğü seçer|The model always picks the exact same word',
        'Sıcaklık artınca cümlelerin doğruluğu garanti olur|Higher temperature guarantees factual truth'
      ],
      'Karşılaştıralım! Aynı başlangıçla iki farklı sıcaklık dene ve çekiliş dağılımını kıyasla.|Let’s compare! Sample twice from the same start at two temperatures and inspect the spread.',
      'Sıcaklık, olasılık dağılımının keskinliğini ayarlar: düşük sıcaklık en baskın adayı, yüksek sıcaklık daha sürpriz devamları öne çıkarır.|Temperature reshapes probabilities: lower values favor top picks; higher values invite rarer continuations.'
    ],
    [
      'diagnose', 'degerlendir', 'L2-O2',
      'Halüsinasyon ve kanıt|Hallucination & evidence',
      'Bir yapay zekâ çok akıcı bir cümle kurduğunda o bilgi mutlaka doğru mudur?|If an AI writes a smooth, confident sentence, does that mean the claim is actually true?',
      'Kaynak belgede bir iddiadan hiç söz edilmiyorsa en doğru karar hangisidir?|If a source document never mentions a detail in a claim, what is the right verdict?',
      [
        'Kanıt yetersiz: belgede geçmemesi çelişki ya da onay değildir|Insufficient evidence: silence neither proves nor disproves it',
        'Kesin yanlış: belgede yoksa iddia uydurmadır|Definitely false: anything missing must be a lie',
        'Kesin doğru: çelişki yoksa kabul edilmelidir|Definitely true: no contradiction means it is true'
      ],
      'Dedektif gibi bakalım! 3 iddiayı kaynak belgelerle yan yana koyup kanıta göre karar ver.|Let’s check like an investigator! Compare 3 claims side by side against the source documents.',
      'Yüksek olasılıklı ve akıcı cümleler yine de uydurma olabilir; kanıtı destekleyen, çelişen ve yetersiz diye üçe ayırmak gerekir.|Fluent, high-probability text can still be wrong; always separate supported, contradicted, and unverified claims.'
    ],
    [
      'design', 'uygula', 'L2-O3',
      'RAG (Kaynaklı yanıt)|RAG & source grounding',
      'Dil modeline güvenilir belgeler bağlarsak (RAG) bütün hatalar sihirli biçimde yok olur mu?|If we attach reference documents to a language model (RAG), do all mistakes disappear automatically?',
      'Bir araştırma sorusunda anahtar sözcükle çıkan her belge o sorunun yanıtını kanıtlar mı?|Does every document returned by a keyword search actually prove the answer to the question?',
      [
        'Hayır; belgeyi okuyup soruyu gerçekten yanıtladığını doğrulamak gerekir|No; you must read the passage to verify it answers the question',
        'Evet; aynı kelime geçiyorsa belge kesin kanıttır|Yes; matching a keyword always proves the answer',
        'Arama sonuçları yalnızca doğru soruları listeler|Search never returns documents for unanswerable questions'
      ],
      'Sınayalım! Soruları ara, belgeleri aç ve kanıtlı 2 soruyla kanıtı yetersiz 1 soruyu doğru ayır.|Let’s test! Search, read the documents, match 2 supported answers, and flag 1 unverified question.',
      'RAG araması benzer kelimeleri getirir, fakat kanıtı doğrulama sorumluluğu yine insandadır; kaynak yoksa model uydurmamalıdır.|RAG finds matching terms, but verifying whether the text truly supports the answer remains essential.'
    ],
    [
      'challenge', 'analiz', 'L2-O3',
      'Bağlam penceresi|Context window',
      'Sadece son kelimeye bakarak mı, yoksa önceki birkaç kelimeyi birlikte okuyarak mı daha isabetli tahmin yapılır?|Is it easier to predict the next word from just the last word, or from several earlier words?',
      'Aynı cümlede kısa bağlam penceresi (A) ile uzun bağlam penceresini (B) karşılaştırdığında ne değişir?|Comparing a short context window (A) and a longer window (B) on the same text, what changes?',
      [
        'Uzun pencere daha fazla ipucu gördüğü için aday olasılıkları değişir|A longer window uses earlier clues, shifting candidate probabilities',
        'Pencere uzunluğu ne olursa olsun olasılıklar hiç değişmez|Probabilities stay identical regardless of window length',
        'Kısa pencere her zaman daha kesin anlam çıkarır|Shorter windows always capture more meaning'
      ],
      'Görelim! Aynı metinde kısa ve uzun pencereyi yarıştırıp aday yüzdelerindeki farkı incele.|Let’s see! Compare short and long context windows on the same prompt and inspect the shift.',
      'Bağlam penceresi modelin geriye dönük kaç sözcüğü dikkate alabildiğini belirler; bağlam kısaldıkça anlam daralır.|Context length limits how much prior text guides the next-word prediction.'
    ],
    [
      'challenge', 'yarat', 'L2-O4',
      'Derlem etkisi|Corpus influence',
      'Küçük bir dil modeline kendi yazdığın cümleleri eklersen önerdiği sözcükler nasıl değişir?|How do a small language model’s suggestions change when you add your own sentences to its corpus?',
      'Derleme aynı başlangıçla biten iki yeni cümle eklersen sonraki sözcük aramasında ne olur?|When you add two new sentences sharing a prefix, what happens when searching after that prefix?',
      [
        'Eklediğin yeni devam sözcükleri aday listesinde görünür|Your newly added continuation words appear as candidates',
        'Model yalnızca eski hazır metinleri kullanmaya devam eder|The model ignores custom text and keeps old candidates only',
        'Yeni cümle eklemek tüm eski veriyi otomatik siler|Adding text automatically erases the existing corpus'
      ],
      'Deneyelim! Ortak başlangıçlı en az 2 cümle ekle, derlemi güncelle ve yeni adayını bul.|Let’s try! Add at least 2 sentences sharing a start, update the corpus, and find your new candidate.',
      'Dil modelleri dış dünyayı değil, eğitim derlemindeki metin örüntülerini yansıtır; derlem değişince adaylar da değişir.|Language models mirror patterns in their training corpus; changing the corpus changes what they predict.'
    ]
  ],

  // W9 · Lab 3 · Sosyal Medya Algoritması (Recommendation, Bubbles & Digital Traces)
  social: [
    [
      'explore', 'anla', 'L3-O1',
      'Etkileşim sinyalleri|Interaction signals',
      'Bir videoyu beğenip diğerini hemen geçtiğinde akışın sıradaki önerileri neden anında değişir?|Why does your feed shift right after you like one clip and skip another?',
      'Üç klipte farklı tepkiler (Beğen, Kaydet, Geç) verdiğinde öneri puanları nasıl etkilenir?|How do three distinct actions (Like, Save, Skip) affect the next clip scores?',
      [
        'Beğenilen ve kaydedilen konular öne çıkar, geçilenler geriler|Liked and saved topics rise while skipped ones drop',
        'Yalnızca videoların uzunluğu sırayı değiştirir|Only video duration affects the order',
        'Tepkilerin ertesi güne kadar akışı hiç etkilemez|Reactions have no effect on the upcoming feed'
      ],
      'Deneyelim! İlk 3 klipte Beğen, Kaydet ve Geç tepkilerini verip akışın nasıl değiştiğini izle.|Let’s test! Try Like, Save, and Skip across three clips and watch the queue respond.',
      'Öneri sistemleri her tıklamayı, beğeniyi ve geçme davranışını bir puan sinyaline çevirerek sırayı günceller.|Recommender systems convert likes, saves, and skips into numeric signals that reorder your feed.'
    ],
    [
      'cause', 'analiz', 'L3-O1',
      'İzleme süresi sinyali|Watch-time signal',
      'Beğeni tuşuna hiç basmasan bile bir videoyu sonuna kadar izlemek algoritmaya ne mesaj verir?|Even if you never tap Like, what signal does watching a clip to the end send to an algorithm?',
      'Aynı klibi A izleyicisi kısa, B izleyicisi çok daha uzun izlerse bu model kime daha yüksek ilgi puanı verir?|If viewer A watches briefly and viewer B watches much longer, who gets a higher interest score?',
      [
        'Daha yüksek oranda izleyen izleyici daha yüksek puan alır|The viewer who watched a larger share scores higher',
        'Beğeni yoksa ikisi de her zaman 0 puan alır|Without a Like, both always score zero',
        'Kısa izleyen izleyici her zaman daha yüksek puan alır|Watching less always earns a higher interest score'
      ],
      'Tahminin hazır! İki farklı izleme süresi seç, tahminini işaretle ve deneyi çalıştır.|Prediction ready! Set two different watch times, mark your prediction, and run the test.',
      'İzleme süresi güçlü bir örtük sinyaldir; fakat uzun izlemek her zaman videoyu sevdiğin anlamına gelmeyebilir.|Watch time is a strong implicit signal, though watching longer does not always prove you enjoyed a clip.'
    ],
    [
      'diagnose', 'analiz', 'L3-O2',
      'Filtre balonu|Filter bubble',
      'Hep aynı konudaki videoları izlersen birkaç tur sonra keşfet akışında başka konulara yer kalır mı?|If you keep watching one topic, will other topics still show up in your feed after several rounds?',
      '6 tur boyunca yalnızca ilgi puanına göre sıralanan akışta konu çeşitliliğine ne olur?|After 6 rounds ranked purely by interest score, what tends to happen to topic variety?',
      [
        'Aynı konu tekrarlandıkça farklı konu sayısı azalır (filtre balonu)|Repeated similar clips shrink topic variety (filter bubble)',
        'Her turda tüm konular her zaman eşit sayıda kalır|Every topic always stays equally represented',
        'Algoritma sevilen konuyu tamamen gizler|The algorithm hides the watched topic completely'
      ],
      'Gözlemleyelim! En az 6 tur oynat, iki akıştaki farklı konu renklerini say ve kanıtla karşılaştır.|Let’s observe! Play at least 6 rounds, count distinct topic colors in both feeds, and compare.',
      'Tek yönlü geri besleme döngüleri akışı daraltıp filtre balonu oluşturabilir; çeşitlilik kuralı bu döngüyü dengeleyebilir.|One-sided feedback loops narrow feeds into filter bubbles; diversity rules help counter that effect.'
    ],
    [
      'design', 'yarat', 'L3-O3',
      'İlgi–çeşitlilik dengesi|Relevance–diversity trade-off',
      'Bir öneri algoritmasını hem kullanıcının ilgisini koruyacak hem de tek konuya hapsetmeyecek biçimde nasıl tasarlarsın?|How would you design ranking rules that stay relevant without trapping viewers in one topic?',
      'Konu başına kart sınırını aşırı sıkı veya aşırı gevşek yaparsan iki profil testinde ne olur?|What happens across both test profiles if your per-topic card cap is too loose or too tight?',
      [
        'Çok gevşek sınır çeşitliliği düşürür; denge iki ölçütü birlikte sağlar|Too loose hurts variety; balancing weights and caps meets both goals',
        'Sadece çeşitliliği %100 yapmak her profilde 4/4 verir|Maxing diversity alone automatically passes all 4/4 checks',
        'Ağırlıklar değişse de profil sonuçları değişmez|Changing weights never alters the profile results'
      ],
      'Tasarlayalım! Kuralları sına, eksik kalan hedefe göre ağırlık veya konu sınırını uyarlayıp 4/4’e ulaş.|Let’s design! Test your rules, see which goal misses, and tune weights/limits to reach 4/4.',
      'Gerçek öneri sistemleri birer tasarım tercihidir: yalnızca tıklama değil, çeşitlilik ve denge hedefleri de kurala yazılabilir.|Ranking algorithms reflect design choices—rules can balance relevance with healthy topic diversity.'
    ],
    [
      'challenge', 'analiz', 'L3-O2',
      'A/B sıralama testi|A/B ranking test',
      'Aynı video havuzunda yalnızca sıralama kuralını değiştirirsen ilk 8 öneri ne kadar değişir?|If you change only the ranking rule on the exact same video pool, how much does the top-8 list change?',
      'İki farklı sıralamanın ilk 8 kartında benzer konu dağılımı olsa bile seçilen klipler kesinlikle aynı mıdır?|Even if two top-8 lists have similar topics, must they contain the exact same clips?',
      [
        'Hayır; farklı kurallar aynı klipleri farklı sıraya koyabilir veya değiştirebilir|No; different rules reorder clips or swap which ones enter top 8',
        'Evet; aynı profilde iki sıralama hep birebir aynı 8 klibi gösterir|Yes; two rankings always pick the exact same 8 clips',
        'A/B testinde iki liste hiçbir ortak klip içeremez|Two lists in an A/B test can never share any clip'
      ],
      'Sayalım! İki sıralamadaki ortak klipleri belirle, tahminini seç ve yeşil eşleşmelerle doğrula.|Let’s count! Compare both top-8 lists, pick the overlap count, and verify with the green matches.',
      'A/B testi aynı kullanıcı üzerinde iki kuralı yan yana ölçerek hangi sıralamanın neyi değiştirdiğini somutlaştırır.|A/B testing compares two rules side by side on the same profile so you can measure exact shifts.'
    ],
    [
      'evaluate', 'degerlendir', 'L3-O4',
      'Dijital iz ve niyet|Digital traces vs intent',
      'Bir öğrencinin videoyu iki kez izlemesi onun o videoyu kesinlikle sevdiğini mi, yoksa şaşırdığını mı gösterir?|If someone watches a video twice, does that prove they loved it—or could they just be confused?',
      'Örnek geçmişte bir kaydın izleme süresine bakarak kesin olarak neyi bilebilirsin?|Looking only at watch time in a digital history log, what can you know for certain?',
      [
        'Klibin ne kadar süre açık kaldığını; izleyicinin gerçek duygusunu değil|How long the clip played—not the viewer’s true motive or feeling',
        'İzleyicinin videoyu beğenip arkadaşlarına önerdiğini|That the viewer loved it and shared it with friends',
        'İzleyicinin o konuyu ömür boyu seveceğini|That the viewer will enjoy that topic forever'
      ],
      'İnceleyelim! Geçmişten bir kararı seç, çıkarıldığında önerilerin nasıl değiştiğine bak ve soruyu yanıtla.|Let’s check! Pick a past action, compare the feed with and without it, then answer the question.',
      'Dijital izler yalnızca ölçülen davranışı kaydeder; algoritmalar bu izlerden niyet tahmin eder ama insanın aklını okuyamaz.|Digital traces record actions, not thoughts; algorithms infer guesses about intent with real uncertainty.'
    ]
  ],

  // W6 · Lab 4 · Oyun Zekâsı Arenası (Reinforcement Learning & Reward Design)
  rl: [
    [
      'explore', 'anla', 'L4-O1',
      'Pekiştirmeli öğrenme döngüsü|RL trial-and-error loop',
      'Hiç hazır yol haritası verilmeden bir oyun robotu labirentteki bayrağı tek başına nasıl bulur?|How does a game robot learn to reach the flag in a maze when nobody gives it a map?',
      'Robotu hiç eğitmeden değil, 40+ tur deneme-yanılma yaptırdıktan sonra oynatırsan ne olur?|What happens when you replay the robot’s path after 40+ trial-and-error episodes?',
      [
        'Ödül getiren hamleleri güçlendirip bayrağa giden yolu bulur|It reinforces rewarding moves and finds a route to the flag',
        'Her turda tamamen rastgele yürümeye devam eder|It keeps walking randomly forever',
        'İlk denemede bile tek bir hata yapmadan bayrağa gider|It walks straight to the flag on episode 1 without trial'
      ],
      'Deneyelim! Robotu turlarca eğit, ardından “Öğrenilen yolu oynat” ile keşfettiği rotayı izle.|Let’s try! Train the agent across episodes, then play the learned path to watch its route.',
      'Pekiştirmeli öğrenmede ajan kural ezberlemez; her durumdaki eylemin getirdiği ödül ve cezalardan kendi stratejisini kurar.|In RL, an agent builds its policy from rewards and penalties earned through repeated interaction.'
    ],
    [
      'cause', 'analiz', 'L4-O2',
      'Keşif ve sömürü (ε)|Exploration vs exploitation',
      'Bir oyun ajanı hep ilk bulduğu uzun yoldan giderse kestirme yolu hiç keşfedebilir mi?|If an agent only repeats the first working path it finds, will it ever discover a shortcut?',
      'Çok düşük keşif oranlı (az deneyen) bir ajanla daha meraklı bir ajanı karşılaştırdığında ne beklenir?|Comparing a very low-exploration agent against a more exploratory one, what do you expect?',
      [
        'Az keşfeden ilk bildiği yola saplanabilir; daha çok keşfeden yeni yollar bulabilir|Low exploration can get stuck on early paths; more exploration tries new routes',
        'Keşif oranı %0 olsa bile ajan tüm kestirmeleri hemen bulur|Even at 0% exploration, the agent finds every shortcut',
        'Keşif oranı sonucu hiç değiştirmez|Exploration rate has no effect on learned routes'
      ],
      'Harika! İki ajan arasında en az 15 yüzde puan fark bırak, tahminini seç ve yarışı başlat.|Awesome! Set the two rates at least 15 points apart, pick your prediction, and run the test.',
      'Keşif yeni fırsatları arar, sömürü bilinen en iyi hamleyi kullanır; başarılı öğrenme ikisi arasında denge kurar.|Exploration discovers better paths while exploitation uses known value; strong agents balance both.'
    ],
    [
      'diagnose', 'analiz', 'L4-O3',
      'Ödül hilesi (Reward hacking)|Reward hacking',
      'Robot çok yüksek puan topladığı hâlde neden bir türlü bitiş bayrağına gitmiyor olabilir?|Why might a robot rack up a huge score yet never actually reach the finish flag?',
      'Bir bonus yıldız her ziyaret edildiğinde tekrar puan veriyorsa robot ne yapmaya başlar?|If a bonus star pays out every single time the robot steps on it, what will the robot learn?',
      [
        'Bayrağa gitmek yerine yıldızın etrafında dönüp puan biriktirir|It loops around the star farming points instead of reaching the flag',
        'Yıldızı tamamen görmezden gelip doğrudan bayrağa koşar|It ignores the star completely and sprints to the flag',
        'Tuzaklara basarak daha çok puan kazanır|It steps into hazards to earn points'
      ],
      'İnceleyelim! Önce mevcut kuralla eğitip tuzağı gözlemle, sonra yıldız kuralını düzeltip yeniden sına.|Let’s observe! Train with the current rule to see the loop, then fix the star rule and retest.',
      'Toplam ödül puanı ile gerçek hedef başarısı aynı şey değildir; kusurlu ödül kuralı ajanı istenmeyen kestirmelere iter.|Total score is not true task success—flawed reward rules cause agents to exploit unintended shortcuts.'
    ],
    [
      'design', 'yarat', 'L4-O4',
      'Ortam ve politika tasarımı|Environment & policy design',
      'Labirente kendi duvarlarını ve tuzaklarını eklediğinde ajan yeni haritaya uyum sağlayabilir mi?|When you design a maze with your own walls and hazards, can the agent adapt and still solve it?',
      'Başlangıçtan bayrağa en az bir geçit bırakarak engel eklediğinde eğitimde ne değişir?|When you add walls and hazards while keeping a valid route open, how does learning respond?',
      [
        'Ajan engelleri aşan yeni bir rota öğrenir; geçit kapanırsa çözülemez|The agent learns a new path around obstacles, provided a route exists',
        'Ajan duvarların içinden geçip eski yolunu kullanır|The agent walks through walls along its old route',
        'Engel eklemek ajanın hedefe ulaşmasını kolaylaştırır|More traps always make learning faster'
      ],
      'Tasarlayalım! En az 3 duvar ve 1 tuzak ekle, açık bir yol bırak ve 80 tur eğitip test et.|Let’s build! Place at least 3 walls and 1 hazard with an open path, then train and test.',
      'Öğrenilen politika ortama bağlıdır; harita değiştiğinde ajan yeni engellere göre yeniden deneyim kazanmalıdır.|A learned policy fits its environment; when obstacles change, the agent must adapt via new trials.'
    ],
    [
      'evaluate', 'degerlendir', 'L4-O2',
      'Risk ve hız ödünleşimi|Risk vs speed trade-off',
      'Tuzak cezasını ağırlaştırmak ajanı daha hızlı mı yapar, yoksa daha temkinli uzun yola mı yöneltir?|Does a heavier hazard penalty make an agent faster, or push it toward a safer detour?',
      'Hafif cezalı ve ağır cezalı iki robot 100 tur yarıştığında hangi farkı görmeyi beklersin?|In a 100-episode race between low-penalty and high-penalty agents, what difference is likely?',
      [
        'Ağır cezalı ajan tuzaklardan daha çok kaçınır, gerekirse daha uzun yol seçer|The high-penalty agent avoids traps more, even via longer paths',
        'Ağır cezalı ajan tuzaklara daha sık girer|Higher trap penalties make the agent visit traps more',
        'Ceza miktarı ajanın seçtiği yolu hiç etkilemez|Penalty size never changes route choice'
      ],
      'Yarıştıralım! İki robotun adım ve tuzak sayılarını karşılaştırıp sonuca göre soruyu yanıtla.|Let’s race! Compare step counts and trap hits for both agents, then answer from the evidence.',
      'Ödül ve ceza ağırlıkları ajanın risk toleransını şekillendirir; güvenlik gereken görevlerde ceza dengesi kritiktir.|Reward and penalty weights shape risk preference; tuning them is crucial for safe behavior.'
    ],
    [
      'challenge', 'analiz', 'L4-O4',
      'Q-Tablosu ve gelecek önemi (γ)|Q-Table & discount factor',
      'Bir ajan sadece bir sonraki adımdaki ödüle mi bakmalı, yoksa birkaç adım ilerideki büyük hedefi de hesaba katmalı mı?|Should an agent care only about the very next step, or also value a bigger goal several steps away?',
      'Gelecek önemi (γ) kaydırıcısını düşürdüğünde uzak bayrağın karelerdeki Q puanları nasıl değişir?|When you lower the discount factor (γ), what happens to Q-values far from the flag?',
      [
        'Uzak hedeflerin değeri hızla küçülür, ajan kısa vadeli davranır|Distant rewards shrink rapidly, making the agent short-sighted',
        'Tüm karelerdeki Q puanları sonsuza kadar büyür|Q-values grow larger on every square',
        'Sadece duvarların puanı değişir|Only wall values change'
      ],
      'Keşfedelim! Bir kare seç, γ kaydırıcısını değiştirip dört yönün Q puanlarını karşılaştır.|Let’s explore! Pick a square, adjust γ, compare all four direction values, and answer.',
      'Q-Tablosu her durumdaki eylemlerin beklenen toplam getirisini tutar; γ ajanın ne kadar ileri görüşlü olacağını belirler.|Q-values estimate long-term return per action; the discount factor γ controls how far ahead the agent plans.'
    ]
  ],

  // W3 · Lab 5 · Yapay Beyin Stüdyosu (Neural Networks, Hidden Layers, Backprop & Overfitting)
  brain: [
    [
      'explore', 'anla', 'L5-O1',
      'Tek nöron ve karar sınırı|Single neuron & boundary',
      'Tek bir yapay nöron iki farklı renkteki veri noktalarını nasıl bir çizgiyle ayırır?|How does a single artificial neuron draw a line to separate two groups of colored points?',
      'Doğrusal olarak ayrılabilen noktalarda ağırlıkları eğitince karar sınırına ne olur?|When training a single neuron on linearly separable points, what happens to the decision boundary?',
      [
        'Sınır dönüp kayarak iki rengi temiz biçimde ayırır|The boundary shifts and rotates to separate the two colors',
        'Sınır kıvrılıp çember şekline bürünür|A single neuron bends the line into a circle',
        'Eğitim adımları sınırı hiç hareket ettirmez|Training steps leave the boundary frozen'
      ],
      'Deneyelim! Eğitimi başlat, sınırın hareketini izle ve en az %90 doğruluğa ulaş.|Let’s try! Train the neuron, watch the boundary shift, and reach at least 90% accuracy.',
      'Tek bir nöron ağırlıkları ve eşiği güncelleyerek düz bir karar sınırı çizer; düz ayrılan verilerde bu yeterlidir.|One neuron adjusts weights and bias to place a straight boundary—enough when classes are linearly separable.'
    ],
    [
      'cause', 'analiz', 'L5-O2',
      'Gizli katman (XOR)|Hidden layers & non-linearity',
      'İki renk çapraz köşelere yerleştiğinde tek bir düz çizgi neden yetmez?|Why does a single straight line fail when two colors sit in opposite corners (XOR)?',
      'Gizli katmansız tek nöron ile gizli katmanlı ağı XOR deseninde karşılaştırırsan ne beklersin?|Comparing 0 hidden layers vs. a hidden layer on the XOR pattern, what should happen?',
      [
        'Tek nöron takılır; gizli katmanlı ağ sınırı büküp yüksek doğruluğa ulaşır|Single neuron stalls; a hidden layer bends the boundary to succeed',
        'Tek nöron 100 adım daha eğitilirse XOR’u rahatça çözer|Training a single neuron longer easily solves XOR',
        'Gizli katman doğruluğu her zaman düşürür|Adding a hidden layer always lowers accuracy'
      ],
      'Sınayalım! Önce gizli katmansız eğit, sonra gizli katman ekleyip iki sonucu karşılaştır.|Let’s test! Train without hidden layers first, then switch to a hidden layer and compare.',
      'Gizli katmanlar birden fazla basit sınırı birleştirerek kıvrımlı ve karmaşık desenleri çözmeyi sağlar.|Hidden layers combine simple boundaries so a network can learn curved and non-linear patterns.'
    ],
    [
      'cause', 'anla', 'L5-O3',
      'Geri yayılım|Backpropagation',
      'Yapay beyin bir tahminde hata yaptığında hangi bağlantıyı ne kadar düzelteceğini nasıl hesaplar?|When a neural network makes an error, how does it figure out which weights to adjust?',
      'Bir örnekte ileri geçişten sonra “Geri yayılım”a bastığında hata değerine ne olur?|After running a forward pass on one point and then backpropagation, what happens to its error?',
      [
        'Hataya katkı veren ağırlıklar güncellenir ve o örnekteki hata azalır|Weights driving the error update, lowering that sample’s error',
        'Ağırlıklar rastgele sıfırlanır ve hata hep aynı kalır|Weights reset randomly and the error never drops',
        'Yalnızca veri noktasının rengi değişir|Only the data point’s color changes'
      ],
      'Adım adım izle! Bir nokta seç, ileri geçiş ve geri yayılımı iki kez uygulayıp değişimi gör.|Watch step by step! Pick a point and run forward pass + backpropagation twice.',
      'Geri yayılım, çıkış hatasını katmanlardan geriye taşıyarak her ağırlığın hatadaki payını hesaplar ve düzeltir.|Backpropagation traces output error backward through layers so each weight updates in proportion to its blame.'
    ],
    [
      'diagnose', 'degerlendir', 'L5-O4',
      'Aşırı öğrenme (Overfitting)|Overfitting & generalization',
      'Çalışma sorularında çok yüksek puan alan bir ağ, sınavda neden beklenmedik biçimde düşebilir?|Why can a network score very high on training data yet stumble on an unseen test set?',
      'Gürültülü veride çok büyük bir ağı (8+8) düzenlileştirme olmadan eğitirsen eğitim ve test puanları nasıl olur?|If you train a huge (8+8) network on noisy data with no regularization, what happens to train vs. test scores?',
      [
        'Eğitim puanı test puanından yüksek kalır çünkü ağ gürültüyü ezberler|Train exceeds test because the huge network memorizes noise',
        'Daha büyük ağ her zaman hem eğitimde hem testte en iyisidir|A bigger network always wins on both training and test sets',
        'Test puanı her zaman eğitim puanından yüksek çıkar|Test accuracy always beats training accuracy'
      ],
      'Kanıtlayalım! Önce Dev beyni sına, sonra daha sade bir ağ veya yumuşatma ile iki sınav puanını karşılaştır.|Let’s check! Test the huge network first, then simplify or smooth it and compare both test scores.',
      'Daha büyük ağ her zaman daha iyi değildir; gürültüyü ezberleyen model yeni veride başarısız olur (aşırı öğrenme).|Bigger networks aren’t always better—memorizing noise hurts unseen performance (overfitting).'
    ],
    [
      'challenge', 'yarat', 'L5-O2',
      'Özel veri tasarımı|Custom dataset design',
      'Kendi noktalarını yerleştirdiğinde veri düzeninin zorluğu seçmen gereken ağı nasıl etkiler?|When you place your own colored points, how does their layout affect which network architecture succeeds?',
      'İki rengi iç içe veya çapraz yerleştirirsen hangi ağ daha kolay %85+ doğruluğa ulaşır?|If you place two colors in a criss-cross or nested layout, which network reaches 85%+ more easily?',
      [
        'Gizli katmanlı ağ karmaşık düzenlere daha iyi uyum sağlar|A network with hidden layers adapts better to complex layouts',
        'Noktalar nasıl konursa konsun tek nöron hep %100 alır|A single neuron always hits 100% regardless of layout',
        'Ağ seçimi kendi verinde hiç fark yaratmaz|Architecture choice makes no difference on custom data'
      ],
      'Oluşturalım! İki renkten en az 4 yeni nokta ekle, bir ağ seç ve 90 adım eğitip sonucu gör.|Let’s create! Add at least 4 points across both colors, pick a network, and train for 90 steps.',
      'Verinin geometrisi model seçimini belirler: basit ayrımlar sade ağla, kıvrımlı desenler gizli katmanla çözülür.|Data geometry guides architecture choice: simple splits need simple models; curved regions need hidden layers.'
    ],
    [
      'evaluate', 'degerlendir', 'L5-O4',
      'Mimari karşılaştırması|Architecture duel',
      'Aynı zor veri kümesinde (halka veya sarmal) tek katmanlı ve çok katmanlı ağları yan yana yarıştırırsak ne olur?|What happens when you race a shallow and a deeper network side by side on a ring or spiral dataset?',
      'İki ağı aynı veride yarıştırdığında karar sınırlarında nasıl bir fark gözlemlemeyi beklersin?|When racing both networks on the same dataset, what difference do you expect in their boundaries?',
      [
        'Gizli katmanlı ağ sınırı desenin kıvrımlarına göre şekillendirir|The hidden-layer network bends its boundary to follow the pattern',
        'İki ağ aynı veride her zaman aynı düz sınırı çizer|Both networks always draw the exact same straight line',
        'Sade ağ sarmal veride her zaman daha yüksek doğruluk alır|The shallow network always scores higher on spirals'
      ],
      'Yarışı başlat! İki ağın sınır şeklini ve doğruluğunu karşılaştırıp alttaki soruyu yanıtla.|Start the race! Compare both decision boundaries and accuracies, then answer below.',
      'Aynı veri üzerinde kontrollü karşılaştırma, model kapasitesinin sınır şeklini ve doğruluğu nasıl değiştirdiğini gösterir.|Side-by-side races on identical data show directly how model depth shapes decision boundaries.'
    ]
  ],

  // W2 · Lab 6 · Anlam Galaksisi (Unsupervised Clustering, K-Means, Embeddings & Anomalies)
  galaxy: [
    [
      'explore', 'anla', 'L6-O1',
      'Gözetimsiz kümeleme (K-Means)|Unsupervised clustering',
      'Hiç etiket veya öğretmen olmadan yapay zekâ dağınık yıldızları nasıl doğal gruplara ayırır?|How can AI group scattered stars into families with no teacher and no labels at all?',
      '“Yıldızları bağla” ve “Mıknatısları ortaya kaydır” adımlarını tekrarladıkça mıknatıslara ne olur?|As you alternate assigning stars and moving magnets to the center, what happens to the magnets?',
      [
        'Her mıknatıs bir yıldız grubunun ortasına yerleşip sonunda durur|Each magnet settles at the center of a star group and stops',
        'Mıknatıslar sürekli rastgele yer değiştirip hiç durmaz|Magnets keep jumping randomly forever',
        'Tüm yıldızlar tek bir mıknatısta toplanır|All stars collapse into a single magnet'
      ],
      'İzleyelim! İki adımı sırayla tekrarla ve mıknatısların nasıl dengelendiğini gör.|Let’s watch! Repeat both steps in turn and observe how the magnets settle.',
      'Gözetimsiz öğrenmede etiket yoktur; K-Means yakınlık ölçüsünü kullanarak doğal kümeleri adım adım keşfeder.|Unsupervised learning works without labels—K-Means iteratively discovers clusters by proximity.'
    ],
    [
      'cause', 'analiz', 'L6-O2',
      'Dirsek yöntemi ve K seçimi|Elbow method & choosing K',
      'Küme sayısını (K) önceden bilmediğimiz bir veri setinde makul grup sayısını nasıl seçeriz?|When nobody tells you how many groups exist in a dataset, how do you pick a sensible K?',
      'K değerini artırdıkça toplam uzaklık grafiği nasıl bir şekil çizer?|As you try larger values of K, how does the total-distance (inertia) curve behave?',
      [
        'Önce hızla düşer, sonra ek kümelerin sağladığı kazanç belirgin biçimde yavaşlar|It drops sharply at first, then flattens as extra clusters add little gain',
        'K büyüdükçe toplam uzaklık sürekli yükselir|Total distance rises higher as K increases',
        'Her gerçek veri setinde yalnızca tek bir mutlak doğru K vardır|Every real dataset has only one absolute true K'
      ],
      'Keşfedelim! En az 3 farklı K dene, dirsek grafiğinin kırıldığı noktayı veriyle yorumla.|Let’s explore! Try at least 3 K values and read where the curve bends and flattens.',
      'Dirsek grafiği ek kümelerin kazancının küçüldüğü noktayı gösterir; gerçek verilerde K seçimi amaca göre yorumlanır.|The elbow curve reveals diminishing returns; in real datasets, choosing K also depends on your goal.'
    ],
    [
      'explore', 'anla', 'L6-O3',
      'Anlam uzayı (Gömme / Embedding)|Word embeddings',
      'Bilgisayarlar kelimelerin sözlük anlamını bilmediği hâlde hangi kelimelerin yakın olduğunu nasıl hesaplar?|Without understanding definitions like humans, how do computers measure which words are related?',
      'Öğretici anlam haritasında bir kelimenin yakınındaki noktalar ve ok yönleri neyi temsil eder?|In an educational meaning map, what do nearby points and directional arrows represent?',
      [
        'Yakın noktalar benzer bağlamları, oklar ise kavramlar arası ilişkileri|Nearby points show related contexts; arrows capture relationships',
        'Yakın noktalar yalnızca aynı harfle başlayan kelimelerdir|Nearby points are only words starting with the same letter',
        'Konumlar tamamen alfabetik sıraya göre dizilir|Positions are purely alphabetical'
      ],
      'Gezelim! Bir kelime seçip komşularını oku, sonra bir vektör oku deneyi çalıştır.|Let’s explore! Pick a word to inspect its neighbors, then run a vector arrow experiment.',
      'Gerçek modeller kelime konumlarını milyonlarca metindeki kullanım sıklığından öğrenir; bu sahne o fikri öğretici olarak canlandırır.|Real models learn word coordinates from huge text corpora; this map illustrates that geometry.'
    ],
    [
      'design', 'uygula', 'L6-O4',
      'Aykırı değer (Anomali) eşiği|Anomaly detection threshold',
      'Bir sensör ağında normalden sapan arızalı ölçümleri yanlış alarm üretmeden nasıl yakalarsın?|How can a sensor monitor catch true anomalies without drowning you in false alarms?',
      'Radar yarıçapını çok dar veya çok geniş tutarsan hangi iki zıt hata ortaya çıkar?|What two opposite mistakes occur if the radar radius is too small versus too large?',
      [
        'Çok dar olursa normal yıldızlar yanlış alarm verir; çok geniş olursa aykırılar kaçar|Too tight causes false alarms; too wide lets real outliers slip past',
        'Yarıçap küçüldükçe hem yanlış alarm hem kaçan aykırı her zaman 0 olur|A smaller radius always makes both errors zero',
        'Yarıçap değişse de yakalanan yıldız sayısı aynı kalır|Changing radius never changes which stars are flagged'
      ],
      'Dengeleyelim! Kaydırıcıyı adım adım ayarla, yanlış alarm ve kaçan aykırı sayaçlarını birlikte izle.|Let’s balance it! Adjust the threshold and watch false alarms and missed outliers together.',
      'Aykırı değer tespitinde eşik ayarı bir hassasiyet dengesidir: yanlış alarmlar ile kaçırılan olaylar birlikte izlenmelidir.|Anomaly thresholds always trade off false alarms against missed outliers.'
    ],
    [
      'challenge', 'yarat', 'L6-O2',
      'Kendi veri dağılımın|Custom cluster design',
      'Yıldızları tek bir yığın yerine birkaç ayrı adaya yerleştirdiğinde kümeleme nasıl tepki verir?|How does clustering respond when you place stars in separate islands instead of one lump?',
      'Kendi eklediğin 6+ yıldız üzerinde K sayısını değiştirirsen gruplar nasıl yeniden oluşur?|When you change K on your own 6+ stars, how do the groups reorganize?',
      [
        'Mıknatıslar noktaların yoğunlaştığı bölgelere göre sınırları yeniden böler|Magnets re-partition the stars around the densest regions',
        'K-Means yalnızca hazır yıldızları gruplayabilir|K-Means only works on built-in stars',
        'Eklediğin yıldızların konumu kümeleri hiç etkilemez|Star placement never affects the clusters'
      ],
      'Deneyelim! En az 6 yeni yıldız ekle, K değerini seç ve K-Means’i çalıştır.|Let’s try! Add at least 6 stars, pick K, and run K-Means to see the clusters form.',
      'Kümeleme verinin kendisindeki yakınlık yapısını okur; aynı algoritma farklı nokta düzenlerinde farklı gruplar önerir.|Clustering reflects the structure in your data; different point layouts yield different groupings.'
    ],
    [
      'evaluate', 'degerlendir', 'L6-O4',
      'Başlangıç merkez duyarlılığı|Initialization sensitivity',
      'Aynı yıldızlara K-Means uygularken mıknatısların başlangıç yerleri sonucu değiştirebilir mi?|When running K-Means on the exact same stars, can the magnets’ starting spots change the outcome?',
      'Tüm mıknatısları tek bir köşeden başlatmakla dengeli dağıtarak başlatmak arasında ne fark beklersin?|What difference do you expect between starting all magnets in one corner vs. spreading them out?',
      [
        'Aynı köşeden başlamak kötü yerel çözüme takılıp daha büyük uzaklık bırakabilir|Starting bunched up can trap clusters in a worse solution with higher distance',
        'Başlangıç yeri ne olursa olsun K-Means her zaman aynı sonucu verir|K-Means always produces the exact same clusters regardless of start',
        'Köşeden başlamak her zaman daha düşük uzaklık verir|Bunched starts always yield lower total distance'
      ],
      'Yarıştıralım! İki yöntemi aynı yıldızlarda çalıştır, toplam uzaklıkları karşılaştır ve soruyu yanıtla.|Let’s race! Run both methods on the same stars, compare total distances, and answer.',
      'K-Means başlangıç merkezlerine duyarlıdır; akıllı başlatma (ör. K-Means++) daha güvenilir kümeler bulmaya yardım eder.|K-Means is sensitive to starting centers; smarter initialization (like K-Means++) improves reliability.'
    ]
  ],

  // W5 · Lab 7 · Ses Dalgası & Müzik AI (Spectrograms, Audio Classification, Filters & Markov)
  sound: [
    [
      'explore', 'anla', 'L7-O1',
      'Frekans spektrumu (Spektrogram)|Frequency spectrum',
      'Yapay zekâ kulağımızın duyduğu kalın ve ince sesleri sayılara nasıl dönüştürür?|How does AI turn low bass and high treble sounds into numbers it can analyze?',
      'Bas davul gibi kalın bir ses ile flüt veya kuş gibi ince bir sesi çaldığında frekans çubukları nasıl değişir?|When you play a deep bass drum versus a high flute or bird, how do the spectrum bars shift?',
      [
        'Kalın sesler sol çubukları, ince sesler sağ çubukları daha çok yükseltir|Low pitches lift left bars while high pitches lift right bars',
        'Tüm enstrümanlar grafiğin tam ortasındaki aynı çubuğu yükseltir|Every instrument lifts the exact same middle bar',
        'İnce sesler yalnızca en soldaki çubuğu yükseltir|High-pitched sounds only lift the leftmost bar'
      ],
      'Dinleyip izleyelim! En az 3 farklı ses çal, çubukların kayışını karşılaştır ve gözlemini doğrula.|Let’s listen and watch! Play at least 3 sounds, compare the bars, and confirm your observation.',
      'Ses tanıma modelleri sesi ham gürültü olarak değil, farklı frekans bantlarındaki enerji desenleri olarak okur.|Audio AI reads sound as energy patterns across frequency bands rather than raw human hearing.'
    ],
    [
      'design', 'uygula', 'L7-O2',
      'Görülmemiş ses testi|Unseen audio evaluation',
      'Bir sesli asistanın “Başla”, “Dur” ve “Zıpla” komutlarını gerçekten öğrendiğini nasıl anlarsın?|How can you tell whether a voice assistant truly learned “Start”, “Stop”, and “Jump”?',
      '3 komutu da öğretip eğitimde hiç duymadığı 6 yeni kayıtta sınadığında gürültü yüksekse ne olur?|After teaching all 3 commands, what happens on 6 unseen recordings if room noise is high?',
      [
        'Gürültü frekans izini bozduğu için test doğruluğu ve güven puanı düşer|Noise masks frequency patterns, dropping both accuracy and confidence',
        'Model tek komutu öğrense bile 6 kaydın tamamını doğru bilir|Teaching one command is enough to ace all 6 unseen clips',
        'Gürültü artsa bile güven puanı hep %100 kalır|Confidence always stays 100% regardless of noise'
      ],
      'Sınayalım! 3 komutu öğret, 6 yeni test kaydını çalıştır ve gürültünün doğruluğa etkisini incele.|Let’s test! Teach all 3 commands, run the 6 unseen test clips, and observe noise impact.',
      'Ses modellerini aynı eğitim kaydıyla değil, yeni ve farklı konuşmalarla sınamak gerekir; güven puanı ile test doğruluğu ayrıdır.|Voice models must be tested on unseen utterances; single-clip confidence and overall test accuracy differ.'
    ],
    [
      'design', 'uygula', 'L7-O3',
      'Bant geçiren gürültü filtresi|Band-pass noise filter',
      'Gürültü engelleyici kulaklıklar arka plan uğultusunu azaltırken müziği nasıl korur?|How do noise-cancelling filters reduce rumble and hiss while keeping the melody intact?',
      'Kesim perdelerini aşırı daraltıp orta bantları da kesersen ses netliğine ne olur?|What happens to clarity if you narrow the filter so tightly that it cuts into the middle melody?',
      [
        'Gürültüyle birlikte istenen melodi de kaybolduğu için netlik düşer|Clarity drops because useful melody frequencies get cut too',
        'Ne kadar çok bandı kesersen ses o kadar netleşir|Cutting more bands always improves clarity',
        'Kesim ayarları ses kalitesini hiç etkilemez|Filter cutoffs do not change sound quality'
      ],
      'Ayarlayalım! Sol ve sağ kesimi adım adım kaydırarak uğultu ve cızırtıyı temizle, melodiyi koru.|Let’s tune! Trim low rumble and high hiss while protecting the middle melody bands.',
      'Filtreleme bir denge işidir: istenmeyen gürültü bantlarını keserken asıl sinyalin yaşadığı frekansları korumak gerekir.|Filtering requires balance—blocking noise bands while preserving the frequencies carrying the signal.'
    ],
    [
      'challenge', 'yarat', 'L7-O4',
      'Markov nota geçişleri|Markov note transitions',
      'Basit bir müzik yapay zekâsı duygu hissetmeden senin çaldığına benzeyen yeni bir melodi nasıl üretir?|How can a simple music AI compose a tune similar to yours without feeling emotions?',
      'Kendi nota dizini girip “AI Bestelesin!”e bastığında yeni melodi nasıl seçilir?|When you enter a sequence of notes and let the AI compose, how does it pick the next note?',
      [
        'Senin dizinde hangi notadan sonra hangisinin sık geldiğini olasılıkla hesaplar|It uses transition probabilities from which notes followed which in your input',
        'İnternetten ünlü bir şarkıyı kopyalar|It copies a famous song from the internet',
        'Ruh hâlini tahmin edip duygusal karar verir|It senses your mood and composes emotionally'
      ],
      'Deneyelim! En az 6 nota gir, geçiş olasılıklarını incele ve AI bestesini kendi dizinle karşılaştır.|Let’s try! Enter at least 6 notes, check the transition table, and compare the generated tune.',
      'Markov zinciri müzikte duygu değil istatistiksel geçiş olasılıklarını kullanır; tıpkı basit bir dil modeli gibi.|A Markov composer uses statistical transition probabilities, not feelings—much like a tiny language model.'
    ],
    [
      'diagnose', 'analiz', 'L7-O1',
      'Ses klonlama ve doğrulama|Voice-clone detection',
      'Telefonda tanıdığın birinin sesi acele bir istekte bulunursa tek başına sese güvenmek doğru mu?|If a familiar voice on a call makes an urgent request, is the sound of the voice proof enough?',
      'Bir ses kaydını incelerken yapay ses klonu şüphesi uyandıran en önemli ipuçları nelerdir?|When auditing an audio sample, what clues can raise suspicion of an AI voice clone?',
      [
        'Doğal olmayan nefes araları, düzensiz spektrum izi ve aceleci istek bağlamı|Unnatural pauses, unusual spectral patterns, and urgent pressure context',
        'Kaydın yüksek sesle konuşulmuş olması tek başına kanıttır|Loud volume alone proves a recording is fake',
        'İnsan kulağı yapay ses klonunu her zaman %100 ayırt eder|Human ears always spot AI voice clones with 100% certainty'
      ],
      'İnceleyelim! 3 kaydın ses izini, nefes aralarını ve mesaj bağlamını birlikte değerlendir.|Let’s inspect! Review all 3 samples’ patterns, pauses, and message context to classify them.',
      'Ses klonlama araçları çok gerçekçi olabilir; şüpheli bir durumda kişiyi bildiğin başka bir kanaldan doğrulamak en güvenli adımdır.|Voice clones can sound convincing; verifying identity through an independent trusted channel is essential.'
    ],
    [
      'evaluate', 'degerlendir', 'L7-O4',
      'Ortam gürültüsü kıyaslaması|Quiet vs noisy duel',
      'Aynı komut modeli sessiz odada mükemmel çalışırken kalabalık sınıfta neden zorlanır?|Why can the exact same voice model excel in a quiet room yet struggle in a noisy classroom?',
      'Aynı komutları sessiz ve gürültülü iki ortamda karşılaştırdığında ne görmeyi beklersin?|Comparing the same commands in quiet vs. noisy rooms, what difference should appear?',
      [
        'Gürültü spektrum tepelerini örttüğü için tanıma başarısı ve güveni düşer|Noise masks spectrum peaks, lowering recognition accuracy and confidence',
        'Gürültü arttıkça modelin güven puanı yükselir|More noise makes the model more confident',
        'İki ortamda da sonuçlar birebir aynı kalır|Results stay identical in both environments'
      ],
      'Karşılaştıralım! İki ortamı yan yana çalıştır, sonuçları incele ve alttaki soruyu yanıtla.|Let’s compare! Run both environments side by side, read the scores, and answer below.',
      'Gerçek dünyada test edilmeyen ses sistemleri laboratuvar dışındaki gürültüde başarısız olabilir.|Audio models trained or tested only in silence often fail in real-world noisy rooms.'
    ]
  ],

  // W8 · Lab 8 · Hayalden Görsele (Diffusion, Latent Space, CFG, Seeds & Steps)
  diff: [
    [
      'explore', 'anla', 'L8-O1',
      'Gürültüden üretim (Difüzyon)|Denoising diffusion',
      'Görsel üreten yapay zekâlar hazır bir fotoğrafı arşivden mi bulur, yoksa gürültüyü adım adım mı şekillendirir?|Do image-generating AIs pull a saved photo from a vault, or refine random noise step by step?',
      'Adım 20’deki dağınık gürültü bulutundan Adım 0’a inerken ne gözlemlemeyi beklersin?|As you move from random noise at Step 20 down to Step 0, what do you expect to see?',
      [
        'Gürültü her adımda biraz daha temizlenip hedef yapı kademeli netleşir|Noise shrinks step by step until the structure gradually clarifies',
        'Adım 1’e kadar hiçbir şey değişmez, son anda hazır resim yapıştırılır|Nothing changes until Step 0 pastes a saved picture',
        'Adım sayısı azaldıkça şekil daha da bulanıklaşır|Lower noise steps make the image fuzzier'
      ],
      'İzleyelim! Gürültüyü 20’den 0’a temizle, ara adımları incele ve gözlem kontrolünü tamamla.|Let’s watch! Denoise from 20 to 0, watch intermediate steps, and complete the observation check.',
      'Bu öğretici simülasyon difüzyonun adım adım temizleme fikrini gösterir; gerçek modeller hazır fotoğraf çekmez, öğrenilmiş örüntülerle yeni görsel üretir.|This simulation models step-by-step denoising; real diffusion models generate new pixels from learned patterns, not stored photos.'
    ],
    [
      'cause', 'anla', 'L8-O2',
      'Kavram uzayı (Latent Space)|Latent space interpolation',
      'Yapay zekâ “kedi” ile “robot” gibi iki ayrı kavramın arasında melez bir tasarım nasıl üretebilir?|How can an AI blend two separate concepts like “cat” and “robot” into an in-between design?',
      'İki kavram arasındaki kaydırıcıyı %0, %50 ve %100 konumlarında karşılaştırdığında ne görürsün?|When you compare 0%, 50%, and 100% between two shapes, what happens at the midpoint?',
      [
        'Ortada iki şeklin özelliklerini harmanlayan yeni bir ara biçim oluşur|A new hybrid form emerges blending traits of both shapes',
        'Ortada ekran tamamen boşalır|The stage turns blank in the middle',
        'Kaydırıcı %50’ye kadar ilk şekli hiç değiştirmez|The first shape stays unchanged until 50%'
      ],
      'Keşfedelim! İki uç şekli (%0 ve %100) ve ortadaki karışımı (%30–70) birlikte incele.|Let’s explore! Inspect both endpoints (0% and 100%) as well as the middle blend (30–70%).',
      'Kavram uzayında her biçim sayısal bir konumdur; iki konum arasındaki yol yeni melez tasarımlar üretir.|In latent space, concepts live at numeric coordinates—moving between them generates intermediate hybrids.'
    ],
    [
      'design', 'analiz', 'L8-O3',
      'Komuta bağlılık (CFG)|Classifier-Free Guidance (CFG)',
      'Yapay zekâya “komutuma harfiyen uy!” demek her zaman daha güzel ve doğal bir görsel mi verir?|Does forcing an AI to follow your prompt as strictly as possible always make a better image?',
      'CFG ayarını çok düşük veya çok yüksek tutmak görsel kaliteyi nasıl etkiler?|How do very low versus very high CFG values affect visual quality?',
      [
        'Çok düşükte komuttan sapar, çok yüksekte bozulur; orta denge en yüksek kaliteyi verir|Too low drifts from the prompt, too high distorts it; balanced values score best',
        'CFG büyüdükçe görsel kalite her zaman %100’e yaklaşır|Higher CFG always pushes quality closer to 100%',
        'CFG yalnızca şeklin boyutunu büyütür|CFG only scales the image size'
      ],
      'Sınayalım! Önce düşük bir ayarı gözlemle, ardından kaliteyi ≥ %90 yapan dengeli noktayı bul.|Let’s test! Try a low value first, then find the balanced setting that reaches 90%+ quality.',
      'CFG, komuta uyum ile görsel doğallık arasındaki dengeyi yönetir; aşırı yüksek ayar şekli yapay biçimde bozabilir.|CFG balances prompt adherence against naturalness; pushing it too high creates harsh artifacts.'
    ],
    [
      'cause', 'uygula', 'L8-O4',
      'Tohum numarası (Seed)|Deterministic seed',
      'Aynı komutu yazdığında her seferinde farklı sonuç çıkıyorsa beğendiğin bir tasarımı nasıl birebir tekrar üretirsin?|If the same prompt produces new results each time, how can you reproduce an exact result?',
      '3 farklı tohum numarası denedikten sonra tüm ayarlar sabitken ilk tohuma dönersen ne olur?|After trying 3 seeds and returning to the first with identical settings, what will happen?',
      [
        'Aynı başlangıç gürültüsü kurulduğu için birebir aynı sonuç yeniden oluşur|The exact same starting noise reproduces the identical result',
        'Aynı tohum numarası her seferinde bambaşka bir şekil verir|The same seed yields a completely different shape each time',
        'Tohum yalnızca renk paletini değiştirir|A seed only changes the color palette'
      ],
      'Doğrulayalım! 3 farklı tohum dene, koordinat imzalarını not et ve ilk tohuma dönüp kontrol et.|Let’s verify! Try 3 seeds, check the coordinate signature, and return to the first seed.',
      'Tohum (Seed) rastgele başlangıcı sabitleyerek bilimsel ve yaratıcı deneylerin tekrarlanabilir olmasını sağlar.|A seed locks in the random starting noise so experiments and designs can be reproduced.'
    ],
    [
      'challenge', 'yarat', 'L8-O2',
      'Parametre kombinasyonu|Creative parameter control',
      'Kendi 3B eserini üretirken şekil, renk paleti ve CFG ayarları sonucu ayrı ayrı nasıl yönlendirir?|When generating your own 3D artwork, how do shape, style palette, and CFG each shape the output?',
      'İstediğin şekli ve paleti seçtikten sonra CFG dengesiz kalırsa üretilen eserde ne olur?|After choosing your shape and palette, what happens if CFG is left out of balance?',
      [
        'Şekil ya silikleşir ya da aşırı bozulur; dengeli CFG temiz sonuç verir|The artwork turns faint or distorted unless CFG is balanced',
        'Stil paleti değişince şeklin geometrisi de rastgele değişir|Changing palette randomly changes the shape itself',
        'CFG ayarı özel stüdyoda sonucu etkilemez|CFG has no effect in the custom studio'
      ],
      'Üretelim! Şekil ve renk paletini seç, CFG’yi dengele ve 3B eserini oluştur.|Let’s create! Pick a shape and palette, balance CFG, and generate your custom 3D artwork.',
      'Üretken araçlarda içerik (şekil), stil (palet) ve rehberlik (CFG) farklı kontrollerle birlikte yönetilir.|Generative systems separate content, style, and guidance strength—balancing all three yields clean work.'
    ],
    [
      'evaluate', 'degerlendir', 'L8-O4',
      'Adım sayısı ve kalite|Step count trade-off',
      '4 adımda hızlı üretim yapmakla 20 adımda sabırla temizlemek arasında nasıl bir ödünleşim vardır?|What is the trade-off between fast 4-step generation and slower 20-step denoising?',
      'Aynı şekli 4 adım ve 20 adımda yarıştırdığında hangi farkı gözlemlemeyi beklersin?|Racing 4 steps against 20 steps on the same shape, what difference do you expect?',
      [
        '4 adım hızlı ama dağınıktır; 20 adım daha uzun sürer ama daha net ayrıntı verir|4 steps is faster but noisy; 20 steps takes longer and yields crisper detail',
        '4 adım her zaman 20 adımdan daha net sonuç verir|4 steps is always sharper than 20 steps',
        'Adım sayısı ne hızı ne de netliği değiştirir|Step count affects neither speed nor clarity'
      ],
      'Yarıştıralım! İki hızı karşılaştır, kenar netliğini incele ve alttaki soruyu yanıtla.|Let’s race! Compare both speeds, inspect edge clarity, and answer the question below.',
      'Difüzyonda daha fazla temizleme adımı daha yüksek hesaplama maliyeti karşılığında daha ayrıntılı ve net sonuç üretir.|More denoising steps cost more compute time in exchange for cleaner, finer detail.'
    ]
  ],

  // W10 · Lab 9 · Gerçek mi, Yapay mı? (Forensics, C2PA, Bots & Context Verification)
  detective: [
    [
      'diagnose', 'analiz', 'L9-O1',
      'Işık, gölge ve yetersiz kanıt|Light, shadow & insufficient evidence',
      'Bir fotoğrafta gölge göremediğimizde o görüntüye hemen “kesin yapay” veya “kesin gerçek” diyebilir miyiz?|If you cannot see clear shadows in a photo, can you immediately call it definitely fake or definitely real?',
      'Bulutlu bir günde tek bir güneş yönü görünmüyorsa gölge testi için en bilimsel karar nedir?|On an overcast day with no single light direction, what is the most scientific verdict?',
      [
        'Kanıt yetersiz: yalnızca gölgeye bakarak kesin karar verilemez|Insufficient evidence: shadows alone cannot settle the verdict',
        'Gölge yoksa görüntü kesin yapay zekâ üretimidir|No shadow proves the image is AI-generated',
        'Gölge çelişkisi yoksa görüntü kesin gerçektir|No shadow clash proves the image is real'
      ],
      'Tarayalım! Işık tarayıcısını aç, iki vakada da eldeki kanıtın neye yettiğine göre karar ver.|Let’s scan! Enable the light scanner and judge both cases strictly by what the evidence supports.',
      'Kanıtın yetmediğini kabul etmek güçlü bir dijital okuryazarlık becerisidir; görsel ipucu tek başına kesin hüküm değildir.|Recognizing insufficient evidence is a core verification skill—visual clues alone rarely prove everything.'
    ],
    [
      'diagnose', 'analiz', 'L9-O1',
      'Yansıma ve kadraj sınırı|Reflections & frame limits',
      'Bir aynada odadaki bir nesne görünmüyorsa bu mutlaka yapay zekâ hatası mıdır?|If an object in a room does not appear in a mirror, is that automatically an AI mistake?',
      'Aynanın görüş açısı dışındaki bir nesne yansımada görünmüyorsa ne demelisin?|If an object sits outside the mirror’s visible angle, what should your verdict be?',
      [
        'Kanıt yetersiz: görünmeyen kadraj için çelişki iddia edilemez|Insufficient evidence: an out-of-angle area proves no contradiction',
        'Kesin sahte: odadaki her nesne her aynada görünmelidir|Definitely fake: every object must appear in every mirror',
        'Kesin gerçek: ayna boşsa fotoğraf doğrudur|Definitely real: an empty mirror proves authenticity'
      ],
      'Kontrol edelim! Vaka A ve Vaka B’yi farklı açılardan inceleyip kanıtla desteklenen kararı ver.|Let’s check! Inspect Case A and Case B carefully and pick the evidence-backed verdict.',
      'Yansıma analizi yaparken bakış açısı ve ayna sınırlarını hesaba katmak yanlış suçlamaları önler.|Accounting for camera angle and mirror framing prevents false accusations during reflection checks.'
    ],
    [
      'cause', 'degerlendir', 'L9-O2',
      'C2PA ve dijital kaynak kaydı|C2PA & provenance records',
      'Bir fotoğrafta C2PA dijital imzası bulunmuyorsa o fotoğraf mutlaka sahte midir?|If a photo has no C2PA digital signature, does that mean the photo is definitely fake?',
      'Bir fotoğraf sosyal medyada paylaşılırken kaynak kaydını (C2PA) kaybetmişse nasıl sınıflandırılmalıdır?|If a photo’s C2PA provenance record was stripped during sharing, how should you classify it?',
      [
        'Kanıt yetersiz: kayıt yokluğu tek başına sahtecilik kanıtı değildir|Insufficient evidence: missing metadata does not prove forgery',
        'Kesin yapay zekâ: her gerçek fotoğrafta C2PA zorunludur|Definitely AI: every real photo always carries C2PA',
        'Kesin doğrulanmış kamera fotoğrafı|Definitely a verified camera photo'
      ],
      'Tarayalım! 3 kartın C2PA kayıtlarını incele ve kayıt varlığı ile yokluğunu doğru ayırt et.|Let’s scan! Inspect all 3 cards’ provenance records and distinguish verified origin from missing metadata.',
      'C2PA kaydı varsa köken hakkında güçlü bilgi verir; fakat kaydın olmaması çoğu platformda sıradan kırpma veya paylaşım sonucudur.|C2PA records help verify origin when present, but their absence alone never proves an image is fake.'
    ],
    [
      'diagnose', 'analiz', 'L9-O3',
      'Bot davranış izleri|Bot behavior signals',
      'Tek bir mesaja bakmadan bir hesabın insan mı yoksa koordineli bot mu olduğunu nasıl ayırt edebilirsin?|How can you tell a coordinated bot account from a human without relying on a single post?',
      'Bir hesabın davranış grafiğinde hangi örüntü otomasyon şüphesini en çok güçlendirir?|Which pattern in an account’s activity graph most strongly suggests automation?',
      [
        'Gece boyu hiç durmayan eşit aralıklı ve tekrar eden paylaşımlar|Nonstop overnight posting at uniform intervals with repeated text',
        'Hesabın yalnızca hafta sonu bir kez paylaşım yapması|Posting just once over the weekend',
        'Profil fotoğrafının mavi renkli olması|Having a blue profile avatar'
      ],
      'İnceleyelim! 3 hesabın saatlik ritmini, gece etkinliğini ve tekrar oranını birlikte değerlendir.|Let’s inspect! Check hourly pace, overnight activity, and repetition across all 3 accounts.',
      'Bot tespiti tek bir paylaşıma değil, zamanlama ritmi ve tekrar örüntüleri gibi çoklu davranış kanıtlarına dayanır.|Bot detection combines multiple behavioral signals—timing rhythm, overnight loops, and repetition.'
    ],
    [
      'challenge', 'degerlendir', 'L9-O2',
      'Görsel ve bağlam doğrulama|Image & context verification',
      'Tamamen gerçek bir kamera fotoğrafı bile yanlış bir haber başlığıyla insanları yanıltabilir mi?|Can a 100% real camera photograph still mislead people if paired with a false caption?',
      'Görselin kendisinde hiçbir hata olmasa bile paylaşım notu ve tarihi çelişiyorsa ne yapmalısın?|If a photo looks flawless yet its caption or date conflicts with the scene, what matters most?',
      [
        'Hem görseli hem de paylaşım bağlamını ayrı ayrı doğrulamalısın|Verify both the image itself and the context/caption separately',
        'Görsel gerçekse altındaki başlık da mutlaka doğrudur|A real photo guarantees its headline is true',
        'Sadece piksel sayısına bakmak yeterlidir|Checking resolution alone settles the story'
      ],
      'Sınava geçelim! 4 vakada da sahneyi ve bağlam notunu birlikte okuyup kararını ver.|Let’s start the cases! Inspect both the scene and caption note in all 4 cases.',
      'Yanlış bilgi çoğu zaman yapay zekâdan değil, eski gerçek fotoğrafların başka bir olaymış gibi paylaşılmasından doğar.|Misinformation often reuses genuine old photos in a false context—always verify source and date.'
    ],
    [
      'evaluate', 'degerlendir', 'L9-O4',
      'Çoklu kaynak doğrulaması|Multi-source verification',
      'Yapay zekâ görselleri kusursuzlaştıkça yalnızca göze güvenmek yerine hangi doğrulama yöntemi öne çıkar?|As AI visuals get cleaner, what verification habit stays reliable when eyes alone can be fooled?',
      'İki park sahnesini yan yana taradıktan sonra en güvenilir doğrulama yaklaşımı hangisidir?|After scanning both park scenes side by side, which verification habit is most dependable?',
      [
        'Görsel ipuçlarını bağımsız kaynak, tarih ve bağlam kontrolüyle birleştirmek|Combining visual clues with independent sources, dates, and context',
        'Yalnızca gölge yönüne bakıp kesin karar vermek|Deciding solely from shadow direction',
        'Beğeni sayısı çok olan paylaşımı doğru saymak|Trusting whichever post has more likes'
      ],
      'Tarayalım! İki sahneyi karşılaştır, kanıtları oku ve alttaki soruyu yanıtla.|Let’s scan! Compare both scenes, weigh the evidence, and answer the question below.',
      'Tek bir görsel hileye güvenmek yerine kaynak, tarih, C2PA ve bağımsız doğrulamayı birlikte kullanmak en sağlam kalkanımızdır.|Layering visual checks with source, date, provenance, and independent confirmation is the strongest shield.'
    ]
  ],

  // W11 · Lab 10 · Adil Yapay Zekâ Mahkemesi (Fairness, Proxy Bias, Privacy & Human Oversight)
  fair: [
    [
      'diagnose', 'analiz', 'L10-O1',
      'Tarihsel temsil önyargısı|Historical representation bias',
      'Geçmiş kulüp kayıtlarında bir grup çok az yer aldıysa yapay zekâ yeni başvurularda adil karar verebilir mi?|If one student group barely appeared in past club records, will AI judge new applicants fairly?',
      'Grup B’nin eğitim verisindeki payını kademeli artırdığında A ve B kabul oranları arasındaki fark nasıl değişir?|As you gradually increase Group B’s share in training data, what happens to the acceptance gap?',
      [
        'Grup B temsili dengeye yaklaştıkça kabul oranı farkı belirgin biçimde küçülür|As representation balances out, the acceptance gap shrinks noticeably',
        'Veri payı değişse de kabul oranları hiç kıpırdamaz|Acceptance rates never move when data balance changes',
        'Oranı eşitlemek sistemdeki her türlü önyargıyı sonsuza dek yok eder|Balancing one ratio permanently eliminates every kind of bias'
      ],
      'Deneyelim! Temsil kaydırıcısını kademeli artırıp farkın (yüzde puan) nasıl daraldığını gözlemle.|Let’s test! Gradually raise Group B’s share and watch how the percentage-point gap narrows.',
      'Eğitim verisindeki temsil dengesizliği karar farkı doğurur; ancak tek bir sayıyı eşitlemek gizli önyargıları tek başına bitirmez.|Underrepresentation creates outcome gaps, though balancing one ratio alone never guarantees full fairness.'
    ],
    [
      'cause', 'analiz', 'L10-O2',
      'Çeşitli ortam temsili|Diverse lighting representation',
      'Çoğunlukla parlak stüdyo fotoğraflarıyla eğitilen bir kamera modeli loş sınıfta neden daha çok hata yapar?|Why does a camera model trained mostly in bright studios make more mistakes in dim classrooms?',
      'Loş ışık eğitim örneklerini artırdığında parlak ve loş ortam doğruluk farkına ne olur?|When you add more dim-light training examples, what happens to the bright-vs-dim accuracy gap?',
      [
        'Loş ışık başarısı yükselir ve iki ortam arasındaki fark daralır|Dim-light accuracy climbs, shrinking the performance gap',
        'Parlak ışık doğruluğu sıfıra düşer|Bright-light accuracy drops to zero',
        'Loş ışık örnekleri kamera başarısını hiç değiştirmez|Dim-light samples do not change camera performance'
      ],
      'İzleyelim! Loş ışık örneklerini artır ve iki ortam arasındaki yüzde puan farkının ≤ 5 yp’ye inişini gör.|Let’s observe! Add dim-light samples and watch the gap drop to 5 percentage points or less.',
      'Kapsayıcı eğitim verisi farklı ortam ve kullanıcı koşullarını içermelidir; aksi hâlde teknoloji yalnızca bazı gruplar için iyi çalışır.|Inclusive datasets cover varied environments and users so technology works reliably for everyone.'
    ],
    [
      'diagnose', 'analiz', 'L10-O3',
      'Dolaylı önyargı (Proxy değişken)|Proxy bias',
      'Tablodan hassas bir sütunu silsen bile başka bir sütun (ör. mahalle veya servis süresi) gizlice aynı ayrımcılığı sürdürebilir mi?|Even after deleting a sensitive column, can another column like district or bus time secretly reproduce bias?',
      'Başarı ölçütlerini (not, proje) açık bırakıp dolaylı sütunları tek tek kapatınca kabul farkı nasıl değişir?|When you keep merit columns on and test turning off indirect columns one by one, what happens?',
      [
        'Dolaylı ayrımcılık taşıyan sütunların hepsi kapatılınca fark keskin biçimde düşer|Turning off every proxy column causes the gap to drop sharply',
        'Tek bir sütunu kapatmak diğer tüm dolaylı sütunları da otomatik düzeltir|Turning off one column automatically fixes all other proxies',
        'Başarı sütunlarını da kapatmak en adil çözümdür|Turning off merit columns too is the fairest fix'
      ],
      'Denetleyelim! Sütunları tek tek sına: başarı bilgilerini koru ve hangi gizli ipuçlarının farkı büyüttüğünü bul.|Let’s audit! Test columns one by one, keep achievement measures on, and uncover hidden proxies.',
      '“Tarafsız” görünen mahalle veya ulaşım süresi gibi veriler dolaylı önyargı (proxy) taşıyabilir; özellik denetimi şarttır.|Seemingly neutral fields like district or commute time can act as proxies—auditing features is essential.'
    ],
    [
      'design', 'uygula', 'L10-O4',
      'Veri minimizasyonu ve gizlilik|Data minimization & privacy',
      'Bir yapay zekâ eğitim sistemine öğrencinin başarısını ölçmek için hangi bilgiler gerçekten gereklidir?|Which student details are truly necessary for an educational AI system, and which put privacy at risk?',
      'Bir veri kartına “İzin ver” veya “Engelle” derken hangi ilke en güvenilir pusuladır?|What principle is the best compass when deciding whether to allow or block a data card?',
      [
        'Yalnızca öğrenme görevi için gerekli bilgiye izin ver, kimliği açığa çıkaranı engelle|Allow only what the learning task needs; block identifying personal data',
        'Ne kadar çok kişisel veri toplarsak sistem o kadar adil olur|Collecting more personal details always makes AI fairer',
        'Sadece sayı içeren tüm kartlar güvenlidir|Any card containing numbers is automatically safe'
      ],
      'Koruyalım! Her kartı görevin gerçek ihtiyacına göre değerlendir ve 6/6 gizlilik kalkanını kur.|Let’s protect! Judge each card by strict task necessity to complete the 6/6 privacy shield.',
      'Veri minimizasyonu, yalnızca amaca yetecek en az veriyi kullanmaktır; gereksiz kişisel veriyi hiç toplamamak en güvenli yoldur.|Data minimization means collecting only what is strictly needed—uncollected personal data cannot leak.'
    ],
    [
      'design', 'degerlendir', 'L10-O2',
      'İnsan denetimi ve itiraz|Human oversight & appeal',
      'Kararsız sınır başvuruları tamamen robota bırakırsak haksız hatalar artar; hepsini öğretmene verirsek iş yükü taşar. Denge nerededir?|Leaving borderline cases to AI risks unfair errors, while sending everything to teachers overloads them. Where is the balance?',
      'İnsan inceleme bölgesini %0’dan yukarı doğru artırdığında hata riski ve öğretmen iş yükü birlikte nasıl değişir?|As you raise the human review band from 0%, how do auto-error risk and teacher workload move together?',
      [
        'Haksız otomatik hata azalırken öğretmen iş yükü artar; arada dengeli bir bölge vardır|Unfair auto-errors fall while workload rises, leaving a balanced zone in between',
        'İnsan denetimi arttıkça öğretmen iş yükü azalır|More human review reduces teacher workload',
        '%0 insan denetimi hem en hızlı hem en hatasız çözümdür|0% human review is both fastest and error-free'
      ],
      'Dengeleyelim! Önce %0 denetimdeki riski gözlemle, sonra hata riskini düşük ve iş yükünü yönetilebilir tutan aralığı bul.|Let’s balance! Observe the risk at 0% review first, then find the zone that keeps both error and workload healthy.',
      'Kritik kararlarda insan denetimi, karar gerekçesini açıklama ve itiraz hakkı adil yapay zekânın vazgeçilmez parçalarıdır.|High-stakes AI requires human-in-the-loop review, transparent reasons, and a clear right to appeal.'
    ],
    [
      'evaluate', 'degerlendir', 'L10-O4',
      'Adalet politikası denetimi|Fairness policy audit',
      'İki farklı başvuru politikasını karşılaştırırken genel doğruluk yüksek olsa bile başka neyi mutlaka denetlemelisin?|When comparing two decision policies, what must you audit even if overall accuracy looks strong?',
      'Eski ve yeni politikayı yan yana incelediğinde sorumlu bir mühendis neye bakar?|Comparing the old and revised policies side by side, what does a responsible engineer check?',
      [
        'Grup bazlı kabul farklarına, gizli değişkenlere ve insan itiraz yoluna|Group acceptance gaps, proxy variables, and human appeal paths',
        'Yalnızca sistemin karar verme hızına|Only how fast decisions run',
        'Sadece toplam kabul edilen kişi sayısına|Only the total count of accepted applicants'
      ],
      'Kıyaslayalım! İki politikayı karşılaştır, grup farklarını oku ve adalet sorusunu yanıtla.|Let’s compare! Run both policies side by side, inspect group gaps, and answer the question.',
      'Adalet denetimi tek seferlik bir ayar değil; grup sonuçlarını, özellikleri ve insan itiraz mekanizmasını sürekli gözden geçirmektir.|Fairness auditing is ongoing—check group outcomes, features, and appeal pathways together.'
    ]
  ],

  // W12 · Lab 11 · Akıllı Sistem Mucidi (Swarm Boids, Avoidance, Rescue & 12-Week Capstone)
  swarm: [
    [
      'explore', 'uygula', 'L11-O1',
      'Sürü kuralları (Boids)|Swarm Boids rules',
      'Lideri olmayan bir kuş veya drone sürüsü çarpışmadan tek bir takım gibi nasıl uçabilir?|How can a flock of birds or drones fly like one team without a single leader?',
      'Ayrılma çok düşük kalırsa Hizalanma ve Birlik yüksek olsa bile sürü güvenli uçar mı?|If Separation is too low, can the swarm still fly safely when Alignment and Cohesion are high?',
      [
        'Hayır; dronlar birbirine çok yaklaşıp çarpışma riski oluşturur|No; drones crowd too closely and risk colliding',
        'Evet; Hizalanma yüksekse çarpışma hiç olmaz|Yes; high Alignment prevents all collisions',
        'Birlik %0 olursa sürü hep en uyumlu hâline geçer|0% Cohesion always maximizes flock harmony'
      ],
      'Keşfedelim! Üç kuralı adım adım ayarla: çarpışma uyarısını gider ve yüksek sürü uyumuna ulaş.|Let’s explore! Tune all three rules step by step to clear collision risks and achieve high harmony.',
      'Sürü zekâsında karmaşık takım hareketi üç basit yerel kuralın (Ayrılma, Hizalanma, Birlik) dengesinden doğar.|In swarm intelligence, coordinated motion emerges from balancing three local rules: Separation, Alignment, Cohesion.'
    ],
    [
      'cause', 'analiz', 'L11-O1',
      'Tehlike algılama ve manevra|Hazard sensing & avoidance',
      'Bir fırtınayı sadece algılamak yeterli midir, yoksa ne kadar erken yön değiştirdiğin de önemli midir?|Is detecting a storm enough on its own, or does how early you steer away matter just as much?',
      'Fırtına sensörünü açtığında kaçınma yarıçapı çok dar kalırsa dronlara ne olur?|Even with the storm sensor turned on, what happens if the avoidance radius stays too tight?',
      [
        'Dronlar fırtınayı geç fark edip manevra yetiştiremez ve çarpışma sürer|Drones react too late to steer clear and still hit the storm',
        'Sensör açılır açılmaz yarıçap ne olursa olsun 0 çarpışma olur|Turning the sensor on instantly gives 0 collisions at any radius',
        'Yarıçap daraldıkça güvenlik her zaman artar|A tighter radius always improves safety'
      ],
      'Sınayalım! Önce sensör kapalıyken çarpışmaları gör, sonra sensörü açıp çarpışmayı 0’a indirene dek yarıçapı genişlet.|Let’s test! See collisions with the sensor off, then turn it on and widen the radius until collisions hit 0.',
      'Akıllı sistemlerde algılama tek başına yetmez; fiziksel hareket için yeterli erken uyarı ve manevra payı gerekir.|Sensing alone is not safety—systems also need enough warning margin to execute safe maneuvers.'
    ],
    [
      'design', 'uygula', 'L11-O2',
      'Paralel kurtarma koordinasyonu|Parallel rescue coordination',
      'Adadaki 4 acil işaretçiye pil bitmeden ve fırtınalara çarpmadan ulaşmak için sürüyü nasıl yönetirsin?|How do you configure sensors, margin, and task sharing to reach all 4 island beacons safely in time?',
      '4 hedefi tek sıralı uçuşla mı, yoksa paralel görev paylaşımıyla mı süre içinde tamamlamak mümkündür?|Can one sequential route reach all 4 beacons before battery runs out, or does parallel sharing help?',
      [
        'Paralel görev paylaşımı hedefleri böler; sensör ve yeterli yarıçapla 4/4 güvenle tamamlanır|Parallel sharing splits targets; paired with sensing and safe margin it reaches 4/4',
        'Tek sıralı uçuş sensör kapalı olsa da 4/4 tamamlar|Single sequential flight finishes 4/4 even without sensors',
        'Görev paylaşımı seçimi kurtarma sonucunu etkilemez|Task strategy does not change the rescue outcome'
      ],
      'Simüle edelim! Güvenlik ve paylaşım ayarlarını yapıp uçuşu çalıştır; hata olursa sebebini okuyup düzelt.|Let’s simulate! Configure safety and sharing, launch the flight, and refine any reported failure.',
      'Gerçek görev başarısı hem güvenli engelden kaçınmayı hem de kısıtlı süre içinde doğru iş bölümünü birlikte gerektirir.|Mission success demands both safe obstacle avoidance and effective task division under time limits.'
    ],
    [
      'design', 'yarat', 'L11-O3',
      'Bütüncül AI sistem mimarisi|End-to-end AI system design',
      '12 haftada öğrendiğin tüm ilkeleri birleştirerek sensör, model, ödül ve etik sütunlarından güvenilir bir sistem nasıl kurarsın?|How do you combine sensors, model, reward, and ethics from all 12 weeks into one dependable system?',
      'Çok yüksek performanslı bir model seçip etik veya veri gizliliği riskini göz ardı edersen ne olur?|What happens if you pick a strong model while leaving an ethics or privacy risk unresolved?',
      [
        'Sistem risk uyarısı verir ve sorumlu mühendislik açısından kullanıma hazır sayılmaz|The system flags a risk warning and is not ready for responsible deployment',
        'Model güçlü olduğu için etik uyarılar önemsizdir|A strong model makes ethics warnings irrelevant',
        'Tek bir doğru kombinasyon vardır, başka savunulabilir tasarım yoktur|Only one rigid combination can ever pass'
      ],
      'İnşa edelim! Dört sütunu seç, sistemini sına ve risk uyarısı kalmadan ≥ 88/100 puana ulaş.|Let’s architect! Choose all four pillars, test your system, and clear all risks to score 88+/100.',
      'Mühendislikte tek bir mutlak çözüm yoktur; hız, pil, açıklanabilirlik ve etik arasında savunulabilir dengeler kurulur.|Good engineering has multiple defensible designs, balancing performance, resources, safety, and ethics.'
    ],
    [
      'challenge', 'analiz', 'L11-O2',
      'Ölçekleme ve azalan getiri|Scaling & diminishing returns',
      'Drone sayısını sürekli ikiye katlamak tarama süresini hep aynı oranda mı kısaltır?|Does doubling the number of drones keep cutting island scan time by the same huge jump?',
      '2, 8 ve 14 dronluk filoları karşılaştırdığında eklenen her yeni drone süreyi nasıl etkiler?|Comparing 2, 8, and 14 drones, how does adding more drones affect total scan time?',
      [
        'Önce hızla kısalır, sonra koordinasyon ve haberleşme nedeniyle kazanç yavaşlar|Time drops sharply at first, then gains taper off due to coordination overhead',
        'Drone sayısı arttıkça süre hep doğrusal olarak sıfıra iner|Scan time shrinks linearly all the way to zero',
        '2 drone her zaman 14 drondan daha hızlı tarar|2 drones always scan faster than 14 drones'
      ],
      'Ölçelim! 2, 8 ve 14 dronu sırayla dene, ölçülen süreleri karşılaştır ve gözlemini doğrula.|Let’s measure! Try 2, 8, and 14 drones, compare the scan times, and confirm your observation.',
      'Çoklu sistemlerde kaynak eklemek önce büyük hız kazandırır; sonra koordinasyon maliyeti getiriyi yavaşlatır (azalan getiri).|Adding agents yields big early speedups, then coordination overhead limits extra gains (diminishing returns).'
    ],
    [
      'evaluate', 'degerlendir', 'L11-O4',
      'Dayanıklılık ve sürü avantajı|Fault tolerance & resilience',
      'Görev ortasında bir drone arızalanırsa tek robotlu sistem mi, yoksa sürü zekâsı mı görevi kurtarabilir?|If a drone breaks down mid-mission, can a single robot or a coordinated swarm still finish the job?',
      'Tek drone ile 10 dronluk sürüyü final yarışında kıyasladığında arıza durumunda ne fark oluşur?|Comparing one solo drone against a 10-drone swarm in the finale, what happens if one fails?',
      [
        'Sürüde kalan dronlar açık bölgeyi paylaşarak görevi sürdürür; tek sistemde görev durur|Remaining swarm drones take over the open zone, whereas a solo robot stalls',
        'Tek drone bozulsa da görevi sürüden hızlı bitirir|A broken solo drone still finishes faster than a swarm',
        'Bir drone arızalanınca tüm sürü anında kapanır|One failure always shuts down the entire swarm'
      ],
      'Final yarışı başlasın! Sonuçları karşılaştır ve 12 haftalık mezuniyet sorusunu yanıtla.|Start the finale! Compare both runs and answer the graduation question from your evidence.',
      'Dağıtık sürü mimarisi tek nokta arızasına karşı dayanıklılık sağlar; sorumluluk paylaşımı sistemi ayakta tutar.|Distributed swarm design avoids single points of failure by reassigning tasks when one unit drops out.'
    ]
  ]
};
