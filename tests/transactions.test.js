import test from 'node:test'
import assert from 'node:assert/strict'
import {data,find} from '../dist/js/ui.js'
import {exams as original} from '../dist/data/curriculum.js'
import {evaluate,restore,fresh} from '../dist/js/progress.js'
import {view,combined} from '../dist/js/transactions.js'
import {view as exam,assemble} from '../dist/js/exam.js'
import {validate} from '../backend/policy.js'

test('Each new mock pairs a trigger with a transaction on the same schema and preserves 10 points',()=>{
 assert.equal(data.exams.length,20)
 for(const e of data.exams){
  assert.equal(e.items.length,6)
  assert.equal(e.items.reduce((s,i)=>s+i.points,0),10)
  const [trigger,tx]=e.items.slice(-2).map(i=>find(i.id))
  assert.equal(trigger.skill,'trigger')
  assert.equal(tx.trigger,trigger.id)
  assert.equal(tx.schema,trigger.schema)
  assert.equal(tx.criteria.length,4)
  assert.equal(evaluate(tx,tx.answer),null)
  assert.match(exam('exams',e.id),/Transaction/)
 }
 const p=fresh()
 p.reports=[{...original[0],start:1,at:10}]
 assert.equal(restore(JSON.stringify(p)).reports[0].items.length,5)
})
test('Explicit, implicit and autocommit examples have distinct opening and closing behavior',()=>{
 assert.equal(data.transactions.length,20)
 assert.equal(new Set(data.transactions.map(t=>t.mode)).size,3)
 for(const {num,mode,pick,write} of data.transactions){
  assert.match(view('transactions',num),/Thi 2 câu này/)
  assert.match(exam('exams','pair',num),/2 câu/)
  assert.equal(pick.options.filter(x=>evaluate(pick,x)).length,1)
  const sql=write.answer
  assert.ok(validate(combined(write)).length>=2)
  assert.equal(/BEGIN TRAN;/i.test(sql),mode==='explicit')
  assert.equal(/IMPLICIT_TRANSACTIONS ON/i.test(sql),mode==='implicit')
  if(mode==='auto')assert.doesNotMatch(sql,/COMMIT|ROLLBACK|IMPLICIT_TRANSACTIONS/i)
  else {
   assert.match(sql,/(COMMIT|ROLLBACK) TRAN;[\s\S]*END TRY/)
   assert.match(sql,/IF XACT_STATE\(\) <> 0 ROLLBACK TRAN;/)
   if(mode==='implicit')assert.equal(sql.match(/IMPLICIT_TRANSACTIONS OFF/g).length,2)
  }
 }
})
test('Custom mixed exams have aligned cases and solo transaction tests work across levels',()=>{
 for(const level of [0,1,2,3]){
  const groups=['general','insert','function','procedure','trigger','transaction'].map(k=>({k,weight:1}))
  const items=assemble({level},groups,6)
  assert.equal(new Set(items.map(i=>i.id)).size,6)
  assert.equal(find(items[5].id).trigger,items[4].id)
  assert.ok(find(assemble({level},groups.slice(-1),1)[0].id).tx)
 }
})
