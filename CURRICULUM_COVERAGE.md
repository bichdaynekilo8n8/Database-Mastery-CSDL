# Đối chiếu CSDL II • Bản học cá nhân

**Nguồn chính:** ThS. Nguyễn Thị Hà Quyên, *Giáo trình Cơ sở dữ liệu II*, Trường Đại học Sư phạm Kỹ thuật, Đại học Đà Nẵng, bản tháng 6/2026. Cột **PDF** tính từ bìa = 1, không dùng số in dưới chân trang hoặc số trang trong mục lục. **Bài** là phần số của mã bài học, ví dụ 38 = `lesson-38` trong `dist/data/curriculum.js`.

- Trang 1–10: bìa, thông tin đầu sách, mục lục; dùng để nhận diện sách và kiểm tra kết cấu. Trang 127: tài liệu tham khảo. Đây không phải các bài thi.
- Trang 11–112: đối chiếu 135 mục đánh số trong mục lục với đề mục ở thân sách. Trang ghi dưới đây là trang bắt đầu mục; mỗi bài trên web có khoảng trang trực tiếp. Một bài có thể gộp các tiểu mục liên quan hoặc một mục được triển khai thành nhiều bài.
- Trang 113–126: hai bài về chuyển kiểu và định dạng, kèm danh mục hàm theo hệ quản trị.
- Đây là bản **học lại theo chủ đề**, không phải bản sao 127 trang. Hình, bảng, ERD được diễn giải có chọn lọc bằng mô hình, ví dụ và sơ đồ; không tái bản mọi hình, mọi ví dụ hay mọi câu chữ. Đối chiếu đề mục không đồng nghĩa đã thẩm định mọi mệnh đề, thực thi SQL hoặc đo chất lượng sư phạm.
- Khái niệm bám giáo trình. Diễn giải, ví dụ rút gọn, gợi ý, bài tự luyện, đáp án và các lược đồ thực hành do nhóm biên soạn; **không** phải đáp án chính thức. Các đoạn trích gốc có nhãn riêng. Không phân phối PDF nội bộ.

## 1. Tổng quan hệ quản trị CSDL SQL Server · PDF 11–23

Ôn cuối chương, PDF 23: **11 câu** (`book-1-01` đến `book-1-11`).

| Mục | Tên trong sách | PDF | Bài |
|---|---|---:|---|
| 1.1 | Giới thiệu về SQL Server | 11 | 01 |
| 1.2 | Kiến trúc và các thành phần | 11 | 01, 02, 03, 04 |
| 1.2.1 | Các thành phần chính của SQL Server | 11 | 01, 02, 03, 04 |
| 1.2.1.1 | Protocol Layer | 12 | 02 |
| 1.2.1.2 | Relational Engine | 13 | 03 |
| 1.2.1.3 | Storage Engine | 14 | 04 |
| 1.2.2 | Các dịch vụ (Services) | 17 | 05 |
| 1.2.3 | SQL Server Business Intelligence (BI) | 19 | 06 |
| 1.3 | Các phiên bản và cài đặt | 20 | 07 |

## 2. Thao tác với dữ liệu trong SQL Server · PDF 24–66

Ôn cuối chương, PDF 66: **14 câu** (`book-2-01` đến `book-2-14`).

