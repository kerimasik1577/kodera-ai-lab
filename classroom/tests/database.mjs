import {DatabaseSync} from 'node:sqlite';
import {readFileSync} from 'node:fs';

export function localDatabase(file=':memory:') {
  const db=new DatabaseSync(file);
  db.exec('PRAGMA foreign_keys = ON');
  db.exec(readFileSync(new URL('../drizzle/0000_classrooms.sql',import.meta.url),'utf8').replaceAll('--> statement-breakpoint',''));
  function prepare(query,values=[]) {
    const stmt=db.prepare(query);
    return {
      bind:(...args)=>prepare(query,args),
      first:()=>stmt.get(...values),
      run:()=>stmt.run(...values),
      all:()=>({results:stmt.all(...values)})
    };
  }
  function batch(list){
    db.exec('BEGIN');
    try{
      const result=list.map(item=>item.all());
      db.exec('COMMIT');
      return result;
    } catch(error) {db.exec('ROLLBACK');throw error}
  }
  return {prepare,batch,close:()=>db.close()};
}
