-- Thư viện — chỉ chạy trên cơ sở dữ liệu thực hành trống.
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
