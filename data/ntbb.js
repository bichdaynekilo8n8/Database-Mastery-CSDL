// Each problem starts from the same fresh snapshot. Only transaction problems install a trigger.
export const drills=[],papers=[]
const topics=['Đọc dữ liệu','INSERT INTO','Function','Procedure','Trigger','Transaction']
function paper(id,title,level,rows){
 const items=rows.map(([prompt,answer,explanation,checks],i)=>{
  const q={id:'ntbb-'+id+'-'+i,ntbb:true,schema:'ntbb',level,chapter:i===5?4:3,
   skill:['general','insert','function','procedure','trigger','general'][i],
   topic:topics[i],source:'NTBB_5106 · '+title,goal:topics[i]+' · '+title,
   type:i?'sql':'single',prompt,explanation,options:i?[]:answer,answer:i?answer:answer[checks]}
  if(i)q.criteria=checks.split('|')
  if(i===5){q.setup=rows[4][1];q.trigger='ntbb-'+id+'-4'}
  drills.push(q)
  return {id:q.id,points:[1,1,1.5,1.5,3,2][i]}
 })
 papers.push({id:'ntbb-'+id,title:'NTBB · '+title,level,minutes:60,items})
}
const sale="INSERT INTO dbo.ChiTietDonHang(maDH,maSP,soLuongDat,donGia)\nVALUES ('NTB010','SP106001',5,120000),\n       ('NTB010','SP106002',2,85000);"
const receipt="INSERT INTO dbo.ChiTietPhieuNhap(maPN,maSP,soLuongNhap,giaNhap)\nVALUES ('PN510010','SP106001',5,70000),\n       ('PN510010','SP106002',2,45000);"
function stock(incoming){
 const table=incoming?'ChiTietPhieuNhap':'ChiTietDonHang',qty=incoming?'soLuongNhap':'soLuongDat'
 return `CREATE OR ALTER TRIGGER dbo.tg_${table}_Ton
ON dbo.${table}
AFTER INSERT, UPDATE, DELETE
AS
BEGIN
  SET NOCOUNT ON;
  ;WITH BienDong AS (
    SELECT maSP, ${incoming?'':'-'}CAST(${qty} AS bigint) AS delta FROM inserted
    UNION ALL
    SELECT maSP, ${incoming?'-':''}CAST(${qty} AS bigint) FROM deleted
  ), Tong AS (
    SELECT maSP, SUM(delta) AS delta
    FROM BienDong GROUP BY maSP
  )
  UPDATE s SET SoLuongHienCon = s.SoLuongHienCon + t.delta
  FROM dbo.SanPham AS s JOIN Tong AS t ON t.maSP = s.maSP;
END;
GO`
}
function transaction(body,implicit=false){
 return `-- Dùng phiên riêng, @@TRANCOUNT = 0, ban đầu ở autocommit.
SET XACT_ABORT ON;
${implicit?'SET IMPLICIT_TRANSACTIONS ON;\n':''}BEGIN TRY
${implicit?'':'  BEGIN TRAN;\n'}  ${body.replaceAll('\n','\n  ')}
  COMMIT;
END TRY
BEGIN CATCH
  IF XACT_STATE() <> 0 ROLLBACK;
${implicit?'  SET IMPLICIT_TRANSACTIONS OFF;\n':''}  THROW;
END CATCH;
${implicit?'SET IMPLICIT_TRANSACTIONS OFF;\n':''}SELECT @@TRANCOUNT AS SoGiaoDichMo;`
}
const trCheck='Đúng bảng và ba sự kiện|Dấu của inserted và deleted|UNION ALL và gộp theo maSP|Cập nhật theo tập, giữ CHECK không âm'
paper('ban','Bán hàng và tồn kho',2,[
 ['Đơn NTB001 có hai dòng. Trước giảm giá, tổng tiền hàng là bao nhiêu?',['205.000 đ','325.000 đ','240.000 đ'],'2 × 120.000 + 1 × 85.000 = 325.000. Dùng giá tại lúc đặt hàng.',1],
 ['Thêm vào NTB010 hai sản phẩm SP106001 (5 × 120000) và SP106002 (2 × 85000) bằng một INSERT.',sale,'Hai dòng có cùng maDH nhưng khác maSP. Tổng mới là 770.000 đ. Khi chưa cài trigger, tồn kho giữ nguyên.','Đúng bảng|Liệt kê cột|Đúng hai bộ giá trị|Một lệnh, không trùng khóa ghép'],
 ['Viết hàm fnTongTienDonHang(@maDH) trả MONEY theo đơn giá lúc bán. Đơn trống trả 0.',`CREATE OR ALTER FUNCTION dbo.fnTongTienDonHang(@maDH varchar(20))
RETURNS money AS
BEGIN
  RETURN (SELECT ISNULL(SUM(soLuongDat * donGia),0)
          FROM dbo.ChiTietDonHang WHERE maDH=@maDH);
END;
GO
SELECT dbo.fnTongTienDonHang('NTB001'), dbo.fnTongTienDonHang('NTB010');`,'Kết quả 325000 và 0. SUM trên tập rỗng trả NULL, vì vậy cần ISNULL.','Khai báo hàm|Lọc theo maDH|Tính đúng thành tiền|Đơn rỗng trả 0'],
 ['Viết thủ tục nhận mã khách, liệt kê mã đơn và tổng tiền từng đơn, kể cả đơn trống. Sắp theo mã đơn.',`CREATE OR ALTER PROCEDURE dbo.prDonTheoKhach @maKH varchar(20)
AS
SELECT d.maDH, ISNULL(SUM(c.soLuongDat*c.donGia),0) AS tong
FROM dbo.DonDatHang_HoaDon d
LEFT JOIN dbo.ChiTietDonHang c ON d.maDH=c.maDH
WHERE d.maKH=@maKH
GROUP BY d.maDH ORDER BY d.maDH;
GO
EXEC dbo.prDonTheoKhach 'KH009';`,'KH009 có NTB010, tổng 0. INNER JOIN sẽ làm mất đơn này.','Tham số maKH|LEFT JOIN đúng khóa|Nhóm và sắp theo đơn|Giữ đơn trống với tổng 0'],
 ['Viết một AFTER trigger cho ChiTietDonHang. Thêm thì trừ tồn, xóa thì hoàn, sửa thì bù chênh lệch. Xử lý nhiều đơn cùng sản phẩm và đổi maSP. Tận dụng CHECK tồn không âm.',stock(false),'Sửa cả ba dòng SP106001 tăng mỗi dòng 1 thì tồn từ 100 xuống 97. JOIN thẳng với inserted có thể bỏ sót dòng. Trigger chạy trong giao dịch của lệnh gọi.',trCheck],
 ['Đã cài trigger bán hàng. Thêm 5 SP106001 giá 120000 vào NTB010, rồi thêm 1 SP106004 giá 30000 bằng lệnh thứ hai. Hai lệnh phải cùng thành công hoặc cùng hủy. Viết giao dịch tường minh và dự đoán tồn.',transaction(`INSERT INTO dbo.ChiTietDonHang(maDH,maSP,soLuongDat,donGia)
VALUES ('NTB010','SP106001',5,120000);
INSERT INTO dbo.ChiTietDonHang(maDH,maSP,soLuongDat,donGia)
VALUES ('NTB010','SP106004',1,30000);`),'SP106004 hết hàng. CK_SP_TonKho gây lỗi ở lệnh hai. Sau khi xử lý lỗi, đơn vẫn trống, tồn lần lượt 100 và 0. Chạy SELECT kiểm tra ở batch kế tiếp.','BEGIN TRAN trước cả hai lệnh|Không trừ tồn lần hai|COMMIT khi thành công|ROLLBACK nếu còn giao dịch và báo lại lỗi']
])
paper('nhap','Phiếu nhập và giá vốn',2,[
 ['Phiếu PN510001 có 10 chiếc giá 70000 và 12 chiếc giá 45000. Tổng vốn là bao nhiêu?',['115.000 đ','1.240.000 đ','1.400.000 đ'],'700.000 + 540.000 = 1.240.000 đ. Lấy giaNhap từ chi tiết phiếu.',1],
 ['Nhập vào PN510010 hai mặt hàng SP106001 (5 × 70000) và SP106002 (2 × 45000) bằng một lệnh.',receipt,'Tổng vốn là 440.000 đ. Không dùng cột donGiaBan.','Đúng ChiTietPhieuNhap|Đủ bốn cột|Đúng giá nhập|Hai dòng khác maSP'],
 ['Viết hàm fnTongNhap nhận mã phiếu, trả tổng giá vốn kiểu MONEY. Phiếu trống trả 0.',`CREATE OR ALTER FUNCTION dbo.fnTongNhap(@maPN varchar(20))
RETURNS money AS
BEGIN
  RETURN (SELECT COALESCE(SUM(soLuongNhap*giaNhap),0)
          FROM dbo.ChiTietPhieuNhap WHERE maPN=@maPN);
END;
GO
SELECT dbo.fnTongNhap('PN510001'), dbo.fnTongNhap('PN510010');`,'Kết quả 1240000 và 0. Nhân từng dòng trước khi cộng.','Khai báo hàm|Lọc theo phiếu|Nhân lượng với giá|Xử lý NULL'],
 ['Viết thủ tục liệt kê mã, tên và lượng thiếu của sản phẩm có tồn thấp hơn mức cần dưới. Thiếu nhiều nhất đứng trước.',`CREATE OR ALTER PROCEDURE dbo.prCanNhap AS
SELECT maSP, tenSP, soLuongCanDuoi - SoLuongHienCon AS thieu
FROM dbo.SanPham
WHERE SoLuongHienCon < soLuongCanDuoi
ORDER BY thieu DESC, maSP;
GO
EXEC dbo.prCanNhap;`,'SP106004 thiếu 10. SP106008 có tồn bằng ngưỡng nên bị loại.','Khai báo thủ tục|Đúng cột|Dùng < thay vì <=|Tính thiếu và sắp giảm'],
 ['Viết AFTER trigger cập nhật tồn khi thêm, sửa, xóa ChiTietPhieuNhap, kể cả đổi sản phẩm và nhiều dòng trùng maSP. Giữ CHECK không âm.',stock(true),'Ngược dấu với bán hàng. Xóa PN510005 khỏi chi tiết sẽ khiến SP106004 còn −15 nên bị CHECK từ chối.',trCheck],
 ['Đã cài trigger nhập. Dùng chế độ giao dịch ngầm của SQL Server để thêm hai dòng vào PN510010 (SP106001, 5 × 70000 và SP106002, 2 × 45000), sau đó sửa lượng SP106001 trên phiếu này thành 7. Chốt cả hai bước, xử lý lỗi và trả phiên về autocommit.',transaction(receipt+"\nUPDATE dbo.ChiTietPhieuNhap SET soLuongNhap=7\nWHERE maPN='PN510010' AND maSP='SP106001';",true),'INSERT mở giao dịch ngầm. Vẫn cần COMMIT hoặc ROLLBACK. Tồn sau chốt là 107 và 152. UPDATE chỉ cộng thêm 2.','Bật IMPLICIT_TRANSACTIONS, không BEGIN TRAN|Đúng INSERT và UPDATE|COMMIT hoặc hủy khi lỗi|Tắt chế độ ở cả hai nhánh']
])
paper('km','Khuyến mãi và giá bán',3,[
 ['Mã KM 6 giảm 6% cho SP106007. Nếu đủ điều kiện, 2 chiếc giá 500000 còn bao nhiêu?',['60.000 đ','994.000 đ','940.000 đ'],'1.000.000 × (1 − 6/100) = 940.000 đ.',2],
 ['Gắn SP106001 và SP106002 cho chương trình maKM = 10 đã tồn tại. Không tạo chương trình mới.',`INSERT INTO dbo.ChiTietKhuyenMai(maKM,maSP)
VALUES (10,'SP106001'),(10,'SP106002');`,'maKM tự tăng ở bảng cha. Trong bảng liên kết, phải truyền mã có sẵn.','Đúng bảng liên kết|Đúng cột|Hai mã sản phẩm|Dùng maKM 10'],
 ['Viết hàm tính tiền theo mã KM, số lượng và giá. Chỉ xét tỷ lệ, bỏ qua ngày và phạm vi sản phẩm. Mã không có thì tính nguyên giá.',`CREATE OR ALTER FUNCTION dbo.fnThanhTienSauKM
(@maKM int, @sl int, @gia money) RETURNS money AS
BEGIN
  DECLARE @giam decimal(5,2);
  SELECT @giam=GiamGia FROM dbo.KhuyenMai WHERE maKM=@maKM;
  RETURN @sl*@gia*(1-ISNULL(@giam,0)/100.0);
END;
GO
SELECT dbo.fnThanhTienSauKM(6,2,500000);`,'Kết quả 940000. GiamGia lưu phần trăm, không phải số tiền.','Ba tham số|Tra theo mã|Chia 100|Dự phòng mã không có'],
 ['Viết thủ tục nhận mã SP và ngày, liệt kê mã, tên, tỷ lệ các khuyến mãi áp dụng tại ngày đó, gồm cả hai ngày biên.',`CREATE OR ALTER PROCEDURE dbo.prKhuyenMai @maSP varchar(20), @ngay date
AS
SELECT k.maKM,k.tenKM,k.GiamGia
FROM dbo.KhuyenMai k JOIN dbo.ChiTietKhuyenMai c ON c.maKM=k.maKM
WHERE c.maSP=@maSP AND @ngay BETWEEN k.ngayBatDau AND k.ngayKetThuc;
GO
EXEC dbo.prKhuyenMai 'SP106001','20250131';`,'Ngày cuối tháng 1 vẫn thuộc chương trình số 1.','Tham số đúng kiểu|JOIN theo maKM|Lọc sản phẩm|Bao gồm hai biên'],
 ['Viết AFTER INSERT trigger tự lấy donGiaBan làm donGia của dòng đơn mới. Phải đúng khi thêm nhiều dòng và không đổi giá đơn cũ.',`CREATE OR ALTER TRIGGER dbo.tgCapNhatDonGiaBan
ON dbo.ChiTietDonHang AFTER INSERT AS
BEGIN
  SET NOCOUNT ON;
  UPDATE c SET donGia=s.donGiaBan
  FROM dbo.ChiTietDonHang c
  JOIN inserted i ON i.maDH=c.maDH AND i.maSP=c.maSP
  JOIN dbo.SanPham s ON s.maSP=i.maSP;
END;
GO`,'Thiếu maDH sẽ ghi đè lịch sử các đơn cùng sản phẩm. Giá nhập tạm vẫn phải qua CHECK trước khi AFTER chạy.','AFTER INSERT|Khớp cả hai khóa|Lấy giá từ SanPham|Xử lý nhiều dòng'],
 ['Chỉ cài trigger lấy giá. Phiên đang ở autocommit. Thêm vào NTB010 hai dòng SP106001 và SP106002, mỗi loại 1, giá tạm 0, trong một lệnh. Có cần BEGIN TRAN riêng để bao cả trigger không?',`-- Autocommit: câu lệnh và trigger cùng một giao dịch.
INSERT INTO dbo.ChiTietDonHang(maDH,maSP,soLuongDat,donGia)
VALUES ('NTB010','SP106001',1,0),('NTB010','SP106002',1,0);
SELECT maSP,donGia FROM dbo.ChiTietDonHang WHERE maDH='NTB010';`,'Không cần BEGIN TRAN riêng. Giá được cập nhật thành 120000 và 85000. Nếu trigger làm giao dịch bị hủy thì cả hai dòng đều bị hủy.','Nhận ra autocommit|Một INSERT hai dòng|Không tự cập nhật giá lần nữa|Giải thích chung giao dịch']
])