| Mục | Tên trong sách | PDF | Bài |
|---|---|---:|---|
| 2.1 | Cơ sở dữ liệu quan hệ | 24 | 08 |
| 2.1.1 | Cơ sở dữ liệu (Database) | 24 | 08 |
| 2.1.2 | Các mô hình dữ liệu | 24 | 08 |
| 2.1.2.1 | Mô hình dữ liệu phân cấp và mô hình dữ liệu mạng | 24 | 08 |
| 2.1.2.2 | Mô hình dữ liệu quan hệ | 25 | 08 |
| 2.1.2.3 | Mô hình dữ liệu thực thể quan hệ | 25 | 09 |
| 2.1.3 | Các giai đoạn thiết kế cơ sở dữ liệu | 27 | 09 |
| 2.1.4 | Mô hình thực thể quan hệ (ERM) | 29 | 10 |
| 2.1.4.1 | Thực thể (Entity) ≡ Table | 30 | 10 |
| 2.1.4.2 | Thuộc tính (Attribute) ≡ Column | 30 | 10 |
| 2.1.4.3 | Khóa (Key) | 31 | 10 |
| 2.1.4.4 | Mối quan hệ (Relationship) | 32 | 10 |
| 2.2 | Ngôn ngữ T-SQL | 32 | 11, 12, 13 |
| 2.2.1 | Tổng quan ngôn ngữ T-SQL | 32 | 11, 12, 13 |
| 2.2.1.1 | Các kiểu dữ liệu (Data Type) | 33 | 11 |
| 2.2.1.2 | Toán tử (Operator) | 35 | 12 |
| 2.2.1.3 | Chú thích | 35 | 12 |
| 2.2.1.4 | Khai báo và sử dụng biến (Variable) | 35 | 12 |
| 2.2.1.5 | Các nhóm câu lệnh T-SQL | 36 | 13 |
| 2.2.1.6 | Khái niệm Schema | 37 | 13 |
| 2.2.1.7 | Quy tắc sử dụng tên | 38 | 13 |
| 2.2.2 | Ngôn ngữ định nghĩa dữ liệu (DDL) | 38 | 14, 15 |
| 2.2.2.1 | Lệnh CREATE | 38 | 14 |
| 2.2.2.2 | Lệnh ALTER | 41 | 15 |
| 2.2.2.3 | Lệnh DROP | 42 | 15 |
| 2.2.2.4 | Lệnh TRUNCATE | 42 | 15 |
| 2.2.3 | Ngôn ngữ thao tác dữ liệu (DML) | 43 | 16, 20, 21 |
| 2.2.3.1 | Cập nhật dữ liệu | 43 | 16, 17, 18, 19, 20 |
| 2.2.3.1.1 | Lệnh INSERT | 43 | 16, 17, 18, 19 |
| 2.2.3.1.2 | Lệnh UPDATE | 44 | 20 |
| 2.2.3.1.3 | Lệnh DELETE | 45 | 20 |
| 2.2.3.2 | Truy vấn dữ liệu | 45 | 21, 22, 23, 24, 25 |
| 2.2.3.2.1 | Lệnh SELECT | 45 | 21, 22 |
| 2.2.3.2.2 | Phép hợp | 48 | 23 |
| 2.2.3.2.3 | Phép nối (JOIN) | 50 | 24 |
| 2.2.3.2.4 | Truy vấn con (Subquery/ Nesting Query) | 56 | 25 |
| 2.3 | Khung nhìn (VIEW) | 58 | 26 |
| 2.4 | Bảng thời gian (Temporal Table) | 60 | 27 |
| 2.5 | Tối ưu hóa câu truy vấn (Query Optimization) | 61 | 28 |
| 2.5.1 | Execution Plan | 62 | 28 |
| 2.5.2 | Các cơ chế truy vấn dữ liệu | 62 | 28 |
| 2.5.2.1 | Truy vấn dạng Scan | 63 | 28 |
| 2.5.2.2 | Truy vấn dạng Seek | 63 | 28 |
| 2.5.3 | Các kỹ thuật tối ưu hóa câu truy vấn | 64 | 28 |

## 3. Lập trình trong SQL Server · PDF 67–81

Ôn cuối chương, PDF 81: **13 câu** (`book-3-01` đến `book-3-13`).

