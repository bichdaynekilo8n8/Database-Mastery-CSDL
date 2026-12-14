import assert from 'node:assert/strict';
import test from 'node:test';
import fs from 'node:fs';
import {schemas,exercises} from '../dist/data/practice.js';

const hidden=JSON.parse(fs.readFileSync(new URL('../backend/hidden.json',import.meta.url),'utf8'));
const norm=x=>x.normalize('NFC').trim().toLowerCase();
const expected={trigger:70,function:50,procedure:50,insert:40};
const collections=Object.groupBy(exercises,x=>x.skill);

test('Practice minimums and unique objectives/IDs',()=>{
 assert.equal(new Set(exercises.map(x=>x.id)).size,exercises.length);
 assert.equal(new Set(exercises.map(x=>norm(x.title))).size,exercises.length);
 for(const [kind,n] of Object.entries(expected)){
   const a=collections[kind];assert.ok(a.length>=n,kind);
   a.forEach((x,i)=>assert.equal(x.id,kind+'-'+String(i+1).padStart(3,'0')));
 }
});
test('All exercise types have matched fixtures, semantic cases and clear grading weights',()=>{
 assert.equal(Object.keys(hidden).length,exercises.length);
 const ids=new Set(schemas.map(x=>x.id));
 for(const e of exercises){
  assert.ok(ids.has(e.schema),e.id);
  assert.ok(e.tests.length>0 && hidden[e.id].length>0,e.id);
  assert.equal(e.rubric.reduce((a,b)=>a+b,0),100,e.id);
  assert.match(e.source,/PDF tr\./);
  assert.ok(e.prompt.length>28&&e.solution.length>22&&e.hint.length>20,e.id);
  const schema=schemas.find(s=>s.id===e.schema);
  const referenced=[...e.solution.matchAll(/dbo\.([A-Za-z_]\w*)/g)].map(x=>x[1]).filter(n=>n!==e.object&&n!=='fnDiscount'&&n!=='uspMove'&&n!=='trgSeed');
  const actual=new Set(schema.tables.map(t=>t.name.toLowerCase()));
  for(const n of referenced)assert.ok(actual.has(n.toLowerCase()),e.id+' references '+n);
  for(const q of [...e.tests,...hidden[e.id]]){
   assert.equal(typeof q.setup,'string');assert.equal(typeof q.sql,'string');assert.equal(typeof q.expectError,'boolean');
   if(e.skill!=='insert')assert.ok(q.sql.trim(),e.id);
  }
 }
});
test('Each lab exports its exact seed; table metadata is inspectable and data is synthetic',()=>{
 for(const schema of schemas){
  const f=fs.readFileSync(new URL('../backend/sql/'+schema.id+'.sql',import.meta.url),'utf8');
  assert.ok(f.includes(schema.sql));
  assert.equal(new Set(schema.tables.map(t=>t.name)).size,schema.tables.length);
  for(const t of schema.tables){
   assert.ok(schema.sql.includes('CREATE TABLE dbo.'+t.name+'('),t.name);
   for(const row of t.rows)assert.equal(row.length,t.columns.length,t.name);
  }
 }
});
test('Static output omits hidden cases and the real textbook',()=>{
 const text=fs.readFileSync(new URL('../dist/data/practice.js',import.meta.url),'utf8');
 assert.ok(!text.includes('gradingCases')&&!text.includes('Mất quyền')&&!text.includes('hidden.json'));
 const dirs=fs.readdirSync(new URL('../dist/',import.meta.url),{recursive:true});
 assert.ok(!dirs.some(x=>/\.pdf$|curriculum\.txt|prompt\.txt|\.env$|hidden\.json/i.test(x)));
});
