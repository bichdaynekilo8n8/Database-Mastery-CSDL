// Result comparison deliberately does NOT inspect solution text.
import {isDeepStrictEqual as same} from 'node:util'

function canonical(set,ordered){
 const audit=['SaleAudit','NhatKySV','NhatKyMuon','NhatKyLuong'].includes(set.name)&&['AuditID','ID'].includes(set.columns?.[0])
 const rows=set.rows.map(row=>JSON.stringify(audit?row.slice(1):row))
 return {types:set.types,rows:ordered?rows:rows.sort()}
}
export const equalResults=(a,b,ordered=false)=>a.length===b.length&&a.every((r,i)=>same(canonical(r,ordered),canonical(b[i],ordered)))
export function compare(actual,expected,test){
 const object=actual.compiled&&actual.type===expected.type&&same(actual.events,expected.events)&&same(actual.changed,expected.changed)
 const params=object&&same(actual.params,expected.params)&&same(actual.shape,expected.shape)
 const behavior=actual.rejected===!!test.expectError
 const safe=actual.after&&expected.after&&equalResults(actual.after,expected.after)
 const outcome=behavior&&equalResults(actual.sets,expected.sets,test.ordered)
 const message=actual.error||(actual.type==='DML'&&(!object||!params)?'Đối chiếu bảng đích, danh sách cột và số dòng chèn trên từng bảng.':!object?'Kiểm tra loại đối tượng, tên công khai và sự kiện.':!params?'Xem kiểu, thứ tự tham số, OUTPUT và kiểu trả về.':!behavior?test.expectError?'Phải từ chối toàn bộ thao tác sai.':'Dữ liệu hợp lệ bị từ chối.':!safe?'Dữ liệu sau lệnh khác mẫu. Kiểm tra khóa, tổng trên nhiều dòng và các dòng không liên quan.':!outcome?'Tập kết quả khác về giá trị, số dòng, kiểu hoặc thứ tự bắt buộc.':'Khớp kết quả và trạng thái dữ liệu.')
 return {object,params,pass:!!(object&&params&&outcome&&safe&&!actual.error),message}
}
export function aggregate(rows,rubric=[20,20,40,20]){
 if(!rows.length||!rows.some(x=>!x.hidden)||!rows.some(x=>x.hidden))throw Error('Thiếu bộ kiểm thử.')
 const rate=a=>a.filter(x=>x.pass).length/a.length
 const parts=[+rows.every(x=>x.object),+rows.every(x=>x.params),rate(rows.filter(x=>!x.hidden)),rate(rows.filter(x=>x.hidden))]
 const points=parts.map((p,i)=>p*rubric[i])
 return {score:Math.round(points.reduce((a,b)=>a+b)*100)/100,points:points.map(n=>Math.round(n*100)/100),tests:rows,passed:rows.every(x=>x.pass)}
}
