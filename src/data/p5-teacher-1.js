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
