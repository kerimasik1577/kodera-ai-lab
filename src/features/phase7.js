// A lab may open in its core task, a discovery workspace, or a specific activity.
const k7Weeks = Academy.weeks;
const k7Activity = Academy.activity;
const k7LanguageMission = Academy.languageMission;
const k7Workspace = Academy.workspace;
function k7UseWorkspace(lab,state,update,discovery,mission,tab) {
  // Only reset the workspace on entry. Mid-task moves to a test/report are intentional.
  x.useLayoutEffect(()=>{
    if(discovery || mission<0 || mission>5) return;
    const patch=k7Workspace(lab,state,mission);
    if(Object.keys(patch).some(k=>(state[k]??0)!==patch[k])) update(patch);
  },[lab,tab]);
}
function K7Return({lab,state,mission,select}) {
  if(lab>2 || state.training || state.sorting) return null;
  const start=k7Workspace(lab,state,mission);
  if(Object.keys(start).every(k=>(state[k]??0)===start[k]))return null;
  return x.createElement('button',{type:'button',className:'btn',onClick:()=>select(mission)},
    G('Görevin başladığı ekrana dön|Return to task start'));
}
function k7UseActivity(kind) {
  const {activity}=pd();
  const active=activity===kind;
  x.useLayoutEffect(()=>{
    if(!active)return;
    const target=document.querySelector(kind==='trail'?'.kj-head':'.kp-header');
    target?.focus({preventScroll:true});
    target?.scrollIntoView({block:'center',behavior:typeof k6Reduced==='function'&&k6Reduced()?'instant':'smooth'});
  },[active]);
  return active;
}
function k7Recommendation(item,user) {
  const lab=item.labIdx,slug=ff[lab];
  if(item.id.startsWith('rec-p4-'))return {path:slug+'/practice'};
  if(/^rec-(p3|hints)-/.test(item.id))return {path:slug+'/trail'};
  const marks=user.labs[lab].marks||{};
  const mapped=window.__KODERA_P5_OUTCOME_MAP__?.[lab]?.find(v=>v.id===item.outcomeId)?.marks;
  const pool=item.id.startsWith('rec-outcome-')&&mapped?.length?mapped:[0,1,2,3];
  const mission=pool.find(i=>!marks[i])??pool[0];
  return {path:Academy.missionPath(lab,mission),mission};
}

// Static Pages supports separate views, not authentication. Existing school roles
// still come from the school service. A plain #teacher never opens the staff view.
function k7Staff() {
  if(xu)return Su?.role==='teacher';
  return new URLSearchParams(location.search).get('view')==='teacher'||
    document.documentElement.dataset?.edition==='teacher';
}
function k7Route(route) {
  if(route==='teacher'&&!k7Staff()) return 'home';
  return route;
}
function k7PackPath(){
  return k7Staff()?'samples/teaching.js':'samples/learning.js';
}
function k7Order(items){
  return items.slice().sort((a,b)=>k7Weeks.indexOf(a.labIdx)-k7Weeks.indexOf(b.labIdx));
}

