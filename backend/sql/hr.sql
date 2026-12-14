-- Nhân sự — chỉ chạy trên cơ sở dữ liệu thực hành trống.
CREATE TABLE dbo.Phong(MaPhong varchar(5) PRIMARY KEY,TenPhong nvarchar(60) NOT NULL,NganSach money NOT NULL,TongLuong money NOT NULL DEFAULT 0);
CREATE TABLE dbo.NhanVien(MaNV varchar(6) PRIMARY KEY,TenNV nvarchar(60) NOT NULL,MaPhong varchar(5) NOT NULL REFERENCES dbo.Phong(MaPhong),NgayVao date NOT NULL,Luong money NOT NULL,BatDauLam bit NOT NULL DEFAULT 1,TrangThai varchar(10) NOT NULL DEFAULT 'ACTIVE');
CREATE TABLE dbo.ChamCong(MaNV varchar(6) NOT NULL REFERENCES dbo.NhanVien(MaNV),Ngay date NOT NULL,GioThuong decimal(4,2) NOT NULL,GioThem decimal(4,2) NOT NULL DEFAULT 0,PRIMARY KEY(MaNV,Ngay));
CREATE TABLE dbo.NghiPhep(MaPhep varchar(6) PRIMARY KEY,MaNV varchar(6) NOT NULL REFERENCES dbo.NhanVien(MaNV),TuNgay date NOT NULL,DenNgay date NOT NULL,CoLuong bit NOT NULL DEFAULT 1);
CREATE TABLE dbo.NhatKyLuong(ID int IDENTITY PRIMARY KEY,MaNV varchar(6) NOT NULL,Cu money NULL,Moi money NULL,HanhDong varchar(10) NOT NULL);
INSERT dbo.Phong VALUES('DEV',N'Kỹ thuật',30000000,17000000),('OPS',N'Vận hành',21000000,7500000);
INSERT dbo.NhanVien VALUES('NV01',N'Võ An','DEV','20230901',9000000,1,'ACTIVE'),('NV02',N'Hà Hân','DEV','20250401',8000000,1,'ACTIVE'),('NV03',N'Ngô Khang','OPS','20240101',7500000,1,'ACTIVE');
INSERT dbo.ChamCong VALUES('NV01','20260105',8,1),('NV02','20260105',7,0);
