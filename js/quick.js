import {P, $, E, page, skills, names, topic, link, button, field, select, block, note} from './ui.js'

// Each variation is a worked example with a fixed input, never an SQL execution result.
export const guides={
 trigger:{
  title:'Một dòng sai, cả lệnh sẽ ra sao?',
  concept:'Trigger chạy một lần cho mỗi lệnh trong ví dụ này. Khi UPDATE, deleted giữ các dòng cũ và inserted giữ các dòng mới.',
  label:'Số lượng muốn ghi vào hai dòng', variants:['7 và −1','7 và 0','7 và 8'],
  sql:i=>`CREATE TABLE dbo.ChiTiet (
    Ma int PRIMARY KEY, SL int NOT NULL
);
INSERT INTO dbo.ChiTiet (Ma, SL)
VALUES (1, 3), (2, 4);
GO
CREATE OR ALTER TRIGGER dbo.trgSL
ON dbo.ChiTiet AFTER UPDATE AS
BEGIN
    SET NOCOUNT ON;
    IF EXISTS (SELECT 1 FROM inserted WHERE SL < 0)
        THROW 51001, N'Số lượng âm', 1;
END;
GO
UPDATE dbo.ChiTiet
SET SL = CASE WHEN Ma = 1 THEN 7 ELSE ${[-1,0,8][i]} END
WHERE Ma IN (1, 2);
SELECT Ma, SL FROM dbo.ChiTiet ORDER BY Ma;`,
  ask:'Sau UPDATE, hai mã 1 và 2 còn bao nhiêu sản phẩm? Giả sử SQL Server đang ở chế độ autocommit.',
  options:['7 và 0','3 và 4','7 và 8','7 và 4'], correct:[1,0,2],
  why:i=>i===0?'EXISTS thấy −1 trong inserted. THROW làm hủy cả lệnh, nên cả hai dòng đều giữ số lượng cũ.':'Không có dòng nào nhỏ hơn 0. Cả hai thay đổi đều được ghi, kể cả khi số lượng bằng 0.',
  tip:'Muốn cấm cả số 0, đổi điều kiện thành SL <= 0. Khi lệnh sửa nhiều dòng, hãy kiểm tra cả tập inserted.',
  ids:['qa-154','qa-155','qa-156','qa-295','read-038']
 },
 function:{
  title:'Hàm trả lại giá trị nào?',
  concept:'Hàm vô hướng nhận đầu vào và trả về một giá trị. RETURNS khai báo kiểu dữ liệu. RETURN đưa kết quả về nơi gọi.',
  label:'Số lượng đặt mua',variants:['3','0','NULL'],
  sql:i=>`CREATE OR ALTER FUNCTION dbo.fnTien
    (@SL int, @Gia int)
RETURNS int
AS
BEGIN
    RETURN @SL * @Gia;
END;
GO
SELECT dbo.fnTien(${[3,0,'NULL'][i]}, 2500) AS ThanhTien;`,
  ask:'Cột ThanhTien nhận giá trị gì?',
  options:['2500','0','7500','NULL'],correct:[2,1,3],
  why:i=>['Thay @SL bằng 3 và @Gia bằng 2500. Biểu thức 3 × 2500 trả về 7500.','Số lượng bằng 0 nên tích bằng 0.','Số lượng chưa xác định. Phép nhân với NULL trả lại NULL.'][i],
  tip:'Gọi hàm vô hướng trong SELECT. Với hàm trả về bảng, dùng FROM để truy vấn các hàng.',
  ids:['qa-143','qa-144','qa-147','qa-291','read-035']
 },
 procedure:{
  title:'Phân biệt OUTPUT và RETURN',
  concept:'Một thủ tục có thể trả mã trạng thái qua RETURN, ghi giá trị vào tham số OUTPUT và trả các dòng qua SELECT.',
  label:'Cách gọi thủ tục',variants:['Nhận OUTPUT','Bỏ OUTPUT khi gọi','Truyền số âm'],
  sql:i=>`CREATE OR ALTER PROCEDURE dbo.uspTinh
    @SL int, @Tien int OUTPUT
AS
BEGIN
    IF @SL < 0 RETURN 1;
    SET @Tien = @SL * 2500;
    RETURN 0;
END;
GO
DECLARE @ma int, @t int = 0;
EXEC @ma = dbo.uspTinh ${i===2?-1:3}, @t${i===1?'':' OUTPUT'};
SELECT @ma AS Ma, @t AS Tien;`,
  ask:'Dòng kết quả có Ma và Tien lần lượt bằng bao nhiêu?',
  options:['0 và 0','1 và 0','0 và 7500','7500 và 0'],correct:[2,0,1],
  why:i=>['RETURN 0 gán 0 cho @ma. OUTPUT chuyển 7500 từ @Tien về @t.','Thủ tục vẫn tính ra 7500 nhưng lời gọi thiếu OUTPUT nên @t giữ giá trị 0.','RETURN 1 kết thúc thủ tục trước khi tính tiền. Biến @t vẫn bằng 0.'][i],
  tip:'Để nhận giá trị qua biến, ghi OUTPUT ở cả phần khai báo tham số và câu lệnh EXEC.',
  ids:['qa-134','qa-136','qa-137','qa-289','read-032']
 },
 insert:{
  title:'Bỏ cột và truyền NULL có gì khác?',
  concept:'SQL Server ghép từng giá trị với cột cùng vị trí trong danh sách đích. Cột có mặc định sẽ nhận giá trị đó nếu bạn bỏ cột hoặc ghi DEFAULT.',
  label:'Cách điền tên thành phố',variants:['Bỏ cột','Ghi NULL','Ghi DEFAULT'],
  sql:i=>`CREATE TABLE #Khach (
    Ma int PRIMARY KEY,
    Ten nvarchar(40) NOT NULL,
    Pho nvarchar(40) NULL DEFAULT N'Đà Nẵng'
);
INSERT INTO #Khach (Ma, Ten${i?', Pho':''})
VALUES (1, N'Mai'${['',', NULL',', DEFAULT'][i]});
SELECT Pho FROM #Khach;`,
  ask:'Câu SELECT trả về gì?',
  options:['NULL','Đà Nẵng','Không thêm được dòng'],correct:[1,0,1],
  why:i=>i===1?'Cột Pho cho phép NULL. Giá trị NULL được ghi trực tiếp và thay thế lựa chọn mặc định.':'SQL Server dùng giá trị mặc định Đà Nẵng vì '+(i?'bạn ghi DEFAULT.':'danh sách cột đích chỉ có Ma và Ten.'),
  tip:'Nếu Pho là NOT NULL thì truyền NULL sẽ gây lỗi, dù cột đã có DEFAULT.',
  ids:['qa-079','qa-080','qa-086','qa-277','read-020']
 }
}
export function view(_,key='trigger'){
 if(!Object.hasOwn(guides,key))return
 const g=guides[key]
 return page('Ôn nhanh','Đọc ví dụ, đoán kết quả rồi tự kiểm tra bằng 5 câu.',link('Học chi tiết','academy/'+key,'btn','book-open'))+
 `<nav class="row quick-nav" aria-label="Đổi chuyên đề">${names.slice(0,4).map(k=>link(skills[k],'quick/'+k,'btn '+(k===key?'active':''))).join('')}</nav>
 <section class="box quick" data-topic="${key}">
 <div class="row">${topic(key)}<h2>${g.title}</h2></div><p>${g.concept}</p>
 <div class="duo"><div class="stack">${field(g.label,select('variant',g.variants,0))}<div id="example">${block(g.sql(0),'T-SQL · Ví dụ minh họa')}</div></div>
 <div class="stack"><h3>${g.ask}</h3>
 <div class="stack tight" id="predictions">${g.options.map((s,i)=>button(s,'predict:'+i)).join('')}</div>
 <div id="reason" role="status"></div>
 <div class="row">${link('Luyện 5 câu','quiz/quick/'+key,'btn primary','play')}${link('Tập viết SQL','syntax/'+key+'/2','btn','braces')}${key==='trigger'?link('Thử bảng ảo','sim/trigger','text','zap'):''}</div>
 <small>Đổi đầu vào để thử lại. Dự đoán chỉ để luyện tập và không tính điểm.</small></div></div></section>`
}
export function mount(){
 const el=$('#variant')
 if(!el)return
 el.onchange=()=>{
  const g=guides[$('.quick').dataset.topic]
  $('#example').innerHTML=block(g.sql(+el.value),'T-SQL · Ví dụ minh họa')
  $('#reason').replaceChildren()
  for(const b of $('#predictions').children)b.className='btn'
 }
}
export function act(a,[choice]){
 if(a!=='predict')return
 const g=guides[$('.quick').dataset.topic],i=+$('#variant').value,answer=g.correct[i]
 for(const [j,b] of [...$('#predictions').children].entries())b.className='btn '+(j===answer?'ok':j===+choice?'bad':'')
 $('#reason').innerHTML=note((answer===+choice?'Đúng rồi. ':'Đáp án đúng là '+g.options[answer]+'. ')+g.why(i),answer===+choice?'ok':'')+'<p class="sub">'+E(g.tip)+'</p>'
}
