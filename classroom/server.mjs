// Teacher identity is supplied by the hosting platform, never by browser JSON.
// Student access is a revocable capability for a single pseudonymous seat.
const hours=8, cookieName='__Host-kodera-seat';
const noCache={'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff',
  'Referrer-Policy':'no-referrer','X-Frame-Options':'DENY',
  'Content-Security-Policy':"default-src 'self'; script-src 'self' 'unsafe-inline' blob:; style-src 'self' 'unsafe-inline'; img-src 'self' data: https: blob:; media-src https: blob: data:; worker-src 'self' blob:; connect-src 'self' blob: data: https:; object-src 'none'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'"};
const alphabet='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
function random(size) {
  return Array.from(crypto.getRandomValues(new Uint8Array(size)),n=>alphabet[n&31]).join('');
}
async function digest(value) {
  const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(value));
  return Array.from(new Uint8Array(bytes),n=>n.toString(16).padStart(2,'0')).join('');
}
const keyValue=s=>String(s??'').toUpperCase().replace(/[\s-]/g,'');
const seatLabel=number=>'K'+String(number).padStart(2,'0');
const json=(data,status=200,headers={})=>Response.json(data,{status,headers:{...noCache,...headers}});
const page=text=>new Response(text,{headers:{...noCache,'Content-Type':'text/html; charset=utf-8'}});
const redirect=path=>new Response(null,{status:303,headers:{...noCache,Location:path}});
const cookie=value=>({'Set-Cookie':cookieName+'='+value+'; Secure; HttpOnly; SameSite=Strict; Path=/; Max-Age='+(value?hours*3600:0)});
function requireValue(value,status=400) {
  if(!value) throw json({error:status},status);
}
function integer(n,min,max) {
  requireValue(Number.isInteger(n)&&n>=min&&n<=max);
  return n;
}
function cleanText(v,max) {
  requireValue(typeof v==='string' && v.trim().length>0 && v.length<=max && !/[\u0000-\u001f<>]/.test(v));
  return v.trim();
}
async function payload(req,url) {
  requireValue(req.headers.get('Origin')===url.origin,403);
  requireValue(req.headers.get('Content-Type')?.split(';')[0]==='application/json',415);
  requireValue(Number(req.headers.get('Content-Length')||0)<=32768,413);
  const raw=await req.text();
  requireValue(raw.length<=32768,413);
  let data;
  try {data=JSON.parse(raw)} catch {throw json({error:400},400)}
  requireValue(data && typeof data==='object' && !Array.isArray(data));
  return data;
}
function roomInfo(row) {
  return {label:row.label,lab:row.lab,task:row.task,policy:row.policy,revision:row.revision};
}
function teacherRoom(row) {
  return {...roomInfo(row),id:row.id,code:row.code};
}

