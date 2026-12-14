import {test} from 'node:test'
import assert from 'node:assert/strict'
import {schedule,dueCards,evaluate,adaptive,mastery,record,restore,fresh,masteryText,names,clock,day} from '../dist/js/progress.js'
import {triggerSim} from '../dist/js/sim.js'
import {assemble} from '../dist/js/exam.js'
import {inspect} from '../dist/js/lab.js'
import {E} from '../dist/js/ui.js'
import * as d from '../dist/data/curriculum.js'

test('Flashcards: review windows and overdue filtering',()=>{
 const p=fresh(),cards=[{id:'a'},{id:'b'}]
 p.cards.a=schedule(null,1,0);p.cards.b=schedule(null,3,0)
 assert.equal(p.cards.a.due,600000);assert.equal(p.cards.b.due,day)
 assert.deepEqual(dueCards(p,cards,'due',600001),[cards[0]])
 assert.equal(dueCards(p,cards,'weak').length,1)
 assert.equal(dueCards(p,cards,'wrong').length,1)
 assert.equal(dueCards(p,cards,'new').length,0)
 const again=schedule(p.cards.b,4,day)
 assert.ok(again.gap>=4&&again.reviews===2)
})
test('Quiz formats: objective answers versus explicit self-assessment',()=>{
 for(const q of d.questions){assert.equal(evaluate(q,q.answer),['essay','sql'].includes(q.type)?null:true,q.id)}
 assert.equal(evaluate({type:'multi',answer:['x','y']},['y','x']),true)
 assert.equal(evaluate({type:'order',answer:['x','y']},['y','x']),false)
 assert.equal(evaluate({type:'match',answer:['x','y']},['x','x']),false)
 assert.equal(evaluate({type:'fill',answer:'GROUP BY'},' group  by; '),true)
 assert.equal(evaluate({type:'sql',answer:'SELECT 1'},'SELECT 1'),null)
})
test('Adaptive sampling interleaves, keeps error priority and has no repeated IDs',()=>{
 const p=fresh(),pool=names.flatMap(skill=>Array.from({length:50},(_,i)=>({id:skill+i,skill})))
 p.errors=[{id:'trigger47',left:1}]
 const chosen=adaptive(p,pool,40)
 assert.equal(chosen[0].id,'trigger47');assert.equal(new Set(chosen.map(x=>x.id)).size,40)
 assert.equal(new Set(chosen.map(x=>x.skill)).size,5)
})
test('Mastery decays, caps repeats, does not give full mastery for assisted recall',()=>{
 const a=fresh(),b=fresh(),now=Date.now()
 for(let i=0;i<9;i++){
  const item={id:'q'+i,skill:'trigger'}
  record(a,item,1,'','','');record(b,item,1,'','','','quiz',true)
 }
 assert.equal(mastery(a,'trigger',now),100)
 assert.ok(mastery(b,'trigger',now)<70)
 assert.ok(mastery(a,'trigger',now+day*42)<45)
 assert.equal(masteryText(81),'Thành thạo')
 const p=fresh();for(let i=0;i<80;i++)record(p,{id:'a'},1,'','','')
 assert.ok(mastery(p,'general')<20)
})
test('Progress roundtrip preserves UTF-8, due dates and active drafts',()=>{
 const p=fresh();p.drafts.x="SELECT N'Nguyễn Ánh';";p.cards.a=schedule(null,2)
 p.quiz={ids:['b'],n:0};record(p,{id:'b'},0,'a','b','Sai cú pháp')
 assert.deepEqual(restore(JSON.stringify(p)),p)
 assert.throws(()=>restore('{}'))
 p.opt.weights[0]=101;assert.throws(()=>restore(JSON.stringify(p)))
 assert.equal(E('<b>Tiếng Việt</b>'),'&lt;b&gt;Tiếng Việt&lt;/b&gt;')
})
test('Error notebook resolves only with independent attempts',()=>{
 const p=fresh(),q={id:'a',skill:'trigger',prompt:'So sánh inserted và deleted'}
 record(p,q,0,'','','');record(p,q,1,'','','','quiz',true)
 assert.equal(p.errors[0].left,2);record(p,q,1,'','','');record(p,q,1,'','','')
 assert.equal(p.errors[0].left,0)
})
test('Trigger model preserves composite-key neighbors; mixed invalid DML rolls back',()=>{
 for(const n of [1,2])for(const op of ['INSERT','DELETE','UPDATE']){
   const x=triggerSim(op,n,false)
   assert.equal(x.i.length,op==='DELETE'?0:n);assert.equal(x.d.length,op==='INSERT'?0:n)
   assert.deepEqual(x.after.find(r=>r[0]==='R02'),['R02','P1',5])
   const fail=triggerSim(op,n,true)
   if(op!=='DELETE'){assert.equal(fail.rejected,true);assert.deepEqual(fail.after,fail.initial)}
 }
})
test('Exam assembly: one skill, custom weights and invalid counts',()=>{
 const groups=[{k:'trigger',weight:4},{k:'insert',weight:1}]
 const rows=assemble({level:0},groups,6)
 assert.ok(Math.abs(rows.reduce((s,e)=>s+e.points,0)-10)<1e-9)
 assert.equal(new Set(rows.map(q=>q.id)).size,6);assert.equal(assemble({},groups,1),null)
 assert.equal(assemble({},groups.slice(0,1),1)[0].points,10)
 assert.equal(clock(600),'10:00');assert.equal(clock(0),'00:00')
})
test('Offline hints make no SQL execution claims and find common pitfalls',()=>{
 assert.equal(inspect('SELECT (1 + 2);').length,0)
 assert.ok(inspect('SELECT (1 + 2;').length)
 assert.ok(inspect('BEGIN TRAN; SELECT 1;').length)
 assert.ok(inspect('CREATE FUNCTION dbo.f() AS BEGIN RETURN 1; END;').length)
})
test('Exam clocks: preserved drafts and repaired durations after a null timestamp',()=>{
 const p=fresh();p.exam={start:400000,end:null,minutes:null,n:0,items:[{id:'qa-001',a:'SSMS'}]}
 const q=restore(JSON.stringify(p))
 assert.equal(q.exam.end,400000+60*60000)
 assert.equal(q.exam.items[0].a,'SSMS')
 assert.equal(clock((q.exam.end-q.exam.start)/1000),'60:00')
})
