import {E,$,page,button,link,badge,note,field,select,meter,block,table,refresh,toast} from './ui.js'
const modes={architecture:'Kiến trúc SQL Server',trigger:'INSERTED và DELETED',transaction:'Transaction',sessions:'Hai phiên đồng thời'}
const state={event:'UPDATE',batch:2,invalid:false,tx:[],points:[],amount:30,closed:'',pair:'dirty',step:0}
const moneyRows=a=>table(['Tài khoản','Số dư'],[['An',a[0]],['Bình',a[1]]])
function architecture(){
 const layers=[['Client · SSMS','Gửi truy vấn qua TDS, nhận tập kết quả.'],['Protocol Layer','Nhận yêu cầu qua Shared Memory, TCP/IP hoặc Named Pipes.'],['Relational Engine','Parser phân tích. Optimizer chọn kế hoạch nếu cần biên dịch. Executor thực thi.'],['Storage Engine','Access Methods đọc các trang qua Buffer Manager. Transaction Manager phối hợp khóa và nhật ký.'],['Tệp dữ liệu','MDF và NDF chứa trang dữ liệu; LDF lưu nhật ký giao dịch.']]
 return `<section class="box"><h2>Theo dấu một câu SELECT</h2>${block('SELECT ProductName FROM dbo.tblProduct;')}<div class="flow">${layers.map(([t,p],i)=>`<div><small>Bước ${i+1}</small><strong>${t}</strong><p class="sub">${p}</p></div>`).join('')}</div>
 ${note('Nếu kế hoạch phù hợp đang nằm trong Plan Cache, máy chủ có thể sử dụng lại. Nếu trang đã ở Data Cache, không cần đọc tệp lần nữa. Đây là hai quyết định khác nhau.','highlight')}
 ${link('Ôn kiến trúc','quiz/chapter/1','btn primary')}</section>`
}
export function triggerSim(ev,n,bad){
 const initial=[['R01','P1',3],['R01','P2',4],['R02','P1',5]],d=ev==='INSERT'?[]:initial.slice(0,n)
 const i=ev==='DELETE'?[]:Array.from({length:n},(_,j)=>[ev==='INSERT'?'R03':'R01','P'+(j+1),j===n-1&&bad?-1:7])
 const rejected=i.some(r=>r[2]<0)
 const after=rejected?initial:ev==='INSERT'?[...initial,...i]:[...i,...initial.slice(n)]
 return {initial,d,i,rejected,after}
}
function trigger(){
 const {event:ev,batch:n,invalid:bad}=state
 const {initial,d,i,rejected,after}=triggerSim(ev,n,bad)
 const sql=ev==='INSERT'?`INSERT dbo.ChiTiet(Phieu,SP,SL) VALUES\n${i.map(([p,k,q])=>`('${p}','${k}',${q})`).join(',\n')};`:
 (ev==='UPDATE'?`UPDATE dbo.ChiTiet SET SL=${bad?`CASE WHEN SP='P${n}' THEN -1 ELSE 7 END`:'7'}`:'DELETE FROM dbo.ChiTiet')+` WHERE Phieu='R01'${n===1?" AND SP='P1'":''};`
 const tbl=(title,rows)=>`<div class="stack tight"><h3>${title} · ${rows.length} dòng</h3>${table(['Phieu','SP','SL'],rows)}</div>`
 return `<section class="box"><div class="row">${field('Thao tác',select('event',['INSERT','UPDATE','DELETE'].map(x=>[x,x]),ev))}${field('Số lượng dòng',select('batch',[[1,'Một dòng'],[2,'Nhiều dòng']],n))}${ev!=='DELETE'?`<label class="check"><input type="checkbox" id="invalid" ${bad?'checked':''}>Dòng cuối có SL âm</label>`:''}</div>
 <div class="duo">${tbl('Trước thao tác',initial)}${block(sql,'Câu lệnh')}</div>
 <div class="duo">${tbl('INSERTED · mới',i)}${tbl('DELETED · cũ',d)}</div>
 ${block(`CREATE OR ALTER TRIGGER dbo.trgSL ON dbo.ChiTiet
AFTER INSERT, UPDATE, DELETE AS
BEGIN
    SET NOCOUNT ON;
    IF EXISTS (SELECT 1 FROM inserted WHERE SL < 0)
        THROW 51001, N'Số lượng âm', 1;
END;`,'Logic kiểm tra · ví dụ bổ sung')}
 <div class="duo">${tbl('Kết thúc',after)}${note(rejected?'ROLLBACK · Một dòng âm khiến toàn bộ thao tác bị hủy. Không có dòng hợp lệ nào của lệnh này được giữ lại.':'COMMIT · Không có dòng mới nào mang số lượng âm. Mỗi lệnh kích hoạt một lần, không phải mỗi dòng một lần.',rejected?'bad':'ok')}</div>
 <small>Ví dụ giản lược: khóa (Phieu, SP), SL int, mỗi lệnh chạy trong giao dịch tự động. Hai bảng ảo chỉ tồn tại trong Trigger.</small></section>`
}
let base=[100,50],current=base,checkPoint
function tx(){
 const active=state.tx.length>0
 return `<section class="box"><h2>Chuyển tiền từ An sang Bình</h2><div class="duo"><div class="stack tight"><h3>Đã ghi nhận</h3>${moneyRows(base)}</div><div class="stack tight"><h3>Trong phiên A</h3>${moneyRows(current)}</div></div>
 <div class="row">${button('BEGIN TRAN','tx:begin','play','primary')}${button('SAVE TRAN Moc','tx:save','save','',active?'':'disabled')}${button('ROLLBACK TRAN Moc','tx:undo','rotate-ccw','',checkPoint?'':'disabled')}</div>
 <div class="row">${field('Số tiền',`<input id="amount" type="number" min="1" max="100" value="${state.amount}">`)}${button('Chuyển','tx:move','workflow','',active?'':'disabled')}${button('COMMIT','tx:commit','check','',active?'':'disabled')}${button('ROLLBACK','tx:abort','x','',active?'':'disabled')}${button('Đặt lại','tx:reset','refresh-cw')}</div>
 ${note('@@TRANCOUNT = '+state.tx.length+' · '+(state.closed||'Bắt đầu một giao dịch. Thử lồng hai BEGIN rồi COMMIT một lần.'),'highlight')}
 ${state.points.length?block(state.points.join('\n'),'Các bước mô phỏng',false):''}</section>`
}
const flows={
 dirty:['Dirty Read',['UPDATE giá 100 thành 80','Chưa đọc','A giữ X','Bản 80 chưa commit.'],['Chưa commit','READ UNCOMMITTED đọc 80','A giữ X','B nhìn thấy dữ liệu chưa xác nhận.'],['ROLLBACK','Đã tính theo 80','Giải phóng','Giá thật trở lại 100. READ COMMITTED ngăn đọc bẩn.']],
 lost:['Lost Update',['Đọc 100','Đọc 100','S nhả sau đọc','Cả hai tính trên bản cũ.'],['Ghi 100 + 10, COMMIT','Giữ bản 100','X rồi nhả','Đã lưu 110.'],['Kết thúc','Ghi 100 − 20, COMMIT','X rồi nhả','Còn 80 thay vì 90. Cập nhật tương đối ngay trong lệnh UPDATE.']],
 non:['Non-repeatable Read',['Đọc giá 100','Chờ','S đã nhả','A đọc lần đầu.'],['Còn giao dịch','UPDATE giá 120, COMMIT','X rồi nhả','B sửa đúng dòng A vừa đọc.'],['Đọc lại ra 120','Kết thúc','S','READ COMMITTED cho phép. REPEATABLE READ giữ khóa đọc dòng lâu hơn.']],
 phantom:['Phantom Read',['Đếm 2 dòng giá dưới 100','Chờ','S trên dòng','Không khóa khoảng.'],['Còn giao dịch','Thêm giá 90, COMMIT','X rồi nhả','Xuất hiện một dòng mới thỏa điều kiện.'],['Đếm lại ra 3 dòng','Kết thúc','S','SERIALIZABLE ngăn bóng ma bằng bảo vệ phạm vi.']],
 dead:['Deadlock',['Sửa dòng 1','Sửa dòng 2','A: X1 · B: X2','Hai khóa khác nhau.'],['Chờ sửa dòng 2','Chờ sửa dòng 1','A đợi B · B đợi A','Vòng chờ.'],['Ví dụ A bị chọn rollback','Sửa dòng 1 và COMMIT','Giải phóng','Có thể chọn nạn nhân khác. Giữ thứ tự truy cập đồng nhất để giảm rủi ro.']]
}
function sessions(){
 const f=flows[state.pair],n=state.step
 return `<section class="box"><div class="between">${field('Tình huống',select('pair',Object.entries(flows).map(([k,v])=>[k,v[0]]),state.pair))}${badge('Bước '+(n+1)+' / 3')}</div>
 ${table(['Phiên A','Phiên B','Khóa'],f.slice(1,n+2).map(x=>x.slice(0,3)))}${note(f[n+1][3],'highlight')}
 <div class="row">${button('Bước trước','step:-1','','',n?'':'disabled')}${button('Bước kế','step:1','','primary',n===2?'disabled':'')}${button('Làm lại','step:0','rotate-ccw')}</div>
 <p class="sub">S: đọc chia sẻ. X: ghi độc quyền. Mô hình dùng khóa, không bật phiên bản dòng cho READ COMMITTED. Lịch thực tế còn tùy cấu hình và kế hoạch truy vấn.</p></section>`
}
export function view(a,b){if(!Object.hasOwn(modes,b))return;return page(modes[b],'Mô phỏng trực quan · Không thực thi SQL Server.',link('Giáo trình','book','btn'))+'<div class="row">'+Object.entries(modes).map(([k,v])=>link(v,'sim/'+k,'btn '+(k===b?'active':''))).join('')+'</div>'+({architecture,trigger,transaction:tx,sessions})[b]()}
export function mount(){for(const el of document.querySelectorAll('#main select,#invalid'))el.onchange=()=>{state[el.id]=el.id==='invalid'?el.checked:el.id==='batch'?+el.value:el.value;state.step=0;refresh()}}
export function act(a,[x]){
 if(a==='step'){state.step=+x?Math.max(0,Math.min(2,state.step+(+x))):0;refresh()}
 if(a!=='tx')return
 const s=state,t=s.tx
 if(x==='begin'){t.push(true);s.closed='Chỉ COMMIT ngoài cùng mới chốt dữ liệu.'}
 if(x==='save'){checkPoint=[...current];s.closed='Đã đặt mốc.'}
 if(x==='undo'){current=[...checkPoint];s.closed='Đã quay về mốc, giao dịch vẫn mở.'}
 if(x==='move'){s.amount=Number($('#amount').value);if(!Number.isInteger(s.amount)||s.amount<1||s.amount>current[0]){s.amount=30;return toast('Nhập số nguyên dương không vượt số dư của An.')}current=[current[0]-s.amount,current[1]+s.amount];s.closed='Số dư mới chưa được chốt.'}
 if(x==='commit'){t.pop();s.closed=t.length?'Vẫn còn giao dịch ngoài.':'Đã ghi nhận thay đổi.';if(!t.length){base=current;checkPoint=null}}
 if(x==='abort'||x==='reset'){if(x==='reset'){base=[100,50];s.points=[]}current=base;t.length=0;checkPoint=null;s.closed=x==='abort'?'Hoàn tác toàn bộ giao dịch.':''}
 if(x!=='reset')s.points.push(({begin:'BEGIN TRAN',save:'SAVE TRAN Moc',undo:'ROLLBACK TRAN Moc',move:'-- Chuyển '+s.amount,commit:'COMMIT',abort:'ROLLBACK'})[x]+'    -- @@TRANCOUNT: '+t.length)
 refresh()
}
