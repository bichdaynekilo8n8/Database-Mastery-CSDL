# Kiểm tra qua giao diện
- Trang chủ: hiển thị số bài theo bốn chuyên đề, thử chuyển nền sáng/tối.
- Trigger Academy: mở chuyên đề và đi vào TRIGGER-001; hiển thị yêu cầu, bộ dữ liệu và ca thử.
- SQL Playground ngoại tuyến: nút Chạy/Chấm không hoạt động khi chưa có SQL Server; nháp SQL được khôi phục sau tải lại.
- Flashcard: bắt đầu, lật đáp án và chọn “Nhớ” chuyển thẻ.
- Ngân hàng câu hỏi: mở bài tự luận, nhập đáp án mẫu, đối chiếu, hiển thị tiêu chí tự đánh giá.
- Luyện đề: hiển thị 20 đề, mở Đề 01, đồng hồ đếm xuống từ 60:00. Kiểm tra câu lý thuyết, câu INSERT, lưu SQL qua tải lại và nộp bài. Giao diện ghi 1/1 cho câu lý thuyết và “Chưa chấm” cho câu SQL có bài làm, không sinh điểm SQL giả.
- Không chạy được SQL Server Developer trong môi trường kiểm thử này. Kiểm thử dụng cụ so sánh/kết nối và điều kiện từ chối ở API khác với kiểm thử thực thi T-SQL. Chạy `npm run test:sql` theo README trong lab Docker riêng để xác minh thực thi, trước khi dựa vào điểm máy.
- Trình duyệt đã thử: Chromium trên desktop. Chưa đo tương thích thiết bị iPhone/Android thật hoặc SSMS/Windows thật.
