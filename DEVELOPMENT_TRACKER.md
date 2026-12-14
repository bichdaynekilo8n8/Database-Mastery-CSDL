# Database Mastery · trạng thái thực hiện

Tài liệu nguồn: bài giảng CSDL II, 06/2026, 127 trang PDF. Nội dung phục vụ học tập cá nhân. Các số lượng nên đối chiếu lại bằng `npm test` sau mỗi lần sửa.

| Giai đoạn | Kết quả thực hiện | Kiểm chứng / giới hạn |
|---|---|---|
| 01 · Khảo sát | Đọc giáo trình, phân mục, truy nguồn theo trang PDF, lập bản đồ đối chiếu. | Xem `CURRICULUM_COVERAGE.md`. Không đính kèm giáo trình gốc trong gói triển khai. |
| 02 · Học liệu, giao diện | Sáu chương, bài học có trường khái niệm, giải thích, mục đích, mẫu, phân tích, ví dụ, dự kiến kết quả, lỗi, mẹo, thực hành, tự nhớ lại. Học không khóa thứ tự. | Kiểm tra kết xuất bài học và liên kết bằng Node; không khẳng định mọi trích dẫn đã được giảng viên xác nhận. |
| 03 · Chuyên đề | Trigger, Function, Procedure, INSERT INTO; so sánh đối tượng, mô phỏng, bảy cấp luyện cú pháp, 73 + 50 + 50 + 40 bài, 6 bộ dữ liệu. | Tên, ID, giao diện schema, rubric, test công khai/ẩn và cổng đầu vào được kiểm tra; không đồng nghĩa đã biên dịch SQL. |
| 04 · Thực hành | CodeMirror 5, hỗ trợ gợi ý, lưu nháp, SQL riêng từng lượt, Express, mssql, Docker Compose, kiểm thử kết quả, metadata và trạng thái bảng. | Đã kiểm thử thuật toán trên dữ liệu tổng hợp và hợp đồng HTTP. **Chưa khởi động Docker/SQL Server thật**; chưa xác nhận toàn bộ câu SQL, quyền cấp phát và độ cách ly trong vận hành. |
| 05 · Tự luyện | Flashcard, 10 dạng câu hỏi, đề mẫu, đề tùy chọn, chấm tự động khách quan và tự đối chiếu với các câu tự luận, đồng hồ lưu mốc thời gian. | Kiểm tra lịch ôn, định dạng, bộ ghép đề, điểm, lịch sử; bản web không chấm SQL thật. |
| 06 · Cá nhân hóa | Dashboard, tám lộ trình, tìm kiếm, sáng/tối, tập trung, bảng trọng số, sổ lỗi, theo dõi làm chủ, JSON, Cheat Sheet, PWA. | Bộ nhớ theo trình duyệt. Không đồng bộ đám mây. Học trên một thẻ tại một thời điểm. |
| 07 · QA | Chạy `npm test`, rà hiển thị trình duyệt, kiểm tra tài nguyên PWA. Đã sửa xung đột ID đồng hồ và khôi phục phiên có thời hạn trống. | `tests/browser.js` để người dùng chạy tự động trên Chromium. Chưa kiểm chứng trên máy Windows vật lý, iPhone/Android thật, chức năng cài PWA từng nền tảng hoặc SQL Server thật. |

## Số liệu kiểm tra tại thời điểm đóng gói

- 57 bài học được dẫn trang, 119 mục hàm có nhãn hệ quản trị, 626 câu hỏi gồm 69 câu cuối chương, 276 thẻ, 20 đề mẫu.
- 213 bài SQL. 298 ca công khai và 274 ca ẩn được chuẩn bị trong mã nguồn; đây là số ca **đã soạn**, không phải số ca đã chạy trên máy chủ.
- 27/27 kiểm thử Node đạt ở bản ứng dụng trước đóng gói. Không tính bộ SQL thật hoặc tập lệnh Playwright dành cho người dùng vào con số này.

## Phạm vi nghiệm thu

- Đã kiểm tra tự động: số lượng và liên kết dữ liệu; học liệu có đáp án; kết xuất các trang bằng module; lượt ôn, câu hỏi, dữ liệu lưu; mô phỏng DML; giới hạn cổng HTTP, so sánh đa tập và kiểu dữ liệu, lưu ý thứ tự, phản hồi khi không có SQL Server.
- Đã xem trong trình duyệt: dashboard, đổi sáng/tối, mở Trigger Academy, SQL Playground ngoại tuyến lưu nháp qua tải lại, lật và đánh giá thẻ, đối chiếu tự luận, khởi động đề, bộ đếm giảm, nháp SQL còn sau tải lại, nộp đề và báo cáo phân tách 1/1 lý thuyết với câu SQL chưa chấm.
- Cần xác minh ở máy có Docker: `docker compose exec app node tests/sql-live.js --all`. Không tự nhận 213 lời giải đã chạy trên SQL Server. Nếu bộ đối chứng báo lỗi thì giữ trạng thái chưa chấm, đối chiếu đề và dữ liệu, sửa bộ bài trước khi sử dụng điểm.
- Kiểm thử đầu ra không thể bảo đảm tuyệt đối tính đúng đắn, chống hardcode hay cho điểm mọi cách viết tương đương. Bảng điểm không phải cam kết kết quả kỳ thi.
