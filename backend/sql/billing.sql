-- Hóa đơn dịch vụ — chỉ chạy trên cơ sở dữ liệu thực hành trống.
CREATE TABLE dbo.TaiKhoan(MaTK varchar(5) PRIMARY KEY,TenTK nvarchar(60) NOT NULL,HanMuc money NOT NULL);
CREATE TABLE dbo.HoaDon(MaHD varchar(6) PRIMARY KEY,MaTK varchar(5) NOT NULL REFERENCES dbo.TaiKhoan(MaTK),NgayLap date NOT NULL,Tong money NOT NULL DEFAULT 0,TrangThai varchar(8) NOT NULL DEFAULT 'OPEN');
CREATE TABLE dbo.DongHD(MaHD varchar(6) NOT NULL REFERENCES dbo.HoaDon(MaHD),Dong int NOT NULL,MoTa nvarchar(80) NOT NULL,SL int NOT NULL,DonGia money NOT NULL,GiamPT decimal(5,2) NOT NULL DEFAULT 0,PRIMARY KEY(MaHD,Dong));
CREATE TABLE dbo.ThanhToan(MaTT varchar(6) PRIMARY KEY,MaHD varchar(6) NOT NULL REFERENCES dbo.HoaDon(MaHD),SoTien money NOT NULL,NgayTT date NOT NULL,Kenh varchar(8) NOT NULL DEFAULT 'CASH');
INSERT dbo.TaiKhoan VALUES('TK01',N'Thảo Vy',200000),('TK02',N'Bảo Nam',100000);
INSERT dbo.HoaDon(MaHD,MaTK,NgayLap) VALUES('HD01','TK01','20260201'),('HD02','TK02','20260202');