| Mục | Tên trong sách | PDF | Bài |
|---|---|---:|---|
| 3.1 | Khối lệnh (Statement Block) | 67 | 29 |
| 3.2 | Các lệnh điều khiển | 67 | 30 |
| 3.2.1 | Lệnh BREAK | 67 | 30 |
| 3.2.2 | Lệnh CONTINUE | 67 | 30 |
| 3.2.3 | Lệnh GOTO | 67 | 30 |
| 3.3 | Cấu trúc rẽ nhánh | 67 | 29 |
| 3.3.1 | Lệnh IF…ELSE | 67 | 29 |
| 3.3.2 | Lệnh CASE | 68 | 29 |
| 3.4 | Cấu trúc lặp (WHILE) | 69 | 30 |
| 3.5 | Thủ tục (Stored Procedure) | 70 | 31, 32, 33 |
| 3.5.1 | Định nghĩa | 70 | 31, 32, 33 |
| 3.5.2 | Tạo/Cập nhật Stored Procedure | 70 | 31, 32, 33 |
| 3.5.3 | Xóa Stored Procedure | 71 | 31 |
| 3.5.4 | Thực thi Stored Procedure | 71 | 31, 32 |
| 3.6 | Hàm (FUNCTION) | 72 | 34, 35, 36 |
| 3.6.1 | Định nghĩa | 72 | 34, 35, 36 |
| 3.6.2 | Tạo/Cập nhật FUNCTION | 72 | 34, 35, 36 |
| 3.6.3 | Xóa Function | 73 | 34 |
| 3.6.4 | Gọi Function | 73 | 34, 35, 36 |
| 3.6.5 | Các hàm hệ thống thông dụng | 73 | 56, 57 |
| 3.7 | Trigger | 73 | 37, 38, 39, 40 |
| 3.7.1 | Định nghĩa | 73 | 37 |
| 3.7.2 | Tạo/Cập nhật Trigger | 74 | 37, 38, 39, 40 |
| 3.7.3 | Xóa Trigger | 75 | 40 |
| 3.7.4 | Disable/Enable Trigger | 76 | 40 |
| 3.8 | Con trỏ (Cursor) | 76 | 41 |
| 3.8.1 | Cú pháp khai báo cursor | 76 | 41 |
| 3.8.2 | Các lệnh thông dụng cho cursor | 77 | 41 |
| 3.8.3 | Các biến thông dụng với cursor | 78 | 41 |
| 3.8.4 | Tạo cursor | 78 | 41 |
| 3.9 | Bảng tạm (Temporary Table) | 79 | 42 |

## 4. Quản lý Transaction · PDF 82–89

Ôn cuối chương, PDF 89: **10 câu** (`book-4-01` đến `book-4-10`).

| Mục | Tên trong sách | PDF | Bài |
|---|---|---:|---|
| 4.1 | Khái niệm | 82 | 43 |
| 4.1.1 | Transaction | 82 | 43 |
| 4.1.2 | Các đặc điểm của Transaction (ACID) | 82 | 43 |
| 4.1.3 | Phân loại Transaction | 82 | 43 |
| 4.2 | Xử lý Transaction | 83 | 43, 44 |
| 4.2.1 | Bắt đầu một Transaction | 84 | 43 |
| 4.2.2 | Đánh dấu vị trí trong Transaction | 84 | 44 |
| 4.2.3 | Kết thúc một Transaction | 85 | 43, 44 |
| 4.2.3.1 | Lệnh COMMIT | 85 | 43, 44 |
| 4.2.3.2 | Lệnh ROLLBACK | 85 | 43, 44 |
| 4.2.4 | Các biến hệ thống với Transaction | 85 | 45, 46 |
| 4.2.4.1 | Biến @@trancount | 86 | 45, 46 |
| 4.2.4.2 | Biến @@error | 86 | 45, 46 |
| 4.2.4.3 | Biến @@rowcount | 86 | 45, 46 |
| 4.3 | Xử lý lỗi với TRY…CATCH | 86 | 45 |
| 4.4 | Ví dụ | 87 | 45, 33 |
| 4.5 | Transaction lồng nhau | 88 | 46 |

## 5. Quản lý tương tranh · PDF 90–99

Ôn cuối chương, PDF 99: **10 câu** (`book-5-01` đến `book-5-10`).

