import {P,E,$,$$,data,link,icon,topic,solo,page,button,badge,note,field,select,meter,block,details,table,Empty,find,url,skills,names,levels,rowLink,bookmark,save,submit,download,refresh,toast,route,normal} from './ui.js'
const {lessons,chapters,exercises,functions,comparison,insertErrors}=data
const practiced=x=>P.events.some(e=>e.id===x.id&&e.score===1)
const studied=x=>P.recall[x.id]?.marked
const lessonRow=i=>rowLink(url(i),i.title,i.source,studied(i)?'circle-check':'book-open',P.bookmarks.includes(i.id)?badge('Đã lưu'):'')
const topics={
 trigger:['Bảng chịu tác động','INSERT, UPDATE hay DELETE?','AFTER hay INSTEAD OF?','Lấy dòng mới, cũ hay cả hai?','Điều kiện nghiệp vụ','Từ chối toàn lệnh hay xử lý tiếp?','Nối đủ khóa, nhóm đúng cấp','Thử nhiều dòng và trường hợp biên'],
 function:['Xác định đầu vào','Cần một giá trị hay một bảng?','Chọn kiểu trả về','Khai báo tham số','Tính kết quả, không sửa bảng thật','RETURN đúng kiểu','Gọi trong SELECT hoặc FROM','Thử NULL và dữ liệu biên'],
 procedure:['Yêu cầu nghiệp vụ','Chọn tham số đầu vào','Chọn OUTPUT, RETURN hoặc tập kết quả','Xác định bảng liên quan','Kiểm tra điều kiện','Xử lý lỗi và giao dịch','Gọi bằng EXEC','Đối chiếu dữ liệu trước và sau'],
 insert:['Đọc khóa chính và khóa ngoại','Liệt kê cột đích','Xử lý IDENTITY và DEFAULT','Đối chiếu kiểu, thứ tự và NULL','Chọn VALUES hay SELECT','Kiểm tra trùng khóa','Xem xét Trigger đi kèm','Đối chiếu mọi dòng sau lệnh']
}
const card=(name,desc,target,k)=>`<a class="box linked" href="#${E(target)}"><h3>${icon(k)} ${E(name)}</h3><span class="sub">${E(desc)}</span></a>`
const compare=()=>table(['Tiêu chí','Trigger','Function','Procedure','Constraint'],comparison)
function chLessons(c){return lessons.filter(l=>l.chapter===c.id)}
function book(id){
 const c=chapters.find(i=>i.id===+id)
 if(c)return page('Chương '+c.id+' · '+c.title,'PDF tr. '+c.pages,link('Tất cả chương','book','btn'))+
 `<section class="box"><div>${chLessons(c).map(lessonRow).join('')}</div><div class="row">${link('Câu hỏi cuối chương','quiz/book/'+c.id,'btn primary','list-checks')}${link('Luyện 5 câu','quiz/short/'+c.id,'btn')+link('Ôn theo chương','quiz/chapter/'+c.id,'btn')}</div></section>`+
 ([3,4].includes(c.id)?link('Luyện Trigger và Transaction','transactions','btn soft','refresh-cw'):'')+
 ([1,3,4,5].includes(c.id)?simCards(c.id):'')
 return page('Giáo trình','Cơ sở dữ liệu II · ThS. Nguyễn Thị Hà Quyên · 06/2026',link('Phụ lục hàm','fn','btn','square-function'))+
 `<section class="box"><h2>Sáu chương học phần</h2><div>${chapters.map(ch=>{const items=chLessons(ch);return rowLink('book/'+ch.id,'Chương '+ch.id+'. '+ch.title,'PDF tr. '+ch.pages+' · '+items.length+' bài học','book-open',badge(items.filter(studied).length+'/'+items.length+' đã ôn'))}).join('')}</div></section>
 <h2>Hiểu bằng thao tác</h2>`+simCards()+note('Kiến thức giáo trình được diễn giải có dẫn trang PDF. Bài tập, mô phỏng, mẹo nhớ và lời giải là phần hỗ trợ ôn tập cá nhân, không phải đề chính thức.')
}
function simCards(ch){return `<div class="grid">${[[1,'architecture','Đường đi truy vấn','Từ SSMS đến tệp dữ liệu','server'],[3,'trigger','INSERTED và DELETED','Theo dấu thay đổi của nhiều dòng','zap'],[4,'transaction','Transaction','Thử COMMIT hoặc ROLLBACK','rotate-ccw'],[5,'sessions','Tương tranh','Theo dõi hai phiên làm việc','columns-2']].filter(i=>!ch||i[0]===ch).map(([_,s,t,d,k])=>card(t,d,'sim/'+s,k)).join('')}</div>`}
const markButtons=()=>button('Chưa nhớ','mark:0','rotate-ccw')+button('Đã tự trả lời đúng','mark:1','check')
function lesson(l){
 if(!l?.concept)return
 P.last=l.id;save()
 const recall=P.recall[l.id]||{},next=lessons[lessons.indexOf(l)+1],prev=lessons[lessons.indexOf(l)-1],k=l.skill
 return page(l.title,'Chương '+l.chapter+' · '+l.source,bookmark(l.id)+link('Chương '+l.chapter,'book/'+l.chapter,'btn'))+
 `<div class="stack"><section class="box">
 <div class="between"><h2>Khái niệm</h2>${badge('Theo giáo trình')}</div><p>${E(l.concept)}</p>
 ${l.diagram?block(l.diagram,'Sơ đồ minh họa',false):''}<div class="duo"><div class="stack tight"><h3>Hiểu đơn giản</h3><p>${E(l.explain)}</p></div><div class="stack tight"><h3>Khi nào dùng?</h3><p>${E(l.use)}</p></div></div>
 ${l.extra?note('Bổ sung · '+l.extra,'highlight'):''}</section>
 <section class="box"><h2>${l.original?'Đối chiếu với bản gốc':'Cú pháp và ví dụ'}</h2>${block(l.syntax,'Khuôn mẫu')}
 <div class="${l.original?'duo':'stack'}">${l.original?block(l.original,'Trích giáo trình · '+l.source):''}${block(l.example,l.original?'Bản đề xuất · cần thử trên SQL Server':'Ví dụ minh họa')}</div>
 <h3>Phân tích từng bước</h3><ol class="checklist">${l.lines.map(s=>'<li>'+E(s)+'</li>').join('')}</ol>${note('Kết quả dự kiến · '+l.result,'ok')}
 <div class="duo">${note('Dễ nhầm · '+l.mistake,'bad')}${note('Mẹo nhớ · '+l.tip,'highlight')}</div>
 <div class="row">${link('Mở SQL Playground','lab','btn','square-terminal')}${topics[k]?link('Bài thực hành','practice/'+k,'btn'):''}</div></section>
 ${[1,3,4,5].includes(l.chapter)?simCards(l.chapter):''}
 <section class="box"><h2>Tự nhớ lại</h2><p>${E(l.task)}</p><h3>${E(l.check)}</h3>
 <textarea id="recall" data-id="${E(l.id)}" aria-label="Câu trả lời" maxlength="5000" placeholder="Không nhìn lại bài, thử viết cách bạn hiểu…">${E(recall.text)}</textarea>
 <div>${button('Đối chiếu đáp án','reveal','eye','primary')}</div>
 <div class="stack" id="answer" ${recall.marked&&!recall.editing?'':'hidden'}>${note(l.answer,'highlight')}<div class="row">${recall.marked&&!recall.editing?button('Tự trả lời lại','again','rotate-ccw'):markButtons()}</div>${recall.marked?badge('Đã tự đối chiếu','ok'):''}</div>
 </section>
 <div class="between">${prev?link('Bài trước',url(prev),'btn'):''}${link('Kiểm tra chương','quiz/chapter/'+l.chapter,'btn')}${next?link('Bài tiếp theo',url(next),'btn primary'):link('Phụ lục','fn','btn primary')}</div></div>`
}
function practice(k='all',difficulty=P.opt.level,compact=false){
 const pool=exercises.filter(i=>k==='all'||i.skill===k)
 return (compact?'':page('Bài thực hành SQL','Viết lời giải, chạy bộ kiểm thử hoặc tự đối chiếu.',link('Tự do viết SQL','lab','btn')))+
 `<section class="box"><div class="between"><h2>${pool.length} bài thực hành</h2>${link('Tất cả chủ đề','practice/all','text')}</div>
 <div class="row">${field('Tìm đề','<input id="needle" type="search" placeholder="Tên bài hoặc yêu cầu">','grow')}${field('Độ khó',select('difficulty',levels,difficulty))}${field('Dữ liệu',select('schemaFilter',[['','Tất cả'],...data.schemas.map(i=>[i.id,i.title])],''))}${field('Kết quả',select('status',['Tất cả','Chưa đạt','Đã đạt'],0))}</div>
 <small id="count"></small><div class="list">${pool.map(i=>`<div class="exercise" data-id="${E(i.id)}">${rowLink(url(i),i.title,i.id.toUpperCase()+' · '+data.schemas.find(s=>s.id===i.schema)?.title,practiced(i)?'circle-check':'file-code-2',badge(levels[i.level]))}</div>`).join('')}</div></section>`
}
function academy(k){
 if(!Object.hasOwn(topics,k))return
 const group=lessons.filter(i=>i.skill===k)
 return page((k==='insert'?'INSERT':skills[k])+' Academy','Lý thuyết, phân tích đề và thực hành T-SQL',link('Ôn nhanh','quick/'+k,'btn primary','timer')+link('Luyện cú pháp','syntax/'+k,'btn','braces'))+
 `<section class="box"><div class="between"><h2>Cách phân tích đề</h2>${topic(k)}</div><div class="flow">${topics[k].map((v,i)=>`<div><small>Bước ${i+1}</small><strong>${v}</strong></div>`).join('')}</div>
 <div class="row">${link('Trắc nghiệm','quiz/skill/'+k,'btn','list-checks')}${link('Viết SQL','practice/'+k,'btn','square-terminal')}${link('So sánh công cụ','compare','btn') }${k==='trigger'?link('Trigger và Transaction','transactions','btn soft','refresh-cw')+link('Thử bảng ảo','sim/trigger','btn soft','zap'):''}</div></section>
 <section class="box"><h2>Bài học chuyên đề</h2><div>${group.map(lessonRow).join('')}</div></section>`+
 (k==='insert'?`<h2>Lỗi cần nhận diện</h2><div class="stack tight">${insertErrors.map(i=>details(i.title,block(i.wrong,'Câu lệnh cần sửa')+note(i.cause,'bad')+note(i.fix)+block(i.correct,'Cách viết đề xuất'))).join('')}</div>`:'')+
 practice(k,P.opt.level,true)
}
function functionsPage(id){
 const fn=find(id)
 if(fn?.dialect)return page(fn.name,fn.group+' · '+fn.source,bookmark(fn.id)+link('Phụ lục','fn','btn'))+`<section class="box"><div>${badge(fn.dialect,fn.dialect==='T-SQL'?'ok':'bad')}</div><p>${E(fn.purpose)}</p>
 ${block(fn.syntax,fn.dialect)}<h3>Tham số</h3><p>${E(fn.params)}</p><h3>Kết quả trả về</h3><p>${E(fn.result)}</p>${block(fn.example,'Ví dụ · xem ghi chú hệ quản trị')}${note(fn.note)}<h3>Tự luyện</h3><p>${E(fn.task)}</p>${details('Đối chiếu lời giải',block(fn.answer,'Đáp án'))}${link('SQL Playground','lab','btn')}</section>`
 return page('Phụ lục hàm','Tra cứu theo tên, công dụng, nhóm và hệ quản trị.')+`<div class="box"><div class="row">${field('Tìm hàm','<input type="search" id="fnsearch" placeholder="Ngày, làm tròn, CONVERT…">','grow')}${field('Nhóm',select('fngroup',[['','Tất cả'],...[...new Set(functions.map(x=>x.group))].map(v=>[v,v])],''))}${field('Hệ quản trị',select('fndialect',[['','Tất cả'],...[...new Set(functions.map(x=>x.dialect))].map(v=>[v,v])],''))}</div><small id="count"></small><div id="flist">${functions.map(i=>`<div data-id="${E(i.id)}">${rowLink(url(i),i.name,i.purpose,'square-function',badge(i.dialect,i.dialect==='T-SQL'?'ok':'bad'))}</div>`).join('')}</div></div>`
}
const samples=[
 ['Trigger',`CREATE OR ALTER TRIGGER dbo.trgQty ON dbo.tblReceiptNoteDetail
AFTER INSERT, UPDATE AS
BEGIN
    SET NOCOUNT ON;
    IF EXISTS (SELECT 1 FROM inserted WHERE QtyReceipted < 0)
        THROW 51000, N'Số lượng âm', 1;
END;`],
 ['Function',`CREATE OR ALTER FUNCTION dbo.fnTotal(@Qty int, @Price money)
RETURNS money AS
BEGIN
    RETURN @Qty * @Price;
END;
GO
SELECT dbo.fnTotal(3, 2500) AS ThanhTien;`],
 ['Stored Procedure',`CREATE OR ALTER PROCEDURE dbo.uspSP @Min int = 0 AS
BEGIN
    SET NOCOUNT ON;
    SELECT ProductID, ProductName FROM dbo.tblProduct
    WHERE QtyOnHand >= @Min;
END;
GO
EXEC dbo.uspSP @Min = 10;`],
 ['INSERT INTO',`INSERT INTO dbo.tblSupplier (SuppID, SuppName, TelNo)
VALUES ('S00006', N'Sớm Mai', '0900000006');`],
 ['UPDATE và DELETE',`UPDATE dbo.tblProduct SET QtyOnHand = QtyOnHand + 1
WHERE ProductID = 'P000001';
DELETE FROM dbo.tblSupplier WHERE SuppID = 'S00006';`],
 ['JOIN · GROUP BY · HAVING',`SELECT p.ProductID, SUM(d.QtyReceipted) AS TongNhap
FROM dbo.tblProduct AS p
JOIN dbo.tblReceiptNoteDetail AS d ON d.ProductID=p.ProductID
GROUP BY p.ProductID
HAVING SUM(d.QtyReceipted) > 0;`],
 ['Truy vấn con',`SELECT p.ProductID FROM dbo.tblProduct AS p
WHERE NOT EXISTS (SELECT 1 FROM dbo.tblReceiptNoteDetail AS d
                  WHERE d.ProductID = p.ProductID);`],
 ['Transaction · TRY/CATCH',`BEGIN TRY
    BEGIN TRANSACTION;
    UPDATE dbo.tblProduct SET QtyOnHand += 1 WHERE ProductID='P000001';
    COMMIT TRANSACTION;
END TRY
BEGIN CATCH
    IF XACT_STATE() <> 0 ROLLBACK TRANSACTION;
    THROW;
END CATCH;`],
 ['Cursor',`DECLARE @id varchar(20);
DECLARE c CURSOR LOCAL FAST_FORWARD FOR SELECT ProductID FROM dbo.tblProduct;
OPEN c;
FETCH NEXT FROM c INTO @id;
WHILE @@FETCH_STATUS = 0
BEGIN
    PRINT @id;
    FETCH NEXT FROM c INTO @id;
END;
CLOSE c;
DEALLOCATE c;`]
]
function sheet(){
 return page('Cheat Sheet','Mẫu bổ sung cho bộ dữ liệu bán hàng. Chạy riêng từng ví dụ.',button('In / PDF','print','printer')+button('Tải .sql','templates','download','primary'))+
 `<section class="box"><h2>Bảng logic của Trigger</h2>${table(['Sự kiện','INSERTED','DELETED'],[['INSERT','Dòng mới','Rỗng'],['UPDATE','Sau sửa','Trước sửa'],['DELETE','Rỗng','Dòng bị xóa']])}${compare()}</section>
 <section class="box"><h2>Cú pháp hay dùng</h2>${samples.map(([t,s])=>block(s,t)).join('')}</section>
 <section class="box"><h2>Lỗi dễ mất điểm</h2>${table(['Dấu hiệu','Cách kiểm tra'],insertErrors.map(e=>[e.title,e.fix]))}${note('Đừng gán INSERTED vào một biến khi lệnh có thể tác động nhiều dòng. JOIN đủ khóa; khi cộng tồn kho, nhóm trước theo mã sản phẩm. UDF dùng RETURNS để khai báo kiểu và RETURN để trả giá trị.')}</section>
 <section class="box"><div class="between"><h2>Hàm hệ thống</h2>${link('Tra cứu chi tiết','fn','text')}</div>${table(['Hàm','Hệ','Cú pháp','Công dụng'],functions.map(f=>[f.name,f.dialect,f.syntax,f.purpose]))}</section>`
}
const choices=[
 ['Cột điểm luôn phải từ 0 đến 10, kể cả khi thêm bằng công cụ khác.','Constraint','Khai báo NOT NULL và CHECK trực tiếp trên cột.'],
 ['Mọi thay đổi giá, bất kể ứng dụng nào ghi, đều cần lưu cả giá cũ và giá mới.','Trigger','DML trigger có cả inserted lẫn deleted. Chú ý JOIN theo đầy đủ khóa.'],
 ['Trong danh sách hóa đơn, muốn gọi lại công thức chiết khấu cho từng dòng bằng SELECT.','Function','Một UDF vô hướng có thể dùng như biểu thức, không cần thay đổi dữ liệu.'],
 ['Ứng dụng chủ động tạo hóa đơn, ghi chi tiết và lấy mã hóa đơn mới qua OUTPUT.','Procedure','Thủ tục có thể điều phối nhiều bước trong giao dịch và trả nhiều loại kết quả.']
]
function comparisonView(){return page('Chọn đúng công cụ','Xét yêu cầu nghiệp vụ và cách kích hoạt, không chỉ nhìn từ khóa.')+
 `<section class="box">${compare()}</section><h2>Đọc tình huống, chọn giải pháp</h2>${choices.map(([q],i)=>`<section class="box"><p>${q}</p><div class="row">${['Trigger','Function','Procedure','Constraint'].map(x=>button(x,'pick:'+i+':'+x)).join('')}</div><div id="why${i}"></div></section>`).join('')}`}
