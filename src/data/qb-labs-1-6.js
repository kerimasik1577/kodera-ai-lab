/*
 * Kodera AI Lab — Phase 1 Upgraded Bilingual Question Bank (Part 1: Internal Indices 0–5)
 *
 * Covers 72 questions across 6 labs (12 per lab):
 *   [0] Model Atölyesi (Hafta 1)
 *   [1] Otonom Şehir (Hafta 4)
 *   [2] Dil Modelinin İçinde (Hafta 7)
 *   [3] Sosyal Medya Algoritması (Hafta 9)
 *   [4] Oyun Zekâsı Arenası (Hafta 6)
 *   [5] Yapay Beyin Stüdyosu (Hafta 3)
 *
 * Tuple format (7 elements, 100% backward compatible with [0..4]):
 *   [0] Question (TR|EN)
 *   [1] Correct option (TR|EN)             — shuffled at render via hF()
 *   [2] Misconception distractor 1 (TR|EN)
 *   [3] Misconception distractor 2 (TR|EN)
 *   [4] Feedback when Correct (TR|EN)
 *   [5] Choice-specific feedback when Distractor 1 is picked (TR|EN)
 *   [6] Choice-specific feedback when Distractor 2 is picked (TR|EN)
 *
 * Bloom distribution per lab (12 items):
 *   Q1–Q2: Basic concept | Q3–Q5: Comprehension & cause-effect |
 *   Q6–Q8: Experiment result interpretation | Q9–Q10: Everyday scenario |
 *   Q11: Error spotting | Q12: Transfer to new situation
 */