| Mục | Tên trong sách | PDF | Bài |
|---|---|---:|---|
| 5.1 | Đặt vấn đề | 90 | 47 |
| 5.2 | Các vấn đề liên quan đến truy xuất đồng thời | 90 | 47 |
| 5.3 | Các khái niệm liên quan đến truy xuất đồng thời | 93 | 48 |
| 5.3.1 | Lịch biểu (Schedule) | 93 | 48 |
| 5.3.1.1 | Lịch biểu (Schedule) | 93 | 48 |
| 5.3.1.2 | Lịch biểu tuần tự (Serial Schedule) | 93 | 48 |
| 5.3.1.3 | Lịch biểu không tuần tự (Nonserial Schedule) | 93 | 48 |
| 5.3.1.4 | Lịch biểu khả tuần tự (Serializable Schedule) | 93 | 48 |
| 5.3.2 | Khóa (Lock) | 94 | 49 |
| 5.3.2.1 | Shared Lock (Read Lock) | 95 | 49 |
| 5.3.2.2 | Exclusive Lock (Write Lock) | 95 | 49 |
| 5.3.2.3 | Update Lock | 95 | 49 |
| 5.3.2.4 | Live Lock | 95 | 49 |
| 5.3.2.5 | Intent Lock | 95 | 49 |
| 5.3.2.6 | Schema Lock | 96 | 49 |
| 5.3.2.7 | Deadlock | 96 | 49 |
| 5.3.2.8 | Lưu ý khi sử dụng Lock | 97 | 49 |
| 5.3.3 | Nhãn thời gian (Timestamp) | 97 | 48 |
| 5.4 | Các mức cô lập dữ liệu (Isolation Level) | 97 | 50 |

## 6. Các vấn đề thực tiễn trong DBMS · PDF 100–112

Ôn cuối chương, PDF 112: **11 câu** (`book-6-01` đến `book-6-11`).

| Mục | Tên trong sách | PDF | Bài |
|---|---|---:|---|
| 6.1 | Tìm kiếm Full-text | 100 | 51 |
| 6.2 | Sao lưu dữ liệu (Database Backup) | 103 | 52 |
| 6.2.1 | Full Backup | 104 | 52 |
| 6.2.2 | Differential Backup | 104 | 52 |
| 6.2.3 | Transaction log backup | 104 | 52 |
| 6.2.4 | Lập lịch backup dữ liệu với SQL Server Agent | 104 | 52 |
| 6.3 | Khôi phục dữ liệu (Restore Database) | 105 | 53 |
| 6.3.1 | Các chế độ khôi phục dữ liệu | 105 | 53 |
| 6.3.2 | Sao lưu và khôi phục | 106 | 53 |
| 6.3.3 | Thao tác khôi phục dữ liệu | 107 | 53 |
| 6.4 | Sao chép dữ liệu | 108 | 54 |
| 6.5 | Bảo mật dữ liệu | 109 | 55 |
| 6.5.1 | Login và User | 109 | 55 |
| 6.5.2 | Authentication | 110 | 55 |
| 6.5.3 | Server Role | 110 | 55 |

## Chỉ mục bài học

