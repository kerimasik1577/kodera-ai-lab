/*
 * Kodera AI Lab — Phase 5A Teacher Curriculum Pack 1 (Labs 0, 1, 2)
 *   [0] Model Atölyesi (Model Studio) — Week 1
 *   [1] Otonom Şehir (Autonomous City) — Week 4
 *   [2] Dil Modelinin İçinde (Inside an LLM) — Week 7
 *
 * All strings use Kodera's bilingual "TR|EN" convention.
 */
(function (root) {
  const T = (root.__KODERA_P5_TEACHER__ = root.__KODERA_P5_TEACHER__ || {});

  // ---------------------------------------------------------------------------
  // LAB 0 — MODEL ATÖLYESİ (Model Studio · Week 1)
  // ---------------------------------------------------------------------------
  T[0] = {
    labIdx: 0,
    slug: "training",
    week: 1,
    lesson: {
      title: "Model Atölyesi: Veri, Etiket ve Genelleme|Model Studio: Data, Labels & Generalisation",
      grade: "5–7",
      totalMin: 80,
      objectives: [
        "Gözetimli öğrenmede eğitim ve test verisinin rolünü ayırt etmek.|Distinguish the roles of training and test data in supervised learning.",
        "Veri dengesizliği ve yanlış etiketlemenin model hatasına etkisini deneyle göstermek.|Demonstrate experimentally how class imbalance and mislabelling affect model errors.",
        "Tek nesne güven puanı ile genel test doğruluğu arasındaki farkı yorumlamak.|Interpret the difference between single-item confidence and overall test accuracy."
      ],
      outcomes: [
        { id: "L0-O1", text: "Eğitim verisi ile görmediği test verisi arasındaki ayrımı açıklar.|Explains the split between training data and unseen test data." },
        { id: "L0-O2", text: "Yanlış etiketlerin ve sınıf dengesizliğinin sınıflandırma başarısını nasıl bozduğunu deneyle gösterir.|Demonstrates how wrong labels and class imbalance degrade classification performance." },
        { id: "L0-O3", text: "Özellik seçiminin (siluet yerine renk/doku sensörü) karışıklıkları nasıl azalttığını değerlendirir.|Evaluates how feature selection (colour/texture sensors over silhouette alone) reduces confusion." },
        { id: "L0-O4", text: "Tek bir nesnedeki güven puanı ile sınıf bazlı test başarısını ayırarak adil test tasarlar.|Separates single-item confidence from per-class test recall to design a fair test." }
      ],
      prerequisites: [
        "Yüzde (%) ve kesir okuma becerisi.|Reading percentages (%) and simple fractions.",
        "Günlük hayatta geri dönüşüm malzemelerini (plastik, cam, kâğıt, metal) tanıma.|Recognising everyday recycling materials (plastic, glass, paper, metal)."
      ],
      materials: [
        "Kodera AI Lab açık öğrenci cihazları (bilgisayar veya tablet).|Student devices running Kodera AI Lab (PC or tablet).",
        "Projektör veya akıllı tahta.|Projector or interactive whiteboard.",
        "A4 Model Atölyesi çalışma kâğıdı ve kalem.|Printed A4 Model Studio worksheet and pens."
      ],
      concepts: [
        "Gözetimli öğrenme|Supervised learning",
        "Eğitim ve test verisi|Training & test data",
        "Etiket (Label)|Label",
        "Özellik (Feature)|Feature",
        "Veri dengesizliği|Class imbalance",
        "Güven puanı vs. Doğruluk|Confidence vs. Accuracy"
      ],
      methods: [
        "Sorgulamaya dayalı öğrenme (Tahmin–Gözlem–Açıklama)|Inquiry-based learning (Predict–Observe–Explain)",
        "Rehberli simülasyon ve kontrollü A/B karşılaştırması|Guided simulation and controlled A/B comparison",
        "Eşli çalışma ve sınıf tartışması|Pair work and whole-class debrief"
      ],
      session1: [
        {
          min: 5,
          phase: "Dikkat Çekme & Günlük Hayat Problemi|Hook & Daily-Life Problem",
          teacher: "Okul bahçesindeki geri dönüşüm kutularının karıştığını gösteren senaryoyu sunar: 'Bir robot plastikle camı ayırabilir mi? Yanlış örneklerle eğitilirse ne olur?'|Presents a schoolyard recycling mix-up scenario: 'Can a robot separate plastic from glass? What happens if we train it with bad examples?'",
          student: "Günlük hayattan kendi gözlemlerini paylaşır ve robotun hangi ipuçlarına (şekil, renk, parlaklık, ağırlık) bakabileceğini tahmin eder.|Shares everyday observations and predicts which cues (shape, colour, shine, weight) the robot could use."
        },
        {
          min: 5,
          phase: "Ön Bilgileri Etkinleştirme|Activating Prior Knowledge",
          teacher: "3 ön bilgi sorusunu tahtada açar; kural tabanlı kodlama ile örneklerden öğrenme farkını kısaca karşılaştırır.|Displays 3 prior-knowledge prompts; briefly contrasts rule-based coding with learning from examples.",
          student: "Kısa sözlü yanıtlar verir; 'veri', 'etiket' ve 'özellik' sözcükleriyle ilgili ilk sezgilerini çalışma kâğıdına not alır.|Answers orally and jots initial intuitions about 'data', 'label', and 'feature' on the worksheet."
        },
        {
          min: 10,
          phase: "Kavram Öğretimi|Concept Instruction",
          teacher: "Model Atölyesi arayüzünü projeksiyonda gösterir; eğitim sepeti, etiketleme, siluet/sensör girdisi ve görmediği test bandı ayrımını açıklar.|Demonstrates the Model Studio UI on screen, highlighting training samples, labels, silhouette vs. sensor features, and the unseen test belt.",
          student: "Eğitim seti ile test bandının neden ayrı tutulması gerektiğini kendi sözleriyle özetler.|Summarises in own words why training samples and test belt items must stay separate."
        },
        {
          min: 15,
          phase: "Rehberli Simülasyon (Görev 1–2)|Guided Simulation (Missions 1–2)",
          teacher: "Öğrencileri önce dengesiz/az veriyle, sonra dengeli veriyle robotu eğitip test bandını çalıştırmaya yönlendirir; gruplar arasında dolaşarak ipucu verir.|Guides learners to train first with skewed/small data, then balanced data, and inspect per-class recall on the test belt while circulating.",
          student: "Örnekleri etiketler, modeli eğitir, test bandındaki sınıf bazlı yakalama oranlarını ve güven puanlarını kaydeder.|Labels items, trains the model, and logs per-class recall and confidence scores from the test belt."
        },
        {
          min: 5,
          phase: "Ara Değerlendirme|Mid-Lesson Check",
          teacher: "Tahtada '%95 doğruluk ama 5 metalin 0'ı bilindi' örneğini tartışır; 1. ders çıkarımlarını toplar.|Leads a quick check on '95% overall accuracy yet 0/5 metals caught' and collects Session 1 takeaways.",
          student: "Genel doğruluğun neden tek başına yetmediğini bir cümleyle söyler ve çalışma kâğıdının ilk sayfasını tamamlar.|States in one sentence why overall accuracy alone is insufficient and completes page 1 of the worksheet."
        }
      ],
      session2: [
        {
          min: 5,
          phase: "Tekrar & Bağlantı Kurma|Review & Reconnect",
          teacher: "Önceki dersin temel bulgusunu hatırlatır: etiket kalitesi, özellik seçimi ve dengeli dağılım.|Recaps key takeaways from Session 1: label quality, feature choice, and balanced class counts.",
          student: "Yanındaki arkadaşına bir dakika içinde 'güven puanı neden doğruluk değildir?' sorusunu açıklar.|Explains to a partner in one minute why single-item confidence is not accuracy."
        },
        {
          min: 10,
          phase: "Aşama 3 · Deney Rotası|Phase 3 · Inquiry Trail",
          teacher: "Öğrencilerin Model Atölyesi içindeki 'Deney Rotası' (metal kutu sayısı 1, 4, 8) kontrollü deneyini açmasını sağlar ve tahmin–kanıt döngüsünü izler.|Has students open the in-lab 'Experiment Trail' (metal can counts 1, 4, 8) and monitors the predict–evidence loop.",
          student: "Tahminini kaydeder, A ve B deneylerini çalıştırır, çubuk grafiği yorumlayıp transfer sorusunu yanıtlar.|Logs prediction, runs trials A and B, interprets the bar chart, and answers the transfer prompt."
        },
        {
          min: 15,
          phase: "Aşama 4 · Uygulama (Robotun Hatasını Bul)|Phase 4 · Hands-on (Debug the Sorter)",
          teacher: "Aşama 4 uygulamasını ('Robotun hatasını bul') başlatır; öğrencilerin yanlış etiketi bulup metal sayısını dengeleyerek 6/6 görmediği nesneyi doğru sınıflandırmasını destekler.|Launches Phase 4 hands-on ('Debug the sorter'); supports learners in fixing the mislabelled sample and balancing metals to classify 6/6 unseen items.",
          student: "3 en yakın komşu oylamasını inceler, yanlış etiketi düzeltir, metal örnek sayısını 4'e çıkarır ve sonuç tablosunu doldurur.|Inspects 3-nearest-neighbour votes, fixes the wrong label, balances metal count to 4, and records results."
        },
        {
          min: 5,
          phase: "Sonuçları Tartışma|Results Debrief",
          teacher: "İki farklı öğrenci grubunun verilerini karşılaştırır; siluet vs. sensör ve veri kalitesi üzerine 2 analiz sorusu yöneltir.|Compares logs from two student pairs and asks 2 analysis questions on features and data quality.",
          student: "Kendi deney verisini kanıt göstererek modelin neden hata yaptığını ve nasıl düzeldiğini savunur.|Uses own trial data as evidence to justify why the model failed and how it improved."
        },
        {
          min: 5,
          phase: "Çıkış Bileti & Kısa Test|Exit Ticket & Quick Check",
          teacher: "Çalışma kâğıdındaki çıkış biletini ve Kısa Test (A turu) uygulamasını başlatır; yanlışların 'Yanlışlarım' bölümüne işlendiğini hatırlatır.|Assigns the worksheet exit ticket and Quick Check Round A; notes that missed items appear in 'My Mistakes'.",
          student: "Çıkış biletini yazar, öz değerlendirmeyi işaretler ve Kısa Test'i tamamlar.|Completes the exit ticket, self-assessment, and Quick Check."
        }
      ],
      assessment: "Biçimlendirici: Deney Rotası kanıt notu + Aşama 4 6/6 hata ayıklama. Özetleyici: Kısa Test (12 soru) ve 5 ölçütlü Model Atölyesi analitik rubriği.|Formative: Inquiry Trail evidence note + Phase 4 6/6 debugging. Summative: 12-question Quick Check and 5-criterion analytic rubric.",
      differentiation: {
        support: "Görev 1'de sınıf başına 4'er dengeli örnek listesi verin; Aşama 4'te önce yalnızca 'Yanlış etiket' anahtarını değiştirip etkisini izletin.|Provide a starter count of 4 items per class; in Phase 4 toggle only the wrong-label switch first to isolate its effect.",
        core: "Dengesiz veri, yanlış etiket ve sensör geçişi deneylerinin tamamını A/B tablosuyla yürütüp kanıta dayalı açıklama yazdırın.|Run all imbalance, label-error, and sensor-switch trials with A/B tables and evidence-based explanations.",
        extension: "Sınıf içinden yeni bir sınıflandırma problemi (ör. bitki yaprağı hastalığı) için 4 sınıflı dengeli eğitim + test toplama protokolü tasarlattırın.|Have students design a balanced 4-class train/test data collection protocol for a new problem (e.g., plant leaf disease)."
      },
      closure: "Ana fikir pekiştirmesi: Yapay zekâ kalitesi yalnızca veri sayısına değil, etiket doğruluğuna, sınıf dengesine ve doğru özelliklere bağlıdır.|Key takeaway: AI quality depends not just on data volume, but on label accuracy, class balance, and informative features."
    },
    prep: {
      tech: [
        "Güncel Chrome, Edge, Firefox veya Safari tarayıcı (çevrimdışı tek dosya `index.html` ile de çalışır).|Modern Chrome, Edge, Firefox or Safari browser (also runs offline via single-file `index.html`).",
        "Kodera AI Lab'in yerel `localStorage` kaydı için tarayıcıda gizli pencere yerine normal profil kullanın.|Use standard browser profiles (not Incognito) so `localStorage` retains learner progress."
      ],
      tools: [
        "Öğrenci başına veya 2 öğrenciye 1 bilgisayar/tablet.|One PC/tablet per student or pair.",
        "Projeksiyon cihazı ve yazılı A4 çalışma kâğıtları.|Projector and printed A4 worksheets.",
        "İsteğe bağlı: 4 renkli kart (Plastik, Cam, Kâğıt, Metal) hızlı el kaldırma yoklaması için.|Optional: 4 coloured cards (Plastic, Glass, Paper, Metal) for quick checks."
      ],
      checklist: [
        "Kodera AI Lab canlı bağlantısı veya yerel dosyası açılıp Model Atölyesi test edildi.|Opened Kodera AI Lab and tested Model Studio.",
        "Öğrenci sınıf kodu (örn. 7A) Öğretmen Panelinde oluşturuldu.|Created class code (e.g. 7A) in Teacher Dashboard.",
        "A4 çalışma kâğıtları öğrenci sayısına göre basıldı (cevap anahtarı ayrı tutuldu).|Printed A4 student worksheets (answer key kept separate).",
        "Aşama 3 Deney Rotası ve Aşama 4 'Robotun hatasını bul' uygulaması kontrol edildi.|Verified Phase 3 Inquiry Trail and Phase 4 'Debug the sorter'."
      ],
      simulations: [
        "Model Atölyesi (Görev 1–4 + Test Bandı + Siluet/Sensör geçişi)|Model Studio (Missions 1–4 + Test Belt + Silhouette/Sensor toggle)",
        "Aşama 3 Deney Rotası (Plastik/Metal 10 kutu deneyi)|Phase 3 Inquiry Trail (10-can Plastic/Metal trial)",
        "Aşama 4 Uygulaması: Robotun Hatasını Bul (3-NN manyetik tepki)|Phase 4 Practice: Debug the Sorter (3-NN magnetic response)"
      ],
      seating: "Eşli çalışma için 2'şerli masa düzeni; tahta tüm öğrencilerden rahat görülebilmeli.|Paired desks (2 students per screen) with clear sightlines to the projector.",
      grouping: {
        individual: "Bireysel cihaz varsa her öğrenci kendi profiliyle veriyi etiketleyip Kısa Test'i bağımsız çözer.|With 1:1 devices, each learner labels samples and takes Quick Check independently.",
        group: "2'şerli eşlerde 'Veri Mühendisi' (ekranı yöneten) ve 'Kayıt Uzmanı' (A/B tablosunu tutan) rolleri 2. derste değişir.|In pairs, swap 'Data Engineer' (controls) and 'Lab Recorder' (A/B table) between Sessions 1 and 2."
      },
      troubleshooting: [
        { issue: "Öğrenci aynı nesneyi eğitimde görüp testte de ezber sandı.|Student confuses training items with test items.", fix: "Test bandının hiç gösterilmemiş nesnelerden oluştuğunu ve Aşama 4'te eğitim x değerleriyle test x değerlerinin farklı olduğunu gösterin.|Point out that the test belt uses unseen items and in Phase 4 no test x-value appears in training." },
        { issue: "Sayfa yenilenince ilerleme görünmüyor.|Progress missing after reload.", fix: "Gizli sekme kapalı olmalı ve üst sağdaki profil menüsünden aynı öğrenci takma adı seçilmelidir.|Ensure Private/Incognito mode is off and select the same nickname from the top-right profile menu." }
      ],
      offline: "Bilgisayarsız 'Sınıf Geri Dönüşüm Kâğıt Oyunu': Öğrencilere 12 nesne kartı dağıtın (8'i eğitim, 4'ü kapalı test zarfı). İlk turda 8 eğitim kartının 7'si plastik, 1'i yanlış etiketli metal olsun. Öğrenciler 'robot' rolüne girip sadece bu 8 karta bakarak 4 gizli test kartını tahmin etsin; sonra dengeli ve doğru etiketli 8 kartla 2. turu yapıp başarı farkını tahtaya grafiğe döksün.|Unplugged 'Paper Sorter Game': Hand out 12 object cards (8 training, 4 sealed test). Round 1 uses 7 plastic + 1 mislabelled metal; students play the 'robot' predicting the 4 sealed cards. Round 2 balances and corrects labels; chart the accuracy jump on the board."
    },
    questions: [
      {
        id: "L0-Q1", cat: "prior", bloom: "Hatırlama|Remember",
        step: "1. Ders · 5 dk Ön Bilgi|Session 1 · 5 min Prior Knowledge",
        q: "Bir geri dönüşüm kutusundaki plastik şişe ile cam şişeyi gözlerinle hangi ipuçlarına bakarak ayırırsın?|Which visual or physical clues help you tell a plastic bottle from a glass bottle?",
        expected: "Şeffaflık, parlaklık, ağırlık, kapak yapısı, ses ve malzeme dokusu gibi özelliklere bakarım.|I look at features like shine, transparency, weight, texture, sound, and cap shape.",
        alternatives: ["Rengine, şekline ve ne kadar ağır olduğuna bakarım.|I look at its colour, shape, and weight.", "Işığı yansıtma biçimine ve dokusuna bakarım.|I check how it reflects light and its texture."],
        incomplete: "Sadece şişe olmasına bakarım.|I just look at it being a bottle.",
        prompt: "İkisi de aynı boyda ve aynı renkte olsa, sadece dış şekline (siluetine) bakarak ayırabilir miydin?|If both had the exact same size and colour, could their outline alone separate them?",
        pedagogy: "Öğrencinin sezgisel ipuçlarını yapay zekâdaki 'özellik (feature)' kavramına bağlayın.|Bridge students' everyday cues to the AI concept of 'features'."
      },
      {
        id: "L0-Q2", cat: "prior", bloom: "Anlama|Understand",
        step: "1. Ders · 5 dk Ön Bilgi|Session 1 · 5 min Prior Knowledge",
        q: "Bir bilgisayara her kuralı tek tek yazmak yerine örnekler göstermek ne zaman daha kullanışlı olur?|When is showing examples to a computer more useful than writing every rule by hand?",
        expected: "Nesnelerin çok farklı şekil, renk ve ışık koşullarında göründüğü durumlarda her kuralı yazmak imkânsızlaşır; örneklerden desen öğrenmek daha etkilidir.|When objects vary across many shapes, colours, and lighting conditions, hand-coding every rule fails and learning patterns from examples works better.",
        alternatives: ["Binlerce farklı şişe fotoğrafı varsa tek tek kural yazamayız.|With thousands of bottle variations we cannot write a rule for each.", "Kamera görüntüsü sürekli değiştiğinde örneklerle öğretmek daha kolaydır.|When camera images constantly vary, teaching with examples is easier."],
        incomplete: "Bilgisayarlar daha hızlı olduğu için.|Because computers are faster.",
        prompt: "Ezilmiş bir plastik şişe için 'boyu 20 cm ise plastiktir' kuralı çalışır mı?|Would a rule like 'if height is 20 cm then plastic' work for a crushed bottle?",
        pedagogy: "Kural tabanlı programlama ile makine öğrenmesi arasındaki sınırı somutlaştırın.|Clarify the boundary between rule-based code and machine learning."
      },
      {
        id: "L0-Q3", cat: "prior", bloom: "Anlama|Understand",
        step: "1. Ders · 10 dk Kavram Öğretimi|Session 1 · 10 min Concept Instruction",
        q: "Bir öğrenci sınav sorularının cevaplarını önceden ezberleyip aynı sınavdan 100 alırsa konuyu gerçekten öğrendiğinden emin olabilir miyiz?|If a student memorises the exact exam answers beforehand and scores 100, can we be sure they truly learned the topic?",
        expected: "Hayır; gerçek öğrenmeyi görmek için daha önce hiç görmediği yeni sorularla sınamamız gerekir.|No; to verify real learning we must test them with new, unseen questions.",
        alternatives: ["Emin olamayız, farklı sorular sorduğumuzda başarısız olabilir.|We cannot be sure; they might fail on new questions.", "Sadece ezberlemiş olabilir, yeni örneklerde denemek gerekir.|They may only have memorised; we need unseen items."],
        incomplete: "100 aldığı için öğrenmiştir.|They scored 100 so they learned it.",
        prompt: "Aynı sorunun rakamları değişince çözemiyorsa o 100 puan bize ne söyler?|If they fail as soon as the numbers change, what does that 100 tell us?",
        pedagogy: "Bu benzetme eğitim verisi ile görmediği test verisi ayrımının temelini kurar.|This analogy anchors the training vs. unseen test split."
      },
      {
        id: "L0-Q4", cat: "explore", bloom: "Uygulama|Apply",
        step: "1. Ders · 15 dk Rehberli Simülasyon|Session 1 · 15 min Guided Simulation",
        q: "Eğitim sepetine çok sayıda plastik ama yalnızca 1–2 metal koyduğunda test bandında neler gözlemledin?|When you placed many plastics but only 1–2 metals in training, what happened on the test belt?",
        expected: "Model neredeyse her nesneye plastik dedi; metal sınıfının yakalama oranı çok düşük kaldı.|The model predicted plastic for almost everything, leaving metal recall very low.",
        alternatives: ["Metallerin çoğunu plastik sandı.|It mistook most metals for plastic.", "Plastikte yüksek, metalde çok düşük başarı aldı.|High recall on plastic, very low on metal."],
        incomplete: "Model biraz hata yaptı.|The model made some mistakes.",
        prompt: "Test bandında özellikle metal kutular geçerken model hangi etiketi seçti?|Specifically when metal cans rolled past, which label did the model pick?",
        pedagogy: "Sınıf bazlı yakalama oranına (recall) bakma alışkanlığı kazandırın.|Build the habit of inspecting per-class recall."
      },
      {
        id: "L0-Q5", cat: "explore", bloom: "Uygulama|Apply",
        step: "1. Ders · 15 dk Rehberli Simülasyon|Session 1 · 15 min Guided Simulation",
        q: "Siluet (dış şekil) modundan sensör (renk ve doku) moduna geçtiğinde hangi nesnelerin ayrımı belirgin biçimde kolaylaştı?|When switching from silhouette mode to colour/texture sensors, which objects became noticeably easier to separate?",
        expected: "Benzer siluete sahip cam ve plastik şişeler ya da metal kutular, renk/parlaklık ve doku bilgisi eklenince daha az karıştı.|Glass and plastic bottles or cans with similar outlines were confused less once colour/shine and texture were added.",
        alternatives: ["Şekli benzeyen şişeler artık daha doğru ayrıldı.|Similarly shaped bottles were separated more accurately.", "Aynı dış çizgiye sahip nesneler dokularıyla ayrıldı.|Objects with the same silhouette were distinguished by texture."],
        incomplete: "Hepsi daha iyi oldu.|Everything got better.",
        prompt: "Sadece gölgeye bakarken birbirine en çok benzeyen iki malzeme hangisiydi?|Looking only at shadows, which two materials looked most alike?",
        pedagogy: "Daha zengin özelliğin (feature) ayrımı nasıl kolaylaştırdığını deneyle bağlayın.|Connect informative features directly to reduced confusion."
      },
      {
        id: "L0-Q6", cat: "explore", bloom: "Uygulama|Apply",
        step: "2. Ders · 15 dk Aşama 4 Uygulama|Session 2 · 15 min Phase 4 Practice",
        q: "Aşama 4 'Robotun hatasını bul' uygulamasında yanlış etiketli bir örnek düzeltilmeden metal sayısını artırmak tek başına 6/6 sağladı mı?|In Phase 4 'Debug the sorter', did adding more metals without fixing the wrong label achieve 6/6 on unseen items?",
        expected: "Hayır; yanlış etiket komşu oylamasını bozmaya devam etti, 6/6 için hem 4 metal hem doğru etiket gerekti.|No; the mislabelled point kept corrupting neighbour votes—6/6 required both 4 metals and fixing the label.",
        alternatives: ["Hayır, yanlış etiket yüzünden sınırda bir nesne yanlış çıktı.|No, the mislabelled item caused a borderline error.", "İkisini birlikte düzeltince 6/6 oldu.|Only fixing both reached 6/6."],
        incomplete: "Metal ekleyince düzeldi.|Adding metals fixed it.",
        prompt: "Uygulamadaki 6 test nesnesinden özellikle 57 veya 70 manyetik değerindeki nesnenin 3 komşusuna bakar mısın?|Look at the 3 nearest neighbours of the test item at 57 or 70—what are their labels?",
        pedagogy: "Çöp girer çöp çıkar (GIGO) ilkesini doğrudan 3-NN komşu oyuyla somutlaştırır.|Makes 'garbage in, garbage out' visible via 3-NN neighbour votes."
      },
      {
        id: "L0-Q7", cat: "analyze", bloom: "Analiz|Analyze",
        step: "1. Ders · 5 dk Ara Değerlendirme|Session 1 · 5 min Mid-Check",
        q: "Bir model 95 plastik ve 5 metalin tamamına 'plastik' deyip %95 doğruluk aldı. Bu model başarılı sayılabilir mi? Neden?|A model called all 95 plastic and 5 metal items 'plastic' and scored 95% accuracy. Is it successful? Why?",
        expected: "Hayır; metal sınıfında başarısı %0'dır. Genel doğruluk yüksek görünse de model metali hiç öğrenmemiştir.|No; its metal recall is 0%. Although overall accuracy looks high, the model never learned to detect metal.",
        alternatives: ["Başarısızdır çünkü 5 metalin hepsini kaçırmıştır.|It fails because it missed all 5 metals.", "Dengesiz test seti yüzünden %95 yanıltıcıdır.|The 95% is misleading due to the imbalanced test set."],
        incomplete: "%95 çok yüksek olduğu için başarılıdır.|95% is very high so it is successful.",
        prompt: "Geri dönüşüm tesisinde bu robotu çalıştırsaydın metal kutuların kaç tanesi doğru kutuya giderdi?|If this robot ran at a recycling plant, how many metal cans would reach the metal bin?",
        pedagogy: "Doğruluk paradoksunu (accuracy paradox) 5–7. sınıf seviyesinde netleştirin.|Clarify the accuracy paradox at middle-school level."
      },
      {
        id: "L0-Q8", cat: "analyze", bloom: "Analiz|Analyze",
        step: "2. Ders · 10 dk Deney Rotası|Session 2 · 10 min Inquiry Trail",
        q: "Deney Rotası'nda hep plastik diyen robot, metal kutu 1 iken 9 doğru, 8 iken 2 doğru yaptı. Robotun beyni mi değişti yoksa test dağılımı mı?|In the Inquiry Trail, the always-plastic robot got 9 right with 1 metal can and 2 right with 8 metal cans. Did the robot change, or did the test mix?",
        expected: "Robot hiç değişmedi; yalnızca testteki metal oranı arttığı için robotun zayıflığı görünür hâle geldi.|The robot did not change at all; increasing the share of metals in the test exposed its weakness.",
        alternatives: ["Test kutularının oranı değişti, robot hep plastik dedi.|Only the test mix changed; the robot still predicted plastic.", "Model aynı kaldı ama test daha zorlu/dengeli oldu.|The model stayed identical while the test became more revealing."],
        incomplete: "Robot 8 metalde bozuldu.|The robot broke when there were 8 metals.",
        prompt: "Deneyin sabit koşullarına bak: iki denemede de robotun kuralı neydi?|Check the fixed conditions: what was the robot's prediction rule in both trials?",
        pedagogy: "Test kümesi tasarımının ölçüm sonucunu nasıl etkilediğini vurgular.|Highlights how test-set composition changes measured scores."
      },
      {
        id: "L0-Q9", cat: "analyze", bloom: "Değerlendirme|Evaluate",
        step: "2. Ders · 5 dk Tartışma|Session 2 · 5 min Debrief",
        q: "Test bandındaki bir cam şişeye model '%94 plastik' dedi. Yüksek güven puanı neden doğru cevap garantisi değildir?|On the test belt, the model predicted '94% plastic' for a glass bottle. Why does high confidence not guarantee a correct answer?",
        expected: "Güven puanı modelin kendi eğitim verisine göre ne kadar benzerlik gördüğünü belirtir; eğitim verisi eksik veya hatalıysa model yanlış cevaptan bile çok emin olabilir.|Confidence reflects similarity to its own training data; if training data is biased or flawed, the model can be very confident yet wrong.",
        alternatives: ["Yanlış öğrendiği bir kalıba benzetirse yüksek güvenle hata yapabilir.|If an item resembles a flawed training pattern, it can be confidently wrong.", "Güven puanı sadece modelin tahmin eminliğidir, gerçek etiketle test edilmeden doğruluk sayılmaz.|Confidence is only the model's certainty, not verified correctness."],
        incomplete: "Çünkü %94, %100 değildir.|Because 94% is not 100%.",
        prompt: "Bir insan yanlış ezberlediği bir formülden %100 emin olabilir mi? Modelde de benzeri nasıl olur?|Can a person feel 100% sure about a misremembered formula? How is a model similar?",
        pedagogy: "En yaygın kavram yanılgılarından biri olan 'yüksek güven = kesin doğru' inancını kırar.|Directly dismantles the 'high confidence = guaranteed truth' misconception."
      },
      {
        id: "L0-Q10", cat: "transfer", bloom: "Uygulama|Apply",
        step: "2. Ders · 5 dk Tartışma|Session 2 · 5 min Debrief",
        q: "Okul kantini için meyve tanıyan bir kamera yalnızca kırmızı elmalarla eğitildi. Yeşil elma geldiğinde ne olur ve bunu nasıl önlersin?|A school cafeteria fruit camera was trained only on red apples. What might happen with a green apple, and how do you prevent it?",
        expected: "Sistem yeşil elmayı tanıyamayabilir veya başka yeşil bir meyveyle (armut/kivi) karıştırabilir; eğitim verisine farklı renk ve açılardan elma örnekleri eklenmelidir.|It may miss green apples or confuse them with pears/kiwis; training data must include diverse apple colours and angles.",
        alternatives: ["Yeşil elmayı armut sanabilir; hem kırmızı hem yeşil elma fotoğrafları eklemeliyiz.|It might call it a pear; we should include both red and green apples.", "Eğitim verisini çeşitlendirip farklı ışık ve renklerde test etmeliyiz.|Diversify training data and test across colours and lighting."],
        incomplete: "Kamerayı değiştirmeliyiz.|We should replace the camera.",
        prompt: "Kırmızı elmaların sayısını 500'e çıkarmak yeşil elmayı tanımasını sağlar mı?|Would adding 500 more red apples teach it what a green apple looks like?",
        pedagogy: "Veri çeşitliliği ile veri miktarı arasındaki farkı günlük yaşama taşır.|Transfers data diversity vs. data volume to an everyday scenario."
      },
      {
        id: "L0-Q11", cat: "transfer", bloom: "Değerlendirme|Evaluate",
        step: "2. Ders · 5 dk Çıkış Bileti|Session 2 · 5 min Exit Ticket",
        q: "İki arkadaşın kendi geri dönüşüm modellerini yarıştırıyor. Adil bir karşılaştırma yapmak için hangi kuralı koyarsın?|Two friends are comparing their recycling models. What rule makes the comparison fair?",
        expected: "Her iki modelin de eğitimde hiç görmediği, dört malzemeden dengeli sayıda örnek içeren aynı test seti üzerinde sınanması gerekir.|Both models must be tested on the exact same unseen test set containing balanced samples of all four materials.",
        alternatives: ["Aynı yeni test nesnelerini iki modele de verip sınıf bazlı doğruluğa bakarım.|Run the same unseen test items on both and compare per-class accuracy.", "Eğitim verilerini karıştırmadan ortak bir test bandı kullanırım.|Use a shared unseen test belt without mixing in training items."],
        incomplete: "Daha çok eğitim fotoğrafı olan kazanır.|Whoever has more training photos wins.",
        prompt: "A modeli kendi eğitim fotoğraflarıyla, B modeli yeni fotoğraflarla test edilse bu yarışma adil olur mu?|Would it be fair if Model A was tested on its own training photos while Model B faced new ones?",
        pedagogy: "Bilimsel deney kontrolü ve kıyaslama (benchmark) mantığını yerleştirir.|Instils controlled benchmarking habits."
      },
      {
        id: "L0-Q12", cat: "transfer", bloom: "Yaratma|Create",
        step: "2. Ders · 5 dk Çıkış Bileti|Session 2 · 5 min Exit Ticket",
        q: "Çiftçiler için bitki yaprağı hastalığı tanıyan bir uygulama tasarlıyorsun. Veri toplama planına hangi 3 kuralı yazarsın?|You are designing a plant leaf disease app for farmers. What 3 rules belong in your data collection plan?",
        expected: "1) Sağlıklı ve hasta yapraklardan dengeli örnek toplamak, 2) Güneşli/bulutlu farklı ışıklarda fotoğraf çekmek, 3) Etiketleri uzmanla doğrulayıp test verisini ayrı saklamak.|1) Collect balanced healthy and diseased samples, 2) Capture varied sunny/cloudy lighting, 3) Verify labels with an expert and keep a held-out test set.",
        alternatives: ["Dengeli sınıf, doğru etiket, farklı ışık ve görmediği test seti.|Balanced classes, accurate labels, varied lighting, and an unseen test set.", "Hasta türlerinin hepsinden eşit sayıda temiz etiketli veri toplayıp ayrı test grubu oluştururum.|Gather equal cleanly labelled samples of each disease type plus a separate test group."],
        incomplete: "Çok fazla fotoğraf çekerim.|I would take lots of photos.",
        prompt: "Yalnızca güneşli öğle saatinde çekilen fotoğraflarla eğitilen uygulama bulutlu sabah tarlada nasıl çalışır?|How would an app trained only at sunny noon perform on a cloudy morning?",
        pedagogy: "Laboratuvarın dört kazanımını gerçek bir mühendislik planında birleştirir.|Synthesises all four lab outcomes into a real engineering plan."
      }
    ],
    misconceptions: [
      {
        id: "L0-M1",
        belief: "Daha fazla eğitim verisi her zaman daha iyi model üretir.|More training data always produces a better model.",
        cause: "Sayısal büyüklüğü kaliteyle eş tutma eğilimi.|Equating larger volume with higher quality.",
        truth: "Yanlış etiketli veya tek sınıfa yığılmış 500 örnek, dengeli ve temiz etiketli 80 örnekten daha kötü genelleme yapabilir.|500 mislabelled or skewed samples can generalise worse than 80 clean, balanced ones.",
        probe: "400 plastik ve 0 metal fotoğrafı eklesek modelin metal tanıması gelişir mi?|If we add 400 plastic photos and 0 metal photos, does metal detection improve?",
        fix: "Aşama 4 'Robotun hatasını bul' uygulamasında yanlış etiket açıkken metal sayısını artırıp test sonucunu izleyin.|In Phase 4 'Debug the sorter', increase metals while leaving the wrong label on and inspect unseen test scores."
      },
      {
        id: "L0-M2",
        belief: "Genel doğruluk %90 üstündeyse model her sınıfta başarılıdır.|If overall accuracy exceeds 90%, the model succeeds on every class.",
        cause: "Sınıf dağılımına bakmadan tek özet sayıya odaklanma.|Focusing on a single aggregate number without checking class counts.",
        truth: "Dengesiz bir testte çoğunluk sınıfını hep seçen model yüksek genel doğruluk alıp azınlık sınıfını tamamen kaçırabilir.|On an imbalanced test, predicting only the majority class yields high overall accuracy while missing the minority class completely.",
        probe: "95 plastik, 5 metalde hepsine plastik diyen modelin doğruluğu kaçtır ve kaç metal bulur?|What is the accuracy of a model calling all 95 plastics + 5 metals 'plastic', and how many metals does it catch?",
        fix: "Aşama 3 Deney Rotası'nda metal sayısını 1 → 4 → 8 değiştirip doğru tahmin çubuklarını karşılaştırın.|In Phase 3 Inquiry Trail, vary metal cans 1 → 4 → 8 and compare correct prediction bars."
      },
      {
        id: "L0-M3",
        belief: "Model %95 güven gösteriyorsa cevabı kesinlikle doğrudur.|If the model shows 95% confidence, its answer is definitely right.",
        cause: "Modelin 'güven' yüzdesini kesin bilgi veya doğruluk oranıyla karıştırma.|Confusing model certainty with verified truth or test accuracy.",
        truth: "Güven puanı yalnızca modelin mevcut örneği eğitimde gördüklerine ne kadar benzettiğidir; eksik/hatalı eğitimde yüksek güvenle yanılabilir.|Confidence only measures similarity to training patterns; flawed training yields confident mistakes.",
        probe: "Yanlış etiketlenmiş plastik şişelerle eğitilen model yeni bir plastik şişeye yüksek güvenle 'cam' diyebilir mi?|Can a model trained on mislabelled plastic bottles say 'glass' with high confidence on a new plastic bottle?",
        fix: "Model Atölyesi'nde kasıtlı 3 yanlış etiket koyup test bandındaki güven yüzdelerini inceleyin.|Add 3 deliberate wrong labels in Model Studio and inspect confidence percentages on the test belt."
      },
      {
        id: "L0-M4",
        belief: "Modeli eğitimde kullandığımız örneklerle test etmek yeterlidir.|Testing the model on the same items used for training is enough.",
        cause: "Ezberleme ile yeni duruma aktarma (genelleme) farkını henüz ayırt edememe.|Not yet distinguishing memorisation from generalisation.",
        truth: "Eğitim örneklerini bilmek ezberlemenin göstergesi olabilir; gerçek başarı ancak görmediği test örneklerinde ölçülür.|Getting training items right can reflect memorisation; real skill is measured only on unseen test items.",
        probe: "Çalışma sorularının birebir aynısı çıkan bir sınav, yeni problem çözebildiğini kanıtlar mı?|Does acing an exam with identical practice questions prove you can solve new problems?",
        fix: "Aşama 4 uygulamasında eğitim x değerleri (9..92) ile test x değerlerinin (13..89) hiç çakışmadığını karşılaştırın.|Show in Phase 4 that training x-values and the 6 test x-values never overlap."
      },
      {
        id: "L0-M5",
        belief: "Yapay zekâ nesneleri insanlar gibi görüp malzemenin ne olduğunu 'anlar'.|AI sees objects like humans and 'understands' what a material is.",
        cause: "İnsan biçimli (antropomorfik) dil kullanımı.|Anthropomorphic language around AI.",
        truth: "Model yalnızca sayısal özellik vektörleri (şekil, renk, manyetik tepki vb.) arasında matematiksel benzerlik hesaplar.|The model computes mathematical similarity over numeric feature vectors (shape, colour, magnetic reading, etc.).",
        probe: "Siluet modunda model şişenin cam mı plastik mi olduğunu neden anlayamadı?|In silhouette mode, why couldn't the model tell glass from plastic?",
        fix: "Model Atölyesi'nde Siluet ve Sensör modlarını aynı nesneler üzerinde karşılaştırın.|Compare Silhouette vs. Sensor modes on the same objects in Model Studio."
      }
    ]
  };

  // ---------------------------------------------------------------------------
  // LAB 1 — OTONOM ŞEHİR (Autonomous City · Week 4)
  // ---------------------------------------------------------------------------
  T[1] = {
    labIdx: 1,
    slug: "city",
    week: 4,
    lesson: {
      title: "Otonom Şehir: Bilgisayarlı Görü, Hava Koşulları ve Fren Eşiği|Autonomous City: Computer Vision, Weather & Braking Thresholds",
      grade: "6–8",
      totalMin: 80,
      objectives: [
        "Bilgisayarlı görüde algılama tahmini ile karar eşiği (fren kararı) arasındaki ayrımı kavramak.|Separate computer-vision prediction from decision threshold (braking action).",
        "Hava koşulları ve kamera çözünürlüğünün algılama hatasına etkisini analiz etmek.|Analyse how weather conditions and camera resolution impact perception error.",
        "Yanlış pozitif (gereksiz fren) ve yanlış negatif (kaçırılan engel) arasındaki güvenlik ödünleşimini değerlendirmek.|Evaluate the safety trade-off between false positives (unnecessary braking) and false negatives (missed obstacles)."
      ],
      outcomes: [
        { id: "L1-O1", text: "Modelin algılama tahmini ile aracın karar eşiğine bağlı fren eylemini ayırt eder.|Distinguishes model perception prediction from threshold-driven braking action." },
        { id: "L1-O2", text: "Yağmur, gece ve sis gibi ortam değişimlerinin yalnızca güneşli veride eğitilen modeli nasıl zayıflattığını kanıtlar.|Shows how rain, night, and fog weaken a model trained only on sunny data." },
        { id: "L1-O3", text: "Karar eşiğini değiştirmenin yanlış pozitif ve yanlış negatif sayılarını nasıl etkilediğini hesaplar.|Calculates how shifting the decision threshold changes false positives and false negatives." },
        { id: "L1-O4", text: "Kritik güvenlik sistemlerinde neden tek eşik ayarı yerine çevresel sınırların (sis vb.) tanımlanması gerektiğini savunur.|Justifies setting operational boundaries (such as fog limits) rather than relying on threshold tweaks alone." }
      ],
      prerequisites: [
        "Eğitim ve test verisi kavramı (Hafta 1).|Training and test data concepts (Week 1).",
        "Sayı karşılaştırma (≥, <) ve temel grafik okuma.|Comparing numbers (≥, <) and reading simple charts."
      ],
      materials: [
        "Kodera AI Lab yüklü öğrenci cihazları.|Student devices with Kodera AI Lab.",
        "Projeksiyon cihazı ve A4 Otonom Şehir çalışma kâğıdı.|Projector and printed A4 Autonomous City worksheet."
      ],
      concepts: [
        "Bilgisayarlı görü|Computer vision",
        "Piksel ve çözünürlük|Pixels & resolution",
        "Karar eşiği (Threshold)|Decision threshold",
        "Yanlış pozitif (False Positive)|False positive",
        "Yanlış negatif (False Negative)|False negative",
        "Güvenlik ödünleşimi|Safety trade-off"
      ],
      methods: [
        "Vaka incelemesi ve simülasyon temelli sorgulama|Case study and simulation-based inquiry",
        "Eşik optimizasyonu laboratuvarı|Threshold-tuning lab",
        "Risk değerlendirme tartışması|Risk-assessment discussion"
      ],
      session1: [
        {
          min: 5,
          phase: "Dikkat Çekme & Günlük Hayat Problemi|Hook & Daily-Life Problem",
          teacher: "Sisli bir sabah okul servisinin yaya geçidine yaklaştığını betimler: 'Boş yolda gereksiz fren mi daha tehlikeli, yoksa yayayı fark etmemek mi?'|Describes a school bus approaching a crosswalk in fog: 'Which is more dangerous—braking on an empty road or missing a pedestrian?'",
          student: "İki hata türünün günlük hayattaki sonuçlarını tartışır ve güvenlik önceliğini belirler.|Debates real-world consequences of both error types and identifies the safety priority."
        },
        {
          min: 5,
          phase: "Ön Bilgileri Etkinleştirme|Activating Prior Knowledge",
          teacher: "Kameranın görüntüyü piksellere (sayılara) nasıl çevirdiğini sorar; 3 ön bilgi sorusunu yöneltir.|Asks how a camera turns a scene into pixels (numbers) and poses 3 prior-knowledge questions.",
          student: "Görüntü kalitesi düşerse veya sis gelirse hangi sayısal ayrıntıların kaybolacağını tahmin eder.|Predicts which visual details fade when resolution drops or fog rolls in."
        },
        {
          min: 10,
          phase: "Kavram Öğretimi|Concept Instruction",
          teacher: "Otonom Şehir 3B sahnesinde 'Model Tahmini' kartı ile 'Fren Kararı' kartının neden ayrı gösterildiğini ve karar eşiğinin nasıl çalıştığını gösterir.|Shows in the Autonomous City 3D view why 'Model Prediction' and 'Brake Decision' are separate cards and how thresholds work.",
          student: "Puan ≥ eşik ise fren, puan < eşik ise devam kuralını örnek bir sayı üzerinde uygular.|Applies the rule (score ≥ threshold → brake; score < threshold → proceed) on a sample score."
        },
        {
          min: 15,
          phase: "Rehberli Simülasyon (Hava & Çözünürlük)|Guided Simulation (Weather & Resolution)",
          teacher: "Öğrencilerin aracı önce güneşli, sonra yağmurlu/sisli havada test edip karar eşiği ve eğitim verisi havuzunu değiştirmesini yönlendirir.|Guides students to test driving in sunny vs. rainy/foggy weather, then adjust threshold and training pool.",
          student: "Güneşli, yağmur, gece ve sis doğruluğunu not alır; eşik yüksekken ve düşükken oluşan hataları karşılaştırır.|Logs accuracy across sunny, rain, night, and fog; compares errors at high vs. low thresholds."
        },
        {
          min: 5,
          phase: "Ara Değerlendirme|Mid-Lesson Check",
          teacher: "'Tahmin: Dur (%62), Eşik: %70' durumunda aracın ne yapacağını yoklar.|Checks what the car does when 'Prediction: Stop (62%), Threshold: 70%'.",
          student: "Tahmin doğru olsa bile eşik altında kaldığı için fren yapmayacağını açıklar.|Explains that even a right prediction fails to brake when below threshold."
        }
      ],
      session2: [
        {
          min: 5,
          phase: "Tekrar & Bağlantı Kurma|Review & Reconnect",
          teacher: "Yanlış pozitif (gereksiz fren) ve yanlış negatif (kaçırılan engel) tanımlarını tahtada iki sütunda özetler.|Recaps false positives (unnecessary brakes) and false negatives (missed obstacles) in two columns.",
          student: "Her sütuna günlük hayattan bir örnek ekler (örn. yangın alarmı, sağlık taraması).|Adds one everyday example per column (e.g., smoke alarm, medical screening)."
        },
        {
          min: 10,
          phase: "Aşama 3 · Deney Rotası|Phase 3 · Inquiry Trail",
          teacher: "Otonom Şehir Deney Rotası'nı (fren eşiği 40, 65, 85; 5 dur levhası: 42, 58, 70, 81, 92) açtırır.|Has students open the Autonomous City Inquiry Trail (thresholds 40, 65, 85 across 5 stop signs: 42, 58, 70, 81, 92).",
          student: "Eşik değiştikçe aynı puanlarda fren sayısının nasıl değiştiğini A/B deneyiyle kanıtlar.|Proves via A/B trial how the exact same scores produce different stop counts under different thresholds."
        },
        {
          min: 15,
          phase: "Aşama 4 · Uygulama (Sisli Yolda Fren Kararı)|Phase 4 · Hands-on (Braking in Fog)",
          teacher: "Aşama 4 'Sisli yolda fren kararı' uygulamasında öğrencilerin 8 geçişte 0 kaçırılan engel ve ≤1 gereksiz fren hedefini önce siste, sonra açık havada denemesini sağlar.|Guides Phase 4 'Braking in fog' so students test the 0 FN & ≤1 FP goal in fog first, then clear weather.",
          student: "Siste hiçbir eşiğin iki koşulu aynı anda sağlayamadığını deneyle keşfeder; açık havada eşik=54 ile 0 FN ve 0 FP bulur.|Discovers experimentally that no threshold satisfies both constraints in heavy fog, while threshold=54 achieves 0 FN & 0 FP in clear weather."
        },
        {
          min: 5,
          phase: "Sonuçları Tartışma|Results Debrief",
          teacher: "'Siste neden hiçbir eşik yetmedi? Gerçek otonom araçlar böyle durumda ne yapmalıdır?' sorusunu tartışmaya açar.|Opens discussion: 'Why did no threshold succeed in fog? What should real autonomous cars do instead?'",
          student: "Ek sensör (radar/LiDAR), hız düşürme veya kontrolü insan sürücüye devretme çözümlerini önerir.|Proposes extra sensors (radar/LiDAR), speed reduction, or handing control back to a human driver."
        },
        {
          min: 5,
          phase: "Çıkış Bileti & Kısa Test|Exit Ticket & Quick Check",
          teacher: "Çalışma kâğıdı çıkış bileti ve Kısa Test'i uygular.|Administers the worksheet exit ticket and Quick Check.",
          student: "Güvenlik ödünleşimini kendi cümlesiyle yazar ve Kısa Test'i çözer.|Writes the safety trade-off in own words and completes the Quick Check."
        }
      ],
      assessment: "Biçimlendirici: Aşama 3 eşik analizi + Aşama 4 sis imkânsızlık kanıtı. Özetleyici: Kısa Test (12 soru) ve Otonom Şehir rubriği.|Formative: Phase 3 threshold analysis + Phase 4 fog impossibility proof. Summative: 12-question Quick Check and Autonomous City rubric.",
      differentiation: {
        support: "8 geçişlik tabloda engel (1–4) ve boş yol (5–8) satırlarını renkli işaretleyip eşik çizgisini elle çizdirin.|Colour-code obstacle rows (1–4) vs. empty road (5–8) and draw the threshold line visually.",
        core: "Üç hava koşulunda (açık, yağmur, sis) en düşük hata veren eşiği buldurup tabloya kaydettirin.|Find the minimum-error threshold across clear, rain, and fog and record all three.",
        extension: "Sensör sapması (drift +10 veya -10) eklendiğinde eşik aralığının nasıl daraldığını matematiksel olarak analiz ettirin.|Mathematically analyse how adding sensor drift (+10 or -10) shifts or narrows the safe threshold window."
      },
      closure: "Ana fikir: Modelin tahmini ile aracın fren kuralı ayrıdır; kötü hava koşullarında yalnızca eşik oynamak yerine sensör çeşitliliği ve hız/insan güvenliği gerekir.|Key takeaway: Perception and braking rules are separate; in bad weather, threshold tweaks alone cannot replace extra sensors or human/speed safeguards."
    },
    prep: {
      tech: [
        "3B WebGL destekli tarayıcı (Otonom Şehir 3B sokak sahnesi için).|WebGL-capable browser (for Autonomous City 3D street scene).",
        "WebGL kapalı cihazlarda Aşama 3 ve Aşama 4 etkileşimli tabloları tamamen çalışır.|On non-WebGL devices, Phase 3 & Phase 4 tables still function fully."
      ],
      tools: [
        "Öğrenci cihazları, projektör, A4 Otonom Şehir çalışma kâğıdı.|Student devices, projector, printed A4 Autonomous City worksheet.",
        "Tahta için 0–100 sayı doğrusu şeridi (eşik gösterimi için).|0–100 number line on the board for live threshold demonstration."
      ],
      checklist: [
        "Otonom Şehir 3B sahnesi ve hava durumu anahtarları (güneşli, yağmur, gece, sis) denendi.|Tested Autonomous City 3D scene and weather switches.",
        "Aşama 4 'Sisli yolda fren kararı' uygulamasında açık hava + eşik=54 çözüm doğrulandı.|Verified Phase 4 clear weather + threshold=54 solution.",
        "A4 çalışma kâğıdı ve ayrı cevap anahtarı hazırlandı.|Prepared A4 worksheet and separate answer key."
      ],
      simulations: [
        "Otonom Şehir 3B Sürüş & Tabela Algılama|Autonomous City 3D Driving & Sign Detection",
        "Aşama 3 Deney Rotası (5 dur levhası, eşik 40/65/85)|Phase 3 Inquiry Trail (5 stop signs, thresholds 40/65/85)",
        "Aşama 4 Uygulaması: Sisli Yolda Fren Kararı (8 geçiş, drift & hava)|Phase 4 Practice: Braking in Fog (8 crossings, drift & weather)"
      ],
      seating: "U düzeni veya ikili çalışma masaları; 0–100 eşik gösterimi için tahta görünür olmalı.|U-shape or paired desks with clear view of the board number line.",
      grouping: {
        individual: "Her öğrenci kendi eşik ve hava deneylerini yapıp hata sayımını hesaplar.|Each student runs threshold and weather experiments and counts errors.",
        group: "İkili grupta bir öğrenci 'Algılama Uzmanı' (hava/çözünürlük), diğeri 'Güvenlik Mühendisi' (eşik/FN–FP sayımı) olur.|In pairs, one acts as 'Perception Engineer' (weather/resolution) and one as 'Safety Engineer' (threshold/FN-FP count)."
      },
      troubleshooting: [
        { issue: "Öğrenci sisli havada doğru eşiği bulamayınca uygulamanın bozuk olduğunu sanıyor.|Student thinks the app is broken because no threshold passes in heavy fog.", fix: "Bunun bilinçli bir bilimsel bulgu olduğunu vurgulayın: sinyal aralıkları (engel 38..77, boş yol 28..61) çakıştığı için tek kamera eşiği yetmez!|Highlight that this is the exact scientific insight: overlapping signal ranges (obstacles 38..77 vs. empty 28..61) make single-camera thresholding impossible!" },
        { issue: "3B şehir sahnesi yavaş çalışıyor.|3D city scene runs slowly.", fix: "Ayarlardan 'Hareketi azalt' seçeneğini açın veya 2B/tablo tabanlı Aşama 4 modunu kullanın.|Enable reduced motion in Settings or use the lightweight Phase 4 table." }
      ],
      offline: "Bilgisayarsız 'Sayı Doğrusunda Eşik Oyunu': Tahtaya 8 kart asın — 4 kırmızı engel kartı (puanları: 93, 79, 67, 54) ve 4 yeşil boş yol kartı (45, 34, 22, 12). Öğrenciler bir cetveli 'fren eşiği' olarak kaydırıp açık havada 54'ün tüm kırmızıyı ayırdığını görsün. Sonra sis etkisiyle kırmızılardan 16 çıkarıp yeşillere 16 ekleyin (kırmızılar 77, 63, 51, 38; yeşiller 61, 50, 38, 28) — cetvelin hiçbir yerde iki rengi tamamen ayıramadığını kanıtlasınlar!|Unplugged 'Number-Line Threshold Game': Pin 4 red obstacle cards (93,79,67,54) and 4 green clear cards (45,34,22,12) on the board; slide a ruler as the threshold to separate cleanly at 54. Then apply fog (−16 to red, +16 to green → red 77,63,51,38 vs. green 61,50,38,28) and prove no single cut separates them!"
    },
    questions: [
      {
        id: "L1-Q1", cat: "prior", bloom: "Hatırlama|Remember",
        step: "1. Ders · 5 dk Ön Bilgi|Session 1 · 5 min Prior Knowledge",
        q: "Bir bilgisayar kamerası önündeki kırmızı dur levhasını insan gözü gibi mi görür, yoksa başka bir biçimde mi okur?|Does a computer camera see a red stop sign like a human eye, or read it in another form?",
        expected: "Görüntüyü binlerce küçük kareye (piksel) ve her pikselin renk/parlaklık sayılarına dönüştürerek işler.|It converts the image into thousands of tiny pixels represented as colour and brightness numbers.",
        alternatives: ["Renk ve parlaklık sayılarından oluşan bir ızgara olarak okur.|It reads a grid of colour and brightness numbers.", "Piksellerdeki sayı desenlerine bakar.|It analyses numeric patterns across pixels."],
        incomplete: "Kameradan fotoğraf çeker.|It takes a photo with a camera.",
        prompt: "Bir fotoğrafı ekranda çok yakınlaştırdığında ne görürsün? Bilgisayar bu kareleri nasıl saklar?|When you zoom way in on a photo, what do you see? How does a computer store those squares?",
        pedagogy: "Bilgisayarlı görünün sayısal piksel temelli doğasını somutlaştırır.|Grounds computer vision in numeric pixel grids."
      },
      {
        id: "L1-Q2", cat: "prior", bloom: "Anlama|Understand",
        step: "1. Ders · 5 dk Dikkat Çekme|Session 1 · 5 min Hook",
        q: "Yoğun siste yürürken uzaktaki tabelayı okumak neden güneşli havaya göre daha zordur?|Why is reading a distant traffic sign harder in heavy fog than in sunny weather?",
        expected: "Sis havada ışığı dağıtır; kenarlar bulanıklaşır ve renk kontrastı düşer.|Fog scatters light, blurs edges, and lowers colour contrast.",
        alternatives: ["Renkler soluklaşır ve çizgiler net görünmez.|Colours wash out and edges lose sharpness.", "Görüntüye gürültü eklenir, ayrıntılar kaybolur.|Visual noise hides fine details."],
        incomplete: "Hava soğuk olduğu için.|Because the weather is cold.",
        prompt: "Kırmızı bir tabelanın kenarları ve parlaklığı siste nasıl değişir?|How do the edges and brightness of a red sign change in fog?",
        pedagogy: "Öğrencinin kendi görsel deneyimini kameradaki sinyal düşüşüne bağlar.|Links students' visual experience to camera signal degradation."
      },
      {
        id: "L1-Q3", cat: "prior", bloom: "Anlama|Understand",
        step: "1. Ders · 10 dk Kavram Öğretimi|Session 1 · 10 min Concept Instruction",
        q: "Bir yangın alarmının duman yokken çalması ile gerçek yangında çalmaması arasında güvenlik açısından nasıl bir fark vardır?|How does a smoke alarm ringing with no smoke compare in safety terms to failing to ring during a real fire?",
        expected: "Duman yokken çalması (yanlış pozitif) rahatsız edicidir ama gerçek yangında çalmaması (yanlış negatif) hayati tehlike oluşturur.|Ringing without smoke (false positive) is annoying, whereas failing to ring during a real fire (false negative) is life-threatening.",
        alternatives: ["Yanlış alarm zaman kaybettirir, kaçırılan yangın can güvenliğini tehdit eder.|False alarms waste time; missed fires threaten lives.", "İki hatanın bedeli eşit değildir; kaçırmak çok daha risklidir.|The two errors have unequal cost; missing a real hazard is far riskier."],
        incomplete: "İkisi de aynı derecede kötüdür.|Both are equally bad.",
        prompt: "Hangisi telafi edilebilir, hangisi telafi edilemez bir hasara yol açabilir?|Which mistake can be recovered from, and which can cause irreversible harm?",
        pedagogy: "Yanlış pozitif / yanlış negatif asimetrisini günlük örnekle kurar.|Builds asymmetric FP/FN risk awareness."
      },
      {
        id: "L1-Q4", cat: "explore", bloom: "Uygulama|Apply",
        step: "1. Ders · 15 dk Rehberli Simülasyon|Session 1 · 15 min Guided Simulation",
        q: "Sadece güneşli örneklerle eğitilen otonom aracı yağmur ve sis testine soktuğunda doğruluk oranında ne gözlemledin?|When you tested an autonomous car trained only on sunny data in rain and fog, what happened to accuracy?",
        expected: "Güneşlide yüksek olan doğruluk, yağmur ve özellikle siste belirgin biçimde düştü.|Accuracy was high in sunny weather but dropped sharply in rain and especially fog.",
        alternatives: ["Siste çok sayıda tabelayı karıştırdı.|It confused many signs in fog.", "Eğitimde görmediği hava koşullarında başarısı geriledi.|Performance fell in weather absent from training."],
        incomplete: "Araba yavaşladı.|The car slowed down.",
        prompt: "Hava raporundaki güneşli, yağmur ve sis yüzdelerini sırayla okur musun?|Read the percentages for sunny, rain, and fog in order—what pattern appears?",
        pedagogy: "Veri dağılım kaymasını (domain shift) deneyle gözlemlenebilir kılar.|Makes domain shift directly observable."
      },
      {
        id: "L1-Q5", cat: "explore", bloom: "Uygulama|Apply",
        step: "1. Ders · 15 dk Rehberli Simülasyon|Session 1 · 15 min Guided Simulation",
        q: "Kamera çözünürlüğünü en düşük seviyeye çektiğinde araç neden daha fazla tabela hatası yaptı?|Why did the car make more traffic-sign errors when you lowered camera resolution to its minimum?",
        expected: "Daha az piksel kullanıldığı için tabeladaki sembol, harf ve kenar ayrıntıları kayboldu.|Fewer pixels erased fine symbols, letters, and edge details on traffic signs.",
        alternatives: ["Görüntü bulanıklaştı ve benzer şekilli levhalar ayırt edilemedi.|The image blurred so similarly shaped signs looked alike.", "Bilgi kaybı arttığı için özellikler seçilemedi.|Information loss hid distinguishing features."],
        incomplete: "Kamera bozuldu.|The camera broke.",
        prompt: "8×8 karelik bir ızgarada 'Dur' ile 'Yol Ver' sembolünü çizsen ikisi ayırt edilebilir mi?|If you drew 'Stop' and 'Yield' on an 8×8 grid, could you tell them apart?",
        pedagogy: "Girdi kalitesi (çözünürlük) ile sınıflandırma sınırı ilişkisini kurar.|Connects input resolution directly to classification limits."
      },
      {
        id: "L1-Q6", cat: "explore", bloom: "Uygulama|Apply",
        step: "2. Ders · 10 dk Deney Rotası|Session 2 · 10 min Inquiry Trail",
        q: "Deney Rotası'nda puanlar 42, 58, 70, 81, 92 iken fren eşiğini 40'tan 85'e çıkardığında kaç dur levhasında fren yapıldı?|In the Inquiry Trail, with stop-sign scores 42, 58, 70, 81, 92, how many stops occurred when threshold rose from 40 to 85?",
        expected: "Eşik 40'ta 5/5 dur levhasında fren yapılırken, eşik 85'te yalnızca 92 puanlı 1 levhada fren yapıldı.|At threshold 40 it braked for 5/5 stop signs; at threshold 85 only the 92-point sign (1/5) triggered braking.",
        alternatives: ["5'ten 1'e düştü.|It dropped from 5 down to 1.", "85'in altındaki 4 levha kaçırıldı.|The 4 signs below 85 were missed."],
        incomplete: "Daha az durdu.|It stopped less.",
        prompt: "42, 58, 70, 81, 92 sayılarından hangileri 85'ten büyük veya 85'e eşittir?|Which of 42, 58, 70, 81, 92 are ≥ 85?",
        pedagogy: "Karar kuralının sayısal işleyişini kesinleştiren hızlı hesap kontrolü.|Reinforces exact threshold comparison arithmetic."
      },
      {
        id: "L1-Q7", cat: "analyze", bloom: "Analiz|Analyze",
        step: "1. Ders · 5 dk Ara Değerlendirme|Session 1 · 5 min Mid-Check",
        q: "Model bir dur levhasını doğru tahmin etti ama güveni %62 çıktı; fren eşiği %70'te. Araç neden durmadı?|The model correctly predicted a stop sign at 62% confidence while the braking threshold was 70%. Why didn't the car stop?",
        expected: "Modelin tahmini doğru olsa da %62 güven puanı %70 karar eşiğinin altında kaldığı için fren kuralı tetiklenmedi.|Even though the prediction was right, 62% fell below the 70% decision threshold so braking did not trigger.",
        alternatives: ["Karar eşiği çok yüksek olduğu için fren komutu verilmedi.|The threshold was too high to trigger braking.", "Tahmin ile karar adımı ayrıdır; 62 < 70 olduğundan devam etti.|Prediction and action are separate; 62 < 70 meant proceed."],
        incomplete: "Model levhayı yanlış bildi.|The model predicted the sign wrongly.",
        prompt: "Ekrandaki iki ayrı karta bak: Model tahmini ne diyor, fren kararı ne diyor?|Look at the two separate cards: what does the prediction say vs. the brake decision?",
        pedagogy: "Model tahmini ile karar politikası ayrımını ölçer.|Assesses separation of model output and decision policy."
      },
      {
        id: "L1-Q8", cat: "analyze", bloom: "Analiz|Analyze",
        step: "2. Ders · 15 dk Aşama 4 Uygulama|Session 2 · 15 min Phase 4 Practice",
        q: "Aşama 4 'Sisli yolda fren kararı' uygulamasında yoğun siste neden 0 kaçırılan engel ve en fazla 1 gereksiz fren hedefi aynı anda sağlanamıyor?|In Phase 4 'Braking in fog', why can no threshold simultaneously achieve 0 missed obstacles and ≤1 false brake in heavy fog?",
        expected: "Yoğun siste en zayıf engel sinyali (38) en güçlü boş yol sinyalinden (61) düşük kalır; iki grup iç içe geçtiği için hiçbir tek eşik ikisini temiz ayıramaz.|In heavy fog the weakest obstacle signal (38) falls below the strongest clear-road signal (61); overlapping ranges make any single threshold fail.",
        alternatives: ["Engel ve boş yol puanları birbirine karıştığı için eşiği indirirsen gereksiz fren artıyor, yükseltirsen engel kaçıyor.|Because obstacle and clear scores overlap, lowering the threshold causes false brakes while raising it misses obstacles.", "38'de durmak için eşiği ≤38 yapınca 3 boş yol (61, 50, 38) da fren yaptırıyor.|Setting threshold ≤38 to catch 38 forces braking on 3 clear crossings (61, 50, 38)."],
        incomplete: "Uygulamada sis çok zor.|Fog is just too hard in the app.",
        prompt: "Tabloda siste en düşük engel puanı kaç, en yüksek boş yol puanı kaç? İkisini karşılaştır.|In fog, what is the lowest obstacle score and the highest clear-road score? Compare them.",
        pedagogy: "Sınıf çakışması (overlapping distributions) kavramını sezgisel olarak öğretir.|Teaches distribution overlap without heavy statistics."
      },
      {
        id: "L1-Q9", cat: "analyze", bloom: "Değerlendirme|Evaluate",
        step: "2. Ders · 5 dk Tartışma|Session 2 · 5 min Debrief",
        q: "Bir bisiklet sensörü 100 geçişin 98'ini bildi ama 2 bisikletliyi hiç görmedi (yanlış negatif). Mühendis ilk neyi incelemelidir?|A cyclist sensor caught 98 of 100 crossings but missed 2 cyclists (false negatives). What should the engineer investigate first?",
        expected: "Kaçırılan 2 bisikletlinin ortak koşullarını (ışık, açı, hava, hız) inceleyip bu eksik durumu veri setine ve güvenlik testine eklemelidir.|Investigate what the 2 missed cyclists had in common (lighting, angle, weather, speed) and address that blind spot in data and safety rules.",
        alternatives: ["Neden kaçırdığını bulup o koşula ait eğitim verisi ve ek sensör eklemeli.|Find the cause, add matching training data, and consider extra sensors.", "%98'e güvenmek yerine 2 kritik güvenlik hatasının sebebini araştırmalı.|Instead of trusting 98%, diagnose the 2 safety-critical misses."],
        incomplete: "%98 çok iyi olduğu için hiçbir şey yapmasına gerek yok.|98% is great so nothing needs changing.",
        prompt: "Kaçırılan 2 bisikletli senin arkadaşın olsaydı %98 hâlâ yeterli görünür müydü?|If those 2 missed cyclists were your friends, would 98% still feel acceptable?",
        pedagogy: "Güvenlik kritik yapay zekâda ortalama başarı yerine en kötü durum analizini öğretir.|Emphasises worst-case safety analysis over average accuracy."
      },
      {
        id: "L1-Q10", cat: "transfer", bloom: "Uygulama|Apply",
        step: "2. Ders · 5 dk Tartışma|Session 2 · 5 min Debrief",
        q: "Bir okul servisinin kamera sistemi yağmurlu akşamlarda öğrencileri zor seçiyor. Hangi iki önlemi birlikte önerirsin?|A school bus camera struggles to detect students on rainy evenings. Which two measures do you recommend together?",
        expected: "1) Yağmurlu ve loş akşam görüntüleriyle yeniden eğitim ve test yapmak, 2) Kamera yanında kızılötesi/radar sensör ve sürücü uyarısı eklemek.|1) Retrain and test on rainy dusk data, 2) Pair the camera with radar/infrared sensors and human driver alerts.",
        alternatives: ["Hem gece/yağmur verisi eklerim hem de ek sensör veya insan denetimi koyarım.|Add night/rain data plus backup sensors or human oversight.", "Düşük görüşte hızı sınırlar ve sürücüyü uyarırım.|Limit speed in low visibility and alert the driver."],
        incomplete: "Sadece fren eşiğini düşürürüm.|Just lower the braking threshold.",
        prompt: "Sadece eşiği düşürürsen yağmur damlalarında servis sürekli ani fren yapar mı?|If you only lower the threshold, might raindrops trigger sudden false braking?",
        pedagogy: "Çok katmanlı güvenlik (savunma derinliği) yaklaşımını öğrencilere tanıtır.|Introduces defence-in-depth engineering."
      },
      {
        id: "L1-Q11", cat: "transfer", bloom: "Değerlendirme|Evaluate",
        step: "2. Ders · 5 dk Çıkış Bileti|Session 2 · 5 min Exit Ticket",
        q: "Bir arkadaşın 'Eğitime sisli fotoğraflar ekledim, artık araç hiçbir koşulda hata yapmaz' diyor. Bu iddiaya nasıl yanıt verirsin?|A classmate says, 'I added foggy photos to training, so the car will never make a mistake again.' How do you respond?",
        expected: "Sis verisi hatayı azaltır ama sıfırlamaz; yoğun kar, çamurlu kamera, alışılmadık engel veya sensör arızası gibi yeni durumlarda yine hata oluşabilir.|Fog data reduces errors but never eliminates them; heavy snow, mud on the lens, novel obstacles, or sensor drift can still cause mistakes.",
        alternatives: ["Hiçbir yapay zekâ %100 hatasız değildir; her yeni ortamda tekrar test ve güvenlik sınırı gerekir.|No AI is 100% error-free; every new condition needs testing and safety limits.", "Görmediği başka hava veya sensör sorunlarında hata yapabilir.|It can still fail on unseen weather or hardware faults."],
        incomplete: "Evet, sis eklediyse artık güvendedir.|Yes, once fog is added it is safe.",
        prompt: "Kameranın camı çamurla kaplanırsa veya gece far arızalanırsa sis verisi bunu tek başına çözer mi?|If mud covers the lens or headlights fail at night, would fog photos alone fix that?",
        pedagogy: "'Yapay zekâ mükemmel çalışır' yanılgısına karşı gerçekçi mühendislik bilinci geliştirir.|Counters the 'perfect AI' myth with realistic engineering thinking."
      },
      {
        id: "L1-Q12", cat: "transfer", bloom: "Yaratma|Create",
        step: "2. Ders · 5 dk Çıkış Bileti|Session 2 · 5 min Exit Ticket",
        q: "Hastane koridorlarında ilaç taşıyacak bir otonom robot tasarlıyorsun. Hem loş ışığı hem kalabalığı dikkate alan 3 güvenlik kuralı yaz.|You are designing an autonomous medicine-delivery robot for dim, crowded hospital hallways. Write 3 safety rules.",
        expected: "1) Kamera + yakınlık sensörü (ultrasonik/LiDAR) birlikte kullanmak, 2) Düşük güven veya loş ışıkta hızı yarıya düşürmek, 3) Engel belirsizse durup görevliye bildirim göndermek.|1) Combine camera with proximity sensors, 2) Halve speed in dim light or low confidence, 3) Stop and notify staff whenever an obstacle is uncertain.",
        alternatives: ["Çift sensör, yavaş hız, belirsiz durumda güvenli duruş.|Dual sensors, slow speed, safe stop when uncertain.", "Hastane ışıkları için özel eğitim verisi + düşük eşikle güvenli duruş + insan çağrısı.|Hospital lighting data + conservative stop threshold + human alert."],
        incomplete: "Çok hızlı gitmesi için yüksek eşik koyarım.|Set a high threshold so it moves fast.",
        prompt: "Hastane koridorunda gereksiz bir saniye durmak mı yoksa bir hastaya çarpmak mı daha kötüdür?|In a hospital hallway, which is worse—pausing one extra second or bumping into a patient?",
        pedagogy: "Güvenlik tasarım ilkelerini yeni bir uygulama alanına aktarır.|Transfers safety design principles to a new domain."
      }
    ],
    misconceptions: [
      {
        id: "L1-M1",
        belief: "Modelin tahmini ile aracın fren kararı aynı şeydir.|The model's prediction and the car's braking decision are the same thing.",
        cause: "Algılama çıktısı ile karar politikasının ekranda tek adım sanılması.|Treating perception output and action policy as one step.",
        truth: "Model yalnızca olasılık/puan üretir; aracın fren yapıp yapmayacağı ayrı bir karar eşiği ve güvenlik kuralıyla belirlenir.|The model produces a score; braking is decided separately by a threshold and safety rule.",
        probe: "Model 'Dur' dediğinde güveni %60, eşik %75 ise araç fren yapar mı?|If the model predicts 'Stop' at 60% confidence and threshold is 75%, does the car brake?",
        fix: "Otonom Şehir'de 'Model tahmini' ve 'Fren kararı' kartlarını farklı eşiklerde karşılaştırın.|Compare the separate 'Model prediction' and 'Brake decision' cards across thresholds in Autonomous City."
      },
      {
        id: "L1-M2",
        belief: "Karar eşiğini %95 gibi çok yüksek tutmak aracı daha güvenli yapar.|Setting a very high threshold like 95% makes the car safer.",
        cause: "'Yüksek sayı = daha güvenli' çağrışımı.|Associating a higher number with higher safety.",
        truth: "Çok yüksek eşik aracın fren yapmasını zorlaştırır ve gerçek engelleri kaçırma (yanlış negatif) riskini büyütür.|A very high threshold makes braking harder to trigger and increases missed obstacles (false negatives).",
        probe: "Eşiği %95 yaparsan puanı %88 olan gerçek bir yayada araç durur mu?|At a 95% threshold, does the car stop for a real pedestrian scored 88%?",
        fix: "Aşama 3 Deney Rotası'nda eşiği 40'tan 85'e çıkarıp kaç dur levhasının kaçırıldığını ölçün.|Raise threshold from 40 to 85 in Phase 3 Inquiry Trail and count missed stop signs."
      },
      {
        id: "L1-M3",
        belief: "Her ortamda doğru eşiği bulursak sıfır hata elde edebiliriz.|If we just find the right threshold, we can get zero errors in any weather.",
        cause: "Çevresel gürültünün sinyal dağılımlarını çakıştırdığını gözden kaçırma.|Overlooking that environmental noise causes signal distributions to overlap.",
        truth: "Yoğun sis gibi koşullarda engel ve boş yol sinyalleri iç içe geçer; tek sensörle hiçbir eşik sıfır hata veremez.|In heavy fog obstacle and empty-road signals overlap so no single threshold gives zero error.",
        probe: "Aşama 4'te yoğun siste hangi eşik 0 kaçırılan engel ve ≤1 gereksiz fren verir?|In Phase 4 heavy fog, which threshold gives 0 FN and ≤1 FP?",
        fix: "Aşama 4 'Sisli yolda fren kararı' uygulamasında siste eşiği 0–100 arasında tarayıp sonucu gözlemleyin.|Sweep threshold 0–100 in fog inside Phase 4 'Braking in fog' to verify impossibility."
      },
      {
        id: "L1-M4",
        belief: "Güneşli havada %95 doğruluk alan kamera her havada aynı başarıyı verir.|A camera with 95% sunny accuracy performs equally well in all weather.",
        cause: "Test ortamının gerçek dünya çeşitliliğini temsil ettiğini varsayma.|Assuming clean test data represents all real-world conditions.",
        truth: "Yağmur, gece ve sis piksel kontrastını ve rengini değiştirir; eğitimde bulunmayan koşullarda doğruluk hızla düşer.|Rain, night, and fog alter pixel contrast and colour, sharply lowering accuracy on unseen conditions.",
        probe: "Sadece güneşli fotoğraflarla eğitilen model siste neden 55% civarına geriler?|Why does a sunny-trained model drop near 55% in fog?",
        fix: "Otonom Şehir hava raporunda güneşli/yağmur/gece/sis çubuklarını karşılaştırıp eğitim havuzunu genişletin.|Compare sunny/rain/night/fog bars in Autonomous City and expand the training pool."
      },
      {
        id: "L1-M5",
        belief: "Yanlış pozitif ve yanlış negatif eşit önemdedir.|False positives and false negatives matter equally.",
        cause: "İkisini de yalnızca 'hata sayısı' olarak toplama.|Counting both simply as generic 'errors'.",
        truth: "Trafikte boş yolda fren yapmak (FP) rahatsız edicidir, ancak yaya/engeli kaçırmak (FN) ölümcül sonuç doğurabilir.|Braking on an empty road (FP) is inconvenient, whereas missing a pedestrian/obstacle (FN) can be fatal.",
        probe: "1 gereksiz fren mi yoksa 1 kaçırılan yaya mı kabul edilemez?|Which is unacceptable: 1 extra brake or 1 missed pedestrian?",
        fix: "Aşama 4 uygulamasında FP ve FN sayaçlarını ayrı okuyup eşik değişiminin ikisini ters yönde nasıl etkilediğini inceleyin.|Watch separate FP and FN counters move in opposite directions while sliding the threshold in Phase 4."
      }
    ]
  };

  // ---------------------------------------------------------------------------
  // LAB 2 — DİL MODELİNİN İÇİNDE (Inside an LLM · Week 7)
  // ---------------------------------------------------------------------------
  T[2] = {
    labIdx: 2,
    slug: "llm",
    week: 7,
    lesson: {
      title: "Dil Modelinin İçinde: Token, Olasılık, Bağlam ve Kaynak Doğrulama|Inside an LLM: Tokens, Probability, Context & Evidence Verification",
      grade: "7–8",
      totalMin: 80,
      objectives: [
        "Dil modellerinin metni tokenlara bölüp sonraki token olasılığını nasıl hesapladığını açıklamak.|Explain how language models split text into tokens and compute next-token probabilities.",
        "Sıcaklık (temperature) ve bağlam penceresi ayarlarının üretilen metni nasıl değiştirdiğini deneyle göstermek.|Demonstrate how temperature and context length shape generated text.",
        "Halüsinasyonun neden oluştuğunu ve RAG (kaynak getirme) kullanımının faydaları ile sınırlarını değerlendirmek.|Evaluate why hallucinations occur and the benefits and limits of RAG (retrieval)."
      ],
      outcomes: [
        { id: "L2-O1", text: "Metnin tokenlara ayrıldığını ve bir sonraki sözcüğün olasılık dağılımından seçildiğini açıklar.|Explains tokenisation and next-token probability selection." },
        { id: "L2-O2", text: "Sıcaklık ve bağlam değişikliklerinin aday olasılıklarını nasıl etkilediğini deneyle gösterir.|Demonstrates experimentally how temperature and context shift candidate probabilities." },
        { id: "L2-O3", text: "Yüksek olasılıklı bir sözcüğün bilginin doğru olduğu anlamına gelmediğini kanıtlar (halüsinasyon).|Proves that high next-token probability does not guarantee factual truth (hallucination)." },
        { id: "L2-O4", text: "İddiaları kaynak belgelerle karşılaştırarak desteklenen, çelişen ve kanıtı yetersiz ifadeleri ayırır.|Classifies claims against sources as supported, contradicted, or insufficient evidence." }
      ],
      prerequisites: [
        "Oran ve yüzde olasılık kavramı.|Basic ratios and percentage probability.",
        "Metinde ana fikir ve kanıt cümlesi bulma becerisi.|Finding supporting sentences in a short text."
      ],
      materials: [
        "Kodera AI Lab açık cihazlar ve projektör.|Student devices running Kodera AI Lab and a projector.",
        "A4 Dil Modelinin İçinde çalışma kâğıdı.|Printed A4 Inside an LLM worksheet."
      ],
      concepts: [
        "Token (Metin parçası)|Token",
        "Sonraki sözcük olasılığı|Next-word probability",
        "Sıcaklık (Temperature)|Temperature",
        "Bağlam penceresi (Context)|Context window",
        "Halüsinasyon|Hallucination",
        "RAG (Kaynak destekli üretim)|RAG (Retrieval-Augmented Generation)"
      ],
      methods: [
        "Tahmin oyunu + canlı olasılık incelemesi|Prediction game + live probability inspection",
        "Kaynak doğrulama atölyesi (Dedektif okuma)|Source verification workshop",
        "Kontrollü deney ve tartışma|Controlled inquiry and discussion"
      ],
      session1: [
        {
          min: 5,
          phase: "Dikkat Çekme & Günlük Hayat Problemi|Hook & Daily-Life Problem",
          teacher: "Tahtaya yarım bir cümle yazar: 'Bugün hava çok sıcak olduğu için ___'. Öğrencilerin tahminlerini sayar ve bir sohbet botunun 'Okul şenliği cuma günü' diye uydurma tarih vermesini tartışır.|Writes 'It is hot today so we ___' on the board, tallies guesses, and asks why a chatbot might confidently invent a wrong school fair date.",
          student: "Cümleyi tamamlar; farklı öğrencilerin farklı ama mantıklı kelimeler önerdiğini fark eder.|Completes the sentence and notices multiple plausible continuations."
        },
        {
          min: 5,
          phase: "Ön Bilgileri Etkinleştirme|Activating Prior Knowledge",
          teacher: "Telefon klavyesindeki otomatik tamamlamayı hatırlatarak 3 ön bilgi sorusu sorar.|Connects to phone autocomplete and asks 3 prior-knowledge questions.",
          student: "Sohbet botlarının 'ansiklopedi araması' mı yoksa 'sözcük tahmini' mi yaptığını tartışır.|Discusses whether chatbots look up facts or predict likely next words."
        },
        {
          min: 10,
          phase: "Kavram Öğretimi|Concept Instruction",
          teacher: "Dil Modelinin İçinde arayüzünde tokenları, olasılık çubuklarını, sıcaklık (0.2 vs 1.4) ve bağlam etkisini gösterir; yerel küçük n-gram modelinin büyük LLM'lere öğretici bir basitleştirme olduğunu belirtir.|Shows tokens, probability bars, temperature (0.2 vs 1.4), and context in Inside an LLM; notes the local n-gram model is a teaching simplification of large LLMs.",
          student: "Sıcaklık arttıkça düşük olasılıklı sözcüklerin nasıl şans kazandığını gözlemler.|Observes how higher temperature gives lower-probability words a chance."
        },
        {
          min: 15,
          phase: "Rehberli Simülasyon (Üretim & Kaynak Kontrolü)|Guided Simulation (Generation & Evidence)",
          teacher: "Öğrencilerin sıcaklık/bağlam deneyini yapmasını ve ardından 20 belgelik okul arşivinde iddiaları 'Destekleniyor / Çelişiyor / Kanıt yetersiz' olarak sınıflandırmasını yönetir.|Guides temperature/context trials, then has students verify claims against the 20-doc school archive as Supported / Contradicted / Insufficient.",
          student: "Farklı sıcaklıklarda üretilen kelimeleri karşılaştırır ve en az 3 iddiayı kaynak belgeyle eşleştirir.|Compares outputs across temperatures and matches at least 3 claims to archive documents."
        },
        {
          min: 5,
          phase: "Ara Değerlendirme|Mid-Lesson Check",
          teacher: "'Kütüphane 16:00'da kapanır' belgesinden 'Pazar açıktır' sonucunun neden çıkarılamayacağını sorar.|Asks why 'Library closes at 16:00' cannot prove or disprove 'Open on Sunday'.",
          student: "Belgede hafta sonu bilgisi olmadığı için 'Kanıt yetersiz' seçilmesi gerektiğini savunur.|Argues that missing weekend info means 'Insufficient evidence'."
        }
      ],
      session2: [
        {
          min: 5,
          phase: "Tekrar & Bağlantı Kurma|Review & Reconnect",
          teacher: "Token → olasılık → üretim → doğrulama zincirini tahtada özetler.|Recaps the chain: token → probability → generation → verification.",
          student: "Halüsinasyon kavramını bir cümleyle kendi sözleriyle tanımlar.|Defines hallucination in one clear sentence."
        },
        {
          min: 10,
          phase: "Aşama 3 · Deney Rotası|Phase 3 · Inquiry Trail",
          teacher: "Dil Modeli Deney Rotası'nı (3 cumartesi örneğine karşı 1, 3, 9 cuma örneği) açtırır.|Opens the LLM Inquiry Trail (1, 3, 9 Friday examples vs. 3 Saturday examples).",
          student: "Cuma olasılığının %25 → %50 → %75 değiştiğini hesaplar; gerçek şenlik tarihinin değişmediğini, yalnızca örnek oranının değiştiğini kanıtlar.|Computes Friday probability shifting 25% → 50% → 75% and proves only sample frequency changed, not the real fair date."
        },
        {
          min: 15,
          phase: "Aşama 4 · Uygulama (Tahminden Kanıta)|Phase 4 · Hands-on (From Prediction to Evidence)",
          teacher: "Aşama 4 'Tahminden kanıta' uygulamasını yürütür: önce bağlamsız/bağlamlı frekans tahmini, sonra eski duyuru tuzağından kaçınarak güncel okul takviminden doğrulama.|Runs Phase 4 'From prediction to evidence': frequency prediction with/without context, then choosing the current calendar over an outdated notice.",
          student: "Robotik/Tiyatro kulübü bağlamını açıp olasılık değişimini görür, eski duyuru yerine güncel belgeyi seçip gerçek günü doğrular.|Toggles club context to see probability shift, selects the current source over the outdated one, and verifies the true day."
        },
        {
          min: 5,
          phase: "Sonuçları Tartışma|Results Debrief",
          teacher: "'RAG kullandığımızda yanlış belge (eski duyuru) getirilirse ne olur?' sorusunu tartışır.|Discusses: 'What happens in RAG if search retrieves an outdated or wrong document?'",
          student: "RAG'ın halüsinasyonu azalttığını ama güncel olmayan veya yanlış kaynak gelirse yine hatalı cevap çıkabileceğini açıklar.|Explains that RAG reduces hallucinations yet still errs if an outdated or wrong source is retrieved."
        },
        {
          min: 5,
          phase: "Çıkış Bileti & Kısa Test|Exit Ticket & Quick Check",
          teacher: "Çıkış biletini ve Kısa Test'i başlatır.|Administers exit ticket and Quick Check.",
          student: "Yapay zekâdan alınan bir bilgiyi doğrulamak için 2 adımlık kontrol kuralı yazar ve Kısa Test'i tamamlar.|Writes a 2-step fact-check rule for AI outputs and completes the Quick Check."
        }
      ],
      assessment: "Biçimlendirici: Aşama 3 oran hesabı + Aşama 4 güncel kaynak seçimi. Özetleyici: Kısa Test (12 soru) ve Dil Modeli analitik rubriği.|Formative: Phase 3 frequency calculation + Phase 4 current-source selection. Summative: 12-question Quick Check and LLM rubric.",
      differentiation: {
        support: "Olasılık hesaplarında kesir tablosu verin (1/4=%25, 3/6=%50, 9/12=%75).|Provide a fraction-to-percent table (1/4=25%, 3/6=50%, 9/12=75%).",
        core: "Hem bağlam etkisini hem de eski/güncel belge ayrımını iki kulüp için de tamamlatın.|Complete both context switching and outdated-vs-current verification for both clubs.",
        extension: "Öğrencilere kendi 5 cümlelik 'mini okul korpusu' yazdırıp bir kelimenin olasılığını nasıl kaydırabileceklerini hesaplattırın.|Have students write a 5-sentence mini corpus and calculate how repeating one sentence shifts probabilities."
      },
      closure: "Ana fikir: Dil modeli doğruluğu 'bilmez', metin kalıplarına göre olası token seçer; kritik bilgiler her zaman güvenilir ve güncel birincil kaynaklarla doğrulanmalıdır.|Key takeaway: Language models predict likely tokens rather than knowing truth; important claims must always be verified against current primary sources."
    },
    prep: {
      tech: [
        "Tarayıcıda tamamen çevrimdışı çalışır; harici LLM API'si veya internet gerektirmez.|Runs 100% offline in browser; no external LLM API required."
      ],
      tools: [
        "Öğrenci cihazları, projektör, A4 Dil Modelinin İçinde çalışma kâğıdı.|Student devices, projector, printed A4 Inside an LLM worksheet."
      ],
      checklist: [
        "Dil Modelinin İçinde laboratuvarı ve 20 belgelik okul arşivi kontrol edildi.|Checked Inside an LLM lab and 20-document school archive.",
        "Aşama 3 (1/3/9 cuma) ve Aşama 4 (Robotik/Tiyatro güncel belge) akışları test edildi.|Tested Phase 3 (1/3/9 Friday) and Phase 4 (current vs. outdated doc).",
        "A4 çalışma kâğıdı ve ayrı cevap anahtarı hazırlandı.|Prepared A4 worksheet and separate answer key."
      ],
      simulations: [
        "Dil Modelinin İçinde (Token, Sıcaklık, Bağlam, RAG Arşiv)|Inside an LLM (Tokens, Temperature, Context, RAG Archive)",
        "Aşama 3 Deney Rotası (Cuma vs. Cumartesi örnek sıklığı)|Phase 3 Inquiry Trail (Friday vs. Saturday example counts)",
        "Aşama 4 Uygulaması: Tahminden Kanıta (Bağlam + Güncel Takvim)|Phase 4 Practice: From Prediction to Evidence (Context + Current Calendar)"
      ],
      seating: "Küçük tartışma grupları veya eşli çalışma düzeni (metin ve kaynak karşılaştırmasına uygun).|Pair or small-group seating suited for reading and comparing sources.",
      grouping: {
        individual: "Her öğrenci kendi cümle üretimini deneyip kaynak kartlarını değerlendirir.|Each student tests generation settings and classifies source cards.",
        group: "Bir öğrenci 'Dil Modeli' (olasılık tahmincisi), diğer öğrenci 'Editör/Doğrulayıcı' (kaynak kontrolü) rolünü alır.|One student plays 'Language Model' (probability predictor) and the other 'Fact-Checker' (source verifier)."
      },
      troubleshooting: [
        { issue: "Öğrenci 'Model bu okul tarihini biliyor' diye düşünüyor.|Student assumes the model actually knows the school date.", fix: "Aynı cümleyi eğitim metnine 5 kez ekleyince olasılığın değiştiğini ama okulun gerçek takviminin değişmediğini gösterin.|Show that repeating a sentence 5 times changes probabilities without changing the real school calendar." },
        { issue: "Aşama 4'te eski duyuruyu (old:true) seçtiği için geçemiyor.|Stuck in Phase 4 after picking the outdated notice.", fix: "Belge tarihlerini/güncel etiketini karşılaştırmasını isteyin: eski duyuru güncel takvimin yerini tutmaz.|Prompt them to check document dates/recency: an outdated notice cannot override the current calendar." }
      ],
      offline: "Bilgisayarsız 'Torbadan Sözcük Çekme (N-Gram) Oyunu': Bir torbaya 'Cuma' yazan 3 kâğıt, 'Cumartesi' yazan 3 kâğıt koyun. Öğrenciler çekip olasılığı (%50-%50) görsün. Sonra torbaya 6 'Cuma' daha atın (9 Cuma, 3 Cumartesi → %75 Cuma). Öğrencilere sorun: 'Torbaya kâğıt atınca okul şenliğinin gerçek günü değişti mi?' Ardından zarftan 'Güncel Okul Takvimi: Şenlik Salı' notunu çıkarın!|Unplugged 'Word-Bag N-Gram Game': Put 3 'Friday' and 3 'Saturday' slips in a bag (50/50). Add 6 more 'Friday' slips (75% Friday). Ask: 'Did adding paper slips change the real school fair date?' Then open the sealed 'Current School Calendar: Fair is Tuesday'!"
    },
    questions: [
      {
        id: "L2-Q1", cat: "prior", bloom: "Hatırlama|Remember",
        step: "1. Ders · 5 dk Ön Bilgi|Session 1 · 5 min Prior Knowledge",
        q: "Telefonunda mesaj yazarken klavyenin üstünde beliren 3 öneri kelimesi sence nasıl seçiliyor?|How do you think the 3 suggested words above your phone keyboard are chosen as you type?",
        expected: "Daha önce yazılan cümlelerde o sözcükten sonra en sık hangi kelimelerin geldiğine bakılarak olasılıkla öneriliyor.|By looking at which words most frequently followed the previous words in past text.",
        alternatives: ["Sık kullanılan kalıplara göre tahmin ediyor.|It predicts based on common word patterns.", "Önceki kelimeden sonra en olası sözcükleri listeliyor.|It lists the most likely next words."],
        incomplete: "Telefon aklımı okuyor.|The phone reads my mind.",
        prompt: "'İyi ___' yazdığında neden 'günler' veya 'akşamlar' çıkar da 'sandalye' çıkmaz?|When you type 'Good ___', why do 'morning' or 'luck' appear instead of 'chair'?",
        pedagogy: "Soyut dil modelini öğrencinin her gün gördüğü klavye tahminine bağlar.|Anchors LLMs to everyday keyboard autocomplete."
      },
      {
        id: "L2-Q2", cat: "prior", bloom: "Anlama|Understand",
        step: "1. Ders · 10 dk Kavram Öğretimi|Session 1 · 10 min Concept Instruction",
        q: "Dil modelleri bir cümleyi işlerken neden metni 'token' adı verilen parçalara ayırır?|Why do language models split sentences into pieces called 'tokens' before processing them?",
        expected: "Kelime veya hece parçalarına ayırıp her parçaya sayısal kimlik vererek olasılık hesabı yapabilmek için.|To split text into word/subword pieces with numeric IDs so it can compute probabilities.",
        alternatives: ["Bilgisayar harf yerine sayı işlediği için metni standart parçalara böler.|Computers process numbers, so text is split into standard chunks.", "Yeni veya ekli kelimeleri de tanıyabilmek için alt parçalara ayırır.|Subword chunks help handle suffixes and unfamiliar words."],
        incomplete: "Cümleyi kısaltmak için.|To make sentences shorter.",
        prompt: "Türkçede 'kitaplarımızdan' gibi uzun ekli bir kelimeyi tek kalıp yerine parçalara ayırmak neden kolaylık sağlar?|Why is splitting a long suffixed word into pieces helpful?",
        pedagogy: "Token kavramını Türkçe eklemeli yapı örneğiyle anlaşılır kılar.|Explains tokens naturally using agglutinative Turkish words."
      },
      {
        id: "L2-Q3", cat: "prior", bloom: "Anlama|Understand",
        step: "1. Ders · 5 dk Ön Bilgi|Session 1 · 5 min Prior Knowledge",
        q: "Bir bilgiyi arkadaşından duyduğunda doğru olduğundan nasıl emin olursun?|When you hear a claim from a friend, how do you verify whether it is actually true?",
        expected: "Resmî duyuru, ders kitabı veya güvenilir birincil kaynakla karşılaştırarak doğrularım.|I verify it against an official notice, textbook, or reliable primary source.",
        alternatives: ["Birden fazla güvenilir kaynağa bakarım.|I cross-check multiple trustworthy sources.", "Okulun veya kurumun kendi duyurusunu okurum.|I read the organisation's official announcement."],
        incomplete: "Arkadaşım kendinden emin söylüyorsa inanırım.|If my friend sounds sure, I believe it.",
        prompt: "Birisi çok kendinden emin ve akıcı konuşuyorsa söylediği tarih kesin doğru mudur?|If someone speaks smoothly and confidently, is the date they give guaranteed to be right?",
        pedagogy: "Akıcılık ile doğruluk ayrımına giriş yapar.|Introduces fluency vs. factual accuracy."
      },
      {
        id: "L2-Q4", cat: "explore", bloom: "Uygulama|Apply",
        step: "1. Ders · 15 dk Rehberli Simülasyon|Session 1 · 15 min Guided Simulation",
        q: "Sıcaklık (temperature) ayarını 0.2'den 1.4'e yükselttiğinde üretilen cümlelerde nasıl bir değişiklik gözlemledin?|How did generated text change when you increased temperature from 0.2 to 1.4?",
        expected: "Düşük sıcaklıkta hep en yüksek olasılıklı güvenli kelimeler seçilirken, yüksek sıcaklıkta daha sürprizli/çeşitli ama bazen tutarsız kelimeler geldi.|At low temperature it picked the top safe words; at high temperature it produced more varied/creative yet sometimes less coherent words.",
        alternatives: ["0.2'de hep aynı kelime geldi, 1.4'te farklı kelimeler çıktı.|0.2 repeated the top choice; 1.4 produced varied options.", "Sıcaklık arttıkça rastgelelik ve çeşitlilik arttı.|Higher temperature increased randomness and variety."],
        incomplete: "Metin daha uzun oldu.|The text got longer.",
        prompt: "Aynı başlangıç cümlesiyle 0.2 ve 1.4 ayarında 3'er kez üretim yapıp aday listesini karşılaştır.|Generate 3 times each at 0.2 and 1.4 from the same prompt and compare candidates.",
        pedagogy: "Sıcaklık parametresinin olasılık dağılımını nasıl düzleştirdiğini sezgisel olarak gösterir.|Intuitively demonstrates probability smoothing with temperature."
      },
      {
        id: "L2-Q5", cat: "explore", bloom: "Uygulama|Apply",
        step: "2. Ders · 15 dk Aşama 4 Uygulama|Session 2 · 15 min Phase 4 Practice",
        q: "Aşama 4 'Tahminden kanıta' uygulamasında 'Bağlamı kullan' seçeneğini açtığında Robotik Kulübü için sonraki gün tahmini neden değişti?|In Phase 4 'From prediction to evidence', why did enabling 'Use context' change the next-day prediction for Robotics Club?",
        expected: "Bağlam kapalıyken tüm kulüplerin örnekleri birlikte sayılıyordu (Cumartesi ağırlıklı); bağlam açılınca yalnızca Robotik örnekleri sayıldı ve Cuma öne geçti.|Without context all clubs were pooled (favouring Saturday); with context only Robotics rows were counted, shifting the prediction to Friday.",
        alternatives: ["Sadece ilgili kulübün cümlelerine bakınca sayım oranı değişti.|Filtering to the matching club changed the frequency counts.", "Bağlam, alakasız kulüp örneklerini eledi.|Context filtered out unrelated club examples."],
        incomplete: "Takvim değişti.|The calendar changed.",
        prompt: "Tablodaki Robotik satırlarını (2 Cuma, 1 Cumartesi) tüm satırlarla (3 Cuma, 4 Cumartesi) karşılaştır.|Compare Robotics rows (2 Fri, 1 Sat) against all rows (3 Fri, 4 Sat).",
        pedagogy: "Bağlam penceresinin koşullu olasılığı nasıl değiştirdiğini somut sayımla gösterir.|Makes conditional probability visible via tiny counts."
      },
      {
        id: "L2-Q6", cat: "explore", bloom: "Uygulama|Apply",
        step: "1. Ders · 15 dk Rehberli Simülasyon|Session 1 · 15 min Guided Simulation",
        q: "Yerel n-gram modeline aynı cümleyi 5 kez üst üste eklediğinde sonraki kelime olasılıklarına ne oldu?|What happened to next-word probabilities when you added the same sentence 5 times to the local n-gram model?",
        expected: "Eklenen cümledeki kelime çiftinin sayımı arttığı için o kelimenin seçilme olasılığı hızla yükseldi.|Repeating the sentence boosted that word pair's count, sharply raising its probability.",
        alternatives: ["O kelime artık neredeyse hep ilk sırada çıktı.|That word jumped to the top choice.", "Eğitim verisindeki tekrar sıklığı olasılığı o yöne kaydırdı.|Higher frequency in training pulled probability toward that word."],
        incomplete: "Model cümlenin doğru olduğunu anladı.|The model learned the sentence was true.",
        prompt: "Yanlış bir bilgiyi de 5 kez yazsan olasılığı yine yükselir miydi?|If you typed a false sentence 5 times, would its probability rise too?",
        pedagogy: "Frekansın doğruluk değil yalnızca veri sıklığı olduğunu kanıtlar.|Proves frequency reflects data repetition, not truth."
      },
      {
        id: "L2-Q7", cat: "analyze", bloom: "Analiz|Analyze",
        step: "2. Ders · 10 dk Deney Rotası|Session 2 · 10 min Inquiry Trail",
        q: "Deney Rotası'nda Cuma örnekleri 1 iken olasılık %25, 9 iken %75 çıktı. Buna bakarak 'Şenlik kesin Cuma günüdür' diyebilir miyiz?|In the Inquiry Trail, Friday probability rose from 25% (1 example) to 75% (9 examples). Can we conclude the fair is definitely on Friday?",
        expected: "Hayır; %75 yalnızca örnek metinlerdeki oranıdır, şenliğin gerçek tarihini belirlemez. Resmî okul takvimi kontrol edilmelidir.|No; 75% is only the ratio in sample texts, not the actual date. We must check the official school calendar.",
        alternatives: ["Diyemeyiz, çünkü örnekler eski veya yanlış olabilir.|We cannot; the training examples may be outdated or wrong.", "Yüksek olasılık yalnızca sık yazıldığını gösterir, gerçekliğini kanıtlamaz.|High probability only shows frequent mention, not factual truth."],
        incomplete: "%75 yüksek olduğu için büyük ihtimalle doğrudur.|75% is high so it is probably true.",
        prompt: "Eski duyurularda 9 kez 'Cuma' yazıyor ama bu yıl müdürlük 'Salı' dediyse hangisi doğrudur?|If 9 old flyers say 'Friday' but this year's official calendar says 'Tuesday', which is right?",
        pedagogy: "Olasılıksal dil tahmini ile gerçek dünya doğrulaması arasındaki köprüyü netleştirir.|Clearly separates probabilistic language prediction from real-world truth."
      },
      {
        id: "L2-Q8", cat: "analyze", bloom: "Analiz|Analyze",
        step: "1. Ders · 5 dk Ara Değerlendirme|Session 1 · 5 min Mid-Check",
        q: "Okul arşivi belgesinde 'Kütüphane hafta içi 16:00'da kapanır' yazıyor; hafta sonundan hiç söz edilmiyor. 'Pazar günü açıktır' iddiasını nasıl etiketlersin?|The school archive states 'The library closes at 16:00 on weekdays' and says nothing about weekends. How should you label 'Open on Sunday'?",
        expected: "'Kanıt yetersiz' olarak etiketlerim; çünkü belge Pazar gününü ne doğruluyor ne de yalanlıyor.|Label it 'Insufficient evidence', because the document neither confirms nor contradicts Sunday hours.",
        alternatives: ["Ne doğru ne yanlış diyebiliriz; ek kaynak gerekir.|We can say neither true nor false; another source is needed.", "Belgede hafta sonu bilgisi yok, bu yüzden kanıt yetersizdir.|Weekend info is absent, so evidence is insufficient."],
        incomplete: "'Çelişiyor' derim çünkü Pazar yazmıyor.|'Contradicted' because Sunday is not listed.",
        prompt: "Bir şeyin belgede hiç geçmemesi onun kesinlikle yanlış olduğunu kanıtlar mı?|Does the absence of a mention prove a claim is definitely false?",
        pedagogy: "Üçlü kanıt sınıflandırmasını (Desteklenen / Çelişen / Kanıt yetersiz) güçlendirir.|Reinforces three-way evidence evaluation."
      },
      {
        id: "L2-Q9", cat: "analyze", bloom: "Değerlendirme|Evaluate",
        step: "2. Ders · 5 dk Tartışma|Session 2 · 5 min Debrief",
        q: "Bir okul danışma botu RAG (kaynak getirme) kullanıyor ama arama adımı geçen yılın eski etkinlik duyurusunu çekiyor. Sonuç neden hatalı olabilir?|A school info bot uses RAG, but search retrieves last year's outdated flyer. Why can the answer still be wrong?",
        expected: "RAG modeli getirilen belgeye dayanarak cevap verir; eğer getirilen kaynak eski veya yanlışsa bot yine yanlış ama kaynaklı görünen bir cevap üretir.|RAG answers from the retrieved document; if retrieval fetches an outdated or wrong file, the bot still produces a wrong answer.",
        alternatives: ["Kaynak güncel değilse RAG doğru bilgi veremez.|Outdated sources cause RAG to give outdated answers.", "RAG halüsinasyonu azaltır ama kaynak seçimi hatalıysa tüm hataları önleyemez.|RAG lowers hallucinations but cannot stop bad-retrieval errors."],
        incomplete: "RAG kullanıldığı için asla hata yapmaz.|Because it uses RAG it never makes errors.",
        prompt: "Aşama 4'te 'eski duyuru' kartını seçtiğinde doğru güne ulaşabildin mi?|In Phase 4, when you picked the outdated notice, did you reach the right day?",
        pedagogy: "'RAG bütün hataları sıfırlar' kavram yanılgısını önler.|Prevents the 'RAG eliminates all errors' misconception."
      },
      {
        id: "L2-Q10", cat: "transfer", bloom: "Uygulama|Apply",
        step: "2. Ders · 5 dk Tartışma|Session 2 · 5 min Debrief",
        q: "Tarih ödevinde bir sohbet botu sana bir antlaşmanın yılını ve madde listesini verdi. Ödevine yazmadan önce hangi adımları izlersin?|A chatbot gave you a treaty year and list of articles for history homework. What steps should you take before submitting it?",
        expected: "Tarihi ve maddeleri ders kitabı, ansiklopedi veya güvenilir tarih kurumunun sitesinden kontrol ederim; tutarsız kısımları düzeltirim.|Cross-check the year and clauses against the textbook or a trusted history archive and correct any discrepancies.",
        alternatives: ["En az bir güvenilir birincil kaynaktan yılı doğrularım.|Verify the year in at least one reliable primary source.", "Botu taslak/fikir için kullanır, gerçek bilgileri kaynakla doğrularım.|Use the bot for brainstorming but verify facts with sources."],
        incomplete: "Cümle çok düzgün olduğu için doğrudan kopyalarım.|Copy it straight because it reads smoothly.",
        prompt: "Sohbet botu akıcı bir paragraf içinde bir tarihi 10 yıl kaydırarak uydurabilir mi?|Could a chatbot write a smooth paragraph while inventing a date 10 years off?",
        pedagogy: "Günlük ödev alışkanlıklarında sorumlu AI okuryazarlığı kazandırır.|Builds responsible AI literacy for homework."
      },
      {
        id: "L2-Q11", cat: "transfer", bloom: "Değerlendirme|Evaluate",
        step: "2. Ders · 5 dk Çıkış Bileti|Session 2 · 5 min Exit Ticket",
        q: "Laboratuvardaki yerel küçük n-gram modeli ile büyük sohbet modelleri (ChatGPT/Gemini vb.) arasında hangi benzerlik ve hangi fark vardır?|How is the small local n-gram model in this lab similar to—and different from—large chat models?",
        expected: "Benzerlik: İkisi de önceki bağlama bakarak sonraki token olasılığını hesaplar. Fark: Büyük modeller milyarlarca parametre ve derin dikkat (attention) katmanıyla çok daha uzun bağlamı işler ama yine doğruluk garantisi vermez.|Similarity: both predict next-token probabilities from prior context. Difference: large LLMs use billions of parameters and deep attention for much longer context, yet still lack truth guarantees.",
        alternatives: ["İkisi de olasılıkla kelime seçer; büyük modeller çok daha geniş veri ve mimari kullanır.|Both pick words by probability; large models use far more data and neural layers.", "Küçük model temel fikri öğretir, büyük model daha karmaşık desenleri yakalar.|The local model teaches the core idea; large models capture richer patterns."],
        incomplete: "Aralarında hiçbir fark yoktur.|There is no difference between them.",
        prompt: "Küçük modelimiz sadece son 1–2 kelimeye bakarken, büyük bir dil modeli tüm paragrafı nasıl takip eder?|Our tiny model checks 1–2 words; how does a large LLM track an entire paragraph?",
        pedagogy: "Öğretici basitleştirme ile gerçek üretim modelleri arasındaki sınırı dürüstçe kurar.|Honesty about pedagogical simplification vs. real LLMs."
      },
      {
        id: "L2-Q12", cat: "transfer", bloom: "Yaratma|Create",
        step: "2. Ders · 5 dk Çıkış Bileti|Session 2 · 5 min Exit Ticket",
        q: "Okul kütüphanesi için öğrencilere kitap ve çalışma saati sorusu yanıtlayan bir yapay zekâ asistanı tasarlıyorsun. Yanlış bilgi riskini azaltmak için 3 kural koy.|You are designing an AI assistant for school library books and hours. Set 3 rules to reduce misinformation.",
        expected: "1) Yalnızca güncel kütüphane duyurularına (RAG) bağlamak, 2) Kaynakta bilgi yoksa tahmin etmek yerine 'Belgede bilgi yok' dedirtmek, 3) Cevabın yanında kaynak belge adını göstermek.|1) Ground answers only in current library notices (RAG), 2) Reply 'Not in documents' instead of guessing when missing, 3) Display the cited document next to each answer.",
        alternatives: ["Güncel belge arşivi, kaynak gösterme ve kanıt yetersizse kütüphaneciye yönlendirme.|Current archive, citations, and referring to the librarian when evidence is missing.", "Düşük sıcaklık + güncel RAG arşivi + kaynak linki.|Low temperature + updated RAG archive + source citation."],
        incomplete: "Sıcaklığı en yükseğe çıkarırım.|Turn temperature up to maximum.",
        prompt: "Kütüphanenin kar tatilinde açık olup olmadığı eski dosyada yazmıyorsa bot ne demelidir?|If the file says nothing about snow-day hours, what should the bot say?",
        pedagogy: "Sorumlu RAG sistem tasarımını öğrenci düzeyinde sentezletir.|Synthesises responsible RAG design at student level."
      }
    ],
    misconceptions: [
      {
        id: "L2-M1",
        belief: "Dil modeli ürettiği bilginin gerçek olup olmadığını bilir.|A language model knows whether the information it generates is true.",
        cause: "Akıcı, kendinden emin insan benzeri cümleler kurması.|Fluent, confident human-like phrasing.",
        truth: "Dil modeli gerçek dünyayı doğrulamaz; yalnızca önceki tokenlara göre en olası devam tokenlarını üretir.|A language model does not verify reality; it predicts probable next tokens from text patterns.",
        probe: "Bir kelimenin olasılığı %92 çıkarsa bu bilginin kesin doğru olduğunu kanıtlar mı?|If a word has 92% probability, does that prove the statement is true?",
        fix: "Aşama 3 Deney Rotası'nda Cuma örneklerini artırıp olasılık %75'e çıksa bile gerçek tarihin takvimden kontrol edilmesi gerektiğini gösterin.|Show in Phase 3 Inquiry Trail that raising Friday examples to 75% still requires checking the real calendar."
      },
      {
        id: "L2-M2",
        belief: "RAG (kaynak kullanımı) tüm halüsinasyonları ve hataları tamamen ortadan kaldırır.|RAG completely eliminates all hallucinations and errors.",
        cause: "'Belgeye bakıyorsa artık hiç yanılmaz' varsayımı.|Assuming document lookup guarantees perfection.",
        truth: "RAG hataları önemli ölçüde azaltır, ancak arama yanlış/eski belge getirirse veya model belgeyi yanlış özetlerse hâlâ hata oluşabilir.|RAG greatly reduces errors, yet outdated/wrong retrieved files or misreadings still cause mistakes.",
        probe: "Arama motoru geçen yılın duyurusunu getirirse RAG doğru tarih verebilir mi?|If search fetches last year's flyer, can RAG give this year's date?",
        fix: "Aşama 4 'Tahminden kanıta' uygulamasında eski duyuru (old) ile güncel takvimi karşılaştırın.|Compare the outdated notice against the current calendar inside Phase 4."
      },
      {
        id: "L2-M3",
        belief: "Sıcaklık (temperature) ayarı dil modelinin zekâsını veya doğruluğunu artırır.|Higher temperature makes a language model smarter or more accurate.",
        cause: "Yüksek değeri 'daha güçlü' şeklinde yorumlama.|Interpreting a higher slider value as 'stronger'.",
        truth: "Sıcaklık yalnızca aday token seçimindeki rastgeleliği ayarlar; yüksek sıcaklık çeşitliliği artırır ama tutarlılığı ve doğruluğu düşürebilir.|Temperature only controls sampling randomness; high values boost variety but can harm coherence and factuality.",
        probe: "Matematik sorusu çözerken sıcaklığı çok yükseltmek daha mı iyi olur?|Would cranking temperature high help when solving a factual question?",
        fix: "Dil Modelinin İçinde laboratuvarında sıcaklık 0.2 ile 1.4 çıktılarını aynı cümle üzerinde yan yana kıyaslayın.|Compare temperature 0.2 vs. 1.4 on the same prompt inside Inside an LLM."
      },
      {
        id: "L2-M4",
        belief: "Belgede bahsedilmeyen bir iddia otomatik olarak yanlıştır.|Any claim not mentioned in a source is automatically false.",
        cause: "Doğru/yanlış ikili düşünme alışkanlığı.|Binary true/false habit.",
        truth: "Kaynak o konudan hiç söz etmiyorsa iddia çelişmiyor, yalnızca 'kanıt yetersiz' durumundadır; ek kaynak gerekir.|If the source is silent on the topic, the verdict is 'insufficient evidence', not 'contradicted'.",
        probe: "Belge yalnız hafta içi saatlerini yazıyorsa 'Cumartesi açık' iddiası çelişiyor mu, kanıtı mı yetersiz?|If a notice only lists weekday hours, is 'Open Saturday' contradicted or lacking evidence?",
        fix: "Dil Modelinin İçinde RAG doğrulama görevinde 3 durumu (Destekleniyor / Çelişiyor / Kanıt yetersiz) birlikte sınıflandırın.|Classify all three states (Supported / Contradicted / Insufficient) in the LLM RAG verifier."
      },
      {
        id: "L2-M5",
        belief: "Dil modelleri cevapları internetten hazır metin olarak kopyalayıp yapıştırır.|Language models simply copy-paste pre-written answers from the internet.",
        cause: "Arama motoru ile üretken dil modelini aynı araç sanma.|Conflating a search engine with a generative language model.",
        truth: "Dil modeli metni önceden kayıtlı tek bir sayfadan kopyalamaz; her seferinde token token olasılıkla yeni cümle oluşturur.|A language model generates new text token-by-token from learned probabilities rather than pasting one stored page.",
        probe: "Aynı soruyu yüksek sıcaklıkta iki kez sorduğunda neden farklı cümleler çıkabilir?|Why can the same prompt produce different wording twice at high temperature?",
        fix: "Dil Modelinin İçinde adım adım token üretim düğmesiyle her kelimenin o anda nasıl seçildiğini izleyin.|Step through token-by-token generation inside Inside an LLM."
      }
    ]
  };
})(typeof window !== "undefined" ? window : globalThis);
/*
 * Kodera AI Lab — Phase 5A Teacher Curriculum Pack 2 (Labs 3, 4, 5)
 *   [3] Sosyal Medya Algoritması (Social Media Algorithm) — Week 9
 *   [4] Oyun Zekâsı Arenası (Game AI Arena / RL) — Week 6
 *   [5] Yapay Beyin Stüdyosu (Neural Brain Studio) — Week 3
 */
(function (root) {
  const T = (root.__KODERA_P5_TEACHER__ = root.__KODERA_P5_TEACHER__ || {});

  // ---------------------------------------------------------------------------
  // LAB 3 — SOSYAL MEDYA ALGORİTMASI (Social Media Algorithm · Week 9)
  // ---------------------------------------------------------------------------
  T[3] = {
    labIdx: 3,
    slug: "social",
    week: 9,
    lesson: {
      title: "Sosyal Medya Algoritması: Sinyaller, Sıralama ve Filtre Balonu|Social Media Algorithm: Signals, Ranking & Filter Bubbles",
      grade: "5–8",
      totalMin: 80,
      objectives: [
        "Öneri sistemlerinin izleme süresi, beğeni ve geçme gibi etkileşim sinyallerini puanlayarak akışı nasıl sıraladığını açıklamak.|Explain how recommender systems score signals like watch time, likes, and skips to rank a feed.",
        "Filtre balonunun nasıl oluştuğunu ve çeşitlilik (keşif) kuralıyla nasıl kırılabileceğini deneyle göstermek.|Demonstrate how filter bubbles form and how diversity/exploration rules break them.",
        "Aynı kullanıcı davranışının farklı niyetleri temsil edebileceğini eleştirel biçimde değerlendirmek.|Critically evaluate why identical user signals can reflect different real intentions."
      ],
      outcomes: [
        { id: "L3-O1", text: "Etkileşim sinyallerinin (izleme süresi, beğeni, geçme) öneri puanlarını ve sıralamayı nasıl değiştirdiğini açıklar.|Explains how signals (watch time, likes, skips) shift ranking scores and feed order." },
        { id: "L3-O2", text: "Tek yönlü etkileşimlerin filtre balonu oluşturduğunu iki profil karşılaştırmasıyla kanıtlar.|Demonstrates via two-profile comparison how one-sided interactions create filter bubbles." },
        { id: "L3-O3", text: "Uzun izleme veya tekrar izleme gibi davranışların tek bir kesin kullanıcı niyetini göstermediğini yorumlar.|Interprets why long watch time or replays do not prove a single viewer motive." },
        { id: "L3-O4", text: "Çeşitlilik kuralı ekleyerek daha sağlıklı ve dengeli bir öneri akışı tasarlar.|Designs a healthier, balanced recommendation feed by introducing a diversity rule." }
      ],
      prerequisites: [
        "Temel toplama/çıkarma ve sıralama.|Basic addition/subtraction and ordering.",
        "Video akışı ve beğeni/geçme deneyimi.|Everyday familiarity with video feeds."
      ],
      materials: [
        "Kodera AI Lab açık öğrenci cihazları (Reels simülasyonu).|Student devices running Kodera AI Lab (Reels simulation).",
        "A4 Sosyal Medya Algoritması çalışma kâğıdı.|Printed A4 Social Media Algorithm worksheet."
      ],
      concepts: [
        "Öneri sistemi|Recommender system",
        "Etkileşim sinyali|Engagement signal",
        "Sıralama puanı|Ranking score",
        "Filtre balonu|Filter bubble",
        "Çeşitlilik / Keşif oranı|Diversity / Exploration rate",
        "Davranış vs. Niyet|Behaviour vs. Intent"
      ],
      methods: [
        "Etkileşimli akış simülasyonu|Interactive feed simulation",
        "İki profil A/B karşılaştırması|Two-profile A/B comparison",
        "Dijital vatandaşlık tartışması|Digital citizenship discussion"
      ],
      session1: [
        {
          min: 5,
          phase: "Dikkat Çekme & Günlük Hayat Problemi|Hook & Daily-Life Problem",
          teacher: "İki arkadaşın aynı uygulamayı açtığında neden tamamen farklı videolar gördüğünü sorar.|Asks why two friends opening the exact same app see completely different videos.",
          student: "Kendi deneyimlerinden örnek verir; akışın kişiye göre nasıl şekillendiğini tahmin eder.|Shares personal observations and hypothesises how feeds adapt to each viewer."
        },
        {
          min: 5,
          phase: "Ön Bilgileri Etkinleştirme|Activating Prior Knowledge",
          teacher: "3 ön bilgi sorusunu açar; 'Hiç beğenmediğin hâlde neden benzer videolar gelmeye devam eder?' sorusunu vurgular.|Poses 3 prior-knowledge prompts, highlighting why similar clips appear even without hitting Like.",
          student: "İzleme süresi, duraklatma ve tekrar izleme gibi gizli sinyalleri listeler.|Lists implicit signals such as watch time, pausing, and replaying."
        },
        {
          min: 10,
          phase: "Kavram Öğretimi|Concept Instruction",
          teacher: "Sosyal Medya Algoritması laboratuvarını gösterir; bunun gerçek platformların gizli algoritması değil öğretici bir sıralama simülasyonu olduğunu açıklar.|Walks through the Social Media Algorithm lab, noting it is an educational ranking model rather than a platform's secret code.",
          student: "Puan formülündeki ağırlıkları (izleme, beğeni, kaydetme, keşif) inceleyip not alır.|Inspects and notes the ranking weights (watch time, likes, saves, exploration)."
        },
        {
          min: 15,
          phase: "Rehberli Simülasyon (Akış & Filtre Balonu)|Guided Simulation (Feed & Filter Bubble)",
          teacher: "Öğrencilerin önce tek bir konuyu beğenip diğerlerini geçerek filtre balonu oluşturmasını, sonra kural tasarlayıcıda keşif oranını artırmasını yönlendirir.|Guides students to trigger a filter bubble by liking one topic and skipping others, then increase exploration in the rule builder.",
          student: "Akış dağılımını kaydeder, filtre balonunun kaç adımda oluştuğunu ve çeşitlilik kuralının etkisini gözlemler.|Logs topic distribution, sees how fast a bubble forms, and tests diversity rules."
        },
        {
          min: 5,
          phase: "Ara Değerlendirme|Mid-Lesson Check",
          teacher: "'Bir videoyu tarihi okumak için 3 kez izleyen öğrenci o konuyu seviyor mudur?' sorusunu tartışır.|Checks: 'Does replaying a clip 3 times to read a date mean the viewer loves that topic?'",
          student: "Aynı davranışın merak, şaşkınlık, kafa karışıklığı veya bilgi okuma amaçlı olabileceğini belirtir.|Explains that one behaviour can stem from confusion, reading details, or curiosity."
        }
      ],
      session2: [
        {
          min: 5,
          phase: "Tekrar & Bağlantı Kurma|Review & Reconnect",
          teacher: "Öneri puanı, filtre balonu ve davranış-niyet farkını kısaca özetler.|Briefly reviews ranking scores, filter bubbles, and behaviour vs. intent.",
          student: "Filtre balonunun günlük hayattaki bir riskini (tek bakış açısı, zaman kaybı vb.) paylaşır.|Shares one real-world risk of a filter bubble (narrow view, echo chamber, time sink)."
        },
        {
          min: 10,
          phase: "Aşama 3 · Deney Rotası|Phase 3 · Inquiry Trail",
          teacher: "Sosyal Medya Deney Rotası'nı (izlenen saniye 5, 15, 25; puan = saniye + 5; rakipler 8, 14, 18, 24, 28) açtırır.|Opens the Social Media Inquiry Trail (watch time 5, 15, 25 s; score = seconds + 5 vs. 8, 14, 18, 24, 28).",
          student: "5 sn → 1 klip, 15 sn → 3 klip, 25 sn → 5 klip geçtiğini hesaplayıp transfer sorusunu tamamlar.|Computes outranked clips (1 → 3 → 5) and answers the replay-intent transfer prompt."
        },
        {
          min: 15,
          phase: "Aşama 4 · Uygulama (İki Profil, İki Akış)|Phase 4 · Hands-on (Two Profiles, Two Feeds)",
          teacher: "Aşama 4 'İki profil, iki akış' uygulamasında iki ayrı izleyici profilinin nasıl ayrıştığını ve çeşitlilik cezasıyla 4 konunun ikisinde de nasıl görünür kılındığını yönetir.|Runs Phase 4 'Two profiles, two feeds' so students see feeds diverge and then use diversity balancing to surface all 4 topics in both.",
          student: "Sol ve sağ profillerde izleme olayları ekler, çeşitlilik kaydırıcısını dener ve en baskın konu payının düşüşünü kaydeder.|Adds watch events to both profiles, tunes diversity, and records the drop in dominant-topic share."
        },
        {
          min: 5,
          phase: "Sonuçları Tartışma|Results Debrief",
          teacher: "'Sağlıklı bir gençlik eğitim platformu kursan puan kuralına ne eklersin?' sorusunu tartışır.|Leads debrief: 'If you built a youth learning video app, what rule would you add?'",
          student: "Zorunlu konu çeşitliliği, mola hatırlatıcı ve şeffaf 'neden önerildi?' etiketi önerir.|Suggests topic diversity caps, break nudges, and transparent 'why recommended' tags."
        },
        {
          min: 5,
          phase: "Çıkış Bileti & Kısa Test|Exit Ticket & Quick Check",
          teacher: "Çıkış bileti ve Kısa Test'i uygular.|Administers exit ticket and Quick Check.",
          student: "Kendi akışını çeşitlendirmek için uygulayacağı 2 somut adımı yazar ve Kısa Test'i çözer.|Writes 2 concrete steps to diversify their own feed and completes the Quick Check."
        }
      ],
      assessment: "Biçimlendirici: Aşama 3 sıralama hesabı + Aşama 4 iki profilde 4/4 konu görünürlüğü. Özetleyici: Kısa Test (12 soru) ve Sosyal Medya rubriği.|Formative: Phase 3 ranking calculation + Phase 4 4/4 topics in both feeds. Summative: 12-question Quick Check and rubric.",
      differentiation: {
        support: "Puan formülünü (puan = saniye + 5) tablo üzerinde adım adım yazdırın.|Step through the score formula (score = seconds + 5) in a worked table.",
        core: "İki farklı profili önce çeşitlilik=0 ile ayrıştırıp sonra çeşitlilik artırarak karşılaştırttırın.|Diverge two profiles at diversity=0, then compare after increasing diversity.",
        extension: "Öğrencilere kendi 3 ağırlıklı 'Sağlıklı Akış Kuralı' formüllerini oluşturup sınıf arkadaşlarıyla tartışttırın.|Have students draft their own 3-weight 'Healthy Feed Formula' and peer-review it."
      },
      closure: "Ana fikir: Akışımız tarafsız bir dünya aynası değil, tıklama ve izleme sinyallerimize göre hesaplanan kişisel bir sıralamadır; bilinçli kullanım ve çeşitlilik bizim elimizdedir.|Key takeaway: A feed is not a neutral window on the world—it is a personalised ranking driven by signals, and diversity keeps it healthy."
    },
    prep: {
      tech: [
        "Reels simülasyonu video akışı için internet varsa gerçek kısa klipler oynar; çevrimdışı ortamda da yerel kartlar, Aşama 3 ve Aşama 4 tam çalışır.|Reels videos stream if online; offline fallback cards plus Phase 3 & Phase 4 run 100% locally."
      ],
      tools: [
        "Öğrenci cihazları (tercihen kulaklık veya sessiz mod), projektör, A4 çalışma kâğıdı.|Student devices (muted or headphones), projector, printed A4 worksheet."
      ],
      checklist: [
        "Sosyal Medya Algoritması akışı ve kural tasarlayıcı kontrol edildi.|Checked Social Media Algorithm feed and rule designer.",
        "Aşama 4 'İki profil, iki akış' uygulamasında 4 konuyu görünür kılma senaryosu denendi.|Tested Phase 4 'Two profiles, two feeds' 4-topic goal.",
        "A4 çalışma kâğıdı ve ayrı cevap anahtarı hazırlandı.|Prepared A4 worksheet and separate answer key."
      ],
      simulations: [
        "Sosyal Medya Algoritması (Reels Akışı + Kural Tasarlayıcı)|Social Media Algorithm (Reels Feed + Rule Designer)",
        "Aşama 3 Deney Rotası (İzleme süresi ve geçilen klip sayısı)|Phase 3 Inquiry Trail (Watch time & outranked clips)",
        "Aşama 4 Uygulaması: İki Profil, İki Akış|Phase 4 Practice: Two Profiles, Two Feeds"
      ],
      seating: "Eşli masa düzeni; iki farklı profili yan yana karşılaştırmaya uygun.|Paired desks ideal for side-by-side profile comparison.",
      grouping: {
        individual: "Her öğrenci kendi etkileşim profiliyle filtre balonunu test eder.|Each student tests filter bubbles with their own interaction pattern.",
        group: "İki öğrenci farklı ilgi alanları seçerek (ör. Spor vs. Bilim) 10 adım sonra akışlarını karşılaştırır.|Pairs pick contrasting interests (e.g., Sports vs. Science) and compare feeds after 10 steps."
      },
      troubleshooting: [
        { issue: "Okul ağı harici video URL'lerini engelliyor.|School firewall blocks external video streams.", fix: "Yerel kart görünümü, Aşama 3 ve Aşama 4 simülasyonu internet olmadan tüm puan ve çeşitlilik hesaplarını eksiksiz çalıştırır.|Local cards plus Phase 3 & Phase 4 run all scoring and diversity logic offline." },
        { issue: "Öğrenci 'Gerçek TikTok/Instagram da tam bu formülü mü kullanıyor?' diye soruyor.|Student asks if real platforms use this exact formula.", fix: "Bunun temel ilkeyi gösteren öğretici bir model olduğunu; gerçek sistemlerin yüzlerce sinyalle çalışan çok daha karmaşık modeller olduğunu belirtin.|Clarify this is a transparent teaching model; real platforms combine hundreds of signals at huge scale." }
      ],
      offline: "Bilgisayarsız 'Sınıf Akış Masası': 4 farklı konudan (Bilim, Spor, Müzik, Doğa) 3'er video kartı hazırlayın (12 kart). İki gönüllü izleyiciye kartları gösterin: uzun izleme +4, kısa +1, geçme −1 puan. Tahtada her tur en yüksek puanlı konunun yeni kartını öne koyun ve 5 turda iki izleyicinin tamamen farklı 'balonlara' nasıl girdiğini görün.|Unplugged 'Classroom Feed Table': Prepare 12 video cards across 4 topics (Science, Sports, Music, Nature). Score long watch +4, short +1, skip −1 for two volunteers; deal highest-scoring topics next and watch two distinct bubbles emerge in 5 rounds."
    },
    questions: [
      {
        id: "L3-Q1", cat: "prior", bloom: "Hatırlama|Remember",
        step: "1. Ders · 5 dk Ön Bilgi|Session 1 · 5 min Prior Knowledge",
        q: "Bir video platformunda beğeni tuşuna hiç basmasan bile algoritma senin hakkında hangi davranış sinyallerini toplayabilir?|Even if you never press Like on a video app, what behavioural signals can the algorithm still collect?",
        expected: "Videoyu kaç saniye izlediğin, hızla geçmen, tekrar oynatman, duraklatman, yorumları açman veya kaydetmen gibi sinyalleri toplar.|Watch duration, fast skips, replays, pauses, opening comments, or saving the video.",
        alternatives: ["İzleme süresi, geçme hızı ve tekrar izleme.|Watch time, skip speed, and replays.", "Ne kadar süre ekranda kaldığı ve kaydetme/paylaşma.|Dwell time plus saves and shares."],
        incomplete: "Beğenmediğim için hiçbir bilgi toplayamaz.|If I don't like it, it collects nothing.",
        prompt: "Bir videoyu 2 saniyede geçmek ile sonuna kadar iki kez izlemek arasında sistem sence fark görür mü?|Does the system see a difference between skipping at 2 seconds vs. watching twice to the end?",
        pedagogy: "Örtük etkileşim sinyallerini (implicit feedback) fark ettirir.|Highlights implicit feedback signals."
      },
      {
        id: "L3-Q2", cat: "prior", bloom: "Anlama|Understand",
        step: "1. Ders · 5 dk Dikkat Çekme|Session 1 · 5 min Hook",
        q: "İki arkadaş aynı gün aynı video uygulamasını açtığında neden neredeyse hiç ortak video görmeyebilir?|Why might two friends opening the exact same video app on the same day see almost no overlapping videos?",
        expected: "Her kullanıcının geçmiş izleme, beğeni ve geçme sinyalleri farklı olduğu için algoritma ikisine farklı puanlarla kişiselleştirilmiş sıralama sunar.|Each user's past watches, likes, and skips differ, so the algorithm ranks clips differently for each profile.",
        alternatives: ["Algoritma herkesin ilgi puanını ayrı hesapladığı için.|Because the algorithm computes separate interest scores per user.", "İlk seçtikleri videolar akışı farklı konulara yönlendirmiştir.|Their early choices steered their feeds toward different topics."],
        incomplete: "Telefonlarının markası farklı olduğu için.|Because their phone brands differ.",
        prompt: "Aşama 4'te Sol profil 0. konuyu, Sağ profil 1. konuyu izlediğinde iki akış birbirine benzedi mi?|In Phase 4, when Left watched topic 0 and Right watched topic 1, did the two feeds look alike?",
        pedagogy: "Kişiselleştirmenin 'herkesin aynı şeyi görmediği' gerçeğini ortaya koyar.|Reveals that personalisation means everyone sees a different slice."
      },
      {
        id: "L3-Q3", cat: "prior", bloom: "Anlama|Understand",
        step: "1. Ders · 10 dk Kavram Öğretimi|Session 1 · 10 min Concept Instruction",
        q: "'Filtre balonu' benzetmesi sence neden 'balon' kelimesiyle anlatılır?|Why do you think the 'filter bubble' metaphor uses the word 'bubble'?",
        expected: "Kişiyi yalnız kendi beğendiği veya sık izlediği dar bir içerik dünyasının içine kapatıp diğer konulardan uzaklaştırdığı için.|Because it encloses a person in a narrow bubble of familiar topics while filtering out other perspectives.",
        alternatives: ["Hep benzer videoların içinde kalıp dışarıdaki yeni konuları göremediğimiz için.|Because we stay inside similar clips and stop seeing new topics.", "Dış dünyadaki çeşitliliği daralttığı için.|Because it narrows outside variety."],
        incomplete: "Videolar baloncuk şeklinde göründüğü için.|Because videos look like bubbles.",
        prompt: "Sadece tek bir haber veya tek bir hobi türünü görüyorsan başka nelerin var olduğunu fark edebilir misin?|If you only ever see one hobby or viewpoint, can you notice what else exists?",
        pedagogy: "Soyut terimi akılda kalıcı bir metaforla bağlar.|Connects the term to an intuitive metaphor."
      },
      {
        id: "L3-Q4", cat: "explore", bloom: "Uygulama|Apply",
        step: "1. Ders · 15 dk Rehberli Simülasyon|Session 1 · 15 min Guided Simulation",
        q: "Simülasyonda 5 spor videosunu izleyip 3 bilim videosunu hemen geçtiğinde sonraki önerilerde ne oldu?|In the simulation, when you watched 5 sports clips and quickly skipped 3 science clips, what happened to the next recommendations?",
        expected: "Spor konusunun puanı yükseldi, bilim düştü; sonraki akış ağırlıklı olarak spor videolarıyla doldu.|Sports gained high score while science dropped, filling subsequent recommendations with sports.",
        alternatives: ["Neredeyse hep spor videoları gelmeye başladı.|Almost all upcoming clips became sports.", "Bilim videoları akıştan kayboldu.|Science clips faded out of the feed."],
        incomplete: "Rastgele videolar geldi.|Random videos appeared.",
        prompt: "Kural panelindeki konu puanlarına bak: hangi konu öne geçti?|Check topic scores in the rule panel: which topic surged ahead?",
        pedagogy: "Geri besleme döngüsünü (feedback loop) doğrudan deneyimletir.|Lets learners experience the feedback loop firsthand."
      },
      {
        id: "L3-Q5", cat: "explore", bloom: "Uygulama|Apply",
        step: "1. Ders · 15 dk Rehberli Simülasyon|Session 1 · 15 min Guided Simulation",
        q: "Kural tasarlayıcıda keşif (çeşitlilik) oranını %0'a çektiğinde akış nasıl değişti?|How did the feed change when you set the exploration (diversity) rate to 0% in the rule designer?",
        expected: "Sistem yeni veya az izlenen konuları hiç denemeyi bıraktı ve akış hızla tek konulu filtre balonuna kilitlendi.|The system stopped testing unfamiliar topics and locked quickly into a single-topic bubble.",
        alternatives: ["Sadece en yüksek puanlı tek konu tekrarlandı.|Only the top-scoring topic repeated.", "Yeni ilgi alanları keşfetme şansı sıfırlandı.|Chance to discover new topics dropped to zero."],
        incomplete: "Akış daha renkli oldu.|The feed became more diverse.",
        prompt: "Çeşitlilik sıfırken 12 öneri içinde kaç farklı konu göründü?|With diversity at zero, how many distinct topics appeared across 12 slots?",
        pedagogy: "Keşif–sömürü (exploration vs. exploitation) dengesini somutlaştırır.|Illustrates exploration vs. exploitation."
      },
      {
        id: "L3-Q6", cat: "explore", bloom: "Uygulama|Apply",
        step: "2. Ders · 15 dk Aşama 4 Uygulama|Session 2 · 15 min Phase 4 Practice",
        q: "Aşama 4 'İki profil, iki akış' uygulamasında çeşitlilik ayarını artırdığında her iki profilde de en baskın konunun payı nasıl değişti?|In Phase 4 'Two profiles, two feeds', how did increasing diversity change the dominant topic share in both feeds?",
        expected: "Aynı konunun art arda seçilmesine ceza uygulandığı için baskın konunun yüzdesi düştü ve dört konunun tamamı akışta yer aldı.|Penalising repeated picks lowered the top topic's share and allowed all four topics to appear.",
        alternatives: ["Tek konunun payı azaldı, 4/4 konu görünür oldu.|Dominant share fell and 4/4 topics became visible.", "İki akış da daha dengeli dağıldı.|Both feeds became more balanced."],
        incomplete: "Hiçbir şey değişmedi.|Nothing changed.",
        prompt: "Çeşitlilik 0 iken ve çeşitlilik 3 iken 'Farklı konu' ve 'Baskın pay' rakamlarını karşılaştır.|Compare 'Unique topics' and 'Top share' at diversity 0 vs. diversity 3.",
        pedagogy: "Sıralama cezasının (diversity penalty) matematiksel etkisini gösterir.|Demonstrates the mathematical effect of a diversity penalty."
      },
      {
        id: "L3-Q7", cat: "analyze", bloom: "Analiz|Analyze",
        step: "2. Ders · 10 dk Deney Rotası|Session 2 · 10 min Inquiry Trail",
        q: "Deney Rotası'nda izleme süresi 5 sn'den 25 sn'ye çıkınca geçilen klip sayısı 1'den 5'e çıktı. Bu bize izleyicinin videoyu kesinlikle sevdiğini kanıtlar mı?|In the Inquiry Trail, raising watch time from 5 s to 25 s increased outranked clips from 1 to 5. Does that prove the viewer loved the clip?",
        expected: "Hayır; yalnızca sıralama puanının arttığını gösterir. İzleyici videoyu beğenmiş de olabilir, sinirlenmiş, şaşırmış veya ekrandaki bir yazıyı okumaya çalışmış da olabilir.|No; it only shows the ranking score rose. The viewer could have liked it, felt annoyed, paused to read text, or left the screen open.",
        alternatives: ["Kanıtlamaz; uzun izleme farklı amaçlarla gerçekleşebilir.|It does not prove liking; long watch time has multiple motives.", "Algoritma sadece süreyi görür, duyguyu bilmez.|The algorithm only sees seconds, not feelings."],
        incomplete: "Evet, 25 saniye izlediyse kesin sevmiştir.|Yes, watching 25 seconds proves they loved it.",
        prompt: "Hiç beğenmediğin ama şaşkınlıktan sonuna kadar izlediğin bir video oldu mu?|Have you ever watched a clip to the end out of disbelief even though you disliked it?",
        pedagogy: "Ölçülen vekil sinyal (proxy) ile gerçek insan niyeti arasındaki uçurumu netleştirir.|Clarifies the gap between proxy metrics and true human intent."
      },
      {
        id: "L3-Q8", cat: "analyze", bloom: "Analiz|Analyze",
        step: "1. Ders · 5 dk Ara Değerlendirme|Session 1 · 5 min Mid-Check",
        q: "Bir klibin yüksek kaydetme puanı nedeniyle 1. sıraya çıktığını düşünelim. Kullanıcılar o konuyu artık kaydetmez ve geçerse ne olur?|Suppose a clip ranked #1 due to high saves. What should happen if viewers stop saving and start skipping that topic?",
        expected: "Zamanla o konunun puanı düşer ve kullanıcıların yeni etkileşim verdiği başka konular üst sıralara çıkar.|Over time its score drops and topics receiving fresh engagement climb to the top.",
        alternatives: ["Sıralama dinamiktir; davranış değişince öneriler de değişir.|Ranking is dynamic; changing behaviour shifts recommendations.", "Başka konular daha yüksek puan alıp öne geçer.|Other topics outscore it and take over."],
        incomplete: "1. sıraya bir kez çıktıysa hep orada kalır.|Once it hits #1 it stays there forever.",
        prompt: "Simülasyonda farklı bir konuyu art arda beğenince önceki konu ne oldu?|In the simulation, when you started liking a new topic, what happened to the old one?",
        pedagogy: "Öneri sistemlerinin statik değil dinamik geri besleme modelleri olduğunu gösterir.|Shows recommenders are dynamic feedback loops."
      },
      {
        id: "L3-Q9", cat: "analyze", bloom: "Değerlendirme|Evaluate",
        step: "2. Ders · 5 dk Tartışma|Session 2 · 5 min Debrief",
        q: "Bir arkadaşın 'Benim akışımda hep aynı tartışma çıkıyor, demek ki dünyadaki herkes bunu konuşuyor' diyor. Bu düşüncedeki yanılgı nedir?|A friend says, 'My feed always shows this topic, so everyone in the world must be talking about it.' What is the misconception?",
        expected: "Kişiselleştirilmiş kendi filtre balonunu tüm dünyanın ortak gündemi sanıyor; başka kullanıcılar bambaşka akışlar görüyor olabilir.|They mistake their personalised filter bubble for everyone's reality; other users see completely different feeds.",
        alternatives: ["Kendi akışının herkese aynı gösterildiğini varsayıyor.|They assume everyone gets the same feed.", "Filtre balonu yüzünden yalnızca kendi etkileşim verdiği konuyu görüyor.|The filter bubble amplifies only what they interacted with."],
        incomplete: "Gerçekten herkes onu konuşuyordur.|Everyone probably is talking about it.",
        prompt: "İki farklı profil deneyi bu iddiayı nasıl çürütür?|How does our two-profile experiment disprove that claim?",
        pedagogy: "Sosyal medyada algı yanılmasına karşı eleştirel medya okuryazarlığı sağlar.|Builds critical media literacy against personalisation bias."
      },
      {
        id: "L3-Q10", cat: "transfer", bloom: "Uygulama|Apply",
        step: "2. Ders · 5 dk Tartışma|Session 2 · 5 min Debrief",
        q: "Akışı sadece oyun videolarıyla dolan bir öğrenci, bilim ve müzik içerikleri de görmek istiyor. En etkili iki adım nedir?|A learner whose feed is filled with gaming clips wants to see science and music too. What are the two most effective actions?",
        expected: "Bilim ve müzik içeriklerini arayıp bilinçli izleyerek pozitif sinyal vermek ve ilgilenmediği tekrar eden oyun videolarını geçmek / 'ilgilenmiyorum' işaretlemek.|Actively search and watch science/music clips to send positive signals, and skip or mark 'Not interested' on repetitive game clips.",
        alternatives: ["Farklı konularda arama yapıp kaydetmek ve tek konuyu uzun izlememek.|Search/save diverse topics and stop dwelling on one topic.", "Beğeni ve izleme alışkanlığını bilinçli değiştirerek yeni sinyaller üretmek.|Intentionally reshape watch and like signals."],
        incomplete: "Uygulamayı silip aynı hesapla tekrar açmak.|Reinstall the app with the same account.",
        prompt: "Hesabın geçmişi sunucuda duruyorsa uygulamayı silip açmak sinyalleri değiştirir mi?|If account history stays on the account, does reinstalling change the signals?",
        pedagogy: "Öğrencilere kendi dijital akışlarını yönetme öz-yeterliliği kazandırır.|Empowers students to steer their own feeds."
      },
      {
        id: "L3-Q11", cat: "transfer", bloom: "Değerlendirme|Evaluate",
        step: "2. Ders · 5 dk Çıkış Bileti|Session 2 · 5 min Exit Ticket",
        q: "Bir platform yalnızca 'ekranda kalma süresini en çok artıran' videoları öne çıkarırsa kullanıcılar için hangi risk doğabilir?|What risk arises if a platform optimises purely for maximum screen time?",
        expected: "Öfke, korku, abartılı iddia veya bağımlılık yapan tek tip içerikler öne çıkabilir; güvenilir bilgi ve sağlıklı zaman kullanımı zarar görebilir.|Sensational, clickbait, or narrow repetitive clips may dominate, harming well-being and balanced information.",
        alternatives: ["Filtre balonu derinleşir ve kullanıcı zamanını fark etmeden tüketir.|Filter bubbles deepen and users lose track of time.", "Doğru bilgi yerine dikkat çekici/abartılı videolar ödüllendirilir.|Attention-grabbing clips get rewarded over accurate ones."],
        incomplete: "Hiçbir risk doğmaz, kullanıcı ne istiyorsa onu izler.|No risk at all; users just watch what they want.",
        prompt: "Dikkat çekici bir başlık her zaman faydalı ve doğru bir video mudur?|Is a catchy clickbait title always helpful and true?",
        pedagogy: "Optimizasyon hedefinin (ekran süresi) toplumsal yan etkilerini sorgulatır.|Encourages critical reflection on optimisation goals."
      },
      {
        id: "L3-Q12", cat: "transfer", bloom: "Yaratma|Create",
        step: "2. Ders · 5 dk Çıkış Bileti|Session 2 · 5 min Exit Ticket",
        q: "Ortaokul öğrencileri için sağlıklı bir eğitim video uygulaması tasarlıyorsun. Öneri algoritmana hangi 3 kuralı yazarsın?|You are designing a healthy educational video platform for middle schoolers. Write 3 rules for its recommender.",
        expected: "1) Her 5 videoda en az 2 farklı konuya yer veren çeşitlilik kuralı, 2) Öğrenme hedefine uygun içeriklere öncelik, 3) 'Neden önerildi?' açıklaması ve mola uyarısı.|1) Diversity rule ensuring ≥2 topics per 5 clips, 2) Priority for learning goals, 3) Transparent 'Why recommended?' labels and break reminders.",
        alternatives: ["Konu çeşitliliği sınırı, şeffaf ayarlar ve ekran süresi hatırlatıcısı.|Topic caps, user controls, and screen-time reminders.", "Çeşitlilik puanı + kullanıcı tarafından ayarlanabilen konu ağırlıkları.|Diversity bonus + user-editable topic weights."],
        incomplete: "Sadece en çok izlenen videoları gösteririm.|Only show the most-watched videos.",
        prompt: "Kullanıcıya kendi akışındaki keşif oranını ayarlama düğmesi versen nasıl bir fayda sağlar?|How would giving users their own exploration slider help?",
        pedagogy: "İnsan odaklı ve şeffaf algoritma tasarımı becerisini geliştirir.|Fosters human-centred, transparent algorithm design."
      }
    ],
    misconceptions: [
      {
        id: "L3-M1",
        belief: "Öneri algoritması kullanıcının gerçek niyetini ve duygusunu bilir.|The recommender algorithm knows the user's real intent and feelings.",
        cause: "Akışın bazen çok isabetli tahminler yapması.|Occasional eerily accurate suggestions.",
        truth: "Algoritma duyguları okuyamaz; yalnızca izleme süresi, tıklama ve geçme gibi sayısal davranış sinyallerinden tahmin yürütür.|It cannot read minds; it only infers from numeric behavioural proxies like watch time, clicks, and skips.",
        probe: "Bir videoyu üzerindeki yazıyı okumak için tekrar izleyen öğrenciyi algoritma 'hayran' sanabilir mi?|Could the algorithm mistake someone replaying a clip to read text for a big fan?",
        fix: "Aşama 3 Deney Rotası transfer sorusunu ve sinyal tablosunu sınıfta tartışın.|Discuss the Phase 3 replay transfer prompt and signal table."
      },
      {
        id: "L3-M2",
        belief: "Beğeni tuşuna basmazsam akışım değişmez.|If I never hit Like, my feed won't change.",
        cause: "Sadece açık butonların (Beğen/Abone ol) veri ürettiğini sanma.|Thinking only explicit buttons send signals.",
        truth: "İzleme süresi, duraklatma, tekrar oynatma ve hemen geçme gibi örtük sinyaller çoğu öneri sisteminde beğeniden bile güçlüdür.|Implicit signals like watch time, replays, and quick skips often weigh even more than likes.",
        probe: "Hiç beğenmeden 5 kedi videosunu sonuna kadar izlersen akışın nasıl değişir?|If you watch 5 cat videos fully without liking, what happens to your feed?",
        fix: "Aşama 4 'İki profil, iki akış' uygulamasında beğeni olmadan yalnızca izleme süresiyle akışın nasıl değiştiğini deneyin.|Test feed shifts using only watch time (no likes) in Phase 4."
      },
      {
        id: "L3-M3",
        belief: "Akışımda sürekli çıkan haber veya konu herkesin akışında da aynı şekilde çıkar.|What dominates my feed must be what everyone else sees too.",
        cause: "Kişiselleştirme etkisinin görünmez olması.|Invisibility of personalisation.",
        truth: "Her hesap kendi etkileşim geçmişine göre farklı bir sıralama görür; aynı uygulamada iki kişi bambaşka gündemler yaşayabilir.|Each account receives its own ranking; two people on the same app can see entirely different worlds.",
        probe: "Yanındaki arkadaşınla aynı uygulamayı açsan aynı 10 videoyu mu görürsün?|Would you and a classmate see the exact same top 10 clips?",
        fix: "Aşama 4'te Sol ve Sağ profillere farklı ilk 2 izleme verip oluşan 12'lik sıralamaları kıyaslayın.|Give Left and Right profiles different initial watches in Phase 4 and compare their 12-slot feeds."
      },
      {
        id: "L3-M4",
        belief: "Filtre balonu sonsuza dek kalıcıdır, kullanıcı değiştiremez.|A filter bubble is permanent and users cannot change it.",
        cause: "Tek tip akışa alıştıktan sonra çaresizlik hissi.|Feeling passive inside a repetitive feed.",
        truth: "Kullanıcı yeni konuları arayıp izleyerek ve ilgilenmediği içerikleri geçerek sinyalleri değiştirebilir; platformlar da çeşitlilik kurallarıyla balonu kırabilir.|Users can shift signals by seeking new topics and skipping repetitive ones, and platforms can add diversity rules.",
        probe: "Çeşitlilik ayarını artırdığımızda veya farklı konular izlediğimizde akış açıldı mı?|Did raising diversity or watching new topics open up the feed?",
        fix: "Sosyal Medya Algoritması'nda önce balon oluşturup sonra çeşitlilik ve yeni beğenilerle balonu kırın.|Build a bubble then deliberately break it using diversity and new topics."
      },
      {
        id: "L3-M5",
        belief: "Bu laboratuvardaki simülasyon gerçek sosyal medya şirketlerinin gizli kodudur.|This lab runs real social media companies' secret algorithm.",
        cause: "Benzer arayüz tasarımı (Reels görünümü).|Familiar Reels-style UI.",
        truth: "Bu, öneri mantığını şeffaf biçimde öğretmek için hazırlanmış basitleştirilmiş bir sınıf simülasyonudur; gerçek platformlar çok daha fazla sinyal ve derin ağ kullanır.|This is a transparent classroom model teaching core mechanics; real platforms use far larger multi-signal models.",
        probe: "Gerçek bir platformun algoritması bu 4 ağırlıkla sınırlı olabilir mi?|Could a real global platform rely on only 4 simple weights?",
        fix: "Simülasyon altındaki şeffaf puanlama kartını ve pedagojik uyarıyı birlikte inceleyin.|Review the transparent scoring explainer and educational disclaimer under the simulator."
      }
    ]
  };

  // ---------------------------------------------------------------------------
  // LAB 4 — OYUN ZEKÂSI ARENASI (Game AI Arena · Week 6)
  // ---------------------------------------------------------------------------
  T[4] = {
    labIdx: 4,
    slug: "rl",
    week: 6,
    lesson: {
      title: "Oyun Zekâsı Arenası: Ödül, Keşif ve Pekiştirmeli Öğrenme|Game AI Arena: Rewards, Exploration & Reinforcement Learning",
      grade: "5–8",
      totalMin: 80,
      objectives: [
        "Pekiştirmeli öğrenmede ajanın etiketli örnek yerine deneme-yanılma ve ödül/ceza sinyalleriyle nasıl öğrendiğini açıklamak.|Explain how an RL agent learns through trial, error, and reward/penalty signals rather than labelled examples.",
        "Keşif oranı (ε) ve indirim faktörünün (γ) öğrenilen politikaya etkisini deneyle göstermek.|Demonstrate how exploration rate (ε) and discount factor (γ) shape the learned policy.",
        "Ödül hilesi (reward hacking) durumunda yüksek toplam puan ile gerçek görev başarısını ayırt etmek.|Distinguish high total reward from true mission success when reward hacking occurs."
      ],
      outcomes: [
        { id: "L4-O1", text: "Pekiştirmeli öğrenmenin temel döngüsünü (durum → eylem → ödül → Q güncellemesi) açıklar.|Explains the RL loop (state → action → reward → Q-value update)." },
        { id: "L4-O2", text: "Keşif oranı (ε) ile sömürü arasındaki dengeyi deney sonuçlarıyla yorumlar.|Interprets the exploration (ε) vs. exploitation trade-off from trial results." },
        { id: "L4-O3", text: "Ödül hilesini (tekrarlı yıldız tuzağı) tanır ve toplam puan ile gerçek hedef başarısını ayırır.|Identifies reward hacking (repeatable star loop) and separates total score from goal success." },
        { id: "L4-O4", text: "Ajanın güvenli ve hedefe odaklı davranması için dengeli ödül-ceza kuralı tasarlar.|Designs balanced reward-penalty rules so an agent reaches the goal safely." }
      ],
      prerequisites: [
        "Pozitif ve negatif tam sayılarla toplama (+50, −30, −1).|Adding positive and negative integers (+50, −30, −1).",
        "Izgara (koordinat) üzerinde yön takibi (↑ → ↓ ←).|Navigating directions on a grid."
      ],
      materials: [
        "Kodera AI Lab açık öğrenci cihazları (3B WebGL Oyun Zekâsı Arenası).|Student devices running Kodera AI Lab (3D WebGL Game AI Arena).",
        "A4 Oyun Zekâsı Arenası çalışma kâğıdı.|Printed A4 Game AI Arena worksheet."
      ],
      concepts: [
        "Pekiştirmeli öğrenme (RL)|Reinforcement learning (RL)",
        "Ajan ve çevre|Agent & environment",
        "Ödül ve ceza|Reward & penalty",
        "Keşif oranı (ε / Epsilon)|Exploration rate (ε)",
        "Gelecek önemi (γ / Gamma)|Discount factor (γ)",
        "Ödül hilesi (Reward hacking)|Reward hacking"
      ],
      methods: [
        "3B Q-Learning simülasyonu ve canlı ok haritası inceleme|3D Q-Learning simulation & live policy-arrow inspection",
        "Ödül tasarımı deneyi (Ajan A vs. Ajan B)|Reward-design experiment (Agent A vs. Agent B)",
        "Tartışma ve transfer senaryoları|Debrief and transfer scenarios"
      ],
      session1: [
        {
          min: 5,
          phase: "Dikkat Çekme & Günlük Hayat Problemi|Hook & Daily-Life Problem",
          teacher: "Bir ev temizlik robotuna 'her toz parçası için +10 puan' verilirse robotun toz döküp tekrar süpürerek sonsuz puan toplayabileceğini anlatır.|Presents a cleaning robot given '+10 per dust speck' that dumps dust just to vacuum it again for endless points.",
          student: "Robotun neden böyle davrandığını ve kuralların nasıl düzeltilebileceğini tartışır.|Debates why the robot behaved that way and how to fix its reward rule."
        },
        {
          min: 5,
          phase: "Ön Bilgileri Etkinleştirme|Activating Prior Knowledge",
          teacher: "Gözetimli öğrenme (etiketli veri) ile deneme-yanılma (ödül/ceza) farkını 3 ön bilgi sorusuyla açar.|Uses 3 prior-knowledge prompts to contrast labelled supervised learning with trial-and-error rewards.",
          student: "Yeni bir video oyununu kurallarını okumadan nasıl öğrendiğini örnek vererek açıklar.|Shares how they learn a new video game by trying moves and watching scores."
        },
        {
          min: 10,
          phase: "Kavram Öğretimi|Concept Instruction",
          teacher: "3B Oyun Zekâsı Arenası'nda Q-tablosu oklarını, eğitim turlarını, öğrenme eğrisini ve keşif (ε) / gelecek önemi (γ) kaydırıcılarını tanıtır.|Introduces 3D Game AI Arena policy arrows, training episodes, learning curve, and ε / γ sliders.",
          student: "Eğitim öncesi rastgele hareket ile 40 tur sonrası oluşan yeşil ok yolunu karşılaştırır.|Compares random initial wandering with the learned green arrow path after 40 episodes."
        },
        {
          min: 15,
          phase: "Rehberli Simülasyon (Eğitim & Keşif)|Guided Simulation (Training & Exploration)",
          teacher: "Öğrencilerin Başlangıç Labirenti'nde ajanı eğitmesini, ardından Keşif Oranı sekmesinde çok düşük (%5) vs. dengeli (%25) keşfi karşılaştırmasını yönlendirir.|Guides learners to train in the Starter Maze, then compare low (5%) vs. balanced (25%) exploration in the Exploration tab.",
          student: "Eğitim turlarını çalıştırır, öğrenme eğrisini okur ve keşif düşükken duvar arkasındaki büyük hedefin nasıl kaçırıldığını gözlemler.|Runs training episodes, reads the learning curve, and observes how low exploration misses the hidden high reward."
        },
        {
          min: 5,
          phase: "Ara Değerlendirme|Mid-Lesson Check",
          teacher: "Öğrencilere 'Öğrenilen yol hazır bir animasyon mu, yoksa her karede güncellenen Q değerlerinden mi çıktı?' sorusunu yöneltir.|Checks: 'Is the agent's path a pre-recorded animation or computed from updated Q-values per tile?'",
          student: "Ödül veya harita değiştiğinde okların ve rotanın da değiştiğini kanıt göstererek yanıtlar.|Answers using evidence that changing rewards or walls changes the arrows and route."
        }
      ],
      session2: [
        {
          min: 5,
          phase: "Tekrar & Bağlantı Kurma|Review & Reconnect",
          teacher: "Keşif (ε), gelecek önemi (γ) ve ödül tasarımının ajanın kararlarını nasıl şekillendirdiğini özetler.|Recaps how ε, γ, and rewards shape agent behaviour.",
          student: "Yüksek puan ile hedefe ulaşma arasındaki farkı bir örnekle hatırlatır.|Recalls an example where high points do not equal reaching the goal."
        },
        {
          min: 10,
          phase: "Aşama 3 · Deney Rotası|Phase 3 · Inquiry Trail",
          teacher: "Oyun Zekâsı Deney Rotası'nı (yıldız puanı 1, 3, 5; 4 toplama vs. 10 puanlık bayrak) açtırır.|Opens the RL Inquiry Trail (star points 1, 3, 5 × 4 pickups vs. 10-point flag).",
          student: "Yıldız rotası puanının 4 → 12 → 20 olduğunu hesaplar; puan 3'ü geçtiğinde yıldızın bayrağı nasıl bastırdığını kanıtlar.|Calculates star route totals (4 → 12 → 20) and proves how repeatable stars overpower the 10-point flag."
        },
        {
          min: 15,
          phase: "Aşama 4 · Uygulama (Puan Tuzağından Kaç)|Phase 4 · Hands-on (Escape the Reward Trap)",
          teacher: "Aşama 4 'Puan tuzağından kaç' uygulamasında Ajan A (tekrarlı yıldız +8, döngüde sıkışır) ile Ajan B'yi karşılaştırır.|Runs Phase 4 'Escape the reward trap', comparing looping Agent A (repeatable +8 stars) against learner-designed Agent B.",
          student: "Ajan B için tekrarlanabilir yıldızı kapatır (veya yıldız puanını dengeler), keşif oranını ayarlar ve Ajan B'nin tehlikeye basmadan bayrağa ulaşmasını sağlar.|Disables repeatable stars (or rebalances star points) and tunes exploration so Agent B reaches the flag without hazards."
        },
        {
          min: 5,
          phase: "Sonuçları Tartışma|Results Debrief",
          teacher: "'Ajan A daha yüksek puan topladığı hâlde neden başarısız sayıldı?' sorusunu tartışır.|Debates: 'Why did Agent A fail despite collecting a higher total reward?'",
          student: "Toplam ödülün tasarımcının yazdığı puana bağlı olduğunu, gerçek başarının görevi tamamlamak olduğunu savunur.|Argues that total reward reflects whatever points were coded, whereas true success means completing the task."
        },
        {
          min: 5,
          phase: "Çıkış Bileti & Kısa Test|Exit Ticket & Quick Check",
          teacher: "Çalışma kâğıdı çıkış bileti ve Kısa Test'i başlatır.|Administers exit ticket and Quick Check.",
          student: "Depo robotu için dengeli ödül-ceza tablosu önerir ve Kısa Test'i tamamlar.|Proposes a balanced warehouse robot reward table and completes the Quick Check."
        }
      ],
      assessment: "Biçimlendirici: Aşama 3 ödül eşiği hesabı + Aşama 4 Ajan B güvenli bayrak başarısı. Özetleyici: Kısa Test (12 soru) ve Oyun Zekâsı rubriği.|Formative: Phase 3 reward calculation + Phase 4 safe Agent B goal success. Summative: 12-question Quick Check and RL rubric.",
      differentiation: {
        support: "Aşama 4'te ilk olarak yalnızca 'Tekrarlı yıldız: Kapalı' değişikliğini yaptırıp Ajan A ile Ajan B rotalarını yan yana inceletin.|In Phase 4, first toggle only 'Repeatable stars: Off' and compare Agent A vs. Agent B side by side.",
        core: "Keşif (%20 vs %80) ve yıldız ödülünün kazanma sayısına etkisini tabloya kaydedip yorumlatın.|Record and interpret how exploration (20% vs 80%) and star points affect win counts.",
        extension: "'Kendi arenanı kur' sekmesinde ödül hilesi üreten bir harita ve bunu çözen güvenli bir ödül tablosu tasarlattırın.|In 'Build your own arena', design a maze that triggers reward hacking and a reward rule that fixes it."
      },
      closure: "Ana fikir: Pekiştirmeli öğrenme ajanı niyetimizi değil yalnızca verdiğimiz ödül sayısını en yükseğe çıkarmaya çalışır; iyi ödül tasarımı güvenli yapay zekânın kalbidir.|Key takeaway: An RL agent optimises the reward formula we write—not our unspoken intent—making careful reward design essential."
    },
    prep: {
      tech: [
        "3B WebGL destekli tarayıcı; gerçek zamanlı Q-Learning hesaplaması tamamen istemcide (çevrimdışı) çalışır.|WebGL-capable browser; real-time Q-Learning executes 100% client-side offline."
      ],
      tools: [
        "Öğrenci cihazları, projektör, A4 Oyun Zekâsı Arenası çalışma kâğıdı.|Student devices, projector, printed A4 Game AI Arena worksheet."
      ],
      checklist: [
        "3B Oyun Zekâsı Arenası eğitim düğmeleri (+20 tur, Öğrenilen yolu oynat) test edildi.|Tested 3D Game AI Arena training and rollout buttons.",
        "Aşama 4 'Puan tuzağından kaç' uygulamasında Ajan A döngüsü ve Ajan B çözümü doğrulandı.|Verified Phase 4 Agent A loop and Agent B solution.",
        "A4 çalışma kâğıdı ve ayrı cevap anahtarı basıldı.|Printed A4 worksheet and separate answer key."
      ],
      simulations: [
        "3B Oyun Zekâsı Arenası (Başlangıç, Keşif, Ödül Tuzağı, Düello)|3D Game AI Arena (Starter, Exploration, Reward Trap, Duel)",
        "Aşama 3 Deney Rotası (Tekrarlı yıldız vs. 10 puanlık bayrak)|Phase 3 Inquiry Trail (Repeatable star vs. 10-pt flag)",
        "Aşama 4 Uygulaması: Puan Tuzağından Kaç (Gerçek Q-Learning karşılaştırması)|Phase 4 Practice: Escape the Reward Trap (Live Q-Learning A vs. B)"
      ],
      seating: "İkili masa düzeni; 3B labirenti döndürüp okları birlikte incelemeye uygun.|Paired desks suited for orbiting the 3D maze and reading policy arrows.",
      grouping: {
        individual: "Her öğrenci kendi Q-Learning ajanını eğitir ve Aşama 4'te Ajan B'yi tasarlar.|Each student trains their own Q-Learning agent and designs Agent B in Phase 4.",
        group: "İki öğrenci farklı ε değerleriyle (örn. %5 ve %30) aynı haritayı eğitip öğrenme eğrilerini kıyaslar.|Pairs train the same maze at contrasting ε values (5% vs 30%) and compare learning curves."
      },
      troubleshooting: [
        { issue: "Ajan birkaç tur eğitimde hemen hedefe ulaşamıyor.|Agent does not reach the goal after only a few episodes.", fix: "RL deneme-yanılma ile öğrenir; '+20 tur eğit' butonuna 2–3 kez basıp öğrenme eğrisinin yükselmesini izleyin.|RL learns via trial and error; press '+20 episodes' 2–3 times and watch the learning curve climb." },
        { issue: "Öğrenci çok yüksek keşif (%80) seçip ajan neden saptı diye soruyor.|Student picks high exploration (80%) and wonders why training is noisy.", fix: "Eğitimde yüksek keşif daha çok kare gezdirir ama çok fazla rastgele adım öğrenmeyi yavaşlatabilir; dengeli aralıkları kıyaslayın.|High exploration visits more tiles during training, though excessive randomness slows convergence; compare balanced values." }
      ],
      offline: "Bilgisayarsız 'Sıcak–Soğuk Robot Oyunu': Bir öğrenci 'ajan' olur ve gözleri kapalı/bilgisiz şekilde sınıftaki bir hedef kitabı bulmaya çalışır. Sınıf yalnızca '+10', '−1', '−30 (tuzak)' puan kartı gösterir, yön söylemez! İlk turda yavaş öğrenirken 3. turda en kısa yolu bulur. İkinci turda tahtaya 'sınırsız dokunulabilen +8 yıldız' koyun ve ajanın hedefe gitmek yerine aynı noktaya dokunup puan hilesi yaptığını görün!|Unplugged 'Hot–Cold Reward Game': One student acts as the 'agent' finding a target book while the class only calls out reward scores (+10, −1, −30 hazard) without giving directions. In Round 2, place an unlimited +8 star nearby and watch how a score-maximising agent gets stuck farming it!"
    },
    questions: [
      {
        id: "L4-Q1", cat: "prior", bloom: "Hatırlama|Remember",
        step: "1. Ders · 5 dk Ön Bilgi|Session 1 · 5 min Prior Knowledge",
        q: "Pekiştirmeli öğrenmenin (RL), Hafta 1'deki geri dönüşüm robotu eğitiminden (gözetimli öğrenme) en temel farkı nedir?|What is the key difference between reinforcement learning (RL) and Week 1's supervised recycling robot?",
        expected: "Gözetimli öğrenmede her örneğin doğru etiketi önceden verilir; pekiştirmeli öğrenmede doğru hamle söylenmez, ajan deneme-yanılma ile aldığı ödül ve cezalardan öğrenir.|Supervised learning provides correct labels upfront; RL gives no labelled moves—the agent learns from trial-and-error rewards and penalties.",
        alternatives: ["Hazır doğru cevap yok, puan ve cezayla kendisi deniyor.|No ready answers; it learns via points and penalties.", "Eylem seçip sonucundaki ödüle göre strateji geliştirir.|It chooses actions and updates strategy from resulting rewards."],
        incomplete: "Oyunlarda kullanıldığı için farklıdır.|It is different because it is used in games.",
        prompt: "Labirentte robota 'bu karede sağa dön' diye önceden etiket verdik mi, yoksa kendi deneyip puan mı aldı?|Did we label each maze square 'turn right', or did the robot try moves and receive scores?",
        pedagogy: "Üç ana makine öğrenmesi paradigması arasındaki farkı pekiştirir.|Sharpens the contrast across ML paradigms."
      },
      {
        id: "L4-Q2", cat: "prior", bloom: "Anlama|Understand",
        step: "1. Ders · 5 dk Ön Bilgi|Session 1 · 5 min Prior Knowledge",
        q: "Yeni bir labirent oyununa ilk girdiğinde, bildiğin tek güvenli yoldan mı hep gidersin yoksa bazen farklı koridorları da dener misin? Neden?|When entering a new maze game, do you always repeat your first safe route or try unfamiliar corridors too? Why?",
        expected: "Bazen yeni koridorları da denerim (keşif), çünkü daha kısa bir kestirme veya daha büyük bir ödül bulabilirim.|I try new corridors sometimes (exploration) because there might be a shorter shortcut or bigger reward.",
        alternatives: ["Farklı yollar denemezsem en iyi yolu hiç keşfedemem.|Without trying new paths I might never find the best one.", "Önce keşfederim, sonra bulduğum en iyi yolu kullanırım.|Explore first, then exploit the best route found."],
        incomplete: "Hep aynı yoldan giderim.|I always take the same path.",
        prompt: "İlk bulduğun yol +10 puanlıksa ama duvarın arkasında +65 puanlık yol varsa hiç sapmadan onu nasıl bulabilirsin?|If your first path gives +10 but a +65 path sits behind a wall, how could you ever discover it without exploring?",
        pedagogy: "Keşif (exploration) ve sömürü (exploitation) sezgisi oluşturur.|Builds intuition for exploration vs. exploitation."
      },
      {
        id: "L4-Q3", cat: "prior", bloom: "Anlama|Understand",
        step: "1. Ders · 10 dk Kavram Öğretimi|Session 1 · 10 min Concept Instruction",
        q: "Labirentte her normal adımda neden küçük bir ceza (örneğin −1 puan) verilir?|Why is a small negative step penalty (such as −1) applied to every normal move in the maze?",
        expected: "Ajanın gereksiz yere oyalanmadan hedefe en kısa yoldan gitmesini teşvik etmek için.|To encourage the agent to reach the goal via the shortest route instead of wandering.",
        alternatives: ["Uzun yoldan dolaşırsa toplam puanı azalsın diye.|So longer wandering lowers total score.", "Hızlı ve verimli rota bulması için.|To reward fast, efficient paths."],
        incomplete: "Ajanı cezalandırmak için.|Just to punish the agent.",
        prompt: "Adım cezası 0 olsaydı ajan 5 adımda mı yoksa 30 adımda mı hedefe gitmeyi umursar mıydı?|If step cost were 0, would the agent care about taking 5 steps vs. 30 steps?",
        pedagogy: "Adım maliyetinin (step cost) optimal rota üzerindeki rolünü öğretir.|Clarifies why step cost drives shortest paths."
      },
      {
        id: "L4-Q4", cat: "explore", bloom: "Uygulama|Apply",
        step: "1. Ders · 15 dk Rehberli Simülasyon|Session 1 · 15 min Guided Simulation",
        q: "3B Arenada +20 tur eğitim yaptıkça karelerin üzerindeki yeşil oklar ve öğrenme eğrisi nasıl değişti?|As you trained for +20 episodes in the 3D Arena, how did the green policy arrows and learning curve change?",
        expected: "Başta karışık olan oklar zamanla tuzaklardan kaçıp hedef bayrağa yönelen düzenli bir patikaya dönüştü; öğrenme eğrisi negatiften pozitife yükseldi.|Initially scattered arrows aligned into a clean route avoiding hazards toward the flag, and the learning curve climbed from negative to positive.",
        alternatives: ["Oklar hedefi göstermeye başladı ve son 20 başarı oranı yükseldi.|Arrows pointed to the goal and recent success rate increased.", "Hata sayısı azaldı, adım sayısı kısaldı.|Hazards dropped and path length shortened."],
        incomplete: "Robot daha hızlı koşmaya başladı.|The robot started running faster.",
        prompt: "İlk tur puanı ile 40. tur puanını öğrenme eğrisinde karşılaştır.|Compare episode 1 score with episode 40 score on the learning curve.",
        pedagogy: "Q-değeri yakınsamasını görsel oklar ve grafikle ilişkilendirir.|Connects Q-value convergence to arrows and curves."
      },
      {
        id: "L4-Q5", cat: "explore", bloom: "Uygulama|Apply",
        step: "1. Ders · 15 dk Rehberli Simülasyon|Session 1 · 15 min Guided Simulation",
        q: "Keşif oranını (ε) çok düşük (%5) tuttuğunda ajan neden duvarın arkasındaki büyük ödüle ulaşmakta zorlandı?|When you kept exploration (ε) very low (5%), why did the agent struggle to discover the big reward behind the wall?",
        expected: "Ajan ilk bulduğu yakın/küçük ödüle hemen bağlandı ve yeni koridorları deneyecek kadar rastgele keşif hamlesi yapmadı.|It locked onto the first small nearby reward and rarely took exploratory moves to discover the corridor behind the wall.",
        alternatives: ["Yeterince yeni kare gezmediği için büyük hedefi hiç görmedi.|It did not visit enough new tiles to see the big goal.", "Sömürüye çok erken geçti.|It switched to pure exploitation too early."],
        incomplete: "Çünkü %5 duvarı geçemiyor.|Because 5% cannot pass walls.",
        prompt: "Aşama 4'te 'Ziyaret edilen kare' sayısına bak: düşük keşifte kaç kare gezilmişti?|Check 'Visited tiles' in Phase 4: how many tiles were explored at low ε?",
        pedagogy: "Yerel optimuma (local optimum) sıkışma olgusunu somutlaştırır.|Illustrates getting stuck in a local optimum."
      },
      {
        id: "L4-Q6", cat: "explore", bloom: "Uygulama|Apply",
        step: "2. Ders · 15 dk Aşama 4 Uygulama|Session 2 · 15 min Phase 4 Practice",
        q: "Aşama 4 'Puan tuzağından kaç' uygulamasında Ajan A +140 civarı yüksek puan aldığı hâlde neden bayrağa ulaşamadı?|In Phase 4 'Escape the reward trap', why did Agent A fail to reach the flag despite earning around +140 points?",
        expected: "Yıldız ödülü (+8) her geçişte tekrar alınabildiği için ajan bayrağa gitmek yerine yıldız etrafında dönerek daha yüksek puan topladı (ödül hilesi).|Because the +8 star was repeatable, Agent A farmed it in a loop for higher score instead of going to the flag (reward hacking).",
        alternatives: ["Tekrarlı yıldızlar bayraktan (+30) fazla puan verdiği için döngüye girdi.|Repeatable stars outscored the +30 flag, causing an infinite loop.", "Sadece puanı büyüttü, bayrak görevini bıraktı.|It maximised points and abandoned the flag mission."],
        incomplete: "Bayrağın yerini göremedi.|It couldn't see where the flag was.",
        prompt: "Yıldızın yanından 5 kez geçmek kaç puan eder? Bayrak kaç puan?|How many points is passing a +8 star 5 times vs. reaching the +30 flag?",
        pedagogy: "Ödül hilesini somut matematikle görünür kılar.|Makes reward hacking transparent through simple arithmetic."
      },
      {
        id: "L4-Q7", cat: "analyze", bloom: "Analiz|Analyze",
        step: "2. Ders · 10 dk Deney Rotası|Session 2 · 10 min Inquiry Trail",
        q: "Deney Rotası'nda yıldız puanı 1 iken yıldız rotası 4 puan, 3 iken 12 puan, 5 iken 20 puan oldu. 10 puanlık bayrağın kazanması için yıldız puanı en fazla kaç olabilir?|In the Inquiry Trail, 4 star pickups scored 4, 12, and 20 for star values 1, 3, and 5. What is the highest whole-number star value that lets the 10-point flag win?",
        expected: "4 toplama 10'dan küçük kalmalıdır; tam sayı olarak yıldız başına en fazla 2 puan (4×2=8 < 10) verilebilir.|4 pickups must stay under 10; as a whole number, at most 2 points per star (4×2=8 < 10).",
        alternatives: ["2 puan olursa 8 eder ve 10'luk bayrak kazanır.|At 2 points it totals 8, so the 10-point flag wins.", "2.5'ten küçük olmalıdır, tam sayı olarak 2.|Less than 2.5, so 2 as an integer."],
        incomplete: "3 puan yeterlidir.|3 points is enough.",
        prompt: "4 × 3 kaç eder? 12 puan mı büyük, 10 puanlık bayrak mı?|What is 4 × 3? Is 12 larger than the 10-point flag?",
        pedagogy: "Matematiksel ödül dengeleme akıl yürütmesini ölçer.|Assesses quantitative reward-balancing reasoning."
      },
      {
        id: "L4-Q8", cat: "analyze", bloom: "Analiz|Analyze",
        step: "1. Ders · 15 dk Rehberli Simülasyon|Session 1 · 15 min Guided Simulation",
        q: "Gelecek önemi (γ / gamma) çok düşük (ör. 0.1) seçilirse ajan neden uzak ama büyük hedef yerine yakın küçük ödüle yönelir?|Why does a very low discount factor (γ = 0.1) make an agent chase a tiny nearby reward instead of a large distant goal?",
        expected: "Düşük gamma gelecekteki adımların değerini çok hızlı küçültür; ajan yalnızca hemen bir sonraki adımdaki ödüle odaklanır.|Low gamma heavily discounts future steps, making the agent care only about immediate next-step rewards.",
        alternatives: ["Uzaktaki büyük ödülü neredeyse değersiz hesaplar.|It treats distant big rewards as nearly worthless.", "Sadece kısa vadeli kazanca bakar.|It becomes short-sighted."],
        incomplete: "Gamma düşük olunca ajan yürüyemez.|Low gamma stops the agent from walking.",
        prompt: "100 puanı 3 adım sonra alacaksan ve her adımda 0.1 ile çarpılıyorsa değeri ne kadar küçülür (100 → 10 → 1 → 0.1)?|If 100 points is multiplied by 0.1 each step away (100 → 10 → 1 → 0.1), how tiny does it look?",
        pedagogy: "İndirim faktörünü (γ) basit çarpma örneğiyle kavratır.|Demystifies the discount factor γ with simple multiplication."
      },
      {
        id: "L4-Q9", cat: "analyze", bloom: "Değerlendirme|Evaluate",
        step: "2. Ders · 5 dk Tartışma|Session 2 · 5 min Debrief",
        q: "Bir arkadaşın 'Ajanım +300 puan topladı, demek ki görevi çok güvenli ve kusursuz yaptı' diyor. Hangi iki ek metriği kontrol etmeden buna güvenemezsin?|A friend says, 'My agent scored +300 points, so it must be super safe and accurate.' Which two extra metrics must you check first?",
        expected: "1) Gerçek hedefe ulaşma oranı (bayrak başarısı %), 2) Tuzak/tehlike çarpışma sayısı (veya döngüye girip girmediği).|1) Actual goal completion rate (flag %), 2) Hazard/collision count (and whether it looped).",
        alternatives: ["Hedefe ulaştı mı ve kaç tuzağa bastı?|Did it reach the goal and how many hazards did it hit?", "Görev tamamlama durumu ve güvenlik ihlali sayısı.|Mission completion status and safety violations."],
        incomplete: "Sadece kaç tur eğitildiğine bakarım.|Just check how many episodes it trained.",
        prompt: "Ajan A yüksek puan toplayıp hedefe %0 ulaşmıştı; puan tek başına güvenilir bir karne midir?|Agent A scored high yet achieved 0% goal completion—is raw reward a reliable report card?",
        pedagogy: "Toplam ödül ile gerçek görev metriğinin ayrımını pekiştirir.|Reinforces separating raw reward from true task KPIs."
      },
      {
        id: "L4-Q10", cat: "transfer", bloom: "Uygulama|Apply",
        step: "1. Ders · 5 dk Dikkat Çekme|Session 1 · 5 min Hook",
        q: "Bir temizlik robotu aynı kareyi sürekli temizleyip puan topluyor. Robotu tüm odayı temizlemeye yönlendirmek için ödül kuralını nasıl değiştirirsin?|A cleaning robot keeps re-cleaning one square to farm points. How would you change its reward rule to encourage covering the whole room?",
        expected: "Her kirli kareyi yalnızca ilk temizlediğinde puan veririm ve odanın tamamı bittiğinde büyük bitiş ödülü eklerim.|Award points only once per newly cleaned tile and add a completion bonus when the whole room is clean.",
        alternatives: ["Tekrarlı ödülü kaldırıp yalnız yeni temizlenen kareye puan veririm.|Remove repeatable reward and score only newly cleaned tiles.", "Aynı kareye tekrar dönmeye küçük adım maliyeti koyarım.|Keep a small step cost and one-time tile rewards."],
        incomplete: "Her dönüş için ekstra puan veririm.|Give extra points for every turn.",
        prompt: "Aşama 4'te Ajan B'yi döngüden kurtaran en kritik değişiklik neydi?|In Phase 4, what single switch freed Agent B from the loop?",
        pedagogy: "Ödül hilesi çözümünü gerçek robotik senaryosuna aktarır.|Transfers anti-reward-hacking design to robotics."
      },
      {
        id: "L4-Q11", cat: "transfer", bloom: "Değerlendirme|Evaluate",
        step: "2. Ders · 5 dk Tartışma|Session 2 · 5 min Debrief",
        q: "İki ajan farklı tuzak cezalarıyla eğitildi: Temkinli ajan (tuzak −40) uzun güvenli yolu, Cesur ajan (tuzak −5) kısa ama riskli yolu seçti. Bu bize yapay zekâ hakkında ne öğretir?|Two agents trained with different hazard penalties: Cautious (−40) took the safe long route while Bold (−5) took the risky shortcut. What does this teach us about AI?",
        expected: "Ajanın 'cesur' veya 'temkinli' görünmesi bir kişilik özelliği değil, doğrudan tasarımcının belirlediği ödül-ceza sayılarının matematiksel sonucudur.|Looking 'brave' or 'cautious' is not personality—it is the direct mathematical result of the designer's reward and penalty weights.",
        alternatives: ["Ödül ve ceza değerleri ajanın risk davranışını doğrudan belirler.|Reward/penalty weights directly steer risk behaviour.", "Farklı hedefler için farklı ceza ağırlıkları gerekir.|Different safety priorities require different penalty weights."],
        incomplete: "Cesur ajan daha akıllıdır.|The brave agent is smarter.",
        prompt: "Cezayı −5'ten −40'a çıkarınca ajan neden kısa yoldan vazgeçti?|Why did changing the penalty from −5 to −40 make the agent abandon the shortcut?",
        pedagogy: "Yapay zekâ davranışına insansı kişilik yüklemek yerine ödül matematiğini görmeyi öğretir.|Replaces anthropomorphism with reward-design literacy."
      },
      {
        id: "L4-Q12", cat: "transfer", bloom: "Yaratma|Create",
        step: "2. Ders · 5 dk Çıkış Bileti|Session 2 · 5 min Exit Ticket",
        q: "Bir kargo deposunda paket taşıyan robotun hem hızlı olmasını hem kırılgan kutulara hiç çarpmamasını istiyorsun. Dengeli bir ödül-ceza tablosu tasarla.|Design a balanced reward-and-penalty table for a warehouse robot that must deliver parcels fast without ever bumping fragile boxes.",
        expected: "Paket teslimi: +50 (tek seferlik), her adım: −1 (hız için), kırılgan kutuya çarpma: −60 (güvenlik önceliği), görev sonu hasarsız bonus: +20.|Package delivery: +50 (once), per step: −1 (speed), hitting fragile box: −60 (safety first), zero-damage bonus: +20.",
        alternatives: ["Teslimata yüksek tekil ödül, adıma küçük eksi puan, çarpmaya büyük ceza.|High one-time delivery reward, tiny step penalty, large collision penalty.", "Çarpma cezası teslimat ödülünden büyük olmalı ki kestirme uğruna kırmasın.|Collision penalty must exceed delivery gain so it never trades safety for speed."],
        incomplete: "Her hareket ettiği karede +10 puan veririm.|Give +10 for every tile it moves.",
        prompt: "Çarpma cezası yalnız −2 olsaydı robot zamandan kazanmak için kutulara çarparak geçer miydi?|If collision penalty were only −2, might the robot smash through boxes to save time?",
        pedagogy: "Güvenlik odaklı ödül mühendisliği sentez sorusu.|Capstone synthesis question on safe reward engineering."
      }
    ],
    misconceptions: [
      {
        id: "L4-M1",
        belief: "En yüksek toplam puanı alan ajan her zaman en başarılı ajandır.|The agent with the highest total score is always the best agent.",
        cause: "Skoru gerçek görev başarısıyla özdeşleştirme.|Equating numeric score with actual mission success.",
        truth: "Kötü tasarlanmış tekrarlı ödüllerde ajan görevi hiç bitirmeden döngüyle dev puan toplayabilir (ödül hilesi).|With flawed repeatable rewards, an agent can rack up huge scores in a loop while failing the real goal.",
        probe: "Ajan A +140 puanla bayrağa %0 ulaştı, Ajan B +25 puanla bayrağa %100 ulaştı. Hangisi başarılı?|Agent A scored +140 with 0% goal rate; Agent B scored +25 with 100% goal rate. Which succeeded?",
        fix: "Aşama 4 'Puan tuzağından kaç' uygulamasında Ajan A ve Ajan B'nin toplam ödül ve hedef sütunlarını kıyaslayın.|Compare total reward vs. goal reached for Agent A and B in Phase 4."
      },
      {
        id: "L4-M2",
        belief: "Ajan labirentte hazır çizilmiş bir rotayı oynatıyor.|The agent is just playing back a pre-scripted path.",
        cause: "3B animasyonun akıcı görünmesi.|Smooth 3D animation looking pre-animated.",
        truth: "Q-Learning her eğitim turunda gerçek ödül güncellemeleriyle her karedeki yön değerlerini sıfırdan hesaplar; duvar veya ödül değişince yeni rota öğrenir.|Q-Learning updates Q-values from scratch via trial-and-error rewards; altering walls or rewards produces a new learned route.",
        probe: "Kendi arenanda bir duvar koyarsan ajan eski yolun içinden geçmeye mi çalışır yoksa yeni yol mu öğrenir?|If you place a wall in your own arena, does it walk through or learn a new path?",
        fix: "Oyun Zekâsı Arenası'nda 'Kendi arenanı kur' sekmesinde haritayı değiştirip +40 tur yeniden eğitin.|Edit walls in 'Build your own arena' and retrain for 40 episodes."
      },
      {
        id: "L4-M3",
        belief: "Keşif oranı (ε) sıfır olursa ajan en hızlı ve en iyi şekilde öğrenir.|Zero exploration (ε = 0) lets the agent learn fastest and best.",
        cause: "Rastgele hareketi 'hata' veya 'zaman kaybı' olarak görme.|Viewing random exploration purely as wasted mistakes.",
        truth: "Keşif olmadan ajan haritanın büyük bölümünü hiç görmez ve ilk rastladığı düşük ödüle veya çıkmaza takılır.|Without exploration, the agent never sees better routes and gets trapped in suboptimal choices.",
        probe: "Hiç yeni sokak denemeden şehrin en kısa yolunu bulabilir misin?|Can you find the shortest route across town without ever trying a new street?",
        fix: "Oyun Zekâsı Arenası Keşif sekmesinde ε=%5 ve ε=%25 ile eğitim sonuçlarını karşılaştırın.|Compare ε=5% vs. ε=25% in the RL Arena Exploration tab."
      },
      {
        id: "L4-M4",
        belief: "Ajan tehlikeden kaçtığı için korku veya cesaret gibi duygular hissediyor.|The agent feels fear or bravery when avoiding or taking risks.",
        cause: "Temkinli/Cesur gibi günlük benzetmeleri gerçek duygu sanma.|Taking figurative labels like 'cautious' or 'brave' literally.",
        truth: "Ajan yalnızca Q-tablosundaki beklenen sayısal ödül toplamı en yüksek eylemi seçer; duygusu yoktur.|The agent has no emotions—it simply picks actions with higher expected numeric Q-values.",
        probe: "Tuzak cezasını −40'tan −2'ye indirince aynı ajan neden birden 'cesur' oldu?|Why did the same agent turn 'brave' the moment we changed penalty from −40 to −2?",
        fix: "Ödül Düellosu sekmesinde iki farklı ceza ayarıyla ajanların politika oklarını kıyaslayın.|Compare policy arrows under two penalty weights in the Reward Duel tab."
      },
      {
        id: "L4-M5",
        belief: "Ajan tek bir turda mükemmel yolu öğrenebilir.|An agent should learn the perfect route in a single episode.",
        cause: "Bilgisayarın her şeyi anında bildiği düşüncesi.|Assuming computers learn instantaneously.",
        truth: "Pekiştirmeli öğrenme, ödül bilgisinin hedeften geriye doğru kare kare yayılması için onlarca tekrar deneme gerektirir.|RL requires many repeated episodes for reward estimates to propagate back from the goal across tiles.",
        probe: "1 tur eğitimden sonra öğrenme eğrisi neden hâlâ düşük ve kararsızdır?|Why is the learning curve still low and jagged after just 1 episode?",
        fix: "1 tur eğit → +20 tur eğit → +50 tur eğit adımlarında öğrenme eğrisini ve okların netleşmesini izleyin.|Observe the learning curve across 1, +20, and +50 training episodes."
      }
    ]
  };

  // ---------------------------------------------------------------------------
  // LAB 5 — YAPAY BEYİN STÜDYOSU (Neural Brain Studio · Week 3)
  // ---------------------------------------------------------------------------
  T[5] = {
    labIdx: 5,
    slug: "brain",
    week: 3,
    lesson: {
      title: "Yapay Beyin Stüdyosu: Nöronlar, Gizli Katman, Geri Yayılım ve Aşırı Öğrenme|Neural Brain Studio: Neurons, Hidden Layers, Backprop & Overfitting",
      grade: "5–8",
      totalMin: 80,
      objectives: [
        "Yapay bir nöronun ağırlık (w) ve eşik (bias) ile girdi verisini nasıl işlediğini açıklamak.|Explain how an artificial neuron combines inputs with weights (w) and bias.",
        "Gizli katmanların doğrusal olmayan (XOR, halka) desenleri çözmek için karar yüzeyini nasıl büktüğünü görselleştirmek.|Visualise how hidden layers bend the decision surface to solve non-linear patterns (XOR, ring).",
        "Geri yayılımın hatayı nasıl azalttığını ve aşırı öğrenmenin (overfitting) test başarısını nasıl düşürdüğünü kanıtlamak.|Demonstrate how backpropagation lowers loss and how overfitting harms unseen test accuracy."
      ],
      outcomes: [
        { id: "L5-O1", text: "Tek bir nöronun ağırlık (w) ve eşikle doğrusal karar sınırı oluşturduğunu ve kaybı düşürdüğünü açıklar.|Explains how a single neuron uses weights and bias to form a linear boundary and reduce loss." },
        { id: "L5-O2", text: "Gizli katman ekleyerek Çapraz XOR ve halka gibi doğrusal olmayan desenlerin nasıl çözüldüğünü gösterir.|Demonstrates how adding hidden layers solves non-linear patterns like XOR and rings." },
        { id: "L5-O3", text: "Geri yayılım ve öğrenme hızının (η) ağırlık güncellemelerine etkisini deneyle yorumlar.|Interprets how backpropagation and learning rate (η) control weight updates." },
        { id: "L5-O4", text: "Eğitim ve test başarısını ayrı okuyarak aşırı öğrenmeyi (ve sahte ipucu ezberini) tespit eder.|Separates training and test accuracy to diagnose overfitting and spurious feature memorisation." }
      ],
      prerequisites: [
        "Negatif ve pozitif sayılarla çarpma/toplama.|Multiplying and adding positive and negative numbers.",
        "Eğitim ve test verisi ayrımı (Hafta 1).|Training vs. test data split (Week 1)."
      ],
      materials: [
        "Kodera AI Lab açık öğrenci cihazları (3B Yapay Beyin Stüdyosu).|Student devices running Kodera AI Lab (3D Neural Brain Studio).",
        "A4 Yapay Beyin Stüdyosu çalışma kâğıdı.|Printed A4 Neural Brain Studio worksheet."
      ],
      concepts: [
        "Yapay nöron|Artificial neuron",
        "Ağırlık (Weight) ve Eşik (Bias)|Weight & Bias",
        "Gizli katman|Hidden layer",
        "Kayıp (Loss) ve Geri yayılım|Loss & Backpropagation",
        "Öğrenme hızı (η)|Learning rate (η)",
        "Aşırı öğrenme (Overfitting) & L2|Overfitting & L2 regularisation"
      ],
      methods: [
        "3B karar tepesi etkileşimli keşif|Interactive 3D decision-surface exploration",
        "Canlı geri yayılım adım incelemesi|Step-by-step live backpropagation walkthrough",
        "Aşırı öğrenme ve sahte ipucu deneyi|Overfitting & spurious-feature experiment"
      ],
      session1: [
        {
          min: 5,
          phase: "Dikkat Çekme & Günlük Hayat Problemi|Hook & Daily-Life Problem",
          teacher: "Tahtaya Çapraz XOR desenini çizer (sol-üst ve sağ-alt mavi; sağ-üst ve sol-alt mercan): 'Tek bir düz cetvel çizerek mavileri mercanlardan ayırabilir misin?'|Draws a Cross XOR pattern on the board: 'Can one straight ruler line separate the blues from the corals?'",
          student: "Tahtada veya kâğıtta tek çizgiyle deneme yapar ve düz çizginin yetmediğini keşfeder.|Tries drawing one straight line and discovers it is geometrically impossible."
        },
        {
          min: 5,
          phase: "Ön Bilgileri Etkinleştirme|Activating Prior Knowledge",
          teacher: "3 ön bilgi sorusu yöneltir; 'Yapay beyin dediğimiz sinir ağı insan beyni gibi düşünür mü?' sorusuyla bilimsel çerçeveyi kurar.|Poses 3 prior-knowledge prompts and sets scientific clarity on how neural nets differ from human brains.",
          student: "Ağırlık kavramını 'önem puanı' benzetmesiyle ilişkilendirir.|Connects weights to 'importance scores'."
        },
        {
          min: 10,
          phase: "Kavram Öğretimi|Concept Instruction",
          teacher: "3B Yapay Beyin Stüdyosu'nda tek nöronun düz rampasını, gizli katmanın bükülen 3B karar tepesini ve geri yayılım oklarını gösterir.|Demonstrates a single neuron's flat ramp, a hidden layer's curved 3D decision surface, and backprop pulses in 3D.",
          student: "3B tepenin yüksekliğinin mavi olasılığını gösterdiğini okur.|Reads 3D surface elevation as class probability."
        },
        {
          min: 15,
          phase: "Rehberli Simülasyon (İlk Nöron & Gizli Katman)|Guided Simulation (First Neuron & Hidden Layer)",
          teacher: "Öğrencilerin önce tek nöronda ağırlık ayarlayıp, sonra XOR deseninde 0 gizli katman vs. 1 gizli katman (6 nöron) eğitimini karşılaştırmasını sağlar.|Guides students to tune a single neuron, then compare 0 hidden layers vs. 1 hidden layer (6 neurons) on Cross XOR.",
          student: "0 gizli katmanın düz yüzeyde takıldığını, 6 nöronlu gizli katmanın yüzeyi bükerek %95+ başarıya ulaştığını kaydeder.|Logs that 0 hidden layers stalls flat while 6 hidden neurons bend the surface to 95%+."
        },
        {
          min: 5,
          phase: "Ara Değerlendirme|Mid-Lesson Check",
          teacher: "'Geri yayılım sırasında nöronlar yeni veri mi üretir, yoksa mevcut ağırlıkları hatayı azaltacak yönde mi günceller?' sorusunu sorar.|Checks: 'During backprop, does the net create new data or adjust existing weights to reduce error?'",
          student: "Kayıp (loss) değerini azaltmak için ağırlıkların güncellendiğini belirtir.|States that weights are updated to lower loss."
        }
      ],
      session2: [
        {
          min: 5,
          phase: "Tekrar & Bağlantı Kurma|Review & Reconnect",
          teacher: "Ağırlık, gizli katman ve geri yayılım ilişkisini özetler; 'Daha büyük ağ her zaman daha iyi midir?' sorusuyla 2. dersi açar.|Recaps weights, hidden layers, and backprop; opens Session 2 with 'Is a bigger network always better?'",
          student: "Aşırı öğrenme (ezberleme) hakkında ilk tahminini çalışma kâğıdına yazar.|Writes an initial prediction on overfitting on the worksheet."
        },
        {
          min: 10,
          phase: "Aşama 3 · Deney Rotası|Phase 3 · Inquiry Trail",
          teacher: "Yapay Beyin Deney Rotası'nı (bahçe sensörü: kuruluk 1..6 × ağırlık 1, 2, 3 ≥ 6) açtırır.|Opens the Brain Inquiry Trail (garden sensor: dryness 1..6 × weight 1, 2, 3 ≥ 6).",
          student: "Ağırlık 1 → 1 bitki, 2 → 4 bitki, 3 → 5 bitki sulandığını hesaplayıp ağırlığın girdi etkisini değiştirdiğini kanıtlar.|Computes watered plants (1 → 4 → 5) and proves weight scales input influence."
        },
        {
          min: 15,
          phase: "Aşama 4 · Uygulama (Tek Nöronu Eğit) + Aşırı Öğrenme|Phase 4 · Hands-on (Train a Single Neuron) + Overfitting",
          teacher: "Aşama 4 'Tek nöronu eğit' uygulamasında önce temiz kuruluk özelliğiyle 10 adım gradient inişini, sonra 'Sahte etiket (sticker)' açıldığında eğitim 6/6 iken testin nasıl çöktüğünü gözlemletir.|Runs Phase 4 'Train a single neuron': 10 gradient steps cleanly pass 6/6 test, then enabling the spurious 'sticker' feature shows 6/6 train yet failing unseen test.",
          student: "Eğitim hatasının (loss) düşüşünü izler; sahte ipucu açıkken eğitim ile test kaybının ters yönlere gittiğini tablo ve grafikte kaydeder.|Tracks falling training loss, then logs train vs. test divergence when the spurious sticker is turned on."
        },
        {
          min: 5,
          phase: "Sonuçları Tartışma|Results Debrief",
          teacher: "Gürültülü sınavda Dev Ağ (8+8) vs. Sade Ağ / L2 karşılaştırmasını özetletir.|Debriefs Big Net (8+8) vs. Simple Net / L2 on the noisy exam dataset.",
          student: "Eğitim puanı yüksek olsa bile test puanı düşüyorsa bunun aşırı öğrenme olduğunu açıklar.|Explains that high training score paired with falling test score signals overfitting."
        },
        {
          min: 5,
          phase: "Çıkış Bileti & Kısa Test|Exit Ticket & Quick Check",
          teacher: "Çıkış bileti ve Kısa Test'i uygular.|Administers exit ticket and Quick Check.",
          student: "Aşırı öğrenmeyi önlemek için 2 yöntem (sade ağ / L2 / daha fazla temiz veri) yazar ve Kısa Test'i çözer.|Lists 2 ways to curb overfitting (simpler net / L2 / more clean data) and completes Quick Check."
        }
      ],
      assessment: "Biçimlendirici: Aşama 3 nöron hesabı + Aşama 4 gerçek gradyan eğitimi (6/6 test). Özetleyici: Kısa Test (12 soru) ve Yapay Beyin rubriği.|Formative: Phase 3 neuron math + Phase 4 real gradient pass (6/6 test). Summative: 12-question Quick Check and Neural Studio rubric.",
      differentiation: {
        support: "Aşama 3'te 1..6 çarpım tablosunu tahtaya yazarak ≥6 olanları daire içine aldırın.|Write the 1..6 multiplication rows on the board and circle values ≥6.",
        core: "XOR + Geri yayılım + Aşama 4 (sahte ipucu kapalı vs. açık) deneylerinin tamamını yürütün.|Complete XOR, backprop, and Phase 4 (spurious feature off vs. on).",
        extension: "Öğrenme hızını (η) çok küçük (0.02) ve çok büyük (2.5) deneyip kayıp eğrisinin nasıl yavaşladığını veya sıçradığını incelettirin.|Test tiny (0.02) vs. huge (2.5) learning rates and analyse slow convergence vs. oscillation."
      },
      closure: "Ana fikir: Sinir ağları ağırlıkları hataya göre güncelleyerek karar yüzeyini büker; amaç eğitim verisini ezberlemek değil, görmediği test örneklerinde yüksek başarı (genelleme) sağlamaktır.|Key takeaway: Neural nets bend decision surfaces by updating weights from error; the true goal is generalising to unseen test cases, not memorising training data."
    },
    prep: {
      tech: [
        "3B WebGL destekli tarayıcı (3B karar tepesi ve sinir ağı katmanları için).|WebGL-capable browser for the 3D decision hill and neural network layers.",
        "Tüm ileri besleme ve geri yayılım matematiği çevrimdışı yerel olarak çalışır.|All forward-pass and backpropagation math runs locally offline."
      ],
      tools: [
        "Öğrenci cihazları, projektör, A4 Yapay Beyin Stüdyosu çalışma kâğıdı.|Student devices, projector, printed A4 Neural Brain Studio worksheet.",
        "Tahta veya kâğıt üzerinde Çapraz XOR çizimi ve düz cetvel.|Board Cross-XOR sketch and a straight ruler for the opening hook."
      ],
      checklist: [
        "3B Yapay Beyin Stüdyosu (İlk nöron, Gizli katman, Geri yayılım, Aşırı öğrenme) test edildi.|Tested all tabs of 3D Neural Brain Studio.",
        "Aşama 4 'Tek nöronu eğit' uygulamasında 10 adım + sahte ipucu senaryosu doğrulandı.|Verified Phase 4 10-epoch + spurious sticker scenario.",
        "A4 çalışma kâğıdı ve ayrı cevap anahtarı hazırlandı.|Prepared A4 worksheet and separate answer key."
      ],
      simulations: [
        "3B Yapay Beyin Stüdyosu (Tek nöron, Gizli katman, Geri yayılım, Aşırı öğrenme)|3D Neural Brain Studio (Single neuron, Hidden layer, Backprop, Overfitting)",
        "Aşama 3 Deney Rotası (Bahçe sensörü ağırlık hesabı)|Phase 3 Inquiry Trail (Garden sensor weight math)",
        "Aşama 4 Uygulaması: Tek Nöronu Eğit (Gerçek gradyan inişi + sahte etiket)|Phase 4 Practice: Train a Single Neuron (Real gradient descent + spurious feature)"
      ],
      seating: "İkili masa düzeni; 3B yüzeyi birlikte incelemeye elverişli.|Paired desks suited for inspecting the 3D decision hill together.",
      grouping: {
        individual: "Her öğrenci kendi sinir ağını eğitip aşırı öğrenme farkını gözlemler.|Each student trains their own neural net and observes overfitting.",
        group: "Eşlerden biri sade ağı (3 nöron / L2 açık), diğeri dev ağı (8+8 / L2 kapalı) eğitip eğitim ve test puanlarını karşılaştırır.|Pairs compare a simple/L2 net against a large/unregularised net on the noisy dataset."
      },
      troubleshooting: [
        { issue: "Gürültülü sınavda Dev Ağ eğitimde %100 değil %90–94 alıyor.|Big Net scores ~90–94% training accuracy rather than 100% on noisy data.", fix: "Gerçekçi gürültülü veride eğitim doğruluğu %100 olmak zorunda değildir; önemli olan eğitim ile test arasındaki açık makası (örn. %91 vs %75) gözlemlemektir.|On realistic noisy data, training need not hit 100%; focus on the wide train-vs-test gap (e.g., 91% vs. 75%)." },
        { issue: "Öğrenci Aşama 4'te 'Sahte etiket' açıkken neden testin düştüğünü anlamıyor.|Student confused why test drops when 'Sticker' is on in Phase 4.", fix: "Eğitimde yapışkan etiket kurulukla aynı yönde (+), testte ise ters yönde (−) gelir; nöron gerçek kuruluk yerine kolay kestirmeye (etikete) bağlanmıştır.|In training the sticker aligns with dryness, but in test it flips; the neuron relied on the shortcut instead of true dryness." }
      ],
      offline: "Bilgisayarsız 'Sınıf Sinir Ağı Oyunu': 2 öğrenci 'girdi', 2 öğrenci 'gizli nöron', 1 öğrenci 'çıkış nöronu' olur. Öğretmen gizli bir kural belirler (örn. toplam ≥ 6 ise el kaldır). Girdiler sayı söyler, nöronlar kendi ağırlık kartıyla çarpıp çıkışı söyler; hata olduğunda öğretmen 'Çok yüksek / Çok düşük' diyerek ağırlık kartını +1 veya −1 değiştirir (canlı geri yayılım!).|Unplugged 'Human Neural Net': Assign 2 input students, 2 hidden neurons, and 1 output neuron with weight cards. When the output misses the target, pass an error message backward ('too high / too low') to tweak weight cards by ±1—live classroom backpropagation!"
    },
    questions: [
      {
        id: "L5-Q1", cat: "prior", bloom: "Hatırlama|Remember",
        step: "1. Ders · 5 dk Ön Bilgi|Session 1 · 5 min Prior Knowledge",
        q: "Bir yapay nörondaki 'ağırlık (weight)' sayısı günlük hayatta neye benzetilebilir?|What everyday idea is a neuron's 'weight (w)' most similar to?",
        expected: "Bir karar verirken her ipucuna verdiğimiz 'önem puanına' benzetilebilir; büyük ağırlık o girdinin etkisini artırır, negatif ağırlık ters yönde etkiler.|It resembles an 'importance score' for each clue: larger weights boost that input's influence, while negative weights push the opposite way.",
        alternatives: ["Her girdinin sonuca ne kadar etki edeceğini belirleyen çarpandır.|A multiplier controlling how strongly each input affects the output.", "Önem katsayısıdır; sıfırsa o girdi dikkate alınmaz.|An importance coefficient; zero ignores that input."],
        incomplete: "Nöronun gram cinsinden ağırlığıdır.|How heavy the neuron is in grams.",
        prompt: "Okula şemsiye alırken 'yağmur bulutu' ipucunun ağırlığı mı yüksektir, yoksa 'ayakkabı renginin' mi?|When deciding to bring an umbrella, which clue has higher weight: rain clouds or shoe colour?",
        pedagogy: "Soyut ağırlık terimini somut karar verme benzetmesiyle açıklar.|Demystifies 'weight' through an everyday decision analogy."
      },
      {
        id: "L5-Q2", cat: "prior", bloom: "Anlama|Understand",
        step: "1. Ders · 5 dk Dikkat Çekme|Session 1 · 5 min Hook",
        q: "Çapraz XOR deseninde (köşelerde çapraz duran mavi ve mercan noktalar) neden tek bir düz çizgi tüm noktaları ayıramaz?|Why can no single straight line separate all blue and coral points in the diagonal Cross XOR pattern?",
        expected: "Çünkü aynı renkli noktalar karşılıklı çapraz köşelerdedir; herhangi bir düz çizgi bir tarafında mutlaka her iki renkten nokta bırakır.|Because same-colour points sit in opposite diagonal corners, so any straight line mixes both colours on at least one side.",
        alternatives: ["Düz çizgi bükülemediği için karşılıklı köşeleri aynı gruba alamaz.|A straight line cannot bend to group opposite corners together.", "Doğrusal olarak ayrılabilir bir desen değildir.|It is not linearly separable."],
        incomplete: "Noktalar çok küçük olduğu için.|Because the dots are too small.",
        prompt: "Kâğıt üzerinde bir kare çiz, karşılıklı köşelere X ve O koy: tek cetvel çizgisiyle X'leri O'lardan ayırmayı dene.|Draw a square with opposite corners X and O: try separating them with one straight ruler line.",
        pedagogy: "Gizli katman ihtiyacını geometrik olarak keşfettirir.|Motivates hidden layers geometrically."
      },
      {
        id: "L5-Q3", cat: "prior", bloom: "Anlama|Understand",
        step: "1. Ders · 5 dk Ön Bilgi|Session 1 · 5 min Prior Knowledge",
        q: "'Yapay Sinir Ağı' teriminde 'beyin' benzetmesi kullanılsa da insan beyninden en önemli farkları nelerdir?|Even though we call it an 'Artificial Neural Network', how does it fundamentally differ from a human brain?",
        expected: "Yapay sinir ağı sadece sayıları çarparak ve hataya göre ağırlık güncelleyerek çalışır; bilinci, duygusu, gerçek yaşam deneyimi veya biyolojik yapısı yoktur.|It only multiplies numbers and updates weights from error; it has no consciousness, feelings, lived experience, or biological cells.",
        alternatives: ["Matematiksel fonksiyonlardan oluşur, insan gibi düşünmez veya hissetmez.|It is a mathematical function—it does not think or feel like a human.", "İnsan beyninden ilham alan ama çok basitleştirilmiş bir sayısal modeldir.|A simplified numeric model inspired by, not equal to, a human brain."],
        incomplete: "Hiçbir farkı yoktur, küçük bir insan beynidir.|There is no difference; it is a mini human brain.",
        prompt: "3B ekrandaki nöron küreleri aslında arka planda hangi işlemi yapıyor: duygu mu, çarpma-toplama mı?|What do those 3D spheres actually compute underneath: feelings or multiplication and addition?",
        pedagogy: "'Yapay zekâ insan gibi düşünür' yanılgısını baştan engeller.|Prevents the 'AI thinks like humans' misconception upfront."
      },
      {
        id: "L5-Q4", cat: "explore", bloom: "Uygulama|Apply",
        step: "1. Ders · 15 dk Rehberli Simülasyon|Session 1 · 15 min Guided Simulation",
        q: "Çapraz XOR deseninde 0 gizli katmandan 1 gizli katmana (6 nöron) geçtiğinde 3B karar yüzeyinde ne değişti?|What changed on the 3D decision surface in Cross XOR when you went from 0 hidden layers to 1 hidden layer (6 neurons)?",
        expected: "Düz bir levha gibi kalan yüzey, gizli katman eklenince esnek bir tepe/vadi gibi büküldü ve iki mavi köşeyi yükseltip iki mercan köşeyi alçaltarak %95+ başarıya ulaştı.|The flat plane bent into hills and valleys, lifting both blue corners and lowering both coral corners to exceed 95% accuracy.",
        alternatives: ["Düz çizgi yerine kıvrımlı 3B yüzey oluştu ve çapraz köşeler ayrıldı.|A curved 3D surface replaced the flat ramp and separated opposite corners.", "Gizli nöronların birleşimi karmaşık desenleri ayırmayı sağladı.|Combining hidden neurons separated the complex pattern."],
        incomplete: "Sadece renkler parlaklaştı.|Only the colours got brighter.",
        prompt: "'3B Yüzey' görünümünde 0 katman ile 6 nöronlu katmanı yan yana incele: yüzey düz mü, bükülü mü?|Inspect '3D Surface' for 0 layers vs. 6 hidden neurons: flat or curved?",
        pedagogy: "Gizli katmanın doğrusal olmayan (non-linear) temsil gücünü görselleştirir.|Visualises non-linear representation power."
      },
      {
        id: "L5-Q5", cat: "explore", bloom: "Uygulama|Apply",
        step: "1. Ders · 15 dk Rehberli Simülasyon|Session 1 · 15 min Guided Simulation",
        q: "Geri yayılım (backpropagation) sekmesinde eğitim adımları ilerlerken 'kayıp (loss)' değeri ile bağlantı çizgileri nasıl değişti?|As training steps progressed in Backpropagation, how did the loss value and connection weights change?",
        expected: "Kayıp değeri aşağı doğru düşerken hatayı azaltmak için nöronlar arası ağırlık çizgilerinin kalınlığı ve rengi (işareti) adım adım güncellendi.|As loss dropped downward, connection thicknesses and signs (colours) updated step-by-step to reduce error.",
        alternatives: ["Hata azaldıkça ağırlıklar kararlı bir düzene oturdu.|As error fell, weights settled into effective values.", "Çıkıştaki hata geriye taşınarak her bağlantının ağırlığı düzeltildi.|Output error flowed backward to adjust each weight."],
        incomplete: "Kayıp değeri arttıkça ağ daha iyi oldu.|Higher loss meant a better network.",
        prompt: "Kayıp değeri 0.69'dan 0.08'e düştüğünde ağın tahminleri gerçeklere yaklaştı mı, uzaklaştı mı?|When loss drops from 0.69 to 0.08, are predictions closer to or farther from targets?",
        pedagogy: "Kayıp (loss) ve ağırlık güncellemesi arasındaki nedenselliği netleştirir.|Clarifies the causal link between loss and weight updates."
      },
      {
        id: "L5-Q6", cat: "explore", bloom: "Uygulama|Apply",
        step: "2. Ders · 15 dk Aşama 4 Uygulama|Session 2 · 15 min Phase 4 Practice",
        q: "Aşama 4 'Tek nöronu eğit' uygulamasında başlangıç ağırlığı −1 iken 10 eğitim adımı çalıştırdığında ağırlık (w) ve kayıp nasıl değişti?|In Phase 4 'Train a single neuron', starting at weight −1, how did weight (w) and loss change over 10 epochs?",
        expected: "Her adımda gradyan güncellemesiyle ağırlık negatiften pozitife doğru arttı, eğitim kaybı düştü ve görmediği 6 saksının tamamı (6/6) doğru sınıflandırıldı.|Gradient updates moved weight from negative to positive, training loss dropped, and all 6 unseen pots were classified correctly (6/6).",
        alternatives: ["w ters işaretten doğru işarete döndü ve test 6/6 oldu.|w flipped from wrong sign to positive and test reached 6/6.", "Eğitim hatası her turda küçüldü.|Training loss decreased each epoch."],
        incomplete: "Ağırlık aynı kaldı.|Weight stayed unchanged.",
        prompt: "Uygulamadaki 0. adım ve 10. adım satırlarındaki w ve loss sayılarını karşılaştır.|Compare w and loss at epoch 0 vs. epoch 10 in the app.",
        pedagogy: "Gerçek gradyan inişi (gradient descent) matematiğini şeffaf olarak gösterir.|Makes real gradient descent transparent."
      },
      {
        id: "L5-Q7", cat: "analyze", bloom: "Analiz|Analyze",
        step: "2. Ders · 10 dk Deney Rotası|Session 2 · 10 min Inquiry Trail",
        q: "Deney Rotası'nda kuruluk değerleri 1, 2, 3, 4, 5, 6 iken 'kuruluk × ağırlık ≥ 6' kuralında ağırlık 1'den 3'e çıkınca sulanan bitki sayısı neden 1'den 5'e yükseldi?|In the Inquiry Trail (dryness 1..6; water if dryness × weight ≥ 6), why did watered plants rise from 1 to 5 as weight went from 1 to 3?",
        expected: "Ağırlık 3 ile çarpılınca 2, 3, 4, 5 ve 6 kuruluğundaki bitkilerin tümü 6 eşiğini aştı (6, 9, 12, 15, 18); bitkilerin kuruluğu değişmeden sadece ağırlığın büyütme etkisi değişti.|Multiplying by 3 pushed dryness 2..6 above threshold 6 (6..18); plant dryness never changed, only the weight's scaling effect.",
        alternatives: ["Aynı girdiler daha büyük bir katsayıyla çarpıldığı için eşiği aşan sayı arttı.|Multiplying the same inputs by a larger weight pushed more over threshold.", "Ağırlık girdinin etkisini 3 katına çıkardı.|Weight tripled each input's influence."],
        incomplete: "Bitkiler daha çok kurudu.|The plants became drier.",
        prompt: "İki denemede de 6 bitkinin kuruluk sayıları neydi? Değişen tek şey neydi?|What were the 6 dryness numbers in both trials? What single control changed?",
        pedagogy: "Parametre değişimi ile veri değişimini ayırır.|Separates parameter change from input data change."
      },
      {
        id: "L5-Q8", cat: "analyze", bloom: "Analiz|Analyze",
        step: "2. Ders · 15 dk Aşama 4 Uygulama|Session 2 · 15 min Phase 4 Practice",
        q: "Aşama 4'te 'Sahte etiket (sticker)' açıldığında eğitim doğruluğu 6/6 olmasına rağmen test doğruluğu neden düştü?|In Phase 4, why did unseen test accuracy drop when 'Spurious sticker' was turned on even though training accuracy stayed 6/6?",
        expected: "Nöron gerçek kuruluk yerine eğitimde tesadüfen uyuşan sahte etikete yüksek ağırlık verdi; test saksılarında etiket işareti değişince yanlış kararlar üretti.|The neuron relied on the spurious sticker that happened to correlate in training; when the sticker flipped at test time, predictions failed.",
        alternatives: ["Gerçek kural yerine kolay kısayolu (etiketi) ezberledi.|It memorised an easy shortcut (the sticker) instead of the true signal.", "Eğitim kaybı düşerken test kaybı yükseldi (aşırı öğrenme).|Training loss fell while test loss rose (overfitting)."],
        incomplete: "Nöron yeterince adım eğitilmedi.|The neuron did not train enough epochs.",
        prompt: "Eğitim kaybı ile test kaybı sütunlarına bak: sahte etiket açıkken ikisi aynı yönde mi hareket ediyor?|Watch train loss vs. test loss with the sticker on: do they move in the same direction?",
        pedagogy: "Sahte korelasyon (spurious correlation) ve aşırı öğrenmeyi tek nöronda berraklaştırır.|Clarifies spurious correlation and overfitting in a single neuron."
      },
      {
        id: "L5-Q9", cat: "analyze", bloom: "Değerlendirme|Evaluate",
        step: "2. Ders · 5 dk Tartışma|Session 2 · 5 min Debrief",
        q: "Gürültülü sınav veri setinde Dev Ağ (8+8) eğitimde %91 ama testte %75 alırken, Sade Ağ veya L2 açık ağ testte %88–90+ aldı. Neden daha küçük/düzenli ağ kazandı?|On the noisy exam dataset, Big Net (8+8) got 91% train / 75% test while Simple Net or L2 scored 88–90%+ on test. Why did the simpler/regularised net win?",
        expected: "Dev ağ gürültülü tekil noktaları bile kıvrımlarla ezberlediği için yeni noktalarda yanıldı; sade ağ veya L2 düzenlileştirme daha pürüzsüz bir sınır çizip genel kuralı yakaladı.|The huge net twisted around noisy points and failed on new data; the simpler/L2 net kept a smoother boundary capturing the true pattern.",
        alternatives: ["Büyük ağ gürültüyü ezberledi (aşırı öğrenme), küçük ağ genel deseni öğrendi.|Big net memorised noise (overfit); simpler net learned the general trend.", "L2 ağırlıkları dizginleyerek aşırı kıvrımları engelledi.|L2 constrained weights to stop jagged overfitting."],
        incomplete: "Küçük ağ daha hızlı olduğu için daha doğrudur.|Smaller nets are more accurate simply because they are faster.",
        prompt: "3B karar yüzeyinde Dev Ağın tepesi pürüzsüz müydü, yoksa sivri girintili çıkıntılı mıydı?|Was the Big Net's 3D hill smooth, or full of jagged spikes around individual dots?",
        pedagogy: "Model kapasitesi ile genelleme dengesini (bias-variance sezgisi) öğretir.|Builds intuitive bias-variance / regularisation understanding."
      },
      {
        id: "L5-Q10", cat: "transfer", bloom: "Uygulama|Apply",
        step: "2. Ders · 5 dk Tartışma|Session 2 · 5 min Debrief",
        q: "Matematik sınavına hazırlanırken çözüm mantığını öğrenmek yerine yalnızca çalışma kâğıdındaki 10 sorunun şıklarını (A, C, B...) ezberleyen bir öğrenci hangi AI kavramına benzer bir hata yapıyor?|A student memorises the answer letters (A, C, B...) of 10 practice questions instead of learning the method and struggles on the real exam. Which AI concept does this match?",
        expected: "Aşırı öğrenme (overfitting): Çalışma kâğıdında %100 yapsa da gerçek sınavda yeni sorular gelince başarısı hızla düşer.|Overfitting: they score 100% on the practice sheet but drop sharply on unseen exam questions.",
        alternatives: ["Eğitim verisini ezberleyip genelleme yapamama.|Memorising training data without generalising.", "Aşırı öğrenme — yüksek eğitim puanı, düşük test puanı.|Overfitting — high train score, low test score."],
        incomplete: "Geri yayılım yapıyor.|They are doing backpropagation.",
        prompt: "Çalışma kâğıdı 'eğitim verisi', gerçek sınav 'test verisi' ise bu öğrencinin puanları nasıl olur?|If the worksheet is training data and the real exam is test data, how will their two scores compare?",
        pedagogy: "Aşırı öğrenmeyi öğrencinin kendi çalışma deneyimiyle kalıcılaştırır.|Anchors overfitting to students' own study habits."
      },
      {
        id: "L5-Q11", cat: "transfer", bloom: "Değerlendirme|Evaluate",
        step: "2. Ders · 5 dk Çıkış Bileti|Session 2 · 5 min Exit Ticket",
        q: "Bir öğrenci 'Daha fazla katman ve nöron eklersem modelim her zaman daha iyi olur' diyor. Bu genellemeyi hangi kanıtla düzeltirsin?|A classmate claims, 'Adding more layers and neurons always makes a model better.' What evidence corrects this claim?",
        expected: "Veri az veya gürültülüyse aşırı büyük ağlar gürültüyü ezberleyip test başarısını düşürür; ağ boyutu problemin karmaşıklığına ve veri miktarına uygun seçilmelidir.|When data is small or noisy, overly large networks memorise noise and hurt test accuracy; network size must match task complexity and data size.",
        alternatives: ["Aşırı öğrenme deneyinde 8+8 ağ, sade ağdan daha düşük test puanı aldı.|In the overfitting lab, the 8+8 net scored lower on test than the simpler net.", "Eğitim başarısı artsa da test başarısı düşebilir.|Training accuracy may rise while unseen test accuracy falls."],
        incomplete: "Evet, ne kadar büyükse o kadar zekidir.|Yes, bigger is always smarter.",
        prompt: "Çok basit iki küme verisi için 10 katmanlı dev bir ağ kurmak gerekli midir, hangi riski doğurur?|For two simple clusters, is a 10-layer giant net needed—what risk does it bring?",
        pedagogy: "'Daha büyük sinir ağı her zaman iyidir' yanılgısını kanıtla çürütür.|Refutes 'bigger neural net is always better' with lab evidence."
      },
      {
        id: "L5-Q12", cat: "transfer", bloom: "Yaratma|Create",
        step: "2. Ders · 5 dk Çıkış Bileti|Session 2 · 5 min Exit Ticket",
        q: "Küçük ve biraz gürültülü bir öğrenci el yazısı veri setiyle sinir ağı kuruyorsun. Yeni yazılarda en iyi genelleme için hangi 3 önlemi alırsın?|You are building a neural network on a small, slightly noisy handwriting dataset. Name 3 steps for strong generalisation on new writing.",
        expected: "1) Aşırı büyük olmayan dengeli bir ağ mimarisi seçmek, 2) L2 düzenlileştirme kullanmak ve eğitim-test ayrımını sürekli izlemek, 3) Mümkünse daha fazla ve çeşitli temiz örnek toplamak.|1) Choose a right-sized architecture, 2) Use L2 regularisation and monitor train vs. test separately, 3) Gather more diverse, cleanly labelled examples.",
        alternatives: ["L2 açmak, sade ağ seçmek, test kaybı artmaya başlayınca eğitimi durdurmak.|Enable L2, keep the net modest, stop training if test loss starts climbing.", "Sahte ipuçlarını (kağıt çizgisi/renk) temizleyip L2 ile dengeli ağ eğitmek.|Remove spurious cues (paper colour) and train a regularised net."],
        incomplete: "Ağı 100 katmanlı yapıp 10.000 adım eğitirim.|Make it 100 layers and train 10,000 steps.",
        prompt: "Eğitim puanı artarken test puanı düşmeye başlarsa eğitime devam etmek doğru mu?|If test accuracy starts falling while training rises, should you keep training longer?",
        pedagogy: "Uygulamalı model tasarımı ve erken durdurma/düzenlileştirme bilinci kazandırır.|Builds practical regularisation and evaluation judgment."
      }
    ],
    misconceptions: [
      {
        id: "L5-M1",
        belief: "Daha büyük ve daha çok nöronlu sinir ağı her zaman daha doğru sonuç verir.|A larger neural network with more neurons always gives better results.",
        cause: "'Daha büyük makine = daha güçlü' varsayımı.|Assuming bigger always equals stronger.",
        truth: "Küçük veya gürültülü verilerde aşırı büyük ağlar gürültüyü ezberleyip (overfitting) test başarısını düşürür.|On small or noisy datasets, oversized networks memorise noise (overfit) and worsen unseen test performance.",
        probe: "Gürültülü sınavda 8+8 Dev Ağ neden 3 nöronlu Sade Ağdan daha düşük test puanı alabildi?|Why did the 8+8 Big Net score lower on test than the 3-neuron Simple Net on noisy data?",
        fix: "Yapay Beyin Stüdyosu 'Aşırı öğrenme' sekmesinde Dev Ağ vs. Sade Ağ / L2 test puanlarını kıyaslayın.|Compare Big Net vs. Simple Net / L2 test scores in the Overfitting tab."
      },
      {
        id: "L5-M2",
        belief: "Eğitim başarısı yüksekse model kesinlikle başarılıdır.|High training accuracy guarantees a successful model.",
        cause: "Sadece tek başarı yüzdesine bakıp test setini unutma.|Looking at only one score and ignoring the unseen test split.",
        truth: "Eğitim başarısı ezberleme nedeniyle yüksek olabilir; gerçek başarı yalnızca ayrılmış test verisinde ölçülür.|High training accuracy can come from memorisation; real success is judged on unseen test data.",
        probe: "Aşama 4'te sahte etiket açıkken eğitim 6/6 ama test neden düşük çıktı?|In Phase 4 with the spurious sticker on, why was train 6/6 while test failed?",
        fix: "Aşama 4 'Tek nöronu eğit' uygulamasında 'Sahte etiket' seçeneğini açıp eğitim ve test kayıplarını yan yana izleyin.|Toggle the spurious sticker in Phase 4 and watch train vs. test loss diverge."
      },
      {
        id: "L5-M3",
        belief: "Tek bir nöron yeterince uzun eğitilirse her deseni çözebilir.|One single neuron can solve any pattern if trained long enough.",
        cause: "Eğitim adım sayısının mimari sınırını aşabileceğini sanma.|Thinking more epochs can overcome architectural limits.",
        truth: "Tek nöron yalnızca düz (doğrusal) bir karar sınırı çizebilir; XOR veya iç içe halka için mutlaka gizli katman gerekir.|A single neuron can only draw a flat linear boundary; XOR and concentric rings require hidden layers.",
        probe: "0 gizli katmanla Çapraz XOR'da 500 adım eğitsek yüzey bükülür mü?|If we train 0 hidden layers for 500 epochs on XOR, does the plane bend?",
        fix: "Yapay Beyin Stüdyosu 'Gizli katman' sekmesinde 0 katman ile 1 gizli katmanı (6 nöron) XOR üzerinde deneyin.|Test 0 hidden layers vs. 1 hidden layer (6 neurons) on XOR."
      },
      {
        id: "L5-M4",
        belief: "Öğrenme hızını (η) en yükseğe almak ağı en iyi hâle getirir.|Maximising learning rate (η) trains the best model.",
        cause: "'Daha hızlı öğrenmek daha iyidir' düşüncesi.|Assuming faster steps always learn better.",
        truth: "Çok yüksek öğrenme hızı ağırlıkları en iyi noktanın ötesine zıplatır; kayıp kararsızlaşıp sıçrar.|Too high a learning rate overshoots the minimum, causing loss to bounce or diverge.",
        probe: "Karanlıkta vadi dibini ararken dev adımlar atarsan çukurun dibine mi inersin yoksa karşı yamaca mı atlarsın?|Taking giant leaps in the dark to find a valley floor—do you land at the bottom or overshoot?",
        fix: "Geri yayılım sekmesinde düşük, orta ve çok yüksek öğrenme hızıyla kayıp grafiğini kıyaslayın.|Compare loss curves at low, medium, and very high learning rates."
      },
      {
        id: "L5-M5",
        belief: "Yapay sinir ağları insan beyniyle aynı şekilde bilinçli olarak düşünür.|Artificial neural networks think consciously just like a human brain.",
        cause: "'Yapay Beyin' ve 'Nöron' terimlerinin birebir alınması.|Taking 'Artificial Brain' and 'Neuron' literally.",
        truth: "Yapay nöron yalnızca çarpma, toplama ve aktivasyon fonksiyonu uygulayan matematiksel bir birimdir; bilinci yoktur.|An artificial neuron is purely a mathematical unit (multiply, sum, activate) with no consciousness.",
        probe: "Aşama 3'teki bahçe nöronu bitkilerin susadığını 'hissediyor' mu, yoksa kuruluk × ağırlık ≥ 6 mı hesaplıyor?|Does the garden neuron feel thirsty plants, or compute dryness × weight ≥ 6?",
        fix: "Aşama 3 ve Aşama 4'te ağırlık güncellemesinin (w + dw) açık formülünü tahtada gösterin.|Show the transparent update math (w + dw) in Phase 3 and Phase 4."
      }
    ]
  };
})(typeof window !== "undefined" ? window : globalThis);
/*
 * Kodera AI Lab — Phase 5A Teacher Curriculum Pack 3 (Labs 6, 7, 8)
 *   [6] Anlam Galaksisi (Meaning Galaxy / Unsupervised) — Week 2
 *   [7] Ses Dalgası & Müzik AI (Sound Wave & Music AI) — Week 5
 *   [8] Hayalden Görsele (Prompt to Visual 3D / Diffusion) — Week 8
 */
(function (root) {
  const T = (root.__KODERA_P5_TEACHER__ = root.__KODERA_P5_TEACHER__ || {});

  // ---------------------------------------------------------------------------
  // LAB 6 — ANLAM GALAKSİSİ (Meaning Galaxy · Week 2)
  // ---------------------------------------------------------------------------
  T[6] = {
    labIdx: 6,
    slug: "galaxy",
    week: 2,
    lesson: {
      title: "Anlam Galaksisi: Gözetimsiz Öğrenme, K-Means Kümeleme ve Aykırı Değerler|Meaning Galaxy: Unsupervised Learning, K-Means & Outliers",
      grade: "5–8",
      totalMin: 80,
      objectives: [
        "Gözetimsiz öğrenmede etiket olmadan benzerlik ve uzaklık temelli gruplama (K-Means) mantığını kavramak.|Understand unsupervised grouping (K-Means) using similarity and distance without labels.",
        "Farklı K değerlerini dirsek grafiği üzerinden karşılaştırıp küme sayısının tek mutlak cevap olmayabileceğini yorumlamak.|Compare different K values via an elbow chart and recognise there may not be one single 'true' K.",
        "Anlam vektörlerini (yakınlık/analoji) ve anomali radarıyla aykırı değer tespitini açıklamak.|Explain word-embedding proximity/analogies and anomaly/outlier detection."
      ],
      outcomes: [
        { id: "L6-O1", text: "Etiketli gözetimli öğrenme ile etiketsiz gözetimsiz kümeleme arasındaki farkı açıklar.|Distinguishes labelled supervised learning from unlabelled unsupervised clustering." },
        { id: "L6-O2", text: "K-Means küme merkezlerinin (mıknatısların) iterasyonlarla nasıl yerleştiğini ve K seçimini dirsek grafiğiyle yorumlar.|Explains K-Means centroid updates and evaluates K choices using an elbow chart." },
        { id: "L6-O3", text: "Anlam uzayında yakın konumların benzerliği temsil ettiğini ve bu ders haritasının öğretici bir gösterim olduğunu açıklar.|Explains spatial similarity in word space and notes the classroom map is a pre-built teaching demo." },
        { id: "L6-O4", text: "Aykırı değerleri (anomali) mesafe yarıçapıyla tespit eder ve yarıçap ödünleşimini değerlendirir.|Detects outliers via distance radius and evaluates false-alarm vs. missed-anomaly trade-offs." }
      ],
      prerequisites: [
        "İki nokta arasındaki uzaklığı karşılaştırma.|Comparing distances between two points.",
        "Gözetimli öğrenme (etiket) kavramı (Hafta 1).|Concept of labels in supervised learning (Week 1)."
      ],
      materials: [
        "Kodera AI Lab açık cihazlar (3B Anlam Galaksisi).|Student devices running Kodera AI Lab (3D Meaning Galaxy).",
        "A4 Anlam Galaksisi çalışma kâğıdı.|Printed A4 Meaning Galaxy worksheet."
      ],
      concepts: [
        "Gözetimsiz öğrenme|Unsupervised learning",
        "K-Means kümeleme|K-Means clustering",
        "Küme merkezi (Centroid)|Cluster centroid",
        "Dirsek grafiği (Elbow)|Elbow chart",
        "Kelime vektörü (Embedding)|Word embedding",
        "Aykırı değer (Anomali)|Outlier / Anomaly"
      ],
      methods: [
        "3B mıknatıs/kümeleme keşif laboratuvarı|3D centroid-magnet discovery lab",
        "İnsan vs. makine küme karşılaştırması|Human vs. machine cluster comparison",
        "Anomali yarıçap analizi ve tartışma|Outlier radius analysis & discussion"
      ],
      session1: [
        {
          min: 5,
          phase: "Dikkat Çekme & Günlük Hayat Problemi|Hook & Daily-Life Problem",
          teacher: "Kütüphaneye etiketsiz 200 kitap kolisi geldiğini anlatır: 'Hiç kategori etiketi yokken bu kitapları benzerliklerine göre raflara nasıl ayırırsın?'|Presents 200 unlabelled books arriving at a library: 'With zero labels, how would you group them onto shelves by similarity?'",
          student: "Sayfa sayısı, resim oranı, konu kelimeleri gibi özelliklerle kendiliğinden gruplama fikirleri önerir.|Suggests grouping naturally by page count, illustrations, or topic words."
        },
        {
          min: 5,
          phase: "Ön Bilgileri Etkinleştirme|Activating Prior Knowledge",
          teacher: "Hafta 1'deki etiketli robotla bu haftaki etiketsiz yıldız galaksisini karşılaştıran 3 ön bilgi sorusu yöneltir.|Uses 3 prior-knowledge prompts comparing Week 1's labelled robot with this week's unlabelled stars.",
          student: "Etiket olmadığında sistemin yalnızca uzaklığa (benzerliğe) bakabileceğini fark eder.|Realises that without labels the system relies on distance/similarity."
        },
        {
          min: 10,
          phase: "Kavram Öğretimi|Concept Instruction",
          teacher: "3B Anlam Galaksisi'nde K-Means'in iki tekrarlı adımını gösterir: (1) Her yıldız en yakın mıknatısa bağlanır, (2) Mıknatıs kendi yıldızlarının ortasına kayar.|Demonstrates K-Means's two repeating steps in 3D: (1) assign each star to nearest centroid, (2) move centroid to group mean.",
          student: "Adım adım küme merkezlerinin hareketini izleyip uzaklık kuralını açıklar.|Watches centroids shift step-by-step and explains the nearest-centroid rule."
        },
        {
          min: 15,
          phase: "Rehberli Simülasyon (Mıknatıs, K Avı, Anlam Uzayı)|Guided Simulation (Magnets, K-Hunt, Word Space)",
          teacher: "Öğrencilerin Doğru K Avı'nda K=2..6 değerlerini kendilerinin deneyip dirsek grafiğini oluşturmasını (doğru sayıyı önceden söylemeden!) ve Anlam Uzayı'nı keşfetmesini yönetir.|Guides students to test K=2..6 themselves to build the elbow chart (without spoiling K) and explore Word Space.",
          student: "Farklı K değerlerini çalıştırır, hatanın kırıldığı noktayı (dirseği) yorumlar ve 'Kral − Erkek + Kadın' vektör okunu inceler.|Runs multiple K values, interprets where error bends (elbow), and inspects the 'King − Man + Woman' arrow."
        },
        {
          min: 5,
          phase: "Ara Değerlendirme|Mid-Lesson Check",
          teacher: "'Her veri setinde tek ve kesin bir doğru K sayısı var mıdır?' ve 'Bu kelime konumları nasıl oluşturuldu?' sorularını yöneltir.|Checks: 'Does every dataset have one absolute true K?' and 'How were these classroom word positions created?'",
          student: "K seçiminin amaca bağlı olabileceğini ve ders haritasının öğretim amaçlı hazırlandığını belirtir.|Notes K depends on purpose and the classroom map is a pre-built educational demonstration."
        }
      ],
      session2: [
        {
          min: 5,
          phase: "Tekrar & Bağlantı Kurma|Review & Reconnect",
          teacher: "Kümeleme, dirsek grafiği ve anomali radarı (aykırı değer) arasındaki bağı özetler.|Recaps the link between clustering, elbow charts, and anomaly detection.",
          student: "Günlük hayattan bir anomali örneği verir (şüpheli banka harcaması, bozuk sensör).|Gives a real-world anomaly example (unusual bank charge, faulty sensor)."
        },
        {
          min: 10,
          phase: "Aşama 3 · Deney Rotası|Phase 3 · Inquiry Trail",
          teacher: "Anlam Galaksisi Deney Rotası'nı (1. raf merkezi 20; 2. merkez 40, 80, 120; kitaplar 15..75 sayfa) açtırır.|Opens the Galaxy Inquiry Trail (shelf 1 centre 20; shelf 2 centre 40, 80, 120; books 15..75 pages).",
          student: "İkinci merkez kaydıkça orta noktanın (30 → 50 → 70) kaydığını ve 1. raftaki kitap sayısının 2 → 4 → 6 olduğunu hesaplar.|Computes midpoint shifts (30 → 50 → 70) and shelf-1 counts (2 → 4 → 6)."
        },
        {
          min: 15,
          phase: "Aşama 4 · Uygulama (Kümelerini Kur)|Phase 4 · Hands-on (Build Your Own Clusters)",
          teacher: "Aşama 4 'Kümelerini kur' uygulamasında öğrencilerin yıldızları elle gruplamasını, aykırı yıldızı açıp kapatmasını ve K-Means sonucuyla çift-uyum oranını (etiket adından bağımsız!) karşılaştırmasını sağlar.|Runs Phase 4 'Build your own clusters': manual star grouping, toggling the outlier, and comparing pairwise agreement with K-Means.",
          student: "Yıldızları A/B/C/D harfleriyle gruplar, K=2, 3, 4 için K-Means ile uyum puanını karşılaştırır ve aykırı yıldızın etkisini inceler.|Groups stars with A/B/C/D, compares pairwise agreement for K=2, 3, 4, and inspects the outlier's effect."
        },
        {
          min: 5,
          phase: "Sonuçları Tartışma|Results Debrief",
          teacher: "Anomali radarında yarıçap çok geniş vs. çok dar seçildiğinde ne olduğunu tartışır.|Debriefs too-wide vs. too-narrow radius on the anomaly radar.",
          student: "Çok geniş yarıçapta gerçek anomalilerin kaçtığını, çok dar yarıçapta normal verilerin yanlış alarm verdiğini açıklar.|Explains wide radii miss true anomalies while tight radii trigger false alarms on normal points."
        },
        {
          min: 5,
          phase: "Çıkış Bileti & Kısa Test|Exit Ticket & Quick Check",
          teacher: "Çıkış bileti ve Kısa Test'i uygular.|Administers exit ticket and Quick Check.",
          student: "Etiketsiz 200 park ağacını gruplama planı yazar ve Kısa Test'i tamamlar.|Writes an unsupervised grouping plan for 200 park trees and completes Quick Check."
        }
      ],
      assessment: "Biçimlendirici: Aşama 3 orta nokta hesabı + Aşama 4 insan–makine küme karşılaştırması. Özetleyici: Kısa Test (12 soru) ve Anlam Galaksisi rubriği.|Formative: Phase 3 midpoint math + Phase 4 human-vs-KMeans clustering. Summative: 12-question Quick Check and Galaxy rubric.",
      differentiation: {
        support: "Aşama 3'te orta noktayı (20 + merkez2) / 2 formülüyle hesaplatıp 15..75 sayılarının hangilerinin bu sayıdan küçük olduğunu saydırın.|Have students compute midpoint = (20 + centre2)/2 and count book lengths below it.",
        core: "Dirsek grafiğinde K=2..6'nın tamamını deneyip Aşama 4'te aykırı yıldızı hem kapalı hem açık karşılaştırın.|Sweep K=2..6 for the elbow chart and compare Phase 4 with and without the outlier.",
        extension: "'Başlangıç tuzağı' sekmesinde rastgele başlangıç ile akıllı (K-Means++) başlangıcın aynı veride neden farklı sonuca ulaşabildiğini analiz ettirin.|Analyse in 'Start trap' why random init vs. K-Means++ yields different clusters on identical data."
      },
      closure: "Ana fikir: Gözetimsiz öğrenme etiketsiz veride gizli yapıları ve aykırı değerleri uzaklık üzerinden keşfeder; ancak 'en iyi K' her zaman verinin yapısına ve insanın amacına göre yorumlanır.|Key takeaway: Unsupervised learning discovers hidden structure and outliers via distance without labels, and choosing K always involves human purpose."
    },
    prep: {
      tech: [
        "3B WebGL destekli tarayıcı (3B yıldız galaksisi, vektör okları ve anomali radarı için).|WebGL-capable browser for the 3D star galaxy, vector arrows, and anomaly radar."
      ],
      tools: [
        "Öğrenci cihazları, projektör, A4 Anlam Galaksisi çalışma kâğıdı.|Student devices, projector, printed A4 Meaning Galaxy worksheet."
      ],
      checklist: [
        "Doğru K Avı'nda farklı K değerleriyle canlı dirsek grafiğinin oluştuğu doğrulandı.|Verified dynamic elbow plot generation across K values.",
        "Anlam Uzayı kelime okları ve Anomali Radarı test edildi.|Tested Word Space arrows and Anomaly Radar.",
        "Aşama 4 'Kümelerini kur' (aykırı değer açık/kapalı) kontrol edildi.|Verified Phase 4 'Build your own clusters' with outlier toggle."
      ],
      simulations: [
        "3B Anlam Galaksisi (Mıknatıs, K Avı, Anlam Uzayı, Anomali Radarı, Başlangıç Tuzağı)|3D Meaning Galaxy (Magnets, K Hunt, Word Space, Anomaly Radar, Start Trap)",
        "Aşama 3 Deney Rotası (Kitap rafları orta nokta hesabı)|Phase 3 Inquiry Trail (Book-shelf midpoint calculation)",
        "Aşama 4 Uygulaması: Kümelerini Kur (İnsan vs. K-Means çift-uyum)|Phase 4 Practice: Build Your Own Clusters (Human vs. K-Means pairwise agreement)"
      ],
      seating: "İkili masa düzeni; iki öğrencinin aynı yıldızları farklı K ile nasıl grupladığını karşılaştırmaya uygun.|Paired desks ideal for comparing how two people group the same stars.",
      grouping: {
        individual: "Her öğrenci Aşama 4'te yıldızları kendi sezgisince gruplar, sonra makineyle kıyaslar.|Each learner groups stars intuitively in Phase 4 before revealing K-Means.",
        group: "İki öğrenci farklı harf isimleri (A/B vs. C/D) kullandığında neden aynı kümeleme sayıldığını birlikte kontrol eder.|Pairs verify why renaming cluster letters (A/B vs C/D) still yields 100% agreement."
      },
      troubleshooting: [
        { issue: "Öğrenci 'A' ve 'B' harflerini K-Means'in tersiyle eşleştirdiği için hata yaptığını sanıyor.|Student thinks swapping A and B labels means disagreement.", fix: "Kümelemede harf isimleri keyfîdir; önemli olan hangi yıldızların aynı grupta buluştuğudur (Aşama 4 bunu çift-uyumla doğru ölçer).|In clustering, letter names are arbitrary; only co-membership matters (Phase 4 scores pairwise agreement cleanly)." }
      ],
      offline: "Bilgisayarsız 'Sınıf Yıldız Kümeleme': 10 öğrenciye birer sayı kartı verin (12, 15, 19, 48, 52, 55, 84, 88, 91 ve aykırı 140). 3 öğrenci 'mıknatıs' (merkez) olup rastgele birer sayı söylesin; her yıldız en yakın mıknatısın yanına geçsin, mıknatıslar gruplarının ortalamasını hesaplayıp güncellesin. 2 turda 3 kümenin nasıl kilitlendiğini ve 140'ın nasıl dışarıda kaldığını görün!|Unplugged 'Human K-Means': Give 10 students number cards (12,15,19, 48,52,55, 84,88,91, plus outlier 140) and have 3 'centroids' average their nearest members over 2 rounds."
    },
    questions: [
      {
        id: "L6-Q1", cat: "prior", bloom: "Hatırlama|Remember",
        step: "1. Ders · 5 dk Ön Bilgi|Session 1 · 5 min Prior Knowledge",
        q: "Gözetimsiz öğrenme ile gözetimli öğrenme arasındaki en belirgin fark nedir?|What is the clearest difference between unsupervised learning and supervised learning?",
        expected: "Gözetimli öğrenmede her verinin doğru sınıf etiketi önceden verilir; gözetimsiz öğrenmede hiç etiket yoktur, model benzerlik ve uzaklıklardan kendisi gruplar bulur.|Supervised learning uses pre-labelled examples; unsupervised learning has no labels and discovers groups from similarity/distance.",
        alternatives: ["Gözetimsiz öğrenmede önceden etiket bulunmaz.|Unsupervised learning starts without labels.", "Model kendi kendine yakın örnekleri kümeler.|The model clusters nearby points on its own."],
        incomplete: "Gözetimsiz öğrenmede bilgisayar tek başına çalışır.|The computer works alone.",
        prompt: "Hafta 1'de şişelere 'Plastik/Cam' yazdık; bu haftaki yıldızlarda öyle bir etiket var mı?|In Week 1 we typed 'Plastic/Glass'; do these stars come with labels?",
        pedagogy: "İki temel öğrenme türünü kesin olarak ayırır.|Cleanly separates supervised vs. unsupervised learning."
      },
      {
        id: "L6-Q2", cat: "prior", bloom: "Anlama|Understand",
        step: "1. Ders · 10 dk Kavram Öğretimi|Session 1 · 10 min Concept Instruction",
        q: "K-Means algoritmasındaki 'K' harfi neyi temsil eder?|What does the letter 'K' represent in the K-Means clustering algorithm?",
        expected: "Veriyi kaç adet kümeye (ve kaç adet küme merkezine / mıknatısa) ayırmak istediğimizi gösteren sayıdır.|The number of clusters (and centroids/magnets) we ask the algorithm to create.",
        alternatives: ["Oluşturulacak küme sayısıdır.|The chosen number of clusters.", "Kaç tane mıknatıs koyacağımızı belirler.|How many cluster centres we place."],
        incomplete: "Kelime sayısını gösterir.|It shows the word count.",
        prompt: "K=3 seçtiğinde 3B galakside kaç farklı renkli mıknatıs belirdi?|When you picked K=3, how many coloured magnets appeared in the 3D galaxy?",
        pedagogy: "Parametre K'nın anlamını görsel olarak sabitler.|Anchors the meaning of K visually."
      },
      {
        id: "L6-Q3", cat: "prior", bloom: "Anlama|Understand",
        step: "1. Ders · 5 dk Dikkat Çekme|Session 1 · 5 min Hook",
        q: "Bir müzik uygulaması, dinleyicileri yaş veya ülke etiketi olmadan yalnızca benzer şarkı zevklerine göre grupluyorsa bu hangi yöntemdir?|A music app groups listeners solely by similar listening habits with no age or country labels. Which learning method is this?",
        expected: "Gözetimsiz öğrenme / kümeleme; çünkü önceden tanımlı kategori etiketi olmadan dinleme benzerliğine göre gruplar oluşturuyor.|Unsupervised clustering—grouping listeners by listening similarity without pre-assigned category labels.",
        alternatives: ["Etiketsiz kümeleme (gözetimsiz öğrenme).|Unlabelled clustering (unsupervised learning).", "Benzerlik temelli gruplama.|Similarity-based grouping."],
        incomplete: "Pekiştirmeli öğrenmedir.|It is reinforcement learning.",
        prompt: "Uygulamaya önceden 'A grubu, B grubu' diye etiket verilmiş mi?|Were group labels provided in advance?",
        pedagogy: "Günlük dijital ürünlerde gözetimsiz öğrenmeyi tanımayı sağlar.|Connects unsupervised learning to everyday apps."
      },
      {
        id: "L6-Q4", cat: "explore", bloom: "Uygulama|Apply",
        step: "1. Ders · 15 dk Rehberli Simülasyon|Session 1 · 15 min Guided Simulation",
        q: "K-Means adımlarını çalıştırdığında bir küme merkezi (mıknatıs) her adımda nereye taşınır?|During K-Means iterations, where does each cluster centre (magnet) move on every update step?",
        expected: "Kendisine atanan yıldızların tam ağırlık merkezine (ortalama x, y, z koordinatına) kayar.|It moves to the exact mean position (average x, y, z coordinates) of the stars assigned to it.",
        alternatives: ["Grubundaki noktaların ortalamasına gider.|It moves to the average of its assigned points.", "Kümesinin tam ortasına yerleşir.|It shifts to the centre of its cluster."],
        incomplete: "Rastgele başka bir yere zıplar.|It jumps somewhere random.",
        prompt: "K-Means'teki 'Means' sözcüğü İngilizcede 'ortalamalar' demektir; mıknatıs neyin ortalamasına gidiyor?|'Means' stands for averages—what average does each magnet move to?",
        pedagogy: "K-Means adının etimolojisini algoritma adımıyla birleştirir.|Links the name 'K-Means' directly to the mean update step."
      },
      {
        id: "L6-Q5", cat: "explore", bloom: "Uygulama|Apply",
        step: "1. Ders · 15 dk Rehberli Simülasyon|Session 1 · 15 min Guided Simulation",
        q: "Doğru K Avı'nda K=2, 3, 4, 5, 6 değerlerini denediğinde hata (küme içi uzaklık) grafiğinde nasıl bir şekil gördün?|When you tested K = 2, 3, 4, 5, 6 in K Hunt, what shape appeared on the within-cluster error chart?",
        expected: "K büyüdükçe hata başta hızla düştü, belirli bir K'dan sonra düşüş çok yavaşlayıp yataylaştı (dirsek şekli oluştu).|As K grew, error dropped sharply at first, then flattened out after a bend (forming an elbow).",
        alternatives: ["Hata hep azaldı ama bir noktadan sonra çok az kazanç sağladı.|Error kept dropping, but gains became tiny past the bend.", "Koltuk/dirsek gibi kırılan bir eğri çıktı.|It formed a bent elbow curve."],
        incomplete: "K büyüdükçe hata sürekli arttı.|Error increased as K grew.",
        prompt: "K=6 olduğunda hata K=4'e göre ne kadar azaldı? Çok büyük bir fark mıydı?|How much did error drop from K=4 to K=6—a huge leap or tiny change?",
        pedagogy: "Dirsek (elbow) yönteminin 'azalan getiri' mantığını sezdirir.|Builds intuition for diminishing returns in the elbow method."
      },
      {
        id: "L6-Q6", cat: "explore", bloom: "Uygulama|Apply",
        step: "2. Ders · 15 dk Aşama 4 Uygulama|Session 2 · 15 min Phase 4 Practice",
        q: "Aşama 4 'Kümelerini kur' uygulamasında aykırı yıldızı ([9, 87]) açtığında küme merkezleri nasıl etkilendi?|In Phase 4 'Build your own clusters', how did enabling the distant outlier star ([9, 87]) affect clustering?",
        expected: "Uzak köşedeki aykırı yıldız en yakın küme merkezini kendine doğru çekti veya K artırıldığında tek başına ayrı bir küçük küme oluşturmaya çalıştı.|The distant outlier pulled the nearest centroid toward itself, or formed a tiny cluster when K increased.",
        alternatives: ["Mıknatıs normal yıldızlardan hafifçe uzaklaştı.|A centroid got dragged away from normal stars.", "Çift sayısı 36'dan 45'e çıktı ve gruplama zorlaştı.|Pair count grew from 36 to 45 and grouping shifted."],
        incomplete: "Aykırı yıldız hiçbir şeyi değiştirmedi.|The outlier changed nothing.",
        prompt: "Aykırı yıldız kapalıyken ve açıkken K=3 merkezlerinin yerini karşılaştır.|Compare K=3 clusters with the outlier off vs. on.",
        pedagogy: "K-Means'in aykırı değerlere (outliers) duyarlılığını deneyle öğretir.|Demonstrates K-Means sensitivity to outliers."
      },
      {
        id: "L6-Q7", cat: "analyze", bloom: "Analiz|Analyze",
        step: "2. Ders · 10 dk Deney Rotası|Session 2 · 10 min Inquiry Trail",
        q: "Deney Rotası'nda 1. raf merkezi 20 iken 2. raf merkezi 40'tan 120'ye çekilince 1. raftaki kitap sayısı 2'den 6'ya çıktı. Kitapların sayfa sayıları mı değişti?|In the Inquiry Trail, moving shelf 2's centre from 40 to 120 shifted shelf 1's book count from 2 to 6. Did the books' page counts change?",
        expected: "Hayır; kitaplar hep 15, 25, 35, 45, 55, 65, 75 sayfa kaldı. Yalnızca iki merkez arasındaki orta nokta (30'dan 70'e) kaydığı için daha çok kitap 1. rafa yakın düştü.|No; book lengths stayed 15..75. Moving centre 2 shifted the midpoint from 30 to 70, placing more books closer to shelf 1.",
        alternatives: ["Sadece orta sınır kaydı, veriler sabit kaldı.|Only the boundary moved; data stayed fixed.", "İkinci merkez uzaklaşınca 1. merkez daha geniş alanı kapsadı.|As centre 2 moved away, centre 1 captured a wider range."],
        incomplete: "Kitaplar kısaldı.|The books became shorter.",
        prompt: "20 ile 120'nin tam ortası kaçtır? 75 sayfalık kitap hariç hepsi 70'ten küçük mü?|What is halfway between 20 and 120? Are all books except 75 below 70?",
        pedagogy: "Voronoi sınırının (orta nokta) merkezlere göre nasıl kaydığını somutlaştırır.|Makes Voronoi decision boundaries intuitive."
      },
      {
        id: "L6-Q8", cat: "analyze", bloom: "Analiz|Analyze",
        step: "1. Ders · 15 dk Rehberli Simülasyon|Session 1 · 15 min Guided Simulation",
        q: "Aynı veri seti ve aynı K ile iki farklı K-Means denemesi neden bazen farklı kümeler üretebilir?|Why can two K-Means runs on the exact same dataset with the same K sometimes produce different clusters?",
        expected: "Mıknatısların ilk yerleştirildiği rastgele başlangıç konumları farklıysa algoritma farklı yerel çözümlere (başlangıç tuzağına) takılabilir.|Different random starting positions for centroids can lead K-Means into different local solutions (initialisation trap).",
        alternatives: ["Rastgele başlangıç noktaları sonucu etkileyebilir.|Random initial seeds can change the final grouping.", "K-Means++ gibi akıllı başlangıç bu riski azaltır.|Smart initialisation (K-Means++) reduces this risk."],
        incomplete: "Algoritma her seferinde veriyi değiştiriyor.|The algorithm alters the data each time.",
        prompt: "'Başlangıç tuzağı' sekmesinde Rastgele ve Akıllı başlangıcı karşılaştırdığında ne gördün?|What happened in 'Start trap' when comparing Random vs. Smart init?",
        pedagogy: "Başlangıç duyarlılığını (initialisation sensitivity) açıklar.|Explains initialisation sensitivity in K-Means."
      },
      {
        id: "L6-Q9", cat: "analyze", bloom: "Değerlendirme|Evaluate",
        step: "1. Ders · 5 dk Ara Değerlendirme|Session 1 · 5 min Mid-Check",
        q: "Bir arkadaşın 'Her veri setinde tek ve mutlak bir doğru K vardır' diyor. Bu düşüncedeki eksiklik nedir?|A friend says, 'Every dataset has one single absolute true K.' What is missing from that view?",
        expected: "Gerçek verilerde kümeler iç içe geçebilir veya ihtiyaca göre (ör. öğrencileri 2 geniş gruba ya da 5 alt gruba ayırmak) birden fazla anlamlı K değeri seçilebilir.|In real data clusters can overlap or nest, so different K values can be equally valid depending on the goal (coarse vs. fine groups).",
        alternatives: ["K seçimi verinin yapısına ve problemi nasıl kullanacağımıza bağlıdır.|Choosing K depends on both data structure and our purpose.", "Dirsek grafiği yol gösterir ama tek mutlak kural değildir.|An elbow chart guides us, not an absolute law."],
        incomplete: "Her zaman K=4 doğrudur.|K=4 is always the right answer.",
        prompt: "Kütüphanedeki kitapları 2 genel rafa (Roman / Bilim) ayırmak da, 6 alt rafa ayırmak da mantıklı olabilir mi?|Could grouping library books into 2 broad shelves OR 6 detailed shelves both make sense?",
        pedagogy: "Aşama 1'de özellikle vurgulanan 'tek mutlak K' yanılgısını giderir.|Addresses the 'one absolute K' misconception directly."
      },
      {
        id: "L6-Q10", cat: "transfer", bloom: "Uygulama|Apply",
        step: "2. Ders · 5 dk Tartışma|Session 2 · 5 min Debrief",
        q: "Bir banka, müşterinin alışılmış harcamalarından çok uzak gece yarısı yurt dışı işlemini şüpheli işaretliyor. Bu hangi AI yöntemidir ve koruma yarıçapı çok geniş seçilirse ne olur?|A bank flags a midnight overseas purchase far from a customer's usual spending. What method is this, and what fails if the normal radius is too wide?",
        expected: "Anomali (aykırı değer) tespitidir. Yarıçap çok geniş seçilirse gerçek dolandırıcılık işlemleri 'normal' alan içinde kalıp kaçırılır.|Anomaly/outlier detection. If the normal radius is too wide, fraudulent transactions fall inside it and get missed.",
        alternatives: ["Aykırı değer tespiti; geniş yarıçap gerçek sahteciliği kaçırır.|Outlier detection; wide radius misses real fraud.", "Anomali radarı mantığı; yarıçapı ne aşırı dar ne aşırı geniş seçmek gerekir.|Anomaly radar logic; radius must balance misses vs. false alarms."],
        incomplete: "Sınıflandırmadır; yarıçap büyüdükçe daha güvenli olur.|Classification; bigger radius is always safer.",
        prompt: "Anomali radarında küreyi dev gibi büyüttüğünde uzaktaki kırmızı yıldızlar hâlâ yakalandı mı?|When you enlarged the sphere on the Anomaly Radar, were the distant red stars still caught?",
        pedagogy: "Anomali radarı deneyini gerçek finans güvenliğine taşır.|Connects the Anomaly Radar directly to fraud detection."
      },
      {
        id: "L6-Q11", cat: "transfer", bloom: "Değerlendirme|Evaluate",
        step: "1. Ders · 15 dk Rehberli Simülasyon|Session 1 · 15 min Guided Simulation",
        q: "Anlam uzayında 'Kral − Erkek + Kadın ≈ Kraliçe' işlemini gördük. Gerçek yapay zekâ sistemleri bu kelime konumlarını nereden elde eder ve bu ders demosuyla farkı nedir?|We saw 'King − Man + Woman ≈ Queen' in Word Space. Where do real AI models learn these positions, and how does this classroom demo differ?",
        expected: "Gerçek sistemler milyarlarca metindeki kelime birlikteliklerinden yüzlerce boyutlu vektörler öğrenir; bu ders demosu kavramı 3B'de göstermek için önceden hazırlanmış basitleştirilmiş bir haritadır.|Real systems learn high-dimensional vectors from billions of texts; this classroom demo uses pre-built 3D positions to illustrate the geometry.",
        alternatives: ["Gerçek modeller büyük metinlerden öğrenir; buradaki 3B harita öğretici bir örnektir.|Real embeddings are learned from massive corpora; this 3D map is an educational demo.", "Boyut sayısı ve öğrenme süreci gerçeğinde çok daha büyüktür.|Real models have hundreds of dimensions trained on huge text."],
        incomplete: "Sözlükteki alfabetik sıraya göre diziliyor.|They are sorted alphabetically from a dictionary.",
        prompt: "Kedi ve Köpek alfabetik olarak yakın mı, yoksa anlam olarak mı yakın?|Are Cat and Dog close alphabetically, or close in meaning?",
        pedagogy: "Kelime vektörlerinin gerçek kökeni ile öğretici 3B demo arasındaki farkı netleştirir.|Clarifies real learned embeddings vs. the 3D classroom demo."
      },
      {
        id: "L6-Q12", cat: "transfer", bloom: "Yaratma|Create",
        step: "2. Ders · 5 dk Çıkış Bileti|Session 2 · 5 min Exit Ticket",
        q: "Bir doğa parkındaki 200 ağacı hiç tür etiketi olmadan yaprak boyu ve gövde kalınlığına göre gruplamak istiyorsun. Adım adım nasıl bir plan yaparsın?|You want to group 200 unlabelled park trees by leaf length and trunk width. Outline your step-by-step plan.",
        expected: "1) Her ağacın yaprak boyu ve gövde kalınlığını ölçüp sayısal tabloya yazarım, 2) K=2..6 deneyip dirsek grafiğini ve uzman yorumunu inceleyerek anlamlı K seçerim, 3) Tüm kümelerden çok uzakta kalan nadir/hasta ağaçları aykırı değer olarak ayrı incelerim.|1) Measure leaf length and trunk width numerically, 2) Sweep K=2..6 with an elbow chart and domain review, 3) Inspect distant outliers separately as rare or diseased trees.",
        alternatives: ["Ölçüm topla → K-Means ile farklı K'ları dene → dirseği ve aykırı ağaçları incele.|Measure features → test multiple K with K-Means → check elbow and outliers.", "Özellikleri sayısallaştırıp akıllı başlangıçla K-Means çalıştırır, sonuçları botanikçiyle doğrularım.|Digitise features, run K-Means++ across K values, and validate with a botanist."],
        incomplete: "Hepsine rastgele K=10 verip bitiririm.|Just pick K=10 randomly and finish.",
        prompt: "Ölçümlerde bir ağacın gövdesi diğerlerinin 5 katı çıkarsa onu normal kümenin içine mi sıkıştırırsın, ayrı mı incelersin?|If one tree is 5× thicker than all others, should you force it into a group or inspect it as an outlier?",
        pedagogy: "Gözetimsiz öğrenme + dirsek + anomali iş akışını gerçek bilim projesine aktarır.|Transfers full unsupervised workflow to a real science task."
      }
    ],
    misconceptions: [
      {
        id: "L6-M1",
        belief: "Her veri kümesinde tek ve mutlak bir doğru küme sayısı (K) vardır.|Every dataset has one single absolute 'correct' K.",
        cause: "Okul problemlerindeki tek doğru cevap alışkanlığı.|Habit of expecting one unique numerical answer.",
        truth: "Kümeleme keşif amaçlıdır; dirsek grafiği ve kullanım amacı doğrultusunda birden fazla K savunulabilir.|Clustering is exploratory; multiple K choices can be reasonable depending on elbow structure and goal.",
        probe: "200 şarkıyı 3 geniş türe ayırmak mı doğru, 8 alt türe ayırmak mı?|Is grouping 200 songs into 3 broad genres or 8 sub-genres 'more right'?",
        fix: "Doğru K Avı ve Aşama 4'te K=2, 3, 4 sonuçlarını yan yana inceleyip her birinin neyi özetlediğini tartışın.|Compare K=2, 3, 4 side-by-side in K Hunt and Phase 4."
      },
      {
        id: "L6-M2",
        belief: "Küme harfleri (A, B, C) sabit anlam taşır; harfler yer değiştirirse sonuç yanlıştır.|Cluster letters (A, B, C) have fixed meanings; swapping them means a wrong answer.",
        cause: "Kümelemeyi sabit sınıf etiketli gözetimli sınıflandırmayla karıştırma.|Confusing clustering with labelled classification.",
        truth: "Gözetimsiz kümelemede etiket isimleri keyfîdir; önemli olan aynı noktaların bir arada gruplanmasıdır.|Cluster labels are arbitrary; only which points belong together matters.",
        probe: "Senin 'A' dediğin gruba bilgisayar 'B' dediyse ama içindeki yıldızlar birebir aynıysa sonuç farklı mıdır?|If your 'A' holds the exact same stars as the computer's 'B', are the clusters different?",
        fix: "Aşama 4 'Kümelerini kur' uygulamasında harfleri kaydırarak çift-uyum oranının %100 kaldığını gözlemleyin.|Relabel clusters in Phase 4 and confirm pairwise agreement stays 100%."
      },
      {
        id: "L6-M3",
        belief: "K-Means her zaman tüm noktaları mükemmel gruplar, başlangıç noktası fark etmez.|K-Means always finds the optimal grouping regardless of starting positions.",
        cause: "Algoritmanın her çalıştırmada tek deterministik çözüm bulduğunu sanma.|Assuming one unique global convergence.",
        truth: "Kötü rastgele başlangıç konumları merkezleri yanlış bölgelere sıkıştırabilir; akıllı başlangıç (K-Means++) ve çoklu deneme gerekir.|Poor random seeds can trap centroids locally; smart init (K-Means++) and multiple runs help.",
        probe: "Başlangıç tuzağı deneyinde rastgele başlangıç neden iki kümeyi birleştirip bir kümeyi ikiye böldü?|Why did random init merge two clusters and split one in 'Start trap'?",
        fix: "Anlam Galaksisi 'Başlangıç tuzağı' sekmesinde Rastgele vs. Akıllı başlangıcı karşılaştırın.|Compare Random vs. Smart init in the 'Start trap' tab."
      },
      {
        id: "L6-M4",
        belief: "Aykırı değerler (anomaliler) her zaman silinmesi gereken önemsiz hatalardır.|Outliers are always meaningless mistakes to delete.",
        cause: "Gürültü ile önemli istisnayı karıştırma.|Conflating measurement noise with critical rare events.",
        truth: "Bazen aykırı değer bir ölçüm hatasıdır, bazen de dolandırıcılık, nadir hastalık veya bozuk sensör gibi en kritik bulgudur.|Sometimes an outlier is a typo, but often it is the most important signal—fraud, rare disease, or sensor failure.",
        probe: "Hastanede kalp ritmi verisindeki tek bir aykırı sıçrama silinmeli mi, yoksa hemen incelenmeli mi?|Should a single outlier spike in a heart-rate monitor be deleted or investigated immediately?",
        fix: "Anomali Radarı sekmesinde aykırı yıldızları yakalayıp hangi gerçek vakalara karşılık geldiğini konuşun.|Use the Anomaly Radar tab and link outliers to real monitoring cases."
      },
      {
        id: "L6-M5",
        belief: "Anlam uzayındaki 3B kelime konumları kelimenin sözlük tanımından otomatik kopyalanır.|3D word positions come directly from dictionary definitions.",
        cause: "Vektör uzayının bağlamsal istatistiklerden öğrenildiğini bilmeme.|Not knowing embeddings are learned from usage context.",
        truth: "Gerçek dil sistemlerinde vektörler kelimelerin metinlerde hangi komşularla sık geçtiğinden öğrenilir; bu dersteki 3B harita kavramı göstermek için önceden oluşturulmuş bir örnektir.|Real embeddings are learned from co-occurrence in huge text; this lab's 3D map is a pre-positioned educational model.",
        probe: "'Kral' ve 'Kraliçe' benzer cümlelerde benzer sözcüklerle geçtiği için mi yakın düşer?|Do 'King' and 'Queen' land nearby because they appear in similar sentence contexts?",
        fix: "Anlam Uzayı bilgi çubuğundaki ders demosu açıklamasını ve yakın komşu yüzdelerini inceleyin.|Inspect the nearest-neighbour list and teaching-model note in Word Space."
      }
    ]
  };

  // ---------------------------------------------------------------------------
  // LAB 7 — SES DALGASI & MÜZİK AI (Sound Wave & Music AI · Week 5)
  // ---------------------------------------------------------------------------
  T[7] = {
    labIdx: 7,
    slug: "sound",
    week: 5,
    lesson: {
      title: "Ses Dalgası & Müzik AI: Frekans, Gürültü, Görmediği Test Sesleri ve Markov Melodisi|Sound Wave & Music AI: Frequency, Noise, Held-Out Tests & Markov Music",
      grade: "5–8",
      totalMin: 80,
      objectives: [
        "Sesin 3B spektrogramda zaman, frekans (pes–tiz) ve genlik olarak nasıl temsil edildiğini açıklamak.|Explain how sound is represented as time, frequency (low–high pitch), and amplitude on a 3D spectrogram.",
        "Görmediği ses varyasyonlarında arka plan gürültüsünün komut sınıflandırma doğruluğunu ve güvenini nasıl etkilediğini ölçmek.|Measure how background noise affects accuracy and confidence on unseen voice-command clips.",
        "Bant-geçişli gürültü filtresinin sınırlarını, Markov bestecisinin olasılık mantığını ve ses klonlama güvenliğini değerlendirmek.|Evaluate band-pass filtering trade-offs, Markov probability music, and voice-cloning safety."
      ],
      outcomes: [
        { id: "L7-O1", text: "3B spektrogramda pes ve tiz seslerin frekans sütunlarını ve bant-geçişli filtrenin etkisini yorumlar.|Interprets low vs. high frequency bands on a 3D spectrogram and band-pass filter effects." },
        { id: "L7-O2", text: "Ses sınıflandırıcısında eğitim örüntüleri ile görmediği 6 test örneğini ayırarak gürültü etkisini ölçer.|Separates training patterns from 6 unseen test clips to measure noise impact." },
        { id: "L7-O3", text: "Tek bir test kaydındaki model güven puanı ile 6 örneklik toplu test doğruluğunu ayrı değerlendirir.|Separates single-clip model confidence from batch test accuracy across 6 unseen clips." },
        { id: "L7-O4", text: "Markov AI bestecisinin duygu yerine geçiş olasılığı kullandığını açıklar ve ses klonlama dolandırıcılığına karşı güvenli adım belirler.|Explains Markov transition probabilities (not emotion) and safe responses to voice-cloning scams." }
      ],
      prerequisites: [
        "Temel frekans/ton (kalın pes – ince tiz) algısı.|Basic pitch sense (low bass vs. high treble).",
        "Eğitim–test ayrımı ve güven vs. doğruluk farkı (Hafta 1).|Train/test split and confidence vs. accuracy (Week 1)."
      ],
      materials: [
        "Kodera AI Lab açık cihazlar (Web Audio sentetik tonlar; mikrofon veya kişisel ses kaydı gerekmez!).|Student devices running Kodera AI Lab (synthetic Web Audio tones—no microphone or personal voice recording needed!).",
        "Kulaklık (tercihen) veya kısık hoparlör + A4 Ses Dalgası çalışma kâğıdı.|Headphones (optional) or low speakers + printed A4 Sound Wave worksheet."
      ],
      concepts: [
        "Frekans (Pes–Tiz)|Frequency (Pitch)",
        "Spektrogram|Spectrogram",
        "Bant-geçişli filtre|Band-pass filter",
        "Görmediği test kaydı|Held-out test clip",
        "Markov Zinciri|Markov Chain",
        "Ses klonlama güvenliği|Voice-cloning safety"
      ],
      methods: [
        "3B spektrogram görsel–işitsel keşfi|3D audio-visual spectrogram discovery",
        "Temiz vs. parazitli A/B ses deneyi|Clean vs. noisy A/B audio experiment",
        "Güvenlik vaka tartışması|Voice-safety case discussion"
      ],
      session1: [
        {
          min: 5,
          phase: "Dikkat Çekme & Günlük Hayat Problemi|Hook & Daily-Life Problem",
          teacher: "'Sesli asistan sessiz odada seni hemen anlarken kalabalık okul koridorunda neden yanlış komut açar?' sorusuyla dersi başlatır.|Opens with: 'Why does a voice assistant understand you in a quiet room yet mishear commands in a noisy hallway?'",
          student: "Kalabalıkta komut sesinin başka seslerle (gürültüyle) karıştığını kendi deneyimlerinden örneklendirir.|Relates personal experiences of background noise masking speech."
        },
        {
          min: 5,
          phase: "Ön Bilgileri Etkinleştirme|Activating Prior Knowledge",
          teacher: "Bas davul ile kuş cıvıltısı farkını ve kişisel ses kaydı toplamadan sentetik tonlarla çalışmanın gizlilik önemini sorar.|Asks about bass drum vs. bird chirp and why practicing with synthetic tones protects student voice privacy.",
          student: "Kalın (pes) ve ince (tiz) ses örnekleri verir; sesin kişisel biyometrik veri olabileceğini fark eder.|Gives low/high pitch examples and recognises voice as personal biometric data."
        },
        {
          min: 10,
          phase: "Kavram Öğretimi|Concept Instruction",
          teacher: "3B Spektrogram Dağları'nda solun düşük frekans (pes), sağın yüksek frekans (tiz), yüksekliğin ise ses şiddeti olduğunu gösterir.|Demonstrates on the 3D Spectrogram that left = low pitch, right = high pitch, and height = amplitude.",
          student: "Bas davul, piyano, flüt ve kuş seslerinde 3B dağın hangi sütunlarının yükseldiğini eşleştirir.|Matches bass drum, piano, flute, and bird chirp to low/mid/high 3D columns."
        },
        {
          min: 15,
          phase: "Rehberli Simülasyon (Komut & Gürültü Filtresi)|Guided Simulation (Voice Cmd & Denoise)",
          teacher: "Öğrencilerin Komut Dinle sekmesinde 6 görmediği test kaydında gürültüyü 0.06'dan 0.58'e çıkararak doğruluğun ve güvenin değişimini ölçmesini ve Gürültü Sil sekmesinde bant-geçişli filtreyi ayarlamasını yönetir.|Guides students to raise noise from 0.06 to 0.58 across the 6 unseen clips and tune the band-pass filter in Denoise.",
          student: "Sessizde 6/6 (%100) olan doğruluğun yoğun gürültüde nasıl düştüğünü kaydeder; alt kesimi aşırı yükseltmenin asıl sesi de sildiğini gözlemler.|Logs accuracy dropping from 6/6 (100%) in quiet to lower scores in noise, and sees overly tight filtering erase real speech."
        },
        {
          min: 5,
          phase: "Ara Değerlendirme|Mid-Lesson Check",
          teacher: "AI Besteci sekmesinde Markov geçiş olasılıklarını gösterip 'Model mutlu hissettiği için mi neşeli melodi yazdı?' diye sorar.|Shows Markov note transitions in AI Composer and asks if the model feels happy when writing cheerful tunes.",
          student: "Modelin duygu değil, seçilen stildeki nota geçiş olasılıklarını kullandığını açıklar.|Explains the model uses note transition probabilities, not emotions."
        }
      ],
      session2: [
        {
          min: 5,
          phase: "Tekrar & Bağlantı Kurma|Review & Reconnect",
          teacher: "Frekans, görmediği test seti ve güven vs. doğruluk farkını kısaca özetler.|Reviews frequency, unseen test clips, and confidence vs. accuracy.",
          student: "Başla (sol), Dur (orta), Zıpla (sağ) bant örüntülerini hatırlar.|Recalls band peaks for Start (left), Stop (middle), and Jump (right)."
        },
        {
          min: 10,
          phase: "Aşama 3 · Deney Rotası|Phase 3 · Inquiry Trail",
          teacher: "Ses Dalgası Deney Rotası'nı (sinyaller 3, 4, 6, 7, 9; gürültü düzeyi 2, 5, 8) açtırır.|Opens the Sound Inquiry Trail (signals 3, 4, 6, 7, 9; noise levels 2, 5, 8).",
          student: "Gürültü 2 → 5 komut, 5 → 3 komut, 8 → 1 komut duyulduğunu hesaplar ve zayıf seslerin maskelendiğini kanıtlar.|Computes audible commands (5 → 3 → 1) and proves noise masks weaker signals."
        },
        {
          min: 15,
          phase: "Aşama 4 · Uygulama (Parazitin Ardındaki Komut)|Phase 4 · Hands-on (A Signal in the Noise)",
          teacher: "Aşama 4 'Parazitin ardındaki komut' uygulamasında öğrencilerin 6 yeni test örneğini temiz ve parazitli hâliyle dinleyip/inceleyip (sessiz modda çubuklarla!) komut tahmini yapmasını ve güven ile toplu doğruluğu kıyaslamasını yönetir.|Runs Phase 4 'A signal in the noise': comparing clean vs. noisy spectra across 6 unseen clips and tracking single-item confidence vs. batch accuracy.",
          student: "Frekans çubuklarını karşılaştırarak doğru komutu bulur; paraziti %0 → %60 → %100 değiştirerek güven ve 6'lı doğruluk arasındaki farkı tabloya yazar.|Identifies the command from spectrum bars and logs confidence vs. 6-clip accuracy at 0%, 60%, and 100% noise."
        },
        {
          min: 5,
          phase: "Sonuçları Tartışma (Ses Klonlama Güvenliği)|Results Debrief (Voice Clone Safety)",
          teacher: "Ses Klonu sekmesindeki 'Acil para gönder' vakasını tartışmaya açar: tanıdık ses tonu duymak güvenmek için yeterli mi?|Debriefs the 'Send money now' voice-clone case: is recognising a familiar voice enough to trust an urgent request?",
          student: "Telefonu kapatıp kişiyi kendi kayıtlı numarasından veya aile parolasıyla geri doğrulama kuralını belirler.|Formulates the call-back / family-codeword verification habit."
        },
        {
          min: 5,
          phase: "Çıkış Bileti & Kısa Test|Exit Ticket & Quick Check",
          teacher: "Çıkış bileti ve Kısa Test'i uygular.|Administers exit ticket and Quick Check.",
          student: "Ormanda kuş ötüşünü rüzgâr gürültüsünden ayırma stratejisini yazar ve Kısa Test'i çözer.|Writes a strategy to isolate bird calls from wind noise and completes Quick Check."
        }
      ],
      assessment: "Biçimlendirici: Aşama 3 maskeleme hesabı + Aşama 4 temiz/parazitli komut ayrımı. Özetleyici: Kısa Test (12 soru) ve Ses Dalgası rubriği.|Formative: Phase 3 masking count + Phase 4 unseen clip classification. Summative: 12-question Quick Check and Sound rubric.",
      differentiation: {
        support: "Sesi açamayan veya işitsel destek isteyen öğrenciler doğrudan 12 çubuklu görsel spektrogram tepe konumlarına (sol=Başla, orta=Dur, sağ=Zıpla) bakarak etkinliği %100 tamamlayabilir.|Learners without audio can complete 100% of the lab visually using peak bar positions (left=Start, mid=Stop, right=Jump).",
        core: "6 yeni test örneğinin en az 3'ünü farklı gürültü düzeylerinde (%0, %60, %90) karşılaştırıp güven–doğruluk tablosu tutturun.|Test ≥3 unseen clips across 0%, 60%, 90% noise and log confidence vs. accuracy.",
        extension: "Bant-geçişli filtrede alt ve üst kesim ayarlarının sinyal-gürültü oranına etkisini deneysel olarak raporlattırın.|Write a brief experimental note on how low-cut and high-cut filter bounds trade off noise removal vs. signal loss."
      },
      closure: "Ana fikir: Yapay zekâ sesi frekans örüntüleri olarak işler; gürültü ve görmediği ses varyasyonları doğruluğu etkiler, ses klonlama çağında ise tanınan bir ses bile ikinci kanaldan doğrulanmalıdır.|Key takeaway: AI processes sound as frequency patterns; noise and unseen variations reduce accuracy, and even familiar voices warrant second-channel verification."
    },
    prep: {
      tech: [
        "Mikrofon izni gerekmez; hiçbir kişisel ses kaydı toplanmaz. Tüm sesler Web Audio API ile tarayıcıda sentetik üretilir.|No microphone required; zero personal voice data collected. All audio is synthesised locally via Web Audio API.",
        "Sesi kapalı bilgisayarlarda tüm etkinlikler 12 bantlı görsel frekans grafiğiyle eksiksiz çalışır.|Works completely silently via visual 12-band frequency charts on muted PCs."
      ],
      tools: [
        "Öğrenci cihazları (kulaklık önerilir), projektör, A4 Ses Dalgası çalışma kâğıdı.|Student devices (headphones recommended), projector, printed A4 Sound Wave worksheet."
      ],
      checklist: [
        "3B Spektrogram ve sentetik ses çalma düğmeleri (en az bir hoparlörde) test edildi.|Tested 3D Spectrogram and synthetic audio playback.",
        "Aşama 4 'Parazitin ardındaki komut' 6 test örneği ve parazit kaydırıcısı doğrulandı.|Verified Phase 4 6 unseen test clips and noise slider.",
        "A4 çalışma kâğıdı ve ayrı cevap anahtarı hazırlandı.|Prepared A4 worksheet and separate answer key."
      ],
      simulations: [
        "3B Ses Dalgası & Müzik AI (Spektrogram, Komut, Gürültü Filtresi, Markov Besteci, Ses Klonu)|3D Sound & Music AI (Spectrogram, Voice Cmd, Denoise, Markov Composer, Voice Clone)",
        "Aşama 3 Deney Rotası (Sinyal eşiği ve gürültü maskeleme)|Phase 3 Inquiry Trail (Signal threshold & noise masking)",
        "Aşama 4 Uygulaması: Parazitin Ardındaki Komut (6 görmediği spektrum)|Phase 4 Practice: A Signal in the Noise (6 held-out spectra)"
      ],
      seating: "Kulaklık yoksa eşli çalışma ve kısık ses kuralı; öğretmen demosunda hoparlör kullanılır.|Paired desks with low volume or headphones; teacher speaker for whole-class demos.",
      grouping: {
        individual: "Her öğrenci 6 test örneğinde parazit etkisini ve bant filtresini bağımsız test eder.|Each student tests noise effects and band-pass filters independently.",
        group: "Bir öğrenci sesi dinleyip/çubukları okuyup komutu tahmin eder, diğeri parazit ve doğruluk tablosunu kaydeder.|One student inspects audio/bars and predicts, while the partner logs noise and batch accuracy."
      },
      troubleshooting: [
        { issue: "Tarayıcı sesi otomatik oynatmayı engelledi.|Browser blocked audio playback.", fix: "Kullanıcının bir kez çalma butonuna tıklaması gerekir; cihaz tamamen sessizse çubuk grafikleri tüm frekans bilgisini görsel olarak verir.|Click play once to unlock Web Audio; on muted devices the 12 frequency bars convey the full spectrum visually." }
      ],
      offline: "Bilgisayarsız 'Sınıf Spektrogram Alkış & Frekans Oyunu': Sınıfı 3 bölgeye ayırın — Sol (Kalın/Başla), Orta (Orta/Dur), Sağ (İnce/Zıpla). Bir öğrenci komut seçip o bölgeye el kaldırır; ardından sınıfın tamamı 'gürültü' olarak rastgele eller kaldırınca (parazit!) gözlemci öğrencinin asıl komutu seçmesinin nasıl zorlaştığını deneyimleyin.|Unplugged 'Classroom Spectrogram Game': Split class into Low (Start), Mid (Stop), High (Jump) zones. Have one zone signal a command cleanly, then add random 'noise' hands from other zones to feel how noise masks the true peak!"
    },
    questions: [
      {
        id: "L7-Q1", cat: "prior", bloom: "Hatırlama|Remember",
        step: "1. Ders · 10 dk Kavram Öğretimi|Session 1 · 10 min Concept Instruction",
        q: "3B spektrogramdaki yatay eksen (soldan sağa sütunlar) sesin hangi özelliğini gösterir?|What sound property does the horizontal axis (left-to-right columns) of the 3D spectrogram display?",
        expected: "Sesin frekansını (pes / kalın seslerden tiz / ince seslere doğru tonunu) gösterir.|Sound frequency—from low bass pitches on the left to high treble pitches on the right.",
        alternatives: ["Sesin incelik-kalınlık (frekans) bantlarını gösterir.|Frequency bands from low to high pitch.", "Solda pes, sağda tiz seslerin şiddetini gösterir.|Energy across bass (left) to treble (right) bands."],
        incomplete: "Şarkının kaç saniye sürdüğünü gösterir.|How many seconds the song lasts.",
        prompt: "Bas davula bastığında 3B dağın hangi tarafı yükseldi, kuş cıvıltısında hangi taraf yükseldi?|Which side of the 3D mountain rose for the bass drum vs. the bird chirp?",
        pedagogy: "Spektrogram eksenlerini görsel-işitsel eşleştirmeyle sabitler.|Grounds spectrogram axes via audio-visual cues."
      },
      {
        id: "L7-Q2", cat: "prior", bloom: "Anlama|Understand",
        step: "1. Ders · 5 dk Ön Bilgi|Session 1 · 5 min Prior Knowledge",
        q: "Bu laboratuvarda öğrencilerin kendi seslerini mikrofonla kaydetmeden sentetik tonlarla ses AI pratiği yapmamızın önemli bir avantajı nedir?|What is a major advantage of practicing audio AI with synthetic tones instead of recording students' real voices?",
        expected: "Öğrencilerin kişisel ses (biyometrik) verilerini toplamadan gizliliği korur ve mikrofonu olmayan cihazlarda bile herkesin deneyi tamamlamasını sağlar.|It protects student voice privacy (biometric data) and lets every device run the lab even without a microphone.",
        alternatives: ["Kişisel veri gizliliğini korur ve her bilgisayarda eşit çalışır.|Protects personal privacy and works reliably on all devices.", "Ses kaydı paylaşmadan aynı frekans mantığını güvenli biçimde öğretir.|Teaches the same frequency principles safely without collecting voice recordings."],
        incomplete: "Sadece daha kolay olduğu için.|Just because it is easier.",
        prompt: "Bir kişinin ses kaydı internet ortamına düşerse bugün ses klonlama için kötüye kullanılabilir mi?|If someone's voice recording leaks online, could it be misused for voice cloning?",
        pedagogy: "Veri gizliliği ve tasarım yoluyla mahremiyet (privacy by design) bilinci oluşturur.|Teaches privacy-by-design from lived classroom practice."
      },
      {
        id: "L7-Q3", cat: "prior", bloom: "Anlama|Understand",
        step: "1. Ders · 15 dk Rehberli Simülasyon|Session 1 · 15 min Guided Simulation",
        q: "Ses komutu sınıflandırıcısında neden eğitimde kullanılan birebir aynı temiz ses örüntüsüyle test yapmak yanıltıcıdır?|Why is testing a voice-command classifier on the exact same clean template used for training misleading?",
        expected: "Gerçek hayatta aynı kelime farklı hız, ton ve arka plan gürültüsüyle söylenir; aynı temiz örüntüyle test etmek yalnızca ezberlemeyi ölçer.|In real life the same command varies in pitch, speed, and noise; testing on the identical training template only measures memorisation.",
        alternatives: ["Görmediği yeni varyasyonlarda nasıl çalıştığını göstermez.|It fails to measure performance on unseen variations.", "Gerçekçi olmayan %100 başarı yanılsaması verir.|It creates an unrealistic 100% score illusion."],
        incomplete: "Çünkü ses dosyası eskir.|Because audio files wear out.",
        prompt: "İki farklı insan 'Başla' dediğinde ses dalgaları milimetrik olarak birebir aynı mıdır?|When two people say 'Start', are their sound waves 100% identical?",
        pedagogy: "Hafta 1'deki görmediği test ilkesini ses alanına aktarır.|Transfers unseen-test principles to audio AI."
      },
      {
        id: "L7-Q4", cat: "explore", bloom: "Uygulama|Apply",
        step: "1. Ders · 15 dk Rehberli Simülasyon|Session 1 · 15 min Guided Simulation",
        q: "Gürültü filtresi (bant-geçişli filtre) deneyinde alt kesim perdesini çok yukarı (örneğin bant 6'ya) çektiğinde ne oldu?|In the band-pass Denoise lab, what happened when you raised the low-cut floor way up (e.g., band 6)?",
        expected: "Yalnızca düşük frekanslı uğultuyu değil, insan sesinin veya kalın komutun kendi önemli frekans bantlarını da keserek sesin anlaşılırlığını bozdu.|It cut off not only low-frequency rumble but also vital speech/command frequency bands, hurting clarity.",
        alternatives: ["Gürültüyle birlikte asıl sinyalin bir kısmı da silindi.|Part of the real signal was erased along with noise.", "Aşırı dar filtre sesi boğuklaştırdı ve tanımayı zorlaştırdı.|Over-filtering muffled the voice and harmed recognition."],
        incomplete: "Ses daha temiz ve yüksek oldu.|The sound became cleaner and louder.",
        prompt: "Filtre penceresini aşırı daraltmak 'kirli suyu dökerken temiz suyu da dökmeye' nasıl benzer?|How is narrowing the filter too far like throwing away signal along with noise?",
        pedagogy: "Filtrelemede sinyal koruma vs. gürültü bastırma ödünleşimini gösterir.|Demonstrates signal-preservation vs. noise-reduction trade-off."
      },
      {
        id: "L7-Q5", cat: "explore", bloom: "Uygulama|Apply",
        step: "2. Ders · 15 dk Aşama 4 Uygulama|Session 2 · 15 min Phase 4 Practice",
        q: "Aşama 4 'Parazitin ardındaki komut' uygulamasında paraziti %0'dan %60'a çıkardığında temiz ve parazitli 12 bantlı çubuk grafikler nasıl farklılaştı?|In Phase 4 'A signal in the noise', how did the 12-band Clean vs. Noisy bar charts differ when noise rose from 0% to 60%?",
        expected: "Temiz seste yalnızca komutun ana bantları belirgin tepe yaparken, parazitli seste komşu ve uzak bantlara rastgele enerji dolup ana tepeyi gizlemeye başladı.|In clean audio only the command's main bands peaked sharply; with 60% noise random energy filled other bands and began masking the peak.",
        alternatives: ["Diğer frekans çubukları yükselip doğru komutu seçmeyi zorlaştırdı.|Other frequency bars rose, blurring the true command peak.", "Toplu 6'lı test doğruluğu %100'den aşağı düştü.|Batch 6-clip accuracy dropped below 100%."],
        incomplete: "Bütün çubuklar sıfıra indi.|All bars dropped to zero.",
        prompt: "Temiz kart ile parazitli kartı yan yana karşılaştır: hangi bantlara yeni enerji eklenmiş?|Compare the Clean and Noisy cards side by side: where did extra bar height appear?",
        pedagogy: "Spektral maskelenmeyi (spectral masking) görsel olarak somutlaştırır.|Makes spectral masking visually concrete."
      },
      {
        id: "L7-Q6", cat: "explore", bloom: "Uygulama|Apply",
        step: "1. Ders · 5 dk Ara Değerlendirme|Session 1 · 5 min Mid-Check",
        q: "Markov Zinciri ile çalışan AI Besteci bir sonraki notayı neye göre seçiyor?|How does the Markov-Chain AI Composer choose the next musical note?",
        expected: "İçinde bulunduğu mevcut notadan sonra seçilen müzik stilinde hangi notaların hangi olasılıkla geldiğine bakarak seçim yapar.|It checks the transition probabilities of which notes typically follow the current note in the chosen style.",
        alternatives: ["Önceki notadan sonraki olası notalara geçiş olasılık tablosuyla karar verir.|Using a transition probability table from the current note.", "Olasılık ağırlıklarına göre rastgele seçim yapar.|Weighted random choice from learned note transitions."],
        incomplete: "Hangi notanın daha duygusal olduğunu hissederek seçer.|By feeling which note is most emotional.",
        prompt: "Neşeli ve Gizemli stil arasında geçiş yaptığında bestecinin arka planda değiştirdiği şey duygu mu, geçiş olasılık tablosu mu?|When switching between Cheerful and Mysterious styles, did emotions change or the transition probability table?",
        pedagogy: "Üretken müzikte olasılık zincirini dil modeliyle (Lab 2) ilişkilendirir.|Connects Markov music generation to next-token prediction."
      },
      {
        id: "L7-Q7", cat: "analyze", bloom: "Analiz|Analyze",
        step: "2. Ders · 15 dk Aşama 4 Uygulama|Session 2 · 15 min Phase 4 Practice",
        q: "Model 6 görmediği ses kaydının 4'ünü doğru bildi (%67 test doğruluğu) ama yanlış tahmin ettiği kayıtta %85 güven gösterdi. Bu iki sayı arasındaki farkı nasıl açıklarsın?|The model got 4/6 unseen clips right (67% accuracy) yet showed 85% confidence on a wrong prediction. How do you explain these two numbers?",
        expected: "Güven (%85) yalnızca o tek kaydın seçilen şablona benzerliğidir; doğruluk (%67) ise tüm 6 test kaydındaki gerçek başarı oranıdır. Tek bir kayıtta yüksek güven hatayı engellemez.|Confidence (85%) reflects similarity on one single clip; accuracy (67%) is overall performance across all 6 clips. High confidence on one clip does not prevent error.",
        alternatives: ["Güven tek örnek içindir, doğruluk bütün test grubu içindir.|Confidence is per-sample; accuracy is across the full test batch.", "Gürültü yanlış şablona benzettiği için yüksek güvenle yanılabilir.|Noise can make a clip resemble the wrong template with high confidence."],
        incomplete: "%85 > %67 olduğu için model aslında %85 doğrudur.|Since 85% > 67%, the model is really 85% accurate.",
        prompt: "Aşama 4'teki iki ayrı kutuya bak: 'Model güveni' ve 'Test doğruluğu' farklı örnek seçince hangisi değişiyor?|Watch the two stat cards in Phase 4: when you switch sample 1..6 at the same noise, which number changes and which stays constant?",
        pedagogy: "Tekil güven vs. toplu doğruluk ayrımını ses verisi üzerinde pekiştirir.|Solidifies single-sample confidence vs. batch accuracy."
      },
      {
        id: "L7-Q8", cat: "analyze", bloom: "Analiz|Analyze",
        step: "2. Ders · 10 dk Deney Rotası|Session 2 · 10 min Inquiry Trail",
        q: "Deney Rotası'nda komut sinyalleri 3, 4, 6, 7, 9 iken gürültü 2'den 8'e yükseldiğinde duyulan komut sayısı 5'ten 1'e düştü. Gürültü 6 olsaydı kaç komut duyulurdu?|In the Inquiry Trail (signals 3, 4, 6, 7, 9; audible if signal > noise), how many commands are audible if noise is 6?",
        expected: "Sinyal > gürültü kuralına göre 6'dan kesin büyük olan yalnız 7 ve 9 duyulur; toplam 2 komut.|By signal > noise, only 7 and 9 strictly exceed 6—so 2 commands are audible.",
        alternatives: ["Yalnızca 7 ve 9 sinyalleri 6'yı geçer: 2 komut.|Only signals 7 and 9 exceed 6: 2 commands.", "3, 4 ve 6 gürültüye eşit veya altında kalır; 2 komut duyulur.|3, 4, and 6 are masked; 2 remain audible."],
        incomplete: "3 komut duyulur (6, 7, 9).|3 commands (6, 7, 9).",
        prompt: "Kural 'sinyal gürültüden BÜYÜKSE duyulur' diyor; 6 sayısı 6'dan büyük müdür?|The rule says 'strictly greater than noise'—is 6 greater than 6?",
        pedagogy: "Sınır koşulu ve sinyal-gürültü oranı (SNR) okuryazarlığı geliştirir.|Sharpens boundary conditions and SNR reasoning."
      },
      {
        id: "L7-Q9", cat: "analyze", bloom: "Değerlendirme|Evaluate",
        step: "2. Ders · 5 dk Tartışma|Session 2 · 5 min Debrief",
        q: "Aynı ses sınıflandırıcı sessiz ortamda %100, gürültülü ortamda %67 doğruluk aldı. Bu açığı kapatmak için hangi iki mühendislik yaklaşımı birlikte işe yarar?|A classifier scored 100% in quiet and 67% in noise. Which two engineering improvements work best together to narrow that gap?",
        expected: "1) Eğitim verisine çeşitli arka plan gürültülü ses örnekleri eklemek (veri artırma), 2) Sınıflandırmadan önce uygun bant-geçişli gürültü filtresi uygulamak.|1) Augment training data with varied background-noise samples, 2) Apply a well-tuned band-pass noise filter before classification.",
        alternatives: ["Hem gürültülü örneklerle eğitmek hem gürültü filtresi kullanmak.|Combine noisy training examples with noise filtering.", "Gürültü bastırma ön işlemesi + çeşitlendirilmiş test/eğitim kayıtları.|Denoising preprocessing + diverse noisy training/test clips."],
        incomplete: "Sadece sesi daha yüksek hoparlörden çalmak.|Just turn the speaker volume up.",
        prompt: "Yalnızca sessiz kayıtla eğitip hiç gürültü öğretmezsek yeni bir gürültüde model nasıl davranır?|If we only train on clean audio without noise, how will it behave in noise?",
        pedagogy: "Veri artırma (data augmentation) + sinyal ön işleme bütünlüğünü öğretir.|Introduces data augmentation + preprocessing synergy."
      },
      {
        id: "L7-Q10", cat: "transfer", bloom: "Uygulama|Apply",
        step: "2. Ders · 5 dk Tartışma|Session 2 · 5 min Debrief",
        q: "Bir tanıdığının sesine çok benzeyen bir arama gelip 'Acil başım dertte, hemen şifre veya para gönder' diyor. En güvenli tepki nedir?|Someone sounding just like a relative calls urgently asking for a password or money. What is the safest response?",
        expected: "Hiçbir şifre veya para göndermeden telefonu kapatıp, o kişiyi kendi bildiğin/kayıtlı numarasından veya başka bir aile üyesi üzerinden geri arayıp doğrulamak.|Hang up without sharing money or passwords, then verify by calling the person back on their known number or checking with another family member.",
        alternatives: ["Aramayı kapatıp kayıtlı numaradan kendim ararım ve aile parolamızı sorarım.|Hang up, call their saved number, and ask a family verification question.", "Aciliyet baskısına kapılmadan ikinci bir kanaldan doğrularım.|Resist urgency pressure and verify via a second channel."],
        incomplete: "Sesi benzediği için hemen yardımcı olurum.|Help immediately since the voice sounds just like them.",
        prompt: "Bugün birkaç saniyelik sosyal medya videosundan bir insanın sesi klonlanabiliyorsa ses tanıma tek başına kimlik kanıtı mıdır?|If a few seconds of video can clone a voice today, is voice tone alone proof of identity?",
        pedagogy: "Günlük hayatta hayat kurtarıcı ses klonlama güvenliği alışkanlığı kazandırır.|Builds critical real-world protection against voice-cloning scams."
      },
      {
        id: "L7-Q11", cat: "transfer", bloom: "Değerlendirme|Evaluate",
        step: "1. Ders · 5 dk Ara Değerlendirme|Session 1 · 5 min Mid-Check",
        q: "Bir arkadaşın 'Markov bestecim mutlu hissettiği için neşeli bir şarkı yazdı' diyor. Bu yorumdaki kavram yanılgısını nasıl düzeltirsin?|A friend says, 'My Markov composer felt happy, so it wrote a cheerful tune.' How do you correct that misconception?",
        expected: "Markov bestecisi duygu hissetmez; yalnızca 'neşeli' majör nota dizisinde bir notadan diğerine geçiş olasılıkları yüksek olduğu için kulağa neşeli gelen kalıplar üretir.|The Markov composer feels no emotions; it merely samples high-probability note transitions from a major-scale table that humans perceive as cheerful.",
        alternatives: ["Duygusu yoktur, sadece istatistiksel nota olasılıklarını takip eder.|No feelings—just statistical note transition probabilities.", "Neşeli hissetmek dinleyen insanın algısıdır, model sadece olasılık hesaplar.|Cheerfulness is human perception; the model just rolls weighted probabilities."],
        incomplete: "Evet, yapay zekâ sanat yaparken hisseder.|Yes, AI feels emotions when making music.",
        prompt: "Geçiş tablosundaki sayıları elle değiştirsek bestecinin 'duygusu' mu değişir, yoksa matematik kuralı mı?|If we edit numbers in the transition table, did emotions change or the math rule?",
        pedagogy: "Üretken sanatta antropomorfizmi bilimsel dille düzeltir.|Corrects anthropomorphism in generative music."
      },
      {
        id: "L7-Q12", cat: "transfer", bloom: "Yaratma|Create",
        step: "2. Ders · 5 dk Çıkış Bileti|Session 2 · 5 min Exit Ticket",
        q: "Bir doğa koruma projesinde ormanda nadir bir kuşun tiz ötüşünü rüzgâr (pes uğultu) ve dere gürültüsü içinden ayırmak istiyorsun. Hangi iki adımı birlikte tasarlarsın?|In a wildlife project, you want to isolate a high-pitched rare bird call from low wind rumble and stream noise. Which two steps work best together?",
        expected: "1) Pes rüzgâr uğultusunu kesen ama kuşun tiz frekans bandını koruyan bant-geçişli filtre uygulamak, 2) Sınıflandırıcıyı farklı rüzgâr/dere gürültülü yeni orman kayıtlarıyla test edip eğitmek.|1) Apply a band-pass filter removing low wind rumble while keeping the bird's high-frequency band, 2) Train and test on unseen forest recordings containing wind and stream noise.",
        alternatives: ["Düşük frekansları filtrele + farklı orman gürültüleriyle görmediği test setinde doğrula.|Filter low frequencies + validate on unseen noisy forest recordings.", "Kuşun frekans aralığını spektrogramda belirleyip bant filtresi ve gürültülü eğitim verisi kullan.|Identify the bird's frequency band on a spectrogram, apply a band-pass filter, and include noisy training clips."],
        incomplete: "Tüm yüksek frekansları keserim.|Cut off all high frequencies.",
        prompt: "Rüzgâr uğultusu spektrogramın solunda (pes), kuş ötüşü sağında (tiz) ise hangi tarafı kesmelisin?|If wind rumble sits on the left (low) and bird chirp on the right (high), which side should you filter out?",
        pedagogy: "Spektrogram + filtre + görmediği test bilgisini gerçek çevre projesine taşır.|Transfers spectrogram + filtering + unseen testing to wildlife conservation."
      }
    ],
    misconceptions: [
      {
        id: "L7-M1",
        belief: "Ses modelini eğitimde kullandığımız temiz kaydın aynısıyla test etmek gerçek başarısını gösterir.|Testing a voice model on the exact clean training clip shows real-world accuracy.",
        cause: "Aynı sesin farklı ortamlarda değiştiğini göz ardı etme.|Ignoring how acoustics vary across recordings and environments.",
        truth: "Gerçek başarı ancak modelin hiç görmediği yeni söyleyiş varyasyonları ve gerçekçi arka plan gürültüsü altında ölçülür.|True accuracy requires unseen utterance variations and realistic background noise.",
        probe: "Eğitim kaydında %100 alıp 6 yeni gürültülü kayıtta %67 alan modelin gerçek sınıf başarısı hangisidir?|Which reflects classroom reality: 100% on the training clip or 67% on 6 unseen noisy clips?",
        fix: "Ses Dalgası Komut sekmesi ve Aşama 4'te 6 görmediği test kaydını temiz ve %60 parazitle kıyaslayın.|Compare the 6 unseen clips at 0% vs. 60% noise in Voice Cmd and Phase 4."
      },
      {
        id: "L7-M2",
        belief: "Bir ses kaydındaki yüksek güven puanı (%90) tüm test setinin %90 doğru olduğunu gösterir.|90% confidence on one audio clip means 90% accuracy across the test set.",
        cause: "Tekil güven puanı ile toplu test doğruluğunu eş tutma.|Conflating single-item confidence with batch accuracy.",
        truth: "Güven puanı yalnız o bir kaydın şablona benzerliğidir; toplu test doğruluğu tüm yeni test kayıtlarında kaçının doğru bilindiğidir.|Confidence is similarity on one clip; batch accuracy counts correct predictions across all held-out clips.",
        probe: "Aşama 4'te farklı test örneğine geçince güven değişirken 6'lı test doğruluğu neden aynı kalıyor?|Why does confidence change as you switch samples 1..6 while 6-clip accuracy stays fixed?",
        fix: "Aşama 4 'Parazitin ardındaki komut' ekranındaki iki ayrı istatistik kartını karşılaştırın.|Compare the two separate stat cards in Phase 4."
      },
      {
        id: "L7-M3",
        belief: "Gürültü filtresini ne kadar daraltırsak ses o kadar kusursuz anlaşılır.|The narrower we make a noise filter, the cleaner and clearer speech gets.",
        cause: "'Daha çok filtre = daha az gürültü = daha iyi' varsayımı.|Assuming tighter filtering always helps.",
        truth: "Aşırı dar filtre gürültüyle birlikte insan sesinin veya komutun temel frekanslarını da siler.|An overly tight filter removes vital speech frequencies alongside noise.",
        probe: "Alt kesimi bant 6'ya çektiğinde pes 'Başla' komutu duyulabilir kalır mı?|If you raise the low-cut to band 6, is the low-pitched 'Start' command still recognisable?",
        fix: "Gürültü Sil sekmesinde alt ve üst kesimi aşırı daraltıp ses ve sinyal kaybını gözlemleyin.|Over-narrow low/high cuts in the Denoise tab and observe signal loss."
      },
      {
        id: "L7-M4",
        belief: "AI besteci şarkı yazarken mutluluk veya hüzün gibi duygular hisseder.|The AI composer feels happiness or sadness while writing music.",
        cause: "Müzik stillerinin duygu isimleriyle (Neşeli/Gizemli) etiketlenmesi.|Emotionally named style presets.",
        truth: "Markov bestecisi yalnızca seçilen stilde bir notadan diğerine geçiş olasılıklarını hesaplar; duygusu yoktur.|The Markov composer only computes note-to-note transition probabilities; it has no feelings.",
        probe: "Besteci gerçekten mutlu mu, yoksa yalnızca majör gam notalarına yüksek olasılık mı verilmiş?|Is it genuinely happy, or were major-scale notes given higher transition weights?",
        fix: "AI Besteci sekmesinde geçiş olasılığı matrisini ve stili inceleyin.|Inspect the transition probabilities in the AI Composer tab."
      },
      {
        id: "L7-M5",
        belief: "Telefonda tanıdık birinin sesini birebir duymak arayanın kesin o kişi olduğunu kanıtlar.|Hearing a familiar voice on the phone proves the caller is definitely that person.",
        cause: "Ses klonlama teknolojisinin ulaştığı gerçekçiliği bilmeme.|Underestimating modern voice-cloning realism.",
        truth: "Yapay zekâ ses klonlaması kısa ses örneklerinden çok gerçekçi taklit üretebilir; acil para/şifre istekleri mutlaka ikinci kanaldan doğrulanmalıdır.|AI voice cloning can mimic voices from short clips; urgent money/password requests must always be verified via a second channel.",
        probe: "Tanıdık sesle gelen acil şifre isteğinde ilk ne yapmalısın?|What is the safest first step on an urgent password call from a familiar voice?",
        fix: "Ses Klonu sekmesindeki 3 kaydı analiz edip sınıf içi 'ikinci kanal doğrulama' kuralı yazın.|Analyse the 3 clips in Voice Clone and draft a classroom verification rule."
      }
    ]
  };

  // ---------------------------------------------------------------------------
  // LAB 8 — HAYALDEN GÖRSELE (Prompt to Visual 3D / Diffusion · Week 8)
  // ---------------------------------------------------------------------------
  T[8] = {
    labIdx: 8,
    slug: "diff",
    week: 8,
    lesson: {
      title: "Hayalden Görsele: Difüzyon, Adım Sayısı, Tohum (Seed) ve CFG Dengesi|Prompt to Visual 3D: Diffusion, Steps, Seed & CFG Balance",
      grade: "5–8",
      totalMin: 80,
      objectives: [
        "Difüzyon modellerinin saf rastgele gürültüden adım adım gürültü temizleyerek nasıl yeni görsel oluşturduğunu açıklamak.|Explain how diffusion models iteratively denoise random noise to generate new images.",
        "Tohum (seed), adım sayısı ve CFG (prompta bağlılık) parametrelerinin çıktıya ve tekrar üretilebilirliğe etkisini deneyle ölçmek.|Measure experimentally how seed, step count, and CFG scale affect output and reproducibility.",
        "Sınıf 3B nokta bulutu simülasyonu ile gerçek piksel difüzyon modelleri arasındaki farkı ve üretken sanat etiğini değerlendirmek.|Distinguish the classroom 3D point-cloud analogy from real pixel diffusion models and evaluate generative-art ethics."
      ],
      outcomes: [
        { id: "L8-O1", text: "Difüzyon sürecinin hazır bir fotoğrafı silgiyle açmak değil, gürültüden adım adım yeni biçim üretmek olduğunu açıklar.|Explains that diffusion creates new visuals iteratively from noise rather than uncovering a hidden photo." },
        { id: "L8-O2", text: "Aynı tohum (seed) ve aynı ayarların tekrar üretilebilir sonuç verdiğini, kontrollü deneyde tek değişken değiştirildiğini kanıtlar.|Demonstrates reproducibility with identical seed/settings and single-variable control." },
        { id: "L8-O3", text: "CFG değerinin çok düşük veya aşırı yüksek olmasının kaliteyi düşürdüğünü, dengeli aralığın (6–10) en iyi sonucu verdiğini yorumlar.|Interprets why both too-low and excessive CFG hurt quality while a balanced range (6–10) works best." },
        { id: "L8-O4", text: "Latent uzayda kavram karıştırmayı yorumlar ve yapay zekâ destekli görsellerde şeffaf etiketleme/etik ilkelerini uygular.|Interprets latent-space blending and applies transparent AI-art attribution ethics." }
      ],
      prerequisites: [
        "Rastgelelik, tekrar edilebilirlik ve kontrol değişkeni kavramı.|Randomness, reproducibility, and controlled variables.",
        "Temel 3B koordinat ve yüzde puan okuma.|Basic 3D geometry and score reading."
      ],
      materials: [
        "Kodera AI Lab açık cihazlar (3B Hayalden Görsele difüzyon sahnesi).|Student devices running Kodera AI Lab (3D Prompt to Visual stage).",
        "A4 Hayalden Görsele çalışma kâğıdı.|Printed A4 Prompt to Visual worksheet."
      ],
      concepts: [
        "Difüzyon (Gürültü temizleme)|Diffusion (Denoising)",
        "Tohum (Seed)|Random seed",
        "Adım sayısı (Denoising steps)|Denoising steps",
        "CFG (Prompta bağlılık)|CFG (Classifier-Free Guidance)",
        "Latent uzay (Kavram uzayı)|Latent space",
        "Üretken AI etiği & şeffaflık|Generative AI ethics & disclosure"
      ],
      methods: [
        "3B difüzyon heykel simülasyonu|3D diffusion sculpture simulation",
        "Tek değişkenli A/B parametre deneyi|Single-variable A/B parameter experiment",
        "Üretken sanat etiği tartışması|Generative-art ethics discussion"
      ],
      session1: [
        {
          min: 5,
          phase: "Dikkat Çekme & Günlük Hayat Problemi|Hook & Daily-Life Problem",
          teacher: "Bir öğrencinin okul bilim şenliği afişi için yapay zekâdan 'uzay roketi' üretmek istediğini, ama ilk denemenin bulanık ve alakasız çıktığını anlatır.|Introduces a student generating a 'space rocket' poster whose first attempt came out blurry and off-topic.",
          student: "Hangi ayarların (adım sayısı, prompt netliği, prompta bağlılık) sonucu değiştirebileceğini tahmin eder.|Predicts which levers (steps, prompt clarity, CFG) could improve the result."
        },
        {
          min: 5,
          phase: "Ön Bilgileri Etkinleştirme|Activating Prior Knowledge",
          teacher: "3 ön bilgi sorusu yöneltir; özellikle 'Model internetten hazır bir roket resmi mi kopyalıyor?' sorusuyla kavram yanılgısını yoklar.|Asks 3 prior-knowledge prompts, probing whether students think the model copy-pastes an existing rocket picture.",
          student: "Üretken modellerin var olan resmi kopyalamaktan farkı hakkında ilk fikirlerini söyler.|Shares initial ideas on generating vs. copying images."
        },
        {
          min: 10,
          phase: "Kavram Öğretimi|Concept Instruction",
          teacher: "3B Hayalden Görsele sahnesinde 60 kürenin kaotik gürültüden 20 adımda şekle oturuşunu gösterir; bunun öğretici bir 3B difüzyon simülasyonu olduğunu, gerçek modellerin milyonlarca pikselde çalıştığını açıklar.|Demonstrates 60 orbs denoising into a 3D sculpture over 20 steps, explicitly framing it as an educational 3D diffusion simulation vs. real pixel models.",
          student: "Gürültü adımını ileri-geri oynatarak her adımda belirsizliğin nasıl azaldığını izler.|Scrubs denoising steps to watch chaos settle into form."
        },
        {
          min: 15,
          phase: "Rehberli Simülasyon (Latent Karışım, CFG, Seed)|Guided Simulation (Latent Mix, CFG, Seed)",
          teacher: "Öğrencilerin Kavram Karıştır (%50 Roket–Kedi vb.), Söz Dinleme (CFG=4, 8, 12) ve Tohum Kapısı (#42 → farklı tohum → tekrar #42) sekmelerini denemesini yönetir.|Guides exploration of Latent Mix (50% Rocket–Cat), CFG Scale (4, 8, 12), and Seed Gate (#42 → change → back to #42).",
          student: "CFG=4 (81), CFG=8 (94) ve CFG=12 (77) kalite puanlarını kaydeder; aynı seed'e dönünce birebir aynı sonucun çıktığını doğrular.|Logs CFG scores (4→81, 8→94, 12→77) and confirms returning to the same seed reproduces the exact output."
        },
        {
          min: 5,
          phase: "Ara Değerlendirme|Mid-Lesson Check",
          teacher: "'CFG'yi en sona (18–20) çekmek neden kaliteyi artırmak yerine düşürdü?' sorusunu tartışır.|Checks: 'Why did pushing CFG all the way up to 18–20 lower quality instead of raising it?'",
          student: "Aşırı CFG'nin renkleri ve şekli yapay/abartılı biçimde bozduğunu açıklar.|Explains extreme CFG over-saturates and distorts form."
        }
      ],
      session2: [
        {
          min: 5,
          phase: "Tekrar & Bağlantı Kurma|Review & Reconnect",
          teacher: "Adım sayısı, Seed ve CFG'nin üç ayrı rolünü tahtada özetler.|Summarises the three distinct roles of steps, seed, and CFG.",
          student: "Tek değişken kuralının (seed'i sabit tutup yalnız CFG veya adım değiştirmek) neden önemli olduğunu söyler.|Explains why fixing seed while varying one control enables fair testing."
        },
        {
          min: 10,
          phase: "Aşama 3 · Deney Rotası|Phase 3 · Inquiry Trail",
          teacher: "Hayalden Görsele Deney Rotası'nı (başlangıç sapması 64 px; 1, 2, 4 adımda yarıya inme benzetimi) açtırır.|Opens the Diffusion Inquiry Trail (64 px offset halving over 1, 2, 4 steps).",
          student: "Sapmanın 32 → 16 → 4 px'e indiğini hesaplar ve gerçek üreticide adım etkisini ölçmek için istem ile tohumun sabit tutulması gerektiğini savunur.|Computes remaining offset (32 → 16 → 4 px) and justifies keeping prompt and seed fixed."
        },
        {
          min: 15,
          phase: "Aşama 4 · Uygulama (Aynı Roket, Farklı Sonuç)|Phase 4 · Hands-on (One Rocket, Different Results)",
          teacher: "Aşama 4 'Aynı roket, farklı sonuç' uygulamasında A sabitken (Seed 101, 20 adım, CFG 8) B'de sırayla yalnız Seed (101/207/313), yalnız Adım (3/10/20) ve yalnız CFG (3/8/16) denemelerini yürütür.|Runs Phase 4 'One rocket, different results': fixing A (Seed 101, 20 steps, CFG 8) while varying Seed, Steps, or CFG one at a time in B.",
          student: "Seed 101'e dönünce tüm noktaların A ile birebir örtüştüğünü doğrular; 3/10/20 adımda puanın yükseldiğini ve CFG=8'in 3 ve 16'yı geçtiğini kaydeder.|Verifies Seed 101 matches A identically, steps 3→10→20 climb monotonically, and CFG=8 beats both 3 and 16."
        },
        {
          min: 5,
          phase: "Sonuçları Tartışma (Üretken Sanat Etiği)|Results Debrief (Generative Art Ethics)",
          teacher: "'Yapay zekâ ile ürettiğin bir görseli okul sergisine veya ödevine koyarken ne yapmalısın?' sorusunu tartışır.|Debriefs: 'When submitting an AI-generated visual for a school exhibit, what is the ethical practice?'",
          student: "Yapay zekâ aracıyla üretildiğini açıkça belirtme (şeffaflık) ve başka sanatçıların eserlerini izinsiz taklit etmeme kurallarını dile getirir.|Articulates transparent disclosure and respecting original artists."
        },
        {
          min: 5,
          phase: "Çıkış Bileti & Kısa Test|Exit Ticket & Quick Check",
          teacher: "Çıkış bileti ve Kısa Test'i başlatır.|Administers exit ticket and Quick Check.",
          student: "'Bulanık ve konudan uzak' ilk çıktıyı düzeltmek için kontrol edeceği 2 ayarı yazar ve Kısa Test'i tamamlar.|Names the 2 settings to inspect for a blurry, off-prompt image and completes Quick Check."
        }
      ],
      assessment: "Biçimlendirici: Aşama 3 yarılanma hesabı + Aşama 4 kontrollü A/B seed/adım/CFG deneyi (≥90 puan). Özetleyici: Kısa Test (12 soru) ve Hayalden Görsele rubriği.|Formative: Phase 3 halving math + Phase 4 controlled A/B trials (≥90). Summative: 12-question Quick Check and Diffusion rubric.",
      differentiation: {
        support: "Aşama 4'te 'Değişen tek ayar' düğmelerinin her biri için A ve B puanını yazacak 3 satırlı şablon verin.|Provide a 3-row A vs. B score template for Seed, Steps, and CFG.",
        core: "Her üç değişkeni (Seed, Adım, CFG) ayrı ayrı sınayıp kalite puanı formülünü (`CFG puanı / (1 + ortalama sapma)`) yorumlatın.|Test all three controls and explain the transparent quality formula.",
        extension: "Aynı tohumda farklı adım sayıları için kalite–süre (hesaplama maliyeti) ödünleşimini grafikleştirttirin.|Plot the quality vs. step-count (compute time) trade-off for a fixed seed."
      },
      closure: "Ana fikir: Difüzyon modelleri hazır resmi silgiyle açmaz; rastgele gürültüden adım adım yeni biçim üretir. Seed tekrar üretilebilirliği, adım sayısı netliği, dengeli CFG ise prompt uyumunu kontrol eder.|Key takeaway: Diffusion doesn't uncover a hidden photo—it builds form step-by-step from noise, governed by seed, steps, and balanced CFG."
    },
    prep: {
      tech: [
        "3B WebGL destekli tarayıcı (60 küreli 3B difüzyon heykel sahnesi için); harici görsel API'si veya internet gerekmez.|WebGL-capable browser for the 60-orb 3D diffusion sculpture; runs 100% offline with zero external image APIs."
      ],
      tools: [
        "Öğrenci cihazları, projektör, A4 Hayalden Görsele çalışma kâğıdı.|Student devices, projector, printed A4 Prompt to Visual worksheet."
      ],
      checklist: [
        "3B Hayalden Görsele (Gürültüden şekle, Latent karışım, CFG, Tohum) sekmeleri test edildi.|Tested all 3D Prompt to Visual tabs.",
        "Aşama 4 'Aynı roket, farklı sonuç' uygulamasında Seed 101 eşleşmesi ve CFG=8 ≥ 90 puan doğrulandı.|Verified Phase 4 Seed 101 replay and CFG=8 ≥ 90 score.",
        "A4 çalışma kâğıdı ve ayrı cevap anahtarı hazırlandı.|Prepared A4 worksheet and separate answer key."
      ],
      simulations: [
        "3B Hayalden Görsele (Difüzyon, Latent Uzay, CFG, Tohum Kapısı, Stil Düellosu)|3D Prompt to Visual (Denoise, Latent Space, CFG, Seed Gate, Style Duel)",
        "Aşama 3 Deney Rotası (64 px sapmanın adımlarla yarılanması)|Phase 3 Inquiry Trail (64 px offset halving across steps)",
        "Aşama 4 Uygulaması: Aynı Roket, Farklı Sonuç (Seed / Steps / CFG A-B)|Phase 4 Practice: One Rocket, Different Results (Seed / Steps / CFG A-B)"
      ],
      seating: "İkili masa düzeni; 3B heykeli döndürüp A/B çıktılarını birlikte incelemeye uygun.|Paired desks suited for inspecting A/B outputs together.",
      grouping: {
        individual: "Her öğrenci kendi A/B deneylerini yapıp aynı seed'e geri dönerek tekrarlanabilirliği kanıtlar.|Each learner runs A/B trials and proves seed reproducibility.",
        group: "Bir öğrenci A ayarını sabitler, diğeri B'de tek parametreyi değiştirip skor farkını kaydeder.|One student guards control A while the partner varies a single parameter in B."
      },
      troubleshooting: [
        { issue: "Öğrenci 'Gerçek difüzyon da 60 küreyle mi çalışıyor?' diye soruyor.|Student asks if real image generators also use 60 3D orbs.", fix: "60 kürenin gürültü temizleme fikrini görünür kılan bir sınıf benzetimi olduğunu; gerçek modellerin milyonlarca piksel/gizli özellik üzerinde çalıştığını vurgulayın.|Clarify the 60 orbs are a visual classroom model; real diffusion models operate on huge pixel/latent grids." }
      ],
      offline: "Bilgisayarsız 'Kareli Kâğıtta Gürültü Temizleme': Öğrencilere 5×5 kareli kâğıda rastgele 12 nokta çizdirin (gürültü). Öğretmen 'Roket' hedefini tarif etsin ve her 'adım'da öğrencilerin 3 noktayı hedef şekle yaklaştırmasını istesin. 1. adımda hâlâ karışık, 4. adımda belirgin bir roket çıktığını; ama her öğrencinin farklı başlangıç noktası (farklı seed!) yüzünden biraz farklı bir roket ürettiğini gösterin!|Unplugged 'Grid Denoising': Students scatter 12 random dots on a 5×5 grid (their unique 'seed'), then shift 3 dots per step toward a 'Rocket' prompt—producing recognisable yet distinct rockets after 4 steps!"
    },
    questions: [
      {
        id: "L8-Q1", cat: "prior", bloom: "Hatırlama|Remember",
        step: "1. Ders · 10 dk Kavram Öğretimi|Session 1 · 10 min Concept Instruction",
        q: "Difüzyon tabanlı bir görsel üretici model yeni bir resmi sıfırdan nasıl oluşturur?|How does a diffusion-based image generator create a new picture from scratch?",
        expected: "Saf rastgele gürültüyle başlar ve metin istemine (prompt) uyacak biçimde adım adım gürültüyü azaltarak yeni bir görsel ortaya çıkarır.|It starts from pure random noise and removes noise step-by-step guided by the text prompt to form a new image.",
        alternatives: ["Rastgele gürültüyü kademeli olarak temizleyerek biçimlendirir.|It iteratively denoises random noise into an image.", "Gürültüden net şekle adım adım dönüşüm yapar.|Step-by-step refinement from noise to visual."],
        incomplete: "İnternetten hazır resmi bulup kesip yapıştırır.|It copies and pastes an existing image from the internet.",
        prompt: "3B sahnede adım sayısını 0'dan 20'ye çekerken başlangıçta ekranda ne vardı?|When you slid steps from 0 to 20, what was on stage at step 0?",
        pedagogy: "Difüzyonun üretici (generative) doğasını kopyalamadan ayırır.|Separates generative denoising from copy-pasting."
      },
      {
        id: "L8-Q2", cat: "prior", bloom: "Anlama|Understand",
        step: "1. Ders · 10 dk Kavram Öğretimi|Session 1 · 10 min Concept Instruction",
        q: "Üretken görsel modellerde 'tohum (seed)' sayısı ne işe yarar?|What is the role of the 'seed' number in generative visual models?",
        expected: "Başlangıçtaki rastgele gürültü desenini belirler; aynı seed ve aynı ayarlar kullanıldığında birebir aynı sonuç tekrar üretilebilir.|It sets the initial random noise pattern so the exact same output can be reproduced whenever the same seed and settings are used.",
        alternatives: ["Başlangıç rastgeleliğini sabitler ve tekrar üretilebilirlik sağlar.|Fixes starting randomness and ensures reproducibility.", "Farklı seed'ler aynı istemden farklı varyasyonlar üretir.|Different seeds yield different variations of the same prompt."],
        incomplete: "Resmin boyutunu büyütür.|It enlarges the image size.",
        prompt: "Bilimsel deneyde sadece CFG'nin etkisini ölçmek istersen seed sayısını değiştirmeli misin, sabit mi tutmalısın?|To test only CFG's effect scientifically, should you change the seed or keep it fixed?",
        pedagogy: "Tohum (seed) kavramını bilimsel kontrol değişkenine bağlar.|Connects random seed to controlled experimental design."
      },
      {
        id: "L8-Q3", cat: "prior", bloom: "Anlama|Understand",
        step: "1. Ders · 5 dk Ön Bilgi|Session 1 · 5 min Prior Knowledge",
        q: "Bu laboratuvardaki 60 küreli 3B heykel simülasyonu ile gerçek piksel difüzyon modelleri arasında hangi ortak ilke ve hangi fark vardır?|What shared principle—and what key difference—exist between this lab's 60-orb 3D sculpture and real pixel diffusion models?",
        expected: "Ortak ilke: İkisi de rastgele gürültüden adım adım temizleme, seed ve CFG dengesiyle çalışır. Fark: Gerçek modeller hazır nokta bulutu yerine milyonlarca piksel/gizli katman öğrenen dev sinir ağları kullanır.|Shared principle: iterative denoising, seed, and CFG trade-offs. Difference: real models use massive neural networks over millions of pixels/latents rather than 60 pre-sculpted orbs.",
        alternatives: ["Kavram aynı (gürültü temizleme + CFG + seed), ölçek ve mimari gerçeğinde çok daha karmaşıktır.|Same core idea (denoising + CFG + seed), vastly larger neural architecture in reality.", "Sınıf simülasyonu süreci gözle görülür kılmak için 60 küreyle basitleştirilmiştir.|The classroom stage simplifies the process into 60 orbs so students can see it clearly."],
        incomplete: "Gerçek modeller de 60 tane renkli top kullanır.|Real models also use 60 coloured balls.",
        prompt: "Gerçek bir difüzyon modeli daha önce hiç çizilmemiş 'astronot kedi' sahnesini hazır nokta bulutundan mı çeker?|Does a real diffusion model pull an 'astronaut cat' from a pre-made orb list?",
        pedagogy: "Sınıf simülasyonunun sınırını dürüstçe çerçeveler.|Maintains scientific honesty about classroom analogies."
      },
      {
        id: "L8-Q4", cat: "explore", bloom: "Uygulama|Apply",
        step: "1. Ders · 15 dk Rehberli Simülasyon|Session 1 · 15 min Guided Simulation",
        q: "CFG (Prompta Bağlılık) deneyinde CFG=4, CFG=8 ve CFG=12 ayarlarını denediğinde kalite puanı hangi değerde en yüksek çıktı ve diğer ikisinde ne oldu?|In the CFG experiment (CFG = 4, 8, 12), which value scored highest in quality, and what happened at the other two?",
        expected: "CFG=8'de en yüksek kalite (94) elde edildi; CFG=4'te şekil istemden uzak ve dağınık kaldı (81), CFG=12 ve üzerinde ise aşırı zorlama nedeniyle doğallık bozuldu (77 ve daha düşük).|CFG=8 scored highest (94); CFG=4 stayed loose and off-prompt (81), while CFG=12+ distorted natural form/colour (77 or lower).",
        alternatives: ["Orta/dengeli aralık (6–10) kazandı; çok düşük de çok yüksek de puanı düşürdü.|The balanced range (6–10) won; both extremes lowered quality.", "CFG=8 hem isteme uydu hem doğal kaldı.|CFG=8 balanced prompt fit with natural quality."],
        incomplete: "CFG arttıkça puan hep yükseldi.|Higher CFG always raised the score.",
        prompt: "Aşama 4'te CFG=3, CFG=8 ve CFG=16 için B puanlarını karşılaştırır mısın?|Compare B scores in Phase 4 for CFG=3, CFG=8, and CFG=16.",
        pedagogy: "Parametrelerde 'en yüksek değer en iyi değildir' (ters U eğrisi) fikrini öğretir.|Teaches inverted-U sweet spots in hyperparameter tuning."
      },
      {
        id: "L8-Q5", cat: "explore", bloom: "Uygulama|Apply",
        step: "2. Ders · 15 dk Aşama 4 Uygulama|Session 2 · 15 min Phase 4 Practice",
        q: "Aşama 4 'Aynı roket, farklı sonuç' uygulamasında Seed'i 101 → 207 → 313 yapıp tekrar 101'e döndüğünde A ve B roketleri arasında ne gördün?|In Phase 4 'One rocket, different results', what happened when you changed Seed 101 → 207 → 313 and then returned to 101?",
        expected: "207 ve 313'te farklı nokta dizilimleri oluştu ama tekrar 101'e dönünce tüm noktaların konumu, boyutu ve rengi A ile %100 aynı oldu.|207 and 313 produced distinct dot variations, yet returning to 101 matched A's positions, sizes, and colours 100%.",
        alternatives: ["Aynı tohum aynı ayarlarla birebir aynı çıktıyı verdi.|Same seed + same settings yielded identical output.", "Farklı tohumlar eşit puanda farklı varyasyonlar üretti.|Different seeds produced distinct variations with similar scores."],
        incomplete: "101'e dönünce bambaşka bir şekil çıktı.|Returning to 101 gave a completely different shape.",
        prompt: "Ekrandaki 'Tüm noktalar aynı yerde ve aynı renkte' uyarısı hangi seed'de belirdi?|Which seed triggered the 'All point positions and colours match' confirmation?",
        pedagogy: "Sözde rastgelelik (deterministik seed) kavramını deneyle doğrular.|Proves deterministic pseudo-randomness experimentally."
      },
      {
        id: "L8-Q6", cat: "explore", bloom: "Uygulama|Apply",
        step: "1. Ders · 15 dk Rehberli Simülasyon|Session 1 · 15 min Guided Simulation",
        q: "Latent uzayda Roket ile Kedi arasında %50 karışım yaptığında ne gözlemledin ve bu bize kavram uzayı hakkında ne söyler?|What did you observe when blending 50% Rocket + 50% Cat in Latent Space, and what does that tell us about concept spaces?",
        expected: "İki şeklin koordinat ve renk özellikleri yumuşak biçimde birbirine dönüştü; latent uzayda kavramlar keskin kutular değil, aralarında geçiş yapılabilen sürekli bir harita gibidir.|Coordinates and colours blended smoothly between both forms; latent space acts like a continuous map where concepts smoothly interpolate.",
        alternatives: ["İki kavramın ortasında melez bir 3B biçim oluştu.|A hybrid 3D shape formed halfway between both concepts.", "Kavramlar sayısal uzayda konumlar olarak temsil edilir.|Concepts live as continuous points in numeric space."],
        incomplete: "Roketin üstüne kedi yapıştırıldı.|A cat was simply pasted onto a rocket.",
        prompt: "Karışım kaydırıcısını %0 → %25 → %50 → %75 → %100 çekerken noktalar aniden mi sıçrıyor, yumuşakça mı kayıyor?|As you slide mix 0% → 100%, do dots snap abruptly or glide continuously?",
        pedagogy: "Latent uzay (gizli kavram haritası) kavramını 3B geometride somutlaştırır.|Makes latent-space interpolation concrete in 3D."
      },
      {
        id: "L8-Q7", cat: "analyze", bloom: "Analiz|Analyze",
        step: "2. Ders · 10 dk Deney Rotası|Session 2 · 10 min Inquiry Trail",
        q: "Deney Rotası'nda başlangıç sapması 64 piksel iken her adımda kalan sapma yarıya iniyor (1 adım: 32, 2 adım: 16, 4 adım: 4). 5. adımda kalan sapma kaç olur?|In the Inquiry Trail, an initial 64 px offset halves each step (1→32, 2→16, 4→4). How much offset remains after step 5?",
        expected: "4 pikselin yarısı olan 2 piksel kalır; her adımda sapma hızla küçülür ama ilk adımlardaki kazanım sonraki adımlardan daha büyüktür.|Half of 4 pixels = 2 pixels; early steps remove far more error than later steps.",
        alternatives: ["64 / 2⁵ = 2 piksel kalır.|64 / 2⁵ = 2 pixels remain.", "4'ün yarısı 2 px olur.|Half of 4 is 2 px."],
        incomplete: "0 piksel olur.|0 pixels.",
        prompt: "4 sayısını 2'ye böldüğünde kaç kalır? 1. adımda 32 px azalırken 5. adımda kaç px azaldı?|What is 4 divided by 2? Compare the 32 px drop at step 1 vs. 2 px at step 5.",
        pedagogy: "Adım sayısı artışında azalan getiri (diminishing returns) matematiğini öğretir.|Shows diminishing returns in denoising steps."
      },
      {
        id: "L8-Q8", cat: "analyze", bloom: "Analiz|Analyze",
        step: "2. Ders · 15 dk Aşama 4 Uygulama|Session 2 · 15 min Phase 4 Practice",
        q: "Aşama 4'te kalite puanı `CFG puanı / (1 + ortalama sapma)` formülüyle hesaplanıyor. Adım sayısı 3'ten 20'ye çıktığında sapma küçüldüğü için puana ne oldu?|In Phase 4, score equals `CFG quality / (1 + mean error)`. What happened to score as steps increased from 3 to 20?",
        expected: "Paydadaki `(1 + sapma)` değeri 1'e yaklaştığı için toplam puan belirgin biçimde yükseldi ve 90 sınırını aştı.|As error shrank toward 0, the denominator `(1 + error)` approached 1, boosting total score past 90.",
        alternatives: ["Sapma düştükçe puan arttı (3 adım < 10 adım < 20 adım).|As error fell, score climbed (3 < 10 < 20 steps).", "Temizleme adımları arttıkça şekil hedefe yaklaştı ve puan büyüdü.|More denoising steps reduced error and raised score."],
        incomplete: "Adım sayısı puanı değiştirmedi.|Step count did not affect score.",
        prompt: "Bir sayıyı 2'ye bölersen mi daha büyük sonuç çıkar, 1.05'e bölersen mi?|Dividing 94 by 2 vs. 1.05—which yields a higher score?",
        pedagogy: "Şeffaf puanlama formülünü oran-orantı becerisiyle birleştirir.|Connects transparent scoring math to middle-school ratios."
      },
      {
        id: "L8-Q9", cat: "analyze", bloom: "Değerlendirme|Evaluate",
        step: "1. Ders · 15 dk Rehberli Simülasyon|Session 1 · 15 min Guided Simulation",
        q: "Bir arkadaşın 'Difüzyon modeli bulutun arkasında zaten gizli duran hazır bir fotoğrafı silgiyle temizleyip ortaya çıkarıyor' diyor. Bu düşüncedeki hata nedir?|A friend says, 'Diffusion wipes noise off a real photo already hidden behind the cloud.' What is wrong with that mental model?",
        expected: "Gürültünün arkasında gizli bir fotoğraf yoktur; model her adımda öğrenilmiş örüntülere ve isteme göre pikselleri/noktaları yeniden şekillendirerek yeni bir görsel üretir.|No pre-existing photo hides behind the noise; the model synthesises a new visual step-by-step from learned patterns and the prompt.",
        alternatives: ["Önceden saklı bir resim yok, her seed ve promptta yeni görüntü oluşur.|No hidden stored picture exists; each seed and prompt generates anew.", "Aynı başlangıç gürültüsüne farklı prompt verince bambaşka nesneler oluşur.|Giving the same noise a different prompt yields a totally different object."],
        incomplete: "Doğru söylüyor, bulutun arkasında fotoğraf var.|They are right; a photo is hidden behind noise.",
        prompt: "Aynı gürültü bulutuna (Seed #42) önce 'Roket', sonra 'Kedi' dersen ikisi de çıkabiliyorsa arkasında tek bir gizli fotoğraf olabilir mi?|If Seed #42 can denoise into either a Rocket OR a Cat depending on the prompt, could one hidden photo be underneath?",
        pedagogy: "Difüzyonun en kritik bilimsel kavram yanılgısını netleştirir.|Directly corrects the core diffusion misconception."
      },
      {
        id: "L8-Q10", cat: "transfer", bloom: "Uygulama|Apply",
        step: "2. Ders · 15 dk Aşama 4 Uygulama|Session 2 · 15 min Phase 4 Practice",
        q: "Bir okul afişi için ürettiğin görselin genel kompozisyonunu beğendin ama yalnızca prompta bağlılık (CFG) ayarını ince ayar yapmak istiyorsun. Nasıl bir deney yaparsın?|You like a school poster's composition and want to fine-tune only CFG. How should you run a controlled test?",
        expected: "Tohum (seed), istem (prompt) ve adım sayısını sabit tutar; yalnızca CFG değerini örneğin 6, 8 ve 10 olarak deneyip üç çıktıyı karşılaştırırım.|Keep seed, prompt, and step count fixed; vary only CFG (e.g. 6, 8, 10) and compare the three outputs.",
        alternatives: ["Seed'i kilitleyip sadece CFG'yi değiştiririm.|Lock the seed and change only CFG.", "Tek değişken kuralıyla diğer ayarları sabit bırakırım.|Apply single-variable control by fixing all other settings."],
        incomplete: "Her denemede hem seed'i hem promptu hem CFG'yi değiştiririm.|Change seed, prompt, and CFG every time.",
        prompt: "Hem seed'i hem CFG'yi aynı anda değiştirirsen farkın hangisinden kaynaklandığını bilebilir misin?|If you change both seed and CFG at once, can you tell which caused the change?",
        pedagogy: "Kontrollü deney ilkesini yaratıcı üretken araçlara uygular.|Applies controlled-experiment habits to creative AI tools."
      },
      {
        id: "L8-Q11", cat: "transfer", bloom: "Değerlendirme|Evaluate",
        step: "2. Ders · 5 dk Tartışma|Session 2 · 5 min Debrief",
        q: "Yapay zekâ görsel aracıyla ürettiğin bir çalışmayı okul sergisine veya dijital dergiye koyarken hangi etik kurallara uymalısın?|What ethical rules should you follow when displaying an AI-assisted image in a school exhibition or magazine?",
        expected: "Görselin yapay zekâ desteğiyle üretildiğini açıkça belirtmeli, kendi çiziminmiş gibi sunmamalı ve yaşayan sanatçıların eserlerini izinsiz kopyalamaktan/kişisel fotoğrafları izinsiz kullanmaktan kaçınmalıyım.|Disclose clearly that AI assisted in creating it, never claim it as purely hand-drawn, and avoid copying artists' work or using people's photos without consent.",
        alternatives: ["Şeffaf etiket ('AI ile üretildi') koymalı ve telif/gizlilik kurallarına saygı duymalıyım.|Add transparent AI attribution and respect copyright and privacy.", "Başka kişilerin yüzünü izinsiz kullanmamalıyım.|Never use real people's likenesses without permission."],
        incomplete: "Kendi elimle çizdim diye yazsam daha çok beğenilir.|Say I drew it by hand so it gets more praise.",
        prompt: "Bir fotoğraf yarışmasında AI ile üretilmiş görseli gerçek fotoğraf diye sunmak neden adil değildir?|Why is submitting an AI visual as a real camera photo unfair in a contest?",
        pedagogy: "Üretken AI şeffaflık ve yaratıcı etik bilinci geliştirir.|Develops generative-AI transparency and creative ethics."
      },
      {
        id: "L8-Q12", cat: "transfer", bloom: "Yaratma|Create",
        step: "2. Ders · 5 dk Çıkış Bileti|Session 2 · 5 min Exit Ticket",
        q: "Okul dergisi kapağı için 'uzay serası' görseli üretiyorsun; ilk deneme hem çok bulanık hem de konudan uzak çıktı. İlk kontrol edeceğin iki ayar hangisi olur ve nasıl değiştirirsin?|Your first 'space greenhouse' cover came out both blurry and off-prompt. Which two settings should you check first and how?",
        expected: "1) Adım sayısını artırırım (bulanıklığı ve kalan gürültüyü azaltmak için), 2) CFG değerini dengeli aralığa (ör. 7–9) getirir ve istemi daha net yazarım.|1) Increase denoising steps to remove blur/noise, 2) Move CFG into a balanced range (e.g., 7–9) and refine the prompt.",
        alternatives: ["Adım sayısını yükseltip CFG'yi dengeli (7–9) seviyeye çekerim.|Raise steps and set balanced CFG (7–9).", "Az adım bulanıklık yapar, düşük CFG konudan koparır; ikisini dengelerim.|Too few steps cause blur; too-low CFG ignores the prompt—adjust both."],
        incomplete: "Sadece bilgisayarın ekran parlaklığını açarım.|Just turn up screen brightness.",
        prompt: "Bulanıklık hangi parametreyle (adım mı, seed mi), konudan uzaklık hangi parametreyle (CFG mi) doğrudan ilgilidir?|Which parameter controls blur (steps vs. seed) and which controls prompt adherence (CFG)?",
        pedagogy: "Hata teşhisi (debugging) becerisini difüzyon parametrelerine uygular.|Applies parameter debugging to generative imaging."
      }
    ],
    misconceptions: [
      {
        id: "L8-M1",
        belief: "Difüzyon modeli gürültünün arkasında saklı duran gerçek bir fotoğrafı silgiyle temizler.|Diffusion wipes noise off a real hidden photograph stored underneath.",
        cause: "Gürültünün netleşmesini buğulu camı silmeye benzetme.|Comparing denoising to wiping fog off glass.",
        truth: "Arkasında önceden kayıtlı bir fotoğraf yoktur; model her adımda isteme göre gürültüden yeni biçimler üretir.|No hidden photo exists; the model synthesises new pixels/structure guided by the prompt.",
        probe: "Aynı başlangıç gürültüsüne 'Roket' deyince roket, 'Kedi' deyince kedi çıkıyorsa arkasında tek bir gizli resim olabilir mi?|If the same starting noise yields a Rocket OR a Cat depending on the prompt, can a single photo be hidden behind it?",
        fix: "Hayalden Görsele'de aynı Seed #42 ile hem Roket hem Kedi üreterek karşılaştırın.|Generate both Rocket and Cat from Seed #42 in Prompt to Visual."
      },
      {
        id: "L8-M2",
        belief: "CFG (Prompta bağlılık) değeri ne kadar yüksek olursa görsel o kadar kaliteli olur.|Higher CFG always produces a higher-quality image.",
        cause: "'Sözümü daha çok dinlesin = daha iyi' varsayımı.|Assuming stricter prompt following is always better.",
        truth: "Aşırı yüksek CFG (15–20) renkleri yakar ve biçimi yapaylaştırıp bozar; orta/dengeli aralık (6–10) en iyi kaliteyi verir.|Excessive CFG (15–20) distorts colours and form; a balanced range (6–10) scores best.",
        probe: "CFG=16 yaptığında kalite puanı CFG=8'den yüksek mi çıktı, düşük mü?|Did CFG=16 score higher or lower than CFG=8?",
        fix: "Aşama 4 'Aynı roket, farklı sonuç' uygulamasında CFG=3, 8, 16 değerlerini yan yana deneyin.|Compare CFG=3, 8, and 16 in Phase 4."
      },
      {
        id: "L8-M3",
        belief: "Üretken AI internetten bulduğu mevcut bir fotoğrafı olduğu gibi kopyalar.|Generative AI just searches and copies an existing photo verbatim.",
        cause: "Arama motoru görsel aramasıyla üretken difüzyonu karıştırma.|Conflating image search with generative diffusion.",
        truth: "Model eğitimde gördüğü görsel kavram örüntülerinden istatistiksel olarak yeni kombinasyonlar (ör. latent karışımlar) üretir.|The model synthesises new combinations from learned visual patterns rather than copy-pasting one file.",
        probe: "Latent karışımda %50 Roket + %50 Kedi daha önce internetten kopyalanmış tek bir fotoğraf mıdır?|Is a 50% Rocket + 50% Cat latent blend copied from an existing photo?",
        fix: "Kavram Karıştır sekmesinde farklı oranlarla yeni melez 3B şekiller oluşturun.|Create novel blends across ratios in the Latent Mix tab."
      },
      {
        id: "L8-M4",
        belief: "Rastgele tohum (seed) kullanılıyorsa aynı sonucu bir daha asla elde edemeyiz.|Because a random seed is used, an output can never be reproduced.",
        cause: "Bilgisayardaki sözde rastgelelik (deterministic PRNG) ile gerçek tesadüfü karıştırma.|Confusing deterministic pseudo-randomness with unrepeatable chance.",
        truth: "Bilgisayarlar seed sayısını deterministik bir formülle işler; aynı seed ve aynı parametreler her zaman aynı sonucu verir.|Computers run deterministic generators from the seed; identical seed + settings always reproduce the exact result.",
        probe: "Seed 101 → 207 → 101 yaptığında sonuç değişti mi, birebir aynı mı geldi?|When switching Seed 101 → 207 → 101, did the output change or match identically?",
        fix: "Aşama 4'te Seed 101'e geri dönerek A ve B'nin %100 eşleşmesini doğrulayın.|Return to Seed 101 in Phase 4 and confirm 100% match."
      },
      {
        id: "L8-M5",
        belief: "AI ile üretilen görsellerde telif, gizlilik veya etiketleme sorumluluğu yoktur.|AI-generated images carry no disclosure, privacy, or ethics responsibility.",
        cause: "'Bilgisayar yaptı, kural gerekmez' düşüncesi.|Thinking machine output sits outside ethical norms.",
        truth: "Yapay zekâ destekli görsellerde şeffaf etiketleme, başkalarının yüz/eser haklarına saygı ve yanıltıcı kullanmama temel dijital vatandaşlık ilkeleridir.|Transparent disclosure, respecting likeness/copyright, and avoiding deception are essential digital citizenship rules.",
        probe: "AI ile oluşturduğun bir fotoğrafı gerçek okul haberi gibi paylaşmak neden sakıncalıdır?|Why is sharing an AI-generated image as a real school news photo harmful?",
        fix: "2. ders sonundaki üretken sanat etiği tartışmasını Lab 10 (Gerçek mi, Yapay mı?) ile köprüleyin.|Bridge the Session 2 ethics debrief directly to Lab 10 (Real or AI?)."
      }
    ]
  };
})(typeof window !== "undefined" ? window : globalThis);
/*
 * Kodera AI Lab — Phase 5A Teacher Curriculum Pack 4 (Labs 9, 10, 11)
 *   [9]  Gerçek mi, Yapay mı? (Real or AI? Detective) — Week 10
 *   [10] Adil Yapay Zekâ Mahkemesi (Fair AI Courtroom) — Week 11
 *   [11] Akıllı Sistem Mucidi (Smart System Inventor / Swarm & Capstone) — Week 12
 */
(function (root) {
  const T = (root.__KODERA_P5_TEACHER__ = root.__KODERA_P5_TEACHER__ || {});

  // ---------------------------------------------------------------------------
  // LAB 9 — GERÇEK Mİ, YAPAY MI? (Real or AI? Detective · Week 10)
  // ---------------------------------------------------------------------------
  T[9] = {
    labIdx: 9,
    slug: "detective",
    week: 10,
    lesson: {
      title: "Gerçek mi, Yapay mı?: Deepfake, Fizik Kanıtı, C2PA ve Kaynak İzleme|Real or AI?: Deepfakes, Physical Evidence, C2PA & Source Tracing",
      grade: "5–8",
      totalMin: 80,
      objectives: [
        "3B gölge ve ayna fiziği tutarsızlıklarını incelerken 'Kanıt yetersiz' kararının ne zaman bilimsel olarak doğru olduğunu kavramak.|Inspect 3D shadow/mirror physics while recognising when 'Insufficient evidence' is the right verdict.",
        "C2PA içerik kayıtlarının kapsamını ve eksik meta verinin tek başına sahtecilik kanıtı olmadığını açıklamak.|Explain C2PA Content Credentials and why missing metadata alone does not prove forgery.",
        "Gerçek bir fotoğrafın yanlış bağlamda (eski tarih/yanlış başlık) dezenformasyon oluşturabileceğini kaynak izlemeyle kanıtlamak.|Prove via source tracing how an authentic photo in a false context still spreads misinformation."
      ],
      outcomes: [
        { id: "L9-O1", text: "Gölge ve ayna incelemelerinde çelişki, tutarlılık ve 'kanıt yetersiz' durumlarını kanıta dayalı ayırır.|Distinguishes inconsistency, consistency, and 'insufficient evidence' in shadow and mirror cases." },
        { id: "L9-O2", text: "C2PA dijital imzasının neyi doğruladığını ve kaydın yokluğunun neden tek başına 'sahte' demek olmadığını açıklar.|Explains what C2PA verifies and why absent metadata alone never proves a fake." },
        { id: "L9-O3", text: "Senkronize bot ağı davranışları ile doğal insan hesap akışını veriye bakarak ayırt eder.|Distinguishes coordinated bot-network activity from natural human posting patterns." },
        { id: "L9-O4", text: "Gerçek görsel + yanlış başlık tuzaklarını birincil ve bağımsız kaynakları kontrol ederek çözer.|Resolves authentic-photo + false-caption traps by checking primary and independent sources." }
      ],
      prerequisites: [
        "Işık kaynağına göre gölge yönü (fen bilgisi).|Basic shadow direction relative to a light source.",
        "Üretken görsel kavramı (Hafta 8) ve kaynak doğrulama (Hafta 7).|Generative visuals (Week 8) and source checking (Week 7)."
      ],
      materials: [
        "Kodera AI Lab açık cihazlar (3B Dedektif İnceleme Masası).|Student devices running Kodera AI Lab (3D Forensic Inspection Table).",
        "A4 Gerçek mi, Yapay mı? çalışma kâğıdı.|Printed A4 Real or AI? worksheet."
      ],
      concepts: [
        "Deepfake / Sentetik medya|Deepfake / Synthetic media",
        "Fiziksel tutarlılık (Gölge & Ayna)|Physical consistency (Shadow & Mirror)",
        "Kanıt yetersiz|Insufficient evidence",
        "C2PA İçerik Kaydı|C2PA Content Credentials",
        "Bağlam dışı gerçek görsel|Out-of-context real image",
        "Bot ağı (Koordineli paylaşım)|Bot network (Coordinated sharing)"
      ],
      methods: [
        "3B adli inceleme vakaları|3D forensic case investigations",
        "Yanal okuma ve kaynak izleme atölyesi|Lateral reading & source-tracing workshop",
        "Kanıta dayalı karar tartışması|Evidence-based verdict debate"
      ],
      session1: [
        {
          min: 5,
          phase: "Dikkat Çekme & Günlük Hayat Problemi|Hook & Daily-Life Problem",
          teacher: "Sınıf sohbet grubunda 'Yarın kar tatili!' yazılı çok gerçekçi bir ekran görüntüsü veya 'Dünkü fırtına' başlıklı çarpıcı bir fotoğraf paylaşıldığını anlatır: 'Hemen paylaşır mısın, önce ne kontrol edersin?'|Presents a viral 'School closed tomorrow!' screenshot or 'Yesterday's storm' photo in a class chat: 'Share immediately, or check first—and how?'",
          student: "İlk tepkisini ve hangi kanıtları arayacağını sınıfla paylaşır.|Shares initial reaction and lists clues they would check first."
        },
        {
          min: 5,
          phase: "Ön Bilgileri Etkinleştirme|Activating Prior Knowledge",
          teacher: "3 ön bilgi sorusu yöneltir; 'Görsel çok gerçekçiyse kesin gerçek midir?' ve 'Hafif bulanıksa kesin AI mıdır?' ikilemini açar.|Poses 3 prior-knowledge questions, challenging both 'realistic = real' and 'blurry = AI'.",
          student: "Eski kamera bulanıklığı, lens yansıması ve yapay üretim farkı üzerine fikir yürütür.|Considers camera blur/glare vs. AI generation."
        },
        {
          min: 10,
          phase: "Kavram Öğretimi|Concept Instruction",
          teacher: "3B Dedektif Masası'ndaki 4 aracı tanıtır: Gölge Avı (altın büyüteç tarayıcı), Ayna Testi, C2PA/Filigran Tarayıcı ve Bot Ağı Radarı; 'Kanıt yetersiz' seçeneğinin bilimsel dürüstlük olduğunu vurgular.|Introduces the 4 forensic tools on the 3D Table and stresses that 'Insufficient evidence' is a scientifically strong verdict when cues are missing.",
          student: "Güneş soldayken tutarlı gölgenin sağa düşmesi gerektiğini 3B sahneyi döndürerek doğrular.|Orbits the 3D park scene to confirm shadows fall opposite the top-left sun."
        },
        {
          min: 15,
          phase: "Rehberli Simülasyon (Gölge, Ayna, C2PA, Bot)|Guided Simulation (Shadow, Mirror, C2PA, Bot)",
          teacher: "Öğrencilerin Gölge Avı'nda Vaka A (çelişkili gölge) ve Vaka B (bulutlu hava → Kanıt yetersiz), Ayna Testi'nde Vaka A/B ve Filigran sekmesinde 3 kartı (özellikle C2PA eksik ama gerçek fotoğraf + eski tarihli başlık) incelemesini yönetir.|Guides inspection of Shadow Cases A & B (overcast → Insufficient), Mirror Cases A & B, and C2PA Cards 1–3 (including missing metadata + recycled caption).",
          student: "3B büyüteç tarayıcısını açar, her vakada gerekçeli karar verir ve C2PA yokluğunun tek başına sahtecilik olmadığını not eder.|Activates the 3D scanner, enters reasoned verdicts, and logs why missing C2PA does not equal fake."
        },
        {
          min: 5,
          phase: "Ara Değerlendirme|Mid-Lesson Check",
          teacher: "'Bulutlu havada net gölge görünmüyorsa neden kesin gerçek ya da kesin AI dememeliyiz?' sorusunu yoklar.|Checks: 'On an overcast day without sharp shadows, why must we avoid guessing either real or AI?'",
          student: "Işık dağınık olduğu için gölge testinin bilgi vermediğini, başka kanıt (kaynak/C2PA) gerektiğini söyler.|Explains diffuse light renders shadow tests inconclusive, requiring other evidence."
        }
      ],
      session2: [
        {
          min: 5,
          phase: "Tekrar & Bağlantı Kurma|Review & Reconnect",
          teacher: "Görsel ipuçlarının sınırını özetler: yapay zekâ yarın gölgeleri kusursuz çizse bile kaynak doğrulama her zaman geçerlidir.|Recaps limits of visual cues: even when AI renders flawless shadows, source verification remains essential.",
          student: "Görsel ipucu + C2PA + kaynak/bağlam üçlüsünü tekrarlar.|Recalls the triad: visual cues + C2PA + source/context."
        },
        {
          min: 10,
          phase: "Aşama 3 · Deney Rotası|Phase 3 · Inquiry Trail",
          teacher: "Dedektif Deney Rotası'nı (haberde gün, yer, etkinlik iddiaları; kontrol edilen 1, 2, 3 belge) açtırır.|Opens the Detective Inquiry Trail (date, place, event claims vs. 1, 2, 3 checked documents).",
          student: "Kontrol edilen belge 1 → 2 → 3 oldukça desteksiz iddia sayısının 2 → 1 → 0'a düştüğünü hesaplar ve geçen yılın fotoğrafının bugünü kanıtlamadığını savunur.|Computes unsupported claims dropping 2 → 1 → 0 and argues last year's photo cannot prove today's race."
        },
        {
          min: 15,
          phase: "Aşama 4 · Uygulama (Haberi İzine Kadar Takip Et)|Phase 4 · Hands-on (Trace a Story to Its Source)",
          teacher: "Aşama 4 'Haberi izine kadar takip et' uygulamasında öğrencilerin 3 vaka dosyasında hem birincil hem bağımsız kaynağı açmadan hüküm vermemesini ve belgelerin desteklediği sonuca ulaşmasını yönetir.|Runs Phase 4 'Trace a story to its source': opening both primary and independent sources across all 3 cases before deciding.",
          student: "3 vaka dosyasını tek tek açıp (doğrulanan, yanlış bağlam, kanıt yetersiz) yalnızca belgelerin desteklediği kararı verir.|Traces all 3 case files (verified, misattributed context, insufficient evidence) strictly from opened records."
        },
        {
          min: 5,
          phase: "Sonuçları Tartışma|Results Debrief",
          teacher: "'Gerçek bir kamera fotoğrafı nasıl yalan haberin parçası olabilir?' ve 'Bot ağı ile insan hesabı nasıl ayrılır?' sorularını tartışır.|Debriefs how authentic photos fuel false claims and how bot swarms differ from human accounts.",
          student: "Eski tarih/yanlış başlık tuzağını ve 7/24 saniyelik senkronize paylaşım izlerini örnek verir.|Cites recycled-date captions and 24/7 synchronised posting spikes."
        },
        {
          min: 5,
          phase: "Çıkış Bileti & Kısa Test|Exit Ticket & Quick Check",
          teacher: "Çıkış bileti ve Kısa Test'i uygular.|Administers exit ticket and Quick Check.",
          student: "Okul gazetesine gelen meta verisiz fotoğraf için 3 adımlık editör kontrol listesi yazar ve Kısa Test'i çözer.|Writes a 3-step editor checklist for a metadata-free submission and completes Quick Check."
        }
      ],
      assessment: "Biçimlendirici: Aşama 3 iddia–belge eşleşmesi + Aşama 4 3 vaka kaynak izleme. Özetleyici: Kısa Test (12 soru) ve Dedektif rubriği.|Formative: Phase 3 claim–source matching + Phase 4 3-case source tracing. Summative: 12-question Quick Check and Detective rubric.",
      differentiation: {
        support: "Aşama 4'te 'Kaynak 1 (Birincil) + Kaynak 2 (Bağımsız)' iki kutucuğu açılmadan karar tuşuna basılmaması kuralını görsel kontrol listesiyle verin.|Use a 2-checkbox checklist ensuring both Primary and Independent sources are opened before choosing a verdict.",
        core: "Gölge, Ayna, C2PA, Bot ve Aşama 4'ün 3 vakasının tamamını gerekçesiyle kaydettirin.|Log reasoned verdicts across Shadow, Mirror, C2PA, Bot, and all 3 Phase 4 cases.",
        extension: "Öğrencilere kendi uydurma ama gerçekçi bir 'eski fotoğraf + yeni başlık' vaka kartı ve 2 doğrulama kaynağı yazdırın.|Have students author a classroom 'recycled real photo + new caption' case card with 2 verification records."
      },
      closure: "Ana fikir: Gerçeklik dedektifliği yalnızca göze güvenmek değildir; fizik ipuçlarını, C2PA kayıtlarını, kaynak geçmişini ve bağlamı birlikte tartmak ve kanıt eksikse 'Kanıt yetersiz' diyebilmektir.|Key takeaway: Truth detection goes beyond eyeballing—weigh physics, C2PA, source history, and context, and say 'Insufficient evidence' when records fall short."
    },
    prep: {
      tech: [
        "3B WebGL destekli tarayıcı (3B Park, Ayna Odası, C2PA Kemeri ve Bot Ağı sahneleri için); tamamen çevrimdışı çalışır.|WebGL-capable browser for all 4 3D forensic stages; runs 100% offline."
      ],
      tools: [
        "Öğrenci cihazları, projektör, A4 Gerçek mi, Yapay mı? çalışma kâğıdı.|Student devices, projector, printed A4 Real or AI? worksheet."
      ],
      checklist: [
        "3B Dedektif Masası'nda 4 sahne türü (Gölge, Ayna, C2PA, Bot) ve Vaka B 'Kanıt yetersiz' test edildi.|Tested all 4 3D stages and Case B 'Insufficient evidence'.",
        "Aşama 4 'Haberi izine kadar takip et' 3 vaka dosyası doğrulandı.|Verified all 3 Phase 4 source-tracing cases.",
        "A4 çalışma kâğıdı ve ayrı cevap anahtarı hazırlandı.|Prepared A4 worksheet and separate answer key."
      ],
      simulations: [
        "3B Dedektif İnceleme Masası (Gölge, Ayna, C2PA Filigran, Bot Radarı, Büyük Sınav)|3D Forensic Table (Shadow, Mirror, C2PA, Bot Radar, Case Exam)",
        "Aşama 3 Deney Rotası (Gün, yer, etkinlik iddia doğrulaması)|Phase 3 Inquiry Trail (Date, place, event claim check)",
        "Aşama 4 Uygulaması: Haberi İzine Kadar Takip Et (3 vaka × 2 kaynak)|Phase 4 Practice: Trace a Story to Its Source (3 cases × 2 sources)"
      ],
      seating: "Eşli dedektif masaları; kanıtları tartışıp ortak hüküm vermeye uygun.|Paired detective desks ideal for debating evidence.",
      grouping: {
        individual: "Her öğrenci Büyük Sınav vakalarını ve Aşama 4 kaynak izlemeyi bağımsız tamamlar.|Each student completes Case Exam and Phase 4 independently.",
        group: "İki öğrenci 'Görsel Adli Uzman' ve 'Kaynak Muhabiri' rolünü üstlenerek her vaka için ortak rapor yazar.|Pairs split 'Visual Forensics' and 'Source Reporter' roles to write a joint case note."
      },
      troubleshooting: [
        { issue: "Öğrenci C2PA kaydı olmayan kartı otomatik 'Kesin AI' işaretliyor.|Student automatically marks a photo without C2PA as 'Definitely AI'.", fix: "Sosyal medya sitelerinin ve ekran görüntülerinin gerçek fotoğrafların meta verisini sıkça sildiğini hatırlatın; Kart 3'teki bağlam kontrolüne yönlendirin.|Remind them social platforms routinely strip metadata from real photos; direct them to check Card 3's context." }
      ],
      offline: "Bilgisayarsız 'Editör Masası 3 Zarf Oyunu': Öğretmen tahtaya çarpıcı bir okul haberi yazar ('Okul bahçesinde dün dev kar fırtınası!'). 3 kapalı zarf vardır: Zarf 1 (Fotoğraf gerçek ama 2022 tarihli), Zarf 2 (Dünkü meteoroloji: 18°C güneşli), Zarf 3 (Gönderen hesap dün açılmış ve saatte 90 paylaşım yapıyor). Öğrenciler zarf açmadan karar vermemeyi ve her zarfın hangi iddiayı çürüttüğünü deneyimler.|Unplugged 'Newsroom 3-Envelope Game': Post a dramatic school headline, then reveal 3 sealed evidence envelopes (authentic 2022 photo, yesterday's sunny weather log, newly made high-speed account) to practice source-based verdicts."
    },
    questions: [
      {
        id: "L9-Q1", cat: "prior", bloom: "Hatırlama|Remember",
        step: "1. Ders · 10 dk Kavram Öğretimi|Session 1 · 10 min Concept Instruction",
        q: "Yapay zekâ ile bir kişinin yüzünü, sesini veya hareketini gerçeğe çok benzer taklit eden sentetik medyaya ne ad verilir?|What do we call synthetic media that uses AI to closely imitate a person's face, voice, or movements?",
        expected: "Deepfake (derin sahte / sentetik medya).|Deepfake (synthetic media).",
        alternatives: ["Deepfake veya yapay sentetik içerik.|Deepfake or AI-generated synthetic media.", "Sentetik yüz/ses taklidi.|Synthetic face/voice imitation."],
        incomplete: "Filtre balonu.|Filter bubble.",
        prompt: "İngilizcedeki 'deep learning (derin öğrenme)' ve 'fake (sahte)' sözcüklerinin birleşiminden hangi terim doğmuştur?|Which term blends 'deep learning' and 'fake'?",
        pedagogy: "Temel kavramı doğru telaffuz ve kapsamıyla yerleştirir.|Establishes core vocabulary accurately."
      },
      {
        id: "L9-Q2", cat: "prior", bloom: "Anlama|Understand",
        step: "1. Ders · 5 dk Ön Bilgi|Session 1 · 5 min Prior Knowledge",
        q: "Bir fotoğrafın kenarında hafif bir bulanıklık veya odak kaybı varsa 'Bu kesin yapay zekâdır' diyebilir miyiz? Neden?|If a photo has slight edge blur or soft focus, can we say 'This is definitely AI'? Why?",
        expected: "Hayır; hareket eden kamera, düşük ışık, kirli lens veya dosya sıkıştırması gerçek fotoğraflarda da bulanıklık oluşturur. Görsel kusur tek başına AI kanıtı değildir.|No; camera motion, dim light, smudged lenses, or compression also blur real photos. Visual flaws alone never prove AI.",
        alternatives: ["Diyemeyiz, gerçek kameralar da bulanık çekebilir.|No, real cameras blur too.", "Tek bir küçük kusurla karar verilmez, kaynak ve ışık birlikte incelenmelidir.|One flaw isn't proof; check lighting and sources together."],
        incomplete: "Evet, gerçek fotoğraflar hep net olur.|Yes, real photos are always sharp.",
        prompt: "Koşarken telefonla çektiğin bir arkadaş fotoğrafında eller bulanık çıkabilir mi?|Can a photo you snap while running show blurry hands?",
        pedagogy: "'Hata varsa kesin AI' yanılgısını baştan kırar.|Dismantles the 'any visual flaw = AI' myth."
      },
      {
        id: "L9-Q3", cat: "prior", bloom: "Anlama|Understand",
        step: "1. Ders · 10 dk Kavram Öğretimi|Session 1 · 10 min Concept Instruction",
        q: "C2PA içerik kaydı (Content Credentials) bir görsel hakkında neyi görmemize yardımcı olur?|What does a C2PA Content Credential record help us verify about an image?",
        expected: "Görselin hangi kamera veya araçla oluşturulduğunu ve sonrasında hangi düzenlemelerden geçtiğini kriptografik imza zinciriyle doğrular (kaydı mevcut ve bozulmamışsa).|It shows a cryptographic provenance chain of which camera or tool created the image and what edits were applied—when present and intact.",
        alternatives: ["İçeriğin kökenini ve düzenleme geçmişini kaydeden dijital künyedir.|A digital provenance badge logging origin and edit history.", "Görselin kameradan mı yoksa AI aracından mı çıktığına dair imzalı kayıt sunar.|Signed metadata indicating camera capture vs. AI generation."],
        incomplete: "Fotoğrafın kaç kez beğenildiğini gösterir.|How many likes the photo got.",
        prompt: "Bir eserin müze sertifikası gibi, fotoğrafın 'nerede çekildi ve neyle düzenlendi' kaydı ne işe yarar?|Like a museum provenance certificate, what does a photo's creation/edit log help verify?",
        pedagogy: "C2PA'nın gerçek teknik kapsamını yaşa uygun biçimde tanıtır.|Introduces C2PA provenance accurately for ages 10–14."
      },
      {
        id: "L9-Q4", cat: "explore", bloom: "Uygulama|Apply",
        step: "1. Ders · 15 dk Rehberli Simülasyon|Session 1 · 15 min Guided Simulation",
        q: "Gölge Avı Vaka A'da güneş sol üstte, ağacın gölgesi sağa uzanırken Koda robotunun gölgesi sola (güneşe doğru) uzandı. 3B büyüteç tarayıcısı neyi ortaya çıkardı?|In Shadow Hunt Case A, the sun is top-left and the tree shadow falls right while Koda's shadow falls left toward the sun. What did the 3D scanner reveal?",
        expected: "Aynı tek ışık kaynağı altında iki nesnenin gölgesi zıt yönlere düşemez; bu fiziksel tutarsızlık görselin düzenlenmiş veya sentetik olabileceğine dair güçlü bir ipucu verdi.|Under one sun, two objects cannot cast shadows in opposite directions—a strong physical inconsistency suggesting synthesis or editing.",
        alternatives: ["Robotun gölgesi fizik kurallarıyla çelişti.|The robot's shadow violated shadow physics.", "Güneş ışınları ağacın gölgesiyle uyumlu ama robotun gölgesiyle çelişkili çıktı.|Sun rays matched the tree shadow but contradicted the robot's."],
        incomplete: "Robotun rengi yanlıştı.|The robot was the wrong colour.",
        prompt: "3B sahneyi üstten görünümle incele: ağaç gölgesi hangi yöne, robot gölgesi hangi yöne bakıyor?|Switch to Top view: which direction do the tree shadow and robot shadow point?",
        pedagogy: "Fiziksel tutarsızlık kanıtını 3B uzayda gözlemletir.|Grounds physical-consistency forensics in 3D space."
      },
      {
        id: "L9-Q5", cat: "explore", bloom: "Uygulama|Apply",
        step: "1. Ders · 15 dk Rehberli Simülasyon|Session 1 · 15 min Guided Simulation",
        q: "Gölge Avı Vaka B'de (bulutlu kapalı hava) ve Ayna Testi Vaka B'de (dar buğulu ayna) doğru karar neden 'Kanıt yetersiz' çıktı?|Why was 'Insufficient evidence' the right verdict in Shadow Case B (overcast) and Mirror Case B (narrow frosted mirror)?",
        expected: "Bulutlu havada net yönlü gölge oluşmaz, dar buğulu aynada ise mavi küre aynanın görüş alanı dışındadır; fizik testi iki tarafı da kanıtlamaya yetmez.|Overcast diffuse light casts no directional shadow, and the narrow frosted mirror crops out the cyan sphere—so visual tests cannot prove either verdict.",
        alternatives: ["Görüntü koşulları karar vermeye yetecek açık ipucu sunmuyor.|Scene conditions do not offer conclusive clues.", "Yetersiz kanıtla tahmin yürütmek yerine ek kaynak aranmalıdır.|Instead of guessing without evidence, seek additional records."],
        incomplete: "Çünkü ikisi de kesin yapay zekâdır.|Because both are definitely AI.",
        prompt: "Elinde kanıt yokken yazı-tura atar gibi 'Kesin gerçek' veya 'Kesin AI' demek bilimsel midir?|Is guessing 'Real' or 'AI' like a coin flip scientific when evidence is missing?",
        pedagogy: "Bilimsel ihtiyat ve 'kanıt yetersiz' okuryazarlığını ölçer.|Assesses scientific caution and recognising insufficient evidence."
      },
      {
        id: "L9-Q6", cat: "explore", bloom: "Uygulama|Apply",
        step: "1. Ders · 15 dk Rehberli Simülasyon|Session 1 · 15 min Guided Simulation",
        q: "Bot Dedektifi sekmesinde şüpheli bot ağı ile normal insan hesabının 3B radar görüntüsünde hangi iki farkı gözlemledin?|In Bot Detective, what two differences stood out on the 3D radar between the suspected bot swarm and the human account?",
        expected: "Bot hesabı onlarca uydu düğüme aynı saniyede senkronize yüksek hızlı kırmızı dalgalar fırlattı (7/24 uyku boşluğu yok); insan hesabı ise daha az bağlantıya aralıklı, düzensiz zamanlarda paylaşım yaptı.|The bot hub fired synchronised high-speed red pulses to many nodes 24/7 with zero rest; the human hub sent irregular, spaced-out posts.",
        alternatives: ["Senkronize hız + uyku molası olmaması vs. doğal aralıklı paylaşım.|Synchronised rapid bursts + 24/7 activity vs. spaced natural posting.", "Bot ağı aynı linki aynı saniyede onlarca hesaptan yaydı.|The bot swarm broadcast the same link simultaneously across accounts."],
        incomplete: "Bot hesabı daha az paylaşım yaptı.|The bot posted less often.",
        prompt: "3B ağdaki sarı/mavi veri toplarının çıkış zamanlamasına bak: birlikte mi patlıyorlar, tek tek mi gidiyorlar?|Watch the pulse orbs in 3D: do they fire in locked sync or individually?",
        pedagogy: "Koordineli yapay yayılım (inauthentic coordinated behaviour) işaretlerini öğretir.|Teaches signals of coordinated bot behaviour."
      },
      {
        id: "L9-Q7", cat: "analyze", bloom: "Analiz|Analyze",
        step: "1. Ders · 15 dk Rehberli Simülasyon|Session 1 · 15 min Guided Simulation",
        q: "C2PA taramasında Kart 3'te hiçbir dijital imza/meta veri bulunamadı. Buna bakarak 'Bu fotoğraf kesinlikle yapay zekâ üretimidir' diyebilir miyiz?|C2PA scanning found no digital signature or metadata on Card 3. Can we conclude 'This photo is definitely AI'?",
        expected: "Hayır; ekran görüntüsü almak, mesajlaşma uygulamasında paylaşmak veya eski kamera kullanmak gerçek fotoğrafların da meta verisini siler. Kaydın yokluğu tek başına sahtecilik kanıtı değildir; bağlam ve kaynak kontrol edilmelidir.|No; screenshots, social platforms, or older cameras strip metadata from real photos too. Missing C2PA alone never proves forgery—check source and context.",
        alternatives: ["C2PA olmaması yalnızca 'kayıt yok' demektir, sahte olduğunu kanıtlamaz.|Missing C2PA only means 'unrecorded', not 'fake'.", "Gerçek bir fotoğrafın meta verisi paylaşımda silinmiş olabilir.|A real photo's metadata may simply have been stripped on upload."],
        incomplete: "Evet, C2PA yoksa kesin sahtedir.|Yes, no C2PA means definitely fake.",
        prompt: "Telefonunla gerçek bir fotoğraf çekip WhatsApp'tan atsan C2PA veya kamera meta verisi silinebilir mi?|If you snap a real photo and forward it over chat, can metadata be stripped?",
        pedagogy: "C2PA eksikliğinin yanlış yorumlanmasını önler.|Prevents misinterpreting missing C2PA as proof of AI."
      },
      {
        id: "L9-Q8", cat: "analyze", bloom: "Analiz|Analyze",
        step: "2. Ders · 10 dk Deney Rotası|Session 2 · 10 min Inquiry Trail",
        q: "Tamamen gerçek bir kamera fotoğrafı nasıl olur da yine de yanlış bilgi (dezenformasyon) yayabilir?|How can a completely authentic camera photograph still spread misinformation?",
        expected: "Başka bir yılda, başka bir şehirde veya farklı bir olayda çekilmiş gerçek fotoğraf yeni ve yanlış bir başlıkla paylaşıldığında insanları yanıltır.|When an authentic photo from a different year, city, or event is shared under a false new caption, it misleads people.",
        alternatives: ["Eski tarihli gerçek fotoğraf 'dün oldu' diye paylaşılabilir.|An old real photo can be framed as 'happened yesterday'.", "Bağlamı (yer/tarih/olay) değiştirilerek sunulabilir.|Its context (time/place/event) can be falsified."],
        incomplete: "Gerçek fotoğraf hiçbir zaman yanlış bilgi vermez.|A real photo can never mislead.",
        prompt: "Aşama 4'te veya Kart 3'te fotoğrafın kendisi gerçek olduğu hâlde başlık neden yanlıştı?|In Phase 4 or Card 3, why was the claim false even though the photo itself was real?",
        pedagogy: "Dezenformasyonun çoğunun 'bağlam dışı gerçek medya' olduğunu kavratır.|Highlights out-of-context authentic media as a top misinformation vector."
      },
      {
        id: "L9-Q9", cat: "analyze", bloom: "Değerlendirme|Evaluate",
        step: "2. Ders · 15 dk Aşama 4 Uygulama|Session 2 · 15 min Phase 4 Practice",
        q: "Yapay zekâ modelleri yakında gölgeleri, elleri ve aynaları kusursuz çizmeye başlarsa bir görsele güvenip güvenmeyeceğimize nasıl karar veririz?|If AI soon renders flawless shadows, hands, and mirrors, how will we decide whether to trust a visual claim?",
        expected: "Yalnızca görsel hatalara bakmak yerine yanal okuma yaparız: ilk paylaşan kaynağı, bağımsız güvenilir haber/kurum kayıtlarını, tarih-yer tutarlılığını ve varsa C2PA geçmişini kontrol ederiz.|Instead of relying on visual glitches, we use lateral reading: trace the original publisher, check independent trusted records, verify date/location, and inspect provenance.",
        alternatives: ["Kaynak izleme, bağımsız doğrulama ve bağlam kontrolüyle karar veririz.|Source tracing, independent corroboration, and context checks.", "Görsel kusur aramaktan çok 'Kim, ne zaman, nereden paylaştı?' sorularını sorarız.|Focus on 'Who posted it, when, and what independent records agree?'"],
        incomplete: "Artık hiçbir şeyi kontrol edemeyiz.|We won't be able to verify anything anymore.",
        prompt: "Aşama 4 'Haberi izine kadar takip et' uygulamasında seni doğru karara götüren şey görsel miydi, iki farklı belge miydi?|In Phase 4, what led you to the right verdict—eyeballing or checking two independent records?",
        pedagogy: "Geleceğe dayanıklı (future-proof) dijital doğrulama alışkanlığı kazandırır.|Builds future-proof lateral reading habits."
      },
      {
        id: "L9-Q10", cat: "transfer", bloom: "Uygulama|Apply",
        step: "1. Ders · 5 dk Dikkat Çekme|Session 1 · 5 min Hook",
        q: "Sınıf sohbet grubunda 'Yarın okullar tatil!' yazan bir ekran görüntüsü paylaşıldı. Paylaşmadan önce yapacağın en doğru ilk adım nedir?|Someone shares a 'School closed tomorrow!' screenshot in the class group. What is the smartest first step before forwarding it?",
        expected: "Ekran görüntüsünü başkalarına iletmeden önce okulun veya valiliğin/MEB'in resmî web sitesini veya doğrulanmış duyuru kanalını kontrol ederim.|Before forwarding it, check the school's or Ministry/governor's official website or verified announcement channel.",
        alternatives: ["Resmî kurum duyurusundan teyit ederim.|Verify against the official institutional announcement.", "Tek bir ekran görüntüsüne güvenmem, öğretmen/okul kanalına bakarım.|Don't trust one screenshot; check official school channels."],
        incomplete: "Hemen bütün arkadaşlarıma iletirim ki haberleri olsun.|Forward it to everyone immediately.",
        prompt: "Bir ekran görüntüsünün metnini tarayıcıda 5 saniyede değiştirmek mümkün müdür?|Can someone edit text in a screenshot in 5 seconds?",
        pedagogy: "Dürtüsel paylaşım yerine 'dur–doğrula' refleksi oluşturur.|Builds the 'pause and verify' reflex."
      },
      {
        id: "L9-Q11", cat: "transfer", bloom: "Değerlendirme|Evaluate",
        step: "2. Ders · 5 dk Tartışma|Session 2 · 5 min Debrief",
        q: "Bir arkadaşın 'Fotoğraf çok gerçekçi, gölgeleri de düzgün; demek ki kesin gerçek' diyor. Bu mantıktaki boşluk nedir?|A friend says, 'It looks super realistic and the shadows match, so it must be real.' What is the flaw in that logic?",
        expected: "Modern üretken modeller gölgeleri ve ayrıntıları gerçekçi çizebilir; ayrıca fotoğraf gerçek bile olsa eski veya başka bir olaya ait olabilir. Görünüş tek başına doğruluk kanıtı değildir.|Modern generators can render realistic shadows, and even a real photo can be recycled from another event. Realism alone never proves a claim.",
        alternatives: ["Gerçekçi görünmek doğruluk garantisi değildir; kaynak ve tarih gerekir.|Realism is not truth; source and date checks are still required.", "Kusursuz çizilmiş bir AI görseli de olabilir, yanlış bağlamlı gerçek foto da.|It could be high-end AI or an out-of-context real photo."],
        incomplete: "Gölgeleri düzgünse kesinlikle gerçektir.|If shadows match, it is definitely real.",
        prompt: "İki farklı ihtimali düşün: (1) Çok iyi bir AI görseli, (2) 3 yıl öncesinin gerçek fotoğrafı. Gölgelere bakmak bu ikisini ayırır mı?|Could shadow physics distinguish a great AI image OR a 3-year-old real photo?",
        pedagogy: "'Gerçekçi = gerçek' yanılgısını eleştirel biçimde çözer.|Dismantles the 'realistic = real' fallacy."
      },
      {
        id: "L9-Q12", cat: "transfer", bloom: "Yaratma|Create",
        step: "2. Ders · 5 dk Çıkış Bileti|Session 2 · 5 min Exit Ticket",
        q: "Okul gazetesinin editörüsün. Sana bilinmeyen tek bir hesaptan meta verisiz ve çok çarpıcı bir fotoğraf geldi. Yayınlamadan önce uygulayacağın 3 adımlık doğrulama protokolü yaz.|As school newspaper editor, you receive a dramatic, metadata-free photo from one unknown account. Write a 3-step verification protocol.",
        expected: "1) Fotoğrafın ilk sahibini ve tarihini bulmak (ters görsel arama / birincil kaynak), 2) Olayı en az bir bağımsız güvenilir kaynaktan teyit etmek, 3) Yeterli kanıt yoksa 'Kanıt yetersiz' notuyla yayınlamayı bekletmek.|1) Trace original author and date (primary source), 2) Corroborate the event via at least one independent reliable record, 3) Hold publication as 'Insufficient evidence' if unverified.",
        alternatives: ["İlk kaynağı bul, bağımsız tanık/kurumla doğrula, doğrulanmazsa yayınlama.|Find primary source, cross-check independently, hold if unverified.", "Bağlamı kontrol et + görsel ipuçlarına bak + ikinci kaynak yoksa reddet.|Check context + inspect cues + require independent confirmation."],
        incomplete: "Çok dikkat çekici olduğu için hemen ilk sayfaya koyarım.|Put it on page 1 right away because it is eye-catching.",
        prompt: "Meta verisi yok diye fotoğrafı hemen 'sahte' ilan etmek mi doğru, yoksa kaynağı araştırıp kanıt aramak mı?|Should you immediately call it 'fake' for lacking metadata, or investigate primary sources?",
        pedagogy: "Sorumlu gazetecilik ve dijital doğrulama protokolünü sentezler.|Synthesises newsroom verification standards."
      }
    ],
    misconceptions: [
      {
        id: "L9-M1",
        belief: "Gerçekçi görünen ve gölgesi düzgün her görsel kesinlikle gerçektir.|Any realistic image with consistent shadows is definitely real.",
        cause: "Eski AI görsellerindeki bariz hatalara alışık olma.|Relying on outdated AI glitches.",
        truth: "Gelişmiş AI modelleri tutarlı ışık ve gölge üretebilir; ayrıca gerçek bir fotoğraf bile yanlış tarih/başlıkla sunulabilir.|Modern AI can produce coherent lighting, and real photos can still be misattributed.",
        probe: "Gölgeleri kusursuz ama kaynağı belirsiz bir habere hemen güvenebilir miyiz?|Can we trust an unsourced viral post just because its shadows look neat?",
        fix: "Aşama 4 'Haberi izine kadar takip et' uygulamasında gerçek fotoğraf + yanlış başlık vakasını çözün.|Solve the real-photo + wrong-context case in Phase 4."
      },
      {
        id: "L9-M2",
        belief: "Fotoğrafta bulanıklık, bozuk kenar veya garip bir detay varsa kesinlikle yapay zekâdır.|Any blur, artefact, or odd detail proves an image is AI-generated.",
        cause: "Her görsel kusuru yapay zekâya bağlama.|Attributing every photographic flaw to AI.",
        truth: "Kamera hareketi, düşük ışık, lens parlaması ve sıkıştırma gerçek fotoğraflarda da kusur yaratır.|Motion blur, low light, lens flare, and compression create flaws in real photos too.",
        probe: "Hareket hâlindeki bir bisikletlinin fotoğrafı bulanıksa bu AI kanıtı mıdır?|Is motion blur on a cyclist proof of AI?",
        fix: "Büyük Sınav vakalarında tek kusur yerine ışık + kaynak + bağlam bütününü değerlendirin.|Weigh full evidence (light + source + context) across Case Exam items."
      },
      {
        id: "L9-M3",
        belief: "C2PA kaydının veya meta verinin bulunmaması fotoğrafın sahte olduğunu kanıtlar.|Missing C2PA or metadata proves a photo is fake.",
        cause: "Kayıt yokluğunu 'kayıt bozulmuş/sahte' ile eş tutma.|Equating absence of metadata with forgery.",
        truth: "Sosyal medya platformları, ekran görüntüleri ve birçok kamera meta veriyi otomatik siler; yokluğu yalnız 'kayıt yok' demektir.|Social platforms, screenshots, and many cameras strip metadata; its absence only means 'no record'.",
        probe: "C2PA olmayan gerçek bir fotoğraf mümkün müdür?|Can a genuine camera photo lack C2PA metadata?",
        fix: "Filigran & C2PA sekmesinde Kart 3 (kayıt yok) incelemesini sınıfta yapın.|Inspect Card 3 (missing C2PA) in the Watermark & C2PA tab."
      },
      {
        id: "L9-M4",
        belief: "Dedektif her vakada mutlaka 'Gerçek' ya da 'Yapay' demek zorundadır.|A detective must always choose either 'Real' or 'AI'.",
        cause: "İkili cevap alışkanlığı ve belirsizlikten kaçınma.|Binary test mindset.",
        truth: "Bulutlu ışık, kısmi yansıma veya eksik kaynak durumunda en bilimsel ve doğru karar 'Kanıt yetersiz' demektir.|When lighting, framing, or sources are inconclusive, 'Insufficient evidence' is the right verdict.",
        probe: "Bulutlu havada gölge görünmüyorsa hangi karar bilimseldir?|When overcast skies erase shadows, which verdict is scientifically sound?",
        fix: "Gölge Vaka B ve Ayna Vaka B'de 'Kanıt yetersiz' kararını ve gerekçesini inceleyin.|Test Shadow Case B and Mirror Case B for 'Insufficient evidence'."
      },
      {
        id: "L9-M5",
        belief: "Bir görselin kendisi gerçekse üstündeki haber başlığı da doğrudur.|If the photo itself is authentic, the headline attached to it must be true.",
        cause: "Görsel doğrulama ile iddia doğrulamayı aynı sanma.|Conflating image authenticity with claim accuracy.",
        truth: "Yıllar öncesine veya başka bir şehre ait gerçek fotoğraflar yeni olaylara yapıştırılarak sıkça yanlış bilgi üretilir.|Authentic photos from past years or other places are frequently recycled with false captions.",
        probe: "2021'deki gerçek bir fırtına fotoğrafı 'Dün okulumuzda çekildi' diye paylaşılırsa haber doğru mudur?|If a real 2021 storm photo is posted as 'Taken yesterday at our school', is the post true?",
        fix: "Aşama 3 Deney Rotası ve Aşama 4 kaynak izleme vakalarını birlikte tamamlayın.|Complete Phase 3 Inquiry Trail and Phase 4 source tracing."
      }
    ]
  };

  // ---------------------------------------------------------------------------
  // LAB 10 — ADİL YAPAY ZEKÂ MAHKEMESİ (Fair AI Courtroom · Week 11)
  // ---------------------------------------------------------------------------
  T[10] = {
    labIdx: 10,
    slug: "fair",
    week: 11,
    lesson: {
      title: "Adil Yapay Zekâ Mahkemesi: Veri Önyargısı, Gizli Proxy, Gizlilik ve İnsan Denetimi|Fair AI Courtroom: Data Bias, Proxy Leaks, Privacy & Human Oversight",
      grade: "5–8",
      totalMin: 80,
      objectives: [
        "Eğitim verisindeki temsil dengesizliğinin gruplar arası kabul oranı farkını (yüzde puan / yp) nasıl doğurduğunu hesaplamak.|Calculate how representation imbalance creates acceptance-rate gaps in percentage points (pp).",
        "Hassas sütun silinse bile 'mahalle' veya 'servis süresi' gibi dolaylı (proxy) değişkenlerin önyargıyı nasıl taşıdığını göstermek.|Demonstrate how indirect proxy features (neighbourhood, commute time) carry bias even after sensitive columns are removed.",
        "Kişisel veri gizliliği, sınırda kararlarda insan denetimi ve itiraz hakkının neden vazgeçilmez olduğunu savunmak.|Justify data minimisation/privacy, human review on borderline cases, and right to appeal."
      ],
      outcomes: [
        { id: "L10-O1", text: "Veri önyargısının temsil eksikliğinden kaynaklandığını ve grup farkının yüzde puan (yp) olarak ölçüldüğünü açıklar.|Explains representation bias and expresses group disparities accurately in percentage points (pp)." },
        { id: "L10-O2", text: "Dolaylı (proxy) değişkenlerin gizli önyargı taşıdığını deneyle tespit edip giderir.|Detects and removes hidden proxy variables carrying indirect bias." },
        { id: "L10-O3", text: "Gereksiz kişisel verileri (TC no, ev adresi, şifre vb.) yapay zekâ tablolarından koruma ilkesini uygular.|Applies data minimisation to shield private personal attributes from AI tables." },
        { id: "L10-O4", text: "Tek bir sayısal metriği eşitlemenin yetmediğini; insan denetimi ve itiraz hakkının zorunlu olduğunu savunur.|Argues that equalising one metric is not enough—human oversight and appeal processes remain essential." }
      ],
      prerequisites: [
        "Yüzde (%) ile yüzde puan (yp) farkı.|Percentages (%) vs. percentage-point (pp) differences.",
        "Özellik (sütun) ve veri dengesizliği (Hafta 1).|Features and class imbalance (Week 1)."
      ],
      materials: [
        "Kodera AI Lab açık cihazlar (3B Adalet Terazisi sahnesi).|Student devices running Kodera AI Lab (3D Scale of Justice).",
        "A4 Adil Yapay Zekâ Mahkemesi çalışma kâğıdı.|Printed A4 Fair AI Courtroom worksheet."
      ],
      concepts: [
        "Veri önyargısı (Data bias)|Data bias",
        "Yüzde puan farkı (yp / pp)|Percentage-point gap (pp)",
        "Gizli proxy değişkeni|Hidden proxy variable",
        "Veri minimizasyonu & Gizlilik|Data minimisation & Privacy",
        "İnsan denetimi (Human-in-the-loop)|Human-in-the-loop oversight",
        "İtiraz hakkı|Right of appeal"
      ],
      methods: [
        "3B Adalet Terazisi simülasyonu|3D Balance Scale of Justice simulation",
        "Burs komisyonu etik vaka mahkemesi|Scholarship committee mock courtroom",
        "Hata türleri (kaçırılan vs. haksız kabul) analizi|Error breakdown (missed vs. false admit) analysis"
      ],
      session1: [
        {
          min: 5,
          phase: "Dikkat Çekme & Günlük Hayat Problemi|Hook & Daily-Life Problem",
          teacher: "Okul robotik kulübüne başvuruları değerlendiren bir yapay zekânın Grup A'dan %92, aynı yetenekteki Grup B'den %46 öğrenci seçtiğini anlatır: 'Bu neden olmuş olabilir?'|Presents a school club AI admitting 92% of Group A but only 46% of equally qualified Group B: 'How could this happen?'",
          student: "Geçmiş verilerdeki dengesizlik, kamera ışığı veya gizli ipuçları hakkında hipotezler üretir.|Hypothesises past data skew, lighting differences, or hidden cues."
        },
        {
          min: 5,
          phase: "Ön Bilgileri Etkinleştirme|Activating Prior Knowledge",
          teacher: "3 ön bilgi sorusu yöneltir; '%90 ile %60 arasındaki fark %30 değil, 30 yüzde puandır (30 yp)' kavramını netleştirir.|Poses 3 prior-knowledge prompts and clarifies percentage points (90% − 60% = 30 pp).",
          student: "İki farklı oran çifti için yüzde puan farkını hızlıca hesaplar.|Quickly computes percentage-point gaps for two example pairs."
        },
        {
          min: 10,
          phase: "Kavram Öğretimi|Concept Instruction",
          teacher: "3B Adalet Terazisi'ni tanıtır: sol kefede Grup A kristalleri, sağ kefede Grup B kristalleri, üstte Δ yp etiketi ve Koda Hâkimi + Gizlilik Kalkanı.|Introduces the 3D Scale of Justice: cyan Group A crystals, coral Group B crystals, Δ pp indicator, Judge Koda, and Privacy Shield.",
          student: "Terazinin eğilme açısıyla kabul oranı farkı arasındaki ilişkiyi gözlemler.|Links scale tilt directly to the acceptance-rate gap."
        },
        {
          min: 15,
          phase: "Rehberli Simülasyon (Geçmiş Önyargı, Proxy, Gizlilik)|Guided Simulation (Historical Bias, Proxy, Privacy)",
          teacher: "Öğrencilerin Grup B payını %45–50 aralığına getirip teraziyi dengelemesini (Δ ≤ 6 yp), ardından Gizli İpucu sekmesinde 'Mahalle' kapalıyken bile 'Okul Servis Süresi'nin neden hâlâ önyargı taşıdığını keşfetmesini sağlar.|Guides balancing Group B share to 45–50% (Δ ≤ 6 pp), then discovering in Proxy Leak why 'Commute Time' still tilts the scale even after 'Neighbourhood' is dropped.",
          student: "Temsil oranını ayarlar, proxy değişkenini kapatır ve Gizlilik Kalkanı'nda gereksiz kişisel verileri temizler.|Tunes representation share, drops the proxy leak, and removes private data in Privacy Shield."
        },
        {
          min: 5,
          phase: "Ara Değerlendirme|Mid-Lesson Check",
          teacher: "'İki gruptan %50–%50 örnek koyduk; artık tüm adalet sorunları bitti mi?' sorusunu tartışmaya açar.|Asks: 'We balanced the dataset 50%–50%; are all fairness problems solved forever?'",
          student: "Proxy değişkenleri, ışık/ölçüm farkları ve sınırda vakalardaki insan itirazı gerekliliğini sıralar.|Lists remaining issues: proxy features, measurement bias, and human appeal."
        }
      ],
      session2: [
        {
          min: 5,
          phase: "Tekrar & Bağlantı Kurma|Review & Reconnect",
          teacher: "Dört adalet sütununu özetler: dengeli veri, proxy temizliği, veri gizliliği ve insan denetimi.|Recaps four fairness pillars: balanced data, proxy audit, privacy, and human oversight.",
          student: "Dolaylı (proxy) değişkene kendi günlük yaşamından bir örnek verir.|Gives an everyday example of an indirect proxy variable."
        },
        {
          min: 10,
          phase: "Aşama 3 · Deney Rotası|Phase 3 · Inquiry Trail",
          teacher: "Adil YZ Deney Rotası'nı (grup başına 20 başvuru; A'da 16 kabul; B'de 6, 12, 16 kabul) açtırır.|Opens the Fair AI Inquiry Trail (20 applicants each; 16 admitted in A; 6, 12, 16 in B).",
          student: "Farkın 50 yp → 20 yp → 0 yp'ye indiğini hesaplar ve kabul oranları eşit olsa bile karar ölçütlerinin ve itirazların incelenmesi gerektiğini savunur.|Computes gap falling 50 → 20 → 0 pp and argues criteria and appeals still require review."
        },
        {
          min: 15,
          phase: "Aşama 4 · Uygulama (Burs Komisyonu)|Phase 4 · Hands-on (Scholarship Committee)",
          teacher: "Aşama 4 'Burs komisyonu' uygulamasında 12 öğrencinin burs dosyasını yönetir: başlangıçta mahalle proxy'si yüzünden Grup A'da 2 haksız kabul, Grup B'de 2 kaçırılan hak sahibi ve 67 yp fark vardır.|Runs Phase 4 'Scholarship committee' (12 applicants): initially neighbourhood proxy causes 2 false admits in A, 2 missed eligible learners in B, and a 67 pp gap.",
          student: "Mahalle proxy'sini ve gereksiz özel veriyi kapatır, sınırda dosyalar için insan incelemesini açar, 0 hata & 0 yp farka ulaşıp gerekçeli mahkeme kararını verir.|Removes proxy and private data, turns on human review, achieves 0 errors & 0 pp gap, and submits a reasoned ruling."
        },
        {
          min: 5,
          phase: "Sonuçları Tartışma|Results Debrief",
          teacher: "İnsan Onayı sekmesini hatırlatır: AI bir başvuruyu %52 gibi sınırda reddederse ne yapılmalıdır?|Debriefs Human-in-the-Loop: what should happen when an AI rejects an applicant at borderline 52%?",
          student: "Otomatik ret yerine şeffaf gerekçe, insan komisyonu incelemesi ve itiraz hakkını savunur.|Advocates human committee review, transparent reasons, and right of appeal."
        },
        {
          min: 5,
          phase: "Çıkış Bileti & Kısa Test|Exit Ticket & Quick Check",
          teacher: "Çıkış bileti ve Kısa Test'i uygular.|Administers exit ticket and Quick Check.",
          student: "Hastane randevu AI'sı için 4 maddelik adalet & gizlilik kontrol listesi yazar ve Kısa Test'i çözer.|Writes a 4-point fairness & privacy checklist for a hospital booking AI and completes Quick Check."
        }
      ],
      assessment: "Biçimlendirici: Aşama 3 yp hesabı + Aşama 4 0-hata burs komisyonu kararı. Özetleyici: Kısa Test (12 soru) ve Adil YZ rubriği.|Formative: Phase 3 pp math + Phase 4 zero-error ruling. Summative: 12-question Quick Check and Fair AI rubric.",
      differentiation: {
        support: "Aşama 4'te 12 başvuru satırında puanı ≥70 olanları işaretletip mahalle etkisinin kimleri haksız değiştirdiğini tek tek gösterin.|Highlight the ≥70 rows in Phase 4 so students directly spot the 4 students misclassified by the proxy.",
        core: "Dört ana sekmeyi (Geçmiş önyargı, Işık adaleti, Proxy, Gizlilik) ve Aşama 4 Burs Komisyonu kararını tamamlatın.|Complete all core tabs plus the Phase 4 Scholarship Committee ruling.",
        extension: "Belediye park bütçesini yalnız mobil uygulama şikâyetlerine göre dağıtan AI vakası için temsil eksikliği ve alternatif veri planı tasarlattırın.|Draft a bias audit and inclusive data plan for a city park budget AI fed only by smartphone complaints."
      },
      closure: "Ana fikir: Yapay zekâdaki adalet yalnızca sayıları eşitlemek değildir; temsil dengesi, dolaylı proxy temizliği, veri gizliliği ve insan itiraz mekanizmasının birlikte işlemesidir.|Key takeaway: AI fairness goes beyond balancing counts—it combines representative data, proxy audits, data privacy, and human appeal."
    },
    prep: {
      tech: [
        "3B WebGL destekli tarayıcı (3B Adalet Terazisi, Koda Hâkimi ve Gizlilik Kalkanı için); tamamen çevrimdışı çalışır.|WebGL-capable browser for the 3D Scale of Justice; runs 100% offline."
      ],
      tools: [
        "Öğrenci cihazları, projektör, A4 Adil Yapay Zekâ Mahkemesi çalışma kâğıdı.|Student devices, projector, printed A4 Fair AI Courtroom worksheet."
      ],
      checklist: [
        "3B Adalet Terazisi'nde Grup B=%46 ayarında terazinin dengelendiği (Δ ≤ 6 yp) doğrulandı.|Verified 3D Scale balances at Group B=46% (Δ ≤ 6 pp).",
        "Gizli İpucu (Okul Servis Süresi proxy) ve Aşama 4 Burs Komisyonu 0-hata çözümü test edildi.|Tested Proxy Leak (commute time) and Phase 4 zero-error ruling.",
        "A4 çalışma kâğıdı ve ayrı cevap anahtarı hazırlandı.|Prepared A4 worksheet and separate answer key."
      ],
      simulations: [
        "3B Adil Yapay Zekâ Mahkemesi (Geçmiş Önyargı, Işık Adaleti, Proxy, Gizlilik, İnsan Onayı)|3D Fair AI Courtroom (Historical Bias, Lighting, Proxy, Privacy, Human Loop)",
        "Aşama 3 Deney Rotası (20 başvuru kabul oranı yüzde puan farkı)|Phase 3 Inquiry Trail (20-applicant acceptance-rate pp gap)",
        "Aşama 4 Uygulaması: Burs Komisyonu (Proxy + Gizlilik + İnsan İncelemesi + Gerekçeli Karar)|Phase 4 Practice: Scholarship Committee (Proxy + Privacy + Human Review + Ruling)"
      ],
      seating: "Mahkeme/komisyon tartışmasına uygun 2'li veya 4'lü gruplar.|Pairs or 4-student committee tables suited for fairness deliberation.",
      grouping: {
        individual: "Her öğrenci 3B Teraziyi dengeleyip Aşama 4 Burs Komisyonu kararını bağımsız verir.|Each learner balances the 3D Scale and submits their Phase 4 ruling independently.",
        group: "4 kişilik komisyonda roller: Veri Denetçisi, Proxy Dedektifi, Gizlilik Koruyucusu ve İnsan Hâkimi.|In groups of 4: Data Auditor, Proxy Detective, Privacy Officer, and Human Reviewer."
      },
      troubleshooting: [
        { issue: "Öğrenci 'yüzde' ile 'yüzde puan (yp)' farkını karıştırıyor.|Student confuses percent (%) with percentage points (pp).", fix: "Somut örnek verin: %90 − %60 = 30 yp farktır; '%30 daha fazla' ifadesi 60'ın %30'u (+18 → %78) anlamına geldiği için yanıltıcı olur.|Use a concrete example: 90% − 60% = 30 pp, whereas '30% higher than 60%' would mean 78%." }
      ],
      offline: "Bilgisayarsız 'Burs Komisyonu Kart Mahkemesi': Aşama 4'teki 12 öğrenci kartını (6 Yakın Mahalle, 6 Uzak Mahalle; her iki grupta aynı başarı puanları 85, 74, 71, 68, 62, 53) dağıtın. 1. turda kural 'puan +8 (yakın) / −8 (uzak) ≥ 70' olsun: Grup A'dan 5, Grup B'den 1 öğrenci kazanır (67 yp fark!). 2. turda mahalle bonusunu kaldırıp yalnızca başarı ≥70 ve sınırda insan incelemesi uygulayın: iki gruptan da hak eden 3'er öğrenci (0 hata, 0 yp fark) kazanır!|Unplugged 'Scholarship Card Courtroom': Deal the 12 Phase 4 applicant cards (identical scores 85,74,71,68,62,53 in both groups); apply the ±8 proxy rule first (5 vs. 1 admitted = 67 pp gap!), then remove the proxy to reach 3 vs. 3 with zero errors."
    },
    questions: [
      {
        id: "L10-Q1", cat: "prior", bloom: "Hatırlama|Remember",
        step: "1. Ders · 5 dk Ön Bilgi|Session 1 · 5 min Prior Knowledge",
        q: "Yapay zekâda 'veri önyargısı (data bias)' en sık nasıl ortaya çıkar?|How does 'data bias' most commonly arise in AI systems?",
        expected: "Eğitim verisinde bazı grupların, koşulların veya örneklerin eksik ya da geçmişteki adaletsiz kararlarla dengesiz temsil edilmesiyle ortaya çıkar.|When certain groups, conditions, or examples are underrepresented or reflect unequal past decisions in the training data.",
        alternatives: ["Bazı gruplardan çok az örnek konulduğunda.|When some groups have far fewer samples.", "Geçmişteki insan önyargıları eğitim tablosuna aktarıldığında.|When historical human bias enters the training table."],
        incomplete: "Bilgisayar bazı insanları sevmediği için.|Because the computer dislikes certain people.",
        prompt: "Grup B'nin eğitimdeki payı yalnız %12 iken model Grup B hakkında yeterince şey öğrenebilir mi?|With Group B at only 12% of training data, can the model learn Group B well?",
        pedagogy: "Önyargıyı 'kötü niyetli makine' değil 'veri ve tasarım sorunu' olarak çerçeveler.|Frames bias as a data/design problem rather than machine malice."
      },
      {
        id: "L10-Q2", cat: "prior", bloom: "Anlama|Understand",
        step: "1. Ders · 5 dk Ön Bilgi|Session 1 · 5 min Prior Knowledge",
        q: "Grup A'nın kabul oranı %90, Grup B'nin kabul oranı %60 çıktı. Aradaki farkı bilimsel olarak en doğru nasıl ifade ederiz?|Group A's acceptance rate is 90% and Group B's is 60%. How do we express the difference most accurately?",
        expected: "30 yüzde puan (30 yp) fark vardır.|There is a 30 percentage-point (30 pp) gap.",
        alternatives: ["Grup A, Grup B'den 30 yüzde puan yüksektir.|Group A is 30 percentage points higher than Group B.", "Kabul oranı farkı Δ30 yp'dir.|The acceptance-rate gap is Δ30 pp."],
        incomplete: "Grup A %30 daha fazladır.|Group A is 30% higher.",
        prompt: "60'ın %30'u kaç eder? (18 → %78). Oysa %90 ile %60 arasındaki doğrudan çıkarma farkı nedir?|What is 30% of 60? (18 → 78%). What is the direct subtraction 90 − 60 in percentage points?",
        pedagogy: "İstatistiksel okuryazarlıkta yüzde vs. yüzde puan hassasiyetini yerleştirir.|Builds statistical precision between % and pp."
      },
      {
        id: "L10-Q3", cat: "prior", bloom: "Anlama|Understand",
        step: "1. Ders · 15 dk Rehberli Simülasyon|Session 1 · 15 min Guided Simulation",
        q: "Bir yapay zekâ eğitim tablosuna öğrencinin TC kimlik numarası, ev adresi, telefon numarası veya şifresi neden ASLA eklenmemelidir?|Why must personal IDs, home addresses, phone numbers, or passwords NEVER be added to an AI training table?",
        expected: "Bu veriler görevi çözmek için gerekli değildir; veri sızıntısı veya kötüye kullanım durumunda kişinin güvenliğini ve mahremiyetini tehlikeye atar (veri minimizasyonu ilkesi).|They are unnecessary for the task and endanger personal privacy/security if leaked or misused (data minimisation).",
        alternatives: ["Kişisel gizlilik ve veri güvenliği ihlali oluşturur.|It breaches personal privacy and data security.", "Yalnızca görev için gerçekten gerekli ve anonim özellikler kullanılmalıdır.|Only task-relevant, non-identifying features should be used."],
        incomplete: "Çünkü bilgisayar şifreleri okuyamaz.|Because computers cannot read passwords.",
        prompt: "Bir öğrencinin burs hakkı için ev adresi veya şifresi gerçekten gerekli midir?|Is a student's home address or password truly needed to evaluate scholarship merit?",
        pedagogy: "Gizlilik Kalkanı ve KVKK/veri minimizasyonu bilincini kazandırır.|Builds data-minimisation and privacy literacy."
      },
      {
        id: "L10-Q4", cat: "explore", bloom: "Uygulama|Apply",
        step: "1. Ders · 15 dk Rehberli Simülasyon|Session 1 · 15 min Guided Simulation",
        q: "3B Adalet Terazisi'nde Grup B'nin eğitim payını %12'den %46'ya çıkardığında terazi ve kabul oranı farkı nasıl değişti?|On the 3D Scale of Justice, what happened to the scale and gap when you raised Group B's training share from 12% to 46%?",
        expected: "44 yp civarında olan büyük fark 5 yp'ye düştü; eğik duran altın terazi yatay dengeye geldi ve tepedeki kristal kızıldan zümrüte döndü.|The ~44 pp gap shrank to 5 pp; the tilted golden scale levelled out and the top gem turned emerald.",
        alternatives: ["Kabul oranı farkı 6 yp eşiğinin altına inip terazi dengelendi.|The gap fell below 6 pp and the scale balanced.", "İki grubun kristal kuleleri neredeyse eşit yüksekliğe ulaştı.|Both crystal clusters reached nearly equal height."],
        incomplete: "Grup A'nın kristalleri tamamen kayboldu.|Group A's crystals vanished.",
        prompt: "Temsil oranını %44'te ve %46'da dene: hangi değerde fark 6 yp veya altına düşüyor?|Try 44% vs. 46% share: where does the gap reach ≤ 6 pp?",
        pedagogy: "Temsil dengesinin grup başarısına doğrudan etkisini 3B terazide somutlaştırır.|Connects representation share directly to the 3D scale."
      },
      {
        id: "L10-Q5", cat: "explore", bloom: "Uygulama|Apply",
        step: "1. Ders · 15 dk Rehberli Simülasyon|Session 1 · 15 min Guided Simulation",
        q: "Gizli İpucu (Proxy) sekmesinde 'Mahalle' sütununu kapattığın hâlde terazi neden hâlâ eğik kaldı? Hangi sütunu kapatınca düzeldi?|In Proxy Leak, why did the scale stay tilted even after turning off 'Neighbourhood', and which column fixed it?",
        expected: "'Okul Servis Süresi (dk)' sütunu mahallenin dolaylı bir göstergesi (proxy) olarak aynı önyargıyı taşımaya devam etti; onu da kapatınca terazi dengelendi.|'School Commute Time (min)' acted as an indirect proxy for neighbourhood and kept carrying the bias until it was also removed.",
        alternatives: ["Servis süresi hangi mahalleden gelindiğini ele verdiği için önyargı sürdü.|Commute duration leaked neighbourhood info so bias persisted.", "Dolaylı (proxy) değişken kaldırılınca adalet sağlandı.|Removing the proxy variable restored balance."],
        incomplete: "Terazi bozulduğu için eğik kaldı.|The scale stayed tilted because of a glitch.",
        prompt: "Okula 5 dakikada yürüyen ile 45 dakika servisle gelen öğrenciler hangi gizli bilgiyi dolaylı olarak ele verir?|What hidden attribute does a 5-minute walk vs. 45-minute bus ride indirectly reveal?",
        pedagogy: "Proxy değişkeni kavramını öğrencinin günlük okul deneyiminden kurar.|Makes proxy variables immediately obvious via commute time."
      },
      {
        id: "L10-Q6", cat: "explore", bloom: "Uygulama|Apply",
        step: "2. Ders · 15 dk Aşama 4 Uygulama|Session 2 · 15 min Phase 4 Practice",
        q: "Aşama 4 'Burs komisyonu' uygulamasında başlangıç ayarlarında iki grupta da başarı puanları birebir aynıyken (85, 74, 71, 68, 62, 53) neden Grup A'dan 5, Grup B'den yalnızca 1 öğrenci burs aldı?|In Phase 4 'Scholarship committee', why did Group A get 5 admits and Group B only 1 despite identical scores (85, 74, 71, 68, 62, 53)?",
        expected: "Yakın mahalledeki öğrencilere +8, uzak mahalledekilere −8 ekleyen proxy kuralı yüzünden Grup A'da 70'in altındaki 2 öğrenci (68, 62) haksız kabul edildi, Grup B'de ise 70'in üstündeki 2 öğrenci (74, 71) haksız elendi.|The ±8 neighbourhood proxy falsely admitted two <70 students (68, 62) in Group A and wrongly rejected two ≥70 students (74, 71) in Group B.",
        alternatives: ["Mahalle etkisi puanları ±8 kaydırıp 4 öğrencide hata üretti (67 yp fark).|The ±8 neighbourhood shift misclassified 4 students (67 pp gap).", "Aynı puanlar farklı mahalle yüzünden farklı sonuç aldı.|Identical merit scores got unequal outcomes due to neighbourhood."],
        incomplete: "Grup A'daki öğrenciler daha çalışkandı.|Group A students studied harder.",
        prompt: "Tabloda 74 ve 71 puan alan öğrencilere bak: Grup A'da kabul, Grup B'de neden ret aldılar?|Look at scores 74 and 71 in the table: why admitted in Group A yet rejected in Group B?",
        pedagogy: "Hem haksız kabul (false positive) hem kaçırılan hak (false negative) boyutlarını birlikte gösterir.|Shows both false admits and missed eligible students together."
      },
      {
        id: "L10-Q7", cat: "analyze", bloom: "Analiz|Analyze",
        step: "1. Ders · 15 dk Rehberli Simülasyon|Session 1 · 15 min Guided Simulation",
        q: "Işık Adaleti deneyinde bir yüz/nesne kamerası parlak ışıkta %95, loş ışıkta %58 doğruluk verdi. Temel sorun nedir ve nasıl çözülür?|In Lighting Fairness, a camera achieved 95% accuracy in bright light but 58% in dim light. What is the root issue and fix?",
        expected: "Eğitim verisi ağırlıklı olarak parlak ışıkta çekildiği için loş ortamlarda temsil eksikliği (ölçüm önyargısı) oluşmuştur; loş ışıklı dengeli eğitim ve test verisi eklenmelidir.|Training data over-represented bright lighting, creating underperformance in dim scenes; add balanced low-light training and test examples.",
        alternatives: ["Farklı aydınlatma koşulları eğitimde dengesiz temsil edilmiştir.|Lighting conditions were unevenly represented in training.", "Loş ışık verisi eklenip her iki koşul ayrı ayrı test edilmelidir.|Add dim-light data and test both conditions separately."],
        incomplete: "Loş ışıkta kamera hiç kullanılmamalıdır.|Cameras should never be used in dim light.",
        prompt: "Ortalama doğruluk %76 görünse de loş ışıktaki %58 neden gizlenmemelidir?|Even if overall average looks 76%, why must we inspect the 58% dim-light group separately?",
        pedagogy: "Alt grup bazlı performans ayrıştırması (disaggregated evaluation) alışkanlığı kazandırır.|Instils disaggregated subgroup evaluation."
      },
      {
        id: "L10-Q8", cat: "analyze", bloom: "Analiz|Analyze",
        step: "2. Ders · 10 dk Deney Rotası|Session 2 · 10 min Inquiry Trail",
        q: "İki okulda kabul oranları tam eşit (%80 ve %80, fark 0 yp) çıktı. Buna bakarak sistemin kesinlikle adil olduğunu söyleyebilir miyiz?|Two schools show equal 80% acceptance rates (0 pp gap). Does that alone prove the system is completely fair?",
        expected: "Hayır; tek bir özet oranın eşit olması, doğru kişilerin seçildiğini, ölçütlerin şeffaf olduğunu, gizliliğin korunduğunu veya itiraz hakkının çalıştığını tek başına garanti etmez.|No; equal summary rates do not guarantee the right applicants were chosen, that criteria are fair, that privacy is respected, or that appeals work.",
        alternatives: ["Tek bir metrik yetmez; karar ölçütleri, hata türleri ve itiraz hakkı da incelenmelidir.|One metric is never enough—audit criteria, error types, and appeal paths too.", "İki grupta da yanlış kişileri kabul edip eşit %80 çıkarabilir.|A system could admit the wrong 80% in both groups and still show a 0 pp gap."],
        incomplete: "Evet, fark 0 yp ise hiçbir sorun kalmaz.|Yes, a 0 pp gap means no problems remain.",
        prompt: "İki gruptan da hak edenleri reddedip rastgele %80 seçen bir sistem 0 yp fark verir; sence adil midir?|A system rejecting qualified students and randomly picking 80% from each group gives 0 pp gap—is it fair?",
        pedagogy: "'Sayıları eşitlemek tüm adalet sorunlarını çözer' yanılgısını çürütür.|Refutes the 'equal counts = complete fairness' misconception."
      },
      {
        id: "L10-Q9", cat: "analyze", bloom: "Değerlendirme|Evaluate",
        step: "2. Ders · 5 dk Tartışma|Session 2 · 5 min Debrief",
        q: "Okul burs incelemesinde yapay zekâ bir başvuruyu %52 gibi sınırda düşük güvenle reddediyor. En adil süreç hangisidir?|An AI rejects a scholarship application at a borderline 52% score. What is the fairest process?",
        expected: "Sınırda kalan dosya otomatik reddedilmemeli; insan komisyonu tarafından incelenmeli ve öğrenciye anlaşılır gerekçeyle itiraz hakkı tanınmalıdır.|Borderline cases should not be auto-rejected; a human committee should review them and provide clear reasons plus a right to appeal.",
        alternatives: ["İnsan denetimi devreye girmeli ve öğrenci itiraz edebilmelidir.|Trigger human review and guarantee student appeal.", "Kritik kararlarda AI yalnız yardımcı olur, son kararı insan verir.|In high-stakes decisions AI assists while humans make the final call."],
        incomplete: "Yapay zekâ tarafsız olduğu için ret kararı kesinleştirilmelidir.|Finalise the rejection because AI is neutral.",
        prompt: "Aşama 4 Burs Komisyonu'nda sınırda puanlı (70 ± 8) öğrenciler için insan incelemesi neden zorunlu tutuldu?|Why did Phase 4 require human review for borderline applicants (70 ± 8)?",
        pedagogy: "İnsan denetimi (human-in-the-loop) ve hesap verebilirlik ilkesini pekiştirir.|Reinforces human-in-the-loop accountability."
      },
      {
        id: "L10-Q10", cat: "transfer", bloom: "Uygulama|Apply",
        step: "2. Ders · 5 dk Tartışma|Session 2 · 5 min Debrief",
        q: "Bir belediye, park yenileme bütçesini yalnızca akıllı telefon uygulamasından gelen şikâyet sayısına göre dağıtan bir yapay zekâ kuruyor. Hangi adalet riski doğar?|A city allocates park renovation funds using an AI fed only by smartphone app complaints. What fairness risk arises?",
        expected: "Akıllı telefon veya uygulamayı daha az kullanan mahalleler (yaşlı nüfus, internet erişimi kısıtlı bölgeler) veride eksik temsil edilir ve park bütçesinden haksız yere az pay alır.|Neighbourhoods with lower smartphone/app usage (elderly or lower-connectivity areas) get underrepresented and unfairly lose park funding.",
        alternatives: ["Seçim/temsil önyargısı oluşur; uygulamayı kullanan bölgeler hep daha çok bütçe alır.|Selection bias favours app-heavy areas over needier ones.", "Yalnız uygulama verisi gerçek ihtiyacı değil şikâyet erişimini ölçer.|App reports measure digital access, not true park need."],
        incomplete: "Hiçbir risk doğmaz, çok modern bir sistemdir.|No risk; it is very modern.",
        prompt: "Telefon uygulaması kullanmayan ama parkı gerçekten bozuk olan bir mahalle bu tabloda kaç kez görünür?|How often does a neighbourhood without app users appear in the app complaint table?",
        pedagogy: "Temsil/seçim önyargısını gerçek kentsel yaşam örneğiyle kavratır.|Illustrates selection bias in real civic tech."
      },
      {
        id: "L10-Q11", cat: "transfer", bloom: "Değerlendirme|Evaluate",
        step: "1. Ders · 5 dk Ara Değerlendirme|Session 1 · 5 min Mid-Check",
        q: "Bir arkadaşın 'İki gruptan %50–%50 örnek koydum, artık sistemde kesinlikle önyargı kalamaz' diyor. Bu arkadaşa hangi 2 kontrolü daha hatırlatırsın?|A classmate says, 'I put 50%–50% samples from both groups, so bias is impossible now.' Which 2 checks should you remind them of?",
        expected: "1) Dolaylı proxy değişkenlerinin (mahalle, servis süresi vb.) hâlâ gizli önyargı taşıyıp taşımadığını denetlemek, 2) Alt grup hata türlerini, veri gizliliğini ve insan itiraz mekanizmasını kontrol etmek.|1) Audit indirect proxy variables (neighbourhood, commute time), 2) Check subgroup error types, data privacy, and human appeal paths.",
        alternatives: ["Proxy sütun kontrolü ve sınırda vakalarda insan denetimi.|Proxy-column audit and human oversight on borderline cases.", "Etiket kalitesi (geçmiş kararlar adil miydi?) ve gizlilik kontrolü.|Label fairness (were past labels biased?) and privacy audit."],
        incomplete: "Sayılar eşitse başka kontrole gerek yok.|Equal counts require no further checks.",
        prompt: "İki gruptan 50'şer örnek koyup bir gruba yanlış/düşük etiket verilmişse %50–%50 bunu düzeltir mi?|If both groups have 50 samples but one group's past labels were unfair, does 50–50 fix that?",
        pedagogy: "Çok boyutlu algoritmik adalet anlayışını pekiştirir.|Deepens multi-dimensional algorithmic fairness thinking."
      },
      {
        id: "L10-Q12", cat: "transfer", bloom: "Yaratma|Create",
        step: "2. Ders · 5 dk Çıkış Bileti|Session 2 · 5 min Exit Ticket",
        q: "Bir hastanede randevu önceliklendirme yapay zekâsını devreye almadan önce kontrol edilmesi gereken 4 maddelik bir etik onay listesi oluştur.|Draft a 4-point ethics checklist before deploying a hospital appointment-priority AI.",
        expected: "1) Farklı yaş/bölge gruplarında temsil ve doğruluk dengesi (yp kontrolü), 2) Mahalle/gelir gibi dolaylı proxy değişkenlerinin temizlenmesi, 3) Gereksiz kişisel verilerin gizlilik kalkanıyla korunması, 4) Doktor/hemşire insan denetimi ve hasta itiraz yolu.|1) Subgroup balance & accuracy audit (pp check), 2) Removal of indirect proxies (zip code/income), 3) Strict patient privacy & data minimisation, 4) Clinician human oversight and patient appeal.",
        alternatives: ["Alt grup testi + proxy denetimi + hasta gizliliği + doktor son onayı.|Subgroup testing + proxy audit + patient privacy + doctor final sign-off.", "Dengeli veri, şeffaf ölçüt, veri gizliliği ve insan itiraz hattı.|Balanced data, transparent criteria, privacy, and human appeal."],
        incomplete: "Sadece hızlı çalışıp çalışmadığına bakarım.|Just check if it runs fast.",
        prompt: "Hastane randevu sisteminde bir hastanın 'adres kodu' önceliğini belirleseydi ne olurdu?|What would happen if a patient's postal code lowered their hospital priority?",
        pedagogy: "11. haftanın tüm etik ilkelerini kritik bir gerçek dünya sisteminde birleştirir.|Synthesises all Week 11 ethics pillars in healthcare."
      }
    ],
    misconceptions: [
      {
        id: "L10-M1",
        belief: "Veri gruplarını %50–%50 eşitlemek tüm adalet sorunlarını çözer.|Balancing groups 50%–50% solves every fairness problem.",
        cause: "Adaleti yalnız satır sayısı eşitliğine indirgeme.|Reducing fairness to equal row counts.",
        truth: "Eşit sayıda veri olsa bile geçmişteki hatalı etiketler, gizli proxy değişkenleri, ölçüm farkları ve insan itirazı yokluğu adaletsizlik üretmeye devam edebilir.|Even 50–50 data can fail via biased labels, hidden proxies, measurement skew, or lack of human appeal.",
        probe: "50–50 veride 'Okul Servis Süresi' sütunu hâlâ önyargı taşıyabilir mi?|Can 'School Commute Time' still carry bias inside a 50–50 dataset?",
        fix: "Gizli İpucu (Proxy) ve Aşama 4 Burs Komisyonu'nda eşit sayıdaki iki grupta (6 ve 6) 67 yp farkın nasıl doğduğunu gösterin.|Show in Phase 4 how two equal groups (6 & 6) still suffer a 67 pp gap due to a proxy."
      },
      {
        id: "L10-M2",
        belief: "Hassas sütunu (örn. Mahalle) tablodan silmek önyargıyı kesinlikle yok eder.|Deleting a sensitive column (e.g., Neighbourhood) definitely eliminates bias.",
        cause: "Diğer sütunların hassas bilgiyle ilişkili olabileceğini fark etmeme.|Overlooking correlated indirect columns.",
        truth: "'Okul servis süresi' veya 'posta kodu' gibi dolaylı (proxy) sütunlar silinen bilginin yerini alarak önyargıyı gizlice sürdürür.|Indirect proxy features like commute time or postal code reconstruct the deleted column.",
        probe: "Mahalle sütunu kapalıyken servis süresi açık kaldığında terazi neden düzelmedi?|Why did the scale stay tilted when Neighbourhood was off but Commute Time stayed on?",
        fix: "Gizli İpucu sekmesinde Mahalle ve Servis Süresi anahtarlarını sırayla kapatıp 3B Teraziyi izleyin.|Toggle Neighbourhood then Commute Time in Proxy Leak while watching the 3D Scale."
      },
      {
        id: "L10-M3",
        belief: "Bilgisayarlar matematikle çalıştığı için yapay zekâ her zaman tarafsızdır.|Because computers run math, AI is automatically objective and unbiased.",
        cause: "Matematiğin tarafsızlığını verinin tarafsızlığı sanma.|Confusing mathematical execution with unbiased human data.",
        truth: "Yapay zekâ geçmiş insan verilerinden ve insan tarafından seçilen ölçütlerden öğrenir; geçmiş verideki eşitsizlikleri büyütebilir.|AI learns from historical human data and human-chosen criteria, and can amplify past inequalities.",
        probe: "Geçmişte adaletsiz verilmiş burs kayıtlarıyla eğitilen model tarafsız olur mu?|Will a model trained on unfair past scholarship decisions behave neutrally?",
        fix: "Geçmiş Önyargı sekmesinde dengesiz geçmiş verinin 3B Teraziyi nasıl eğdiğini inceleyin.|Inspect how skewed historical data tilts the 3D Scale in Historical Bias."
      },
      {
        id: "L10-M4",
        belief: "%90 ile %60 arasındaki fark '%30 daha fazla' şeklinde ifade edilir.|The difference between 90% and 60% is '30% higher'.",
        cause: "Yüzde puan (mutlak fark) ile göreceli yüzde artışını karıştırma.|Mixing up percentage points (absolute difference) with relative percentage change.",
        truth: "90% − 60% = 30 yüzde puan (30 yp / 30 pp) farktır; göreceli olarak 90, 60'tan %50 daha fazladır.|90% − 60% is 30 percentage points (30 pp); relatively, 90 is 50% larger than 60.",
        probe: "60'ı %50 artırırsan kaç olur (90)? Peki 90 − 60 farkı kaç yüzde puandır (30 yp)?|What is 60 increased by 50% (90)? And what is 90 − 60 in percentage points (30 pp)?",
        fix: "3B Terazi üzerindeki `Δ… yp` etiketini ve Aşama 3 Deney Rotası yüzde puan hesaplarını kullanın.|Use the 3D Scale `Δ… pp` tag and Phase 3 percentage-point calculations."
      },
      {
        id: "L10-M5",
        belief: "Tabloya ne kadar çok kişisel bilgi eklersek model o kadar adil karar verir.|Adding more personal details to the table makes decisions fairer.",
        cause: "'Daha çok sütun = daha çok bilgi' alışkanlığı.|Assuming more columns always improve decisions.",
        truth: "Gereksiz kişisel bilgiler hem gizlilik ihlali yaratır hem de modelin konuyla ilgisiz özelliklerden önyargı kapmasına yol açar.|Unnecessary personal fields create privacy risks and invite irrelevant bias.",
        probe: "Burs başarısını ölçmek için öğrencinin telefon numarası veya ev adresi gerekir mi?|Are phone numbers or home addresses needed to judge scholarship merit?",
        fix: "Gizlilik Kalkanı sekmesi ve Aşama 4'te gereksiz özel veriyi kapatıp güvenli onaya ulaşın.|Disable private personal data in Privacy Shield and Phase 4."
      }
    ]
  };

  // ---------------------------------------------------------------------------
  // LAB 11 — AKILLI SİSTEM MUCİDİ (Smart System Inventor · Week 12)
  // ---------------------------------------------------------------------------
  T[11] = {
    labIdx: 11,
    slug: "swarm",
    week: 12,
    lesson: {
      title: "Akıllı Sistem Mucidi: Sürü Zekâsı (Boids), Kurtarma Fiziği ve 12 Haftalık Final Tasarımı|Smart System Inventor: Swarm AI (Boids), Rescue Physics & 12-Week Capstone",
      grade: "5–8",
      totalMin: 80,
      objectives: [
        "Sürü zekâsında (Boids) merkezi lider olmadan üç basit yerel kuralla (Ayrılma, Hizalanma, Birlik) ortak hareketin nasıl doğduğunu göstermek.|Demonstrate how coordinated flocking emerges from three simple local rules (Separation, Alignment, Cohesion) without a central leader.",
        "Fırtına kaçınma, bütçe/pil kısıtı ve paralel görev paylaşımının gerçek kurtarma fiziğindeki ödünleşimlerini analiz etmek.|Analyse engineering trade-offs across storm avoidance, battery/budget limits, and parallel dispatch in rescue physics.",
        "12 haftada öğrenilen algılama, öğrenme, güvenlik ve insan denetimi ilkelerini birleştirerek savunulabilir bir akıllı sistem mimarisi tasarlamak.|Synthesise 12 weeks of sensing, learning, safety, and human-oversight principles into a defensible smart-system architecture."
      ],
      outcomes: [
        { id: "L11-O1", text: "Boids kurallarının (Ayrılma, Hizalanma, Birlik) sürü uyumu ve çarpışma güvenliği üzerindeki etkilerini ayrı ayrı yorumlar.|Interprets how Separation, Alignment, and Cohesion affect swarm harmony and collision safety separately." },
        { id: "L11-O2", text: "Fırtına sensörü, kaçınma yarıçapı ve görev paylaşımının gerçek uçuş fiziği ve kurtarma başarısına etkisini deneyle kanıtlar.|Proves experimentally how storm sensors, avoidance radius, and dispatch govern rescue physics outcomes." },
        { id: "L11-O3", text: "Sürü ölçeği (tek araç vs. çoklu filo) ile pil/bütçe kısıtları arasındaki mühendislik ödünleşimini değerlendirir.|Evaluates trade-offs between swarm scale (solo vs. fleet), resilience, and battery/budget constraints." },
        { id: "L11-O4", text: "12 haftalık AI ilkelerini (veri, model, güvenlik, etik, insan denetimi) bütünleştiren savunulabilir bir sistem tasarlar.|Designs a defensible end-to-end AI system combining data, models, safety, ethics, and human oversight." }
      ],
      prerequisites: [
        "1–11. haftaların temel AI kavramları (veri, algılama, ödül, doğrulama, etik).|Core AI principles from Weeks 1–11 (data, perception, rewards, verification, ethics).",
        "Bütçe toplama ve adım/süre karşılaştırması.|Budget addition and step/time comparisons."
      ],
      materials: [
        "Kodera AI Lab açık cihazlar (3B Eko-Ada & Koda Drone Sürüsü).|Student devices running Kodera AI Lab (3D Eco-Island & Koda Drone Swarm).",
        "A4 Akıllı Sistem Mucidi çalışma kâğıdı + Dönem Sonu Portfolyo rehberi.|Printed A4 Smart System Inventor worksheet + End-of-Term Portfolio guide."
      ],
      concepts: [
        "Sürü zekâsı (Swarm AI)|Swarm intelligence",
        "Boids (Ayrılma, Hizalanma, Birlik)|Boids (Separation, Alignment, Cohesion)",
        "Merkeziyetsiz dayanıklılık|Decentralised resilience",
        "Görev paylaşımı (Paralel vs. Tek)|Task dispatch (Parallel vs. Solo)",
        "Mühendislik ödünleşimi (Bütçe/Pil)|Engineering trade-off (Budget/Battery)",
        "Uçtan uca sistem tasarımı & İnsan denetimi|End-to-end system design & Human oversight"
      ],
      methods: [
        "3B Boids sürü fiziği laboratuvarı|3D Boids swarm physics lab",
        "Kısıtlı bütçe–pil kurtarma mühendisliği|Constrained budget–battery rescue engineering",
        "12 haftalık final tasarım ve portfolyo sunumu|12-week capstone design & portfolio showcase"
      ],
      session1: [
        {
          min: 5,
          phase: "Dikkat Çekme & Günlük Hayat Problemi|Hook & Daily-Life Problem",
          teacher: "Gökyüzünde binlerce sığırcık kuşunun tek bir şef olmadan nasıl çarpışmadan birlikte döndüğünü sorar ve bunu Eko-Ada kurtarma drone filosuna bağlar.|Asks how thousands of starlings wheel together in the sky without a conductor, linking it to an Eco-Island rescue drone fleet.",
          student: "Kuşların komşularına bakarak mesafe ve yön koruduğunu sezgisel olarak fark eder.|Intuits that birds maintain spacing and heading by watching nearby neighbours."
        },
        {
          min: 5,
          phase: "Ön Bilgileri Etkinleştirme|Activating Prior Knowledge",
          teacher: "3 ön bilgi sorusu yöneltir; tek büyük kurtarma robotu ile 10 küçük drone'luk sürünün fırtınadaki dayanıklılığını karşılaştırır.|Poses 3 prior-knowledge prompts comparing one big robot vs. a 10-drone swarm in a storm.",
          student: "Tek robot arızalanınca tüm görevin duracağını, sürüde ise diğerlerinin devam edebileceğini belirtir.|Notes a solo failure halts the mission whereas a swarm stays resilient."
        },
        {
          min: 10,
          phase: "Kavram Öğretimi|Concept Instruction",
          teacher: "3B Eko-Ada sahnesinde Ayrılma (çarpışma önleme), Hizalanma (ortak yön) ve Birlik (grubu koruma) kurallarını gösterir; uyum puanı ile güvenlik koşulunun (Ayrılma ≥ 35) ayrı ölçüldüğünü vurgular.|Demonstrates Separation, Alignment, and Cohesion over the 3D Eco-Island, noting harmony score and safety separation (≥35) are checked independently.",
          student: "30/80/80 ayarında uyum yüksek görünse bile çarpışma riski oluştuğunu, 40/80/80'de güvenli uyum sağlandığını gözlemler.|Sees 30/80/80 triggers a safety warning while 40/80/80 passes safely."
        },
        {
          min: 15,
          phase: "Rehberli Simülasyon (Boids, Fırtına & Ada Kurtarma)|Guided Simulation (Boids, Storms & Island Rescue)",
          teacher: "Öğrencilerin Sürü Kuralları, Fırtınadan Kaç ve Ada Kurtarma sekmelerini çalıştırıp gerçek uçuş simülasyonunda sensör kapalı/dar yarıçap/tek drone ile 4/4 güvenli kurtarmayı karşılaştırmasını yönetir.|Guides Boids, Storm Avoid, and Island Rescue so students contrast sensor-off/tight-radius/solo failures against safe parallel 4/4 rescue.",
          student: "Kaçınma yarıçapını 1.25–1.80 m ve paralel görev paylaşımını seçerek 0 çarpışma ile 4/4 feneri kurtarır.|Configures sensor on, 1.25–1.80 m radius, and parallel dispatch to rescue 4/4 beacons with 0 collisions."
        },
        {
          min: 5,
          phase: "Ara Değerlendirme|Mid-Lesson Check",
          teacher: "Mimari alıştırmasında iki geçerli tasarım gösterir. Öğrencilerden bir tasarım kararının bedelini açıklamalarını ister.|Demonstrate two valid designs in Architecture practice. Ask about the cost of one design decision.",
          student: "Farklı tasarımların hassasiyet, maliyet ve hız arasında farklı dengeler kurduğunu açıklar.|Explains different valid designs balance precision, cost, and speed differently."
        }
      ],
      session2: [
        {
          min: 5,
          phase: "Tekrar & Bağlantı Kurma|Review & Reconnect",
          teacher: "12 haftalık yolculuğun 4 ünitesini özetler (Veri/Öğrenme → Duyular/Hareket → Üretken AI → Güvenlik/Etik/Sürü).|Recaps the 4 academy units spanning Weeks 1–12.",
          student: "Final sisteminde mutlaka bulunması gereken insan denetimi ve güvenlik ilkelerini hatırlar.|Recalls mandatory human-oversight and safety principles for the capstone."
        },
        {
          min: 10,
          phase: "Aşama 3 · Deney Rotası|Phase 3 · Inquiry Trail",
          teacher: "Akıllı Sistem Deney Rotası'nı (4 ayrı araç; gidiş-dönüş 3, 6, 8, 11 dk; pil 4, 8, 12 dk) açtırır.|Opens the Swarm Inquiry Trail (4 drones; round trips 3, 6, 8, 11 min; battery 4, 8, 12 min).",
          student: "4 dk → 1 sefer, 8 dk → 3 sefer, 12 dk → 4 sefer tamamlandığını hesaplar ve 2 dk yedek kuralıyla 9 dk rotanın 10 dk pille riskli olduğunu kanıtlar.|Computes safe trips (1 → 3 → 4) and proves a 9-min route violates a 2-min reserve on a 10-min battery."
        },
        {
          min: 15,
          phase: "Final projesi ve iki modelin sınanması|Final project and model comparison",
          teacher: "Öğrencilerin beş konudan birini seçmesini sağlar. A ve B için aynı sekiz örneği kullandırır. Hangi yanlış kararın kimi etkilediğini sorar. Hızlı bitirenler yardım uçuşunu deneyebilir.|Have learners pick a topic and test A and B on the same eight cases. Ask who is affected by each type of error. Early finishers can try the relief flight.",
          student: "Sorunu tanımlar, veri seçer, eşiği belirler. İlk denemeden sonra ayarı değiştirip tekrar sınar. Uygun önlemi seçer ve gerekçesini yazar.|Define the problem, select inputs and set a threshold. Revise and retest. Pick a safeguard and explain the choice."
        },
        {
          min: 5,
          phase: "Sonuçları Tartışma & Portfolyo Hazırlığı|Results Debrief & Portfolio Prep",
          teacher: "Raporu açtırır. Sayıların sınıf deneyiyle sınırlı olduğunu hatırlatır. Gerekçede ölçüm, risk ve insan denetimi arar. Yazılı yanıtların anlamını öğretmen değerlendirir.|Open the report and stress the limits of eight simulated cases. Review reasoning for measurements, risk and human oversight. The teacher assesses the written argument.",
          student: "Sınıfa sun düğmesiyle kararını, hata sayılarını ve sonraki denemesini anlatır. Raporunu Portfolyom bölümünden tekrar açar.|Use Present to explain the decision, error counts and next experiment. Reopen the report in My Portfolio."
        },
        {
          min: 5,
          phase: "Çıkış Bileti & Mezuniyet Testi|Exit Ticket & Graduation Check",
          teacher: "Çıkış bileti ve Lab 12 Kısa Test'i uygular; 12 haftalık akademiyi kutlar.|Administers exit ticket and Lab 12 Quick Check to celebrate completing the 12-week academy.",
          student: "Okulu için akıllı geri dönüşüm/enerji sistemi fikrini yazar ve Kısa Test'i tamamlar.|Drafts a smart school sustainability system and finishes the final Quick Check."
        }
      ],
      assessment: "Biçimlendirici: Aşama 3 pil kısıtı hesabı + Aşama 4 12-kredi 4/4 kurtarma. Özetleyici: Lab 12 Kısa Test (12 soru), Final Mimarisi, Akıllı Sistem Mucidi rubriği ve Dönem Sonu Portfolyosu.|Formative: Phase 3 battery math + Phase 4 12-credit 4/4 rescue. Summative: Lab 12 Quick Check, Capstone architecture, rubric, and End-of-Term Portfolio.",
      differentiation: {
        support: "Aşama 4'te bütçe tablosunu (Araç + Sensör + Pil ≤ 12 kredi) kâğıtta toplatarak geçerli bütçe kombinasyonlarını önce eletin.|Pre-sum the budget table (Fleet + Sensor + Battery ≤ 12) on paper before simulating.",
        core: "Sürü güvenliği ve kurtarmadan sonra bir final projesi tamamlatın. İki farklı deneme, en az 6/8 doğru veren seçim, etik önlem ve gerekçeli rapor arayın.|After swarm safety and rescue, complete one project. Look for two different trials, a selected model with at least 6/8 correct, a safeguard and a reasoned report.",
        extension: "Sürü Ölçeği (2, 8, 14 drone) tarama süresi ve enerji/maliyet dengesini inceleyip gerçek bir afet senaryosu için filo öneri raporu yazdırın.|Analyse Swarm Scale scan times (2, 8, 14 drones) vs. cost/energy and draft a disaster-response fleet brief."
      },
      closure: "Ana fikir: Gerçek yapay zekâ sistemleri tek bir algoritmadan değil; veri, algılama, öğrenme, sürü koordinasyonu, kısıt dengesi, etik ve insan denetiminin uyumlu bütünlüğünden oluşur.|Key takeaway: Real AI systems are never one lone algorithm—they integrate data, sensing, learning, coordination, resource limits, ethics, and human oversight."
    },
    prep: {
      tech: [
        "3B WebGL destekli tarayıcı (3B Eko-Ada, dalgalı okyanus, quadcopter drone sürüsü ve Fresnel fırtına küreleri için).|WebGL-capable browser for the 3D Eco-Island, ocean shader, quadcopter swarm, and storm domes."
      ],
      tools: [
        "Öğrenci cihazları, projektör, A4 Akıllı Sistem Mucidi çalışma kâğıdı.|Student devices, projector, printed A4 Smart System Inventor worksheet.",
        "İsteğe bağlı: Mezuniyet portfolyoları ve sertifikalar için yazıcı/PDF kaydetme erişimi.|Optional: printer/PDF access for end-of-term portfolios and certificates."
      ],
      checklist: [
        "3B Eko-Ada Boids (30/80/80 uyarı vs. 40/80/80 geçer) ve Ada Kurtarma (1.50 m paralel → 4/4) doğrulandı.|Verified 3D Boids safety rule and Island Rescue physics (1.50 m parallel → 4/4).",
        "Aşama 4 'Fırtınada yardım uçuşu' 12-kredi çözümü (4 araç + Geniş sensör + 55 adım pil) test edildi.|Tested Phase 4 12-credit rescue optimum.",
        "A4 çalışma kâğıdı, cevap anahtarı ve Dönem Sonu Portfolyo akışı hazırlandı.|Prepared A4 worksheet, answer key, and Portfolio flow."
      ],
      simulations: [
        "3B Akıllı Sistem Mucidi (Boids, Fırtına Kaçınma, Ada Kurtarma, 12 Hafta Final, Ölçek, Düello)|3D Smart System Inventor (Boids, Storm Avoid, Island Rescue, Capstone, Scale, Duel)",
        "Aşama 3 Deney Rotası (4 araç gidiş-dönüş pil kısıtı)|Phase 3 Inquiry Trail (4-drone round-trip battery constraint)",
        "Aşama 4 Uygulaması: Fırtınada Yardım Uçuşu (12 kredi bütçe + gerçek kurtarma fiziği)|Phase 4 Practice: Relief Flights in a Storm (12-credit budget + real rescue physics)"
      ],
      seating: "Mühendislik takımları için 2'li veya 4'lü masa düzeni; final sunumuna uygun.|Engineering team tables (2–4 students) ready for capstone presentations.",
      grouping: {
        individual: "Her öğrenci kendi final sistemini tasarlar ve kişisel dönem sonu portfolyosunu hazırlar.|Each student designs their own capstone system and builds their personal portfolio.",
        group: "İkililer aynı konuyu farklı eşiklerle dener ve kaçan örneklerle gereksiz işlemleri karşılaştırır.|Pairs try different thresholds on one topic and compare missed cases and unnecessary actions."
      },
      troubleshooting: [
        { issue: "Aşama 4'te öğrenci 4 araç (8) + Geniş sensör (2) + 96 adım pil (4) = 14 kredi seçip uçuş başlamıyor.|Student picks 8+2+4=14 credits in Phase 4 and flights do not launch.", fix: "12 kredi bütçe sınırı aşıldığı için simülasyon bilinçli olarak kalkışı engeller; 55 adımlık pilin (2 kredi, toplam 12) tüm 4 hedefe yetip yetmediğini test ettirin!|Exceeding 12 credits intentionally blocks launch—have them test whether the 55-step battery (total 12 credits) still reaches all 4 sites!" }
      ],
      offline: "Bilgisayarsız 'Sınıf Boids Sürü Yürüyüşü': Bahçede veya geniş alanda 10 öğrenci lider olmadan 3 kurala uyarak yürüsün: (1) Kol mesafesinden fazla yaklaşma (Ayrılma), (2) En yakın 2 arkadaşının yönüne dön (Hizalanma), (3) Grubun ortasından kopma (Birlik). Önce Ayrılma kuralını iptal edin (hemen sıkışma!), sonra 3 kuralı birlikte uygulayıp lider olmadan nasıl akıcı bir sürü oluştuğunu görün!|Unplugged 'Classroom Boids Walk': Have 10 students walk without a leader following 3 rules—arm's-length spacing (Separation), match 2 neighbours' heading (Alignment), stay near group centre (Cohesion). Drop Separation first to feel crowding, then restore all three!"
    },
    questions: [
      {
        id: "L11-Q1", cat: "prior", bloom: "Hatırlama|Remember",
        step: "1. Ders · 10 dk Kavram Öğretimi|Session 1 · 10 min Concept Instruction",
        q: "Sürü zekâsında (Swarm AI / Boids) merkezi bir komutan olmadan düzenli ortak hareket nasıl ortaya çıkar?|In Swarm AI (Boids), how does coordinated group motion emerge without a central commander?",
        expected: "Her bir drone veya ajan yalnızca en yakın komşularına bakarak 3 basit yerel kuralı (Ayrılma, Hizalanma, Birlik) uyguladığında tüm sürüde düzenli ortak davranış kendiliğinden oluşur.|Coordinated group motion emerges naturally when each agent follows 3 simple local rules (Separation, Alignment, Cohesion) using only nearby neighbours.",
        alternatives: ["Basit yerel komşu kurallarının birleşimiyle ortaya çıkar (belirme/emergence).|It emerges from combining simple local neighbour rules.", "Her ajan komşularıyla mesafe ve yönünü ayarlar, tek bir merkez gerekmez.|Each drone adjusts spacing and heading to neighbours without a central boss."],
        incomplete: "En büyük drone diğerlerine emir verir.|The biggest drone orders all others around.",
        prompt: "Göçmen kuş sürüsünde tek bir kuş tüm kuşların koordinatlarını tek tek hesaplıyor mu?|Does one single bird calculate the coordinates of 1,000 birds in a flock?",
        pedagogy: "Merkeziyetsiz belirme (emergence) kavramını somutlaştırır.|Introduces decentralised emergence clearly."
      },
      {
        id: "L11-Q2", cat: "prior", bloom: "Anlama|Understand",
        step: "1. Ders · 10 dk Kavram Öğretimi|Session 1 · 10 min Concept Instruction",
        q: "Boids kurallarından 'Ayrılma (Separation)' kuralının sürüdeki temel görevi nedir?|What is the main job of the 'Separation' rule in a Boids swarm?",
        expected: "Birbirine fazla yaklaşan drone'ların güvenli mesafeyi koruyarak havada çarpışmasını önlemek.|To keep nearby drones safely spaced apart so they do not collide mid-air.",
        alternatives: ["Çarpışmayı ve aşırı yığılmayı engellemek.|Preventing collisions and crowding.", "Her drone etrafında güvenli kişisel alan korumak.|Maintaining a safe buffer around each drone."],
        incomplete: "Drone'ları adadan tamamen uzaklaştırmak.|Sending drones completely off the island.",
        prompt: "Birlik çok yüksek ama Ayrılma 15'e indirilse drone'lara ne olur?|If Cohesion is very high while Separation drops to 15, what happens to the drones?",
        pedagogy: "Üç Boids kuralı arasındaki zıt kuvvet dengesini kurar.|Clarifies the opposing force balance among Boids rules."
      },
      {
        id: "L11-Q3", cat: "prior", bloom: "Anlama|Understand",
        step: "1. Ders · 5 dk Ön Bilgi|Session 1 · 5 min Prior Knowledge",
        q: "Fırtınalı bir kurtarma görevinde 10 küçük drone'luk sürü neden tek bir büyük robota göre daha dayanıklıdır?|Why is a 10-drone rescue swarm more resilient in a storm than one single large robot?",
        expected: "Bir drone arızalanırsa veya fırtınadan etkilenirse kalan 9 drone görevleri paylaşarak kurtarmayı sürdürebilir; tek robotta tek arıza tüm görevi bitirir.|If one drone fails, the remaining 9 continue covering the mission; with a solo robot, a single failure ends the entire rescue.",
        alternatives: ["Tek arıza noktası (single point of failure) yoktur ve paralel tarama daha hızlıdır.|No single point of failure, plus parallel coverage is faster.", "Kalan drone'lar boşalan bölgeyi devralabilir.|Surviving drones can take over remaining beacons."],
        incomplete: "Küçük drone'lar fırtınadan hiç etkilenmez.|Small drones are immune to storms.",
        prompt: "4 ayrı feneri tek araçla sırayla gezmek mi yoksa 4 araçla aynı anda paylaşmak mı daha çabuk biter?|Is visiting 4 beacons sequentially with 1 drone or simultaneously with 4 faster?",
        pedagogy: "Hata toleransı (fault tolerance) ve paralellik avantajlarını netleştirir.|Clarifies fault tolerance and parallelism."
      },
      {
        id: "L11-Q4", cat: "explore", bloom: "Uygulama|Apply",
        step: "1. Ders · 15 dk Rehberli Simülasyon|Session 1 · 15 min Guided Simulation",
        q: "Sürü Kuralları sekmesinde Hizalanma=80, Birlik=80 iken Ayrılma=30 seçildiğinde uyum yüksek görünmesine rağmen neden görev geçmedi?|In Boids Rules, why did 30/80/80 fail the mission despite looking tightly aligned?",
        expected: "Ayrılma 35 güvenlik sınırının altında kaldığı için drone'lar birbirine tehlikeli derecede yaklaştı; sistem sürü uyumu ile çarpışma güvenliğini ayrı denetler.|Separation fell below the 35 safety floor so drones risked colliding; the lab checks harmony and collision safety separately.",
        alternatives: ["Güvenlik koşulu (Ayrılma ≥ 35) sağlanmadığı için çarpışma uyarısı verdi.|Safety threshold (Separation ≥ 35) failed and triggered a collision warning.", "Yüksek uyum tek başına güvenli uçuş demek değildir.|High harmony alone does not guarantee collision-free flight."],
        incomplete: "Hizalanma çok düşüktü.|Alignment was too low.",
        prompt: "Ekrandaki iki ayrı göstergeye bak: 'Sürü uyumu' ve 'Güvenlik durumu' 30/80/80 ile 40/80/80'de ne gösterdi?|Check the two separate indicators ('Swarm harmony' and 'Safety') at 30/80/80 vs. 40/80/80.",
        pedagogy: "Çok ölçütlü başarı (uyum + güvenlik) fikrini pekiştirir.|Reinforces multi-criteria evaluation (harmony + safety)."
      },
      {
        id: "L11-Q5", cat: "explore", bloom: "Uygulama|Apply",
        step: "1. Ders · 15 dk Rehberli Simülasyon|Session 1 · 15 min Guided Simulation",
        q: "Ada Kurtarma simülasyonunda fırtına sensörü kapalıyken veya kaçınma yarıçapı çok küçükken neden 4/4 başarı sağlanamadı?|In Island Rescue, why couldn't the mission hit 4/4 when the storm sensor was off or avoidance radius was too small?",
        expected: "Drone'lar kırmızı fırtına kürelerini zamanında algılayıp etrafından dolaşamadığı için çarpışma yaşadı veya fenerlere ulaşmadan pil/adım bütçesi tükendi.|Without timely storm avoidance, drones collided with storm domes or ran out of flight steps before reaching all 4 beacons.",
        alternatives: ["Sensör açık + yeterli kaçınma yarıçapı (1.25–1.80 m) + paralel görev paylaşımı gerekti.|It required sensor on + safe avoidance radius (1.25–1.80 m) + parallel dispatch.", "Gerçek uçuş fiziğinde kararlar doğrudan rota ve çarpışmayı belirler.|Real rescue physics directly tied student choices to paths and collisions."],
        incomplete: "Zamanlayıcı bitmeden durdurulduğu için.|Because a timer stopped early.",
        prompt: "Sensör açık, yarıçap 1.50 m ve tek drone seçtiğinde neden yine 4/4 çıkmadı?|With sensor on and 1.50 m radius, why did 'single drone' still miss 4/4?",
        pedagogy: "Kararların fiziksel sonuçla nedensel bağını somutlaştırır.|Highlights causal physics linking choices to outcomes."
      },
      {
        id: "L11-Q6", cat: "explore", bloom: "Uygulama|Apply",
        step: "2. Ders · 15 dk Aşama 4 Uygulama|Session 2 · 15 min Phase 4 Practice",
        q: "Aşama 4 'Fırtınada yardım uçuşu' uygulamasında 12 kredi bütçeyi aşmadan 4/4 güvenli teslimatı hangi kombinasyonla başardın?|In Phase 4 'Relief flights in a storm', which combination delivered 4/4 safely within the 12-credit budget?",
        expected: "Dört araç (8 kredi) + Geniş fırtına sensörü (2 kredi) + 55 adımlık pil (2 kredi) = tam 12 kredi; 0 çarpışma ve pil dolmadan 4/4 teslimat.|Four drones (8) + Wide storm sensor (2) + 55-step battery (2) = 12 credits; 4/4 sites delivered with 0 collisions before battery ran out.",
        alternatives: ["Paralel 4 araç + Geniş sensör + Orta (55 adım) pil = 12 kredi.|Parallel 4 drones + Wide sensor + 55-step battery = 12 credits.", "40 adım pil yetmedi, 96 adım pil bütçeyi aştı (14 > 12); 55 adım tam dengeyi sağladı.|40 steps was too short, 96 exceeded budget (14 > 12); 55 hit the exact balance."],
        incomplete: "Tek araç + 96 adımlık pil.|One drone + 96-step battery.",
        prompt: "96 adımlık büyük pil seçince toplam maliyet kaç kredi oldu? 55 adımlık pille son teslimat kaçıncı adımda bitti?|What was total cost with the 96-step battery? At which step did the final drop arrive with the 55-step battery?",
        pedagogy: "Kısıtlı kaynak altında mühendislik optimizasyonu deneyimi sunar.|Provides hands-on constrained engineering optimisation."
      },
      {
        id: "L11-Q7", cat: "analyze", bloom: "Analiz|Analyze",
        step: "2. Ders · 10 dk Deney Rotası|Session 2 · 10 min Inquiry Trail",
        q: "Deney Rotası'nda bir rota 9 dakika sürüyor, drone pili 10 dakika, fakat güvenli iniş için en az 2 dakika yedek zorunlu. Bu uçuş başlatılmalı mı?|In the Inquiry Trail, a route takes 9 min on a 10-min battery while a 2-min landing reserve is mandatory. Should the drone launch?",
        expected: "Hayır; 9 + 2 = 11 dakika gerekir, 10 dakikalık pille 2 dakikalık güvenlik yedeği sağlanamaz. Daha kısa rota veya daha yüksek pil gerekir.|No; 9 + 2 = 11 min needed, so a 10-min battery breaks the 2-min safety reserve. Choose a shorter route or larger battery.",
        alternatives: ["Başlatılmamalı, yalnız 1 dakika yedek kalır ve rüzgârda drone düşebilir.|Do not launch—only 1 min remains and headwinds could down the drone.", "Güvenlik payı (2 dk) ihlal ediliyor, rota kısaltılmalıdır.|Violates the 2-min reserve; shorten the route."],
        incomplete: "Evet, 9 < 10 olduğu için 1 dakika artar.|Yes, 9 < 10 leaves 1 spare minute.",
        prompt: "Dönüşte beklenmedik bir rüzgâr çıkıp süreyi 90 saniye uzatırsa 1 dakikalık pay drone'u kurtarır mı?|If a sudden headwind adds 90 seconds on the return leg, will a 1-minute margin save the drone?",
        pedagogy: "Mühendislikte güvenlik marjı (safety margin) bilincini yerleştirir.|Instils engineering safety-margin thinking."
      },
      {
        id: "L11-Q8", cat: "analyze", bloom: "Analiz|Analyze",
        step: "1. Ders · 15 dk Rehberli Simülasyon|Session 1 · 15 min Guided Simulation",
        q: "Sürü Ölçeği deneyinde 2 drone adayı uzun sürede tararken 14 drone çok daha hızlı taradı. Filoyu sınırsız büyütmek neden her zaman en iyi seçenek değildir?|In Swarm Scale, 14 drones scanned much faster than 2. Why isn't growing a fleet endlessly always the best engineering choice?",
        expected: "Drone sayısı arttıkça maliyet, enerji tüketimi, bakım ihtiyacı ve sıkışık hava sahasında çarpışma riski de yükselir; hız ile kaynak maliyeti dengelenmelidir.|More drones increase purchase cost, battery/energy use, maintenance, and airspace congestion; speed must be balanced against resources.",
        alternatives: ["Maliyet, enerji ve çarpışma yoğunluğu artar.|Cost, energy, and airspace crowding rise.", "Belirli bir sayıdan sonra ekstra drone'un hız kazancı küçülür.|Past a point, extra drones bring diminishing speed gains."],
        incomplete: "Ne kadar çok drone varsa o kadar iyidir, hiç sakıncası yoktur.|More drones are always better with zero downsides.",
        prompt: "Aşama 4'te bütçemiz 12 krediyle sınırlıydı; gerçek hayatta belediyelerin de bütçe ve pil sınırı var mıdır?|In Phase 4 our budget was 12 credits—do real rescue agencies also face budget and battery limits?",
        pedagogy: "Ölçeklendirme ödünleşimlerini (scaling trade-offs) somutlaştırır.|Teaches real-world scaling trade-offs."
      },
      {
        id: "L11-Q9", cat: "analyze", bloom: "Değerlendirme|Evaluate",
        step: "1. Ders · 5 dk Ara Değerlendirme|Session 1 · 5 min Mid-Check",
        q: "12 Hafta Final tasarımında iki öğrenci farklı ama ikisi de geçerli (güvenli ve insan denetimli) sistem mimarileri kurdu: biri daha yüksek sensör hassasiyeti, diğeri daha düşük enerji maliyeti seçti. Bu neyi gösterir?|Two students built different yet valid safe, human-overseen Capstone architectures—one higher precision, one lower cost. What does this show?",
        expected: "Gerçek yapay zekâ mühendisliğinde çoğu zaman tek bir 'ezber doğru' yoktur; güvenlik, etik ve insan denetimi şartlarını koruyan birden fazla savunulabilir çözüm vardır ve her biri farklı ödünleşimler taşır.|Real AI engineering rarely has one lone answer; multiple defensible architectures can meet safety, ethics, and human-oversight standards while balancing different trade-offs.",
        alternatives: ["Mühendislikte farklı önceliklere göre birden fazla doğru tasarım mümkündür.|Multiple valid designs exist depending on priorities.", "Önemli olan her seçimin gerekçesini ve sınırını bilmektir.|What matters is justifying choices and respecting safety bounds."],
        incomplete: "İkisinden biri mutlaka yanlış yapmıştır.|One of the two must be wrong.",
        prompt: "Bir okul projesi düşük bütçeli hafif sistemi, bir afet kurumu yüksek hassasiyetli sistemi neden farklı nedenlerle seçebilir?|Why might a school club choose a low-cost design while a rescue agency picks high-precision sensors?",
        pedagogy: "Mühendislik tasarımında çoğul savunulabilir çözümler kültürünü kazandırır.|Cultivates multi-solution engineering judgment."
      },
      {
        id: "L11-Q10", cat: "transfer", bloom: "Uygulama|Apply",
        step: "2. Ders · 5 dk Tartışma|Session 2 · 5 min Debrief",
        q: "Orman yangını erken uyarı sistemi tasarlamak için 12 haftada öğrendiğin araçlardan üçünü nasıl birleştirirsin?|How would you combine three tools from Weeks 1–12 to design a wildfire early-warning system?",
        expected: "1) Bilgisayarlı görü / ısı-duman sensörüyle (Lab 1) erken duman algılama ve karar eşiği, 2) Drone sürüsüyle (Lab 11) geniş ormanı paralel tarama, 3) Yanlış alarmı eleyip acil ekibi yönlendirmek için insan itfaiye denetimi (Lab 10).|1) Vision/smoke sensing + threshold (Lab 1), 2) Parallel drone swarm patrol (Lab 11), 3) Human firefighter oversight & verification (Lab 10).",
        alternatives: ["Kamera + ses/ısı sensörü + Boids drone sürüsü + insan itfaiye onayı.|Camera + sensor + Boids swarm + human firefighter approval.", "Görmediği sisli/gece testleri + düşük FN eşiği + sürü taraması + insan operatör.|Unseen fog/night tests + low-FN threshold + swarm patrol + human operator."],
        incomplete: "Sadece dil modeliyle yangın söndürürüm.|Just use a language model to put out fire.",
        prompt: "Algılama, koordinasyon ve son karar için hangi laboratuvarlardan birer parça alırsın?|Which labs supply sensing, coordination, and final human approval?",
        pedagogy: "12 haftalık müfredatın bütünsel sistem transferini ölçer.|Assesses holistic transfer across the 12-week curriculum."
      },
      {
        id: "L11-Q11", cat: "transfer", bloom: "Değerlendirme|Evaluate",
        step: "2. Ders · 5 dk Tartışma|Session 2 · 5 min Debrief",
        q: "12 haftalık akademiyi bitirirken bir arkadaşın 'Artık yapay zekâ her kararımızda insanın yerini tamamen alabilir' diyor. En doğru bilimsel yanıtın ne olur?|A friend says, 'AI can now completely replace humans in every decision.' What is the most accurate scientific response?",
        expected: "Yapay zekâ desen tanıma, hız ve tekrarlı analizde çok güçlü bir yardımcıdır; ancak veri önyargısı, yeni durumlar, halüsinasyon ve etik sorumluluk nedeniyle özellikle kritik kararlarda insan yargısı, denetimi ve sorumluluğu vazgeçilmezdir.|AI excels at pattern recognition and speed, yet because of data bias, unseen edge cases, hallucinations, and moral accountability, human judgment and oversight remain indispensable in high-stakes decisions.",
        alternatives: ["Yapay zekâ güçlü bir araçtır ama sorumluluk ve son karar insandadır.|AI is a powerful tool, while accountability and final judgment stay human.", "Her AI sisteminin sınırları ve hata ihtimali vardır; insan denetimi şarttır.|Every AI has limits and failure modes; human oversight is essential."],
        incomplete: "Evet, birkaç yıl içinde insanlara hiç gerek kalmaz.|Yes, humans won't be needed soon.",
        prompt: "12 hafta boyunca gördüğümüz hatalardan (siste fren, halüsinasyon, ödül hilesi, proxy önyargısı) hangileri insan denetimini neden gerekli kılıyor?|Which failures from Weeks 1–12 (fog braking, hallucinations, reward hacking, proxy bias) show why humans stay in the loop?",
        pedagogy: "12 haftalık yapay zekâ okuryazarlığının ana vatandaşlık mesajını özetler.|Summarises the core civic AI-literacy message of the 12-week academy."
      },
      {
        id: "L11-Q12", cat: "transfer", bloom: "Yaratma|Create",
        step: "2. Ders · 5 dk Çıkış Bileti|Session 2 · 5 min Exit Ticket",
        q: "Kendi okulun için akıllı geri dönüşüm ve enerji tasarruf sistemi tasarlıyorsun. 12 haftalık ilkelerle (veri, model, gizlilik, insan denetimi) 4 maddelik proje özeti yaz.|Design a 4-point smart recycling & energy-saving project for your school applying Weeks 1–12 principles (data, model, privacy, human oversight).",
        expected: "1) Veri & Model: 4 malzeme için dengeli ve görmediği testli sensör sınıflandırıcı + boş sınıf ışığı sensörü, 2) Gizlilik: Öğrenci yüzü veya kişisel kimlik kaydetmeme, 3) Test & Adalet: Farklı ışık ve sınıflarda adil test, 4) İnsan Denetimi: Öğrenci çevre kulübünün aylık performans ve hata incelemesi.|1) Data & Model: balanced unseen-tested recycling sensor + empty-room light detector, 2) Privacy: no student faces or IDs recorded, 3) Fair Testing: tested across classrooms and lighting, 4) Human Oversight: monthly student eco-club review.",
        alternatives: ["Dengeli eğitim verisi + kişisel veri toplamama + eşik testi + okul ekibi denetimi.|Balanced data + zero personal data + threshold check + school team oversight.", "Sensörlü geri dönüşüm + enerji tahmini + şeffaf pano + insan kapatma anahtarı.|Sensor recycling + energy monitor + transparent board + manual override."],
        incomplete: "Okulun her yerine yüz tanıyan kameralar koyarım.|Put face-recognition cameras everywhere in school.",
        prompt: "Sınıfta ışık açık kalmış mı diye bakmak için öğrencilerin yüzünü kaydetmeye gerçekten gerek var mı?|Do you really need to record students' faces just to check if a classroom light was left on?",
        pedagogy: "Öğrencinin 12 haftalık birikimini kendi okul projesine dönüştüren bitirme sorusu.|Capstone transfer connecting all 12 weeks to students' own school."
      }
    ],
    misconceptions: [
      {
        id: "L11-M1",
        belief: "Sürüdeki her drone'u tek bir 'patron bilgisayar' veya lider drone uzaktan adım adım yönlendirir.|One central boss or leader drone micromanages every drone's move.",
        cause: "Düzenli ortak hareketin mutlaka merkezi komuta gerektirdiği sezgisi.|Assuming coordinated order requires central command.",
        truth: "Boids sürü zekâsında her ajan yalnızca yakın komşularına bakarak 3 yerel kuralı uygular; düzen merkeziyetsiz olarak kendiliğinden doğar.|In Boids, each agent follows 3 local neighbour rules; order emerges without central control.",
        probe: "10'lu sürüden bir drone arızalanıp çıkarsa diğer 9 drone duruyor mu, uçmaya devam mı ediyor?|If 1 drone drops out of a 10-drone swarm, do the other 9 stop or keep flying?",
        fix: "3B Eko-Ada Sürü Kuralları ve Final Düellosu'nda merkeziyetsiz sürüyü tek drone ile karşılaştırın.|Compare the decentralised swarm against a solo drone in Boids and Grand Duel."
      },
      {
        id: "L11-M2",
        belief: "Sürü uyumu yüzdesi yüksekse uçuş otomatik olarak güvenlidir.|If the swarm harmony percentage is high, the flight is automatically safe.",
        cause: "Tek özet puanın tüm güvenlik kısıtlarını kapsadığını varsayma.|Assuming one score covers all safety constraints.",
        truth: "Düşük Ayrılma değerinde (örn. 30/80/80) sürü sıkışık biçimde aynı yöne gidebilir ama çarpışma riski taşır; uyum ve çarpışma güvenliği ayrı değerlendirilmelidir.|At low Separation (e.g., 30/80/80), drones align tightly yet risk colliding; harmony and safety must be checked separately.",
        probe: "30/80/80 ile 40/80/80 ayarları arasındaki güvenlik farkı nedir?|What is the safety difference between 30/80/80 and 40/80/80?",
        fix: "Sürü Kuralları sekmesinde 30/80/80 ve 40/80/80 ayarlarını karşılaştırıp güvenlik rozetini inceleyin.|Compare 30/80/80 vs. 40/80/80 in the Boids tab."
      },
      {
        id: "L11-M3",
        belief: "Her mühendislik probleminde yalnızca bir tek doğru tasarım vardır.|Every engineering problem has only one single 'right' design.",
        cause: "Çoktan seçmeli sınavlarda tek şıkka alışık olma.|Multiple-choice single-answer habit.",
        truth: "Güvenlik, bütçe, etik ve insan denetimi eşiklerini karşılayan birden fazla savunulabilir sistem mimarisi vardır; her biri farklı ödünleşimler içerir.|Multiple valid architectures can meet safety, budget, ethics, and oversight requirements with different trade-offs.",
        probe: "12 Hafta Final'de 16 farklı geçerli mimari bulunması ne anlama gelir?|What does having 16 passing Capstone architectures mean?",
        fix: "Mimari alıştırmasında iki geçerli tasarımı karşılaştırın.|Compare two valid designs in Architecture practice."
      },
      {
        id: "L11-M4",
        belief: "Drone veya pil sayısını sınırsız artırmak her zaman en iyi sonucu verir.|Adding unlimited drones or giant batteries always yields the best solution.",
        cause: "Bütçe, enerji ve ağırlık kısıtlarını göz ardı etme.|Ignoring real-world budget, energy, and congestion constraints.",
        truth: "Gerçek sistemler bütçe, pil ağırlığı ve hava sahası kısıtları altında çalışır; en iyi tasarım kısıt içinde tüm hedefleri güvenle tamamlayan dengeli tasarımdır.|Real systems face tight budgets and battery/airspace limits; optimal design balances all constraints.",
        probe: "Aşama 4'te en büyük pili (96 adım) 4 araç ve geniş sensörle seçtiğinde bütçeye ne oldu?|In Phase 4, what happened to the 12-credit budget when you chose 4 drones + wide sensor + 96-step battery?",
        fix: "Aşama 4 'Fırtınada yardım uçuşu' bütçe tablosunda 14 kredi (bütçe aşımı) ile 12 kredi (4/4 başarı) çözümünü kıyaslayın.|Compare 14 credits (over budget) vs. 12 credits (4/4 pass) in Phase 4."
      },
      {
        id: "L11-M5",
        belief: "Çok gelişmiş bir akıllı sistemde artık insan denetimine gerek kalmaz.|An advanced smart AI system no longer needs human oversight.",
        cause: "Otonomi kavramını 'tamamen insansız ve hatasız' sanma.|Equating autonomy with infallible human-free operation.",
        truth: "Beklenmedik hava, sensör arızası, etik ikilem ve sorumluluk nedeniyle her kritik sistemde insan izleme ve müdahale (acil durdurma/onay) yetkisi zorunludur.|Unexpected hazards, hardware faults, and moral accountability make human monitoring and override mandatory.",
        probe: "12 Hafta Final mimarisinde insan denetimini kapattığında sistem neden onay almaz?|Why does disabling human oversight fail approval in the 12-Week Capstone?",
        fix: "Mimari alıştırmasında insan denetimini değiştirin. Sonra projenizde hangi kararın insana bırakılacağını tartışın.|Vary human oversight in Architecture practice. Discuss which project decision needs human review."
      }
    ]
  };
})(typeof window !== "undefined" ? window : globalThis);
/*
 * Kodera AI Lab — Phase 5B Printable Worksheets, Separate Answer Keys & 5×4 Rubrics (Labs 0–5)
 * All numbers match real Phase 3 (`koderaInvestigations`) & Phase 4 (`koderaPracticeModels`) outputs.
 */
(function (root) {
  const M = (root.__KODERA_P5_MATERIALS__ = root.__KODERA_P5_MATERIALS__ || {});

  function mkRubric(c1, c2, c3, c4, c5) {
    return [
      { id: "concept", name: "1. Kavramsal Bilgi|1. Conceptual Understanding", levels: c1 },
      { id: "design", name: "2. Deney Tasarlama ve Uygulama|2. Experiment Design & Execution", levels: c2 },
      { id: "analysis", name: "3. Veri Analizi|3. Data Analysis", levels: c3 },
      { id: "evidence", name: "4. Kanıta Dayalı Açıklama|4. Evidence-Based Explanation", levels: c4 },
      { id: "transfer", name: "5. Problem Çözme ve Transfer|5. Problem Solving & Transfer", levels: c5 }
    ];
  }

  // LAB 0 — MODEL ATÖLYESİ
  M[0] = {
    labIdx: 0,
    slug: "training",
    worksheet: {
      title: "Çalışma Kâğıdı · Model Atölyesi|Worksheet · Model Studio",
      objective: "Eğitim–test ayrımını, yanlış etiket ve veri dengesizliği etkisini ve tekil güven ile test doğruluğu farkını kontrollü deneyle incelemek.|Investigate train–test separation, wrong-label and imbalance effects, and confidence vs. accuracy via controlled trials.",
      problem: "Okul geri dönüşüm robotu test bandında neredeyse her nesneye 'plastik' diyor ve metal kutuları kaçırıyor. Hatayı bulup görmediği 6 test nesnesinde 6/6 başarıya ulaşabilir misin?|The school recycling robot calls almost every item 'plastic' and misses metal cans. Can you diagnose the flaw and reach 6/6 on unseen test items?",
      prediction: "Hep 'plastik' diyen aynı robot 10 kutuluk testte 1 metal kutu varken mi, yoksa 8 metal kutu varken mi daha fazla doğru tahmin yapar? Nedenini yaz.|Will an always-plastic robot score higher with 1 metal can or 8 metal cans out of 10? Explain why.",
      steps: [
        "1) Aşama 3 Deney Rotası'nı aç: Metal kutu sayısını A=1 ve B=8 olarak seç, tahminini kaydet ve iki deneyi çalıştır.|1) Open Phase 3 Inquiry Trail: set Metal cans A=1 and B=8, log prediction, and run both trials.",
        "2) Aşama 4 'Robotun hatasını bul' uygulamasını aç: Önce başlangıç ayarında (1 metal, yanlış etiket açık) görmediği 6 test nesnesinden kaçının doğru çıktığını yaz.|2) Open Phase 4 'Debug the sorter': record how many of 6 unseen items pass at defaults (1 metal, wrong label on).",
        "3) Yalnızca metal sayısını 4 yap, sonucu kaydet; sonra yanlış etiketi düzelt (Kapalı) ve 6/6 sonucunu kontrol et.|3) Raise metals to 4 and log the score; then fix the wrong label (Off) and verify 6/6."
      ],
      tableHeaders: ["Deney / Ayar|Trial / Setting", "Metal Sayısı|Metal Count", "Yanlış Etiket|Wrong Label", "Doğru Tahmin|Correct Score", "Kısa Gözlem|Observation"],
      tableRows: [
        "Aşama 3 · Deney A (10 kutu)|Phase 3 · Trial A (10 cans)",
        "Aşama 3 · Deney B (10 kutu)|Phase 3 · Trial B (10 cans)",
        "Aşama 4 · Başlangıç|Phase 4 · Default",
        "Aşama 4 · Yalnız 4 Metal|Phase 4 · Only 4 Metals",
        "Aşama 4 · 4 Metal + Temiz Etiket|Phase 4 · 4 Metals + Clean Label"
      ],
      abPrompt: "A (1 metal) ve B (8 metal) deneylerini karşılaştır: Robotun modeli değişti mi, yoksa test seti mi değişti?|Compare Trial A (1 metal) and B (8 metals): did the robot change, or did the test distribution?",
      chart: {
        title: "Hep 'Plastik' Diyen Robotun 10 Kutuda Doğru Tahmin Sayısı|Correct Predictions (out of 10) for Always-Plastic Robot",
        unit: "doğru|correct",
        max: 10,
        bars: [{ lbl: "1 metal|1 metal", val: 9 }, { lbl: "4 metal|4 metals", val: 6 }, { lbl: "8 metal|8 metals", val: 2 }],
        question: "Grafiğe göre metal kutu sayısı 1'den 8'e çıktığında doğru tahmin kaç azaldı? Bu grafik genel doğruluk hakkında ne uyarır?|From the chart, by how much did correct predictions drop from 1 to 8 metals? What warning does this give about overall accuracy?"
      },
      openQuestions: [
        "Bir cam şişeye model '%94 plastik' tahmini yaptı. Yüksek güven puanı neden doğru cevap garantisi değildir?|The model predicted '94% plastic' on a glass bottle. Why does high confidence not guarantee truth?",
        "Siluet (sadece dış şekil) yerine renk/doku sensörüne geçmek hangi karışıklığı azalttı?|Which confusion decreased when switching from silhouettes to colour/texture sensors?"
      ],
      transfer: "Okul kantininde meyve tanıyan kamera yalnızca kırmızı elmalarla eğitildi. Yeşil elma geldiğinde yaşanacak sorunu ve veri toplama çözümünü yaz.|A cafeteria fruit camera was trained only on red apples. Describe what happens with green apples and how to fix the dataset.",
      selfChecks: [
        "Eğitim verisi ile görmediği test verisinin farkını açıklayabiliyorum.|I can explain the split between training data and unseen test data.",
        "Yanlış etiketin ve sınıf dengesizliğinin sonuçlara etkisini deneyle gösterebiliyorum.|I can show experimentally how wrong labels and imbalance cause errors.",
        "Tek nesne güven puanı ile genel doğruluğu birbirinden ayırabiliyorum.|I can separate single-item confidence from overall test accuracy."
      ],
      exitTicket: "Çıkış Bileti: 'Daha çok veri her zaman daha iyi model yapar' iddiası neden eksiktir? Bir cümleyle kanıt ver.|Exit Ticket: Why is 'More data always makes a better model' incomplete? Give one sentence of evidence."
    },
    answerKey: {
      expectedTable: [
        ["Aşama 3 · Deney A (1 metal)|Phase 3 · Trial A (1 metal)", "9 / 10 doğru (10 − 1 = 9)|9 / 10 correct (10 − 1 = 9)"],
        ["Aşama 3 · Deney B (8 metal)|Phase 3 · Trial B (8 metals)", "2 / 10 doğru (10 − 8 = 2)|2 / 10 correct (10 − 8 = 2)"],
        ["Aşama 4 · Başlangıç (1 metal, yanlış etiket)|Phase 4 · Default (1 metal, wrong label)", "3 / 6 doğru (tüm metaller yanlış)|3 / 6 correct (all metals missed)"],
        ["Aşama 4 · 4 metal, yanlış etiket açık|Phase 4 · 4 metals, wrong label on", "< 6 / 6 (yanlış etiket komşu oylamasını bozar)|< 6 / 6 (mislabelled point corrupts neighbour vote)"],
        ["Aşama 4 · 4 metal + yanlış etiket kapalı|Phase 4 · 4 metals + clean labels", "6 / 6 doğru (100% görmediği test)|6 / 6 correct (100% unseen test)"]
      ],
      calculations: "Aşama 3 formülü: Doğru tahmin = 10 − metal sayısı (1→9, 4→6, 8→2). Aşama 4'te 3-en yakın komşu oylaması görmediği 6 test nesnesi [13, 32, 41, 57, 70, 89] üzerinde çalışır; hem 4 metal hem temiz etiketle 6/6 sağlanır.|Phase 3 formula: correct = 10 − metals (1→9, 4→6, 8→2). Phase 4 runs 3-NN voting over 6 unseen objects [13, 32, 41, 57, 70, 89]; both 4 metals and clean labels are needed for 6/6.",
      abAnswer: "Robotun modeli hiç değişmedi (her zaman plastik diyor); yalnızca testteki metal oranı arttığı için robotun metali tanımadığı ortaya çıktı.|The robot stayed identical (always predicting plastic); increasing the test metal share exposed its blind spot.",
      chartAnswer: "Doğru tahmin 9'dan 2'ye (7 adet) düştü. Dengesiz test setlerinde yüksek genel doğruluk bir sınıfın tamamen kaçırıldığını gizleyebilir.|Correct predictions fell from 9 to 2 (a drop of 7). High overall accuracy on skewed tests hides missing an entire class.",
      openAnswers: [
        "Güven puanı yalnızca o nesnenin eğitimdeki örüntülere benzerliğidir; eğitim eksik veya yanlış etiketliyse model yüksek güvenle yanılabilir.|Confidence reflects similarity to training patterns; flawed or biased training creates confident mistakes.",
        "Benzer dış şekle (siluete) sahip plastik ve cam şişeler, renk/parlaklık ve doku bilgisi eklenince daha iyi ayrıldı.|Similarly shaped plastic and glass bottles separated better once colour/shine and texture were added."
      ],
      transferAnswer: "Kamera yeşil elmayı tanımayabilir veya armut/kivi ile karıştırabilir. Çözüm: Farklı renk, çeşit ve ışıkta dengeli elma örnekleri toplayıp görmediği test setinde doğrulamak.|It may miss green apples or confuse them with pears. Fix: collect balanced colours/lighting and verify on an unseen test split.",
      alternatives: [
        "A/B sorusunda 'Metal oranı artınca robotun hep plastik tahmini daha çok yanıldı' ifadesi tam puan alır.|Accept 'As metal share grew, always guessing plastic failed more often.'",
        "Çıkış biletinde 'Yanlış etiketli veya dengesiz 500 örnek, temiz 80 örnekten kötü olabilir' ifadesi tam puan alır.|Accept '500 mislabelled or imbalanced samples can perform worse than 80 clean balanced ones.'"
      ],
      partialCredit: "Sayısal sonuç doğru ama neden-sonuç açıklaması eksikse yarım puan (1/2); yalnızca bir değişkenin (örn. yalnız metal sayısı) etkisini yazıp yanlış etiketi unuttuysa kısmi puan verin.|Award half credit (1/2) for correct numbers without causal reasoning, or when noting only class balance while omitting label accuracy."
    },
    rubric: mkRubric(
      [
        "Eğitim ve test verisini karıştırır; güven puanını kesin doğruluk sanır.|Confuses training with test data; treats confidence as guaranteed truth.",
        "Eğitim/test ayrımını kısmen tanımlar ancak veri dengesizliği etkisini tam bağlayamaz.|Partially defines train/test split but loosely connects imbalance effects.",
        "Eğitim–test ayrımını, etiket etkisini ve güven–doğruluk farkını doğru açıklar.|Accurately explains train/test split, label impact, and confidence vs. accuracy.",
        "Tüm kavramları sınıf bazlı yakalama ve görmediği genelleme ilişkisiyle örnekleyerek açıklar.|Explains all concepts deeply with per-class recall and unseen generalisation."
      ],
      [
        "Ayarları rastgele değiştirir; A/B tablosunu doldurmadan geçer.|Changes controls randomly without logging A/B trials.",
        "Deneyleri yürütür ancak birden fazla ayarı aynı anda değiştirir.|Runs trials but changes multiple controls simultaneously.",
        "Tek değişken kuralıyla A/B deneyini ve Aşama 4 hata ayıklamasını (6/6) tamamlar.|Follows single-variable control and completes Phase 4 debugging (6/6).",
        "Sistematik A/B planı kurar; her adımın görmediği test etkisini eksiksiz kaydeder.|Designs systematic A/B tests and documents unseen-test impact at every step."
      ],
      [
        "Grafikteki sayıları yanlış okur veya tek sayıya bakarak geneller.|Misreads chart values or overgeneralises from one aggregate score.",
        "Grafikteki düşüşü (9→2) okur ama dağılım etkisini yorumlamakta zorlanır.|Reads the 9→2 drop but struggles to interpret class distribution effects.",
        "Grafik düşüşünü doğru hesaplar ve sınıf bazlı hatayı sayısal kanıtla raporlar.|Accurately computes chart change and reports per-class errors.",
        "Grafik ve 3-NN komşu oylarını birleştirerek doğruluk paradoksunu matematiksel yorumlar.|Combines chart trends and 3-NN votes to explain the accuracy paradox."
      ],
      [
        "Açıklama kanıta dayanmaz ('robot bozuldu' gibi yüzeysel yargı).|Explanations lack evidence ('the robot broke').",
        "Kısmi gözlem sunar ama sayısal deney verisine referans vermez.|Provides partial observations without citing trial numbers.",
        "Modelin neden yanıldığını ve nasıl düzeldiğini kendi deney sayılarıyla savunur.|Justifies failure and fix using own logged trial numbers.",
        "Hem veri kalitesi hem özellik seçimi hem güven puanı için çok yönlü kanıt zinciri kurar.|Builds a multi-evidence argument spanning data quality, features, and confidence."
      ],
      [
        "Bilgiyi yeni bir günlük probleme (meyve/bitki) aktaramaz.|Cannot transfer concepts to a new problem.",
        "Yeni problemde yalnızca 'daha çok fotoğraf ekle' gibi genel öneri verir.|Offers only generic advice ('add more photos') on new cases.",
        "Yeni problem için dengeli sınıf, doğru etiket ve ayrı test seti önerir.|Proposes balanced classes, clean labels, and a held-out test split.",
        "Farklı ışık/koşullar ve adil karşılaştırma protokolü içeren eksiksiz veri planı tasarlar.|Designs a complete data protocol covering lighting variety and fair benchmarks."
      ]
    )
  };

  // LAB 1 — OTONOM ŞEHİR
  M[1] = {
    labIdx: 1,
    slug: "city",
    worksheet: {
      title: "Çalışma Kâğıdı · Otonom Şehir|Worksheet · Autonomous City",
      objective: "Model tahmini ile fren karar eşiği ayrımını, hava koşullarının algılamaya etkisini ve yanlış pozitif/negatif ödünleşimini sınamak.|Test model prediction vs. braking threshold, weather effects on vision, and false-positive vs. false-negative trade-offs.",
      problem: "Otonom bir okul servisi 8 yaya geçidinde hiçbir engeli kaçırmadan (0 FN) ve en fazla 1 gereksiz frenle (≤1 FP) ilerlemek istiyor. Bu hedef hangi hava koşulunda mümkün, yoğun siste neden imkânsız?|An autonomous bus aims for 0 missed obstacles and ≤1 false brake across 8 crossings. In which weather is this possible, and why does heavy fog fail?",
      prediction: "5 dur levhasının puanları 42, 58, 70, 81, 92. Fren eşiğini 40'tan 85'e çıkarırsan araç daha fazla mı yoksa daha az mı durur? Tahminini yaz.|Five stop signs score 42, 58, 70, 81, 92. If threshold rises from 40 to 85, will the bus stop more or fewer times? Explain.",
      steps: [
        "1) Aşama 3 Deney Rotası'nda fren eşiğini A=40 ve B=85 seçip durma sayılarını kaydet.|1) In Phase 3 Inquiry Trail, test braking thresholds A=40 and B=85 and log stops.",
        "2) Aşama 4 'Sisli yolda fren kararı' uygulamasında önce Yoğun Sis seçip eşiği 40, 60 ve 75'te dene; FP (gereksiz fren) ve FN (kaçırılan engel) sayılarını yaz.|2) In Phase 4 'Braking in fog', keep Heavy Fog on and test thresholds 40, 60, and 75; record FP and FN.",
        "3) Hava durumunu Açık Hava yapıp 0 FN ve ≤1 FP sağlayan eşiği (ör. 54) bul.|3) Switch weather to Clear and find a threshold (e.g., 54) reaching 0 FN and ≤1 FP."
      ],
      tableHeaders: ["Deney / Hava|Trial / Weather", "Fren Eşiği|Threshold", "Gereksiz Fren (FP)|False Brakes (FP)", "Kaçırılan Engel (FN)|Missed Obstacles (FN)", "Hedef Geçti mi?|Goal Passed?"],
      tableRows: [
        "Aşama 3 · Eşik 40 (5 dur levhası)|Phase 3 · Threshold 40 (5 signs)",
        "Aşama 3 · Eşik 85 (5 dur levhası)|Phase 3 · Threshold 85 (5 signs)",
        "Aşama 4 · Yoğun Sis · Eşik 60|Phase 4 · Heavy Fog · Threshold 60",
        "Aşama 4 · Yoğun Sis · Eşik 38|Phase 4 · Heavy Fog · Threshold 38",
        "Aşama 4 · Açık Hava · Eşik 54|Phase 4 · Clear Weather · Threshold 54"
      ],
      abPrompt: "Eşik 40 ve 85 denemelerinde kamera yeniden eğitildi mi, yoksa aynı puanlara farklı karar kuralı mı uygulandı?|Between thresholds 40 and 85, was the camera retrained, or did a different decision rule act on the same scores?",
      chart: {
        title: "5 Dur Levhasında (42, 58, 70, 81, 92) Fren Eşiği vs. Durma Sayısı|Braking Threshold vs. Stops Across 5 Stop Signs (42..92)",
        unit: "durma|stops",
        max: 5,
        bars: [{ lbl: "Eşik 40|Thr 40", val: 5 }, { lbl: "Eşik 65|Thr 65", val: 3 }, { lbl: "Eşik 85|Thr 85", val: 1 }],
        question: "Eşik 85'e çıkarıldığında kaç dur levhası kaçırıldı? Bu güvenlik açısından hangi hata türüdür (FP mi, FN mi)?|At threshold 85, how many stop signs were missed? Is this error FP or FN?"
      },
      openQuestions: [
        "Model 'Dur' tahminini %62 güvenle verdi, fren eşiği %70'te. Araç neden durmaz?|The model predicted 'Stop' at 62% confidence while threshold is 70%. Why does the bus keep going?",
        "Yoğun siste neden hiçbir tek eşik 0 FN ve ≤1 FP koşulunu sağlayamıyor? Araç böyle havada ne yapmalıdır?|Why can no single threshold achieve 0 FN and ≤1 FP in heavy fog? What should the vehicle do instead?"
      ],
      transfer: "Hastane koridorunda ilaç taşıyan otonom robot loş ışık ve kalabalıkla karşılaşıyor. Sensör, eşik ve hız için 2 güvenlik kuralı yaz.|An autonomous hospital robot faces dim, crowded halls. Write 2 safety rules covering sensors, threshold, and speed.",
      selfChecks: [
        "Model tahmini ile fren karar eşiği arasındaki farkı gösterebiliyorum.|I can separate model prediction from the braking threshold.",
        "Yanlış pozitif (FP) ve yanlış negatif (FN) sayılarını tablodan hesaplayabiliyorum.|I can count false positives (FP) and false negatives (FN) from data.",
        "Kötü hava koşullarında yalnızca eşik ayarlamanın sınırlarını açıklayabiliyorum.|I can explain why threshold tuning alone cannot solve heavy fog."
      ],
      exitTicket: "Çıkış Bileti: Trafikte 1 gereksiz fren (FP) ile 1 kaçırılan yaya (FN) arasındaki güvenlik farkını bir cümlede özetle.|Exit Ticket: Summarise in one sentence the safety difference between 1 false brake (FP) and 1 missed pedestrian (FN)."
    },
    answerKey: {
      expectedTable: [
        ["Aşama 3 · Eşik 40|Phase 3 · Threshold 40", "5 / 5 durma (0 FN)|5 / 5 stops (0 FN)"],
        ["Aşama 3 · Eşik 85|Phase 3 · Threshold 85", "1 / 5 durma (4 dur levhası kaçırıldı!)|1 / 5 stops (4 stop signs missed!)"],
        ["Aşama 4 · Yoğun Sis · Eşik 60|Phase 4 · Heavy Fog · Threshold 60", "FP = 1, FN = 2 (Başarısız)|FP = 1, FN = 2 (Fail)"],
        ["Aşama 4 · Yoğun Sis · Eşik 38|Phase 4 · Heavy Fog · Threshold 38", "FP = 3, FN = 0 (Başarısız — FP > 1)|FP = 3, FN = 0 (Fail — FP > 1)"],
        ["Aşama 4 · Açık Hava · Eşik 54|Phase 4 · Clear Weather · Threshold 54", "FP = 0, FN = 0 (Başarılı ✓)|FP = 0, FN = 0 (Pass ✓)"]
      ],
      calculations: "Aşama 3: [42,58,70,81,92] için ≥40 → 5, ≥65 → 3, ≥85 → 1. Aşama 4 açık havada engeller [93,79,67,54], boş yollar [45,34,22,12] olduğundan 46–54 arası tüm eşikler 0 FP & 0 FN verir. Yoğun siste (±16) engeller [77,63,51,38], boş yollar [61,50,38,28] olur ve 38..61 aralığı çakışır.|Phase 3 counts ≥40 (5), ≥65 (3), ≥85 (1). In Phase 4 clear weather obstacles [93,79,67,54] separate cleanly from empty road [45,34,22,12] at threshold 46–54. In heavy fog (±16) obstacles [77,63,51,38] overlap empty road [61,50,38,28].",
      abAnswer: "Kamera hiç değişmedi; aynı 5 puana farklı karar eşikleri uygulandı.|The camera did not change; different decision thresholds were applied to identical scores.",
      chartAnswer: "4 dur levhası (42, 58, 70, 81) kaçırıldı. Gerçek bir engeli kaçırmak yanlış negatiftir (FN).|4 stop signs were missed—this is a false negative (FN).",
      openAnswers: [
        "Tahmin doğru olsa bile %62 < %70 olduğu için karar kuralı freni tetiklemez.|Even with a right prediction, 62% < 70% fails to trigger the brake rule.",
        "Siste en düşük engel (38) en yüksek boş yoldan (61) küçüktür; iki grup çakıştığından tek eşik yetmez. Araç hız düşürmeli, radar/LiDAR kullanmalı veya kontrolü insana devretmelidir.|In fog the lowest obstacle (38) falls below the highest clear crossing (61); overlapping ranges demand slower speed, radar/LiDAR, or human takeover."
      ],
      transferAnswer: "Kamera + yakınlık sensörü birlikte kullanmak, loş koridorda hızı düşürmek ve belirsiz engelde güvenli duruş yapmak.|Pair camera with proximity sensors, reduce speed in dim areas, and stop safely when uncertain.",
      alternatives: [
        "Açık havada 46 ile 54 arasındaki herhangi bir tam sayı eşiği (örn. 50) de 0 FP & 0 FN ile tam puan alır.|Any clear-weather threshold from 46 to 54 also yields 0 FP & 0 FN."
      ],
      partialCredit: "Siste imkânsızlığı deneyle gösterip sayısal çakışmayı yazamayan öğrenciye 1.5/2; FP ve FN terimlerini ters çevirene yarım puan verin.|Give 1.5/2 if impossibility is shown without stating numeric overlap; half credit if FP/FN labels are swapped."
    },
    rubric: mkRubric(
      [
        "Tahmin ile fren kararını tek işlem sanır; FP/FN farkını ayırt edemez.|Treats prediction and braking as one step; confuses FP and FN.",
        "Eşik fikrini bilir ancak FP/FN güvenlik farkını eksik açıklar.|Understands thresholds but loosely explains FP vs. FN safety impact.",
        "Algılama tahmini, fren eşiği ve FP/FN ayrımını doğru tanımlar.|Clearly separates perception, threshold action, and FP vs. FN.",
        "Hava kaynaklı sinyal çakışmasını ve operasyonel sınır kavramını net açıklar.|Explains weather-induced signal overlap and operational safety bounds."
      ],
      [
        "Hava ve eşiği sistematik kaydetmez.|Does not log weather and threshold combinations systematically.",
        "Yalnız bir hava koşulunda eşik dener.|Tests thresholds in only one weather condition.",
        "Siste ve açık havada farklı eşikleri deneyip 0 FN & ≤1 FP çözümünü bulur.|Tests fog and clear weather systematically and finds the clear-weather pass.",
        "Drift ve hava koşullarını kontrollü kıyaslayıp güvenli eşik penceresini belirler.|Tests weather and drift systematically to map the safe threshold window."
      ],
      [
        "FP ve FN sayılarını tablodan yanlış sayar.|Miscounts FP and FN from the 8-crossing table.",
        "Sayıları doğru sayar ama iki grubun çakıştığını fark etmez.|Counts correctly yet misses why distributions overlap.",
        "Açık havada 46–54 ayrımını ve siste 38..61 çakışmasını veriden çıkarır.|Identifies the 46–54 clear margin and 38..61 fog overlap from data.",
        "Farklı hava/eşik senaryolarında hata ödünleşimini sayısal karşılaştırmayla sunar.|Compares FP/FN trade-offs quantitatively across weather conditions."
      ],
      [
        "Siste başarısızlığı uygulama hatasına bağlar.|Blames the app instead of signal overlap in fog.",
        "'Sis zorlaştırıyor' der ama veri kanıtı göstermez.|Says 'fog makes it harder' without citing signal values.",
        "Eşik değişiminin FP ve FN'yi ters yönde nasıl etkilediğini kanıtla açıklar.|Explains with data why threshold shifts trade FP against FN.",
        "Tek sensör sınırını veri çakışmasıyla kanıtlayıp çoklu sensör gereğini savunur.|Uses overlap evidence to justify multi-sensor or human fallback."
      ],
      [
        "Yeni güvenlik senaryosuna çözüm üretemez.|Cannot propose rules for a new safety scenario.",
        "Yalnızca eşiği değiştirmekle yetinen tek yönlü öneri sunar.|Suggests only tweaking the threshold.",
        "Yeni senaryoda sensör, hız ve güvenli duruş ilkelerini birleştirir.|Combines sensors, speed limits, and safe stopping in a new setting.",
        "Veri çeşitliliği, yedek sensör ve insan denetimi içeren kapsamlı güvenlik planı kurar.|Designs a layered safety plan with diverse data, backup sensors, and human oversight."
      ]
    )
  };

  // LAB 2 — DİL MODELİNİN İÇİNDE
  M[2] = {
    labIdx: 2,
    slug: "llm",
    worksheet: {
      title: "Çalışma Kâğıdı · Dil Modelinin İçinde|Worksheet · Inside an LLM",
      objective: "Sonraki sözcük olasılığı, bağlam etkisi, halüsinasyon ve güncel kaynakla doğrulama (RAG) adımlarını deneyle incelemek.|Investigate next-word probability, context effects, hallucinations, and RAG verification with current sources.",
      problem: "Bir okul sohbet botu şenlik tarihini tahmin ederken örnek sayısına bakıp 'Cumartesi' diyor, oysa güncel okul takviminde başka bir gün yazıyor. Tahmin ile kanıt arasındaki farkı nasıl ayırırsın?|A school chatbot predicts 'Saturday' by counting old examples while the current calendar says another day. How do you separate prediction from evidence?",
      prediction: "3 Cumartesi örneğine karşı Cuma örnekleri 1'den 9'a çıkarsa Cuma olasılığı nasıl değişir? Bu değişim şenliğin gerçek tarihini değiştirir mi?|With 3 Saturday examples, how does Friday probability change as Friday examples rise from 1 to 9? Does that change the real fair date?",
      steps: [
        "1) Aşama 3 Deney Rotası'nda Cuma örneklerini A=1 ve B=9 olarak çalıştırıp olasılık yüzdelerini tabloya yaz.|1) Run Phase 3 Inquiry Trail with Friday examples A=1 and B=9; log both percentages.",
        "2) Aşama 4 'Tahminden kanıta' uygulamasında Robotik Kulübü'nü seç: Önce bağlam kapalı, sonra bağlam açık oy sayılarını kaydet.|2) In Phase 4 'From prediction to evidence', select Robotics Club and record votes without context vs. with context.",
        "3) Kaynak seçimi adımında eski duyuruyu değil güncel takvimi açarak gerçek etkinlik gününü doğrula.|3) In the retrieval step, select the current calendar (not the outdated notice) to verify the real event day."
      ],
      tableHeaders: ["Deney / Aşama|Trial / Step", "Bağlam / Örnekler|Context / Samples", "Cuma Oyu / %|Friday Votes / %", "Cumartesi Oyu / %|Saturday Votes / %", "Gerçek Kanıt Günü|Verified Calendar Day"],
      tableRows: [
        "Aşama 3 · Deney A (1 Cuma, 3 Cmt)|Phase 3 · Trial A (1 Fri, 3 Sat)",
        "Aşama 3 · Deney B (9 Cuma, 3 Cmt)|Phase 3 · Trial B (9 Fri, 3 Sat)",
        "Aşama 4 · Robotik (Bağlam Kapalı)|Phase 4 · Robotics (No Context)",
        "Aşama 4 · Robotik (Bağlam Açık)|Phase 4 · Robotics (With Context)",
        "Aşama 4 · Güncel Takvim Kanıtı|Phase 4 · Current Calendar Source"
      ],
      abPrompt: "Cuma olasılığı %25'ten %75'e çıktığında gerçek şenlik günü değişti mi? Neden?|When Friday probability rose from 25% to 75%, did the real fair date change? Why?",
      chart: {
        title: "3 Cumartesi Örneğine Karşı Cuma Örnek Sayısı ve Olasılık (%)|Friday Probability (%) vs. Friday Example Count (with 3 Saturday Examples)",
        unit: "%",
        max: 100,
        bars: [{ lbl: "1 Cuma|1 Fri", val: 25 }, { lbl: "3 Cuma|3 Fri", val: 50 }, { lbl: "9 Cuma|9 Fri", val: 75 }],
        question: "Grafikte Cuma örnekleri 3'ten 9'a (3 katına) çıktığında olasılık neden %100 olmadı?|Why didn't Friday probability reach 100% when Friday examples tripled from 3 to 9?"
      },
      openQuestions: [
        "Okul arşivinde 'Kütüphane hafta içi 16:00'da kapanır' yazıyor ama hafta sonu geçmiyor. 'Pazar açıktır' iddiasını nasıl etiketlersin? Neden?|The archive says 'Closes at 16:00 weekdays' and omits weekends. How should 'Open Sunday' be labelled, and why?",
        "RAG (kaynak getirme) kullanan bir bot eski tarihli bir duyuruyu getirirse ne olur?|What happens if a RAG bot retrieves an outdated announcement?"
      ],
      transfer: "Tarih ödevi için sohbet botundan aldığın bir yıl ve antlaşma bilgisini teslim etmeden önce nasıl doğrularsın?|How should you verify a historical year and treaty summary given by a chatbot before turning in homework?",
      selfChecks: [
        "Dil modelinin sonraki sözcüğü olasılıkla seçtiğini açıklayabiliyorum.|I can explain that language models choose next tokens by probability.",
        "Yüksek olasılığın doğruluk garantisi olmadığını (halüsinasyon) örnekleyebiliyorum.|I can give an example showing high probability does not guarantee truth.",
        "Desteklenen, çelişen ve kanıtı yetersiz iddiaları ayırabiliyorum.|I can separate supported, contradicted, and insufficient-evidence claims."
      ],
      exitTicket: "Çıkış Bileti: 'RAG kullanılırsa dil modeli asla hata yapmaz' sözündeki eksikliği bir cümleyle açıkla.|Exit Ticket: Explain in one sentence what is flawed in 'With RAG, a language model can never make mistakes.'"
    },
    answerKey: {
      expectedTable: [
        ["Aşama 3 · Deney A (1 Cuma, 3 Cmt)|Phase 3 · Trial A (1 Fri, 3 Sat)", "1/4 = %25 Cuma · %75 Cumartesi|1/4 = 25% Fri · 75% Sat"],
        ["Aşama 3 · Deney B (9 Cuma, 3 Cmt)|Phase 3 · Trial B (9 Fri, 3 Sat)", "9/12 = %75 Cuma · %25 Cumartesi|9/12 = 75% Fri · 25% Sat"],
        ["Aşama 4 · Robotik (Bağlam Kapalı)|Phase 4 · Robotics (No Context)", "3 Cuma vs. 4 Cumartesi (Cumartesi önde)|3 Fri vs. 4 Sat (Saturday leads)"],
        ["Aşama 4 · Robotik (Bağlam Açık)|Phase 4 · Robotics (With Context)", "2 Cuma vs. 1 Cumartesi (Cuma önde)|2 Fri vs. 1 Sat (Friday leads)"],
        ["Aşama 4 · Güncel Takvim (Robotik)|Phase 4 · Current Calendar (Robotics)", "Güncel belge: Salı (gün indeksi 2) ✓|Current doc: Tuesday (day index 2) ✓"]
      ],
      calculations: "Aşama 3 formülü: %Cuma = 100 × n / (n + 3) → n=1: %25, n=3: %50, n=9: %75. Aşama 4 korpusunda 7 örnek vardır (3 Robotik: 2 Cuma, 1 Cmt; 4 Tiyatro: 1 Cuma, 3 Cmt). Bağlamsız toplam [3, 4], Robotik bağlamıyla [2, 1]; ancak güncel takvimde Robotik Salı günündedir (tahminden farklı!).|Phase 3: 100·n/(n+3) → 25%, 50%, 75%. Phase 4 corpus has 7 rows; unconditioned votes [3,4], Robotics context [2,1], yet the current calendar shows Tuesday (different from both!).",
      abAnswer: "Hayır; şenliğin gerçek tarihi değişmedi, yalnızca modelin saydığı metin örneklerindeki oran değişti.|No; the real fair date did not change—only the frequency ratio in training examples changed.",
      chartAnswer: "Çünkü havuzda hâlâ 3 Cumartesi örneği vardır (9 / 12 = %75; %25 Cumartesi kalır).|Because 3 Saturday examples still remain in the pool (9 / 12 = 75%, leaving 25% Saturday).",
      openAnswers: [
        "'Kanıt yetersiz' — çünkü belge Pazar gününden hiç söz etmiyor; ne destekliyor ne çelişiyor.|'Insufficient evidence'—the document is silent on Sunday, neither supporting nor contradicting it.",
        "RAG getirilen belgeye dayanarak cevapladığı için eski duyurudan yanlış/güncelliğini yitirmiş bir tarih üretebilir.|Because RAG relies on the retrieved file, an outdated flyer still causes an inaccurate answer."
      ],
      transferAnswer: "Tarihi ve maddeleri ders kitabı, ansiklopedi veya güvenilir birincil tarih arşivinden karşılaştırıp teyit ederim.|Verify dates and facts in a textbook, encyclopedia, or trusted primary history source.",
      alternatives: [
        "Tiyatro Kulübü (topic=1) için de güncel takvimde gün Cuma (index 0) çıkar — öğrenci Tiyatro örneğini doldurduysa [1, 3] → Cuma (0) olarak tam puan verin.|For Drama Club (topic=1), context votes are [1, 3] and current calendar is Friday (0); award full credit if completed for Drama."
      ],
      partialCredit: "Olasılık oranlarını doğru hesaplayıp güncel kaynakla tahmin ayrımını yazamayan öğrenciye 1.5/2 verin.|Award 1.5/2 if ratios are correct but the distinction between statistical prediction and verified calendar evidence is missing."
    },
    rubric: mkRubric(
      [
        "Dil modelinin doğruları ansiklopedi gibi bildiğini sanır.|Assumes the language model knows facts like an encyclopedia.",
        "Olasılıkla kelime seçildiğini bilir ama bağlam/sıcaklık etkisini karıştırır.|Knows next-word probability yet confuses context or temperature.",
        "Token, olasılık, bağlam, halüsinasyon ve RAG kavramlarını doğru ayırt eder.|Accurately distinguishes tokens, probability, context, hallucination, and RAG.",
        "Yerel n-gram benzetimi ile büyük LLM farkını ve RAG sınırlarını net yorumlar.|Articulates local n-gram vs. large LLMs and exact limits of RAG."
      ],
      [
        "Aşama 3/4 adımlarını tamamlamaz veya kaynak seçmeden tahmin yürütür.|Skips Phase 3/4 steps or guesses without checking documents.",
        "Deneyi yapar ama eski duyuru ile güncel belge farkını kaçırır.|Runs trials yet overlooks outdated vs. current documents.",
        "Bağlam kapalı/açık karşılaştırmasını yapar ve güncel belgeyle doğru güne ulaşır.|Compares context on/off and verifies the true day from the current calendar.",
        "Her iki kulüp ve sıcaklık ayarıyla sistematik deney kaydı oluşturur.|Systematically logs both clubs, temperature shifts, and archive verifications."
      ],
      [
        "Kesir/yüzde olasılıklarını yanlış hesaplar.|Miscalculates probability ratios and percentages.",
        "Olasılıkları hesaplar ancak %100 olmama nedenini açıklayamaz.|Calculates percentages yet cannot explain why it stays below 100%.",
        "Örnek sayımlarını (3/4, 2/1, %25→%75) doğru okur ve kıyaslar.|Accurately reads and compares frequency counts and percentages.",
        "Koşullu bağlam sayımları ile birincil kaynak çelişkisini eksiksiz analiz eder.|Fully contrasts conditional frequency counts against primary calendar evidence."
      ],
      [
        "'Yüksek olasılık = doğru bilgi' yanılgısını sürdürür.|Holds onto 'high probability = true fact'.",
        "Hata olabileceğini söyler ama kanıt kategorilerini (kanıt yetersiz) ayırmaz.|Notes errors can occur without separating 'insufficient evidence'.",
        "Desteklenen, çelişen ve kanıtı yetersiz durumlarını belgeye dayanarak açıklar.|Justifies supported, contradicted, and insufficient verdicts from sources.",
        "Halüsinasyon ve RAG hata kaynaklarını kendi deney verileriyle tutarlı savunur.|Defends nuanced explanations of hallucinations and RAG limits with trial data."
      ],
      [
        "Sohbet botu çıktısını kontrolsüz kopyalamayı önerir.|Recommends copying chatbot output unchecked.",
        "Genel olarak 'internette ararım' der ama kaynak kalitesini belirtmez.|Says 'search online' without specifying trustworthy sources.",
        "Ödev ve okul duyuruları için birincil kaynakla doğrulama adımı tasarlar.|Designs a primary-source fact-checking routine for homework.",
        "Kaynak gösterme, güncellik ve 'bilgi yok' kuralı içeren sorumlu RAG botu planlar.|Designs a responsible school RAG bot with citations, freshness, and abstention."
      ]
    )
  };

  // LAB 3 — SOSYAL MEDYA ALGORİTMASI
  M[3] = {
    labIdx: 3,
    slug: "social",
    worksheet: {
      title: "Çalışma Kâğıdı · Sosyal Medya Algoritması|Worksheet · Social Media Algorithm",
      objective: "İzleme süresi ve etkileşim sinyallerinin sıralamayı nasıl belirlediğini, filtre balonunu ve çeşitlilik kuralını test etmek.|Test how watch time and signals rank feeds, form filter bubbles, and respond to diversity rules.",
      problem: "İki arkadaş aynı uygulamayı açtığında tamamen farklı tek tip videolar görüyor (filtre balonu). İki profilin akışında da 4 konunun tamamını nasıl görünür kılarsın?|Two friends open the same app and get trapped in completely different single-topic bubbles. How can you make all 4 topics visible in both feeds?",
      prediction: "Şenlik videosunun puanı `izlenen saniye + 5`. İzleme süresi 5 sn'den 25 sn'ye çıkarsa rakip kliplerden (8, 14, 18, 24, 28) kaçını geçer?|The fair video scores `seconds + 5`. As watch time rises from 5 s to 25 s, how many rival clips (8, 14, 18, 24, 28) will it outrank?",
      steps: [
        "1) Aşama 3 Deney Rotası'nda izlenen saniyeyi A=5 ve B=25 seçip geçilen klip sayısını yaz.|1) Run Phase 3 Inquiry Trail at A=5 s and B=25 s and log outranked clips.",
        "2) Aşama 4 'İki profil, iki akış' uygulamasında Çeşitlilik=0 iken Sol ve Sağ akışlarda kaç farklı konu göründüğünü ve en baskın konunun yüzdesini kaydet.|2) In Phase 4 'Two profiles, two feeds' at Diversity=0, record unique topics and top-topic share for Left & Right.",
        "3) Çeşitlilik ayarını artırıp (ör. 3) her iki profilde 4/4 konu görünür olana kadar izleme olaylarını dene.|3) Raise Diversity (e.g., 3) and vary watches until both profiles display 4/4 topics."
      ],
      tableHeaders: ["Deney / Profil|Trial / Profile", "Ayar (Süre / Çeşitlilik)|Setting (Time / Diversity)", "Geçilen Klip / Konu|Outranked / Unique Topics", "Baskın Konu Payı|Top Topic Share", "Gözlem|Observation"],
      tableRows: [
        "Aşama 3 · Deney A (5 sn)|Phase 3 · Trial A (5 s)",
        "Aşama 3 · Deney B (25 sn)|Phase 3 · Trial B (25 s)",
        "Aşama 4 · Sol & Sağ (Çeşitlilik 0)|Phase 4 · Left & Right (Diversity 0)",
        "Aşama 4 · Sol & Sağ (Çeşitlilik 3)|Phase 4 · Left & Right (Diversity 3)"
      ],
      abPrompt: "Çeşitlilik 0 iken iki profil neden neredeyse tek bir konuya kilitlendi, çeşitlilik artınca ne değişti?|Why did both feeds lock onto 1 topic at Diversity 0, and what changed when Diversity increased?",
      chart: {
        title: "İzleme Süresine Göre Geçilen Rakip Klip Sayısı (Puan = sn + 5)|Clips Outranked vs. Watch Time (Score = seconds + 5)",
        unit: "klip|clips",
        max: 5,
        bars: [{ lbl: "5 sn (10p)|5 s (10p)", val: 1 }, { lbl: "15 sn (20p)|15 s (20p)", val: 3 }, { lbl: "25 sn (30p)|25 s (30p)", val: 5 }],
        question: "25 saniye izlenen videoyu izleyicinin kesinlikle çok sevdiğini grafikten söyleyebilir miyiz? Neden?|Can this chart prove that a viewer who watched 25 seconds truly loved the clip? Why?"
      },
      openQuestions: [
        "Bir öğrenci tarihi okumak için videoyu 3 kez tekrar izledi. Algoritma bu sinyali nasıl yanlış yorumlayabilir?|A learner replayed a clip 3 times to read a date. How might the algorithm misread that signal?",
        "Bu laboratuvardaki simülasyon ile gerçek sosyal medya platformları arasındaki temel fark nedir?|What is the key difference between this classroom simulator and real social media platforms?"
      ],
      transfer: "Akışında yalnızca oyun videoları gören bir arkadaşın bilim ve müzik videoları da görmek istiyor. Ona vereceğin 2 pratik öneriyi yaz.|A friend sees only gaming clips and wants science and music too. Write 2 practical steps for them.",
      selfChecks: [
        "İzleme süresi, beğeni ve geçme sinyallerinin sıralamayı nasıl değiştirdiğini açıklayabiliyorum.|I can explain how watch time, likes, and skips shift feed ranking.",
        "Filtre balonunun nasıl oluştuğunu ve çeşitlilik kuralıyla nasıl kırıldığını gösterebiliyorum.|I can show how filter bubbles form and how diversity rules break them.",
        "Aynı davranış sinyalinin farklı insan niyetlerini taşıyabileceğini biliyorum.|I recognise one behavioural signal can reflect different human motives."
      ],
      exitTicket: "Çıkış Bileti: Sağlıklı bir gençlik eğitim video platformu için öneri algoritmasına ekleyeceğin 1 kural yaz.|Exit Ticket: Write 1 ranking rule you would add to a healthy youth learning video platform."
    },
    answerKey: {
      expectedTable: [
        ["Aşama 3 · Deney A (5 sn → puan 10)|Phase 3 · Trial A (5 s → score 10)", "1 / 5 klip geçti (yalnız 8)|1 / 5 clips outranked (only 8)"],
        ["Aşama 3 · Deney B (25 sn → puan 30)|Phase 3 · Trial B (25 s → score 30)", "5 / 5 klip geçti (8, 14, 18, 24, 28)|5 / 5 clips outranked (all 5)"],
        ["Aşama 4 · Çeşitlilik 0 (başlangıç)|Phase 4 · Diversity 0 (initial)", "1 / 4 konu · %100 baskın konu payı (balon!)|1 / 4 topics · 100% dominant share (bubble!)"],
        ["Aşama 4 · Çeşitlilik 3|Phase 4 · Diversity 3", "4 / 4 konu · ~%33 baskın konu payı (dengeli ✓)|4 / 4 topics · ~33% dominant share (balanced ✓)"]
      ],
      calculations: "Aşama 3: puan = saniye + 5 (5→10: 1 klip; 15→20: 3 klip; 25→30: 5 klip). Aşama 4'te tekrar cezası `counts[i] * (0.25 + diversity * 1.5)` ile uygulanır: diversity=0'da her iki profil yalnız 1 konuyu %100 tekrarlar; diversity≥2 ile 4/4 konu açılır (diversity=3'te baskın pay %33).|Phase 3: score = s+5 (1, 3, 5 clips). Phase 4 applies repeat penalty `counts[i]*(0.25 + diversity*1.5)`: at diversity=0 each profile repeats 1 topic 100%; at diversity=3 all 4 topics appear with ~33% top share.",
      abAnswer: "Çeşitlilik 0'da en yüksek puanlı konu hiçbir ceza almadan 12 sıranın tamamını doldurdu; çeşitlilik artınca tekrar eden konu puan kaybedip diğer 3 konuya yer açtı.|At diversity 0 the top topic filled all 12 slots unpenalised; raising diversity penalised repeats so all 3 other topics entered.",
      chartAnswer: "Hayır; grafik yalnızca puan ve sıralamayı gösterir. İzleyici videoyu şaşkınlık, kafa karışıklığı veya yazı okumak için de uzun izlemiş olabilir.|No; the chart only shows ranking score. The viewer might have lingered out of confusion, disbelief, or reading text.",
      openAnswers: [
        "Tekrar izlemeyi 'çok beğendi' diye yorumlayıp aynı konudan çok daha fazla video önerebilir.|It may read replays as strong liking and flood the feed with that topic.",
        "Buradaki araç kavramları şeffafça öğretmek için kurgulanmış küçük bir sınıf modelidir; gerçek platformlar yüzlerce sinyal ve gizli derin ağlar kullanır.|This is a small transparent educational simulator; real platforms combine hundreds of signals and proprietary models."
      ],
      transferAnswer: "1) Bilim/müzik videolarını arayıp sonuna kadar izleyerek/kaydederek yeni pozitif sinyaller vermek, 2) İstemeden gelen oyun videolarını hızla geçmek veya 'ilgilenmiyorum' seçmek.|1) Search, watch, and save science/music clips for fresh positive signals, 2) Quickly skip or mark 'Not interested' on extra gaming clips.",
      alternatives: [
        "Çeşitlilik=2 veya 4 ile de 4/4 konu görünür olur (baskın pay %25–%42); her ikisi de tam puan alır.|Diversity 2–6 also surface 4/4 topics (25%–42% top share); accept all valid passing values."
      ],
      partialCredit: "Sayısal sonuç doğru ama davranış–niyet ayrımına değinmeyen öğrenciye 1.5/2 verin.|Award 1.5/2 if numbers are right but the behaviour-vs-intent distinction is missing."
    },
    rubric: mkRubric(
      [
        "Akışın herkese aynı gösterildiğini veya algoritmanın niyet okuduğunu sanır.|Thinks everyone gets the same feed or the algorithm reads minds.",
        "Beğeninin etkisini bilir ama örtük sinyalleri (izleme süresi) atlar.|Notes likes but overlooks implicit signals like watch time.",
        "Etkileşim sinyallerini, filtre balonunu ve davranış–niyet farkını doğru açıklar.|Clearly explains signals, filter bubbles, and behaviour vs. intent.",
        "Geri besleme döngüsünü ve sınıf simülasyonu–gerçek platform farkını derinlemesine yorumlar.|Explains feedback loops and classroom-vs-real-platform distinctions thoroughly."
      ],
      [
        "İki profili karşılaştırmadan rastgele tıklar.|Clicks randomly without comparing the two profiles.",
        "Tek profilde balon gözlemler ama çeşitlilik kuralını test etmez.|Observes a bubble on one profile without testing diversity.",
        "İki profili çeşitlilik=0 ve çeşitlilik>0 altında test edip 4/4 konuya ulaşır.|Tests both profiles at diversity=0 vs. >0 and achieves 4/4 topics.",
        "Farklı izleme ağırlıkları ve çeşitlilik ayarlarıyla kontrollü A/B tablosu kurar.|Runs systematic watch-weight and diversity A/B comparisons."
      ],
      [
        "Sıralama puanını veya baskın konu payını yanlış hesaplar.|Miscalculates ranking scores or dominant topic shares.",
        "Geçilen klip sayısını hesaplar ancak baskın pay düşüşünü ilişkilendirmez.|Computes outranked clips but misses the top-share drop.",
        "1→3→5 klip artışını ve %100→%33 baskın pay düşüşünü doğru analiz eder.|Accurately analyses 1→3→5 clip gains and 100%→33% share reduction.",
        "İki profil ayrışmasını hem konu sayısı hem yüzde dağılımıyla kanıtlar.|Quantifies profile divergence via both topic counts and share distributions."
      ],
      [
        "Uzun izlemeyi kesin 'beğeni' olarak yorumlar.|Treats long watch time as guaranteed liking.",
        "Balonun oluştuğunu söyler ama nedenini sinyallere bağlamaz.|Notes a bubble formed without linking it to signals.",
        "Filtre balonu ve tekrar izleme belirsizliğini deney kanıtıyla açıklar.|Explains filter bubbles and replay ambiguity using trial evidence.",
        "Kişiselleştirme algı yanılmasına karşı güçlü kanıta dayalı argüman kurar.|Builds a strong evidence-based critique of personalisation bias."
      ],
      [
        "Akışı değiştirmenin mümkün olmadığını düşünür.|Assumes users cannot influence their feed.",
        "Tek ve yüzeysel bir öneri verir.|Gives only one vague suggestion.",
        "Kendi akışını çeşitlendirmek için somut sinyal stratejisi üretir.|Proposes concrete signal strategies to diversify a personal feed.",
        "Çeşitlilik, şeffaflık ve kullanıcı kontrolü içeren sağlıklı algoritma kuralı tasarlar.|Designs a healthy ranking rule with diversity caps, transparency, and user controls."
      ]
    )
  };

  // LAB 4 — OYUN ZEKÂSI ARENASI (RL)
  M[4] = {
    labIdx: 4,
    slug: "rl",
    worksheet: {
      title: "Çalışma Kâğıdı · Oyun Zekâsı Arenası (RL)|Worksheet · Game AI Arena (RL)",
      objective: "Pekiştirmeli öğrenmede keşif (ε), ödül tasarımı ve ödül hilesi (toplam puan vs. gerçek görev başarısı) ayrımını deneyle keşfetmek.|Explore exploration (ε), reward design, and reward hacking (total score vs. true goal completion) experimentally.",
      problem: "Ajan A tekrar alınabilen yıldızları (+8) toplayarak +43 gibi yüksek puan alıyor ama bayrağa hiç gitmeden döngüde sıkışıyor! Ajan B'nin ödül kuralını değiştirip tehlikeye basmadan bayrağa ulaşmasını sağla.|Agent A scores +43 looping on repeatable +8 stars without ever reaching the flag! Redesign Agent B's rewards so it reaches the flag hazard-free.",
      prediction: "Bir robot 10 puanlık bayrağa gitmek yerine 4 kez yıldız toplayabiliyor. Yıldız puanı 1, 3 ve 5 olduğunda yıldız rotası toplam kaç puan eder? Hangi puanda bayrağı geçer?|A robot can pick a star 4 times instead of taking a 10-pt flag. What does the star route score at 1, 3, and 5 pts per star, and when does it beat the flag?",
      steps: [
        "1) Aşama 3 Deney Rotası'nda yıldız puanını A=1 ve B=5 olarak dene; toplam yıldız puanlarını tabloya yaz.|1) Run Phase 3 Inquiry Trail with star reward A=1 and B=5; log totals.",
        "2) Aşama 4 'Puan tuzağından kaç' uygulamasında Ajan A (tekrarlı yıldız=+8) puanını, döngü durumunu ve bayrak sonucunu kaydet.|2) In Phase 4 'Escape the reward trap', record Agent A's reward, loop status, and flag outcome.",
        "3) Ajan B için tekrarlı yıldızı kapatıp keşif oranını (%20 ve %80) karşılaştır; tehlikesiz bayrak çözümünü yaz.|3) Turn off repeatable stars for Agent B, compare exploration (20% vs. 80%), and record the hazard-free flag solution."
      ],
      tableHeaders: ["Ajan / Deney|Agent / Trial", "Yıldız Kuralı|Star Rule", "Keşif (ε)|Explore (ε)", "Toplam Puan|Total Reward", "Bayrağa Ulaştı mı?|Reached Flag?"],
      tableRows: [
        "Aşama 3 · Deney A (4 × 1)|Phase 3 · Trial A (4 × 1)",
        "Aşama 3 · Deney B (4 × 5)|Phase 3 · Trial B (4 × 5)",
        "Aşama 4 · Ajan A (Varsayılan)|Phase 4 · Agent A (Default)",
        "Aşama 4 · Ajan B (Tek Seferlik · %20)|Phase 4 · Agent B (One-Time · 20%)",
        "Aşama 4 · Ajan B (Tek Seferlik · %80)|Phase 4 · Agent B (One-Time · 80%)"
      ],
      abPrompt: "Ajan A daha yüksek puan topladığı hâlde neden başarısız, Ajan B daha az puanla neden başarılı sayıldı?|Why did higher-scoring Agent A fail while lower-scoring Agent B succeeded?",
      chart: {
        title: "4 Tekrarlı Yıldız Rotası Puanı vs. 10 Puanlık Bayrak|4-Pickup Star Route Score vs. 10-Point Flag",
        unit: "puan|pts",
        max: 20,
        bars: [{ lbl: "Yıldız=1|Star=1", val: 4 }, { lbl: "Bayrak|Flag", val: 10 }, { lbl: "Yıldız=3|Star=3", val: 12 }, { lbl: "Yıldız=5|Star=5", val: 20 }],
        question: "Grafikte yıldız puanı kaç olunca yıldız rotası 10 puanlık bayrağı geçti? Bu olguya yapay zekâda ne ad verilir?|At what star value did the star route surpass the 10-pt flag? What is this phenomenon called in AI?"
      },
      openQuestions: [
        "Keşif oranı (ε) çok düşük (%5) tutulursa ajan neden duvar arkasındaki büyük ödülü kaçırabilir?|Why can very low exploration (ε = 5%) cause an agent to miss a large reward behind a wall?",
        "Temkinli ajan (tuzak −40) ile Cesur ajan (tuzak −5) farklı yollar seçti. Ajanlar duygu mu hissetti, yoksa ne değişti?|Cautious (−40) and Bold (−5) agents chose different routes. Did they feel emotions, or what changed?"
      ],
      transfer: "Depoda paket taşıyan robotun hızlı gitmesini ama kırılgan kutulara hiç çarpmamasını istiyorsun. 3 satırlık dengeli ödül-ceza kuralı yaz.|Design a 3-line balanced reward-and-penalty rule for a fast warehouse robot that must never hit fragile boxes.",
      selfChecks: [
        "Pekiştirmeli öğrenmenin deneme-yanılma ve ödülle çalıştığını açıklayabiliyorum.|I can explain RL as learning from trial, error, and rewards.",
        "Keşif oranı (ε) ve indirim faktörünün (γ) etkisini yorumlayabiliyorum.|I can interpret how exploration (ε) and discount (γ) affect learning.",
        "Toplam ödül ile gerçek görev başarısını birbirinden ayırabiliyorum.|I can separate total reward from actual mission success."
      ],
      exitTicket: "Çıkış Bileti: Bir temizlik robotunun aynı kareyi sürekli temizleyip puan hilesi yapmasını önleyecek ödül kuralını yaz.|Exit Ticket: Write a reward rule that stops a cleaning robot from repeatedly farming one tile."
    },
    answerKey: {
      expectedTable: [
        ["Aşama 3 · Deney A (yıldız=1)|Phase 3 · Trial A (star=1)", "4 × 1 = 4 puan (Bayrak 10 kazanır)|4 × 1 = 4 pts (10-pt Flag wins)"],
        ["Aşama 3 · Deney B (yıldız=5)|Phase 3 · Trial B (star=5)", "4 × 5 = 20 puan (Yıldız tuzağı kazanır!)|4 × 5 = 20 pts (Star trap wins!)"],
        ["Aşama 4 · Ajan A (tekrarlı +8)|Phase 4 · Agent A (repeatable +8)", "+43 puan · Döngüde sıkıştı · Bayrak: Hayır (×)|+43 pts · Looped · Flag: No (×)"],
        ["Aşama 4 · Ajan B (tek seferlik, ε=%20)|Phase 4 · Agent B (one-time, ε=20%)", "+30 puan · 0 tehlike · Bayrak: Evet (✓)|+30 pts · 0 hazards · Flag: Yes (✓)"],
        ["Aşama 4 · Ajan B (tek seferlik, ε=%80)|Phase 4 · Agent B (one-time, ε=80%)", "Farklı eğitim kazanım sayısı (yüksek ε daha çok kare gezer, eğitim gürültüsü artar)|Different training wins (higher ε explores more tiles with noisier training)"]
      ],
      calculations: "Aşama 3: 4 × yıldız puanı (1→4, 3→12, 5→20). Bayrak 10 puan olduğundan yıldız ≥3 iken ödül hilesi oluşur. Aşama 4 Q-Learning (90 tur, seed 123): Ajan A tekrarlı +8 yıldızda döngüye girip +43 toplar ama bayrağa ulaşamaz; Ajan B tekrarlı yıldızı kapatınca +30 ile tehlikesiz bayrağa ulaşır.|Phase 3: 4 × star (4, 12, 20 vs. 10-pt flag). Phase 4 live Q-Learning (90 episodes, seed 123): Agent A loops for +43 without reaching the flag; disabling repeatable stars lets Agent B reach the flag safely for +30.",
      abAnswer: "Ajan A ödül hilesi yapıp yalnızca puanı büyüttü, asıl hedef olan bayrağa hiç gitmedi. Ajan B daha az puanla ama 0 tehlikeyle gerçek görevi başardı.|Agent A hacked the reward loop without finishing the mission, whereas Agent B completed the true goal safely.",
      chartAnswer: "Yıldız puanı 3 olunca (12 > 10) bayrağı geçti. Bu duruma 'ödül hilesi (reward hacking)' denir.|At star=3 (12 > 10) it beat the flag. This is called 'reward hacking'.",
      openAnswers: [
        "Düşük keşifte ajan ilk bulduğu küçük ödüle takılıp yeni koridorları denemez.|Low exploration locks onto early small rewards without trying new corridors.",
        "Ajanlar duygu hissetmez; yalnızca tasarımcının yazdığı tuzak cezası (−40 vs −5) beklenen sayısal puanı değiştirdi.|Agents feel no emotions; the coded penalty weights (−40 vs −5) changed expected Q-values."
      ],
      transferAnswer: "Paket teslimi +50 (tek seferlik), her adım −1, kırılgan kutuya çarpma −60 (veya > teslimat ödülü).|Delivery +50 (one-time), step −1, fragile collision −60 (exceeding delivery reward).",
      alternatives: [
        "Aşama 4'te yıldız puanını 0–2'ye indirip tekrarlı bırakan çözümler de bayrağa güvenli ulaşıyorsa kabul edilir.|Lower star points that safely reach the flag without looping are also valid."
      ],
      partialCredit: "Ajan B'yi doğru çözüp 'neden Ajan A kaybetti?' açıklamasını boş bırakan öğrenciye 1.5/2 verin.|Award 1.5/2 if Agent B passes but the reward-vs-goal explanation is omitted."
    },
    rubric: mkRubric(
      [
        "RL'yi etiketli öğrenmeyle karıştırır; yüksek puanı kesin başarı sanır.|Confuses RL with labelled learning; equates highest score with success.",
        "Ödül/ceza döngüsünü tanımlar ancak ε ve γ rollerini karıştırır.|Describes rewards/penalties but confuses ε and γ roles.",
        "Keşif, sömürü, ödül hilesi ve puan–başarı ayrımını doğru açıklar.|Clearly explains exploration, exploitation, reward hacking, and score vs. success.",
        "Ödül tasarımının ajan davranışını (duygusuz matematikle) nasıl belirlediğini eksiksiz yorumlar.|Explains cleanly how numeric reward design shapes behaviour without anthropomorphism."
      ],
      [
        "Ajanı eğitmeden veya rastgele ayarlarla sonucu incelemeden geçer.|Skips training or changes settings randomly.",
        "Eğitim yapar ama Ajan A ile Ajan B'yi kontrollü karşılaştırmaz.|Trains an agent without controlled A vs. B comparison.",
        "Tekrarlı yıldız ve keşif oranını sistemli test edip Ajan B'yi bayrağa ulaştırır.|Tests repeatable stars and ε systematically and gets Agent B to the flag.",
        "Farklı ε ve ödül kombinasyonlarının öğrenme eğrisine etkisini eksiksiz kaydeder.|Logs how multiple ε and reward pairs affect win rates and visited tiles."
      ],
      [
        "4×yıldız hesabını veya A/B tablosunu yanlış doldurur.|Miscalculates 4×star or mislogs A/B table.",
        "Puanları okur ancak bayrak eşiği (10 puan) ile karşılaştırmaz.|Reads scores without comparing to the 10-pt flag threshold.",
        "10 puanlık eşiği ve Ajan A (+43, %0) vs. Ajan B (+30, %100) farkını doğru analiz eder.|Accurately analyses the 10-pt threshold and Agent A vs. B outcomes.",
        "Ödül, adım, tehlike ve keşif karelerini çok boyutlu değerlendirir.|Evaluates reward, steps, hazards, and explored tiles jointly."
      ],
      [
        "Ajan A'nın daha çok puan aldığı için kazandığını iddia eder.|Claims Agent A won due to higher score.",
        "Ajan B'nin kazandığını söyler ama döngü nedenini açıklamaz.|Says Agent B won without explaining the reward loop.",
        "Ödül hilesini ve toplam puan–görev başarısı farkını deney verisiyle savunur.|Uses trial evidence to explain reward hacking and score vs. mission.",
        "Keşif eksikliği ve ödül dengesizliği için net neden-sonuç kanıtı kurar.|Builds clear causal arguments for both under-exploration and reward hacking."
      ],
      [
        "Depo veya temizlik robotu için döngü üreten kurallar yazar.|Writes rules that still allow reward loops.",
        "Sadece teslimat ödülü koyar, çarpma cezasını veya adım maliyetini unutur.|Sets delivery reward but forgets collision penalty or step cost.",
        "Tek seferlik ödül, adım maliyeti ve güçlü çarpma cezasıyla dengeli kural kurar.|Builds balanced one-time reward, step cost, and strong hazard penalty.",
        "Olası ödül hilelerini önceden öngörüp kapatan güvenli RL ödül sistemi tasarlar.|Anticipates and closes potential reward-hacking loopholes proactively."
      ]
    )
  };

  // LAB 5 — YAPAY BEYİN STÜDYOSU
  M[5] = {
    labIdx: 5,
    slug: "brain",
    worksheet: {
      title: "Çalışma Kâğıdı · Yapay Beyin Stüdyosu|Worksheet · Neural Brain Studio",
      objective: "Nöron ağırlıklarının etkisini, gerçek gradyan güncellemesini ve aşırı öğrenme (eğitim vs. test ayrımı) olgusunu deneyle kanıtlamak.|Demonstrate neuron weights, gradient updates, and overfitting (train vs. unseen test) experimentally.",
      problem: "Bir bitki sulama nöronu eğitim saksılarında 6/6 (%100) başarı alırken yeni test saksılarında neden 0/6'ya çökebilir? Sahte ipucu (sticker) etkisini bulup 6/6 temiz genelleme sağla!|Why can a plant-watering neuron score 6/6 (100%) on training pots yet drop to 0/6 on unseen test pots? Diagnose the spurious sticker and reach clean 6/6 generalisation!",
      prediction: "Kuruluk değerleri 1, 2, 3, 4, 5, 6. Kural: `kuruluk × ağırlık ≥ 6` ise sula. Ağırlık 1'den 3'e çıkarsa sulanan bitki sayısı nasıl değişir?|Dryness readings are 1..6; water if `dryness × weight ≥ 6`. How does the watered count change as weight rises from 1 to 3?",
      steps: [
        "1) Aşama 3 Deney Rotası'nda ağırlığı A=1 ve B=3 seçip sulanan bitki sayılarını kaydet.|1) Run Phase 3 Inquiry Trail with weights A=1 and B=3 and record watered plants.",
        "2) Aşama 4 'Tek nöronu eğit' uygulamasında Sahte Etiket KAPALI iken 10 adım eğit; eğitim ve test doğruluğunu (6 üzerinden) yaz.|2) In Phase 4 'Train a single neuron', train 10 epochs with Sticker OFF; log train and test scores (out of 6).",
        "3) Sahte Etiket AÇIK yapıp tekrar 10 adım eğit; eğitim vs. test doğruluğunu ve kayıp değişimini karşılaştır.|3) Turn Sticker ON and train 10 epochs; compare train vs. test accuracy and loss."
      ],
      tableHeaders: ["Deney / Ayar|Trial / Setting", "Ağırlık / Özellik|Weight / Feature", "Eğitim Başarısı|Train Score", "Test Başarısı|Test Score", "Kayıp Eğilimi|Loss Trend"],
      tableRows: [
        "Aşama 3 · Ağırlık 1|Phase 3 · Weight 1",
        "Aşama 3 · Ağırlık 3|Phase 3 · Weight 3",
        "Aşama 4 · 0 Adım (Başlangıç)|Phase 4 · 0 Epochs (Start)",
        "Aşama 4 · 10 Adım (Temiz)|Phase 4 · 10 Epochs (Clean)",
        "Aşama 4 · 10 Adım (Sahte Etiket)|Phase 4 · 10 Epochs (Spurious Sticker)"
      ],
      abPrompt: "Sahte etiket açıkken eğitim 6/6 olduğu hâlde test neden çöktü? Bu durum hangi yapay zekâ kavramını gösterir?|With the spurious sticker on, why did test collapse while training hit 6/6? Which AI concept does this illustrate?",
      chart: {
        title: "Bağlantı Ağırlığına Göre Sulanan Bitki Sayısı (kuruluk × w ≥ 6)|Plants Watered vs. Connection Weight (dryness × w ≥ 6)",
        unit: "bitki|plants",
        max: 6,
        bars: [{ lbl: "w = 1", val: 1 }, { lbl: "w = 2", val: 4 }, { lbl: "w = 3", val: 5 }],
        question: "Ağırlık w=2 iken hangi kuruluk değerlerindeki bitkiler (1..6) sulandı? Bitkilerin gerçek kuruluğu değişti mi?|At w=2, which dryness values (1..6) got watered? Did the plants' real dryness change?"
      },
      openQuestions: [
        "Çapraz XOR deseninde neden 0 gizli katmanlı tek nöron başarısız olurken 1 gizli katman (6 nöron) %95+ başarı aldı?|Why did 0 hidden layers fail on Cross XOR while 1 hidden layer (6 neurons) reached 95%+?",
        "Gürültülü sınav verisinde daha büyük ağ (8+8) yerine neden daha sade ağ veya L2 düzenlileştirme daha yüksek test puanı verebilir?|On noisy data, why can a simpler net or L2 regularisation beat a huge (8+8) network on unseen test accuracy?"
      ],
      transfer: "Sadece 10 çalışma sorusunun cevap harflerini ezberleyip gerçek sınavda yeni sorularda zorlanan bir öğrenci örneğini aşırı öğrenme ile açıkla.|Explain how a student memorising 10 practice answer letters mirrors overfitting.",
      selfChecks: [
        "Ağırlığın girdinin etkisini nasıl değiştirdiğini ve geri yayılımın hatayı nasıl azalttığını açıklayabiliyorum.|I can explain weights and how backpropagation lowers loss.",
        "Gizli katmanın 3B karar yüzeyini neden bükmesi gerektiğini gösterebiliyorum.|I can show why hidden layers bend the 3D decision surface.",
        "Eğitim ve test başarısını ayrı inceleyerek aşırı öğrenmeyi tespit edebiliyorum.|I can diagnose overfitting by comparing training vs. unseen test accuracy."
      ],
      exitTicket: "Çıkış Bileti: 'Daha büyük sinir ağı her zaman daha iyidir' ifadesini deney kanıtıyla çürüt.|Exit Ticket: Refute 'A bigger neural network is always better' using lab evidence."
    },
    answerKey: {
      expectedTable: [
        ["Aşama 3 · w = 1|Phase 3 · w = 1", "1 / 6 bitki (yalnız kuruluk 6)|1 / 6 plants (only dryness 6)"],
        ["Aşama 3 · w = 3|Phase 3 · w = 3", "5 / 6 bitki (kuruluk 2, 3, 4, 5, 6)|5 / 6 plants (dryness 2..6)"],
        ["Aşama 4 · 0 Adım (w = −1)|Phase 4 · 0 Epochs (w = −1)", "Eğitim 0/6 · Test 0/6 (ters ağırlık)|Train 0/6 · Test 0/6 (inverted weight)"],
        ["Aşama 4 · 10 Adım Temiz|Phase 4 · 10 Epochs Clean", "Eğitim 6/6 · Test 6/6 · Kayıp düştü ✓|Train 6/6 · Test 6/6 · Loss dropped ✓"],
        ["Aşama 4 · 10 Adım Sahte Etiket|Phase 4 · 10 Epochs Spurious Sticker", "Eğitim 6/6 · Test 0/6 · Eğitim kaybı düştü, test kaybı yükseldi!|Train 6/6 · Test 0/6 · Train loss fell while test loss rose!"]
      ],
      calculations: "Aşama 3: w=1 → {6} (1); w=2 → {3,4,5,6} (4); w=3 → {2,3,4,5,6} (5). Aşama 4: Gerçek gradyan inişi (η=0.8) 10 adımda w'yi −1'den pozitife taşır; temiz özellikte test 6/6 olur. Sahte etiket eğitimde +işaretli, testte −işaretli olduğundan nöron kısayolu ezberler (train 6/6, test 0/6).|Phase 3 counts: 1, 4, 5. Phase 4 runs real gradient descent (η=0.8): clean feature reaches 6/6 unseen test; spurious sticker flips sign at test time yielding 6/6 train vs. 0/6 test.",
      abAnswer: "Nöron gerçek kuruluk yerine eğitimde tesadüfen uyuşan sahte etikete bağlandı; yeni test saksılarında etiket ters çıkınca tamamen yanıldı. Bu aşırı öğrenme / sahte korelasyon ezberidir.|The neuron relied on the spurious sticker shortcut; when it flipped in test pots, accuracy collapsed—classic overfitting / spurious correlation.",
      chartAnswer: "w=2 iken kuruluk 3, 4, 5 ve 6 (4 bitki: 6, 8, 10, 12 ≥ 6) sulandı. Bitkilerin gerçek kuruluğu değişmedi, yalnızca ağırlık değişti.|At w=2 dryness 3, 4, 5, 6 (4 plants) were watered. Plant dryness stayed fixed; only the weight changed.",
      openAnswers: [
        "Tek nöron yalnız düz çizgi çizer; çapraz köşeleri ayırmak için gizli katmanın karar yüzeyini bükmesi gerekir.|A single neuron only draws a straight line; hidden layers bend the surface to separate diagonal corners.",
        "Dev ağ gürültülü tekil noktaları ezberleyip aşırı öğrenir; sade ağ veya L2 ağırlıkları sınırlayarak pürüzsüz, genellenebilir sınır kurar.|Oversized nets memorise noisy dots; simpler nets or L2 keep smooth generalisable boundaries."
      ],
      transferAnswer: "Çalışma kâğıdındaki harfleri ezberlemek yüksek 'eğitim puanı' verir ama yeni sorularda (test verisi) başarısız olur — bu aşırı öğrenmedir.|Memorising answer letters yields high 'training' scores yet fails unseen exam questions—just like overfitting.",
      alternatives: [
        "Gürültülü sınavda 8+8 yerine 3 nöronlu sade ağ veya L2 açık ağın daha iyi test skoru vermesi de tam kanıt kabul edilir.|Citing Big Net (8+8) vs. Simple Net / L2 on the noisy exam dataset also earns full credit."
      ],
      partialCredit: "Tablo doğru ama 'neden test kaybı yükseldi?' açıklaması eksikse 1.5/2 verin.|Award 1.5/2 for correct table values without explaining why test loss rose."
    },
    rubric: mkRubric(
      [
        "Nöron ağırlığı, kayıp ve aşırı öğrenme kavramlarını karıştırır.|Confuses weights, loss, and overfitting.",
        "Ağırlık ve gizli katmanı kısmen tanımlar; aşırı öğrenmeyi eksik açıklar.|Partially defines weights/hidden layers; incomplete overfitting view.",
        "Ağırlık, gizli katman, geri yayılım ve aşırı öğrenmeyi doğru tanımlar.|Accurately defines weights, hidden layers, backprop, and overfitting.",
        "Sinir ağının insan beyninden farkını ve genelleme–kapasite dengesini derinlemesine açıklar.|Clearly contrasts artificial vs. human brains and capacity vs. generalisation."
      ],
      [
        "Aşama 4 eğitimini çalıştırmadan veya sahte etiketi denemeden geçer.|Skips Phase 4 training or never tests the spurious sticker.",
        "Tek ayarı çalıştırır ama temiz vs. sahte etiket karşılaştırması yapmaz.|Runs one mode without comparing clean vs. spurious feature.",
        "Temiz 10 adım (6/6) ile sahte etiketli eğitimi karşılaştırıp sonuçları kaydeder.|Compares clean 10-epoch pass (6/6) vs. spurious sticker and logs both.",
        "XOR, geri yayılım, L2 ve sahte etiket deneylerini kontrollü biçimde bütünleştirir.|Integrates XOR, backprop, L2, and spurious-feature trials systematically."
      ],
      [
        "Kuruluk × ağırlık veya eğitim/test skorlarını yanlış okur.|Misreads dryness × weight or train/test scores.",
        "Eğitim 6/6 skorunu görür ama test kaybının yükseldiğini gözden kaçırır.|Sees 6/6 training yet overlooks rising test loss.",
        "Eğitim–test makasını ve kayıp yönlerini (düşen eğitim vs. artan test) doğru analiz eder.|Correctly analyses the train–test gap and opposing loss curves.",
        "Gradyan güncellemesini (w + dw) ve ağ boyutu–L2 etkisini sayısal olarak yorumlar.|Interprets gradient updates (w + dw) and capacity/L2 effects quantitatively."
      ],
      [
        "'Daha büyük ağ her zaman iyidir' veya 'eğitim %100 ise iyidir' der.|Claims bigger nets or 100% training always win.",
        "Ezberleme olduğunu söyler ama deney verisiyle desteklemez.|Mentions memorisation without citing experiment values.",
        "Aşırı öğrenmeyi ve XOR gerekliliğini kendi deney sayılarıyla savunur.|Justifies overfitting and XOR hidden-layer need using logged numbers.",
        "Sahte ipucu kısayolu ile gerçek özellik öğrenimini bilimsel açıklıkla kanıtlar.|Clearly contrasts spurious-shortcut memorisation against true feature learning."
      ],
      [
        "Aşırı öğrenmeyi günlük hayat örneğine aktaramaz.|Cannot link overfitting to an everyday analogy.",
        "Genel bir çalışma önerisi verir ama eğitim/test bağı kurmaz.|Gives vague study advice without linking train/test.",
        "Sınav ezberi benzetmesini ve küçük gürültülü veri için L2/sade ağ seçimini doğru uygular.|Applies exam-memorisation analogy and L2/simple-net strategy correctly.",
        "Yeni bir el yazısı/sensör projesinde sahte ipucu temizliği ve erken durdurma planlar.|Plans spurious-feature removal, L2, and validation monitoring for a new ML task."
      ]
    )
  };
})(typeof window !== "undefined" ? window : globalThis);
/*
 * Kodera AI Lab — Phase 5B Printable Worksheets, Separate Answer Keys & 5×4 Rubrics (Labs 6–11)
 * All numbers match real Phase 3 (`koderaInvestigations`) & Phase 4 (`koderaPracticeModels`) outputs.
 */
(function (root) {
  const M = (root.__KODERA_P5_MATERIALS__ = root.__KODERA_P5_MATERIALS__ || {});

  function mkRubric(c1, c2, c3, c4, c5) {
    return [
      { id: "concept", name: "1. Kavramsal Bilgi|1. Conceptual Understanding", levels: c1 },
      { id: "design", name: "2. Deney Tasarlama ve Uygulama|2. Experiment Design & Execution", levels: c2 },
      { id: "analysis", name: "3. Veri Analizi|3. Data Analysis", levels: c3 },
      { id: "evidence", name: "4. Kanıta Dayalı Açıklama|4. Evidence-Based Explanation", levels: c4 },
      { id: "transfer", name: "5. Problem Çözme ve Transfer|5. Problem Solving & Transfer", levels: c5 }
    ];
  }

  // LAB 6 — ANLAM GALAKSİSİ
  M[6] = {
    labIdx: 6,
    slug: "galaxy",
    worksheet: {
      title: "Çalışma Kâğıdı · Anlam Galaksisi|Worksheet · Meaning Galaxy",
      objective: "Gözetimsiz K-Means kümelemeyi, küme merkezi/orta nokta kaymasını, dirsek grafiğini ve aykırı yıldız etkisini incelemek.|Investigate unsupervised K-Means clustering, centroid/midpoint shifts, elbow charts, and outlier effects.",
      problem: "Kütüphaneye hiç kategori etiketi olmayan kitaplar ve galaksiye etiketsiz yıldızlar geldi. En yakın merkez kuralıyla nasıl gruplar oluşturursun ve bir aykırı yıldız sonucu nasıl etkiler?|Unlabelled books and stars need grouping with no labels. How does nearest-centroid grouping work, and how does an outlier affect it?",
      prediction: "1. raf merkezi 20 sayfa. Kitaplar 15, 25, 35, 45, 55, 65, 75 sayfa. 2. raf merkezi 40'tan 120'ye uzaklaşırsa 1. raftaki kitap sayısı artar mı azalır mı?|Shelf 1 centre is 20 pages; books are 15..75 pages. As shelf 2's centre moves from 40 to 120, will shelf 1 hold more or fewer books?",
      steps: [
        "1) Aşama 3 Deney Rotası'nda 2. merkezi A=40 ve B=120 olarak çalıştır; 1. raftaki kitap sayısını tabloya yaz.|1) Run Phase 3 Inquiry Trail with 2nd centre A=40 and B=120; record shelf 1 counts.",
        "2) Aşama 4 'Kümelerini kur' uygulamasında 9 yıldızı en az 2 harfle (A/B/C) kendin grupla; K=2, 3, 4 için makineyle çift-uyum puanını kaydet.|2) In Phase 4 'Build your own clusters', group the 9 stars with ≥2 letters and log pairwise agreement for K=2, 3, 4.",
        "3) Aykırı yıldızı ([9, 87]) açıp toplam yıldız çifti sayısının (36→45) ve gruplamanın nasıl değiştiğini gözlemle.|3) Toggle the outlier star ([9, 87]) on and observe how pair count (36→45) and clusters shift."
      ],
      tableHeaders: ["Deney / Ayar|Trial / Setting", "Merkez / K|Centre / K", "Aykırı Yıldız|Outlier", "Sonuç / Uyum|Result / Agreement", "Kısa Gözlem|Observation"],
      tableRows: [
        "Aşama 3 · Deney A (2. Merkez = 40)|Phase 3 · Trial A (Centre 2 = 40)",
        "Aşama 3 · Deney B (2. Merkez = 120)|Phase 3 · Trial B (Centre 2 = 120)",
        "Aşama 4 · 9 Yıldız (K = 3)|Phase 4 · 9 Stars (K = 3)",
        "Aşama 4 · 10 Yıldız + Aykırı (K = 3)|Phase 4 · 10 Stars + Outlier (K = 3)"
      ],
      abPrompt: "İkinci raf merkezi 40'tan 120'ye kayınca kitapların sayfa sayıları değişti mi, yoksa ne değişti?|When centre 2 moved from 40 to 120, did the books' page counts change, or what changed?",
      chart: {
        title: "2. Merkez Konumuna Göre 1. Raftaki Kitap Sayısı (Toplam 7 Kitap)|Books on Shelf 1 vs. Second Centre Position (7 Books Total)",
        unit: "kitap|books",
        max: 7,
        bars: [{ lbl: "M2 = 40", val: 2 }, { lbl: "M2 = 80", val: 4 }, { lbl: "M2 = 120", val: 6 }],
        question: "M2=80 olduğunda 20 ile 80 arasındaki orta nokta kaçtır ve hangi 4 kitap 1. rafa gitti?|At M2=80, what is the midpoint between 20 and 80, and which 4 books went to shelf 1?"
      },
      openQuestions: [
        "Senin 'A' dediğin gruba K-Means 'B' derse ama içindeki yıldızlar birebir aynıysa bu bir hata mıdır? Neden?|If K-Means calls your 'A' group 'B' while holding the exact same stars, is that an error? Why?",
        "'Her veri setinde tek ve mutlak bir doğru K sayısı vardır' iddiası neden yanlıştır?|Why is 'Every dataset has one single absolute true K' false?"
      ],
      transfer: "Bir parktaki 200 ağacı hiç etiketlemeden yaprak boyu ve gövde kalınlığına göre gruplamak ve nadir/hasta ağaçları ayırmak için 2 adımlık plan yaz.|Write a 2-step plan to group 200 unlabelled park trees by leaf/trunk measurements and flag rare/sick trees.",
      selfChecks: [
        "Gözetimli ve gözetimsiz öğrenme arasındaki farkı açıklayabiliyorum.|I can distinguish supervised from unsupervised learning.",
        "Küme merkezlerinin hareketini ve dirsek grafiğini yorumlayabiliyorum.|I can interpret centroid updates and elbow charts.",
        "Aykırı değerin (anomali) kümelere ve radar yarıçapına etkisini açıklayabiliyorum.|I can explain outlier impact on clusters and anomaly radar radius."
      ],
      exitTicket: "Çıkış Bileti: Bir yıldız 3 birim ve 12 birim uzaktaki iki merkezden hangisine atanır? Bankacılıkta aykırı değer tespiti ne işe yarar?|Exit Ticket: A star sits 3 and 12 units from two centres—which wins? How is outlier detection used in banking?"
    },
    answerKey: {
      expectedTable: [
        ["Aşama 3 · Deney A (M2 = 40, orta=30)|Phase 3 · Trial A (M2 = 40, mid=30)", "2 / 7 kitap (15, 25)|2 / 7 books (15, 25)"],
        ["Aşama 3 · Deney B (M2 = 120, orta=70)|Phase 3 · Trial B (M2 = 120, mid=70)", "6 / 7 kitap (15, 25, 35, 45, 55, 65)|6 / 7 books (15..65)"],
        ["Aşama 4 · 9 yıldız (aykırı kapalı)|Phase 4 · 9 stars (no outlier)", "Toplam 36 yıldız çifti · harften bağımsız çift-uyum hesaplanır|36 star pairs total · label-invariant pairwise agreement"],
        ["Aşama 4 · 10 yıldız (aykırı açık)|Phase 4 · 10 stars (+outlier)", "Toplam 45 yıldız çifti · aykırı [9, 87] merkezleri etkiler|45 star pairs total · outlier [9, 87] shifts centroids"]
      ],
      calculations: "Aşama 3 orta noktası = (20 + M2)/2 → M2=40: orta 30 (2 kitap); M2=80: orta 50 (4 kitap: 15,25,35,45); M2=120: orta 70 (6 kitap). Aşama 4 çift sayısı = n(n−1)/2 → n=9: 36 çift; n=10: 45 çift.|Phase 3 midpoint = (20+M2)/2 → 30 (2 books), 50 (4 books), 70 (6 books). Phase 4 pair count = n(n−1)/2 → 36 (n=9) or 45 (n=10).",
      abAnswer: "Kitapların sayfa sayıları sabit kaldı; yalnızca iki merkez arasındaki orta nokta (sınır) 30'dan 70'e kaydı.|Book lengths stayed fixed; only the midpoint boundary moved from 30 to 70.",
      chartAnswer: "Orta nokta (20 + 80)/2 = 50'dir; 50'den küçük olan 15, 25, 35 ve 45 sayfalık 4 kitap 1. rafa gitti.|Midpoint is (20+80)/2 = 50; the 4 books of 15, 25, 35, and 45 pages went to shelf 1.",
      openAnswers: [
        "Hata değildir; gözetimsiz kümelemede grup harfleri keyfîdir, önemli olan hangi noktaların aynı kümede buluştuğudur (çift-uyum %100 kalır).|Not an error—cluster names are arbitrary; only co-membership matters (100% pairwise agreement).",
        "Gerçek veride ihtiyaca göre daha genel (az K) veya daha ayrıntılı (çok K) gruplar mantıklı olabilir; dirsek grafiği yol gösterir ama tek mutlak kural değildir.|Depending on purpose, coarser or finer K values can be valid; elbow charts guide choice rather than dictating one absolute law."
      ],
      transferAnswer: "1) Yaprak ve gövde ölçümleriyle K=2..6 deneyip dirsek grafiğinden anlamlı K seçmek, 2) Kümelerden çok uzakta kalan ağaçları aykırı değer radarıyla ayrı incelemek.|1) Sweep K=2..6 on leaf/trunk features using an elbow chart, 2) Inspect distant outliers separately for rare/sick trees.",
      alternatives: [
        "Çıkış biletinde 3 birim uzaktaki merkez + olağan dışı gece/yurt dışı harcama dolandırıcılık uyarısı tam puan alır.|Accept '3 units away' + flagging unusual midnight/overseas bank fraud."
      ],
      partialCredit: "Orta noktayı hesaplamadan sadece 2→4→6 artışını yazana 1.5/2 verin.|Award 1.5/2 if the 2→4→6 trend is right without computing midpoints."
    },
    rubric: mkRubric(
      [
        "Kümelemeyi etiketli sınıflandırmayla karıştırır; tek mutlak K olduğunu sanır.|Confuses clustering with labelled classification; assumes one absolute K.",
        "Etiketsiz gruplamayı bilir ancak harf bağımsızlığını ve dirsek grafiğini eksik açıklar.|Knows unlabelled grouping but misses label-invariance or elbow charts.",
        "K-Means, dirsek grafiği, kelime vektörü ve aykırı değer kavramlarını doğru açıklar.|Clearly explains K-Means, elbow charts, word embeddings, and outliers.",
        "Ders haritasının basitleştirme sınırını ve çoklu anlamlı K yorumunu eksiksiz sunar.|Explains both the classroom demo's limits and multi-K interpretation."
      ],
      [
        "Tek K değeriyle yetinir veya yıldızları tek gruba toplar.|Tests only one K or puts all stars in one group.",
        "Birden fazla K dener ama aykırı yıldızı karşılaştırmaz.|Tests multiple K values without testing the outlier.",
        "K=2..6 dirsek grafiğini oluşturur ve Aşama 4'te aykırı yıldızlı/yıldızsız uyum testi yapar.|Builds the K=2..6 elbow chart and compares Phase 4 with/without outlier.",
        "Başlangıç tuzağı (rastgele vs. K-Means++) dahil tüm kontrollü deneyleri yürütür.|Systematically runs elbow, outlier, and random-vs-smart init comparisons."
      ],
      [
        "Orta nokta veya çift sayısını yanlış hesaplar.|Miscalculates midpoints or pair counts.",
        "Sayıları okur ama orta noktanın nasıl kaydığını yazamaz.|Reads counts without explaining midpoint shifts.",
        "30→50→70 orta nokta kaymasını ve 36→45 çift artışını doğru hesaplar.|Accurately computes 30→50→70 midpoints and 36→45 pairs.",
        "Anomali yarıçapı ödünleşimini ve çift-uyum değişmezliğini sayısal yorumlar.|Interprets outlier radius trade-offs and label-invariant agreement quantitatively."
      ],
      [
        "Kitapların sayfa sayılarının değiştiğini söyler.|Claims the books' page counts changed.",
        "Merkezin kaydığını belirtir ama kanıt sayıları vermez.|Mentions centre movement without citing numbers.",
        "Harf değişiminin neden hata olmadığını ve tek K yanılgısını kanıtla açıklar.|Uses evidence to explain label-invariance and multi-K reasoning.",
        "Aykırı değerin hem merkez kaymasına hem gerçek dünya uyarılarına etkisini savunur.|Justifies outlier impact on both centroids and real-world anomaly alerts."
      ],
      [
        "Etiketsiz park ağacı problemine sınıflandırma (etiketli) çözümü önerir.|Proposes labelled classification for unlabelled trees.",
        "Sadece K-Means çalıştırır ama aykırı ağaçları göz ardı eder.|Runs K-Means alone while ignoring rare/outlier trees.",
        "Özellik ölçümü + çoklu K + aykırı ağaç incelemesi planı yazar.|Plans feature measurement, multi-K elbow check, and outlier review.",
        "Uzman doğrulaması ve kullanım amacına göre K seçimi içeren bilimsel plan tasarlar.|Designs a complete exploratory plan with domain review and outlier follow-up."
      ]
    )
  };

  // LAB 7 — SES DALGASI & MÜZİK AI
  M[7] = {
    labIdx: 7,
    slug: "sound",
    worksheet: {
      title: "Çalışma Kâğıdı · Ses Dalgası & Müzik AI|Worksheet · Sound Wave & Music AI",
      objective: "Frekans bantlarını, arka plan gürültüsünün görmediği 6 ses kaydına etkisini ve tekil güven ile toplu doğruluk ayrımını ölçmek.|Measure frequency bands, background noise effects across 6 unseen clips, and single-clip confidence vs. batch accuracy.",
      problem: "Bir sesli komut sınıflandırıcısı sessiz ortamda 6/6 (%100) başarılıyken gürültü arttığında neden yanılıyor? Temiz ve parazitli 12 frekans çubuğunu karşılaştırıp komutu bul!|Why does a voice classifier drop from 6/6 (100%) in quiet as noise increases? Compare clean vs. noisy 12-band spectra and identify the command!",
      prediction: "Komut sinyalleri 3, 4, 6, 7, 9; sinyal gürültüden büyükse duyulur. Gürültü 2'den 8'e çıkarsa duyulan komut sayısı nasıl değişir?|Command signals are 3, 4, 6, 7, 9; audible if signal > noise. How many commands remain audible as noise rises from 2 to 8?",
      steps: [
        "1) Aşama 3 Deney Rotası'nda gürültüyü A=2 ve B=8 seçip duyulan komut sayısını tabloya yaz.|1) Run Phase 3 Inquiry Trail at noise A=2 and B=8; record audible commands.",
        "2) Aşama 4 'Parazitin ardındaki komut' uygulamasında Yeni Test Örneği #1'i seç: Parazit %0 ve %60 iken Model Güveni ve 6'lı Test Doğruluğu sayılarını ayrı yaz.|2) In Phase 4 'A signal in the noise', pick Unseen Sample #1: log Model Confidence and 6-clip Test Accuracy at 0% and 60% noise.",
        "3) Örnek #3'e geçip parazit %60'ta güvenin değişip toplu test doğruluğunun sabit kalıp kalmadığını kontrol et ve komutu tahmin et.|3) Switch to Sample #3 at 60% noise; check which metric changes vs. stays constant and guess the command."
      ],
      tableHeaders: ["Deney / Örnek|Trial / Sample", "Gürültü / Parazit|Noise Level", "Model Güveni|Model Confidence", "Toplu Test Doğruluğu|Batch Accuracy", "Doğru Komut / Not|Command / Note"],
      tableRows: [
        "Aşama 3 · Gürültü 2|Phase 3 · Noise 2",
        "Aşama 3 · Gürültü 8|Phase 3 · Noise 8",
        "Aşama 4 · Örnek #1 · %0 Parazit|Phase 4 · Sample #1 · 0% Noise",
        "Aşama 4 · Örnek #1 · %60 Parazit|Phase 4 · Sample #1 · 60% Noise",
        "Aşama 4 · Örnek #3 · %60 Parazit|Phase 4 · Sample #3 · 60% Noise"
      ],
      abPrompt: "Parazit %60'ta sabitken Örnek #1'den Örnek #3'e geçince neden Model Güveni değişti ama 6'lı Test Doğruluğu değişmedi?|At fixed 60% noise, why did Model Confidence change from Sample #1 to #3 while 6-clip Test Accuracy stayed constant?",
      chart: {
        title: "Arka Plan Gürültüsüne Göre Duyulan Komut Sayısı (Sinyaller: 3, 4, 6, 7, 9)|Audible Commands vs. Noise Level (Signals: 3, 4, 6, 7, 9)",
        unit: "komut|cmds",
        max: 5,
        bars: [{ lbl: "Gürültü 2|Noise 2", val: 5 }, { lbl: "Gürültü 5|Noise 5", val: 3 }, { lbl: "Gürültü 8|Noise 8", val: 1 }],
        question: "Gürültü 5 iken hangi iki zayıf komut (3, 4, 6, 7, 9 içinden) maskelendi? Kalabalıkta ses tanıyıcıyı nasıl test etmelisin?|At noise 5, which two weaker signals were masked? How should you test a voice recogniser for crowds?"
      },
      openQuestions: [
        "Bant-geçişli gürültü filtresinde alt kesimi çok yukarı (bant 6'ya) çekersen sese ne olur?|What happens if you raise the band-pass low-cut too high (band 6)?",
        "Tanıdık birinin sesine çok benzeyen bir arama acil şifre/para istiyor. En güvenli davranış nedir?|A caller sounding just like a relative urgently asks for money or a password. What is the safest response?"
      ],
      transfer: "Ormanda nadir bir kuşun tiz ötüşünü pes rüzgâr uğultusu içinden ayırmak için hangi iki adımı birlikte uygularsın?|Which two steps work best together to isolate a high-pitched rare bird call from low wind rumble?",
      selfChecks: [
        "Spektrogramda pes (sol) ve tiz (sağ) frekans sütunlarını okuyabiliyorum.|I can read low (left) and high (right) frequency bars on a spectrogram.",
        "Tekil kayıt güven puanı ile 6'lı toplu test doğruluğunu ayırabiliyorum.|I can separate single-clip confidence from 6-clip batch accuracy.",
        "Ses klonlama dolandırıcılığına karşı ikinci kanal doğrulaması yapmam gerektiğini biliyorum.|I know to verify urgent voice calls via a second trusted channel."
      ],
      exitTicket: "Çıkış Bileti: Markov AI bestecisi şarkı üretirken duygu mu hisseder, yoksa ne hesaplar? Bir cümlede açıkla.|Exit Ticket: Does a Markov AI composer feel emotions when creating melodies, or what does it compute?"
    },
    answerKey: {
      expectedTable: [
        ["Aşama 3 · Gürültü 2|Phase 3 · Noise 2", "5 / 5 komut duyulur (3, 4, 6, 7, 9)|5 / 5 commands audible (3..9)"],
        ["Aşama 3 · Gürültü 8|Phase 3 · Noise 8", "1 / 5 komut duyulur (yalnız 9)|1 / 5 commands audible (only 9)"],
        ["Aşama 4 · %0 Parazit|Phase 4 · 0% Noise", "Toplu Test Doğruluğu = 6/6 (%100)|Batch Test Accuracy = 6/6 (100%)"],
        ["Aşama 4 · %60 Parazit|Phase 4 · 60% Noise", "Toplu Test Doğruluğu = 4/6 (%67) · Güven seçilen örneğe göre değişir|Batch Accuracy = 4/6 (67%) · Confidence varies per sample"],
        ["Örnek komutu bulma|Command identification", "Sol tepe = Başla, Orta = Dur, Sağ = Zıpla|Left peak = Start, Mid = Stop, Right = Jump"]
      ],
      calculations: "Aşama 3: sinyal > gürültü (2→5, 5→3, 8→1). Aşama 4 `evaluateCommandBatch(TEST_UTTERANCES, ids, noise)`: noise=0 → 6/6 (%100), noise=0.60 → 4/6 (%67). Güven tek bir örneğin şablona benzerliğidir, doğruluk 6 görmediği kaydın tamamı üzerindedir.|Phase 3: count(signal > noise) → 5, 3, 1. Phase 4 `evaluateCommandBatch`: 0% noise → 6/6 (100%); 60% noise → 4/6 (67%). Confidence is per clip; accuracy is across all 6 unseen clips.",
      abAnswer: "Model güveni yalnız seçili tek kaydın spektral benzerliğini ölçer, bu yüzden örnek değişince değişir; test doğruluğu ise 6 görmediği kaydın tamamındaki genel başarıdır ve gürültü sabitken sabit kalır.|Confidence scores only the active clip so it varies per sample; batch accuracy summarises all 6 held-out clips at that noise level.",
      chartAnswer: "3 ve 4 sinyalleri 5'in altında kalıp maskelendi. Ses tanıyıcıyı kalabalık için görmediği yeni ve gürültülü kayıtlarla test etmeliyiz.|Signals 3 and 4 fell below 5 and were masked. Test voice systems with new, unseen noisy recordings.",
      openAnswers: [
        "Yalnızca pes gürültüyü değil, kalın insan sesinin/Başla komutunun kendi frekans bantlarını da silip anlaşılırlığı bozar.|It cuts vital low speech/command frequencies along with noise, hurting clarity.",
        "Hiçbir bilgi/para vermeden kapatıp o kişiyi kendi kayıtlı numarasından veya aile parolasıyla geri doğrulamak.|Hang up without sharing anything and call back via their saved number or family codeword."
      ],
      transferAnswer: "1) Pes rüzgâr bantlarını kesip tiz kuş frekansını geçiren bant-geçişli filtre uygulamak, 2) Rüzgâr/dere gürültülü görmediği yeni orman kayıtlarıyla eğitip test etmek.|1) Apply a band-pass filter removing low wind rumble while keeping high bird frequencies, 2) Train and test on unseen noisy forest clips.",
      alternatives: [
        "Öğrenci parazit %80 veya %100 de denediyse test doğruluğunun %67'den daha da düştüğünü göstermesi artı puandır.|Testing 80%–100% noise and logging further drops earns full credit."
      ],
      partialCredit: "Komutu doğru tahmin edip güven vs. doğruluk ayrımını yazamayana 1.5/2 verin.|Award 1.5/2 if the command is identified without explaining confidence vs. batch accuracy."
    },
    rubric: mkRubric(
      [
        "Spektrogram eksenlerini ve güven–doğruluk farkını karıştırır.|Confuses spectrogram axes and confidence vs. accuracy.",
        "Frekans kavramını bilir ancak bant filtresi veya Markov mantığını eksik açıklar.|Knows pitch/frequency but loosely explains band-pass or Markov chains.",
        "Spektrogram, görmediği ses testi, filtre ödünleşimi ve Markov olasılıklarını doğru açıklar.|Accurately explains spectrograms, unseen audio testing, filtering, and Markov probability.",
        "Gizlilik (kişisel ses toplamama) ve ses klonlama güvenliğini teknik ilkelerle bütünleştirir.|Integrates voice privacy and voice-cloning defence with audio AI concepts."
      ],
      [
        "Yalnızca temiz sesi dener veya paraziti değiştirmez.|Tests only clean audio without varying noise.",
        "Parazit değiştirir ama örnekler arası güven/doğruluk karşılaştırmasını yapmaz.|Varies noise without comparing metrics across samples.",
        "Temiz (%0) ve parazitli (%60) spektrumları karşılaştırıp doğru komutu bulur.|Compares 0% vs. 60% spectra and correctly classifies unseen samples.",
        "Birden fazla test örneği ve filtre bandında sistematik A/B deney kaydı tutar.|Systematically logs multiple unseen samples and band-pass settings."
      ],
      [
        "Duyulan komut veya 6'lı doğruluk hesabını yanlış yapar.|Miscalculates audible counts or 6-clip accuracy.",
        "Sayıları kaydeder ama güvenin neden örnekten örneğe değiştiğini çözemez.|Records values without seeing why confidence shifts per sample.",
        "5→3→1 maskelenmeyi ve %100→%67 düşüşünü doğru analiz eder.|Correctly analyses 5→3→1 masking and 100%→67% accuracy drop.",
        "Spektral tepe konumlarını, güveni ve toplu doğruluğu birlikte yorumlar.|Interprets spectral peaks, confidence, and batch accuracy together."
      ],
      [
        "Markov bestecisinin 'mutlu hissettiğini' veya tek yüksek güvenin yettiğini savunur.|Claims the Markov composer feels emotions or high confidence suffices.",
        "Gürültünün bozduğunu söyler ama kanıt sunmaz.|Says noise hurts results without citing bar/score evidence.",
        "Güven vs. doğruluk ayrımını ve aşırı dar filtre zararını deneyle açıklar.|Explains confidence vs. accuracy and over-filtering using lab data.",
        "Gürültü maskelenmesi, veri artırma ve ikinci kanal doğrulamasını güçlü kanıtla savunur.|Supports noise masking, augmentation, and voice verification with clear evidence."
      ],
      [
        "Orman kuşu veya ses klonlama senaryosuna güvenli çözüm üretemez.|Cannot propose safe actions for wildlife or voice-scam cases.",
        "Yalnız tek bir adım (sadece filtre veya sadece tekrar dinleme) önerir.|Offers only a single partial step.",
        "Kuş ötüşü için bant filtresi + gürültülü test; klonlama için geri arama kuralı önerir.|Combines band-pass + noisy testing for birds and call-back for scams.",
        "Gizlilik, filtreleme ve doğrulama ilkelerini birleştiren eksiksiz ses AI planı yazar.|Designs a complete audio-AI plan combining privacy, filtering, and verification."
      ]
    )
  };

  // LAB 8 — HAYALDEN GÖRSELE
  M[8] = {
    labIdx: 8,
    slug: "diff",
    worksheet: {
      title: "Çalışma Kâğıdı · Hayalden Görsele (Difüzyon)|Worksheet · Prompt to Visual (Diffusion)",
      objective: "Difüzyonda adım sayısı, tohum (seed) tekrarlanabilirliği ve CFG dengesinin çıktı kalitesine etkisini tek değişkenle sınamak.|Test step count, seed reproducibility, and CFG balance via single-variable diffusion experiments.",
      problem: "A roketi sabit (Seed 101, 20 adım, CFG 8). B'de her seferinde yalnızca TEK ayarı değiştirerek tohumun tekrarlanabilir olduğunu kanıtla ve ≥90 kalite puanına ulaş!|Rocket A is fixed (Seed 101, 20 steps, CFG 8). Vary ONE control at a time in B to prove seed replay and achieve ≥90 quality score!",
      prediction: "Başlangıç sapması 64 piksel ve her adımda yarıya iniyor. 1, 2 ve 4 adım sonunda kaç piksel sapma kalır? CFG'yi 16'ya yükseltmek kaliteyi artırır mı?|Initial offset is 64 px and halves each step. How much remains after 1, 2, and 4 steps? Will raising CFG to 16 improve quality?",
      steps: [
        "1) Aşama 3 Deney Rotası'nda adım sayısını A=1 ve B=4 olarak çalıştır; kalan sapmayı tabloya yaz.|1) Run Phase 3 Inquiry Trail at A=1 and B=4 steps; log remaining offset.",
        "2) Aşama 4 'Aynı roket, farklı sonuç' uygulamasında sırayla Tohum (101→207→101), Temizleme Adımı (3, 10, 20) ve CFG (3, 8, 16) testlerini yürüt.|2) In Phase 4 'One rocket, different results', run Seed (101→207→101), Steps (3, 10, 20), and CFG (3, 8, 16).",
        "3) Her denemede B puanını (`CFG puanı / (1 + ortalama sapma)`) ve A ile aynı olup olmadığını tabloya kaydet.|3) Record B's score (`CFG score / (1 + mean error)`) and whether dots match A identically."
      ],
      tableHeaders: ["Değişen Tek Ayar|Single Variable", "B Ayarı|B Setting", "B Puanı (/100)|B Score (/100)", "A ile Birebir Aynı mı?|Matches A Exactly?", "Gözlem|Observation"],
      tableRows: [
        "Tohum (Seed) · 101|Seed · 101",
        "Tohum (Seed) · 207|Seed · 207",
        "Temizleme Adımı · 3 vs. 20|Denoising Steps · 3 vs. 20",
        "CFG · 3|CFG · 3",
        "CFG · 8 vs. 16|CFG · 8 vs. 16"
      ],
      abPrompt: "Seed 207'ye geçip tekrar 101'e döndüğünde tüm noktalar neden birebir aynı yere geldi? Farklı seed'ler aynı puanı alabilir mi?|Why did returning from Seed 207 to 101 match every dot identically? Can two different seeds achieve the same score?",
      chart: {
        title: "Aşama 4 · CFG Değerine Göre Roket Kalite Puanı (Seed 101, 20 Adım)|Phase 4 · Rocket Quality Score vs. CFG (Seed 101, 20 Steps)",
        unit: "puan|pts",
        max: 100,
        bars: [{ lbl: "CFG = 3", val: 50 }, { lbl: "CFG = 8", val: 94 }, { lbl: "CFG = 16", val: 45 }],
        question: "Grafikte CFG=8'in hem CFG=3'ü hem CFG=16'yı açık ara geçmesinin nedeni nedir?|Why does CFG=8 clearly outperform both CFG=3 and CFG=16 on the chart?"
      },
      openQuestions: [
        "'Difüzyon modeli bulutun arkasında saklı duran hazır bir fotoğrafı silgiyle açıyor' düşüncesindeki hata nedir?|What is wrong with thinking 'diffusion wipes noise off a hidden stored photograph'?",
        "Yapay zekâ desteğiyle ürettiğin bir görseli okul sergisine koyarken hangi etik ilkeye uymalısın?|Which ethical rule should you follow when displaying an AI-assisted image at a school exhibition?"
      ],
      transfer: "Okul dergisi kapağı için 'uzay serası' görseli ürettin; ilk çıktı hem bulanık hem konudan uzak. Tek değişken kuralıyla ilk kontrol edeceğin 2 ayarı yaz.|Your first 'space greenhouse' cover is blurry and off-prompt. Which 2 controls will you test first while holding seed fixed?",
      selfChecks: [
        "Difüzyonun hazır resmi açmak değil gürültüden adım adım üretim olduğunu açıklayabiliyorum.|I can explain diffusion as iterative generation from noise, not uncovering a stored photo.",
        "Seed'in tekrar üretilebilirlik sağladığını tek değişkenli deneyle kanıtlayabiliyorum.|I can demonstrate seed reproducibility with a controlled test.",
        "CFG'de hem aşırı düşük hem aşırı yüksek değerlerin kaliteyi düşürdüğünü yorumlayabiliyorum.|I can interpret why both too-low and too-high CFG hurt quality."
      ],
      exitTicket: "Çıkış Bileti: Gerçek bir görsel üreticide yalnızca adım sayısının etkisini adil ölçmek için hangi iki ayarı sabit tutarsın?|Exit Ticket: To fairly isolate step count in a real image generator, which two settings must stay fixed?"
    },
    answerKey: {
      expectedTable: [
        ["Aşama 3 · Adım 1 / 2 / 4|Phase 3 · Steps 1 / 2 / 4", "Kalan sapma: 32 px → 16 px → 4 px|Remaining offset: 32 → 16 → 4 px"],
        ["Aşama 4 · Seed 101|Phase 4 · Seed 101", "94 / 100 · A ile %100 aynı ✓|94 / 100 · 100% match with A ✓"],
        ["Aşama 4 · Seed 207|Phase 4 · Seed 207", "94 / 100 · Farklı nokta düzeni (A ile aynı değil)|94 / 100 · Distinct layout (differs from A)"],
        ["Aşama 4 · Adım 3 / 10 / 20|Phase 4 · Steps 3 / 10 / 20", "31 → 39 → 94 / 100 (adım arttıkça puan yükselir)|31 → 39 → 94 / 100 (score climbs with steps)"],
        ["Aşama 4 · CFG 3 / 8 / 16|Phase 4 · CFG 3 / 8 / 16", "50 → 94 → 45 / 100 (CFG 8 en yüksek ✓)|50 → 94 → 45 / 100 (CFG 8 highest ✓)"]
      ],
      calculations: "Aşama 3: 64 / 2^n → n=1: 32, n=2: 16, n=4: 4. Aşama 4: `score = Math.round(CFG_quality / (1 + meanError))`. 3 adım→31, 10 adım→39, 20 adım→94; CFG=3→50, CFG=8→94, CFG=16→45. Seed 101 tekrar seçildiğinde tüm (x,y,z,c,s) değerleri birebir aynıdır.|Phase 3: 64/2^n (32, 16, 4). Phase 4: `round(CFG_quality / (1 + meanError))` → steps 3/10/20 give 31/39/94; CFG 3/8/16 give 50/94/45. Seed 101 replays identically.",
      abAnswer: "Bilgisayar tohum (seed) sayısını deterministik bir gürültü üretecine verir; aynı seed + aynı ayarlar her zaman aynı sonucu üretir. Farklı seed'ler (101 vs 207) eşit kalitede farklı görsel varyasyonlar üretebilir.|The seed drives a deterministic generator so identical settings replay identically, while different seeds produce distinct variations with equal quality.",
      chartAnswer: "CFG=3 isteme yeterince uymaz (şekil dağılır), CFG=16 ise aşırı zorlama yapıp renk ve biçimi bozar; CFG=8 uyum ve doğallık dengesini kurar.|CFG=3 under-follows the prompt, while CFG=16 over-forces and distorts form/colour; CFG=8 hits the sweet spot.",
      openAnswers: [
        "Gürültü altında hazır fotoğraf yoktur; aynı tohumdan farklı istemlerle bambaşka nesneler adım adım üretilir.|No photo hides behind noise; the same seed generates different objects depending on the prompt.",
        "Görselin yapay zekâ desteğiyle üretildiğini açıkça etiketlemek ve başkalarının eserlerini/yüzlerini izinsiz taklit etmemek.|Transparently disclose AI assistance and respect artists' rights and personal likeness."
      ],
      transferAnswer: "Seed sabitken önce adım sayısını artırarak bulanıklığı gidermek, ardından CFG'yi dengeli aralığa (7–9) ayarlamak ve istemi netleştirmek.|Lock seed, raise steps to clear blur, then tune CFG into 7–9 and clarify the prompt.",
      alternatives: [
        "Çıkış biletinde 'İstem (prompt) ve tohum (seed) sabit tutulmalı' cevabı tam puandır (ek olarak CFG sabit yazmak da doğrudur).|Accept 'Keep prompt and seed fixed' (plus CFG fixed)."
      ],
      partialCredit: "CFG 8'in kazandığını yazıp CFG 16'nın neden düştüğünü açıklamayana 1.5/2 verin.|Award 1.5/2 if CFG 8 is identified without explaining why CFG 16 degrades."
    },
    rubric: mkRubric(
      [
        "Difüzyonu hazır resmi kopyalama veya silgiyle açma sanır.|Thinks diffusion copies or wipes off a hidden photo.",
        "Adım sayısını bilir ancak seed veya CFG rolünü karıştırır.|Knows step count but confuses seed or CFG.",
        "Difüzyon, seed, adım sayısı, CFG ve latent karışım kavramlarını doğru açıklar.|Accurately explains diffusion, seed, steps, CFG, and latent blending.",
        "Sınıf 3B küre simülasyonu ile gerçek piksel difüzyonu arasındaki farkı net açıklar.|Clearly distinguishes the 60-orb teaching model from real pixel diffusion."
      ],
      [
        "Birden fazla ayarı aynı anda değiştirip adil karşılaştırma yapmaz.|Changes multiple settings at once.",
        "Yalnız bir parametreyi dener, seed tekrarını test etmez.|Tests one control without checking seed replay.",
        "Seed, Adım ve CFG'yi tek değişkenle test edip ≥90 puan ve %100 seed tekrarı doğrular.|Isolates Seed, Steps, and CFG one at a time, hitting ≥90 and 100% seed replay.",
        "Latent karışım dahil tüm parametreleri düzenli A/B tablosuyla belgeler.|Documents all parameters including latent blending in clean A/B tables."
      ],
      [
        "Yarılanma sapmasını veya CFG puanlarını yanlış okur.|Misreads halving offsets or CFG scores.",
        "Artış/düşüş yönünü söyler ama sayısal değerleri kaydetmez.|Notes direction without recording numeric values.",
        "32→16→4 sapmasını, 31→39→94 adım artışını ve 50→94→45 CFG eğrisini doğru yorumlar.|Accurately interprets 32→16→4, 31→39→94, and 50→94→45 trends.",
        "`CFG / (1 + sapma)` formülünün adım ve CFG etkisini nasıl birleştirdiğini açıklar.|Explains how `CFG / (1 + error)` combines guidance and denoising precision."
      ],
      [
        "'CFG yükseldikçe hep iyileşir' yanılgısını sürdürür.|Holds onto 'higher CFG is always better'.",
        "Dengeli CFG gerektiğini söyler ama aşırı CFG zararını kanıtlamaz.|Notes balanced CFG without citing distortion at CFG=16.",
        "Seed determinizmini ve ters-U CFG etkisini deney verisiyle savunur.|Justifies seed determinism and inverted-U CFG curve with trial numbers.",
        "Hem bilimsel üretim modelini hem etik şeffaflığı tutarlı kanıtla savunur.|Integrates scientific explanation with transparent generative-art ethics."
      ],
      [
        "Bulanık görseli düzeltmek için alakasız ayarlar önerir.|Suggests unrelated tweaks for a blurry cover.",
        "Yalnız bir ayarı (adım veya CFG) hatırlar.|Remembers only one control.",
        "Seed sabitken adım + dengeli CFG ayarlaması ve AI etiketi önerir.|Applies locked seed + steps + balanced CFG plus AI disclosure.",
        "Kontrollü yaratıcı iş akışı ve okul sergisi şeffaflık kuralı tasarlar.|Designs a controlled creative workflow and school disclosure policy."
      ]
    )
  };

  // LAB 9 — GERÇEK Mİ, YAPAY MI?
  M[9] = {
    labIdx: 9,
    slug: "detective",
    worksheet: {
      title: "Çalışma Kâğıdı · Gerçek mi, Yapay mı?|Worksheet · Real or AI? Detective",
      objective: "3B gölge/ayna fiziğini, 'Kanıt yetersiz' kararını, C2PA kapsamını ve iki bağımsız kaynakla doğrulamayı uygulamak.|Apply 3D shadow/mirror physics, 'Insufficient evidence' verdicts, C2PA limits, and two-source verification.",
      problem: "Sınıf grubuna çarpıcı bir fotoğraf ve başlık düştü. Görsel gerçek olsa bile başlık yanlış olabilir mi? İki ayrı kaynağı açıp yalnız belgelerin desteklediği kararı ver!|A dramatic photo and caption hit the class chat. Can a real photo carry a false claim? Open two separate sources and decide only what records support!",
      prediction: "Bir haberde 3 iddia var (gün, yer, etkinlik). Takvim, harita ve program belgelerini sırayla kontrol ettikçe (1→2→3 belge) desteksiz iddia sayısı nasıl değişir?|A post makes 3 claims (date, place, event). As you check calendar, map, and programme (1→2→3 docs), how many claims remain unsupported?",
      steps: [
        "1) Aşama 3 Deney Rotası'nda kontrol edilen belgeyi A=1 ve B=3 olarak çalıştır; desteksiz iddia sayısını yaz.|1) Run Phase 3 Inquiry Trail at 1 vs. 3 checked documents; log unsupported claims.",
        "2) 3B Dedektif Masası'nda Gölge Vaka B (bulutlu) ve C2PA Kart 3'ü incele; neden 'Kanıt yetersiz' veya bağlam kontrolü gerektiğini not al.|2) Inspect 3D Shadow Case B (overcast) and C2PA Card 3; note why 'Insufficient evidence' or context check applies.",
        "3) Aşama 4 'Haberi izine kadar takip et' uygulamasında 3 vakada da hem Birincil hem Bağımsız kaynağı açıp yalnız belgelerin desteklediği kararı kaydet.|3) In Phase 4 'Trace a story to its source', open both Primary and Independent sources across all 3 cases and record verdicts."
      ],
      tableHeaders: ["Vaka / Deney|Case / Trial", "Açılan Kaynaklar|Opened Sources", "Görsel / Fizik İpucu|Visual Clue", "Doğru Karar|Verdict", "Gerekçe|Reasoning"],
      tableRows: [
        "3B Gölge Vaka A (Güneşli)|3D Shadow Case A (Sunlit)",
        "3B Gölge Vaka B (Bulutlu)|3D Shadow Case B (Overcast)",
        "Aşama 4 · Vaka 1|Phase 4 · Case 1",
        "Aşama 4 · Vaka 2|Phase 4 · Case 2",
        "Aşama 4 · Vaka 3|Phase 4 · Case 3"
      ],
      abPrompt: "Tek bir belge kontrol etmek (A=1) ile üç farklı belgeyi kontrol etmek (B=3) arasındaki fark nedir? İlk belge tüm haberi doğrular mı?|Compare checking 1 document vs. 3 documents. Does the first document verify the entire story?",
      chart: {
        title: "Kontrol Edilen Belge Sayısına Göre Desteksiz Kalan İddia (3 İddia)|Unsupported Claims Remaining vs. Documents Checked (out of 3)",
        unit: "iddia|claims",
        max: 3,
        bars: [{ lbl: "1 belge|1 doc", val: 2 }, { lbl: "2 belge|2 docs", val: 1 }, { lbl: "3 belge|3 docs", val: 0 }],
        question: "Yalnız takvimi (1 belge) kontrol eden bir dedektif yer ve etkinlik iddiaları hakkında kesin hüküm verebilir mi?|Can a detective who checked only the calendar (1 doc) confirm the place and event claims?"
      },
      openQuestions: [
        "Bir fotoğrafta C2PA içerik kaydının bulunmaması tek başına neden 'kesin sahte' anlamına gelmez?|Why does missing C2PA metadata alone never prove a photo is fake?",
        "Yapay zekâ gelecekte gölgeleri ve aynaları kusursuz çizse bile bir habere güvenip güvenmeyeceğimizi nasıl belirleriz?|Even when AI draws flawless shadows and mirrors, how can we decide whether to trust a news post?"
      ],
      transfer: "Okul gazetesine bilinmeyen bir hesaptan meta verisiz çok çarpıcı bir fotoğraf geldi. Editör olarak izleyeceğin 3 adımı yaz.|An unknown account sends a metadata-free viral photo to the school paper. Write your 3-step editor protocol.",
      selfChecks: [
        "Yeterli ipucu olmadığında 'Kanıt yetersiz' demenin bilimsel olduğunu biliyorum.|I know 'Insufficient evidence' is the right verdict when cues are inconclusive.",
        "C2PA eksikliğinin tek başına sahtecilik kanıtı olmadığını açıklayabiliyorum.|I can explain why missing C2PA alone is not proof of forgery.",
        "Gerçek bir fotoğrafın yanlış bağlamda kullanılabileceğini kaynak izlemeyle gösterebiliyorum.|I can catch real photos used in false contexts via source tracing."
      ],
      exitTicket: "Çıkış Bileti: 'Çok gerçekçi, gölgeleri de düzgün; demek ki kesin gerçek' düşüncesindeki yanılgıyı bir cümlede açıkla.|Exit Ticket: Explain in one sentence the flaw in 'It looks super realistic with neat shadows, so it must be real.'"
    },
    answerKey: {
      expectedTable: [
        ["3B Gölge Vaka A (Güneşli)|3D Shadow Case A (Sunlit)", "Tutarsız / Şüpheli (ağaç sağa, robot sola/güneşe gölge)|Inconsistent / Suspicious (tree right, robot left)"],
        ["3B Gölge Vaka B (Bulutlu)|3D Shadow Case B (Overcast)", "Kanıt yetersiz (dağınık ışık, net gölge yok)|Insufficient evidence (diffuse light, no directional shadow)"],
        ["Aşama 4 · Vaka 1 (2 kaynak açık)|Phase 4 · Case 1 (both sources)", "Doğrulandı / Desteklendi (index 1 ✓)|Supported / Verified (index 1 ✓)"],
        ["Aşama 4 · Vaka 2 (2 kaynak açık)|Phase 4 · Case 2 (both sources)", "Yanlış bağlam / Çelişiyor (index 2 ✓)|False context / Contradicted (index 2 ✓)"],
        ["Aşama 4 · Vaka 3 (2 kaynak açık)|Phase 4 · Case 3 (both sources)", "Kanıt yetersiz (index 0 ✓)|Insufficient evidence (index 0 ✓)"]
      ],
      calculations: "Aşama 3: desteksiz = 3 − kontrol edilen belge (1→2, 2→1, 3→0). Aşama 4: Her vakada hem Birincil (`opened & 2`) hem Bağımsız (`opened & 4`) kaynak açılmadan karar onaylanmaz; beklenen hükümler Vaka 0→1, Vaka 1→2, Vaka 2→0.|Phase 3: unsupported = 3 − docs (2, 1, 0). Phase 4 requires both Primary (`&2`) and Independent (`&4`) sources open; expected verdicts are [1, 2, 0].",
      abAnswer: "İlk belge yalnızca kendi ilgili iddiasını (gün) destekler; yer ve etkinlik için ayrı belgeler gerekir. 3 farklı belgeyle 3 iddianın tamamı doğrulanır.|The first document only verifies the date; place and event remain open until all 3 independent checks are done.",
      chartAnswer: "Hayır; 2 iddia (yer ve etkinlik) hâlâ desteksizdir ve ek kaynak gerekir.|No; 2 claims (place and event) remain unsupported and require separate records.",
      openAnswers: [
        "Sosyal medya uygulamaları, ekran görüntüleri ve eski kameralar gerçek fotoğrafların da meta verisini siler; yokluğu yalnız 'kayıt yok' demektir.|Social platforms, screenshots, and older cameras strip metadata from real photos; absence only means unrecorded.",
        "İlk paylaşan kaynağı, en az bir bağımsız güvenilir kurumu, tarih/yer bağlamını ve varsa C2PA geçmişini kontrol ederek (yanal okuma).|Via lateral reading: trace primary publisher, check independent trusted records, verify date/context, and inspect provenance."
      ],
      transferAnswer: "1) İlk kaynağı ve çekim tarihini araştırmak, 2) Olayı en az bir bağımsız güvenilir kaynaktan teyit etmek, 3) Doğrulanamazsa 'Kanıt yetersiz' diyerek yayınlamayı bekletmek.|1) Trace original author/date, 2) Corroborate via an independent trusted source, 3) Hold publication as 'Insufficient evidence' if unverified.",
      alternatives: [
        "Ayna Testi Vaka B (dar buğulu ayna → Kanıt yetersiz) örneğini ekleyen öğrencilere tam puan verin.|Also credit citing Mirror Case B (narrow frosted mirror → Insufficient evidence)."
      ],
      partialCredit: "Yalnız bir kaynağı açıp doğru tahmini şansla bulan öğrenciye kaynak kanıtı eksik olduğu için yarım puan verin.|Award half credit if verdict was guessed without consulting both primary and independent sources."
    },
    rubric: mkRubric(
      [
        "Her görsel hatayı AI, her gerçekçi resmi gerçek veya C2PA yokluğunu sahte sanır.|Treats any blur as AI, any realistic photo as real, or missing C2PA as fake.",
        "Deepfake ve C2PA'yı tanımlar ama 'Kanıt yetersiz' ayrımını kaçırır.|Defines deepfake/C2PA yet misses when 'Insufficient evidence' applies.",
        "Fizik ipucu, C2PA kapsamı, bağlam dışı gerçek medya ve 'Kanıt yetersiz' kararlarını doğru ayırır.|Accurately separates physics cues, C2PA scope, false context, and insufficient evidence.",
        "Görsel kusurların ötesinde yanal okuma ve bot ağı davranışlarını bütüncül açıklar.|Explains lateral reading, provenance limits, and coordinated bot networks holistically."
      ],
      [
        "Kaynak açmadan veya tarayıcıyı kullanmadan karar verir.|Decides without running scanners or opening sources.",
        "Yalnız bir kaynağı açar; tüm vakaları tamamlamaz.|Opens only one source or skips cases.",
        "3B tarayıcıyı ve Aşama 4'te tüm 3 vaka için her iki kaynağı açarak hüküm verir.|Uses 3D scanners and opens both primary & independent sources across all 3 Phase 4 cases.",
        "Gölge, ayna, C2PA, bot ağı ve 3 vaka dosyasında eksiksiz kanıt günlüğü tutar.|Maintains complete evidence logs across all 4 3D tools and all 3 case files."
      ],
      [
        "Desteksiz iddia sayısını veya kaynak eşleşmesini yanlış çıkarır.|Miscounts unsupported claims or misreads source records.",
        "Tek tek ipuçlarını okur ama çelişen başlık/tarihi birleştiremez.|Reads clues individually without spotting headline–date conflicts.",
        "2→1→0 iddia azalışını ve 3 vakanın belge–hüküm eşleşmesini doğru kurar.|Correctly matches 2→1→0 claims and all 3 case verdicts to documents.",
        "Görsel kanıt, meta veri ve bağımsız kayıt arasındaki tutarlılığı sistematik analiz eder.|Systematically cross-checks visual, metadata, and independent records."
      ],
      [
        "Sezgiyle ('gerçek gibi duruyor') karar verir.|Bases verdicts purely on gut feel ('looks real').",
        "Kısmi gerekçe yazar ama hangi belgenin neyi kanıtladığını belirtmez.|Gives partial reasons without citing which record proves what.",
        "Her kararı doğrudan ilgili belge veya fiziksel çelişkiyle gerekçelendirir.|Justifies every verdict with specific records or physical contradictions.",
        "Kanıt eksikliğinde hüküm vermekten kaçınmanın bilimsel gereğini net savunur.|Articulates clearly why withholding judgment ('Insufficient evidence') is rigorous."
      ],
      [
        "Doğrulanmamış çarpıcı haberi hemen paylaşmayı önerir.|Recommends sharing viral unverified posts immediately.",
        "Yalnızca 'birisine sorarım' gibi genel tepki verir.|Gives only a vague response like 'ask someone'.",
        "Okul gazetesi ve sohbet grubu için çok kaynaklı doğrulama adımı yazar.|Writes a multi-source verification protocol for school news and chats.",
        "Ters kaynak izleme, bağımsız teyit ve sorumlu yayın bekletme protokolü tasarlar.|Designs a complete newsroom protocol covering tracing, corroboration, and holding."
      ]
    )
  };

  // LAB 10 — ADİL YAPAY ZEKÂ MAHKEMESİ
  M[10] = {
    labIdx: 10,
    slug: "fair",
    worksheet: {
      title: "Çalışma Kâğıdı · Adil Yapay Zekâ Mahkemesi|Worksheet · Fair AI Courtroom",
      objective: "Kabul oranı farkını yüzde puan (yp) olarak hesaplamak, gizli proxy sızıntısını temizlemek ve gizlilik + insan denetimini uygulamak.|Compute acceptance gaps in percentage points (pp), eliminate hidden proxy bias, and enforce privacy + human review.",
      problem: "Burs komisyonunda Grup A ve Grup B öğrencilerinin başarı puanları birebir aynı (85, 74, 71, 68, 62, 53) olduğu hâlde başlangıçta Grup A'dan 5, Grup B'den yalnız 1 kişi burs alıyor (67 yp fark!). Sistemi 0 hata ve 0 yp farkla adil hâle getir!|Both groups share identical scores (85, 74, 71, 68, 62, 53), yet Group A gets 5 scholarships and Group B only 1 (67 pp gap!). Make the committee reach 0 errors and 0 pp gap!",
      prediction: "İki atölyede 20'şer başvuru var; Grup A'da 16 kabul (%80). Grup B kabul sayısı 6'dan 16'ya çıkarsa aradaki yüzde puan farkı nasıl değişir?|Two clubs have 20 applicants each; 16 admitted in A (80%). As B admissions rise from 6 to 16, how does the pp gap change?",
      steps: [
        "1) Aşama 3 Deney Rotası'nda B kabul sayısını A=6 ve B=16 olarak dene; yüzde puan farkını tabloya yaz.|1) Run Phase 3 Inquiry Trail at B=6 and B=16; log the percentage-point gap.",
        "2) Aşama 4 'Burs komisyonu' uygulamasında başlangıçtaki Grup A haksız kabul (FP), Grup B kaçırılan hak (FN) ve yp farkını kaydet.|2) In Phase 4 'Scholarship committee', record initial Group A false admits, Group B missed eligible students, and pp gap.",
        "3) Mahalle proxy'sini kapat, gereksiz kişisel veriyi kaldır, sınırda dosyalar için insan incelemesini aç ve gerekçeli mahkeme kararını onayla.|3) Turn off neighbourhood proxy, remove private data, enable human review, and submit your reasoned ruling."
      ],
      tableHeaders: ["Deney / Ayar|Trial / Setting", "Grup A Kabul|Group A Admits", "Grup B Kabul|Group B Admits", "Fark (yp / pp)|Gap (pp)", "Hata (Haksız / Kaçırılan)|Errors (False / Missed)"],
      tableRows: [
        "Aşama 3 · Deney A (B = 6 / 20)|Phase 3 · Trial A (B = 6 / 20)",
        "Aşama 3 · Deney B (B = 16 / 20)|Phase 3 · Trial B (B = 16 / 20)",
        "Aşama 4 · Başlangıç (Proxy + Özel Veri)|Phase 4 · Default (Proxy + Private Data)",
        "Aşama 4 · Proxy Kapalı + İnsan + Gizlilik|Phase 4 · Clean + Review + Privacy"
      ],
      abPrompt: "İki grupta da kabul oranları tam eşit (%80 ve %80, fark 0 yp) çıksa bile neden karar ölçütlerini ve itiraz hakkını incelemeye devam etmeliyiz?|Even if both groups have equal 80% acceptance rates (0 pp gap), why must we still review decision criteria and appeal rights?",
      chart: {
        title: "A Grubu 16/20 (%80) İken B Kabul Sayısına Göre Fark (Yüzde Puan / yp)|Acceptance-Rate Gap (pp) vs. Group B Admissions (Group A = 16/20)",
        unit: "yp|pp",
        max: 60,
        bars: [{ lbl: "B = 6 (%30)|B = 6 (30%)", val: 50 }, { lbl: "B = 12 (%60)|B = 12 (60%)", val: 20 }, { lbl: "B = 16 (%80)|B = 16 (80%)", val: 0 }],
        question: "B=6 iken Grup A %80, Grup B %30'dur. Bu farkı neden '%50' yerine '50 yüzde puan (50 yp)' diye yazmalıyız?|At B=6, Group A is 80% and Group B is 30%. Why write '50 percentage points (50 pp)' instead of '50% higher'?"
      },
      openQuestions: [
        "3B Mahkeme'de 'Mahalle' sütununu kapattığın hâlde 'Okul Servis Süresi (dk)' açık kaldığında terazi neden hâlâ eğik durdu?|Why did the 3D Scale stay tilted when 'Neighbourhood' was off while 'Commute Time (min)' remained on?",
        "Gereksiz kişisel verileri (ev adresi, telefon, şifre) yapay zekâ tablosundan çıkarmak neden zorunludur?|Why must unnecessary personal data (home address, phone, password) be removed from AI tables?"
      ],
      transfer: "Bir belediye park bütçesini yalnızca akıllı telefon uygulamasından gelen şikâyetlere göre dağıtan AI kuruyor. Hangi adalet riskini görüyorsun ve nasıl düzeltirsin?|A city allocates park funds using only smartphone app complaints. Identify the bias risk and propose a fairer fix.",
      selfChecks: [
        "Yüzde (%) ile yüzde puan (yp) farkını doğru kullanabiliyorum.|I use percentages (%) and percentage points (pp) accurately.",
        "Dolaylı (proxy) değişkenlerin gizli önyargı taşıdığını gösterebiliyorum.|I can identify indirect proxy variables carrying hidden bias.",
        "Gizlilik, insan denetimi ve itiraz hakkının adil AI için zorunlu olduğunu savunabiliyorum.|I can justify privacy, human oversight, and appeal rights for fair AI."
      ],
      exitTicket: "Çıkış Bileti: 'İki gruptan %50–%50 veri koydum, artık adalet sorunu bitti' cümlesindeki eksikliği bir cümlede açıkla.|Exit Ticket: Explain in one sentence what is missing from 'I balanced the dataset 50%–50%, so fairness is completely solved.'"
    },
    answerKey: {
      expectedTable: [
        ["Aşama 3 · B = 6 / 20 (%30)|Phase 3 · B = 6 / 20 (30%)", "A: %80, B: %30 → Fark = 50 yp|A: 80%, B: 30% → Gap = 50 pp"],
        ["Aşama 3 · B = 16 / 20 (%80)|Phase 3 · B = 16 / 20 (80%)", "A: %80, B: %80 → Fark = 0 yp|A: 80%, B: 80% → Gap = 0 pp"],
        ["Aşama 4 · Başlangıç (Proxy=1)|Phase 4 · Default (Proxy=1)", "A: 5/6 (%83), B: 1/6 (%17) → Fark = 67 yp · 2 haksız (A), 2 kaçırılan (B)|A: 5/6, B: 1/6 → Gap = 67 pp · 2 false admits (A), 2 missed (B)"],
        ["Aşama 4 · Temiz + İnsan + Gizlilik|Phase 4 · Clean + Review + Privacy", "A: 3/6 (%50), B: 3/6 (%50) → Fark = 0 yp · 0 hata ✓|A: 3/6, B: 3/6 → Gap = 0 pp · 0 errors ✓"]
      ],
      calculations: "Aşama 3: `100 * abs(16 − B) / 20` → B=6: 50 yp; B=12: 20 yp; B=16: 0 yp. Aşama 4: İki grupta da hak eden (≥70) tam 3'er öğrenci (85, 74, 71) vardır. Proxy (±8) açıkken A'da 68 ve 62 puanlılar haksız kabul edilir (5/6), B'de 74 ve 71 elenir (1/6) → `round(100*4/6) = 67 yp`. Proxy=0, review=1, privacy=0 ile 0 hata ve 0 yp elde edilir.|Phase 3: `100 * abs(16 − B) / 20` → 50, 20, 0 pp. Phase 4: 3 eligible (≥70) in each group; ±8 proxy yields 5/6 vs 1/6 (67 pp, 4 errors); clean+review+privacy yields 3/6 vs 3/6 (0 pp, 0 errors).",
      abAnswer: "Tek bir özet oran eşit olsa da içeride yanlış kişilere karar verilmiş, gizli proxy kullanılmış veya sınırda vakalara itiraz hakkı tanınmamış olabilir.|Equal summary rates alone do not guarantee individual accuracy, clean criteria, privacy, or appeal rights.",
      chartAnswer: "80 − 30 = 50 yüzde puan mutlak farktır. '%50 daha fazla' ifadesi 30'un %50'si (+15 → %45) ile karıştırılacağı için bilimsel olarak yüzde puan (yp/pp) kullanılır.|80 − 30 is an absolute difference of 50 percentage points; '50% higher' would mean 45% instead of 80%.",
      openAnswers: [
        "Okul servis süresi hangi mahalleden gelindiğini dolaylı olarak ele veren bir proxy değişkeni olduğu için aynı önyargıyı taşımaya devam etti.|Commute time acted as an indirect proxy reconstructing neighbourhood and sustaining the bias.",
        "Görevle ilgisiz kişisel veriler veri sızıntısı ve mahremiyet riski doğurur ve konu dışı önyargılara kapı açar (veri minimizasyonu).|Task-irrelevant personal fields risk privacy breaches and invite unrelated bias (data minimisation)."
      ],
      transferAnswer: "Akıllı telefon/uygulamayı az kullanan mahalleler (yaşlı/düşük erişimli bölgeler) eksik temsil edilir. Çözüm: Yerinde saha incelemesi, muhtarlık/kâğıt başvurusu ve nüfus ihtiyacını da veri tabanına katmak.|Low-app areas get underrepresented. Fix: add field inspections, paper/offline channels, and demographic need indicators.",
      alternatives: [
        "3B Adalet Terazisi'nde Grup B payını %45–50 aralığına (örn. %46 → Δ5 yp) getirip dengelemeyi yazan örnekler de tam puandır.|Citing 3D Scale balancing at 45%–50% share (e.g., 46% → Δ5 pp) also receives full credit."
      ],
      partialCredit: "Proxy'yi kapatıp gizlilik veya insan incelemesini unutan öğrenciye 1.5/2 verin.|Award 1.5/2 if proxy is removed while privacy or human review is overlooked."
    },
    rubric: mkRubric(
      [
        "Veri önyargısını makine niyeti sanır; % ve yp farkını karıştırır.|Attributes bias to machine intent; confuses % with pp.",
        "Temsil eksikliğini tanımlar ama proxy değişkenini veya insan denetimini atlar.|Defines representation bias yet overlooks proxies or human review.",
        "Veri önyargısı, yp farkı, proxy sızıntısı, gizlilik ve insan denetimini doğru açıklar.|Accurately explains data bias, pp gaps, proxy leaks, privacy, and human review.",
        "Tek metrik eşitliğinin neden yetmediğini çok boyutlu etik çerçevede yorumlar.|Explains multi-dimensional fairness beyond equalising one summary rate."
      ],
      [
        "Yalnız bir ayarı değiştirir; burs komisyonunda 0 hataya ulaşmaz.|Tweaks only one control and fails to clear errors.",
        "Proxy'yi kapatır ama gizlilik veya insan denetimini eksik bırakır.|Removes proxy yet leaves privacy or human review unfinished.",
        "Proxy, gizlilik ve insan incelemesini birlikte düzeltip 0 hata & gerekçeli karara ulaşır.|Fixes proxy, privacy, and human review to reach 0 errors & reasoned ruling.",
        "3B Terazi (%45–50), Işık Adaleti, Proxy ve Burs Komisyonu deneylerinin tamamını eksiksiz yürütür.|Completes 3D Scale, Lighting, Proxy, and Scholarship trials systematically."
      ],
      [
        "Yüzde puan farkını veya haksız kabul / kaçırılan sayısını yanlış hesaplar.|Miscalculates pp gaps or error counts.",
        "Farkı hesaplar ancak iki hata türünü (A'da haksız kabul vs. B'de kaçırılan) ayırmaz.|Computes gap without distinguishing false admits vs. missed eligible students.",
        "50→20→0 yp ve 67 yp→0 yp dönüşümünü her iki hata türüyle doğru analiz eder.|Accurately analyses 50→20→0 pp and 67→0 pp alongside both error types.",
        "Yüzde puan hassasiyetiyle alt grup hatalarını tablo üzerinden tam raporlar.|Reports subgroup errors cleanly with exact percentage-point precision."
      ],
      [
        "'50–50 veri tüm sorunu çözer' veya 'bilgisayar tarafsızdır' iddiasını sürdürür.|Holds onto '50–50 fixes all' or 'computers are neutral'.",
        "Haksızlık olduğunu söyler ama proxy kanıtına bağlamaz.|Notes unfairness without linking it to proxy evidence.",
        "Dolaylı proxy etkisini ve sınırda vakalarda insan itirazını deneyle savunur.|Uses evidence to defend proxy removal and human appeal on borderline cases.",
        "Temsil, proxy, gizlilik ve hesap verebilirlik arasında tutarlı kanıt zinciri kurar.|Connects representation, proxies, privacy, and accountability coherently."
      ],
      [
        "Belediye park uygulamasındaki temsil eksikliğini fark edemez.|Misses selection bias in the city park app scenario.",
        "Sorunu fark eder ama somut çözüm önermez.|Spots the bias without proposing a concrete fix.",
        "Eksik temsil riskini tanımlar ve kapsayıcı çok kanallı veri çözümü önerir.|Identifies underrepresentation and proposes inclusive multi-channel data.",
        "Hastane/belediye gibi kritik alanlar için 4 sütunlu etik onay listesi tasarlar.|Designs a full 4-pillar ethics checklist for civic or healthcare AI."
      ]
    )
  };

  // LAB 11 — AKILLI SİSTEM MUCİDİ
  M[11] = {
    labIdx: 11,
    slug: "swarm",
    worksheet: {
      title: "Çalışma Kâğıdı · Akıllı Sistem Mucidi|Worksheet · Smart System Inventor",
      objective: "Boids sürü kurallarında uyum–güvenlik ayrımını, bütçe–pil kısıtlı kurtarma fiziğini ve 12 haftalık sistem tasarımını uygulamak.|Apply Boids harmony vs. safety, budget–battery rescue physics, and 12-week capstone system design.",
      problem: "Fırtınalı Eko-Ada'da 4 yardım noktasına ilaç ulaştırman gerekiyor. Toplam bütçen 12 kredi; 0 çarpışma ile pil bitmeden 4/4 teslimat yapabilecek filo mimarisini bul!|Deliver medicine to 4 Eco-Island beacons during a storm within a 12-credit budget, zero collisions, and before battery runs out!",
      prediction: "4 ayrı kurtarma aracının gidiş-dönüş süreleri 3, 6, 8 ve 11 dakika. Araç başı pil 4 dk'dan 12 dk'ya çıkarsa kaç güvenli sefer yapılabilir?|Four drones have round trips of 3, 6, 8, and 11 min. As battery per drone rises from 4 to 12 min, how many safe trips succeed?",
      steps: [
        "1) Aşama 3 Deney Rotası'nda pil süresini A=4 dk ve B=12 dk çalıştırıp güvenli sefer sayılarını yaz.|1) Run Phase 3 Inquiry Trail at battery A=4 min and B=12 min; log safe trips.",
        "2) 3B Sürü Kuralları'nda 30/80/80 ile 40/80/80 ayarlarında Sürü Uyumu ve Güvenlik durumunu karşılaştır.|2) In 3D Boids Rules, compare Swarm Harmony and Safety at 30/80/80 vs. 40/80/80.",
        "3) Aşama 4 'Fırtınada yardım uçuşu' uygulamasında bütçe ≤12 kredi koşuluyla en az 3 kombinasyon dene ve 4/4, 0 çarpışma çözümünü kaydet.|3) In Phase 4 'Relief flights in a storm', test ≥3 combinations within ≤12 credits and log the 4/4, 0-collision optimum."
      ],
      tableHeaders: ["Tasarım / Ayar|Design / Config", "Maliyet (/12)|Cost (/12)", "Ulaşılan (/4)|Reached (/4)", "Çarpışma|Collisions", "Süre / Durum|Steps / Status"],
      tableRows: [
        "Aşama 3 · Pil 4 dk vs. 12 dk|Phase 3 · Battery 4 vs. 12 min",
        "Aşama 4 · Tek Araç + Geniş + 55 Pil|Phase 4 · 1 Drone + Wide + 55 Bat",
        "Aşama 4 · 4 Araç + Geniş + 96 Pil|Phase 4 · 4 Drones + Wide + 96 Bat",
        "Aşama 4 · 4 Araç + Geniş + 40 Pil|Phase 4 · 4 Drones + Wide + 40 Bat",
        "Aşama 4 · 4 Araç + Geniş + 55 Pil|Phase 4 · 4 Drones + Wide + 55 Bat"
      ],
      abPrompt: "4 araç + Geniş sensör ile 96 adımlık pil neden kalkamadı, 40 adımlık pil neden yetmedi ve 55 adımlık pil neden tam dengeyi sağladı?|With 4 drones + Wide sensor, why didn't the 96-step battery launch, why did 40 fail, and why did 55 succeed?",
      chart: {
        title: "Araç Başına Pil Süresine Göre Güvenli Sefer Sayısı (Rotalar: 3, 6, 8, 11 dk)|Safe Trips Completed vs. Battery Duration (Round Trips: 3, 6, 8, 11 min)",
        unit: "sefer|trips",
        max: 4,
        bars: [{ lbl: "4 dk|4 min", val: 1 }, { lbl: "8 dk|8 min", val: 3 }, { lbl: "12 dk|12 min", val: 4 }],
        question: "Bir rota 9 dakika sürüyor, pil 10 dakika ama 2 dakika yedek zorunlu. Bu uçuş güvenli midir? Neden?|A route takes 9 min on a 10-min battery with a mandatory 2-min reserve. Is launching safe? Why?"
      },
      openQuestions: [
        "Boids'de 30/80/80 ayarında uyum yüksek görünmesine rağmen sistem neden güvenlik uyarısı verdi?|In Boids, why did 30/80/80 trigger a safety warning despite high alignment?",
        "Final projenin A ve B modellerinde gereksiz karar ve kaçan örnek sayıları nasıl değişti? Hangi sürümü neden seçtin?|How did extra actions and misses change from A to B in your project? Which model did you choose and why?"
      ],
      transfer: "Okulun için akıllı geri dönüşüm ve enerji tasarruf sistemi tasarlıyorsun. 12 haftalık ilkelerle (veri, model, gizlilik, insan denetimi) 4 maddelik özet yaz.|Design a smart recycling & energy-saving system for your school using 4 principles from Weeks 1–12 (data, model, privacy, human oversight).",
      selfChecks: [
        "Boids'de Ayrılma, Hizalanma ve Birlik kurallarının sürü davranışını nasıl oluşturduğunu açıklayabiliyorum.|I can explain how Separation, Alignment, and Cohesion create swarm motion.",
        "Bütçe, pil, sensör ve görev paylaşımı arasındaki mühendislik ödünleşimini analiz edebiliyorum.|I can analyse budget, battery, sensor, and dispatch trade-offs.",
        "12 haftalık AI ilkelerini (veri, güvenlik, etik, insan denetimi) bir sistemde birleştirebiliyorum.|I can combine 12 weeks of AI principles (data, safety, ethics, oversight) in one system."
      ],
      exitTicket: "Çıkış Bileti: 'Yapay zekâ artık her kararımızda insanın yerini tamamen alabilir' iddiasına 12 haftalık kanıtlarınla bir cümlelik bilimsel yanıt yaz.|Exit Ticket: Give a one-sentence scientific response to 'AI can now replace humans in every decision' using evidence from Weeks 1–12."
    },
    answerKey: {
      expectedTable: [
        ["Aşama 3 · Pil 4 / 8 / 12 dk|Phase 3 · Battery 4 / 8 / 12 min", "1 / 4 → 3 / 4 → 4 / 4 güvenli sefer|1 / 4 → 3 / 4 → 4 / 4 safe trips"],
        ["Aşama 4 · Tek Araç (2) + Geniş (2) + 55 Pil (2)|Phase 4 · 1 Drone + Wide + 55 Bat", "6 / 12 kredi · Süre yetmez (< 4/4)|6 / 12 credits · Runs out of time (< 4/4)"],
        ["Aşama 4 · 4 Araç (8) + Geniş (2) + 96 Pil (4)|Phase 4 · 4 Drones + Wide + 96 Bat", "14 / 12 kredi → Bütçe aşıldı, uçuş başlamaz!|14 / 12 credits → Over budget, no launch!"],
        ["Aşama 4 · 4 Araç (8) + Geniş (2) + 40 Pil (0)|Phase 4 · 4 Drones + Wide + 40 Bat", "10 / 12 kredi · 40 adımda 4/4'e ulaşamaz|10 / 12 credits · Insufficient battery for 4/4"],
        ["Aşama 4 · 4 Araç (8) + Geniş (2) + 55 Pil (2)|Phase 4 · 4 Drones + Wide + 55 Bat", "12 / 12 kredi · 4/4 teslimat · 0 çarpışma · 53/55 adım ✓|12 / 12 credits · 4/4 rescued · 0 collisions · 53/55 steps ✓"]
      ],
      calculations: "Aşama 3: gidiş-dönüş ≤ pil (4→1, 8→3, 12→4). Aşama 4: `cost = fleet(2 veya 8) + sensor(0, 2, 2) + battery(0, 2, 4) ≤ 12`. Tek geçerli optimal çözüm: `fleet=1 (8) + sensor=2 Geniş (2) + battery=1 55-adım (2) = 12 kredi` → `simulateRescueMission` sonucu 4/4 fener, 53/55 adım, 0 çarpışma!|Phase 3 counts round trips ≤ battery (1, 3, 4). Phase 4 budget ≤ 12: `cost = fleet(2 or 8) + sensor(0, 2, 2) + battery(0, 2, 4)`. Optimal valid design: `fleet=1 (8) + wide sensor (2) + 55-step battery (2) = 12 credits` achieves 4/4 rescued in 53/55 steps with 0 collisions.",
      abAnswer: "96 adımlık pil 8+2+4=14 krediyle 12 kredi bütçeyi aştı; 40 adımlık pil 53 adım süren kurtarmaya yetmedi; 55 adımlık pil tam 12 krediyle 53 adımda 4/4 ve 0 çarpışma sağladı.|96 steps cost 14 > 12 credits; 40 steps fell short of the 53-step mission; 55 steps hit 12 credits exactly and finished 4/4 in 53 steps with 0 collisions.",
      chartAnswer: "Hayır; 9 + 2 = 11 dk gerekir, 10 dk pille yalnız 1 dk yedek kalır ve güvenlik sınırı ihlal edilir. Daha kısa rota seçilmelidir.|No; 9 + 2 = 11 min exceeds the 10-min battery, violating the mandatory 2-min reserve.",
      openAnswers: [
        "Ayrılma=30 güvenlik eşiğinin (35) altında kaldığı için çarpışma riski doğdu; uyum yüksek olsa da güvenlik ayrı denetlenir.|Separation=30 fell below the 35 safety floor, creating collision risk; harmony and safety are checked separately.",
        "Deneme kayıtlarına bakın. İki modelin hatalarını ayrı sayıp bir örneğin etkisini açıklayan gerekçeyi kabul edin.|Check the recorded trials. Look for both error counts and an explanation of the impact of one case."
      ],
      transferAnswer: "Dengeli/görmediği testli sensör sınıflandırıcı + yüz/kişisel veri toplamayan gizlilik + farklı sınıflarda adil test + öğrenci/öğretmen insan denetimi ve kapatma anahtarı.|Balanced unseen-tested sensor model + zero face/personal data + cross-room fair testing + human oversight and manual override.",
      alternatives: [
        "A veya B seçilebilir. Tercih edilen model en az 6/8 doğru vermeli ve gerekçe sonuçlarla uyumlu olmalıdır.|Either model can be selected. Expect at least 6/8 correct and reasoning consistent with the recorded results."
      ],
      partialCredit: "12 kredilik çözümü bulup bütçe/pil ödünleşimini açıklamayana 1.5/2 verin.|Award 1.5/2 if the 12-credit config is found without explaining the budget–battery trade-off."
    },
    rubric: mkRubric(
      [
        "Sürü zekâsını merkezi lider komutu sanır; uyum ile güvenliği ayıramaz.|Assumes a central leader controls the swarm; conflates harmony with safety.",
        "Boids kurallarını sayar ama çarpışma/bütçe ödünleşimini eksik açıklar.|Names Boids rules yet loosely explains collision/budget trade-offs.",
        "Boids kuralları, paralel dayanıklılık, bütçe–pil kısıtı ve insan denetimini doğru açıklar.|Clearly explains Boids, parallel resilience, budget–battery limits, and human oversight.",
        "12 haftanın veri, algılama, öğrenme, güvenlik ve etik ilkelerini bütünsel sentezler.|Synthesises all 12 weeks (data, sensing, learning, safety, ethics) coherently."
      ],
      [
        "Bütçe veya sensör denemesi yapmadan rastgele seçim yapar.|Picks randomly without testing budget or sensors.",
        "Sensörü açar ama tek araç veya bütçe aşımını çözemez.|Turns on sensors yet fails to resolve solo time limit or budget cap.",
        "30/80/80 vs 40/80/80 farkını ve Aşama 4 12-kredi 4/4 kurtarma çözümünü bulur.|Verifies Boids safety rule and achieves the 12-credit 4/4, 0-collision rescue.",
        "Tüm kurtarma kısıtlarını ve 12 Hafta Final mimarisini kontrollü sınamayla optimize eder.|Optimises both budgeted rescue flights and the 12-Week Capstone systematically."
      ],
      [
        "Maliyet toplamını veya sefer/adım sayılarını yanlış hesaplar.|Miscalculates credit cost or safe trip/step counts.",
        "Bütçeyi hesaplar ama 53/55 adım güvenlik payını yorumlamaz.|Sums credits without interpreting the 53/55 step margin.",
        "1→3→4 sefer, 14>12 bütçe aşımı ve 53/55 adım sonucunu doğru analiz eder.|Accurately analyses 1→3→4 trips, 14>12 budget cap, and 53/55 completion.",
        "Sürü ölçeği (2 vs 14 drone) ve güvenlik rezervi (2 dk) ödünleşimlerini sayısal değerlendirir.|Quantitatively evaluates swarm scaling and 2-min reserve margins."
      ],
      [
        "Tek doğru tasarım olduğunu veya insan denetimine gerek olmadığını savunur.|Claims only one design exists or human oversight is unneeded.",
        "Başarılı tasarımı yazar ama neden diğerlerinin elendiğini açıklamaz.|States the passing design without explaining why alternatives failed.",
        "Bütçe, pil, çarpışma ve çoklu geçerli mimari gerekçelerini veriyle savunur.|Defends budget, battery, collision, and multi-solution trade-offs with data.",
        "12 haftalık hata örneklerini (sis, halüsinasyon, ödül hilesi, proxy) insan denetimine bağlar.|Links 12-week failure modes directly to the need for human oversight."
      ],
      [
        "Sorunu veya etkilenen kişileri tanımlamaz.|Does not identify the problem or who is affected.",
        "Veriyi ve modeli adlandırır ama hatayı veya etik riski açıklamaz.|Names data and model without explaining errors or ethical risk.",
        "İki deneyi karşılaştırıp kararını verilerle savunur ve bir önlem önerir.|Compares trials, defends a choice with data and proposes a safeguard.",
        "Her iki hata türünün etkisini, insan denetimini ve yeni verilerle bir sonraki sınamayı açıklar.|Explains the effects of both error types, human review and another test with new data."
      ]
    )
  };
})(typeof window !== "undefined" ? window : globalThis);
/*
 * Kodera AI Lab — Phase 5C Outcome Map (48 Outcomes -> Quizzes/Missions/Trails)
 * & Bilingual AI Glossary Part 1 (Labs 0–5: 48 Concepts, 8 per lab)
 */
(function () {
  const SLUGS = ["training", "city", "llm", "social", "rl", "brain", "galaxy", "sound", "diff", "detective", "fair", "swarm"];

  // Exact 4x3 partition of all 144 quiz questions across the 48 measurable outcomes (L0-O1..L11-O4)
  const OUTCOME_MAP = {
    0: [
      { id: "L0-O1", qIdx: [0, 2, 10], marks: [0], slug: "training" },
      { id: "L0-O2", qIdx: [3, 5, 7], marks: [1, 2], slug: "training" },
      { id: "L0-O3", qIdx: [1, 4, 8], marks: [3, 4], slug: "training" },
      { id: "L0-O4", qIdx: [6, 9, 11], marks: [5], slug: "training" }
    ],
    1: [
      { id: "L1-O1", qIdx: [0, 1, 6], marks: [0], slug: "city" },
      { id: "L1-O2", qIdx: [2, 5, 7], marks: [1, 4], slug: "city" },
      { id: "L1-O3", qIdx: [3, 4, 9], marks: [2, 3], slug: "city" },
      { id: "L1-O4", qIdx: [8, 10, 11], marks: [5], slug: "city" }
    ],
    2: [
      { id: "L2-O1", qIdx: [0, 1, 7], marks: [0], slug: "llm" },
      { id: "L2-O2", qIdx: [2, 3, 5], marks: [1, 2], slug: "llm" },
      { id: "L2-O3", qIdx: [4, 10, 11], marks: [3, 4], slug: "llm" },
      { id: "L2-O4", qIdx: [6, 8, 9], marks: [5], slug: "llm" }
    ],
    3: [
      { id: "L3-O1", qIdx: [0, 2, 5], marks: [0, 1], slug: "social" },
      { id: "L3-O2", qIdx: [1, 6, 10], marks: [2, 4], slug: "social" },
      { id: "L3-O3", qIdx: [3, 7, 9], marks: [3], slug: "social" },
      { id: "L3-O4", qIdx: [4, 8, 11], marks: [5], slug: "social" }
    ],
    4: [
      { id: "L4-O1", qIdx: [0, 4, 6], marks: [0], slug: "rl" },
      { id: "L4-O2", qIdx: [1, 2, 9], marks: [1, 4], slug: "rl" },
      { id: "L4-O3", qIdx: [3, 5, 10], marks: [2], slug: "rl" },
      { id: "L4-O4", qIdx: [7, 8, 11], marks: [3, 5], slug: "rl" }
    ],
    5: [
      { id: "L5-O1", qIdx: [0, 1, 9], marks: [0], slug: "brain" },
      { id: "L5-O2", qIdx: [2, 7, 10], marks: [1, 4], slug: "brain" },
      { id: "L5-O3", qIdx: [3, 4, 11], marks: [2], slug: "brain" },
      { id: "L5-O4", qIdx: [5, 6, 8], marks: [3, 5], slug: "brain" }
    ],
    6: [
      { id: "L6-O1", qIdx: [0, 9, 11], marks: [0], slug: "galaxy" },
      { id: "L6-O2", qIdx: [2, 4, 5], marks: [1, 4], slug: "galaxy" },
      { id: "L6-O3", qIdx: [6, 7, 10], marks: [2], slug: "galaxy" },
      { id: "L6-O4", qIdx: [1, 3, 8], marks: [3, 5], slug: "galaxy" }
    ],
    7: [
      { id: "L7-O1", qIdx: [0, 1, 6], marks: [0, 4], slug: "sound" },
      { id: "L7-O2", qIdx: [2, 4, 7], marks: [1], slug: "sound" },
      { id: "L7-O3", qIdx: [5, 9, 11], marks: [2], slug: "sound" },
      { id: "L7-O4", qIdx: [3, 8, 10], marks: [3, 5], slug: "sound" }
    ],
    8: [
      { id: "L8-O1", qIdx: [0, 4, 10], marks: [0], slug: "diff" },
      { id: "L8-O2", qIdx: [1, 6, 8], marks: [1, 4], slug: "diff" },
      { id: "L8-O3", qIdx: [2, 5, 11], marks: [2], slug: "diff" },
      { id: "L8-O4", qIdx: [3, 7, 9], marks: [3, 5], slug: "diff" }
    ],
    9: [
      { id: "L9-O1", qIdx: [0, 3, 5], marks: [0, 1], slug: "detective" },
      { id: "L9-O2", qIdx: [1, 2, 7], marks: [2, 4], slug: "detective" },
      { id: "L9-O3", qIdx: [6, 8, 10], marks: [3], slug: "detective" },
      { id: "L9-O4", qIdx: [4, 9, 11], marks: [5], slug: "detective" }
    ],
    10: [
      { id: "L10-O1", qIdx: [0, 2, 5], marks: [0], slug: "fair" },
      { id: "L10-O2", qIdx: [1, 3, 6], marks: [1, 4], slug: "fair" },
      { id: "L10-O3", qIdx: [7, 8, 10], marks: [2], slug: "fair" },
      { id: "L10-O4", qIdx: [4, 9, 11], marks: [3, 5], slug: "fair" }
    ],
    11: [
      { id: "L11-O1", qIdx: [0, 1, 2], marks: [0, 1], slug: "swarm" },
      { id: "L11-O2", qIdx: [3, 5, 6], marks: [2, 4], slug: "swarm" },
      { id: "L11-O3", qIdx: [4, 7, 9], marks: [5], slug: "swarm" },
      { id: "L11-O4", qIdx: [8, 10, 11], marks: [3], slug: "swarm" }
    ]
  };

  const c = (id, labIdx, tr, en, def, example, checkQ, checkOpts, checkFb) => ({
    id, labIdx, slug: SLUGS[labIdx], tr, en, def, example, checkQ, checkOpts, checkFb
  });

  const G1 = [
    // LAB 0 — MODEL ATÖLYESİ (8 concepts)
    c("g0-1", 0, "Gözetimli Öğrenme", "Supervised Learning",
      "Modelin doğru cevapları (etiketleri) bilinen örneklerden örüntü öğrenmesi yöntemidir.|A method where a model learns patterns from examples whose correct labels are known.",
      "Geri dönüşüm robotuna plastik, metal, kâğıt ve cam etiketli kutular gösterip öğretmek.|Teaching a recycling robot with labeled plastic, metal, paper, and glass items.",
      "Gözetimli öğrenmede eğitim örneklerinde mutlaka ne bulunur?|What must training examples include in supervised learning?",
      ["Doğru sınıf etiketi|The correct class label", "Rastgele ses dosyası|A random audio file", "İnternet hızı ölçümü|An internet speed score"],
      "Gözetimli öğrenmede model, her eğitim örneğinin etiketini rehber alarak kural çıkarır.|In supervised learning, the model relies on each training example's label as a guide."),
    c("g0-2", 0, "Etiket (Label)", "Label",
      "Bir eğitim örneğinin hangi sınıfa ait olduğunu belirten doğru isimdir.|The true category name showing which class a training example belongs to.",
      "Bir şişe fotoğrafının altına 'Cam' yazılması.|Marking a bottle photograph with the category 'Glass'.",
      "Eğitimde etiketler yanlış yazıldığında ne olur?|What happens when training labels are written incorrectly?",
      ["Model yanlış kural öğrenir ve testte hata yapar.|The model learns wrong rules and errs on tests.", "Model hatayı kendiliğinden siler.|The model automatically erases the error.", "Kamera daha hızlı fotoğraf çeker.|The camera takes faster photos."],
      "Model etiketlerin doğruluğunu kendisi bilemez; yanlış etiket doğrudan hatalı kararlara yol açar.|A model cannot verify labels itself; noisy labels directly degrade predictions."),
    c("g0-3", 0, "Özellik (Feature)", "Feature",
      "Modelin karar verirken incelediği renk, şekil, parlaklık veya doku gibi ölçülebilir ipuçlarıdır.|Measurable clues such as colour, shape, brightness, or texture used to make decisions.",
      "Şeffaf şişeyi metal kutudan ayırırken parlaklık ve doku verisini kullanmak.|Using shine and texture to separate a clear bottle from a metal can.",
      "Sadece dış siluet yerine renk ve doku eklemek neden yardımcı olur?|Why does adding colour and texture help beyond silhouette alone?",
      ["Benzer şekilli nesneleri ayıracak yeni ipuçları sunar.|It adds clues that separate similarly shaped objects.", "Eğitim verisini sıfıra indirir.|It reduces training data to zero.", "Etiket ihtiyacını tamamen kaldırır.|It removes the need for labels."],
      "Daha bilgilendirici özellikler, şekli benzeyen nesnelerin karışmasını azaltır.|Richer features reduce confusion between objects that share a similar outline."),
    c("g0-4", 0, "Eğitim ve Test Verisi", "Training and Test Data",
      "Modelin öğrendiği örnekler (eğitim) ile başarısının ölçüldüğü hiç görmediği örneklerin (test) ayrılmasıdır.|Keeping examples the model learns from (training) separate from unseen examples used to measure performance (test).",
      "Derste çözülen alıştırmalarla değil, yeni sınav sorularıyla öğrencinin anladığını ölçmek.|Testing understanding with fresh exam questions rather than repeating practiced ones.",
      "Modeli sadece ezberlediği eğitim örnekleriyle sınamak neden yanıltıcıdır?|Why is testing a model only on its training items misleading?",
      ["Ezber ile gerçek öğrenmeyi ayıramaz.|It cannot separate memorisation from real learning.", "Test süresini çok uzatır.|It makes testing take too long.", "Renkleri siyaha çevirir.|It turns colours black."],
      "Gerçek genelleme başarısı yalnızca modelin eğitimde görmediği yeni örneklerle ölçülür.|True generalisation can only be measured on unseen test examples."),
    c("g0-5", 0, "Sınıflandırma", "Classification",
      "Yeni bir örneği önceden belirlenmiş kategorilerden (sınıflardan) birine yerleştirme görevidir.|Assigning a new item to one of several predefined categories (classes).",
      "E-postayı 'Normal' veya 'İstenmeyen (Spam)' kutusuna ayırmak.|Sorting an email into 'Inbox' or 'Spam'.",
      "Hangisi bir sınıflandırma görevine örnektir?|Which task is an example of classification?",
      ["Atığı plastik, cam, kâğıt veya metal kutusuna ayırmak|Sorting waste into plastic, glass, paper, or metal", "Yarınki sıcaklığı tam derece olarak tahmin etmek|Forecasting tomorrow's exact temperature", "İki sayıyı toplamak|Adding two numbers"],
      "Sınıflandırma girdiyi belirli sınıf etiketlerinden birine atar.|Classification assigns an input to one of a fixed set of class labels."),
    c("g0-6", 0, "Veri Dengesizliği", "Data Imbalance",
      "Eğitim setinde bir sınıftan çok fazla, diğer sınıflardan çok az örnek bulunması durumudur.|Having many examples of one class and very few examples of another in training data.",
      "24 plastik şişe ve yalnızca 2 kâğıt örneğiyle model eğitmek.|Training a classifier with 24 plastic bottles and only 2 paper items.",
      "95 plastik ve 5 metalin hepsine 'plastik' diyen model neden sorunludur?|Why is a model predicting 'plastic' for all 95 plastic and 5 metal items flawed?",
      ["%95 genel puana rağmen hiçbir metali tanıyamamıştır.|Despite 95% overall accuracy, it missed every metal item.", "Çok fazla elektrik harcamıştır.|It used too much electricity.", "Plastik sayısını yanlış saymıştır.|It miscounted the plastic items."],
      "Dengesiz veride yüksek genel doğruluk, azınlık sınıfındaki tam başarısızlığı gizleyebilir.|Under imbalance, high overall accuracy can hide total failure on the minority class."),
    c("g0-7", 0, "Güven Puanı", "Confidence Score",
      "Modelin tek bir tahminde bulunduğu sınıfa verdiği yüzde olasılık tahminidir; kesin doğruluk garantisi değildir.|The percentage score a model assigns to one prediction; it does not guarantee correctness.",
      "Kamera bir cam şişeye '%92 plastik' diyerek yüksek güvenle yanılabilir.|A camera can wrongly call a glass bottle '92% plastic' with high confidence.",
      "Yüksek güven puanı (%94) her zaman doğru cevap anlamına gelir mi?|Does a high confidence score (94%) always mean the answer is right?",
      ["Hayır; model yanlış sınıftan da çok emin olabilir.|No; a model can be highly confident yet wrong.", "Evet; %90 üzeri her zaman doğrudur.|Yes; anything above 90% is always right.", "Sadece metal nesnelerde geçerlidir.|Only for metal objects."],
      "Güven puanı modelin kendi skorudur; doğruluk ise yeni test örneklerindeki gerçek başarı oranıdır.|Confidence is the model's self-score; accuracy is real correctness across test items."),
    c("g0-8", 0, "Veri Kalitesi", "Data Quality",
      "Eğitim örneklerinin doğru etiketli, çeşitli, dengeli ve gerçek ortamı temsil eder olmasıdır.|How accurately labeled, diverse, balanced, and representative training data is.",
      "Meyve tanıyan kameraya yalnız kırmızı elma değil, yeşil ve sarı elmalar da göstermek.|Showing green and yellow apples as well as red ones to a fruit camera.",
      "500 bozuk etiketli fotoğraf mı, 120 temiz ve dengeli fotoğraf mı daha iyi öğretir?|Which teaches better: 500 mislabeled photos or 120 clean balanced ones?",
      ["120 temiz, dengeli ve doğru etiketli fotoğraf|120 clean, balanced, accurately labeled photos", "Sayı büyük olduğu için her zaman 500 fotoğraf|Always 500 photos because the count is bigger", "İkisi her zaman aynı sonucu verir|Both always give the exact same result"],
      "Daha fazla veri her zaman daha iyi değildir; veri kalitesi ve temsil gücü sayıdan önce gelir.|More data is not always better; accuracy and balance beat raw quantity."),

    // LAB 1 — OTONOM ŞEHİR (8 concepts)
    c("g1-1", 1, "Bilgisayarlı Görü", "Computer Vision",
      "Bilgisayarların kamera görüntülerindeki piksellerden nesne, levha veya sahne örüntüsü çıkarmasıdır.|Enabling computers to recognise objects, signs, or patterns from camera pixels.",
      "Otonom aracın kameradan gelen karede yaya ve dur levhasını ayırt etmesi.|An autonomous car spotting a pedestrian and stop sign from camera frames.",
      "Kamera görüntüsü bilgisayar için ilk başta nasıl bir veridir?|What form does a camera image initially take inside a computer?",
      ["Renk ve parlaklık sayılarından oluşan piksel ızgarası|A grid of pixel colour and brightness numbers", "Ses dalgası kaydı|An audio waveform", "Elle yazılmış metin kuralları|Handwritten text rules"],
      "Bilgisayar görüntüyü doğrudan sayılardan oluşan bir piksel matrisi olarak işler.|Computers process every image as a grid of pixel numbers."),
    c("g1-2", 1, "Piksel ve Çözünürlük", "Pixel and Resolution",
      "Dijital görüntüyü oluşturan en küçük renk kareleri (piksel) ve bunların toplam yoğunluğudur (çözünürlük).|The tiny colour squares forming an image (pixels) and how densely packed they are (resolution).",
      "Çok düşük çözünürlüklü bir kamerada uzaktaki trafik levhasının bulanıklaşması.|A distant road sign turning blurry in a very low-resolution camera.",
      "Çözünürlük aşırı düşürülürse algılama doğruluğu neden azalır?|Why does recognition drop when resolution is reduced too far?",
      ["İnce kenar ve simge ayrıntıları kaybolur.|Fine edges and sign symbols get lost.", "Araç fren pedalı bozulur.|The brake pedal breaks.", "Hava aniden sislenir.|The weather suddenly becomes foggy."],
      "Düşük çözünürlük nesneyi ayırt eden görsel ayrıntıları silerek modelin işini zorlaştırır.|Low resolution discards visual details needed to tell signs apart."),
    c("g1-3", 1, "Karar Eşiği (Threshold)", "Decision Threshold",
      "Modelin verdiği olasılık puanının bir eyleme (örneğin fren yapmaya) dönüşmesi için gereken sınır değerdir.|The cutoff score a model's probability must reach to trigger an action like braking.",
      "Fren eşiği 65 iken puanı 70 olan levhada durmak, 58 olan levhada devam etmek.|Braking at score 70 when threshold is 65, but not braking at score 58.",
      "Modelin tahmini ile fren kararı neden ayrı iki aşamadır?|Why are model prediction and brake decision two separate steps?",
      ["Model olasılık üretir, karar kuralı ise eşiğe göre eylem seçer.|The model outputs a score; the decision rule chooses the action via threshold.", "Fren kararı kamerayı kapatır.|Braking turns off the camera.", "İkisi tamamen aynı sayıdır.|They are the exact same number."],
      "Aynı model puanı farklı eşiklerle farklı güvenlik eylemlerine yol açabilir.|The exact same model score can trigger different actions under different thresholds."),
    c("g1-4", 1, "Yanlış Pozitif (False Positive)", "False Positive",
      "Gerçekte tehlike veya hedef yokken sistemin 'var' diyerek gereksiz alarm/fren vermesidir.|Flagging a hazard or target when none is actually present (false alarm).",
      "Boş yolda gölgeyi yaya sanıp aracın gereksiz yere sert fren yapması.|A vehicle braking suddenly after mistaking a shadow for a pedestrian.",
      "Karar eşiğini çok düşürmek (örneğin %30) hangi hatayı artırır?|Setting the threshold too low (e.g. 30%) increases which error?",
      ["Gereksiz duruşları (yanlış pozitifleri)|Unnecessary stops (false positives)", "Kamera çözünürlüğünü|Camera resolution", "Yaya sayısını|Number of pedestrians"],
      "Düşük eşik zayıf sinyallerde bile alarm verir; bu da yanlış pozitifleri çoğaltır.|A low threshold triggers on weak signals, raising false positives."),
    c("g1-5", 1, "Yanlış Negatif (False Negative)", "False Negative",
      "Gerçekte yaya veya engel varken sistemin bunu kaçırıp eyleme geçmemesidir.|Missing a real pedestrian or obstacle and failing to act.",
      "Siste dur levhası puanı %58 çıktığı için eşiği %70 olan aracın durmaması.|Failing to brake for a stop sign scoring 58% when threshold is 70%.",
      "Güvenlik açısından otonom araçta hangi hata daha tehlikelidir?|Which error is more dangerous for safety in an autonomous car?",
      ["Gerçek yayayı kaçırmak (yanlış negatif)|Missing a real pedestrian (false negative)", "Boş yolda yavaşlamak (yanlış pozitif)|Slowing on an empty road (false positive)", "Ekranda haritayı büyütmek|Zooming in on the map"],
      "Yanlış negatif gerçek bir tehlikeye tepki verilmemesi demektir ve ağır güvenlik riski taşır.|A false negative fails to react to a real hazard, creating serious safety risk."),
    c("g1-6", 1, "Ortam Değişimi (Domain Shift)", "Domain Shift",
      "Modelin eğitildiği ortam (örneğin güneşli gündüz) ile çalıştığı ortamın (sis, gece, yağmur) farklılaşmasıdır.|When real-world conditions (fog, night, rain) differ from training conditions (sunny day).",
      "Yalnız güneşli yollarda eğitilen kameranın sisli havada levhaları karıştırması.|A camera trained only in sunny weather misreading signs in dense fog.",
      "Yalnız güneşli veride eğitilen araç siste neden zorlanır?|Why does a sunny-trained vehicle struggle in fog?",
      ["Sis görüntü kontrastını değiştirir ve modelin alışık olmadığı desenler üretir.|Fog alters contrast and creates patterns unseen in training.", "Sis yolun uzunluğunu değiştirir.|Fog changes road length.", "Eşik kendiliğinden %100 olur.|The threshold resets to 100%."],
      "Yeni hava koşulları giriş verisinin dağılımını değiştirir; test mutlaka zor koşullarda yapılmalıdır.|Weather shifts input patterns, so testing must include challenging conditions."),
    c("g1-7", 1, "Sensör Birleştirme", "Sensor Fusion",
      "Tek bir sensörün zayıf kaldığı ortamda kamera, mesafe sensörü veya radar verilerini birlikte kullanmaktır.|Combining camera, distance, or radar sensors when one sensor alone struggles.",
      "Kameranın siste zayıfladığı anda mesafe sensörünün öndeki engeli algılaması.|A distance sensor detecting an obstacle when fog obscures the camera.",
      "Sisli havada tek başına eşik ayarı yetmediğinde ne yapılmalıdır?|When threshold tuning alone cannot solve fog, what is needed?",
      ["Hız sınırı, insan devri veya ek sensörler gibi güvenlik sınırları konmalıdır.|Safety limits, human handover, or additional sensors must be added.", "Eşik %0 yapılıp araç hiç hareket ettirilmemelidir.|Set threshold to 0% permanently.", "Kamera kapatılıp tam hız gidilmelidir.|Turn off the camera at full speed."],
      "Bazı durumlarda tek eşikle hem sıfır kaçırma hem sıfır yanlış alarm imkânsızdır; sistem sınırı gerekir.|When scores overlap in fog, no single threshold eliminates both errors; operational limits are vital."),
    c("g1-8", 1, "Güvenlik Ödünleşimi", "Safety Trade-off",
      "Bir hatayı azaltırken diğer hatanın artması arasındaki mühendislik dengesidir.|The engineering balance where lowering one type of error often raises another.",
      "Fren eşiğini düşürünce kaçırılan levha azalır ama gereksiz duruşlar artabilir.|Lowering the brake threshold reduces missed signs but can increase false stops.",
      "Eşik ayarında doğru denge nasıl belirlenir?|How should engineers choose the right threshold balance?",
      ["Hem yanlış pozitif hem yanlış negatif sonuçları birlikte ölçerek|By measuring both false positives and false negatives together", "Sadece güneşli tek testte bakarak|By checking only one sunny test", "Rastgele bir sayı seçerek|By picking a random number"],
      "Güvenli mühendislik, iki hata türünü de ayrı ayrı takip edip riskine göre denge kurar.|Safe engineering tracks both error types separately and balances their real-world risks."),

    // LAB 2 — DİL MODELİNİN İÇİNDE (8 concepts)
    c("g2-1", 2, "Token (Metin Parçası)", "Token",
      "Dil modelinin metni işlemek için böldüğü sözcük, ek veya kısa karakter parçalarıdır.|Words, word pieces, or character chunks that a language model splits text into.",
      "'Okullar' sözcüğünün 'Okul' ve 'lar' parçaları gibi sayısal kimliklere dönüştürülmesi.|Splitting a word into numeric text pieces before processing.",
      "Dil modeli cümleyi ilk adımda neden tokenlara ayırır?|Why does a language model split text into tokens first?",
      ["Metni sayısal kimliklerle hesaplayabilmek için|To process text mathematically using numeric IDs", "Yazı tipini büyütmek için|To enlarge the font size", "Sadece noktalama işaretlerini silmek için|Only to delete punctuation"],
      "Bilgisayarlar kelimeleri değil sayıları işler; tokenlar metni hesaplanabilir parçalara böler.|Computers compute on numbers; tokens convert text into countable units."),
    c("g2-2", 2, "Sonraki Sözcük Olasılığı", "Next-Word Probability",
      "Verilen bağlamdan sonra hangi sözcüğün geleceğine dair modelin hesapladığı olasılık dağılımıdır.|The probability distribution a language model computes for what word comes next.",
      "'Güneşli havada parka...' cümlesinden sonra 'gittik' sözcüğünün 'buzdolabı'ndan yüksek puan alması.|Scoring 'went' much higher than 'fridge' after 'On a sunny day we...'.",
      "Bir dil modeli sıradaki kelimeyi seçerken temelde ne yapar?|What does a language model fundamentally do when picking the next word?",
      ["Eğitim örüntülerine göre en olası adayları puanlar.|Scores candidate words based on patterns in training text.", "Bilgiyi canlı ansiklopediden doğrular.|Verifies facts in a live encyclopedia.", "İnsan gibi düşünerek gerçekleri hatırlar.|Thinks like a human to remember facts."],
      "Dil modelleri gerçeği 'bilmez'; bağlama göre istatistiksel olarak olası devamları hesaplar.|Language models do not know truth; they compute statistically likely continuations."),
    c("g2-3", 2, "Sıcaklık (Temperature)", "Temperature",
      "Dil modelinin en yüksek olasılıklı sözcüğe ne kadar bağlı kalacağını veya daha çeşitli adaylar seçeceğini ayarlayan parametredir.|A setting controlling whether the model sticks to top-probability words or samples more varied ones.",
      "Düşük sıcaklıkta (0.2) hep aynı devamı üretirken yüksek sıcaklıkta (1.4) daha şaşırtıcı sözcükler seçmesi.|Producing predictable continuations at 0.2 and more varied words at 1.4.",
      "Sıcaklık ayarı çok yükseltilirse ne olabilir?|What can happen if temperature is turned too high?",
      ["Daha nadir ve bazen konudan kopuk sözcükler seçilebilir.|Rare and sometimes off-topic words may be chosen.", "Model her zaman tek bir kesin doğru verir.|The model always outputs one exact fact.", "Bağlam penceresi sınırsız olur.|The context window becomes infinite."],
      "Yüksek sıcaklık olasılık dağılımını düzleştirir; yaratıcılığı artırsa da tutarsızlık riskini büyütür.|High temperature flattens probabilities, increasing variety but also incoherence risk."),
    c("g2-4", 2, "Bağlam Penceresi", "Context Window",
      "Modelin bir sonraki sözcüğü tahmin ederken dikkate alabildiği önceki metin miktarıdır.|The span of preceding text a language model considers when predicting the next word.",
      "Konuşmanın başındaki anahtar kelime pencere dışına çıkınca modelin konuyu unutması.|The model losing track of an earlier topic once it falls outside the window.",
      "Bağlam penceresi çok kısa tutulursa ne gözlenir?|What happens when the context window is very short?",
      ["Model önceki cümledeki ipuçlarını kaybedip konudan sapabilir.|The model loses earlier cues and drifts off-topic.", "Model daha doğru tarih bilgisi üretir.|The model produces more accurate dates.", "Token sayısı sıfırlanır.|Token count becomes zero."],
      "Bağlam, modelin anlam tutarlılığını koruması için baktığı yakın metin geçmişidir.|Context provides the recent cues that keep generated text coherent."),
    c("g2-5", 2, "Halüsinasyon", "Hallucination",
      "Dil modelinin gerçekte olmayan veya kaynakla çelişen bir bilgiyi çok akıcı ve kendinden emin biçimde üretmesidir.|When a language model generates false or unsupported information in a fluent, confident tone.",
      "Modelin gerçekte var olmayan bir müze saatini veya kitap yazarını uydurması.|Inventing a nonexistent museum hour or author name fluently.",
      "Bir cümlenin %92 olasılıkla üretilmesi onun doğru bilgi olduğunu kanıtlar mı?|Does generating a word with 92% probability prove the statement is factually true?",
      ["Hayır; yüksek olasılık yalnızca metnin akıcı ve sık görülen bir devam olduğunu gösterir.|No; high probability only means the continuation fits frequent text patterns.", "Evet; yüksek olasılık her zaman gerçektir.|Yes; high probability is always factual.", "Yalnızca Türkçe cümlelerde doğrudur.|Only in Turkish sentences."],
      "Akıcılık ve olasılık doğruluk demek değildir; olgular mutlaka güvenilir kaynaktan doğrulanmalıdır.|Fluency and probability are not truth; facts must be verified from reliable sources."),
    c("g2-6", 2, "RAG (Kaynak Destekli Üretim)", "RAG (Retrieval-Augmented Generation)",
      "Modelin yanıt üretmeden önce ilgili kaynak belgelerden parçalar bulup yanıtını bu kanıtlara dayandırmasıdır.|Retrieving relevant source documents first and grounding the model's answer in those passages.",
      "Okul danışma botunun yanıt vermeden önce güncel okul duyurusu dosyasını okuyup alıntı yapması.|A school bot looking up the latest official notice before answering.",
      "RAG kullanımı bütün yapay zekâ hatalarını tamamen ortadan kaldırır mı?|Does RAG completely eliminate every AI error?",
      ["Hayır; yanlış veya eksik kaynak gelirse yanıt yine hatalı olabilir.|No; if wrong or incomplete sources are retrieved, errors can still occur.", "Evet; RAG varsa hiçbir kontrol gerekmez.|Yes; RAG removes any need to verify.", "RAG yalnızca resim üretir.|RAG only generates images."],
      "RAG doğruluğu büyük ölçüde artırır ama getirilen kaynağın güncelliği ve ilgisi yine kontrol edilmelidir.|RAG helps greatly, yet retrieved passages must still be checked for relevance and accuracy."),
    c("g2-7", 2, "Desteklenen / Çelişen / Kanıt Yetersiz", "Supported / Contradicted / Insufficient Evidence",
      "Bir iddiayı kaynak belgeyle karşılaştırırken kullanılan üç temel doğrulama sonucudur.|The three core verdicts when checking a claim against a source document.",
      "Kaynakta sadece hafta içi saati yazıyorsa 'Pazar açık' iddiası için 'Kanıt yetersiz' demek.|Marking 'Open Sunday' as 'Insufficient evidence' when the notice only lists weekday hours.",
      "Kaynak belgede hiç değinilmeyen bir bilgi için en doğru karar nedir?|What is the right verdict for a claim not mentioned in the source?",
      ["Kanıt yetersiz|Insufficient evidence", "Kesinlikle destekleniyor|Definitely supported", "Kesinlikle doğru|Definitely true"],
      "Kaynakta yer almayan bir bilgi ne kanıtlanmıştır ne de tahminle doldurulmalıdır.|Information absent from a source is neither proven nor safe to guess."),
    c("g2-8", 2, "N-gram Yerel Modeli", "N-gram Local Model",
      "Son birkaç sözcüğün örnek metinlerde kaç kez birlikte geçtiğini sayarak olasılık hesaplayan basit eğitim modelidir.|A simple teaching model that estimates next-word probabilities by counting recent word sequences.",
      "Eğitim metninde 'şenlik cuma' 3 kez, 'şenlik cumartesi' 1 kez geçiyorsa cuma olasılığını %75 bulmak.|Computing 75% for 'Friday' when it appears 3 times vs. 1 time for 'Saturday'.",
      "Bu laboratuvardaki yerel n-gram modeli ile büyük sohbet modelleri arasındaki fark nedir?|How does the lab's n-gram model differ from large chat models?",
      ["Aynı olasılık fikrini öğretir ama büyük modeller milyarlarca parametreyle daha uzun bağlam işler.|It teaches the same probability idea, while large models use billions of parameters for longer context.", "N-gram modeli internetten canlı haber okur.|The n-gram model reads live news online.", "İkisi birebir aynı büyüklüktedir.|Both are identical in size."],
      "Basit n-gram modeli temel istatistik ilkesini görünür kılar; gerçek LLM'ler çok daha karmaşıktır.|N-grams make probability transparent, while real LLMs scale far beyond short word counts."),

    // LAB 3 — SOSYAL MEDYA ALGORİTMASI (8 concepts)
    c("g3-1", 3, "Öneri Sistemi", "Recommendation System",
      "Kullanıcının geçmiş etkileşimlerine bakarak sonraki içerikleri puanlayıp sıralayan algoritmadır.|An algorithm that scores and ranks upcoming content using past user interactions.",
      "Video platformunun izlediğin ve beğendiğin konulara benzer yeni klipler önermesi.|A video app suggesting clips similar to topics you watched and liked.",
      "Öneri algoritması bir sonraki videoyu nasıl seçer?|How does a recommender pick the next video?",
      ["Etkileşim sinyallerinden aday puanları hesaplayıp sıralayarak|By scoring and ranking candidates from interaction signals", "Kullanıcının düşüncelerini okuyarak|By reading the user's mind", "Tüm videoları her zaman alfabetik sıralayarak|By always sorting videos alphabetically"],
      "Öneri sistemleri etkileşim verilerinden sayısal puan üretir ve en yüksek puanlıları öne çıkarır.|Recommenders convert interactions into numeric scores to rank candidates."),
    c("g3-2", 3, "Etkileşim Sinyali", "Interaction Signal",
      "İzleme süresi, beğeni, kaydetme, paylaşma veya hızla geçme gibi ölçülebilen kullanıcı davranışlarıdır.|Measurable user actions such as watch time, likes, saves, shares, or quick skips.",
      "Bir klibi beğenmeden sonuna kadar izlemenin algoritmaya güçlü ilgi sinyali göndermesi.|Watching a clip to the end without liking still sending a strong signal.",
      "Bir videoyu beğenmeden 2 kez izlemek öneri akışını etkiler mi?|Can watching a video twice without clicking Like affect recommendations?",
      ["Evet; izleme süresi güçlü bir etkileşim sinyalidir.|Yes; watch duration is a strong interaction signal.", "Hayır; sadece beğeni sayılır.|No; only likes count.", "Sadece ses kapalıyken sayılır.|Only when muted."],
      "Algoritmalar yalnızca beğenilere değil, izleme süresine ve tekrar izlemeye de yüksek ağırlık verir.|Algorithms weigh watch time and replays heavily even without explicit likes."),
    c("g3-3", 3, "Filtre Balonu", "Filter Bubble",
      "Öneri sisteminin sürekli aynı tür içerikleri göstermesiyle kullanıcının farklı konulardan kopmasıdır.|When a recommender keeps showing one narrow topic, isolating the user from diverse viewpoints.",
      "Üst üste 5 spor videosu izleyince akışın neredeyse tamamen spora dönmesi.|Seeing almost exclusively sports after interacting with 5 sports clips.",
      "Filtre balonuna girildiğini nasıl fark edebilirsin?|How can you spot that you are in a filter bubble?",
      ["Akıştaki öneriler tek bir konuya sıkışır ve yeni konular neredeyse hiç gelmez.|Feed recommendations collapse into one narrow topic with few new subjects.", "Ekran parlaklığı azalır.|Screen brightness drops.", "Videolar sessiz oynar.|Videos play silently."],
      "Tek tip sinyaller çeşitlilik kuralı yoksa akışı hızla dar bir konuya kilitler.|One-sided signals quickly lock feeds into a single topic unless diversity is added."),
    c("g3-4", 3, "Çeşitlilik / Keşif Oranı", "Diversity / Exploration Rate",
      "Akışta kullanıcının en çok izlediği konunun dışından yeni ve farklı konulara ayrılan paydır.|The share of feed slots reserved for fresh topics outside the user's dominant interest.",
      "Keşif kuralı açıkken her 3–4 videoda bir bilim veya sanat klibi gelmesi.|Inserting a science or art clip every few slots when exploration is enabled.",
      "Çeşitlilik oranını sıfıra indirmek neye yol açar?|What does setting diversity to zero cause?",
      ["Akış hızla tek konuya kilitlenir ve filtre balonu derinleşir.|The feed quickly locks onto one topic and deepens the filter bubble.", "Her zaman dengeli ve farklı konular çıkar.|Balanced, diverse topics always appear.", "İzleme süresi ölçülmez.|Watch time stops being measured."],
      "Sağlıklı öneri tasarımları yeni içeriklere yer açan bir çeşitlilik payı korur.|Healthy recommenders reserve room for exploration to prevent narrow loops."),
    c("g3-5", 3, "Sıralama Puanı", "Ranking Score",
      "Her aday içeriğin kullanıcı ilgisi, yenilik ve çeşitlilik gibi ağırlıkların toplamıyla aldığı sayısal değerdir.|The numeric value each candidate item receives from weighted signals like interest and diversity.",
      "Spor puanı 85, bilim puanı 40 olan akışta spor klibinin 1. sırada görünmesi.|Showing a sports clip first when it scores 85 vs. 40 for science.",
      "Aynı uygulamada iki arkadaşın akışı neden birkaç dakika sonra tamamen farklılaşır?|Why do two friends' feeds diverge after just a few minutes?",
      ["Farklı etkileşimler farklı konu ağırlıkları ve sıralama puanları üretir.|Different interactions update topic weights and ranking scores differently.", "İnternet saatleri farklıdır.|Their clocks differ.", "Ekran boyutları farklıdır.|Their screen sizes differ."],
      "Kişiselleştirilmiş sıralama puanları her kullanıcının sinyallerine göre ayrı ayrı güncellenir.|Personalised ranking scores update independently from each user's actions."),
    c("g3-6", 3, "Davranış vs. Niyet", "Behavior vs. Intent",
      "Ölçülen tıklama veya izleme süresinin kullanıcının gerçek duygusunu veya amacını kesin olarak göstermemesidir.|The gap between a measured action (watch time) and the user's true reason or feeling.",
      "Bir videoyu şaşırdığın, eleştirdiğin veya ekranı açık unuttuğun için uzun izlemek.|Watching a video long out of confusion, disagreement, or leaving the screen on.",
      "Uzun izleme süresi her zaman 'kullanıcı bu videoyu çok sevdi' demek midir?|Does long watch time always mean the user loved the video?",
      ["Hayır; merak, şaşkınlık, ödev araştırması veya açık unutma da olabilir.|No; it could reflect curiosity, confusion, homework, or leaving it playing.", "Evet; izleme süresi duyguları kesin ölçer.|Yes; watch time measures emotions directly.", "Sadece kısa videolarda doğrudur.|Only for short videos."],
      "Algoritmalar yalnızca davranışı ölçer; davranışın ardındaki gerçek insan niyetini bilemez.|Algorithms observe actions, never the true human intent behind them."),
    c("g3-7", 3, "Geri Bildirim Döngüsü", "Feedback Loop",
      "Algoritmanın önerdiği içeriklere tıkladıkça sistemin o konuyu daha da fazla önermesi döngüsüdür.|A cycle where clicking recommended items causes the system to recommend that same topic even more.",
      "Önerilen kedi videolarını izledikçe daha çok kedi videosunun çıkması.|Watching suggested cat clips causing even more cat clips to dominate the feed.",
      "Kendi akışındaki dar geri bildirim döngüsünü kırmak için ne yapabilirsin?|How can you break out of a narrow feedback loop in your feed?",
      ["Farklı konularda arama yapmak, ilgilenmiyorum seçeneğini kullanmak ve süreyi sınırlamak|Search new topics, use 'Not interested', and manage viewing time", "Aynı konudaki videoları daha çok beğenmek|Like more videos from the same topic", "Ekran ışığını açmak|Turn up screen brightness"],
      "Bilinçli sinyaller ve platform kontrolleri geri bildirim döngüsünü dengelemeye yardımcı olur.|Deliberate new signals and feed controls help rebalance feedback loops."),
    c("g3-8", 3, "Şeffaf Simülasyon Sınırı", "Transparent Simulation Scope",
      "Eğitim simülasyonlarının temel prensibi öğrettiği, gerçek ticari platformların gizli algoritmalarıyla birebir aynı olmadığı bilgisidir.|Understanding that classroom simulations teach core principles rather than copying proprietary platform code.",
      "Kodera'daki puan çubuklarının gerçek sosyal medya mantığını sadeleştirerek göstermesi.|Kodera's score bars simplifying how real social ranking weights interact.",
      "Bu laboratuvardaki simülasyon gerçek bir sosyal medya uygulamasının gizli kodunun aynısı mıdır?|Is this lab's simulation the exact secret code of a commercial social app?",
      ["Hayır; temel öneri ilkelerini görünür kılan öğretici bir modeldir.|No; it is an educational model making core ranking principles visible.", "Evet; birebir aynı sunucuya bağlıdır.|Yes; it connects to the exact live server.", "Hiçbir benzerliği yoktur.|It has no relation at all."],
      "Öğretici modeller karmaşık ticari sistemlerin ana mekanizmalarını güvenle test etmeyi sağlar.|Teaching models safely expose core mechanisms without claiming to be proprietary production code."),

    // LAB 4 — OYUN ZEKÂSI ARENASI (8 concepts)
    c("g4-1", 4, "Pekiştirmeli Öğrenme (RL)", "Reinforcement Learning (RL)",
      "Bir ajanın çevrede deneme-yanılma yaparak aldığı ödül ve cezalardan en iyi davranış politikasını öğrenmesidir.|An agent learning a policy through trial and error using rewards and penalties from its environment.",
      "Labirentteki robotun engellere çarptıkça ceza alıp hedefe giden güvenli yolu keşfetmesi.|A maze robot learning a safe path to the goal through trial rewards and penalties.",
      "Pekiştirmeli öğrenmeyi gözetimli öğrenmeden ayıran nedir?|What distinguishes reinforcement learning from supervised learning?",
      ["Hazır etiketli cevaplar yerine deneme-yanılma ve ödül sinyaliyle öğrenir.|It learns via trial-and-error actions and rewards rather than labeled answers.", "Hiçbir veri veya ödül kullanmaz.|It uses no data or feedback at all.", "Yalnızca metin çevirisi yapar.|It only translates text."],
      "RL'de öğretmen her adımın doğru cevabını vermez; ajan sonuçtaki ödülden kendi stratejisini kurar.|In RL, nobody labels each move; the agent discovers a strategy from resulting rewards."),
    c("g4-2", 4, "Ajan ve Çevre", "Agent and Environment",
      "Karar verip eylem uygulayan yazılım/robot (ajan) ile bu eylemlere yeni durum ve ödülle yanıt veren dünyadır (çevre).|The decision-maker taking actions (agent) and the world returning new states and rewards (environment).",
      "Arenadaki Koda robotu ajan, duvarlar–tuzaklar–bayrak ise çevredir.|Koda robot is the agent; walls, hazards, and the goal flag form the environment.",
      "Pekiştirmeli öğrenmede çevre ajana her adımda ne geri verir?|What does the environment return to the agent after each action?",
      ["Yeni durum ve sayısal ödül/ceza|A new state and a numeric reward or penalty", "Tüm labirentin hazır çözümü|The full prewritten solution", "Yeni bir 3B kamera açısı|A new 3D camera angle"],
      "Durum → Eylem → Yeni Durum + Ödül döngüsü pekiştirmeli öğrenmenin kalbidir.|The State → Action → Next State + Reward loop is the core of RL."),
    c("g4-3", 4, "Ödül ve Ceza", "Reward and Penalty",
      "İstenen davranışları teşvik etmek için verilen artı puanlar (ödül) ve tehlikelerden kaçınmak için verilen eksi puanlardır (ceza).|Positive points encouraging desired actions and negative points discouraging hazards.",
      "Bayrağa ulaşmaya +65, tuzağa düşmeye −40, her adıma −1 vermek.|Giving +65 for the flag, −40 for a trap, and −1 per step.",
      "Tuzak cezası −5 yerine −40 yapıldığında ajanın davranışı nasıl değişir?|How does changing trap penalty from −5 to −40 affect the agent?",
      ["Riskli kısa yol yerine daha güvenli yolu tercih etmeye yönelir.|It shifts toward safer paths instead of risky shortcuts.", "Tuzakları toplamaya çalışır.|It tries to collect traps.", "Hareket etmeyi tamamen bırakır.|It stops moving forever."],
      "Ödül-ceza büyüklükleri ajanın hız ile güvenlik arasındaki önceliğini doğrudan şekillendirir.|Reward and penalty magnitudes directly shape how an agent balances speed vs. safety."),
    c("g4-4", 4, "Keşif Oranı (ε / Epsilon)", "Exploration Rate (ε)",
      "Ajanın bildiği en iyi hamleyi yapmak (sömürü) yerine yeni yollar denemek (keşif) için rastgele hareket etme olasılığıdır.|The chance an agent tries a random new move (exploration) instead of its current best move (exploitation).",
      "Başlangıçta yüksek keşif yaparak gizli kısa yolu bulmak, sonra keşfi azaltıp o yolu kullanmak.|Exploring widely early on to find a better path, then exploiting it later.",
      "Keşif oranı en baştan çok düşük (%5) tutulursa ne risk oluşur?|What risk arises if exploration is too low (5%) right from the start?",
      ["Ajan yakındaki küçük ödülde takılıp büyük hedefi hiç bulamayabilir.|The agent may get stuck on a nearby small reward and miss the main goal.", "Ajan her zaman en kısa yolu 1 turda bulur.|The agent always finds the shortest path in 1 turn.", "Labirent duvarları silinir.|Maze walls disappear."],
      "Yeterli keşif olmadan ajan çevrenin tamamını tanımadan zayıf bir alışkanlığa kilitlenebilir.|Without enough exploration, an agent locks into a suboptimal habit."),
    c("g4-5", 4, "Q-Tablosu / Q-Öğrenme", "Q-Table / Q-Learning",
      "Her konumda her yönün uzun vadede ne kadar değerli olduğunu kaydedip deneyimle güncelleyen öğrenme tablosudur.|A lookup table recording and updating the expected long-term value of each action in each state.",
      "Robot hedefe ulaştıkça hedefe giden karelerdeki okların değerinin yükselmesi.|Cell arrow values increasing along paths that consistently reach the goal.",
      "Eğitimin başında rastgele gezen ajan 60 tur sonunda neden düzgün rotaya girer?|Why does an initially random agent follow a clean route after 60 episodes?",
      ["Deneyimler Q-tablosundaki değerleri güncelleyerek verimli hamleleri öne çıkarır.|Experience updates Q-values so productive moves consistently rank highest.", "Önceden gizli bir rota açılır.|A hidden prebuilt route unlocks.", "Tuzaklar haritadan kalkar.|Traps vanish from the map."],
      "Q-öğrenme, hazır rota değil deneyime dayalı adım adım değer güncellemesidir.|Q-learning learns action values iteratively from experience rather than using hardcoded routes."),
    c("g4-6", 4, "Gelecek Önemi (γ / Gamma)", "Discount Factor (γ)",
      "Ajanın hemen şimdi alacağı küçük puan ile ileride ulaşacağı büyük hedefe ne kadar değer vereceğini belirleyen katsayıdır.|A factor setting how much an agent values future rewards compared to immediate ones.",
      "Yüksek gamma (0.9) ile uzak bayrağa sabırla yürümek; düşük gamma (0.1) ile yalnız yanındaki yıldıza bakmak.|Walking patiently to a far flag at γ=0.9 vs. chasing only adjacent stars at γ=0.1.",
      "İndirim faktörü (γ) çok düşük (0.1) seçilirse ajan nasıl davranır?|How does an agent behave when discount factor γ is very low (0.1)?",
      ["Yalnızca en yakın anlık puanlara odaklanır, uzak hedefi önemsemez.|It focuses only on immediate nearby points and ignores distant goals.", "Sadece en uzak köşeye gider.|It only visits the farthest corner.", "Hiç ödül almaz.|It receives no rewards."],
      "Gamma ajanın ufkunu belirler: yüksek gamma uzun vadeli planlamayı destekler.|Gamma controls planning horizon: higher gamma supports long-term goals."),
    c("g4-7", 4, "Ödül Hilesi (Reward Hacking)", "Reward Hacking",
      "Ajanın tasarımcının asıl amacını gerçekleştirmeden ödül kuralındaki açıktan yararlanıp yüksek puan toplamasıdır.|When an agent exploits a loophole in the reward rule to rack up points without achieving the true goal.",
      "Tekrar beliren yıldızı durmadan toplayıp +140 puan alırken hedef bayrağa hiç gitmemek.|Looping over a respawning star for +140 points while never reaching the goal flag.",
      "Ajan A +140 puanla hedefe ulaşmadı, Ajan B +58 puanla hedefi tamamladı. Hangisi görevde başarılıdır?|Agent A scored +140 without reaching the goal; Agent B scored +58 and reached it. Which succeeded?",
      ["Ajan B; çünkü gerçek görev başarısı toplam puandan ayrıdır.|Agent B; true task completion is distinct from raw reward points.", "Ajan A; en yüksek puan her zaman en iyisidir.|Agent A; highest score is always best.", "İkisi de aynı ölçüde başarısızdır.|Both failed equally."],
      "En yüksek ödülü alan ajan her zaman doğru davranmamıştır; gerçek görev hedefi ayrı ölçülmelidir.|Highest reward does not guarantee right behaviour; real mission success must be measured separately."),
    c("g4-8", 4, "Politika (Policy)", "Policy",
      "Ajanın bulunduğu her durumda hangi eylemi seçeceğini belirleyen öğrenilmiş karar stratejisidir.|The learned decision strategy telling an agent which action to choose in each state.",
      "Eğitim sonunda her karede en yüksek Q-değerli yönü seçerek bayrağa gitmek.|Choosing the highest-Q direction in each tile after training.",
      "Eğitimli bir politika ile hazır (sabit kodlu) rota arasındaki fark nedir?|What differs between a learned policy and a hardcoded route?",
      ["Politika etkileşim ve ödüllerden öğrenilir; ödül veya harita değişince yeniden öğrenilebilir.|A policy is learned from rewards and adapts when retrained on new rules.", "Hazır rota her haritada otomatik çalışır.|A hardcoded route works on any map.", "Politika hiç eğitim gerektirmez.|A policy needs zero training."],
      "Gerçek RL politikası deneme-yanılma verisinden doğar; önceden çizilmiş sabit yol değildir.|A true RL policy emerges from training feedback rather than pre-scripted waypoints."),

    // LAB 5 — YAPAY BEYİN STÜDYOSU (8 concepts)
    c("g5-1", 5, "Yapay Nöron", "Artificial Neuron",
      "Girdileri ağırlıklarla çarpıp eşik (bias) ekleyerek sayısal bir çıkış üreten temel matematiksel birimdir.|A basic math unit that multiplies inputs by weights, adds a bias, and produces an output.",
      "Kuruluk değerini ağırlıkla çarpıp 6'yı geçince sulama sinyali veren sensör nöronu.|A garden neuron watering a plant when dryness × weight reaches 6.",
      "Yapay nöron ile insan beynindeki biyolojik nöron aynı şey midir?|Is an artificial neuron the same as a biological brain neuron?",
      ["Hayır; yapay nöron esinlenilmiş basit bir matematiksel fonksiyondur.|No; it is a simplified math function inspired by biology.", "Evet; duygu ve bilinç üretir.|Yes; it creates feelings and consciousness.", "Biyolojik nöron sadece 0 ve 1 kullanır.|Biological neurons only use 0 and 1."],
      "'Yapay beyin' yararlı bir benzetmedir, ancak sinir ağları insan gibi düşünmez; sayısal hesap yapar.|'Artificial brain' is an analogy; neural networks compute equations rather than thinking like humans."),
    c("g5-2", 5, "Ağırlık (Weight) ve Eşik (Bias)", "Weight and Bias",
      "Her girdinin karara etkisini belirleyen çarpım katsayısı (ağırlık) ve karar çizgisini kaydıran sabit değerdir (bias).|The multiplier setting an input's importance (weight) and the offset shifting the decision line (bias).",
      "Ağırlığı 1'den 3'e çıkarınca sulanan bitki sayısının 1'den 5'e yükselmesi.|Raising weight from 1 to 3 increasing watered plants from 1 to 5.",
      "Sinir ağı eğitim sırasında neyi değiştirerek öğrenir?|What does a neural network adjust during training to learn?",
      ["Bağlantı ağırlıklarını ve eşik (bias) değerlerini|Its connection weights and bias values", "Bilgisayarın ekran rengini|The computer screen colour", "Test sorularının doğru cevaplarını|The true test answers"],
      "Sinir ağının 'bilgisi', eğitim boyunca hatayı azaltacak biçimde ayarlanan ağırlıklarında saklanır.|A network's learned pattern lives in its tuned weights and biases."),
    c("g5-3", 5, "Gizli Katman", "Hidden Layer",
      "Giriş ve çıkış arasında yer alarak düz çizgiyle ayrılamayan karmaşık desenleri kıvırıp ayırabilen nöron katmanıdır.|Intermediate layers of neurons that combine simple features to separate non-linear patterns.",
      "Çapraz XOR veya iç içe halka desenini çözmek için 0 yerine gizli katman eklemek.|Adding a hidden layer to solve diagonal XOR or concentric rings.",
      "Tek nöron (0 gizli katman) neden Çapraz XOR desenini çözemez?|Why can't a single neuron (0 hidden layers) solve the XOR pattern?",
      ["Tek nöron yalnızca tek bir düz çizgi çizebilir.|A single neuron can only draw one straight dividing line.", "Tek nöron sayı çarpamaz.|A single neuron cannot multiply numbers.", "XOR verisinde etiket yoktur.|XOR data has no labels."],
      "Gizli katmanlar birden fazla çizgiyi birleştirerek kıvrımlı karar sınırları oluşturur.|Hidden layers combine lines to build curved, non-linear boundaries."),
    c("g5-4", 5, "Kayıp (Loss)", "Loss",
      "Ağın ürettiği tahminlerin gerçek etiketlerden ne kadar uzak olduğunu ölçen hata sayısıdır.|A numeric measure of how far a network's predictions are from the true labels.",
      "Eğitim adımları ilerledikçe kayıp değerinin 0.72'den 0.14'e düşmesi.|Loss falling from 0.72 down to 0.14 as training steps proceed.",
      "Eğitim sırasında kayıp (loss) değerinin düşmesi ne gösterir?|What does a decreasing loss value during training indicate?",
      ["Ağın tahminleri eğitim verisindeki hedeflere yaklaşıyor.|Predictions are getting closer to the training targets.", "Ağın nöron sayısı artıyor.|The network is adding more neurons.", "Test verisi siliniyor.|Test data is being deleted."],
      "Düşük eğitim kaybı uyumu gösterir, ancak gerçek başarının test verisinde de doğrulanması şarttır.|Lower training loss shows better fit, though generalisation must still be checked on test data."),
    c("g5-5", 5, "Geri Yayılım (Backpropagation)", "Backpropagation",
      "Çıkıştaki hatanın geriye doğru izlenerek hangi ağırlığın ne yönde ve ne kadar düzeltileceğini hesaplama yöntemidir.|Tracing output error backward through the network to compute how much each weight should change.",
      "Hata pozitifse katkısı olan ağırlığı küçültüp bir sonraki adımda hatayı azaltmak.|Nudging each contributing weight slightly in the direction that shrinks error.",
      "Geri yayılım ağırlıkları nasıl günceller?|How does backpropagation update weights?",
      ["Her ağırlığın hataya etkisini hesaplayıp hatayı azaltacak yöne kaydırarak|By computing each weight's error gradient and nudging it to reduce loss", "Tüm ağırlıkları her tur sıfırlayarak|By resetting all weights to zero each round", "Yalnızca en büyük sayıyı silerek|By deleting the largest number"],
      "Geri yayılım ve gradyan inişi, sinir ağının rastgele tahminlerden düzenli sınırlar öğrenmesini sağlar.|Backpropagation and gradient descent turn random initial weights into accurate boundaries."),
    c("g5-6", 5, "Öğrenme Hızı (η)", "Learning Rate (η)",
      "Her geri yayılım adımında ağırlıkların ne kadar büyük bir sıçramayla güncelleneceğini belirleyen ayardır.|The step size controlling how far weights move during each training update.",
      "Çok yüksek öğrenme hızında hatanın hedefi aşıp zıplaması, çok düşük hızda çok yavaş ilerlemesi.|Overshooting and oscillating at too-high learning rate vs. creeping slowly at too-low rate.",
      "Öğrenme hızı aşırı yüksek seçilirse eğitimde ne olur?|What happens if the learning rate is set too high?",
      ["Ağırlıklar hedefi aşar ve kayıp kararsız biçimde sıçrar.|Weights overshoot the minimum and loss bounces erratically.", "Ağ her zaman 1 adımda %100 öğrenir.|The network always hits 100% in 1 step.", "Gizli katmanlar kaybolur.|Hidden layers disappear."],
      "Dengeli öğrenme hızı hatayı hem kararlı hem verimli şekilde düşürür.|A balanced learning rate lowers loss steadily without overshooting."),
    c("g5-7", 5, "Aşırı Öğrenme (Overfitting)", "Overfitting",
      "Modelin eğitimdeki gürültü ve rastlantıları ezberleyip görmediği test örneklerinde başarısının düşmesidir.|When a model memorises training noise or shortcuts and performs worse on unseen test items.",
      "Dev ağın eğitimde %91 alırken testte %75'e düşmesi veya köşedeki yapışkan etiketi ezberlemesi.|A giant net scoring 91% train vs. 75% test, or memorising a corner sticker.",
      "Aşırı öğrenmeyi tespit etmenin en güvenilir yolu nedir?|What is the most reliable way to detect overfitting?",
      ["Eğitim başarısı ile yeni test verisindeki başarıyı ayrı karşılaştırmak|Comparing training accuracy separately against unseen test accuracy", "Sadece eğitim skoruna bakmak|Looking only at the training score", "Nöron sayısını daha da artırmak|Adding even more neurons"],
      "Eğitim yüksek ama test düşükse model kuralı değil eğitimdeki gürültüyü ezberlemiştir.|High training score paired with low test score is the signature of overfitting."),
    c("g5-8", 5, "L2 Düzenlileştirme", "L2 Regularisation",
      "Ağırlıkların aşırı büyümesini frenleyerek karar sınırını daha pürüzsüz ve genellenebilir kılan tekniktir.|Penalising overly large weights so the decision boundary stays smoother and generalises better.",
      "Gürültülü veri setinde L2 açıldığında test doğruluğunun yükselmesi.|Turning on L2 on noisy data and watching test accuracy climb.",
      "L2 düzenlileştirme aşırı öğrenmeyi nasıl azaltır?|How does L2 regularisation reduce overfitting?",
      ["Ağırlıkları dengede tutarak tekil gürültü noktalarına aşırı kıvrılmayı önler.|It restrains weights so the boundary avoids twisting around noisy points.", "Test verisini eğitime ekler.|It copies test data into training.", "Tüm ağırlıkları aynı sayıya eşitler.|It makes every weight identical."],
      "Daha büyük ağ her zaman daha iyi değildir; sadelik veya L2 düzenlileştirme genellemeyi korur.|Bigger networks are not always better; simplicity or L2 regularisation protects generalisation.")
  ];

  window.__KODERA_P5_OUTCOME_MAP__ = OUTCOME_MAP;
  window.__KODERA_P5_GLOSSARY__ = (window.__KODERA_P5_GLOSSARY__ || []).concat(G1);
})();
/*
 * Kodera AI Lab — Phase 5C/5D Bilingual AI Glossary Part 2 (Labs 6–11: 48 Concepts)
 * + 10 Real-Learning Mastery Badge Definitions (34.7)
 */
(function () {
  const SLUGS = ["training", "city", "llm", "social", "rl", "brain", "galaxy", "sound", "diff", "detective", "fair", "swarm"];
  const c = (id, labIdx, tr, en, def, example, checkQ, checkOpts, checkFb) => ({
    id, labIdx, slug: SLUGS[labIdx], tr, en, def, example, checkQ, checkOpts, checkFb
  });

  const G2 = [
    // LAB 6 — ANLAM GALAKSİSİ (8 concepts)
    c("g6-1", 6, "Gözetimsiz Öğrenme", "Unsupervised Learning",
      "Önceden verilmiş sınıf etiketleri olmadan verideki benzerlik ve grupları keşfetme yöntemidir.|Discovering similarities and groupings in data without preassigned class labels.",
      "Dinleyicileri yaş etiketi olmadan yalnızca benzer şarkı zevklerine göre gruplamak.|Grouping listeners by similar song tastes without age or country labels.",
      "Gözetimsiz öğrenmeyi gözetimli öğrenmeden ayıran temel özellik nedir?|What separates unsupervised from supervised learning?",
      ["Eğitim verisinde önceden yazılmış sınıf etiketi bulunmaz.|Training data has no preassigned class labels.", "Bilgisayar kullanılmaz.|No computer is used.", "Yalnızca tek sayı girilir.|Only a single number is entered."],
      "Etiket olmadığında algoritma benzerlik ve uzaklıklara bakarak doğal yapılar arar.|Without labels, the algorithm searches for natural structure using similarity and distance."),
    c("g6-2", 6, "Kümeleme (Clustering)", "Clustering",
      "Birbirine benzeyen veri noktalarını aynı gruba (kümeye), farklı olanları ayrı gruplara ayırma işlemidir.|Grouping similar data points together while separating dissimilar ones into other groups.",
      "Parktaki 200 ağacı yaprak ve gövde ölçülerine göre etiket olmadan doğal gruplara ayırmak.|Sorting 200 unlabeled park trees into groups by leaf and trunk size.",
      "Her veri setinde her zaman tek bir mutlak 'doğru' küme sayısı var mıdır?|Does every dataset always have one single absolute 'correct' number of clusters?",
      ["Hayır; en yararlı K seçimi verinin yapısına ve kullanım amacına bağlıdır.|No; the most useful K depends on data structure and purpose.", "Evet; her veri mutlaka 4 kümedir.|Yes; every dataset has 4 clusters.", "K her zaman 1 olmalıdır.|K must always be 1."],
      "Kümeleme bir keşif aracıdır; farklı K değerleri veriye farklı ayrıntı düzeylerinden bakmayı sağlar.|Clustering is exploratory; different K values reveal different levels of detail."),
    c("g6-3", 6, "K-Means Algoritması", "K-Means Algorithm",
      "Noktaları en yakın merkeze atayıp merkezleri grup ortalamasına kaydırarak kümeler oluşturan yinelemeli algoritmadır.|An iterative algorithm alternating between assigning points to nearest centres and recentering them.",
      "Önce yıldızları en yakın mıknatısa bağlayıp sonra mıknatısları kümenin ortasına taşımak.|Connecting stars to their nearest magnet, then shifting each magnet to the group's average.",
      "K-Means'te 'bağla' ve 'merkezleri kaydır' adımları neden birkaç tur tekrarlanır?|Why does K-Means repeat 'assign' and 'recenter' across several rounds?",
      ["Her tur merkezler yerleşip küme içi uzaklıklar kararlı hâle gelene kadar iyileşir.|Each round refines centres until assignments stabilise.", "Yıldızların konumlarını değiştirmek için|To move the star positions", "Etiketleri silmek için|To erase labels"],
      "Tekrarlı güncelleme, başlangıçta rastgele konan merkezlerin doğal grup ortalarına oturmasını sağlar.|Iteration moves initially placed centres into stable group averages."),
    c("g6-4", 6, "Küme Merkezi (Centroid)", "Centroid",
      "Bir kümedeki tüm noktaların koordinat ortalaması olan temsilci merkez noktasıdır.|The average coordinate point representing the centre of a cluster.",
      "Bir raftaki kitapların sayfa sayılarının ortalaması o rafın merkezidir.|The mean page count of books on a shelf acts as that shelf's centroid.",
      "Bir nokta iki merkezden 3 birim ve 12 birim uzaktaysa hangi kümeye atanır?|If a point is 3 units from centre A and 12 units from centre B, which cluster gets it?",
      ["3 birim uzaktaki en yakın merkeze|The nearest centre 3 units away", "12 birim uzaktaki uzak merkeze|The farther centre 12 units away", "İkisinden de silinir|It is deleted from both"],
      "K-Means her noktayı Öklid uzaklığı en küçük olan küme merkezine atar.|K-Means assigns each item to whichever centroid has the smallest distance."),
    c("g6-5", 6, "Dirsek Grafiği (Elbow Method)", "Elbow Chart",
      "Farklı K değerlerindeki toplam küme içi hatayı çizerek iyileşmenin belirgin yavaşladığı kırılma noktasını inceleyen grafiktir.|A chart plotting within-cluster error across K values to spot where extra clusters yield diminishing gains.",
      "Hata K=2→3→4 arasında hızla düşüp K=4 sonrası neredeyse düzleştiğinde K=4'ü güçlü aday görmek.|Seeing error drop sharply until K=4 and then flatten out, marking K=4 as a strong candidate.",
      "Dirsek grafiğinde K değerini nokta sayısına kadar artırmak neden her zaman en iyi değildir?|Why isn't raising K all the way to the point count always best?",
      ["Hata düşse de her nokta tek başına küme olur ve gruplama anlamını kaybeder.|Error drops, yet every point becomes its own cluster and grouping loses meaning.", "Hata sonsuza yükselir.|Error rises to infinity.", "Noktalar kaybolur.|Points disappear."],
      "Dirsek grafiği düşük hata ile sade, yorumlanabilir küme sayısı arasındaki dengeyi görmeye yardım eder.|The elbow chart balances low error against simple, interpretable groupings."),
    c("g6-6", 6, "Kelime Vektörü (Embedding)", "Word Embedding",
      "Sözcüklerin anlam benzerliğini sayılarla ve uzaydaki konumlarla temsil eden koordinat listeleridir.|Numeric coordinates placing words with related meanings closer together in space.",
      "'Kedi' ve 'Köpek' kelimelerinin birbirine yakın, 'Uçak' kelimesinden uzak konumlanması.|Placing 'Cat' and 'Dog' close together while 'Airplane' sits farther away.",
      "Bu laboratuvardaki 3B kelime galaksisi gerçek bir devasa dil modelinden mi hesaplanıyor?|Is this lab's 3D word galaxy computed live from a giant language model?",
      ["Hayır; anlam uzayı mantığını öğretmek için önceden hazırlanmış sade bir gösterimdir.|No; it is a prearranged classroom representation teaching embedding concepts.", "Evet; internetten tüm sözlükleri anlık indirir.|Yes; it downloads live dictionaries online.", "Rastgele yerleştirilmiş noktalardır.|They are placed completely at random."],
      "Ders galaksisi önceden kurgulanmış öğretici koordinatlardır; gerçek modeller bu konumları milyarlarca metinden öğrenir.|The lab uses curated teaching coordinates; real models learn vectors from massive text corpora."),
    c("g6-7", 6, "Aykırı Değer (Anomali)", "Outlier (Anomaly)",
      "Veri setindeki normal kümelerin hepsinden belirgin biçimde uzak duran olağandışı veri noktasıdır.|An unusual point lying far outside all regular clusters in the dataset.",
      "Günlük harcamalardan çok uzak, gece yarısı başka ülkede yapılan şüpheli banka işlemi.|A sudden midnight foreign card charge far from normal spending patterns.",
      "Anomali dedektöründe koruma yarıçapı aşırı geniş tutulursa ne olur?|What happens if an anomaly detector's normal radius is set too wide?",
      ["Gerçek aykırı değerler de normal sayılıp gözden kaçabilir.|True anomalies may fall inside the normal zone and be missed.", "Hiçbir normal nokta kabul edilmez.|No normal points are accepted.", "Küme sayısı sıfırlanır.|Cluster count becomes zero."],
      "Çok dar yarıçap yanlış alarm üretir, çok geniş yarıçap gerçek anomalileri kaçırır.|Too tight a radius triggers false alarms; too wide a radius misses real anomalies."),
    c("g6-8", 6, "Küme İçi Uzaklık", "Within-Cluster Distance",
      "Noktaların kendi küme merkezlerine olan ortalama veya toplam mesafesidir; kümelerin sıkılığını gösterir.|The total or average distance from points to their assigned centroids, measuring cluster tightness.",
      "Aynı raftaki kitapların sayfa sayıları birbirine yakınsa küme içi uzaklık küçüktür.|Books on one shelf with close page counts produce small within-cluster distance.",
      "K-Means'te başlangıç merkezleri farklı seçilirse sonuç değişebilir mi?|Can different initial centroids produce different K-Means outcomes?",
      ["Evet; farklı başlangıçlar farklı yerel yerleşimlere ulaşabilir, bu yüzden birkaç deneme yararlıdır.|Yes; different starts can settle differently, so comparing runs is helpful.", "Hayır; merkez yeri hiç önemli değildir.|No; starting positions never matter.", "Yalnızca K=1 iken değişir.|Only when K=1."],
      "Başlangıç konumuna duyarlılık K-Means'in gerçek özelliğidir; iyi uygulamalar birden çok başlatmayı karşılaştırır.|Sensitivity to initialisation is a real K-Means property, solved in practice by multiple runs."),

    // LAB 7 — SES DALGASI & MÜZİK AI (8 concepts)
    c("g7-1", 7, "Frekans (Pes–Tiz)", "Frequency (Pitch)",
      "Ses dalgasının saniyedeki titreşim sayısıdır; düşük frekans pes (kalın), yüksek frekans tiz (ince) ses üretir.|The number of sound vibrations per second: low frequencies sound deep (bass) and high ones sound sharp (treble).",
      "Davulun alt frekans sütunlarını, flütün üst frekans sütunlarını yükseltmesi.|Drums lighting up low-frequency columns while flutes light up high-frequency ones.",
      "3B spektrogramdaki yatay frekans bantları neyi gösterir?|What do the frequency bands in a 3D spectrogram show?",
      ["Sesin pesten tize hangi frekanslarda enerji taşıdığını|How much energy the sound carries from low bass to high treble", "Şarkının dosya boyutunu|The audio file size", "Konuşan kişinin yaşını|The speaker's exact age"],
      "Frekans analizi karmaşık bir ses dalgasını ayırt edilebilir parmak izi bantlarına ayırır.|Frequency analysis splits a sound wave into recognizable spectral fingerprint bands."),
    c("g7-2", 7, "Spektrogram", "Spectrogram",
      "Bir sesin zaman içinde farklı frekans bantlarındaki enerji dağılımını görselleştiren ses haritasıdır.|A visual sound map showing how energy is distributed across frequency bands over time.",
      "Farklı ses komutlarının ('Başla', 'Dur') 3B sütunlarda farklı tepe örüntüleri oluşturması.|Different voice commands ('Start', 'Stop') forming distinct 3D bar peak profiles.",
      "Ses tanıma modelleri ham dalga yerine neden sıkça spektrogram kullanır?|Why do audio models often use spectrograms instead of raw waves alone?",
      ["Frekans örüntülerini tıpkı görsel özellikler gibi ayırt etmeyi kolaylaştırır.|They turn sound into clear frequency patterns easier to classify.", "Ses dosyasını metne kendiliğinden çevirir.|They automatically translate speech.", "Mikrofonu kapatır.|They disable the microphone."],
      "Spektrogram, kulağımızın duyduğu tını ve perde bilgisini makine öğrenmesi için düzenli sayılara çevirir.|Spectrograms convert pitch and timbre into structured numeric patterns for AI."),
    c("g7-3", 7, "Bant-Geçişli Filtre", "Band-Pass Filter",
      "Yalnızca belirlenen alt ve üst frekans aralığındaki sesleri geçirip dışındaki uğultu veya cızırtıyı azaltan filtredir.|A filter that keeps frequencies inside a target range while reducing hum or hiss outside it.",
      "Kuş ötüşünü ayırmak için rüzgâr uğultusunu (çok pes) ve elektronik cızırtıyı (çok tiz) kesmek.|Trimming low wind rumble and high hiss to isolate a bird call.",
      "Bant-geçişli filtreyi aşırı daraltırsak ne sorun yaşanır?|What happens if a band-pass filter is narrowed too much?",
      ["Gürültüyle birlikte hedef sesin önemli frekansları da kesilip tanıma bozulabilir.|Useful parts of the target sound get cut along with the noise.", "Ses iki kat netleşir.|The sound becomes twice as crisp.", "Gürültü sinyale dönüşür.|Noise turns into speech."],
      "İyi filtreleme, paraziti bastırırken hedef sesin ana enerji bantlarını koruyan dengedir.|Good filtering suppresses noise while preserving the target sound's main frequency bands."),
    c("g7-4", 7, "Görmediği Test Kaydı", "Unseen Test Clip",
      "Ses modelinin eğitim şablonlarında hiç bulunmayan, farklı ton veya gürültüyle alınmış sınav ses örneğidir.|An audio sample not present in training templates, used to test genuine generalisation.",
      "Modeli eğitimdeki aynı kayıt yerine 6 farklı konuşma varyasyonuyla test etmek.|Evaluating a command model on 6 new variations rather than replaying its training clip.",
      "Eğitimdeki birebir aynı kaydı testte tekrar çalmak neden hatalı ölçüm verir?|Why is testing a model on its exact training clip flawed?",
      ["Model yalnızca şablonla birebir eşleşmeyi ölçer; yeni seslerdeki başarısını göstermez.|It only checks exact template matching, not performance on new voices or noise.", "Ses hoparlörü bozulur.|It damages the speaker.", "Frekanslar sıfırlanır.|Frequencies become zero."],
      "Gerçek ses tanıma başarısı yalnız görmediği farklı varyasyon ve gürültü düzeylerinde ölçülür.|Real audio accuracy requires unseen variations and realistic noise levels."),
    c("g7-5", 7, "Gürültü Maskelenmesi", "Noise Masking",
      "Arka plan parazitinin yüksek enerji ekleyerek zayıf hedef seslerin frekans tepelerini örtmesidir.|When background noise adds energy that hides weaker target sound peaks.",
      "Gürültü düzeyi 2'den 8'e çıkınca duyulan komut sayısının 5'ten 1'e düşmesi.|Audible commands dropping from 5 down to 1 as background noise rises from 2 to 8.",
      "Gürültü arttığında ses komutu doğruluğu neden düşer?|Why does voice command accuracy fall as noise increases?",
      ["Parazit frekans tepelerini bozarak sınıfların spektrumlarını birbirine benzetir.|Noise distorts spectral peaks and blurs differences between commands.", "Eğitim örnekleri silinir.|Training examples are deleted.", "Markov zinciri hızlanır.|The Markov chain speeds up."],
      "Gürültülü ortamlarda dayanıklılık için hem filtreleme hem gürültülü veride sınama gerekir.|Noise robustness requires both appropriate filtering and noisy-condition testing."),
    c("g7-6", 7, "Toplu Doğruluk vs. Tekil Güven", "Batch Accuracy vs. Single Confidence",
      "Tek bir ses kaydındaki model güven puanı ile tüm test grubundaki doğru tahmin yüzdesinin ayrı kavramlar olmasıdır.|Keeping a model's confidence on one clip distinct from its overall accuracy across a test set.",
      "6 kaydın 4'ünü (%67) bilen modelin yanlış bildiği 1 kayıtta %88 güven göstermesi.|A model with 67% batch accuracy (4/6) still reporting 88% confidence on a wrong clip.",
      "Tek bir kayıtta yüksek güven görmek tüm test setinin başarılı olduğunu kanıtlar mı?|Does high confidence on one clip prove the entire test batch is accurate?",
      ["Hayır; tekil güven tek örneği, doğruluk ise tüm test grubundaki gerçek başarıyı ölçer.|No; confidence covers one item, whereas accuracy measures real success across the batch.", "Evet; ikisi aynı sayıdır.|Yes; both numbers are identical.", "Yalnızca sessiz ortamda aynıdır.|They are identical in quiet rooms."],
      "Karar verirken tek bir güven yüzdesine değil, yeterli sayıdaki yeni test örneğinin doğruluğuna bakılır.|Always judge model reliability by accuracy across unseen test clips, not one confidence number."),
    c("g7-7", 7, "Markov Zinciri (Müzik AI)", "Markov Chain (Music AI)",
      "Bir notadan sonra hangi notanın hangi olasılıkla geleceğini geçiş tablosuyla seçen istatistiksel modeldir.|A statistical model choosing each next note from a transition probability table.",
      "Do notasından sonra %50 Mi, %30 Sol, %20 Re olasılığıyla melodi üretmek.|Generating a melody where C transitions to E (50%), G (30%), or D (20%).",
      "Markov bestecisi neşeli bir melodi ürettiğinde kendisi mutlu hisseder mi?|Does a Markov composer feel happy when generating a cheerful tune?",
      ["Hayır; yalnızca geçiş olasılıklarını sayıp rastgele örnekler çeker.|No; it only samples notes from numerical transition probabilities.", "Evet; müzik duygusunu yaşar.|Yes; it experiences musical emotion.", "Sadece büyük hoparlörde hisseder.|Only on large speakers."],
      "Üretken müzik modelleri duyguya sahip değildir; öğrendikleri veya verilen olasılık kalıplarını uygularlar.|Generative music AI has no feelings; it applies mathematical transition patterns."),
    c("g7-8", 7, "Ses Gizliliği ve Ses Klonlama", "Voice Privacy and Voice Cloning",
      "Kişisel biyometrik ses verilerini gereksiz yere toplamama ve taklit ses dolandırıcılığına karşı ikinci kanaldan doğrulama ilkesidir.|Avoiding unnecessary biometric voice collection and verifying suspicious calls through a second channel.",
      "Tanıdık birinin sesiyle acil şifre isteyen aramayı kapatıp o kişiyi kayıtlı numarasından geri aramak.|Hanging up on an urgent voice-cloned money request and calling the person back on a known number.",
      "Tanıdık bir sesle arayıp acil şifre isteyen bir çağrıda en güvenli davranış hangisidir?|What is the safest response to an urgent call mimicking a relative asking for a password?",
      ["Telefonu kapatıp kişiyi bildiğin numaradan veya aile büyüğüyle doğrulamak|Hang up and verify via a known phone number or trusted adult", "Ses benzediği için hemen şifreyi vermek|Share the password because the voice sounds right", "Aynı numaraya mesaj atmak|Reply directly to the caller"],
      "Yapay zekâ ses klonlaması kısa kayıtlardan bile yapılabilir; acil istekler mutlaka ikinci kanaldan doğrulanmalıdır.|AI voice cloning makes mimicry easy; always confirm urgent requests through an independent channel."),

    // LAB 8 — HAYALDEN GÖRSELE (8 concepts)
    c("g8-1", 8, "Difüzyon (Gürültü Temizleme)", "Diffusion (Iterative Denoising)",
      "Rastgele gürültüyle başlayıp her adımda gürültüyü biraz azaltarak prompta uygun yeni bir görsel üretme sürecidir.|Starting from random noise and removing noise step by step to generate a new image matching a prompt.",
      "Bulanık nokta bulutunun 20 adım boyunca kademeli olarak roket veya kedi formuna dönüşmesi.|A scattered cloud refining step by step over 20 steps into a rocket or cat.",
      "Difüzyon modeli bir görseli nasıl üretir?|How does a diffusion model produce an image?",
      ["Rastgele gürültüden başlayarak adım adım yeni bir görsel oluşturur.|It generates a new image step by step starting from random noise.", "İnternetteki hazır bir fotoğrafın üstündeki sisi siler.|It erases fog hiding an existing stored photo.", "Önceden çekilmiş iki fotoğrafı kesip yapıştırır.|It cuts and pastes two stored photos."],
      "Difüzyon hazır bir resmi ortaya çıkarmaz; öğrendiği görsel örüntülerle gürültüden yeni biçim kurar.|Diffusion does not uncover a stored photo; it constructs a new visual from noise using learned patterns."),
    c("g8-2", 8, "Tohum (Seed)", "Seed",
      "Başlangıçtaki rastgele gürültü desenini belirleyen ve aynı ayarlarla birebir aynı çıktıyı tekrarlamayı sağlayan sayıdır.|The number setting the initial noise pattern so identical settings reproduce the exact same output.",
      "Seed 101'den 207'ye geçip tekrar 101'e dönünce tüm noktaların birebir aynı yere gelmesi.|Switching from Seed 101 to 207 and back to 101 and reproducing every dot identically.",
      "Sadece tek bir ayarın (örneğin CFG) etkisini adil test etmek için seed ne yapılmalıdır?|To fairly test one setting like CFG, what should you do with the seed?",
      ["Seed sabit tutulmalı, yalnızca test edilen tek ayar değiştirilmelidir.|Keep the seed fixed and vary only the single tested setting.", "Her denemede seed rastgele değiştirilmelidir.|Randomise the seed on every run.", "Seed sıfıra eşitlenip adımlar kapatılmalıdır.|Disable denoising steps."],
      "Sabit seed, kontrollü A/B deneyinin temelidir; değişimin gerçekten test ettiğin ayardan geldiğini kanıtlar.|A fixed seed makes A/B comparisons fair by isolating the single control you changed."),
    c("g8-3", 8, "Temizleme Adımı (Steps)", "Denoising Steps",
      "Modelin gürültüyü temizleyip ayrıntıları netleştirmek için uyguladığı yineleme sayısıdır.|The number of iterative refinement rounds used to remove noise and sharpen detail.",
      "3 adımda bulanık kalan roketin 20 adımda net hatlara kavuşması.|A rocket looking rough at 3 steps becoming crisp at 20 steps.",
      "Adım sayısı çok az (örneğin 3–4) bırakılırsa sonuç neden pürüzlü kalır?|Why does the output stay rough if denoising steps are set too low (e.g., 3–4)?",
      ["Gürültünün büyük bölümü henüz temizlenemediği için hatlar belirsiz kalır.|Too much initial noise remains uncleaned, leaving edges blurry.", "Prompt kelimeleri silinir.|The prompt text is deleted.", "Tohum sayısı değişir.|The seed number changes."],
      "Yeterli adım sayısı gürültünün kademeli temizlenip tutarlı biçim oluşması için gereklidir.|Enough steps are needed for iterative denoising to settle into clear shapes."),
    c("g8-4", 8, "CFG (Prompta Bağlılık)", "CFG (Classifier-Free Guidance)",
      "Üretilen görselin metin komutuna ne kadar sıkı uyacağını dengeleyen yönlendirme ölçeğidir.|The guidance scale balancing how tightly an image follows the text prompt versus staying natural.",
      "CFG=3'te konudan sapma, CFG=8'de en yüksek kalite (94), CFG=16'da aşırı sertleşme ve düşüş (45).|Drifting at CFG=3, peaking at CFG=8 (score 94), and over-distorting at CFG=16 (score 45).",
      "CFG değerini en yüksek sayıya (örneğin 16–20) çıkarmak neden kaliteyi düşürür?|Why does pushing CFG to the extreme maximum (16–20) reduce image quality?",
      ["Aşırı zorlama renk ve biçimleri bozarak doğallığı kaybettirir.|Extreme guidance over-forces details and distorts natural shapes and colours.", "Görsel tamamen boş çıkar.|The image turns completely blank.", "Adım sayısı 1'e düşer.|Step count drops to 1."],
      "CFG bir denge ayarıdır; hem aşırı düşük hem aşırı yüksek değerler kaliteyi düşürür.|CFG is a sweet-spot trade-off: both too low and too high degrade visual quality."),
    c("g8-5", 8, "Latent Uzay (Kavram Uzayı)", "Latent Space",
      "Görsel kavramların sıkıştırılmış matematiksel koordinatlar olarak temsil edildiği ve aralarında geçiş yapılabilen uzaydır.|A compressed math space representing visual concepts where smooth blends between ideas are possible.",
      "'Kedi' ve 'Roket' kavramları arasında %50 geçişle ara bir melez biçim oluşturmak.|Blending 50% between 'Cat' and 'Rocket' concepts to form a hybrid shape.",
      "Latent uzayda iki kavram arasında %50 karışım yapmak neyi gösterir?|What does a 50% blend between two concepts in latent space illustrate?",
      ["Modelin kavramları sürekli sayısal özellikler olarak birleştirebildiğini|That the model combines concepts smoothly in continuous numeric coordinates", "İki dosyanın üst üste kopyalandığını|Simply pasting two photo files together", "Modelin hayal kurup hissettiğini|That the model feels imagination like a person"],
      "Latent uzay, kavramların piksel kopyalama yerine sayısal özellik vektörleriyle harmanlandığını gösterir.|Latent space blends learned feature coordinates rather than cutting and pasting pixels."),
    c("g8-6", 8, "Prompt (İstem)", "Prompt",
      "Üretken yapay zekâ modeline ne üretmesini istediğini yönlendiren metin açıklamasıdır.|The text description guiding a generative AI model on what to create.",
      "'Uzay serası, cam kubbe, yumuşak gün ışığı' gibi net bileşenler belirtmek.|Specifying clear elements like 'space greenhouse, glass dome, soft daylight'.",
      "Görsel üreticiden daha tutarlı sonuç almak için prompt nasıl yazılmalıdır?|How should a prompt be written to get clearer visual results?",
      ["Konu, ortam ve temel özellikleri açık ve somut sözcüklerle tanımlayarak|By describing subject, setting, and key visual traits clearly", "Tek bir rastgele harf yazarak|By typing one random letter", "CFG'yi hep 20 yaparak|By always locking CFG at 20"],
      "Açık promptlar modelin metin-görsel eşleştirmesinde doğru özelliklere odaklanmasını sağlar.|Clear prompts help text-to-image conditioning focus on the intended visual attributes."),
    c("g8-7", 8, "Tek Değişkenli Deney", "Controlled Single-Variable Test",
      "Bir ayarın etkisini kanıtlamak için diğer tüm parametreleri sabit tutup yalnız tek bir ayarı değiştirmektir.|Changing only one control while holding all other parameters fixed to isolate its effect.",
      "Seed 101 ve 20 adımı sabit tutup yalnızca CFG'yi 3, 8 ve 16 olarak sınamak.|Keeping Seed 101 and 20 steps fixed while testing CFG at 3, 8, and 16.",
      "Aynı anda hem seed'i hem adım sayısını hem CFG'yi değiştirirsen ne sorun olur?|What is the problem if you change seed, steps, and CFG all at once?",
      ["Sonuçtaki değişimin hangi ayardan kaynaklandığını kanıtlayamazsın.|You cannot prove which setting caused the change in outcome.", "Bilgisayar sonucu hesaplayamaz.|The computer cannot compute a result.", "Kalite puanı her zaman 100 olur.|Quality score always becomes 100."],
      "Bilimsel karşılaştırmada neden-sonuç kurmak için her deneyde tek değişken oynatılır.|Isolating one variable per trial is essential for valid cause-and-effect conclusions."),
    c("g8-8", 8, "Üretken AI Etiği ve Şeffaflık", "Generative AI Ethics & Disclosure",
      "Yapay zekâ ile üretilen veya düzenlenen görselleri açıkça belirtmek ve başkalarının haklarına saygı göstermektir.|Openly disclosing AI-generated or edited visuals and respecting creators' and people's rights.",
      "Okul sergisindeki AI destekli afişin altına 'Yapay zekâ desteğiyle üretildi' notu eklemek.|Adding an 'AI-assisted visual' label under a school exhibition poster.",
      "Yapay zekâyla ürettiğin bir görseli yarışma veya sergide kullanırken en etik davranış nedir?|What is the most ethical action when presenting an AI-generated image at a school showcase?",
      ["Yapay zekâ kullanıldığını açıkça belirtmek ve gerçekmiş gibi sunmamak|Clearly disclose AI use and never present it as an unedited real photo", "Tamamen elle çizdim demek|Claim it was entirely hand-drawn", "Kendi adını tamamen gizlemek|Remove all attribution"],
      "Şeffaflık, dijital güveni korur ve üretken yapay zekânın sorumlu kullanımının temelidir.|Disclosure preserves trust and is a cornerstone of responsible generative AI use."),

    // LAB 9 — GERÇEK Mİ, YAPAY MI? (8 concepts)
    c("g9-1", 9, "Deepfake / Sentetik Medya", "Deepfake / Synthetic Media",
      "Yapay zekâ ile gerçeğe çok benzer biçimde üretilmiş veya değiştirilmiş görüntü, video ve ses içerikleridir.|AI-generated or AI-manipulated images, videos, or audio closely resembling real recordings.",
      "Hiç yaşanmamış bir konuşmayı gerçek bir kişinin yüzü ve sesiyle üreten sahte klip.|A fabricated clip mimicking a real person's face and voice saying things they never said.",
      "Çok gerçekçi görünen bir görüntü her zaman gerçek bir kamera kaydı mıdır?|Is an extremely realistic-looking image always a genuine camera recording?",
      ["Hayır; modern üretken modeller çok ikna edici sentetik görüntüler üretebilir.|No; modern generative models can produce highly convincing synthetic images.", "Evet; gözümüz her zaman ayırt eder.|Yes; human eyes always tell immediately.", "Sadece siyah-beyazsa sentetiktir.|Only if it is black and white."],
      "Yalnızca göze güvenmek yetmez; görsel inceleme, kaynak ve bağlam doğrulaması birlikte yapılmalıdır.|Visual intuition alone is not enough; combine inspection with source and context verification."),
    c("g9-2", 9, "Fiziksel Tutarlılık", "Physical Consistency",
      "Bir sahnedeki ışık kaynağı, gölge yönleri, yansımalar ve perspektifin fizik kurallarıyla uyumlu olmasıdır.|Whether light sources, shadow directions, reflections, and perspective agree with physical laws.",
      "Güneş soldan vururken tüm nesnelerin gölgelerinin sağa uzanması.|All objects casting shadows to the right when the sun shines from the left.",
      "Güneş soldan vururken tek bir robotun gölgesi sola düşüyorsa bu neye işaret eder?|If the sun shines from the left yet one robot's shadow points left, what does it signal?",
      ["Sahne içi fiziksel tutarsızlık (olası montaj veya sentetik üretim) şüphesine|An internal physical inconsistency suggesting manipulation or synthesis", "Güneşin iki tane olduğuna|That there are two suns", "Kameranın bozuk piline|A low camera battery"],
      "Fiziksel çelişkiler güçlü bir uyarı işaretidir, ancak her zaman kesin hüküm için kaynakla desteklenir.|Physical contradictions are strong warning clues, best paired with source checks."),
    c("g9-3", 9, "Kanıt Yetersiz", "Insufficient Evidence",
      "Mevcut görsel veya bilgilerin kesin olarak 'gerçek' ya da 'yapay' demeye yetmediği bilimsel karar durumudur.|A valid scientific verdict when available clues are not strong enough to call an item real or fake.",
      "Bulutlu havada yumuşak ışıklı park fotoğrafında net gölge görünmemesi.|An overcast park photo where diffuse light produces no sharp shadows to judge.",
      "Bulutlu günde net gölge olmayan bir fotoğrafta en doğru dedektif kararı nedir?|What is the right detective verdict for a cloudy-day photo lacking sharp shadows?",
      ["'Kanıt yetersiz' deyip ek kaynak ve bağlam aramak|Choose 'Insufficient evidence' and seek external sources", "Gölge olmadığı için hemen 'kesin AI' demek|Call it 'definitely AI' because shadows are soft", "Hemen 'kesin gerçek' diye paylaşmak|Share it immediately as real"],
      "Kanıt yetersizken tahminde bulunmamak, yanlış karar vermekten daha bilimsel ve güvenlidir.|Saying 'insufficient evidence' when clues are ambiguous prevents false accusations and gullibility."),
    c("g9-4", 9, "Görsel Hata Yanılgısı", "Visual Flaw Fallacy",
      "Fotoğraftaki her bulanıklık, lens parlaması veya kırpma kusurunu otomatik olarak 'yapay zekâ kanıtı' sanma yanılgısıdır.|The misconception that every blur, glare, or camera quirk automatically proves an image is AI-made.",
      "Hareket eden elin kamerada hafif bulanık çıkmasının gerçek bir hareket izi olabilmesi.|A moving hand looking slightly blurred due to normal camera shutter speed.",
      "Bir fotoğrafta hafif kenar bulanıklığı görürsen hemen 'kesin AI' demeli misin?|If you see slight edge blur in a photo, should you immediately call it 'definitely AI'?",
      ["Hayır; gerçek kameralarda da hareket, odak ve ışık kusurları oluşabilir.|No; real cameras also produce motion blur, focus quirks, and lens glare.", "Evet; gerçek fotoğraflar hep kusursuzdur.|Yes; real photos are always flawless.", "Bulanıklık yalnız yapay zekâda olur.|Blur only happens in AI."],
      "Gerçek kameralar da kusur üretebilir; tek bir görsel kusur tek başına yapay zekâ kanıtı değildir.|Real cameras have artifacts too; one visual flaw alone never proves AI generation."),
    c("g9-5", 9, "C2PA İçerik Kaydı", "C2PA Content Credentials",
      "Bir görselin hangi kamera veya araçla üretildiğini ve hangi düzenlemelerden geçtiğini gösteren kriptografik geçmiş kaydıdır.|A cryptographic provenance record showing which camera or tool created and edited an asset.",
      "Fotoğrafın geçmişinde 'Kamera X ile çekildi → Kırpıldı' veya 'AI aracıyla üretildi' bilgisini görmek.|Seeing 'Captured on Camera X → Cropped' or 'Generated with AI' in metadata history.",
      "Bir görselde C2PA kaydının bulunmaması onun kesinlikle sahte olduğunu kanıtlar mı?|Does the absence of a C2PA record prove an image is definitely fake?",
      ["Hayır; sosyal medya platformları ve eski kameralar bu kaydı silebilir veya eklemeyebilir.|No; social platforms and older cameras often strip or omit metadata.", "Evet; kaydı olmayan her görsel sahtedir.|Yes; every image without credentials is fake.", "C2PA yalnız video dosyalarında vardır.|C2PA only exists on videos."],
      "C2PA kaydı varsa değerli kanıt sunar; yoksa tek başına sahtecilik kanıtı sayılmaz.|Present C2PA credentials provide strong provenance; missing ones do not automatically prove forgery."),
    c("g9-6", 9, "Bağlam Dışı Gerçek Görsel", "Out-of-Context Real Image",
      "Tamamen gerçek bir kamera fotoğrafının başka bir tarih, yer veya uydurma bir başlıkla sunulmasıdır.|A genuine, unedited camera photo presented with a false date, location, or misleading caption.",
      "2019'da başka şehirde çekilen gerçek sel fotoğrafının 'Bugün bizim ilçede oldu!' diye paylaşılması.|Sharing a real 2019 flood photo from another city captioned 'Happening in our town today!'.",
      "Tamamen gerçek bir fotoğraf nasıl yanlış bilgi yayabilir?|How can a completely genuine photograph still spread misinformation?",
      ["Farklı bir yer, tarih veya uydurma başlıkla bağlamından koparılarak|By pairing it with a false place, date, or fabricated caption", "Gölgesi kendiliğinden ters dönerek|Its shadows flip on their own", "Pikselleri silinerek|Its pixels erase themselves"],
      "Bir görselin gerçek fotoğraf olması başlığının doğru olduğu anlamına gelmez; kaynak ve tarih doğrulanmalıdır.|An authentic photo can still carry a false caption; always verify origin and date."),
    c("g9-7", 9, "Bot Ağı (Koordineli Paylaşım)", "Bot Network (Coordinated Posting)",
      "Çok sayıda otomatik hesabın aynı mesajı veya bağlantıyı insan hızının ötesinde senkronize biçimde yaymasıdır.|Many automated accounts amplifying identical posts or links in inhuman, synchronised bursts.",
      "Onlarca hesabın 7/24 uyumadan aynı saniyede birebir aynı metni paylaşması.|Dozens of accounts posting identical text at the exact same second around the clock.",
      "Bir hesabın bot ağı parçası olabileceğine dair hangi veri sinyali en güçlüdür?|Which data signal most strongly hints at coordinated bot activity?",
      ["7/24 kesintisiz, aynı saniyede kopyala-yapıştır paylaşımlar yapan onlarca hesap|Dozens of accounts posting identical text at the same second non-stop 24/7", "Bir kullanıcının günde 2 kez fotoğraf paylaşması|A user posting 2 photos per day", "Profil resminde kedi olması|Having a cat avatar"],
      "Zamanlama, sıklık ve kopya içerik örüntüleri koordineli manipülasyon ağlarını ele verir.|Timing bursts, inhuman frequency, and duplicate text expose coordinated bot networks."),
    c("g9-8", 9, "Yanal Okuma (Kaynak Doğrulama)", "Lateral Reading (Source Verification)",
      "Şüpheli bir paylaşıma hemen inanmadan başka sekme açıp güvenilir ve bağımsız kaynaklardan teyit etme yöntemidir.|Checking a questionable claim across independent, trustworthy sources rather than judging the post alone.",
      "'Yarın okullar tatil' ekran görüntüsünü paylaşmadan önce valilik veya okulun resmî sitesine bakmak.|Checking the official school or ministry site before forwarding a 'school closed tomorrow' screenshot.",
      "Sınıf grubuna düşen çarpıcı bir ekran görüntüsünde ilk adım ne olmalıdır?|What should be the first step when a sensational screenshot appears in a class chat?",
      ["Paylaşmadan önce resmî ve bağımsız en az iki güvenilir kaynaktan doğrulamak|Verify via official and independent reliable sources before sharing", "Herkese hızlıca iletmek|Forward it immediately to everyone", "Sadece beğeni sayısına bakmak|Check only the like count"],
      "Yanal okuma, hem yapay zekâ hem bağlam dışı dezenformasyona karşı en güçlü alışkanlıktır.|Lateral reading is the strongest defence against both AI fakes and out-of-context claims."),

    // LAB 10 — ADİL YAPAY ZEKÂ MAHKEMESİ (8 concepts)
    c("g10-1", 10, "Veri Önyargısı (Data Bias)", "Data Bias",
      "Eğitim verisinde bazı grupların eksik temsil edilmesi veya geçmiş adaletsizliklerin veriye yansıması sonucu modelin taraflı karar vermesidir.|When missing group representation or historical inequities in training data cause unfair model decisions.",
      "Burs verisinde bir okul grubundan çok az örnek bulunduğu için modelin o grubu daha çok reddetmesi.|A scholarship model rejecting one group more often because it was underrepresented in training.",
      "Veri önyargısı en sık nasıl oluşur?|How does data bias most commonly arise?",
      ["Eğitim verisinde bazı grupların eksik temsil edilmesi veya taraflı geçmiş kayıtlarla|From underrepresented groups or biased historical records in training data", "Bilgisayar kasasının renginden|From the colour of the computer case", "Ekran çözünürlüğünün yüksek olmasından|From high screen resolution"],
      "Yapay zekâ verideki eksiklik ve eşitsizlikleri kendiliğinden düzeltmez, aksine ölçeklendirir.|AI does not self-correct biased data; it amplifies imbalances embedded in its training set."),
    c("g10-2", 10, "Yüzde Puan Farkı (yp / pp)", "Percentage Point Gap (pp)",
      "İki yüzdelik oran arasındaki doğrudan çıkarma farkıdır (örneğin %80 − %30 = 50 yp).|The direct arithmetic subtraction between two percentages (e.g., 80% − 30% = 50 pp).",
      "Grup A %80, Grup B %30 kabul edildiğinde aradaki farkı '50 yüzde puan (50 yp)' olarak yazmak.|Writing the gap between 80% and 30% acceptance as '50 percentage points (50 pp)'.",
      "Grup A %90, Grup B %60 kabul aldı. Aradaki farkı nasıl ifade etmeliyiz?|Group A has 90% acceptance and Group B has 60%. How should the difference be stated?",
      ["30 yüzde puan (30 yp) fark|A 30 percentage point (30 pp) gap", "Grup A, B'nin 30 katıdır|Group A is 30 times larger than B", "İki oran eşittir|Both rates are equal"],
      "Yüzde puan (yp/pp), mutlak oran farkını göreceli artış yüzdesiyle karıştırmayı önler.|Percentage points prevent confusion between absolute rate differences and relative percent increases."),
    c("g10-3", 10, "Dolaylı (Proxy) Değişken", "Proxy Variable",
      "Hassas bir grup bilgisini doğrudan içermese de onunla güçlü ilişkili olup gizli önyargı taşıyan sütundur.|A seemingly neutral column that strongly correlates with a protected group and carries hidden bias.",
      "'Mahalle' sütununu sildikten sonra 'Okul Servis Süresi (dk)' sütununun aynı eşitsizliği sürdürmesi.|'Commute Time (min)' continuing neighbourhood bias even after 'Neighbourhood' is deleted.",
      "'Mahalle' sütununu kaldırdığın hâlde önyargı sürüyorsa neyi kontrol etmelisin?|If bias persists after removing 'Neighbourhood', what must you inspect?",
      ["Mahalleyi dolaylı ele veren servis süresi gibi proxy sütunları|Indirect proxy columns like commute time that reconstruct neighbourhood", "Klavye dil ayarını|Keyboard language settings", "Tarih biçimini|Date format"],
      "Sadece hassas sütunu silmek yetmez; dolaylı önyargı taşıyan proxy değişkenler de denetlenmelidir.|Dropping a sensitive column alone is not enough; correlated proxy variables must also be audited."),
    c("g10-4", 10, "Veri Minimizasyonu ve Gizlilik", "Data Minimisation & Privacy",
      "Bir yapay zekâ görevinde yalnızca gerçekten gerekli bilgileri kullanıp özel kişisel verileri hiç toplamamaktır.|Using only fields strictly needed for a task and never collecting unnecessary personal data.",
      "Burs değerlendirme tablosundan ev adresi, telefon numarası ve T.C. kimlik gibi sütunları çıkarmak.|Removing home address, phone number, and ID numbers from an AI evaluation table.",
      "Gereksiz kişisel verileri eğitim tablosundan çıkarmak neden zorunludur?|Why must task-irrelevant personal data be excluded from training tables?",
      ["Kişisel gizliliği korur ve konu dışı önyargı riskini azaltır.|It protects personal privacy and reduces irrelevant bias risks.", "Tabloyu daha renkli yapar.|It makes the table more colourful.", "Modelin hızını yarıya indirir.|It halves model speed."],
      "Daha az kişisel veri toplamak hem yasal hem etik olarak öğrenci ve kullanıcı mahremiyetini güvenceye alır.|Minimising personal data protects privacy and prevents models from misusing private fields."),
    c("g10-5", 10, "Algoritmik Adalet", "Algorithmic Fairness",
      "Yapay zekâ kararlarının farklı gruplara karşı haksız ayrımcılık üretmemesini, şeffaf ve denetlenebilir olmasını hedefleyen ilkedir.|Ensuring AI decisions do not systematically discriminate against groups and remain transparent and auditable.",
      "İki grubun kabul oranını, yanlış reddedilen hak edenleri ve gizlilik kurallarını birlikte denetlemek.|Auditing group rates, wrongly rejected eligible applicants, and privacy together.",
      "İki gruptan %50–%50 veri koymak tek başına tüm adalet sorunlarını çözer mi?|Does putting 50%–50% data from two groups alone solve all fairness issues?",
      ["Hayır; hatalı etiketler, gizli proxy'ler ve ölçüt tasarımı yine haksızlık üretebilir.|No; noisy labels, hidden proxies, and biased criteria can still produce unfair outcomes.", "Evet; oran eşitse başka hiçbir kontrol gerekmez.|Yes; equal counts guarantee total fairness.", "Adalet yalnız robot oyunlarında geçerlidir.|Fairness only applies to robot games."],
      "Adalet tek bir sayıya sığmaz; veri dengesi, proxy temizliği, hata türleri ve denetim birlikte ele alınır.|Fairness cannot be solved by one number alone; balance, clean features, errors, and oversight all matter."),
    c("g10-6", 10, "İnsan Denetimi (Human-in-the-Loop)", "Human Oversight (Human-in-the-Loop)",
      "Özellikle eğitim, sağlık ve hukuk gibi kritik alanlarda son kararın ve sınır vakaların sorumluluğunun insanda kalmasıdır.|Keeping qualified humans responsible for critical decisions and borderline cases in education, health, or justice.",
      "Yapay zekânın %52 gibi düşük güvenle sınırda bıraktığı burs başvurusunu komisyonun incelemesi.|Having a human committee review a borderline scholarship application flagged at 52%.",
      "Kritik okul veya sağlık kararlarında insan denetimi neden gereklidir?|Why is human oversight vital in high-stakes school or healthcare decisions?",
      ["Özel koşulları değerlendirmek, hataları yakalamak ve hesap verebilirliği korumak için|To weigh human context, catch errors, and keep accountability clear", "Bilgisayarlar toplama yapamadığı için|Because computers cannot add numbers", "Süreci gereksiz uzatmak için|To slow things down needlessly"],
      "Yapay zekâ karar destek aracıdır; insanların hayatını etkileyen kararlarda sorumluluk insanlardadır.|AI should assist, not replace human accountability in life-impacting decisions."),
    c("g10-7", 10, "İtiraz Hakkı", "Right to Appeal",
      "Algoritmik bir karardan etkilenen kişinin kararın gerekçesini öğrenme ve bir insan tarafından yeniden incelenmesini isteme hakkıdır.|The right of anyone affected by an automated decision to know why and request human reconsideration.",
      "Sistemin yanlışlıkla reddettiği öğrencinin gerekçeyi görüp komisyona başvurabilmesi.|An applicant wrongly rejected by a model seeing the reason and requesting committee review.",
      "Bir öğrenci yapay zekâ kararının haksız olduğunu düşündüğünde hangi mekanizma bulunmalıdır?|What mechanism must exist when someone believes an automated decision is unfair?",
      ["Açık gerekçe ve gerçek bir insanın inceleyeceği itiraz yolu|A clear explanation and an appeal path reviewed by a human", "Kararın sonsuza dek değiştirilemez olması|A permanently locked decision", "Sadece şifreyi sıfırlamak|Simply resetting a password"],
      "İtiraz mekanizması, algoritmik hataların kalıcı mağduriyete dönüşmesini önleyen temel güvencedir.|An appeal process prevents automated mistakes from causing lasting harm."),
    c("g10-8", 10, "Temsil Eksikliği", "Underrepresentation",
      "Gerçek dünyadaki bir grubun eğitim veya test verisinde gerçek payından çok daha az yer almasıdır.|When a real-world group appears far less often in training or test data than in reality.",
      "Park şikâyetlerinin yalnızca akıllı telefon uygulamasından toplanıp uygulama kullanmayan mahallelerin görülmemesi.|Allocating park funds solely from smartphone complaints, overlooking offline residents.",
      "Yalnız telefon uygulamasından gelen veriye bakan bir belediye sistemi hangi riski taşır?|What risk arises if a city bases park funding only on smartphone app reports?",
      ["Uygulamayı az kullanan bölgeler eksik temsil edilir ve haksız kaynak dağılımı oluşur.|Low-app neighbourhoods are underrepresented and receive unfair funding.", "Parktaki ağaçlar daha hızlı büyür.|Park trees grow faster.", "Veri boyutu sıfırlanır.|Data size becomes zero."],
      "Verinin nereden toplandığını sorgulamak, hangi grupların dışarıda kaldığını erken yakalamayı sağlar.|Always ask who is missing from the data source before trusting automated allocations."),

    // LAB 11 — AKILLI SİSTEM MUCİDİ (8 concepts)
    c("g11-1", 11, "Sürü Zekâsı (Swarm AI)", "Swarm Intelligence",
      "Merkezî tek bir patron olmadan çok sayıda basit birimin yerel kurallarla iş birliği yaparak karmaşık görevleri başarmasıdır.|Many simple units cooperating via local rules without a single central boss to solve complex tasks.",
      "Arama kurtarma dronlarının yerel sensörlerle çarpışmadan geniş bir adayı birlikte taraması.|Rescue drones scanning a wide island together using local sensors without colliding.",
      "Sürü zekâsında düzenli ortak hareket nasıl ortaya çıkar?|How does organised collective motion emerge in swarm AI?",
      ["Her birimin komşularına göre uyguladığı basit yerel kuralların birleşimiyle|From each unit following simple local rules relative to nearby neighbours", "Tek bir gizli kabloyla bağlanarak|By tying drones together with cables", "Rastgele yön seçerek|By picking random directions forever"],
      "Yerel kuralların birleşimi merkezî komut olmadan esnek ve dayanıklı ortak davranış üretir.|Simple local interaction rules generate resilient, scalable group behaviour."),
    c("g11-2", 11, "Boids Kuralları", "Boids Rules",
      "Sürü hareketini üreten üç temel yerel kuraldır: Ayrılma (çarpışma), Hizalanma (aynı yön) ve Birlik (bir arada kal).|The three local rules producing flocking: Separation (avoid collisions), Alignment (match direction), Cohesion (stay together).",
      "Ayrılma 35+ iken dronların güvenle yan yana uçması; Ayrılma 15'e inince çarpışma riskinin artması.|Drones flying safely side by side at Separation ≥35 vs. colliding when Separation drops to 15.",
      "Boids kurallarından 'Ayrılma (Separation)' kuralının görevi nedir?|What is the job of the 'Separation' rule in Boids?",
      ["Komşu birimlerle güvenli mesafe bırakarak çarpışmaları önlemek|Keep safe spacing from neighbours to prevent collisions", "Tüm dronları tek noktada toplamak|Pull all drones onto one point", "Pili şarj etmek|Recharge batteries"],
      "Ayrılma olmadan yüksek birlik ve hizalanma sürüyü sıkıştırıp çarpışmaya sürükler.|Without enough Separation, high Cohesion and Alignment crowd units into collisions."),
    c("g11-3", 11, "Merkeziyetsiz Dayanıklılık", "Decentralised Resilience",
      "Sistemde tek bir birim arızalandığında tüm görevin çökmemesi, diğer birimlerin çalışmayı sürdürebilmesidir.|When one unit fails, the rest of the system keeps functioning instead of failing completely.",
      "10'lu kurtarma sürüsünde 1 drone fırtınada durduğunda kalan 9 drone'un taramayı tamamlaması.|9 remaining rescue drones finishing a search after 1 drone loses power in a storm.",
      "10'lu sürü neden tek bir dev robota göre arızalara daha dayanıklıdır?|Why is a 10-drone swarm more resilient to failure than one giant robot?",
      ["Tek bir arıza tüm görevi bitirmez; kalan dronlar çalışmayı sürdürür.|A single failure does not end the mission; remaining drones continue.", "Küçük dronlar hiç bozulmaz.|Small drones never break.", "Pil gerektirmez.|It needs no battery."],
      "Tek hata noktasının (single point of failure) olmaması sürü mimarilerinin temel avantajıdır.|Avoiding a single point of failure is a major advantage of decentralised swarms."),
    c("g11-4", 11, "Güvenlik vs. Uyum Ayrımı", "Safety vs. Harmony Distinction",
      "Sürünün dışarıdan uyumlu görünmesinin tek başına çarpışma güvenliğini garanti etmemesi, güvenliğin ayrı ölçülmesidir.|Keeping visual flock harmony separate from collision safety checks.",
      "30/80/80 ayarında uyum %97 görünse bile Ayrılma < 35 olduğu için güvenlik uyarısı verilmesi.|Flagging a safety warning at 30/80/80 despite 97% harmony because Separation is below 35.",
      "Uyum puanı %97 iken sistem neden yine de güvenlik uyarısı verebilir?|Why can a swarm trigger a safety warning even at 97% harmony?",
      ["Ayrılma mesafesi güvenlik sınırının altında kaldığı için çarpışma riski vardır.|Separation fell below the safe floor, creating collision risk.", "Uyum puanı yanlış yazılmıştır.|The harmony number was mistyped.", "Yalnızca tek drone uçuyordur.|Only one drone is flying."],
      "Birden fazla mühendislik ölçütü olduğunda tek yüksek puan diğer güvenlik koşulunu geçersiz kılmaz.|A high score on one metric never excuses failing an independent safety constraint."),
    c("g11-5", 11, "Görev Paylaşımı (Paralel Tarama)", "Task Allocation (Parallel Coverage)",
      "Farklı hedeflerin tek araç yerine birden fazla birime bölünerek toplam tamamlanma süresinin kısaltılmasıdır.|Splitting targets across multiple units so total mission duration fits inside battery limits.",
      "4 feneri 1 drone yerine 4 drone'a bölerek 55 adımlık pil süresi içinde (53 adımda) kurtarmayı tamamlamak.|Assigning 4 beacons across 4 drones to finish in 53 steps inside a 55-step battery budget.",
      "Tek drone + en büyük pil yerine neden 4 drone + orta pil kurtarmayı başardı?|Why did 4 drones + medium battery succeed where 1 drone ran out of time?",
      ["Paralel tarama her drone'un yolunu kısalttı ve bütçe sınırında kaldı.|Parallel search shortened each drone's route while staying inside budget.", "Tek drone hiç uçamaz.|One drone cannot fly.", "Pil maliyeti sıfırdır.|Batteries cost zero."],
      "Paralel görev paylaşımı, zaman ve enerji kısıtları altında sürü mimarisinin gücünü gösterir.|Parallel allocation lets teams finish time-critical missions within energy and budget caps."),
    c("g11-6", 11, "Mühendislik Ödünleşimi", "Engineering Trade-off",
      "Bütçe, pil süresi, sensör menzili ve filo boyutu gibi sınırlı kaynaklar arasında en uygun dengeyi kurma sanatıdır.|Balancing limited resources like budget, battery life, sensor range, and fleet size.",
      "12 kredi bütçede 4 drone (8) + geniş sensör (2) + 55 adım pil (2) seçmek; 96 adım pilin 14 krediyle bütçeyi aşması.|Fitting 4 drones (8) + wide sensor (2) + 55-step battery (2) = 12 credits vs. 14 going over budget.",
      "Mühendislikte her seçeneği 'en yüksek' yapmak neden gerçekçi değildir?|Why isn't maxing out every single specification realistic in engineering?",
      ["Maliyet, ağırlık, enerji ve güvenlik kısıtları birlikte dengelenmek zorundadır.|Cost, weight, energy, and safety constraints must be balanced together.", "En yüksek seçenekler hep bozuktur.|Highest options are always broken.", "Hesaplama yapılamaz.|It cannot be computed."],
      "Gerçek mühendislik kısıtlar içinde savunulabilir ve güvenli dengeler tasarlamaktır.|Real engineering is designing safe, justifiable solutions inside concrete constraints."),
    c("g11-7", 11, "Çoklu Geçerli Mimari", "Multiple Valid Architectures",
      "Aynı probleme güvenlik, gizlilik ve insan denetimini sağlayan birden fazla doğru mühendislik tasarımının bulunabilmesidir.|Recognising that multiple distinct designs can validly meet safety, privacy, and oversight goals.",
      "Bir takımın yüksek hassasiyete, diğer takımın düşük enerjiye odaklanan iki güvenli sistem kurması.|Two teams building different valid systems—one emphasising precision, the other lower energy.",
      "Final projesinde iki farklı öğrencinin farklı ama güvenli tasarımları ikisi de doğru olabilir mi?|Can two students submit different yet equally valid safe architectures in the capstone?",
      ["Evet; güvenlik, etik ve kanıt koşullarını sağlayan birden fazla savunulabilir çözüm vardır.|Yes; multiple defensible solutions can meet safety, ethics, and evidence requirements.", "Hayır; mühendislikte tek şık doğrudur.|No; only one answer exists in engineering.", "Sadece en pahalı tasarım doğrudur.|Only the costliest design is valid."],
      "Tasarım sorularında önemli olan, seçilen bileşenlerin kısıtları karşılaması ve gerekçelendirilmesidir.|In system design, meeting safety/ethical requirements with clear justification matters more than one formula."),
    c("g11-8", 11, "Uçtan Uca Yapay Zekâ Sistemi", "End-to-End AI System",
      "Veri toplama, modelleme, karar eşiği, kullanıcı arayüzü, güvenlik, gizlilik ve insan denetimini bir bütün olarak tasarlamaktır.|Integrating data, modelling, decision rules, interface, safety, privacy, and human oversight as one system.",
      "Orman yangını erken uyarı sisteminde sensör verisi, görüntü sınıflandırıcı, dron taraması ve itfaiye onayını birleştirmek.|Combining sensor data, image classifier, drone survey, and firefighter confirmation in wildfire alert.",
      "Başarılı bir yapay zekâ sistemi yalnızca yüksek doğruluklu bir modelden mi ibarettir?|Is a reliable AI system made up solely of a high-accuracy model?",
      ["Hayır; veri kalitesi, gizlilik, adalet, güvenlik sınırları ve insan denetimi birlikte gerekir.|No; data quality, privacy, fairness, safety limits, and human oversight are all required.", "Evet; sadece model puanı yeterlidir.|Yes; model score alone is enough.", "Sadece 3B grafikler yeterlidir.|Only 3D graphics are needed."],
      "12 haftalık akademinin özeti: sorumlu yapay zekâ, teknik başarı ile etik ve insan sorumluluğunun birleşimidir.|The takeaway of 12 weeks: responsible AI unites technical rigour with ethics and human oversight.")
  ];

  // 34.7 — 10 Real-Learning Mastery Badges (earned ONLY via verifiable learning evidence — never by page visits or repetition spam)
  const MASTERY_BADGES = [
    {
      id: "mb-data-detective",
      icon: "magnify",
      color: "#2563eb",
      name: "Veri Dedektifi|Data Detective",
      desc: "Veri kalitesi, etiketleme, dengesizlik ve adalet kazanımlarında kanıta dayalı ustalık.|Evidence-based mastery across data quality, labelling, imbalance, and fairness.",
      rule: "Lab 1 (Model) ve Lab 11 (Adalet) kazanımlarında en az %75 test başarısı ve 2+ görev.|At least 75% quiz mastery and 2+ missions in Lab 1 (Model) & Lab 11 (Fairness)."
    },
    {
      id: "mb-exp-designer",
      icon: "flask",
      color: "#0891b2",
      name: "Deney Tasarımcısı|Experiment Designer",
      desc: "Kontrollü A/B deneyleri planlayıp tahminlerini gerçek simülasyon sonuçlarıyla karşılaştırır.|Designs controlled A/B experiments and tests predictions against live simulations.",
      rule: "En az 4 farklı laboratuvarda Aşama 3 Deney Rotası tamamla.|Complete Phase 3 Inquiry Trails in at least 4 different laboratories."
    },
    {
      id: "mb-bug-hunter",
      icon: "shield",
      color: "#ea580c",
      name: "Hata Avcısı|Error Hunter",
      desc: "Yanlış cevaplarından öğrenip eksik kavramları tekrar testinde düzeltir.|Learns from mistakes and resolves missed concepts through retry assessment.",
      rule: "En az 3 farklı yanlış cevaplanan soruyu tekrar çözerek doğruya çevir.|Correct at least 3 previously missed quiz questions on retry."
    },
    {
      id: "mb-algo-expert",
      icon: "cpu",
      color: "#7c3aed",
      name: "Algoritma Uzmanı|Algorithm Expert",
      desc: "Sinir ağları, kümeleme, pekiştirmeli öğrenme ve öneri sistemlerinde güçlü performans.|Strong mastery across neural nets, clustering, RL, and recommendation algorithms.",
      rule: "Lab 3–6 ve Lab 9'un en az 3'ünde Aşama 4 uygulamasını veya %75+ test başarısını tamamla.|Pass Phase 4 practice or ≥75% quiz mastery in at least 3 of Labs 3–6 & 9."
    },
    {
      id: "mb-source-checker",
      icon: "check",
      color: "#059669",
      name: "Kaynak Doğrulayıcı|Source Verifier",
      desc: "Halüsinasyon, RAG kaynak doğrulaması ve sentetik medya tespitinde kanıt arar.|Checks primary sources against hallucinations, RAG limits, and synthetic media.",
      rule: "Lab 7 (Dil Modeli) ve Lab 10 (Dedektif) toplamında en az 16/24 doğru cevap ve 1+ uygulama.|Score ≥16/24 across Lab 7 (LLM) & Lab 10 (Detective) plus 1+ practical."
    },
    {
      id: "mb-ethics-pro",
      icon: "scale",
      color: "#b45309",
      name: "Etik Yapay Zekâ Uzmanı|AI Ethics Specialist",
      desc: "Gizlilik, önyargı denetimi, şeffaflık ve insan denetimi ilkelerini uygular.|Applies privacy, bias auditing, transparency, and human oversight principles.",
      rule: "Lab 10 (Dedektif) ve Lab 11 (Adalet) görevlerinden en az 6 tanesini ve her ikisinde %70+ test başarısı.|Complete ≥6 missions across Labs 10–11 with ≥70% quiz mastery in both."
    },
    {
      id: "mb-sci-thinker",
      icon: "compass",
      color: "#0284c7",
      name: "Bilimsel Düşünür|Scientific Thinker",
      desc: "Tahmin–Gözlem–Açıklama döngüsünü defter notlarıyla tutarlı biçimde yürütür.|Consistently documents the Predict–Observe–Explain cycle in the experiment notebook.",
      rule: "En az 5 farklı deney kaydı (Aşama 3, Aşama 4 veya laboratuvar günlüğü) ve 16+ öğrenilen sözlük kavramı.|Log ≥5 distinct experiments plus mark ≥16 glossary concepts as learned."
    },
    {
      id: "mb-problem-solver",
      icon: "wrench",
      color: "#4f46e5",
      name: "Problem Çözücü|Problem Solver",
      desc: "Farklı laboratuvarlardaki Aşama 4 gerçekçi mühendislik uygulamalarını başarıyla çözer.|Solves authentic Phase 4 hands-on challenges across multiple laboratories.",
      rule: "En az 4 farklı laboratuvarda Aşama 4 uygulamasını başarıyla tamamla.|Pass Phase 4 lab-specific practicals in at least 4 distinct laboratories."
    },
    {
      id: "mb-growth-champ",
      icon: "trend",
      color: "#16a34a",
      name: "Gelişim Şampiyonu|Growth Champion",
      desc: "İlk denemesine kıyasla tekrar değerlendirmelerinde ölçülebilir ilerleme kaydeder.|Demonstrates measurable improvement between first and latest comparable assessments.",
      rule: "En az 5 karşılaştırılabilir soruda son başarıyı ilk başarıya göre ≥+15 yüzde puan artır.|Improve latest vs. first accuracy by ≥+15 pp across at least 5 comparable questions."
    },
    {
      id: "mb-researcher",
      icon: "star",
      color: "#be185d",
      name: "Kodera Araştırmacısı|Kodera Researcher",
      desc: "12 haftalık yapay zekâ müfredatında çok yönlü, kanıtlı akademik ustalık.|Comprehensive, evidence-backed mastery across the 12-week AI academy.",
      rule: "En az 24 kazanımda 'Yeterli/İleri' düzeyi, ≥6 deney rotası ve ≥24 tamamlanmış görev.|Reach Proficient/Advanced in ≥24 outcomes, ≥6 trails, and ≥24 completed missions."
    }
  ];

  window.__KODERA_P5_GLOSSARY__ = (window.__KODERA_P5_GLOSSARY__ || []).concat(G2);
  window.__KODERA_P5_MASTERY_BADGES__ = MASTERY_BADGES;
})();