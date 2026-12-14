import {ntbb} from '../data/ntbb-schema.js'
import {drills,papers} from '../data/ntbb.js'
import {P,$,page,details,link,rowLink,select,field,note,block,meter,table,find} from './ui.js'
import {schemaView} from './lab.js'

const products=ntbb.tables.find(t=>t.name==='SanPham').rows
export function preview(stock,old,next,incoming){
 const delta=(next-old)*(incoming?1:-1)
 return {delta,after:stock+delta<0?stock:stock+delta,rejected:stock+delta<0}
}
export function view(_,id){
 const current=papers.find(p=>p.id===id)||papers[0]
 const solved=q=>P.events.some(e=>e.id===q.id&&e.score===1&&!e.assisted)
 const done=drills.filter(solved).length
 const next=drills.find(q=>!solved(q))
 return page('NTBB_5106 · Bán hàng','12 bảng · 114 dòng dữ liệu · 3 đề thực hành',link('SQL Playground','lab/free/ntbb','btn','square-terminal')+link(next?'Luyện câu tiếp theo':'Ôn lại từ đầu','quiz/one/'+(next||drills[0]).id,'btn primary','play'))+
 `<section class="box stack tight"><div class="between"><h2>Luyện theo nghiệp vụ</h2><strong>${done} / ${drills.length} câu trong đề đã đạt</strong></div>
 ${meter(done*100/drills.length)}
 <div class="row">${papers.map((p,i)=>link((i+1)+'. '+p.title.split(' · ')[1],'ntbb/'+p.id,'btn '+(p===current?'active':''))).join('')}</div>
 <p class="sub">Mỗi câu bắt đầu từ dữ liệu gốc đã ẩn danh. Riêng câu 6 dùng thêm trigger ở câu 5. Mở lược đồ trong đề để lấy mã chuẩn bị.</p>
 ${current.items.map(({id},i)=>{
   const q=find(id)
   return rowLink('quiz/one/'+id,(i+1)+'. '+q.topic,q.prompt,solved(q)?'circle-check':['table-2','square-plus','square-function','workflow','zap','refresh-cw'][i])
 }).join('')}
 <div class="row">${link('Thi thử 6 câu · 10 điểm','exams/'+current.id,'btn primary','clipboard-list')}${link('Khởi động với 3 câu tính nhanh','quiz/ntbb','btn')}</div>
 <small>GitHub Pages chấm trắc nghiệm. Bài viết SQL có đáp án để tự đối chiếu, đề thi có thang điểm từng ý. Dùng SQL Server để chạy mã thật.</small></section>
 <section class="box stack"><h2>Mô phỏng trigger tồn kho</h2>
 <p>Thử sửa một dòng từ 2 lên 5. Đổi giữa bán và nhập để xem vì sao dấu của chênh lệch đổi theo. Đặt lượng cũ bằng 0 khi thêm, lượng mới bằng 0 khi xóa.</p>
 <div class="row">${field('Nghiệp vụ',select('kind',[['sale','Bán hàng'],['receipt','Nhập kho']],'sale'))}
 ${field('Sản phẩm',select('product',products.map(([id,name])=>[id,id+' · '+name]),products[0][0]),'grow')}</div>
 <div class="row">${['deleted · Lượng cũ','inserted · Lượng mới'].map((s,i)=>field(s,`<input type="number" min="0" max="2147483647" id="qty${i}" value="${i?5:2}">`,'grow')).join('')}</div>
 <div id="movement" aria-live="polite"></div>
 ${details('Vì sao phải GROUP BY maSP?',block("UPDATE dbo.ChiTietDonHang\nSET soLuongDat = soLuongDat + 1\nWHERE maSP = 'SP106001';")+note('Sau khi cài trigger bán hàng, ba đơn NTB001, NTB002 và NTB004 cùng tăng một chiếc. Tổng cũ 7, tổng mới 10. Tồn kho phải giảm từ 100 xuống 97. UNION ALL giữ đủ ba lần thay đổi.'))}
 </section>
 <section class="box stack tight"><h2>Chọn cách quản lý giao dịch</h2>
 <div>${link('Luyện 6 câu chọn loại giao dịch','quiz/modes','btn primary','play')}</div>
 ${table(['Dấu hiệu trong đề','Cách làm'],[['Một INSERT kèm trigger, phiên mặc định','Autocommit. Trigger dùng chung giao dịch với INSERT.'],['Nhiều lệnh phải cùng thành công hoặc cùng hủy','Trong phiên mặc định, dùng BEGIN TRAN, COMMIT và xử lý lỗi với ROLLBACK.'],['Đề yêu cầu chế độ ngầm','SET IMPLICIT_TRANSACTIONS ON. Lệnh thích hợp tự mở giao dịch. Vẫn phải chốt hoặc hủy rồi trả chế độ về OFF.']])}</section>
 <section class="box stack tight"><h2>Tra cứu dữ liệu và tải SQL</h2>
 <p>Chạy mã khởi tạo một lần trong CSDL trống. Dùng bản mới cho mỗi bài để tránh trùng khóa hoặc trừ tồn hai lần. Trong Playground cục bộ, dữ liệu đã nạp sẵn.</p>
 ${details('Tải bản thực hành .sql',block(ntbb.sql,'NTBB_5106 · SQL Server'))}
 ${schemaView(ntbb)}</section>`
}
export function mount(){
 function update(){
  const a=$('#qty0'),b=$('#qty1')
  if(![a,b].every(i=>i.checkValidity()&&i.value!==''))return $('#movement').innerHTML=note('Nhập số nguyên từ 0 đến 2147483647.','bad')
  const stock=products.find(p=>p[0]===$('#product').value)[3],incoming=$('#kind').value==='receipt'
  const {delta,after,rejected}=preview(stock,+a.value,+b.value,incoming)
  $('#movement').innerHTML=table(['Tồn đầu','Biến động','Tồn sau'],[[stock,delta,after]])+
   note(rejected?'Tồn dự kiến '+(stock+delta)+' vi phạm CK_SP_TonKho. Lệnh bị hủy, tồn giữ nguyên.':(incoming?'Nhập kho lấy mới trừ cũ':'Bán hàng lấy cũ trừ mới')+' → '+(incoming?b.value:a.value)+' − '+(incoming?a.value:b.value)+' = '+delta+'.',(rejected?'bad':'ok'))
 }
 for(const id of ['kind','product','qty0','qty1'])$('#'+id).oninput=update
 update()
}
