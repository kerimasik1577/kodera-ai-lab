import {spawnSync} from 'node:child_process';
import {readdirSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import {compileAcademy} from './academy.mjs';

const root=fileURLToPath(new URL('../',import.meta.url));
const {labs}=compileAcademy(root);
const names=labs.map(lab=>lab.slug);
const [slug,...other]=process.argv.slice(2);
if (other.length || (slug && !names.includes(slug))) {
  throw Error('Choose one lab: '+names.join(', '));
}
const files=names.map(name=>name+'.test.mjs');
const found=readdirSync(new URL('../tests/labs/',import.meta.url)).filter(name=>name.endsWith('.test.mjs'));
if (found.length!==files.length || files.some(name=>!found.includes(name)))
  throw Error('Each catalog entry requires one independent lab test.');
const tests=slug?['tests/labs/'+slug+'.test.mjs']:['tests/academy.test.mjs',...files.map(file=>'tests/labs/'+file)];
const result=spawnSync(process.execPath,['--test','--test-concurrency=3',...tests],{cwd:root,stdio:'inherit'});
if (result.error) throw result.error;
process.exitCode=result.status??1;
