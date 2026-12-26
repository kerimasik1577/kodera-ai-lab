import assert from 'node:assert/strict';
import {test} from 'node:test';
import {readFileSync} from 'node:fs';
import ts from 'typescript';
import {runtime} from './runtime.mjs';

const {Academy:A}=runtime();
test('Multiple simultaneous awards and alternative routes keep the original score',()=>{
  const city={};
  assert.deepEqual(Array.from(A.applyUpdate(city,1,{},'replay',[2,3,3,4,5],false,18)),[2,3,5]);
  assert.equal(A.xp(city),125);
  assert.equal(A.applyUpdate(city,1,{},'replay',[2,3,5]).length,0);
  assert.equal(city.marks[2],18);
  const training={};
  A.applyUpdate(training,0,{},'trained',[1,5]);
  A.applyUpdate(training,0,{},'compare',[2,4]);
  assert.equal(A.xp(training),150);
  for (const [slot,event,n] of [[5,'nnFirst',0],[6,'galAuto',0],[6,'galAnalogy',2]]) {
    assert.equal(A.applyUpdate({},slot,{},event,n).length,1);
  }
  assert.equal(A.applyUpdate({},11,{},'swarmCapstone',3).length,0);
  assert.equal(A.applyUpdate({},11,{},'swarmCapstone',3,true).length,1);
});
test('Old flags, recorded timestamps, merge order and invalid indices',()=>{
  const merged=A.mergeMarks({0:26,1:true,2:false,4:0},{0:33,3:11,4:-1,5:NaN,100:1});
  assert.deepEqual({...merged},{0:26,1:true,3:11});
  assert.equal(A.xp({marks:merged}),150);
  assert.equal(A.xp({marks:{0:-1,1:'false',2:true,3:Infinity,4:0}}),50);
  assert.equal(A.applyUpdate({},0,{},'testItem',[false,'0',-1,6,null]).length,0);
  assert.equal(A.applyUpdate({},0,{},'roadSign',0).length,0);
  assert.equal(A.applyUpdate({},0,{},null,0).length,0);
  assert.throws(()=>A.workspace(12,{},0),/Unknown lab/);
  assert.throws(()=>A.workspace(0,{},6),/Invalid mission/);
  const student={labs:Array.from({length:12},(_,i)=>i===0?{marks:{0:1,1:1,2:1,3:1,4:1}}:{marks:{}})};
  assert.deepEqual({...A.totals(student)},{core:4,coreTotal:48,extra:1,extraTotal:24,xp:225});
});
test('All mission actions declared in the catalog have award sites in the compiled scenes',()=>{
  const html=readFileSync(new URL('../index.html',import.meta.url),'utf8');
  const code=html.slice(html.indexOf('<script>')+8,html.lastIndexOf('</script>'));
  const file=ts.createSourceFile('app.js',code,ts.ScriptTarget.ESNext,false,ts.ScriptKind.JS);
  const targets=new Map();
  for(const lab of A.labs)lab.events.forEach((names,n)=>{
    for(const name of names) {
      if(!targets.has(name))targets.set(name,new Set());
      targets.get(name).add(n);
    }
  });
  // Constant and conditional verdicts can be checked statically. Actions which
  // build arrays at runtime are covered separately by the multi-award tests.
  const seen=new Set();
  function visit(node) {
    if (ts.isCallExpression(node)) {
      const [patch,action,verdict]=node.arguments;
      if(patch && (ts.isObjectLiteralExpression(patch)||ts.isIdentifier(patch)) &&
          action && ts.isStringLiteralLike(action) && targets.has(action.text) &&
          verdict && verdict.kind!==ts.SyntaxKind.NullKeyword) {
        const value=ts.isConditionalExpression(verdict)?verdict.whenTrue:verdict;
        if (ts.isNumericLiteral(value))assert.ok(targets.get(action.text).has(+value.text),action.text);
        else assert.ok(['trained','compare','roadSign','replay'].includes(action.text),action.text);
        seen.add(action.text);
      }
    }
    ts.forEachChild(node,visit);
  }
  visit(file);
  assert.deepEqual([...targets.keys()].filter(name=>!seen.has(name)),[]);
});
