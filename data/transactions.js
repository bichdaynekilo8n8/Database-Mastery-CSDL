// Additional practice for chapters 3–4. Keep IDs stable for saved reports.
// SQL Server references:
// https://learn.microsoft.com/sql/t-sql/statements/set-implicit-transactions-transact-sql
// https://learn.microsoft.com/sql/relational-databases/triggers/dml-triggers
// https://learn.microsoft.com/sql/t-sql/statements/set-xact-abort-transact-sql
export const modes={
 explicit:'Tường minh · BEGIN TRAN',
 implicit:'Ngầm định · IMPLICIT_TRANSACTIONS ON',
 auto:'Tự động xác nhận · Autocommit'
}
const advice={
 explicit:'Mở giao dịch tại đoạn lệnh gọi. Chỉ COMMIT sau khi tất cả các bước thành công. Nếu có lỗi, kiểm tra XACT_STATE(), hoàn tác giao dịch còn mở rồi phát lại lỗi.',
 implicit:'Bật IMPLICIT_TRANSACTIONS khi chưa có giao dịch. Lệnh DML đầu tiên tự mở giao dịch. Vẫn phải COMMIT hoặc ROLLBACK. Tắt chế độ này trên cả hai đường kết thúc để trả phiên về trạng thái ban đầu.',
 auto:'Trong phiên autocommit, lệnh DML và Trigger của nó thuộc cùng một giao dịch. Để SQL Server kết thúc giao dịch của lệnh. Không tự thêm BEGIN TRAN hay COMMIT vào Trigger.'
}
const checkOne="IF @@ROWCOUNT <> 1 THROW 51080, N'Cần đúng một dòng.', 1;"
const cases=[
 ['001','auto','Nhập hai dòng hàng',
  'Thêm hai dòng vào phiếu R000001 bằng một lệnh INSERT. P000001 nhận 4, P000002 nhận −1, giá nhập đều 1000. Giữ nguyên chế độ tự xác nhận từng lệnh. Dự đoán có bao nhiêu dòng được lưu.',
  `INSERT INTO dbo.tblReceiptNoteDetail
    (RepID, ProductID, QtyReceipted, RepPrice)
VALUES ('R000001','P000001',4,1000),
       ('R000001','P000002',-1,1000);`,
  'Trigger phát lỗi vì có một dòng âm. Cả lệnh bị hủy, nên số dòng mới là 0, kể cả dòng có số lượng 4.'],
 ['004','explicit','Sửa hai giá bán',
  'Chủ động mở giao dịch cho hai UPDATE riêng. Đặt giá P000001 thành 3000, sau đó đặt giá P000002 thành 0. Nếu một bước lỗi phải hủy cả hai. Cho biết giá của P000001 sau khi xử lý lỗi.',
  `UPDATE dbo.tblProduct SET UnitPrice=3000 WHERE ProductID='P000001';
${checkOne}
UPDATE dbo.tblProduct SET UnitPrice=0 WHERE ProductID='P000002';
${checkOne}`,
  'Giá 0 bị Trigger từ chối ở bước hai. Bước một cũng bị hoàn tác nên P000001 vẫn có giá 2500.'],
 ['008','implicit','Xác nhận giao hàng',
  'Để UPDATE đầu tiên tự mở giao dịch, rồi chủ động chốt hai lần sửa cùng lúc. Với O000001, gán DelDate bằng OrderDate trước, sau đó đặt DelStatusReceived = 1. Nếu có lỗi, hoàn tác cả hai bước.',
  `UPDATE dbo.tblOrderInvoice SET DelDate=OrderDate WHERE OrderID='O000001';
${checkOne}
UPDATE dbo.tblOrderInvoice SET DelStatusReceived=1 WHERE OrderID='O000001';
${checkOne}`,
  'Ngày đã có trước khi bật cờ. Trigger cho phép cả hai bước, COMMIT lưu ngày 16/01/2026 và trạng thái đã nhận.'],
 ['012','auto','Giới hạn số dư',
  'Trong phiên tự xác nhận từng lệnh, chạy hai UPDATE độc lập cho C000001. Lần đầu đặt Balance = −200000, lần sau đặt −200001. Yêu cầu giữ thay đổi hợp lệ đầu tiên dù lần hai thất bại.',
  `UPDATE dbo.tblCustomer SET Balance=-200000 WHERE CustID='C000001';
UPDATE dbo.tblCustomer SET Balance=-200001 WHERE CustID='C000001';`,
  'Mốc −200000 hợp lệ và đã được xác nhận. Trigger từ chối lần sửa thứ hai, nên số dư vẫn là −200000.'],
 ['016','explicit','Sửa điểm cùng đợt',
  'Dùng một giao dịch do chương trình mở để đổi điểm SV02 môn WEB kỳ 2 thành 9 rồi đặt điểm SV01 môn SQL1 kỳ 1 thành NULL. Cả đợt phải thành công hoặc cùng hủy. Nêu điểm cuối của hai bạn.',
  `UPDATE dbo.DangKy SET Diem=9 WHERE MaSV='SV02' AND MaMon='WEB' AND Ky=2;
${checkOne}
UPDATE dbo.DangKy SET Diem=NULL WHERE MaSV='SV01' AND MaMon='SQL1' AND Ky=1;
${checkOne}`,
  'SV01 đã có điểm 8 nên không được xóa điểm. Sau ROLLBACK, điểm SV02 vẫn là 7 và điểm SV01 vẫn là 8.'],
 ['019','implicit','Tiếp nhận hai sinh viên',
  'Lớp IT01 hiện có 2 sinh viên, tối đa 3. Bật chế độ để INSERT đầu tự mở giao dịch, thêm lần lượt SV06 (Gia Linh) và SV07 (An) vào IT01 bằng hai lệnh. Chỉ xác nhận khi cả hai được nhận.',
  `INSERT INTO dbo.SinhVien(MaSV,HoTen,MaLop) VALUES('SV06',N'Gia Linh','IT01');
INSERT INTO dbo.SinhVien(MaSV,HoTen,MaLop) VALUES('SV07',N'An','IT01');`,
  'Lượt hai sẽ nâng sĩ số thực lên 4. Trigger từ chối, giao dịch hoàn tác cả SV06 và SV07. Lớp còn 2 sinh viên.'],
 ['023','explicit','Mượn bản sách còn trống',
  'Chủ động mở giao dịch. Đổi CP01 từ FREE sang LOAN nếu còn rảnh, nếu không thì báo lỗi. Thêm phiếu L02 cho DG02 mượn CP01 ngày 01/03/2026, hạn 10/03/2026. Nếu vượt hạn mức, phải trả lại trạng thái cũ của bản sách.',
  `UPDATE dbo.BanSao SET TrangThai='LOAN' WHERE MaBan='CP01' AND TrangThai='FREE';
${checkOne}
INSERT INTO dbo.PhieuMuon(MaPM,MaDG,MaBan,NgayMuon,HanTra,NgayTra)
VALUES ('L02','DG02','CP01','20260301','20260310',NULL);`,
  'Trên dữ liệu mẫu, DG02 còn hạn mức. Phiếu L02 và trạng thái LOAN được lưu cùng nhau. Nếu Trigger từ chối phiếu thì CP01 trở lại FREE.'],
 ['027','auto','Điều chỉnh lương theo nhóm',
  'Trong chế độ tự xác nhận, dùng đúng một UPDATE để tăng lương NV01 thêm 1000 và giảm lương NV02 đi 1000. Cả hai đang ACTIVE. Cho biết kết quả của dòng tăng lương.',
  `UPDATE dbo.NhanVien
SET Luong=Luong+CASE WHEN MaNV='NV01' THEN 1000 ELSE -1000 END
WHERE MaNV IN ('NV01','NV02');`,
  'Trigger phát hiện NV02 bị giảm lương và từ chối cả lệnh. NV01 vẫn nhận 9000000.'],
 ['031','implicit','Ghi hai chuyển động kho',
  'Để lệnh ghi đầu tự mở giao dịch và quyết định chốt sau lệnh thứ hai. Ghi hai chuyển động ID 1 và 2 tại K01 cho H01 vào 01/03/2026, lần lượt IN +5 và OUT +2. Chỉ lưu khi cả hai đúng dấu.',
  `INSERT INTO dbo.ChuyenDong(ID,MaKho,MaHang,Delta,Ngay,Loai)
VALUES (1,'K01','H01',5,'20260301','IN');
INSERT INTO dbo.ChuyenDong(ID,MaKho,MaHang,Delta,Ngay,Loai)
VALUES (2,'K01','H01',2,'20260301','OUT');`,
  'OUT phải mang Delta âm. Dòng ID 2 bị từ chối, ID 1 cũng không được lưu.'],
 ['035','explicit','Tạo hóa đơn có chi tiết',
  'Tự mở giao dịch để lập HD03 cho TK01 ngày 03/02/2026 rồi thêm dòng 1, mô tả Phí, số lượng 2, đơn giá 1000, giảm 0%. Nếu không ghi được chi tiết thì hủy cả hóa đơn mới.',
  `INSERT INTO dbo.HoaDon(MaHD,MaTK,NgayLap) VALUES('HD03','TK01','20260203');
INSERT INTO dbo.DongHD(MaHD,Dong,MoTa,SL,DonGia,GiamPT)
VALUES('HD03',1,N'Phí',2,1000,0);`,
  'HD03 mặc định là OPEN. Dòng chi tiết hợp lệ nên cả hai lệnh được lưu. Trigger này không tự tính lại tổng hóa đơn.'],
 ['038','implicit','Đóng hóa đơn đã thanh toán',
  'Bật chế độ tự mở giao dịch từ lệnh sửa dữ liệu. Đặt Tong của HD01 thành 500, ghi TT01 trả 500 ngày 04/02/2026 rồi chuyển hóa đơn sang CLOSED. Tự chốt đúng một lần hoặc hoàn tác toàn bộ.',
  `UPDATE dbo.HoaDon SET Tong=500 WHERE MaHD='HD01';
${checkOne}
INSERT INTO dbo.ThanhToan(MaTT,MaHD,SoTien,NgayTT) VALUES('TT01','HD01',500,'20260204');
UPDATE dbo.HoaDon SET TrangThai='CLOSED' WHERE MaHD='HD01';
${checkOne}`,
  'Trigger thấy khoản thanh toán vừa ghi trong cùng giao dịch. Tổng thanh toán bằng 500, nên có thể đóng HD01.'],
 ['042','auto','Xóa nhân viên đang làm',
  'Phiên tự xác nhận, chỉ chạy một DELETE cho NV03 đang ACTIVE và chưa có chấm công. Giải thích thao tác bị từ chối bởi khóa ngoại hay bởi Trigger.',
  `DELETE FROM dbo.NhanVien WHERE MaNV='NV03';`,
  'Dữ liệu mẫu không có bản ghi con tham chiếu NV03. Chính Trigger kiểm tra deleted và chặn xóa nhân viên ACTIVE. NV03 vẫn còn.'],
 ['066','explicit','Thử ghi nhật ký nhận hàng',
  'Mở giao dịch kiểm thử bằng lệnh tường minh. Đánh dấu O000001 đã nhận, lấy ngày đặt làm ngày nhận. Xem nhật ký RECEIVE trong giao dịch rồi luôn hủy thử nghiệm, kể cả khi thành công.',
  `UPDATE dbo.tblOrderInvoice SET DelStatusReceived=1, DelDate=OrderDate WHERE OrderID='O000001';
${checkOne}
SELECT * FROM dbo.SaleAudit WHERE EventName='RECEIVE' AND EntityID='O000001';`,
  'Nhìn thấy một dòng nhật ký trước ROLLBACK. Sau đó cờ nhận hàng về 0 và dòng nhật ký không còn. Giá trị IDENTITY đã cấp có thể bị bỏ trống.',true],
 ['070','implicit','Thử nhật ký mượn sách',
  'Để INSERT tự mở giao dịch. Ghi L02 cho DG02 mượn CP03 từ 01/03/2026 đến 18/03/2026. Xóa L02 và xem các dòng nhật ký của phiếu. Hủy toàn bộ thử nghiệm, trả phiên về chế độ ban đầu.',
  `INSERT INTO dbo.PhieuMuon(MaPM,MaDG,MaBan,NgayMuon,HanTra,NgayTra)
VALUES ('L02','DG02','CP03','20260301','20260318',NULL);
DELETE FROM dbo.PhieuMuon WHERE MaPM='L02';
SELECT * FROM dbo.NhatKyMuon WHERE MaPM='L02' ORDER BY ID;`,
  'Trước khi hủy có hai dòng nhật ký INSERT và DELETE. Sau ROLLBACK không còn phiếu L02 hay hai dòng nhật ký đó.',true],
 ['047','auto','Chuyển lớp bằng một lệnh',
  'Giữ chế độ tự xác nhận từng lệnh. Chuyển SV02 sang IT02 bằng đúng một UPDATE, để Trigger tính lại sĩ số. Dự đoán sĩ số hai lớp sau lệnh.',
  `UPDATE dbo.SinhVien SET MaLop='IT02' WHERE MaSV='SV02';`,
  'IT01 giảm từ 2 xuống 1, IT02 tăng từ 1 lên 2. Trigger tính cả lớp cũ và lớp mới trong cùng giao dịch với UPDATE.'],
 ['050','explicit','Điều chuyển có kiểm tra ngân sách',
  'Tự mở giao dịch. Đưa NV02 sang OPS, dùng tổng lương mà Trigger vừa cập nhật để kiểm tra ngân sách OPS. Nếu tổng vượt ngân sách thì phát lỗi và hoàn tác, ngược lại chốt thay đổi.',
  `UPDATE dbo.NhanVien SET MaPhong='OPS' WHERE MaNV='NV02';
${checkOne}
IF EXISTS (SELECT 1 FROM dbo.Phong WHERE MaPhong='OPS' AND TongLuong>NganSach)
    THROW 51081, N'Vượt ngân sách.', 1;`,
  'OPS có tổng lương 15500000, thấp hơn ngân sách 21000000. Sau COMMIT, tổng lương DEV là 9000000.'],
 ['054','implicit','Hoàn tác hủy nhập kho',
  'Để DELETE tự mở giao dịch. Xóa các chi tiết nhập của P000001, xem tồn sau Trigger rồi hủy thử nghiệm. Trước khi xóa, tồn là 30 và phiếu R000001 có 7 đơn vị sản phẩm này.',
  `DELETE FROM dbo.tblReceiptNoteDetail WHERE ProductID='P000001';
SELECT QtyOnHand FROM dbo.tblProduct WHERE ProductID='P000001';`,
  'Xóa dòng nhập làm tồn giảm từ 30 xuống 23. ROLLBACK phục hồi dòng nhập và đưa tồn về 30.',true,
  "INSERT dbo.tblReceiptNoteDetail VALUES ('R000001','P000001',7,100);"],
 ['058','auto','Hủy dòng đặt hàng',
  'Chỉ xóa dòng P000001 của O000001 bằng một lệnh ở chế độ tự xác nhận. Tồn ban đầu là 30, dòng đặt có số lượng 7. Hãy dự đoán tồn và giải thích chiều thay đổi.',
  `DELETE FROM dbo.tblOrderInvoiceDetail WHERE OrderID='O000001' AND ProductID='P000001';`,
  'Hủy đặt hàng trả 7 sản phẩm vào kho nên tồn thành 37. Trigger và DELETE được xác nhận cùng nhau.',false,
  "INSERT dbo.tblOrderInvoiceDetail VALUES ('O000001','P000001',7,100);"],
 ['062','explicit','Đặt hàng và cập nhật tổng',
  'Chủ động mở một giao dịch. Thêm vào O000001 hai sản phẩm P000001 và P000002 với số lượng lần lượt 3 và 2, Amount ban đầu bằng 0. Sau khi Trigger tính tiền, cập nhật tổng đơn từ các dòng chi tiết. Nếu lỗi, hủy tất cả.',
  `INSERT INTO dbo.tblOrderInvoiceDetail(OrderID,ProductID,QtyOrdered,Amount)
VALUES ('O000001','P000001',3,0), ('O000001','P000002',2,0);
UPDATE dbo.tblOrderInvoice
SET OrderTotalMoney=(SELECT SUM(Amount) FROM dbo.tblOrderInvoiceDetail WHERE OrderID='O000001')
WHERE OrderID='O000001';
${checkOne}`,
  'Trigger tính 3 × 2500 và 2 × 6500. UPDATE đọc các giá trị mới và lưu tổng đơn bằng 20500.'],
 ['073','implicit','Kiểm tra xóa mềm',
  'Để DELETE đầu tiên tự mở giao dịch. Xóa NV01, xem trạng thái và cờ BatDauLam sau Trigger, sau đó hủy thử nghiệm và khôi phục chế độ ban đầu. Cho biết chấm công có bị mất không.',
  `DELETE FROM dbo.NhanVien WHERE MaNV='NV01';
SELECT TrangThai,BatDauLam FROM dbo.NhanVien WHERE MaNV='NV01';`,
  'INSTEAD OF DELETE chuyển NV01 thành LEFT và đặt cờ 0. ROLLBACK khôi phục ACTIVE và 1. Chấm công chưa từng bị xóa.',true]
]

