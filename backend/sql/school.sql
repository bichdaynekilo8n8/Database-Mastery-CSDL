-- Sinh viên và đăng ký — chỉ chạy trên cơ sở dữ liệu thực hành trống.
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