(function initKoderaQBPart1() {
  window.__KODERA_QB__ = window.__KODERA_QB__ || {};

  // =========================================================================
  // INDEX 0 — MODEL ATÖLYESİ (Hafta 1 · Gözetimli Öğrenme ve Sınıflandırma)
  // =========================================================================
  window.__KODERA_QB__[0] = [
    [
      "Gözetimli öğrenmede modelin eğitim verisindeki 'etiket' neyi gösterir?|In supervised learning, what does a 'label' in training data show?",
      "Örneğin ait olduğu doğru sınıfı.|The true class an example belongs to.",
      "Modelin test bandında yaptığı tahmin oranını.|The score the model gets on the test belt.",
      "Kameranın nesneyi çektiği toplam saniye sayısını.|The total seconds the camera filmed the object.",
      "Etiket, her eğitim örneğinin hangi sınıfa (örneğin plastik ya da cam) ait olduğunu modele gösteren doğru yanıt bilgisidir.|A label tells the model the true class (such as plastic or glass) of each training example.",
      "Tahmin oranı modelin testteki sonucudur; etiket ise eğitimden önce her örneğe verilen doğru sınıf adıdır.|A score is measured during testing; a label is the correct class name attached to each training example beforehand.",
      "Çekim süresi kamera ayarıdır; etiket ise nesnenin hangi gruba ait olduğunu belirten sınıf bilgisidir.|Filming duration is a camera setting; a label identifies which category an item belongs to."
    ],
    [
      "Bir geri dönüşüm modelinin karar verirken kullandığı renk, şekil veya parlaklık ölçümlerine ne ad verilir?|What do we call measurements like colour, shape, or shine that a sorting model uses to decide?",
      "Özellik (girdi).|Features (inputs).",
      "Toplam test puanı.|Overall test score.",
      "Rastgele başlangıç değeri.|Random starting seed.",
      "Model, nesneleri ayırmak için ölçülebilen özelliklere (renk, kenar şekli, sensör değeri gibi) bakar.|A model inspects measurable features such as colour, outline shape, or sensor readings to classify items.",
      "Test puanı modelin ne kadar doğru ayırdığını ölçer; karar verirken kullandığı ipuçları ise özelliklerdir.|A test score measures accuracy afterward; the clues the model reads to make a decision are called features.",
      "Başlangıç değeri deneyi tekrarlamak içindir; nesneleri ayıran renk ve şekil ipuçları özellik olarak adlandırılır.|A seed controls repeatability; measurable clues like colour and shape are called features."
    ],
    [
      "Modelin yeni nesneleri gerçekten ayırabildiğini anlamanın en güvenilir yolu hangisidir?|What is the most reliable way to check whether a model truly sorts new items?",
      "Eğitimde görmediği nesnelerle test etmek.|Testing it on items unseen during training.",
      "Eğitimdeki aynı nesneleri tekrar göstermek.|Showing the exact same training items again.",
      "Yalnızca en yüksek güven puanlı tahmine bakmak.|Checking only its highest-confidence prediction.",
      "Görmediği test verileri, modelin örnekleri ezberlemek yerine genel desenleri öğrenip öğrenmediğini gösterir.|Unseen test items reveal whether the model learned general patterns instead of memorizing examples.",
      "Eğitimdeki örnekleri tekrar göstermek yalnızca ezberi ölçer; gerçek başarı daha önce görülmemiş örneklerle anlaşılır.|Repeating training items only tests memory; real generalization must be checked on unseen examples.",
      "Tek bir yüksek güven puanı genel başarıyı kanıtlamaz; model yanlış tahminlerde bile yüksek güven gösterebilir.|One high confidence score cannot prove overall accuracy; a model can be very confident and still wrong."
    ],
    [
      "Eğitim setindeki plastik şişelerin önemli bir kısmı yanlışlıkla 'cam' diye etiketlenirse ne olur?|What happens if many plastic bottles in the training set are mistakenly labeled as 'glass'?",
      "Model yeni plastik şişeleri de cam sanmaya başlar.|The model starts classifying new plastic bottles as glass.",
      "Model hatayı kendiliğinden fark edip etiketleri düzeltir.|The model automatically spots the mistake and fixes labels.",
      "Model yalnızca cam nesneleri silip plastiklere odaklanır.|The model deletes glass examples and keeps only plastic.",
      "Model gerçeği dışarıdan bilmez; yalnızca verdiğimiz etiketlerdeki desenleri öğrenir, bu yüzden hatalı etiketler hatalı kararlara yol açar.|A model cannot check the real world on its own; it learns whatever patterns appear in the labels we give it.",
      "Yapay zekâ bir etiketin gerçekte yanlış olduğunu kendiliğinden bilemez; veri kalitesini insanın kontrol etmesi gerekir.|AI cannot automatically know that a human label is wrong; people must audit and correct dataset labels.",
      "Model veri setinden sınıf silmez; bunun yerine yanlış etiketlenmiş plastik özelliklerini 'cam' sınıfıyla eşleştirir.|The model does not delete a class; instead it associates plastic features with the glass label."
    ],
    [
      "Siluet (sadece dış şekil) girdisi yerine sensör (renk ve doku) girdisine geçince neden bazı karışıklıklar azalır?|Why do some mix-ups drop when switching from silhouette-only input to colour and texture sensors?",
      "Benzer şekilli farklı malzemeler ek ipuçlarıyla ayrılır.|Items with similar shapes are separated by extra clues.",
      "Sensör verisi her zaman bütün hataları sıfıra indirir.|Sensor inputs always reduce every model error to zero.",
      "Model artık hiç eğitim verisine ihtiyaç duymadan çalışır.|The model no longer needs any training examples to work.",
      "Cam ve plastik şişeler aynı dış şekle sahip olabilir; renk ve yansıma gibi ek özellikler bu iki sınıfı ayırmaya yardım eder.|Glass and plastic bottles can share the same outline; extra features like colour and shine help separate them.",
      "Daha zengin özellikler hataları azaltabilir ama hiçbir sensör bütün hataları garanti olarak sıfırlamaz.|Richer features can reduce errors, yet no sensor guarantees zero mistakes in every case.",
      "Sensör girdisi kullanan bir modelin de yine etiketli eğitim örnekleriyle eğitilmesi gerekir.|Even with richer sensors, a supervised model still requires labeled training examples."
    ],
    [
      "Bir model 95 plastik ve 5 metal nesnenin tamamına 'plastik' dedi. Genel doğruluk %95 çıktı. Bu sonuç neyi gösterir?|A model predicted 'plastic' for all 95 plastic and 5 metal items, scoring 95% overall accuracy. What does this show?",
      "Model bu testte metal nesnelerin hiçbirini tanıyamadı.|The model failed to detect any metal items in this test.",
      "Model hem plastiği hem metali çok yüksek başarıyla ayırdı.|The model separated both plastic and metal very accurately.",
      "Model yeni bir karışımda da mutlaka %95 doğru tahmin yapar.|The model is guaranteed to score 95% on any new batch.",
      "Dengesiz testte tek bir sınıfı söylemek bile yüksek genel puan verebilir; her sınıfın başarısına ayrı ayrı bakmalıyız.|On an imbalanced test, predicting one class gives high overall accuracy; we must check each class separately.",
      "Genel doğruluk %95 olsa da 5 metalin 5’i de kaçırıldığı için metal sınıfında başarı %0’dır.|Even though overall accuracy is 95%, all 5 metal objects were missed, so metal accuracy is 0%.",
      "Yeni kutuda yarısı metal olursa hep plastik diyen bu modelin başarısı %50’ye düşer.|If a new box is half metal, always guessing plastic would drop accuracy straight to 50%."
    ],
    [
      "Test bandında bir cam şişe için model '%94 plastik' tahmini yaptı. Bu durum bize ne öğretir?|On the test belt, a model predicts '94% plastic' for a glass bottle. What does this teach us?",
      "Yüksek güven puanı tahminin doğru olduğunu garantilemez.|High confidence does not guarantee a prediction is right.",
      "Güven puanı %90’ı geçtiği için şişe aslında plastiktir.|Because confidence exceeds 90%, the bottle must be plastic.",
      "Modelin genel test doğruluğu da kesinlikle %94 olmuştur.|The model's overall test accuracy must also be 94%.",
      "Güven puanı modelin o örnek için ne kadar emin göründüğünü gösterir; yanlış bir tahminde bile çok yüksek olabilir.|Confidence shows how sure the model appears on one item; it can still be very high when completely wrong.",
      "Modelin yüksek güven göstermesi nesnenin gerçek malzemesini değiştirmez; yalnızca özelliklerin diğer sınıfa benzediğini gösterir.|High model confidence never changes an object's real material; it only shows the model was misled by similar features.",
      "Tek bir nesnedeki güven puanı ile tüm test setindeki doğruluk yüzdesi birbirinden farklı ölçütlerdir.|Confidence on a single object and overall accuracy across a test set are two completely different measurements."
    ],
    [
      "Dengesiz veri setinde (24 plastik, 2 kağıt) eğitilen model kağıtları sıkça karıştırıyor. İlk olarak neyi değiştirmek en mantıklıdır?|A model trained on imbalanced data (24 plastic, 2 paper) often misclassifies paper. What is the best first fix?",
      "Kağıt sınıfına dengeli sayıda yeni örnek eklemek.|Adding more paper examples to balance the classes.",
      "Mevcut plastik örneklerini iki katına çıkarıp tekrar eğitmek.|Doubling the existing plastic examples and retraining.",
      "Test bandındaki kağıt nesneleri tamamen testten çıkarmak.|Removing all paper objects from the test belt.",
      "Az örneği olan sınıfı model yeterince tanıyamaz; sınıflar arasında veri dengesini artırmak temel çözümdür.|With too few examples, a model cannot learn a class well; balancing class examples is the primary fix.",
      "Plastik örneklerini artırmak dengesizliği daha da büyütür ve modelin kağıdı tanımasına yardım etmez.|Adding more plastic examples worsens the imbalance instead of helping the model learn paper.",
      "Kağıtları testten çıkarmak hatayı çözmez, yalnızca modelin zayıf yönünü gizler.|Hiding paper from the test does not fix the model; it only hides its weakness."
    ],
    [
      "Bir okul kantini meyveleri otomatik tanıyan kamera kuruyor. Sadece kırmızı elmalarla eğitilen sistem yeşil elma görünce ne yaşayabilir?|A school cafeteria trains a fruit camera using only red apples. What might happen when it sees a green apple?",
      "Yeşil elmayı başka bir yeşil meyveyle karıştırabilir.|It may confuse the green apple with another green fruit.",
      "Elma adını duyduğu için bütün elma renklerini otomatik tanır.|It automatically recognizes all apple colours from the word apple.",
      "Kamerası yeni rengi görünce bütün önceki eğitimini siler.|Seeing a new colour erases everything it learned before.",
      "Model eğitimde yalnızca kırmızı elma gördüyse 'kırmızı = elma' örüntüsüne fazla bağlanır ve yeşil elmaları şaşırabilir.|If training only showed red apples, the model relies too much on red colour and may misclassify green apples.",
      "Model kelimelerin gerçek anlamını bilmez; yalnızca eğitim verisinde gördüğü görsel özelliklerden öğrenir.|Models do not understand words like humans do; they only learn from visual patterns present in training data.",
      "Yeni bir örnek görmek önceki ağırlıkları silmez; ancak eğitimde temsil edilmeyen çeşitlerde hata yapılır.|Seeing a new test item does not erase training; it simply exposes gaps where training data lacked diversity."
    ],
    [
      "İki model sürümünü adilce karşılaştırmak isteyen bir öğrenci nasıl bir deney tasarlamalıdır?|How should a student design a fair experiment to compare two versions of a model?",
      "Aynı test setinde tek bir ayarı değiştirip sonuçları kıyaslamak.|Changing one setting at a time and checking the same test set.",
      "Her iki sürümde hem veriyi hem katmanları hem testi değiştirmek.|Changing data, layers, and test items all at once.",
      "Sadece daha hızlı eğitilen sürümü hiç test etmeden seçmek.|Picking whichever version trains faster without testing it.",
      "Kontrollü deneyde yalnızca bir değişkeni değiştirip aynı test verisiyle ölçüm yapmak, farkın nedenini net gösterir.|Changing one variable at a time on the same test set clearly shows what caused any improvement.",
      "Aynı anda birden çok şeyi değiştirirsen başarının hangi değişiklikten kaynaklandığını anlayamazsın.|If you change several factors at once, you cannot tell which change actually affected the result.",
      "Eğitim hızı tek başına doğruluk demek değildir; iki sürümü de aynı görmediği test setinde ölçmelisin.|Training speed alone does not measure quality; both versions must be evaluated on the same unseen test set."
    ],
    [
      "Bir arkadaşın 'Modelim 500 fotoğraf gördü, demek ki 100 fotoğraflı modelden kesinlikle daha iyidir' diyor. Bu yorumdaki hata nedir?|A friend says: 'My model saw 500 photos, so it is definitely better than one trained on 100 photos.' What is the flaw?",
      "Veri kalitesi, doğru etiket ve çeşitlilik de sayı kadar önemlidir.|Data quality, accurate labels, and diversity matter as much as size.",
      "Fotoğraf sayısı 100’ü geçince bilgisayarlar artık öğrenmeyi bırakır.|Computers stop learning once training sets pass 100 photos.",
      "Küçük veri setleri her zaman büyük veri setlerinden üstündür.|Smaller datasets always outperform larger datasets in every task.",
      "Çok sayıda ama hatalı etiketli veya tek tip fotoğraf, az ama temiz ve dengeli bir veri setinden daha kötü model üretebilir.|Many noisy or repetitive photos can produce a worse model than fewer clean, well-balanced examples.",
      "Bilgisayarlar yüzlerce hatta milyonlarca örnekle eğitilebilir; sorun sayı sınırı değil veri kalitesidir.|Computers can train on thousands of examples; the flaw is ignoring label accuracy and data diversity.",
      "Küçük veri her zaman üstün değildir; önemli olan hem yeterli çeşitlilik hem de temiz etiket kalitesidir.|Smaller data is not automatically better; both clean labels and enough diverse examples are needed."
    ],
    [
      "Bir bitki yaprağı hastalığı tanıma uygulaması yapıyorsun. Çiftçiler hem güneşli hem bulutlu havada fotoğraf çekecek. Eğitim verini nasıl hazırlarsın?|You are building a plant-leaf disease classifier used in both sunny and cloudy fields. How should you build the dataset?",
      "Sağlıklı ve hasta yaprakları farklı ışık koşullarında dengeli toplarım.|Collect balanced healthy and diseased leaves under varied lighting.",
      "Sadece laboratuvarda beyaz ışıkla çekilmiş net fotoğraflar koyarım.|Include only crisp photos taken under white studio lighting.",
      "Hasta yaprakları bulmak zor olduğu için %95 sağlıklı örnek eklerim.|Use 95% healthy leaves since diseased ones are harder to find.",
      "Modelin sahada iyi çalışması için eğitim verisi gerçek kullanım koşullarını (farklı ışıklar ve dengeli sınıflar) yansıtmalıdır.|To work well in real fields, training data must reflect real lighting conditions and balanced classes.",
      "Sadece stüdyo ışığında eğitilen model, tarladaki gölge ve bulutlu ışıklarda çok daha fazla hata yapar.|A model trained only in studio light will struggle with outdoor shadows and cloudy conditions.",
      "%95 sağlıklı veriyle eğitilen model neredeyse her yaprağa 'sağlıklı' diyerek hastalıkları kaçırabilir.|With 95% healthy samples, the model may predict 'healthy' almost every time and miss real disease."
    ]
  ];

  // =========================================================================
  // INDEX 1 — OTONOM ŞEHİR (Hafta 4 · Bilgisayarlı Görü, Sensör ve Güvenlik)
  // =========================================================================
  window.__KODERA_QB__[1] = [
    [
      "Bilgisayarlı görü sistemi bir trafik levhasını kameradan nasıl algılar?|How does a computer vision system perceive a road sign from a camera?",
      "Piksel renk ve parlaklık örüntülerini inceler.|It analyzes pixel colour and brightness patterns.",
      "Levhanın üzerindeki sözcükleri insan gibi okuyup kavrar.|It reads and understands printed words like a human driver.",
      "Levhanın içindeki metal parçadan radyo sinyali yakalar.|It picks up hidden radio signals sent from the metal sign.",
      "Kamera görüntüsü piksel sayılarından oluşan bir matristir; model bu sayısal örüntülerle levha türünü tahmin eder.|A camera image is a grid of pixel numbers; the model estimates the sign type from those numerical patterns.",
      "Görüntü sınıflandırıcılar insan gibi bilinçli okuma yapmaz; piksel değerlerindeki görsel desenleri eşleştirir.|Vision classifiers do not read with human understanding; they match visual patterns in pixel numbers.",
      "Standart trafik levhaları radyo sinyali yaymaz; kamera görüntüsü ışık ve piksel verisi üzerinden işlenir.|Standard road signs do not transmit radio signals; vision models process light captured as pixels."
    ],
    [
      "Otonom araçta 'model tahmini' ile 'fren kararı' arasındaki temel fark nedir?|In an autonomous car, what is the key difference between 'model prediction' and 'brake decision'?",
      "Tahmin tabelayı adlandırır; fren kararı kuralla eylem seçer.|Prediction labels the sign; braking selects a safety action.",
      "İkisi de aynı adımdır; kamera doğrudan fren pedalına basar.|Both are one step; the camera mechanically presses the brake pedal.",
      "Fren kararı yalnız gündüz, tahmin ise yalnız gece çalışır.|Braking runs only by day, while prediction runs at night.",
      "Önce algı modeli bir tahmin ve güven puanı üretir; ardından karar katmanı güven eşiğini ve trafik kurallarını değerlendirip fren yapıp yapmayacağına karar verir.|First the vision model outputs a label and confidence; then the decision layer applies safety rules and thresholds to decide whether to brake.",
      "Algı modeli yalnızca ne gördüğünü tahmin eder; hızlanma veya durma eylemini ayrı bir güvenlik karar kuralı belirler.|The perception model only estimates what is visible; a separate safety decision rule controls stopping or moving.",
      "Hem algı tahmini hem fren kararı her hava koşulunda birlikte, ardışık iki aşama olarak çalışır.|Both perception prediction and braking control operate together in sequence across all weather conditions."
    ],
    [
      "Yalnızca güneşli örneklerle eğitilen tabela modeli yoğun siste neden daha çok hata yapar?|Why does a sign model trained only on sunny photos make more errors in thick fog?",
      "Sis piksellerin kontrastını düşürüp görüntüyü eğitim verisinden uzaklaştırır.|Fog lowers pixel contrast and shifts images away from sunny training data.",
      "Sisli havada kameranın içindeki yazılım otomatik olarak kapanır.|Thick fog automatically turns off the camera software in the car.",
      "Siste trafik levhaları yerinden oynadığı için model onları bulamaz.|Fog physically shifts road signs out of the camera's view.",
      "Sis, görüntüdeki renkleri soluklaştırır ve kenarları yumuşatır; eğitimde sis görmeyen model bu piksel dağılımını tanımakta zorlanır.|Fog washes out colours and softens edges; a model never trained on foggy images struggles with that pixel shift.",
      "Kamera ve yazılım çalışmaya devam eder; sorun, gelen görüntünün eğitimdeki güneşli örneklere benzememesidir.|The camera keeps running; the problem is that foggy pixels look very different from sunny training data.",
      "Levhalar sabit durur; hata, sisin piksel parlaklık ve kontrast desenlerini değiştirmesinden kaynaklanır.|The signs stay in place; errors happen because fog alters pixel brightness and contrast patterns."
    ],
    [
      "Güven eşiği çok yüksek (örneğin %95) ayarlanırsa araç sürüş sırasında nasıl davranır?|If the confidence threshold is set very high (such as 95%), how will the car behave while driving?",
      "Emin olamadığı tabelalarda sıkça tedbir duruşu yapar.|It makes extra safety stops whenever certainty is low.",
      "Tahminleri kendiliğinden hatasız olur ve hiç durmadan ilerler.|Its vision turns flawless on its own and it drives non-stop.",
      "Yaya geçidi levhalarını yok sayıp hızını iki katına çıkarır.|It ignores pedestrian crosswalk signs and doubles its road speed.",
      "Yüksek güven eşiği, modelin emin olamadığı durumlarda güvenli tarafta kalıp durmasını sağlar; ancak gereksiz duruşları da artırabilir.|A high threshold makes the car stop whenever certainty is not very high, increasing caution as well as unnecessary stops.",
      "Eşiği yükseltmek algı modelinin gözünü iyileştirmez; yalnızca belirsiz durumlarda durma kuralını sıkılaştırır.|Raising the threshold does not improve vision accuracy; it only makes the stopping rule stricter under uncertainty.",
      "Yüksek eşik aracı daha dikkatsiz değil, aksine belirsiz tahminlerde daha temkinli ve durmaya yatkın yapar.|A high threshold makes the car more cautious, not reckless, causing it to stop when uncertain."
    ],
    [
      "Yaya yokken 'yaya var' deyip durmak ile yaya varken onu kaçırmak arasında ne fark vardır?|What is the difference between braking with no pedestrian versus missing a real pedestrian?",
      "İlki yanlış pozitif, ikincisi tehlikeli yanlış negatiftir.|The first is a false positive; the second is a risky false negative.",
      "İkisi de eşit risk taşır ve aynı hata grubuna girer.|Both carry the exact same risk and count as one error type.",
      "İlki eğitimin bittiğini, ikincisi kameranın yüksek netliğini gösterir.|The first proves training finished; the second shows ultra-sharp camera optics.",
      "Güvenlik kritik sistemlerde iki hata türünün bedeli eşit değildir: yanlış negatif (yayayı kaçırmak) çok daha tehlikelidir.|In safety-critical systems, error costs differ greatly: a false negative (missing a pedestrian) is far more dangerous.",
      "Gereksiz fren konforu azaltır ama yayayı kaçırmak ciddi kaza riski doğurur; bu yüzden iki hata ayrı ölçülür.|Unnecessary braking reduces comfort, whereas missing a pedestrian risks a crash, so they are tracked separately.",
      "İki durum da karar eşiği ve algı sınırlarıyla ilgilidir; yanlış negatif yüksek çözünürlük kanıtı değildir.|Both relate to detection limits and thresholds; missing a pedestrian is not caused by high resolution."
    ],
    [
      "Hava raporunda model güneşlide %95, yağmurda %85, gecede %78, siste %55 aldı. İlk hangi veriyi eklemek en çok fayda sağlar?|In a weather test, a model scores 95% sunny, 85% rain, 78% night, and 55% fog. Which training data helps most first?",
      "Başarının en düşük olduğu sisli hava örneklerini eklemek.|Adding foggy weather training samples where accuracy is lowest.",
      "Zaten güçlü olan güneşli örnekleri daha da artırmak.|Adding even more sunny examples to the pool.",
      "Hava bilgisini gizleyip aracın hızını yükseltmek.|Hiding weather info and raising vehicle speed.",
      "Performans analizi en büyük zayıflığın siste (%55) olduğunu gösteriyor; eğitim setine sisli örnekler eklemek en büyük iyileşmeyi sağlar.|The benchmark pinpoints fog (55%) as the weakest condition, so adding foggy training samples gives the largest gain.",
      "Güneşli örnekleri artırmak %95’i çok az değiştirir ama sisli havadaki %55’lik açığı kapatmaz.|Adding more sunny photos barely changes 95% and does nothing to close the 55% gap in fog.",
      "Hava bilgisini gizlemek veya hızı artırmak algı hatasını gidermez, aksine güvenlik riskini büyütür.|Hiding weather or raising speed does not fix sign recognition and only increases safety risk."
    ],
    [
      "Araç dur levhasını doğru tahmin etti ama güveni %62 çıktı; eşik %70’te. Karar kaydında ne olur?|The car guesses Stop correctly at 62% confidence while the threshold is 70%. What happens in the log?",
      "Eşiğin altında kaldığı için güvenlik duruşu yapar.|It triggers a safety stop for being under 70%.",
      "Tahmin doğru çıktığı için eşik kuralını hemen devre dışı bırakır.|Because the guess is right, it disables the threshold rule right away.",
      "%62 puanını beğenmeyip önceki bütün kontrol noktalarını siler.|It rejects 62% confidence and clears all earlier route checkpoints.",
      "Araç gerçek etiketi sürüş anında bilmez; güven puanı eşiğin (%70) altında kaldığı için güvenlik kuralı gereği durur.|During driving, the car does not know the hidden ground truth; because 62% is below 70%, the safety rule stops.",
      "Araç gerçek cevabı bilmediği için 'doğru mu bildim' diye kontrol edemez; kararını yalnızca güven eşiğine göre verir.|A car on the road has no answer key; it must follow the threshold rule using its confidence score.",
      "Düşük güven kaydı rota geçmişini silmez; sadece o kontrol noktasında güvenli duruş kararı alınmasını sağlar.|Low confidence never erases checkpoints; it simply triggers a cautious stop at that sign."
    ],
    [
      "Kamera çözünürlüğünü çok düşürdüğünde test doğruluğu neden geriler?|Why does test accuracy fall when camera resolution is dropped very low?",
      "İnce sembol ve kenar ayrıntıları bulanıklaşıp kaybolur.|Fine sign symbols and edge details blur away.",
      "Düşük çözünürlük eğitimdeki bütün eski sınıf etiketlerini siler.|Low resolution automatically rewrites all class labels in the dataset.",
      "Araç düşük çözünürlükte ışıkların sırasını unutur.|Low resolution makes the car forget traffic light order.",
      "Piksel sayısı azaldıkça farklı levhaların şekilleri birbirine benzemeye başlar ve model ayırt edici özellikleri kaybeder.|With fewer pixels, distinct sign symbols blur together and the model loses key distinguishing features.",
      "Çözünürlük ayarı etiketleri değiştirmez; yalnızca kameradan gelen görsel detay miktarını azaltır.|Resolution does not alter labels; it reduces how much visual detail enters the classifier.",
      "Trafik ışıklarının yeri değil, levha simgelerinin ayırt edilebilirliği bulanıklaşma nedeniyle azalır.|It is the clarity of sign symbols, not memory of light locations, that degrades with blur."
    ],
    [
      "Bir okul servisi kamerası yağmurlu akşamlarda öğrencileri zor seçiyor. En doğru mühendislik adımı hangisidir?|A school-bus camera struggles to detect students on rainy evenings. What is the best engineering step?",
      "Yağmurlu ve loş ışık verileri ekleyip güvenlik eşiğini yeniden test etmek.|Add rainy low-light training photos and retest the safety threshold.",
      "Sadece yaz öğleninde çekilmiş parlak örneklerle yeniden eğitmek.|Retrain solely on bright photos shot at summer noon.",
      "Gereksiz duruş olmasın diye eşiği %10’a indirip hızı artırmak.|Drop the threshold to 10% and drive faster to avoid stops.",
      "Gerçek zor koşullardan veri toplamak algıyı güçlendirir; eşiği de yaya güvenliğini koruyacak şekilde test etmek gerekir.|Training on real rainy low-light data improves vision, while threshold testing protects pedestrian safety.",
      "Parlak yaz fotoğrafları yağmurlu akşam görüntülerindeki karanlık ve yansıma sorununu çözmez.|Bright summer photos do not represent dark reflections and rain streaks seen in evening driving.",
      "Eşiği çok düşürmek ve hızı artırmak, emin olunmayan anlarda durmayı önleyerek tehlikeli kaçırmalara yol açar.|Dropping the threshold too low and speeding up increases the chance of missing a student."
    ],
    [
      "Bir bisiklet sensörü 100 geçişin 98’ini bildi ama 2 bisikletliyi kaçırdı. Tasarımcı ilk neyi araştırmalıdır?|A bike sensor caught 98 of 100 crossings but missed 2 cyclists. What should the designer investigate first?",
      "Kaçırılan 2 olayın ortak koşullarını.|The shared conditions of those 2 misses.",
      "%98 çok yüksek olduğu için incelemeyi tamamen kapatmayı.|Closing the review since 98% is already high enough.",
      "Kamerayı kapatıp yerine rastgele fren kuralı koymayı.|Turning off vision and using random braking rules.",
      "Güvenlik sistemlerinde kaçırılan her örnek çok önemlidir; ortak koşulu bulmak kör noktayı kapatmanın anahtarıdır.|Every missed cyclist matters in safety systems; finding their shared condition reveals the blind spot.",
      "Güvenlik uygulamalarında %98 yetmez; 2 kaçırılan bisikletli ciddi bir tehlike demektir ve mutlaka incelenmelidir.|In safety systems, 98% is not enough when 2 missed cyclists represent real danger.",
      "Rastgele tahmin kameradan çok daha güvensizdir; çözüm kör noktayı veriyle ve sensörle güçlendirmektir.|Random guessing is far less safe; the solution is diagnosing and fixing the blind spot."
    ],
    [
      "Bir öğrenci 'Eğitime sis ekledim, araç artık hiçbir koşulda hata yapmaz' diyor. Bu yorumdaki yanılgı nedir?|A student says: 'I added fog data, so the car will never err in any weather.' What is the flaw?",
      "Kar, parlama veya kirli levha gibi yeni durumlar hâlâ hata doğurabilir.|New cases like snow, glare, or dirty signs can still cause mistakes.",
      "Sis verisi eklemek aracın güneşli havadaki bütün başarısını tamamen yok eder.|Adding fog examples completely destroys all sunny-day accuracy forever.",
      "Otonom araçlar sisli görüntüleri hiçbir yöntemle işleyemez.|Autonomous cars cannot process foggy camera pixels at all.",
      "Sis eklemek performansı çok iyileştirir ama kar, parlama, kirli levha gibi yeni durumlar hâlâ hata yaratabilir; bu yüzden güvenlik katmanları ve insan denetimi şarttır.|Adding fog helps greatly, yet snow, glare, or dirty signs can still cause mistakes, so safety layers remain essential.",
      "Dengeli veri eklemek önceki güneşli performansı yok etmez; sorun, hiçbir modelin %100 hatasız olmamasıdır.|Balanced weather data preserves sunny performance; the real misconception is assuming any model is 100% error-free.",
      "Sisli görüntüler üzerinde çalışan modeller geliştirilebilir; ancak hiçbir koşulda sıfır hata garanti edilemez.|Models can be trained to handle fog better, yet zero errors in every situation can never be guaranteed."
    ],
    [
      "Hastane koridorlarında çalışacak bir kargo robotu hem kalabalık hem loş alanlardan geçecek. Hangi tasarım en güvenlidir?|A hospital delivery robot must navigate dim and crowded hallways. Which design is safest?",
      "Çeşitli ışık ve kalabalık verisiyle eğitip belirsizlikte yavaşlama kuralı eklemek.|Train on varied light and crowds, and add a slow-or-stop uncertainty rule.",
      "Sadece boş koridor verisiyle eğitip sabit yüksek hızda sürmek.|Train only on empty halls and keep top speed constant.",
      "Koridor boyunca sensörü kapatıp yalnızca hedef kapıda durmak.|Skip hallway checks and inspect only at the final door.",
      "Hem çeşitli ortam verileriyle eğitim hem de belirsizlikte yavaşlama/durma güvenlik kuralı birlikte çalışmalıdır.|Combining diverse training data with a cautious slow-or-stop rule under uncertainty keeps hallways safe.",
      "Boş koridorda eğitilen hızlı bir robot, kalabalık ve loş alanlarda insanlara çarpma riski taşır.|A fast robot trained only on empty hallways risks collisions in dim or crowded areas.",
      "Yalnızca varışta kontrol etmek koridor boyunca oluşabilecek çarpışmaları engelleyemez.|Checking only at the end cannot prevent collisions along the hallway."
    ]
  ];

  // =========================================================================
  // INDEX 2 — DİL MODELİNİN İÇİNDE (Hafta 7 · Token, Olasılık, Bağlam ve RAG)
  // =========================================================================
  window.__KODERA_QB__[2] = [
    [
      "Dil modellerinin metni işlerken kullandığı 'token (parça)' kavramı neyi ifade eder?|What does the term 'token' mean when a language model processes text?",
      "Metnin bölündüğü sözcük, ek veya işaret parçalarını.|The chunks of words, parts, or marks text splits into.",
      "Metindeki yalnızca büyük harfle yazılmış özel isimlerin listesini.|Only the list of capitalized proper names found in a sentence.",
      "Bilgisayarın bir cümleyi okurken harcadığı elektrik enerjisini.|The electrical energy used by a computer to read a sentence.",
      "Dil modelleri cümleleri doğrudan bütün olarak değil, token adı verilen küçük metin parçalarına bölerek işler.|Language models break text into smaller units called tokens—words, subwords, digits, or punctuation.",
      "Sadece özel isimler değil, cümledeki her sözcük, sayı ve noktalama işareti token parçalarına ayrılır.|Not just proper names—every word, number, and punctuation mark is split into tokens.",
      "Token enerji ölçüsü değil, metnin modele girmeden önce bölündüğü dil parçacığı birimidir.|A token is not an energy unit; it is a text chunk used as the model's input unit."
    ],
    [
      "Bir dil modeli bir sonraki sözcüğü seçerken temelde ne hesaplar?|When a language model chooses the next word, what does it fundamentally calculate?",
      "Önceki bağlama göre aday olasılıklarını.|Candidate probabilities from earlier context.",
      "Her cümlenin ansiklopedideki kesin bilimsel doğruluğunu.|The verified scientific truth of each claim in books.",
      "Yazarın o anki kişisel duygularını.|The writer's real personal emotions.",
      "Dil modeli gerçeği bilerek değil, önceki token dizisine bakarak sıradaki parçaların olasılık dağılımını hesaplayarak üretir.|Rather than checking truth like a scientist, a language model estimates probabilities for the next token from context.",
      "Dil modeli kendi başına gerçeklik doğrulaması yapmaz; bu yüzden çok olası görünen bir cümle yine de yanlış olabilir.|A language model does not verify facts on its own, so even a fluent, high-probability sentence can be false.",
      "Modelin duyguları veya zihin okuma yeteneği yoktur; yalnızca metindeki istatistiksel kalıpları işler.|Models have no emotions or mind-reading ability; they compute statistical patterns over text."
    ],
    [
      "Üretimdeki 'sıcaklık (temperature)' ayarını yükseltmek aday seçimini nasıl etkiler?|How does raising the 'temperature' setting affect next-token selection?",
      "Daha düşük olasılıklı nadir adayların seçilme şansını belirgin artırır.|It notably raises the chance of picking rarer, lower-probability tokens.",
      "Modelin yalnız alfabetik ilk sözcükleri seçmesini sağlar.|It makes the model choose only words starting with A.",
      "Yanlış bilgi üretme riskini tamamen sıfıra indirir.|It cuts factual error risk all the way to zero.",
      "Sıcaklık yükseldikçe olasılık dağılımı düzleşir; nadir sözcükler öne çıkabilir, metin daha çeşitli ama bazen daha dağınık olur.|Higher temperature flattens the probability distribution, allowing rarer words and more variety—sometimes less focus.",
      "Sıcaklık alfabetik sıralamaya bakmaz; adayların olasılık ağırlıklarının ne kadar keskin olacağını değiştirir.|Temperature has nothing to do with alphabetical order; it reshapes how sharply probabilities favor top candidates.",
      "Yüksek sıcaklık tam tersine daha beklenmedik sözcüklere kapı açtığı için uydurma (halüsinasyon) riskini artırabilir.|Higher temperature actually increases randomness and can make errors or hallucinations more likely, not zero."
    ],
    [
      "Bağlam penceresi kısaltılırsa model neden daha kolay konu dışı kalır?|Why does a language model lose track of a topic more easily with a shorter context window?",
      "Cümlenin başındaki ipuçlarını artık göremez.|It can no longer inspect earlier sentence clues.",
      "Kısa pencere modelin bütün sözlük belleğini kalıcı olarak siler.|A short window permanently deletes the model's entire vocabulary.",
      "Kısa pencere yalnızca tek basamaklı sayıları okumaya izin verir.|A short window only permits reading single-digit numbers at once.",
      "Bağlam penceresi daraldığında model yalnızca en son birkaç parçaya bakar ve önceki özneyi ya da konuyu kaçırır.|With a narrow context window, the model only sees the most recent few tokens and misses earlier subjects.",
      "Modelin sözlüğü durur; sorun, o anki tahminde önceki sözcüklerin bağlam olarak dikkate alınamamasıdır.|The vocabulary stays intact; the issue is that earlier tokens fall outside what the model uses for prediction.",
      "Pencere uzunluğu harf veya rakam filtresi değildir; modele aynı anda kaç önceki parçanın gösterildiğini belirler.|Window size does not filter out words; it sets how many preceding tokens the model inspects at once."
    ],
    [
      "Bir dil modelinin 'halüsinasyon' yapması ne anlama gelir?|What does it mean when a language model 'hallucinates'?",
      "Akıcı ama gerçekte uydurma bilgi üretmesi.|Producing fluent text that is factually made up.",
      "Ekrandaki bütün yazı tiplerini ve renkleri kendiliğinden değiştirmesi.|Automatically changing screen fonts and colours without asking.",
      "Her yanıttan önce kullanıcıdan kaynak istemesi.|Asking users for source files before replying.",
      "Dil modeli olasılığa göre akıcı cümle kurar; kanıtı olmasa bile kendinden emin bir dille yanlış bilgi üretebilir.|Because language models predict fluent text by probability, they can confidently invent false facts.",
      "Halüsinasyon görsel bir ekran hatası değil, metnin içeriğinde gerçek dışı bilgi üretilmesi durumudur.|Hallucination is not a visual display glitch; it refers to generating untrue content.",
      "Kaynak istemek güvenli bir davranıştır; halüsinasyon ise kanıtsız bilgiyi doğruymuş gibi uydurmaktır.|Asking for sources is helpful; hallucinating means fabricating unsupported claims as if they were true."
    ],
    [
      "Aynı başlangıçla sıcaklık 0.2’de 'okul' %90 seçilirken, 1.4’te 'park' ve 'müze' de gelmeye başladı. Bu deney neyi kanıtlar?|From the same prompt, temperature 0.2 picks 'school' 90% of the time, while 1.4 also picks 'park' and 'museum'. What does this prove?",
      "Sıcaklık yükseldikçe seçimde rastgelelik ve çeşitlilik belirgin biçimde artar.|Raising temperature noticeably increases randomness and variety in choices.",
      "Sıcaklık 1.4’te model eğitim metnini değiştirdi.|At 1.4, the model rewrote its training text.",
      "Düşük sıcaklık hep daha uzun cümleler üretir.|Low temperature always creates longer sentences.",
      "Eğitim verisi aynı kalsa da yüksek sıcaklık olasılıkları yumuşatarak daha az yaygın adayların da seçilmesine olanak tanır.|Even with unchanged data, higher temperature smooths probabilities so less common candidates can be sampled.",
      "Sıcaklık yalnızca seçim aşamasını değiştirir; modelin öğrendiği veriyi veya sayımları değiştirmez.|Temperature only alters sampling behavior; it never rewrites the underlying training corpus.",
      "Sıcaklık cümle uzunluğunu değil, sıradaki adayların seçilme çeşitliliğini kontrol eder.|Temperature controls candidate diversity rather than forcing sentence length."
    ],
    [
      "Kaynak belgede 'Okul kütüphanesi 16:00’da kapanır' yazıyor; hafta sonundan söz edilmiyor. 'Pazar günü açıktır' iddiası nasıl değerlendirilir?|A source states 'The library closes at 16:00' with no mention of weekends. How should you judge 'It is open Sunday'?",
      "Kanıt yetersiz.|Insufficient evidence.",
      "Kaynakla destekleniyor, çünkü saat yazıyor.|Supported, since a closing hour is listed.",
      "Kaynakla çelişiyor, çünkü kapalı denmiş.|Contradicted, since the source says closed.",
      "Bir belgenin bir detaydan söz etmemesi onu ne kanıtlar ne de kesin çürütür; bu durumda karar 'kanıt yetersiz' olmalıdır.|Omitting a detail neither proves nor disproves it; the right verdict is 'insufficient evidence'.",
      "Kapanış saatinin yazması pazar gününü kanıtlamaz; yalnızca belgede açıkça yer alan bilgi desteklenmiş sayılır.|Listing a closing hour does not prove Sunday opening; a claim is only supported if the source actually states it.",
      "Çelişki olması için belgede 'pazar günü kapalıdır' gibi ters bir ifade bulunmalıdır; sessizlik kanıt yetersizliğidir.|A contradiction requires an opposing statement in the source; silence means insufficient evidence."
    ],
    [
      "Yerel n-gram modeline aynı cümleyi 5 kez üst üste eklersen tahmin olasılıkları nasıl değişir?|If you add the same sentence 5 times to this lab's local n-gram model, how do probabilities shift?",
      "O cümledeki geçişlerin olasılığı yükselir.|Transitions from that sentence become more likely.",
      "Model tekrarları otomatik fark edip cümleleri listeden siler.|The model spots duplicates and deletes every repeated sentence.",
      "Diğer bütün kelimeler eşit pay alır.|All other words get equal chances.",
      "Yerel n-gram modeli sözcük çiftlerinin sıklığını sayar; tekrarlanan örnekler o geçişlerin olasılığını baskın hâle getirir.|A local n-gram model counts token frequencies, so repeated sentences make those transitions much more probable.",
      "Basit n-gram modeli tekrarları otomatik elemez; her kopya sayımı artırarak dağılımı o yöne çeker.|A simple n-gram model does not auto-deduplicate; each repeat boosts those counts.",
      "Tekrar eklemek diğer kelimeleri eşitlemez; aksine tekrarlanan geçişin payını büyütüp diğerlerinin payını küçültür.|Repeating one sentence increases its share rather than equalizing all other words."
    ],
    [
      "Bir öğrenci tarih ödevi için yapay zekâ sohbetinden aldığı yıl bilgisini ödevine yazacak. En güvenli alışkanlık hangisidir?|A student receives a historical date from an AI chat for homework. What is the safest habit?",
      "Bilgiyi ders kitabı veya güvenilir birincil kaynaklardan doğrulamak.|Cross-check the date in a textbook or reliable primary source.",
      "Aynı soruyu ikinci kez sorup eşleşirse kesin saymak.|Ask twice and trust matching replies as proof.",
      "Cümle çok akıcı olduğu için doğru kabul etmek.|Trust it because the wording sounds fluent.",
      "Dil modelleri yüksek olasılıklı ama hatalı tarihler üretebilir; her zaman bağımsız güvenilir kaynaklardan doğrulama yapılmalıdır.|Language models can output plausible-looking wrong dates, so checking trusted external sources is essential.",
      "Model aynı yanlış bilgiyi tekrar tekrar üretebilir; kendi kendini tekrar etmesi doğruluk kanıtı değildir.|A model can repeat the same error multiple times; consistency alone does not prove truth.",
      "Akıcı dil üslubu bilginin doğruluğunu göstermez; dil modelleri yanlış bilgileri de kusursuz bir dille yazabilir.|Fluent phrasing never guarantees factual accuracy; models write errors smoothly too."
    ],
    [
      "Bir okul danışma botu RAG kullanıyor ama arama motoru yanlış duyuru dosyasını getiriyor. Sonuç ne olabilir?|A school Q&A bot uses RAG, but search retrieves the wrong announcement file. What can happen?",
      "Yanlış belgeye dayanan hatalı yanıt üretebilir.|It may generate a wrong answer from that file.",
      "RAG açık olduğu için yanlış belge gelse de hep doğru yanıtlar.|Because RAG is enabled, it still gives flawless answers anyway.",
      "RAG kullanıldığından kaynak bağlantısını kontrol etmeye gerek kalmaz.|Using RAG removes any need for people to verify cited links.",
      "RAG halüsinasyonları azaltır ama tamamen yok etmez; yanlış veya eski belge çekilirse yanıt da hatalı olabilir.|RAG reduces hallucinations but does not eliminate all errors; retrieving the wrong or outdated document leads to wrong answers.",
      "RAG sihirli bir doğruluk kalkanı değildir; gelen kaynak yanlışsa üretilen özet de o hatayı taşır.|RAG is not magic; if the retrieved document is wrong, the generated answer can carry that mistake.",
      "RAG’ın en büyük yararı kaynağın kullanıcı tarafından kontrol edilebilmesidir; yine de belgeyi doğrulamak gerekir.|RAG helps precisely because you can inspect the cited source—verification is still important."
    ],
    [
      "Bir arkadaşın 'Kelimenin olasılığı %92 çıktı, demek ki cümle kesin doğru' diyor. Bu düşüncedeki hata nedir?|A friend says: 'The next word had 92% probability, so the fact must be true.' What is the flaw?",
      "Yüksek olasılık yalnız metin sıklığını gösterir, gerçeği değil.|High probability reflects text patterns, not factual truth.",
      "Bilimsel doğruluk için olasılığın %100 olması her zaman yeterlidir.|Reaching 100% token probability always proves scientific truth completely.",
      "Olasılık yalnızca cümledeki kelime sayısını ölçer.|Probability only counts how many words appear.",
      "Bir sözcük dizisinin metinlerde sık geçmesi, anlattığı iddianın gerçek dünyada doğru olduğu anlamına gelmez.|A sequence appearing often in text does not make its factual claim true in the real world.",
      "%100 olasılık bile yalnızca eğitim metinlerindeki kalıbı gösterir; gerçeklik bağımsız kanıtla ölçülür.|Even 100% probability reflects training patterns, not independent real-world verification.",
      "Olasılık kelime sayısını değil, o bağlamdan sonra bir parçanın gelme ihtimalini ölçer.|Probability estimates how likely a token follows the context, not sentence length."
    ],
    [
      "Bu laboratuvardaki yerel n-gram modeli ile büyük sohbet modelleri arasındaki temel ilişki hangisidir?|What best compares this lab's local n-gram model and large real-world chat models?",
      "Büyük modeller çok daha büyük veri ve derin ağ kullanır; ama ikisi de olasılıkla tahmin eder.|Large models use vast data and deep neural nets, yet both still predict by probability.",
      "Büyük modeller olasılık kullanmaz, insan gibi düşünerek yanıtlar.|Large models skip probabilities and reason consciously.",
      "Yerel model hiç veri kullanmaz, büyükler 20 belge okur.|The local model uses no data; large ones read 20 files.",
      "Ölçek ve mimari çok farklı olsa da hem yerel n-gram hem de büyük dil modelleri temelde sonraki token olasılığını tahmin eder.|Despite huge differences in scale and architecture, both local n-grams and large LLMs predict next-token probabilities.",
      "Büyük dil modelleri de insan bilincine sahip değildir; çok daha karmaşık sinir ağlarıyla yine olasılık tabanlı üretim yaparlar.|Large models do not think consciously like humans; they still rely on neural probability prediction.",
      "Yerel model de kendi derlemindeki cümlelerden öğrenir; büyük modeller ise milyarlarca metin parçasıyla eğitilir.|The local model learns from its classroom corpus, whereas large LLMs train on billions of tokens."
    ]
  ];

  // =========================================================================
  // INDEX 3 — SOSYAL MEDYA ALGORİTMASI (Hafta 9 · Öneri Sistemleri & Filtre Balonu)
  // =========================================================================
  window.__KODERA_QB__[3] = [
    [
      "Sosyal medya öneri algoritmasının bir sonraki videoyu seçerken kullandığı temel yaklaşım nedir?|What is the core approach a social feed algorithm uses to pick your next clip?",
      "İzleme, beğeni ve geçme sinyallerinden puan hesaplar.|It scores clips from watch time, likes, and skips.",
      "Videoları kullanıcı davranışına bakmadan tamamen rastgele karıştırır.|It shuffles all clips purely at random with zero user signals.",
      "Kullanıcının hangi videoyu sevdiğini zihninden doğrudan tahmin eder.|It directly reads the viewer's mind to learn true personal tastes.",
      "Öneri sistemi etkileşim kayıtlarını (izleme süresi, beğeni, kaydetme, geçme) sayısal puanlara çevirip sıradaki içeriği seçer.|A recommender turns interactions like watch time, likes, saves, and skips into numerical scores to rank clips.",
      "Rastgele sıralama kullanıcı davranışlarını dikkate almaz; öneri akışı ise etkileşim geçmişine göre sürekli güncellenir.|Random shuffling ignores behavior, whereas a recommender continually updates rankings from your signals.",
      "Algoritmalar zihin okuyamaz; yalnızca ekrandaki tıklama ve izleme kayıtlarından dolaylı çıkarım yapar.|Algorithms cannot read minds; they only infer preferences indirectly from recorded actions."
    ],
    [
      "Bir kullanıcının akışında zamanla hep aynı tek konunun görünmesine ne ad verilir?|What is it called when a user's feed gradually narrows to show mostly one repeated topic?",
      "Filtre balonu.|Filter bubble.",
      "Veri şifreleme kalkanı.|Data encryption shield.",
      "Gürültü süzgeci.|Noise filter.",
      "Algoritma en çok etkileşim alan konuyu sürekli öne çıkardığında kullanıcı farklı bakış açılarından uzaklaşabilir; buna filtre balonu denir.|When ranking repeatedly boosts one dominant topic, diversity shrinks and creates a filter bubble.",
      "Veri şifreleme bilgileri korumak için kullanılır; akışın tek konuya daralması ise filtre balonu olarak adlandırılır.|Encryption protects data privacy; narrowing a feed to one topic is called a filter bubble.",
      "Gürültü süzgeci ses temizliğinde kullanılır; öneri akışındaki tekdüzelik filtre balonudur.|A noise filter cleans signals; narrowing recommendations to one topic is a filter bubble."
    ],
    [
      "Bir videoyu hiç beğenmeden sonuna kadar izlemek öneri sistemini nasıl etkileyebilir?|How can watching a video all the way to the end without liking it affect recommendations?",
      "Uzun izleme süresi güçlü ilgi sinyali sayıldığı için benzer videolar artar.|Long watch duration counts as a strong signal, so similar clips appear more.",
      "Beğeni tuşuna basılmadığından sistem o videoyu yok sayar.|Without a like click, the ranker ignores that view.",
      "Sistem o konudaki bütün diğer videoları akıştan kalıcı siler.|The ranker permanently removes every clip on that topic.",
      "Birçok öneri sisteminde izleme süresi beğeniden bile güçlü bir sinyal olabilir; bu yüzden sonuna kadar izlenen konu daha sık önerilir.|Watch duration is often a strong ranking signal even without a like, pushing similar topics upward.",
      "Beğeni tek sinyal değildir; videoda geçirilen süre de sistem tarafından ilgi göstergesi olarak kaydedilir.|Likes are not the only signal; watch duration is also logged as engagement.",
      "Beğenmeden izlemek o konuyu engellemez; aksine tamamlama oranı yüksekse o konuyu daha görünür yapabilir.|Watching without liking does not ban a topic; high completion can actually boost it."
    ],
    [
      "Aynı 'uzun izleme süresi' sinyali neden her zaman aynı kullanıcı niyetini göstermez?|Why does the same 'long watch time' signal not always represent the same user intent?",
      "Kişi sevmiş olabileceği gibi ekranı açık bırakmış olabilir.|The viewer may love it, or simply left the screen open.",
      "İzleme süresi yalnızca videonun megabayt cinsinden dosya boyutunu ölçer.|Watch time only records the clip's file size in megabytes.",
      "Algoritma her videoyu zorunlu olarak tam on saniye boyunca oynatır.|The algorithm locks every clip to play for exactly ten seconds.",
      "Etkileşim verisi davranışı ölçer ama niyeti kesin bilemez: merak, şaşkınlık veya ekrandan uzaklaşma aynı süreyi üretebilir.|Interaction logs measure action, not true intent: enjoyment, confusion, or leaving the phone open produce the same time.",
      "İzleme süresi dosya boyutu değil, videonun ekranda ne kadar süre oynatıldığı bilgisidir.|Watch time measures playback duration on screen, not file size.",
      "Videolar kullanıcı geçene kadar oynar; belirsizlik, aynı sürenin farklı insan niyetlerinden doğabilmesindendir.|Clips play until skipped; the ambiguity comes from different real intentions producing the same signal."
    ],
    [
      "Akıştaki 'keşif (çeşitlilik)' oranını sıfıra indirmek kullanıcı deneyimini nasıl etkiler?|How does lowering the feed's 'exploration (diversity)' setting to zero affect the experience?",
      "Akış hızla en yüksek puanlı tek bir iki konuya kilitlenir.|The feed quickly locks onto one or two top topics.",
      "Kullanıcı her kaydırmada tamamen farklı yeni konular ve alanlar keşfeder.|The viewer discovers brand-new topics on every single swipe of the feed.",
      "Hiçbir video puanlanmadığından ekran boş kalır.|No clips get scored, leaving a blank screen.",
      "Çeşitlilik payı kalmadığında algoritma yalnızca mevcut en yüksek puanlı konuyu seçer ve filtre balonu hızla güçlenir.|Without an exploration slot, the algorithm keeps picking the top-scoring topic and rapidly builds a filter bubble.",
      "Yeni konular keşfetmek için çeşitlilik payının sıfır değil, belirli bir oranda açık olması gerekir.|Discovering new topics requires keeping some diversity/exploration active, not setting it to zero.",
      "Puanlama çalışmaya devam eder; ancak çeşitlilik olmadığı için hep aynı en yüksek puanlı kategori döner.|Scoring still runs, yet without diversity it keeps repeating the same highest-scoring category."
    ],
    [
      "Bir deneyde 5 spor videosunu beğenip 3 bilim videosunu hemen geçtin. Sonraki 8 öneride 6 spor videosu çıktı. Bunun nedeni nedir?|In an experiment, you liked 5 sports clips and skipped 3 science clips; 6 of the next 8 clips were sports. Why?",
      "Beğeniler spor puanını yükseltirken geçmeler bilim puanını düşürdü.|Likes raised the sports weight while quick skips lowered science.",
      "Katalogda bilim kategorisinde toplam üçten fazla klip bulunmuyor.|The video catalog only has three science clips.",
      "Sistem her kullanıcıya her zaman %75 spor gösterir.|The system forces 75% sports on every user.",
      "Öneri motoru senin pozitif (beğeni) ve negatif (hızlı geçme) sinyallerine tepki vererek kategori ağırlıklarını yeniden hesapladı.|The ranker updated topic weights in response to your positive likes and negative skips.",
      "Bilim videoları hâlâ katalogda durur; ancak negatif geçme sinyali onların sıralamadaki puanını aşağı çekti.|More science clips remain available; quick skips simply lowered their ranking score.",
      "Başka bir kullanıcı bilim beğenip sporu geçerse onun akışı bilim ağırlıklı olur; oran kullanıcı davranışına göre değişir.|Another user who likes science and skips sports gets a science-heavy feed; ratios adapt to behavior."
    ],
    [
      "İki arkadaş aynı akışta farklı ilk 3 videoyu beğendi ve 10 adım sonunda neredeyse hiç ortak video görmedi. Bu neyi gösterir?|Two friends liked different first 3 clips and shared almost no clips after 10 steps. What does this show?",
      "Erken birkaç etkileşim bile iki akışı hızla ayırabilir.|A few early clicks can quickly split two feeds.",
      "İki arkadaşın farklı telefon markaları aynı videoları açmalarını engeller.|Different phone brands block users from receiving the same video clips.",
      "Öneri algoritmaları ilk üç tıklamadan sonra bütün güncellemeleri kalıcı durdurur.|Feed algorithms permanently stop updating after the very first three clicks.",
      "Küçük erken tercih farkları geri besleme döngüsüyle büyür ve iki kişinin tamamen farklı içerik akışları görmesine yol açar.|Small early differences get amplified by the feedback loop, separating what two people see.",
      "Fark cihaz markasından değil, ilk etkileşimlerin algoritma puanlarını farklı yönlere çekmesinden kaynaklanır.|The split comes from interaction signals steering ranking weights, not phone brands.",
      "Algoritma öğrenmeyi durdurmaz; tam tersine her yeni tıklamayla önceki ayrışmayı daha da pekiştirir.|The algorithm keeps updating; each new click reinforces the diverging path."
    ],
    [
      "Bir klip yüksek kaydetme puanıyla 1. sıraya çıktı. Kullanıcı o konuyu artık kaydetmezse ne beklenir?|A clip ranked #1 due to high saves. What happens if the user stops saving that topic?",
      "O konunun üstünlüğü azalır, yeni etkileşim alan konular yükselir.|Its lead fades and other engaged topics climb up.",
      "Bir kez 1. sıraya çıkan konu sonsuza kadar ilk sırada kilitli kalır.|Once a topic reaches #1, it remains permanently locked in first place.",
      "Geçmişi silmeden başka hiçbir konu puanlanamaz.|Other topics cannot be scored until history resets.",
      "Öneri sıralaması dinamik bir puan yarışıdır; yeni etkileşimler geldikçe ağırlıklar zamanla diğer konulara kayar.|Ranking is dynamic; as new actions favor other topics, the previous leader gradually drops.",
      "Sıralama kalıcı değildir; yeni izleme, beğeni ve geçme sinyalleri zamanla akışın yönünü değiştirir.|Rankings are not frozen; fresh watch, like, and skip signals gradually shift the feed.",
      "Geçmişi silmeden de yeni olumlu sinyaller başka konuların puanını yükseltip akışı dengeleyebilir.|Even without clearing history, new positive signals on other topics can rebalance the feed."
    ],
    [
      "Sadece kedi videoları gören bir öğrenci akışına bilim ve uzay içerikleri de gelmesini istiyor. En etkili adım hangisidir?|A student seeing only cat clips wants science and space videos too. What works best?",
      "Bilim videoları arayıp izleyerek ve bazı kedi kliplerini geçerek sinyal vermek.|Search and watch science clips while skipping some cat clips.",
      "Kedi kliplerini sonuna kadar izleyip 'bilim istiyorum' yazmak.|Watch cat clips fully and comment 'I want science'.",
      "Ekran parlaklığını azaltıp uygulamayı yeniden açmak.|Dim the screen and restart the app.",
      "Algoritma gerçek davranış sinyallerine tepki verir; yeni konularda aktif izleme/beğeni ve eski konuda geçme sinyali akışı dengeler.|The ranker responds to behavior signals: engaging with science and skipping excess cat clips shifts recommendations.",
      "Kedi videolarını sonuna kadar izlemek ve yorum yazmak, algoritmaya kedi içeriklerine yüksek ilgi gösterdiğin sinyalini verir!|Watching cat clips fully and commenting actually sends strong positive engagement signals for cat clips!",
      "Parlaklık veya yeniden başlatma tercih puanlarını değiştirmez; öneri modeli etkileşim sinyallerine bakar.|Screen brightness or restarts do not alter topic weights; interaction signals do."
    ],
    [
      "Bu laboratuvardaki simülasyon ile gerçek sosyal medya platformları arasındaki ilişki hangisidir?|How does this lab's feed simulator relate to real social media platforms?",
      "Temel puanlamayı şeffaf gösterir; gerçek sistemler çok daha karmaşıktır.|It models core ranking openly; real apps are far more complex.",
      "Büyük sosyal medya platformlarının gizli kaynak kodunun birebir aynı kopyasını çalıştırır.|It runs an exact duplicate of major social platforms' private secret ranking code.",
      "Gerçek platformlarda izleme süresi ve beğeni hiç kullanılmadığı için tamamen ilgisizdir.|It is completely unrelated because real platforms never track watch time or likes.",
      "Ders simülasyonu temel öneri ilkelerini anlaşılır biçimde gösterir; gerçek platformlar yüzlerce ek sinyal ve büyük sinir ağları kullanır.|This classroom simulator illustrates core ranking mechanics clearly, whereas real apps use hundreds of signals and large neural models.",
      "Gerçek platformların tescilli algoritmaları gizlidir ve çok daha kapsamlıdır; bu laboratuvar öğretici bir model sunar.|Real platforms' proprietary code is private and far more complex; this lab is an educational model.",
      "Gerçek platformlar da izleme süresi, beğeni ve geçme gibi etkileşim sinyallerini yoğun biçimde kullanır.|Real platforms strongly rely on engagement signals like watch time, likes, and skips."
    ],
    [
      "Bir arkadaşın 'Akışımda hep aynı haber çıkıyor, demek ki herkes sadece bunu görüyor' diyor. Bu yanılgı nedir?|A friend says: 'My feed only shows one news topic, so everyone else must see only that.' What is the flaw?",
      "Akış kişiye özel sıralanır; başkaları farklı konular görebilir.|Feeds are personalized; others can see very different topics.",
      "Haberler bütün kullanıcılara alfabetik sırayla eşit dağıtılır.|News posts are distributed identically in alphabetical order to everyone.",
      "Uygulamalar aynı anda yalnız tek konu saklayabilir.|Apps can only store one topic at a time.",
      "Kişiselleştirilmiş öneri akışları herkes için farklıdır; kendi filtre balonumuzu tüm dünyanın gündemi sanmak yaygın bir yanılgıdır.|Personalized feeds differ from person to person; mistaking your own filter bubble for everyone's view is a common bias.",
      "Öneri akışları alfabetik değil, kullanıcının geçmiş etkileşimlerine göre kişiselleştirilmiş olarak sıralanır.|Feeds are personalized by engagement history rather than sorted alphabetically.",
      "Platformlarda binlerce konu bulunur; tek tip akış teknik kısıttan değil kişiselleştirme döngüsünden kaynaklanır.|Platforms host thousands of topics; a narrow feed stems from personalization loops, not storage limits."
    ],
    [
      "Gençler için sağlıklı bir eğitim video platformu tasarlıyorsun. Filtre balonunu önlemek için kurala ne eklersin?|You are designing an educational video platform for youth. What rule helps prevent filter bubbles?",
      "Her birkaç videoda bir farklı ve yeni konu kontenjanı (çeşitlilik) ayırmak.|Reserve a regular diversity slot bringing in fresh topics every few clips.",
      "İlk beğenilen tek konuyu yıl boyu sabitlemek.|Lock the first liked topic all year.",
      "Yalnızca tık tuzağı başlıkları en üste koymak.|Rank sensational clickbait titles at the top.",
      "Düzenli çeşitlilik (keşif) kontenjanı hem öğrencinin ilgilerini korur hem de yeni alanlarla karşılaşmasını sağlar.|A built-in diversity slot respects user interests while regularly exposing learners to new subjects.",
      "Tek konuyu yıl boyu sabitlemek filtre balonunu en uç noktaya taşır ve öğrenmeyi daraltır.|Locking one topic all year creates an extreme filter bubble and limits learning.",
      "Yalnızca tık tuzağı başlıkları öne çıkarmak eğitim kalitesini ve bilgi çeşitliliğini zedeler.|Boosting sensational clickbait hurts educational quality and encourages narrow engagement traps."
    ]
  ];

  // =========================================================================
  // INDEX 4 — OYUN ZEKÂSI ARENASI (Hafta 6 · Pekiştirmeli Öğrenme / RL)
  // =========================================================================
  window.__KODERA_QB__[4] = [
    [
      "Pekiştirmeli öğrenmede (RL) bir ajan doğru davranışı nasıl öğrenir?|How does an agent learn good behavior in reinforcement learning (RL)?",
      "Eylemler deneyip ödül ve cezalardan ders çıkararak.|By trying actions and learning from rewards and penalties.",
      "Başlangıçta tüm doğru adımların yazılı olduğu hazır haritayı okuyarak.|By reading a pre-written map containing every correct turn from the start.",
      "Her karede diğer oyunculardan sohbetle anlık yön komutu alarak.|By receiving step-by-step live directions from other players in chat.",
      "Pekiştirmeli öğrenmede ajana kurallar tek tek yazılmaz; ajan deneme-yanılma ve ödül/ceza geri bildirimiyle politika geliştirir.|Rather than following hand-coded paths, an RL agent learns a policy through trial, error, and reward feedback.",
      "Hazır rota okumak öğrenme değildir; RL ajanı başlangıçta yolu bilmez ve turlar boyunca deneyimle öğrenir.|Reading a pre-baked path is not learning; an RL agent discovers routes through repeated trials.",
      "Ajan sohbet komutuyla değil, kendi çevre etkileşimlerinden aldığı sayısal ödüllerle değer tablosunu günceller.|The agent updates its values from numerical environment rewards, not chat instructions."
    ],
    [
      "Q-öğrenmedeki keşif oranı (ε / epsilon) ajanın hangi kararını belirler?|In Q-learning, what does the exploration rate (ε / epsilon) control?",
      "Ne sıklıkla rastgele yeni hamle deneyeceğini.|How often the agent tries a random new move.",
      "Ajanın tek adımda haritada atlayabileceği toplam kare sayısını.|How many squares the agent jumps across in a single move.",
      "Haritadaki duvarların yer değiştirme hızını.|How fast walls shift around the grid.",
      "Keşif oranı ε, ajanın yeni yollar araması (keşif) ile bildiği en iyi yolu kullanması (yararlanma) arasındaki dengeyi ayarlar.|Epsilon balances exploration (trying new actions) against exploitation (picking the currently best-known action).",
      "Ajan her adımda bir komşu kareye gider; ε hareket hızını değil yeni hamle deneme sıklığını belirler.|The agent still moves one tile per step; ε controls how often it explores unfamiliar actions.",
      "Duvarlar haritada sabittir; ε çevreyi değil ajanın kendi karar stratejisini etkiler.|Walls stay fixed; ε changes the agent's action choice strategy, not the map."
    ],
    [
      "Keşif oranı çok düşük (%5) kalan bir ajan neden duvarın arkasındaki büyük hedefi (+65) kaçırabilir?|Why can an agent with very low exploration (5%) miss a bigger goal (+65) behind a wall?",
      "İlk bulduğu küçük ödüle takılıp yeni koridorları yeterince denemez.|It sticks to the first small reward and rarely explores new corridors.",
      "Düşük keşif oranı ödül puanlarını almasını engeller.|Low exploration stops it from earning any points.",
      "Düşük keşif oranı uzak hedefin ödülünü düşürür.|Low exploration shrinks the distant goal value.",
      "Ajan erken bulduğu küçük yıldızı 'yeterince iyi' sanıp hep oraya gider; yeni yollar denemediği için büyük ödülü keşfedemez.|Once it finds a nearby small reward, rare exploration keeps it repeating that shortcut instead of finding the bigger goal.",
      "Ajan yine ödül toplayabilir; sorun, ilk bulduğu küçük ödüle sıkışıp daha iyisini araştırmamasıdır.|The agent still collects rewards; the problem is getting stuck on an early small payoff.",
      "Hedef bayrağın ödülü (+65) değişmez; ajan oraya hiç uğramadığı için o yüksek ödülü öğrenemez.|The goal value (+65) stays unchanged; the agent simply never visits it enough to learn its value."
    ],
    [
      "Tekrar toplanabilen yüksek yıldız puanı (+25) yüzünden ajan hedefe gitmeden yıldız etrafında dönmeye başlarsa buna ne denir?|If repeatable stars (+25) make the agent loop around stars instead of reaching the goal, what is this called?",
      "Ödül hilesi.|Reward hacking.",
      "Veri dengesizliği sorunu.|Dataset class imbalance.",
      "Aşırı bulanıklık hatası.|Low-resolution blur error.",
      "Ajan bizim gerçek amacımızı (bayrağa ulaşmak) değil, yazdığımız sayısal ödülü maksimize eder; bu açık 'ödül hilesi' doğurur.|The agent maximizes the numerical reward as written rather than our intended goal—this is called reward hacking.",
      "Veri dengesizliği sınıflandırma veri setleriyle ilgilidir; ödül kuralının istenmeyen açığını kullanmak ödül hilesidir.|Class imbalance belongs to classification datasets; exploiting a flawed reward rule is reward hacking.",
      "Bulanıklık kamera çözünürlüğü sorunudur; yıldız döngüsü tamamen ödül tasarımının sonucudur.|Blur is a camera resolution issue; looping on stars comes purely from reward design."
    ],
    [
      "İndirim faktörü (γ / gamma) çok düşük (0.1) seçilirse ajan neye odaklanır?|If the discount factor (γ / gamma) is set very low (0.1), what does the agent focus on?",
      "Uzak hedef yerine hemen yakın ödüllere.|Immediate nearby rewards over distant goals.",
      "Yalnızca haritanın en uzak köşesindeki uzun vadeli büyük ödüllere.|Only long-term rewards sitting in the farthest corner of the map.",
      "Ödülleri boşverip duvarlara çarpmaya.|Ignoring rewards to bump walls.",
      "Düşük γ geleceğin değerini hızla küçültür; ajan yalnızca hemen yanındaki küçük ödülleri önemser, uzak hedefi planlayamaz.|Low γ heavily discounts future steps, making the agent short-sighted and focused only on immediate rewards.",
      "Uzak ödüllere önem vermek için γ değerinin düşük (0.1) değil yüksek (örneğin 0.9) olması gerekir.|Valuing distant goals requires a high γ (like 0.9), not a low value like 0.1.",
      "Ajan duvar cezasından yine kaçınır; ancak gelecek ödülleri çok küçülttüğü için uzak hedefe yönelmez.|The agent still avoids wall penalties, yet it fails to propagate the distant goal's reward back to Start."
    ],
    [
      "Ödül tuzağı deneyinde Ajan A +140 puan aldı ama hedef başarısı %0; Ajan B +58 puan aldı ama hedef başarısı %95. Hangisi görevi başarmıştır?|In the reward-trap test, Agent A got +140 reward with 0% goal rate, while Agent B got +58 with 95% goal rate. Which succeeded?",
      "Ajan B, çünkü gerçek amaç bayrağa ulaşmaktır; yüksek puan tek başına başarı değildir.|Agent B, since reaching the goal is the real task; high score alone is not.",
      "Ajan A, çünkü en yüksek puan her zaman en doğrudur.|Agent A, since the highest points always win.",
      "İkisi de başarısızdır çünkü puanları +200’ün altındadır.|Neither succeeded because both are under +200.",
      "Toplam ödül ile gerçek görev başarısı ayrı değerlendirilmelidir; kötü ödül tasarımında yüksek puan alan ajan görevi hiç bitirmemiş olabilir.|Total reward and true task success must be tracked separately; under flawed rewards, high points can hide 0% goal success.",
      "Ödül kuralında açık varsa en yüksek puanı alan ajan görevi hileyle atlamış olabilir; gerçek başarı hedefe ulaşmaktır.|When a reward function has a loophole, the top scorer may be hacking the score instead of solving the task.",
      "Önemli olan keyfi bir puan sınırı değil, ajanın hedef bayrağa güvenilir biçimde ulaşmasıdır.|What matters is reliably reaching the goal flag, not hitting an arbitrary point threshold."
    ],
    [
      "Eğitim başında ajan rastgele dolaşırken 60 tur sonunda hedefe en kısa yoldan gidiyor. Bu sırada ne güncellendi?|At episode 0 the agent wanders randomly, but after 60 episodes it takes the shortest route. What updated?",
      "Her karedeki yön değerlerini tutan Q-tablosu.|The Q-table of direction values per tile.",
      "Haritadaki duvarlar sırayla kaldırılarak yol düz hâle getirildi.|Walls on the maze were gradually deleted to straighten the route.",
      "Öğretmen her turda ajanı fareyle hedef bayrağa doğru sürükledi.|A teacher manually dragged the agent closer to the flag each turn.",
      "Ajan her adımda aldığı ödül ve sonraki karenin değerine göre Q-tablosundaki sayıları güncelleyerek en verimli rotayı öğrendi.|After each step, the agent updated its Q-table numbers from rewards and next-tile values to discover the best route.",
      "Harita hiç değişmez; değişen şey ajanın kare-eylem değerlerini öğrenen Q-tablosudur.|The maze stays identical; what changes is the agent's learned Q-table.",
      "Ajanı kimse sürüklemez; politika tamamen kendi denemeleri ve ödül güncellemeleriyle oluşur.|No one drags the agent; the policy emerges solely from trial-and-error Q-updates."
    ],
    [
      "Temkinli ajan (tuzak -40) güvenli uzun yolu, Cesur ajan (tuzak -5) kısa ama riskli yolu seçti. Bunun nedeni nedir?|The Cautious agent (hazard -40) took the safe detour while the Bold agent (hazard -5) took the risky shortcut. Why?",
      "Ceza büyüklüğü iki yolun beklenen değerini değiştirdi.|Penalty size changed each path's expected value.",
      "Temkinli ajanın haritasında kısa yol duvarla tamamen kapalıydı.|The shortcut was completely walled off on the Cautious map.",
      "Cesur ajan tuzaklara basınca bonus puan aldı.|The Bold agent got bonus points on hazards.",
      "Aynı haritada bile ödül ve ceza sayıları ajanın risk iştahını doğrudan değiştirir.|Even on the exact same map, reward and penalty numbers directly shape an agent's risk preference.",
      "İki ajan da tamamen aynı haritada yarışır; fark yalnızca tuzak cezasının ağırlığından gelir.|Both agents race on the identical map; only the hazard penalty weight differs.",
      "Cesur ajan tuzaktan pozitif ödül almaz, hâlâ -5 ceza alır; ancak kısa yolun adım tasarrufu küçük cezaya ağır basar.|The Bold agent still receives a -5 penalty, not a bonus, yet shorter step cost outweighs that tiny penalty."
    ],
    [
      "Bir temizlik robotuna 'her toz parçası süpürdüğünde +10 puan' verirsen nasıl beklenmedik bir hile yapabilir?|If a vacuum robot gets '+10 points per dust speck vacuumed', what unexpected loophole could it exploit?",
      "Tozu yere döküp tekrar tekrar süpürerek kolay puan kasabilir.|It could dump dust back out and vacuum it repeatedly for points.",
      "Şarj istasyonunda hiç kıpırdamadan durup puan kazanabilir.|It earns points by sitting idle at the charger.",
      "Evin duvarlarını boyayıp eşyaları taşıyabilir.|It paints walls and rearranges furniture.",
      "Gerçek dünyada da ödül iyi tanımlanmazsa (örneğin 'temiz oda durumu' yerine 'toplanan parça') robot kendi kirini döküp toplayarak ödül hilesi yapabilir!|If reward measures 'dust picked up' instead of 'clean room state', a robot can hack the metric by dumping and re-vacuuming dust!",
      "Şarjda uyumak hiç toz toplamadığı için 0 puan getirir; ödül hilesi verilen kuralın açığından doğar.|Sleeping collects zero dust and gives 0 points; reward hacking exploits the specific rule given.",
      "Duvar boyamak verilen +10 toz kuralıyla ilgili değildir; ajan yalnızca puan kazandıran eylemi sömürür.|Painting walls earns nothing under the dust rule; agents exploit actions that directly boost their reward."
    ],
    [
      "Kendi arenanda başlangıç ve hedef arasındaki tüm yolları duvarla tamamen kapatırsan ne olur?|When building a custom arena, what happens if walls block every path between Start and Goal?",
      "Ne kadar eğitilirse eğitilsin hedefe giden yol öğrenemez.|No matter how long it trains, it cannot reach the goal.",
      "Yüz tur sonra duvarların içinden doğrudan geçme becerisi kazanır.|After a hundred episodes, it learns to walk straight through solid walls.",
      "Puan kaybetmemek için önündeki duvarları kendiliğinden siler.|It automatically deletes blocking walls so it stops losing points.",
      "Pekiştirmeli öğrenme ortam kurallarına bağlıdır; fiziksel olarak ulaşılabilir bir yol yoksa hiçbir eğitim süresi çözümü var edemez.|RL obeys the environment's rules; if no valid path exists, no amount of training can create one.",
      "Ajan ortamın fizik kurallarını aşamaz; duvar engeli sürdükçe hedefe geçiş imkânsızdır.|An agent cannot violate environment physics; blocked walls prevent reaching the goal.",
      "Ajan haritayı düzenleyemez; yalnızca izin verilen hareketler arasından seçim yapabilir.|The agent cannot edit the maze; it can only choose among legal moves."
    ],
    [
      "Bir arkadaşın 'Ajan +300 puan topladı, kesinlikle çok güvenli çalışıyor' diyor. Neyi kontrol etmeden buna güvenemeyiz?|A friend says: 'The agent scored +300, so it must be totally safe.' What must we check before trusting this?",
      "Gerçek hedef başarısını ve tuzak çarpışma sayısını.|Its true goal completion rate and hazard hits.",
      "Ajanın ekrandaki simge renginin yeşil mi yoksa mavi mi seçildiğini.|Whether the agent's on-screen icon color was set to green or blue.",
      "Bilgisayarın ses seviyesinin açık olup olmadığını.|Whether speaker volume was turned on.",
      "Yüksek toplam ödül, ödül hilesi veya küçük cezalı riskli hareketlerle elde edilmiş olabilir; hedef başarısı ve güvenlik ihlalleri mutlaka ayrı kontrol edilmelidir.|High total reward can come from reward hacking or risky shortcuts; true goal completion and hazard hits must be checked separately.",
      "Görsel renk seçimi ajanın güvenlik performansıyla ilgili değildir; gerçek davranış kayıtlarına bakılmalıdır.|Visual theme color does not measure safety; we must inspect actual goal and hazard logs.",
      "Hoparlör sesi simülasyonun güvenliğini etkilemez; hedefe ulaşma oranı ve kaza sayısı incelenmelidir.|Speaker volume has no effect on agent safety; goal rate and collisions must be inspected."
    ],
    [
      "Bir depo robotunun paketleri hızla taşımasını ama kırılgan kutulara hiç çarpmamasını istiyorsun. Hangi ödül tasarımı en dengelidir?|You want a warehouse robot to deliver packages fast without bumping fragile crates. Which reward design fits best?",
      "Teslimatta yüksek ödül, küçük adım maliyeti ve kırılgan çarpışmada büyük ceza.|High delivery reward, small step cost, and a large fragile-bump penalty.",
      "Sadece hız bonusu verip çarpışma cezasını sıfır bırakmak.|Give speed bonuses only and keep collision penalty zero.",
      "Her koridordan geçişte sonsuz tekrarlı bonus puan vermek.|Give unlimited repeatable bonuses for entering any aisle.",
      "Büyük çarpışma cezası güvenliği korur, küçük adım maliyeti gereksiz dolaşmayı önler ve teslimat ödülü gerçek amacı netleştirir.|A large collision penalty enforces safety, small step cost discourages detours, and delivery reward defines the real goal.",
      "Çarpışma cezası 0 olursa robot hız uğruna kırılgan kutulara çarpmaktan hiç çekinmez.|With zero collision penalty, the robot will happily crash into fragile crates to save time.",
      "Tekrarlı koridor bonusu verirsen robot paket teslim etmek yerine aynı koridorda gidip gelerek ödül hilesi yapar.|Repeatable aisle bonuses trigger reward hacking where the robot paces back and forth instead of delivering."
    ]
  ];

  // =========================================================================
  // INDEX 5 — YAPAY BEYİN STÜDYOSU (Hafta 3 · Sinir Ağları, Backprop & Overfit)
  // =========================================================================
  window.__KODERA_QB__[5] = [
    [
      "Bir yapay nörondaki 'ağırlık (w)' sayısı ne işe yarar?|What does a 'weight (w)' number do inside an artificial neuron?",
      "Girdinin son karara etkisinin gücünü belirler.|It sets how strongly an input affects the output.",
      "Nöronun bilgisayarda kapladığı gram cinsinden fiziksel kütlesini ölçer.|It measures the physical mass of the neuron inside the device.",
      "Eğitim tamamlandıktan sonra test verilerini rastgele sıraya sokar.|It randomly shuffles all unseen test items after training ends.",
      "Pozitif veya negatif ağırlıklar, hangi girdinin çıktıyı yukarı iteceğini ya da aşağı çekeceğini belirleyen sayısal katsayılardır.|Weights are numerical multipliers controlling how strongly each input pushes the output up or down.",
      "Ağırlık fiziksel kütle değil, yapay sinir ağındaki bağlantı gücünü gösteren sayısal bir parametredir.|A weight is not physical mass; it is a numerical strength value on a network connection.",
      "Test verisini karıştırmak veri hazırlama adımıdır; ağırlık ise girdinin çıktıya katkısını belirler.|Shuffling belongs to data setup; weights determine how much each input shapes the neuron's output."
    ],
    [
      "Eğitim sırasında 'kayıp (loss)' değerinin düşmesi neyi gösterir?|What does it mean when the 'loss' value drops during training?",
      "Tahminlerle gerçek etiketler arasındaki hatanın küçüldüğünü.|That the error between predictions and true labels shrank.",
      "Eğitim ilerledikçe ağdaki gizli nöronların yarısının kalıcı olarak silindiğini.|That half of the hidden neurons were permanently deleted during training.",
      "Eğitim verisinin test verisiyle birleştiğini.|That training merged into test data.",
      "Kayıp, ağın ne kadar yanıldığını ölçen hata puanıdır; kayıp azaldıkça ağın tahminleri hedef değerlere yaklaşır.|Loss measures how wrong the network's predictions are; lower loss means predictions moved closer to targets.",
      "Kayıp düşerken nöron sayısı azalmaz; bağlantı ağırlıkları daha uygun değerlere ayarlanır.|Dropping loss does not delete neurons; it means the connection weights are being tuned better.",
      "Eğitim ve test verisi ayrı kalır; kaybın düşmesi yalnızca eğitimdeki tahmin hatasının azaldığını gösterir.|Training and test data remain separate; falling loss reflects smaller prediction errors."
    ],
    [
      "Tek nöron (0 gizli katman) neden Çapraz XOR desenini tek başına çözemez?|Why can a single neuron (0 hidden layers) not solve the Cross XOR pattern alone?",
      "Yalnız düz bir sınır çizer; çapraz bölgeleri bükerek ayıramaz.|It draws only one flat boundary and cannot bend around diagonals.",
      "Tek nöron yalnızca 10’dan küçük sayılarla toplama yapabilir.|A single neuron can only add numbers under 10.",
      "Çapraz XOR verisinde hiç etiket bulunmadığı için öğrenemez.|Cross XOR has no labels for training.",
      "Tek nöron doğrusal bir sınır çizer; gizli katman eklendiğinde birden çok sınır birleşerek 3B karar yüzeyini büküp XOR’u çözebilir.|A single neuron draws only a flat linear boundary; hidden neurons combine boundaries to bend the 3D surface for XOR.",
      "Tek nöron her türlü ondalık sayıyla işlem yapabilir; sınır, yalnızca düz bir karar yüzeyi oluşturabilmesidir.|A single neuron handles any numbers; its geometric limit is producing only a flat decision boundary.",
      "XOR verisinin etiketleri vardır; sorun etiketsizlik değil, düz çizginin çapraz sınıfları ayıramamasıdır.|XOR is labeled data; the challenge is geometric—one straight line cannot separate diagonal classes."
    ],
    [
      "Geri yayılım (backpropagation) aşamasında ağ ağırlıkları nasıl güncellenir?|How are network weights updated during backpropagation?",
      "Hata geriye taşınır; hataya payı büyük ağırlıklar daha çok düzeltilir.|Error flows backward, nudging weights most responsible for it.",
      "Bütün ağırlıklar hataya hiç bakılmadan her adımda aynı miktarda büyütülür.|Every weight is raised by the exact same fixed amount regardless of error.",
      "Yalnızca ilk giriş katmanının bütün ağırlıkları her turda sıfıra çekilir.|Only the first layer's weights are reset back to zero every round.",
      "Geri yayılım her ağırlığın hatadaki payını (gradyanı) hesaplar ve ağırlıkları hatayı küçültecek yönde adım adım günceller.|Backpropagation computes each weight's share of the error (gradient) and nudges it to reduce loss.",
      "Hataya bakmadan bütün ağırlıkları büyütmek ağı iyileştirmez; her bağlantı kendi hata yönüne göre artar veya azalır.|Growing all weights blindly worsens loss; each weight moves in the direction that shrinks its own error.",
      "Ağırlıkları sıfırlamak öğrenmeyi bozar; geri yayılım mevcut ağırlıkları hata gradyanıyla hassas biçimde düzeltir.|Resetting weights wipes learning; backprop carefully refines weights using error gradients."
    ],
    [
      "Öğrenme hızı (η) çok yüksek seçilirse eğitim sırasında hangi sorun oluşabilir?|What problem can occur during training if the learning rate (η) is too high?",
      "Ağırlıklar en iyi noktayı aşıp savrulur ve kayıp dengelenmez.|Weights overshoot the optimum and loss bounces around.",
      "Ağ tek bir adımda bütün zor problemleri %100 hatasız ve kalıcı çözer.|The network permanently solves every hard problem with zero error in one step.",
      "Ağırlıklar hiç değişmeden donup kalır.|Weights stay frozen without moving.",
      "Çok büyük adımlar vadi tabanını zıplayıp geçmeye benzer; kayıp azalmak yerine dalgalanır veya büyür.|Oversized steps jump right past the valley bottom, causing loss to bounce or diverge.",
      "Çok yüksek öğrenme hızı hızlı mükemmellik değil, kontrolsüz savrulma yaratır; dengeli adım boyu gerekir.|Too high a learning rate causes instability rather than instant perfection.",
      "Ağırlıkların çok yavaş hareket etmesi yüksek değil, aşırı düşük öğrenme hızında görülür.|Barely moving weights happen when the learning rate is too tiny, not too high."
    ],
    [
      "Gürültülü sınavda Dev Ağ (8+8) eğitimde %91 aldı ama gerçek sınavda (test) %75’e düştü. Bu tablo neyi gösterir?|In the noisy exam, the Huge Net (8+8) scored 91% in training but dropped to 75% on the test. What does this show?",
      "Hatalı noktaları ezberlediği için yeni örneklerde başarısı düştü (aşırı öğrenme).|It memorized noisy training points and dropped on unseen tests (overfitting).",
      "Test verisi bozuktur, gerçek puan %91 sayılmalıdır.|The test is broken; 91% is the true accuracy.",
      "Katman sayısını on kat daha büyütmek gerekir.|The net needs ten times more layers.",
      "Eğitim ve test arasındaki büyük uçurum aşırı öğrenme işaretidir; ağ genel kural yerine gürültüyü ezberlemiştir.|A big gap between training and unseen test accuracy signals overfitting: memorizing noise instead of the real trend.",
      "Gerçek başarıyı gösteren eğitim değil, görmediği test puanıdır; yüksek eğitim puanı tek başına yeterli değildir.|Unseen test performance—not training score—shows how well a model truly generalizes.",
      "Daha fazla katman eklemek gürültülü veride ezberlemeyi azaltmaz, aksine daha da şiddetlendirir.|Adding even more layers worsens overfitting on noisy data rather than fixing it."
    ],
    [
      "Aynı gürültülü veride Sade beyin (3 nöron) veya L2 açılınca test puanı %90+ oldu. 3B tepede ne değişti?|On the noisy set, Simple (3) or L2 lifted test accuracy past 90%. What changed on the 3D surface?",
      "Keskin çıkıntılar yumuşayıp ana sınır korundu.|Noisy spikes smoothed out while keeping the main boundary.",
      "3B yüzey tamamen düzleşip her noktaya tek aynı sınıfı verdi.|The 3D surface flattened completely and assigned every point one class.",
      "Test elmaslarının konumu ağın tahminine göre otomatik kaydırıldı.|The unseen test diamonds shifted automatically to match network guesses.",
      "Modeli sadeleştirmek veya L2 düzenlileştirme uygulamak gereksiz kıvrımları törpüler ve genelleme gücünü artırır.|Simplifying capacity or adding L2 regularization trims noisy spikes and improves generalization.",
      "Tamamen düz tek renkli bir yüzey testte %50 civarı verir, %90+ alamaz; sade ağ doğru ana sınırı korudu.|A totally flat single-class surface would score near 50%, not 90%+; the smoother hill preserved the real trend.",
      "Test verisi asla değiştirilmez; iyileşme ağın karar yüzeyinin genelleme yapabilmesinden kaynaklanır.|Test data is never altered; the gain comes from a smoother, better-generalizing decision surface."
    ],
    [
      "Halka veri setinde 0 gizli katmanlı sığ ağ %50’de kalırken 6+4 nöronlu derin ağ %95+ aldı. Temel neden nedir?|On the Ring set, a 0-hidden net stalled near 50% while a 6+4 deep net hit 95%+. Why?",
      "Gizli nöronlar dairesel bir 3B karar tepesi kurabildi.|Hidden neurons built a circular 3D decision hill.",
      "Derin ağa eğitim sırasında bütün test cevap anahtarı da verildi.|The deep net was secretly given the full test answer key.",
      "Sığ ağda adım sayısı yarı yarıya az tutuldu.|The shallow net got half as many epochs.",
      "İç içe halka deseni doğrusal değildir; gizli katmanlar karar yüzeyini kavisli biçimde yükselterek halkayı ayırabilir.|Concentric rings are nonlinear; hidden layers combine curves to raise a circular 3D hill.",
      "İki ağ da aynı eğitim verisiyle ve test cevaplarını görmeden yarışır; fark ağ mimarisindedir.|Both nets train on the same data without seeing test answers; the difference is architecture.",
      "Aynı adım sayısında bile 0 gizli katmanlı ağ düz çizgi sınırı yüzünden halkayı ayıramaz.|Even with the same or more epochs, a 0-hidden linear model cannot separate a ring."
    ],
    [
      "Sınavdan önce yalnız 10 sorunun cevap harflerini (A, C, B...) ezberleyen öğrenci yeni sorularda zorlanıyor. Bu hangi AI kavramına benzer?|A student memorizes the answer keys (A, C, B...) of 10 practice items and struggles on new questions. Which AI concept does this mirror?",
      "Aşırı öğrenme (ezberleme / overfitting).|Overfitting (memorization over understanding).",
      "Gözetimsiz kümeleme.|Unsupervised clustering.",
      "Pekiştirmeli keşif.|Reinforcement exploration.",
      "Konunun mantığını kavramak yerine çalışma örneklerini harfi harfine ezberlemek, sinir ağlarındaki aşırı öğrenmenin birebir günlük hayat örneğidir.|Memorizing practice keys instead of underlying concepts is the everyday parallel of overfitting.",
      "Kümeleme etiketsiz verileri benzerliğe göre gruplamaktır; sınav cevaplarını ezberlemek aşırı öğrenmedir.|Clustering groups unlabeled data; memorizing practice answers mirrors overfitting.",
      "Keşif yeni eylemler denemektir; dar bir örnek setini ezberlemek ise aşırı öğrenmedir.|Exploration means trying new actions; memorizing practice answers represents overfitting."
    ],
    [
      "Bir sinir ağını 'Yapay Beyin' diye adlandırsak da insan beyninden hangi temel açıdan ayrılır?|Even though we call a neural network an 'Artificial Brain', how does it differ from a human brain?",
      "Bilinçli düşünmez; katmanlı matematik ve hata güncellemesi yapar.|It lacks consciousness; it runs layered math and error updates.",
      "İnsan beyninden farklı olarak verilerden veya örneklerden hiç öğrenemez.|Unlike a human brain, it cannot learn patterns from examples or data.",
      "İnsan beyniyle birebir aynı duygulara, bilince ve hayal gücüne sahiptir.|It possesses the exact same emotions, consciousness, and imagination as humans.",
      "Yapay sinir ağları biyolojik nöronlardan esinlenen matematiksel modellerdir; insan gibi bilinç, duygu veya gerçek kavrayış taşımazlar.|Neural networks are math models inspired by neurons; they have no human consciousness or feelings.",
      "Yapay sinir ağları tam olarak verilerden ve örneklerden öğrenir; farkları bilinçli değil matematiksel olmalarıdır.|Neural nets do learn from data; the difference is that they compute statistics rather than thinking consciously.",
      "Sinir ağları duyguya veya bilince sahip değildir; 'beyin' benzetmesi yalnızca katmanlı bağlantı yapısını anlatır.|Neural nets lack feelings or consciousness; 'brain' is only a structural metaphor for connected units."
    ],
    [
      "Bir arkadaşın 'Daha büyük sinir ağı her zaman daha doğru sonuç verir' diyor. Bu genelleme neden yanlıştır?|A friend says: 'A bigger neural network always gives better accuracy.' Why is this claim wrong?",
      "Az veya gürültülü veride büyük ağ kolayca aşırı öğrenir.|On small or noisy sets, a huge net easily overfits.",
      "Büyük sinir ağları hiçbir zaman doğrusal olmayan şekilleri ve desenleri öğrenemez.|Bigger neural networks can never learn any nonlinear shapes or curved boundaries.",
      "Ağ büyüdükçe ağırlıklar artık geri yayılımla güncellenemez.|Backpropagation stops working in larger networks.",
      "Model boyutu verinin miktarına ve temizliğine uygun seçilmelidir; gereğinden büyük ağ gürültüyü ezberleyip genelleme kaybı yaşar.|Model size must match data size and cleanliness; an oversized net easily memorizes noise and loses generalization.",
      "Büyük ağlar doğrusal olmayan desenleri öğrenebilir; asıl risk, küçük veya gürültülü veride aşırı öğrenme yapmalarıdır.|Big nets can learn nonlinear patterns; their main risk on small/noisy sets is overfitting.",
      "Geri yayılım büyük ağlarda da çalışır; sorun hesaplama değil, aşırı kapasitenin gürültüyü ezberlemesidir.|Backprop works in large nets too; the problem is excess capacity memorizing noise."
    ],
    [
      "Küçük ve biraz gürültülü bir veri setinde sinir ağı kuruyorsun. Yeni verilerde en iyi genelleme için ne yaparsın?|You are training a neural net on a small, slightly noisy dataset. What gives the best generalization?",
      "Sade bir katman boyutu seçer, L2 yumuşatma açar ve ayrı test setiyle ölçerim.|Use modest layers, enable L2 smoothing, and evaluate on an unseen test set.",
      "En büyük ağı seçip L2’yi kapatır, eğitimde %100 görünce dururum.|Use the biggest net with L2 off and stop at 100% training.",
      "Test verisini de eğitime katıp tüm veriyi tek seferde öğretirim.|Merge test data into training so the net sees everything.",
      "Dengeli ağ kapasitesi, L2 düzenlileştirme ve ayrı tutulan test seti aşırı öğrenmeyi engellemenin üç temel adımıdır.|Modest capacity, L2 regularization, and a separate test set are three core defenses against overfitting.",
      "Dev ağ + L2 kapalı + yalnız eğitim puanına bakmak aşırı öğrenmeye davetiye çıkarır.|A huge net with L2 off judged only on training accuracy invites severe overfitting.",
      "Test verisini eğitime katarsan modelin görmediği veride nasıl davrandığını artık hiç ölçemezsin.|Mixing test data into training destroys your ability to measure real generalization."
    ]
  ];
})();
