// Explicit, opt-in engine suite. Only callable inside the disposable Compose app.
import assert from 'node:assert/strict'
import {ready,execute} from '../backend/sandbox.js'
import {exercises} from '../dist/data/practice.js'
if(!await ready()){
 console.error('Chưa có SQL Server Developer riêng. KHÔNG chạy hay xác nhận kiểm thử SQL.')
 process.exit(2)
}
const all=process.argv.includes('--all')
const ids=process.argv.slice(2).filter(i=>!i.startsWith('--'))
const selected=all?exercises:exercises.filter(e=>(ids.length?ids:['trigger-001','function-001','procedure-001','insert-001']).includes(e.id))
assert.ok(selected.length)
let failed=0
for(const ex of selected){
 try{
  const r=await execute('grade',{id:ex.id,code:ex.solution})
  assert.ok(r.passed&&r.score===100,'Lời giải chưa đạt mọi ca kiểm thử')
  console.log('Đạt',ex.id,r.tests.length,'ca')
 }catch(e){failed++;console.error('Chưa đạt',ex.id,e.name)}
}
const free=await execute('run',{schema:'school',code:'SELECT 2 + 3 AS Tong;'})
assert.equal(free.sets[0].rows[0][0],5)
const equivalent=await execute('grade',{id:'procedure-001',code:'CREATE OR ALTER PROC dbo.uspLab @MaSV varchar(6) AS SELECT s.MaSV, s.HoTen, s.MaLop, s.TinChi FROM dbo.SinhVien AS s WHERE @MaSV = s.MaSV;'})
assert.equal(equivalent.passed,true)
const wrong=await execute('grade',{id:'trigger-001',code:'CREATE OR ALTER TRIGGER dbo.trgRule ON dbo.tblReceiptNoteDetail AFTER INSERT AS BEGIN SET NOCOUNT ON; END;'})
assert.equal(wrong.passed,false)
console.log('Lời giải đối chứng đã chạy:',selected.length,'· không đạt:',failed)
if(failed)process.exitCode=1
