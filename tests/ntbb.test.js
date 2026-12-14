import test from 'node:test'
import assert from 'node:assert/strict'
import {ntbb} from '../dist/data/ntbb-schema.js'
import {drills,papers} from '../dist/data/ntbb.js'
import {find} from '../dist/js/ui.js'
import {preview} from '../dist/js/ntbb.js'
import {evaluate} from '../dist/js/progress.js'

test('NTBB seed has complete references, stable totals and no preinstalled answers',()=>{
 const tables=new Map(ntbb.tables.map(t=>[t.name,t.rows]))
 assert.equal(tables.size,12)
 assert.equal(ntbb.tables.flatMap(t=>t.rows).length,114)
 assert.doesNotMatch(ntbb.sql,/CREATE (TRIGGER|DATABASE)|[a-z0-9]@sv\.ute|\d{12}/i)
 const keys=[...ntbb.sql.matchAll(/ALTER TABLE dbo\.(\w+) ADD CONSTRAINT FK_\w+\s+FOREIGN KEY \((\w+)\) REFERENCES dbo\.(\w+)/g)]
 assert.equal(keys.length,11)
 for(const [,child,col,parent] of keys){
  const idx=ntbb.tables.find(t=>t.name===child).columns.indexOf(col)
  for(const row of tables.get(child))assert.ok(tables.get(parent).some(p=>p[0]===row[idx]))
 }
 const total=(t,id)=>tables.get(t).filter(r=>r[0]===id).reduce((s,r)=>s+r[2]*r[3],0)
 assert.equal(total('ChiTietDonHang','NTB001'),325000)
 assert.equal(total('ChiTietPhieuNhap','PN510001'),1240000)
 assert.equal(tables.get('KhuyenMai')[5][4],6)
})
test('All NTBB papers link the correct trigger, answer and grading criteria',()=>{
 assert.equal(new Set(drills.map(q=>q.id)).size,18)
 for(const p of papers){
  assert.equal(p.items.reduce((s,i)=>s+i.points,0),10)
  const qs=p.items.map(i=>find(i.id))
  assert.equal(qs[5].setup,qs[4].answer)
  assert.equal(+evaluate(qs[0],qs[0].answer),1)
  for(const q of qs.slice(1)){
   assert.equal(q.criteria.length,4)
   assert.equal(evaluate(q,q.answer),null)
  }
 }
})
test('Inventory preview reverses changes and rejects negative balances',()=>{
 assert.equal(preview(100,2,5,false).after,97)
 assert.equal(preview(100,2,5,true).after,103)
 assert.equal(preview(100,5,0,false).after,105)
 assert.deepEqual(preview(0,0,1,false),{after:0,delta:-1,rejected:true})
})
test('Each transaction mode has two recognition problems',()=>{
 const qs=Array.from({length:6},(_,i)=>find('ntbb-mode-'+i))
 for(const mode of qs[0].options)assert.equal(qs.filter(q=>q.answer===mode).length,2)
})