function wrap(mode,body,undo){
 if(mode==='auto')return body
 const implicit=mode==='implicit'
 const reset=implicit?'\n    SET IMPLICIT_TRANSACTIONS OFF;':''
 return `SET XACT_ABORT ON;
${implicit?'SET IMPLICIT_TRANSACTIONS ON;\n':''}BEGIN TRY
${implicit?'':'    BEGIN TRAN;\n'}    ${body.replaceAll('\n','\n    ')}
    ${undo?'ROLLBACK':'COMMIT'} TRAN;${reset}
END TRY
BEGIN CATCH
    IF XACT_STATE() <> 0 ROLLBACK TRAN;${reset}
    THROW;
END CATCH;`
}
export function buildTransactions(exercises){
 const byId=new Map(exercises.map(t=>[t.id,t]))
 return cases.map(([suffix,mode,title,task,body,outcome,undo=false,setup=''],n)=>{
  const trigger=byId.get('trigger-'+suffix)
  const num=String(n+1).padStart(2,'0')
  const level=n<6?1:n<14?2:3
  const context='Dùng dữ liệu mẫu trong một phiên riêng, @@TRANCOUNT = 0, IMPLICIT_TRANSACTIONS OFF. Giả sử Trigger sau đã có sẵn.\n'+trigger.prompt.replace(/^Tạo /,'')+'\n\n'+task
  const explanation=advice[mode]+'\n'+outcome
  const base={chapter:4,level,skill:'general',source:'Bài bổ sung · Chương 3 và 4 · '+title,goal:'Chọn phạm vi giao dịch theo đề',tx:mode,trigger:trigger.id,setup,schema:trigger.schema}
  const pick={...base,id:'tx-pick-'+num,type:'single',prompt:context+'\n\nBạn chọn cách quản lý giao dịch nào?',options:Object.values(modes),answer:modes[mode],explanation}
  const write={...base,id:'tx-write-'+num,type:'sql',prompt:context+'\n\nViết đoạn T-SQL gọi Trigger theo yêu cầu và giải thích kết quả. Nếu mở giao dịch nhiều bước, xử lý cả đường lỗi và không để giao dịch treo.',options:[],
   answer:wrap(mode,body,undo),explanation,hint:'Xác định ai mở giao dịch, các lệnh nào phải đi cùng nhau và khi nào cần giữ hay hủy dữ liệu.',
   criteria:['Chọn đúng chế độ mở giao dịch','Viết đúng thao tác và điều kiện lọc',mode==='auto'?'Giữ đúng phạm vi tự xác nhận từng lệnh':'Kết thúc đúng khi thành công, xử lý lỗi và khôi phục chế độ phiên','Giải thích đúng tác động của Trigger và dữ liệu cuối']}
  return {num,title,task,mode,level,trigger,pick,write,outcome}
 })
}

export function withTransactions(exams,sets){
 const pairs=new Map(sets.map(t=>[t.trigger.id,t.write.id]))
 return exams.map(e=>{
  const hit=e.items.find(item=>pairs.has(item.id))
  if(!hit)return e
  // Keep the original IDs for resume and old reports. New attempts use six items.
  const items=e.items.map(i=>({...i,points:({insert:1,function:1.5,procedure:1.5})[i.id.split('-')[0]]??i.points}))
  return {...e,items:[...items,{id:pairs.get(hit.id),points:2}]}
 })
}