| Mã | Nội dung | PDF |
|---|---|---|
| lesson-01 | Ai xử lý câu truy vấn? | 11–12 |
| lesson-02 | Protocol Layer và TDS | 12 |
| lesson-03 | Từ văn bản SQL đến kế hoạch | 13–14 |
| lesson-04 | Trang, extent và bộ đệm | 14–17 |
| lesson-05 | Bốn dịch vụ không thay thế nhau | 17–19 |
| lesson-06 | Tích hợp, báo cáo và phân tích | 19–20 |
| lesson-07 | Edition, phiên bản và SSMS | 20–22 |
| lesson-08 | Từ dữ liệu đến quan hệ | 24–25 |
| lesson-09 | Từ ERD tới bảng | 25–29 |
| lesson-10 | Đọc khóa trên sơ đồ bán hàng | 29–32 |
| lesson-11 | Miền giá trị và kiểu T-SQL | 32–35 |
| lesson-12 | Toán tử, biến và chú thích | 35–36 |
| lesson-13 | Tên đối tượng và bốn nhóm lệnh | 36–38 |
| lesson-14 | CREATE TABLE và toàn vẹn dữ liệu | 38–41 |
| lesson-15 | ALTER, DROP và TRUNCATE | 41–43 |
| lesson-16 | INSERT • ghép cột với giá trị | 43–44 |
| lesson-17 | INSERT • NULL, DEFAULT và IDENTITY | 39–44 |
| lesson-18 | INSERT • lấy dữ liệu từ SELECT | 43–44 |
| lesson-19 | INSERT • phối hợp thủ tục và giao tác | 43–44, 70–76, 82–87 |
| lesson-20 | UPDATE và DELETE có phạm vi | 44–45 |
| lesson-21 | SELECT, TOP và thứ tự ổn định | 45–47 |
| lesson-22 | Gom nhóm và lọc sau tổng hợp | 47–48 |
| lesson-23 | Hợp, giao và hiệu | 48–50 |
| lesson-24 | Chọn đúng phép JOIN | 50–56 |
| lesson-25 | EXISTS phải kiểm tra đúng đối tượng | 56–58 |
| lesson-26 | VIEW và điều kiện ghi | 58–60 |
| lesson-27 | Bảng thời gian lưu phiên bản | 60–61 |
| lesson-28 | Đọc kế hoạch thay vì đoán tốc độ | 61–65 |
| lesson-29 | Khối lệnh, IF và CASE | 67–68 |
| lesson-30 | WHILE, BREAK, CONTINUE và GOTO | 67–69 |
| lesson-31 | Thủ tục • từ top 5 tới top N | 70–71 |
| lesson-32 | Thủ tục • OUTPUT, RETURN và tập dòng | 70–71 |
| lesson-33 | Thủ tục • nhiều lệnh cùng thành công | 70–71, 86–88 |
| lesson-34 | Hàm • giá sau giảm | 72–73 |
| lesson-35 | Hàm • một biểu thức hay nhiều hàng? | 72–73 |
| lesson-36 | Hàm • xây bảng kết quả qua nhiều bước | 72–73 |
| lesson-37 | Trigger • chọn sự kiện và thời điểm | 73–75 |
| lesson-38 | Trigger • sửa trgCalculateAmount | 30–31, 39, 75 |
| lesson-39 | Trigger • tồn kho theo chênh lệch | 74–76 |
| lesson-40 | Trigger • thay thao tác và quản lý vòng đời | 74–76 |
| lesson-41 | Đọc lần lượt bằng CURSOR | 76–78 |
| lesson-42 | #Bảng_tạm, ##Toàn_cục và @Biến_bảng | 79–80 |
| lesson-43 | Một giao tác, hai vế thay đổi | 82–84 |
| lesson-44 | SAVE TRAN và điểm quay lui | 83–86 |
| lesson-45 | TRY…CATCH và tín hiệu lỗi | 85–88 |
| lesson-46 | COMMIT bên trong chưa phải kết thúc | 88 |
| lesson-47 | Nhìn lịch đọc ghi để nhận ra bốn lỗi | 90–92 |
| lesson-48 | Lịch biểu và nhãn thời gian | 93–94 |
| lesson-49 | Khóa, chờ và vòng chờ | 94–97 |
| lesson-50 | Đọc có khóa hay dùng phiên bản? | 97–98 |
| lesson-51 | Full-text Search khác LIKE ở đâu? | 100–102 |
| lesson-52 | Sao lưu nào là nền, sao lưu nào nối tiếp? | 103–105 |
| lesson-53 | Khôi phục đúng chuỗi | 105–108 |
| lesson-54 | Di chuyển tệp và sao lưu | 108–109 |
| lesson-55 | Xác thực và phân quyền theo phạm vi | 109–111 |
| lesson-56 | Chuyển kiểu • định dạng ngày không mơ hồ | 113–114 |
| lesson-57 | FORMAT • ngày, giờ, số và tiền tệ | 114–121 |

## Điểm cần đối chiếu với ví dụ nguồn

