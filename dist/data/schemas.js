const p=(name,columns,rows=[])=>({name,columns:columns.split(' '),rows});
const sql=(s)=>s.trim();
export const schemas=[
{id:'sales',title:'Bán hàng và hóa đơn',description:'Tên bảng/cột theo ví dụ và ERD; kiểu còn thiếu, bảng nhật ký và dữ liệu giả lập là phần bổ sung.',erd:'tblSupplier 1—N tblReceiptNote 1—N tblReceiptNoteDetail N—1 tblProduct 1—N tblOrderInvoiceDetail N—1 tblOrderInvoice N—1 tblCustomer; tblEmployee 1—N tblOrderInvoice',tables:[
p('tblSupplier','SuppID SuppName SuppAddress TelNo ContactPerson',[['S00001','Sông Hàn','Đà Nẵng','0900000001','Mai']]),
p('tblEmployee','EmpID EmpName TelNo Email Position Gender DoB Salary',[['E000001','Nguyễn An','0900000010','an@example.invalid','SALE',1,'2000-07-04',8000000]]),
p('tblCustomer','CustID CustName CustAddress TelNo Email Balance',[['C000001','Khách Minh','Huế','0900000020',null,0]]),
p('tblProduct','ProductID ProductName UnitPrice QtyOnHand ReorderLevel',[['P000001','Bút bi',2500,30,10],['P000002','Vở',6500,20,8],['P000003','Thước',4000,0,2]]),
p('tblReceiptNote','RepID RepDate RepTotalMoney SuppNo',[['R000001','2026-01-15',0,'S00001'],['R000002','2026-02-01',0,'S00001']]),
p('tblReceiptNoteDetail','RepID ProductID QtyReceipted RepPrice'),
p('tblOrderInvoice','OrderID OrderDate OrderAddress OrderTotalMoney TelNo InvNo DatePaid DelDate DelStatusReceived CustID EmpID',[['O000001','2026-01-16','Đà Nẵng',0,null,null,null,null,0,'C000001','E000001'],['O000002','2026-02-03','Huế',0,null,null,null,null,0,'C000001',null]]),
p('tblOrderInvoiceDetail','OrderID ProductID QtyOrdered Amount'),
p('StageSupplier','SuppID SuppName Region TelNo Active',[['S00002','Thu Bồn','Quảng Nam','0900000002',1],['S00003','Hải Vân','Đà Nẵng','0900000003',0],['S00004','An Hải',null,'0900000004',1],['S00005','Sông Trà','Quảng Ngãi','0900000005',1]]),
p('SaleAudit','AuditID EventName EntityID OldValue NewValue Note')],
sql:sql(`
CREATE TABLE dbo.tblSupplier(SuppID char(6) PRIMARY KEY,SuppName nvarchar(50) NOT NULL,SuppAddress nvarchar(50) NULL CONSTRAINT DF_SuppAddress DEFAULT N'Đà Nẵng',TelNo varchar(11) NULL CONSTRAINT UQ_SuppTel UNIQUE,ContactPerson nvarchar(50) NULL);
CREATE TABLE dbo.tblEmployee(EmpID char(7) PRIMARY KEY,EmpName nvarchar(80) NOT NULL,TelNo varchar(11) NULL,Email varchar(100) NULL,Position char(6) NULL,Gender bit NULL,DoB date NULL,Salary money NOT NULL DEFAULT 0);
CREATE TABLE dbo.tblCustomer(CustID char(7) PRIMARY KEY,CustName nvarchar(80) NOT NULL,CustAddress nvarchar(90) NULL,TelNo varchar(11) NULL,Email varchar(100) NULL,Balance money NOT NULL DEFAULT 0);
CREATE TABLE dbo.tblProduct(ProductID char(7) PRIMARY KEY,ProductName nvarchar(80) NOT NULL,UnitPrice money NOT NULL,QtyOnHand int NOT NULL,ReorderLevel int NOT NULL DEFAULT 0);
CREATE TABLE dbo.tblReceiptNote(RepID char(7) PRIMARY KEY,RepDate datetime NULL DEFAULT GETDATE(),RepTotalMoney money NULL,SuppNo char(6) NOT NULL REFERENCES dbo.tblSupplier(SuppID));
CREATE TABLE dbo.tblReceiptNoteDetail(RepID char(7) NOT NULL REFERENCES dbo.tblReceiptNote(RepID),ProductID char(7) NOT NULL REFERENCES dbo.tblProduct(ProductID),QtyReceipted int NOT NULL,RepPrice money NOT NULL,PRIMARY KEY(RepID,ProductID));
CREATE TABLE dbo.tblOrderInvoice(OrderID char(7) PRIMARY KEY,OrderDate date NOT NULL,OrderAddress nvarchar(90) NULL,OrderTotalMoney money NOT NULL DEFAULT 0,TelNo varchar(11) NULL,InvNo char(7) NULL,DatePaid date NULL,DelDate date NULL,DelStatusReceived bit NOT NULL DEFAULT 0,CustID char(7) NOT NULL REFERENCES dbo.tblCustomer(CustID),EmpID char(7) NULL REFERENCES dbo.tblEmployee(EmpID));
CREATE TABLE dbo.tblOrderInvoiceDetail(OrderID char(7) NOT NULL REFERENCES dbo.tblOrderInvoice(OrderID),ProductID char(7) NOT NULL REFERENCES dbo.tblProduct(ProductID),QtyOrdered int NOT NULL,Amount money NOT NULL DEFAULT 0,PRIMARY KEY(OrderID,ProductID));
CREATE TABLE dbo.StageSupplier(SuppID char(6) PRIMARY KEY,SuppName nvarchar(50) NOT NULL,Region nvarchar(50) NULL,TelNo varchar(11) NOT NULL,Active bit NOT NULL);
CREATE TABLE dbo.SaleAudit(AuditID int IDENTITY PRIMARY KEY,EventName varchar(20) NOT NULL,EntityID varchar(24) NOT NULL,OldValue decimal(19,4) NULL,NewValue decimal(19,4) NULL,Note nvarchar(160) NULL);
INSERT dbo.tblSupplier(SuppID,SuppName,TelNo,ContactPerson) VALUES('S00001',N'Sông Hàn','0900000001',N'Mai');
INSERT dbo.tblEmployee VALUES('E000001',N'Nguyễn An','0900000010','an@example.invalid','SALE',1,'20000704',8000000);
INSERT dbo.tblCustomer VALUES('C000001',N'Khách Minh',N'Huế','0900000020',NULL,0);
INSERT dbo.tblProduct VALUES('P000001',N'Bút bi',2500,30,10),('P000002',N'Vở',6500,20,8),('P000003',N'Thước',4000,0,2);
INSERT dbo.tblReceiptNote VALUES('R000001','20260115',0,'S00001'),('R000002','20260201',0,'S00001');
INSERT dbo.tblOrderInvoice(OrderID,OrderDate,OrderAddress,CustID,EmpID) VALUES('O000001','20260116',N'Đà Nẵng','C000001','E000001'),('O000002','20260203',N'Huế','C000001',NULL);
INSERT dbo.StageSupplier VALUES('S00002',N'Thu Bồn',N'Quảng Nam','0900000002',1),('S00003',N'Hải Vân',N'Đà Nẵng','0900000003',0),('S00004',N'An Hải',NULL,'0900000004',1),('S00005',N'Sông Trà',N'Quảng Ngãi','0900000005',1);
`)},
{id:'school',title:'Sinh viên và đăng ký',description:'Lab bổ sung: FK, khóa ghép, điểm NULL chưa chấm.',erd:'Lop 1—N SinhVien 1—N DangKy N—1 Mon; SinhVien 1—N HocBong',tables:[
p('Lop','MaLop TenLop SiSo SiSoToiDa',[['IT01','CNTT 1',2,3],['IT02','CNTT 2',1,4]]),
p('SinhVien','MaSV HoTen MaLop NgaySinh Email TrangThai TinChi',[['SV01','Hà An','IT01','2006-02-02','ha@example.invalid','ACTIVE',31],['SV02','Thiên Bình','IT01','2006-05-13',null,'ACTIVE',24],['SV03','Lê Châu','IT02','2005-07-08',null,'PAUSED',15]]),
p('Mon','MaMon TenMon TinChi MonTruoc',[['SQL1','CSDL I',3,null],['SQL2','CSDL II',3,'SQL1'],['WEB','Thiết kế Web',2,null]]),
p('DangKy','MaSV MaMon Ky Diem LanHoc',[['SV01','SQL1',1,8,1],['SV01','SQL2',2,null,1],['SV02','WEB',2,7,1]]),
p('HocBong','MaSV Ky SoTien LyDo'),p('NhatKySV','AuditID MaSV HanhDong GiaTriCu GiaTriMoi'),
p('HoSoNhap','MaSV HoTen MaLop Email DuDuyet',[['SV04','Thanh Duy','IT02','duy@example.invalid',1],['SV05','Ngọc Hà','IT02',null,0],['SV06','Gia Linh','IT01',null,1]])],
sql:sql(`
CREATE TABLE dbo.Lop(MaLop varchar(5) PRIMARY KEY,TenLop nvarchar(60) NOT NULL,SiSo int NOT NULL DEFAULT 0,SiSoToiDa int NOT NULL);
CREATE TABLE dbo.SinhVien(MaSV varchar(6) PRIMARY KEY,HoTen nvarchar(60) NOT NULL,MaLop varchar(5) NOT NULL REFERENCES dbo.Lop(MaLop),NgaySinh date NULL,Email varchar(100) NULL,TrangThai varchar(10) NOT NULL DEFAULT 'ACTIVE',TinChi int NOT NULL DEFAULT 0);
CREATE TABLE dbo.Mon(MaMon varchar(6) PRIMARY KEY,TenMon nvarchar(60) NOT NULL,TinChi int NOT NULL,MonTruoc varchar(6) NULL REFERENCES dbo.Mon(MaMon));
CREATE TABLE dbo.DangKy(MaSV varchar(6) NOT NULL REFERENCES dbo.SinhVien(MaSV),MaMon varchar(6) NOT NULL REFERENCES dbo.Mon(MaMon),Ky tinyint NOT NULL,Diem decimal(4,2) NULL,LanHoc tinyint NOT NULL DEFAULT 1,PRIMARY KEY(MaSV,MaMon,Ky));
CREATE TABLE dbo.HocBong(MaSV varchar(6) NOT NULL REFERENCES dbo.SinhVien(MaSV),Ky tinyint NOT NULL,SoTien decimal(14,2) NOT NULL CHECK(SoTien>0),LyDo nvarchar(120) NULL,PRIMARY KEY(MaSV,Ky));
CREATE TABLE dbo.NhatKySV(AuditID int IDENTITY PRIMARY KEY,MaSV varchar(6) NOT NULL,HanhDong varchar(16) NOT NULL,GiaTriCu nvarchar(60) NULL,GiaTriMoi nvarchar(60) NULL);
CREATE TABLE dbo.HoSoNhap(MaSV varchar(6) PRIMARY KEY,HoTen nvarchar(60) NOT NULL,MaLop varchar(5) NOT NULL,Email varchar(100) NULL,DuDuyet bit NOT NULL);
INSERT dbo.Lop VALUES('IT01',N'CNTT 1',2,3),('IT02',N'CNTT 2',1,4);
INSERT dbo.SinhVien VALUES('SV01',N'Hà An','IT01','20060202','ha@example.invalid','ACTIVE',31),('SV02',N'Thiên Bình','IT01','20060513',NULL,'ACTIVE',24),('SV03',N'Lê Châu','IT02','20050708',NULL,'PAUSED',15);
INSERT dbo.Mon VALUES('SQL1',N'CSDL I',3,NULL),('WEB',N'Thiết kế Web',2,NULL);
INSERT dbo.Mon VALUES('SQL2',N'CSDL II',3,'SQL1');
INSERT dbo.DangKy VALUES('SV01','SQL1',1,8,1),('SV01','SQL2',2,NULL,1),('SV02','WEB',2,7,1);
INSERT dbo.HoSoNhap VALUES('SV04',N'Thanh Duy','IT02','duy@example.invalid',1),('SV05',N'Ngọc Hà','IT02',NULL,0),('SV06',N'Gia Linh','IT01',NULL,1);
`)},
{id:'library',title:'Thư viện',description:'Lab bổ sung: đầu sách, bản sao, phiếu mượn và độc giả.',erd:'Sach 1—N BanSao 1—N PhieuMuon N—1 DocGia; Sach 1—N DatCho N—1 DocGia',tables:[
p('Sach','MaSach TuaSach TheLoai PhiNgay SoBanRanh',[['B01','Lập trình T-SQL','IT',1000,1],['B02','Đà Nẵng xưa','LS',500,1]]),
p('BanSao','MaBan MaSach TrangThai',[['CP01','B01','FREE'],['CP02','B01','LOAN'],['CP03','B02','FREE']]),
p('DocGia','MaDG HoTen Loai HanMuon',[['DG01','Trần Lan','SV',3],['DG02','Phan Vũ','GV',5]]),
p('PhieuMuon','MaPM MaDG MaBan NgayMuon HanTra NgayTra',[['L01','DG01','CP02','2026-01-01','2026-01-15',null]]),
p('DatCho','MaDG MaSach NgayDat'),p('NhatKyMuon','ID MaPM ThaoTac')],
sql:sql(`
CREATE TABLE dbo.Sach(MaSach varchar(5) PRIMARY KEY,TuaSach nvarchar(100) NOT NULL,TheLoai varchar(6) NOT NULL,PhiNgay decimal(12,2) NOT NULL,SoBanRanh int NOT NULL DEFAULT 0);
CREATE TABLE dbo.BanSao(MaBan varchar(6) PRIMARY KEY,MaSach varchar(5) NOT NULL REFERENCES dbo.Sach(MaSach),TrangThai varchar(6) NOT NULL DEFAULT 'FREE');
CREATE TABLE dbo.DocGia(MaDG varchar(6) PRIMARY KEY,HoTen nvarchar(60) NOT NULL,Loai varchar(3) NOT NULL,HanMuon int NOT NULL DEFAULT 3);
CREATE TABLE dbo.PhieuMuon(MaPM varchar(7) PRIMARY KEY,MaDG varchar(6) NOT NULL REFERENCES dbo.DocGia(MaDG),MaBan varchar(6) NOT NULL REFERENCES dbo.BanSao(MaBan),NgayMuon date NOT NULL,HanTra date NOT NULL,NgayTra date NULL);
CREATE TABLE dbo.DatCho(MaDG varchar(6) NOT NULL REFERENCES dbo.DocGia(MaDG),MaSach varchar(5) NOT NULL REFERENCES dbo.Sach(MaSach),NgayDat date NOT NULL,PRIMARY KEY(MaDG,MaSach));
CREATE TABLE dbo.NhatKyMuon(ID int IDENTITY PRIMARY KEY,MaPM varchar(7) NOT NULL,ThaoTac varchar(8) NOT NULL);
INSERT dbo.Sach VALUES('B01',N'Lập trình T-SQL','IT',1000,1),('B02',N'Đà Nẵng xưa','LS',500,1);
INSERT dbo.BanSao VALUES('CP01','B01','FREE'),('CP02','B01','LOAN'),('CP03','B02','FREE');
INSERT dbo.DocGia VALUES('DG01',N'Trần Lan','SV',3),('DG02',N'Phan Vũ','GV',5);
INSERT dbo.PhieuMuon VALUES('L01','DG01','CP02','20260101','20260115',NULL);
`)},
{id:'hr',title:'Nhân sự',description:'Lab bổ sung: ngân sách phòng, bảng công, phép và điều động.',erd:'Phong 1—N NhanVien 1—N ChamCong; NhanVien 1—N NghiPhep',tables:[
p('Phong','MaPhong TenPhong NganSach TongLuong',[['DEV','Kỹ thuật',30000000,17000000],['OPS','Vận hành',21000000,7500000]]),
p('NhanVien','MaNV TenNV MaPhong NgayVao Luong BatDauLam TrangThai',[['NV01','Võ An','DEV','2023-09-01',9000000,1,'ACTIVE'],['NV02','Hà Hân','DEV','2025-04-01',8000000,1,'ACTIVE'],['NV03','Ngô Khang','OPS','2024-01-01',7500000,1,'ACTIVE']]),
p('ChamCong','MaNV Ngay GioThuong GioThem',[['NV01','2026-01-05',8,1],['NV02','2026-01-05',7,0]]),
p('NghiPhep','MaPhep MaNV TuNgay DenNgay CoLuong'),p('NhatKyLuong','ID MaNV Cu Moi HanhDong')],
sql:sql(`
CREATE TABLE dbo.Phong(MaPhong varchar(5) PRIMARY KEY,TenPhong nvarchar(60) NOT NULL,NganSach money NOT NULL,TongLuong money NOT NULL DEFAULT 0);
CREATE TABLE dbo.NhanVien(MaNV varchar(6) PRIMARY KEY,TenNV nvarchar(60) NOT NULL,MaPhong varchar(5) NOT NULL REFERENCES dbo.Phong(MaPhong),NgayVao date NOT NULL,Luong money NOT NULL,BatDauLam bit NOT NULL DEFAULT 1,TrangThai varchar(10) NOT NULL DEFAULT 'ACTIVE');
CREATE TABLE dbo.ChamCong(MaNV varchar(6) NOT NULL REFERENCES dbo.NhanVien(MaNV),Ngay date NOT NULL,GioThuong decimal(4,2) NOT NULL,GioThem decimal(4,2) NOT NULL DEFAULT 0,PRIMARY KEY(MaNV,Ngay));
CREATE TABLE dbo.NghiPhep(MaPhep varchar(6) PRIMARY KEY,MaNV varchar(6) NOT NULL REFERENCES dbo.NhanVien(MaNV),TuNgay date NOT NULL,DenNgay date NOT NULL,CoLuong bit NOT NULL DEFAULT 1);
CREATE TABLE dbo.NhatKyLuong(ID int IDENTITY PRIMARY KEY,MaNV varchar(6) NOT NULL,Cu money NULL,Moi money NULL,HanhDong varchar(10) NOT NULL);
INSERT dbo.Phong VALUES('DEV',N'Kỹ thuật',30000000,17000000),('OPS',N'Vận hành',21000000,7500000);
INSERT dbo.NhanVien VALUES('NV01',N'Võ An','DEV','20230901',9000000,1,'ACTIVE'),('NV02',N'Hà Hân','DEV','20250401',8000000,1,'ACTIVE'),('NV03',N'Ngô Khang','OPS','20240101',7500000,1,'ACTIVE');
INSERT dbo.ChamCong VALUES('NV01','20260105',8,1),('NV02','20260105',7,0);
`)},
{id:'warehouse',title:'Kho nhiều chi nhánh',description:'Lab bổ sung: tồn theo khóa ghép (MaKho, MaHang), nhập/xuất có dấu.',erd:'Kho N—N Hang qua TonKho; TonKho 1—N ChuyenDong',tables:[
p('Kho','MaKho TenKho',[['K01','Kho Đà Nẵng'],['K02','Kho Huế']]),p('Hang','MaHang TenHang DonGia',[['H01','Màn hình',1500000],['H02','Bàn phím',250000]]),p('TonKho','MaKho MaHang SoLuong Nguong',[['K01','H01',8,2],['K01','H02',16,4],['K02','H01',5,2],['K02','H02',0,2]]),p('ChuyenDong','ID MaKho MaHang Delta Ngay Loai'),p('CanhBaoKho','MaKho MaHang SoLuong')],
sql:sql(`
CREATE TABLE dbo.Kho(MaKho varchar(4) PRIMARY KEY,TenKho nvarchar(60) NOT NULL);
CREATE TABLE dbo.Hang(MaHang varchar(4) PRIMARY KEY,TenHang nvarchar(60) NOT NULL,DonGia decimal(14,2) NOT NULL);
CREATE TABLE dbo.TonKho(MaKho varchar(4) NOT NULL REFERENCES dbo.Kho(MaKho),MaHang varchar(4) NOT NULL REFERENCES dbo.Hang(MaHang),SoLuong int NOT NULL DEFAULT 0,Nguong int NOT NULL DEFAULT 0,PRIMARY KEY(MaKho,MaHang));
CREATE TABLE dbo.ChuyenDong(ID int PRIMARY KEY,MaKho varchar(4) NOT NULL,MaHang varchar(4) NOT NULL,Delta int NOT NULL,Ngay date NOT NULL,Loai varchar(5) NOT NULL,FOREIGN KEY(MaKho,MaHang) REFERENCES dbo.TonKho(MaKho,MaHang));
CREATE TABLE dbo.CanhBaoKho(MaKho varchar(4) NOT NULL,MaHang varchar(4) NOT NULL,SoLuong int NOT NULL,PRIMARY KEY(MaKho,MaHang),FOREIGN KEY(MaKho,MaHang) REFERENCES dbo.TonKho(MaKho,MaHang));
INSERT dbo.Kho VALUES('K01',N'Kho Đà Nẵng'),('K02',N'Kho Huế');
INSERT dbo.Hang VALUES('H01',N'Màn hình',1500000),('H02',N'Bàn phím',250000);
INSERT dbo.TonKho VALUES('K01','H01',8,2),('K01','H02',16,4),('K02','H01',5,2),('K02','H02',0,2);
`)},
{id:'billing',title:'Hóa đơn dịch vụ',description:'Lab bổ sung: hóa đơn, dòng tiền và tổng do ứng dụng quản lý.',erd:'TaiKhoan 1—N HoaDon 1—N DongHD; HoaDon 1—N ThanhToan',tables:[
p('TaiKhoan','MaTK TenTK HanMuc',[['TK01','Thảo Vy',200000],['TK02','Bảo Nam',100000]]),p('HoaDon','MaHD MaTK NgayLap Tong TrangThai',[['HD01','TK01','2026-02-01',0,'OPEN'],['HD02','TK02','2026-02-02',0,'OPEN']]),p('DongHD','MaHD Dong MoTa SL DonGia GiamPT'),p('ThanhToan','MaTT MaHD SoTien NgayTT Kenh')],
sql:sql(`
CREATE TABLE dbo.TaiKhoan(MaTK varchar(5) PRIMARY KEY,TenTK nvarchar(60) NOT NULL,HanMuc money NOT NULL);
CREATE TABLE dbo.HoaDon(MaHD varchar(6) PRIMARY KEY,MaTK varchar(5) NOT NULL REFERENCES dbo.TaiKhoan(MaTK),NgayLap date NOT NULL,Tong money NOT NULL DEFAULT 0,TrangThai varchar(8) NOT NULL DEFAULT 'OPEN');
CREATE TABLE dbo.DongHD(MaHD varchar(6) NOT NULL REFERENCES dbo.HoaDon(MaHD),Dong int NOT NULL,MoTa nvarchar(80) NOT NULL,SL int NOT NULL,DonGia money NOT NULL,GiamPT decimal(5,2) NOT NULL DEFAULT 0,PRIMARY KEY(MaHD,Dong));
CREATE TABLE dbo.ThanhToan(MaTT varchar(6) PRIMARY KEY,MaHD varchar(6) NOT NULL REFERENCES dbo.HoaDon(MaHD),SoTien money NOT NULL,NgayTT date NOT NULL,Kenh varchar(8) NOT NULL DEFAULT 'CASH');
INSERT dbo.TaiKhoan VALUES('TK01',N'Thảo Vy',200000),('TK02',N'Bảo Nam',100000);
INSERT dbo.HoaDon(MaHD,MaTK,NgayLap) VALUES('HD01','TK01','20260201'),('HD02','TK02','20260202');
`)}
];
