import {data,P,page,link,details,table,block,note,E,levels,select,field,route,$,find} from './ui.js'
import {schemaView} from './lab.js'

const sets=data.transactions
export const rules=()=>table(['Yêu cầu của đề','Cách mở','Khi kết thúc'],[
 ['Chủ động gộp nhiều thao tác','BEGIN TRAN trước bước đầu','COMMIT khi đủ điều kiện. Nếu lỗi, ROLLBACK khi còn giao dịch.'],
 ['Để lệnh đầu tự mở, tự quyết định khi nào chốt','SET IMPLICIT_TRANSACTIONS ON, sau đó chạy DML','COMMIT hoặc ROLLBACK rồi trả chế độ về ban đầu.'],
 ['Mỗi lệnh độc lập, phiên đang ở autocommit','Không cần BEGIN TRAN','Mỗi lệnh thành công được xác nhận riêng. Trigger đi cùng lệnh kích hoạt nó.']
])
export function combined(q){
 const trigger=find(q.trigger)
 return [q.setup,trigger.solution,q.answer].filter(Boolean).join('\nGO\n')
}
export function view(_,id='01'){
 const item=sets.find(x=>x.num===id)
 if(!item)return
 const {trigger,write,pick,num,title,level}=item
 const schema=data.schemas.find(s=>s.id===trigger.schema)
 const answered=new Set(P.events.filter(e=>e.score===1).map(e=>e.id))
 const count=sets.filter(x=>answered.has(x.pick.id)).length
 const options=sets.map(s=>[s.num,s.num+' · '+s.title+(answered.has(s.pick.id)?' ✓':'')])
 return page('Trigger và Transaction','Chọn cách mở giao dịch theo yêu cầu của từng câu.',link('Luyện 5 tình huống','quiz/tx','btn primary','play'))+
 `<section class="box">
 <div class="row">${field('Tình huống',select('txcase',options,num),'grow')}<small>${count}/${sets.length} câu chọn đúng cách mở</small></div>
 <h2>${num} · ${E(title)}</h2><small>${levels[level]} · ${E(schema.title)}</small>
 <div class="duo">
 <div class="stack tight"><h3>1. Viết Trigger</h3><p>${E(trigger.prompt)}</p>
 <div>${link('Tự viết Trigger','lab/'+trigger.id,'btn','square-terminal')}</div></div>
 <div class="stack tight"><h3>2. Xử lý giao dịch</h3><p>${E(item.task)}</p>
 <div class="row">${link('Chọn cách mở','quiz/one/'+pick.id,'btn soft')}${link('Viết Transaction','quiz/one/'+write.id,'btn','braces')}</div></div>
 </div>
 <small>Giả sử dùng phiên riêng, @@TRANCOUNT = 0 và IMPLICIT_TRANSACTIONS OFF trước khi làm bài.</small>
 ${details('Bảng và dữ liệu mẫu',schemaView(schema)+(write.setup?block(write.setup,'Chuẩn bị thêm trước khi tạo Trigger'):''))}
 ${details('Đối chiếu lời giải và kết quả dự kiến',note(write.explanation,'highlight')+block(combined(write),'T-SQL · chạy trên bộ dữ liệu mẫu mới')+note('Tự kiểm tra từng ý')+'<ul>'+write.criteria.map(c=>'<li>'+E(c)+'</li>').join('')+'</ul>')}
 <div class="between">${link('Thi 2 câu này','exams/pair/'+num,'btn primary','clipboard-list')}${link(num==='20'?'Về câu đầu':'Tình huống tiếp theo','transactions/'+sets[+num%sets.length].num,'btn','chevron-right')}</div>
 </section>
 <section class="box"><h2>Khi nào cần viết BEGIN TRAN?</h2>${rules()}
 <p>Trigger DML chạy trong giao dịch của lệnh gọi. Nếu đề chỉ yêu cầu kiểm tra dữ liệu trong Trigger, hãy kiểm tra cả tập inserted hoặc deleted. Đặt phần quản lý giao dịch nhiều bước ở đoạn lệnh gọi.</p>
 ${note('Không thấy BEGIN TRAN chưa đủ để kết luận đây là giao dịch ngầm định. Cần xem chế độ phiên và kiểm tra có giao dịch đang mở hay không.')}
 <div class="row">${link('Thử COMMIT và ROLLBACK','sim/transaction','btn')}${link('Học chương 4','book/4','btn')}</div>
 <small>Đọc thêm trên Microsoft Learn · <a href="https://learn.microsoft.com/en-us/sql/t-sql/statements/set-implicit-transactions-transact-sql?view=sql-server-ver16" target="_blank" rel="noopener">Chế độ giao dịch</a> · <a href="https://learn.microsoft.com/en-us/sql/relational-databases/triggers/dml-triggers?view=sql-server-ver16" target="_blank" rel="noopener">DML Trigger</a></small>
 </section>`
}
export function mount(){
 const el=$('#txcase')
 if(el)el.onchange=()=>route('transactions',el.value)
}
