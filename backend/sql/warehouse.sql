-- Kho nhiều chi nhánh — chỉ chạy trên cơ sở dữ liệu thực hành trống.
CREATE TABLE dbo.Kho(MaKho varchar(4) PRIMARY KEY,TenKho nvarchar(60) NOT NULL);
CREATE TABLE dbo.Hang(MaHang varchar(4) PRIMARY KEY,TenHang nvarchar(60) NOT NULL,DonGia decimal(14,2) NOT NULL);
CREATE TABLE dbo.TonKho(MaKho varchar(4) NOT NULL REFERENCES dbo.Kho(MaKho),MaHang varchar(4) NOT NULL REFERENCES dbo.Hang(MaHang),SoLuong int NOT NULL DEFAULT 0,Nguong int NOT NULL DEFAULT 0,PRIMARY KEY(MaKho,MaHang));
CREATE TABLE dbo.ChuyenDong(ID int PRIMARY KEY,MaKho varchar(4) NOT NULL,MaHang varchar(4) NOT NULL,Delta int NOT NULL,Ngay date NOT NULL,Loai varchar(5) NOT NULL,FOREIGN KEY(MaKho,MaHang) REFERENCES dbo.TonKho(MaKho,MaHang));
CREATE TABLE dbo.CanhBaoKho(MaKho varchar(4) NOT NULL,MaHang varchar(4) NOT NULL,SoLuong int NOT NULL,PRIMARY KEY(MaKho,MaHang),FOREIGN KEY(MaKho,MaHang) REFERENCES dbo.TonKho(MaKho,MaHang));
INSERT dbo.Kho VALUES('K01',N'Kho Đà Nẵng'),('K02',N'Kho Huế');
INSERT dbo.Hang VALUES('H01',N'Màn hình',1500000),('H02',N'Bàn phím',250000);
INSERT dbo.TonKho VALUES('K01','H01',8,2),('K01','H02',16,4),('K02','H01',5,2),('K02','H02',0,2);
