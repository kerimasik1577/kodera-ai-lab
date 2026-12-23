'use strict';
const staff=/*STAFF*/false;
const labs=/*LABS*/[];
const $=selector=>document.querySelector(selector);
const main=$('#main'),modal=$('#modal'),nav=$('#nav');
let en=localStorage.getItem('kodera-lang')==='en';
const t=(tr,english)=>en?english:tr;
const pair=label=>label.split('|')[en?1:0];
const escapeHTML=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const labName=id=>id<0?t('Ana ekran','Home'):pair(labs.find(l=>l.slot===id).name);
const taskName=(id,n)=>id<0?'':pair(labs.find(l=>l.slot===id).tasks[n]);
const locationText=(id,n)=>id<0?labName(id):labName(id)+' · '+(n+1);
const fmt=key=>key.match(/.{1,5}/g).join('-');
let flashTimer;
function flash(message){
  clearTimeout(flashTimer);
  $('#status').textContent=message;
  flashTimer=setTimeout(()=>$('#status').textContent='',4800);
}
function showError(error){
  const target=modal.open?modal.querySelector('.error'):main.querySelector('.error');
  if(target)target.textContent=error.message;
  else flash(error.message);
}
async function api(url,method='GET',body){
  const result=await fetch('/api/'+url,{method,headers:{'Content-Type':'application/json'},
    body:body&&JSON.stringify(body),cache:'no-store',signal:AbortSignal.timeout(14000)});
  if(!result.ok){
    if(result.status===401&&staff)throw Error(t('Oturumun sona erdi. Sayfayı yenileyerek tekrar giriş yap.','Sign in again by refreshing the page.'));
    if(result.status===401)throw Error(t('Sınıf kodunu ve anahtarını kontrol et. Gerekirse öğretmeninden yeni bir anahtar iste.','Check your code and key or ask your teacher for a new key.'));
    if(result.status===409)throw Error(t('Sınıf değişmiş veya kapasite dolmuş olabilir. Güncel sınıfı kontrol et.','Check the class for changes or capacity limits.'));
    throw Error(t('İşlem tamamlanamadı. Bilgileri ve bağlantını kontrol et.','Check your details and connection.'));
  }
  return result.json();
}
function dialog(title,html){
  modal.innerHTML='<div class="line"><h2 id="modalTitle">'+escapeHTML(title)+'</h2><button id="close">'+t('Kapat','Close')+'</button></div><div class="stack">'+html+'<div class="error" role="alert"></div></div>';
  $('#close').onclick=()=>modal.close();
  if(!modal.open)modal.showModal();
}
modal.onclose=()=>modal.replaceChildren();
function form(id,action){
  $(id).onsubmit=async e=>{
    e.preventDefault();
    const f=e.currentTarget,button=f.querySelector('[type="submit"]');
    if(button.disabled)return;
    button.disabled=true;
    const error=(modal.open?modal:main).querySelector('.error');
    if(error)error.textContent='';
    try{await action(Object.fromEntries(new FormData(f)))}
    catch(err){showError(err)}
    finally{button.disabled=false}
  };
}
function entry(){
  main.innerHTML=`<div class="entry"><section class="stack">
  <div class="over">${t('Öğrenci girişi','Student sign-in')}</div>
  <h1>${t('Sınıfına katıl','Join your class')}</h1>
  <p>${t('Öğretmeninin verdiği karttaki iki bilgiyi gir. Kendi adını veya e-postanı yazmana gerek yok.','Use the two codes on your card. No name or email is needed.')}</p>
  <form class="stack" id="join" autocomplete="off">
    <label>${t('Sınıf kodu','Class code')}<input name="code" placeholder="K7AB24" required maxlength="8" autocapitalize="characters" spellcheck="false"></label>
    <label>${t('Kişisel anahtar','Your private key')}<input name="key" type="password" placeholder="${t('Kartındaki 20 karakter','20 characters from your card')}" required maxlength="28" autocomplete="off" spellcheck="false"></label>
    <div class="error" role="alert"></div>
    <button class="primary" type="submit">${t('Derse katıl','Join lesson')}</button>
  </form>
  <p class="muted">${t('Sınıf numaran, ilerlemen, yanıt sonuçların ve yardım isteklerin öğretmeninle paylaşılır. Ortak bilgisayarda dersten sonra çıkış yap.','Your seat number, progress, results and help requests are shared with your teacher. Sign out on a shared device.')}</p>
  <footer><a href="https://kerimasik1577.github.io/kodera-ai-lab/">${t('Sınıf kodum yok, bireysel çalışacağım','Continue without a class')}</a></footer>
  </section><aside>${$('#art').innerHTML}<h2>${t('Koda ile keşfet','Explore with Koda')}</h2><p>${t('12 laboratuvar · 72 görev','12 labs · 72 missions')}</p></aside></div>`;
  if(location.search.includes('expired'))$('.error').textContent=t('Oturum sona erdi. Tekrar giriş yap.','Session ended. Sign in again.');
  form('#join',async data=>{await api('join','POST',data); location.replace('/lab')});
}
let selected='',snapshot,rooms=[],generation=0;
const roomUrl=()=> 'rooms/'+selected;
function newClass(){
  dialog(t('Yeni sınıf','New class'),`<form id="newClass" class="stack">
    <label>${t('Sınıf adı','Class name')}<input required maxlength="40" name="label" placeholder="7A" autofocus></label>
    <p>${t('Sınıf adına kişisel bilgi ekleme. Her öğrenci kendi giriş kartını kullanacak.','Keep personal information out of the class name. Each student will receive a separate card.')}</p>
    <button class="primary" type="submit">${t('Sınıf oluştur','Create class')}</button></form>`);
  form('#newClass',async data=>{
    const created=await api('rooms','POST',data);
    modal.close();await dashboard(created.id);
  });
}
function showTickets(tickets,room){
  dialog(t('Öğrenci kartları','Student cards'),`<div class="line noprint"><p>${t('Anahtarlar yalnızca şimdi gösterilir. Yazdır ve her öğrenciye sadece kendi kartını ver. Kaybolan kartı yenileyebilirsin.','Keys are shown once. Print the cards and give each student only their own. You can replace lost cards.')}</p>
    <button id="print" class="primary">${t('Kartları yazdır','Print cards')}</button></div>
    <div>${tickets.map(item=>`<article class="ticket">
      <div class="line"><b>Kodera · ${escapeHTML(room.label)} · ${item.alias}</b><strong>${t('Sınıf','Class')} <code>${room.code}</code></strong></div>
      <small>${escapeHTML(location.origin)}</small>
      <div>${t('Özel anahtar','Private key')} <code>${fmt(item.key)}</code></div>
    </article>`).join('')}</div>`);
  $('#print').onclick=()=>window.print();
}
function addSeats(){
  const room=snapshot.room,available=Math.min(40,60-snapshot.seats.length);
  dialog(t('Öğrenci ekle','Add students'),`<form class="stack" id="seats">
    <label>${t('Kaç öğrenci eklenecek?','How many students?')}<input name="count" type="number" value="1" min="1" max="${available}" required></label>
    <p>${t('Ad ve e-posta toplama. Her öğrenci için ayrı bir numara ve anahtar oluşturulur. Bir sınıfta en çok 60 öğrenci olabilir.','Each student gets a separate number and key without a name or email. Up to 60 students per class.')}</p>
    <button class="primary" type="submit">${t('Giriş kartı oluştur','Create sign-in cards')}</button></form>`);
  form('#seats',async data=>{
    const {tickets}=await api(roomUrl()+'/seats','POST',{count:Number(data.count)});
    showTickets(tickets,room);
    await refresh();
  });
}
function removeRoom(){
  const room=snapshot.room;
  dialog(t('Sınıfı sil','Delete class'),`<form id="remove" class="stack">
  <p>${t('Bu sınıf ve tüm öğrenci kayıtları kalıcı olarak silinecek. Onaylamak için sınıf kodunu yaz.','All its students and records will be deleted permanently. Enter the class code to confirm.')}</p>
  <label>${room.code}<input name="code" autocomplete="off" required pattern="${room.code}"></label>
  <button type="submit" class="warn">${t('Kalıcı olarak sil','Permanently delete')}</button></form>`);
  form('#remove',async data=>{await api(roomUrl(),'DELETE',data);modal.close();await dashboard()});
}
function seatDetails(seat){
  const room=snapshot.room;
  const change=data=>api(roomUrl()+'/seats/'+seat.id,'PUT',data);
  const wrong=seat.labs.filter(l=>l.wrong.length);
  const difficulty=seat.issues.map(v=>escapeHTML(taskName(v.lab,v.task))+' · '+v.count+' '+t('hatalı deneme','incorrect attempts')+(v.solved?' ✓':''));
  const detail=seat.labs.map(l=>`<div>${escapeHTML(labName(l.lab))} · ${l.completed.length}/6 ${l.trail?t(' · Deney ✓',' · Experiment ✓'):''}${l.practice?t(' · Uygulama ✓',' · Practice ✓'):''}</div>`).join('');
  dialog(seat.alias+' · '+room.label,`
    ${seat.help?`<div class="pill help">${t('Yardım istiyor','Needs help')} · ${escapeHTML(locationText(seat.helpLab,seat.helpTask))}</div>`:''}
    <div><h3>${t('Görevlerdeki hatalar','Task errors')}</h3>
    <p>${difficulty.join('<br>')||t('Kayıtlı hatalı deneme yok.','No recorded incorrect attempts.')}</p></div>
    <div><h3>${t('Son yanıtı yanlış olan sorular','Questions still incorrect')}</h3>
    <p>${wrong.map(l=>escapeHTML(labName(l.lab))+' · '+l.wrong.map(i=>i+1).join(', ')).join('<br>')||t('Yok','None')}</p></div>
    <details><summary>${t('Laboratuvar ilerlemesi','Progress by lab')}</summary>${detail||'—'}</details>
    <form id="reply" class="stack">
    <label>${t('Öğrenciye kısa ipucu','Send a short hint')}<textarea rows="2" name="reply" maxlength="220" required placeholder="${t('Kişisel bilgi yazma.','Avoid personal information.')}">${escapeHTML(seat.reply)}</textarea></label>
    <button type="submit" class="primary">${t('İpucunu gönder','Send hint')}</button></form>
    <div class="actions"><button id="renew">${t('Yeni kart ver','Replace card')}</button>
    <button id="block" class="warn">${seat.active?t('Erişimi durdur','Block access'):t('Erişimi aç','Allow access')}</button></div>`);
  form('#reply',async data=>{
    await change({action:'answer',reply:data.reply});modal.close();flash(t('İpucu gönderildi.','Hint sent.'));await refresh()
  });
  $('#renew').onclick=async()=>{
    if(!confirm(t('Eski anahtar ve oturum kapanacak. Yeni kart verilsin mi?','Revoke the old key and session and issue a new card?')))return;
    try{showTickets([await change({action:'renew'})],room);await refresh()}catch(e){showError(e)}
  };
  $('#block').onclick=async()=>{
    try{await change({action:seat.active?'block':'allow'});modal.close();await refresh()}catch(e){showError(e)}
  };
}
function lessonChoices(room){
  const select=$('#lab'),task=$('#mission');
  select.value=String(room.lab);
  function tasks(){
    task.innerHTML=labs.find(l=>l.slot===Number(select.value)).tasks.map((v,i)=>`<option value="${i}">${i+1}. ${escapeHTML(pair(v))}</option>`).join('');
  }
  tasks();task.value=String(room.task);select.onchange=tasks;
  $('#policy').value=room.policy;
}
function board(room){
  $('#board').innerHTML=`<div class="panel stack">
    <div class="line"><h2>${t('Ders yönetimi','Lesson controls')}</h2>
      <span>${t('Sınıf kodu','Class code')} <b class="code">${room.code}</b></span></div>
    <form id="assign" class="taskform">
      <label>${t('Laboratuvar','Lab')}<select id="lab" name="lab">${labs.map((v,i)=>`<option value="${v.slot}">${i+1}. ${escapeHTML(pair(v.name))}</option>`).join('')}</select></label>
      <label>${t('Görev','Task')}<select name="task" id="mission"></select></label>
      <label>${t('Erişim','Access')}<select name="policy" id="policy">
      <option value="free">${t('Tüm laboratuvarlar','All labs')}</option><option value="focus">${t('Yalnız seçilen laboratuvar','Only this lab')}</option><option value="paused">${t('Derse ara ver','Pause class')}</option></select></label>
      <button type="submit" class="primary">${t('Sınıfa uygula','Apply to class')}</button>
    </form><p id="current" class="muted"></p>
  </div>
  <div id="summary" class="banner"></div>
  <section class="panel stack">
  <div class="line"><div><h2>${t('Öğrenciler','Students')}</h2><span class="muted" id="last"></span></div>
    <button id="add" class="primary">+ ${t('Öğrenci ekle','Add students')}</button></div>
  <div id="list" class="report"></div>
  <details><summary>${t('Kayıtlar ve sınıf ayarları','Data and class settings')}</summary>
  <div class="stack"><p>${t('Yalnızca sınıf numarası, son etkinlik, öğrenme sonuçları, yardım istekleri ve öğretmen ipuçları sınıf hizmetinde saklanır. Kişisel notlar, görseller ve proje metinleri aktarılmaz. Sınıfı silmek kayıtları da siler.','The classroom stores seat numbers, latest activity, learning outcomes, requests and hints. Private notes, images and project text are excluded. Deleting a class removes its records.')}</p>
  <div><button class="warn" id="delete">${t('Sınıfı sil','Delete class')}</button></div></div></details></section>`;
  lessonChoices(room);
  $('#add').onclick=addSeats;$('#delete').onclick=removeRoom;
  form('#assign',async data=>{
    const updated=await api(roomUrl(),'PUT',{lab:+data.lab,task:+data.task,policy:data.policy,revision:snapshot.room.revision});
    lessonChoices(updated);
    flash(t('Ders ayarları gönderildi.','Lesson updated.'));await refresh()
  });
}
function roster({room,seats,now}){
  const online=seat=>seat.active&&now-seat.seen<25000;
  const waiting=seat=>seat.help&&seat.active;
  const completed=seat=>seat.labs.some(l=>l.lab===room.lab&&l.completed.includes(room.task));
  const labels=[t('Öğrenci','Student'),t('Durum','Status'),t('Çalıştığı görev','Current task'),t('Tamamlanan','Done'),t('Doğru yanıt','Correct'),t('Görev hatası','Task errors'),''];
  $('#current').textContent=room.policy==='paused'?t('Derse ara verildi.','Class paused.'):
    t('Şu an · ','Now · ')+labName(room.lab)+' · '+taskName(room.lab,room.task)+' · '+(room.policy==='focus'?t('Tek laboratuvar','One lab'):t('Serbest erişim','All labs'));
  $('#last').textContent=t('Son güncelleme ','Last updated ')+new Date(now).toLocaleTimeString(en?'en-GB':'tr-TR');
  $('#summary').innerHTML=[ [seats.length,t('Öğrenci','Students')],[seats.filter(online).length,t('Çevrim içi','Online')],
    [seats.filter(completed).length,t('Görevi bitiren','Task completed')],[seats.filter(waiting).length,t('Yardım isteyen','Need help')]]
    .map(([n,label])=>`<div><b>${n}</b><span>${label}</span></div>`).join('');
  $('#add').disabled=seats.length>=60;
  const rows=seats.slice().sort((a,b)=>Number(!!waiting(b))-Number(!!waiting(a))).map(seat=>{
    const state=!seat.active?t('Erişim kapalı','Blocked'):waiting(seat)?t('Yardım istiyor','Needs help'):online(seat)?t('Çevrim içi','Online'):t('Çevrim dışı','Offline');
    const values=[seat.alias,`<span class="pill ${waiting(seat)?'help':online(seat)?'online':''}">${state}</span>`,
      escapeHTML(locationText(seat.lab,seat.task)),(seat.core+seat.extra)+'/72',seat.correct+'/'+seat.answered,
      seat.issues.reduce((sum,i)=>sum+i.count,0),`<button data-seat="${seat.id}">${t('İncele','Review')}</button>`];
    return '<tr>'+values.map((v,i)=>`<td data-label="${labels[i]}">${v}</td>`).join('')+'</tr>';
  }).join('');
  const list=$('#list');
  const html=seats.length?'<table><thead><tr>'+labels.map(v=>'<th>'+v+'</th>').join('')+'</tr></thead><tbody>'+rows+'</tbody></table>':
    `<div class="empty"><h3>${t('İlk giriş kartlarını oluştur','Create your first sign-in cards')}</h3>
    <p>${t('Öğrenci ekle düğmesini kullan. Kartları dağıttığında öğrenciler buradan takip edilebilir.','Select Add students. Distribute the cards to start tracking your class.')}</p></div>`;
  if(list.innerHTML!==html)list.innerHTML=html;
  list.onclick=e=>{const id=e.target.dataset.seat;if(id)seatDetails(seats.find(s=>s.id===id))};
}
async function refresh(){
  if(!selected)return;
  const n=++generation;
  const data=await api(roomUrl());
  if(n!==generation||selected!==data.room.id)return;
  if(snapshot?.room.id!==selected)board(data.room);
  else if(snapshot.room.revision!==data.room.revision)lessonChoices(data.room);
  snapshot=data;
  roster(data);
}
async function dashboard(initial){
  rooms=(await api('rooms')).rooms;
  selected=initial||rooms[0]?.id||'';
  snapshot=null;
  main.innerHTML=`<div class="stack">
  <div class="headline"><h1>${t('Sınıflarım','My classes')}</h1>
  <div class="actions">${rooms.length?`<select id="room" aria-label="${t('Sınıf seç','Select class')}">${rooms.map(r=>`<option value="${r.id}">${escapeHTML(r.label)}</option>`).join('')}</select>`:''}
  <button id="new">+ ${t('Yeni sınıf','New class')}</button></div></div>
  <div class="error" role="alert"></div>
  <div id="board" class="stack">${selected?t('Sınıf yükleniyor…','Loading class…'):`<section class="panel stack">
  <h2>${t('İlk sınıfını oluştur','Create your first class')}</h2>
  <p>${t('Sınıfına bir ad ver, öğrencilere özel giriş kartlarını dağıt ve ilk görevi seç. Öğrenciler derse katıldıkça ilerlemelerini bu ekranda göreceksin.','Name your class, hand out individual sign-in cards and select a task. Progress will appear here as students join.')}</p>
  <div><button id="start" class="primary">${t('Sınıf oluştur','Create class')}</button></div></section>`}</div></div>`;
  $('#new').onclick=newClass;
  if(!selected){$('#start').onclick=newClass;return}
  $('#room').value=selected;
  $('#room').onchange=async e=>{
    selected=e.target.value;snapshot=null;$('#board').textContent=t('Yükleniyor…','Loading…');
    try{await refresh()}catch(err){showError(err)}
  };
  await refresh();
}
document.documentElement.lang=en?'en':'tr';
nav.innerHTML=`<button id="lang">${en?'TR':'EN'}</button>`+
  (staff?`<a href="/">${t('Öğrenci girişi','Student sign-in')}</a><a target="_top" href="/signout-with-chatgpt?return_to=/">${t('Çıkış','Sign out')}</a>`:
    `<a class="button" target="_top" href="/teacher">${t('Öğretmen girişi','Teacher sign-in')}</a>`);
$('#lang').onclick=()=>{localStorage.setItem('kodera-lang',en?'tr':'en');location.reload()};
if(staff){
  document.title=t('Sınıflarım','My classes')+' · Kodera AI Lab';
  dashboard().catch(showError);
  setInterval(()=>{if(!document.hidden&&selected)refresh().catch(()=>{if($('#last'))$('#last').textContent=t('Bağlantı kesildi, yeniden deneniyor.','Connection lost. Retrying.')})},5000);
}else entry();
