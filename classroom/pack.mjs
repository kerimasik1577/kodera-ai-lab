// Build a single Worker module. Generated lab and catalog come from build-lab.
import {readFileSync,writeFileSync} from 'node:fs';
import {Script} from 'node:vm';
const read=name=>readFileSync(new URL(name,import.meta.url),'utf8');
function screen(staff){
  const script=read('portal.js').replace('/*STAFF*/false',String(staff))
    .replace('/*LABS*/[]',()=>staff?read('generated/catalog.json').replaceAll('<','\\u003c'):'[]');
  new Script(script);
  return read('portal.html').replace('/*STYLE*/',()=>read('portal.css')).replace('/*SCRIPT*/',()=>script);
}
const bundle={landing:screen(false),teacher:screen(true),labPage:read('generated/lab.html')};
writeFileSync(new URL('generated/index.js',import.meta.url),
  read('server.mjs')+'\nexport default createService('+JSON.stringify(bundle)+');\n');
