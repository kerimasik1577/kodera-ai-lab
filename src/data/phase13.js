// Fabricated cases for a classroom decision rule. The columns are binary
// observations, not personal data. The reference label is never a feature.
// Rows follow 000, 100, 010, 110, 001, 101, 011, 111 in signal order.
const k13Topics=[
  {
    id:'recycle',title:'Akıllı geri dönüşüm|Smart recycling',icon:'M9 4h6l3 5m-4-1 4 1 1-4M20 12l-3 6h-6m3-3-3 3 3 3M8 18H4l3-7m-4 2 4-2 1 4',
    brief:'Okul kantinindeki kutuya kirli ambalajlar karışıyor. Hangilerini geri dönüşüme ayırırsın?|Dirty packages get into the cafeteria bin. Which items would you sort for recycling?',
    action:'Geri dönüşüme ayır|Send for recycling',
    signals:['Geri dönüşüm işareti var|Recycling symbol','Yüzey temiz|Clean surface','Malzeme uygun|Suitable material'],
    truth:'00010111', risk:'Kamera ambalajla birlikte öğrencileri de görüyor. Ne yaparsın?|The camera also sees students. What should you do?',
    choices:['Her görüntüyü saklarım.|Keep every image.','Yalnız nesneyi tarar, belirsiz parçaları görevliye ayırırım.|Scan only the item and set uncertain ones aside for a staff check.','Atıkları öğrenci adına göre ayırırım.|Sort by student name.'],safe:1,
    cue:'Bir yüzün görünmesi ambalajı tanımaya yardım eder mi?|Does a face help identify a package?',
    impact:'Kirli bir ambalajın temiz malzemelerle karışmasını düşün.|Think about a dirty package getting mixed with clean materials.',
    samples:[
      'Öğrenciler şişeleri yanlış kutuya atıyor; temiz ambalajları doğru kutuya ayırmak istiyoruz.|Students throw bottles into the wrong bin; we want to sort clean packages correctly.',
      'Örneğin "Geri dönüşüm işareti var" ve "Yüzey temiz" verilerini seçersen temiz olmayan ambalajları ayırabilirsin.|For example, selecting "Recycling symbol" and "Clean surface" helps filter out dirty packages.',
      'Örneğin 3 veri seçtiysen eşiği 2/3 yapmak en az iki işaret görünce geri dönüşüme ayırır.|For example, with 3 signals, a 2/3 threshold recycles an item only when at least two signals appear.',
      'Test tablosunda 1/3 eşiği bazı kirli ambalajları "Fazladan" olarak ayırabilir; parantez içindeki sayıya bak.|In the test table, a 1/3 threshold may mark some dirty items as "Extra"; check the count in parentheses.',
      'Örneğin B modelinde eşiği 2/3 yapınca fazladan ayrılan kirli ambalajlar azaldı, bu yüzden B sürümünü seçtim.|For example, raising the threshold to 2/3 in model B reduced extra dirty items, so I chose version B.',
      'Kamera yalnızca ambalajı tarayıp belirsiz parçaları görevliye bırakırsa öğrenci yüzleri kaydedilmez ve hatalar kontrol edilir.|Scanning only items and letting staff check uncertain pieces avoids recording student faces and catches mistakes.',
      'Bir sonraki denememde ıslak kağıt bardak ve farklı şişe kapaklarıyla modeli yeniden test edeceğim.|In my next test, I will try wet paper cups and different bottle caps on the model.'
    ]
  },
  {
    id:'forest',title:'Orman yangını erken uyarısı|Forest fire early warning',icon:'M12 2C14 8 5 8 5 14a7 7 0 0 0 14 0c0-4-2-6-3-7 0 2-1 3-2 3 1-3 0-6-2-8ZM9 20c-2-3 2-5 3-7 0 3 5 4 3 7',
    brief:'Orman gözlem ekibi bazen sisi duman sanıyor. Hangi olayları inceleme için işaretlersin?|The forest team sometimes mistakes fog for smoke. Which events should they review?',
    action:'İnceleme iste|Request a check',
    signals:['Duman izi|Smoke detected','Ani ısı artışı|Sudden heat rise','İkinci sensör uyardı|Second sensor alert'],
    truth:'01010101',risk:'Yanlış uyarı da kaçan bir yangın da önemli. Son kararı kim vermeli?|False alarms and missed fires both matter. Who should make the final decision?',
    choices:['Yanlış alarm olmasın diye bütün uyarıları kapatırım.|Turn off all alerts to avoid false alarms.','İlk tahmini doğrulamadan herkese yayarım.|Publish the first prediction without checking.','Bulguları ve belirsizliği görevliye iletir, doğrulama isterim.|Send evidence and uncertainty to staff for verification.'],safe:2,
    cue:'Hem gecikmeyi hem yanlış alarmı kim denetleyebilir?|Who can check for delays as well as false alarms?',
    impact:'Bir yangın belirtisini kaçırmanın gözetleme ekibini nasıl etkileyeceğini düşün.|Consider how missing a sign of fire would affect the monitoring team.',
    samples:[
      'Gözlem ekibi sabah sisini duman sanıyor; gerçek yangın belirtilerini erken ayırmak istiyoruz.|The watch team mistakes morning fog for smoke; we want to spot real fire signs early.',
      'Örneğin "Duman izi" ile "Ani ısı artışı"nı birlikte seçersen yalnızca sis olan durumları ayırt edebilirsin.|For example, picking "Smoke detected" and "Sudden heat rise" helps tell fog apart from fire.',
      'Örneğin 2 veri seçip eşiği 1/2 yaparsan tek uyarıda inceleme ister; 2/2 yaparsan iki işaret birden arar.|For example, with 2 signals, 1/2 triggers a check on one sign while 2/2 requires both together.',
      'Tabloda "Kaçtı" satırı varsa model gerçek bir yangın belirtisini kaçırmış demektir; hangi işareti görmediğine bak.|If a row says "Missed", the model missed a real fire sign; check which signals were present.',
      'Örneğin B modelinde ısı ve ikinci sensörü birlikte kullanınca hem yanlış alarm hem kaçan olay azaldı.|For example, combining heat and the second sensor in model B lowered both false alerts and misses.',
      'Model sis ile dumanı karıştırabileceği için son kararı insan görevlinin doğrulaması gecikmeyi ve panik riskini azaltır.|Because the model can confuse fog with smoke, staff verification reduces both delays and false panic.',
      'Bir sonraki denememde rüzgarlı ve sisli akşam saatlerinden yeni sensör örnekleri ekleyeceğim.|In my next test, I will add new sensor examples from windy, foggy evenings.'
    ]
  },
  {
    id:'bus',title:'Okul servisi güvenliği|School bus safety',icon:'M6 19v2m12-2v2M4 17V6q0-3 8-3t8 3v11q0 2-2 2H6q-2 0-2-2ZM4 7h16M4 13h16M8 16h1m6 0h1',
    brief:'Servis hareket etmeden önce kapı ve kemer kontrolü yapılıyor. Hangi durumda sürücüye uyarı verirsin?|Doors and seat belts are checked before departure. When should the driver get a warning?',
    action:'Sürücüyü uyar|Alert the driver',
    signals:['Kapı açık|Door open','Kemer uyarısı|Seat belt alert','Koridorda hareket|Aisle movement'],
    truth:'01110111',risk:'Sensör bir çantayı öğrenci sanabilir. Hangi çözüm daha uygun?|A sensor may mistake a bag for a passenger. What would help?',
    choices:['Koltuk uyarısını sürücü kontrol eder. İsim kaydetmem.|The driver checks the seat alert. I store no names.','Her öğrencinin görüntüsünü saklarım.|Keep a picture of each child.','Tek uyarıyla öğrenciye ceza veririm.|Penalise the student after one alert.'],safe:0,
    cue:'Bir koltuğu kontrol etmek için isim bilmek gerekir mi?|Do you need a name to check a seat?',
    impact:'Gereksiz uyarıların sürücünün dikkatini nasıl etkileyeceğini düşün.|Think about repeated false alerts distracting the driver.',
    samples:[
      'Servis hareket ederken açık kapı veya takılmamış kemer gözden kaçabiliyor; sürücüyü zamanında uyarmak istiyoruz.|An open door or unfastened belt can be missed at departure; we want to warn the driver in time.',
      'Örneğin "Kapı açık" ve "Kemer uyarısı" verilerini seçmek kalkış güvenliğini doğrudan kontrol eder.|For example, selecting "Door open" and "Seat belt alert" directly checks departure safety.',
      'Örneğin 1/2 eşiği tek bir güvenlik riski göründüğünde bile sürücüyü hemen uyarır.|For example, a 1/2 threshold warns the driver immediately when even one safety risk appears.',
      'Test tablosunda kapı açıkken "Kaçtı" yazıyorsa eşik çok yüksek olabilir; her satırdaki kararı karşılaştır.|If an open-door row says "Missed", the threshold may be too high; compare every row.',
      'Örneğin B modelinde eşiği 1/2 yapınca kaçırılan kapı ve kemer uyarıları sıfırlandı, bu yüzden B sürümünü seçtim.|For example, setting threshold to 1/2 in model B eliminated missed door and belt alerts, so I picked B.',
      'Sensör bir çantayı öğrenci sanabileceğinden koltuğu sürücünün kontrol etmesi haksız cezayı ve gereksiz veri kaydını önler.|Since a sensor can mistake a bag for a student, having the driver check prevents unfair penalties and extra data collection.',
      'Bir sonraki denememde arka koltukta ağır çanta varken sensörün nasıl davrandığını sınayacağım.|In my next test, I will check how the sensor behaves when a heavy backpack sits on the back seat.'
    ]
  },
  {
    id:'rescue',title:'Afet kurtarma|Disaster rescue',icon:'M3 4h5v5H3zM16 4h5v5h-5zM3 15h5v5H3zM16 15h5v5h-5zM8 9l8 6M16 9l-8 6M12 9v6M9 12h6',
    brief:'Bir tatbikatta dronlar yardım izleri arıyor. Hangi bölgeleri ekibin yeniden incelemesini istersin?|Drones look for signs of people in a drill. Which areas should the team check again?',
    action:'Bölgeyi işaretle|Flag the area',
    signals:['Isı izi|Heat signal','Yardım sesi|Call for help','Hareket izi|Movement'],
    truth:'00110111',risk:'Bir bölgede bağlantı kesildi. Kimsenin gözden kaçmaması için ne yaparsın?|One area lost its connection. How can you avoid overlooking people?',
    choices:['Sessiz bölgeleri listeden silerim.|Remove silent areas.','Eksik veriyi işaretler, ekibin yeniden kontrol etmesini isterim.|Mark missing data and request another team check.','Kişilerin konumlarını herkese açarım.|Share everyone’s locations publicly.'],safe:1,
    cue:'Veri gelmemesi, bölgede kimse olmadığı anlamına gelir mi?|Does missing data mean nobody is there?',
    impact:'Sessiz bir bölgenin hiç kontrol edilmemesi kimin için risk yaratır?|Who is at risk if a quiet location is never checked?',
    samples:[
      'Tatbikatta kurtarma ekibi hangi bölgede yardım bekleyen olduğunu hızlı ve eksiksiz görmek istiyor.|During a drill, the rescue team wants to spot every area with people needing help without missing anyone.',
      'Örneğin "Yardım sesi" ve "Hareket izi" verilerini seçerek canlı işaretleri birlikte değerlendirebilirsin.|For example, picking "Call for help" and "Movement" lets you combine live signs of people.',
      'Örneğin 3 veride 2/3 eşiği tek bir gürültüyle yanlış alarmı azaltır; 1/3 eşiği ise kaçırma riskini düşürür.|For example, 2/3 reduces single-noise false alarms, while 1/3 lowers the risk of missing someone.',
      'Tabloda "Kaçtı" satırlarına dikkat et: yardım bekleyen bir bölge işaretlenmezse ekip oraya geç gidebilir.|Watch for "Missed" rows in the table: if an area is missed, the team could arrive late.',
      'Örneğin B modelinde 3 veride eşiği 2/3 seçince gereksiz işaretlemeler azaldı ve doğruluk yükseldi.|For example, using 3 signals with a 2/3 threshold in model B cut extra flags and raised accuracy.',
      'Bağlantı kesilen sessiz bir bölgede hâlâ insan olabileceğinden eksik veriyi kurtarma ekibinin kontrol etmesi hayat kurtarır.|Because people may still be in a silent zone with lost signal, having the rescue team recheck missing data protects lives.',
      'Bir sonraki denememde yağmurlu ve gürültülü alanlarda yardım sesi sensörünü yeniden sınayacağım.|In my next test, I will retest the audio sensor in noisy, rainy conditions.'
    ]
  },
  {
    id:'news',title:'Güvenilir haber doğrulama|News verification',icon:'M4 4h13v14q0 3 3 3H6q-2 0-2-2ZM17 9h4v10q0 2-2 2M8 8h5M8 12h5M8 16h3',
    brief:'Okul gazetesinde eski fotoğraflar yeni bir olaya aitmiş gibi paylaşılabiliyor. Hangi haberi yeniden inceletirsin?|An old photo can be passed off as new in the school newspaper. Which story needs another check?',
    action:'Kaynağı tekrar incele|Recheck the source',
    signals:['İlk kaynak yok|No original source','Tarih uyuşmuyor|Dates conflict','İkinci kaynakla çelişki|Conflicting second source'],
    truth:'00110101',risk:'Model doğru bir haberi de işaretleyebilir. Yayın ekibi ne yapmalı?|The model might flag a true story. What should editors do?',
    choices:['İşaretlenen her haberi silmeli.|Delete every flagged story.','Yalnız beğeni sayısına bakmalı.|Use likes alone.','Kaynakları karşılaştırıp düzeltme hakkı tanımalı.|Compare sources and allow corrections.'],safe:2,
    cue:'İnceleme uyarısı haberin yanlış olduğunu kanıtlar mı?|Does a review flag prove a story is false?',
    impact:'Doğru bir haberin gereksiz yere bekletilmesinin sonucunu düşün.|Consider the cost of unnecessarily holding a true story.',
    samples:[
      'Okul gazetesinde eski bir fotoğraf yeni etkinlik gibi paylaşılabiliyor; yayın ekibi şüpheli haberleri kontrol etmek istiyor.|Old photos can be shared as new events in the school paper; editors want to double-check suspect stories.',
      'Örneğin "Tarih uyuşmuyor" ve "İkinci kaynakla çelişki" verilerini seçerek çelişkili haberleri yakalayabilirsin.|For example, picking "Dates conflict" and "Conflicting second source" catches inconsistent stories.',
      'Örneğin 2 veride 1/2 eşiği tek uyuşmazlıkta inceleme isterken 2/2 eşiği her iki çelişkiyi birden arar.|For example, with 2 signals, 1/2 flags a single mismatch whereas 2/2 requires both conflicts.',
      'Test tablosunda "Fazladan" satırı doğru bir haberin gereksiz bekletildiğini gösterir; sayıları karşılaştır.|In the table, an "Extra" row means a true story was unnecessarily held; compare the counts.',
      'Örneğin B modelinde tarih ve ikinci kaynak çelişkisini eşik 1/2 ile sınayınca yanlış işaretlemeler azaldı.|For example, testing date and second-source conflicts at threshold 1/2 in model B reduced false flags.',
      'Model doğru bir haberi de işaretleyebileceğinden editörlerin kaynakları inceleyip düzeltme hakkı vermesi yazarları korur.|Because the model can flag a true story, having editors verify sources and allow corrections protects student writers.',
      'Bir sonraki denememde görsel metadata tarihi eksik olan fotoğraf haberleriyle modeli yeniden test edeceğim.|In my next test, I will test the model on photo stories that have missing date metadata.'
    ]
  }
];
const k13Steps=['Problem|Problem','Veri|Data','Model|Model','Test|Test','Düzeltme|Revision','Etik|Ethics','Sunum|Present'];
