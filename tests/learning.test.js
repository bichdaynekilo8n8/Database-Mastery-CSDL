import test from 'node:test'
import assert from 'node:assert/strict'
import {guides,view} from '../dist/js/quick.js'
import {objective} from '../dist/js/train.js'
import {find,data} from '../dist/js/ui.js'
import {adaptive,day,evaluate,fresh,record,restore,schedule,dueCards} from '../dist/js/progress.js'
import {validate} from '../backend/policy.js'

test('Four quick lessons each link three examples to five objective questions',()=>{
 assert.deepEqual(Object.keys(guides),['trigger','function','procedure','insert'])
 for(const [key,g] of Object.entries(guides)){
  assert.match(view('quick',key),new RegExp('#quiz/quick/'+key))
  assert.equal(g.variants.length,3)
  assert.equal(new Set(g.ids).size,5)
  for(const id of g.ids){
   const q=find(id)
   assert.equal(q.skill,key)
   assert.ok(objective(q)&&evaluate(q,q.answer))
  }
  for(const i of g.variants.keys()){
   assert.ok(g.options[g.correct[i]])
   assert.ok(g.why(i).length>30)
   assert.ok(validate(g.sql(i)).length>0)
  }
 }
})
test('Every chapter supports a five-question session without self-grading',()=>{
 for(const chapter of data.chapters){
  const pool=data.questions.filter(q=>q.chapter===chapter.id&&objective(q))
  const rows=adaptive(fresh(),pool,5)
  assert.equal(new Set(rows.map(q=>q.id)).size,5)
  assert.ok(rows.every(q=>evaluate(q,q.answer)))
 }
})
test('Due cards rotate after a rating, becoming eligible again on schedule',()=>{
 const p=fresh(),pool=data.cards.filter(c=>c.skill==='trigger')
 p.cards[pool[0].id]=schedule(null,3,0)
 assert.equal(dueCards(p,pool,'due',1000)[0].id,pool[1].id)
 assert.equal(dueCards(p,pool,'due',day)[0].id,pool[0].id)
})
test('Result review survives reload and invalid session positions are rejected',()=>{
 const p=fresh()
 p.quiz={ids:['qa-001'],n:1,results:[1],answers:['SSMS']}
 assert.deepEqual(restore(JSON.stringify(p)),p)
 for(const invalid of [{n:-1},{n:2},{results:[2]},{answers:42}]){
  assert.throws(()=>restore(JSON.stringify({...p,quiz:{...p.quiz,...invalid}})))
 }
 p.study={ids:[],n:1}
 assert.throws(()=>restore(JSON.stringify(p)))
})
test('Assisted success does not hide an unresolved question',()=>{
 const p=fresh(),q=find('qa-155')
 record(p,q,0,'','','')
 record(p,q,1,'','','','quiz',true)
 assert.equal(adaptive(p,data.questions.filter(x=>x.skill===q.skill),1)[0].id,q.id)
 assert.equal(p.errors[0].left,2)
})

test('Syntax feedback pinpoints slots and tolerates casing and indentation',async()=>{
 const {mismatches}=await import('../dist/js/train.js')
 assert.deepEqual(mismatches(['BEGIN','    RETURN 1;','END;'],['begin','return 1;','end;']),[])
 assert.deepEqual(mismatches(['FUNCTION','RETURNS','RETURN'],['function','return','returns']),[2,3])
})
