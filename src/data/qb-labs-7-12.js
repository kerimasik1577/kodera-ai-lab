/*
 * Kodera AI Lab — Phase 1 Upgraded Bilingual Question Bank (Part 2: Internal Indices 6–11)
 *
 * Covers 72 balanced, misconception-driven questions across 6 labs (12 per lab):
 *   [6]  Anlam Galaksisi (Hafta 2)
 *   [7]  Ses Dalgası & Müzik AI (Hafta 5)
 *   [8]  Hayalden Görsele (Hafta 8)
 *   [9]  Gerçek mi, Yapay mı? (Hafta 10)
 *   [10] Adil Yapay Zekâ Mahkemesi (Hafta 11)
 *   [11] Akıllı Sistem Mucidi (Hafta 12)
 */
(function initKoderaQBPart2() {
  window.__KODERA_QB__ = window.__KODERA_QB__ || {};

  // =========================================================================
  // INDEX 6 — ANLAM GALAKSİSİ (Hafta 2 · Gözetimsiz Öğrenme, Kümeleme, Aykırı)
  // =========================================================================
  window.__KODERA_QB__[6] = [
    [
      "Gözetimsiz öğrenmeyi gözetimli öğrenmeden ayıran temel özellik nedir?|What separates unsupervised clustering from supervised learning?",
      "Etiket olmadan verileri benzerliğe göre gruplar.|It groups data by similarity without class labels.",
      "Her eğitim örneği için öğretmenin doğru sınıf adını tek tek yazmasını ister.|It requires a teacher to label every single example beforehand.",
      "Yalnızca tek bir örneğe bakarak kalan bütün verileri listeden siler.|It inspects just one example and deletes every other point.",
      "Gözetimsiz öğrenmede etiket yoktur; algoritma veri noktalarının birbirine yakınlığına bakarak gizli grupları keşfeder.|Without labels, unsupervised algorithms discover structure by grouping points that lie close together.",
      "Her örneğe doğru etiket vermek gözetimli öğrenmedir; gözetimsiz öğrenme etiketsiz verilerle çalışır.|Supplying labels beforehand is supervised learning; unsupervised learning works on unlabeled data.",
      "Kümeleme veri silmez; tüm noktaları özellik benzerliklerine göre kümelere ayırır.|Clustering does not delete data; it organizes all points into similarity groups."
    ],
    [
      "Veri bilimi ve kümelemede 'aykırı değer (anomali)' ne anlama gelir?|In data science and clustering, what does 'outlier (anomaly)' mean?",
      "Normal kümelerden belirgin uzak kalan sıra dışı nokta.|An unusual point lying far outside normal clusters.",
      "Bir kümenin tam geometrik merkezinde duran ortalama değer.|A typical average point sitting right at the cluster center.",
      "Her veri setinde ilk sırada yer alan kayıt.|The very first record stored in a dataset.",
      "Aykırı değer, normal grupların yapısından çok farklı uzaklık veya davranış gösteren olağan dışı örnektir.|An outlier sits noticeably far from normal groups and often signals a rare event or error.",
      "Kümenin tam merkezindeki nokta ortalama (centroid) konumudur; aykırı değer ise normal gruplardan uzak kalandır.|A point at the cluster center is typical (near the centroid); an outlier sits far outside normal clusters.",
      "Aykırı değerler veri sırasıyla değil, normal gruplardan belirgin uzaklıklarıyla tanımlanır.|Outliers are defined by distance from normal clusters, not by their row position."
    ],
    [
      "K-Means’in '1. Bağla' ve '2. Merkezleri kaydır' adımları neden birkaç tur tekrarlanır?|Why does K-Means repeat '1. Assign points' and '2. Move centroids' over several rounds?",
      "Merkezler kaydıkça bazı noktaların en yakın grubu değişebilir; dengeye dek sürer.|As centers shift, nearest groups can change until positions finally stabilize.",
      "Bilgisayar ilk turda uzaklıkları yanlış hesapladığı için düzeltir.|The computer miscalculates distances during round one.",
      "Her turda yeni rastgele yıldızlar eklendiği için sürer.|Brand-new random stars keep appearing every round.",
      "Bir merkez yeni ortalamaya kayınca sınırda kalan noktalar başka kümeye daha yakın hâle gelebilir; merkezler artık kıpırdamayınca denge oluşur.|Moving a centroid shifts boundaries, so borderline points may switch clusters until centroids settle.",
      "Uzaklık hesabı ilk turda da doğrudur; tekrarın sebebi merkezler taşındıkça en yakın grup eşleşmesinin güncellenmesidir.|Distances are calculated accurately from round 1; repeating lets assignments adapt to updated centers.",
      "Veri noktaları sabit kalır; değişen yalnızca küme merkezlerinin (mıknatısların) konumlarıdır.|The data points stay fixed; only centroid coordinates update until convergence."
    ],
    [
      "Anomali radarında koruma küresinin yarıçapını çok geniş seçersen hangi hata artar?|In the anomaly radar, which error increases if you set the normal radius too wide?",
      "Gerçek aykırılar normal sayılıp kaçırılır.|True outliers slip inside and get missed.",
      "Normal yıldızlar gereksiz yere aykırı diye işaretlenip yanlış alarm verir.|Normal stars get flagged outside the dome, causing false alarms.",
      "Bütün kümeler tek bir merkezde birleşip birbirinin içine geçer.|All separate clusters merge into one single center automatically.",
      "Çok geniş küre normal noktaları kapsarken dışarıdaki aykırı noktaları da içine alıp saklar; bu da aykırıları kaçırmana yol açar.|An overly wide dome swallows real outliers inside the normal zone, causing missed anomalies.",
      "Normal yıldızların dışarıda kalıp yanlış alarm vermesi yarıçap çok geniş değil, çok dar olduğunda görülür.|Flagging normal points by mistake happens when the radius is too tight, not too wide.",
      "Radar yarıçapı küme merkezlerinin yerini değiştirmez; yalnızca hangi uzaklığın 'normal' sayılacağını belirler.|The radar radius does not move clusters; it sets the boundary between normal and anomalous distance."
    ],
    [
      "Aynı veri ve aynı K ile iki K-Means denemesi neden farklı sonuç verebilir?|Why can two K-Means runs with the same data and same K give different clusters?",
      "Başlangıç merkezlerinin konumu sonucu etkiler.|Initial centroid placement changes the final fit.",
      "Veri noktaları her deneyde tamamen bambaşka koordinatlara rastgele taşınır.|All data points jump to completely different coordinates on each run.",
      "K-Means yalnız çift K sayılarında çalışır.|K-Means only runs on even values of K.",
      "K-Means başlangıç konumlarına duyarlıdır; akıllı dağıtım (K-Means++) merkezleri aralıklı başlatarak kötü yerel sıkışmaları azaltır.|K-Means is sensitive to starting centers; smart spreading (K-Means++) avoids getting stuck in poor groupings.",
      "İki denemede de veri noktaları tamamen aynıdır; farkı yaratan merkezlerin başlangıç konumudur.|Both runs use the exact same stars; only the initial magnet positions differ.",
      "K’nin tek veya çift olması sorun değildir; önemli olan başlangıç merkezlerinin veri uzayına dengeli yayılmasıdır.|Odd or even K is not the issue; balanced initial placement across the data is what matters."
    ],
    [
      "Dirsek grafiğinde hata K=2’de 48, K=3’te 24, K=4’te 5, K=5’te 4.5, K=6’da 4.1 çıktı. Bu sonuç nasıl yorumlanır?|On an Elbow chart, error is 48 at K=2, 24 at K=3, 5 at K=4, 4.5 at K=5, and 4.1 at K=6. How should you read this?",
      "K=4’ten sonra kazanç çok küçüldüğü için K=4 güçlü bir dengedir.|Since gains flatten sharply after K=4, K=4 is a strong balance.",
      "En küçük sayı 4.1 olduğu için K’yi hep en büyük seçmeliyiz.|Because 4.1 is lowest, larger K is always best.",
      "Hata K=2’de en büyük olduğundan veride yalnız 2 grup vardır.|Since error peaks at K=2, only 2 groups exist.",
      "Dirsek noktası (K=4), karmaşıklığı gereksiz artırmadan hatanın en keskin düştüğü dengeli noktayı gösterir.|The elbow at K=4 shows where adding more clusters stops giving big gains.",
      "K’yi her nokta kendi kümesi olana kadar büyütmek hatayı 0 yapar ama anlamlı gruplama özelliğini yok eder!|Raising K until every point is its own cluster reaches 0 error but destroys meaningful grouping!",
      "Yüksek hata (48) 2 kümenin veriyi yeterince iyi temsil edemediğini, daha fazla gruba ihtiyaç olduğunu gösterir.|High error (48) shows 2 clusters are too few to fit the data well."
    ],
    [
      "Anlam uzayında 'Kral − Erkek + Kadın' işlemi 'Kraliçe' yakınına ulaştı. Bu ders demosuyla ilgili hangi not doğrudur?|In Meaning Space, 'King − Man + Woman' landed near 'Queen'. Which note about this lab demo is accurate?",
      "3B konumlar ders için hazırlandı; gerçek modeller bunları metinlerden öğrenir.|These 3D spots are classroom demos; real models learn vectors from text.",
      "Kelimeler doğada fiziksel olarak sabit 3B koordinatlarda yüzer.|Words physically float at fixed 3D coordinates in real nature.",
      "Her kelime çıkarma işlemi gerçek dilde her zaman %100 kesin sonuç verir.|Every word-vector subtraction in real language gives a 100% exact answer always.",
      "Bu ders sahnesi vektör yakınlığı mantığını net göstermek için hazırlanmış basitleştirilmiş bir 3B uzaydır; gerçek gömmeler milyonlarca metinden yüzlerce boyutta öğrenilir.|This classroom 3D map illustrates the geometry clearly, whereas real embeddings are learned in hundreds of dimensions from huge corpora.",
      "Kelimelerin doğada fiziksel koordinatı yoktur; sayısal vektörler birlikte geçme örüntülerinden türetilir.|Words have no physical coordinates; embeddings are numerical representations learned from text usage.",
      "Gerçek kelime vektörleri çok faydalı olsa da dildeki belirsizlik ve veri önyargıları nedeniyle her zaman kesin sonuç vermez.|Real word vectors are useful approximations, not infallible rules, and can reflect text biases."
    ],
    [
      "Kendi galaksinde 8 yıldızı birbirinden uzak 2 kümeye koyup K=5 seçersen ne olur?|In My Galaxy, if you place 8 stars in 2 distant clumps and pick K=5, what happens?",
      "Doğal gruplar yapay olarak küçük parçalara bölünür.|Natural clumps get split into tiny fragments.",
      "Algoritma K=5 ayarını reddedip kendi kendini otomatik K=2’ye çevirir.|The algorithm rejects K=5 and forces itself to switch back to K=2.",
      "Fazla merkezler yıldızları sahneden dışarı iter.|Extra centers push stars off the scene.",
      "K-Means verdiğin K sayısına uymaya çalışır; gerçek grup sayısından fazla K verirsen doğal kümeler gereksiz yere bölünür.|K-Means always tries to form K groups; setting K too high splits cohesive clumps unnecessarily.",
      "K-Means K sayısını kendiliğinden değiştirmez; uygun K’yi seçmek veya değerlendirmek insanın görevidir.|K-Means does not change K on its own; selecting and interpreting K is part of the analysis.",
      "Yıldızların konumları sabit kalır; fazla merkezler mevcut kümeleri daha küçük alt gruplara böler.|Stars never get pushed away; extra centroids subdivide existing clumps."
    ],
    [
      "Bir banka, müşterinin normal harcamalarından çok uzak gece yarısı yurt dışı işlemini şüpheli işaretliyor. Bu hangi yöntemdir?|A bank flags a sudden 3 a.m. overseas purchase far outside a user's normal pattern. Which method is this?",
      "Anomali (aykırı değer) tespiti.|Anomaly (outlier) detection.",
      "Görsel difüzyon üretimi.|Visual diffusion synthesis.",
      "Sıcaklık ayarlı metin örnekleme.|Temperature text sampling.",
      "Normal harcama kümelerinden uzaklaşan olağan dışı işlemleri yakalamak anomali tespitinin en yaygın gerçek hayat kullanımıdır.|Catching unusual activity far from normal spending clusters is a classic use of anomaly detection.",
      "Difüzyon gürültüden görsel üretir; olağan dışı işlem yakalamak anomali tespitidir.|Diffusion generates images from noise; spotting unusual behavior is anomaly detection.",
      "Sıcaklık ayarı dil modellerinde sözcük çeşitliliği içindir; şüpheli işlem tespiti anomali analizidir.|Temperature tunes word variety in LLMs; unusual spending alerts rely on anomaly detection."
    ],
    [
      "Bir müzik uygulaması dinleyicileri yaş veya ülke etiketi olmadan yalnızca benzer şarkı zevklerine göre grupluyor. Bu hangi öğrenme türüdür?|A music app groups listeners solely by listening habits with no labels. Which learning type is this?",
      "Gözetimsiz kümeleme.|Unsupervised clustering.",
      "Önceden etiketlenmiş gözetimli sınıflandırma.|Pre-labeled supervised classification.",
      "Ödül ve ceza puanlı pekiştirmeli öğrenme.|Reward-and-penalty reinforcement learning.",
      "Önceden belirlenmiş grup etiketleri olmadan benzer davranış profillerini bir araya getirmek gözetimsiz kümelemedir.|Grouping similar behavior profiles without predefined labels is unsupervised clustering.",
      "Gözetimli sınıflandırma için önceden verilmiş doğru grup etiketleri gerekir; burada etiket yoktur.|Supervised classification needs predefined ground-truth labels, which are absent here.",
      "Pekiştirmeli öğrenmede ajan ortamda hamle yapıp ödül alır; dinleyici profili gruplamak kümelemedir.|RL learns actions from rewards; grouping similar listeners is clustering."
    ],
    [
      "Bir arkadaşın 'Her veri setinde tek ve mutlak bir doğru K vardır' diyor. Bu düşüncedeki eksiklik nedir?|A friend says: 'Every real dataset has one single absolute right K.' What is flawed here?",
      "Amaca göre birden fazla K anlamlı olabilir.|Several K values can fit depending on your goal.",
      "Gerçek veri setlerinde K sayısının her zaman tam olarak 3 olması zorunludur.|In every real dataset, the number of clusters K must always equal exactly 3.",
      "Kümeleme yalnız 10’dan az noktada çalışır.|Clustering only works under 10 points.",
      "Örneğin öğrencilerin kitap ilgilerini 3 geniş tema ya da 7 alt tür olarak gruplamak amaca göre ayrı ayrı yararlı olabilir; tek mutlak K her zaman yoktur.|Grouping books into 3 broad themes or 7 subgenres can both be valid depending on the task—there is not always one absolute K.",
      "K’nin sabit 3 olması gerekmez; küme sayısı hem verinin yapısına hem analiz amacına bağlıdır.|K is not fixed at 3; it depends on both the data structure and how detailed you want the groups.",
      "Kümeleme milyonlarca veri noktasında çalışır; mesele nokta sayısı değil amaca göre yorumlamadır.|Clustering scales to millions of points; the nuance is choosing detail level for your goal."
    ],
    [
      "Bir parktaki 200 ağacı hiç etiketlemeden yaprak ve gövde ölçülerine göre ayıracaksın. Hangi plan en doğrudur?|You want to organize 200 unlabeled park trees by leaf and trunk measures. Which plan works best?",
      "Farklı K değerlerini deneyip hata eğrisini ve grupların anlamını incelemek.|Try multiple K values and inspect both the error curve and group meaning.",
      "Tek bir rastgele K seçip sonuçlara hiç bakmamak.|Pick one random K without checking the groups.",
      "Her ağaca ayrı küme açıp K=200 ile sıfır hata almak.|Use K=200 so each tree sits alone with zero error.",
      "Farklı K değerlerini karşılaştırmak, dirsek eğrisini okumak ve oluşan grupların gerçekte anlamlı olup olmadığını kontrol etmek bilimsel yaklaşımdır.|Comparing several K values, reading the error curve, and checking whether groups make sense is solid practice.",
      "Tek bir rastgele K seçip kontrol etmemek verideki doğal yapıyı kaçırmana neden olabilir.|Guessing one K without checking can easily miss the real structure in the data.",
      "K=200 seçmek gruplama yapmaz; her ağaç tek başına kalır ve hiçbir ortak desen özetlenmez.|Setting K=200 puts every tree alone, producing no useful grouping despite zero inertia."
    ]
  ];

  // =========================================================================
  // INDEX 7 — SES DALGASI & MÜZİK AI (Hafta 5 · Ses İşleme, Spektrogram, Markov)
  // =========================================================================
  window.__KODERA_QB__[7] = [
    [
      "3B spektrogramdaki yatay frekans sütunları sesin hangi özelliğini gösterir?|On a 3D spectrogram, what sound property do horizontal frequency columns show?",
      "Sesin kalın (pes) ya da ince (tiz) olmasını.|Whether pitch is low bass or high treble.",
      "Şarkıyı söyleyen kişinin tam yaşını ve boy uzunluğunu.|The exact age and height of the person who is speaking.",
      "Ses dosyasının bilgisayara hangi gün kaydedildiğini.|The exact calendar date the clip was saved on disk.",
      "Düşük frekanslar (sol sütunlar) kalın bas sesleri, yüksek frekanslar (sağ sütunlar) ince tiz sesleri gösterir.|Low frequencies (left columns) show deep bass pitches, while high frequencies (right) show bright treble pitches.",
      "Spektrogram kişisel kimlik bilgisi değil, ses dalgasındaki frekansların enerji dağılımını gösterir.|A spectrogram plots acoustic frequency energy, not personal identity details.",
      "Kayıt tarihi dosya bilgisidir; spektrogram sütunları sesin frekans (pes-tiz) bileşenlerini temsil eder.|Recording date is metadata; spectrogram columns show pitch frequencies across time."
    ],
    [
      "Bant-geçişli (band-pass) gürültü filtresi ses üzerinde ne yapar?|What does a band-pass noise filter do to an audio signal?",
      "Orta hedef bandı koruyup çok pes ve çok tiz gürültüyü keser.|It keeps the target mid band and trims low and high noise.",
      "Sesin bütün frekans sütunlarını sıfırlayıp kaydı tamamen sessiz hâle getirir.|It blocks every frequency column and turns the entire recording totally silent.",
      "Gürültü dâhil tüm bantların sesini iki kat yükseltir.|It doubles volume across both noise and melody.",
      "Rüzgâr uğultusu (çok düşük frekans) ve cızırtı (çok yüksek frekans) kesildiğinde ortadaki konuşma veya melodi netleşir.|Trimming low-band rumble and high-band hiss leaves the middle voice or melody much clearer.",
      "Tüm bantları kapatmak hedef sesi de yok eder; bant-geçişli filtre yalnızca seçili aralığı geçirir.|Blocking everything destroys the melody too; a band-pass filter lets the useful band pass through.",
      "Her bandı yükseltmek gürültüyü de güçlendirir; temizlik için istenmeyen frekans bantlarını zayıflatmak gerekir.|Boosting all bands amplifies noise too; cleaning requires attenuating unwanted frequency bands."
    ],
    [
      "Ses komutu sınıflandırıcısında neden eğitimdeki birebir aynı kayıtla test yapmak yanıltıcıdır?|In a voice-command classifier, why is testing on the exact training clip misleading?",
      "Farklı söyleyiş ve gürültüde modelin gerçek başarısını gizler.|It hides how the model handles new voice variations and noise.",
      "Aynı kaydı tekrar çalmak ses kartına zarar verir.|Replaying the same clip harms the sound card.",
      "Eğitim kaydı testte her zaman %0 doğruluk verir.|A training clip always gets 0% test accuracy.",
      "Gerçek dünyada insanlar aynı komutu farklı ton, hız ve gürültüde söyler; bu yüzden model eğitimde görmediği yeni test örnekleriyle ölçülmelidir.|Real speakers vary pitch, speed, and noise, so a classifier must be judged on unseen test utterances.",
      "Aynı kaydı çalmak donanıma zarar vermez; bilimsel sorun, bunun ezberi ölçüp genellemeyi gizlemesidir.|Replaying a clip never harms hardware; the scientific flaw is measuring memory instead of generalization.",
      "Aynı eğitim kaydı aksine yapay olarak çok yüksek puan verir ve modelin zayıf yönlerini saklar.|Testing on training clips actually inflates the score artificially and hides real errors."
    ],
    [
      "Markov Zinciri ile çalışan bir AI besteci sıradaki notayı neye göre seçer?|How does a Markov Chain AI music composer pick the next note?",
      "Örnek melodideki nota geçiş sıklıklarına göre.|From note transition frequencies in your sample.",
      "Bilgisayarın o gün hangi müzik türünden daha çok keyif aldığına göre.|Based on whichever musical mood the computer personally prefers today.",
      "Örnek melodiyi yok sayıp Do’dan başlayarak sırayla her tuşa basarak.|By ignoring your input and stepping straight up every key from C.",
      "Markov modeli verilen örnekteki nota geçiş olasılıklarını (örneğin Do → Mi %60) öğrenip yeni diziler üretir.|A Markov model learns note-to-note transition probabilities from your sample and samples new melodies from them.",
      "Bilgisayarın kişisel zevki veya duygusu yoktur; kararlar tamamen geçiş olasılığı tablosundan çıkar.|Computers have no mood or taste; choices come strictly from the learned transition table.",
      "Sırayla tuşlara basmak sabit bir dizidir; Markov bestecisi girdi melodisindeki olasılıklara göre dallanır.|Stepping in fixed order ignores your input; a Markov composer branches using learned probabilities."
    ],
    [
      "Arka plan gürültüsü arttığında ses komutu doğruluğu neden düşer?|Why does voice-command accuracy drop when background noise rises?",
      "Gürültü başka frekansları doldurup komut desenini bozar.|Noise fills extra bands and blurs the command pattern.",
      "Gürültü varken yapay zekâ eğitimde öğrendiği bütün komut şablonlarını kalıcı siler.|Noise permanently erases every command template the model learned during training.",
      "Gürültü insan sesini hızlandırıp sözcükleri kısaltır.|Noise speeds up speech until words shrink.",
      "Temiz komutun kendine özgü frekans tepeleri gürültü enerjisiyle karışınca sınıflandırıcı komutları birbirine benzetip yanılabilir.|Extra noise energy fills other frequency columns, blurring each command's acoustic fingerprint.",
      "Öğrenilen şablonlar silinmez; ancak gürültülü gelen test spektrumu bu şablonlarla zor eşleşir.|Learned prototypes stay stored; the problem is that noisy inputs no longer match them cleanly.",
      "Gürültü konuşma hızını değiştirmez; ses spektrumuna istenmeyen frekans enerjisi ekler.|Noise does not speed up speech; it adds unwanted energy across frequency bands."
    ],
    [
      "Model 6 yeni kaydın 4’ünü doğru bildi (%67 doğruluk) ama yanlış tahminde %88 güven gösterdi. Hangi yorum doğrudur?|A model got 4 of 6 unseen clips right (67% accuracy) yet showed 88% confidence on a wrong clip. Which reading is right?",
      "Güven tek tahmine aittir; genel başarıyı %67 test doğruluğu gösterir.|Confidence is per-clip; real performance is the 67% test accuracy.",
      "Bir tahminde %88 çıktığından gerçek başarı %88’dir.|Because one clip hit 88%, true accuracy is 88%.",
      "Tek bir hata önceki dört doğru tahmini geçersiz kılar.|One confident mistake cancels the four correct answers.",
      "Güven puanı ile test doğruluğu ayrı ölçütlerdir: yüksek güven bir hatayı doğru yapmaz, genel değerlendirme unseen test doğruluğuyla yapılır.|Confidence and test accuracy measure different things; high confidence on a mistake does not raise true test accuracy.",
      "Tek bir örnekteki güven puanı genel doğruluk yerine geçmez; yanlış tahminde bile yüksek çıkabilir.|Single-clip confidence is not overall accuracy and can be high even on wrong guesses.",
      "4 doğru tahmin hâlâ geçerlidir; ancak yüksek güvenli hatanın neden oluştuğu (örneğin gürültü) incelenmelidir.|The 4 right answers still stand, while the overconfident mistake points to a pattern or noise issue to fix."
    ],
    [
      "Gürültü filtresinde alt kesim perdesini çok yukarı (bant 6) çekersen ne olur?|In the noise filter, what happens if you drag the low-cut curtain too high (band 6)?",
      "Gürültüyle birlikte melodinin bir kısmı da kesilir.|Part of the true melody gets cut away too.",
      "Gürültü sıfırlanırken gerçek melodinin bütün frekans bantları %100 korunur.|All noise drops to zero while 100% of the melody bands stay intact.",
      "Kesilen alt bantlar melodinin sesini daha kalın ve yüksek hâle getirir.|Cutting low bands makes the melody sound deeper and much louder.",
      "Filtre aralığını gereğinden dar yapmak gürültüyü kesse de hedef sinyal bantlarını (3–5) yok ederek ses kalitesini bozar.|Setting the filter too narrow removes useful signal bands (3–5), hurting clarity even if noise drops.",
      "Melodi bant 3–8 arasındadır; alt sınırı 6’ya çekmek melodinin yarısını keser.|Because the melody spans bands 3–8, cutting up to band 6 wipes out half the signal.",
      "Alt frekansları kesmek sesi kalınlaştırmaz, aksine bas bileşenleri silip sesi inceltir ve zayıflatır.|Removing low bands cuts bass energy rather than making the sound deeper."
    ],
    [
      "Aynı sınıflandırıcı temiz kayıtlarda yüksek, gürültülü kayıtlarda düşük doğruluk aldı. Bu farkı azaltmak için ne yapılabilir?|The same classifier scored high on clean clips and low on noisy ones. What helps close that gap?",
      "Ön gürültü filtresi uygulamak ve gürültülü örneklerle eğitmek.|Filter noise beforehand and add noisy training clips.",
      "Test kayıtlarının tamamının sesini sıfıra indirip sessizce yeniden test etmek.|Mute every test clip down to zero volume and rerun the evaluation.",
      "Yalnız tek komutu bırakıp diğer komutları silmek.|Keep one command and delete the other two.",
      "Ön filtreleme istenmeyen bantları temizler, gürültülü eğitim örnekleri ise modelin gerçek ortamlara dayanıklılığını artırır.|Filtering cleans unwanted bands and training with realistic noise makes the model far more robust.",
      "Sesi sıfıra indirmek komut sinyalini de yok eder; çözüm gürültüyü ayırmak ve dayanıklı eğitmektir.|Muting clips removes the command itself; filtering and diverse training solve noise sensitivity.",
      "Komutları silmek uygulamayı işlevsiz bırakır; hedef tüm komutları gürültüde de doğru ayırt etmektir.|Deleting commands breaks the app; the goal is distinguishing all commands reliably under noise."
    ],
    [
      "Tanıdık birinin sesini taklit eden arayan acil para veya şifre istiyor. En güvenli tepki hangisidir?|A caller sounding like a relative urgently asks for money or a password. What is the safest response?",
      "Kapatıp o kişiyi bilinen başka bir iletişim kanalından geri aramak.|Hang up and call them back on a separate trusted channel.",
      "Ses çok tanıdık olduğu için kodu hemen söylemek.|Share the code right away since the voice matches.",
      "Konuşma hızına bakarak gerçekliğinden kesin emin olmak.|Decide with 100% certainty from speaking pace.",
      "Modern ses klonları kulakla ayırt edilemeyebilir; acil para/şifre isteklerinde telefonu kapatıp başka bir yoldan teyit etmek altın kuraldır.|Modern voice clones can fool human ears; hanging up and verifying through a trusted channel is the safest defense.",
      "Ses benzerliği artık tek başına kimlik kanıtı değildir; acil şifre veya para istekleri mutlaka ayrı doğrulanmalıdır.|Familiar-sounding audio is no longer proof of identity; urgent requests must always be verified independently.",
      "Konuşma hızı tek başına kesin kanıt vermez; güvenli doğrulama ikinci bir güvenilir iletişim kanalından yapılır.|Speaking pace alone is unreliable; independent callback verification is far safer."
    ],
    [
      "Bu laboratuvarda öğrencilerin kişisel ses kayıtlarını toplamadan ses AI pratiği yaptırılması neden iyi bir tercihtir?|Why is it a strong design choice to teach audio AI here without recording students' personal voices?",
      "Öğrenci ses gizliliğini korurken kavramı öğretir.|It protects voice privacy while teaching the concepts.",
      "Çünkü insan sesi bilgisayarlarda hiçbir yöntemle frekanslara ayrılamaz.|Because human voices cannot ever be broken into frequencies by computers.",
      "Çünkü mikrofon olmadan tarayıcıda hiçbir ses dalgası ve spektrogram üretilemez.|Because browsers cannot generate any sound waves or spectrograms without mics.",
      "Ses biyometrik kişisel veridir; sentetik seslerle çalışmak çocukların ses verisini toplamadan ses işleme mantığını güvenle öğretir.|Voice is sensitive biometric data; synthesized tones let students learn audio AI safely without collecting personal recordings.",
      "İnsan sesi de frekanslara dönüşebilir; mikrofon kullanmama nedeni teknik imkânsızlık değil çocuk gizliliğidir.|Human speech can be converted to frequencies; skipping mic collection is a privacy safeguard.",
      "Tarayıcıda sentezlenen ses dalgaları da gerçek frekans spektrumları oluşturur ve mikrofon gerektirmez.|Synthesized waves produce real frequency spectra without needing any microphone."
    ],
    [
      "Bir öğrenci 'Markov bestecim mutlu hissettiği için neşeli şarkı yazdı' diyor. Bu yorumdaki yanılgı nedir?|A student says: 'My Markov composer felt happy, so it wrote a cheerful song.' What is the misconception?",
      "Model hissetmez; girdi nota olasılıklarını izler.|It feels nothing; it follows input note probabilities.",
      "Markov modelleri yazılım gereği yalnız hüzünlü şarkılar üretecek şekilde kilitlidir.|Markov models are permanently locked to compose only sad, slow melodies.",
      "Bilgisayarlar nota frekanslarını sıraya dizemez.|Computers cannot sequence musical pitches at all.",
      "Neşeli tını, kullanıcının girdiği nota dizisinin ve seçtiği gamın istatistiksel sonucudur; yapay zekânın duygusu yoktur.|The cheerful feel comes from the input notes and scale probabilities—AI has no emotions.",
      "Markov modelleri belirli bir duyguya kilitli değildir; verdiğin örnek melodinin geçiş kalıplarını yansıtır.|Markov models have no fixed mood; they mirror transition patterns from whatever melody you supply.",
      "Bilgisayarlar olasılık tablolarıyla nota dizileri üretebilir; ancak bunu hislerle değil matematikle yaparlar.|Computers easily sequence notes mathematically, just without human feelings."
    ],
    [
      "Ormanda nadir bir kuş ötüşünü rüzgâr ve dere gürültüsü içinden ayırmak istiyorsun. Hangi iki adım birlikte en etkilidir?|You want to detect a rare bird call amid forest wind and stream noise. Which two steps work best?",
      "Kuşun frekans aralığını koruyan filtre kurup yeni gürültülü kayıtlarla test etmek.|Band-pass filter around the bird's pitch and test on unseen noisy clips.",
      "Filtreyi kapatıp yalnız sessiz stüdyoda test etmek.|Turn filtering off and test only in quiet rooms.",
      "Yüksek frekansları kesip yalnız bas uğultusunu dinlemek.|Cut high bands and listen only to low rumble.",
      "Kuşun frekans bandına odaklanan filtre rüzgâr uğultusunu azaltır; gerçek gürültülü test kayıtları da saha başarısını doğru ölçer.|Focusing the filter on the bird's frequency band cuts wind rumble, and unseen noisy tests measure real field accuracy.",
      "Sessiz laboratuvar testi ormandaki rüzgâr ve su gürültüsünde yaşanacak hataları gizler.|Quiet studio testing hides real forest noise failures.",
      "Kuş cıvıltıları yüksek frekanstadır; yüksek frekansları kesmek aranan kuş sesini siler!|Bird calls live in high frequencies; cutting high bands erases the bird you want to detect!"
    ]
  ];

  // =========================================================================
  // INDEX 8 — HAYALDEN GÖRSELE (Hafta 8 · Difüzyon, Latent Uzay, CFG & Seed)
  // =========================================================================
  window.__KODERA_QB__[8] = [
    [
      "Difüzyon tabanlı görsel üretici modeller bir görüntüyü nasıl oluşturur?|How do diffusion-based image generators create an image?",
      "Rastgele gürültüden başlayıp küçük adımlarla arıtarak.|By starting from random noise and denoising step by step.",
      "İnternetteki gizli bir arşiv klasöründen hazır fotoğrafı kopyalayıp yapıştırarak.|By copying a hidden pre-saved photo straight out of a secret folder.",
      "Önce yalnızca sol üst köşeyi tek geçişte boyayıp sağ alta ilerleyerek.|By finishing one corner completely in a single sweep from left to right.",
      "Difüzyon modeli eğitimde gürültü eklemeyi ve geri çıkarmayı öğrenir; üretimde rastgele gürültüden adım adım tutarlı bir görüntü sentezler.|Diffusion models learn how to reverse noise; during generation they iteratively refine noise into a coherent image.",
      "Gerçek difüzyon modelleri hazır fotoğrafı arşivden çekmez; öğrendikleri görsel örüntülerden her seferinde yeni pikseller sentezler.|Real diffusion models do not fetch stored photos; they synthesize new images from learned visual patterns.",
      "Difüzyon köşeden köşeye tek geçişte boyamaz; görüntünün tamamını adım adım netleştirir.|Diffusion refines the entire image globally step by step rather than painting corner to corner."
    ],
    [
      "Üretken modellerde 'tohum (seed)' sayısı ne işe yarar?|What does the 'seed' number control in a generative model?",
      "Başlangıç gürültüsünü belirler; aynı ayarlarda aynı sonucu tekrarlar.|It fixes starting noise so matching settings repeat the output.",
      "Üretilen görüntünün ekrandaki piksel genişliğini santimetre birimine çevirir.|It converts the image's screen pixel width into physical centimeters.",
      "Prompt metnini İngilizceye çevirir.|It translates prompts into English.",
      "Seed rastgele sayı üretecinin başlangıç anahtarıdır; aynı prompt, aynı CFG ve aynı seed kullanıldığında sonuç tekrar üretilebilir.|A seed initializes the random noise generator; matching prompt, settings, and seed reproduces the output.",
      "Seed görüntü boyut birimi değil, başlangıç gürültüsünün tekrar üretilebilir anahtarıdır.|A seed is not a sizing unit; it is the reproducible key for initial random noise.",
      "Seed dil çevirisi yapmaz; üretim başlangıcındaki rastgele gürültü düzenini sabitler.|A seed does not translate text; it fixes the starting noise layout."
    ],
    [
      "CFG (Prompta Bağlılık) değerini aşırı yükseltmek (18–20) neden görseli bozar?|Why does setting CFG (Guidance Scale) extremely high (18–20) degrade the visual?",
      "Komutu aşırı zorladığı için renkler yanar ve biçim bozulur.|Over-forcing the prompt burns colours and creates sharp distortions.",
      "Model promptu unutup boş beyaz bir tuval verir.|The model forgets the prompt and draws blank white.",
      "Gürültü adımları sıfırlanır ve işlem hiç başlamaz.|All steps drop to zero so nothing generates.",
      "Çok yüksek CFG modeli aşırı keskinleştirmeye iter; dengeli orta değerler (6–10) hem komuta uyum hem görsel doğallık sağlar.|Excessive CFG over-sharpens and distorts outputs; moderate values (6–10) balance adherence and naturalness.",
      "Promptu unutup dağılma çok yüksek değil, çok düşük CFG (örneğin 1–2) ayarlarında görülür.|Ignoring the prompt happens at very low CFG (like 1–2), not at high CFG.",
      "Yüksek CFG adımları iptal etmez; her adımda prompt itişini aşırı büyüterek görüntüyü sertleştirir.|High CFG still runs every step, but pushes prompt guidance so hard that shapes distort."
    ],
    [
      "Latent uzayda iki kavram arasında %50 karışım yapmak neyi gösterir?|What does a 50% blend between two concepts in latent space show?",
      "İki sayısal temsil arasında kesintisiz ara biçimler üretilebildiğini.|Smooth intermediate forms between two numerical concept coordinates.",
      "İki hazır fotoğrafın makasla ortadan kesilip yan yana yapıştırıldığını.|Two saved photos physically cut in half and glued side by side.",
      "Yapay zekânın aynı anda iki farklı kelime görünce kilitlenip durduğunu.|The AI crashing whenever a prompt mentions two different ideas at once.",
      "Latent uzayda benzer kavramlar sayısal koordinatlara yerleşir; iki nokta arasında yürümek yeni melez biçimler üretir.|Latent space represents concepts numerically, so moving between two points creates smooth hybrid forms.",
      "Latent karışım basit bir kolaj kes-yapıştır işlemi değildir; özelliklerin harmanlandığı yeni ara bir temsildir.|Latent interpolation is not simple cut-and-paste; it blends underlying geometric features.",
      "Model kilitlenmez; tam tersine iki kavramın özelliklerini tek bir tutarlı ara biçimde birleştirir.|The model does not crash; it combines attributes of both concepts smoothly."
    ],
    [
      "Difüzyon adım sayısı çok az (örneğin 4) tutulursa sonuç neden pürüzlü kalır?|Why does an output stay rough when only very few diffusion steps (like 4) run?",
      "Gürültü yeterince kademeli temizlenemediği için.|Too few passes leave leftover noise behind.",
      "Dört adımda modelin renk paletini kullanması yazılım tarafından yasaklanmıştır.|At four steps the model is blocked from applying any colour palette.",
      "Adım sayısı yalnızca tohum sayısını küçültür.|Step count only shrinks the seed number.",
      "Her adım gürültünün küçük bir bölümünü temizler; çok az adım bırakıldığında gürültü tam çözülemez ve şekil pürüzlü kalır.|Each step removes a portion of noise; stopping too early leaves noise behind and blurs details.",
      "Renkler ilk adımlarda da vardır; pürüzlülüğün nedeni gürültünün yeterince kademeli temizlenmemesidir.|Colours exist early on; roughness happens because noise was not refined across enough steps.",
      "Adım sayısı seed değerini değiştirmez; gürültü temizleme işleminin kaç aşamada yapılacağını belirler.|Step count does not alter the seed; it controls how many denoising iterations run."
    ],
    [
      "CFG deneyinde CFG=2’de uyum düşük, CFG=8’de kalite en yüksek, CFG=19’da doğallık düşük çıktı. Bu neyi özetler?|In the CFG lab, CFG=2 had low adherence, CFG=8 peaked in quality, and CFG=19 lost naturalness. What does this show?",
      "Uyum ile doğallık arasında dengeli orta bir aralık vardır.|Quality peaks in a balanced middle zone between adherence and naturalness.",
      "CFG büyüdükçe kalite hep yükselir.|Higher CFG always improves quality.",
      "Fark tamamen rastgele oluşmuştur.|The change was purely random.",
      "Ne çok düşük (dağınık) ne de çok yüksek (yanık/bozuk) ayar idealdir; kalite iki ölçütün dengesinde zirveye ulaşır.|Neither too low (drifting) nor too high (distorted) works best; quality peaks where adherence and naturalness balance.",
      "Deneyde CFG=19’da kalite keskin biçimde düştü; yani daha yüksek CFG her zaman daha iyi değildir.|CFG=19 dropped sharply in the experiment, proving higher CFG is not always better.",
      "Aynı seed ile tekrar edildiğinde aynı eğri çıkar; fark rastgele değil CFG dengesinden kaynaklanır.|With a fixed seed the same curve repeats; the change comes directly from CFG guidance."
    ],
    [
      "Seed #42 ile 3B kedi ürettin, başka tohumlar denedin, sonra aynı ayarlarla tekrar Seed #42’ye döndün. Ne olur?|You generate a 3D cat with Seed #42, try other seeds, then return to Seed #42 with matching settings. What happens?",
      "Aynı 3B yerleşim birebir yeniden oluşur.|The exact same 3D layout repeats.",
      "Her seferinde tamamen bambaşka ve rastgele bir hayvan türü ortaya çıkar.|A completely different random animal species appears on every single run.",
      "Seed #42 bir kez kullanıldığı için ikinci denemede geçersiz sayılır.|Seed #42 expires after one try and becomes permanently unusable.",
      "Sabit tohum (deterministik PRNG) deneylerin tekrar üretilebilir olmasını sağlar; aynı ayarlarla aynı sonuca geri dönebilirsin.|Deterministic seeding guarantees repeatability, so returning to the same seed and settings reproduces the exact result.",
      "Aynı seed ve aynı prompt ile sonuç rastgele değişmez; farklı varyasyonlar için farklı seed seçilir.|With identical seed and prompt, the result repeats; changing the seed creates new variations.",
      "Tohum sayıları tükenmez; bilimsel deneylerde sonuçları paylaşmak ve tekrarlamak için defalarca kullanılabilir.|Seeds never expire; scientists reuse them specifically to reproduce and compare runs."
    ],
    [
      "Bu laboratuvardaki 3B küre bulutu ile gerçek piksel difüzyon modelleri arasındaki temel fark nedir?|What is a key difference between this lab's 3D orb cloud and real pixel diffusion models?",
      "Burası öğretici bir simülasyondur; gerçek modeller yeni pikseller sentezler.|This is a teaching simulation; real models synthesize novel pixels.",
      "Gerçek difüzyon modelleri de içinde 5 hazır 3B heykel saklayıp birini açar.|Real diffusion models also store 5 hidden shapes inside and simply reveal one.",
      "Burada gürültü konumu değil yalnız rengi değiştirir.|Here noise changes colour only, never positions.",
      "60 kürelik 3B sahne adım adım gürültü arıtmayı görselleştiren bir öğretim modelidir; gerçek difüzyon modelleri hazır şekil saklamaz, öğrendiği örüntülerden yeni görseller sentezler.|Our 60-orb cloud is an educational visualization of denoising; real diffusion models synthesize novel images rather than revealing stored shapes.",
      "Gerçek modellerin içinde gizli hazır resimler yoktur; bu yaygın kavram yanılgısından kaçınmak gerekir.|Real diffusion models do not hide pre-saved pictures inside—avoiding that myth is a key takeaway.",
      "Simülasyonda t arttıkça kürelerin 3B konumları gerçek difüzyon formülüyle gürültüye dağılır.|As t increases in the simulation, orb positions genuinely scatter via the noise schedule."
    ],
    [
      "Bir okul afişinde aynı kompozisyonu koruyup yalnızca tek bir ayarı denemek istiyorsun. Hangi strateji en uygundur?|For a school poster, you want to keep the same layout while testing one setting change. What works best?",
      "Seed’i sabitleyip yalnızca hedef ayarı değiştirmek.|Lock the seed and change only that one setting.",
      "Her denemede seed, prompt ve CFG’yi hep birlikte değiştirmek.|Randomize seed, prompt, and CFG together.",
      "Adım sayısını 1’e indirip CFG’yi 20’ye çekmek.|Lower steps to 1 and push CFG to 20.",
      "Seed sabit tutulduğunda başlangıç gürültüsü aynı kalır, böylece tek bir ayarın görseldeki etkisini net görebilirsin.|Fixing the seed holds initial noise steady so you can clearly observe the effect of one tweak.",
      "Her şeyi aynı anda rastgele değiştirirsen istediğin kompozisyonu kaybedersin ve farkın nedenini anlayamazsın.|Changing everything at once loses your layout and hides which setting caused the shift.",
      "1 adım ve CFG 20 net bir afiş üretmez; gürültülü ve aşırı bozulmuş bir görüntü verir.|1 step with CFG 20 leaves heavy noise and extreme distortion instead of a clean poster."
    ],
    [
      "Yapay zekâ yardımıyla ürettiğin bir görseli okul sergisine koyacaksın. En etik ve şeffaf davranış hangisidir?|You plan to display an AI-assisted illustration at a school fair. What is the ethical choice?",
      "AI yardımını ve kendi katkını açıkça belirtmek.|Clearly state AI assistance and your own role.",
      "Yapay zekâ kullandığını gizleyip tamamen elle çizdiğini söylemek.|Hide all AI assistance and claim the piece was fully hand-drawn.",
      "Başka bir sanatçının imzasını taklit edip kendi eserin gibi sunmak.|Copy another artist's signature and present the work as your own.",
      "Üretken yapay zekâ kullanımında şeffaflık ve telif/emek saygısı sorumlu dijital vatandaşlığın temelidir.|Transparency about AI assistance and respect for artists' work are core principles of ethical creation.",
      "Yapay zekâ üretimini el çizimi gibi sunmak izleyicileri yanıltır ve akademik dürüstlüğe aykırıdır.|Passing AI output off as hand-drawn misleads viewers and breaks academic honesty.",
      "Başkasının imzasını veya tarzını izinsiz taklit edip sahiplenmek telif ve etik ihlalidir.|Imitating or claiming another artist's work as yours violates ethics and copyright."
    ],
    [
      "Bir arkadaşın 'Difüzyon modeli bulutun arkasında saklı duran gerçek fotoğrafı silgiyle açıyor' diyor. Hata nedir?|A friend says: 'A diffusion model just erases fog off a real photo hidden inside it.' What is wrong?",
      "Saklı fotoğraf yoktur; model örüntülerden yeni görüntü kurar.|No hidden photo exists; it synthesizes new images from patterns.",
      "Difüzyon modelleri gürültüyü hiç azaltmaz, her adımda biraz daha gürültü ekler.|Diffusion models never reduce noise at all; they only add more noise every step.",
      "Difüzyon modelleri yalnız metin yazar, görsel üretemez.|Diffusion models only write text, never visuals.",
      "Gürültüden şekil çıkarırken arka planda gizli bir fotoğraf bulunmaz; model eğitimde öğrendiği istatistiksel görsel yapıları kullanarak yeni bir görüntü kurar.|There is no secret stored photo behind the noise; the model constructs new visual structure from learned patterns.",
      "İleri süreçte gürültü eklenir ama üretim (ters) sürecinde model gürültüyü adım adım azaltır.|Forward training adds noise, while generation reverses it step by step.",
      "Difüzyon modelleri özellikle görsel, video ve ses üretiminde yaygın kullanılan üretken modellerdir.|Diffusion models are widely used specifically for generating images, video, and audio."
    ],
    [
      "Dergi kapağı için 'uzay serası' görseli üretiyorsun; ilk deneme bulanık ve konudan uzak çıktı. İlk hangi iki ayarı kontrol edersin?|Your first 'space greenhouse' cover came out blurry and off-topic. Which two settings should you check first?",
      "Adım sayısının yeterliliğini ve CFG’nin dengeli aralıkta olmasını.|Enough denoising steps and a balanced middle CFG value.",
      "Web sayfasının açık mı koyu temada mı olduğunu.|Whether the page uses dark mode or light mode.",
      "Promptu tek harfe indirip adımları yarıya düşürmeyi.|Shortening the prompt to one letter and halving steps.",
      "Çok düşük adım sayısı bulanıklığa, çok düşük CFG ise konudan uzaklaşmaya yol açar; bu iki ayarı dengelemek doğrudan çözüm sunar.|Too few steps cause blur and very low CFG causes off-topic drift, so tuning both fixes the issue directly.",
      "Arayüz teması modelin matematiksel difüzyon çıktısını değiştirmez.|UI theme colour never affects the diffusion model's output.",
      "Promptu kısaltmak ve adımları azaltmak görüntüyü daha da belirsiz ve bulanık yapar.|Removing prompt detail and cutting steps makes the image even blurrier and less accurate."
    ]
  ];

  // =========================================================================
  // INDEX 9 — GERÇEK Mİ, YAPAY MI? (Hafta 10 · Deepfake, Fizik, C2PA & Doğrulama)
  // =========================================================================
  window.__KODERA_QB__[9] = [
    [
      "Yapay zekâ ile bir kişinin yüzünü, sesini veya hareketini gerçeğe çok benzer taklit eden sentetik medyaya ne denir?|What do we call AI-generated media closely imitating a real person's face, voice, or actions?",
      "Deepfake.|Deepfake.",
      "Dirsek grafiği.|Elbow chart.",
      "Bant-geçiş filtresi.|Band-pass filter.",
      "Deepfake, derin öğrenme modelleriyle üretilen veya değiştirilen ikna edici sahte görüntü, video ve ses içerikleridir.|Deepfakes use deep learning to fabricate or alter convincing images, videos, or voices.",
      "Dirsek grafiği kümeleme sayısını (K) yorumlamak içindir; sahte yüz/ses üretimi deepfake olarak adlandırılır.|An elbow chart helps pick cluster count K; synthetic impersonation media is called deepfake.",
      "Bant-geçiş filtresi ses temizleme aracıdır; sahte sentetik medya deepfake olarak bilinir.|A band-pass filter cleans audio bands; synthetic face/voice fakes are deepfakes."
    ],
    [
      "C2PA içerik kaydı (Content Credentials) bir fotoğraf hakkında neyi doğrulamaya yardımcı olur?|What does a C2PA Content Credential record help verify about an image?",
      "Üretim aracı ve düzenleme geçmişinin imzalı kaydını.|A signed record of its capture tool and edit history.",
      "Fotoğrafı çeken kişinin o an mutlu olup olmadığını.|Whether the photographer felt happy while taking it.",
      "Görselin kaç milyon kez izleneceğini.|How many million views it will get.",
      "C2PA, bir dosyanın kökenini ve yapay zekâ aracıyla üretilip üretilmediğini şifreli imza ile takip eden şeffaflık standardıdır.|C2PA attaches cryptographically signed provenance metadata showing capture device or AI editing history.",
      "C2PA duygusal durum değil, dosyanın teknik üretim ve düzenleme geçmişini kaydeder.|C2PA logs technical origin and editing history, not personal emotions.",
      "C2PA izlenme tahmini yapmaz; dosyanın kaynağını ve değiştirilip değiştirilmediğini belgelemeye çalışır.|C2PA does not forecast views; it documents provenance and tamper evidence."
    ],
    [
      "Bir fotoğrafta C2PA kaydının veya meta verinin bulunmaması tek başına ne anlama gelir?|What does missing C2PA metadata on a photo mean by itself?",
      "Tek başına sahtelik kanıtı değildir; birçok platform meta veriyi otomatik siler.|It does not prove fakery alone; many social apps strip metadata automatically.",
      "Görselin kesinlikle yapay zekâ üretimi sahte bir deepfake olduğunu kanıtlar.|It proves with certainty that the image is an AI deepfake.",
      "Fotoğrafın hiç düzenlenmemiş gerçek çekim olduğunu garantiler.|It guarantees the photo is genuine and unedited.",
      "Meta verinin yokluğu tek başına 'sahte' demek değildir; eski kameralar ve mesajlaşma uygulamaları bu bilgiyi sıkça siler. Başka kanıtlarla birlikte değerlendirilmelidir.|Missing metadata is not proof of fakery—older cameras and social apps routinely strip it, so other evidence is needed.",
      "Sosyal medyaya yüklenen gerçek fotoğrafların çoğundan da meta veri silinir; bu yüzden yokluğu tek başına sahtelik kanıtı olamaz.|Most genuine photos uploaded to social apps lose metadata too, so absence alone never proves a fake.",
      "Meta verinin olmaması gerçeklik garantisi de vermez; kaynak ve bağlam doğrulaması gerekir.|Missing metadata does not guarantee authenticity either; source and context checks are needed."
    ],
    [
      "Bulutlu ve dağınık ışıklı bir günde çekilen park fotoğrafında net gölge görünmüyor. Doğru dedektif kararı hangisidir?|In an overcast park photo with diffuse light, no sharp shadows appear. What is the right verdict?",
      "Kanıt yetersiz; yalnızca gölge yokluğu kesin karar verdirmez.|Insufficient evidence; missing shadows alone are inconclusive.",
      "Keskin gölge görünmediği için fotoğraf kesinlikle yapay zekâ üretimi sahtedir.|Because sharp shadows are absent, the photo must definitely be AI-generated.",
      "Yapay zekâ bulutlu hava çizemediği için fotoğraf kesinlikle gerçektir.|Because AI cannot generate cloudy light, the photo is surely authentic.",
      "Kapalı havada dağınık ışık doğal olarak belirgin gölge oluşturmaz; bilimsel dedektiflik, yetersiz kanıt varken kesin hüküm vermemeyi gerektirir.|Overcast light naturally softens or hides shadows; careful verification means saying 'insufficient evidence' rather than guessing.",
      "Bulutlu havalarda gerçek fotoğraflarda da keskin gölge olmaz; bu tek başına sahtecilik kanıtı değildir.|Real photos on overcast days also lack hard shadows, so missing shadows never prove a fake.",
      "Yapay zekâ bulutlu sahneler de üretebilir; gölge yokluğu fotoğrafın gerçek olduğunu da kanıtlamaz.|AI can easily generate cloudy scenes too, so soft light does not prove authenticity either."
    ],
    [
      "Tamamen gerçek bir kamera fotoğrafı nasıl yine de yanlış bilgi (dezenformasyon) yayabilir?|How can a completely genuine camera photo still spread misinformation?",
      "Eski veya başka yerdeki fotoğraf bugünkü haber gibi sunulabilir.|An old or distant photo can be shared out of context as today.",
      "Gerçek kamera fotoğrafları internete yüklendiği anda otomatik yapay zekâya dönüşür.|Genuine camera photos automatically turn into AI art as soon as uploaded online.",
      "Gerçek fotoğraflar hiç yanıltıcı olamaz, yalnız deepfake’ler yanıltır.|Genuine photos never mislead; only deepfakes do.",
      "'Bağlamından koparma (yanlış bağlam)' en yaygın yanıltma yöntemlerinden biridir; görsel gerçek olsa da tarih ve yer kontrolü şarttır.|Sharing a real photo with a false date or location ('out of context') is a very common form of misinformation.",
      "İnternete yüklemek gerçek bir fotoğrafı AI üretimine çevirmez; sorun, fotoğrafın yanlış bir haberle eşleştirilmesidir.|Uploading does not convert a photo into AI; the deception comes from attaching a false caption or context.",
      "Tarihi veya yeri çarpıtılmış gerçek fotoğraflar da en az deepfake’ler kadar yanıltıcı olabilir.|Real photos paired with false dates or claims can mislead just as strongly as deepfakes."
    ],
    [
      "Güneş soldan vururken ağacın gölgesi sağa, robotun gölgesi ise doğrudan güneşe (sola) uzanıyor. Bu gözlem ne gösterir?|With one sun on the left, the tree shadow falls right while the robot shadow points left into the sun. What does this show?",
      "Tek güneşte fiziksel çelişki vardır; görselin düzenlenmiş veya sentetik olma olasılığı yüksektir.|Under one sun, opposite shadows break physics—strongly signaling edits or synthesis.",
      "Robotun metal yüzeyi ışığı kendine çekip ters gölge yapmıştır.|Metal pulls sunlight backward to cast a reverse shadow.",
      "Ağaç sahtedir ama güneşe dönük gölge tamamen normaldir.|The tree is fake, while shadows pointing to the sun are normal.",
      "Açık havada tek güneş varken tüm nesnelerin gölgeleri ışıktan uzağa paralel düşmelidir; ters düşen gölge güçlü bir tutarsızlık ipucudur.|Under one outdoor sun, shadows fall away from the light; a reverse shadow is a strong physical inconsistency cue.",
      "Metal nesneler ışığı yansıtabilir ama tek güneş altında ışığın kaynağına doğru ana gölge düşürmez.|Metal can reflect glare, but it cannot cast a primary shadow back toward a single sun.",
      "Güneşin aksi yönüne düşen ağaç gölgesi fiziksel olarak normaldir; tutarsız olan güneşe doğru uzanan robot gölgesidir.|The tree's shadow pointing away from the sun obeys physics; the robot's shadow pointing into the sun is the flaw."
    ],
    [
      "Bir hesap 7/24 hiç uyumadan saatte 80 kez aynı linki onlarca hesapla aynı saniyede paylaşıyor. Bu hangi işarettir?|An account posts the same link 80 times/hour 24/7 in exact sync with dozens of accounts. What does this signal?",
      "Koordineli otomatik bot ağı.|Coordinated automated bot network.",
      "Yalnızca çok hızlı yazan tek bir öğrencinin normal ödev paylaşımı.|Normal homework posts from one very fast-typing student.",
      "Hesabın C2PA kamera imzasıyla doğrulandığının kesin teknik kanıtı.|Technical proof that the account holds a valid C2PA signature.",
      "İnsan dışı 7/24 hız, kopyala-yapıştır tekrarı ve eş zamanlı sürü paylaşımı bot ağlarının temel davranış örüntüleridir.|Non-stop 24/7 speed, copy-paste repetition, and synchronized bursts are hallmark bot-network signals.",
      "Hiçbir insan 7/24 durmadan saatte 80 kez onlarca hesapla aynı saniyede aynı linki paylaşmaz.|No human posts 80 identical links per hour 24/7 in exact sync across dozens of accounts.",
      "C2PA görsel dosyaların kökeniyle ilgilidir; bu davranış örüntüsü otomatik bot etkinliğini gösterir.|C2PA is for media provenance, not account spam; this pattern signals automated bots."
    ],
    [
      "Bir fotoğrafın kenarında hafif bulanıklık var ama ışık, gölge ve kaynak tutarlı. Neden 'kesin AI' dememeliyiz?|A photo has slight edge blur while lighting, shadows, and source match. Why not label it 'definitely AI'?",
      "Bulanıklık kamera titremesinden de doğabilir; tek başına AI kanıtı değildir.|Blur also comes from camera shake; one flaw alone never proves AI.",
      "Yapay zekâ görsellerinde hiçbir zaman bulanıklık veya kenar kusuru oluşmaz.|AI-generated images never contain motion blur or subtle edge imperfections.",
      "Bulanık fotoğraflar her zaman gerçek sayılır.|Blurry photos are automatically proven real.",
      "Hareket bulanıklığı, lens yansıması ve dosya sıkıştırma gerçek fotoğraflarda da çok sık görülür; tek bir kusur AI kanıtı değildir.|Motion blur, lens flare, and compression happen often in real photos; a single flaw never proves AI.",
      "Yapay zekâ görsellerinde de kenar hataları çıkabilir; ancak aynı kusurlar gerçek kameralarda da görülebildiği için tek başına kesin kanıt sayılmaz.|AI images can have flaws too, yet real cameras also create blur, so one flaw alone is inconclusive.",
      "Bulanıklık gerçeklik garantisi de vermez; karar için birden fazla ipucu ve kaynak kontrolü gerekir.|Blur does not guarantee authenticity either; multiple clues and source verification are required."
    ],
    [
      "Yapay zekâ gölgeleri ve aynaları kusursuz çizmeye başlarsa bir görsele güvenip güvenmeyeceğimize nasıl karar veririz?|If AI renders shadows and mirrors flawlessly, how should we decide whether to trust an image?",
      "Güvenilir kaynaklar, tersine görsel arama ve C2PA köken kaydını birlikte kontrol ederek.|Check trusted sources, reverse image search, and C2PA provenance together.",
      "Yalnızca gözle bakıp gerçekçi duruyorsa hemen paylaşarak.|Trust our eyes alone and share realistic pictures.",
      "En çok beğeni alan gönderiyi otomatik doğru sayarak.|Trust whichever post has the most likes.",
      "Görsel kalite geliştikçe tek başına göz kontrolü yetmez; kaynak doğrulama, çapraz kontrol ve dijital köken kayıtları bir arada kullanılmalıdır.|As visuals improve, eyesight alone is not enough; source checking, cross-referencing, and provenance records work together.",
      "Gerçekçi görünüm artık gerçeklik kanıtı değildir; ikna edici görüntüler doğrulama olmadan paylaşılmamalıdır.|Looking realistic no longer proves an image is real; always verify before sharing.",
      "Beğeni sayısı bot ağlarıyla kolayca şişirilebilir; popülerlik doğruluk kanıtı değildir.|Like counts can easily be inflated by bot swarms; popularity never proves truth."
    ],
    [
      "Sınıf grubunda 'Yarın okullar tatil!' yazan bir ekran görüntüsü paylaşıldı. En doğru ilk adım hangisidir?|A screenshot saying 'No school tomorrow!' is shared in a class chat. What is the best first step?",
      "Okulun veya MEB’in resmî duyuru sayfasına bakmak.|Check the school or Ministry's official notice page.",
      "Ekran görüntüsündeki yazı tipi düzgünse diğer sınıflara da hemen iletmek.|Forward it to other classes if the typography and layout look clean.",
      "Gönderen kişi çok emin konuştuğu için araştırmadan çantayı boşaltmak.|Empty your schoolbag without checking because the sender seemed certain.",
      "Ekran görüntüleri saniyeler içinde sahte hazırlanabilir; birincil resmî kaynaktan teyit etmek en hızlı ve güvenli yoldur.|Screenshots are trivial to fake; checking the official primary source is the fastest, safest verification.",
      "Düzgün yazı tipi veya tasarım, ekran görüntüsünün gerçek olduğunu kanıtlamaz; doğrulamadan iletmek yanlış bilgiyi yayar.|Neat typography never proves authenticity; forwarding unverified rumors spreads misinformation.",
      "Bir arkadaşın emin konuşması kendisinin de yanılmış olabileceği gerçeğini değiştirmez; resmî kaynak kontrol edilmelidir.|A friend can sound confident while passing on a hoax; always check the official source."
    ],
    [
      "Bir arkadaşın 'Çok gerçekçi, gölgeleri de düzgün; demek ki kesin gerçek' diyor. Bu yorumdaki yanılgı nedir?|A friend says: 'It looks super realistic with matching shadows, so it is 100% real.' What is the flaw?",
      "Güncel AI modelleri de çok gerçekçi görseller üretebilir.|Modern AI models can also make very realistic images.",
      "Gerçek kameralar hiçbir zaman net, keskin ve gerçekçi fotoğraf çekemez.|Real cameras can never capture sharp, crisp, realistic-looking photos.",
      "Düzgün gölgeler görselin kesinlikle sahte olduğunu gösterir.|Matching shadows always prove a picture is fake.",
      "Görsel hata bulamamak içeriğin gerçek olduğunu garantilemez; günümüzde yapay zekâ kusursuza yakın görüntüler üretebildiği için kaynak kontrolü şarttır.|Finding no visual errors never guarantees a photo is real; because modern AI renders realism well, source verification is essential.",
      "Gerçek fotoğraflar elbette net olabilir; yanılgı, gerçekçi görünümü tek başına doğruluk kanıtı sanmaktır.|Real photos can certainly look sharp; the error is assuming realism alone guarantees authenticity.",
      "Düzgün gölgeler sahtelik kanıtı da değildir; fizik tutarlıysa kaynak ve bağlam doğrulamasına geçilmelidir.|Consistent shadows do not prove fakery either; they simply mean we must check provenance and context."
    ],
    [
      "Okul gazetesine meta verisiz ve bilinmeyen tek bir hesaptan çarpıcı bir fotoğraf geldi. Editör olarak ne yaparsın?|A striking photo arrives for the school paper with no metadata from one unknown account. As editor, what do you do?",
      "Tersine arama ve güvenilir kaynaklarla teyit etmeden yayımlamam.|Hold publication until reverse search and trusted sources verify it.",
      "Meta veri olmadığı için kesin 'AI SAHTE' başlığı atarım.|Publish a '100% AI FAKE' headline over missing metadata.",
      "Çok çarpıcı olduğu için hemen basar, sonra kontrol ederim.|Publish immediately for clicks and verify later.",
      "Hem doğrulamadan yayımlamamak hem de yalnızca eksik meta veriyle 'kesin sahte' diye damgalamamak sorumlu gazetecilik ve veri okuryazarlığıdır.|Refusing to publish unverified claims AND avoiding jumping to '100% fake' from missing metadata alone is sound verification.",
      "Sosyal medyada dolaşan gerçek fotoğrafların da meta verisi silinir; kesin 'sahte' demek için ek kanıt gerekir.|Missing metadata happens on real shared photos too, so calling it '100% AI' without further evidence is also wrong.",
      "Doğrulanmamış bir görseli manşete taşımak okuyucuları yanıltır; teyit yayımdan önce yapılmalıdır.|Publishing unverified visuals misleads readers; verification always comes before publication."
    ]
  ];

  // =========================================================================
  // INDEX 10 — ADİL YAPAY ZEKÂ MAHKEMESİ (Hafta 11 · Önyargı, Proxy, Gizlilik, Etik)
  // =========================================================================
  window.__KODERA_QB__[10] = [
    [
      "Yapay zekâda 'veri önyargısı (data bias)' en sık nasıl ortaya çıkar?|How does 'data bias' most commonly arise in AI systems?",
      "Bazı grupların eğitim verisinde eksik temsil edilmesiyle.|When some groups are underrepresented in training data.",
      "Bilgisayarın ekran parlaklığının veya kasa renginin koyu tema seçilmesiyle.|When the monitor brightness or computer case colour is set to dark mode.",
      "Modelin matematik formüllerinde yalnızca çift sayıların kullanılmasıyla.|When the math equations inside the model only accept even numbers.",
      "Yapay zekâ kasıtlı ayrımcılık yapmaz ama kendisine verilen eksik veya önyargılı tarihsel verilerdeki eşitsizliği öğrenip büyütür.|AI has no personal prejudice, yet it learns and amplifies imbalances or historical unfairness present in training data.",
      "Donanım görünümü veya ekran parlaklığı veri önyargısı yaratmaz; önyargı verideki temsil ve etiket eşitsizliğinden gelir.|Hardware appearance never causes bias; data bias comes from skewed representation or biased historical labels.",
      "Modeller tüm ondalık sayılarla çalışır; önyargı sayı türünden değil eğitim verisindeki eşitsiz desenlerden doğar.|Models use all real numbers; bias stems from unequal data patterns, not even vs odd numbers."
    ],
    [
      "Adalet analizinde 'gizli proxy (dolaylı gösterge) değişkeni' ne demektir?|In AI fairness, what is a 'proxy variable'?",
      "Gizlenen grupla bağlantılı olup önyargıyı dolaylı taşıyan sütun.|A feature correlated with a hidden group that leaks bias.",
      "Modelin çalışma hızını artırmak için kullanılan geçici bellek alanı.|A temporary memory cache used only to speed up 3D rendering.",
      "Kullanıcının her girişte güncellediği hesap şifresi.|A private login password rotated every session.",
      "Grup sütunu silinse bile mahalle adı veya okul servis süresi gibi dolaylı sütunlar o grubu ele vererek önyargıyı sürdürebilir.|Even after removing a group label, features like postcode or commute time can correlate with it and keep bias alive.",
      "Proxy değişkeni bilgisayar önbelleği değil, gizlenen bir hassas niteliğin yerini dolaylı tutan veri sütunudur.|Here 'proxy' is not a speed cache; it is a data column that stands in for a hidden sensitive attribute.",
      "Güvenlik şifresi kişisel gizli veridir; proxy ise dolaylı eşitsizlik taşıyan ilişkili özellik sütunudur.|Passwords are private credentials; a proxy feature is a correlated column leaking group bias."
    ],
    [
      "Grup A’nın kabul oranı %90, Grup B’nin %60 çıktı. Aradaki farkı en doğru nasıl ifade ederiz?|Group A has 90% acceptance and Group B has 60%. What is the clearest way to describe the gap?",
      "30 yüzde puanı (30 yp) kabul farkı vardır.|There is a 30 percentage-point (30 pp) gap.",
      "Önemsiz bir yuvarlama sapması vardır.|There is a tiny rounding difference.",
      "İkisi de %50 üstünde olduğundan eşitlik vardır.|Both exceed 50%, so outcomes are equal.",
      "İki yüzde oranının doğrudan farkı 'yüzde puanı (percentage points)' ile ifade edilir (90 − 60 = 30 yüzde puanı).|Subtracting two percentages directly is expressed in percentage points (90 − 60 = 30 pp).",
      "30 yüzde puanı yuvarlama hatası değil, çok ciddi bir eşitsizlik farkıdır.|A 30 percentage-point gap is a major disparity, not a minor rounding artifact.",
      "İkisinin de %50 üstünde olması eşit oldukları anlamına gelmez; Grup B’ye 30 yüzde puanı daha düşük kabul verilmiştir.|Both being above 50% does not mean fairness—Group B is accepted 30 percentage points less often."
    ],
    [
      "Bir kamera parlak ışıkta %95, loş ışıkta %58 doğruluk veriyorsa temel sorun nedir?|If a camera scores 95% in bright light but 58% in dim light, what is the root issue?",
      "Loş ışık örneklerinin eğitimde eksik kalması.|Dim-light examples were missing from training.",
      "Kameranın loş ışıkta yalnız tek sınıfı ezberlemesinin özellikle istenmesi.|The camera was purposely programmed to ignore dim-light objects.",
      "Loş ışıkta piksel parlaklık sayılarının tamamen negatif sayılara dönmesi.|Pixel brightness values turn into negative numbers in dim light.",
      "Farklı ışık, ortam ve kullanıcı grupları eğitim verisinde dengeli yer almazsa model az gördüğü koşullarda başarısız olur.|When certain lighting conditions or user groups lack training examples, performance drops sharply for them.",
      "Mühendisler bunu genellikle bilerek istemez; sorun, veri toplama aşamasındaki temsil eksikliğidir.|Engineers rarely intend this gap; it arises from uneven training representation.",
      "Piksel parlaklığı sıfıra yaklaşır ama negatif olmaz; sorun, modelin loş örnekleri yeterince görmemiş olmasıdır.|Pixel values drop toward zero rather than turning negative; the real issue is sparse dim-light training data."
    ],
    [
      "Kritik okul veya sağlık kararlarında 'insan denetimi' ve itiraz hakkı neden gereklidir?|Why are 'human-in-the-loop' review and appeals vital in high-stakes school or medical decisions?",
      "Sınırda ve belirsiz vakaları uzman inceleyip haksız hataları önler.|Experts review borderline cases and prevent unfair automated errors.",
      "İnsan denetimi eklendiğinde yapay zekânın artık hiç eğitim verisine ihtiyacı kalmaz.|Adding human oversight means the AI model no longer requires any training data.",
      "İnsanlar tek başına saniyede bir milyon vakayı inceleyebilir.|Humans can review one million cases per second alone.",
      "Model belirsiz veya sınırda kaldığında kararı uzman insana devretmek ve itiraz kanalı sunmak, adil ve sorumlu yapay zekânın temel direğidir.|Routing uncertain borderline cases to human reviewers with an appeal path prevents unfair automated mistakes.",
      "Model yine veriyle eğitilir; insan denetimi modelin tek başına nihai hakim olmamasını sağlar.|The model still relies on data; human oversight ensures it never acts as an unchecked final judge.",
      "İnsanlar her küçük kararı tek başına inceleyemez; bu yüzden kritik veya düşük güvenli vakaları insana yönlendirmek en verimli dengedir.|Humans cannot inspect millions of routine items manually; routing borderline high-stakes cases balances speed and fairness."
    ],
    [
      "Grup B’nin eğitim payı %12 iken fark 44 yp idi; %46’ya çıkardığında fark 4 yp’ye düştü. Bu deney neyi gösterir?|At 12% Group B data the gap was 44 pp; raising it to 46% cut the gap to 4 pp. What does this show?",
      "Temsil dengesini düzeltmek grup farkını belirgin biçimde azaltabilir.|Improving dataset representation can sharply shrink group outcome gaps.",
      "Oranı eşitlemek dünyadaki her adalet sorununu çözer.|Equal counts solve every fairness problem forever.",
      "Veriyi değiştirmek modelin kararlarını hiç etkilemez.|Changing data never alters model outcomes.",
      "Veriyi dengeli temsil etmek grup açığını dramatik biçimde küçültebilir; ancak yine de proxy değişkenler ve etiket kalitesi kontrol edilmelidir.|Balancing representation can dramatically cut outcome gaps, though proxies and label quality must still be audited.",
      "Sayısal oranı eşitlemek çok önemlidir ama tek başına her adalet sorununu çözmez; gizli proxy’ler veya yanlı etiketler hâlâ kalabilir.|Balancing counts helps greatly, yet alone it does not fix hidden proxies or biased labels.",
      "Deney tam tersini kanıtladı: aynı kod farklı temsil verisiyle tamamen farklı adalet sonuçları üretti.|The experiment proved the opposite: identical code produced vastly different fairness once data changed."
    ],
    [
      "'Mahalle' sütununu kapattın ama 'Okul Servis Süresi (dk)' açık kaldığı için terazi hâlâ eğik durdu. Neden?|You disabled 'Neighborhood', yet the scale stayed tilted while 'School Bus Commute (min)' stayed on. Why?",
      "Servis süresi mahalleyi dolaylı yansıtan gizli proxy oldu.|Bus commute acted as a proxy leaking neighborhood bias.",
      "Mahalle sütunu kapatıldığında yazılım kapatma tıklamasını tamamen yok saydı.|The software ignored your click when you turned off the Neighborhood column.",
      "Servis süresi öğrencinin bilimsel proje yeteneğini doğrudan ölçmektedir.|Bus commute duration directly measures a student's science ability.",
      "Uzak mahalledeki öğrencilerin servis süresi uzun olduğundan, 'Mahalle' silinse bile 'Servis Süresi' aynı grubu dolaylı işaret etti.|Because students from farther areas ride the bus longer, commute time acted as a hidden proxy for neighborhood.",
      "Kapatma komutu çalıştı ve fark kısmen azaldı; kalan eğikliğin kaynağı dolaylı ilişkili ikinci sütundu.|The toggle worked; the remaining tilt came specifically from the correlated second column.",
      "Otobüs yolculuk süresi bir öğrencinin akademik veya proje yeteneğini ölçmez; ilgisiz bir proxy değişkendir.|Bus ride time does not measure science ability; it is an irrelevant proxy variable."
    ],
    [
      "Gizlilik kalkanında hangi tür veriler yapay zekâ eğitim tablosuna ASLA eklenmemelidir?|In the Privacy Shield, which kinds of data must NEVER enter an AI training table?",
      "Kimlik no, ev adresi, telefon ve hesap şifresi gibi özel veriler.|Personal IDs, home addresses, phones, and account passwords.",
      "Anonimleştirilmiş proje puanları ve genel ders katılım ortalamaları gibi özellikler.|Anonymized science project scores and general class participation averages.",
      "Kısıt yoktur; bütün kişisel bilgiler modele verilmelidir.|No limit exists; all personal details should be added.",
      "Veri minimizasyonu ilkesine göre kişisel tanımlayıcı bilgiler (PII) ve şifreler korunmalı, yalnızca görevle ilgili anonim özellikler kullanılmalıdır.|Under data minimization, personally identifiable info (PII) and passwords must be blocked while keeping task-relevant anonymous features.",
      "Anonimleştirilmiş başarı puanları kimliği ifşa etmeden göreve yararlı özellik sunar; asıl engellenmesi gereken kişisel kimlik verileridir.|Anonymized scores are task-relevant without exposing identity; private PII is what must be blocked.",
      "Özel kimlik verileri ve şifreler ciddi güvenlik ve gizlilik ihlali doğurur; asla yapay zekâ sistemlerine girilmemelidir.|Feeding private PII or passwords creates severe privacy and security risks and must never be done."
    ],
    [
      "Bir belediye park bütçesini yalnızca telefon uygulamasından gelen şikâyetlerle dağıtan AI kuruyor. Hangi risk doğar?|A city allocates park funding using an AI trained only on smartphone app complaints. What risk arises?",
      "Akıllı telefonu veya interneti az olan mahalleler görünmez kalabilir.|Areas with less smartphone or internet access may be overlooked.",
      "Uygulama bütün mahalleleri otomatik eşit temsil eder.|The app represents every neighborhood equally.",
      "AI kullanıldığından hiçbir veri boşluğu oluşmaz.|Using AI eliminates all sampling gaps.",
      "Veri toplama kanalı bazı grupları dışarıda bırakıyorsa (örneklem önyargısı), yapay zekâ yalnızca verisi gelen bölgelere öncelik verir.|If the collection channel misses some communities (sampling bias), AI will under-serve areas missing from the data.",
      "Sadece uygulama verisi kullanan sistem, uygulamayı kullanmayan sakinlerin sorunlarını göremez.|An app-only dataset cannot capture needs of residents who do not use that app.",
      "Yapay zekâ veri toplama biçimindeki boşlukları kendiliğinden dolduramaz; bu yüzden temsil adaleti insan denetimi gerektirir.|AI cannot fill blind spots in how data was collected; human auditing is required."
    ],
    [
      "Okul burs incelemesinde AI bir başvuruyu %52 gibi sınırda düşük güvenle reddediyor. En adil süreç hangisidir?|In a scholarship review, AI rejects an applicant at borderline 52% confidence. What is fairest?",
      "Başvuruyu öğretmen kuruluna yönlendirmek ve itiraz hakkı sunmak.|Send the case to a teacher panel and offer an appeal.",
      "Yapay zekânın ilk kararını hiç sorgulamadan kesin ve değiştirilemez saymak.|Treat the AI's very first decision as final and completely unchangeable.",
      "İnceleme zahmetini azaltmak için bütün bursları rastgele kura ile dağıtmak.|Drop evaluation and award every scholarship through a random lottery.",
      "Belirsiz sınır vakalarında insan incelemesi ve açık bir itiraz mekanizması adaletsiz kararları önler.|Human committee review for uncertain borderline applications plus a clear appeal process protects fairness.",
      "Sınırda %52 güven neredeyse yazı-tura gibidir; bunu nihai karar saymak ciddi haksızlık doğurabilir.|52% confidence is barely better than a coin flip; treating it as final risks serious unfairness.",
      "Rastgele kura başarı ve ihtiyaç ölçütlerini yok sayar; çözüm adil değerlendirme + insan denetimidir.|A blind lottery ignores merit and need; fair criteria with human oversight is far better."
    ],
    [
      "Bir arkadaşın 'İki gruptan %50-%50 örnek koydum, artık adalet sorunu kalamaz' diyor. Bu düşüncede ne eksiktir?|A friend says: 'I used a 50-50 group split, so no fairness problem can remain.' What is missing?",
      "Gizli proxy’ler, yanlı etiketler ve alt grup hataları hâlâ sürebilir.|Hidden proxies, biased labels, and subgroup error gaps can remain.",
      "Sayıları %50-%50 eşitlemek modelin eğitimini teknik olarak tamamen durdurur.|Making a 50-50 split technically blocks any machine learning model from training.",
      "Adalet testi yapmak için iki gruptan biri silinmelidir.|Fairness checks require deleting one group.",
      "Temsil oranını eşitlemek önemli bir ilk adımdır ama tek başına yetmez; özellikler, etiket kalitesi, alt grup hataları ve insan denetimi de kontrol edilmelidir.|Equal group counts are a great start, not a complete guarantee; proxies, labels, subgroup errors, and human review still matter.",
      "Dengeli 50-50 dağılım eğitimi durdurmaz, aksine faydalıdır; eksiklik bunu tek yeterli garanti sanmaktır.|A 50-50 split helps training; the flaw is assuming one balanced count solves all fairness dimensions.",
      "Bir grubu silmek adaleti ölçmeyi imkânsız kılar; adalet tüm alt grupların ayrı ayrı test edilmesiyle değerlendirilir.|Deleting a group hides inequality; fairness requires auditing performance across every subgroup."
    ],
    [
      "Hastane randevu önceliklendirme yapay zekâsını devreye almadan önce hangi kontrol listesi en eksiksizdir?|Before launching a hospital appointment-priority AI, which checklist is most complete?",
      "Alt grup farkları, proxy denetimi, veri gizliliği ve doktor onay/itiraz akışı.|Subgroup audits, proxy checks, privacy protection, and doctor review/appeals.",
      "Sadece genel doğruluğun %90’ı geçmesi ve renkli arayüz.|Only checking 90% overall accuracy and bright UI.",
      "Hasta kimlik ve adreslerini halka açık siteye koymak.|Publishing patient IDs and addresses on a public page.",
      "Sorumlu yapay zekâ; alt grup adaleti, proxy temizliği, gizlilik koruması ve uzman insan denetiminin bir arada uygulanmasını gerektirir.|Responsible AI combines subgroup fairness testing, proxy removal, strict privacy protection, and clinician oversight.",
      "Tek başına genel doğruluk alt gruplardaki ağır eşitsizlikleri gizleyebilir; gizlilik ve doktor denetimi de şarttır.|Overall accuracy alone can mask severe subgroup gaps; privacy and clinician oversight are indispensable.",
      "Hasta kayıtlarını paylaşmak ağır gizlilik ihlalidir; sağlık verileri en sıkı gizlilik kurallarıyla korunmalıdır.|Exposing patient records is a severe privacy breach; medical data requires strict protection."
    ]
  ];

  // =========================================================================
  // INDEX 11 — AKILLI SİSTEM MUCİDİ (Hafta 12 · Sürü Zekâsı / Boids & Büyük Final)
  // =========================================================================
  window.__KODERA_QB__[11] = [
    [
      "Sürü zekâsında (Swarm AI / Boids) düzenli ortak hareket nasıl ortaya çıkar?|In Swarm AI (Boids), how does coordinated group motion emerge?",
      "Her birimin komşularıyla 3 basit yerel kuralı uygulamasıyla.|From each drone applying 3 simple local neighbor rules.",
      "Tek bir dev süper bilgisayarın her dronun her adımını uzaktan tek tek çizmesiyle.|From one giant central computer hand-drawing every millimeter for every drone.",
      "Dronların hiçbir kural olmadan tamamen rastgele yönlere hızla savrulmasıyla.|From drones flying in pure random directions with zero coordination rules.",
      "Sürü zekâsında tek merkezli sıkı komut gerekmez; basit yerel kurallar bir araya geldiğinde düzenli ve uyumlu grup davranışı doğar.|Without rigid central control, simple local neighbor rules combine to produce smooth, resilient group coordination.",
      "Tek merkezli kontrol sürü zekâsı değildir ve merkez arızalanırsa tüm sistem durur; Boids yerel kurallarla çalışır.|Rigid central control is not swarm AI and creates a single point of failure; Boids uses local rules.",
      "Tamamen rastgele hareket kaotik dağınıklık yaratır; düzenli sürü için ayrılma, hizalanma ve birlik kuralları gerekir.|Pure randomness causes chaos; separation, alignment, and cohesion create coordinated motion."
    ],
    [
      "Boids kurallarından 'Ayrılma (Separation)' kuralının temel görevi nedir?|What is the primary role of the 'Separation' rule in Boids?",
      "Komşu dronların birbirine çarpmasını önlemek.|Preventing nearby neighbor drones from colliding.",
      "Bütün dronları adadaki kurtarma hedeflerinden uzaklaştırıp durdurmak.|Making every drone ignore and avoid all rescue beacons on the island.",
      "Dronları tek noktada üst üste yığmak.|Stacking all drones onto one spot.",
      "Ayrılma kuralı her drona kişisel güvenlik mesafesi kazandırır; böylece sürü bir arada uçarken çarpışmaz.|Separation maintains safe personal spacing so drones travel together without crashing into one another.",
      "Ayrılma hedefleri gizlemez; yalnızca dronlar arası güvenli çarpışma mesafesini korur.|Separation does not hide beacons; it simply maintains safe spacing between neighboring drones.",
      "Bir araya çekme görevi Birlik (Cohesion) kuralınındır; Ayrılma ise aşırı yaklaşmayı ve çarpışmayı engeller.|Pulling toward the group is Cohesion; Separation prevents overcrowding and collisions."
    ],
    [
      "Birlik (Cohesion) çok yüksek, Ayrılma (Separation) çok düşük (15) olursa sürüde ne olur?|What happens if Cohesion is very high while Separation is very low (15)?",
      "Dronlar merkeze sıkışır ve birbirine çarpma riski belirgin yükselir.|Drones crowd tightly inward and collision risk rises sharply.",
      "Dronlar kopup adanın dışına dağılır.|Drones scatter far off the island.",
      "Dronlar fırtına bulutlarını siler.|Drones erase storm clouds.",
      "Güçlü çekim (birlik) ile zayıf itme (ayrılma) birleşince dronlar güvenli mesafeyi koruyamaz ve çarpışma tehlikesi doğar.|Strong pull combined with weak spacing squeezes drones together and raises collision danger.",
      "Dışa dağılma, Birlik düşük ve Ayrılma aşırı yüksek olduğunda görülür; burada tam tersi sıkışma yaşanır.|Scattering happens when Cohesion is too low and Separation is too high; here drones clump dangerously.",
      "Sürü parametreleri fırtınayı silmez; dronların birbirine göre uçuş düzenini ve çarpışma güvenliğini belirler.|Swarm rules never erase storms; they govern inter-drone spacing and formation safety."
    ],
    [
      "Fırtınada 10’lu sürüden bir drone arızalanırsa neden sistem tek büyük robota göre daha dayanıklıdır?|If one drone fails in a storm, why is a 10-drone swarm more resilient than one big robot?",
      "Kalan 9 drone iş birliğiyle görevi sürdürebilir.|The remaining 9 drones can keep covering the mission.",
      "Arızalanan tek drone diğer dokuz dronun tamamını otomatik olarak kapatır.|The single broken drone automatically shuts down all nine other drones too.",
      "On dronun bataryası fiziksel olarak hiçbir zaman tükenmeyecek şekilde üretilir.|Ten drones carry special batteries that physically never run low during flight.",
      "Sürü sistemlerinin en büyük mühendislik avantajlarından biri hata toleransıdır: bir birim devre dışı kalsa bile görev sürer.|Fault tolerance is a core strength of swarm AI: losing one agent does not halt the entire mission.",
      "Tam tersine, tek robot bozulursa görev biter; sürüde ise bir arıza diğer birimleri durdurmaz.|The opposite is true—one solo robot failing ends the mission, whereas a swarm continues.",
      "Dronların bataryaları yine sınırlıdır; dayanıklılığı sağlayan şey görevin birden çok bağımsız birime dağılmasıdır.|Batteries are still finite; resilience comes from distributing the mission across multiple agents."
    ],
    [
      "Kurtarma sürüsü gibi gerçek bir AI sisteminde sensör, beyin, ödül ve insan denetimi neden birlikte tasarlanmalıdır?|In a real AI system like a rescue swarm, why must sensors, reasoning, rewards, and human oversight be designed together?",
      "Tek bir zayıf halka tüm sistemin güvenliğini bozabilir.|One weak pillar can break overall system safety.",
      "Güçlü tek bir kamera sensörü seçmek diğer üç bileşene hiç gerek bırakmaz.|Picking one strong camera sensor removes any need for the other three pillars.",
      "İnsan denetimi yalnızca sistem arızalandıktan sonra eklenir.|Human oversight is added only after accidents happen.",
      "Gerçek yapay zekâ sistemleri zincir gibidir: doğru algı, uyarlanabilir karar, güvenli ödül ve insan denetimi bir bütün olarak tasarlanmalıdır.|Real AI systems act like a chain: reliable sensing, adaptable reasoning, safe incentives, and human oversight must all align.",
      "En iyi sensör bile hatalı bir ödül kuralını (ödül hilesi) veya insan kontrolü eksikliğini telafi edemez.|Even the best sensor cannot fix a broken reward rule or missing human override.",
      "Etik, gizlilik ve insan denetimi sonradan yama olarak değil, tasarımın en başından itibaren kurulmalıdır.|Ethics, privacy, and human oversight must be built in from the start, not bolted on after harm."
    ],
    [
      "Hizalanma=80 ve Birlik=80 iken Ayrılma=25 bırakıldı ve güvenlik uyarısı çıktı. Bunun nedeni nedir?|Alignment=80 and Cohesion=80, but Separation=25 triggered a safety warning. Why?",
      "Düşük ayrılma dronlar arası çarpışma riskini yüksek bıraktığı için.|Low separation kept inter-drone collision risk dangerously high.",
      "İki ayar 80 olduğundan aslında hiçbir risk yoktur.|With two sliders at 80, no risk exists.",
      "Ayrılma küçüldükçe sürü hep daha güvenli uçar.|Smaller separation always makes flight safer.",
      "Sürü uyumu ve çarpışma güvenliği ayrı ayrı sağlanmalıdır; ayrılma güvenli eşiğin altındaysa sürü yüksek çarpışma riski taşır.|Alignment alone is not enough—if Separation falls below the safe threshold, drones risk colliding.",
      "İki kural iyi olsa bile üçüncü kural (güvenli ayrılma) eksikse sistem güvenli kabul edilemez.|Strong alignment and cohesion cannot compensate for unsafe spacing between drones.",
      "Düşük ayrılma güvenliği artırmaz, dronları birbirine fazla yaklaştırarak çarpışma riskini büyütür.|Lower separation reduces spacing and increases collision danger."
    ],
    [
      "Ada Kurtarma uçuşunda fırtına kaçınma yarıçapı küçük bırakılınca dronlar fırtınaya girip yalnız 1/4 fenere ulaştı. İlk neyi değiştirmelisin?|In Island Rescue, small storm avoidance caused collisions and only 1/4 beacons rescued. What should you fix first?",
      "Fırtına kaçınma yarıçapını artırıp ayrılmayı dengelemek.|Raise storm avoidance radius and balance separation.",
      "Sensörleri tamamen kapatıp dronların fırtınada yavaşlamadan hızlanmasını sağlamak.|Turn off storm sensors completely so drones speed up without ever slowing.",
      "Hiçbir ayara dokunmadan sadece iki saniye fazladan beklemek.|Leave every slider untouched and simply wait two extra seconds.",
      "Fırtına kaçınma mesafesi yeterli olunca dronlar tehlikeli bulutların etrafından dolaşıp çarpışmadan 4 fenerin tamamına ulaşabilir.|Increasing avoidance radius lets drones route safely around storms to reach all 4 beacons without collisions.",
      "Sensörleri kapatmak fırtına çarpışmalarını engellemez, aksine tüm filoyu fırtınanın içine sokar.|Disabling sensors drives the fleet straight into storms instead of preventing collisions.",
      "Çarpışmaya yol açan ayarlar düzeltilmeden beklemek kurtarma sonucunu güvenilir biçimde çözmez.|Waiting without fixing unsafe parameters does not solve storm collisions."
    ],
    [
      "3 drone adayı 26 saniyede tararken 12 drone 8 saniyede taradı. Ölçeği büyütürken hangi denge önemlidir?|3 drones scanned the island in 26s while 12 took 8s. What trade-off matters when scaling up?",
      "Tarama hızlanır ama ayrılma ve enerji yönetimi zorlaşır.|Scanning speeds up, yet spacing and power get harder.",
      "Drone sayısı arttıkça çarpışma riski kendi kendine tamamen sıfıra iner.|Adding more drones automatically lowers collision risk all the way to zero.",
      "12 drone her zaman 3 drondan daha az batarya harcar.|12 drones always consume less battery than 3.",
      "Ölçek büyüdükçe görev paralel olarak hızlanır; ancak trafik yoğunluğu, çarpışma güvenliği ve enerji/maliyet dengesi de dikkatle yönetilmelidir.|Scaling up speeds parallel coverage, while requiring careful collision avoidance, energy, and cost trade-offs.",
      "Aynı gökyüzünde daha çok drone uçtukça ayrılma kuralı daha kritik hâle gelir, kendiliğinden sıfırlanmaz.|More drones in the same airspace make safe separation more critical, not automatic.",
      "Daha çok drone toplamda daha fazla batarya, bakım ve koordinasyon gerektirir.|More drones require more total battery power and maintenance."
    ],
    [
      "Orman yangını erken uyarı sisteminde 12 haftalık araçları birleştiriyorsun. Hangisi doğru eşleştirmedir?|Combining 12-week tools for a wildfire early-warning system, which pairing is accurate?",
      "Duman için görü modeli, tarama için sürü dronları, son alarm için insan onayı.|Vision model for smoke, swarm drones for coverage, human approval for final alerts.",
      "Duman için kelime olasılığı, tarama için sosyal medya beğenisi.|Word probabilities for smoke and social likes for patrol.",
      "Sensörsüz rastgele tohumla yangın koordinatı tahmin etmek.|Guessing wildfire locations from a random seed alone.",
      "Gerçek sistemler her alt görev için doğru yapay zekâ tekniğini seçer ve kritik kararları insan uzman denetimiyle birleştirir.|Well-engineered systems match each subtask to the right AI tool and keep human experts in the loop for critical alerts.",
      "Kelime olasılıkları ve sosyal medya beğenileri orman sensörlerinin veya uçuş planlamasının yerini tutmaz.|Word probabilities and social likes cannot sense smoke or coordinate aerial patrols.",
      "Sensör verisi olmadan rastgele tahmin gerçek yangınları tespit edemez.|Random seeds without real sensor observations cannot detect actual fires."
    ],
    [
      "İki öğrenci farklı ama ikisi de güvenli ve insan denetimli final mimarileri kurdu (biri daha hassas, diğeri daha hafif). Bu neyi gösterir?|Two students built different safe, human-supervised capstone designs (one higher precision, one lighter). What does this show?",
      "Güvenli sınırlar içinde birden fazla geçerli tasarım olabilir.|Multiple valid trade-offs can succeed within safety limits.",
      "İki tasarım farklı olduğu için en az biri kesinlikle hatalı ve geçersizdir.|Because the two architectures differ, at least one must be completely wrong.",
      "Gerçek mühendislik projelerinde hız, pil ve maliyet dengesi hiç düşünülmez.|Real engineering projects never weigh trade-offs between speed, battery, and cost.",
      "Gerçek yapay zekâ mühendisliğinde güvenlik ve etik sınırları korunduğu sürece hız, hassasiyet ve maliyet arasında birden fazla geçerli tasarım seçeneği vardır.|Within strong safety and ethics guardrails, engineers often choose among several valid trade-offs balancing speed, precision, and cost.",
      "Farklı önceliklere (örneğin pil ömrü vs sis hassasiyeti) cevap veren birden çok sağlam çözüm aynı anda geçerli olabilir.|Multiple sound designs can be valid simultaneously when they balance different priorities safely.",
      "Hız, hassasiyet, maliyet ve enerji dengesi gerçek mühendislik kararlarının merkezindedir.|Balancing speed, precision, cost, and power is central to real engineering."
    ],
    [
      "Bir arkadaşın 'Artık yapay zekâ her kararımızda insanın yerini tamamen alabilir' diyor. En doğru bilimsel yanıt hangisidir?|A friend says: 'AI can now replace humans in every single decision.' What is the best scientific reply?",
      "AI güçlü bir araçtır; değer yargısı ve son sorumluluk insanındır.|AI is a strong tool; values and final responsibility stay human.",
      "Evet, çünkü güncel yapay zekâ modelleri artık hiç hata yapmaz ve her şeyi bilir.|Yes, because modern AI models know everything and never make mistakes anymore.",
      "Hayır, çünkü yapay zekâ hiçbir alanda fayda sağlamaz.|No, because AI offers zero help in any field.",
      "12 haftanın en önemli dersi budur: yapay zekâ olasılık ve veriden güç alan bir araçtır; sınırlarını bilmek, doğrulamak ve sorumluluğu üstlenmek insanın görevidir.|That is the core takeaway of the 12-week academy: AI is a powerful statistical tool whose limits require human verification, ethics, and accountability.",
      "Her 12 laboratuvarda gördüğümüz gibi yapay zekânın kör noktaları, halüsinasyonları ve önyargı riskleri vardır; asla her şeyi bilmez.|As all 12 labs showed, AI can hallucinate, overfit, and inherit bias—it never knows everything.",
      "Yapay zekâ doğru tasarlanıp denetlendiğinde sağlık, çevre ve eğitimde insanlara büyük destek sunabilir.|When built responsibly with human oversight, AI offers huge practical help across science, health, and education."
    ],
    [
      "Okulunuz için akıllı geri dönüşüm ve enerji tasarruf sistemi tasarlıyorsun. 12 haftalık ilkelerle hangi yaklaşımı seçersin?|You are designing a smart recycling and energy-saving school system. Applying the 12-week academy, which plan fits best?",
      "Dengeli ve gizliliği koruyan veriyle eğitip ayrı testle ölçer, insan onayı eklerim.|Train on balanced privacy-safe data, test unseen items, and keep human oversight.",
      "Yüz ve kimlik verilerini izinsiz toplayıp test etmeden kurarım.|Collect faces and IDs without consent and deploy untested.",
      "Tek gün verisiyle dev ağ kurup yıl boyu hiç kontrol etmem.|Train a huge net on one day and never audit it again.",
      "Temiz ve dengeli veri, gizlilik koruması, görmediği örneklerle test, sürekli hata izleme ve insan denetimi sürdürülebilir ve güvenilir yapay zekânın temelidir.|Balanced privacy-safe data, unseen testing, error monitoring, and human oversight form the foundation of trustworthy AI.",
      "İzinsiz kimlik verisi toplamak ağır gizlilik ihlalidir ve test edilmeyen sistem güvenilmez sonuçlar verir.|Collecting IDs without consent breaches privacy, and skipping testing leaves failures hidden.",
      "Tek günün verisi mevsim ve kullanım değişimlerini kaçırır; dev ağ da kolayca aşırı öğrenme yapar.|One day's data misses real variation and an oversized unmonitored model easily overfits and drifts."
    ]
  ];
})();
