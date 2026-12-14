import {test} from 'node:test'
import assert from 'node:assert/strict'
import request from 'supertest'
import {makeApp} from '../backend/server.js'
import {validatePayload} from '../backend/sandbox.js'
import {equalResults,compare,aggregate} from '../backend/grade.js'
import {batches,validate} from '../backend/policy.js'
import {exercises} from '../dist/data/practice.js'

const headers={Host:'127.0.0.1:4317',Origin:'http://127.0.0.1:4317','X-DBM-Lab':'1'}
const example={code:'SELECT 2 AS x;',schema:'sales'}
const offline=()=>makeApp({available:async()=>false})
test('All reference solutions pass the lab input gate, not a SQL compilation test',()=>{
 for(const i of exercises){const r=validatePayload('grade',{id:i.id,code:i.solution});assert.equal(r.schema.id,i.schema)}
 assert.deepEqual(batches('SELECT 1;\nGO\r\nSELECT 2;'),['SELECT 1;','SELECT 2;'])
 assert.throws(()=>validate(''));assert.throws(()=>validate('SELECT 1;'+' '.repeat(17000)))
 assert.throws(()=>validatePayload('grade',example))
})
test('REST gate rejects absent origin / browser marker / bad course ids and oversize inputs',async()=>{
 const api=request(offline())
 await api.post('/api/run').set('Host',headers.Host).send(example).expect(403)
 await api.post('/api/grade').set(headers).send({...example,id:'unknown'}).expect(400)
 await api.post('/api/run').set(headers).send({...example,code:'SELECT 1;'+' '.repeat(35000)}).expect(400)
 await api.get('/api/status').set(headers).expect(200,{online:false,busy:false})
 await api.post('/api/run').set(headers).send(example).expect(503)
})
test('REST checks and student progress remain separate; no private assets served',async()=>{
 let called=0
 const api=request(makeApp({available:async()=>true,run:async(kind,payload)=>{called++;assert.equal(kind,'run');assert.equal(payload.code,example.code);return {mock:true}}}))
 await api.post('/api/run').set(headers).send(example).expect(200,{mock:true})
 assert.equal(called,1)
 for(const path of ['/backend/hidden.json','/source/curriculum.pdf','/package.json'])await api.get(path).set(headers).expect(404)
 await api.get('/').set(headers).expect(200,/Database Mastery/)
})
test('REST caps request frequency and prevents overlapping operations',async()=>{
 const api=request(offline())
 for(let i=1;i<=18;i++)await api.post('/api/run').set(headers).send(example).expect(503)
 await api.post('/api/run').set(headers).send(example).expect(429)
 let unlock,signal
 const started=new Promise(resolve=>signal=resolve)
 const gated=request(makeApp({available:async()=>true,run:()=>{signal();return new Promise(r=>unlock=r)}}))
 const first=gated.post('/api/run').set(headers).send(example).then(r=>r.status)
 await started
 await gated.post('/api/run').set(headers).send(example).expect(429)
 unlock({mock:true});assert.equal(await first,200)
})
const set=(rows,typ='int')=>[{types:[typ],rows}]
test('SQL semantic comparison respects duplicates, NULL, ordering and types, ignores aliases',()=>{
 const a=set([[1],[2],[null],[1]]),b=set([[1],[null],[2],[1]])
 a[0].columns=['Total'];b[0].columns=['Tong']
 assert.equal(equalResults(a,b),true);assert.equal(equalResults(a,b,true),false)
 assert.equal(equalResults(a,set([[1],[2],[null]])),false)
 assert.equal(equalResults(b,set([[1],[null],[2],[1]],'varchar')),false)
 assert.equal(equalResults(set([[null]]),set([['NULL']])),false)
 const audit={name:'SaleAudit',types:['int','char'],columns:['AuditID','Value']}
 assert.equal(equalResults([{...audit,rows:[[1,'a'],[2,'b']]}],[{...audit,rows:[[1,'b'],[2,'a']]}]),true)
})
test('SQL grading requires the expected changes and business rejection, not syntax failure',()=>{
 const a={compiled:true,type:'TR',params:[],events:['table','INSERT'],rejected:true,after:set([[3]]),sets:[]}
 const test={expectError:true}
 assert.ok(compare(a,a,test).pass)
 assert.ok(!compare({...a,after:set([[4]])},a,test).pass)
 assert.ok(!compare({...a,rejected:false},a,test).pass)
 assert.ok(!compare({...a,error:'Không biên dịch được'},a,test).pass)
 assert.ok(!compare({...a,events:['table','UPDATE']},a,test).pass)
 const yes=compare(a,a,test),no=compare({...a,after:set([[4]])},a,test)
 assert.equal(aggregate([yes,{...no,hidden:true}]).score,80)
 assert.equal(aggregate([yes,{...no,hidden:true}]).passed,false)
 assert.equal(aggregate([yes,{...yes,hidden:true}]).passed,true)
 assert.throws(()=>aggregate([yes]))
})
