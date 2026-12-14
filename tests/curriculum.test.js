import assert from 'node:assert/strict';
import test from 'node:test';
import * as d from '../dist/data/curriculum.js';
const normalize=s=>s.normalize('NFC').toLowerCase().replace(/\s+/g,' ').trim();
test('Six chapters are covered with mapped lessons and book review',()=>{
 assert.deepEqual([...d.chapters].sort((a,b)=>a.id-b.id).map(x=>Number(x.id)),[1,2,3,4,5,6]);
 for(const ch of d.chapters){
  assert.ok(d.lessons.some(e=>Number(e.chapter)===Number(ch.id)&&e.pages&&e.section),ch.title);
  assert.ok(d.questions.some(e=>e.id.startsWith('book-')&&Number(e.chapter)===Number(ch.id)),ch.title);
 }
 assert.ok(d.lessons.every(e=>e.pages&&e.source&&e.title&&e.concept&&e.section));
});
test('500 questions and 200 cards: unique IDs, assessable answers and meaningful stems',()=>{
 assert.ok(d.questions.length>=500);
 assert.ok(d.cards.length>=200);
 for(const arr of [d.lessons,d.questions,d.cards,d.functions,d.exams]){
  assert.equal(new Set(arr.map(e=>e.id)).size,arr.length);
 }
 const prompts=d.questions.map(q=>normalize(q.prompt));
 assert.equal(new Set(prompts).size,prompts.length);
 for(const q of d.questions){
  assert.ok(q.prompt&&q.explanation&&q.goal&&q.source,q.id);
  assert.ok(q.answer?.length,q.id);
  if(['single','bool','error','predict'].includes(q.type)&&q.options?.length) assert.ok(q.options.includes(q.answer),q.id);
  if(q.type==='multi')assert.ok(q.answer.every(a=>q.options.includes(a)),q.id);
 }
});
test('20 linked exam plans with 10 point total and four main practice skills',()=>{
 assert.ok(d.exams.length>=20);
 const byId=new Map([...d.questions,...d.exercises].map(x=>[x.id,x]));
 for(const e of d.exams){
  assert.equal(e.items.reduce((n,i)=>n+i.points,0),10,e.id);
  assert.ok(e.items.every(i=>byId.has(i.id)),e.id);
  assert.equal(new Set(e.items.map(i=>i.id)).size,e.items.length,e.id);
  const skills=new Set(e.items.map(i=>byId.get(i.id).skill));
  for(const s of ['insert','function','procedure','trigger'])assert.ok(skills.has(s),e.id+' '+s);
 }
});
test('Appendix keeps MySQL dialect separate and covers instructor examples',()=>{
 const names=new Map(d.functions.map(f=>[f.name,f]));
 for(const n of ['CAST','CONVERT','FORMAT','IIF','ATN2','DEGREES','PATINDEX','DATEPART','DATEADD']) assert.equal(names.get(n)?.dialect,'T-SQL',n);
 for(const n of ['DATE_FORMAT','CURRENT_DATE','NOW','TIMESTAMP','WEEK','YEARWEEK'])assert.equal(names.get(n)?.dialect,'MySQL',n);
 assert.ok(d.functions.length>=110);
 for(const f of d.functions)assert.ok(f.params&&f.result&&f.example&&f.task&&f.answer&&f.note&&f.source,f.name);
});