// Keep the language of the task, speech and buttons in sync with the actual renderer.
// Multiple stages may coexist in a duel. A 2D fallback ends when its stage unmounts.
const k7Fallbacks=new Set();
function k7UseFallback(failed){
  const {redraw}=pd();
  x.useLayoutEffect(()=>{
    if(!failed)return;
    const marker={};
    k7Fallbacks.add(marker);
    if(k7Fallbacks.size===1)redraw(false);
    return ()=>{k7Fallbacks.delete(marker);if(!k7Fallbacks.size)redraw(false)};
  },[failed]);
}
function k7FlatView(){return k6Flat()||k7Fallbacks.size>0}
function k7FlatCopy(s){
  if(typeof s!=='string')return s;
  return s.replace(/3B dağın/g,'grafiğin').replace(/3D mountain/gi,'chart')
    .replace(/3B tepeyi/g,'grafiği').replace(/3B tepe/g,'grafik')
    .replace(/3D hill/gi,'plot').replace(/3B ışık dalga[^.!|]*/g,'hata değerini izle')
    .replace(/100 adım eğit ve 3B bükülmeyi izle/g,'100 adım eğit ve doğruluğa bak')
    .replace(/Train 100 steps & watch 3D[^|]*/g,'Train 100 steps and check accuracy')
    .replace(/\bin 3D\b/g,'in 2D').replace(/\b3D\b/g,'2D').replace(/\b3B\b/g,'2B');
}
function k7LabText(s,lang){
  return G(k7FlatView()?k7FlatCopy(s):s,lang);
}
function k7MapStory(p){
  let value=p.storyText||'';
  if(p.kind==='det'){
    if(value.includes('parkı döndür'))return G('Güneşin yerine bak. İki gölgenin yönünü karşılaştır. Görünmeyen ayrıntıları tahmin etme.|Locate the sun. Compare the two shadow directions. Do not guess hidden details.');
    if(value.includes('Ayna Odasını döndür'))return G('Ortadaki çizgi aynadır. Eşleştirme kılavuzuyla yalnızca görünen şekilleri ve renkleri karşılaştır.|The center line is the mirror. Use the matching guide to compare visible shapes and colours only.');
    if(value.includes('sahneyi döndür'))return G('Çizimi ve paylaşım notunu incele. Gördüğün somut ipuçları hangi kararı destekliyor?|Read the diagram and post note. Which decision do the observable clues support?');
    if(!value && typeof detSceneDescription==='function')return detSceneDescription(p);
  }
  if(p.kind==='gal'&&p.onDropStar)return G('Haritaya dokun veya ok tuşlarıyla konumu seçip “Nokta ekle”ye bas. X sağa sola, Z yukarı aşağı taşır. Y, görünmeyen yüksekliği değiştirir ve uzaklığı etkiler.|Tap the map or use arrow keys and “Add point”. X moves across, Z moves up and down. Y changes height, which affects distance even though it is hidden.');
  if(p.kind==='nn'){
    if(p.onTerrainClick)return G('Renk seç. X ve Y değerlerini değiştirip “Nokta ekle”ye bas.|Choose a color, set X and Y and press “Add point”.');
    if(/tepe|vadi|[3]B|[3]D|dağ/.test(value))return G('Sarı halkalar yanlış tahminleri gösterir. Eğitimden sonra doğruluk oranını ve halkaların sayısını karşılaştır.|Yellow rings mark mistakes. Compare accuracy and ring counts after training.');
  }
  if(p.kind==='snd'&&p.showFilter&&!value)return G('Gri bantlar filtrelendi. “Uğultuyu azalt” ve “Cızırtıyı azalt” kaydırıcılarını ayarlayıp korunan melodi ile netliğe bak.|Gray bars are filtered out. Adjust “Reduce rumble” and “Reduce hiss” and compare melody kept vs clarity.');
  if(p.kind==='snd'&&/dağ|mountain/i.test(value))return G('Frekans dağılımında sol kalın, orta merkez, sağ ince bölgedir. En yüksek sütunun hangi bölgede olduğuna bak.|In the frequency distribution, left is low, center is mid, and right is high. Find which region holds the tallest bar.');
  return G(k7FlatCopy(value));
}
function k7GuideSteps(guide,mission){
  const steps=koderaStartGuides[guide]?.[mission];
  if(!steps||!k7FlatView())return steps;
  const flat=steps.map(k7FlatCopy);
  const first={
    'galaxy-4':'Haritaya dokun veya “Nokta ekle” ile 6 yeni yıldız oluştur.|Tap the map or use “Add point” to place 6 new stars.',
    'brain-4':'Renk seç. X ve Y değerlerini ayarlayıp “Nokta ekle” ile iki renkte toplam en az 4 nokta ekle.|Choose a color, set X and Y and use “Add point” for at least 4 points across both colors.',
    'brain-2':'“Örnek seç” listesinden bir nokta seç. “İleri geçiş”e bas.|Pick a point in “Select sample”. Press “Forward pass”.',
    'detective-1':'A vakasını aç. Ortadaki ayna çizgisinin iki tarafını karşılaştır.|Open case A. Compare both sides of the mirror line.'
  }[guide+'-'+mission];
  if(first)flat[0]=first;
  if(guide==='brain'&&mission===0)flat[1]='Sarı halkaları say. Gerekirse “+10 adım”ı dene.|Count yellow rings. Try “+10 steps” if needed.';
  if(guide==='swarm'&&mission===1)flat[1]='Kaçınma yarıçapını artır. Çarpışma sayısına bak.|Increase the avoidance radius. Check the collision count.';
  return flat;
}
function k7Missions(idx){
  if(!k7FlatView())return koderaMissionCopy[idx];
  return koderaMissionCopy[idx].map(([title,original,question,hint],i)=>{
    const steps=k7GuideSteps(ff[idx],i);
    const spoken=steps?[0,1].map(lang=>steps.map(s=>G(s,lang)).join(' ')).join('|'):original;
    return [title,spoken,k7FlatCopy(question),k7FlatCopy(hint)];
  });
}