// Only accept learning evidence, never the student object, names, files, raw
// text answers or arbitrary keys. Marks and counters cannot be rolled back.
function combine(old,delta,room,now) {
  requireValue(Array.isArray(delta)&&delta.length<=12);
  for(const item of delta) {
    requireValue(item && typeof item==='object');
    const lab=integer(item.lab,0,11);
    requireValue(room.policy==='free'||lab===room.lab,403);
    const state=old[lab]??={marks:{},attempts:{},errors:{},extras:[],trail:false,practice:false};
    requireValue(Array.isArray(item.done)&&item.done.length<=6);
    for (const n of item.done)state.marks[integer(n,0,5)]??=now;
    for(const [key,attempt] of Object.entries(item.quiz??{})) {
      const q=integer(Number(key),0,11);
      requireValue(String(q)===key && attempt);
      const prev=state.attempts[q];
      const n=integer(attempt.n,1,1000000);
      if(!prev||n>prev.n) state.attempts[q]={
        n,first:prev?.first??integer(attempt.first,0,2),last:integer(attempt.last,0,2),
        ts:now,firstTs:prev?.firstTs??now,wrongN:Math.max(prev?.wrongN??0,integer(attempt.wrongN,0,n))
      };
    }
    for(const [key,v] of Object.entries(item.errors??{})) {
      const task=integer(Number(key),0,5);
      requireValue(String(task)===key);
      state.errors[task]=Math.max(state.errors[task]??0,integer(v,0,1000000));
    }
    requireValue(item.extras===undefined || (Array.isArray(item.extras)&&item.extras.length<=4));
    for(const n of item.extras??[]) {
      const max=[2,3,3][lab]??-1;
      if(!state.extras.includes(integer(n,0,max)))state.extras.push(n);
    }
    state.trail ||= item.trail===true;
    if(typeof item.practice==='boolean')state.practice=item.practice;
    if(item.mission!==undefined) state.mission=integer(item.mission,0,5);
  }
  return old;
}
function summary(seat) {
  const progress=JSON.parse(seat.progress);
  let core=0,extra=0,answered=0,correct=0,trails=0,practices=0;
  const issues=[],labs=[];
  for(const [i,p] of Object.entries(progress)) {
    const completed=Object.keys(p.marks).map(Number);
    for(const m of completed) m<4?core++:extra++;
    const wrong=[];
    for(const [q,a] of Object.entries(p.attempts)) {
      answered++;
      if(a.last===0)correct++;
      else wrong.push(Number(q));
    }
    for(const [m,count] of Object.entries(p.errors)) {
      if(count>0)issues.push({lab:Number(i),task:Number(m),count,solved:completed.includes(Number(m))});
    }
    if(p.trail)trails++;
    if(p.practice)practices++;
    labs.push({lab:Number(i),completed,wrong,trail:p.trail,practice:p.practice});
  }
  return {id:seat.id,alias:seatLabel(seat.number),active:!!seat.active,seen:seat.seen,
    lab:seat.lab,task:seat.task,help:seat.help,helpLab:seat.help_lab,helpTask:seat.help_task,
    reply:seat.reply,core,extra,answered,correct,trails,practices,issues,labs};
}
export function createService({landing,teacher,labPage}){
  async function handle(req,env) {
    const url=new URL(req.url),path=url.pathname,method=req.method;
    const owner=req.headers.get('oai-authenticated-user-id');
    const sql=(query,...values)=>values.length?env.DB.prepare(query).bind(...values):env.DB.prepare(query);
    const at=Date.now();
    if(method==='GET'&&path==='/')return page(landing);
    if(method==='GET'&&path==='/teacher')return owner?page(teacher):redirect('/signin-with-chatgpt?return_to=%2Fteacher');
    if(method==='GET'&&path==='/robots.txt')return new Response('User-agent: *\nDisallow: /');
    if(method==='GET'&&/^\/samples\/(art|tile)-\d+\.webp$/.test(path))
      return redirect('https://kerimasik1577.github.io/kodera-ai-lab'+path);
    if(!path.startsWith('/api/')&&path!=='/lab')return json({error:404},404);
    const body=method==='GET'?{}:await payload(req,url);
    if(path==='/api/join'&&method==='POST') {
      const code=keyValue(body.code),key=keyValue(body.key);
      requireValue(code.length===6&&key.length===20,401);
      const token=random(40);
      const seat=await sql(`UPDATE seats SET session_hash=?,expiry=?,seen=?,lab=-1
        WHERE active=1 AND key_hash=? AND room=(SELECT id FROM rooms WHERE code=?)
        RETURNING id`,await digest(token),at+hours*3600000,at,await digest(key),code).first();
      requireValue(seat,401);
      return json({ok:true},200,cookie(token));
    }
    if(path==='/lab'||path.startsWith('/api/student')) {
      const raw=(req.headers.get('Cookie')||'').split(/;\s*/).find(s=>s.startsWith(cookieName+'='))?.slice(cookieName.length+1);
      const session=raw?.length===40?await digest(raw):'';
      const row=session&&await sql(`SELECT s.*,r.label,r.lab AS assigned,r.task AS target,r.policy,r.revision
        FROM seats s JOIN rooms r ON r.id=s.room
        WHERE s.session_hash=? AND s.expiry>? AND s.active=1`,session,at).first();
      if(path==='/lab'&&method==='GET')return row?page(labPage):redirect('/?expired=1');
      if(path==='/api/student/leave'&&method==='POST') {
        if(row)await sql('UPDATE seats SET session_hash=NULL,expiry=0,seen=0 WHERE session_hash=?',session).run();
        return json({ok:true},200,cookie(''));
      }
      requireValue(row,401);
      const room=roomInfo({...row,lab:row.assigned,task:row.target});
      const base={alias:seatLabel(row.number),seat:row.id,room,help:!!row.help,reply:row.reply,version:row.version};
      if(path==='/api/student'&&method==='GET')return json({...base,progress:JSON.parse(row.progress)});
      if(path==='/api/student/sync'&&method==='POST') {
        requireValue(body.seat===row.id,401);
        if(body.revision!==room.revision||body.version!==row.version)return json(base,409);
        if(room.policy==='paused')return json(base);
        const lab=integer(body.lab,-1,11),task=integer(body.task,0,5);
        requireValue(lab<0||room.policy==='free'||lab===room.lab,403);
        const progress=combine(JSON.parse(row.progress),body.delta,room,at);
        const ask=body.ask===true?1:0;
        const saved=await sql(`UPDATE seats SET progress=?,seen=?,lab=?,task=?,version=version+1,
          help=CASE WHEN ? THEN ? ELSE help END,help_lab=CASE WHEN ? THEN ? ELSE help_lab END,
          help_task=CASE WHEN ? THEN ? ELSE help_task END,reply=CASE WHEN ? THEN '' ELSE reply END
          WHERE id=? AND session_hash=? AND active=1 AND version=?
          AND EXISTS (SELECT 1 FROM rooms WHERE id=seats.room AND revision=?)
          RETURNING version,help,reply`,JSON.stringify(progress),at,lab,task,ask,at,ask,lab,ask,task,ask,
          row.id,session,row.version,room.revision).first();
        if(!saved)return json(base,409);
        return json({...base,version:saved.version,help:!!saved.help,reply:saved.reply});
      }
      return json({error:404},404);
    }
    requireValue(owner,401);
    if(path==='/api/rooms') {
      if(method==='GET') {
        const rows=await sql('SELECT * FROM rooms WHERE owner=? ORDER BY created DESC',owner).all();
        return json({rooms:rows.results.map(teacherRoom)});
      }
      if(method==='POST') {
        const id=crypto.randomUUID(),label=cleanText(body.label,40);
        const room=await sql(`INSERT INTO rooms(id,owner,code,label,created)
          SELECT ?,?,?,?,? WHERE (SELECT count(*) FROM rooms WHERE owner=?)<50 RETURNING *`,
          id,owner,random(6),label,at,owner).first();
        requireValue(room,409);
        return json(teacherRoom(room),201);
      }
    }
    const match=/^\/api\/rooms\/([a-f0-9-]+)(?:\/seats(?:\/([a-f0-9-]+))?)?$/.exec(path);
    requireValue(match,404);
    const [,id,seatId]=match;
    const room=await sql('SELECT * FROM rooms WHERE id=? AND owner=?',id,owner).first();
    requireValue(room,404);
    if(path==='/api/rooms/'+id) {
      if(method==='GET') {
        const rows=await sql('SELECT * FROM seats WHERE room=? ORDER BY number',id).all();
        return json({room:teacherRoom(room),seats:rows.results.map(summary),now:at});
      }
      if(method==='PUT') {
        requireValue(['free','focus','paused'].includes(body.policy));
        const updated=await sql(`UPDATE rooms SET lab=?,task=?,policy=?,revision=revision+1
          WHERE id=? AND owner=? AND revision=? RETURNING *`,integer(body.lab,0,11),integer(body.task,0,5),
          body.policy,id,owner,integer(body.revision,1,1e9)).first();
        requireValue(updated,409);
        return json(teacherRoom(updated));
      }
      if(method==='DELETE') {
        requireValue(body.code===room.code);
        await sql('DELETE FROM rooms WHERE id=? AND owner=?',id,owner).run();
        return json({ok:true});
      }
    }
    if(!seatId && method==='POST' && path.endsWith('/seats')) {
      const count=integer(body.count,1,40);
      const size=await sql("SELECT COUNT(*) AS n FROM seats WHERE room=?",id).first();
      requireValue(size.n+count<=60,409);
      const keys=Array.from({length:count},()=>random(20));
      const hashes=await Promise.all(keys.map(digest));
      const inserts=hashes.map(hash=>sql(`INSERT INTO seats(id,room,number,key_hash)
        SELECT ?,?,COALESCE(MAX(number),0)+1,? FROM seats WHERE room=? RETURNING number`,
        crypto.randomUUID(),id,hash,id));
      const rows=await env.DB.batch(inserts);
      return json({tickets:rows.map((r,i)=>({alias:seatLabel(r.results[0].number),key:keys[i]}))},201);
    }
    if(seatId&&method==='PUT') {
      const where=' WHERE id=? AND room=? RETURNING number';
      let row,key;
      if(body.action==='answer') {
        row=await sql("UPDATE seats SET help=0,reply=?"+where,cleanText(body.reply,220),seatId,id).first();
      } else if(body.action==='renew') {
        key=random(20);
        row=await sql('UPDATE seats SET key_hash=?,session_hash=NULL,expiry=0,seen=0,active=1'+where,await digest(key),seatId,id).first();
      } else {
        requireValue(['block','allow'].includes(body.action));
        row=await sql('UPDATE seats SET active=?,session_hash=NULL,expiry=0,seen=0'+where,body.action==='allow'?1:0,seatId,id).first();
      }
      requireValue(row,404);
      return json({alias:seatLabel(row.number),key});
    }
    return json({error:405},405);
  }
  return {async fetch(req,env) {
    try{return await handle(req,env)}
    catch(error){return error instanceof Response?error:json({error:500},500)}
  }};
}