Các bài sau lưu đoạn tham chiếu riêng với nhận xét và ví dụ học. Dấu cách, thụt dòng và ngắt trang có thể khác bản in. Không chạy khối trích dẫn như mã mẫu đã sửa.

| Bài | PDF | Điều cần kiểm tra |
|---|---|---|
| lesson-15 | 41–43 | Không phải mọi bảng có FK đều bị cấm TRUNCATE: phân biệt bảng tham chiếu và bảng bị bảng khác tham chiếu. Không dùng khi system-versioning đang bật. |
| lesson-16 | 43–44 | PDF dùng dấu nháy cong ở N’Sư…; dùng nháy đơn thẳng. Nếu bỏ TelNo cho nhiều dòng, UNIQUE một cột có thể từ chối NULL tiếp theo. |
| lesson-18 | 43–44 | PDF tr. 44 chuyển EmpID từ char(7) sang SuppID char(6), so Gender với 'F' dù ERD dùng bit. Không cắt mã tùy tiện, không mặc định mã hóa giới tính. |
| lesson-21 | 45–47 | Không có ORDER BY thì không được bảo đảm thứ tự khóa chính; ALL giữ dòng lặp, không phải dấu *. |
| lesson-24 | 50–56 | Không cộng máy móc hai số dòng trừ một; mã trùng nhiều lần có thể nhân số hàng. |
| lesson-25 | 56–58 | NOT IN có NULL có thể cho UNKNOWN; EXISTS không tương quan có thể đúng cho mọi dòng ngoài. |
| lesson-26 | 58–60 | WITH READ ONLY không thuộc cú pháp CREATE VIEW của SQL Server. Quản lý quyền SELECT và quyền ghi riêng. |
| lesson-29 | 67–68 | Mã gốc so 10000 trong khi thông báo nói 100000. Phải thử số giữa hai mốc. |
| lesson-31 | 70–71 | Gọi prBestSell_Top 3 khi mới tạo prBestSell_Top5 sẽ không tìm thấy đúng thủ tục. |
| lesson-34 | 72–73 | Trong lời gọi UDF bằng SELECT, không bỏ vị trí của tham số có mặc định; dùng DEFAULT. Đơn giá hoặc số lượng quá lớn vẫn có thể gây tràn. |
| lesson-38 | 30–31, 39, 75 | Phần mô tả tr. 75 ghi QtyOrdered, thuộc chiều bán; DDL chi tiết nhập dùng QtyReceipted. Hai IN độc lập không bảo toàn cặp khóa. |
| lesson-56 | 113–114 | Tránh nháy cong và ngày nhập kiểu 03/04 không nêu quy ước. |
| lesson-57 | 114–121 | Tr. 121 ghi vn-VN và kết quả D8 là 00000021. Dùng vi-VN và kiểm tra giá trị đầu vào 20. Không sắp xếp giá theo chuỗi đã định dạng. |

## Phụ lục hàm

I. CAST, CONVERT (113–114) • II. FORMAT (114–121) • phần còn lại (121–126): nhóm logic, toán, chuỗi và thời gian. Nếu tên xuất hiện trong hai hệ, đối chiếu cách gọi trong cột ghi chú của thư viện, không cộng hai lần. Ví dụ T-SQL là bài đọc, không phải bản sao nguyên văn; các tên MySQL không được dạy như cú pháp SQL Server.

