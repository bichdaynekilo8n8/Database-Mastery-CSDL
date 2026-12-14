// Generated with node authoring/build-practice.mjs. Hidden cases intentionally excluded.
export {schemas} from './schemas.js';
export const exercises = [
  {
    "id": "trigger-001",
    "skill": "trigger",
    "schema": "sales",
    "title": "Không nhập số lượng âm",
    "prompt": "Tạo dbo.trgRule AFTER INSERT trên dbo.tblReceiptNoteDetail. Chấp nhận số lượng 0 nhưng không chấp nhận giá trị âm. Mọi lệnh có ít nhất một dòng vi phạm phải hủy cả lệnh và phát lỗi.",
    "solution": "CREATE OR ALTER TRIGGER dbo.trgRule ON dbo.tblReceiptNoteDetail AFTER INSERT AS\nBEGIN\n SET NOCOUNT ON;\n IF EXISTS (SELECT 1 FROM inserted WHERE QtyReceipted < 0) THROW 51001, N'Dữ liệu vi phạm quy tắc bài tập.', 1;\nEND;",
    "tests": [
      {
        "name": "Dữ liệu hợp lệ",
        "setup": "",
        "sql": "INSERT dbo.tblReceiptNoteDetail VALUES ('R000001','P000001',0,1000);",
        "expectError": false,
        "ordered": false
      },
      {
        "name": "Dữ liệu bị từ chối",
        "setup": "",
        "sql": "INSERT dbo.tblReceiptNoteDetail VALUES ('R000001','P000001',-1,1000);",
        "expectError": true,
        "ordered": false
      }
    ],
    "object": "trgRule",
    "level": 2,
    "source": "PDF tr. 73–76 · 3.7; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Kiểm tra toàn bộ tập inserted/deleted bằng EXISTS, không gán dữ liệu cho một biến đơn.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "function-001",
    "skill": "function",
    "schema": "sales",
    "title": "Thành tiền sau chiết khấu",
    "prompt": "Viết hàm dbo.fnLab(@SL int, @Gia decimal(12,2), @TyLe decimal(6,4)) RETURNS decimal(19,2). Thành tiền sau chiết khấu. Quy tắc: Nhân số lượng với đơn giá và (1 − tỷ lệ), làm tròn đến 2 chữ số. Đầu vào NULL cho NULL.",
    "solution": "CREATE OR ALTER FUNCTION dbo.fnLab(@SL int, @Gia decimal(12,2), @TyLe decimal(6,4)) RETURNS decimal(19,2) AS\nBEGIN\n RETURN ROUND(CAST(@SL AS decimal(18,2))*@Gia*(1-@TyLe),2);\nEND;",
    "tests": [
      {
        "name": "Thử 2,100000,.15",
        "setup": "",
        "sql": "SELECT dbo.fnLab(2,100000,.15) AS KetQua;",
        "expectError": false,
        "ordered": false
      },
      {
        "name": "Thử 0,9900,0",
        "setup": "",
        "sql": "SELECT dbo.fnLab(0,9900,0) AS KetQua;",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "fnLab",
    "level": 1,
    "source": "PDF tr. 72–73 · 3.6; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Khai báo RETURNS đúng kiểu; kiểm tra NULL và biên trước khi viết RETURN.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "procedure-001",
    "skill": "procedure",
    "schema": "school",
    "title": "Tìm sinh viên theo mã",
    "prompt": "Tạo procedure dbo.uspLab @MaSV varchar(6). Trả các cột MaSV, HoTen, MaLop, TinChi của đúng mã; mã chưa có thì tập rỗng.",
    "solution": "CREATE OR ALTER PROCEDURE dbo.uspLab @MaSV varchar(6) AS\nBEGIN\n SET NOCOUNT ON;\n SELECT MaSV,HoTen,MaLop,TinChi FROM dbo.SinhVien WHERE MaSV=@MaSV;\nEND;",
    "tests": [
      {
        "name": "Mã có thật",
        "setup": "",
        "sql": "EXEC dbo.uspLab 'SV01';",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "uspLab",
    "level": 1,
    "source": "PDF tr. 70–71 · 3.5; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Xác định rõ Input / Result Set / OUTPUT / RETURN và kiểm tra tác động lên bảng.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "insert-001",
    "skill": "insert",
    "schema": "sales",
    "title": "Nhập nhà cung cấp tiếng Việt",
    "prompt": "Thêm S00006 tên Sớm Mai, điện thoại 0900000006; để địa chỉ mặc định và người liên hệ NULL.",
    "solution": "INSERT dbo.tblSupplier(SuppID,SuppName,TelNo) VALUES('S00006',N'Sớm Mai','0900000006');",
    "tests": [
      {
        "name": "Dữ liệu gốc",
        "setup": "",
        "sql": "",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "",
    "level": 1,
    "source": "PDF tr. 43–44 · 2.2.3.1.1; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Ghi danh sách cột đích. DEFAULT dùng khi bỏ cột hoặc viết DEFAULT; NULL không kích hoạt DEFAULT.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "trigger-002",
    "skill": "trigger",
    "schema": "sales",
    "title": "Giá nhập tối thiểu là 1000",
    "prompt": "Tạo dbo.trgRule AFTER INSERT, UPDATE trên dbo.tblReceiptNoteDetail. Không cho đơn giá nhập dưới 1000. Mọi lệnh có ít nhất một dòng vi phạm phải hủy cả lệnh và phát lỗi.",
    "solution": "CREATE OR ALTER TRIGGER dbo.trgRule ON dbo.tblReceiptNoteDetail AFTER INSERT, UPDATE AS\nBEGIN\n SET NOCOUNT ON;\n IF EXISTS (SELECT 1 FROM inserted AS i WHERE i.RepPrice < 1000) THROW 51001, N'Dữ liệu vi phạm quy tắc bài tập.', 1;\nEND;",
    "tests": [
      {
        "name": "Dữ liệu hợp lệ",
        "setup": "INSERT dbo.tblReceiptNoteDetail VALUES('R000002','P000003',4,1600);",
        "sql": "INSERT dbo.tblReceiptNoteDetail VALUES('R000001','P000001',2,1000);",
        "expectError": false,
        "ordered": false
      },
      {
        "name": "Dữ liệu bị từ chối",
        "setup": "INSERT dbo.tblReceiptNoteDetail VALUES('R000002','P000003',4,1600);",
        "sql": "INSERT dbo.tblReceiptNoteDetail VALUES('R000001','P000002',3,999);",
        "expectError": true,
        "ordered": false
      }
    ],
    "object": "trgRule",
    "level": 2,
    "source": "PDF tr. 73–76 · 3.7; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Kiểm tra toàn bộ tập inserted/deleted bằng EXISTS, không gán dữ liệu cho một biến đơn.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "trigger-003",
    "skill": "trigger",
    "schema": "sales",
    "title": "Ngày phiếu nhập không được sau kỳ thực hành",
    "prompt": "Tạo dbo.trgRule AFTER INSERT, UPDATE trên dbo.tblReceiptNote. Ngày NULL hoặc ngày đến 31/12/2026 được phép. Mọi lệnh có ít nhất một dòng vi phạm phải hủy cả lệnh và phát lỗi.",
    "solution": "CREATE OR ALTER TRIGGER dbo.trgRule ON dbo.tblReceiptNote AFTER INSERT, UPDATE AS\nBEGIN\n SET NOCOUNT ON;\n IF EXISTS (SELECT 1 FROM inserted AS i WHERE i.RepDate >= CONVERT(date,'20270101')) THROW 51001, N'Dữ liệu vi phạm quy tắc bài tập.', 1;\nEND;",
    "tests": [
      {
        "name": "Dữ liệu hợp lệ",
        "setup": "",
        "sql": "INSERT dbo.tblReceiptNote VALUES('R000003',NULL,0,'S00001');",
        "expectError": false,
        "ordered": false
      },
      {
        "name": "Dữ liệu bị từ chối",
        "setup": "",
        "sql": "UPDATE dbo.tblReceiptNote SET RepDate='20270101' WHERE RepID='R000001';",
        "expectError": true,
        "ordered": false
      }
    ],
    "object": "trgRule",
    "level": 2,
    "source": "PDF tr. 73–76 · 3.7; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Kiểm tra toàn bộ tập inserted/deleted bằng EXISTS, không gán dữ liệu cho một biến đơn.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "trigger-004",
    "skill": "trigger",
    "schema": "sales",
    "title": "Giá bán phải dương khi sửa",
    "prompt": "Tạo dbo.trgRule AFTER UPDATE trên dbo.tblProduct. Mọi giá bán cập nhật phải lớn hơn 0. Mọi lệnh có ít nhất một dòng vi phạm phải hủy cả lệnh và phát lỗi.",
    "solution": "CREATE OR ALTER TRIGGER dbo.trgRule ON dbo.tblProduct AFTER UPDATE AS\nBEGIN\n SET NOCOUNT ON;\n IF EXISTS (SELECT 1 FROM inserted AS i WHERE i.UnitPrice <= 0) THROW 51001, N'Dữ liệu vi phạm quy tắc bài tập.', 1;\nEND;",
    "tests": [
      {
        "name": "Dữ liệu hợp lệ",
        "setup": "",
        "sql": "UPDATE dbo.tblProduct SET UnitPrice=30 WHERE ProductID='P000001';",
        "expectError": false,
        "ordered": false
      },
      {
        "name": "Dữ liệu bị từ chối",
        "setup": "",
        "sql": "UPDATE dbo.tblProduct SET UnitPrice=0 WHERE ProductID='P000002';",
        "expectError": true,
        "ordered": false
      }
    ],
    "object": "trgRule",
    "level": 2,
    "source": "PDF tr. 73–76 · 3.7; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Kiểm tra toàn bộ tập inserted/deleted bằng EXISTS, không gán dữ liệu cho một biến đơn.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "trigger-005",
    "skill": "trigger",
    "schema": "sales",
    "title": "Ngưỡng tồn kho không âm",
    "prompt": "Tạo dbo.trgRule AFTER INSERT, UPDATE trên dbo.tblProduct. Cấm QtyOnHand và ReorderLevel âm. Mọi lệnh có ít nhất một dòng vi phạm phải hủy cả lệnh và phát lỗi.",
    "solution": "CREATE OR ALTER TRIGGER dbo.trgRule ON dbo.tblProduct AFTER INSERT, UPDATE AS\nBEGIN\n SET NOCOUNT ON;\n IF EXISTS (SELECT 1 FROM inserted AS i WHERE i.QtyOnHand < 0 OR i.ReorderLevel < 0) THROW 51001, N'Dữ liệu vi phạm quy tắc bài tập.', 1;\nEND;",
    "tests": [
      {
        "name": "Dữ liệu hợp lệ",
        "setup": "",
        "sql": "INSERT dbo.tblProduct VALUES('P000008',N'Giấy',900,0,0);",
        "expectError": false,
        "ordered": false
      },
      {
        "name": "Dữ liệu bị từ chối",
        "setup": "",
        "sql": "UPDATE dbo.tblProduct SET ReorderLevel=-1;",
        "expectError": true,
        "ordered": false
      }
    ],
    "object": "trgRule",
    "level": 2,
    "source": "PDF tr. 73–76 · 3.7; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Kiểm tra toàn bộ tập inserted/deleted bằng EXISTS, không gán dữ liệu cho một biến đơn.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "trigger-006",
    "skill": "trigger",
    "schema": "sales",
    "title": "Không giảm giá bán quá 20%",
    "prompt": "Tạo dbo.trgRule AFTER UPDATE trên dbo.tblProduct. Mỗi sản phẩm giảm tối đa 20% so với giá trước cập nhật. Mọi lệnh có ít nhất một dòng vi phạm phải hủy cả lệnh và phát lỗi.",
    "solution": "CREATE OR ALTER TRIGGER dbo.trgRule ON dbo.tblProduct AFTER UPDATE AS\nBEGIN\n SET NOCOUNT ON;\n IF EXISTS (SELECT 1 FROM inserted AS i WHERE EXISTS (SELECT 1 FROM deleted d WHERE d.ProductID=i.ProductID AND i.UnitPrice < d.UnitPrice*0.8)) THROW 51001, N'Dữ liệu vi phạm quy tắc bài tập.', 1;\nEND;",
    "tests": [
      {
        "name": "Dữ liệu hợp lệ",
        "setup": "",
        "sql": "UPDATE dbo.tblProduct SET UnitPrice=UnitPrice*.8;",
        "expectError": false,
        "ordered": false
      },
      {
        "name": "Dữ liệu bị từ chối",
        "setup": "",
        "sql": "UPDATE dbo.tblProduct SET UnitPrice=UnitPrice*.79 WHERE ProductID='P000001';",
        "expectError": true,
        "ordered": false
      }
    ],
    "object": "trgRule",
    "level": 2,
    "source": "PDF tr. 73–76 · 3.7; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Kiểm tra toàn bộ tập inserted/deleted bằng EXISTS, không gán dữ liệu cho một biến đơn.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "trigger-007",
    "skill": "trigger",
    "schema": "sales",
    "title": "Ngày giao không trước ngày lập",
    "prompt": "Tạo dbo.trgRule AFTER INSERT, UPDATE trên dbo.tblOrderInvoice. DelDate NULL thì hợp lệ; ngày giao có giá trị không được trước ngày đặt. Mọi lệnh có ít nhất một dòng vi phạm phải hủy cả lệnh và phát lỗi.",
    "solution": "CREATE OR ALTER TRIGGER dbo.trgRule ON dbo.tblOrderInvoice AFTER INSERT, UPDATE AS\nBEGIN\n SET NOCOUNT ON;\n IF EXISTS (SELECT 1 FROM inserted AS i WHERE i.DelDate < i.OrderDate) THROW 51001, N'Dữ liệu vi phạm quy tắc bài tập.', 1;\nEND;",
    "tests": [
      {
        "name": "Dữ liệu hợp lệ",
        "setup": "",
        "sql": "UPDATE dbo.tblOrderInvoice SET DelDate=OrderDate;",
        "expectError": false,
        "ordered": false
      },
      {
        "name": "Dữ liệu bị từ chối",
        "setup": "",
        "sql": "UPDATE dbo.tblOrderInvoice SET DelDate='20260101' WHERE OrderID='O000002';",
        "expectError": true,
        "ordered": false
      }
    ],
    "object": "trgRule",
    "level": 2,
    "source": "PDF tr. 73–76 · 3.7; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Kiểm tra toàn bộ tập inserted/deleted bằng EXISTS, không gán dữ liệu cho một biến đơn.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "trigger-008",
    "skill": "trigger",
    "schema": "sales",
    "title": "Đã nhận phải có ngày giao",
    "prompt": "Tạo dbo.trgRule AFTER UPDATE trên dbo.tblOrderInvoice. Nếu DelStatusReceived=1 thì DelDate phải khác NULL. Mọi lệnh có ít nhất một dòng vi phạm phải hủy cả lệnh và phát lỗi.",
    "solution": "CREATE OR ALTER TRIGGER dbo.trgRule ON dbo.tblOrderInvoice AFTER UPDATE AS\nBEGIN\n SET NOCOUNT ON;\n IF EXISTS (SELECT 1 FROM inserted AS i WHERE i.DelStatusReceived=1 AND i.DelDate IS NULL) THROW 51001, N'Dữ liệu vi phạm quy tắc bài tập.', 1;\nEND;",
    "tests": [
      {
        "name": "Dữ liệu hợp lệ",
        "setup": "",
        "sql": "UPDATE dbo.tblOrderInvoice SET DelDate=OrderDate,DelStatusReceived=1;",
        "expectError": false,
        "ordered": false
      },
      {
        "name": "Dữ liệu bị từ chối",
        "setup": "",
        "sql": "UPDATE dbo.tblOrderInvoice SET DelStatusReceived=1 WHERE OrderID='O000001';",
        "expectError": true,
        "ordered": false
      }
    ],
    "object": "trgRule",
    "level": 2,
    "source": "PDF tr. 73–76 · 3.7; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Kiểm tra toàn bộ tập inserted/deleted bằng EXISTS, không gán dữ liệu cho một biến đơn.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "trigger-009",
    "skill": "trigger",
    "schema": "sales",
    "title": "Số lượng mỗi dòng không vượt tồn",
    "prompt": "Tạo dbo.trgRule AFTER INSERT, UPDATE trên dbo.tblOrderInvoiceDetail. QtyOrdered phải dương và không lớn hơn tồn hiện tại của đúng ProductID. Mọi lệnh có ít nhất một dòng vi phạm phải hủy cả lệnh và phát lỗi.",
    "solution": "CREATE OR ALTER TRIGGER dbo.trgRule ON dbo.tblOrderInvoiceDetail AFTER INSERT, UPDATE AS\nBEGIN\n SET NOCOUNT ON;\n IF EXISTS (SELECT 1 FROM inserted AS i WHERE i.QtyOrdered<=0 OR EXISTS (SELECT 1 FROM dbo.tblProduct p WHERE p.ProductID=i.ProductID AND i.QtyOrdered>p.QtyOnHand)) THROW 51001, N'Dữ liệu vi phạm quy tắc bài tập.', 1;\nEND;",
    "tests": [
      {
        "name": "Dữ liệu hợp lệ",
        "setup": "",
        "sql": "INSERT dbo.tblOrderInvoiceDetail VALUES('O000001','P000001',30,0);",
        "expectError": false,
        "ordered": false
      },
      {
        "name": "Dữ liệu bị từ chối",
        "setup": "",
        "sql": "INSERT dbo.tblOrderInvoiceDetail VALUES('O000001','P000001',31,0);",
        "expectError": true,
        "ordered": false
      }
    ],
    "object": "trgRule",
    "level": 2,
    "source": "PDF tr. 73–76 · 3.7; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Kiểm tra toàn bộ tập inserted/deleted bằng EXISTS, không gán dữ liệu cho một biến đơn.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "trigger-010",
    "skill": "trigger",
    "schema": "sales",
    "title": "Lương bán hàng tối thiểu",
    "prompt": "Tạo dbo.trgRule AFTER INSERT, UPDATE trên dbo.tblEmployee. Nhân viên Position=SALE phải có lương ít nhất 5 triệu. Các vị trí khác không thuộc quy tắc này. Mọi lệnh có ít nhất một dòng vi phạm phải hủy cả lệnh và phát lỗi.",
    "solution": "CREATE OR ALTER TRIGGER dbo.trgRule ON dbo.tblEmployee AFTER INSERT, UPDATE AS\nBEGIN\n SET NOCOUNT ON;\n IF EXISTS (SELECT 1 FROM inserted AS i WHERE i.Position='SALE' AND i.Salary<5000000) THROW 51001, N'Dữ liệu vi phạm quy tắc bài tập.', 1;\nEND;",
    "tests": [
      {
        "name": "Dữ liệu hợp lệ",
        "setup": "",
        "sql": "UPDATE dbo.tblEmployee SET Salary=5000000;",
        "expectError": false,
        "ordered": false
      },
      {
        "name": "Dữ liệu bị từ chối",
        "setup": "",
        "sql": "UPDATE dbo.tblEmployee SET Salary=4999999;",
        "expectError": true,
        "ordered": false
      }
    ],
    "object": "trgRule",
    "level": 2,
    "source": "PDF tr. 73–76 · 3.7; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Kiểm tra toàn bộ tập inserted/deleted bằng EXISTS, không gán dữ liệu cho một biến đơn.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "trigger-011",
    "skill": "trigger",
    "schema": "sales",
    "title": "Không xóa thông tin liên lạc chính",
    "prompt": "Tạo dbo.trgRule AFTER UPDATE trên dbo.tblSupplier. Khi đã có ContactPerson, cập nhật không được đặt về NULL hoặc khoảng trắng. Mọi lệnh có ít nhất một dòng vi phạm phải hủy cả lệnh và phát lỗi.",
    "solution": "CREATE OR ALTER TRIGGER dbo.trgRule ON dbo.tblSupplier AFTER UPDATE AS\nBEGIN\n SET NOCOUNT ON;\n IF EXISTS (SELECT 1 FROM inserted AS i WHERE (i.ContactPerson IS NULL OR TRIM(i.ContactPerson)=N'') AND EXISTS(SELECT 1 FROM deleted d WHERE d.SuppID=i.SuppID AND d.ContactPerson IS NOT NULL)) THROW 51001, N'Dữ liệu vi phạm quy tắc bài tập.', 1;\nEND;",
    "tests": [
      {
        "name": "Dữ liệu hợp lệ",
        "setup": "",
        "sql": "UPDATE dbo.tblSupplier SET ContactPerson=N'Tú';",
        "expectError": false,
        "ordered": false
      },
      {
        "name": "Dữ liệu bị từ chối",
        "setup": "",
        "sql": "UPDATE dbo.tblSupplier SET ContactPerson=NULL;",
        "expectError": true,
        "ordered": false
      }
    ],
    "object": "trgRule",
    "level": 2,
    "source": "PDF tr. 73–76 · 3.7; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Kiểm tra toàn bộ tập inserted/deleted bằng EXISTS, không gán dữ liệu cho một biến đơn.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "trigger-012",
    "skill": "trigger",
    "schema": "sales",
    "title": "Hạn mức công nợ âm",
    "prompt": "Tạo dbo.trgRule AFTER UPDATE trên dbo.tblCustomer. Không cho Balance xuống thấp hơn -200000. Mọi lệnh có ít nhất một dòng vi phạm phải hủy cả lệnh và phát lỗi.",
    "solution": "CREATE OR ALTER TRIGGER dbo.trgRule ON dbo.tblCustomer AFTER UPDATE AS\nBEGIN\n SET NOCOUNT ON;\n IF EXISTS (SELECT 1 FROM inserted AS i WHERE i.Balance < -200000) THROW 51001, N'Dữ liệu vi phạm quy tắc bài tập.', 1;\nEND;",
    "tests": [
      {
        "name": "Dữ liệu hợp lệ",
        "setup": "",
        "sql": "UPDATE dbo.tblCustomer SET Balance=-200000;",
        "expectError": false,
        "ordered": false
      },
      {
        "name": "Dữ liệu bị từ chối",
        "setup": "",
        "sql": "UPDATE dbo.tblCustomer SET Balance=-200001;",
        "expectError": true,
        "ordered": false
      }
    ],
    "object": "trgRule",
    "level": 2,
    "source": "PDF tr. 73–76 · 3.7; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Kiểm tra toàn bộ tập inserted/deleted bằng EXISTS, không gán dữ liệu cho một biến đơn.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "trigger-013",
    "skill": "trigger",
    "schema": "school",
    "title": "Kiểm tra điểm 0–10 và NULL",
    "prompt": "Tạo dbo.trgRule AFTER INSERT, UPDATE trên dbo.DangKy. Chấp nhận NULL khi chưa chấm. Mọi điểm khác NULL phải trong [0,10]. Mọi lệnh có ít nhất một dòng vi phạm phải hủy cả lệnh và phát lỗi.",
    "solution": "CREATE OR ALTER TRIGGER dbo.trgRule ON dbo.DangKy AFTER INSERT, UPDATE AS\nBEGIN\n SET NOCOUNT ON;\n IF EXISTS (SELECT 1 FROM inserted AS i WHERE i.Diem<0 OR i.Diem>10) THROW 51001, N'Dữ liệu vi phạm quy tắc bài tập.', 1;\nEND;",
    "tests": [
      {
        "name": "Dữ liệu hợp lệ",
        "setup": "",
        "sql": "UPDATE dbo.DangKy SET Diem=10 WHERE MaSV='SV01';",
        "expectError": false,
        "ordered": false
      },
      {
        "name": "Dữ liệu bị từ chối",
        "setup": "",
        "sql": "UPDATE dbo.DangKy SET Diem=10.01 WHERE MaSV='SV01';",
        "expectError": true,
        "ordered": false
      }
    ],
    "object": "trgRule",
    "level": 2,
    "source": "PDF tr. 73–76 · 3.7; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Kiểm tra toàn bộ tập inserted/deleted bằng EXISTS, không gán dữ liệu cho một biến đơn.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "trigger-014",
    "skill": "trigger",
    "schema": "school",
    "title": "Chỉ sinh viên đang học được đăng ký",
    "prompt": "Tạo dbo.trgRule AFTER INSERT trên dbo.DangKy. Trạng thái của sinh viên phải là ACTIVE. Mọi lệnh có ít nhất một dòng vi phạm phải hủy cả lệnh và phát lỗi.",
    "solution": "CREATE OR ALTER TRIGGER dbo.trgRule ON dbo.DangKy AFTER INSERT AS\nBEGIN\n SET NOCOUNT ON;\n IF EXISTS (SELECT 1 FROM inserted AS i WHERE EXISTS(SELECT 1 FROM dbo.SinhVien s WHERE s.MaSV=i.MaSV AND s.TrangThai<>'ACTIVE')) THROW 51001, N'Dữ liệu vi phạm quy tắc bài tập.', 1;\nEND;",
    "tests": [
      {
        "name": "Dữ liệu hợp lệ",
        "setup": "",
        "sql": "INSERT dbo.DangKy VALUES('SV02','SQL1',1,NULL,1);",
        "expectError": false,
        "ordered": false
      },
      {
        "name": "Dữ liệu bị từ chối",
        "setup": "",
        "sql": "INSERT dbo.DangKy VALUES('SV03','SQL1',1,NULL,1);",
        "expectError": true,
        "ordered": false
      }
    ],
    "object": "trgRule",
    "level": 2,
    "source": "PDF tr. 73–76 · 3.7; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Kiểm tra toàn bộ tập inserted/deleted bằng EXISTS, không gán dữ liệu cho một biến đơn.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "trigger-015",
    "skill": "trigger",
    "schema": "school",
    "title": "Yêu cầu môn tiên quyết đã qua",
    "prompt": "Tạo dbo.trgRule AFTER INSERT trên dbo.DangKy. Nếu môn có MonTruoc thì phải có điểm ≥5 của môn đó ở kỳ thấp hơn. Mọi lệnh có ít nhất một dòng vi phạm phải hủy cả lệnh và phát lỗi.",
    "solution": "CREATE OR ALTER TRIGGER dbo.trgRule ON dbo.DangKy AFTER INSERT AS\nBEGIN\n SET NOCOUNT ON;\n IF EXISTS (SELECT 1 FROM inserted AS i WHERE EXISTS(SELECT 1 FROM dbo.Mon m WHERE m.MaMon=i.MaMon AND m.MonTruoc IS NOT NULL AND NOT EXISTS(SELECT 1 FROM dbo.DangKy d WHERE d.MaSV=i.MaSV AND d.MaMon=m.MonTruoc AND d.Ky<i.Ky AND d.Diem>=5))) THROW 51001, N'Dữ liệu vi phạm quy tắc bài tập.', 1;\nEND;",
    "tests": [
      {
        "name": "Dữ liệu hợp lệ",
        "setup": "",
        "sql": "INSERT dbo.DangKy VALUES('SV01','SQL2',3,NULL,2);",
        "expectError": false,
        "ordered": false
      },
      {
        "name": "Dữ liệu bị từ chối",
        "setup": "",
        "sql": "INSERT dbo.DangKy VALUES('SV02','SQL2',2,NULL,1);",
        "expectError": true,
        "ordered": false
      }
    ],
    "object": "trgRule",
    "level": 2,
    "source": "PDF tr. 73–76 · 3.7; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Kiểm tra toàn bộ tập inserted/deleted bằng EXISTS, không gán dữ liệu cho một biến đơn.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "trigger-016",
    "skill": "trigger",
    "schema": "school",
    "title": "Không sửa điểm đã công bố xuống NULL",
    "prompt": "Tạo dbo.trgRule AFTER UPDATE trên dbo.DangKy. Chỉ chặn khi đúng khóa MaSV, MaMon, Ky từng có điểm, nay lại NULL. Mọi lệnh có ít nhất một dòng vi phạm phải hủy cả lệnh và phát lỗi.",
    "solution": "CREATE OR ALTER TRIGGER dbo.trgRule ON dbo.DangKy AFTER UPDATE AS\nBEGIN\n SET NOCOUNT ON;\n IF EXISTS (SELECT 1 FROM inserted AS i WHERE i.Diem IS NULL AND EXISTS(SELECT 1 FROM deleted d WHERE d.MaSV=i.MaSV AND d.MaMon=i.MaMon AND d.Ky=i.Ky AND d.Diem IS NOT NULL)) THROW 51001, N'Dữ liệu vi phạm quy tắc bài tập.', 1;\nEND;",
    "tests": [
      {
        "name": "Dữ liệu hợp lệ",
        "setup": "",
        "sql": "UPDATE dbo.DangKy SET Diem=9 WHERE MaSV='SV01' AND MaMon='SQL1';",
        "expectError": false,
        "ordered": false
      },
      {
        "name": "Dữ liệu bị từ chối",
        "setup": "",
        "sql": "UPDATE dbo.DangKy SET Diem=NULL WHERE MaSV='SV01' AND MaMon='SQL1';",
        "expectError": true,
        "ordered": false
      }
    ],
    "object": "trgRule",
    "level": 2,
    "source": "PDF tr. 73–76 · 3.7; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Kiểm tra toàn bộ tập inserted/deleted bằng EXISTS, không gán dữ liệu cho một biến đơn.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "trigger-017",
    "skill": "trigger",
    "schema": "school",
    "title": "Lần học chỉ được tăng từng bước",
    "prompt": "Tạo dbo.trgRule AFTER UPDATE trên dbo.DangKy. Dựa trên khóa ghép, lần học chỉ giữ nguyên hoặc tăng đúng một. Mọi lệnh có ít nhất một dòng vi phạm phải hủy cả lệnh và phát lỗi.",
    "solution": "CREATE OR ALTER TRIGGER dbo.trgRule ON dbo.DangKy AFTER UPDATE AS\nBEGIN\n SET NOCOUNT ON;\n IF EXISTS (SELECT 1 FROM inserted AS i WHERE EXISTS(SELECT 1 FROM deleted d WHERE d.MaSV=i.MaSV AND d.MaMon=i.MaMon AND d.Ky=i.Ky AND (i.LanHoc<d.LanHoc OR i.LanHoc>d.LanHoc+1))) THROW 51001, N'Dữ liệu vi phạm quy tắc bài tập.', 1;\nEND;",
    "tests": [
      {
        "name": "Dữ liệu hợp lệ",
        "setup": "",
        "sql": "UPDATE dbo.DangKy SET LanHoc=2 WHERE MaSV='SV01';",
        "expectError": false,
        "ordered": false
      },
      {
        "name": "Dữ liệu bị từ chối",
        "setup": "",
        "sql": "UPDATE dbo.DangKy SET LanHoc=3 WHERE MaSV='SV01';",
        "expectError": true,
        "ordered": false
      }
    ],
    "object": "trgRule",
    "level": 2,
    "source": "PDF tr. 73–76 · 3.7; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Kiểm tra toàn bộ tập inserted/deleted bằng EXISTS, không gán dữ liệu cho một biến đơn.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "trigger-018",
    "skill": "trigger",
    "schema": "school",
    "title": "Tín chỉ ở biên hợp lý",
    "prompt": "Tạo dbo.trgRule AFTER INSERT, UPDATE trên dbo.SinhVien. TinChi không âm và không vượt 180. Mọi lệnh có ít nhất một dòng vi phạm phải hủy cả lệnh và phát lỗi.",
    "solution": "CREATE OR ALTER TRIGGER dbo.trgRule ON dbo.SinhVien AFTER INSERT, UPDATE AS\nBEGIN\n SET NOCOUNT ON;\n IF EXISTS (SELECT 1 FROM inserted AS i WHERE i.TinChi NOT BETWEEN 0 AND 180) THROW 51001, N'Dữ liệu vi phạm quy tắc bài tập.', 1;\nEND;",
    "tests": [
      {
        "name": "Dữ liệu hợp lệ",
        "setup": "",
        "sql": "UPDATE dbo.SinhVien SET TinChi=180 WHERE MaSV='SV02';",
        "expectError": false,
        "ordered": false
      },
      {
        "name": "Dữ liệu bị từ chối",
        "setup": "",
        "sql": "UPDATE dbo.SinhVien SET TinChi=181;",
        "expectError": true,
        "ordered": false
      }
    ],
    "object": "trgRule",
    "level": 2,
    "source": "PDF tr. 73–76 · 3.7; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Kiểm tra toàn bộ tập inserted/deleted bằng EXISTS, không gán dữ liệu cho một biến đơn.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "trigger-019",
    "skill": "trigger",
    "schema": "school",
    "title": "Chặn lớp vượt sức chứa",
    "prompt": "Tạo dbo.trgRule AFTER INSERT, UPDATE trên dbo.SinhVien. Sau thao tác, số sinh viên thuộc từng lớp bị tác động không vượt SiSoToiDa (đếm thật, không dùng SiSo cũ). Mọi lệnh có ít nhất một dòng vi phạm phải hủy cả lệnh và phát lỗi.",
    "solution": "CREATE OR ALTER TRIGGER dbo.trgRule ON dbo.SinhVien AFTER INSERT, UPDATE AS\nBEGIN\n SET NOCOUNT ON;\n IF EXISTS (SELECT 1 FROM inserted AS i WHERE EXISTS(SELECT 1 FROM dbo.Lop l WHERE l.MaLop=i.MaLop AND (SELECT COUNT(*) FROM dbo.SinhVien s WHERE s.MaLop=l.MaLop)>l.SiSoToiDa)) THROW 51001, N'Dữ liệu vi phạm quy tắc bài tập.', 1;\nEND;",
    "tests": [
      {
        "name": "Dữ liệu hợp lệ",
        "setup": "INSERT dbo.SinhVien(MaSV,HoTen,MaLop) VALUES('SV09',N'Tú','IT01');",
        "sql": "INSERT dbo.SinhVien(MaSV,HoTen,MaLop) VALUES('SV04',N'Duy','IT02');",
        "expectError": false,
        "ordered": false
      },
      {
        "name": "Dữ liệu bị từ chối",
        "setup": "INSERT dbo.SinhVien(MaSV,HoTen,MaLop) VALUES('SV09',N'Tú','IT01');",
        "sql": "INSERT dbo.SinhVien(MaSV,HoTen,MaLop) VALUES('SV04',N'Duy','IT01'),('SV06',N'An','IT01');",
        "expectError": true,
        "ordered": false
      }
    ],
    "object": "trgRule",
    "level": 2,
    "source": "PDF tr. 73–76 · 3.7; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Kiểm tra toàn bộ tập inserted/deleted bằng EXISTS, không gán dữ liệu cho một biến đơn.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "trigger-020",
    "skill": "trigger",
    "schema": "school",
    "title": "Học bổng có điều kiện điểm",
    "prompt": "Tạo dbo.trgRule AFTER INSERT trên dbo.HocBong. Chỉ cấp nếu sinh viên có ít nhất một điểm từ 8 trở lên ở kỳ xin cấp. Mọi lệnh có ít nhất một dòng vi phạm phải hủy cả lệnh và phát lỗi.",
    "solution": "CREATE OR ALTER TRIGGER dbo.trgRule ON dbo.HocBong AFTER INSERT AS\nBEGIN\n SET NOCOUNT ON;\n IF EXISTS (SELECT 1 FROM inserted AS i WHERE NOT EXISTS(SELECT 1 FROM dbo.DangKy d WHERE d.MaSV=i.MaSV AND d.Ky=i.Ky AND d.Diem>=8)) THROW 51001, N'Dữ liệu vi phạm quy tắc bài tập.', 1;\nEND;",
    "tests": [
      {
        "name": "Dữ liệu hợp lệ",
        "setup": "",
        "sql": "INSERT dbo.HocBong VALUES('SV01',1,1000000,N'Khuyến học');",
        "expectError": false,
        "ordered": false
      },
      {
        "name": "Dữ liệu bị từ chối",
        "setup": "",
        "sql": "INSERT dbo.HocBong VALUES('SV02',2,1000000,N'Khuyến học');",
        "expectError": true,
        "ordered": false
      }
    ],
    "object": "trgRule",
    "level": 2,
    "source": "PDF tr. 73–76 · 3.7; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Kiểm tra toàn bộ tập inserted/deleted bằng EXISTS, không gán dữ liệu cho một biến đơn.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "trigger-021",
    "skill": "trigger",
    "schema": "library",
    "title": "Hạn trả phải từ ngày mượn trở đi",
    "prompt": "Tạo dbo.trgRule AFTER INSERT, UPDATE trên dbo.PhieuMuon. Chặn hạn trả trước ngày mượn và ngày trả thật trước ngày mượn. Mọi lệnh có ít nhất một dòng vi phạm phải hủy cả lệnh và phát lỗi.",
    "solution": "CREATE OR ALTER TRIGGER dbo.trgRule ON dbo.PhieuMuon AFTER INSERT, UPDATE AS\nBEGIN\n SET NOCOUNT ON;\n IF EXISTS (SELECT 1 FROM inserted AS i WHERE i.HanTra<i.NgayMuon OR i.NgayTra<i.NgayMuon) THROW 51001, N'Dữ liệu vi phạm quy tắc bài tập.', 1;\nEND;",
    "tests": [
      {
        "name": "Dữ liệu hợp lệ",
        "setup": "",
        "sql": "INSERT dbo.PhieuMuon VALUES('L02','DG02','CP01','20260301','20260301',NULL);",
        "expectError": false,
        "ordered": false
      },
      {
        "name": "Dữ liệu bị từ chối",
        "setup": "",
        "sql": "INSERT dbo.PhieuMuon VALUES('L02','DG02','CP01','20260302','20260301',NULL);",
        "expectError": true,
        "ordered": false
      }
    ],
    "object": "trgRule",
    "level": 2,
    "source": "PDF tr. 73–76 · 3.7; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Kiểm tra toàn bộ tập inserted/deleted bằng EXISTS, không gán dữ liệu cho một biến đơn.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "trigger-022",
    "skill": "trigger",
    "schema": "library",
    "title": "Một bản sao chỉ có một lượt mượn mở",
    "prompt": "Tạo dbo.trgRule AFTER INSERT, UPDATE trên dbo.PhieuMuon. Xét sau thao tác: cùng MaBan có tối đa một phiếu NgayTra NULL. Mọi lệnh có ít nhất một dòng vi phạm phải hủy cả lệnh và phát lỗi.",
    "solution": "CREATE OR ALTER TRIGGER dbo.trgRule ON dbo.PhieuMuon AFTER INSERT, UPDATE AS\nBEGIN\n SET NOCOUNT ON;\n IF EXISTS (SELECT 1 FROM inserted AS i WHERE i.NgayTra IS NULL AND (SELECT COUNT(*) FROM dbo.PhieuMuon m WHERE m.MaBan=i.MaBan AND m.NgayTra IS NULL)>1) THROW 51001, N'Dữ liệu vi phạm quy tắc bài tập.', 1;\nEND;",
    "tests": [
      {
        "name": "Dữ liệu hợp lệ",
        "setup": "",
        "sql": "INSERT dbo.PhieuMuon VALUES('L02','DG02','CP01','20260301','20260320',NULL);",
        "expectError": false,
        "ordered": false
      },
      {
        "name": "Dữ liệu bị từ chối",
        "setup": "",
        "sql": "INSERT dbo.PhieuMuon VALUES('L02','DG02','CP02','20260301','20260320',NULL);",
        "expectError": true,
        "ordered": false
      }
    ],
    "object": "trgRule",
    "level": 2,
    "source": "PDF tr. 73–76 · 3.7; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Kiểm tra toàn bộ tập inserted/deleted bằng EXISTS, không gán dữ liệu cho một biến đơn.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "trigger-023",
    "skill": "trigger",
    "schema": "library",
    "title": "Giới hạn mượn theo độc giả",
    "prompt": "Tạo dbo.trgRule AFTER INSERT, UPDATE trên dbo.PhieuMuon. Tổng phiếu chưa trả của từng độc giả bị tác động không quá HanMuon. Mọi lệnh có ít nhất một dòng vi phạm phải hủy cả lệnh và phát lỗi.",
    "solution": "CREATE OR ALTER TRIGGER dbo.trgRule ON dbo.PhieuMuon AFTER INSERT, UPDATE AS\nBEGIN\n SET NOCOUNT ON;\n IF EXISTS (SELECT 1 FROM inserted AS i WHERE EXISTS(SELECT 1 FROM dbo.DocGia d WHERE d.MaDG=i.MaDG AND (SELECT COUNT(*) FROM dbo.PhieuMuon m WHERE m.MaDG=d.MaDG AND m.NgayTra IS NULL)>d.HanMuon)) THROW 51001, N'Dữ liệu vi phạm quy tắc bài tập.', 1;\nEND;",
    "tests": [
      {
        "name": "Dữ liệu hợp lệ",
        "setup": "UPDATE dbo.DocGia SET HanMuon=1 WHERE MaDG='DG01'; INSERT dbo.PhieuMuon VALUES('L09','DG02','CP03','20260301','20260310',NULL);",
        "sql": "INSERT dbo.PhieuMuon VALUES('L02','DG02','CP01','20260301','20260310',NULL);",
        "expectError": false,
        "ordered": false
      },
      {
        "name": "Dữ liệu bị từ chối",
        "setup": "UPDATE dbo.DocGia SET HanMuon=1 WHERE MaDG='DG01'; INSERT dbo.PhieuMuon VALUES('L09','DG02','CP03','20260301','20260310',NULL);",
        "sql": "INSERT dbo.PhieuMuon VALUES('L02','DG01','CP01','20260301','20260310',NULL);",
        "expectError": true,
        "ordered": false
      }
    ],
    "object": "trgRule",
    "level": 2,
    "source": "PDF tr. 73–76 · 3.7; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Kiểm tra toàn bộ tập inserted/deleted bằng EXISTS, không gán dữ liệu cho một biến đơn.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "trigger-024",
    "skill": "trigger",
    "schema": "library",
    "title": "Không thanh lý bản đang mượn",
    "prompt": "Tạo dbo.trgRule AFTER UPDATE trên dbo.BanSao. Chặn đổi trạng thái thành LOST nếu còn phiếu chưa trả. Mọi lệnh có ít nhất một dòng vi phạm phải hủy cả lệnh và phát lỗi.",
    "solution": "CREATE OR ALTER TRIGGER dbo.trgRule ON dbo.BanSao AFTER UPDATE AS\nBEGIN\n SET NOCOUNT ON;\n IF EXISTS (SELECT 1 FROM inserted AS i WHERE i.TrangThai='LOST' AND EXISTS(SELECT 1 FROM dbo.PhieuMuon m WHERE m.MaBan=i.MaBan AND m.NgayTra IS NULL)) THROW 51001, N'Dữ liệu vi phạm quy tắc bài tập.', 1;\nEND;",
    "tests": [
      {
        "name": "Dữ liệu hợp lệ",
        "setup": "",
        "sql": "UPDATE dbo.BanSao SET TrangThai='LOST' WHERE MaBan='CP01';",
        "expectError": false,
        "ordered": false
      },
      {
        "name": "Dữ liệu bị từ chối",
        "setup": "",
        "sql": "UPDATE dbo.BanSao SET TrangThai='LOST' WHERE MaBan='CP02';",
        "expectError": true,
        "ordered": false
      }
    ],
    "object": "trgRule",
    "level": 2,
    "source": "PDF tr. 73–76 · 3.7; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Kiểm tra toàn bộ tập inserted/deleted bằng EXISTS, không gán dữ liệu cho một biến đơn.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "trigger-025",
    "skill": "trigger",
    "schema": "library",
    "title": "Không giữ chỗ khi có sẵn bản rảnh",
    "prompt": "Tạo dbo.trgRule AFTER INSERT, UPDATE trên dbo.DatCho. Chỉ cho đặt nếu cuốn đó không có bản FREE. Mọi lệnh có ít nhất một dòng vi phạm phải hủy cả lệnh và phát lỗi.",
    "solution": "CREATE OR ALTER TRIGGER dbo.trgRule ON dbo.DatCho AFTER INSERT, UPDATE AS\nBEGIN\n SET NOCOUNT ON;\n IF EXISTS (SELECT 1 FROM inserted AS i WHERE EXISTS(SELECT 1 FROM dbo.BanSao b WHERE b.MaSach=i.MaSach AND b.TrangThai='FREE')) THROW 51001, N'Dữ liệu vi phạm quy tắc bài tập.', 1;\nEND;",
    "tests": [
      {
        "name": "Dữ liệu hợp lệ",
        "setup": "UPDATE dbo.BanSao SET TrangThai='LOAN' WHERE MaBan='CP01';",
        "sql": "INSERT dbo.DatCho VALUES('DG02','B01','20260201');",
        "expectError": false,
        "ordered": false
      },
      {
        "name": "Dữ liệu bị từ chối",
        "setup": "UPDATE dbo.BanSao SET TrangThai='LOAN' WHERE MaBan='CP01';",
        "sql": "INSERT dbo.DatCho VALUES('DG01','B02','20260201');",
        "expectError": true,
        "ordered": false
      }
    ],
    "object": "trgRule",
    "level": 2,
    "source": "PDF tr. 73–76 · 3.7; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Kiểm tra toàn bộ tập inserted/deleted bằng EXISTS, không gán dữ liệu cho một biến đơn.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "trigger-026",
    "skill": "trigger",
    "schema": "hr",
    "title": "Ngân sách theo tổng lương phòng",
    "prompt": "Tạo dbo.trgRule AFTER INSERT, UPDATE trên dbo.NhanVien. Tổng lương ACTIVE của từng phòng bị tác động không vượt NganSach. Mọi lệnh có ít nhất một dòng vi phạm phải hủy cả lệnh và phát lỗi.",
    "solution": "CREATE OR ALTER TRIGGER dbo.trgRule ON dbo.NhanVien AFTER INSERT, UPDATE AS\nBEGIN\n SET NOCOUNT ON;\n IF EXISTS (SELECT 1 FROM inserted AS i WHERE EXISTS(SELECT 1 FROM dbo.Phong p WHERE p.MaPhong=i.MaPhong AND (SELECT SUM(n.Luong) FROM dbo.NhanVien n WHERE n.MaPhong=p.MaPhong AND n.TrangThai='ACTIVE')>p.NganSach)) THROW 51001, N'Dữ liệu vi phạm quy tắc bài tập.', 1;\nEND;",
    "tests": [
      {
        "name": "Dữ liệu hợp lệ",
        "setup": "",
        "sql": "INSERT dbo.NhanVien(MaNV,TenNV,MaPhong,NgayVao,Luong,TrangThai) VALUES('NV04',N'Mai','DEV','20260101',13000000,'ACTIVE');",
        "expectError": false,
        "ordered": false
      },
      {
        "name": "Dữ liệu bị từ chối",
        "setup": "",
        "sql": "INSERT dbo.NhanVien(MaNV,TenNV,MaPhong,NgayVao,Luong,TrangThai) VALUES('NV04',N'Mai','DEV','20260101',13000001,'ACTIVE');",
        "expectError": true,
        "ordered": false
      }
    ],
    "object": "trgRule",
    "level": 2,
    "source": "PDF tr. 73–76 · 3.7; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Kiểm tra toàn bộ tập inserted/deleted bằng EXISTS, không gán dữ liệu cho một biến đơn.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "trigger-027",
    "skill": "trigger",
    "schema": "hr",
    "title": "Chặn hạ lương đang làm",
    "prompt": "Tạo dbo.trgRule AFTER UPDATE trên dbo.NhanVien. Không cho giảm lương nhân viên ACTIVE so với dòng cũ. Mọi lệnh có ít nhất một dòng vi phạm phải hủy cả lệnh và phát lỗi.",
    "solution": "CREATE OR ALTER TRIGGER dbo.trgRule ON dbo.NhanVien AFTER UPDATE AS\nBEGIN\n SET NOCOUNT ON;\n IF EXISTS (SELECT 1 FROM inserted AS i WHERE i.TrangThai='ACTIVE' AND EXISTS(SELECT 1 FROM deleted d WHERE d.MaNV=i.MaNV AND d.Luong>i.Luong)) THROW 51001, N'Dữ liệu vi phạm quy tắc bài tập.', 1;\nEND;",
    "tests": [
      {
        "name": "Dữ liệu hợp lệ",
        "setup": "",
        "sql": "UPDATE dbo.NhanVien SET Luong=Luong+1000;",
        "expectError": false,
        "ordered": false
      },
      {
        "name": "Dữ liệu bị từ chối",
        "setup": "",
        "sql": "UPDATE dbo.NhanVien SET Luong=Luong-1000 WHERE MaNV='NV01';",
        "expectError": true,
        "ordered": false
      }
    ],
    "object": "trgRule",
    "level": 2,
    "source": "PDF tr. 73–76 · 3.7; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Kiểm tra toàn bộ tập inserted/deleted bằng EXISTS, không gán dữ liệu cho một biến đơn.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "trigger-028",
    "skill": "trigger",
    "schema": "hr",
    "title": "Giờ thường và giờ thêm",
    "prompt": "Tạo dbo.trgRule AFTER INSERT, UPDATE trên dbo.ChamCong. Giờ thường [0,8], giờ thêm [0,4], tổng không quá 10 giờ. Mọi lệnh có ít nhất một dòng vi phạm phải hủy cả lệnh và phát lỗi.",
    "solution": "CREATE OR ALTER TRIGGER dbo.trgRule ON dbo.ChamCong AFTER INSERT, UPDATE AS\nBEGIN\n SET NOCOUNT ON;\n IF EXISTS (SELECT 1 FROM inserted AS i WHERE i.GioThuong<0 OR i.GioThuong>8 OR i.GioThem<0 OR i.GioThem>4 OR i.GioThuong+i.GioThem>10) THROW 51001, N'Dữ liệu vi phạm quy tắc bài tập.', 1;\nEND;",
    "tests": [
      {
        "name": "Dữ liệu hợp lệ",
        "setup": "",
        "sql": "INSERT dbo.ChamCong VALUES('NV03','20260201',8,2);",
        "expectError": false,
        "ordered": false
      },
      {
        "name": "Dữ liệu bị từ chối",
        "setup": "",
        "sql": "INSERT dbo.ChamCong VALUES('NV03','20260201',8,2.01);",
        "expectError": true,
        "ordered": false
      }
    ],
    "object": "trgRule",
    "level": 2,
    "source": "PDF tr. 73–76 · 3.7; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Kiểm tra toàn bộ tập inserted/deleted bằng EXISTS, không gán dữ liệu cho một biến đơn.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "trigger-029",
    "skill": "trigger",
    "schema": "hr",
    "title": "Ngày chấm công không trước ngày vào",
    "prompt": "Tạo dbo.trgRule AFTER INSERT trên dbo.ChamCong. Ngày làm phải từ NgayVao trở đi, theo đúng mã nhân viên. Mọi lệnh có ít nhất một dòng vi phạm phải hủy cả lệnh và phát lỗi.",
    "solution": "CREATE OR ALTER TRIGGER dbo.trgRule ON dbo.ChamCong AFTER INSERT AS\nBEGIN\n SET NOCOUNT ON;\n IF EXISTS (SELECT 1 FROM inserted AS i WHERE EXISTS(SELECT 1 FROM dbo.NhanVien n WHERE n.MaNV=i.MaNV AND i.Ngay<n.NgayVao)) THROW 51001, N'Dữ liệu vi phạm quy tắc bài tập.', 1;\nEND;",
    "tests": [
      {
        "name": "Dữ liệu hợp lệ",
        "setup": "",
        "sql": "INSERT dbo.ChamCong VALUES('NV01','20230901',5,0);",
        "expectError": false,
        "ordered": false
      },
      {
        "name": "Dữ liệu bị từ chối",
        "setup": "",
        "sql": "INSERT dbo.ChamCong VALUES('NV01','20230831',5,0);",
        "expectError": true,
        "ordered": false
      }
    ],
    "object": "trgRule",
    "level": 2,
    "source": "PDF tr. 73–76 · 3.7; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Kiểm tra toàn bộ tập inserted/deleted bằng EXISTS, không gán dữ liệu cho một biến đơn.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "trigger-030",
    "skill": "trigger",
    "schema": "hr",
    "title": "Phép không được chồng khoảng ngày",
    "prompt": "Tạo dbo.trgRule AFTER INSERT, UPDATE trên dbo.NghiPhep. Hai phép cùng MaNV không được giao nhau kể cả hai đầu mút; ngày đến không trước ngày từ. Mọi lệnh có ít nhất một dòng vi phạm phải hủy cả lệnh và phát lỗi.",
    "solution": "CREATE OR ALTER TRIGGER dbo.trgRule ON dbo.NghiPhep AFTER INSERT, UPDATE AS\nBEGIN\n SET NOCOUNT ON;\n IF EXISTS (SELECT 1 FROM inserted AS i WHERE i.DenNgay<i.TuNgay OR EXISTS(SELECT 1 FROM dbo.NghiPhep n WHERE n.MaNV=i.MaNV AND n.MaPhep<>i.MaPhep AND n.TuNgay<=i.DenNgay AND i.TuNgay<=n.DenNgay)) THROW 51001, N'Dữ liệu vi phạm quy tắc bài tập.', 1;\nEND;",
    "tests": [
      {
        "name": "Dữ liệu hợp lệ",
        "setup": "INSERT dbo.NghiPhep VALUES('NP01','NV01','20260601','20260603',1);",
        "sql": "INSERT dbo.NghiPhep VALUES('NP02','NV01','20260604','20260605',1);",
        "expectError": false,
        "ordered": false
      },
      {
        "name": "Dữ liệu bị từ chối",
        "setup": "INSERT dbo.NghiPhep VALUES('NP01','NV01','20260601','20260603',1);",
        "sql": "INSERT dbo.NghiPhep VALUES('NP02','NV01','20260603','20260605',1);",
        "expectError": true,
        "ordered": false
      }
    ],
    "object": "trgRule",
    "level": 2,
    "source": "PDF tr. 73–76 · 3.7; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Kiểm tra toàn bộ tập inserted/deleted bằng EXISTS, không gán dữ liệu cho một biến đơn.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "trigger-031",
    "skill": "trigger",
    "schema": "warehouse",
    "title": "Dấu nhập và xuất phải đúng",
    "prompt": "Tạo dbo.trgRule AFTER INSERT, UPDATE trên dbo.ChuyenDong. IN cần Delta > 0, OUT cần Delta < 0, loại khác không hợp lệ. Mọi lệnh có ít nhất một dòng vi phạm phải hủy cả lệnh và phát lỗi.",
    "solution": "CREATE OR ALTER TRIGGER dbo.trgRule ON dbo.ChuyenDong AFTER INSERT, UPDATE AS\nBEGIN\n SET NOCOUNT ON;\n IF EXISTS (SELECT 1 FROM inserted AS i WHERE NOT ((i.Loai='IN' AND i.Delta>0) OR (i.Loai='OUT' AND i.Delta<0))) THROW 51001, N'Dữ liệu vi phạm quy tắc bài tập.', 1;\nEND;",
    "tests": [
      {
        "name": "Dữ liệu hợp lệ",
        "setup": "",
        "sql": "INSERT dbo.ChuyenDong VALUES(1,'K01','H01',1,'20260301','IN');",
        "expectError": false,
        "ordered": false
      },
      {
        "name": "Dữ liệu bị từ chối",
        "setup": "",
        "sql": "INSERT dbo.ChuyenDong VALUES(1,'K01','H01',-1,'20260301','IN');",
        "expectError": true,
        "ordered": false
      }
    ],
    "object": "trgRule",
    "level": 2,
    "source": "PDF tr. 73–76 · 3.7; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Kiểm tra toàn bộ tập inserted/deleted bằng EXISTS, không gán dữ liệu cho một biến đơn.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "trigger-032",
    "skill": "trigger",
    "schema": "warehouse",
    "title": "So tồn theo đúng cặp kho–hàng",
    "prompt": "Tạo dbo.trgRule AFTER INSERT trên dbo.ChuyenDong. Tổng Delta theo cặp trong một lệnh, cộng tồn hiện tại, không được âm. Mọi lệnh có ít nhất một dòng vi phạm phải hủy cả lệnh và phát lỗi.",
    "solution": "CREATE OR ALTER TRIGGER dbo.trgRule ON dbo.ChuyenDong AFTER INSERT AS\nBEGIN\n SET NOCOUNT ON;\n IF EXISTS (SELECT 1 FROM inserted AS i WHERE EXISTS(SELECT 1 FROM dbo.TonKho t WHERE t.MaKho=i.MaKho AND t.MaHang=i.MaHang AND t.SoLuong+(SELECT SUM(x.Delta) FROM inserted x WHERE x.MaKho=t.MaKho AND x.MaHang=t.MaHang)<0)) THROW 51001, N'Dữ liệu vi phạm quy tắc bài tập.', 1;\nEND;",
    "tests": [
      {
        "name": "Dữ liệu hợp lệ",
        "setup": "",
        "sql": "INSERT dbo.ChuyenDong VALUES(1,'K01','H01',-8,'20260301','OUT');",
        "expectError": false,
        "ordered": false
      },
      {
        "name": "Dữ liệu bị từ chối",
        "setup": "",
        "sql": "INSERT dbo.ChuyenDong VALUES(1,'K01','H01',-9,'20260301','OUT');",
        "expectError": true,
        "ordered": false
      }
    ],
    "object": "trgRule",
    "level": 2,
    "source": "PDF tr. 73–76 · 3.7; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Kiểm tra toàn bộ tập inserted/deleted bằng EXISTS, không gán dữ liệu cho một biến đơn.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "trigger-033",
    "skill": "trigger",
    "schema": "warehouse",
    "title": "Tồn tối thiểu 0 sau điều chỉnh",
    "prompt": "Tạo dbo.trgRule AFTER UPDATE trên dbo.TonKho. Không chấp nhận thay đổi tạo tồn âm, kể cả trong lệnh chạm nhiều cặp. Mọi lệnh có ít nhất một dòng vi phạm phải hủy cả lệnh và phát lỗi.",
    "solution": "CREATE OR ALTER TRIGGER dbo.trgRule ON dbo.TonKho AFTER UPDATE AS\nBEGIN\n SET NOCOUNT ON;\n IF EXISTS (SELECT 1 FROM inserted AS i WHERE i.SoLuong<0) THROW 51001, N'Dữ liệu vi phạm quy tắc bài tập.', 1;\nEND;",
    "tests": [
      {
        "name": "Dữ liệu hợp lệ",
        "setup": "",
        "sql": "UPDATE dbo.TonKho SET SoLuong=0 WHERE MaKho='K01';",
        "expectError": false,
        "ordered": false
      },
      {
        "name": "Dữ liệu bị từ chối",
        "setup": "",
        "sql": "UPDATE dbo.TonKho SET SoLuong=-1 WHERE MaKho='K02' AND MaHang='H02';",
        "expectError": true,
        "ordered": false
      }
    ],
    "object": "trgRule",
    "level": 2,
    "source": "PDF tr. 73–76 · 3.7; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Kiểm tra toàn bộ tập inserted/deleted bằng EXISTS, không gán dữ liệu cho một biến đơn.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "trigger-034",
    "skill": "trigger",
    "schema": "billing",
    "title": "Giảm giá từ 0 đến 100%",
    "prompt": "Tạo dbo.trgRule AFTER INSERT, UPDATE trên dbo.DongHD. SL phải dương và GiamPT nằm trong [0,100]. Mọi lệnh có ít nhất một dòng vi phạm phải hủy cả lệnh và phát lỗi.",
    "solution": "CREATE OR ALTER TRIGGER dbo.trgRule ON dbo.DongHD AFTER INSERT, UPDATE AS\nBEGIN\n SET NOCOUNT ON;\n IF EXISTS (SELECT 1 FROM inserted AS i WHERE i.SL<=0 OR i.GiamPT NOT BETWEEN 0 AND 100) THROW 51001, N'Dữ liệu vi phạm quy tắc bài tập.', 1;\nEND;",
    "tests": [
      {
        "name": "Dữ liệu hợp lệ",
        "setup": "",
        "sql": "INSERT dbo.DongHD VALUES('HD01',1,N'Dịch vụ',1,900,100);",
        "expectError": false,
        "ordered": false
      },
      {
        "name": "Dữ liệu bị từ chối",
        "setup": "",
        "sql": "INSERT dbo.DongHD VALUES('HD01',1,N'Dịch vụ',0,900,0);",
        "expectError": true,
        "ordered": false
      }
    ],
    "object": "trgRule",
    "level": 2,
    "source": "PDF tr. 73–76 · 3.7; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Kiểm tra toàn bộ tập inserted/deleted bằng EXISTS, không gán dữ liệu cho một biến đơn.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "trigger-035",
    "skill": "trigger",
    "schema": "billing",
    "title": "Không chỉnh dòng hóa đơn đã khóa",
    "prompt": "Tạo dbo.trgRule AFTER INSERT, UPDATE trên dbo.DongHD. Chỉ được thêm hoặc sửa dòng nếu hóa đơn đang OPEN. Mọi lệnh có ít nhất một dòng vi phạm phải hủy cả lệnh và phát lỗi.",
    "solution": "CREATE OR ALTER TRIGGER dbo.trgRule ON dbo.DongHD AFTER INSERT, UPDATE AS\nBEGIN\n SET NOCOUNT ON;\n IF EXISTS (SELECT 1 FROM inserted AS i WHERE EXISTS(SELECT 1 FROM dbo.HoaDon h WHERE h.MaHD=i.MaHD AND h.TrangThai<>'OPEN')) THROW 51001, N'Dữ liệu vi phạm quy tắc bài tập.', 1;\nEND;",
    "tests": [
      {
        "name": "Dữ liệu hợp lệ",
        "setup": "UPDATE dbo.HoaDon SET TrangThai='CLOSED' WHERE MaHD='HD02';",
        "sql": "INSERT dbo.DongHD VALUES('HD01',1,N'Dịch vụ',1,1000,0);",
        "expectError": false,
        "ordered": false
      },
      {
        "name": "Dữ liệu bị từ chối",
        "setup": "UPDATE dbo.HoaDon SET TrangThai='CLOSED' WHERE MaHD='HD02';",
        "sql": "INSERT dbo.DongHD VALUES('HD02',1,N'Dịch vụ',1,1000,0);",
        "expectError": true,
        "ordered": false
      }
    ],
    "object": "trgRule",
    "level": 2,
    "source": "PDF tr. 73–76 · 3.7; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Kiểm tra toàn bộ tập inserted/deleted bằng EXISTS, không gán dữ liệu cho một biến đơn.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "trigger-036",
    "skill": "trigger",
    "schema": "billing",
    "title": "Ngày thu tiền phải hợp lệ",
    "prompt": "Tạo dbo.trgRule AFTER INSERT, UPDATE trên dbo.ThanhToan. Thanh toán dương và ngày thanh toán không trước ngày lập hóa đơn. Mọi lệnh có ít nhất một dòng vi phạm phải hủy cả lệnh và phát lỗi.",
    "solution": "CREATE OR ALTER TRIGGER dbo.trgRule ON dbo.ThanhToan AFTER INSERT, UPDATE AS\nBEGIN\n SET NOCOUNT ON;\n IF EXISTS (SELECT 1 FROM inserted AS i WHERE i.SoTien<=0 OR EXISTS(SELECT 1 FROM dbo.HoaDon h WHERE h.MaHD=i.MaHD AND i.NgayTT<h.NgayLap)) THROW 51001, N'Dữ liệu vi phạm quy tắc bài tập.', 1;\nEND;",
    "tests": [
      {
        "name": "Dữ liệu hợp lệ",
        "setup": "",
        "sql": "INSERT dbo.ThanhToan VALUES('T01','HD01',1,'20260201','CASH');",
        "expectError": false,
        "ordered": false
      },
      {
        "name": "Dữ liệu bị từ chối",
        "setup": "",
        "sql": "INSERT dbo.ThanhToan VALUES('T01','HD01',1,'20260131','CASH');",
        "expectError": true,
        "ordered": false
      }
    ],
    "object": "trgRule",
    "level": 2,
    "source": "PDF tr. 73–76 · 3.7; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Kiểm tra toàn bộ tập inserted/deleted bằng EXISTS, không gán dữ liệu cho một biến đơn.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "trigger-037",
    "skill": "trigger",
    "schema": "billing",
    "title": "Không thu cao hơn tổng phải trả",
    "prompt": "Tạo dbo.trgRule AFTER INSERT, UPDATE trên dbo.ThanhToan. Sau thao tác, tổng thanh toán theo mã hóa đơn không vượt Tong. Mọi lệnh có ít nhất một dòng vi phạm phải hủy cả lệnh và phát lỗi.",
    "solution": "CREATE OR ALTER TRIGGER dbo.trgRule ON dbo.ThanhToan AFTER INSERT, UPDATE AS\nBEGIN\n SET NOCOUNT ON;\n IF EXISTS (SELECT 1 FROM inserted AS i WHERE EXISTS(SELECT 1 FROM dbo.HoaDon h WHERE h.MaHD=i.MaHD AND (SELECT SUM(t.SoTien) FROM dbo.ThanhToan t WHERE t.MaHD=h.MaHD)>h.Tong)) THROW 51001, N'Dữ liệu vi phạm quy tắc bài tập.', 1;\nEND;",
    "tests": [
      {
        "name": "Dữ liệu hợp lệ",
        "setup": "UPDATE dbo.HoaDon SET Tong=1000;",
        "sql": "INSERT dbo.ThanhToan VALUES('T01','HD01',1000,'20260301','CASH');",
        "expectError": false,
        "ordered": false
      },
      {
        "name": "Dữ liệu bị từ chối",
        "setup": "UPDATE dbo.HoaDon SET Tong=1000;",
        "sql": "INSERT dbo.ThanhToan VALUES('T01','HD01',1001,'20260301','CASH');",
        "expectError": true,
        "ordered": false
      }
    ],
    "object": "trgRule",
    "level": 2,
    "source": "PDF tr. 73–76 · 3.7; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Kiểm tra toàn bộ tập inserted/deleted bằng EXISTS, không gán dữ liệu cho một biến đơn.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "trigger-038",
    "skill": "trigger",
    "schema": "billing",
    "title": "Khóa hóa đơn chỉ khi đủ tiền",
    "prompt": "Tạo dbo.trgRule AFTER UPDATE trên dbo.HoaDon. Chuyển sang CLOSED cần tổng thanh toán đúng bằng Tong; không có phiếu thanh toán thì tổng là 0. Mọi lệnh có ít nhất một dòng vi phạm phải hủy cả lệnh và phát lỗi.",
    "solution": "CREATE OR ALTER TRIGGER dbo.trgRule ON dbo.HoaDon AFTER UPDATE AS\nBEGIN\n SET NOCOUNT ON;\n IF EXISTS (SELECT 1 FROM inserted AS i WHERE i.TrangThai='CLOSED' AND COALESCE((SELECT SUM(t.SoTien) FROM dbo.ThanhToan t WHERE t.MaHD=i.MaHD),0)<>i.Tong) THROW 51001, N'Dữ liệu vi phạm quy tắc bài tập.', 1;\nEND;",
    "tests": [
      {
        "name": "Dữ liệu hợp lệ",
        "setup": "UPDATE dbo.HoaDon SET Tong=500 WHERE MaHD='HD01';",
        "sql": "UPDATE dbo.HoaDon SET TrangThai='CLOSED' WHERE MaHD='HD02';",
        "expectError": false,
        "ordered": false
      },
      {
        "name": "Dữ liệu bị từ chối",
        "setup": "UPDATE dbo.HoaDon SET Tong=500 WHERE MaHD='HD01';",
        "sql": "UPDATE dbo.HoaDon SET TrangThai='CLOSED' WHERE MaHD='HD01';",
        "expectError": true,
        "ordered": false
      }
    ],
    "object": "trgRule",
    "level": 2,
    "source": "PDF tr. 73–76 · 3.7; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Kiểm tra toàn bộ tập inserted/deleted bằng EXISTS, không gán dữ liệu cho một biến đơn.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "trigger-039",
    "skill": "trigger",
    "schema": "sales",
    "title": "Cấm xóa sản phẩm còn tồn",
    "prompt": "Tạo dbo.trgRule AFTER DELETE trên dbo.tblProduct. Chỉ được xóa sản phẩm QtyOnHand=0. Mọi lệnh có ít nhất một dòng vi phạm phải hủy cả lệnh và phát lỗi.",
    "solution": "CREATE OR ALTER TRIGGER dbo.trgRule ON dbo.tblProduct AFTER DELETE AS\nBEGIN\n SET NOCOUNT ON;\n IF EXISTS (SELECT 1 FROM deleted d WHERE d.QtyOnHand<>0) THROW 51001, N'Dữ liệu vi phạm quy tắc bài tập.', 1;\nEND;",
    "tests": [
      {
        "name": "Dữ liệu hợp lệ",
        "setup": "",
        "sql": "DELETE dbo.tblProduct WHERE ProductID='P000003';",
        "expectError": false,
        "ordered": false
      },
      {
        "name": "Dữ liệu bị từ chối",
        "setup": "",
        "sql": "DELETE dbo.tblProduct WHERE ProductID='P000002';",
        "expectError": true,
        "ordered": false
      }
    ],
    "object": "trgRule",
    "level": 2,
    "source": "PDF tr. 73–76 · 3.7; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Kiểm tra toàn bộ tập inserted/deleted bằng EXISTS, không gán dữ liệu cho một biến đơn.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "trigger-040",
    "skill": "trigger",
    "schema": "sales",
    "title": "Bảo vệ hóa đơn đã thanh toán",
    "prompt": "Tạo dbo.trgRule AFTER DELETE trên dbo.tblOrderInvoice. Chặn xóa hóa đơn có DatePaid khác NULL. Mọi lệnh có ít nhất một dòng vi phạm phải hủy cả lệnh và phát lỗi.",
    "solution": "CREATE OR ALTER TRIGGER dbo.trgRule ON dbo.tblOrderInvoice AFTER DELETE AS\nBEGIN\n SET NOCOUNT ON;\n IF EXISTS (SELECT 1 FROM deleted d WHERE d.DatePaid IS NOT NULL) THROW 51001, N'Dữ liệu vi phạm quy tắc bài tập.', 1;\nEND;",
    "tests": [
      {
        "name": "Dữ liệu hợp lệ",
        "setup": "UPDATE dbo.tblOrderInvoice SET DatePaid=OrderDate WHERE OrderID='O000001';",
        "sql": "DELETE dbo.tblOrderInvoice WHERE OrderID='O000002';",
        "expectError": false,
        "ordered": false
      },
      {
        "name": "Dữ liệu bị từ chối",
        "setup": "UPDATE dbo.tblOrderInvoice SET DatePaid=OrderDate WHERE OrderID='O000001';",
        "sql": "DELETE dbo.tblOrderInvoice WHERE OrderID='O000001';",
        "expectError": true,
        "ordered": false
      }
    ],
    "object": "trgRule",
    "level": 2,
    "source": "PDF tr. 73–76 · 3.7; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Kiểm tra toàn bộ tập inserted/deleted bằng EXISTS, không gán dữ liệu cho một biến đơn.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "trigger-041",
    "skill": "trigger",
    "schema": "school",
    "title": "Không xóa điểm đã công bố",
    "prompt": "Tạo dbo.trgRule AFTER DELETE trên dbo.DangKy. Cấm xóa đăng ký đã có điểm; xóa hàng NULL thì được. Mọi lệnh có ít nhất một dòng vi phạm phải hủy cả lệnh và phát lỗi.",
    "solution": "CREATE OR ALTER TRIGGER dbo.trgRule ON dbo.DangKy AFTER DELETE AS\nBEGIN\n SET NOCOUNT ON;\n IF EXISTS (SELECT 1 FROM deleted d WHERE d.Diem IS NOT NULL) THROW 51001, N'Dữ liệu vi phạm quy tắc bài tập.', 1;\nEND;",
    "tests": [
      {
        "name": "Dữ liệu hợp lệ",
        "setup": "",
        "sql": "DELETE dbo.DangKy WHERE MaSV='SV01' AND MaMon='SQL2';",
        "expectError": false,
        "ordered": false
      },
      {
        "name": "Dữ liệu bị từ chối",
        "setup": "",
        "sql": "DELETE dbo.DangKy WHERE MaSV='SV01' AND MaMon='SQL1';",
        "expectError": true,
        "ordered": false
      }
    ],
    "object": "trgRule",
    "level": 2,
    "source": "PDF tr. 73–76 · 3.7; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Kiểm tra toàn bộ tập inserted/deleted bằng EXISTS, không gán dữ liệu cho một biến đơn.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "trigger-042",
    "skill": "trigger",
    "schema": "hr",
    "title": "Chỉ xóa nhân viên ngừng làm",
    "prompt": "Tạo dbo.trgRule AFTER DELETE trên dbo.NhanVien. Không xóa dòng có TrangThai=ACTIVE. FK vẫn giữ nguyên trách nhiệm của nó. Mọi lệnh có ít nhất một dòng vi phạm phải hủy cả lệnh và phát lỗi.",
    "solution": "CREATE OR ALTER TRIGGER dbo.trgRule ON dbo.NhanVien AFTER DELETE AS\nBEGIN\n SET NOCOUNT ON;\n IF EXISTS (SELECT 1 FROM deleted d WHERE d.TrangThai='ACTIVE') THROW 51001, N'Dữ liệu vi phạm quy tắc bài tập.', 1;\nEND;",
    "tests": [
      {
        "name": "Dữ liệu hợp lệ",
        "setup": "INSERT dbo.NhanVien(MaNV,TenNV,MaPhong,NgayVao,Luong,TrangThai) VALUES('NV04',N'Mai','OPS','20260101',1,'LEFT');",
        "sql": "DELETE dbo.NhanVien WHERE MaNV='NV04';",
        "expectError": false,
        "ordered": false
      },
      {
        "name": "Dữ liệu bị từ chối",
        "setup": "INSERT dbo.NhanVien(MaNV,TenNV,MaPhong,NgayVao,Luong,TrangThai) VALUES('NV04',N'Mai','OPS','20260101',1,'LEFT');",
        "sql": "DELETE dbo.NhanVien WHERE MaNV='NV03';",
        "expectError": true,
        "ordered": false
      }
    ],
    "object": "trgRule",
    "level": 2,
    "source": "PDF tr. 73–76 · 3.7; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Kiểm tra toàn bộ tập inserted/deleted bằng EXISTS, không gán dữ liệu cho một biến đơn.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "trigger-043",
    "skill": "trigger",
    "schema": "library",
    "title": "Không xóa phiếu đang mở",
    "prompt": "Tạo dbo.trgRule AFTER DELETE trên dbo.PhieuMuon. Không xóa phiếu chưa trả. Mọi lệnh có ít nhất một dòng vi phạm phải hủy cả lệnh và phát lỗi.",
    "solution": "CREATE OR ALTER TRIGGER dbo.trgRule ON dbo.PhieuMuon AFTER DELETE AS\nBEGIN\n SET NOCOUNT ON;\n IF EXISTS (SELECT 1 FROM deleted d WHERE d.NgayTra IS NULL) THROW 51001, N'Dữ liệu vi phạm quy tắc bài tập.', 1;\nEND;",
    "tests": [
      {
        "name": "Dữ liệu hợp lệ",
        "setup": "INSERT dbo.PhieuMuon VALUES('L04','DG02','CP01','20260201','20260210','20260203');",
        "sql": "DELETE dbo.PhieuMuon WHERE MaPM='L04';",
        "expectError": false,
        "ordered": false
      },
      {
        "name": "Dữ liệu bị từ chối",
        "setup": "INSERT dbo.PhieuMuon VALUES('L04','DG02','CP01','20260201','20260210','20260203');",
        "sql": "DELETE dbo.PhieuMuon WHERE MaPM='L01';",
        "expectError": true,
        "ordered": false
      }
    ],
    "object": "trgRule",
    "level": 2,
    "source": "PDF tr. 73–76 · 3.7; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Kiểm tra toàn bộ tập inserted/deleted bằng EXISTS, không gán dữ liệu cho một biến đơn.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "trigger-044",
    "skill": "trigger",
    "schema": "billing",
    "title": "Giữ nguyên chứng từ hóa đơn đã khóa",
    "prompt": "Tạo dbo.trgRule AFTER DELETE trên dbo.ThanhToan. Chặn xóa thanh toán thuộc hóa đơn CLOSED. Mọi lệnh có ít nhất một dòng vi phạm phải hủy cả lệnh và phát lỗi.",
    "solution": "CREATE OR ALTER TRIGGER dbo.trgRule ON dbo.ThanhToan AFTER DELETE AS\nBEGIN\n SET NOCOUNT ON;\n IF EXISTS (SELECT 1 FROM deleted d WHERE EXISTS(SELECT 1 FROM dbo.HoaDon h WHERE h.MaHD=d.MaHD AND h.TrangThai='CLOSED')) THROW 51001, N'Dữ liệu vi phạm quy tắc bài tập.', 1;\nEND;",
    "tests": [
      {
        "name": "Dữ liệu hợp lệ",
        "setup": "UPDATE dbo.HoaDon SET TrangThai='CLOSED' WHERE MaHD='HD01'; INSERT dbo.ThanhToan VALUES('T01','HD01',100,'20260301','BANK');INSERT dbo.ThanhToan VALUES('T02','HD02',100,'20260301','CASH');",
        "sql": "DELETE dbo.ThanhToan WHERE MaTT='T02';",
        "expectError": false,
        "ordered": false
      },
      {
        "name": "Dữ liệu bị từ chối",
        "setup": "UPDATE dbo.HoaDon SET TrangThai='CLOSED' WHERE MaHD='HD01'; INSERT dbo.ThanhToan VALUES('T01','HD01',100,'20260301','BANK');INSERT dbo.ThanhToan VALUES('T02','HD02',100,'20260301','CASH');",
        "sql": "DELETE dbo.ThanhToan WHERE MaTT='T01';",
        "expectError": true,
        "ordered": false
      }
    ],
    "object": "trgRule",
    "level": 2,
    "source": "PDF tr. 73–76 · 3.7; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Kiểm tra toàn bộ tập inserted/deleted bằng EXISTS, không gán dữ liệu cho một biến đơn.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "trigger-045",
    "skill": "trigger",
    "schema": "sales",
    "title": "Cộng tiền nhập theo phiếu",
    "prompt": "Tạo dbo.trgLab trên dbo.tblReceiptNoteDetail AFTER INSERT, UPDATE, DELETE. Tính lại tblReceiptNote.RepTotalMoney cho cả khóa cũ và mới. Công thức theo dòng còn tồn tại: SUM(c.QtyReceipted*c.RepPrice). Không có dòng thì đặt 0.",
    "solution": "CREATE OR ALTER TRIGGER dbo.trgLab ON dbo.tblReceiptNoteDetail AFTER INSERT, UPDATE, DELETE AS\nBEGIN\n SET NOCOUNT ON;\n UPDATE m SET RepTotalMoney=COALESCE((SELECT SUM(c.QtyReceipted*c.RepPrice) FROM dbo.tblReceiptNoteDetail c WHERE c.RepID=m.RepID),0)\nFROM dbo.tblReceiptNote m\nWHERE m.RepID IN (SELECT RepID FROM inserted UNION SELECT RepID FROM deleted);\nEND;",
    "tests": [
      {
        "name": "Hai sản phẩm",
        "setup": "",
        "sql": "INSERT dbo.tblReceiptNoteDetail VALUES('R000001','P000001',2,100);INSERT dbo.tblReceiptNoteDetail VALUES('R000001','P000002',3,300);",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "trgLab",
    "level": 3,
    "source": "PDF tr. 73–76 · 3.7; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Lập tập khóa bị tác động từ inserted/deleted. Chỉ sửa các khóa đó, tổng hợp theo khóa đầy đủ.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "trigger-046",
    "skill": "trigger",
    "schema": "sales",
    "title": "Cộng tiền theo hóa đơn",
    "prompt": "Tạo dbo.trgLab trên dbo.tblOrderInvoiceDetail AFTER INSERT, UPDATE, DELETE. Tính lại tblOrderInvoice.OrderTotalMoney cho cả khóa cũ và mới. Công thức theo dòng còn tồn tại: SUM(c.Amount). Không có dòng thì đặt 0.",
    "solution": "CREATE OR ALTER TRIGGER dbo.trgLab ON dbo.tblOrderInvoiceDetail AFTER INSERT, UPDATE, DELETE AS\nBEGIN\n SET NOCOUNT ON;\n UPDATE m SET OrderTotalMoney=COALESCE((SELECT SUM(c.Amount) FROM dbo.tblOrderInvoiceDetail c WHERE c.OrderID=m.OrderID),0)\nFROM dbo.tblOrderInvoice m\nWHERE m.OrderID IN (SELECT OrderID FROM inserted UNION SELECT OrderID FROM deleted);\nEND;",
    "tests": [
      {
        "name": "Thêm dòng",
        "setup": "",
        "sql": "INSERT dbo.tblOrderInvoiceDetail VALUES('O000001','P000001',2,5000);INSERT dbo.tblOrderInvoiceDetail VALUES('O000001','P000002',1,6500);",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "trgLab",
    "level": 3,
    "source": "PDF tr. 73–76 · 3.7; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Lập tập khóa bị tác động từ inserted/deleted. Chỉ sửa các khóa đó, tổng hợp theo khóa đầy đủ.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "trigger-047",
    "skill": "trigger",
    "schema": "school",
    "title": "Đồng bộ sĩ số khi chuyển lớp",
    "prompt": "Tạo dbo.trgLab trên dbo.SinhVien AFTER INSERT, UPDATE, DELETE. Tính lại Lop.SiSo cho cả khóa cũ và mới. Công thức theo dòng còn tồn tại: COUNT(*). Không có dòng thì đặt 0.",
    "solution": "CREATE OR ALTER TRIGGER dbo.trgLab ON dbo.SinhVien AFTER INSERT, UPDATE, DELETE AS\nBEGIN\n SET NOCOUNT ON;\n UPDATE m SET SiSo=COALESCE((SELECT COUNT(*) FROM dbo.SinhVien c WHERE c.MaLop=m.MaLop),0)\nFROM dbo.Lop m\nWHERE m.MaLop IN (SELECT MaLop FROM inserted UNION SELECT MaLop FROM deleted);\nEND;",
    "tests": [
      {
        "name": "Chuyển lớp",
        "setup": "",
        "sql": "UPDATE dbo.SinhVien SET MaLop='IT02' WHERE MaSV='SV02';",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "trgLab",
    "level": 3,
    "source": "PDF tr. 73–76 · 3.7; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Lập tập khóa bị tác động từ inserted/deleted. Chỉ sửa các khóa đó, tổng hợp theo khóa đầy đủ.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "trigger-048",
    "skill": "trigger",
    "schema": "school",
    "title": "Tín chỉ qua môn theo điểm",
    "prompt": "Tạo dbo.trgLab AFTER INSERT, UPDATE, DELETE trên dbo.DangKy. Tính tổng Mon.TinChi của các dòng có Diem>=5 cho mỗi sinh viên bị tác động. Học một môn qua nhiều kỳ chỉ tính một lần.",
    "solution": "CREATE OR ALTER TRIGGER dbo.trgLab ON dbo.DangKy AFTER INSERT, UPDATE, DELETE AS\nBEGIN\n SET NOCOUNT ON;\n UPDATE s SET TinChi=COALESCE((SELECT SUM(m.TinChi) FROM dbo.Mon m WHERE EXISTS(SELECT 1 FROM dbo.DangKy d WHERE d.MaSV=s.MaSV AND d.MaMon=m.MaMon AND d.Diem>=5)),0)\n FROM dbo.SinhVien s WHERE s.MaSV IN(SELECT MaSV FROM inserted UNION SELECT MaSV FROM deleted);\nEND;",
    "tests": [
      {
        "name": "Chấm điểm CSDL II",
        "setup": "",
        "sql": "UPDATE dbo.DangKy SET Diem=9 WHERE MaSV='SV01' AND MaMon='SQL2';",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "trgLab",
    "level": 3,
    "source": "PDF tr. 73–76 · 3.7; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Lập tập khóa bị tác động từ inserted/deleted. Chỉ sửa các khóa đó, tổng hợp theo khóa đầy đủ.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "trigger-049",
    "skill": "trigger",
    "schema": "library",
    "title": "Đếm bản khả dụng của đầu sách",
    "prompt": "Tạo dbo.trgLab trên dbo.BanSao AFTER INSERT, UPDATE, DELETE. Tính lại Sach.SoBanRanh cho cả khóa cũ và mới. Công thức theo dòng còn tồn tại: SUM(CASE WHEN c.TrangThai='FREE' THEN 1 ELSE 0 END). Không có dòng thì đặt 0.",
    "solution": "CREATE OR ALTER TRIGGER dbo.trgLab ON dbo.BanSao AFTER INSERT, UPDATE, DELETE AS\nBEGIN\n SET NOCOUNT ON;\n UPDATE m SET SoBanRanh=COALESCE((SELECT SUM(CASE WHEN c.TrangThai='FREE' THEN 1 ELSE 0 END) FROM dbo.BanSao c WHERE c.MaSach=m.MaSach),0)\nFROM dbo.Sach m\nWHERE m.MaSach IN (SELECT MaSach FROM inserted UNION SELECT MaSach FROM deleted);\nEND;",
    "tests": [
      {
        "name": "Mượn hai bản",
        "setup": "",
        "sql": "UPDATE dbo.BanSao SET TrangThai='LOAN' WHERE MaBan IN ('CP01','CP03');",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "trgLab",
    "level": 3,
    "source": "PDF tr. 73–76 · 3.7; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Lập tập khóa bị tác động từ inserted/deleted. Chỉ sửa các khóa đó, tổng hợp theo khóa đầy đủ.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "trigger-050",
    "skill": "trigger",
    "schema": "hr",
    "title": "Quỹ lương phòng theo trạng thái",
    "prompt": "Tạo dbo.trgLab trên dbo.NhanVien AFTER INSERT, UPDATE, DELETE. Tính lại Phong.TongLuong cho cả khóa cũ và mới. Công thức theo dòng còn tồn tại: SUM(CASE WHEN c.TrangThai='ACTIVE' THEN c.Luong ELSE 0 END). Không có dòng thì đặt 0.",
    "solution": "CREATE OR ALTER TRIGGER dbo.trgLab ON dbo.NhanVien AFTER INSERT, UPDATE, DELETE AS\nBEGIN\n SET NOCOUNT ON;\n UPDATE m SET TongLuong=COALESCE((SELECT SUM(CASE WHEN c.TrangThai='ACTIVE' THEN c.Luong ELSE 0 END) FROM dbo.NhanVien c WHERE c.MaPhong=m.MaPhong),0)\nFROM dbo.Phong m\nWHERE m.MaPhong IN (SELECT MaPhong FROM inserted UNION SELECT MaPhong FROM deleted);\nEND;",
    "tests": [
      {
        "name": "Điều động",
        "setup": "",
        "sql": "UPDATE dbo.NhanVien SET MaPhong='OPS' WHERE MaNV='NV02';",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "trgLab",
    "level": 3,
    "source": "PDF tr. 73–76 · 3.7; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Lập tập khóa bị tác động từ inserted/deleted. Chỉ sửa các khóa đó, tổng hợp theo khóa đầy đủ.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "trigger-051",
    "skill": "trigger",
    "schema": "billing",
    "title": "Tính tổng sau chiết khấu theo dòng",
    "prompt": "Tạo dbo.trgLab trên dbo.DongHD AFTER INSERT, UPDATE, DELETE. Tính lại HoaDon.Tong cho cả khóa cũ và mới. Công thức theo dòng còn tồn tại: SUM(c.SL*c.DonGia*(1-c.GiamPT/100.0)). Không có dòng thì đặt 0.",
    "solution": "CREATE OR ALTER TRIGGER dbo.trgLab ON dbo.DongHD AFTER INSERT, UPDATE, DELETE AS\nBEGIN\n SET NOCOUNT ON;\n UPDATE m SET Tong=COALESCE((SELECT SUM(c.SL*c.DonGia*(1-c.GiamPT/100.0)) FROM dbo.DongHD c WHERE c.MaHD=m.MaHD),0)\nFROM dbo.HoaDon m\nWHERE m.MaHD IN (SELECT MaHD FROM inserted UNION SELECT MaHD FROM deleted);\nEND;",
    "tests": [
      {
        "name": "Hai mức giảm",
        "setup": "",
        "sql": "INSERT dbo.DongHD VALUES('HD01',1,N'A',2,1000,25),('HD01',2,N'B',1,300,0);",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "trgLab",
    "level": 3,
    "source": "PDF tr. 73–76 · 3.7; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Lập tập khóa bị tác động từ inserted/deleted. Chỉ sửa các khóa đó, tổng hợp theo khóa đầy đủ.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "trigger-052",
    "skill": "trigger",
    "schema": "sales",
    "title": "Nhập hàng tăng tồn theo nhóm",
    "prompt": "Tạo dbo.trgLab trên dbo.tblReceiptNoteDetail AFTER INSERT. Cộng tồn theo tổng chênh lệch QtyReceipted từng ProductID (nhập tăng); xử lý mọi dòng và đúng chiều khi đổi khóa. Không đụng tới các sản phẩm ngoài thay đổi.",
    "solution": "CREATE OR ALTER TRIGGER dbo.trgLab ON dbo.tblReceiptNoteDetail AFTER INSERT AS\nBEGIN\n SET NOCOUNT ON;\n \n;WITH changes AS (SELECT ProductID,QtyReceipted AS Delta FROM inserted), sums AS (SELECT ProductID, SUM(Delta) Delta FROM changes GROUP BY ProductID)\nUPDATE p SET QtyOnHand=p.QtyOnHand+s.Delta FROM dbo.tblProduct p JOIN sums s ON s.ProductID=p.ProductID;\nEND;",
    "tests": [
      {
        "name": "Tình huống chính",
        "setup": "",
        "sql": "INSERT dbo.tblReceiptNoteDetail VALUES('R000001','P000002',5,200);",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "trgLab",
    "level": 3,
    "source": "PDF tr. 73–76 · 3.7; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Lập tập khóa bị tác động từ inserted/deleted. Chỉ sửa các khóa đó, tổng hợp theo khóa đầy đủ.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "trigger-053",
    "skill": "trigger",
    "schema": "sales",
    "title": "Sửa chi tiết nhập, kể cả đổi sản phẩm",
    "prompt": "Tạo dbo.trgLab trên dbo.tblReceiptNoteDetail AFTER UPDATE. Cộng tồn theo tổng chênh lệch QtyReceipted từng ProductID (nhập tăng); xử lý mọi dòng và đúng chiều khi đổi khóa. Không đụng tới các sản phẩm ngoài thay đổi.",
    "solution": "CREATE OR ALTER TRIGGER dbo.trgLab ON dbo.tblReceiptNoteDetail AFTER UPDATE AS\nBEGIN\n SET NOCOUNT ON;\n \n;WITH changes AS (SELECT ProductID,QtyReceipted AS Delta FROM inserted UNION ALL SELECT ProductID,-QtyReceipted AS Delta FROM deleted), sums AS (SELECT ProductID, SUM(Delta) Delta FROM changes GROUP BY ProductID)\nUPDATE p SET QtyOnHand=p.QtyOnHand+s.Delta FROM dbo.tblProduct p JOIN sums s ON s.ProductID=p.ProductID;\nEND;",
    "tests": [
      {
        "name": "Tình huống chính",
        "setup": "INSERT dbo.tblReceiptNoteDetail VALUES('R000001','P000001',7,100);",
        "sql": "UPDATE dbo.tblReceiptNoteDetail SET ProductID='P000002',QtyReceipted=2 WHERE ProductID='P000001';",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "trgLab",
    "level": 3,
    "source": "PDF tr. 73–76 · 3.7; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Lập tập khóa bị tác động từ inserted/deleted. Chỉ sửa các khóa đó, tổng hợp theo khóa đầy đủ.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "trigger-054",
    "skill": "trigger",
    "schema": "sales",
    "title": "Xóa chi tiết nhập trừ lại tồn",
    "prompt": "Tạo dbo.trgLab trên dbo.tblReceiptNoteDetail AFTER DELETE. Cộng tồn theo tổng chênh lệch QtyReceipted từng ProductID (nhập tăng); xử lý mọi dòng và đúng chiều khi đổi khóa. Không đụng tới các sản phẩm ngoài thay đổi.",
    "solution": "CREATE OR ALTER TRIGGER dbo.trgLab ON dbo.tblReceiptNoteDetail AFTER DELETE AS\nBEGIN\n SET NOCOUNT ON;\n \n;WITH changes AS (SELECT ProductID,-QtyReceipted AS Delta FROM deleted), sums AS (SELECT ProductID, SUM(Delta) Delta FROM changes GROUP BY ProductID)\nUPDATE p SET QtyOnHand=p.QtyOnHand+s.Delta FROM dbo.tblProduct p JOIN sums s ON s.ProductID=p.ProductID;\nEND;",
    "tests": [
      {
        "name": "Tình huống chính",
        "setup": "INSERT dbo.tblReceiptNoteDetail VALUES('R000001','P000001',7,100);",
        "sql": "DELETE dbo.tblReceiptNoteDetail WHERE ProductID='P000001';",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "trgLab",
    "level": 3,
    "source": "PDF tr. 73–76 · 3.7; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Lập tập khóa bị tác động từ inserted/deleted. Chỉ sửa các khóa đó, tổng hợp theo khóa đầy đủ.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "trigger-055",
    "skill": "trigger",
    "schema": "sales",
    "title": "Tồn nhập đúng cho cả ba sự kiện",
    "prompt": "Tạo dbo.trgLab trên dbo.tblReceiptNoteDetail AFTER INSERT, UPDATE, DELETE. Cộng tồn theo tổng chênh lệch QtyReceipted từng ProductID (nhập tăng); xử lý mọi dòng và đúng chiều khi đổi khóa. Không đụng tới các sản phẩm ngoài thay đổi.",
    "solution": "CREATE OR ALTER TRIGGER dbo.trgLab ON dbo.tblReceiptNoteDetail AFTER INSERT, UPDATE, DELETE AS\nBEGIN\n SET NOCOUNT ON;\n \n;WITH changes AS (SELECT ProductID,QtyReceipted AS Delta FROM inserted UNION ALL SELECT ProductID,-QtyReceipted AS Delta FROM deleted), sums AS (SELECT ProductID, SUM(Delta) Delta FROM changes GROUP BY ProductID)\nUPDATE p SET QtyOnHand=p.QtyOnHand+s.Delta FROM dbo.tblProduct p JOIN sums s ON s.ProductID=p.ProductID;\nEND;",
    "tests": [
      {
        "name": "Tình huống chính",
        "setup": "INSERT dbo.tblReceiptNoteDetail VALUES('R000001','P000001',7,100);",
        "sql": "UPDATE dbo.tblReceiptNoteDetail SET ProductID='P000002',QtyReceipted=2 WHERE ProductID='P000001';",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "trgLab",
    "level": 3,
    "source": "PDF tr. 73–76 · 3.7; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Lập tập khóa bị tác động từ inserted/deleted. Chỉ sửa các khóa đó, tổng hợp theo khóa đầy đủ.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "trigger-056",
    "skill": "trigger",
    "schema": "sales",
    "title": "Đặt hàng trừ tồn từng sản phẩm",
    "prompt": "Tạo dbo.trgLab trên dbo.tblOrderInvoiceDetail AFTER INSERT. Cộng tồn theo tổng chênh lệch QtyOrdered từng ProductID (đặt hàng giảm); xử lý mọi dòng và đúng chiều khi đổi khóa. Không đụng tới các sản phẩm ngoài thay đổi.",
    "solution": "CREATE OR ALTER TRIGGER dbo.trgLab ON dbo.tblOrderInvoiceDetail AFTER INSERT AS\nBEGIN\n SET NOCOUNT ON;\n \n;WITH changes AS (SELECT ProductID,-QtyOrdered AS Delta FROM inserted), sums AS (SELECT ProductID, SUM(Delta) Delta FROM changes GROUP BY ProductID)\nUPDATE p SET QtyOnHand=p.QtyOnHand+s.Delta FROM dbo.tblProduct p JOIN sums s ON s.ProductID=p.ProductID;\nEND;",
    "tests": [
      {
        "name": "Tình huống chính",
        "setup": "",
        "sql": "INSERT dbo.tblOrderInvoiceDetail VALUES('O000001','P000002',5,200);",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "trgLab",
    "level": 3,
    "source": "PDF tr. 73–76 · 3.7; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Lập tập khóa bị tác động từ inserted/deleted. Chỉ sửa các khóa đó, tổng hợp theo khóa đầy đủ.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "trigger-057",
    "skill": "trigger",
    "schema": "sales",
    "title": "Sửa đơn: hoàn lượng cũ rồi trừ lượng mới",
    "prompt": "Tạo dbo.trgLab trên dbo.tblOrderInvoiceDetail AFTER UPDATE. Cộng tồn theo tổng chênh lệch QtyOrdered từng ProductID (đặt hàng giảm); xử lý mọi dòng và đúng chiều khi đổi khóa. Không đụng tới các sản phẩm ngoài thay đổi.",
    "solution": "CREATE OR ALTER TRIGGER dbo.trgLab ON dbo.tblOrderInvoiceDetail AFTER UPDATE AS\nBEGIN\n SET NOCOUNT ON;\n \n;WITH changes AS (SELECT ProductID,-QtyOrdered AS Delta FROM inserted UNION ALL SELECT ProductID,QtyOrdered AS Delta FROM deleted), sums AS (SELECT ProductID, SUM(Delta) Delta FROM changes GROUP BY ProductID)\nUPDATE p SET QtyOnHand=p.QtyOnHand+s.Delta FROM dbo.tblProduct p JOIN sums s ON s.ProductID=p.ProductID;\nEND;",
    "tests": [
      {
        "name": "Tình huống chính",
        "setup": "INSERT dbo.tblOrderInvoiceDetail VALUES('O000001','P000001',7,100);",
        "sql": "UPDATE dbo.tblOrderInvoiceDetail SET ProductID='P000002',QtyOrdered=2 WHERE ProductID='P000001';",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "trgLab",
    "level": 3,
    "source": "PDF tr. 73–76 · 3.7; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Lập tập khóa bị tác động từ inserted/deleted. Chỉ sửa các khóa đó, tổng hợp theo khóa đầy đủ.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "trigger-058",
    "skill": "trigger",
    "schema": "sales",
    "title": "Hủy dòng đặt hoàn lại tồn",
    "prompt": "Tạo dbo.trgLab trên dbo.tblOrderInvoiceDetail AFTER DELETE. Cộng tồn theo tổng chênh lệch QtyOrdered từng ProductID (đặt hàng giảm); xử lý mọi dòng và đúng chiều khi đổi khóa. Không đụng tới các sản phẩm ngoài thay đổi.",
    "solution": "CREATE OR ALTER TRIGGER dbo.trgLab ON dbo.tblOrderInvoiceDetail AFTER DELETE AS\nBEGIN\n SET NOCOUNT ON;\n \n;WITH changes AS (SELECT ProductID,QtyOrdered AS Delta FROM deleted), sums AS (SELECT ProductID, SUM(Delta) Delta FROM changes GROUP BY ProductID)\nUPDATE p SET QtyOnHand=p.QtyOnHand+s.Delta FROM dbo.tblProduct p JOIN sums s ON s.ProductID=p.ProductID;\nEND;",
    "tests": [
      {
        "name": "Tình huống chính",
        "setup": "INSERT dbo.tblOrderInvoiceDetail VALUES('O000001','P000001',7,100);",
        "sql": "DELETE dbo.tblOrderInvoiceDetail WHERE ProductID='P000001';",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "trgLab",
    "level": 3,
    "source": "PDF tr. 73–76 · 3.7; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Lập tập khóa bị tác động từ inserted/deleted. Chỉ sửa các khóa đó, tổng hợp theo khóa đầy đủ.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "trigger-059",
    "skill": "trigger",
    "schema": "sales",
    "title": "Đồng bộ tồn theo vòng đời đơn",
    "prompt": "Tạo dbo.trgLab trên dbo.tblOrderInvoiceDetail AFTER INSERT, UPDATE, DELETE. Cộng tồn theo tổng chênh lệch QtyOrdered từng ProductID (đặt hàng giảm); xử lý mọi dòng và đúng chiều khi đổi khóa. Không đụng tới các sản phẩm ngoài thay đổi.",
    "solution": "CREATE OR ALTER TRIGGER dbo.trgLab ON dbo.tblOrderInvoiceDetail AFTER INSERT, UPDATE, DELETE AS\nBEGIN\n SET NOCOUNT ON;\n \n;WITH changes AS (SELECT ProductID,-QtyOrdered AS Delta FROM inserted UNION ALL SELECT ProductID,QtyOrdered AS Delta FROM deleted), sums AS (SELECT ProductID, SUM(Delta) Delta FROM changes GROUP BY ProductID)\nUPDATE p SET QtyOnHand=p.QtyOnHand+s.Delta FROM dbo.tblProduct p JOIN sums s ON s.ProductID=p.ProductID;\nEND;",
    "tests": [
      {
        "name": "Tình huống chính",
        "setup": "INSERT dbo.tblOrderInvoiceDetail VALUES('O000001','P000001',7,100);",
        "sql": "UPDATE dbo.tblOrderInvoiceDetail SET ProductID='P000002',QtyOrdered=2 WHERE ProductID='P000001';",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "trgLab",
    "level": 3,
    "source": "PDF tr. 73–76 · 3.7; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Lập tập khóa bị tác động từ inserted/deleted. Chỉ sửa các khóa đó, tổng hợp theo khóa đầy đủ.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "trigger-060",
    "skill": "trigger",
    "schema": "warehouse",
    "title": "Cộng biến động theo khóa ghép kho–hàng",
    "prompt": "Tạo dbo.trgLab trên dbo.ChuyenDong AFTER INSERT, UPDATE, DELETE. Cộng Delta mới, trừ Delta cũ cho từng cặp (MaKho, MaHang).",
    "solution": "CREATE OR ALTER TRIGGER dbo.trgLab ON dbo.ChuyenDong AFTER INSERT, UPDATE, DELETE AS\nBEGIN\n SET NOCOUNT ON;\n \n;WITH changes AS(SELECT MaKho,MaHang,Delta FROM inserted UNION ALL SELECT MaKho,MaHang,-Delta FROM deleted), sums AS (SELECT MaKho,MaHang,SUM(Delta) D FROM changes GROUP BY MaKho,MaHang)\nUPDATE t SET SoLuong=t.SoLuong+s.D FROM dbo.TonKho t JOIN sums s ON s.MaKho=t.MaKho AND s.MaHang=t.MaHang;\nEND;",
    "tests": [
      {
        "name": "Hai kho, cùng hàng",
        "setup": "",
        "sql": "INSERT dbo.ChuyenDong VALUES(1,'K01','H01',2,'20260301','IN'),(2,'K02','H01',-2,'20260301','OUT');",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "trgLab",
    "level": 3,
    "source": "PDF tr. 73–76 · 3.7; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Lập tập khóa bị tác động từ inserted/deleted. Chỉ sửa các khóa đó, tổng hợp theo khóa đầy đủ.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "trigger-061",
    "skill": "trigger",
    "schema": "warehouse",
    "title": "Cảnh báo dưới ngưỡng",
    "prompt": "Tạo dbo.trgLab trên dbo.TonKho AFTER UPDATE. Đặt lại cảnh báo của cặp vừa cập nhật; chỉ thêm khi SoLuong < Nguong, lưu số lượng. Xóa cảnh báo cũ đúng cặp.",
    "solution": "CREATE OR ALTER TRIGGER dbo.trgLab ON dbo.TonKho AFTER UPDATE AS\nBEGIN\n SET NOCOUNT ON;\n \nDELETE c FROM dbo.CanhBaoKho c JOIN inserted i ON i.MaKho=c.MaKho AND i.MaHang=c.MaHang;\nINSERT dbo.CanhBaoKho(MaKho,MaHang,SoLuong) SELECT MaKho,MaHang,SoLuong FROM inserted WHERE SoLuong<Nguong;\nEND;",
    "tests": [
      {
        "name": "Hai hàng xuống ngưỡng",
        "setup": "",
        "sql": "UPDATE dbo.TonKho SET SoLuong=0 WHERE MaKho='K01';",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "trgLab",
    "level": 3,
    "source": "PDF tr. 73–76 · 3.7; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Lập tập khóa bị tác động từ inserted/deleted. Chỉ sửa các khóa đó, tổng hợp theo khóa đầy đủ.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "trigger-062",
    "skill": "trigger",
    "schema": "sales",
    "title": "Tự tính Amount theo giá sản phẩm",
    "prompt": "Tạo dbo.trgLab trên dbo.tblOrderInvoiceDetail AFTER INSERT, UPDATE. Amount bằng QtyOrdered * UnitPrice cho đúng cặp OrderID, ProductID được thay đổi.",
    "solution": "CREATE OR ALTER TRIGGER dbo.trgLab ON dbo.tblOrderInvoiceDetail AFTER INSERT, UPDATE AS\nBEGIN\n SET NOCOUNT ON;\n \nUPDATE d SET Amount=i.QtyOrdered*p.UnitPrice FROM dbo.tblOrderInvoiceDetail d JOIN inserted i ON d.OrderID=i.OrderID AND d.ProductID=i.ProductID JOIN dbo.tblProduct p ON p.ProductID=i.ProductID WHERE d.Amount<>i.QtyOrdered*p.UnitPrice;\nEND;",
    "tests": [
      {
        "name": "Hai sản phẩm",
        "setup": "",
        "sql": "INSERT dbo.tblOrderInvoiceDetail VALUES('O000001','P000001',3,1);INSERT dbo.tblOrderInvoiceDetail VALUES('O000001','P000002',2,2);",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "trgLab",
    "level": 3,
    "source": "PDF tr. 73–76 · 3.7; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Lập tập khóa bị tác động từ inserted/deleted. Chỉ sửa các khóa đó, tổng hợp theo khóa đầy đủ.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "trigger-063",
    "skill": "trigger",
    "schema": "library",
    "title": "Suy ra trạng thái bản sao theo phiếu mở",
    "prompt": "Tạo dbo.trgLab trên dbo.PhieuMuon AFTER INSERT, UPDATE, DELETE. Cập nhật MaBan cũ và mới: nếu còn phiếu mở thì LOAN, không thì FREE; không động vào bản LOST.",
    "solution": "CREATE OR ALTER TRIGGER dbo.trgLab ON dbo.PhieuMuon AFTER INSERT, UPDATE, DELETE AS\nBEGIN\n SET NOCOUNT ON;\n \nUPDATE b SET TrangThai=CASE WHEN EXISTS(SELECT 1 FROM dbo.PhieuMuon m WHERE m.MaBan=b.MaBan AND m.NgayTra IS NULL) THEN 'LOAN' ELSE 'FREE' END\nFROM dbo.BanSao b WHERE b.TrangThai<>'LOST' AND b.MaBan IN(SELECT MaBan FROM inserted UNION SELECT MaBan FROM deleted);\nEND;",
    "tests": [
      {
        "name": "Trả sách",
        "setup": "",
        "sql": "UPDATE dbo.PhieuMuon SET NgayTra='20260112' WHERE MaPM='L01';",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "trgLab",
    "level": 3,
    "source": "PDF tr. 73–76 · 3.7; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Lập tập khóa bị tác động từ inserted/deleted. Chỉ sửa các khóa đó, tổng hợp theo khóa đầy đủ.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "trigger-064",
    "skill": "trigger",
    "schema": "billing",
    "title": "Tự đánh dấu đã thanh toán",
    "prompt": "Tạo dbo.trgLab trên dbo.ThanhToan AFTER INSERT, UPDATE, DELETE. Hóa đơn không CLOSED đổi thành PAID nếu tổng thu >= Tong và Tong>0; nếu không đặt OPEN. Áp dụng cả MaHD cũ và mới.",
    "solution": "CREATE OR ALTER TRIGGER dbo.trgLab ON dbo.ThanhToan AFTER INSERT, UPDATE, DELETE AS\nBEGIN\n SET NOCOUNT ON;\n \nUPDATE h SET TrangThai=CASE WHEN Tong>0 AND COALESCE((SELECT SUM(SoTien) FROM dbo.ThanhToan t WHERE t.MaHD=h.MaHD),0)>=Tong THEN 'PAID' ELSE 'OPEN' END\nFROM dbo.HoaDon h WHERE h.TrangThai<>'CLOSED' AND h.MaHD IN(SELECT MaHD FROM inserted UNION SELECT MaHD FROM deleted);\nEND;",
    "tests": [
      {
        "name": "Thu đủ",
        "setup": "UPDATE dbo.HoaDon SET Tong=100 WHERE MaHD='HD01';",
        "sql": "INSERT dbo.ThanhToan VALUES('T01','HD01',100,'20260301','BANK');",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "trgLab",
    "level": 3,
    "source": "PDF tr. 73–76 · 3.7; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Lập tập khóa bị tác động từ inserted/deleted. Chỉ sửa các khóa đó, tổng hợp theo khóa đầy đủ.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "trigger-065",
    "skill": "trigger",
    "schema": "sales",
    "title": "Ghi lịch sử giá thật sự đổi",
    "prompt": "Tạo dbo.trgLab trên dbo.tblProduct AFTER UPDATE. Mỗi đổi UnitPrice tạo một SaleAudit EventName=PRICE, EntityID=ProductID, OldValue/NewValue, Note=NULL.",
    "solution": "CREATE OR ALTER TRIGGER dbo.trgLab ON dbo.tblProduct AFTER UPDATE AS\nBEGIN\n SET NOCOUNT ON;\n INSERT dbo.SaleAudit(EventName,EntityID,OldValue,NewValue) SELECT 'PRICE',i.ProductID,d.UnitPrice,i.UnitPrice FROM inserted i JOIN deleted d ON i.ProductID=d.ProductID WHERE i.UnitPrice<>d.UnitPrice;\nEND;",
    "tests": [
      {
        "name": "Đổi nhiều giá",
        "setup": "",
        "sql": "UPDATE dbo.tblProduct SET UnitPrice=UnitPrice+100;",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "trgLab",
    "level": 2,
    "source": "PDF tr. 73–76 · 3.7; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Lập tập khóa bị tác động từ inserted/deleted. Chỉ sửa các khóa đó, tổng hợp theo khóa đầy đủ.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "trigger-066",
    "skill": "trigger",
    "schema": "sales",
    "title": "Ghi nhật ký nhận hàng lần đầu",
    "prompt": "Tạo dbo.trgLab trên dbo.tblOrderInvoice AFTER UPDATE. Ghi SaleAudit RECEIVE, EntityID=OrderID, OldValue=0, NewValue=1 khi cờ 0→1.",
    "solution": "CREATE OR ALTER TRIGGER dbo.trgLab ON dbo.tblOrderInvoice AFTER UPDATE AS\nBEGIN\n SET NOCOUNT ON;\n INSERT dbo.SaleAudit(EventName,EntityID,OldValue,NewValue) SELECT 'RECEIVE',i.OrderID,0,1 FROM inserted i JOIN deleted d ON i.OrderID=d.OrderID WHERE d.DelStatusReceived=0 AND i.DelStatusReceived=1;\nEND;",
    "tests": [
      {
        "name": "Xác nhận từng đơn",
        "setup": "",
        "sql": "UPDATE dbo.tblOrderInvoice SET DelStatusReceived=1,DelDate=OrderDate;",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "trgLab",
    "level": 2,
    "source": "PDF tr. 73–76 · 3.7; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Lập tập khóa bị tác động từ inserted/deleted. Chỉ sửa các khóa đó, tổng hợp theo khóa đầy đủ.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "trigger-067",
    "skill": "trigger",
    "schema": "school",
    "title": "Lịch sử điều chuyển lớp",
    "prompt": "Tạo dbo.trgLab trên dbo.SinhVien AFTER UPDATE. Khi MaLop đổi, viết NhatKySV MaSV, HanhDong=MOVE, GiaTriCu/Moi là mã lớp.",
    "solution": "CREATE OR ALTER TRIGGER dbo.trgLab ON dbo.SinhVien AFTER UPDATE AS\nBEGIN\n SET NOCOUNT ON;\n INSERT dbo.NhatKySV(MaSV,HanhDong,GiaTriCu,GiaTriMoi) SELECT i.MaSV,'MOVE',d.MaLop,i.MaLop FROM inserted i JOIN deleted d ON i.MaSV=d.MaSV WHERE i.MaLop<>d.MaLop;\nEND;",
    "tests": [
      {
        "name": "Chuyển lớp",
        "setup": "",
        "sql": "UPDATE dbo.SinhVien SET MaLop='IT02' WHERE MaSV IN ('SV01','SV02');",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "trgLab",
    "level": 2,
    "source": "PDF tr. 73–76 · 3.7; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Lập tập khóa bị tác động từ inserted/deleted. Chỉ sửa các khóa đó, tổng hợp theo khóa đầy đủ.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "trigger-068",
    "skill": "trigger",
    "schema": "school",
    "title": "Nhật ký chấm điểm lần đầu",
    "prompt": "Tạo dbo.trgLab trên dbo.DangKy AFTER UPDATE. Chỉ khi từ NULL thành điểm, ghi NhatKySV HanhDong=GRADE, GiaTriCu=NULL, GiaTriMoi chuỗi decimal(4,2). Nối đủ khóa đăng ký.",
    "solution": "CREATE OR ALTER TRIGGER dbo.trgLab ON dbo.DangKy AFTER UPDATE AS\nBEGIN\n SET NOCOUNT ON;\n INSERT dbo.NhatKySV(MaSV,HanhDong,GiaTriCu,GiaTriMoi) SELECT i.MaSV,'GRADE',NULL,CONVERT(nvarchar(60),i.Diem) FROM inserted i JOIN deleted d ON i.MaSV=d.MaSV AND i.MaMon=d.MaMon AND i.Ky=d.Ky WHERE d.Diem IS NULL AND i.Diem IS NOT NULL;\nEND;",
    "tests": [
      {
        "name": "Chấm chính thức",
        "setup": "",
        "sql": "UPDATE dbo.DangKy SET Diem=8.5 WHERE MaSV='SV01';",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "trgLab",
    "level": 2,
    "source": "PDF tr. 73–76 · 3.7; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Lập tập khóa bị tác động từ inserted/deleted. Chỉ sửa các khóa đó, tổng hợp theo khóa đầy đủ.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "trigger-069",
    "skill": "trigger",
    "schema": "hr",
    "title": "Phân loại ba sự kiện trong nhật ký lương",
    "prompt": "Tạo dbo.trgLab trên dbo.NhanVien AFTER INSERT, UPDATE, DELETE. NhatKyLuong gồm một dòng I/D/U mỗi hàng thêm/xóa/đổi lương; giữ giá trị Cu/Moi, bỏ qua UPDATE không đổi lương. MaNV không được đổi trong đề.",
    "solution": "CREATE OR ALTER TRIGGER dbo.trgLab ON dbo.NhanVien AFTER INSERT, UPDATE, DELETE AS\nBEGIN\n SET NOCOUNT ON;\n INSERT dbo.NhatKyLuong(MaNV,Cu,Moi,HanhDong) SELECT COALESCE(i.MaNV,d.MaNV),d.Luong,i.Luong,CASE WHEN d.MaNV IS NULL THEN 'I' WHEN i.MaNV IS NULL THEN 'D' ELSE 'U' END FROM inserted i FULL JOIN deleted d ON i.MaNV=d.MaNV WHERE i.MaNV IS NULL OR d.MaNV IS NULL OR i.Luong<>d.Luong;\nEND;",
    "tests": [
      {
        "name": "Tuyển rồi tăng lương",
        "setup": "",
        "sql": "INSERT dbo.NhanVien(MaNV,TenNV,MaPhong,NgayVao,Luong,TrangThai) VALUES('NV04',N'Mai','OPS','20260101',1200,'ACTIVE');UPDATE dbo.NhanVien SET Luong=1300 WHERE MaNV='NV04';",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "trgLab",
    "level": 2,
    "source": "PDF tr. 73–76 · 3.7; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Lập tập khóa bị tác động từ inserted/deleted. Chỉ sửa các khóa đó, tổng hợp theo khóa đầy đủ.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "trigger-070",
    "skill": "trigger",
    "schema": "library",
    "title": "Ghi mã phiếu lúc mượn và lúc xóa",
    "prompt": "Tạo dbo.trgLab trên dbo.PhieuMuon AFTER INSERT, DELETE. NhatKyMuon chứa INSERT hoặc DELETE theo MaPM. Không ghi UPDATE.",
    "solution": "CREATE OR ALTER TRIGGER dbo.trgLab ON dbo.PhieuMuon AFTER INSERT, DELETE AS\nBEGIN\n SET NOCOUNT ON;\n INSERT dbo.NhatKyMuon(MaPM,ThaoTac) SELECT MaPM,'INSERT' FROM inserted UNION ALL SELECT MaPM,'DELETE' FROM deleted;\nEND;",
    "tests": [
      {
        "name": "Mở lượt mượn",
        "setup": "",
        "sql": "INSERT dbo.PhieuMuon VALUES('L02','DG02','CP03','20260301','20260318',NULL);",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "trgLab",
    "level": 2,
    "source": "PDF tr. 73–76 · 3.7; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Lập tập khóa bị tác động từ inserted/deleted. Chỉ sửa các khóa đó, tổng hợp theo khóa đầy đủ.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "trigger-071",
    "skill": "trigger",
    "schema": "school",
    "title": "Xóa mềm sinh viên",
    "prompt": "Tạo dbo.trgLab trên dbo.SinhVien INSTEAD OF DELETE. Không xóa vật lý; cập nhật TrangThai thành LEFT cho toàn bộ MaSV trong deleted, giữ khóa và các đăng ký.",
    "solution": "CREATE OR ALTER TRIGGER dbo.trgLab ON dbo.SinhVien INSTEAD OF DELETE AS\nBEGIN\n SET NOCOUNT ON;\n UPDATE s SET TrangThai='LEFT' FROM dbo.SinhVien s JOIN deleted d ON s.MaSV=d.MaSV;\nEND;",
    "tests": [
      {
        "name": "Còn đăng ký",
        "setup": "",
        "sql": "DELETE dbo.SinhVien WHERE MaSV='SV01';",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "trgLab",
    "level": 3,
    "source": "PDF tr. 73–76 · 3.7; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Lập tập khóa bị tác động từ inserted/deleted. Chỉ sửa các khóa đó, tổng hợp theo khóa đầy đủ.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "trigger-072",
    "skill": "trigger",
    "schema": "sales",
    "title": "Chuẩn hóa tên nhà cung cấp",
    "prompt": "Tạo dbo.trgLab trên dbo.tblSupplier INSTEAD OF INSERT. Chèn toàn bộ; bỏ khoảng trắng đầu cuối ở SuppName, thêm mặc định Đà Nẵng khi SuppAddress NULL. Giữ nguyên các cột khác.",
    "solution": "CREATE OR ALTER TRIGGER dbo.trgLab ON dbo.tblSupplier INSTEAD OF INSERT AS\nBEGIN\n SET NOCOUNT ON;\n INSERT dbo.tblSupplier(SuppID,SuppName,SuppAddress,TelNo,ContactPerson) SELECT SuppID,TRIM(SuppName),COALESCE(SuppAddress,N'Đà Nẵng'),TelNo,ContactPerson FROM inserted;\nEND;",
    "tests": [
      {
        "name": "Tên có khoảng trắng",
        "setup": "",
        "sql": "INSERT dbo.tblSupplier VALUES('S00002',N'  Cửa hàng A  ',NULL,'0900000002',NULL);",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "trgLab",
    "level": 2,
    "source": "PDF tr. 73–76 · 3.7; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Lập tập khóa bị tác động từ inserted/deleted. Chỉ sửa các khóa đó, tổng hợp theo khóa đầy đủ.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "trigger-073",
    "skill": "trigger",
    "schema": "hr",
    "title": "Thay xóa nhân viên bằng ngừng làm",
    "prompt": "Tạo dbo.trgLab trên dbo.NhanVien INSTEAD OF DELETE. Đổi TrangThai=LEFT và BatDauLam=0 theo MaNV trong deleted. Giữ chấm công và lương.",
    "solution": "CREATE OR ALTER TRIGGER dbo.trgLab ON dbo.NhanVien INSTEAD OF DELETE AS\nBEGIN\n SET NOCOUNT ON;\n UPDATE n SET TrangThai='LEFT',BatDauLam=0 FROM dbo.NhanVien n JOIN deleted d ON n.MaNV=d.MaNV;\nEND;",
    "tests": [
      {
        "name": "Còn chấm công",
        "setup": "",
        "sql": "DELETE dbo.NhanVien WHERE MaNV='NV01';",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "trgLab",
    "level": 3,
    "source": "PDF tr. 73–76 · 3.7; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Lập tập khóa bị tác động từ inserted/deleted. Chỉ sửa các khóa đó, tổng hợp theo khóa đầy đủ.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "function-002",
    "skill": "function",
    "schema": "sales",
    "title": "Tổng hai số và NULL",
    "prompt": "Viết hàm dbo.fnLab(@A int,@B int) RETURNS int. Tổng hai số và NULL. Quy tắc: Cộng hai số, coi giá trị NULL là 0.",
    "solution": "CREATE OR ALTER FUNCTION dbo.fnLab(@A int,@B int) RETURNS int AS\nBEGIN\n RETURN COALESCE(@A,0)+COALESCE(@B,0);\nEND;",
    "tests": [
      {
        "name": "Thử 4,7",
        "setup": "",
        "sql": "SELECT dbo.fnLab(4,7) AS KetQua;",
        "expectError": false,
        "ordered": false
      },
      {
        "name": "Thử NULL,5",
        "setup": "",
        "sql": "SELECT dbo.fnLab(NULL,5) AS KetQua;",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "fnLab",
    "level": 1,
    "source": "PDF tr. 72–73 · 3.6; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Khai báo RETURNS đúng kiểu; kiểm tra NULL và biên trước khi viết RETURN.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "function-003",
    "skill": "function",
    "schema": "school",
    "title": "Số tuổi đủ tại ngày xét",
    "prompt": "Viết hàm dbo.fnLab(@Sinh date,@Xet date) RETURNS int. Số tuổi đủ tại ngày xét. Quy tắc: Trả tuổi tròn; NULL nếu chưa sinh tại ngày xét. Sinh 29/02 lấy 28/02 trong năm không nhuận.",
    "solution": "CREATE OR ALTER FUNCTION dbo.fnLab(@Sinh date,@Xet date) RETURNS int AS\nBEGIN\n RETURN CASE WHEN @Xet<@Sinh THEN NULL ELSE DATEDIFF(year,@Sinh,@Xet)-CASE WHEN DATEADD(year,DATEDIFF(year,@Sinh,@Xet),@Sinh)>@Xet THEN 1 ELSE 0 END END;\nEND;",
    "tests": [
      {
        "name": "Thử '20060201','20260131'",
        "setup": "",
        "sql": "SELECT dbo.fnLab('20060201','20260131') AS KetQua;",
        "expectError": false,
        "ordered": false
      },
      {
        "name": "Thử '20060201','20260201'",
        "setup": "",
        "sql": "SELECT dbo.fnLab('20060201','20260201') AS KetQua;",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "fnLab",
    "level": 1,
    "source": "PDF tr. 72–73 · 3.6; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Khai báo RETURNS đúng kiểu; kiểm tra NULL và biên trước khi viết RETURN.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "function-004",
    "skill": "function",
    "schema": "school",
    "title": "Điểm trung bình có trọng số",
    "prompt": "Viết hàm dbo.fnLab(@QT decimal(4,2),@CK decimal(4,2)) RETURNS decimal(4,2). Điểm trung bình có trọng số. Quy tắc: 40% quá trình, 60% cuối kỳ; thiếu một điểm thì NULL.",
    "solution": "CREATE OR ALTER FUNCTION dbo.fnLab(@QT decimal(4,2),@CK decimal(4,2)) RETURNS decimal(4,2) AS\nBEGIN\n RETURN ROUND(@QT*.4+@CK*.6,2);\nEND;",
    "tests": [
      {
        "name": "Thử 8,9",
        "setup": "",
        "sql": "SELECT dbo.fnLab(8,9) AS KetQua;",
        "expectError": false,
        "ordered": false
      },
      {
        "name": "Thử NULL,7",
        "setup": "",
        "sql": "SELECT dbo.fnLab(NULL,7) AS KetQua;",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "fnLab",
    "level": 1,
    "source": "PDF tr. 72–73 · 3.6; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Khai báo RETURNS đúng kiểu; kiểm tra NULL và biên trước khi viết RETURN.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "function-005",
    "skill": "function",
    "schema": "school",
    "title": "Xếp loại học lực ở biên",
    "prompt": "Viết hàm dbo.fnLab(@D decimal(4,2)) RETURNS nvarchar(20). Xếp loại học lực ở biên. Quy tắc: NULL: Chưa chấm; ngoài 0–10: Không hợp lệ; >=8 Giỏi, >=6.5 Khá, >=5 Đạt, còn lại Chưa đạt.",
    "solution": "CREATE OR ALTER FUNCTION dbo.fnLab(@D decimal(4,2)) RETURNS nvarchar(20) AS\nBEGIN\n RETURN CASE WHEN @D IS NULL THEN N'Chưa chấm' WHEN @D NOT BETWEEN 0 AND 10 THEN N'Không hợp lệ' WHEN @D>=8 THEN N'Giỏi' WHEN @D>=6.5 THEN N'Khá' WHEN @D>=5 THEN N'Đạt' ELSE N'Chưa đạt' END;\nEND;",
    "tests": [
      {
        "name": "Thử 8",
        "setup": "",
        "sql": "SELECT dbo.fnLab(8) AS KetQua;",
        "expectError": false,
        "ordered": false
      },
      {
        "name": "Thử 6.49",
        "setup": "",
        "sql": "SELECT dbo.fnLab(6.49) AS KetQua;",
        "expectError": false,
        "ordered": false
      },
      {
        "name": "Thử NULL",
        "setup": "",
        "sql": "SELECT dbo.fnLab(NULL) AS KetQua;",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "fnLab",
    "level": 1,
    "source": "PDF tr. 72–73 · 3.6; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Khai báo RETURNS đúng kiểu; kiểm tra NULL và biên trước khi viết RETURN.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "function-006",
    "skill": "function",
    "schema": "school",
    "title": "Điểm chữ hệ 4",
    "prompt": "Viết hàm dbo.fnLab(@D decimal(4,2)) RETURNS char(1). Điểm chữ hệ 4. Quy tắc: NULL/ngoài miền 0–10 trả NULL. Từ 8.5/7/5.5/4 lần lượt A/B/C/D; dưới 4 là F.",
    "solution": "CREATE OR ALTER FUNCTION dbo.fnLab(@D decimal(4,2)) RETURNS char(1) AS\nBEGIN\n RETURN CASE WHEN @D NOT BETWEEN 0 AND 10 OR @D IS NULL THEN NULL WHEN @D>=8.5 THEN 'A' WHEN @D>=7 THEN 'B' WHEN @D>=5.5 THEN 'C' WHEN @D>=4 THEN 'D' ELSE 'F' END;\nEND;",
    "tests": [
      {
        "name": "Thử 8.5",
        "setup": "",
        "sql": "SELECT dbo.fnLab(8.5) AS KetQua;",
        "expectError": false,
        "ordered": false
      },
      {
        "name": "Thử 6.99",
        "setup": "",
        "sql": "SELECT dbo.fnLab(6.99) AS KetQua;",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "fnLab",
    "level": 1,
    "source": "PDF tr. 72–73 · 3.6; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Khai báo RETURNS đúng kiểu; kiểm tra NULL và biên trước khi viết RETURN.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "function-007",
    "skill": "function",
    "schema": "sales",
    "title": "Phần chiết khấu trên số tiền",
    "prompt": "Viết hàm dbo.fnLab(@Gia money,@PT decimal(5,2)) RETURNS money. Phần chiết khấu trên số tiền. Quy tắc: Trả số tiền giảm, không phải giá còn lại; tỷ lệ 0..100, ngoài miền trả NULL.",
    "solution": "CREATE OR ALTER FUNCTION dbo.fnLab(@Gia money,@PT decimal(5,2)) RETURNS money AS\nBEGIN\n RETURN CASE WHEN @PT BETWEEN 0 AND 100 THEN @Gia*@PT/100.0 END;\nEND;",
    "tests": [
      {
        "name": "Thử 100000,12.5",
        "setup": "",
        "sql": "SELECT dbo.fnLab(100000,12.5) AS KetQua;",
        "expectError": false,
        "ordered": false
      },
      {
        "name": "Thử 100000,100",
        "setup": "",
        "sql": "SELECT dbo.fnLab(100000,100) AS KetQua;",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "fnLab",
    "level": 1,
    "source": "PDF tr. 72–73 · 3.6; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Khai báo RETURNS đúng kiểu; kiểm tra NULL và biên trước khi viết RETURN.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "function-008",
    "skill": "function",
    "schema": "billing",
    "title": "Thuế theo loại hóa đơn",
    "prompt": "Viết hàm dbo.fnLab(@Tien decimal(15,2),@Mien bit) RETURNS decimal(15,2). Thuế theo loại hóa đơn. Quy tắc: Miễn thuế trả 0; còn lại 10% làm tròn 2 số. NULL ở cờ hoặc tiền trả NULL.",
    "solution": "CREATE OR ALTER FUNCTION dbo.fnLab(@Tien decimal(15,2),@Mien bit) RETURNS decimal(15,2) AS\nBEGIN\n RETURN CASE WHEN @Mien IS NULL OR @Tien IS NULL THEN NULL WHEN @Mien=1 THEN 0 ELSE ROUND(@Tien*.1,2) END;\nEND;",
    "tests": [
      {
        "name": "Thử 199.95,0",
        "setup": "",
        "sql": "SELECT dbo.fnLab(199.95,0) AS KetQua;",
        "expectError": false,
        "ordered": false
      },
      {
        "name": "Thử 1000,1",
        "setup": "",
        "sql": "SELECT dbo.fnLab(1000,1) AS KetQua;",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "fnLab",
    "level": 1,
    "source": "PDF tr. 72–73 · 3.6; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Khai báo RETURNS đúng kiểu; kiểm tra NULL và biên trước khi viết RETURN.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "function-009",
    "skill": "function",
    "schema": "hr",
    "title": "Lương theo giờ thường và thêm giờ",
    "prompt": "Viết hàm dbo.fnLab(@CoBan money,@Thuong decimal(5,2),@Them decimal(5,2)) RETURNS money. Lương theo giờ thường và thêm giờ. Quy tắc: Giờ thêm tính 150% đơn giá giờ. NULL ở giờ thêm coi 0.",
    "solution": "CREATE OR ALTER FUNCTION dbo.fnLab(@CoBan money,@Thuong decimal(5,2),@Them decimal(5,2)) RETURNS money AS\nBEGIN\n RETURN @CoBan*(@Thuong+1.5*COALESCE(@Them,0));\nEND;",
    "tests": [
      {
        "name": "Thử 50000,8,2",
        "setup": "",
        "sql": "SELECT dbo.fnLab(50000,8,2) AS KetQua;",
        "expectError": false,
        "ordered": false
      },
      {
        "name": "Thử 50000,4,NULL",
        "setup": "",
        "sql": "SELECT dbo.fnLab(50000,4,NULL) AS KetQua;",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "fnLab",
    "level": 1,
    "source": "PDF tr. 72–73 · 3.6; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Khai báo RETURNS đúng kiểu; kiểm tra NULL và biên trước khi viết RETURN.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "function-010",
    "skill": "function",
    "schema": "hr",
    "title": "Thưởng thâm niên theo số năm",
    "prompt": "Viết hàm dbo.fnLab(@Luong money,@Nam int) RETURNS money. Thưởng thâm niên theo số năm. Quy tắc: Từ 5 năm 12%; từ 2 năm 5%; dưới 2 năm 0. NULL/âm số năm -> NULL.",
    "solution": "CREATE OR ALTER FUNCTION dbo.fnLab(@Luong money,@Nam int) RETURNS money AS\nBEGIN\n RETURN CASE WHEN @Nam IS NULL OR @Nam<0 THEN NULL WHEN @Nam>=5 THEN @Luong*.12 WHEN @Nam>=2 THEN @Luong*.05 ELSE 0 END;\nEND;",
    "tests": [
      {
        "name": "Thử 9000000,2",
        "setup": "",
        "sql": "SELECT dbo.fnLab(9000000,2) AS KetQua;",
        "expectError": false,
        "ordered": false
      },
      {
        "name": "Thử 7000000,5",
        "setup": "",
        "sql": "SELECT dbo.fnLab(7000000,5) AS KetQua;",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "fnLab",
    "level": 1,
    "source": "PDF tr. 72–73 · 3.6; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Khai báo RETURNS đúng kiểu; kiểm tra NULL và biên trước khi viết RETURN.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "function-011",
    "skill": "function",
    "schema": "library",
    "title": "Tiền phạt quá hạn",
    "prompt": "Viết hàm dbo.fnLab(@Han date,@Tra date,@Phi money) RETURNS money. Tiền phạt quá hạn. Quy tắc: Tính số ngày quá hạn, không âm; thiếu ngày hoặc phí trả NULL.",
    "solution": "CREATE OR ALTER FUNCTION dbo.fnLab(@Han date,@Tra date,@Phi money) RETURNS money AS\nBEGIN\n RETURN CASE WHEN @Han IS NULL OR @Tra IS NULL OR @Phi IS NULL THEN NULL WHEN @Tra<=@Han THEN 0 ELSE DATEDIFF(day,@Han,@Tra)*@Phi END;\nEND;",
    "tests": [
      {
        "name": "Thử '20260101','20260103',500",
        "setup": "",
        "sql": "SELECT dbo.fnLab('20260101','20260103',500) AS KetQua;",
        "expectError": false,
        "ordered": false
      },
      {
        "name": "Thử '20260103','20260101',500",
        "setup": "",
        "sql": "SELECT dbo.fnLab('20260103','20260101',500) AS KetQua;",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "fnLab",
    "level": 1,
    "source": "PDF tr. 72–73 · 3.6; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Khai báo RETURNS đúng kiểu; kiểm tra NULL và biên trước khi viết RETURN.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "function-012",
    "skill": "function",
    "schema": "library",
    "title": "Số ngày mượn có tính ngày đầu",
    "prompt": "Viết hàm dbo.fnLab(@Muon date,@Tra date) RETURNS int. Số ngày mượn có tính ngày đầu. Quy tắc: Tính cả hai đầu; ngày đảo hoặc NULL trả NULL.",
    "solution": "CREATE OR ALTER FUNCTION dbo.fnLab(@Muon date,@Tra date) RETURNS int AS\nBEGIN\n RETURN CASE WHEN @Tra>=@Muon THEN DATEDIFF(day,@Muon,@Tra)+1 END;\nEND;",
    "tests": [
      {
        "name": "Thử '20260101','20260101'",
        "setup": "",
        "sql": "SELECT dbo.fnLab('20260101','20260101') AS KetQua;",
        "expectError": false,
        "ordered": false
      },
      {
        "name": "Thử '20260104','20260108'",
        "setup": "",
        "sql": "SELECT dbo.fnLab('20260104','20260108') AS KetQua;",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "fnLab",
    "level": 1,
    "source": "PDF tr. 72–73 · 3.6; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Khai báo RETURNS đúng kiểu; kiểm tra NULL và biên trước khi viết RETURN.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "function-013",
    "skill": "function",
    "schema": "sales",
    "title": "Mức đặt lại hàng",
    "prompt": "Viết hàm dbo.fnLab(@Ton int,@Nguong int) RETURNS int. Mức đặt lại hàng. Quy tắc: Đặt thêm đúng phần thiếu dưới ngưỡng; đủ thì 0, NULL trả NULL.",
    "solution": "CREATE OR ALTER FUNCTION dbo.fnLab(@Ton int,@Nguong int) RETURNS int AS\nBEGIN\n RETURN CASE WHEN @Ton IS NULL OR @Nguong IS NULL THEN NULL WHEN @Ton>=@Nguong THEN 0 ELSE @Nguong-@Ton END;\nEND;",
    "tests": [
      {
        "name": "Thử 10,10",
        "setup": "",
        "sql": "SELECT dbo.fnLab(10,10) AS KetQua;",
        "expectError": false,
        "ordered": false
      },
      {
        "name": "Thử 3,9",
        "setup": "",
        "sql": "SELECT dbo.fnLab(3,9) AS KetQua;",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "fnLab",
    "level": 1,
    "source": "PDF tr. 72–73 · 3.6; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Khai báo RETURNS đúng kiểu; kiểm tra NULL và biên trước khi viết RETURN.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "function-014",
    "skill": "function",
    "schema": "sales",
    "title": "Giá thấp nhất trong ba báo giá",
    "prompt": "Viết hàm dbo.fnLab(@A money,@B money,@C money) RETURNS money. Giá thấp nhất trong ba báo giá. Quy tắc: Bỏ qua NULL; nếu cả ba NULL trả NULL.",
    "solution": "CREATE OR ALTER FUNCTION dbo.fnLab(@A money,@B money,@C money) RETURNS money AS\nBEGIN\n RETURN (SELECT MIN(v) FROM (VALUES(@A),(@B),(@C)) AS prices(v));\nEND;",
    "tests": [
      {
        "name": "Thử 15,4,8",
        "setup": "",
        "sql": "SELECT dbo.fnLab(15,4,8) AS KetQua;",
        "expectError": false,
        "ordered": false
      },
      {
        "name": "Thử NULL,8,12",
        "setup": "",
        "sql": "SELECT dbo.fnLab(NULL,8,12) AS KetQua;",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "fnLab",
    "level": 1,
    "source": "PDF tr. 72–73 · 3.6; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Khai báo RETURNS đúng kiểu; kiểm tra NULL và biên trước khi viết RETURN.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "function-015",
    "skill": "function",
    "schema": "sales",
    "title": "Tồn lớn nhất của hai kho",
    "prompt": "Viết hàm dbo.fnLab(@A int,@B int) RETURNS int. Tồn lớn nhất của hai kho. Quy tắc: Lấy cao hơn; một giá trị NULL thì lấy giá trị còn lại.",
    "solution": "CREATE OR ALTER FUNCTION dbo.fnLab(@A int,@B int) RETURNS int AS\nBEGIN\n RETURN CASE WHEN @A IS NULL THEN @B WHEN @B IS NULL OR @A>=@B THEN @A ELSE @B END;\nEND;",
    "tests": [
      {
        "name": "Thử 0,8",
        "setup": "",
        "sql": "SELECT dbo.fnLab(0,8) AS KetQua;",
        "expectError": false,
        "ordered": false
      },
      {
        "name": "Thử NULL,2",
        "setup": "",
        "sql": "SELECT dbo.fnLab(NULL,2) AS KetQua;",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "fnLab",
    "level": 1,
    "source": "PDF tr. 72–73 · 3.6; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Khai báo RETURNS đúng kiểu; kiểm tra NULL và biên trước khi viết RETURN.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "function-016",
    "skill": "function",
    "schema": "billing",
    "title": "Tỷ lệ tiền đã thanh toán",
    "prompt": "Viết hàm dbo.fnLab(@Thu decimal(15,2),@Tong decimal(15,2)) RETURNS decimal(8,2). Tỷ lệ tiền đã thanh toán. Quy tắc: Trả phần trăm làm tròn 2 chữ số và NULL khi tổng 0, thiếu dữ liệu. Không chặn trên 100.",
    "solution": "CREATE OR ALTER FUNCTION dbo.fnLab(@Thu decimal(15,2),@Tong decimal(15,2)) RETURNS decimal(8,2) AS\nBEGIN\n RETURN ROUND(100.0*@Thu/NULLIF(@Tong,0),2);\nEND;",
    "tests": [
      {
        "name": "Thử 33,100",
        "setup": "",
        "sql": "SELECT dbo.fnLab(33,100) AS KetQua;",
        "expectError": false,
        "ordered": false
      },
      {
        "name": "Thử 1,0",
        "setup": "",
        "sql": "SELECT dbo.fnLab(1,0) AS KetQua;",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "fnLab",
    "level": 1,
    "source": "PDF tr. 72–73 · 3.6; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Khai báo RETURNS đúng kiểu; kiểm tra NULL và biên trước khi viết RETURN.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "function-017",
    "skill": "function",
    "schema": "school",
    "title": "Ngày bắt đầu tháng",
    "prompt": "Viết hàm dbo.fnLab(@Ngay date) RETURNS date. Ngày bắt đầu tháng. Quy tắc: Trả ngày 1 của tháng ứng với ngày nhập.",
    "solution": "CREATE OR ALTER FUNCTION dbo.fnLab(@Ngay date) RETURNS date AS\nBEGIN\n RETURN DATEFROMPARTS(YEAR(@Ngay),MONTH(@Ngay),1);\nEND;",
    "tests": [
      {
        "name": "Thử '20260228'",
        "setup": "",
        "sql": "SELECT dbo.fnLab('20260228') AS KetQua;",
        "expectError": false,
        "ordered": false
      },
      {
        "name": "Thử '20260101'",
        "setup": "",
        "sql": "SELECT dbo.fnLab('20260101') AS KetQua;",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "fnLab",
    "level": 1,
    "source": "PDF tr. 72–73 · 3.6; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Khai báo RETURNS đúng kiểu; kiểm tra NULL và biên trước khi viết RETURN.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "function-018",
    "skill": "function",
    "schema": "school",
    "title": "Chuẩn hóa mã sinh viên",
    "prompt": "Viết hàm dbo.fnLab(@Ma nvarchar(40)) RETURNS nvarchar(40). Chuẩn hóa mã sinh viên. Quy tắc: Cắt khoảng trắng hai đầu, chuyển hoa; chuỗi trống thành NULL.",
    "solution": "CREATE OR ALTER FUNCTION dbo.fnLab(@Ma nvarchar(40)) RETURNS nvarchar(40) AS\nBEGIN\n RETURN NULLIF(UPPER(TRIM(@Ma)),N'');\nEND;",
    "tests": [
      {
        "name": "Thử N' sv01  '",
        "setup": "",
        "sql": "SELECT dbo.fnLab(N' sv01  ') AS KetQua;",
        "expectError": false,
        "ordered": false
      },
      {
        "name": "Thử N'   '",
        "setup": "",
        "sql": "SELECT dbo.fnLab(N'   ') AS KetQua;",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "fnLab",
    "level": 1,
    "source": "PDF tr. 72–73 · 3.6; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Khai báo RETURNS đúng kiểu; kiểm tra NULL và biên trước khi viết RETURN.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "function-019",
    "skill": "function",
    "schema": "hr",
    "title": "Tên hiển thị từ họ và tên",
    "prompt": "Viết hàm dbo.fnLab(@Ho nvarchar(40),@Ten nvarchar(40)) RETURNS nvarchar(81). Tên hiển thị từ họ và tên. Quy tắc: Cắt khoảng trắng; nối bằng một dấu cách; bỏ phần trống hoặc NULL.",
    "solution": "CREATE OR ALTER FUNCTION dbo.fnLab(@Ho nvarchar(40),@Ten nvarchar(40)) RETURNS nvarchar(81) AS\nBEGIN\n RETURN CONCAT_WS(N' ',NULLIF(TRIM(@Ho),N''),NULLIF(TRIM(@Ten),N''));\nEND;",
    "tests": [
      {
        "name": "Thử N'  Lê ',N' An '",
        "setup": "",
        "sql": "SELECT dbo.fnLab(N'  Lê ',N' An ') AS KetQua;",
        "expectError": false,
        "ordered": false
      },
      {
        "name": "Thử NULL,N'Vy'",
        "setup": "",
        "sql": "SELECT dbo.fnLab(NULL,N'Vy') AS KetQua;",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "fnLab",
    "level": 1,
    "source": "PDF tr. 72–73 · 3.6; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Khai báo RETURNS đúng kiểu; kiểm tra NULL và biên trước khi viết RETURN.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "function-020",
    "skill": "function",
    "schema": "sales",
    "title": "Che bốn số cuối điện thoại",
    "prompt": "Viết hàm dbo.fnLab(@Tel varchar(11)) RETURNS varchar(11). Che bốn số cuối điện thoại. Quy tắc: Nếu đủ ít nhất 4 ký tự, thay 4 ký tự cuối bằng ****; ngắn hơn trả NULL.",
    "solution": "CREATE OR ALTER FUNCTION dbo.fnLab(@Tel varchar(11)) RETURNS varchar(11) AS\nBEGIN\n RETURN CASE WHEN LEN(@Tel)>=4 THEN LEFT(@Tel,LEN(@Tel)-4)+'****' ELSE NULL END;\nEND;",
    "tests": [
      {
        "name": "Thử '0900000010'",
        "setup": "",
        "sql": "SELECT dbo.fnLab('0900000010') AS KetQua;",
        "expectError": false,
        "ordered": false
      },
      {
        "name": "Thử '1234'",
        "setup": "",
        "sql": "SELECT dbo.fnLab('1234') AS KetQua;",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "fnLab",
    "level": 1,
    "source": "PDF tr. 72–73 · 3.6; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Khai báo RETURNS đúng kiểu; kiểm tra NULL và biên trước khi viết RETURN.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "function-021",
    "skill": "function",
    "schema": "hr",
    "title": "Số ngày làm đến mốc",
    "prompt": "Viết hàm dbo.fnLab(@Vao date,@Moc date) RETURNS int. Số ngày làm đến mốc. Quy tắc: Chênh lệch ngày; nếu mốc trước ngày vào, trả 0.",
    "solution": "CREATE OR ALTER FUNCTION dbo.fnLab(@Vao date,@Moc date) RETURNS int AS\nBEGIN\n RETURN CASE WHEN @Moc<@Vao THEN 0 ELSE DATEDIFF(day,@Vao,@Moc) END;\nEND;",
    "tests": [
      {
        "name": "Thử '20260101','20260201'",
        "setup": "",
        "sql": "SELECT dbo.fnLab('20260101','20260201') AS KetQua;",
        "expectError": false,
        "ordered": false
      },
      {
        "name": "Thử '20260103','20260102'",
        "setup": "",
        "sql": "SELECT dbo.fnLab('20260103','20260102') AS KetQua;",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "fnLab",
    "level": 1,
    "source": "PDF tr. 72–73 · 3.6; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Khai báo RETURNS đúng kiểu; kiểm tra NULL và biên trước khi viết RETURN.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "function-022",
    "skill": "function",
    "schema": "sales",
    "title": "Mốc theo dõi tồn có ba mức",
    "prompt": "Viết hàm dbo.fnLab(@Ton int,@Nguong int) RETURNS varchar(12). Mốc theo dõi tồn có ba mức. Quy tắc: NULL -> UNKNOWN; tồn <=0 EMPTY; dưới ngưỡng LOW; còn lại OK.",
    "solution": "CREATE OR ALTER FUNCTION dbo.fnLab(@Ton int,@Nguong int) RETURNS varchar(12) AS\nBEGIN\n RETURN CASE WHEN @Ton IS NULL OR @Nguong IS NULL THEN 'UNKNOWN' WHEN @Ton<=0 THEN 'EMPTY' WHEN @Ton<@Nguong THEN 'LOW' ELSE 'OK' END;\nEND;",
    "tests": [
      {
        "name": "Thử 3,5",
        "setup": "",
        "sql": "SELECT dbo.fnLab(3,5) AS KetQua;",
        "expectError": false,
        "ordered": false
      },
      {
        "name": "Thử 0,4",
        "setup": "",
        "sql": "SELECT dbo.fnLab(0,4) AS KetQua;",
        "expectError": false,
        "ordered": false
      },
      {
        "name": "Thử 5,5",
        "setup": "",
        "sql": "SELECT dbo.fnLab(5,5) AS KetQua;",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "fnLab",
    "level": 1,
    "source": "PDF tr. 72–73 · 3.6; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Khai báo RETURNS đúng kiểu; kiểm tra NULL và biên trước khi viết RETURN.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "function-023",
    "skill": "function",
    "schema": "billing",
    "title": "Tính số kỳ thanh toán",
    "prompt": "Viết hàm dbo.fnLab(@Tong money,@MoiKy money) RETURNS int. Tính số kỳ thanh toán. Quy tắc: Số kỳ làm tròn lên. Nếu mỗi kỳ <=0 hoặc tổng âm, trả NULL.",
    "solution": "CREATE OR ALTER FUNCTION dbo.fnLab(@Tong money,@MoiKy money) RETURNS int AS\nBEGIN\n RETURN CASE WHEN @MoiKy>0 AND @Tong>=0 THEN CEILING(@Tong/CONVERT(decimal(19,4),@MoiKy)) END;\nEND;",
    "tests": [
      {
        "name": "Thử 2000,550",
        "setup": "",
        "sql": "SELECT dbo.fnLab(2000,550) AS KetQua;",
        "expectError": false,
        "ordered": false
      },
      {
        "name": "Thử 100,100",
        "setup": "",
        "sql": "SELECT dbo.fnLab(100,100) AS KetQua;",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "fnLab",
    "level": 1,
    "source": "PDF tr. 72–73 · 3.6; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Khai báo RETURNS đúng kiểu; kiểm tra NULL và biên trước khi viết RETURN.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "function-024",
    "skill": "function",
    "schema": "library",
    "title": "Hạn trả thay đổi theo thẻ",
    "prompt": "Viết hàm dbo.fnLab(@Ngay date,@Loai varchar(3)) RETURNS date. Hạn trả thay đổi theo thẻ. Quy tắc: GV được 30 ngày; SV 14; các loại khác hoặc NULL trả NULL.",
    "solution": "CREATE OR ALTER FUNCTION dbo.fnLab(@Ngay date,@Loai varchar(3)) RETURNS date AS\nBEGIN\n RETURN CASE @Loai WHEN 'GV' THEN DATEADD(day,30,@Ngay) WHEN 'SV' THEN DATEADD(day,14,@Ngay) END;\nEND;",
    "tests": [
      {
        "name": "Thử '20260125','SV'",
        "setup": "",
        "sql": "SELECT dbo.fnLab('20260125','SV') AS KetQua;",
        "expectError": false,
        "ordered": false
      },
      {
        "name": "Thử '20260202','GV'",
        "setup": "",
        "sql": "SELECT dbo.fnLab('20260202','GV') AS KetQua;",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "fnLab",
    "level": 1,
    "source": "PDF tr. 72–73 · 3.6; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Khai báo RETURNS đúng kiểu; kiểm tra NULL và biên trước khi viết RETURN.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "function-025",
    "skill": "function",
    "schema": "warehouse",
    "title": "Chi phí vận chuyển theo ngưỡng",
    "prompt": "Viết hàm dbo.fnLab(@KL decimal(7,2),@Xa bit) RETURNS money. Chi phí vận chuyển theo ngưỡng. Quy tắc: Khối lượng dương; 2kg đầu 15000, mỗi kg vượt làm tròn lên thêm 5000, xa thêm 9000. NULL nếu dữ liệu thiếu.",
    "solution": "CREATE OR ALTER FUNCTION dbo.fnLab(@KL decimal(7,2),@Xa bit) RETURNS money AS\nBEGIN\n RETURN CASE WHEN @KL>0 AND @Xa IS NOT NULL THEN 15000+5000*CEILING(CASE WHEN @KL>2 THEN @KL-2 ELSE 0 END)+9000*CONVERT(int,@Xa) END;\nEND;",
    "tests": [
      {
        "name": "Thử 2,0",
        "setup": "",
        "sql": "SELECT dbo.fnLab(2,0) AS KetQua;",
        "expectError": false,
        "ordered": false
      },
      {
        "name": "Thử 2.01,1",
        "setup": "",
        "sql": "SELECT dbo.fnLab(2.01,1) AS KetQua;",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "fnLab",
    "level": 1,
    "source": "PDF tr. 72–73 · 3.6; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Khai báo RETURNS đúng kiểu; kiểm tra NULL và biên trước khi viết RETURN.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "function-026",
    "skill": "function",
    "schema": "school",
    "title": "Tín chỉ còn thiếu",
    "prompt": "Viết hàm dbo.fnLab(@DaDat int,@YeuCau int) RETURNS int. Tín chỉ còn thiếu. Quy tắc: Số tín chỉ còn thiếu, không trả âm và đầu vào âm trả NULL.",
    "solution": "CREATE OR ALTER FUNCTION dbo.fnLab(@DaDat int,@YeuCau int) RETURNS int AS\nBEGIN\n RETURN CASE WHEN @DaDat<0 OR @YeuCau<0 THEN NULL WHEN @DaDat>@YeuCau THEN 0 ELSE @YeuCau-@DaDat END;\nEND;",
    "tests": [
      {
        "name": "Thử 130,159",
        "setup": "",
        "sql": "SELECT dbo.fnLab(130,159) AS KetQua;",
        "expectError": false,
        "ordered": false
      },
      {
        "name": "Thử 170,159",
        "setup": "",
        "sql": "SELECT dbo.fnLab(170,159) AS KetQua;",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "fnLab",
    "level": 1,
    "source": "PDF tr. 72–73 · 3.6; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Khai báo RETURNS đúng kiểu; kiểm tra NULL và biên trước khi viết RETURN.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "function-027",
    "skill": "function",
    "schema": "sales",
    "title": "Tổng số bán của đúng mã",
    "prompt": "Tạo dbo.fnLab(@Ma char(7)) RETURNS int. Cộng QtyOrdered cho ProductID; không có dòng trả 0.",
    "solution": "CREATE OR ALTER FUNCTION dbo.fnLab(@Ma char(7)) RETURNS int AS BEGIN\n RETURN (SELECT COALESCE(SUM(QtyOrdered),0) FROM dbo.tblOrderInvoiceDetail WHERE ProductID=@Ma);\nEND;",
    "tests": [
      {
        "name": "Kết quả theo bộ dữ liệu",
        "setup": "INSERT dbo.tblOrderInvoiceDetail VALUES('O000001','P000001',2,5000),('O000001','P000002',3,19500),('O000002','P000001',4,10000);",
        "sql": "SELECT dbo.fnLab('P000001') AS KetQua;",
        "expectError": false,
        "ordered": false
      },
      {
        "name": "Kết quả theo bộ dữ liệu",
        "setup": "INSERT dbo.tblOrderInvoiceDetail VALUES('O000001','P000001',2,5000),('O000001','P000002',3,19500),('O000002','P000001',4,10000);",
        "sql": "SELECT dbo.fnLab('P000003') AS KetQua;",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "fnLab",
    "level": 2,
    "source": "PDF tr. 72–73 · 3.6; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Xác định mã nhóm và phạm vi cần tổng hợp; phân biệt không có dòng với số 0.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "function-028",
    "skill": "function",
    "schema": "sales",
    "title": "Tổng thực thu theo mã đơn",
    "prompt": "Tạo dbo.fnLab(@Ma char(7)) RETURNS money. SUM Amount theo OrderID, không dùng cột tổng đã lưu; số 0 với mã không có.",
    "solution": "CREATE OR ALTER FUNCTION dbo.fnLab(@Ma char(7)) RETURNS money AS BEGIN\n RETURN (SELECT COALESCE(SUM(Amount),0) FROM dbo.tblOrderInvoiceDetail WHERE OrderID=@Ma);\nEND;",
    "tests": [
      {
        "name": "Kết quả theo bộ dữ liệu",
        "setup": "INSERT dbo.tblOrderInvoiceDetail VALUES('O000001','P000001',2,5000),('O000001','P000002',3,19500),('O000002','P000001',4,10000);",
        "sql": "SELECT dbo.fnLab('O000001') AS KetQua;",
        "expectError": false,
        "ordered": false
      },
      {
        "name": "Kết quả theo bộ dữ liệu",
        "setup": "INSERT dbo.tblOrderInvoiceDetail VALUES('O000001','P000001',2,5000),('O000001','P000002',3,19500),('O000002','P000001',4,10000);",
        "sql": "SELECT dbo.fnLab('NO') AS KetQua;",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "fnLab",
    "level": 2,
    "source": "PDF tr. 72–73 · 3.6; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Xác định mã nhóm và phạm vi cần tổng hợp; phân biệt không có dòng với số 0.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "function-029",
    "skill": "function",
    "schema": "sales",
    "title": "Doanh thu theo tháng và năm",
    "prompt": "Tạo dbo.fnLab(@Nam int,@Thang int) RETURNS money. Cộng Amount của các dòng thuộc tháng/năm. Tháng ngoài 1–12 trả 0.",
    "solution": "CREATE OR ALTER FUNCTION dbo.fnLab(@Nam int,@Thang int) RETURNS money AS BEGIN\n RETURN (SELECT COALESCE(SUM(d.Amount),0) FROM dbo.tblOrderInvoiceDetail d JOIN dbo.tblOrderInvoice h ON h.OrderID=d.OrderID WHERE YEAR(h.OrderDate)=@Nam AND MONTH(h.OrderDate)=@Thang);\nEND;",
    "tests": [
      {
        "name": "Kết quả theo bộ dữ liệu",
        "setup": "INSERT dbo.tblOrderInvoiceDetail VALUES('O000001','P000001',2,5000),('O000001','P000002',3,19500),('O000002','P000001',4,10000);",
        "sql": "SELECT dbo.fnLab(2026,1) AS KetQua;",
        "expectError": false,
        "ordered": false
      },
      {
        "name": "Kết quả theo bộ dữ liệu",
        "setup": "INSERT dbo.tblOrderInvoiceDetail VALUES('O000001','P000001',2,5000),('O000001','P000002',3,19500),('O000002','P000001',4,10000);",
        "sql": "SELECT dbo.fnLab(2026,2) AS KetQua;",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "fnLab",
    "level": 2,
    "source": "PDF tr. 72–73 · 3.6; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Xác định mã nhóm và phạm vi cần tổng hợp; phân biệt không có dòng với số 0.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "function-030",
    "skill": "function",
    "schema": "sales",
    "title": "Số đơn của khách đã thanh toán",
    "prompt": "Tạo dbo.fnLab(@Ma char(7)) RETURNS int. Chỉ đếm DatePaid khác NULL của CustID.",
    "solution": "CREATE OR ALTER FUNCTION dbo.fnLab(@Ma char(7)) RETURNS int AS BEGIN\n RETURN (SELECT COUNT(*) FROM dbo.tblOrderInvoice WHERE CustID=@Ma AND DatePaid IS NOT NULL);\nEND;",
    "tests": [
      {
        "name": "Kết quả theo bộ dữ liệu",
        "setup": "UPDATE dbo.tblOrderInvoice SET DatePaid=OrderDate WHERE OrderID='O000001';",
        "sql": "SELECT dbo.fnLab('C000001') AS KetQua;",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "fnLab",
    "level": 2,
    "source": "PDF tr. 72–73 · 3.6; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Xác định mã nhóm và phạm vi cần tổng hợp; phân biệt không có dòng với số 0.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "function-031",
    "skill": "function",
    "schema": "school",
    "title": "Sinh viên đang học trong lớp",
    "prompt": "Tạo dbo.fnLab(@Ma varchar(5)) RETURNS int. Đếm trạng thái ACTIVE theo MaLop, không lấy SiSo đã lưu.",
    "solution": "CREATE OR ALTER FUNCTION dbo.fnLab(@Ma varchar(5)) RETURNS int AS BEGIN\n RETURN (SELECT COUNT(*) FROM dbo.SinhVien WHERE MaLop=@Ma AND TrangThai='ACTIVE');\nEND;",
    "tests": [
      {
        "name": "Kết quả theo bộ dữ liệu",
        "setup": "",
        "sql": "SELECT dbo.fnLab('IT01') AS KetQua;",
        "expectError": false,
        "ordered": false
      },
      {
        "name": "Kết quả theo bộ dữ liệu",
        "setup": "",
        "sql": "SELECT dbo.fnLab('IT02') AS KetQua;",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "fnLab",
    "level": 2,
    "source": "PDF tr. 72–73 · 3.6; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Xác định mã nhóm và phạm vi cần tổng hợp; phân biệt không có dòng với số 0.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "function-032",
    "skill": "function",
    "schema": "school",
    "title": "Điểm trung bình một kỳ",
    "prompt": "Tạo dbo.fnLab(@Ma varchar(6),@Ky int) RETURNS decimal(4,2). AVG điểm đã chấm; không có điểm trả NULL.",
    "solution": "CREATE OR ALTER FUNCTION dbo.fnLab(@Ma varchar(6),@Ky int) RETURNS decimal(4,2) AS BEGIN\n RETURN (SELECT AVG(Diem) FROM dbo.DangKy WHERE MaSV=@Ma AND Ky=@Ky);\nEND;",
    "tests": [
      {
        "name": "Kết quả theo bộ dữ liệu",
        "setup": "",
        "sql": "SELECT dbo.fnLab('SV01',1) AS KetQua;",
        "expectError": false,
        "ordered": false
      },
      {
        "name": "Kết quả theo bộ dữ liệu",
        "setup": "",
        "sql": "SELECT dbo.fnLab('SV01',2) AS KetQua;",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "fnLab",
    "level": 2,
    "source": "PDF tr. 72–73 · 3.6; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Xác định mã nhóm và phạm vi cần tổng hợp; phân biệt không có dòng với số 0.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "function-033",
    "skill": "function",
    "schema": "school",
    "title": "Kiểm tra học phần đã qua",
    "prompt": "Tạo dbo.fnLab(@Ma varchar(6),@Mon varchar(6)) RETURNS bit. Trả 1 nếu tìm được ít nhất một đăng ký đúng môn có điểm từ 5.",
    "solution": "CREATE OR ALTER FUNCTION dbo.fnLab(@Ma varchar(6),@Mon varchar(6)) RETURNS bit AS BEGIN\n RETURN (SELECT CONVERT(bit,CASE WHEN EXISTS(SELECT 1 FROM dbo.DangKy WHERE MaSV=@Ma AND MaMon=@Mon AND Diem>=5) THEN 1 ELSE 0 END));\nEND;",
    "tests": [
      {
        "name": "Kết quả theo bộ dữ liệu",
        "setup": "",
        "sql": "SELECT dbo.fnLab('SV01','SQL1') AS KetQua;",
        "expectError": false,
        "ordered": false
      },
      {
        "name": "Kết quả theo bộ dữ liệu",
        "setup": "",
        "sql": "SELECT dbo.fnLab('SV01','SQL2') AS KetQua;",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "fnLab",
    "level": 2,
    "source": "PDF tr. 72–73 · 3.6; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Xác định mã nhóm và phạm vi cần tổng hợp; phân biệt không có dòng với số 0.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "function-034",
    "skill": "function",
    "schema": "hr",
    "title": "Tổng lương hoạt động phòng",
    "prompt": "Tạo dbo.fnLab(@Ma varchar(5)) RETURNS money. Cộng lương ACTIVE; không dùng TongLuong. Trả 0 nếu không có người.",
    "solution": "CREATE OR ALTER FUNCTION dbo.fnLab(@Ma varchar(5)) RETURNS money AS BEGIN\n RETURN (SELECT COALESCE(SUM(Luong),0) FROM dbo.NhanVien WHERE MaPhong=@Ma AND TrangThai='ACTIVE');\nEND;",
    "tests": [
      {
        "name": "Kết quả theo bộ dữ liệu",
        "setup": "",
        "sql": "SELECT dbo.fnLab('DEV') AS KetQua;",
        "expectError": false,
        "ordered": false
      },
      {
        "name": "Kết quả theo bộ dữ liệu",
        "setup": "",
        "sql": "SELECT dbo.fnLab('OPS') AS KetQua;",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "fnLab",
    "level": 2,
    "source": "PDF tr. 72–73 · 3.6; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Xác định mã nhóm và phạm vi cần tổng hợp; phân biệt không có dòng với số 0.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "function-035",
    "skill": "function",
    "schema": "hr",
    "title": "Giờ tăng ca trong khoảng ngày",
    "prompt": "Tạo dbo.fnLab(@Ma varchar(6),@BD date,@KT date) RETURNS decimal(9,2). SUM GioThem từ ngày đầu đến ngày cuối, gồm hai đầu; không có trả 0.",
    "solution": "CREATE OR ALTER FUNCTION dbo.fnLab(@Ma varchar(6),@BD date,@KT date) RETURNS decimal(9,2) AS BEGIN\n RETURN (SELECT COALESCE(SUM(GioThem),0) FROM dbo.ChamCong WHERE MaNV=@Ma AND Ngay BETWEEN @BD AND @KT);\nEND;",
    "tests": [
      {
        "name": "Kết quả theo bộ dữ liệu",
        "setup": "",
        "sql": "SELECT dbo.fnLab('NV01','20260101','20260105') AS KetQua;",
        "expectError": false,
        "ordered": false
      },
      {
        "name": "Kết quả theo bộ dữ liệu",
        "setup": "",
        "sql": "SELECT dbo.fnLab('NV01','20260106','20260108') AS KetQua;",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "fnLab",
    "level": 2,
    "source": "PDF tr. 72–73 · 3.6; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Xác định mã nhóm và phạm vi cần tổng hợp; phân biệt không có dòng với số 0.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "function-036",
    "skill": "function",
    "schema": "library",
    "title": "Số bản mượn chưa trả",
    "prompt": "Tạo dbo.fnLab(@Ma varchar(6)) RETURNS int. Đếm MaDG và điều kiện NgayTra IS NULL.",
    "solution": "CREATE OR ALTER FUNCTION dbo.fnLab(@Ma varchar(6)) RETURNS int AS BEGIN\n RETURN (SELECT COUNT(*) FROM dbo.PhieuMuon WHERE MaDG=@Ma AND NgayTra IS NULL);\nEND;",
    "tests": [
      {
        "name": "Kết quả theo bộ dữ liệu",
        "setup": "",
        "sql": "SELECT dbo.fnLab('DG01') AS KetQua;",
        "expectError": false,
        "ordered": false
      },
      {
        "name": "Kết quả theo bộ dữ liệu",
        "setup": "",
        "sql": "SELECT dbo.fnLab('DG02') AS KetQua;",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "fnLab",
    "level": 2,
    "source": "PDF tr. 72–73 · 3.6; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Xác định mã nhóm và phạm vi cần tổng hợp; phân biệt không có dòng với số 0.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "function-037",
    "skill": "function",
    "schema": "library",
    "title": "Kiểm tra đầu sách có bản trống",
    "prompt": "Tạo dbo.fnLab(@Ma varchar(5)) RETURNS bit. Trả 1 nếu EXISTS bản FREE của MaSach, ngược lại 0.",
    "solution": "CREATE OR ALTER FUNCTION dbo.fnLab(@Ma varchar(5)) RETURNS bit AS BEGIN\n RETURN (SELECT CONVERT(bit,CASE WHEN EXISTS(SELECT 1 FROM dbo.BanSao WHERE MaSach=@Ma AND TrangThai='FREE') THEN 1 ELSE 0 END));\nEND;",
    "tests": [
      {
        "name": "Kết quả theo bộ dữ liệu",
        "setup": "",
        "sql": "SELECT dbo.fnLab('B01') AS KetQua;",
        "expectError": false,
        "ordered": false
      },
      {
        "name": "Kết quả theo bộ dữ liệu",
        "setup": "",
        "sql": "SELECT dbo.fnLab('ZZ') AS KetQua;",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "fnLab",
    "level": 2,
    "source": "PDF tr. 72–73 · 3.6; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Xác định mã nhóm và phạm vi cần tổng hợp; phân biệt không có dòng với số 0.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "function-038",
    "skill": "function",
    "schema": "warehouse",
    "title": "Tồn của hàng trên toàn bộ kho",
    "prompt": "Tạo dbo.fnLab(@Ma varchar(4)) RETURNS int. SUM SoLuong của mã hàng khắp các kho; 0 nếu không có.",
    "solution": "CREATE OR ALTER FUNCTION dbo.fnLab(@Ma varchar(4)) RETURNS int AS BEGIN\n RETURN (SELECT COALESCE(SUM(SoLuong),0) FROM dbo.TonKho WHERE MaHang=@Ma);\nEND;",
    "tests": [
      {
        "name": "Kết quả theo bộ dữ liệu",
        "setup": "",
        "sql": "SELECT dbo.fnLab('H01') AS KetQua;",
        "expectError": false,
        "ordered": false
      },
      {
        "name": "Kết quả theo bộ dữ liệu",
        "setup": "",
        "sql": "SELECT dbo.fnLab('XX') AS KetQua;",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "fnLab",
    "level": 2,
    "source": "PDF tr. 72–73 · 3.6; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Xác định mã nhóm và phạm vi cần tổng hợp; phân biệt không có dòng với số 0.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "function-039",
    "skill": "function",
    "schema": "warehouse",
    "title": "Giá trị tồn theo kho",
    "prompt": "Tạo dbo.fnLab(@Ma varchar(4)) RETURNS decimal(19,2). Cộng tồn nhân đơn giá của từng mã hàng tại kho, trả 0 nếu không có.",
    "solution": "CREATE OR ALTER FUNCTION dbo.fnLab(@Ma varchar(4)) RETURNS decimal(19,2) AS BEGIN\n RETURN (SELECT COALESCE(SUM(h.DonGia*t.SoLuong),0) FROM dbo.TonKho t JOIN dbo.Hang h ON h.MaHang=t.MaHang WHERE t.MaKho=@Ma);\nEND;",
    "tests": [
      {
        "name": "Kết quả theo bộ dữ liệu",
        "setup": "",
        "sql": "SELECT dbo.fnLab('K01') AS KetQua;",
        "expectError": false,
        "ordered": false
      },
      {
        "name": "Kết quả theo bộ dữ liệu",
        "setup": "",
        "sql": "SELECT dbo.fnLab('K02') AS KetQua;",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "fnLab",
    "level": 2,
    "source": "PDF tr. 72–73 · 3.6; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Xác định mã nhóm và phạm vi cần tổng hợp; phân biệt không có dòng với số 0.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "function-040",
    "skill": "function",
    "schema": "billing",
    "title": "Còn phải trả cho hóa đơn",
    "prompt": "Tạo dbo.fnLab(@Ma varchar(6)) RETURNS money. Trừ SUM SoTien khỏi HoaDon.Tong; giữ số âm khi thu dư, hóa đơn không có trả NULL.",
    "solution": "CREATE OR ALTER FUNCTION dbo.fnLab(@Ma varchar(6)) RETURNS money AS BEGIN\n RETURN (SELECT h.Tong-COALESCE((SELECT SUM(t.SoTien) FROM dbo.ThanhToan t WHERE t.MaHD=h.MaHD),0) FROM dbo.HoaDon h WHERE h.MaHD=@Ma);\nEND;",
    "tests": [
      {
        "name": "Kết quả theo bộ dữ liệu",
        "setup": "INSERT dbo.ThanhToan VALUES('T01','HD01',100,'20260301','CASH');INSERT dbo.ThanhToan VALUES('T02','HD01',200,'20260301','BANK');UPDATE dbo.HoaDon SET Tong=950 WHERE MaHD='HD01';",
        "sql": "SELECT dbo.fnLab('HD01') AS KetQua;",
        "expectError": false,
        "ordered": false
      },
      {
        "name": "Kết quả theo bộ dữ liệu",
        "setup": "INSERT dbo.ThanhToan VALUES('T01','HD01',100,'20260301','CASH');INSERT dbo.ThanhToan VALUES('T02','HD01',200,'20260301','BANK');UPDATE dbo.HoaDon SET Tong=950 WHERE MaHD='HD01';",
        "sql": "SELECT dbo.fnLab('NO') AS KetQua;",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "fnLab",
    "level": 2,
    "source": "PDF tr. 72–73 · 3.6; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Xác định mã nhóm và phạm vi cần tổng hợp; phân biệt không có dòng với số 0.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "function-041",
    "skill": "function",
    "schema": "sales",
    "title": "Sản phẩm dưới mức tồn tối thiểu",
    "prompt": "Tạo hàm bảng inline dbo.fnLab(@Min int). Trả ProductID, ProductName, QtyOnHand với tồn < @Min.",
    "solution": "CREATE OR ALTER FUNCTION dbo.fnLab(@Min int) RETURNS TABLE AS RETURN (SELECT ProductID,ProductName,QtyOnHand FROM dbo.tblProduct WHERE QtyOnHand<@Min);",
    "tests": [
      {
        "name": "Đối chiếu tập kết quả",
        "setup": "",
        "sql": "SELECT * FROM dbo.fnLab(21);",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "fnLab",
    "level": 3,
    "source": "PDF tr. 72–73 · 3.6; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Dùng RETURNS TABLE AS RETURN (SELECT …). Không hứa thứ tự bên trong hàm bảng.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "function-042",
    "skill": "function",
    "schema": "sales",
    "title": "Doanh số từng sản phẩm, kể cả chưa bán",
    "prompt": "Tạo hàm bảng inline dbo.fnLab(@BD date,@KT date). Trả ProductID, DaBan (0 nếu không bán) trong khoảng [BD,KT).",
    "solution": "CREATE OR ALTER FUNCTION dbo.fnLab(@BD date,@KT date) RETURNS TABLE AS RETURN (SELECT p.ProductID,COALESCE(SUM(CASE WHEN h.OrderDate>=@BD AND h.OrderDate<@KT THEN d.QtyOrdered ELSE 0 END),0) AS DaBan FROM dbo.tblProduct p LEFT JOIN dbo.tblOrderInvoiceDetail d ON d.ProductID=p.ProductID LEFT JOIN dbo.tblOrderInvoice h ON h.OrderID=d.OrderID GROUP BY p.ProductID);",
    "tests": [
      {
        "name": "Đối chiếu tập kết quả",
        "setup": "INSERT dbo.tblOrderInvoiceDetail VALUES('O000001','P000001',2,5000),('O000001','P000002',3,19500),('O000002','P000001',4,10000);",
        "sql": "SELECT * FROM dbo.fnLab('20260101','20260201');",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "fnLab",
    "level": 3,
    "source": "PDF tr. 72–73 · 3.6; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Dùng RETURNS TABLE AS RETURN (SELECT …). Không hứa thứ tự bên trong hàm bảng.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "function-043",
    "skill": "function",
    "schema": "school",
    "title": "Danh sách môn chưa có điểm",
    "prompt": "Tạo hàm bảng inline dbo.fnLab(@Ma varchar(6)). Trả MaMon, TenMon, Ky của đúng sinh viên và Diem NULL.",
    "solution": "CREATE OR ALTER FUNCTION dbo.fnLab(@Ma varchar(6)) RETURNS TABLE AS RETURN (SELECT m.MaMon,m.TenMon,d.Ky FROM dbo.DangKy d JOIN dbo.Mon m ON m.MaMon=d.MaMon WHERE d.MaSV=@Ma AND d.Diem IS NULL);",
    "tests": [
      {
        "name": "Đối chiếu tập kết quả",
        "setup": "",
        "sql": "SELECT * FROM dbo.fnLab('SV01');",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "fnLab",
    "level": 3,
    "source": "PDF tr. 72–73 · 3.6; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Dùng RETURNS TABLE AS RETURN (SELECT …). Không hứa thứ tự bên trong hàm bảng.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "function-044",
    "skill": "function",
    "schema": "school",
    "title": "Lớp còn chỗ tuyển",
    "prompt": "Tạo hàm bảng inline dbo.fnLab(@Con int). Trả MaLop và ConCho theo sĩ số thực, chỉ lớp còn ít nhất @Con chỗ.",
    "solution": "CREATE OR ALTER FUNCTION dbo.fnLab(@Con int) RETURNS TABLE AS RETURN (SELECT l.MaLop,l.SiSoToiDa-COUNT(s.MaSV) AS ConCho FROM dbo.Lop l LEFT JOIN dbo.SinhVien s ON s.MaLop=l.MaLop GROUP BY l.MaLop,l.SiSoToiDa HAVING l.SiSoToiDa-COUNT(s.MaSV)>=@Con);",
    "tests": [
      {
        "name": "Đối chiếu tập kết quả",
        "setup": "",
        "sql": "SELECT * FROM dbo.fnLab(2);",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "fnLab",
    "level": 3,
    "source": "PDF tr. 72–73 · 3.6; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Dùng RETURNS TABLE AS RETURN (SELECT …). Không hứa thứ tự bên trong hàm bảng.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "function-045",
    "skill": "function",
    "schema": "school",
    "title": "Các sinh viên chưa từng đăng ký môn",
    "prompt": "Tạo hàm bảng inline dbo.fnLab(@MaMon varchar(6)). Trả MaSV,HoTen nếu không có dòng DangKy nào của môn đã cho.",
    "solution": "CREATE OR ALTER FUNCTION dbo.fnLab(@MaMon varchar(6)) RETURNS TABLE AS RETURN (SELECT s.MaSV,s.HoTen FROM dbo.SinhVien s WHERE NOT EXISTS(SELECT 1 FROM dbo.DangKy d WHERE d.MaSV=s.MaSV AND d.MaMon=@MaMon));",
    "tests": [
      {
        "name": "Đối chiếu tập kết quả",
        "setup": "",
        "sql": "SELECT * FROM dbo.fnLab('SQL1');",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "fnLab",
    "level": 3,
    "source": "PDF tr. 72–73 · 3.6; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Dùng RETURNS TABLE AS RETURN (SELECT …). Không hứa thứ tự bên trong hàm bảng.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "function-046",
    "skill": "function",
    "schema": "hr",
    "title": "Phòng vượt ngưỡng quỹ lương",
    "prompt": "Tạo hàm bảng inline dbo.fnLab(@Nguong money). Trả MaPhong và Tong khi SUM lương ACTIVE > @Nguong.",
    "solution": "CREATE OR ALTER FUNCTION dbo.fnLab(@Nguong money) RETURNS TABLE AS RETURN (SELECT MaPhong,SUM(Luong) AS Tong FROM dbo.NhanVien WHERE TrangThai='ACTIVE' GROUP BY MaPhong HAVING SUM(Luong)>@Nguong);",
    "tests": [
      {
        "name": "Đối chiếu tập kết quả",
        "setup": "",
        "sql": "SELECT * FROM dbo.fnLab(8000000);",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "fnLab",
    "level": 3,
    "source": "PDF tr. 72–73 · 3.6; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Dùng RETURNS TABLE AS RETURN (SELECT …). Không hứa thứ tự bên trong hàm bảng.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "function-047",
    "skill": "function",
    "schema": "library",
    "title": "Các phiếu mượn quá hạn và còn mở",
    "prompt": "Tạo hàm bảng inline dbo.fnLab(@Moc date). Trả MaPM, MaDG, SoNgay quá hạn của các phiếu chưa trả ở @Moc.",
    "solution": "CREATE OR ALTER FUNCTION dbo.fnLab(@Moc date) RETURNS TABLE AS RETURN (SELECT MaPM,MaDG,DATEDIFF(day,HanTra,@Moc) AS SoNgay FROM dbo.PhieuMuon WHERE NgayTra IS NULL AND HanTra<@Moc);",
    "tests": [
      {
        "name": "Đối chiếu tập kết quả",
        "setup": "",
        "sql": "SELECT * FROM dbo.fnLab('20260201');",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "fnLab",
    "level": 3,
    "source": "PDF tr. 72–73 · 3.6; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Dùng RETURNS TABLE AS RETURN (SELECT …). Không hứa thứ tự bên trong hàm bảng.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "function-048",
    "skill": "function",
    "schema": "billing",
    "title": "Hóa đơn có số dư dương",
    "prompt": "Tạo hàm bảng inline dbo.fnLab(@Ma varchar(5)). Trả MaHD, ConLai của khách đúng mã và số còn trả >0.",
    "solution": "CREATE OR ALTER FUNCTION dbo.fnLab(@Ma varchar(5)) RETURNS TABLE AS RETURN (SELECT h.MaHD,h.Tong-COALESCE(p.DaThu,0) AS ConLai FROM dbo.HoaDon h OUTER APPLY(SELECT SUM(t.SoTien) DaThu FROM dbo.ThanhToan t WHERE t.MaHD=h.MaHD) p WHERE h.MaTK=@Ma AND h.Tong>COALESCE(p.DaThu,0));",
    "tests": [
      {
        "name": "Đối chiếu tập kết quả",
        "setup": "INSERT dbo.ThanhToan VALUES('T01','HD01',100,'20260301','CASH');INSERT dbo.ThanhToan VALUES('T02','HD01',200,'20260301','BANK');UPDATE dbo.HoaDon SET Tong=450 WHERE MaHD='HD01';",
        "sql": "SELECT * FROM dbo.fnLab('TK01');",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "fnLab",
    "level": 3,
    "source": "PDF tr. 72–73 · 3.6; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Dùng RETURNS TABLE AS RETURN (SELECT …). Không hứa thứ tự bên trong hàm bảng.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "function-049",
    "skill": "function",
    "schema": "warehouse",
    "title": "Danh sách kho và giá trị hàng đang có",
    "prompt": "Tạo hàm bảng inline dbo.fnLab(@Ma varchar(4)). Trả MaKho, MaHang, GiaTri trên các dòng có tồn dương tại kho @Ma.",
    "solution": "CREATE OR ALTER FUNCTION dbo.fnLab(@Ma varchar(4)) RETURNS TABLE AS RETURN (SELECT t.MaKho,t.MaHang,h.DonGia*t.SoLuong AS GiaTri FROM dbo.TonKho t JOIN dbo.Hang h ON h.MaHang=t.MaHang WHERE t.MaKho=@Ma AND t.SoLuong>0);",
    "tests": [
      {
        "name": "Đối chiếu tập kết quả",
        "setup": "",
        "sql": "SELECT * FROM dbo.fnLab('K01');",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "fnLab",
    "level": 3,
    "source": "PDF tr. 72–73 · 3.6; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Dùng RETURNS TABLE AS RETURN (SELECT …). Không hứa thứ tự bên trong hàm bảng.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "function-050",
    "skill": "function",
    "schema": "billing",
    "title": "TVF nhiều câu lệnh: thu và còn lại",
    "prompt": "Tạo dbo.fnLab(@MaHD varchar(6)) RETURNS @R TABLE (Loai varchar(10) NOT NULL, SoTien money NOT NULL). Nếu có mã, trả đúng hai dòng 'DA_THU' và 'CON_LAI'; không có hóa đơn trả tập rỗng.",
    "solution": "CREATE OR ALTER FUNCTION dbo.fnLab(@MaHD varchar(6)) RETURNS @R TABLE(Loai varchar(10) NOT NULL,SoTien money NOT NULL) AS\nBEGIN\n DECLARE @Tong money=(SELECT Tong FROM dbo.HoaDon WHERE MaHD=@MaHD);\n IF @Tong IS NOT NULL\n BEGIN\n   DECLARE @DaThu money=COALESCE((SELECT SUM(SoTien) FROM dbo.ThanhToan WHERE MaHD=@MaHD),0);\n   INSERT @R VALUES('DA_THU',@DaThu),('CON_LAI',@Tong-@DaThu);\n END;\n RETURN;\nEND;",
    "tests": [
      {
        "name": "Hai dòng",
        "setup": "INSERT dbo.ThanhToan VALUES('T01','HD01',100,'20260301','CASH');INSERT dbo.ThanhToan VALUES('T02','HD01',200,'20260301','BANK');UPDATE dbo.HoaDon SET Tong=450 WHERE MaHD='HD01';",
        "sql": "SELECT * FROM dbo.fnLab('HD01');",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "fnLab",
    "level": 3,
    "source": "PDF tr. 72–73 · 3.6; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Đọc khóa và kiểu của các bảng trước. Thử một dòng, nhiều dòng và một trường hợp biên.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "procedure-002",
    "skill": "procedure",
    "schema": "school",
    "title": "Danh sách sinh viên theo lớp",
    "prompt": "Tạo procedure dbo.uspLab @MaLop varchar(5). Trả MaSV, HoTen, TrangThai theo mã lớp; nếu NULL lấy mọi lớp, thứ tự MaSV.",
    "solution": "CREATE OR ALTER PROCEDURE dbo.uspLab @MaLop varchar(5) AS\nBEGIN\n SET NOCOUNT ON;\n SELECT MaSV,HoTen,TrangThai FROM dbo.SinhVien WHERE @MaLop IS NULL OR MaLop=@MaLop ORDER BY MaSV;\nEND;",
    "tests": [
      {
        "name": "Ca công khai",
        "setup": "",
        "sql": "EXEC dbo.uspLab 'IT01';",
        "expectError": false,
        "ordered": true
      }
    ],
    "object": "uspLab",
    "level": 2,
    "source": "PDF tr. 70–71 · 3.5; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Xác định rõ Input / Result Set / OUTPUT / RETURN và kiểm tra tác động lên bảng.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "procedure-003",
    "skill": "procedure",
    "schema": "school",
    "title": "Danh sách học phần của sinh viên",
    "prompt": "Tạo procedure dbo.uspLab @MaSV varchar(6),@Ky int. Trả MaMon,TenMon,Diem theo đúng sinh viên và kỳ, thứ tự MaMon.",
    "solution": "CREATE OR ALTER PROCEDURE dbo.uspLab @MaSV varchar(6),@Ky int AS\nBEGIN\n SET NOCOUNT ON;\n SELECT d.MaMon,m.TenMon,d.Diem FROM dbo.DangKy d JOIN dbo.Mon m ON m.MaMon=d.MaMon WHERE d.MaSV=@MaSV AND d.Ky=@Ky ORDER BY d.MaMon;\nEND;",
    "tests": [
      {
        "name": "Ca công khai",
        "setup": "",
        "sql": "EXEC dbo.uspLab 'SV01',2;",
        "expectError": false,
        "ordered": true
      }
    ],
    "object": "uspLab",
    "level": 2,
    "source": "PDF tr. 70–71 · 3.5; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Xác định rõ Input / Result Set / OUTPUT / RETURN và kiểm tra tác động lên bảng.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "procedure-004",
    "skill": "procedure",
    "schema": "school",
    "title": "Thống kê điểm theo môn và kỳ",
    "prompt": "Tạo procedure dbo.uspLab @Ky int. Trả MaMon, SoBaiCham, DiemTB tất cả môn (kể cả chưa có điểm), theo MaMon.",
    "solution": "CREATE OR ALTER PROCEDURE dbo.uspLab @Ky int AS\nBEGIN\n SET NOCOUNT ON;\n SELECT m.MaMon,COUNT(d.Diem) SoBaiCham,AVG(d.Diem) DiemTB FROM dbo.Mon m LEFT JOIN dbo.DangKy d ON d.MaMon=m.MaMon AND d.Ky=@Ky GROUP BY m.MaMon ORDER BY m.MaMon;\nEND;",
    "tests": [
      {
        "name": "Ca công khai",
        "setup": "",
        "sql": "EXEC dbo.uspLab 2;",
        "expectError": false,
        "ordered": true
      }
    ],
    "object": "uspLab",
    "level": 2,
    "source": "PDF tr. 70–71 · 3.5; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Xác định rõ Input / Result Set / OUTPUT / RETURN và kiểm tra tác động lên bảng.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "procedure-005",
    "skill": "procedure",
    "schema": "school",
    "title": "Liệt kê sinh viên chưa có điểm",
    "prompt": "Tạo procedure dbo.uspLab @Ky int = 2. Trả MaSV, HoTen của người có đăng ký nhưng ít nhất một môn kỳ đó chưa có điểm. Thứ tự MaSV.",
    "solution": "CREATE OR ALTER PROCEDURE dbo.uspLab @Ky int = 2 AS\nBEGIN\n SET NOCOUNT ON;\n SELECT s.MaSV,s.HoTen FROM dbo.SinhVien s WHERE EXISTS(SELECT 1 FROM dbo.DangKy d WHERE d.MaSV=s.MaSV AND d.Ky=@Ky AND d.Diem IS NULL) ORDER BY MaSV;\nEND;",
    "tests": [
      {
        "name": "Ca công khai",
        "setup": "",
        "sql": "EXEC dbo.uspLab ;",
        "expectError": false,
        "ordered": true
      }
    ],
    "object": "uspLab",
    "level": 2,
    "source": "PDF tr. 70–71 · 3.5; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Xác định rõ Input / Result Set / OUTPUT / RETURN và kiểm tra tác động lên bảng.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "procedure-006",
    "skill": "procedure",
    "schema": "sales",
    "title": "Tìm nhà cung cấp theo tỉnh",
    "prompt": "Tạo procedure dbo.uspLab @Vung nvarchar(50). Trả SuppID, SuppName nơi SuppAddress=@Vung; nếu @Vung NULL thì lấy đúng các dòng địa chỉ NULL.",
    "solution": "CREATE OR ALTER PROCEDURE dbo.uspLab @Vung nvarchar(50) AS\nBEGIN\n SET NOCOUNT ON;\n SELECT SuppID,SuppName FROM dbo.tblSupplier WHERE SuppAddress=@Vung OR (SuppAddress IS NULL AND @Vung IS NULL) ORDER BY SuppID;\nEND;",
    "tests": [
      {
        "name": "Ca công khai",
        "setup": "",
        "sql": "EXEC dbo.uspLab N'Đà Nẵng';",
        "expectError": false,
        "ordered": true
      }
    ],
    "object": "uspLab",
    "level": 2,
    "source": "PDF tr. 70–71 · 3.5; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Xác định rõ Input / Result Set / OUTPUT / RETURN và kiểm tra tác động lên bảng.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "procedure-007",
    "skill": "procedure",
    "schema": "sales",
    "title": "Sản phẩm bán chạy theo khoảng thời gian",
    "prompt": "Tạo procedure dbo.uspLab @BD date,@KT date,@Top int = 3. Trả TOP (@Top) ProductID, SoLuong trong [BD,KT). Hòa thì ProductID tăng.",
    "solution": "CREATE OR ALTER PROCEDURE dbo.uspLab @BD date,@KT date,@Top int = 3 AS\nBEGIN\n SET NOCOUNT ON;\n SELECT TOP(@Top) d.ProductID,SUM(d.QtyOrdered) AS SoLuong FROM dbo.tblOrderInvoiceDetail d JOIN dbo.tblOrderInvoice h ON h.OrderID=d.OrderID WHERE h.OrderDate>=@BD AND h.OrderDate<@KT GROUP BY d.ProductID ORDER BY SUM(d.QtyOrdered) DESC,d.ProductID;\nEND;",
    "tests": [
      {
        "name": "Ca công khai",
        "setup": "INSERT dbo.tblOrderInvoiceDetail VALUES('O000001','P000001',2,5000),('O000001','P000002',3,19500),('O000002','P000001',4,10000);",
        "sql": "EXEC dbo.uspLab '20260101','20260301',2;",
        "expectError": false,
        "ordered": true
      }
    ],
    "object": "uspLab",
    "level": 2,
    "source": "PDF tr. 70–71 · 3.5; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Xác định rõ Input / Result Set / OUTPUT / RETURN và kiểm tra tác động lên bảng.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "procedure-008",
    "skill": "procedure",
    "schema": "sales",
    "title": "Doanh thu từng tháng có bán",
    "prompt": "Tạo procedure dbo.uspLab @Nam int. Trả tháng Thang, DoanhThu từ Amount, chỉ tháng có dòng. Thứ tự tháng.",
    "solution": "CREATE OR ALTER PROCEDURE dbo.uspLab @Nam int AS\nBEGIN\n SET NOCOUNT ON;\n SELECT MONTH(h.OrderDate) Thang,SUM(d.Amount) DoanhThu FROM dbo.tblOrderInvoice h JOIN dbo.tblOrderInvoiceDetail d ON d.OrderID=h.OrderID WHERE YEAR(h.OrderDate)=@Nam GROUP BY MONTH(h.OrderDate) ORDER BY Thang;\nEND;",
    "tests": [
      {
        "name": "Ca công khai",
        "setup": "INSERT dbo.tblOrderInvoiceDetail VALUES('O000001','P000001',2,5000),('O000001','P000002',3,19500),('O000002','P000001',4,10000);",
        "sql": "EXEC dbo.uspLab 2026;",
        "expectError": false,
        "ordered": true
      }
    ],
    "object": "uspLab",
    "level": 2,
    "source": "PDF tr. 70–71 · 3.5; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Xác định rõ Input / Result Set / OUTPUT / RETURN và kiểm tra tác động lên bảng.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "procedure-009",
    "skill": "procedure",
    "schema": "sales",
    "title": "Sản phẩm không bán trong quý đã chọn",
    "prompt": "Tạo procedure dbo.uspLab @Nam int,@Quy int. Trả ProductID,ProductName cho sản phẩm không có chi tiết bán trong quý/năm. Thứ tự mã.",
    "solution": "CREATE OR ALTER PROCEDURE dbo.uspLab @Nam int,@Quy int AS\nBEGIN\n SET NOCOUNT ON;\n SELECT p.ProductID,p.ProductName FROM dbo.tblProduct p WHERE NOT EXISTS(SELECT 1 FROM dbo.tblOrderInvoiceDetail d JOIN dbo.tblOrderInvoice h ON h.OrderID=d.OrderID WHERE d.ProductID=p.ProductID AND YEAR(h.OrderDate)=@Nam AND DATEPART(quarter,h.OrderDate)=@Quy) ORDER BY p.ProductID;\nEND;",
    "tests": [
      {
        "name": "Ca công khai",
        "setup": "INSERT dbo.tblOrderInvoiceDetail VALUES('O000001','P000001',2,5000),('O000001','P000002',3,19500),('O000002','P000001',4,10000);",
        "sql": "EXEC dbo.uspLab 2026,1;",
        "expectError": false,
        "ordered": true
      }
    ],
    "object": "uspLab",
    "level": 2,
    "source": "PDF tr. 70–71 · 3.5; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Xác định rõ Input / Result Set / OUTPUT / RETURN và kiểm tra tác động lên bảng.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "procedure-010",
    "skill": "procedure",
    "schema": "hr",
    "title": "Tìm nhân viên chứa một cụm từ",
    "prompt": "Tạo procedure dbo.uspLab @Tu nvarchar(60). Dùng CHARINDEX tìm theo tên; % và _ là ký tự thường. Trả MaNV, TenNV, MaPhong, thứ tự MaNV; NULL trả rỗng.",
    "solution": "CREATE OR ALTER PROCEDURE dbo.uspLab @Tu nvarchar(60) AS\nBEGIN\n SET NOCOUNT ON;\n SELECT MaNV,TenNV,MaPhong FROM dbo.NhanVien WHERE CHARINDEX(@Tu,TenNV)>0 ORDER BY MaNV;\nEND;",
    "tests": [
      {
        "name": "Ca công khai",
        "setup": "",
        "sql": "EXEC dbo.uspLab N'An';",
        "expectError": false,
        "ordered": true
      }
    ],
    "object": "uspLab",
    "level": 2,
    "source": "PDF tr. 70–71 · 3.5; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Xác định rõ Input / Result Set / OUTPUT / RETURN và kiểm tra tác động lên bảng.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "procedure-011",
    "skill": "procedure",
    "schema": "hr",
    "title": "Chi phí nhân sự tổng hợp theo phòng",
    "prompt": "Tạo procedure dbo.uspLab @Min money = 0. Trả MaPhong,TongLuong ACTIVE theo từng phòng nếu tổng >= @Min, kể cả phòng trống khi ngưỡng 0. Thứ tự mã.",
    "solution": "CREATE OR ALTER PROCEDURE dbo.uspLab @Min money = 0 AS\nBEGIN\n SET NOCOUNT ON;\n SELECT p.MaPhong,COALESCE(SUM(n.Luong),0) TongLuong FROM dbo.Phong p LEFT JOIN dbo.NhanVien n ON n.MaPhong=p.MaPhong AND n.TrangThai='ACTIVE' GROUP BY p.MaPhong HAVING COALESCE(SUM(n.Luong),0)>=@Min ORDER BY p.MaPhong;\nEND;",
    "tests": [
      {
        "name": "Ca công khai",
        "setup": "",
        "sql": "EXEC dbo.uspLab 8000000;",
        "expectError": false,
        "ordered": true
      }
    ],
    "object": "uspLab",
    "level": 2,
    "source": "PDF tr. 70–71 · 3.5; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Xác định rõ Input / Result Set / OUTPUT / RETURN và kiểm tra tác động lên bảng.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "procedure-012",
    "skill": "procedure",
    "schema": "hr",
    "title": "Tổng hợp giờ xếp theo nhân viên",
    "prompt": "Tạo procedure dbo.uspLab @BD date,@KT date. Trả MaNV, GioThuong, GioThem từ bảng công trong khoảng bao hai đầu. Tất cả nhân viên, 0 nếu thiếu. Thứ tự MaNV.",
    "solution": "CREATE OR ALTER PROCEDURE dbo.uspLab @BD date,@KT date AS\nBEGIN\n SET NOCOUNT ON;\n SELECT n.MaNV,COALESCE(SUM(c.GioThuong),0) GioThuong,COALESCE(SUM(c.GioThem),0) GioThem FROM dbo.NhanVien n LEFT JOIN dbo.ChamCong c ON n.MaNV=c.MaNV AND c.Ngay BETWEEN @BD AND @KT GROUP BY n.MaNV ORDER BY n.MaNV;\nEND;",
    "tests": [
      {
        "name": "Ca công khai",
        "setup": "",
        "sql": "EXEC dbo.uspLab '20260101','20260105';",
        "expectError": false,
        "ordered": true
      }
    ],
    "object": "uspLab",
    "level": 2,
    "source": "PDF tr. 70–71 · 3.5; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Xác định rõ Input / Result Set / OUTPUT / RETURN và kiểm tra tác động lên bảng.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "procedure-013",
    "skill": "procedure",
    "schema": "library",
    "title": "Phiếu mượn đang quá hạn",
    "prompt": "Tạo procedure dbo.uspLab @Moc date. Trả MaPM,MaDG,QuaNgay; ưu tiên quá nhiều ngày trước, hòa theo mã.",
    "solution": "CREATE OR ALTER PROCEDURE dbo.uspLab @Moc date AS\nBEGIN\n SET NOCOUNT ON;\n SELECT MaPM,MaDG,DATEDIFF(day,HanTra,@Moc) QuaNgay FROM dbo.PhieuMuon WHERE NgayTra IS NULL AND HanTra<@Moc ORDER BY QuaNgay DESC,MaPM;\nEND;",
    "tests": [
      {
        "name": "Ca công khai",
        "setup": "",
        "sql": "EXEC dbo.uspLab '20260202';",
        "expectError": false,
        "ordered": true
      }
    ],
    "object": "uspLab",
    "level": 2,
    "source": "PDF tr. 70–71 · 3.5; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Xác định rõ Input / Result Set / OUTPUT / RETURN và kiểm tra tác động lên bảng.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "procedure-014",
    "skill": "procedure",
    "schema": "library",
    "title": "Lịch sử độc giả với đầu sách",
    "prompt": "Tạo procedure dbo.uspLab @MaDG varchar(6). Trả MaPM,TuaSach,NgayMuon,NgayTra, theo NgayMuon rồi MaPM.",
    "solution": "CREATE OR ALTER PROCEDURE dbo.uspLab @MaDG varchar(6) AS\nBEGIN\n SET NOCOUNT ON;\n SELECT m.MaPM,s.TuaSach,m.NgayMuon,m.NgayTra FROM dbo.PhieuMuon m JOIN dbo.BanSao b ON b.MaBan=m.MaBan JOIN dbo.Sach s ON s.MaSach=b.MaSach WHERE m.MaDG=@MaDG ORDER BY m.NgayMuon,m.MaPM;\nEND;",
    "tests": [
      {
        "name": "Ca công khai",
        "setup": "",
        "sql": "EXEC dbo.uspLab 'DG01';",
        "expectError": false,
        "ordered": true
      }
    ],
    "object": "uspLab",
    "level": 2,
    "source": "PDF tr. 70–71 · 3.5; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Xác định rõ Input / Result Set / OUTPUT / RETURN và kiểm tra tác động lên bảng.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "procedure-015",
    "skill": "procedure",
    "schema": "billing",
    "title": "Doanh số theo kênh thanh toán",
    "prompt": "Tạo procedure dbo.uspLab @Dau date,@Cuoi date. Trả Kenh,Tong,SoLan các giao dịch trong [Dau,Cuoi). Thứ tự Kenh.",
    "solution": "CREATE OR ALTER PROCEDURE dbo.uspLab @Dau date,@Cuoi date AS\nBEGIN\n SET NOCOUNT ON;\n SELECT Kenh,SUM(SoTien) Tong,COUNT(*) SoLan FROM dbo.ThanhToan WHERE NgayTT>=@Dau AND NgayTT<@Cuoi GROUP BY Kenh ORDER BY Kenh;\nEND;",
    "tests": [
      {
        "name": "Ca công khai",
        "setup": "INSERT dbo.ThanhToan VALUES('T01','HD01',100,'20260301','CASH');INSERT dbo.ThanhToan VALUES('T02','HD01',200,'20260301','BANK');",
        "sql": "EXEC dbo.uspLab '20260301','20260302';",
        "expectError": false,
        "ordered": true
      }
    ],
    "object": "uspLab",
    "level": 2,
    "source": "PDF tr. 70–71 · 3.5; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Xác định rõ Input / Result Set / OUTPUT / RETURN và kiểm tra tác động lên bảng.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "procedure-016",
    "skill": "procedure",
    "schema": "warehouse",
    "title": "Liệt kê kho hết hàng",
    "prompt": "Tạo procedure dbo.uspLab @MaHang varchar(4). Trả MaKho,TenKho của kho có SoLuong=0 cho mã hàng, theo MaKho.",
    "solution": "CREATE OR ALTER PROCEDURE dbo.uspLab @MaHang varchar(4) AS\nBEGIN\n SET NOCOUNT ON;\n SELECT k.MaKho,k.TenKho FROM dbo.Kho k JOIN dbo.TonKho t ON t.MaKho=k.MaKho WHERE t.MaHang=@MaHang AND t.SoLuong=0 ORDER BY k.MaKho;\nEND;",
    "tests": [
      {
        "name": "Ca công khai",
        "setup": "",
        "sql": "EXEC dbo.uspLab 'H02';",
        "expectError": false,
        "ordered": true
      }
    ],
    "object": "uspLab",
    "level": 2,
    "source": "PDF tr. 70–71 · 3.5; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Xác định rõ Input / Result Set / OUTPUT / RETURN và kiểm tra tác động lên bảng.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "procedure-017",
    "skill": "procedure",
    "schema": "warehouse",
    "title": "Đề xuất nhập bù theo kho",
    "prompt": "Tạo procedure dbo.uspLab @MaKho varchar(4). Trả MaHang,CanNhap= Nguong−SoLuong nếu thiếu ở kho được chọn. Thứ tự MaHang.",
    "solution": "CREATE OR ALTER PROCEDURE dbo.uspLab @MaKho varchar(4) AS\nBEGIN\n SET NOCOUNT ON;\n SELECT MaHang,Nguong-SoLuong CanNhap FROM dbo.TonKho WHERE MaKho=@MaKho AND SoLuong<Nguong ORDER BY MaHang;\nEND;",
    "tests": [
      {
        "name": "Ca công khai",
        "setup": "",
        "sql": "EXEC dbo.uspLab 'K02';",
        "expectError": false,
        "ordered": true
      }
    ],
    "object": "uspLab",
    "level": 2,
    "source": "PDF tr. 70–71 · 3.5; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Xác định rõ Input / Result Set / OUTPUT / RETURN và kiểm tra tác động lên bảng.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "procedure-018",
    "skill": "procedure",
    "schema": "school",
    "title": "Sĩ số trả qua OUTPUT",
    "prompt": "Tạo procedure dbo.uspLab @Lop varchar(5),@So int OUTPUT. Gán @So bằng số sinh viên thực trong lớp, kể cả PAUSED; 0 nếu không có.",
    "solution": "CREATE OR ALTER PROCEDURE dbo.uspLab @Lop varchar(5),@So int OUTPUT AS\nBEGIN\n SET NOCOUNT ON;\n SELECT @So=COUNT(*) FROM dbo.SinhVien WHERE MaLop=@Lop;\nEND;",
    "tests": [
      {
        "name": "Ca công khai",
        "setup": "",
        "sql": "DECLARE @n int; EXEC dbo.uspLab 'IT01',@n OUTPUT; SELECT @n AS So;",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "uspLab",
    "level": 3,
    "source": "PDF tr. 70–71 · 3.5; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Xác định rõ Input / Result Set / OUTPUT / RETURN và kiểm tra tác động lên bảng.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "procedure-019",
    "skill": "procedure",
    "schema": "school",
    "title": "Hai OUTPUT: số đăng ký và số đã có điểm",
    "prompt": "Tạo procedure dbo.uspLab @Ma varchar(6),@Ky int,@SoDK int OUTPUT,@DaCham int OUTPUT. Gán cả hai số (0 nếu không có).",
    "solution": "CREATE OR ALTER PROCEDURE dbo.uspLab @Ma varchar(6),@Ky int,@SoDK int OUTPUT,@DaCham int OUTPUT AS\nBEGIN\n SET NOCOUNT ON;\n SELECT @SoDK=COUNT(*),@DaCham=COUNT(Diem) FROM dbo.DangKy WHERE MaSV=@Ma AND Ky=@Ky;\nEND;",
    "tests": [
      {
        "name": "Ca công khai",
        "setup": "",
        "sql": "DECLARE @a int,@b int; EXEC dbo.uspLab 'SV01',2,@a OUTPUT,@b OUTPUT; SELECT @a AS SoDK,@b AS DaCham;",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "uspLab",
    "level": 3,
    "source": "PDF tr. 70–71 · 3.5; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Xác định rõ Input / Result Set / OUTPUT / RETURN và kiểm tra tác động lên bảng.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "procedure-020",
    "skill": "procedure",
    "schema": "sales",
    "title": "Đếm chi tiết và số tiền phiếu nhập",
    "prompt": "Tạo procedure dbo.uspLab @Rep char(7),@SoDong int OUTPUT,@Tong money OUTPUT. Đếm dòng và cộng QtyReceipted*RepPrice; số 0 khi phiếu không có chi tiết.",
    "solution": "CREATE OR ALTER PROCEDURE dbo.uspLab @Rep char(7),@SoDong int OUTPUT,@Tong money OUTPUT AS\nBEGIN\n SET NOCOUNT ON;\n SELECT @SoDong=COUNT(*),@Tong=COALESCE(SUM(QtyReceipted*RepPrice),0) FROM dbo.tblReceiptNoteDetail WHERE RepID=@Rep;\nEND;",
    "tests": [
      {
        "name": "Ca công khai",
        "setup": "INSERT dbo.tblReceiptNoteDetail VALUES('R000001','P000001',5,500);",
        "sql": "DECLARE @n int,@t money; EXEC dbo.uspLab 'R000001',@n OUTPUT,@t OUTPUT; SELECT @n AS SoDong,@t AS Tong;",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "uspLab",
    "level": 3,
    "source": "PDF tr. 70–71 · 3.5; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Xác định rõ Input / Result Set / OUTPUT / RETURN và kiểm tra tác động lên bảng.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "procedure-021",
    "skill": "procedure",
    "schema": "library",
    "title": "Trả mã trạng thái cho lượt mượn",
    "prompt": "Tạo procedure dbo.uspLab @Ma varchar(7). RETURN 2 nếu không có, 1 nếu đã trả, 0 nếu đang mở. Không trả result set.",
    "solution": "CREATE OR ALTER PROCEDURE dbo.uspLab @Ma varchar(7) AS\nBEGIN\n SET NOCOUNT ON;\n IF NOT EXISTS(SELECT 1 FROM dbo.PhieuMuon WHERE MaPM=@Ma) RETURN 2; IF EXISTS(SELECT 1 FROM dbo.PhieuMuon WHERE MaPM=@Ma AND NgayTra IS NOT NULL) RETURN 1; RETURN 0;\nEND;",
    "tests": [
      {
        "name": "Ca công khai",
        "setup": "",
        "sql": "DECLARE @r int; EXEC @r=dbo.uspLab 'L01'; SELECT @r AS TrangThai;",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "uspLab",
    "level": 3,
    "source": "PDF tr. 70–71 · 3.5; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Xác định rõ Input / Result Set / OUTPUT / RETURN và kiểm tra tác động lên bảng.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "procedure-022",
    "skill": "procedure",
    "schema": "billing",
    "title": "OUTPUT số dư và RETURN tồn tại",
    "prompt": "Tạo procedure dbo.uspLab @Ma char(6),@Du money OUTPUT. Khi hóa đơn có, tính Tong trừ tổng đã thu và RETURN 0; không có thì đặt NULL và RETURN 9.",
    "solution": "CREATE OR ALTER PROCEDURE dbo.uspLab @Ma char(6),@Du money OUTPUT AS\nBEGIN\n SET NOCOUNT ON;\n SET @Du=NULL; IF NOT EXISTS(SELECT 1 FROM dbo.HoaDon WHERE MaHD=@Ma) RETURN 9; SELECT @Du=h.Tong-COALESCE((SELECT SUM(t.SoTien) FROM dbo.ThanhToan t WHERE t.MaHD=h.MaHD),0) FROM dbo.HoaDon h WHERE h.MaHD=@Ma; RETURN 0;\nEND;",
    "tests": [
      {
        "name": "Ca công khai",
        "setup": "INSERT dbo.ThanhToan VALUES('T01','HD01',100,'20260301','CASH');INSERT dbo.ThanhToan VALUES('T02','HD01',200,'20260301','BANK');UPDATE dbo.HoaDon SET Tong=350 WHERE MaHD='HD01';",
        "sql": "DECLARE @r int,@x money; EXEC @r=dbo.uspLab 'HD01',@x OUTPUT; SELECT @r AS Ma,@x AS Du;",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "uspLab",
    "level": 3,
    "source": "PDF tr. 70–71 · 3.5; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Xác định rõ Input / Result Set / OUTPUT / RETURN và kiểm tra tác động lên bảng.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "procedure-023",
    "skill": "procedure",
    "schema": "warehouse",
    "title": "Lấy tồn của khóa ghép qua OUTPUT",
    "prompt": "Tạo procedure dbo.uspLab @MaKho varchar(4),@MaHang varchar(4),@Ton int OUTPUT. Không có cặp thì xóa giá trị OUTPUT về NULL, không nhầm với tồn 0.",
    "solution": "CREATE OR ALTER PROCEDURE dbo.uspLab @MaKho varchar(4),@MaHang varchar(4),@Ton int OUTPUT AS\nBEGIN\n SET NOCOUNT ON;\n SET @Ton=NULL; SELECT @Ton=SoLuong FROM dbo.TonKho WHERE MaKho=@MaKho AND MaHang=@MaHang;\nEND;",
    "tests": [
      {
        "name": "Ca công khai",
        "setup": "",
        "sql": "DECLARE @n int=77; EXEC dbo.uspLab 'K02','H02',@n OUTPUT; SELECT @n AS Ton;",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "uspLab",
    "level": 3,
    "source": "PDF tr. 70–71 · 3.5; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Xác định rõ Input / Result Set / OUTPUT / RETURN và kiểm tra tác động lên bảng.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "procedure-024",
    "skill": "procedure",
    "schema": "hr",
    "title": "Mức lương thấp nhất và cao nhất",
    "prompt": "Tạo procedure dbo.uspLab @MaPhong varchar(5),@Min money OUTPUT,@Max money OUTPUT. Lấy MIN và MAX lương của phòng; nếu không có dòng cả hai NULL.",
    "solution": "CREATE OR ALTER PROCEDURE dbo.uspLab @MaPhong varchar(5),@Min money OUTPUT,@Max money OUTPUT AS\nBEGIN\n SET NOCOUNT ON;\n SELECT @Min=MIN(Luong),@Max=MAX(Luong) FROM dbo.NhanVien WHERE MaPhong=@MaPhong;\nEND;",
    "tests": [
      {
        "name": "Ca công khai",
        "setup": "",
        "sql": "DECLARE @a money,@b money; EXEC dbo.uspLab 'DEV',@a OUTPUT,@b OUTPUT; SELECT @a AS ThapNhat,@b AS CaoNhat;",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "uspLab",
    "level": 3,
    "source": "PDF tr. 70–71 · 3.5; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Xác định rõ Input / Result Set / OUTPUT / RETURN và kiểm tra tác động lên bảng.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "procedure-025",
    "skill": "procedure",
    "schema": "sales",
    "title": "OUTPUT giá hiện tại và tên sản phẩm",
    "prompt": "Tạo procedure dbo.uspLab @Ma char(7),@Ten nvarchar(80) OUTPUT,@Gia money OUTPUT. Gán cả hai; không thấy mã thì đặt cả hai NULL.",
    "solution": "CREATE OR ALTER PROCEDURE dbo.uspLab @Ma char(7),@Ten nvarchar(80) OUTPUT,@Gia money OUTPUT AS\nBEGIN\n SET NOCOUNT ON;\n SET @Ten=NULL; SET @Gia=NULL; SELECT @Ten=ProductName,@Gia=UnitPrice FROM dbo.tblProduct WHERE ProductID=@Ma;\nEND;",
    "tests": [
      {
        "name": "Ca công khai",
        "setup": "",
        "sql": "DECLARE @n nvarchar(80),@g money; EXEC dbo.uspLab 'P000001',@n OUTPUT,@g OUTPUT; SELECT @n AS Ten,@g AS Gia;",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "uspLab",
    "level": 3,
    "source": "PDF tr. 70–71 · 3.5; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Xác định rõ Input / Result Set / OUTPUT / RETURN và kiểm tra tác động lên bảng.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "procedure-026",
    "skill": "procedure",
    "schema": "school",
    "title": "Thêm sinh viên nếu mã chưa có",
    "prompt": "Tạo procedure dbo.uspLab @Ma varchar(6),@Ten nvarchar(60),@Lop varchar(5). Chỉ thêm nếu chưa trùng; dùng các DEFAULT. Trùng thì không thay đổi gì.",
    "solution": "CREATE OR ALTER PROCEDURE dbo.uspLab @Ma varchar(6),@Ten nvarchar(60),@Lop varchar(5) AS\nBEGIN\n SET NOCOUNT ON;\n IF NOT EXISTS(SELECT 1 FROM dbo.SinhVien WHERE MaSV=@Ma) INSERT dbo.SinhVien(MaSV,HoTen,MaLop) VALUES(@Ma,@Ten,@Lop);\nEND;",
    "tests": [
      {
        "name": "Ca công khai",
        "setup": "",
        "sql": "EXEC dbo.uspLab 'SV04',N'Duy','IT02';",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "uspLab",
    "level": 2,
    "source": "PDF tr. 70–71 · 3.5; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Xác định rõ Input / Result Set / OUTPUT / RETURN và kiểm tra tác động lên bảng.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "procedure-027",
    "skill": "procedure",
    "schema": "school",
    "title": "Đổi lớp và giữ thông tin cá nhân",
    "prompt": "Tạo procedure dbo.uspLab @Ma varchar(6),@Lop varchar(5). Cập nhật đúng một mã, lớp đích phải tồn tại; nếu không có thì bỏ qua.",
    "solution": "CREATE OR ALTER PROCEDURE dbo.uspLab @Ma varchar(6),@Lop varchar(5) AS\nBEGIN\n SET NOCOUNT ON;\n UPDATE s SET MaLop=@Lop FROM dbo.SinhVien s WHERE s.MaSV=@Ma AND EXISTS(SELECT 1 FROM dbo.Lop WHERE MaLop=@Lop);\nEND;",
    "tests": [
      {
        "name": "Ca công khai",
        "setup": "",
        "sql": "EXEC dbo.uspLab 'SV01','IT02';",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "uspLab",
    "level": 2,
    "source": "PDF tr. 70–71 · 3.5; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Xác định rõ Input / Result Set / OUTPUT / RETURN và kiểm tra tác động lên bảng.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "procedure-028",
    "skill": "procedure",
    "schema": "school",
    "title": "Chấm điểm đúng khóa ghép",
    "prompt": "Tạo procedure dbo.uspLab @Ma varchar(6),@Mon varchar(6),@Ky int,@Diem decimal(4,2). Chỉ sửa đúng bộ khóa; chấp nhận NULL, bỏ qua điểm ngoài 0–10.",
    "solution": "CREATE OR ALTER PROCEDURE dbo.uspLab @Ma varchar(6),@Mon varchar(6),@Ky int,@Diem decimal(4,2) AS\nBEGIN\n SET NOCOUNT ON;\n IF @Diem IS NULL OR @Diem BETWEEN 0 AND 10 UPDATE dbo.DangKy SET Diem=@Diem WHERE MaSV=@Ma AND MaMon=@Mon AND Ky=@Ky;\nEND;",
    "tests": [
      {
        "name": "Ca công khai",
        "setup": "",
        "sql": "EXEC dbo.uspLab 'SV01','SQL2',2,8.25;",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "uspLab",
    "level": 2,
    "source": "PDF tr. 70–71 · 3.5; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Xác định rõ Input / Result Set / OUTPUT / RETURN và kiểm tra tác động lên bảng.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "procedure-029",
    "skill": "procedure",
    "schema": "school",
    "title": "Hủy toàn bộ đăng ký chưa chấm ở một kỳ",
    "prompt": "Tạo procedure dbo.uspLab @Ma varchar(6),@Ky tinyint. Xóa đúng sinh viên và kỳ, chỉ dòng Diem NULL.",
    "solution": "CREATE OR ALTER PROCEDURE dbo.uspLab @Ma varchar(6),@Ky tinyint AS\nBEGIN\n SET NOCOUNT ON;\n DELETE dbo.DangKy WHERE MaSV=@Ma AND Ky=@Ky AND Diem IS NULL;\nEND;",
    "tests": [
      {
        "name": "Ca công khai",
        "setup": "",
        "sql": "EXEC dbo.uspLab 'SV01',2;",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "uspLab",
    "level": 2,
    "source": "PDF tr. 70–71 · 3.5; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Xác định rõ Input / Result Set / OUTPUT / RETURN và kiểm tra tác động lên bảng.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "procedure-030",
    "skill": "procedure",
    "schema": "school",
    "title": "Cấp học bổng một lần mỗi kỳ",
    "prompt": "Tạo procedure dbo.uspLab @Ma varchar(6),@Ky tinyint,@Tien decimal(14,2). Thêm nếu chưa cấp, tiền dương và có điểm >=8 kỳ đó; LyDo là Khuyến học.",
    "solution": "CREATE OR ALTER PROCEDURE dbo.uspLab @Ma varchar(6),@Ky tinyint,@Tien decimal(14,2) AS\nBEGIN\n SET NOCOUNT ON;\n IF @Tien>0 AND EXISTS(SELECT 1 FROM dbo.DangKy WHERE MaSV=@Ma AND Ky=@Ky AND Diem>=8) AND NOT EXISTS(SELECT 1 FROM dbo.HocBong WHERE MaSV=@Ma AND Ky=@Ky) INSERT dbo.HocBong VALUES(@Ma,@Ky,@Tien,N'Khuyến học');\nEND;",
    "tests": [
      {
        "name": "Ca công khai",
        "setup": "",
        "sql": "EXEC dbo.uspLab 'SV01',1,500000;",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "uspLab",
    "level": 2,
    "source": "PDF tr. 70–71 · 3.5; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Xác định rõ Input / Result Set / OUTPUT / RETURN và kiểm tra tác động lên bảng.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "procedure-031",
    "skill": "procedure",
    "schema": "sales",
    "title": "Thêm sản phẩm với giá và tồn hợp lệ",
    "prompt": "Tạo procedure dbo.uspLab @ID char(7),@Ten nvarchar(80),@Gia money,@Ton int = 0. Không thêm khi mã trùng, giá <=0 hoặc tồn âm; dùng ngưỡng mặc định.",
    "solution": "CREATE OR ALTER PROCEDURE dbo.uspLab @ID char(7),@Ten nvarchar(80),@Gia money,@Ton int = 0 AS\nBEGIN\n SET NOCOUNT ON;\n IF @Gia>0 AND @Ton>=0 AND NOT EXISTS(SELECT 1 FROM dbo.tblProduct WHERE ProductID=@ID) INSERT dbo.tblProduct(ProductID,ProductName,UnitPrice,QtyOnHand) VALUES(@ID,@Ten,@Gia,@Ton);\nEND;",
    "tests": [
      {
        "name": "Ca công khai",
        "setup": "",
        "sql": "EXEC dbo.uspLab 'P000004',N'Giấy',6000;",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "uspLab",
    "level": 2,
    "source": "PDF tr. 70–71 · 3.5; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Xác định rõ Input / Result Set / OUTPUT / RETURN và kiểm tra tác động lên bảng.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "procedure-032",
    "skill": "procedure",
    "schema": "sales",
    "title": "Thêm nhà cung cấp, giữ DEFAULT",
    "prompt": "Tạo procedure dbo.uspLab @Id char(6),@Ten nvarchar(50),@Tel varchar(11). Không chèn khi mã hoặc số điện thoại đã tồn tại. Dùng địa chỉ mặc định.",
    "solution": "CREATE OR ALTER PROCEDURE dbo.uspLab @Id char(6),@Ten nvarchar(50),@Tel varchar(11) AS\nBEGIN\n SET NOCOUNT ON;\n IF NOT EXISTS(SELECT 1 FROM dbo.tblSupplier WHERE SuppID=@Id OR TelNo=@Tel) INSERT dbo.tblSupplier(SuppID,SuppName,TelNo) VALUES(@Id,@Ten,@Tel);\nEND;",
    "tests": [
      {
        "name": "Ca công khai",
        "setup": "",
        "sql": "EXEC dbo.uspLab 'S00002',N'Hải Vân','0900000002';",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "uspLab",
    "level": 2,
    "source": "PDF tr. 70–71 · 3.5; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Xác định rõ Input / Result Set / OUTPUT / RETURN và kiểm tra tác động lên bảng.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "procedure-033",
    "skill": "procedure",
    "schema": "sales",
    "title": "Cập nhật giá chỉ ở một mã",
    "prompt": "Tạo procedure dbo.uspLab @Ma char(7),@Gia money. Nếu @Gia dương, cập nhật UnitPrice của đúng sản phẩm; ngược lại không thay đổi.",
    "solution": "CREATE OR ALTER PROCEDURE dbo.uspLab @Ma char(7),@Gia money AS\nBEGIN\n SET NOCOUNT ON;\n IF @Gia>0 UPDATE dbo.tblProduct SET UnitPrice=@Gia WHERE ProductID=@Ma;\nEND;",
    "tests": [
      {
        "name": "Ca công khai",
        "setup": "",
        "sql": "EXEC dbo.uspLab 'P000002',7100;",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "uspLab",
    "level": 2,
    "source": "PDF tr. 70–71 · 3.5; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Xác định rõ Input / Result Set / OUTPUT / RETURN và kiểm tra tác động lên bảng.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "procedure-034",
    "skill": "procedure",
    "schema": "sales",
    "title": "Đánh dấu đơn đã giao",
    "prompt": "Tạo procedure dbo.uspLab @Ma char(7),@Ngay date. Chỉ đánh dấu nếu ngày không trước ngày đặt; cập nhật DelDate và DelStatusReceived=1.",
    "solution": "CREATE OR ALTER PROCEDURE dbo.uspLab @Ma char(7),@Ngay date AS\nBEGIN\n SET NOCOUNT ON;\n UPDATE dbo.tblOrderInvoice SET DelDate=@Ngay,DelStatusReceived=1 WHERE OrderID=@Ma AND @Ngay>=OrderDate;\nEND;",
    "tests": [
      {
        "name": "Ca công khai",
        "setup": "",
        "sql": "EXEC dbo.uspLab 'O000002','20260203';",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "uspLab",
    "level": 2,
    "source": "PDF tr. 70–71 · 3.5; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Xác định rõ Input / Result Set / OUTPUT / RETURN và kiểm tra tác động lên bảng.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "procedure-035",
    "skill": "procedure",
    "schema": "sales",
    "title": "Xóa sản phẩm không còn tồn và không tham chiếu",
    "prompt": "Tạo procedure dbo.uspLab @Ma char(7). Chỉ xóa đúng mã tồn 0, chưa có ở chi tiết nhập hoặc bán.",
    "solution": "CREATE OR ALTER PROCEDURE dbo.uspLab @Ma char(7) AS\nBEGIN\n SET NOCOUNT ON;\n DELETE p FROM dbo.tblProduct p WHERE p.ProductID=@Ma AND p.QtyOnHand=0 AND NOT EXISTS(SELECT 1 FROM dbo.tblReceiptNoteDetail r WHERE r.ProductID=p.ProductID) AND NOT EXISTS(SELECT 1 FROM dbo.tblOrderInvoiceDetail d WHERE d.ProductID=p.ProductID);\nEND;",
    "tests": [
      {
        "name": "Ca công khai",
        "setup": "",
        "sql": "EXEC dbo.uspLab 'P000003';",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "uspLab",
    "level": 2,
    "source": "PDF tr. 70–71 · 3.5; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Xác định rõ Input / Result Set / OUTPUT / RETURN và kiểm tra tác động lên bảng.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "procedure-036",
    "skill": "procedure",
    "schema": "sales",
    "title": "Tính lại tiền một hóa đơn",
    "prompt": "Tạo procedure dbo.uspLab @Ma char(7). Chỉ cập nhật OrderTotalMoney theo tổng Amount, 0 nếu trống.",
    "solution": "CREATE OR ALTER PROCEDURE dbo.uspLab @Ma char(7) AS\nBEGIN\n SET NOCOUNT ON;\n UPDATE h SET OrderTotalMoney=COALESCE((SELECT SUM(Amount) FROM dbo.tblOrderInvoiceDetail d WHERE d.OrderID=h.OrderID),0) FROM dbo.tblOrderInvoice h WHERE h.OrderID=@Ma;\nEND;",
    "tests": [
      {
        "name": "Ca công khai",
        "setup": "INSERT dbo.tblOrderInvoiceDetail VALUES('O000001','P000001',2,5000),('O000001','P000002',3,19500),('O000002','P000001',4,10000);",
        "sql": "EXEC dbo.uspLab 'O000001';",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "uspLab",
    "level": 2,
    "source": "PDF tr. 70–71 · 3.5; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Xác định rõ Input / Result Set / OUTPUT / RETURN và kiểm tra tác động lên bảng.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "procedure-037",
    "skill": "procedure",
    "schema": "hr",
    "title": "Điều động phòng ban khi ngân sách đủ",
    "prompt": "Tạo procedure dbo.uspLab @Ma varchar(6),@Dich varchar(5). Chỉ chuyển ACTIVE sang phòng khác tồn tại nếu lương ACTIVE cộng thêm không vượt NganSach.",
    "solution": "CREATE OR ALTER PROCEDURE dbo.uspLab @Ma varchar(6),@Dich varchar(5) AS\nBEGIN\n SET NOCOUNT ON;\n UPDATE n SET MaPhong=@Dich FROM dbo.NhanVien n JOIN dbo.Phong p ON p.MaPhong=@Dich WHERE n.MaNV=@Ma AND n.TrangThai='ACTIVE' AND n.MaPhong<>@Dich AND n.Luong+COALESCE((SELECT SUM(d.Luong) FROM dbo.NhanVien d WHERE d.MaPhong=@Dich AND d.TrangThai='ACTIVE'),0)<=p.NganSach;\nEND;",
    "tests": [
      {
        "name": "Ca công khai",
        "setup": "",
        "sql": "EXEC dbo.uspLab 'NV01','OPS';",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "uspLab",
    "level": 2,
    "source": "PDF tr. 70–71 · 3.5; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Xác định rõ Input / Result Set / OUTPUT / RETURN và kiểm tra tác động lên bảng.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "procedure-038",
    "skill": "procedure",
    "schema": "hr",
    "title": "Tăng lương theo tỷ lệ trong phòng",
    "prompt": "Tạo procedure dbo.uspLab @MaPhong varchar(5),@PT decimal(5,2). Chỉ tăng nhân viên ACTIVE nếu 0 < @PT <= 20. Không làm tròn về số nguyên.",
    "solution": "CREATE OR ALTER PROCEDURE dbo.uspLab @MaPhong varchar(5),@PT decimal(5,2) AS\nBEGIN\n SET NOCOUNT ON;\n IF @PT>0 AND @PT<=20 UPDATE dbo.NhanVien SET Luong=Luong*(1+@PT/100.0) WHERE MaPhong=@MaPhong AND TrangThai='ACTIVE';\nEND;",
    "tests": [
      {
        "name": "Ca công khai",
        "setup": "",
        "sql": "EXEC dbo.uspLab 'DEV',5.5;",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "uspLab",
    "level": 2,
    "source": "PDF tr. 70–71 · 3.5; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Xác định rõ Input / Result Set / OUTPUT / RETURN và kiểm tra tác động lên bảng.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "procedure-039",
    "skill": "procedure",
    "schema": "hr",
    "title": "Lưu hoặc chỉnh một dòng chấm công",
    "prompt": "Tạo procedure dbo.uspLab @Ma varchar(6),@Ngay date,@Thuong decimal(4,2),@Them decimal(4,2) = 0. Với giờ không âm, UPDATE nếu (mã, ngày) tồn tại, nếu không INSERT.",
    "solution": "CREATE OR ALTER PROCEDURE dbo.uspLab @Ma varchar(6),@Ngay date,@Thuong decimal(4,2),@Them decimal(4,2) = 0 AS\nBEGIN\n SET NOCOUNT ON;\n IF @Thuong>=0 AND @Them>=0 BEGIN UPDATE dbo.ChamCong SET GioThuong=@Thuong,GioThem=@Them WHERE MaNV=@Ma AND Ngay=@Ngay; IF @@ROWCOUNT=0 INSERT dbo.ChamCong VALUES(@Ma,@Ngay,@Thuong,@Them); END;\nEND;",
    "tests": [
      {
        "name": "Ca công khai",
        "setup": "",
        "sql": "EXEC dbo.uspLab 'NV01','20260105',7.5,2;",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "uspLab",
    "level": 2,
    "source": "PDF tr. 70–71 · 3.5; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Xác định rõ Input / Result Set / OUTPUT / RETURN và kiểm tra tác động lên bảng.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "procedure-040",
    "skill": "procedure",
    "schema": "hr",
    "title": "Đóng hồ sơ lao động, không xóa",
    "prompt": "Tạo procedure dbo.uspLab @Ma varchar(6). Chuyển trạng thái LEFT, BatDauLam=0; không xóa dữ liệu chấm công.",
    "solution": "CREATE OR ALTER PROCEDURE dbo.uspLab @Ma varchar(6) AS\nBEGIN\n SET NOCOUNT ON;\n UPDATE dbo.NhanVien SET TrangThai='LEFT',BatDauLam=0 WHERE MaNV=@Ma;\nEND;",
    "tests": [
      {
        "name": "Ca công khai",
        "setup": "",
        "sql": "EXEC dbo.uspLab 'NV01';",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "uspLab",
    "level": 2,
    "source": "PDF tr. 70–71 · 3.5; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Xác định rõ Input / Result Set / OUTPUT / RETURN và kiểm tra tác động lên bảng.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "procedure-041",
    "skill": "procedure",
    "schema": "library",
    "title": "Hủy một yêu cầu đặt chỗ",
    "prompt": "Tạo procedure dbo.uspLab @MaDG varchar(6),@MaSach varchar(5). Xóa đúng cặp ghép, không xóa theo MaDG hoặc MaSach riêng lẻ.",
    "solution": "CREATE OR ALTER PROCEDURE dbo.uspLab @MaDG varchar(6),@MaSach varchar(5) AS\nBEGIN\n SET NOCOUNT ON;\n DELETE dbo.DatCho WHERE MaDG=@MaDG AND MaSach=@MaSach;\nEND;",
    "tests": [
      {
        "name": "Ca công khai",
        "setup": "INSERT dbo.DatCho VALUES('DG01','B01','20260201'),('DG02','B01','20260201'),('DG01','B02','20260202');",
        "sql": "EXEC dbo.uspLab 'DG01','B01';",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "uspLab",
    "level": 2,
    "source": "PDF tr. 70–71 · 3.5; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Xác định rõ Input / Result Set / OUTPUT / RETURN và kiểm tra tác động lên bảng.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "procedure-042",
    "skill": "procedure",
    "schema": "library",
    "title": "Ghi ngày trả có điều kiện",
    "prompt": "Tạo procedure dbo.uspLab @Id varchar(7),@Ngay date. Chỉ sửa phiếu mở và ngày trả không trước ngày mượn. Không chỉnh trạng thái bảng khác.",
    "solution": "CREATE OR ALTER PROCEDURE dbo.uspLab @Id varchar(7),@Ngay date AS\nBEGIN\n SET NOCOUNT ON;\n UPDATE dbo.PhieuMuon SET NgayTra=@Ngay WHERE MaPM=@Id AND NgayTra IS NULL AND @Ngay>=NgayMuon;\nEND;",
    "tests": [
      {
        "name": "Ca công khai",
        "setup": "",
        "sql": "EXEC dbo.uspLab 'L01','20260115';",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "uspLab",
    "level": 2,
    "source": "PDF tr. 70–71 · 3.5; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Xác định rõ Input / Result Set / OUTPUT / RETURN và kiểm tra tác động lên bảng.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "procedure-043",
    "skill": "procedure",
    "schema": "billing",
    "title": "Ghi thanh toán trong hạn mức số dư",
    "prompt": "Tạo procedure dbo.uspLab @Id varchar(6),@HD varchar(6),@Tien money,@Ngay date. Chèn kênh mặc định khi hóa đơn OPEN, tiền dương, ngày hợp lệ, và tổng sau thu không quá Tong. Nếu điều kiện sai, không thay đổi.",
    "solution": "CREATE OR ALTER PROCEDURE dbo.uspLab @Id varchar(6),@HD varchar(6),@Tien money,@Ngay date AS\nBEGIN\n SET NOCOUNT ON;\n IF @Tien>0 AND EXISTS(SELECT 1 FROM dbo.HoaDon h WHERE h.MaHD=@HD AND h.TrangThai='OPEN' AND @Ngay>=h.NgayLap AND @Tien+COALESCE((SELECT SUM(t.SoTien) FROM dbo.ThanhToan t WHERE t.MaHD=h.MaHD),0)<=h.Tong) INSERT dbo.ThanhToan(MaTT,MaHD,SoTien,NgayTT) VALUES(@Id,@HD,@Tien,@Ngay);\nEND;",
    "tests": [
      {
        "name": "Ca công khai",
        "setup": "UPDATE dbo.HoaDon SET Tong=100 WHERE MaHD='HD01';",
        "sql": "EXEC dbo.uspLab 'X01','HD01',100,'20260301';",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "uspLab",
    "level": 2,
    "source": "PDF tr. 70–71 · 3.5; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Xác định rõ Input / Result Set / OUTPUT / RETURN và kiểm tra tác động lên bảng.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "procedure-044",
    "skill": "procedure",
    "schema": "billing",
    "title": "Hủy khoản thu nháp với mã rõ ràng",
    "prompt": "Tạo procedure dbo.uspLab @MaTT varchar(6). Chỉ xóa khoản thu thuộc hóa đơn đang OPEN.",
    "solution": "CREATE OR ALTER PROCEDURE dbo.uspLab @MaTT varchar(6) AS\nBEGIN\n SET NOCOUNT ON;\n DELETE t FROM dbo.ThanhToan t JOIN dbo.HoaDon h ON h.MaHD=t.MaHD WHERE t.MaTT=@MaTT AND h.TrangThai='OPEN';\nEND;",
    "tests": [
      {
        "name": "Ca công khai",
        "setup": "INSERT dbo.ThanhToan VALUES('T01','HD01',100,'20260301','CASH');INSERT dbo.ThanhToan VALUES('T02','HD01',200,'20260301','BANK');",
        "sql": "EXEC dbo.uspLab 'T01';",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "uspLab",
    "level": 2,
    "source": "PDF tr. 70–71 · 3.5; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Xác định rõ Input / Result Set / OUTPUT / RETURN và kiểm tra tác động lên bảng.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "procedure-045",
    "skill": "procedure",
    "schema": "billing",
    "title": "Dòng hóa đơn cập nhật chiết khấu có miền",
    "prompt": "Tạo procedure dbo.uspLab @MaHD varchar(6),@Dong int,@Giam decimal(5,2). Chỉ cập nhật đúng khóa ghép, hóa đơn OPEN và Giam trong [0,100].",
    "solution": "CREATE OR ALTER PROCEDURE dbo.uspLab @MaHD varchar(6),@Dong int,@Giam decimal(5,2) AS\nBEGIN\n SET NOCOUNT ON;\n IF @Giam BETWEEN 0 AND 100 UPDATE d SET GiamPT=@Giam FROM dbo.DongHD d JOIN dbo.HoaDon h ON h.MaHD=d.MaHD WHERE d.MaHD=@MaHD AND d.Dong=@Dong AND h.TrangThai='OPEN';\nEND;",
    "tests": [
      {
        "name": "Ca công khai",
        "setup": "INSERT dbo.DongHD VALUES('HD01',1,N'Dịch vụ',1,1000,0);INSERT dbo.DongHD VALUES('HD02',1,N'Dịch vụ',1,1500,0);",
        "sql": "EXEC dbo.uspLab 'HD01',1,10;",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "uspLab",
    "level": 2,
    "source": "PDF tr. 70–71 · 3.5; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Xác định rõ Input / Result Set / OUTPUT / RETURN và kiểm tra tác động lên bảng.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "procedure-046",
    "skill": "procedure",
    "schema": "warehouse",
    "title": "Cập nhật ngưỡng đặt lại theo cặp",
    "prompt": "Tạo procedure dbo.uspLab @MaKho varchar(4),@MaHang varchar(4),@Nguong int. Chỉ đúng khóa ghép, bỏ qua @Nguong<0.",
    "solution": "CREATE OR ALTER PROCEDURE dbo.uspLab @MaKho varchar(4),@MaHang varchar(4),@Nguong int AS\nBEGIN\n SET NOCOUNT ON;\n IF @Nguong>=0 UPDATE dbo.TonKho SET Nguong=@Nguong WHERE MaKho=@MaKho AND MaHang=@MaHang;\nEND;",
    "tests": [
      {
        "name": "Ca công khai",
        "setup": "",
        "sql": "EXEC dbo.uspLab 'K01','H01',3;",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "uspLab",
    "level": 2,
    "source": "PDF tr. 70–71 · 3.5; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Xác định rõ Input / Result Set / OUTPUT / RETURN và kiểm tra tác động lên bảng.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "procedure-047",
    "skill": "procedure",
    "schema": "sales",
    "title": "Tạo hóa đơn và dòng đầu trong một giao dịch",
    "prompt": "Tạo procedure dbo.uspLab @HD char(7),@KH char(7),@Ngay date,@SP char(7),@SL int. Trong TRY/CATCH và giao dịch, thêm đơn và một dòng giá hiện tại. Đặt tổng bằng thành tiền. Mã sản phẩm sai, số lượng không dương hoặc lỗi FK phải hủy cả hai và phát lỗi.",
    "solution": "CREATE OR ALTER PROCEDURE dbo.uspLab @HD char(7),@KH char(7),@Ngay date,@SP char(7),@SL int AS\nBEGIN\n SET NOCOUNT ON;\n SET XACT_ABORT ON;\n BEGIN TRY\n  BEGIN TRANSACTION;\n  DECLARE @Gia money=(SELECT UnitPrice FROM dbo.tblProduct WHERE ProductID=@SP);\n  IF @Gia IS NULL OR @SL IS NULL OR @SL<=0 THROW 51011,N'Dòng hóa đơn không hợp lệ.',1;\n  INSERT dbo.tblOrderInvoice(OrderID,OrderDate,CustID,OrderTotalMoney) VALUES(@HD,@Ngay,@KH,@SL*@Gia);\n  INSERT dbo.tblOrderInvoiceDetail VALUES(@HD,@SP,@SL,@SL*@Gia);\n  COMMIT;\n END TRY\n BEGIN CATCH\n  IF XACT_STATE()<>0 ROLLBACK;\n  THROW;\n END CATCH;\nEND;",
    "tests": [
      {
        "name": "Ca công khai",
        "setup": "",
        "sql": "EXEC dbo.uspLab 'O000003','C000001','20260301','P000002',2;",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "uspLab",
    "level": 3,
    "source": "PDF tr. 70–71 · 3.5; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Xác định rõ Input / Result Set / OUTPUT / RETURN và kiểm tra tác động lên bảng.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "procedure-048",
    "skill": "procedure",
    "schema": "warehouse",
    "title": "Điều chuyển tồn giữa hai kho",
    "prompt": "Tạo procedure dbo.uspLab @Di varchar(4),@Den varchar(4),@Ma varchar(4),@SL int. Trong giao dịch, trừ kho đi nếu tồn đủ và cộng kho đến. Hai kho phải khác nhau, SL dương, hai cặp phải tồn tại. Nếu sai bỏ tất cả và phát lỗi.",
    "solution": "CREATE OR ALTER PROCEDURE dbo.uspLab @Di varchar(4),@Den varchar(4),@Ma varchar(4),@SL int AS\nBEGIN\n SET NOCOUNT ON;\n SET XACT_ABORT ON;\n BEGIN TRY\n  BEGIN TRANSACTION;\n  IF @Di=@Den OR @SL IS NULL OR @SL<=0 THROW 51012,N'Số lượng hoặc kho không hợp lệ.',1;\n  UPDATE dbo.TonKho SET SoLuong=SoLuong-@SL WHERE MaKho=@Di AND MaHang=@Ma AND SoLuong>=@SL;\n  IF @@ROWCOUNT<>1 THROW 51013,N'Không đủ tồn.',1;\n  UPDATE dbo.TonKho SET SoLuong=SoLuong+@SL WHERE MaKho=@Den AND MaHang=@Ma;\n  IF @@ROWCOUNT<>1 THROW 51014,N'Kho đến thiếu dòng tồn.',1;\n  COMMIT;\n END TRY\n BEGIN CATCH\n  IF XACT_STATE()<>0 ROLLBACK;\n  THROW;\n END CATCH;\nEND;",
    "tests": [
      {
        "name": "Ca công khai",
        "setup": "",
        "sql": "EXEC dbo.uspLab 'K01','K02','H01',3;",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "uspLab",
    "level": 3,
    "source": "PDF tr. 70–71 · 3.5; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Xác định rõ Input / Result Set / OUTPUT / RETURN và kiểm tra tác động lên bảng.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "procedure-049",
    "skill": "procedure",
    "schema": "library",
    "title": "Mượn một bản và đổi trạng thái nguyên tử",
    "prompt": "Tạo procedure dbo.uspLab @PM varchar(7),@DG varchar(6),@Ban varchar(6),@Ngay date,@Han date. Chỉ mượn nếu bản đang FREE, hạn hợp lệ. Cùng giao dịch cập nhật bản sang LOAN và thêm phiếu chưa trả. Mọi lỗi phải hoàn tác.",
    "solution": "CREATE OR ALTER PROCEDURE dbo.uspLab @PM varchar(7),@DG varchar(6),@Ban varchar(6),@Ngay date,@Han date AS\nBEGIN\n SET NOCOUNT ON;\n SET XACT_ABORT ON;\n BEGIN TRY\n  BEGIN TRANSACTION;\n  IF @Han<@Ngay THROW 51015,N'Hạn trả không hợp lệ.',1;\n  UPDATE dbo.BanSao SET TrangThai='LOAN' WHERE MaBan=@Ban AND TrangThai='FREE';\n  IF @@ROWCOUNT<>1 THROW 51016,N'Không có bản rảnh.',1;\n  INSERT dbo.PhieuMuon(MaPM,MaDG,MaBan,NgayMuon,HanTra) VALUES(@PM,@DG,@Ban,@Ngay,@Han);\n  COMMIT;\n END TRY\n BEGIN CATCH\n  IF XACT_STATE()<>0 ROLLBACK;\n  THROW;\n END CATCH;\nEND;",
    "tests": [
      {
        "name": "Ca công khai",
        "setup": "",
        "sql": "EXEC dbo.uspLab 'L02','DG02','CP01','20260301','20260309';",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "uspLab",
    "level": 3,
    "source": "PDF tr. 70–71 · 3.5; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Xác định rõ Input / Result Set / OUTPUT / RETURN và kiểm tra tác động lên bảng.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "procedure-050",
    "skill": "procedure",
    "schema": "billing",
    "title": "Thu trọn hóa đơn và khóa cùng giao dịch",
    "prompt": "Tạo procedure dbo.uspLab @MaTT varchar(6),@MaHD varchar(6),@Ngay date. Khóa bản ghi hóa đơn OPEN trong giao dịch. Cộng phần còn thiếu vào ThanhToan kênh BANK, rồi đổi CLOSED. Không thu nếu chưa đến ngày lập, mã không tồn tại, hoặc dư nợ <=0; phát lỗi và rollback.",
    "solution": "CREATE OR ALTER PROCEDURE dbo.uspLab @MaTT varchar(6),@MaHD varchar(6),@Ngay date AS\nBEGIN\n SET NOCOUNT ON;\n SET XACT_ABORT ON;\n BEGIN TRY\n  BEGIN TRANSACTION;\n  DECLARE @Tong money,@Lap date,@DaThu money;\n  SELECT @Tong=Tong,@Lap=NgayLap FROM dbo.HoaDon WITH (UPDLOCK,HOLDLOCK) WHERE MaHD=@MaHD AND TrangThai='OPEN';\n  SELECT @DaThu=COALESCE(SUM(SoTien),0) FROM dbo.ThanhToan WITH (UPDLOCK,HOLDLOCK) WHERE MaHD=@MaHD;\n  IF @Tong IS NULL OR @Tong<=@DaThu OR @Ngay<@Lap THROW 51017,N'Không thể chốt hóa đơn.',1;\n  INSERT dbo.ThanhToan VALUES(@MaTT,@MaHD,@Tong-@DaThu,@Ngay,'BANK');\n  UPDATE dbo.HoaDon SET TrangThai='CLOSED' WHERE MaHD=@MaHD;\n  COMMIT;\n END TRY\n BEGIN CATCH\n  IF XACT_STATE()<>0 ROLLBACK;\n  THROW;\n END CATCH;\nEND;",
    "tests": [
      {
        "name": "Ca công khai",
        "setup": "INSERT dbo.ThanhToan VALUES('T01','HD01',100,'20260301','CASH');INSERT dbo.ThanhToan VALUES('T02','HD01',200,'20260301','BANK');UPDATE dbo.HoaDon SET Tong=350 WHERE MaHD='HD01';",
        "sql": "EXEC dbo.uspLab 'T03','HD01','20260310';",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "uspLab",
    "level": 3,
    "source": "PDF tr. 70–71 · 3.5; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Xác định rõ Input / Result Set / OUTPUT / RETURN và kiểm tra tác động lên bảng.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "insert-002",
    "skill": "insert",
    "schema": "sales",
    "title": "Thêm hai nhà cung cấp cùng một câu",
    "prompt": "Thêm S00006 Nhã Uyên số 0900000006 và S00007 Sông Hương số 0900000007 trong một INSERT. Địa chỉ mặc định.",
    "solution": "INSERT dbo.tblSupplier(SuppID,SuppName,TelNo) VALUES('S00006',N'Nhã Uyên','0900000006'),('S00007',N'Sông Hương','0900000007');",
    "tests": [
      {
        "name": "Môi trường gốc",
        "setup": "",
        "sql": "",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "",
    "level": 1,
    "source": "PDF tr. 43–44 · 2.2.3.1.1; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Ghi danh sách cột đích; thử dự đoán chính xác số dòng, giá trị mặc định và tác động lên dữ liệu.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "insert-003",
    "skill": "insert",
    "schema": "sales",
    "title": "NULL không phải DEFAULT",
    "prompt": "Thêm S00006 tên Bến Cát, địa chỉ NULL, điện thoại 0900000006; không lấy mặc định Đà Nẵng.",
    "solution": "INSERT dbo.tblSupplier(SuppID,SuppName,SuppAddress,TelNo) VALUES('S00006',N'Bến Cát',NULL,'0900000006');",
    "tests": [
      {
        "name": "Môi trường gốc",
        "setup": "",
        "sql": "",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "",
    "level": 1,
    "source": "PDF tr. 43–44 · 2.2.3.1.1; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Ghi danh sách cột đích; thử dự đoán chính xác số dòng, giá trị mặc định và tác động lên dữ liệu.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "insert-004",
    "skill": "insert",
    "schema": "sales",
    "title": "Nạp nguồn đã kích hoạt",
    "prompt": "Sao chép mọi StageSupplier Active=1 sang tblSupplier. Region NULL thay bằng Đà Nẵng; giữ tên và số điện thoại nguồn, ContactPerson=NULL.",
    "solution": "INSERT dbo.tblSupplier(SuppID,SuppName,SuppAddress,TelNo) SELECT SuppID,SuppName,COALESCE(Region,N'Đà Nẵng'),TelNo FROM dbo.StageSupplier WHERE Active=1;",
    "tests": [
      {
        "name": "Môi trường gốc",
        "setup": "",
        "sql": "",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "",
    "level": 2,
    "source": "PDF tr. 43–44 · 2.2.3.1.1; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Ghi danh sách cột đích; thử dự đoán chính xác số dòng, giá trị mặc định và tác động lên dữ liệu.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "insert-005",
    "skill": "insert",
    "schema": "sales",
    "title": "Nạp đợt thứ hai không trùng khóa và số điện thoại",
    "prompt": "Thêm StageSupplier Active=1 nếu cả mã lẫn TelNo chưa dùng. Region NULL giữ nguyên.",
    "solution": "INSERT dbo.tblSupplier(SuppID,SuppName,SuppAddress,TelNo) SELECT s.SuppID,s.SuppName,s.Region,s.TelNo FROM dbo.StageSupplier s WHERE s.Active=1 AND NOT EXISTS(SELECT 1 FROM dbo.tblSupplier d WHERE d.SuppID=s.SuppID OR d.TelNo=s.TelNo);",
    "tests": [
      {
        "name": "Môi trường gốc",
        "setup": "",
        "sql": "",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "",
    "level": 2,
    "source": "PDF tr. 43–44 · 2.2.3.1.1; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Ghi danh sách cột đích; thử dự đoán chính xác số dòng, giá trị mặc định và tác động lên dữ liệu.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "insert-006",
    "skill": "insert",
    "schema": "sales",
    "title": "Tạo phiếu mới lấy khóa từ nhà cung cấp",
    "prompt": "Chèn R000003 vào tblReceiptNote cho S00001, ngày 01/03/2026, tổng 0. Dùng SELECT từ tblSupplier để chỉ chèn khi tồn tại.",
    "solution": "INSERT dbo.tblReceiptNote(RepID,RepDate,RepTotalMoney,SuppNo) SELECT 'R000003','20260301',0,SuppID FROM dbo.tblSupplier WHERE SuppID='S00001';",
    "tests": [
      {
        "name": "Môi trường gốc",
        "setup": "",
        "sql": "",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "",
    "level": 1,
    "source": "PDF tr. 43–44 · 2.2.3.1.1; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Ghi danh sách cột đích; thử dự đoán chính xác số dòng, giá trị mặc định và tác động lên dữ liệu.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "insert-007",
    "skill": "insert",
    "schema": "sales",
    "title": "Nhập các mặt hàng đạt ngưỡng cần bổ sung",
    "prompt": "Tạo các dòng R000001 cho sản phẩm có QtyOnHand < ReorderLevel. Số nhập là thiếu hụt; giá nhập 80% giá bán.",
    "solution": "INSERT dbo.tblReceiptNoteDetail(RepID,ProductID,QtyReceipted,RepPrice) SELECT 'R000001',ProductID,ReorderLevel-QtyOnHand,UnitPrice*.8 FROM dbo.tblProduct WHERE QtyOnHand<ReorderLevel;",
    "tests": [
      {
        "name": "Môi trường gốc",
        "setup": "",
        "sql": "",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "",
    "level": 2,
    "source": "PDF tr. 43–44 · 2.2.3.1.1; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Ghi danh sách cột đích; thử dự đoán chính xác số dòng, giá trị mặc định và tác động lên dữ liệu.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "insert-008",
    "skill": "insert",
    "schema": "sales",
    "title": "Chi tiết phiếu ghép cặp và đơn giá khác nhau",
    "prompt": "Chèn đúng hai dòng xuất hiện ở R000002: P000001 số lượng 7 giá 1500; P000002 số lượng 4 giá 4100.",
    "solution": "INSERT dbo.tblReceiptNoteDetail(RepID,ProductID,QtyReceipted,RepPrice) VALUES('R000002','P000001',7,1500),('R000002','P000002',4,4100);",
    "tests": [
      {
        "name": "Môi trường gốc",
        "setup": "",
        "sql": "",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "",
    "level": 1,
    "source": "PDF tr. 43–44 · 2.2.3.1.1; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Ghi danh sách cột đích; thử dự đoán chính xác số dòng, giá trị mặc định và tác động lên dữ liệu.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "insert-009",
    "skill": "insert",
    "schema": "sales",
    "title": "Thêm nhân viên theo danh sách cột",
    "prompt": "Thêm E000009, Nguyễn Vân, DoB 09/12/2005, Salary 8500000. Các cột còn lại NULL.",
    "solution": "INSERT dbo.tblEmployee(EmpID,EmpName,DoB,Salary) VALUES('E000009',N'Nguyễn Vân','20051209',8500000);",
    "tests": [
      {
        "name": "Môi trường gốc",
        "setup": "",
        "sql": "",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "",
    "level": 1,
    "source": "PDF tr. 43–44 · 2.2.3.1.1; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Ghi danh sách cột đích; thử dự đoán chính xác số dòng, giá trị mặc định và tác động lên dữ liệu.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "insert-010",
    "skill": "insert",
    "schema": "sales",
    "title": "Tính tiền dòng bán từ giá hiện hành",
    "prompt": "Thêm P000002 số lượng 3 vào O000001; Amount lấy ba lần UnitPrice hiện tại, không hardcode.",
    "solution": "INSERT dbo.tblOrderInvoiceDetail(OrderID,ProductID,QtyOrdered,Amount) SELECT 'O000001',ProductID,3,3*UnitPrice FROM dbo.tblProduct WHERE ProductID='P000002';",
    "tests": [
      {
        "name": "Môi trường gốc",
        "setup": "",
        "sql": "",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "",
    "level": 2,
    "source": "PDF tr. 43–44 · 2.2.3.1.1; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Ghi danh sách cột đích; thử dự đoán chính xác số dòng, giá trị mặc định và tác động lên dữ liệu.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "insert-011",
    "skill": "insert",
    "schema": "sales",
    "title": "Sao chép đơn giá khi đủ tồn",
    "prompt": "Thêm đúng một dòng O000002, P000001, số lượng 24, Amount tính theo bảng sản phẩm. Nếu không đủ tồn thì không chèn.",
    "solution": "INSERT dbo.tblOrderInvoiceDetail SELECT 'O000002',ProductID,24,24*UnitPrice FROM dbo.tblProduct WHERE ProductID='P000001' AND QtyOnHand>=24;",
    "tests": [
      {
        "name": "Môi trường gốc",
        "setup": "",
        "sql": "",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "",
    "level": 2,
    "source": "PDF tr. 43–44 · 2.2.3.1.1; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Ghi danh sách cột đích; thử dự đoán chính xác số dòng, giá trị mặc định và tác động lên dữ liệu.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "insert-012",
    "skill": "insert",
    "schema": "sales",
    "title": "Đưa một dòng qua hàm tính chiết khấu",
    "prompt": "Trong bài đã có dbo.fnDiscount(qty, price) giảm 10%. Dùng hàm với số lượng 2 cho P000001 của O000002 để tính Amount.",
    "solution": "INSERT dbo.tblOrderInvoiceDetail SELECT 'O000002',ProductID,2,dbo.fnDiscount(2,UnitPrice) FROM dbo.tblProduct WHERE ProductID='P000001';",
    "tests": [
      {
        "name": "Môi trường gốc",
        "setup": "CREATE FUNCTION dbo.fnDiscount(@q int,@p money) RETURNS money AS BEGIN RETURN @q*@p*.9; END;\nGO\n",
        "sql": "",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "",
    "level": 3,
    "source": "PDF tr. 43–44 · 2.2.3.1.1; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Ghi danh sách cột đích; thử dự đoán chính xác số dòng, giá trị mặc định và tác động lên dữ liệu.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "insert-013",
    "skill": "insert",
    "schema": "school",
    "title": "Thêm hồ sơ sinh viên dùng mặc định",
    "prompt": "Thêm SV08 tên Thảo Trâm thuộc IT02, không có email; giữ ACTIVE và tín chỉ 0 mặc định.",
    "solution": "INSERT dbo.SinhVien(MaSV,HoTen,MaLop) VALUES('SV08',N'Thảo Trâm','IT02');",
    "tests": [
      {
        "name": "Môi trường gốc",
        "setup": "",
        "sql": "",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "",
    "level": 1,
    "source": "PDF tr. 43–44 · 2.2.3.1.1; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Ghi danh sách cột đích; thử dự đoán chính xác số dòng, giá trị mặc định và tác động lên dữ liệu.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "insert-014",
    "skill": "insert",
    "schema": "school",
    "title": "Lấy hồ sơ duyệt từ bảng tạm",
    "prompt": "Nhập tất cả HoSoNhap.DuDuyet=1 còn chưa có MaSV. Giữ MaLop, email NULL và mặc định.",
    "solution": "INSERT dbo.SinhVien(MaSV,HoTen,MaLop,Email) SELECT h.MaSV,h.HoTen,h.MaLop,h.Email FROM dbo.HoSoNhap h WHERE h.DuDuyet=1 AND NOT EXISTS(SELECT 1 FROM dbo.SinhVien s WHERE s.MaSV=h.MaSV);",
    "tests": [
      {
        "name": "Môi trường gốc",
        "setup": "",
        "sql": "",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "",
    "level": 2,
    "source": "PDF tr. 43–44 · 2.2.3.1.1; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Ghi danh sách cột đích; thử dự đoán chính xác số dòng, giá trị mặc định và tác động lên dữ liệu.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "insert-015",
    "skill": "insert",
    "schema": "school",
    "title": "Đăng ký học phần chưa chấm",
    "prompt": "Chèn SV02, SQL1, kỳ 2, Diem NULL và dùng mặc định lần học.",
    "solution": "INSERT dbo.DangKy(MaSV,MaMon,Ky) VALUES('SV02','SQL1',2);",
    "tests": [
      {
        "name": "Môi trường gốc",
        "setup": "",
        "sql": "",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "",
    "level": 1,
    "source": "PDF tr. 43–44 · 2.2.3.1.1; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Ghi danh sách cột đích; thử dự đoán chính xác số dòng, giá trị mặc định và tác động lên dữ liệu.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "insert-016",
    "skill": "insert",
    "schema": "school",
    "title": "Học lại không nhầm khóa kỳ",
    "prompt": "Thêm SV01, SQL1 kỳ 2, chưa có điểm, lần 2. Không đổi điểm kỳ 1.",
    "solution": "INSERT dbo.DangKy(MaSV,MaMon,Ky,Diem,LanHoc) VALUES('SV01','SQL1',2,NULL,2);",
    "tests": [
      {
        "name": "Môi trường gốc",
        "setup": "",
        "sql": "",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "",
    "level": 1,
    "source": "PDF tr. 43–44 · 2.2.3.1.1; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Ghi danh sách cột đích; thử dự đoán chính xác số dòng, giá trị mặc định và tác động lên dữ liệu.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "insert-017",
    "skill": "insert",
    "schema": "school",
    "title": "Ghi danh WEB cho sinh viên đủ tín chỉ",
    "prompt": "Chèn WEB kỳ 3, Diem NULL, LanHoc mặc định cho mọi sinh viên ACTIVE có TinChi>=25 và chưa có đúng khóa kỳ 3.",
    "solution": "INSERT dbo.DangKy(MaSV,MaMon,Ky) SELECT s.MaSV,'WEB',3 FROM dbo.SinhVien s WHERE s.TrangThai='ACTIVE' AND s.TinChi>=25 AND NOT EXISTS(SELECT 1 FROM dbo.DangKy d WHERE d.MaSV=s.MaSV AND d.MaMon='WEB' AND d.Ky=3);",
    "tests": [
      {
        "name": "Môi trường gốc",
        "setup": "",
        "sql": "",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "",
    "level": 2,
    "source": "PDF tr. 43–44 · 2.2.3.1.1; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Ghi danh sách cột đích; thử dự đoán chính xác số dòng, giá trị mặc định và tác động lên dữ liệu.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "insert-018",
    "skill": "insert",
    "schema": "school",
    "title": "Học bổng theo điểm tối đa",
    "prompt": "Tạo HocBong kỳ 1 cho mỗi sinh viên có điểm cao nhất của kỳ >=8. SoTien 1000000 và LyDo Học tốt. Không tạo trùng sinh viên.",
    "solution": "INSERT dbo.HocBong(MaSV,Ky,SoTien,LyDo) SELECT d.MaSV,1,1000000,N'Học tốt' FROM dbo.DangKy d WHERE d.Ky=1 AND NOT EXISTS(SELECT 1 FROM dbo.HocBong h WHERE h.MaSV=d.MaSV AND h.Ky=1) GROUP BY d.MaSV HAVING MAX(d.Diem)>=8;",
    "tests": [
      {
        "name": "Môi trường gốc",
        "setup": "",
        "sql": "",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "",
    "level": 3,
    "source": "PDF tr. 43–44 · 2.2.3.1.1; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Ghi danh sách cột đích; thử dự đoán chính xác số dòng, giá trị mặc định và tác động lên dữ liệu.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "insert-019",
    "skill": "insert",
    "schema": "school",
    "title": "Khóa tiên quyết có sẵn",
    "prompt": "Thêm DBX tên Cơ sở dữ liệu nâng cao, 3 tín chỉ, MonTruoc=SQL2.",
    "solution": "INSERT dbo.Mon(MaMon,TenMon,TinChi,MonTruoc) VALUES('DBX',N'Cơ sở dữ liệu nâng cao',3,'SQL2');",
    "tests": [
      {
        "name": "Môi trường gốc",
        "setup": "",
        "sql": "",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "",
    "level": 1,
    "source": "PDF tr. 43–44 · 2.2.3.1.1; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Ghi danh sách cột đích; thử dự đoán chính xác số dòng, giá trị mặc định và tác động lên dữ liệu.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "insert-020",
    "skill": "insert",
    "schema": "school",
    "title": "Lớp mới có sức chứa và sĩ số mặc định",
    "prompt": "Chèn IT03 tên Công nghệ phần mềm, sức chứa 48, SiSo mặc định.",
    "solution": "INSERT dbo.Lop(MaLop,TenLop,SiSoToiDa) VALUES('IT03',N'Công nghệ phần mềm',48);",
    "tests": [
      {
        "name": "Môi trường gốc",
        "setup": "",
        "sql": "",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "",
    "level": 1,
    "source": "PDF tr. 43–44 · 2.2.3.1.1; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Ghi danh sách cột đích; thử dự đoán chính xác số dòng, giá trị mặc định và tác động lên dữ liệu.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "insert-021",
    "skill": "insert",
    "schema": "hr",
    "title": "Thêm hai nhân viên khác phòng",
    "prompt": "Thêm NV04 An Vy DEV lương 7 triệu và NV05 Minh Tú OPS lương 6.5 triệu; NgayVao 01/03/2026, dùng mặc định còn lại.",
    "solution": "INSERT dbo.NhanVien(MaNV,TenNV,MaPhong,NgayVao,Luong) VALUES('NV04',N'An Vy','DEV','20260301',7000000),('NV05',N'Minh Tú','OPS','20260301',6500000);",
    "tests": [
      {
        "name": "Môi trường gốc",
        "setup": "",
        "sql": "",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "",
    "level": 1,
    "source": "PDF tr. 43–44 · 2.2.3.1.1; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Ghi danh sách cột đích; thử dự đoán chính xác số dòng, giá trị mặc định và tác động lên dữ liệu.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "insert-022",
    "skill": "insert",
    "schema": "hr",
    "title": "Chấm công mặc định không tăng ca",
    "prompt": "Thêm NV03 ngày 02/03/2026, 7.5 giờ thường và GioThem mặc định.",
    "solution": "INSERT dbo.ChamCong(MaNV,Ngay,GioThuong) VALUES('NV03','20260302',7.5);",
    "tests": [
      {
        "name": "Môi trường gốc",
        "setup": "",
        "sql": "",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "",
    "level": 1,
    "source": "PDF tr. 43–44 · 2.2.3.1.1; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Ghi danh sách cột đích; thử dự đoán chính xác số dòng, giá trị mặc định và tác động lên dữ liệu.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "insert-023",
    "skill": "insert",
    "schema": "hr",
    "title": "Khởi tạo chấm công ngày mới từ nhân viên hoạt động",
    "prompt": "Thêm ngày 03/03/2026 cho mọi ACTIVE chưa có dòng ngày đó, 8 giờ, giờ thêm mặc định 0.",
    "solution": "INSERT dbo.ChamCong(MaNV,Ngay,GioThuong) SELECT n.MaNV,'20260303',8 FROM dbo.NhanVien n WHERE n.TrangThai='ACTIVE' AND NOT EXISTS(SELECT 1 FROM dbo.ChamCong c WHERE c.MaNV=n.MaNV AND c.Ngay='20260303');",
    "tests": [
      {
        "name": "Môi trường gốc",
        "setup": "",
        "sql": "",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "",
    "level": 2,
    "source": "PDF tr. 43–44 · 2.2.3.1.1; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Ghi danh sách cột đích; thử dự đoán chính xác số dòng, giá trị mặc định và tác động lên dữ liệu.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "insert-024",
    "skill": "insert",
    "schema": "hr",
    "title": "Ghi đề xuất tăng vào nhật ký, không tăng thực",
    "prompt": "Ghi các NV thuộc DEV vào NhatKyLuong HanhDong=PLAN; Cu là Luong hiện tại, Moi là +5%. Không sửa NhanVien.",
    "solution": "INSERT dbo.NhatKyLuong(MaNV,Cu,Moi,HanhDong) SELECT MaNV,Luong,Luong*1.05,'PLAN' FROM dbo.NhanVien WHERE MaPhong='DEV';",
    "tests": [
      {
        "name": "Môi trường gốc",
        "setup": "",
        "sql": "",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "",
    "level": 2,
    "source": "PDF tr. 43–44 · 2.2.3.1.1; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Ghi danh sách cột đích; thử dự đoán chính xác số dòng, giá trị mặc định và tác động lên dữ liệu.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "insert-025",
    "skill": "insert",
    "schema": "hr",
    "title": "Thêm ngày phép không lương kéo dài",
    "prompt": "Thêm NP08 cho NV01, từ 20/03 đến 22/03/2026, CoLuong=0.",
    "solution": "INSERT dbo.NghiPhep(MaPhep,MaNV,TuNgay,DenNgay,CoLuong) VALUES('NP08','NV01','20260320','20260322',0);",
    "tests": [
      {
        "name": "Môi trường gốc",
        "setup": "",
        "sql": "",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "",
    "level": 1,
    "source": "PDF tr. 43–44 · 2.2.3.1.1; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Ghi danh sách cột đích; thử dự đoán chính xác số dòng, giá trị mặc định và tác động lên dữ liệu.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "insert-026",
    "skill": "insert",
    "schema": "library",
    "title": "Đầu sách có tên Unicode và phí ngày",
    "prompt": "Thêm B03: “Những ngày Đà Nẵng”, thể loại LS, phí ngày 800; dùng số bản rảnh mặc định.",
    "solution": "INSERT dbo.Sach(MaSach,TuaSach,TheLoai,PhiNgay) VALUES('B03',N'Những ngày Đà Nẵng','LS',800);",
    "tests": [
      {
        "name": "Môi trường gốc",
        "setup": "",
        "sql": "",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "",
    "level": 1,
    "source": "PDF tr. 43–44 · 2.2.3.1.1; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Ghi danh sách cột đích; thử dự đoán chính xác số dòng, giá trị mặc định và tác động lên dữ liệu.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "insert-027",
    "skill": "insert",
    "schema": "library",
    "title": "Bản sao mới với trạng thái mặc định",
    "prompt": "Thêm CP05, CP06 đều thuộc B02, để mặc định FREE cho cả hai.",
    "solution": "INSERT dbo.BanSao(MaBan,MaSach) VALUES('CP05','B02'),('CP06','B02');",
    "tests": [
      {
        "name": "Môi trường gốc",
        "setup": "",
        "sql": "",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "",
    "level": 1,
    "source": "PDF tr. 43–44 · 2.2.3.1.1; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Ghi danh sách cột đích; thử dự đoán chính xác số dòng, giá trị mặc định và tác động lên dữ liệu.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "insert-028",
    "skill": "insert",
    "schema": "library",
    "title": "Tạo đặt chỗ từ một phép nối",
    "prompt": "Ngày 05/03/2026 tạo đặt chỗ cho DG01 với tất cả sách IT chưa đặt, nếu có ít nhất một bản LOAN của đầu sách.",
    "solution": "INSERT dbo.DatCho SELECT d.MaDG,s.MaSach,'20260305' FROM dbo.DocGia d CROSS JOIN dbo.Sach s WHERE d.MaDG='DG01' AND s.TheLoai='IT' AND EXISTS(SELECT 1 FROM dbo.BanSao b WHERE b.MaSach=s.MaSach AND b.TrangThai='LOAN') AND NOT EXISTS(SELECT 1 FROM dbo.DatCho t WHERE t.MaDG=d.MaDG AND t.MaSach=s.MaSach);",
    "tests": [
      {
        "name": "Môi trường gốc",
        "setup": "",
        "sql": "",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "",
    "level": 3,
    "source": "PDF tr. 43–44 · 2.2.3.1.1; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Ghi danh sách cột đích; thử dự đoán chính xác số dòng, giá trị mặc định và tác động lên dữ liệu.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "insert-029",
    "skill": "insert",
    "schema": "library",
    "title": "Ghi nhật ký những lượt chưa hoàn tất",
    "prompt": "Mỗi phiếu chưa trả được thêm một dòng NhatKyMuon ThaoTac=OPEN. Không đánh số ID thủ công.",
    "solution": "INSERT dbo.NhatKyMuon(MaPM,ThaoTac) SELECT MaPM,'OPEN' FROM dbo.PhieuMuon WHERE NgayTra IS NULL;",
    "tests": [
      {
        "name": "Môi trường gốc",
        "setup": "",
        "sql": "",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "",
    "level": 2,
    "source": "PDF tr. 43–44 · 2.2.3.1.1; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Ghi danh sách cột đích; thử dự đoán chính xác số dòng, giá trị mặc định và tác động lên dữ liệu.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "insert-030",
    "skill": "insert",
    "schema": "library",
    "title": "Thêm phiếu chỉ với bản đang rảnh",
    "prompt": "Thêm L07 DG02 mượn CP03 từ 05/03 đến 19/03/2026 nếu CP03 FREE. Không cập nhật bảng bản sao trong bài này.",
    "solution": "INSERT dbo.PhieuMuon(MaPM,MaDG,MaBan,NgayMuon,HanTra) SELECT 'L07','DG02',MaBan,'20260305','20260319' FROM dbo.BanSao WHERE MaBan='CP03' AND TrangThai='FREE';",
    "tests": [
      {
        "name": "Môi trường gốc",
        "setup": "",
        "sql": "",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "",
    "level": 2,
    "source": "PDF tr. 43–44 · 2.2.3.1.1; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Ghi danh sách cột đích; thử dự đoán chính xác số dòng, giá trị mặc định và tác động lên dữ liệu.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "insert-031",
    "skill": "insert",
    "schema": "warehouse",
    "title": "Dòng nhập và dòng xuất cùng batch",
    "prompt": "Thêm ID 11 nhập +8 K01/H01 và ID 12 xuất -2 K02/H01, cùng ngày 06/03/2026. Không sửa tồn trực tiếp.",
    "solution": "INSERT dbo.ChuyenDong VALUES(11,'K01','H01',8,'20260306','IN'),(12,'K02','H01',-2,'20260306','OUT');",
    "tests": [
      {
        "name": "Môi trường gốc",
        "setup": "",
        "sql": "",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "",
    "level": 1,
    "source": "PDF tr. 43–44 · 2.2.3.1.1; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Ghi danh sách cột đích; thử dự đoán chính xác số dòng, giá trị mặc định và tác động lên dữ liệu.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "insert-032",
    "skill": "insert",
    "schema": "warehouse",
    "title": "Khởi tạo kho mới và tồn bằng giao dịch",
    "prompt": "Thêm kho K03 tên Kho Quảng Nam rồi tạo hàng tồn 0 cho mọi mã hàng hiện có (Nguong=1). Hai bước phải trong một giao dịch.",
    "solution": "SET XACT_ABORT ON; BEGIN TRY BEGIN TRANSACTION; INSERT dbo.Kho VALUES('K03',N'Kho Quảng Nam'); INSERT dbo.TonKho(MaKho,MaHang,SoLuong,Nguong) SELECT 'K03',MaHang,0,1 FROM dbo.Hang; COMMIT; END TRY BEGIN CATCH IF XACT_STATE()<>0 ROLLBACK; THROW; END CATCH;",
    "tests": [
      {
        "name": "Môi trường gốc",
        "setup": "",
        "sql": "",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "",
    "level": 3,
    "source": "PDF tr. 43–44 · 2.2.3.1.1; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Ghi danh sách cột đích; thử dự đoán chính xác số dòng, giá trị mặc định và tác động lên dữ liệu.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "insert-033",
    "skill": "insert",
    "schema": "warehouse",
    "title": "Lập cảnh báo cho đúng khóa ghép",
    "prompt": "Thêm CanhBaoKho từ TonKho với SoLuong<Nguong và chưa có đúng cặp. Lấy SoLuong hiện tại.",
    "solution": "INSERT dbo.CanhBaoKho SELECT t.MaKho,t.MaHang,t.SoLuong FROM dbo.TonKho t WHERE t.SoLuong<t.Nguong AND NOT EXISTS(SELECT 1 FROM dbo.CanhBaoKho c WHERE c.MaKho=t.MaKho AND c.MaHang=t.MaHang);",
    "tests": [
      {
        "name": "Môi trường gốc",
        "setup": "",
        "sql": "",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "",
    "level": 3,
    "source": "PDF tr. 43–44 · 2.2.3.1.1; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Ghi danh sách cột đích; thử dự đoán chính xác số dòng, giá trị mặc định và tác động lên dữ liệu.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "insert-034",
    "skill": "insert",
    "schema": "warehouse",
    "title": "Ghi giao dịch qua stored procedure",
    "prompt": "Có sẵn dbo.uspMove(@ID,@Kho,@Hang,@Delta). Dùng procedure thêm ID 19, K01/H02, Delta +4. Procedure tự chọn ngày và loại; không INSERT trực tiếp.",
    "solution": "EXEC dbo.uspMove @ID=19,@Kho='K01',@Hang='H02',@Delta=4;",
    "tests": [
      {
        "name": "Môi trường gốc",
        "setup": "CREATE PROCEDURE dbo.uspMove @ID int,@Kho varchar(4),@Hang varchar(4),@Delta int AS INSERT dbo.ChuyenDong VALUES(@ID,@Kho,@Hang,@Delta,'20260307',CASE WHEN @Delta>0 THEN 'IN' ELSE 'OUT' END);\nGO\n",
        "sql": "",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "",
    "level": 3,
    "source": "PDF tr. 43–44 · 2.2.3.1.1; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Ghi danh sách cột đích; thử dự đoán chính xác số dòng, giá trị mặc định và tác động lên dữ liệu.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "insert-035",
    "skill": "insert",
    "schema": "billing",
    "title": "Tạo hóa đơn mở với tổng mặc định",
    "prompt": "Thêm HD03 cho TK01, ngày 01/04/2026. Không ghi rõ tổng và trạng thái để dùng mặc định.",
    "solution": "INSERT dbo.HoaDon(MaHD,MaTK,NgayLap) VALUES('HD03','TK01','20260401');",
    "tests": [
      {
        "name": "Môi trường gốc",
        "setup": "",
        "sql": "",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "",
    "level": 1,
    "source": "PDF tr. 43–44 · 2.2.3.1.1; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Ghi danh sách cột đích; thử dự đoán chính xác số dòng, giá trị mặc định và tác động lên dữ liệu.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "insert-036",
    "skill": "insert",
    "schema": "billing",
    "title": "Thêm dòng hóa đơn không cần chiết khấu",
    "prompt": "Chèn dòng 1 HD01, mô tả Thuê thiết bị, số lượng 2, đơn giá 40000; giảm mặc định.",
    "solution": "INSERT dbo.DongHD(MaHD,Dong,MoTa,SL,DonGia) VALUES('HD01',1,N'Thuê thiết bị',2,40000);",
    "tests": [
      {
        "name": "Môi trường gốc",
        "setup": "",
        "sql": "",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "",
    "level": 1,
    "source": "PDF tr. 43–44 · 2.2.3.1.1; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Ghi danh sách cột đích; thử dự đoán chính xác số dòng, giá trị mặc định và tác động lên dữ liệu.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "insert-037",
    "skill": "insert",
    "schema": "billing",
    "title": "Ghi hai khoản thanh toán, kênh mặc định và riêng",
    "prompt": "Thêm X01 HD01 1200 qua DEFAULT và X02 HD02 2300 qua BANK, cùng ngày 03/03/2026.",
    "solution": "INSERT dbo.ThanhToan(MaTT,MaHD,SoTien,NgayTT,Kenh) VALUES('X01','HD01',1200,'20260303',DEFAULT),('X02','HD02',2300,'20260303','BANK');",
    "tests": [
      {
        "name": "Môi trường gốc",
        "setup": "",
        "sql": "",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "",
    "level": 1,
    "source": "PDF tr. 43–44 · 2.2.3.1.1; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Ghi danh sách cột đích; thử dự đoán chính xác số dòng, giá trị mặc định và tác động lên dữ liệu.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "insert-038",
    "skill": "insert",
    "schema": "billing",
    "title": "Thu trước theo phần trăm số hóa đơn",
    "prompt": "Tạo X01 cho HD01 nếu OPEN và Tong>0, tiền bằng 30% Tong, ngày 06/03/2026, kênh BANK.",
    "solution": "INSERT dbo.ThanhToan(MaTT,MaHD,SoTien,NgayTT,Kenh) SELECT 'X01',MaHD,Tong*.3,'20260306','BANK' FROM dbo.HoaDon WHERE MaHD='HD01' AND TrangThai='OPEN' AND Tong>0;",
    "tests": [
      {
        "name": "Môi trường gốc",
        "setup": "",
        "sql": "",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "",
    "level": 2,
    "source": "PDF tr. 43–44 · 2.2.3.1.1; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Ghi danh sách cột đích; thử dự đoán chính xác số dòng, giá trị mặc định và tác động lên dữ liệu.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "insert-039",
    "skill": "insert",
    "schema": "sales",
    "title": "Sửa INSERT thiếu chuỗi Unicode",
    "prompt": "Thêm S00006: Đặng Dung, địa chỉ Đà Lạt, số 0900000006. Viết rõ cột và tiền tố Unicode cho cả hai chuỗi tên/địa chỉ.",
    "solution": "INSERT dbo.tblSupplier(SuppID,SuppName,SuppAddress,TelNo) VALUES('S00006',N'Đặng Dung',N'Đà Lạt','0900000006');",
    "tests": [
      {
        "name": "Môi trường gốc",
        "setup": "",
        "sql": "",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "",
    "level": 1,
    "source": "PDF tr. 43–44 · 2.2.3.1.1; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Ghi danh sách cột đích; thử dự đoán chính xác số dòng, giá trị mặc định và tác động lên dữ liệu.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  },
  {
    "id": "insert-040",
    "skill": "insert",
    "schema": "sales",
    "title": "Thêm chi tiết kích hoạt trigger đã có",
    "prompt": "Database có trigger tính RepTotalMoney. Chèn hai dòng R000001: P000001 ×2 giá 1000, P000002 ×3 giá 2500. Không tự ghi tổng tiền.",
    "solution": "INSERT dbo.tblReceiptNoteDetail VALUES('R000001','P000001',2,1000),('R000001','P000002',3,2500);",
    "tests": [
      {
        "name": "Môi trường gốc",
        "setup": "CREATE TRIGGER dbo.trgSeed ON dbo.tblReceiptNoteDetail AFTER INSERT AS UPDATE h SET RepTotalMoney=(SELECT SUM(d.QtyReceipted*d.RepPrice) FROM dbo.tblReceiptNoteDetail d WHERE d.RepID=h.RepID) FROM dbo.tblReceiptNote h WHERE h.RepID IN(SELECT RepID FROM inserted);\nGO\n",
        "sql": "",
        "expectError": false,
        "ordered": false
      }
    ],
    "object": "",
    "level": 3,
    "source": "PDF tr. 43–44 · 2.2.3.1.1; bài thực hành bổ sung",
    "rubric": [
      20,
      20,
      40,
      20
    ],
    "hint": "Ghi danh sách cột đích; thử dự đoán chính xác số dòng, giá trị mặc định và tác động lên dữ liệu.",
    "explanation": "Đối chiếu kết quả và các dòng không liên quan. Chỉ kết luận khi logic đúng trên cả dữ liệu khác mẫu."
  }
];
