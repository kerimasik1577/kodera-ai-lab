// Phase 12 — Visual Legend & Interactive Affordance Catalog for all 12 labs.
// Each legend entry uses [symbol, standardColor, colorblindSafeColor, bilingualLabel]
// so visual cues NEVER rely on color alone.

const k12LabVisuals = {
  training: {
    has3D: false,
    cue3D: 'Kartları tıklayıp sınıflandır, test bandında görmediği nesneleri tek tek sına.|Click items to inspect or label, then test unseen objects on the belt.',
    cue2D: 'Kartları tıklayıp sınıflandır, test bandında görmediği nesneleri tek tek sına.|Click items to inspect or label, then test unseen objects on the belt.',
    legend: [
      ['●', '#2563eb', '#005a94', 'Plastik|Plastic'],
      ['■', '#64748b', '#475569', 'Metal|Metal'],
      ['▲', '#d97706', '#b34900', 'Kâğıt|Paper'],
      ['◆', '#0d9488', '#006752', 'Cam|Glass']
    ]
  },
  city: {
    has3D: false,
    cue3D: 'Hava durumunu ve güven eşiğini değiştir, sürüşten sonra karar kaydındaki kamera karelerini incele.|Adjust weather and confidence threshold, then inspect camera frames in the decision log.',
    cue2D: 'Hava durumunu ve güven eşiğini değiştir, sürüşten sonra karar kaydındaki kamera karelerini incele.|Adjust weather and confidence threshold, then inspect camera frames in the decision log.',
    legend: [
      ['■', '#2563eb', '#005a94', 'Tabela tahmini|Sign prediction'],
      ['▲', '#d97706', '#b34900', 'Yaya / Dikkat|Pedestrian / Caution'],
      ['◎', '#7c3aed', '#663c7a', 'Güven eşiği|Confidence threshold'],
      ['▬', '#dc2626', '#9a3412', 'Fren kararı|Brake action']
    ]
  },
  llm: {
    has3D: false,
    cue3D: 'Çark bir kelimenin seçilme şansını gösterir. Bir iddiayı kontrol etmek için belgeyi oku.|The wheel shows the chance of picking a word. Read a source to check a claim.',
    cue2D: 'Çark bir kelimenin seçilme şansını gösterir. Bir iddiayı kontrol etmek için belgeyi oku.|The wheel shows the chance of picking a word. Read a source to check a claim.',
    legend: [
      ['◫', '#2563eb', '#005a94', 'Metin parçası (token)|Token'],
      ['▬', '#7c3aed', '#663c7a', 'Aday olasılığı|Next-word probability'],
      ['✓', '#059669', '#006752', 'Kaynak destekli|Source supported'],
      ['?', '#dc2626', '#b34900', 'Kanıt yetersiz|Insufficient evidence']
    ]
  },
  social: {
    has3D: false,
    cue3D: 'Klipleri beğen, kaydet veya geç; her tepkinin sıradaki önerileri nasıl kaydırdığını izle.|Like, save, or skip clips and watch each reaction reorder upcoming recommendations.',
    cue2D: 'Klipleri beğen, kaydet veya geç; her tepkinin sıradaki önerileri nasıl kaydırdığını izle.|Like, save, or skip clips and watch each reaction reorder upcoming recommendations.',
    legend: [
      ['♥', '#e11d48', '#b34900', 'Beğeni sinyali|Like signal'],
      ['★', '#d97706', '#663c7a', 'Kaydetme|Save signal'],
      ['⏭', '#64748b', '#475569', 'Geçme|Skip signal'],
      ['◎', '#059669', '#006752', 'Konu çeşitliliği|Topic diversity']
    ]
  },
  rl: {
    has3D: true,
    cue3D: 'Sürükle: 3B döndür · +/−: Yakınlaş · ↺ veya 0 tuşu: Açıyı sıfırla · Kareye tıkla: İncele.|Drag: orbit 3D · +/−: zoom · ↺ or 0 key: reset view · Click tile: inspect.',
    cue2D: '2B ızgarada karelere tıkla; oklar öğrenilen en güçlü hareket yönünü gösterir.|Click tiles on the 2D grid; arrows show the strongest learned action.',
    legend: [
      ['●', '#0e8e6c', '#006752', 'Ajan robot|Agent robot'],
      ['⚑', '#2563eb', '#005a94', 'Hedef bayrağı|Goal flag'],
      ['★', '#d97706', '#b34900', 'Bonus yıldız|Bonus star'],
      ['▲', '#dc2626', '#663c7a', 'Tuzak cezası|Hazard penalty']
    ]
  },
  brain: {
    has3D: true,
    cue3D: 'Sürükle: 3B beyni döndür · +/−: Yakınlaş · ↺ veya 0 tuşu: Açıyı sıfırla · Topa tıkla: İncele.|Drag: orbit 3D brain · +/−: zoom · ↺ or 0 key: reset view · Click sphere: inspect.',
    cue2D: '2B karar haritasında renkli bölgeler ağın tahminini, sarı halkalar hataları gösterir.|In the 2D boundary map, shaded zones show predictions and amber rings mark errors.',
    legend: [
      ['●', '#1d57d6', '#005a94', 'Mavi sınıf (1)|Blue class (1)'],
      ['▲', '#e11d48', '#b34900', 'Mercan sınıf (0)|Coral class (0)'],
      ['◎', '#d97706', '#663c7a', 'Yanlış tahmin halkası|Error ring'],
      ['▬', '#059669', '#006752', 'Bağlantı gücü|Connection strength']
    ]
  },
  galaxy: {
    has3D: true,
    cue3D: 'Sürükle: 3B galaksiyi döndür · +/−: Yakınlaş · ↺ veya 0 tuşu: Açıyı sıfırla.|Drag: orbit 3D galaxy · +/−: zoom · ↺ or 0 key: reset view.',
    cue2D: '2B harita yukarıdan görünür. ✚ merkezdir. Yükseklik görünmez ama uzaklığa katılır.|The 2D map looks down from above. ✚ marks a centre. Height is hidden but counts towards distance.',
    legend: [
      ['●', '#0a7da6', '#005a94', 'Yıldız noktası|Star point'],
      ['✚', '#7c3aed', '#663c7a', 'Küme mıknatısı|Cluster centroid'],
      ['△', '#b45309', '#b34900', 'Yanlış alarm|False alarm'],
      ['□', '#6d28d9', '#663c7a', 'Kaçırılan yıldız|Missed star']
    ]
  },
  sound: {
    has3D: true,
    cue3D: 'Sürükle: 3B ses dağını döndür · +/−: Yakınlaş · Çift tık veya ↺: Açıyı sıfırla.|Drag: orbit 3D spectrogram · +/−: zoom · Double-click or ↺: reset view.',
    cue2D: '2B frekans grafiğinde soldaki sütunlar pes (bas), sağdaki sütunlar tiz sesleri gösterir.|In the 2D chart, left bars show low bass frequencies and right bars show high treble.',
    legend: [
      ['◀', '#2563eb', '#005a94', 'Pes / Bas (sol)|Low / Bass (left)'],
      ['■', '#059669', '#006752', 'Orta melodi|Mid melody'],
      ['▶', '#b5179e', '#663c7a', 'Tiz / İnce (sağ)|High / Treble (right)'],
      ['◫', '#64748b', '#475569', 'Filtrelenen bant|Filtered band']
    ]
  },
  diff: {
    has3D: true,
    cue3D: 'Sürükle: 3B heykeli 360° döndür · +/−: Yakınlaş · Çift tık veya ↺: Açıyı sıfırla.|Drag: orbit 3D sculpture · +/−: zoom · Double-click or ↺: reset view.',
    cue2D: '2B parçacık haritasında gürültü azaldıkça noktaların hedef yapıya yaklaşmasını izle.|In the 2D particle view, watch scattered dots converge into structure as noise drops.',
    legend: [
      ['✦', '#d9480f', '#b34900', 'Gürültü adımı|Noise step'],
      ['◆', '#2563eb', '#005a94', 'Netleşen yapı|Emerging shape'],
      ['◎', '#059669', '#006752', 'Tarife bağlılık|Prompt guidance'],
      ['↻', '#7c3aed', '#663c7a', 'Başlangıç numarası|Starting number']
    ]
  },
  detective: {
    has3D: true,
    cue3D: 'Sürükle: Sahneyi her açıdan incele · +/−: Yakınlaş · Çift tık veya ↺: Açıyı sıfırla.|Drag: inspect from any angle · +/−: zoom · Double-click or ↺: reset view.',
    cue2D: '2B inceleme çiziminde ışık ışınlarını, ayna eksenini ve etkinlik ritmini karşılaştır.|In the 2D diagram, compare light rays, mirror axis, and activity rhythm.',
    legend: [
      ['☀', '#d97706', '#b34900', 'Işık yönü|Light source'],
      ['▬', '#be123c', '#663c7a', 'Gölge / Yansıma|Shadow / Reflection'],
      ['✓', '#059669', '#006752', 'C2PA / Kanıt|C2PA / Evidence'],
      ['?', '#475569', '#212121', 'Kanıt yetersiz|Insufficient evidence']
    ]
  },
  fair: {
    has3D: true,
    cue3D: 'Sürükle: 3B Adalet Terazisini döndür · +/−: Yakınlaş · Çift tık veya ↺: Açıyı sıfırla.|Drag: orbit 3D Justice Scale · +/−: zoom · Double-click or ↺: reset view.',
    cue2D: '2B terazi çubuğu iki grup arasındaki yüzde puan farkına göre eğilir.|The 2D scale beam tilts according to the percentage-point gap between groups.',
    legend: [
      ['●', '#1666b4', '#005a94', 'Grup A / Parlak|Group A / Bright'],
      ['▲', '#9333ea', '#b34900', 'Grup B / Loş|Group B / Dim'],
      ['⚖', '#059669', '#006752', 'Adil denge|Fair balance'],
      ['⛨', '#475569', '#212121', 'Gizlilik & denetim|Privacy & oversight']
    ]
  },
  swarm: {
    has3D: true,
    cue3D: 'Sürükle: 3B Eko-Adayı döndür · +/−: Yakınlaş · Çift tık veya ↺: Açıyı sıfırla.|Drag: orbit 3D Eco-Island · +/−: zoom · Double-click or ↺: reset view.',
    cue2D: '2B ada haritasında kırmızı halkalar fırtınayı, kesikli çemberler kaçınma payını gösterir.|In the 2D island map, red circles mark storms and dashed rings show avoidance margins.',
    legend: [
      ['▲', '#2563eb', '#005a94', 'Kurtarma dronu|Rescue drone'],
      ['◎', '#dc2626', '#b34900', 'Fırtına bölgesi|Storm hazard'],
      ['⚑', '#a16207', '#663c7a', 'Acil işaretçi|Emergency beacon'],
      ['✓', '#059669', '#006752', 'Kurtarılan hedef|Rescued beacon']
    ]
  }
};
