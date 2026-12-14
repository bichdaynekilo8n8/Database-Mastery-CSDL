# Database Mastery · Cơ sở dữ liệu II

Ứng dụng tiếng Việt để ôn học phần 5505128, dựa trên giáo trình tháng 06/2026 của ThS. Nguyễn Thị Hà Quyên, Trường Đại học Sư phạm Kỹ thuật, Đại học Đà Nẵng. **Chỉ dùng cho học tập cá nhân.** Gói này không kèm bản PDF nội bộ. Bài giảng có dẫn trang; ví dụ bổ sung, bài tập và đề luyện không phải đề thi chính thức.

## Trigger và Transaction

[Học 20 tình huống trên GitHub Pages](https://bichdaynekilo8n8.github.io/Database-Mastery-CSDL/#transactions). Chọn tình huống, thử viết Trigger, chọn chế độ giao dịch rồi viết đoạn T-SQL gọi Trigger. Mỗi lời giải giải thích cả phần dữ liệu được giữ và phần bị hoàn tác. Các ví dụ giả định phiên riêng, ban đầu không có giao dịch và IMPLICIT_TRANSACTIONS đang tắt.

- Đề mẫu mới gồm 6 câu trên thang 10. Trigger chiếm 3 điểm, Transaction 2 điểm. Đây là phân bổ để luyện tập. Bài đã nộp giữ nguyên cấu trúc cũ.
- Chọn **Thi 2 câu này** để làm riêng cặp Trigger và Transaction, mỗi câu 5 điểm. Câu chọn chế độ được chấm theo đáp án. Bài viết Transaction tự đối chiếu theo 4 tiêu chí.
- Trong SQL Server, [Trigger DML](https://learn.microsoft.com/en-us/sql/relational-databases/triggers/dml-triggers) nằm trong giao dịch của lệnh gọi. [IMPLICIT_TRANSACTIONS ON](https://learn.microsoft.com/en-us/sql/t-sql/statements/set-implicit-transactions-transact-sql) tự mở giao dịch cho DML khi chưa có giao dịch, cần chủ động kết thúc. Bài yêu cầu tự xác nhận từng lệnh dùng autocommit.

## Ôn nhanh trong một phiên ngắn

1. Mở **Ôn nhanh** và chọn Trigger, Function, Procedure hoặc INSERT INTO. Mỗi chuyên đề có 3 tình huống. Đổi đầu vào, đoán kết quả rồi đọc giải thích. Đây là ví dụ có đáp án soạn sẵn.
2. Chọn **Luyện 5 câu**. Cuối phiên, mở từng câu để xem bài làm, lời giải và giải thích. Chọn **Làm lại câu sai** để luyện đúng các câu vừa sai.
3. Chọn **Tập viết SQL**, điền từ rồi xếp dòng. Khi sai, sửa đúng các vị trí được báo trước khi mở đáp án.
4. Lần sau, **Trang chủ** cho phép tiếp tục câu đang làm, ôn thẻ đến hạn hoặc quay lại sổ lỗi. Trong từng chương giáo trình cũng có phiên 5 câu chấm ngay.

Có thể dùng phím số 1–9 để chọn đáp án và Enter để kiểm tra hoặc sang câu tiếp. Với thẻ, dùng phím cách để lật và 1–4 để đánh giá. Đánh dấu **Đã tự ôn** trong sổ lỗi chỉ đóng một lượt ôn và giữ nguyên điểm. Cảnh báo từ **Rà soát** không làm giảm điểm.

## 1. Học ngay trên Windows

1. Giải nén **toàn bộ** gói ZIP, không chạy trong cửa sổ xem ZIP.
2. Nếu chưa có, cài [Node.js](https://nodejs.org/) bản 22.13 trở lên (khuyên dùng 24 LTS), sau đó mở lại cửa sổ dòng lệnh.
3. Nhấp đúp `HOC_OFFLINE.cmd`. Giữ cửa sổ mở và vào **http://127.0.0.1:4316/** bằng Chrome hoặc Edge. Lệnh tương đương: `node tools/static-study.mjs`. Không cần cài npm, XAMPP hay SQL Server để ôn tập theo cách này.
4. Bắt đầu ở **Trigger Academy → Thử bảng ảo**. Chọn UPDATE nhiều dòng, bật “Dòng cuối có SL âm”, đối chiếu hai bảng ảo và kết quả rollback. Sau đó chuyển qua **Viết SQL**. Đừng chỉ đọc lời giải.
5. Tắt ứng dụng bằng Ctrl+C ở cửa sổ đang chạy. Không mở trực tiếp `dist/index.html` bằng `file://` vì ES Modules và PWA cần máy chủ HTTP.

**Các bản có gì khác nhau?**

| Cách mở | Có thể làm | Không tự có |
|---|---|---|
| Web riêng / `HOC_OFFLINE.cmd` · cổng 4316 | Học, mô phỏng, soạn SQL, xem gợi ý, tự đối chiếu, thi, sao lưu | Không thực thi T-SQL, không có điểm máy cho bài viết SQL |
| `CHAY_DATABASE_MASTERY.cmd` · cổng 4317 | Như trên, kèm Express; lần đầu cần mạng để cài thư viện | Tự khởi động Express **không** bật SQL Server |
| Docker Compose · cổng 4317 | Bao gồm phòng SQL Server Developer riêng nếu SQL khởi động và qua kiểm tra | Không dùng được trên GitHub Pages hay môi trường chỉ có tệp tĩnh |

Dữ liệu cá nhân nằm trong **LocalStorage đúng trình duyệt và địa chỉ đang dùng**. Chuyển từ web sang máy, đổi cổng hoặc đổi thiết bị: vào **Cài đặt → Xuất JSON**, sau đó **Nhập JSON** ở nơi mới. Chỉ nhập tệp của chính mình; thao tác nhập thay thế toàn bộ tiến độ. Không xóa dữ liệu trang hay dùng cửa sổ riêng tư nếu chưa sao lưu. Mở một thẻ học tại một thời điểm. Bộ nhớ trình duyệt có giới hạn: giữ gần nhất 5.000 lượt luyện, 250 lỗi, 80 phiên bản SQL và 20 báo cáo đề; xuất JSON định kỳ. Nếu trình duyệt không cho lưu, ứng dụng báo lỗi.

**PWA.** Sau lần tải đầu tiên, trên trình duyệt hỗ trợ, trình phục vụ nền lưu tài nguyên học tập. Chrome/Edge: chọn cài ứng dụng từ thanh địa chỉ nếu có. iPhone: mở **địa chỉ HTTPS riêng** bằng Safari, chọn Chia sẻ → Thêm vào Màn hình chính. Không dùng địa chỉ 127.0.0.1 của máy tính trên điện thoại. PWA không cài kèm SQL Server. Sau khi thay bản, mở trang khi có mạng và tải lại để lấy học liệu mới.

## 2. Chọn đường ôn

- Giáo trình: mở sáu chương, câu hỏi cuối chương và tra phụ lục theo tên/hệ quản trị. Các trang tham chiếu dùng số trang PDF, không phải số trang in dưới chân tài liệu. Bản gốc có lỗi được đặt cạnh đề xuất sửa khi có trích dẫn.
- 4 Academy: Trigger, Function, Procedure, INSERT INTO. Mở **Luyện cú pháp** để đọc, điền, xếp, viết có gợi ý, tự viết, giải nghiệp vụ và bấm giờ. Điền/xếp chỉ kiểm tra việc nhớ đúng mẫu, không phải chấm ngữ nghĩa SQL.
- **SQL Playground:** chọn bài (hoặc tự do), mở lược đồ, khóa và dữ liệu mẫu. Ctrl+Space gọi gợi ý bảng/cột/từ khóa. Ctrl+Enter chạy đoạn đang chọn, hoặc toàn bộ nếu không chọn. “Chấm SQL” luôn dùng toàn bộ bài. Mỗi lượt khởi tạo lại dữ liệu; muốn dùng đối tượng vừa tạo, gửi các lô trong cùng lần chạy, ngăn bằng `GO` đứng riêng một dòng. Bản nháp tự lưu. Nút lưu ghi thêm một phiên bản vào lịch sử.
- **Rà soát** chỉ bắt một số dấu hiệu như thiếu ngoặc, RETURNS/RETURN, nhầm cú pháp hoặc thao tác nhiều dòng. Không phải bộ biên dịch. Các mô phỏng kiến trúc, bảng ảo, giao dịch và tương tranh đều là ví dụ trực quan.
- **Ngân hàng câu hỏi / Flashcard / Sổ lỗi:** lọc theo chủ đề, chương và cấp độ, đối chiếu lỗi, tự đặt lại lịch ôn. Dùng Ctrl+K hoặc dấu / ngoài vùng nhập để tìm nhanh, phím cách để lật thẻ. **Cheat Sheet** cho phép sao chép, tải mẫu SQL và in thành PDF.
- **Luyện đề:** chọn đề hoặc đặt thời lượng, chủ đề, tỷ trọng, số câu, gợi ý. Trọng số 0 loại chủ đề. Đóng trang không dừng đồng hồ; bài quá hạn được nộp khi mở lại. Đáp án bị ẩn trong giao diện thi nhưng đây không phải hệ thống chống gian lận. Báo cáo tách câu khách quan, tự chấm, câu cần SQL Server và điểm máy. Điểm thành thạo chỉ phản ánh bài đã luyện.

## 3. Bật SQL Server thật trong phòng dùng một lần

**Chưa chạy kiểm chứng SQL Server trong môi trường đóng gói.** Hãy chạy kiểm tra ở bước 4 trước khi dựa vào điểm máy. Không gắn dữ liệu thật, ổ đĩa cá nhân, mạng trường hay máy chủ có sẵn. Cấu hình cố ý không nhận địa chỉ SQL tùy ý. Chỉ dùng riêng trên máy tin cậy, không mở cổng ra LAN/Internet, không dùng để chấm mã của người lạ.

1. Cần Docker Desktop chạy Linux containers trên máy x86-64, đủ tài nguyên cho SQL Server (nên dành ít nhất 4 GB cho Docker), Docker Compose V2. Đóng bản Express nếu đang chiếm cổng 4317.
2. Đọc [hướng dẫn Microsoft về SQL Server container](https://learn.microsoft.com/en-us/sql/linux/quickstart-install-connect-docker?view=sql-server-ver16) và [điều khoản, biến môi trường của ảnh](https://learn.microsoft.com/en-us/sql/linux/sql-server-linux-configure-environment-variables?view=sql-server-ver16). Developer dành cho phát triển/kiểm thử. **Chỉ nếu đồng ý điều khoản** mới tiếp tục.
3. Tại thư mục đã giải nén, mở PowerShell. Các lệnh sau tạo mật khẩu ngẫu nhiên mới trong phiên hiện tại, không ghi vào mã nguồn. Giữ nguyên cửa sổ này tới khi dừng Compose.

```powershell
$env:ACCEPT_EULA = 'Y'
$env:DBM_ADMIN_SECRET = 'Dbm!9' + [Guid]::NewGuid().ToString('N')
docker compose up --build -d
docker compose ps
```

4. Khi SQL Server đã sẵn sàng, mở **http://127.0.0.1:4317/**. Trong SQL Playground, chỉ khi hiện **SQL Server thật** mới có thể chạy/chấm. Nếu ứng dụng khởi động trước máy chủ, chờ và mở lại bài. Không vừa dùng giao diện vừa chạy kiểm thử hàng loạt.

```powershell
docker compose exec app node tests/sql-live.js
# Tùy chọn, thử riêng một số mã:
docker compose exec app node tests/sql-live.js trigger-019 insert-040
# Chạy toàn bộ, có thể mất nhiều thời gian do tạo CSDL mới cho từng ca:
docker compose exec app node tests/sql-live.js --all
```

5. Dừng sau khi học. Lệnh này dọn đúng bộ phòng thực hành của dự án. Không có ổ dữ liệu thường trực; tiến độ nằm ở trình duyệt.

```powershell
docker compose down
Remove-Item Env:DBM_ADMIN_SECRET
Remove-Item Env:ACCEPT_EULA
```

**Sự cố:** nếu thấy “chưa sẵn sàng”, kiểm tra `docker compose ps` và `docker compose logs --tail=30 labdb` trong cùng cửa sổ. Không gửi mật khẩu hoặc toàn bộ nhật ký cho người khác. Nếu từng ngắt giữa lúc chạy và còn CSDL tạm, bộ kiểm tra sẽ đóng phòng. Dùng `docker compose down` rồi khởi động lại riêng bộ dùng một lần, không sửa bộ kiểm tra để trỏ tới máy chủ khác.

### Cách chấm và giới hạn

- Cổng ứng dụng chỉ xuất ra 127.0.0.1. SQL Server không công bố cổng, nằm trên mạng Docker nội bộ, không gắn volume dữ liệu. Mặc định tắt; chỉ mở trong container đúng cấu hình, SQL Server Developer tên DBMLAB không có database người dùng. Không phải nền tảng nhiều khách hay sandbox dành cho tác nhân thù địch.
- Tiến trình cấp phát tạo và xóa từng CSDL tạm bằng tên ngẫu nhiên. SQL của người học, schema, seed và ca thử chạy bằng **đăng nhập hạn quyền riêng** trên CSDL tạm, không dùng tài khoản quản trị. Không đặt bí mật ở trình duyệt. Không cho trình duyệt gửi test ẩn, lược đồ hoặc chuỗi kết nối.
- Giới hạn: 16 KiB mỗi bài, tối đa 12 lô, 5 giây mỗi yêu cầu SQL, tối đa 500 dòng kết quả/24 tập/64 cột mỗi lô, một lượt chạy đồng thời và 18 lượt/phút. Có rào lọc bổ sung: dùng dbo, bí danh hai phần, `EXEC dbo.usp…`. SQL động, tên ba/bốn phần, lệnh quản trị, đổi CSDL, DROP và bảng tạm toàn cục không được hỗ trợ trong lab. Không thử backup, restore hay login thật ở đây.
- Mỗi ca thử khởi tạo riêng hai môi trường cho lời giải mẫu và bài làm. So sánh tập kết quả có giữ số lần xuất hiện, kiểu, giá trị, thứ tự nếu yêu cầu, chữ ký đối tượng và trạng thái đầy đủ của bảng. Bỏ qua thứ tự ID tự tăng chỉ trên bốn bảng nhật ký có khóa đại diện. Kiểm tra OUTPUT, RETURN qua lô gọi trong những đề dùng các đầu ra đó. Nếu đối chứng không chạy, không chấm lượt ấy.
- Rubric mặc định: 20% đối tượng, 20% cấu trúc, 40% công khai, 20% ca ẩn. Một ca thất bại không được ghi hoàn thành. Không so khớp nguyên chuỗi SQL. Kiểm thử hữu hạn không chứng minh đúng với mọi đầu vào hay loại trừ mọi bài hardcode. Phép so sánh kiểu/giá trị nghiêm ngặt và phạm vi cú pháp có thể loại cách viết khác. Cần xem lại thủ công các câu có tranh chấp.
- Thông tin nguồn và các giả định lược đồ: [SCHEMA_NOTES.md](docs/SCHEMA_NOTES.md). Quyền trên schema theo [Microsoft Learn](https://learn.microsoft.com/en-us/sql/t-sql/statements/grant-schema-permissions-transact-sql?view=sql-server-ver16).

## 4. Xây dựng, kiểm thử và triển khai

**Không cần các bước sau nếu chỉ học.** Thư mục `dist/` có đủ font, CodeMirror, icon và mã tĩnh. Không tải thư viện từ CDN. Giấy phép ở `dist/lib/LICENSES.txt`. Trong thư mục dự án:

```powershell
npm ci --ignore-scripts --no-audit
npm run assets
npm test
```

`npm run assets` đồng bộ tài nguyên và tạo danh mục PWA; chạy lại sau khi sửa học liệu hoặc mã tĩnh. `npm test` dùng Node Test Runner, bao gồm kiểm tra dữ liệu, kết xuất HTML từ module, thuật toán và hợp đồng REST (không kết nối SQL Server). Kiểm thử trình duyệt tùy chọn: giữ `HOC_OFFLINE.cmd` mở, dùng PowerShell thứ hai:

```powershell
npx playwright install chromium
npm run test:e2e
```

Tệp `tests/sql-live.js` không giả lập SQL Server. Nó thoát với mã 2 nếu không có bộ máy chủ riêng. Trong Docker dùng các lệnh ở mục 3.

**Triển khai:** chỉ đưa **nội dung `dist/`** lên máy chủ tĩnh riêng có HTTPS và kiểm soát truy cập. Không công khai tài liệu nội bộ, ca ẩn, thư mục tác giả hoặc mật khẩu. Phần backend chỉ triển khai trên loopback bằng Compose như mục 3. Hai bản tách biệt theo thiết kế; website từ xa không gọi SQL trên máy cá nhân.

**Cấu trúc:** `dist/data` học liệu; `dist/js` giao diện và các bộ xử lý; `backend/server.js` API, `backend/sandbox.js` môi trường SQL, `backend/grade.js` đối chiếu kết quả, `backend/sql` các lược đồ; `tests` kiểm thử; `authoring` và `tools` công cụ tái tạo. Xem [độ phủ giáo trình](CURRICULUM_COVERAGE.md) và [tình trạng thực hiện](DEVELOPMENT_TRACKER.md).
