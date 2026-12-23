// Only the local preview uses a disposable SQLite database and a test teacher.
// None of this adapter is packaged in the Worker.
import {createServer} from 'node:http';
import {localDatabase} from './database.mjs';
import worker from '../generated/index.js';
const DB=localDatabase();
const port=Number(process.env.PORT||process.argv[process.argv.indexOf('--port')+1])||5173;
createServer(async (req,res)=>{
  try{
    const chunks=[];
    for await (const chunk of req)chunks.push(chunk);
    const method=req.method;
    const headers=new Headers(req.headers);
    if(headers.has('cookie'))headers.set('cookie',headers.get('cookie').replace('preview-seat=','__Host-kodera-seat='));
    headers.set('oai-authenticated-user-id','preview-teacher');
    const origin=headers.get('origin')||'http://'+req.headers.host;
    const response=await worker.fetch(new Request(origin+req.url,{method,headers,
      body:['GET','HEAD'].includes(method)?undefined:Buffer.concat(chunks)}),{DB});
    const outgoing=Object.fromEntries(response.headers);
    if(outgoing['set-cookie'] && origin.startsWith('http:')){
      outgoing['set-cookie']=outgoing['set-cookie'].replace('__Host-kodera-seat','preview-seat').replace('; Secure','');
    }
    res.writeHead(response.status,outgoing);
    res.end(Buffer.from(await response.arrayBuffer()));
  }catch{res.writeHead(500);res.end('Preview error')}
}).listen(port,'0.0.0.0',()=>console.log('Kodera preview running on '+port));
