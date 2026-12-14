# Dữ liệu thực hành và nguồn
- **Sales**: đối chiếu sơ đồ ERD trang PDF 30 (trang in 8), ví dụ CREATE TABLE trang PDF 38–39 và INSERT trang PDF 43–44. Dùng đúng `tblSupplier.SuppID`, `tblReceiptNote.RepID`, khóa ngoại `SuppNo` từ mã ví dụ, `tblReceiptNoteDetail.QtyReceipted` và khóa ghép `(RepID,ProductID)`; `tblOrderInvoiceDetail` dùng `(OrderID,ProductID)`.
- Kiểu dữ liệu, độ dài, quan hệ triển khai và cột không được mô tả đầy đủ đã được điền cho lab. `SaleAudit`, `StageSupplier` là bảng bổ sung. ERD trang 30 có các trường gạch đỏ; lab giữ `RepTotalMoney` và `CustID` vì cần cho ví dụ giao dịch/đối chiếu, không suy diễn rằng mọi bản dựng giáo trình giống nhau. Trang PDF 75 minh họa thêm cột `Amount` cho chi tiết; lab giữ thiết kế tính tổng từ số lượng và đơn giá ở chi tiết nhập; chi tiết bán có `Amount`.
- **School / Library / HR / Warehouse / Billing**: dữ liệu tổng hợp riêng cho bài tập. Không chứa dữ liệu sinh viên thật hoặc thông tin sản xuất. Các mã, tên và giá trị đều minh họa.
- Sáu script trong `backend/sql` khởi tạo các lab riêng, không trộn bảng giữa lab, không yêu cầu quyền quản trị ngoài việc tạo các bảng trong DB lab đã cấp. Không chạy vào cơ sở dữ liệu đang dùng.
- Bài tập và đáp án được viết bằng T-SQL. `authoring/build-practice.mjs` dựng lại ngân hàng công khai và tách test ẩn vào backend. Mã nguồn và đáp án kèm theo không phải đề thi chính thức.

## Tài liệu đối chiếu cú pháp
- [Microsoft Learn: Trigger nhiều dòng](https://learn.microsoft.com/en-us/sql/relational-databases/triggers/create-dml-triggers-to-handle-multiple-rows-of-data)
- [Microsoft Learn: Kiểu và hàm ngày giờ T-SQL](https://learn.microsoft.com/en-us/sql/t-sql/functions/date-and-time-data-types-and-functions-transact-sql)
- [Microsoft Learn: CURRENT_DATE và phạm vi phiên bản](https://learn.microsoft.com/sql/t-sql/functions/current-date-transact-sql)
- [MySQL Reference Manual: Date and Time Functions](https://dev.mysql.com/doc/refman/8.4/en/date-and-time-functions.html)
