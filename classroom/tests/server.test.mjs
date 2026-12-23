import {test} from 'node:test';
import assert from 'node:assert/strict';
import {localDatabase} from './database.mjs';
import {createService} from '../server.mjs';

const service=createService({landing:'Start',teacher:'Manage',labPage:'Student'});
const origin='https://class.example';
async function setup(t){
  const DB=localDatabase();
  t.after(()=>DB.close());
  function browser(owner) {
    let cookie='';
    return async function request(path,method='GET',data,status=200,from=origin){
      const headers={'content-type':'application/json',origin:from,cookie};
      if(owner)headers['oai-authenticated-user-id']=owner;
      const res=await service.fetch(new Request(origin+path,{method,headers,body:JSON.stringify(data)}),{DB});
      assert.equal(res.status,status,method+' '+path);
      if(res.headers.has('Set-Cookie')){
        const header=res.headers.get('Set-Cookie');
        assert.match(header,/Secure; HttpOnly; SameSite=Strict/);
        cookie=header.split(';')[0];
      }
      assert.match(res.headers.get('cache-control'),/no-store/);
      return res.headers.get('content-type')?.includes('json')?res.json():res.text();
    };
  }
  const teacher=browser('teacherA'),other=browser('teacherB');
  const room=await teacher('/api/rooms','POST',{label:'7A'},201);
  const url='/api/rooms/'+room.id;
  const {tickets}=await teacher(url+'/seats','POST',{count:2},201);
  async function join(i=0,key=tickets[i].key){
    const student=browser();
    await student('/api/join','POST',{code:room.code,key});
    const {seat,version,room:{revision}}=await student('/api/student');
    return {student,sync:(patch={},status=200)=>student('/api/student/sync','POST',
      {seat,version,revision,lab:0,task:0,delta:[],...patch},status)};
  }
  return {DB,teacher,other,room,url,tickets,join,browser};
}

test('Teacher identity, room ownership, anonymous boundaries, origin checks',async t=>{
  const {teacher,other,url,browser}=await setup(t);
  await browser()('/teacher','GET',undefined,303);
  await browser()('/api/rooms','GET',undefined,401);
  await browser()('/lab','GET',undefined,303);
  await other(url,'GET',undefined,404);
  await other(url+'/seats','POST',{count:2},404);
  await other(url,'PUT',{policy:'paused'},404);
  assert.deepEqual((await other('/api/rooms')).rooms,[]);
  await teacher('/api/rooms','POST',{label:'7B'},403,'https://other.example');
  await teacher(url+'/seats','POST',{count:0},400);
  await teacher(url+'/seats','POST',{count:40},201);
  await teacher(url+'/seats','POST',{count:19},409);
  assert.equal((await teacher(url)).seats.length,42);
});
test('Two distinct learners, minimal evidence, no cross-seat writes or duplicate marks',async t=>{
  const {teacher,url,join,browser,room,tickets}=await setup(t);
  await browser()('/api/join','POST',{code:room.code,key:''},401);
  const a=await join(), b=await join(1);
  await a.student(url,'GET',undefined,401);
  await a.sync({seat:(await b.student('/api/student')).seat},401);
  const item={lab:0,done:[0,0,4],quiz:{0:{n:1,first:1,last:1,wrongN:1}},errors:{0:2},extras:[0],
    trail:true,practice:true,journal:'should never be retained'};
  await a.sync({delta:[item],ask:true});
  await a.sync({delta:[]},409);
  await a.sync({version:1,delta:[{lab:0,done:[0]}]});
  const snapshot=await teacher(url);
  assert.equal(snapshot.seats[0].core,1);
  assert.equal(snapshot.seats[0].extra,1);
  assert.equal(snapshot.seats[0].answered,1);
  assert.equal(snapshot.seats[0].issues[0].count,2);
  assert.equal(snapshot.seats[0].trails,1);
  assert.equal(snapshot.seats[0].practices,1);
  assert.ok(snapshot.seats[0].help);
  assert.equal(snapshot.seats[1].core,0);
  assert.deepEqual((await b.student('/api/student')).progress,{});
  assert.ok(!JSON.stringify(snapshot).includes(tickets[0].key));
  assert.ok(!JSON.stringify(await a.student('/api/student')).includes('retained'));
  const seatUrl=url+'/seats/'+snapshot.seats[0].id;
  await teacher(seatUrl,'PUT',{action:'answer',reply:'İlk adımı yeniden oku.'});
  const result=await a.student('/api/student');
  assert.equal(result.help,false);
  assert.equal(result.reply,'İlk adımı yeniden oku.');
});
test('Changes of device and key, block, expiry and logout invalidate the old session',async t=>{
  const {teacher,DB,url,join,browser,room,tickets}=await setup(t);
  const first=await join();
  await first.sync({delta:[{lab:11,done:[3]}]});
  const next=await join();
  await first.student('/api/student','GET',undefined,401);
  const path=url+'/seats/'+(await teacher(url)).seats[0].id;
  await teacher(path,'PUT',{action:'block'});
  await next.student('/api/student','GET',undefined,401);
  await browser()('/api/join','POST',{code:room.code,key:tickets[0].key},401);
  const renewed=await teacher(path,'PUT',{action:'renew'});
  await browser()('/api/join','POST',{code:room.code,key:tickets[0].key},401);
  const fresh=await join(0,renewed.key);
  assert.ok((await fresh.student('/api/student')).progress[11].marks[3]);
  await fresh.student('/api/student/leave','POST',{});
  await fresh.student('/api/student','GET',undefined,401);
  const again=await join(0,renewed.key);
  DB.prepare('UPDATE seats SET expiry=1').run();
  await again.student('/api/student','GET',undefined,401);
});
test('Assigned lab restriction, pause, concurrent edits and invalid progress',async t=>{
  const {teacher,url,join}=await setup(t);
  const {sync}=await join();
  await sync({delta:[{lab:12,done:[]}]},400);
  await sync({delta:[{lab:1,done:[6]}]},400);
  await sync({delta:[{lab:1,done:[],quiz:{0:{n:-1}}}]},400);
  const focus={policy:'focus',lab:6,task:3,revision:1};
  await teacher(url,'PUT',focus);
  await teacher(url,'PUT',focus,409);
  assert.equal((await sync({},409)).room.lab,6);
  await sync({revision:2,lab:0},403);
  await sync({revision:2,lab:6,delta:[{lab:7,done:[2]}]},403);
  await sync({revision:2,lab:6,delta:[{lab:6,done:[3]}]});
  await teacher(url,'PUT',{...focus,revision:2,policy:'paused'});
  await sync({revision:3,version:1,lab:6,delta:[{lab:6,done:[4]}]});
  assert.equal((await teacher(url)).seats[0].extra,0);
});
test('Deleting an owned room removes all seats, class keys and stored results',async t=>{
  const {teacher,other,url,room,join,DB}=await setup(t);
  const {student}=await join();
  await other(url,'DELETE',{code:room.code},404);
  await teacher(url,'DELETE',{code:'invalid'},400);
  await teacher(url,'DELETE',{code:room.code});
  await student('/api/student','GET',undefined,401);
  assert.equal(DB.prepare('SELECT COUNT(*) AS n FROM seats').first().n,0);
});
