-- Bán hàng và hóa đơn — chỉ chạy trên cơ sở dữ liệu thực hành trống.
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
