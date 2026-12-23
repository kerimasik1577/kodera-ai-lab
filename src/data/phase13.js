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
    impact:'Kirli bir ambalajın temiz malzemelerle karışmasını düşün.|Think about a dirty package getting mixed with clean materials.'
  },
  {
    id:'forest',title:'Orman yangını erken uyarısı|Forest fire early warning',icon:'M12 2C14 8 5 8 5 14a7 7 0 0 0 14 0c0-4-2-6-3-7 0 2-1 3-2 3 1-3 0-6-2-8ZM9 20c-2-3 2-5 3-7 0 3 5 4 3 7',
    brief:'Orman gözlem ekibi bazen sisi duman sanıyor. Hangi olayları inceleme için işaretlersin?|The forest team sometimes mistakes fog for smoke. Which events should they review?',
    action:'İnceleme iste|Request a check',
    signals:['Duman izi|Smoke detected','Ani ısı artışı|Sudden heat rise','İkinci sensör uyardı|Second sensor alert'],
    truth:'01010101',risk:'Yanlış uyarı da kaçan bir yangın da önemli. Son kararı kim vermeli?|False alarms and missed fires both matter. Who should make the final decision?',
    choices:['Yanlış alarm olmasın diye bütün uyarıları kapatırım.|Turn off all alerts to avoid false alarms.','İlk tahmini doğrulamadan herkese yayarım.|Publish the first prediction without checking.','Bulguları ve belirsizliği görevliye iletir, doğrulama isterim.|Send evidence and uncertainty to staff for verification.'],safe:2,
    cue:'Hem gecikmeyi hem yanlış alarmı kim denetleyebilir?|Who can check for delays as well as false alarms?',
    impact:'Bir yangın belirtisini kaçırmanın gözetleme ekibini nasıl etkileyeceğini düşün.|Consider how missing a sign of fire would affect the monitoring team.'
  },
  {
    id:'bus',title:'Okul servisi güvenliği|School bus safety',icon:'M6 19v2m12-2v2M4 17V6q0-3 8-3t8 3v11q0 2-2 2H6q-2 0-2-2ZM4 7h16M4 13h16M8 16h1m6 0h1',
    brief:'Servis hareket etmeden önce kapı ve kemer kontrolü yapılıyor. Hangi durumda sürücüye uyarı verirsin?|Doors and seat belts are checked before departure. When should the driver get a warning?',
    action:'Sürücüyü uyar|Alert the driver',
    signals:['Kapı açık|Door open','Kemer uyarısı|Seat belt alert','Koridorda hareket|Aisle movement'],
    truth:'01110111',risk:'Sensör bir çantayı öğrenci sanabilir. Hangi çözüm daha uygun?|A sensor may mistake a bag for a passenger. What would help?',
    choices:['Koltuk uyarısını sürücü kontrol eder. İsim kaydetmem.|The driver checks the seat alert. I store no names.','Her öğrencinin görüntüsünü saklarım.|Keep a picture of each child.','Tek uyarıyla öğrenciye ceza veririm.|Penalise the student after one alert.'],safe:0,
    cue:'Bir koltuğu kontrol etmek için isim bilmek gerekir mi?|Do you need a name to check a seat?',
    impact:'Gereksiz uyarıların sürücünün dikkatini nasıl etkileyeceğini düşün.|Think about repeated false alerts distracting the driver.'
  },
  {
    id:'rescue',title:'Afet kurtarma|Disaster rescue',icon:'M3 4h5v5H3zM16 4h5v5h-5zM3 15h5v5H3zM16 15h5v5h-5zM8 9l8 6M16 9l-8 6M12 9v6M9 12h6',
    brief:'Bir tatbikatta dronlar yardım izleri arıyor. Hangi bölgeleri ekibin yeniden incelemesini istersin?|Drones look for signs of people in a drill. Which areas should the team check again?',
    action:'Bölgeyi işaretle|Flag the area',
    signals:['Isı izi|Heat signal','Yardım sesi|Call for help','Hareket izi|Movement'],
    truth:'00110111',risk:'Bir bölgede bağlantı kesildi. Kimsenin gözden kaçmaması için ne yaparsın?|One area lost its connection. How can you avoid overlooking people?',
    choices:['Sessiz bölgeleri listeden silerim.|Remove silent areas.','Eksik veriyi işaretler, ekibin yeniden kontrol etmesini isterim.|Mark missing data and request another team check.','Kişilerin konumlarını herkese açarım.|Share everyone’s locations publicly.'],safe:1,
    cue:'Veri gelmemesi, bölgede kimse olmadığı anlamına gelir mi?|Does missing data mean nobody is there?',
    impact:'Sessiz bir bölgenin hiç kontrol edilmemesi kimin için risk yaratır?|Who is at risk if a quiet location is never checked?'
  },
  {
    id:'news',title:'Güvenilir haber doğrulama|News verification',icon:'M4 4h13v14q0 3 3 3H6q-2 0-2-2ZM17 9h4v10q0 2-2 2M8 8h5M8 12h5M8 16h3',
    brief:'Okul gazetesinde eski fotoğraflar yeni bir olaya aitmiş gibi paylaşılabiliyor. Hangi haberi yeniden inceletirsin?|An old photo can be passed off as new in the school newspaper. Which story needs another check?',
    action:'Kaynağı tekrar incele|Recheck the source',
    signals:['İlk kaynak yok|No original source','Tarih uyuşmuyor|Dates conflict','İkinci kaynakla çelişki|Conflicting second source'],
    truth:'00110101',risk:'Model doğru bir haberi de işaretleyebilir. Yayın ekibi ne yapmalı?|The model might flag a true story. What should editors do?',
    choices:['İşaretlenen her haberi silmeli.|Delete every flagged story.','Yalnız beğeni sayısına bakmalı.|Use likes alone.','Kaynakları karşılaştırıp düzeltme hakkı tanımalı.|Compare sources and allow corrections.'],safe:2,
    cue:'İnceleme uyarısı haberin yanlış olduğunu kanıtlar mı?|Does a review flag prove a story is false?',
    impact:'Doğru bir haberin gereksiz yere bekletilmesinin sonucunu düşün.|Consider the cost of unnecessarily holding a true story.'
  }
];
const k13Steps=['Problem|Problem','Veri|Data','Model|Model','Test|Test','Düzeltme|Revision','Etik|Ethics','Sunum|Present'];