export function view(a,b,c){switch(a){case 'book':return book(b);case 'lesson':return lesson(find(b));case 'academy':return academy(b);case 'practice':return practice(b,c);case 'fn':return functionsPage(b);case 'sheet':return sheet();case 'compare':return comparisonView()}}
export function act(a,[x,y]){
 const el=$('#recall')
 if(a==='templates')return download('CSDL-II-Mau.sql',samples.map(([t,s])=>'-- '+t+'\n'+s).join('\nGO\n\n'))
 if(a==='again'){el.value='';el.dispatchEvent(new Event('input'));el.focus();return}
 if(a==='reveal'){if(!el.value.trim())return toast('Thử trả lời trước khi xem đáp án nhé.');$('#answer').hidden=false}
 if(a==='mark'){const l=find(el.dataset.id);if(!el.value.trim()||$('#answer').hidden)return;P.recall[l.id]={text:el.value,marked:true};submit(l,+x,el.value,l.answer,l.explain,'recall',true);refresh();toast(+x===1?'Đã ghi nhận lần tự ôn.':'Đã đưa vào sổ lỗi.')}
 if(a==='pick'){if($('#why'+x).hasChildNodes())return
 for(const b of $$('button',$('#why'+x).closest('section')))b.disabled=true
 const [q,correct,why]=choices[x],ok=y===correct;$('#why'+x).innerHTML=note((ok?'Đúng. ':correct+' · ')+why,ok?'ok':'bad');submit({id:'case-'+x,skill:'general',prompt:q},+ok,y,correct,why)}
}
export function mount(){
 const el=$('#recall');if(el)el.oninput=()=>{$('#answer').hidden=true;P.recall[el.dataset.id]={...P.recall[el.dataset.id],text:el.value.slice(0,5000),editing:true};$('#answer .row').innerHTML=markButtons();save()}
 const filter=()=>{
 let n=0
 for(const row of $$('.exercise,#flist>div')){
 const i=find(row.dataset.id),yes=i.solution?normal(i.title+i.prompt+i.id).includes(normal($('#needle').value))&&(!+$('#difficulty').value||+$('#difficulty').value===i.level)&&(!$('#schemaFilter').value||$('#schemaFilter').value===i.schema)&&(!+$('#status').value||(+$('#status').value===2)===practiced(i)):normal(i.name+i.purpose+i.syntax).includes(normal($('#fnsearch').value))&&(!$('#fngroup').value||$('#fngroup').value===i.group)&&(!$('#fndialect').value||$('#fndialect').value===i.dialect)
 row.hidden=!yes;if(yes)n++
 }
 $('#count').textContent=n?n+' kết quả':'Không khớp. Thử bỏ bớt bộ lọc.'
 }
 if($('#count')){$$('#main input,#main select').forEach(e=>e.oninput=filter);filter()}
}