| Tham chiếu | Hệ | Nhóm | Hàm |
|---|---|---|---|
| PDF tr. 113–114 | T-SQL | Chuyển kiểu | CAST, CONVERT, TRY_CONVERT |
| PDF tr. 114–121 | T-SQL | Định dạng | FORMAT |
| PDF tr. 121 | T-SQL | Logic | IIF |
| PDF tr. 122 | T-SQL | Toán học | ACOS, ASIN, ATAN, ATN2, COS, COT, RADIANS, SIN, TAN, DEGREES, EXP, LOG, LOG10, PI, POWER, SQUARE, SQRT, CEILING, FLOOR, ROUND, ABS, SIGN, RAND |
| PDF tr. 122 | T-SQL | Chuỗi | CHARINDEX, LEN, PATINDEX, LEFT, RIGHT, LOWER, UPPER |
| PDF tr. 123 | T-SQL | Chuỗi | SUBSTRING, REPLACE, REPLICATE, REVERSE, SPACE, STR, STUFF, LTRIM, RTRIM, TRIM, ASCII, CHAR, NCHAR, UNICODE, DIFFERENCE, SOUNDEX, CONCAT, PARSENAME |
| PDF tr. 123 | T-SQL | Ngày giờ | SYSDATETIME, SYSDATETIMEOFFSET, SYSUTCDATETIME, GETDATE, DATENAME, DATEPART |
| PDF tr. 123–124 | T-SQL | Ngày giờ | CURRENT_TIMESTAMP |
| PDF tr. 124 | T-SQL | Ngày giờ | DAY, DATEDIFF, DATEADD |
| PDF tr. 124–125 | T-SQL | Ngày giờ | MONTH |
| PDF tr. 124–126 | T-SQL | Ngày giờ | YEAR |
| PDF tr. 124 | MySQL | Ngày giờ MySQL | ADDDATE, ADDTIME, CONVERT_TZ, CURDATE, CURRENT_DATE, CURRENT_TIME, CURTIME, DATE_ADD, DATE_FORMAT, DATE_SUB, DATE, DAYNAME, DAYOFMONTH, DAYOFWEEK |
| PDF tr. 125 | MySQL | Ngày giờ MySQL | DAYOFYEAR, EXTRACT, FROM_DAYS, FROM_UNIXTIME, HOUR, LAST_DAY, LOCALTIME, LOCALTIMESTAMP, MAKEDATE, MAKETIME, MICROSECOND, MINUTE, MONTHNAME, NOW, PERIOD_ADD, PERIOD_DIFF, QUARTER, SEC_TO_TIME, SECOND, STR_TO_DATE |
| PDF tr. 126 | MySQL | Ngày giờ MySQL | SUBDATE, SUBTIME, SYSDATE, TIME_FORMAT, TIME_TO_SEC, TIME, TIMEDIFF, TIMESTAMP, TIMESTAMPADD, TIMESTAMPDIFF, TO_DAYS, UNIX_TIMESTAMP, UTC_DATE, UTC_TIME, UTC_TIMESTAMP, WEEK, WEEKDAY, WEEKOFYEAR, YEARWEEK |
| PDF tr. 123–126 | T-SQL | Ngày giờ | GETUTCDATE |

## Ranh giới đối chiếu và thực hành

- Tổng: 57 bài; 69 câu cuối chương tách từ bản PDF (chuẩn hóa xuống dòng và Unicode); 119 mục hàm (66 T-SQL, 53 MySQL).
- Khóa ghép của chi tiết nhập phải xác nhận bằng DDL và dữ liệu mẫu. Không thay điều kiện JOIN đủ khóa bằng hai IN độc lập; không gán cả tập inserted vào biến đơn. Đối chiếu trực tiếp bài 38, 39 và các ca thử trong phòng SQL.
- Các ví dụ về quản trị, sao lưu, tạo quyền, thao tác dịch vụ và lịch phiên song song chỉ phục vụ giải thích, không phải quyền được cấp cho tài khoản học viên. Xem README về việc chạy chấm thực và các giới hạn kiểm thử.
- Tài liệu đối chiếu kỹ thuật: [Microsoft Learn: trigger nhiều dòng](https://learn.microsoft.com/en-us/sql/relational-databases/triggers/create-dml-triggers-to-handle-multiple-rows-of-data), [hàm do người dùng định nghĩa](https://learn.microsoft.com/en-us/sql/relational-databases/user-defined-functions/create-user-defined-functions-database-engine), [phạm vi FORMAT](https://learn.microsoft.com/en-us/sql/t-sql/functions/format-transact-sql), [hàm ngày giờ MySQL](https://dev.mysql.com/doc/refman/8.4/en/date-and-time-functions.html).
