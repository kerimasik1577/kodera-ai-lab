import assert from 'node:assert/strict';
import {test} from 'node:test';
import {readFileSync} from 'node:fs';
import {runtime} from '../../tests/runtime.mjs';
import {localDatabase} from './database.mjs';
import worker from '../generated/index.js';

test('Server-hosted edition retains all 72 task credits across devices without transferring drafts',async t=>{
  const DB=localDatabase();
  t.after(()=>DB.close());
  const origin='https://class.example';
  const request=(path,headers={},options={})=>worker.fetch(new Request(origin+path,{
    ...options,headers:{origin,'content-type':'application/json',...headers}
  }),{DB});
  async function staff(path,body,method=body?'POST':'GET') {
    const r=await request('/api/rooms'+path,{'oai-authenticated-user-id':'class-test'},{method,body:JSON.stringify(body)});
    assert.ok(r.ok);
    return r.json();
  }
  const {code,id}=await staff('',{label:'7A'});
  const {tickets}=await staff('/'+id+'/seats',{count:1});
  const credentials=JSON.stringify({code,key:tickets[0].key});
  async function join(){
    const res=await request('/api/join',{},{method:'POST',body:credentials});
    const cookie=res.headers.get('set-cookie').split(';')[0];
    const get=(path,opts)=>request(path,{cookie},opts);
    const app=runtime(false,get);
    await app.start();
    return app;
  }
  const a=await join();
  assert.equal(a.state.who,'K01');
  assert.ok(a.materials.every(m=>!m.answerKey));
  const {labs}=a.state.users.K01;
  assert.equal(labs.length,12);
  for(const [slot,lab] of a.Academy.labs.entries()){
    for(const n of a.Academy.missions){
      Object.assign(labs[slot],a.Academy.workspace(slot,labs[slot],n));
      const {context,find}=a.render(a.Academy.missionPath(slot,n));
      assert.equal(find('k8picker')[0].props['data-mission'],n);
      if(n===0)a.mistake(context.s,n);
      context.u({reflect:'private draft',journal:[{text:'private draft'}]},lab.events[n][0],n);
    }
    labs[slot].attempts[0]={n:1,last:1,first:1,wrongN:1};
  }
  a.room.asked=true;
  await a.sync();
  assert.equal(a.room.status,'');
  const dashboard=await staff('/'+id);
  const student=dashboard.seats[0];
  assert.equal(student.core,48);
  assert.equal(student.extra,24);
  assert.equal(student.issues.length,12);
  assert.equal(student.answered,12);
  assert.ok(student.help);
  assert.ok(!DB.prepare('SELECT progress FROM seats').first().progress.includes('private draft'));
  await staff('/'+id+'/seats/'+student.id,{action:'answer',reply:'Bir daha dene.'},'PUT');
  await a.sync();
  assert.equal(a.room.data.help,false);
  assert.equal(a.room.data.reply,'Bir daha dene.');
  await staff('/'+id,{lab:6,task:3,policy:'focus',revision:1},'PUT');
  const b=await join();
  assert.equal(b.route('city'),'galaxy/anomaly');
  assert.equal(b.state.users.K01.labs[6].mission,3);
  for(const state of b.state.users.K01.labs) {
    assert.equal(b.Academy.xp(state),250);
    assert.equal(state.reflect,'');
    assert.equal(state.attempts[0].last,1);
  }
  assert.equal(b.storage.getItem('kodera-studio-3'),null);
});
test('Worker ships the exact student bundle and no local preview identity',async()=>{
  const source=readFileSync(new URL('../generated/index.js',import.meta.url),'utf8');
  assert.ok(!source.includes('preview-teacher'));
  assert.ok(!source.includes('oai-authenticated-user-email'));
  const response=await worker.fetch(new Request('https://class.example/'),{});
  assert.ok((await response.text()).includes('Sınıfına katıl'));
  const redirect=await worker.fetch(new Request('https://class.example/teacher'),{});
  assert.equal(redirect.headers.get('location'),'/signin-with-chatgpt?return_to=%2Fteacher');
});