const modes=['Tường minh · BEGIN TRAN','Ngầm · IMPLICIT_TRANSACTIONS ON','Autocommit']
export const decisions=[
 ['Phiên mặc định. Thêm dòng vào NTB010 rồi trừ số dư KH009 bằng hai câu lệnh. Nếu thiếu tiền phải hủy cả đơn. Chọn cách chủ động khoanh hai lệnh.',0,'BEGIN TRAN trước INSERT, kiểm tra số dư và số dòng cập nhật trước COMMIT. Khi lỗi cần hủy cả hai bước.'],
 ['Phiên đang bật IMPLICIT_TRANSACTIONS, @@TRANCOUNT = 0. Sau INSERT vào ChiTietPhieuNhap thành công, loại giao dịch nào đang mở?',1,'INSERT tự mở giao dịch khi chế độ ngầm đang bật. Phải COMMIT hoặc ROLLBACK trước khi rời phiên.'],
 ['Phiên mặc định. Một lệnh thêm hai dòng NTB010 và trigger trừ tồn. Không có bước khác. Chế độ sẵn có nào đủ để bảo đảm tính nguyên tử?',2,'Cả hai dòng và trigger nằm trong cùng giao dịch của một INSERT.'],
 ['Phiên mặc định. Một UPDATE tăng soLuongDat cho cả ba dòng SP106001. Trigger xử lý theo tập. Chọn chế độ đơn giản nhất.',2,'Số dòng không quyết định số giao dịch. Chỉ có một câu UPDATE.'],
 ['Đề cấm viết BEGIN TRAN, yêu cầu SQL Server tự mở giao dịch khi sửa giá SP106001 và chờ người dùng quyết định lưu hay hủy. Cần bật chế độ nào?',1,'Bật IMPLICIT_TRANSACTIONS trước UPDATE. OFF không thay thế COMMIT hoặc ROLLBACK.'],
 ['Đề yêu cầu tự xác định điểm bắt đầu, thêm KhuyenMai, lấy SCOPE_IDENTITY() rồi gắn sản phẩm. Không được lưu chương trình nếu gắn sản phẩm thất bại.',0,'Dùng giao dịch tường minh để bao cả hai INSERT. Không dựa vào số ID liên tục sau ROLLBACK.']
].map(([prompt,key,explanation],i)=>({id:'ntbb-mode-'+i,ntbb:true,topic:'Transaction',type:'single',level:2,chapter:4,skill:'general',source:'NTBB_5106 · Nhận dạng giao dịch',goal:'Chọn giao dịch theo yêu cầu đề',prompt,options:modes,answer:modes[key],explanation}))
