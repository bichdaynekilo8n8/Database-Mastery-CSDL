"""Lessons: chapter, page mapping and source anchors are separate from added teaching examples."""
chapters=[dict(id=i,title=t,pages=p) for i,(t,p) in enumerate([
 ("Tổng quan hệ quản trị CSDL SQL Server","11–23"),("Thao tác với dữ liệu trong SQL Server","24–66"),("Lập trình trong SQL Server","67–81"),("Quản lý Transaction","82–89"),("Quản lý tương tranh","90–99"),("Các vấn đề thực tiễn trong DBMS","100–112")],1)]
lessons=[]
def lesson(sec,pages,title,concept,explain,use,syntax,example,lines,result,mistake,tip,task,check,answer,skill="general",original="",diagram="",extra=""):
    pages=str(pages); chapter=int(sec[0]); n=len(lessons)+1
    title=title.strip()
    lessons.append(dict(id=f"lesson-{n:02}",chapter=chapter,section=sec,pages=pages,title=title,concept=concept,explain=explain,use=use,syntax=syntax,example=example,lines=lines.split('|'),result=result,mistake=mistake,tip=tip,task=task,check=check,answer=answer,skill=skill,source=f"PDF tr. {pages} · §{sec}",original=original,diagram=diagram,extra=extra))

lesson("1.1","11–12","Ai xử lý câu truy vấn?",
"SQL Server là hệ quản trị cơ sở dữ liệu quan hệ (RDBMS) của Microsoft. Máy khách gửi yêu cầu bằng T-SQL, máy chủ xử lý và trả kết quả.",
"SSMS là công cụ gửi lệnh. Đóng cửa sổ SSMS không đồng nghĩa với dừng dịch vụ lưu và xử lý dữ liệu.",
"Khi phân biệt chương trình khách, dữ liệu và dịch vụ CSDL.",
"SELECT biểu_thức AS tên_cột;","SELECT 4 + 6 AS Tong;",
"Khách gửi biểu thức 4 + 6.|Máy chủ tính và đặt tên cột là Tong.|Ứng dụng nhận một dòng.","Tong = 10.",
"Nhầm một tệp dữ liệu với toàn bộ phần mềm quản trị.","Nơi gõ lệnh không nhất thiết là nơi chạy lệnh.",
"Vẽ chiều đi và về của truy vấn nếu khách và máy chủ nằm trên hai máy khác nhau.",
"Trong mô hình client/server, SSMS giữ vai trò nào?","Máy khách gửi truy vấn, nhận và hiển thị kết quả.",
diagram="Ứng dụng / SSMS → Protocol Layer → Relational Engine ⇄ Storage Engine\nỨng dụng / SSMS ← Kết quả TDS ← Query Executor")
lesson("1.2.1.1",12,"Protocol Layer và TDS",
"Lớp giao tiếp thuộc SNI hỗ trợ Shared Memory, TCP/IP và Named Pipes. TDS định dạng luồng trao đổi yêu cầu và kết quả.",
"Shared Memory đòi hỏi cùng máy; TCP/IP cũng dùng được trên chính máy đó. Named Pipes dùng kênh có tên. Cổng TCP 1433 là giá trị thường gặp, không bắt buộc.",
"Khi SSMS cần biết đang dùng đường truyền nào.",
"CONNECTIONPROPERTY('net_transport')","SELECT CONNECTIONPROPERTY('net_transport') AS Kenh;",
"Chỉ đọc thuộc tính kết nối hiện tại.|Đặt bí danh Kenh để dễ đọc.","Tùy kết nối, ví dụ TCP hoặc Shared memory.",
"Coi tên localhost là bằng chứng chắc chắn của một giao thức.","Cùng máy có thể dùng vùng nhớ chung.",
"So sánh kết nối đến . và một instance có tên trên máy khác.",
"Giao thức nào trong ba loại không dùng được giữa hai máy?","Shared Memory.")
lesson("1.2.1.2","13–14","Từ văn bản SQL đến kế hoạch",
"Ở mô hình giản lược của giáo trình, CMD Parser kiểm tra cú pháp và ngữ nghĩa, tạo cây truy vấn. Optimizer chọn kế hoạch; Query Executor thực hiện.",
"Binding gắn tên vào đối tượng. Câu đúng ngữ pháp vẫn có thể gọi nhầm cột. Optimizer cân nhắc chi phí CPU, bộ nhớ và I/O cho DML; không mô tả CREATE/ALTER đơn thuần như một SELECT cần chọn đường đọc.",
"Khi xác định truy vấn hỏng trước hay trong lúc thực hiện.",
"SELECT bí_danh.cột FROM nguồn AS bí_danh;","SELECT p.Gia FROM (VALUES (120),(80)) AS p(Gia) WHERE p.Gia < 100;",
"VALUES cung cấp hai dòng có cột Gia.|WHERE chọn giá nhỏ hơn 100.|SELECT trả cột đã liên kết.","Một dòng, Gia = 80.",
"Cho rằng câu thiếu dấu phẩy và câu tham chiếu cột không tồn tại là cùng một lỗi.","Kiểm tra → chọn cách làm → thực thi.",
"Đổi p.Gia ở SELECT thành p.GiaBan, rồi nêu bước phát hiện lỗi.",
"Bộ phận nào chọn cách thực thi dựa vào ước lượng chi phí?","Optimizer.",
diagram="T-SQL → Phân tích → Liên kết tên → Cây truy vấn\n→ Tối ưu → Kế hoạch → Thực thi ⇄ Access Methods")
lesson("1.2.1.3","14–17","Trang, extent và bộ đệm",
"Storage Engine làm việc với tệp dữ liệu và log. Một page 8 KiB, phần đầu 96 byte; 8 page liên tiếp tạo một extent 64 KiB. Uniform dành cho một đối tượng, mixed có thể chia sẻ.",
"Access Methods truy cập cấu trúc lưu trữ. Buffer Manager giữ trang trong buffer pool, giảm đọc đĩa; trang đã đổi nhưng chưa ghi xuống là dirty page. Plan cache chứa kế hoạch, khác data cache. Transaction Manager phối hợp log và tính toàn vẹn.",
"Khi tính dung lượng hoặc phân biệt đọc từ bộ nhớ với đọc từ tệp.",
"SELECT số_extent * 8 * 8 AS KiB;","SELECT 3*8 AS SoTrang, 3*8*8 AS KiB;",
"Nhân 3 extent với 8 trang.|Mỗi trang chiếm 8 KiB, kể cả phần quản lý.","24 trang, 192 KiB; không phải toàn bộ đều chứa bản ghi.",
"PDF tr. 16 có chỗ gọi SELECT là DDL. SELECT là truy vấn dữ liệu; CREATE, ALTER mới là ví dụ DDL.","Plan lưu cách làm; data lưu trang.",
"Phân loại .mdf chính, .ndf phụ và .ldf nhật ký; phân biệt tên logic với đường dẫn vật lý.",
"Phần nào ghi nhận các thay đổi để phục hồi giao tác?","Nhật ký giao tác (transaction log); .ldf là đuôi thường dùng.",
extra="Mỗi CSDL có một tệp chính, tùy chọn tệp phụ, tối thiểu một tệp log. Trang dữ liệu, chỉ mục, LOB lưu nội dung; GAM/SGAM theo dõi extent, PFS theo dõi trang và chỗ trống, IAM ánh xạ cấp phát; DCM và BCM theo dõi thay đổi liên quan sao lưu.")
lesson("1.2.2","17–19","Bốn dịch vụ không thay thế nhau",
"SQL Server Service chạy Database Engine; SQL Server Agent lập lịch job; Browser cung cấp thông tin kết nối theo instance; MSDTC điều phối giao tác phân tán.",
"Agent cần Engine. Browser thường dùng UDP 1434 để giúp tìm cổng, không thực thi SELECT. Một giao tác nội bộ bình thường không cần MSDTC.",
"Khi ứng dụng còn truy vấn được nhưng công việc định kỳ không chạy.",
"SELECT SERVERPROPERTY('Edition');","SELECT SERVERPROPERTY('Edition') AS Ban, @@SERVICENAME AS DichVu;",
"Đọc edition và tên dịch vụ của phiên đang kết nối.","Một hàng phụ thuộc máy chủ; không cho biết job có chạy thành công hay không.",
"Tìm Agent trong bản Express vốn không có dịch vụ đó.","Engine xử lý, Agent hẹn giờ, Browser chỉ đường, MSDTC phối hợp.",
"Chọn dịch vụ cho tác vụ backup mỗi tối trên bản có Agent; nêu cách kiểm tra trong Configuration Manager hoặc SSMS.",
"Công cụ nào điều phối một giao tác qua nhiều máy chủ?","MSDTC.")
lesson("1.2.3","19–20","Tích hợp, báo cáo và phân tích",
"SSIS chuyển và biến đổi dữ liệu; SSRS xây dựng, quản lý và phân phối báo cáo; SSAS phục vụ mô hình phân tích, gồm OLAP.",
"Muốn xem doanh số theo tháng và chi nhánh, trước hết hợp nhất nguồn, định nghĩa cách tính doanh số, sau đó xuất báo cáo.",
"Khi chọn dịch vụ BI theo sản phẩm đầu ra.",
"SELECT nhóm, SUM(giá_trị) FROM nguồn GROUP BY nhóm;","SELECT t, SUM(v) AS Tong FROM (VALUES (1,10),(1,25),(2,9)) a(t,v) GROUP BY t ORDER BY t;",
"Ba giao dịch của hai tháng.|Cộng từng tháng rồi sắp theo tháng. Đây là ví dụ dữ liệu cho báo cáo, không khởi chạy dịch vụ BI.","Tháng 1: 35; tháng 2: 9.",
"Coi SSIS là công cụ thiết kế giao diện báo cáo.","I: Integration; R: Reporting; A: Analysis.",
"Chọn dịch vụ để nhập CSV, phân tích theo chiều thời gian rồi xuất báo cáo định kỳ.",
"Report Builder và Report Designer thuộc nhóm nào?","SSRS.",
extra="SSIS có Import and Export Wizard, Designer và API. Trong SSRS, Builder ưu tiên báo cáo nhanh, Designer hỗ trợ tùy biến, Manager quản trị và Server xử lý, phân phối.")
lesson("1.3","20–22","Edition, phiên bản và SSMS",
"Giáo trình dùng SQL Server 2017 làm ví dụ với Enterprise, Standard, Express, Developer; hướng dẫn cài Engine và SSMS riêng.",
"Build là bản biên dịch, version chỉ phiên bản, release là lần phát hành, edition là biến thể theo nhu cầu. Express phù hợp bài nhỏ; Developer dùng phát triển, kiểm thử, không dùng cho sản xuất.",
"Khi cần đối chiếu phiên bản máy chủ trước khi chọn cú pháp.",
"SELECT SERVERPROPERTY('ProductVersion');","SELECT SERVERPROPERTY('ProductVersion') AS BanBuild, SERVERPROPERTY('Edition') AS Edition;",
"Đọc thông tin chính máy chủ mà SSMS đang kết nối.","Cột phiên bản và edition; không suy ra phiên bản của SSMS.",
"Chỉ cài SSMS rồi tìm máy chủ cục bộ chưa cài.","SSMS là khách, Engine là dịch vụ.",
"Lập danh sách kiểm tra: cài instance, kiểm tra dịch vụ, mở SSMS, kết nối, chạy SELECT 1.",
"Hai lựa chọn thông dụng cho phòng thực hành cá nhân là gì?","Express hoặc Developer; kiểm tra yêu cầu tính năng trước khi chọn.")


lesson("2.1.1","24–25","Từ dữ liệu đến quan hệ",
"CSDL là tập dữ liệu liên quan được tổ chức có chủ đích; DBMS là phần mềm định nghĩa, thao tác và quản lý dữ liệu. Mô hình phân cấp có một cha, mạng cho phép nhiều cha, quan hệ dùng bộ và thuộc tính.",
"Một chương trình thu ngân và một chương trình kho có thể dùng cùng dữ liệu sản phẩm. Người quản trị thống nhất quy định và quyền truy cập.",
"Khi nhận diện hàng, cột và vai trò của phần mềm quản lý.",
"SELECT cột FROM quan_hệ;","SELECT Ma, Ten FROM (VALUES (1,N'Bút'),(2,N'Vở')) p(Ma,Ten);",
"Tạo quan hệ hai cột trong truy vấn.|Lấy mã và tên ở cả hai dòng.","Hai bộ: (1, Bút) và (2, Vở).",
"Nhầm bộ (tuple) là cột.","Bộ là hàng; thuộc tính là cột.",
"Đề xuất hai ứng dụng có thể dùng chung bảng khách hàng.",
"Điểm tách biệt chính giữa phân cấp và mạng là gì?","Số cha một bản ghi con có thể liên kết.")
lesson("2.1.2.3","25–29","Từ ERD tới bảng",
"ERM là mô hình thực thể–quan hệ, ERD là sơ đồ biểu diễn. Chen dùng hình chữ nhật và hình thoi; Crow’s Foot dùng chân quạ, vạch và vòng tròn; UML dùng bội số như 0..*.",
"Khái niệm: thống nhất nghiệp vụ. Logic: ánh xạ, xác định ràng buộc, tách nhiều–nhiều và chuẩn hóa tới ít nhất 3NF theo yêu cầu môn. Vật lý: chọn DBMS, kiểu và tạo bảng.",
"Khi lập lược đồ từ câu mô tả.",
"CREATE TABLE bảng (cột kiểu ràng_buộc);","CREATE TABLE dbo.Phong(Ma int PRIMARY KEY, Ten nvarchar(50) NOT NULL);\nCREATE TABLE dbo.NV(Ma int PRIMARY KEY, Phong int NOT NULL REFERENCES dbo.Phong(Ma));",
"Tạo phòng ban trước vì được tham chiếu.|Khóa ngoại ở phía nhiều bắt buộc trỏ tới phòng tồn tại.","Một phòng có thể chưa có nhân viên; mỗi nhân viên thuộc đúng một phòng.",
"Ép người dùng chọn kiểu lưu trữ ngay khi chưa làm rõ quan hệ.","Hỏi nghiệp vụ → kiểm tra phụ thuộc → chọn cách lưu.",
"Chuyển yêu cầu một sinh viên học nhiều môn và ngược lại thành hai quan hệ 1:N.",
"Trong Crow’s Foot, vòng tròn và chân quạ đi cùng nhau nghĩa là gì?","Không hoặc nhiều (0..*).",
diagram="Phong 1 ── 0..* NV\nSinhVien 1 ── 0..* DangKy 0..* ── 1 Mon",
extra="Bổ sung: 1NF tránh nhóm lặp, giá trị nguyên tử theo miền; 2NF loại phụ thuộc bộ phận của thuộc tính không khóa vào khóa ứng viên; 3NF yêu cầu với mỗi phụ thuộc hàm không tầm thường X → A, X là siêu khóa hoặc A thuộc một khóa ứng viên. Tách TenMon khỏi DangKy(MaSV, MaMon, TenMon) nếu MaMon → TenMon.")
lesson("2.1.4","29–32","Đọc khóa trên sơ đồ bán hàng",
"Thực thể có thuộc tính đơn trị, phức hợp, đa trị hoặc dẫn xuất. Khóa ứng viên phải duy nhất và tối thiểu; khóa đơn có một cột, khóa ghép có nhiều cột. Chọn một khóa làm PK.",
"ReceiptNoteDetail là thực thể phụ thuộc. Một phiếu chứa nhiều sản phẩm; mỗi mã sản phẩm có thể xuất hiện ở nhiều phiếu. Mỗi cột khóa vừa tham gia PK ghép vừa là FK.",
"Khi xác định một dòng để JOIN hoặc cập nhật.",
"PRIMARY KEY (RepID, ProductID)","SELECT RepID, ProductID FROM (VALUES ('R1','P1'),('R1','P2'),('R2','P1')) d(RepID,ProductID) WHERE RepID='R1' AND ProductID='P1';",
"Tạo ba cặp mã.|Lọc đồng thời cả hai phần định danh.","Chỉ (R1,P1). Nếu chỉ xét R1 sẽ trả hai dòng.",
"PDF tr. 31 có cụm “không tối thiểu”; phần giải thích tiếp theo mới chính xác: bỏ bất kỳ thành phần nào sẽ mất tính duy nhất.",
"Phiếu cho biết ở đâu, sản phẩm cho biết dòng nào.",
"Xác định thuộc tính dẫn xuất từ ngày sinh; thiết kế nơi lưu nhiều số điện thoại của một khách.",
"Những cột nào định danh chi tiết phiếu nhập ở hình 2.8?","RepID và ProductID.",
diagram="Supplier 1 ── N ReceiptNote 1 ── N ReceiptNoteDetail N ── 1 Product\nCustomer 1 ── N OrderInvoice 1 ── N OrderInvoiceDetail N ── 1 Product\nEmployee 1 ── N OrderInvoice",
extra="Quan hệ 1:1 có thể dùng FK kèm UNIQUE nếu tách hai thực thể; 1:N đặt FK ở phía N; N:N dùng bảng nối. Địa chỉ có thể tách thành nhiều phần; tuổi là giá trị dẫn xuất, không chỉ lấy hiệu hai năm khi cần tuổi tròn.")
lesson("2.2.1.1","32–35","Miền giá trị và kiểu T-SQL",
"T-SQL mở rộng SQL với biến, điều khiển, giao tác và xử lý lỗi. Các nhóm kiểu gồm chuỗi, Unicode, nhị phân, số chính xác, số gần đúng, ngày giờ và kiểu chuyên biệt.",
"decimal(p,s) có p chữ số tổng cộng và s chữ số sau dấu thập phân; tránh float cho phép tính cần chính xác thập phân. Mã có số 0 đầu nên giữ dưới dạng chuỗi.",
"Khi chọn kiểu cho bảng và tham số.",
"CAST(giá_trị AS decimal(p,s))","SELECT CAST(12.345 AS decimal(5,2)) AS Gia, N'Đà Nẵng' AS Noi;",
"Chọn 3 chữ số nguyên và 2 chữ số lẻ.|Dùng hằng Unicode cho tên địa phương.","12.35 và Đà Nẵng.",
"timestamp trong SQL Server là tên cũ của rowversion, không phải thời gian.","p là tổng, s là phần sau dấu.",
"Chọn kiểu cho mã 007, ngày sinh, lương và trạng thái có/không.",
"Giá trị dương lớn nhất của decimal(5,2) là gì?","999.99.",
extra="char/varchar và nchar/nvarchar: cố định hoặc biến đổi, n tính theo byte hoặc cặp byte, không luôn bằng số ký tự. binary/varbinary cho byte; thay text/ntext/image cũ bằng các kiểu MAX tương ứng. tinyint 0…255, smallint −32768…32767, int, bigint, bit; decimal/numeric tới 38 chữ số, money/smallmoney (trần smallmoney 214748.3647); float, real gần đúng. date, time, smalldatetime, datetime, datetime2 cùng sql_variant, uniqueidentifier, cursor, xml có mục đích riêng.")
lesson("2.2.1.2","35–36","Toán tử, biến và chú thích",
"Khai báo biến cục bộ bằng DECLARE @tên kiểu. Có thể gán lúc khai báo, bằng SET hoặc SELECT. Dùng -- cho hết dòng, /* … */ cho khối.",
"Toán tử nhân, chia, lấy dư trước cộng trừ; so sánh trước NOT, AND rồi OR. Dùng ngoặc để tránh hiểu nhầm. Các biểu thức hệ thống như @@ROWCOUNT không phải biến tự đặt.",
"Khi cần lưu kết quả trung gian cho lệnh tiếp theo.",
"DECLARE @n int = 0;\nSET @n = biểu_thức;\nSELECT @n = biểu_thức;","DECLARE @n int = 2;\nSET @n = @n + 3 * 4;\nSELECT @n = @n % 5;\nSELECT @n AS Du;",
"Khởi tạo bằng 2.|Nhân 3 với 4 trước, rồi cộng 2.|Lấy dư của 14 khi chia 5.|Trả biến.","Du = 4.",
"SELECT @n=c FROM … không có dòng giữ giá trị cũ, nhiều dòng không bảo đảm chọn đúng dòng mong muốn.",
"SET cho một biểu thức; SELECT từ nhiều dòng phải xác định rõ quy tắc.",
"Đổi phép tính thành (@n + 3) * 4 và dự đoán số dư.",
"Biến int không có giá trị khởi tạo mặc định là gì?","NULL.")
lesson("2.2.1.5","36–38","Tên đối tượng và bốn nhóm lệnh",
"DDL định nghĩa cấu trúc; DML đọc, thêm, sửa, xóa; DCL kiểm soát quyền; TCL quản lý giao tác. Schema tạo không gian tên cho đối tượng.",
"dbo là schema thường dùng. Hai bảng có cùng tên trong hai schema có thể khác cấu trúc. Tên có tiền tố tbl là quy ước, không phải cú pháp bắt buộc.",
"Khi viết tên hai phần, cấp quyền hoặc phân loại câu lệnh.",
"CREATE SCHEMA tên;\nGO\nDROP SCHEMA tên;","SELECT s.SuppID FROM dbo.tblSupplier AS s WHERE s.SuppID='S00001';",
"Xác định schema dbo và bảng tblSupplier.|Dùng bí danh s để chỉ rõ nguồn của cột.","Trong lab Bán hàng: S00001.",
"Nhầm tên schema với tên database. Không DROP SCHEMA còn chứa đối tượng.",
"DDL tạo khung; DML làm việc với các dòng.",
"Phân nhóm ALTER, GRANT, ROLLBACK và UPDATE.",
"Trong dbo.tblSupplier, dbo là gì?","Tên schema.",
extra="Hình 2.10: thuật ngữ DCL trong T-SQL là GRANT, REVOKE, DENY; đặt mốc bằng SAVE TRANSACTION, không phải câu lệnh SAVEPOINT độc lập. GO là dấu tách batch của công cụ khách.")
lesson("2.2.2.1","38–41","CREATE TABLE và toàn vẹn dữ liệu",
"PK xác định duy nhất, FK kiểm tra tham chiếu, UNIQUE chống lặp, CHECK giới hạn miền, NOT NULL cấm thiếu dữ liệu. DEFAULT cung cấp giá trị khi bỏ cột.",
"Khai báo bảng cha trước. Nếu không cho phép thiếu số lượng, CHECK (SL>0) chưa đủ vì UNKNOWN không phải FALSE. Cần NOT NULL.",
"Khi luật có thể mô tả bằng ràng buộc, ưu tiên trước trigger.",
"CREATE TABLE con (mã int PRIMARY KEY, mã_cha int REFERENCES cha(mã));","CREATE TABLE dbo.PN (Ma int PRIMARY KEY);\nCREATE TABLE dbo.CT (Ma int NOT NULL REFERENCES dbo.PN(Ma), SP int NOT NULL, SL int NOT NULL DEFAULT 1 CHECK(SL>0), PRIMARY KEY(Ma,SP));\nINSERT dbo.PN VALUES(7);\nINSERT dbo.CT(Ma,SP) VALUES(7,2);",
"Tạo bảng cha.|Tạo bảng con với khóa ghép, FK và miền SL.|Tạo phiếu 7.|Bỏ SL để dùng mặc định.","CT chứa (7,2,1). Ghi lại đúng cặp (7,2) vi phạm PK.",
"Đặt UNIQUE cho từng cột của khóa ghép khiến một phiếu chỉ còn một sản phẩm.","Ràng buộc theo cặp không phải hai ràng buộc riêng.",
"Thử thiết kế quy tắc xóa cha sao cho xóa cả các con được phép.",
"Nếu cột tham chiếu NOT NULL thì có thể đặt ON DELETE SET NULL không?","Không. Cột nhận NULL phải cho phép NULL.",
extra="NO ACTION từ chối thay đổi cha nếu còn tham chiếu trái luật. CASCADE lan thay đổi. SET NULL hoặc SET DEFAULT cần giá trị thay thế hợp lệ. Áp dụng riêng cho ON DELETE và ON UPDATE. UNIQUE một cột trong SQL Server thông thường chỉ nhận một NULL.")
lesson("2.2.2.2","41–43","ALTER, DROP và TRUNCATE",
"ALTER thay đổi cấu trúc, DROP bỏ cả bảng, TRUNCATE bỏ dữ liệu nhưng giữ cấu trúc và có thể nhắm phân vùng phù hợp. DELETE cho phép chọn dòng.",
"Trước khi đổi NOT NULL phải xử lý các giá trị còn thiếu. Trước DROP COLUMN kiểm tra ràng buộc phụ thuộc. TRUNCATE toàn bảng đặt lại IDENTITY và không kích hoạt trigger DELETE.",
"Khi cần đổi kiểu, dọn dữ liệu thử hoặc bỏ đối tượng thử.",
"ALTER TABLE bảng ADD cột kiểu;\nALTER TABLE bảng ALTER COLUMN cột kiểu NULL;\nALTER TABLE bảng DROP COLUMN cột;","CREATE TABLE #Thu(Id int IDENTITY, Ten nvarchar(20));\nALTER TABLE #Thu ADD Gia int NULL;\nINSERT #Thu(Ten) VALUES(N'Vở');\nTRUNCATE TABLE #Thu;\nSELECT COUNT(*) AS SoDong FROM #Thu;\nDROP TABLE #Thu;",
"Tạo bảng tạm rồi thêm cột.|Thêm một hàng.|Xóa toàn bộ hàng, vẫn có thể đếm.|Bỏ bảng sau khi xem.","SoDong = 0 trước DROP.",
"Không phải mọi bảng có FK đều bị cấm TRUNCATE: phân biệt bảng tham chiếu và bảng bị bảng khác tham chiếu. Không dùng khi system-versioning đang bật.",
"DELETE chọn hàng; TRUNCATE dọn bảng; DROP bỏ bảng.",
"Mô tả thứ tự bỏ constraint rồi bỏ cột Email của một bảng thử.",
"Có thể đặt WHERE sau TRUNCATE TABLE không?","Không.",
original="CREATE PARTITION SCHEMA schem_name\nAS PARTITION func_name\nTO (groupfile_name) ;",
extra="PDF tr. 43: từ khóa đúng là SCHEME. Mẫu quản trị ngoài phòng thực hành: CREATE PARTITION FUNCTION pf(int) AS RANGE LEFT FOR VALUES(100); CREATE PARTITION SCHEME ps AS PARTITION pf ALL TO ([PRIMARY]); CREATE TABLE dbo.PartDemo(id int) ON ps(id); Phân vùng tách hàng theo giá trị của cột phân vùng, không biến bảng thành nhiều bảng độc lập.")
lesson("2.2.3.1.1","43–44","INSERT • ghép cột với giá trị",
"INSERT INTO … VALUES thêm một hoặc nhiều dòng. Cột được điền theo vị trí trong danh sách, không ghép theo dữ liệu trông có vẻ đúng.",
"Thứ tự ghi ở vế trái là hợp đồng. Không có danh sách thì phụ thuộc thứ tự cột cần cung cấp theo định nghĩa bảng. Với Unicode, giữ dấu bằng N'…' và cột Unicode phù hợp.",
"Khi đã có sẵn dữ liệu cần ghi, ví dụ hai nhà cung cấp.",
"INSERT INTO dbo.tblSupplier(SuppID,SuppName,TelNo)\nVALUES ('mã',N'tên','số');","INSERT INTO dbo.tblSupplier(SuppID,SuppName,TelNo)\nVALUES ('S00006',N'Bến Tre','0900000006'),\n       ('S00007',N'Đà Lạt','0900000007');\nSELECT SuppID,SuppAddress FROM dbo.tblSupplier WHERE SuppID IN ('S00006','S00007');",
"Kiểm tra mỗi bộ có ba giá trị.|Hai số điện thoại khác nhau vì TelNo có UNIQUE.|Đọc hai mã vừa thêm để kiểm tra mặc định.","Lab Bán hàng mới: hai dòng nhận địa chỉ mặc định Đà Nẵng, khác với tên đơn vị.",
"PDF dùng dấu nháy cong ở N’Sư…; dùng nháy đơn thẳng. Nếu bỏ TelNo cho nhiều dòng, UNIQUE một cột có thể từ chối NULL tiếp theo.",
"Cột nào, kiểu gì, có được bỏ không, khóa nào có thể trùng?",
"Thêm một nhà cung cấp khác bằng cách đảo thứ tự hai cột đầu và đảo đúng giá trị đi kèm.",
"Một dòng trong VALUES vi phạm PK thì các dòng khác trong cùng INSERT chuẩn có được lưu không?","Không với PK mặc định: câu INSERT thất bại như một đơn vị.","insert",
original="insert into tblSupplier\nvalues('NCC002',N’Sư Phạm Kỹ Thuật',N'Đà Nẵng','02363822571',N'N.T. Hà Quyên')",
extra="Bản sửa không dùng danh sách cột, theo đúng năm cột gốc: INSERT dbo.tblSupplier VALUES ('NCC002',N'Sư Phạm Kỹ Thuật',N'Đà Nẵng','02363822571',N'N.T. Hà Quyên');")
lesson("2.2.3.1.1","39–44","INSERT • NULL, DEFAULT và IDENTITY",
"Cột bỏ qua có thể nhận giá trị tự sinh, mặc định hoặc NULL nếu được phép. Nếu không có cách cấp giá trị hợp lệ, lệnh sẽ lỗi.",
"Bỏ cột có DEFAULT khác với ghi NULL. IDENTITY(seed,increment) phát số, nhưng cần PK hoặc UNIQUE nếu bắt buộc duy nhất.",
"Khi bảng có mã tự sinh hoặc muốn dùng toàn bộ giá trị mặc định.",
"INSERT INTO bảng DEFAULT VALUES;\nINSERT INTO bảng(cột) VALUES(DEFAULT);","CREATE TABLE #M(Ma int IDENTITY(10,5) PRIMARY KEY, Ten nvarchar(20) NULL DEFAULT N'Khách');\nINSERT #M DEFAULT VALUES;\nINSERT #M(Ten) VALUES(NULL),(DEFAULT);\nSELECT * FROM #M ORDER BY Ma;\nDROP TABLE #M;",
"Tạo mã bắt đầu tại 10, bước 5.|Thêm một dòng hoàn toàn mặc định.|So sánh NULL tường minh với DEFAULT.|Đọc theo mã rồi dọn bảng tạm.","(10, Khách), (15, NULL), (20, Khách) với bảng thử mới.",
"Không dựa vào IDENTITY để yêu cầu dãy số không khuyết, nhất là sau rollback.",
"Bỏ trống danh sách khác với gán NULL.",
"Đổi seed thành 100, bước nhảy thành 2 và dự đoán mã thứ ba.",
"DEFAULT VALUES thêm bao nhiêu dòng?","Một dòng nếu tất cả cột đều có cách nhận giá trị hợp lệ.","insert",
extra="Bổ sung khi có quyền và thực sự cần giữ mã: SET IDENTITY_INSERT dbo.T ON; INSERT dbo.T(Id,Ten) VALUES(9,N'Lan'); SET IDENTITY_INSERT dbo.T OFF; chỉ một bảng mỗi phiên bật được, cần bảo đảm tắt lại nếu phát sinh lỗi. Không nhập tay vào cột computed hoặc rowversion.")
lesson("2.2.3.1.1","43–44","INSERT • lấy dữ liệu từ SELECT",
"INSERT INTO đích(cột…) SELECT … FROM nguồn WHERE … đưa kết quả truy vấn vào bảng đã tồn tại.",
"Chạy riêng SELECT trước. So cả số cột, kiểu, độ dài, khóa trùng trong nguồn và so với đích. SELECT … INTO lại tạo bảng mới.",
"Khi chuyển danh sách đã lọc, kể cả từ #bảng_tạm, JOIN hoặc truy vấn con.",
"INSERT INTO đích(c1,c2) SELECT v1,v2 FROM nguồn WHERE điều_kiện;","INSERT dbo.tblSupplier(SuppID,SuppName,TelNo,SuppAddress)\nSELECT s.SuppID, s.SuppName, s.TelNo, COALESCE(s.Region,N'Đà Nẵng')\nFROM dbo.StageSupplier s\nWHERE s.Active=1 AND NOT EXISTS\n(SELECT 1 FROM dbo.tblSupplier t WHERE t.SuppID=s.SuppID OR t.TelNo=s.TelNo);",
"Chọn bốn cột đích.|Lấy đúng thứ tự, bù vùng chưa biết.|Đọc bảng nguồn phụ của lab.|Chỉ nhập dòng hoạt động chưa trùng mã hoặc điện thoại.","Lab Bán hàng mới: thêm S00002, S00004, S00005. Chạy lại không thêm dòng nào nếu không có ghi đồng thời.",
"PDF tr. 44 chuyển EmpID từ char(7) sang SuppID char(6), so Gender với 'F' dù ERD dùng bit. Không cắt mã tùy tiện, không mặc định mã hóa giới tính.",
"Nguồn đúng chưa đủ: kiểm tra đích trước khi ghi.",
"Viết SELECT dùng JOIN lấy RepID, SuppName của từng phiếu rồi chuyển vào bảng tạm mới.",
"Điểm khác biệt chính của SELECT INTO so với INSERT INTO SELECT?","SELECT INTO tạo bảng đích mới; INSERT INTO SELECT ghi vào bảng đã có.","insert",
original="insert into tblSupplier (SuppID,SuppName)\nselect EmpID,EmpName\nfrom tblEmployee\nwhere Gender='F'",
extra="Nếu chuyển theo nhân viên thì cần bảng ánh xạ mã, quy ước Gender và kiểm tra TelNo. Bản bổ sung dùng StageSupplier đã chuẩn hóa thay vì suy đoán. Với nhiều người ghi, NOT EXISTS không thay thế UNIQUE và cô lập thích hợp.")
lesson("2.2.3.1.1","43–44, 70–76, 82–87","INSERT • phối hợp thủ tục và giao tác",
"INSERT là một sự kiện DML. Có thể đặt lệnh trong thủ tục; nếu trigger tương ứng đang bật, nó chạy theo lệnh ghi.",
"Bổ sung: xác định ai sở hữu giao tác; thao tác trong TRY, kiểm tra lỗi ở CATCH. Một SELECT gọi scalar UDF có thể cung cấp giá trị cho INSERT. INSERT … EXEC nhận tập dòng của thủ tục.",
"Khi một thao tác thêm kéo theo kiểm tra và thay đổi khác.",
"INSERT INTO đích EXEC dbo.thủ_tục @tham_số;","CREATE OR ALTER PROC dbo.prCoSan AS\nSELECT ProductID, QtyOnHand FROM dbo.tblProduct WHERE QtyOnHand>0;\nGO\nCREATE TABLE #Con(Ma char(7), SL int);\nBEGIN TRAN;\nINSERT #Con EXEC dbo.prCoSan;\nSELECT COUNT(*) AS Dem FROM #Con;\nROLLBACK;\nSELECT COUNT(*) AS Sau FROM #Con;\nDROP TABLE #Con;",
"Tạo thủ tục trả hai cột ở batch riêng.|Tạo bảng tạm đúng hai kiểu.|Mở giao tác và chèn kết quả EXEC.|Đếm trước và sau hoàn tác.","Lab Bán hàng mới: Dem = 2, Sau = 0. Thủ tục tạo trước BEGIN TRAN vẫn tồn tại.",
"Không lồng INSERT … EXEC; các tập kết quả trả về phải tương thích bảng đích.",
"Kiểm tra số dòng và ảnh hưởng sau rollback, không chỉ nhìn thông báo.",
"Đổi SELECT trong thủ tục để chỉ trả sản phẩm có từ 25 đơn vị tồn.",
"ROLLBACK trong ví dụ có xóa thủ tục đã tạo trước giao tác không?","Không, thủ tục nằm ngoài phạm vi giao tác đã hủy.","insert")


lesson("2.2.3.1.2","44–45","UPDATE và DELETE có phạm vi",
"UPDATE SET thay giá trị cột của các dòng thỏa điều kiện. DELETE xóa dòng. Cả hai có thể dùng FROM để kiểm tra bảng liên quan.",
"Trước khi ghi, dùng SELECT với cùng điều kiện để kiểm tra những khóa sẽ bị tác động. Nếu JOIN trả nhiều nguồn khác nhau cho một dòng đích, hãy gom về một giá trị xác định.",
"Khi sửa hoặc loại bỏ bản ghi mà không thay cấu trúc.",
"UPDATE bảng SET cột = giá_trị WHERE điều_kiện;\nDELETE FROM bảng WHERE điều_kiện;","DECLARE @T TABLE(id int PRIMARY KEY, n int);\nINSERT @T VALUES(1,3),(2,0);\nUPDATE @T SET n=n+1 WHERE id=1;\nDELETE FROM @T WHERE n=0;\nSELECT * FROM @T;",
"Tạo hai dòng.|Cộng một vào dòng 1.|Xóa riêng dòng có n bằng 0.|Kiểm tra dữ liệu còn lại.","Chỉ còn (1,4).",
"Bỏ WHERE có thể sửa hoặc xóa cả bảng; TOP không tự xác định thứ tự.",
"Lọc bằng SELECT trước khi ghi.",
"Viết DELETE chi tiết của những phiếu có tổng tiền không quá 800000, nối bằng RepID.",
"UPDATE không khớp dòng nào có nhất thiết phát sinh lỗi không?","Không. Kiểm tra @@ROWCOUNT ngay sau lệnh.")
lesson("2.2.3.2.1","45–47","SELECT, TOP và thứ tự ổn định",
"SELECT chiếu cột, WHERE lọc dòng, DISTINCT loại bộ trùng, TOP giới hạn số dòng và ORDER BY sắp xếp theo nhiều khóa.",
"ASC tăng dần, DESC giảm dần. TOP với WITH TIES giữ các dòng bằng nhau ở biên theo toàn bộ biểu thức ORDER BY.",
"Khi chọn N sản phẩm đắt nhất và cần kết quả lặp lại được.",
"SELECT [DISTINCT] TOP (n) cột FROM bảng WHERE điều_kiện ORDER BY cột DESC;","SELECT TOP (2) ProductID,UnitPrice AS Gia\nFROM dbo.tblProduct WHERE QtyOnHand BETWEEN 0 AND 30\nORDER BY UnitPrice DESC, ProductID ASC;",
"Chỉ chọn hai cột.|BETWEEN gồm cả 0 và 30.|Ưu tiên giá cao; nếu bằng giá xét mã tăng dần.","Lab Bán hàng: P000002 (6500), P000003 (4000).",
"Không có ORDER BY thì không được bảo đảm thứ tự khóa chính; ALL giữ dòng lặp, không phải dấu *.",
"Chọn TOP phải nói rõ đầu của thứ tự nào.",
"Biến ví dụ thành tìm mọi sản phẩm đồng giá cao nhất.",
"LIKE N'B_t%' yêu cầu bao nhiêu ký tự giữa B và t?","Đúng một. Dấu % sau t khớp từ 0 ký tự trở lên.",
original="select top 3 *\nfrom tblReceiptNote\norder by RepTotalMoney desc,",
extra="Bỏ dấu phẩy thừa hoặc thêm khóa phụ: SELECT TOP (3) RepID, RepTotalMoney FROM dbo.tblReceiptNote ORDER BY RepTotalMoney DESC, RepID;")
lesson("2.2.3.2.1","47–48","Gom nhóm và lọc sau tổng hợp",
"WHERE lọc trước GROUP BY. SUM, COUNT, AVG, MIN, MAX tính trên nhóm. HAVING giữ nhóm thỏa điều kiện.",
"COUNT(*) đếm hàng; COUNT(cột) không đếm NULL. AVG trên int cho kết quả int, nên đổi sang decimal trước nếu cần phần lẻ.",
"Khi câu hỏi nhắc tới tổng, trung bình hoặc số lượng theo từng mã.",
"SELECT khóa, SUM(v) FROM nguồn WHERE … GROUP BY khóa HAVING SUM(v)>0;","SELECT ma, SUM(sl*gia) AS Tien, COUNT(*) AS Dong\nFROM (VALUES (1,2,10),(1,3,20),(2,0,99)) a(ma,sl,gia)\nWHERE sl>0 GROUP BY ma HAVING SUM(sl)<20;",
"Lấy mã, tiền và số dòng.|Dùng ba dòng thuộc hai mã.|Loại dòng SL=0, nhóm theo mã rồi so tổng lượng.","Mã 1: tiền 80, hai dòng.",
"Cộng đơn giá không phải cộng thành tiền; không đưa tổng của cùng cấp vào WHERE.",
"WHERE nhìn từng dòng, HAVING nhìn cả nhóm.",
"Thay HAVING thành SUM(sl)>=5 rồi dự đoán lại.",
"Cột ma không bọc trong hàm tổng hợp thì cần xuất hiện ở đâu?","GROUP BY ở cùng cấp truy vấn.")
lesson("2.2.3.2.2","48–50","Hợp, giao và hiệu",
"UNION gộp và loại trùng, UNION ALL giữ cả bản lặp, EXCEPT lấy hiệu trái trừ phải, INTERSECT lấy giao.",
"So theo cả hàng, phải khớp số lượng và thứ tự cột, kiểu tương thích. Khác tên bí danh không làm hai hàng khác dữ liệu.",
"Khi nối dọc hai danh sách có cùng ý nghĩa.",
"SELECT cột FROM A UNION ALL SELECT cột FROM B;","SELECT v FROM (VALUES(1),(1),(2)) a(v)\nEXCEPT\nSELECT v FROM (VALUES(2),(3)) b(v);",
"Tập trái có hai dòng 1.|EXCEPT loại bộ xuất hiện bên phải và loại trùng.|Tập phải chứa 2,3.","Chỉ một dòng 1.",
"Đổi bên EXCEPT sẽ đổi kết quả. MINUS không phải từ khóa T-SQL cho phép hiệu.",
"ALL giữ tất cả lần xuất hiện.",
"Tính số dòng nếu lần lượt dùng UNION và UNION ALL cho hai nguồn ví dụ.",
"Thay EXCEPT bằng INTERSECT được giá trị nào?","2.")
lesson("2.2.3.2.3","50–56","Chọn đúng phép JOIN",
"INNER chỉ nhận cặp khớp. LEFT hoặc RIGHT bảo toàn phía được nêu; FULL bảo toàn cả hai. CROSS tạo tích Đề-các. SELF JOIN nối một bảng bằng hai bí danh.",
"ON mô tả cặp phù hợp, có thể bằng hoặc không bằng. Với OUTER JOIN, đưa điều kiện lọc bảng phụ từ ON xuống WHERE có thể làm mất hàng không khớp.",
"Khi lấy thêm cột từ bảng liên quan nhưng phải giữ cả đối tượng chưa có giao dịch.",
"SELECT … FROM A a LEFT JOIN B b ON b.Ma=a.Ma;","SELECT a.ma, b.p FROM (VALUES(1),(2)) a(ma)\nLEFT JOIN (VALUES(1,'X'),(1,'Y'),(3,'Z')) b(ma,p) ON b.ma=a.ma\nORDER BY a.ma,b.p;",
"Giữ mọi mã trái.|Mã 1 khớp hai hàng; mã 2 không khớp.|Sắp xếp theo mã và p.","(1,X), (1,Y), (2,NULL). FULL thêm (NULL,Z). CROSS có 2×3=6 hàng.",
"Không cộng máy móc hai số dòng trừ một; mã trùng nhiều lần có thể nhân số hàng.",
"Đọc đề xem đối tượng nào không được phép biến mất.",
"Đảo bảng, đổi LEFT thành RIGHT và kiểm tra lại ba hàng.",
"INNER JOIN ở ví dụ cho mấy dòng?","Hai, vì chỉ mã 1 có đối tác và nó khớp hai lần.",
original="from tblSupplier as s\nleft join tblReceiptNote r\non s.SuppID=r.SuppN",
extra="PDF tr. 55 thiếu ký tự o ở SuppNo: SELECT s.SuppID,r.RepID FROM dbo.tblSupplier s LEFT JOIN dbo.tblReceiptNote r ON s.SuppID=r.SuppNo; Bổ sung SELF JOIN: SELECT a.ProductID,b.ProductID FROM dbo.tblProduct a JOIN dbo.tblProduct b ON a.ProductID<b.ProductID; mỗi cặp khác nhau xuất hiện một lần.")
lesson("2.2.3.2.4","56–58","EXISTS phải kiểm tra đúng đối tượng",
"Truy vấn con có thể xuất hiện trong SELECT, WHERE hoặc HAVING. Một biểu thức vô hướng cần một cột, tối đa một hàng; IN kiểm tra thành viên, EXISTS kiểm tra có hàng.",
"Một phiếu đắt ở nơi khác không chứng minh chính nhà cung cấp đang xem có phiếu đắt. Muốn xét tổng các phiếu thì phải gom theo mã.",
"Khi chỉ cần biết có hay không, tránh nhân dòng của truy vấn ngoài.",
"WHERE EXISTS (SELECT 1 FROM con WHERE con.FK=cha.PK)","SELECT s.SuppID FROM dbo.tblSupplier s\nWHERE s.SuppName LIKE N'%B%' AND EXISTS (\n SELECT 1 FROM dbo.tblReceiptNote r WHERE r.SuppNo=s.SuppID\n GROUP BY r.SuppNo HAVING SUM(r.RepTotalMoney)>600000);",
"Lấy mã từ bảng ngoài.|Kiểm tra tên chứa B.|Liên kết đúng nhà cung cấp.|Chỉ giữ nhóm vượt ngưỡng.","Lab mới: không dòng nào. Nếu tên có B và có hai phiếu 400000, 300000 thì tổng 700000 đạt.",
"NOT IN có NULL có thể cho UNKNOWN; EXISTS không tương quan có thể đúng cho mọi dòng ngoài.",
"Gạch chân cặp FK–PK trong truy vấn tương quan.",
"Đổi yêu cầu thành chỉ cần có một phiếu trên 600000.",
"Trong scalar subquery, khi không có hàng thì nhận gì?","NULL.",
original="select SuppID,SuppName,SuppAddress\nfrom tblSupplier\nwhere SuppName like '%B%' and exists\n(select SuppNo\nfrom tblReceiptNote\nwhere RepTotalMoney > 600000)",
extra="= ANY so với một cột tương đương IN. > ANY đòi ít nhất một so sánh đúng; > ALL cần đúng với mọi giá trị. Trên tập rỗng, ANY sai, ALL đúng. Không mặc định mọi truy vấn con tự loại dòng trùng.")
lesson("2.3","58–60","VIEW và điều kiện ghi",
"Khung nhìn định nghĩa một truy vấn có thể dùng như bảng. Có thể cấp quyền hẹp trên view để chỉ lộ những dòng và cột cần thiết.",
"WITH CHECK OPTION buộc hàng được thêm hoặc sửa qua view tiếp tục thỏa điều kiện. SCHEMABINDING ràng buộc lược đồ nguồn, không phải cơ chế chọn schema khác.",
"Khi muốn cho xem thông tin công việc mà không kèm lương.",
"CREATE OR ALTER VIEW dbo.Ten AS SELECT … FROM … WITH CHECK OPTION;","CREATE OR ALTER VIEW dbo.vEmp AS\nSELECT EmpID, EmpName, Email, Position FROM dbo.tblEmployee\nWHERE Position IS NOT NULL WITH CHECK OPTION;\nGO\nSELECT EmpID FROM dbo.vEmp;",
"Tạo view ở đầu batch.|Không đưa cột Salary vào danh sách.|Giữ nhân viên có vị trí và ngăn ghi ra ngoài tập này.|Tách batch để đọc view.","Lab mới: E000001.",
"WITH READ ONLY không thuộc cú pháp CREATE VIEW của SQL Server. Quản lý quyền SELECT và quyền ghi riêng.",
"Muốn biết ghi được hay không, lần cột về đúng bảng gốc.",
"Giải thích vì sao không thể sửa trực tiếp giá trị SUM trong view báo cáo.",
"WITH CHECK OPTION ngăn UPDATE nào trong ví dụ?","UPDATE qua view đặt Position thành NULL.",
original="ALTER VIEW view_name [(column_commalist)] AS\nQuery_statement [WITH READ ONLY]| [WITH [level] CHECK OPTION]",
extra="DROP VIEW dbo.vEmp chỉ bỏ định nghĩa. Các giới hạn ghi liên quan ánh xạ trực tiếp về một bảng cơ sở, DISTINCT, GROUP BY, cột tính toán và ràng buộc. Không kết luận cứ có DEFAULT là không thể ghi. INSERT nguồn tr. 60 đưa 5 giá trị vào view 4 cột, cần chỉ rõ 4 cột phù hợp.")
lesson("2.4","60–61","Bảng thời gian lưu phiên bản",
"Temporal table gồm bảng hiện hành có khóa chính, hai cột datetime2 NOT NULL xác định thời hạn UTC, PERIOD FOR SYSTEM_TIME và liên kết tới lịch sử.",
"Khi UPDATE hoặc DELETE, phiên bản trước chuyển vào bảng lịch sử. INSERT mới không tự tạo bản cũ.",
"Khi phải truy ra trạng thái giá tại thời điểm trong quá khứ.",
"SELECT … FROM dbo.Bang FOR SYSTEM_TIME AS OF '2026-01-01T00:00:00';","CREATE TABLE dbo.GiaLichSu(\n Ma int PRIMARY KEY, Gia int NOT NULL,\n Tu datetime2 GENERATED ALWAYS AS ROW START NOT NULL,\n Den datetime2 GENERATED ALWAYS AS ROW END NOT NULL,\n PERIOD FOR SYSTEM_TIME(Tu,Den)\n) WITH (SYSTEM_VERSIONING=ON (HISTORY_TABLE=dbo.GiaCu));\nINSERT dbo.GiaLichSu(Ma,Gia) VALUES(1,25);\nSELECT COUNT(*) FROM dbo.GiaCu;",
"Khai báo khóa và dữ liệu.|Hai đầu mốc lần lượt là ROW START, ROW END.|Bật ghi lịch sử.|Chỉ INSERT rồi đếm hàng lịch sử.","Nếu tạo mới thành công: 0 dòng lịch sử. Cần SQL Server hỗ trợ temporal.",
"Không khai báo cả hai cột cùng là ROW START; đọc đúng ví dụ tr. 61.",
"Bảng hiện tại giữ mới, bảng lịch sử giữ cũ.",
"Nêu trạng thái giá khi thay đổi từ 25 sang 30 ở giao tác sau.",
"Khi ghi lịch sử, hệ thống dùng mốc theo múi giờ nào?","UTC.")
lesson("2.5","61–65","Đọc kế hoạch thay vì đoán tốc độ",
"Execution Plan mô tả cách đọc bảng, nối và tổng hợp. Estimated Plan không chạy truy vấn; Actual Plan thu số liệu khi thực thi. Scan duyệt cấu trúc còn Seek định vị vùng khóa.",
"Chỉ mục clustered dạng hàng lưu dòng ở lá; nonclustered có khóa và định vị dòng, có thể chứa thêm cột. Nhiều chỉ mục tốn nơi lưu và chi phí ghi.",
"Khi cần phân biệt lọc gần hết bảng với tìm một mã hiếm.",
"CREATE NONCLUSTERED INDEX tên ON bảng(cột1,cột2);\nDROP INDEX tên ON bảng;","SET STATISTICS IO ON;\nSET STATISTICS TIME ON;\nSELECT ProductID FROM dbo.tblProduct WHERE QtyOnHand=8;\nSET STATISTICS TIME OFF;\nSET STATISTICS IO OFF;",
"Bật thống kê đọc và thời gian trong SSMS.|Đặt điều kiện trực tiếp trên cột, tương đương QtyOnHand+2=10 với dữ liệu thông thường.|Trả lại thiết lập.","Không dòng nào trong lab mới; số lần đọc và thời gian phải đo trên máy đang chạy.",
"Đổi thứ tự AND không bảo đảm nhanh hơn. Không tự tạo index chỉ vì thấy Scan trên bảng nhỏ.",
"So kết quả, số đọc logic, số dòng ước tính và thực rồi mới kết luận.",
"So sánh YEAR(RepDate)=2026 với khoảng từ 20260101 đến trước 20270101.",
"Tại sao truy vấn lấy gần hết bảng có thể ưu tiên Scan?","Duyệt liên tục có thể ít chi phí hơn định vị rồi tra lại từng dòng.",
extra="SSMS hỗ trợ SHOWPLAN_TEXT, SHOWPLAN_ALL theo batch riêng khi có quyền. Ưu tiên đủ cột thay vì *, tránh DISTINCT thừa, xét TOP kèm thứ tự nếu chỉ cần ít dòng. Tiền tố 'Ha%' khác '%Ha'. Chỉ mục ghép chú ý các cột đầu, độ chọn lọc, thứ tự và chi phí cập nhật. FK không tự tạo chỉ mục. Ngoài rowstore còn có filtered, columnstore, XML, không gian, full-text và kiểu cho bảng tối ưu bộ nhớ.")


lesson("3.1","67–68","Khối lệnh, IF và CASE",
"BEGIN…END gộp các câu lệnh. IF…ELSE quyết định nhóm lệnh; CASE chọn giá trị tại điều kiện đúng đầu tiên.",
"IF không có khối chỉ điều khiển một lệnh. CASE là biểu thức, dùng trong SELECT, SET hoặc UPDATE. Xử lý NULL tường minh trước khi phân loại.",
"Khi phân nhánh theo tổng tiền hoặc gán nhãn cho từng hàng.",
"IF điều_kiện BEGIN … END ELSE BEGIN … END;\nCASE WHEN điều_kiện THEN giá_trị ELSE khác END","DECLARE @total money=50000;\nIF @total>100000 BEGIN SELECT N'Vượt'; END\nELSE BEGIN SELECT N'Không vượt'; END;\nSELECT CASE WHEN @total IS NULL THEN N'Thiếu' WHEN @total>100000 THEN N'Vượt' ELSE N'Không vượt' END;",
"Khai báo số tiền 50000.|Thống nhất ngưỡng 100000 với lời đề tr. 68.|Nhánh ELSE khi không vượt.|Biểu thức CASE xét thiếu dữ liệu trước.","Hai kết quả Không vượt.",
"Mã gốc so 10000 trong khi thông báo nói 100000. Phải thử số giữa hai mốc.",
"IF chọn hành động; CASE chọn giá trị.",
"Đặt @total bằng NULL và so kết quả của hai lệnh.",
"Nếu CASE không có nhánh ELSE và không WHEN nào đúng, giá trị là gì?","NULL.",
original="IF @total > 10000\n    PRINT 'Tổng tiền nhập hàng năm 2019 trên 100000 VNĐ';\nELSE\n    PRINT 'Tổng tiền nhập hàng năm 2019 không quá 100000 VNĐ';")
lesson("3.2","67–69","WHILE, BREAK, CONTINUE và GOTO",
"WHILE lặp khi điều kiện đúng; BREAK ra vòng gần nhất; CONTINUE quay lại kiểm tra điều kiện. GOTO chuyển tới nhãn trong batch.",
"Đặt bước tiến trước CONTINUE. Hạn chế GOTO khi có thể diễn đạt bằng rẽ nhánh rõ ràng.",
"Khi phải xử lý tuần tự với điểm dừng xác định.",
"WHILE điều_kiện BEGIN … END;\nGOTO Ket; Ket: SELECT 1;","DECLARE @i int=0,@s int=0;\nWHILE @i<5 BEGIN\n SET @i+=1;\n IF @i=2 CONTINUE;\n IF @i=4 BREAK;\n SET @s+=@i;\nEND;\nSELECT @s AS Tong;",
"Khởi tạo bộ đếm và tổng.|Mỗi lượt tăng trước.|Bỏ 2 và dừng ngay khi tới 4.|Cộng các số đã qua bộ lọc rồi trả tổng.","1 + 3 = 4; @i kết thúc ở 4.",
"Nhảy qua bước tăng biến có thể khiến điều kiện không đổi.",
"BREAK rời vòng; CONTINUE rời lượt.",
"Thử viết vòng lặp in số lẻ từ 1 đến 9, chỉ dùng một BREAK.",
"BREAK ở vòng WHILE con có thoát cả vòng cha không?","Không, chỉ vòng gần nhất.")
lesson("3.5","70–71","Thủ tục • từ top 5 tới top N",
"Stored Procedure gộp nhiều lệnh thành đối tượng có thể gọi. Bản prBestSell_Top5 của giáo trình lọc năm 2019, nối đơn với chi tiết, cộng số lượng theo sản phẩm rồi chọn năm dòng.",
"PDF tr. 71 hiển thị định nghĩa prBestSell_Top5 và các câu gọi, xóa prBestSell_Top, không thấy định nghĩa prBestSell_Top. Bản tham số bên dưới là bổ sung, không phải đoạn chép từ giáo trình.",
"Khi cần gọi cùng báo cáo nhiều lần với số lượng kết quả khác nhau.",
"CREATE OR ALTER PROC dbo.Ten @n int=5 AS BEGIN SET NOCOUNT ON; … END;\nGO\nEXEC dbo.Ten @n=3;",
"""CREATE OR ALTER PROC dbo.prBestSell_Top @n int=5, @nam int=2019 AS
BEGIN
 SET NOCOUNT ON;
 IF @n IS NULL OR @n<1 OR @nam IS NULL OR @nam NOT BETWEEN 1 AND 9998
    THROW 50001, N'Tham số ngoài miền', 1;
 DECLARE @d date=DATEFROMPARTS(@nam,1,1);
 SELECT TOP (@n) d.ProductID, SUM(CONVERT(bigint,d.QtyOrdered)) AS SumOfProduct
 FROM dbo.tblOrderInvoiceDetail d JOIN dbo.tblOrderInvoice o ON o.OrderID=d.OrderID
 WHERE o.OrderDate>=@d AND o.OrderDate<DATEADD(year,1,@d)
 GROUP BY d.ProductID
 ORDER BY SumOfProduct DESC, d.ProductID;
END;
GO
EXEC dbo.prBestSell_Top @nam=2026,@n=3;""",
"Đặt mặc định 5 sản phẩm, năm 2019.|Kiểm tra giới hạn để năm kế tiếp hợp lệ.|Lấy đầu năm và đầu năm sau, tránh YEAR trên cột.|Nối theo OrderID, SUM số lượng chứ không đếm dòng.|Xử lý hòa bằng mã để TOP có thứ tự rõ.|GO tách định nghĩa khỏi EXEC. Truyền theo tên nên có thể đổi thứ tự.",
"Lab mới chưa có chi tiết bán nên trả 0 hàng. Nếu P1 bán 2 và 3, P2 bán 4 cùng năm thì thứ tự là P1 (5), P2 (4).",
"Gọi prBestSell_Top 3 khi mới tạo prBestSell_Top5 sẽ không tìm thấy đúng thủ tục.",
"Đầu vào → dữ liệu → kiểm tra → kết quả → EXEC.",
"Tạo hai dòng bán khác đơn cho cùng một sản phẩm rồi thử @n=1, 0 và NULL.",
"Để mặc định số lượng nhưng chọn riêng năm 2026 thì gọi thế nào?","EXEC dbo.prBestSell_Top @nam=2026;","procedure",
original="""create proc prBestSell_Top5
as
BEGIN
    Select top 5 ProductID, sum(QtyOrdered) as 'SumOfProduct'
    from tblOrderInvoiceDetail as od
    inner join tblOrderInvoice odd
        on year(odd.OrderDate)=2019 and odd.OrderID=od.OrderID
    group by ProductID
    order by SumOfProduct desc
END""",
diagram="Yêu cầu → Đầu vào / đầu ra → Bảng → Điều kiện → Lệnh ghi hoặc đọc\n→ Xử lý lỗi → EXEC → Kiểm tra tác động",
extra="CREATE PROC cho lần đầu, ALTER PROCEDURE khi đã có; DROP PROC dbo.prBestSell_Top sẽ bỏ định nghĩa và các quyền cấp trực tiếp. Kế hoạch có thể được dùng lại, không phải luôn có sẵn. WITH RECOMPILE biên dịch lại mỗi lần gọi, đánh đổi CPU. WITH ENCRYPTION chỉ che định nghĩa, không thay thế quản lý quyền hay bảo vệ bí mật.")
lesson("3.5.2","70–71","Thủ tục • OUTPUT, RETURN và tập dòng",
"Tham số thường nhận đầu vào; OUT hay OUTPUT cho phép lấy giá trị sau khi chạy. EXECUTE có thể nhận mã trạng thái nguyên của thủ tục.",
"Bổ sung: SELECT phát tập dòng cho ứng dụng, OUTPUT chuyển giá trị vào biến, RETURN kết thúc và trả mã. Ba đường này có thể cùng xuất hiện.",
"Khi người gọi vừa cần danh sách sản phẩm vừa cần số dòng.",
"EXEC @rc=dbo.Ten @input=giá_trị, @so=@n OUTPUT;",
"""CREATE OR ALTER PROCEDURE dbo.prTon @moc int=0, @so int OUTPUT AS
BEGIN
 SET NOCOUNT ON;
 SELECT ProductID FROM dbo.tblProduct WHERE QtyOnHand>@moc ORDER BY ProductID;
 SET @so=@@ROWCOUNT;
 RETURN 0;
END;
GO
DECLARE @n int, @rc int;
EXEC @rc=dbo.prTon @so=@n OUTPUT;
SELECT @n AS SoDong,@rc AS Ma;""",
"Khai báo tham số có mặc định và tham số trả ra.|SELECT phát danh sách với tồn lớn hơn mốc.|Đọc @@ROWCOUNT ngay sau SELECT.|RETURN báo hoàn tất.|Biến của bên gọi nhận @so qua OUTPUT, @rc qua phép gán.",
"Lab mới: P000001 và P000002 được liệt kê; tập cuối có SoDong = 2, Ma = 0.",
"Quên OUTPUT ở EXEC có thể làm mất giá trị cần nhận; không dùng RETURN để trả bảng hoặc số tiền có phần lẻ.",
"Dòng qua SELECT, giá trị qua OUTPUT, trạng thái qua RETURN.",
"Thêm OUTPUT thứ hai để trả số lượng tồn lớn nhất của các sản phẩm đạt điều kiện.",
"Với @moc=25 thì @so là bao nhiêu trên dữ liệu mẫu?","1, chỉ P000001 có tồn 30.","procedure",
extra="VARYING dành cho tham số cursor đầu ra; text, ntext, image không dùng làm tham số OUTPUT của thủ tục T-SQL thông thường.")
lesson("3.5.2","70–71, 86–88","Thủ tục • nhiều lệnh cùng thành công",
"Thủ tục có thể khai báo biến, kiểm tra điều kiện trước khi ghi và phối hợp các câu lệnh trong giao tác.",
"Bổ sung: mẫu dưới giả định không có giao tác ngoài. Cập nhật có điều kiện ngay trong WHERE tránh khoảng trống giữa lượt đọc tồn và lượt ghi. Không dùng một SELECT kiểm tra rời làm bảo đảm cuối.",
"Khi trừ tồn cần ngăn số âm và báo lý do thất bại.",
"SET XACT_ABORT ON; BEGIN TRY BEGIN TRAN; … COMMIT; END TRY BEGIN CATCH … THROW; END CATCH;",
"""CREATE OR ALTER PROC dbo.prXuat @ma char(7), @sl int AS
BEGIN
 SET NOCOUNT ON;
 SET XACT_ABORT ON;
 IF @sl IS NULL OR @sl<=0 THROW 50002,N'Số lượng phải dương',1;
 BEGIN TRY
  BEGIN TRAN;
  UPDATE dbo.tblProduct SET QtyOnHand=QtyOnHand-@sl
   WHERE ProductID=@ma AND QtyOnHand>=@sl;
  IF @@ROWCOUNT<>1 THROW 50003,N'Sai mã hoặc thiếu hàng',1;
  COMMIT;
 END TRY
 BEGIN CATCH
  IF XACT_STATE()<>0 ROLLBACK;
  THROW;
 END CATCH;
END;
GO
EXEC dbo.prXuat @ma='P000001',@sl=3;
SELECT QtyOnHand FROM dbo.tblProduct WHERE ProductID='P000001';""",
"Chặn lượng thiếu hoặc không dương.|Mở giao tác trong TRY.|Thay đổi đúng dòng còn đủ hàng.|Kiểm tra ngay số dòng trước COMMIT.|Nếu có lỗi, hoàn tác giao tác mình mở và truyền lại lỗi.|Gọi với ba đơn vị.",
"Lab mới: tồn từ 30 còn 27. Thử xuất tiếp 28 sẽ lỗi, tồn vẫn 27.",
"ROLLBACK toàn phần trong thủ tục con có thể hủy cả công việc của bên gọi.",
"Tránh đọc rồi mới quyết định ghi khi hai phiên cùng mua.",
"Kiểm thử mã không tồn tại, số lượng 0, trừ đúng số đang có và trừ vượt một đơn vị.",
"Vì sao kiểm tra @@ROWCOUNT ngay sau UPDATE?","Một lệnh xen giữa có thể thay giá trị này; cần biết chính UPDATE vừa rồi sửa được dòng nào không.","procedure",
extra="Bổ sung: procedure có thể gọi procedure bằng EXEC và dùng UDF trong biểu thức. Tham số bảng cần kiểu đã tạo: CREATE TYPE dbo.Dong AS TABLE(Ma int PRIMARY KEY); Sau GO khai báo thủ tục CREATE PROC dbo.prDoc @d dbo.Dong READONLY AS SELECT Ma FROM @d; Sang batch khác: DECLARE @t dbo.Dong; INSERT @t VALUES(1),(2); EXEC dbo.prDoc @d=@t; Không sửa @d bên trong.")
lesson("3.6","72–73","Hàm • giá sau giảm",
"Hàm do người dùng định nghĩa (UDF) có thể trả giá trị vô hướng hoặc bảng. fnCalPriceDiscount lấy số lượng nhân đơn giá và phần tỷ lệ còn lại.",
"RETURNS khai báo kiểu, RETURN trao giá trị. Giảm 15% là 0.15, không phải 15. Nếu nghiệp vụ coi dữ liệu không hợp lệ là chưa có kết quả, trả NULL rõ ràng.",
"Khi cần dùng phép tính lặp lại trong SELECT, WHERE hoặc một hàm khác.",
"CREATE OR ALTER FUNCTION dbo.Ten(@x int) RETURNS int AS BEGIN RETURN @x; END;",
"""CREATE OR ALTER FUNCTION dbo.fnCalPriceDiscount
(@qty int, @unitPrice money, @discount decimal(5,4)=0)
RETURNS money AS
BEGIN
 IF @qty IS NULL OR @unitPrice IS NULL OR @discount IS NULL
    OR @qty<0 OR @unitPrice<0 OR @discount NOT BETWEEN 0 AND 1
    RETURN NULL;
 RETURN CONVERT(money,CONVERT(decimal(19,4),@unitPrice)*@qty*(1-@discount));
END;
GO
SELECT dbo.fnCalPriceDiscount(2,100000,0.15) AS SauGiam,
       dbo.fnCalPriceDiscount(2,100000,DEFAULT) AS GiaGoc;""",
"Đặt đúng kiểu với mặc định tỷ lệ bằng 0.|Kiểm tra NULL, số âm và tỷ lệ ngoài [0,1].|Tính tiền, chuyển về money trong miền biểu diễn.|Tách batch rồi gọi qua dbo. và ngoặc.",
"2 × 100000 × 0.85 = 170000; dùng DEFAULT được 200000. Giảm 1 được 0, giảm 1.01 trả NULL.",
"Trong lời gọi UDF bằng SELECT, không bỏ vị trí của tham số có mặc định; dùng DEFAULT. Đơn giá hoặc số lượng quá lớn vẫn có thể gây tràn.",
"RETURNS cho biết loại; RETURN đưa kết quả.",
"Thử (0,100,0), (3,NULL,0.2), (2,50,1). So bản gốc với bản kiểm tra miền.",
"fnCalPriceDiscount(3,20000,0.25) cho bao nhiêu?","45000 vì còn 75% của 60000.","function",
original="""create function fnCalPriceDiscount
(
    @qty int,
    @unitPrice money,
    @discount dec(4,2)
)
returns money
BEGIN
    return @qty * @unitPrice * (1 - @discount)
END""",
diagram="Đầu vào → Đầu ra / kiểu → Tham số → Tính → RETURN\n→ SELECT gọi hàm → Thử bình thường, NULL và biên",
extra="Bản gốc nằm ở PDF tr. 73. Tỷ lệ bốn chữ số thập phân, DEFAULT và kiểm tra miền là bổ sung. Dùng ALTER FUNCTION để đổi định nghĩa, DROP FUNCTION dbo.fnCalPriceDiscount khi không còn phụ thuộc. Không gọi UDF để sửa bảng thường, dùng SQL động, #bảng tạm, TRY…CATCH hoặc gọi stored procedure thông thường.")
lesson("3.6.1","72–73","Hàm • một biểu thức hay nhiều hàng?",
"Scalar function trả một giá trị. Table-valued function trả tập hàng. Giáo trình cũng giới thiệu aggregate tự định nghĩa bằng lớp .NET.",
"Bổ sung: inline TVF trả ngay một SELECT; gọi trong FROM. Khi mục tiêu là nhiều dòng, không ép chúng vào một biến vô hướng.",
"Khi cần truy vấn sản phẩm còn hàng, có thể lọc hoặc JOIN kết quả tiếp.",
"CREATE OR ALTER FUNCTION dbo.Ten(@x int) RETURNS TABLE AS RETURN (SELECT …);",
"""CREATE OR ALTER FUNCTION dbo.fnCon(@moc int)
RETURNS TABLE AS RETURN (
 SELECT ProductID,QtyOnHand FROM dbo.tblProduct
 WHERE QtyOnHand>=@moc
);
GO
SELECT * FROM dbo.fnCon(20) ORDER BY ProductID;""",
"Tham số mốc là số nguyên.|Kiểu bảng từ SELECT xác định các cột trả về.|Lọc tồn với cận bằng.|Dùng kết quả như một nguồn hàng trong FROM.",
"Lab Bán hàng mới: (P000001,30) và (P000002,20). NULL cho tập rỗng vì so sánh UNKNOWN.",
"Gọi SELECT dbo.fnCon(20) như scalar là sai loại kết quả.",
"Một giá trị trong biểu thức; một bảng trong FROM.",
"Kết hợp fnCon với tblOrderInvoiceDetail bằng LEFT JOIN để giữ hàng chưa bán.",
"Nếu đổi >= thành > với mốc 20 thì mất mã nào?","P000002 vì tồn bằng đúng 20.","function",
extra="Bổ sung: phân biệt aggregate tùy biến CLR với SUM, AVG có sẵn. Một hàm scalar có thể gọi UDF khác đã tồn tại. Chẳng hạn trong thân một hàm trả money: RETURN dbo.fnCalPriceDiscount(@n,@gia,0.10);")
lesson("3.6.2","72–73","Hàm • xây bảng kết quả qua nhiều bước",
"Kiểu trả về quyết định cách sử dụng hàm; có thể trả một bảng thay vì một giá trị.",
"Bổ sung: multi-statement TVF khai báo biến bảng trả về, ghi vào chính biến đó rồi dùng RETURN không kèm biểu thức. Đây không phải quyền ghi bảng nghiệp vụ.",
"Khi phải ghép nhiều nhánh tạo kết quả với cấu trúc cố định và khó mô tả bằng một SELECT.",
"RETURNS @k TABLE(cột kiểu) AS BEGIN INSERT @k …; RETURN; END;",
"""CREATE OR ALTER FUNCTION dbo.fnMuc(@x int)
RETURNS @k TABLE (Nhan nvarchar(15), Muc int) AS
BEGIN
 IF @x IS NULL RETURN;
 INSERT @k VALUES(N'Gốc',@x);
 IF @x>0 INSERT @k VALUES(N'Giảm',@x-1);
 RETURN;
END;
GO
SELECT * FROM dbo.fnMuc(2) ORDER BY Muc;""",
"Chọn hai cột cho bảng trả về.|Đầu vào NULL thì kết thúc với tập rỗng.|Luôn thêm giá trị gốc đã biết.|Thêm một dòng giảm nếu dương.|Gọi hàm và sắp xếp.",
"(Giảm,1), (Gốc,2). Đầu vào 0 chỉ có (Gốc,0).",
"Không viết RETURN @k ở cuối hàm dạng này.",
"Biến bảng đầu ra đã được đặt tên sau RETURNS.",
"Viết lại bằng inline TVF dùng UNION ALL, giữ quy tắc NULL.",
"Với fnMuc(NULL), bảng kết quả có mấy dòng?","0, không phải một hàng chứa NULL.","function")
lesson("3.7.1","73–75","Trigger • chọn sự kiện và thời điểm",
"Trigger tự chạy theo sự kiện: DML với thay đổi dữ liệu, DDL với thay đổi định nghĩa, LOGON với đăng nhập. AFTER hay FOR chạy sau thao tác và kiểm tra ràng buộc; INSTEAD OF thay thế thao tác.",
"Một lệnh có thể tác động 0, 1 hoặc nhiều dòng. inserted là trạng thái mới, deleted là trạng thái cũ. AFTER không có nghĩa sau COMMIT.",
"Khi quy tắc phải được áp dụng ở bảng bất kể ứng dụng nào ghi và không thể mô tả đủ bằng ràng buộc đơn giản.",
"CREATE OR ALTER TRIGGER dbo.Ten ON dbo.Bang AFTER INSERT, UPDATE AS BEGIN SET NOCOUNT ON; … END;",
"""CREATE OR ALTER TRIGGER dbo.trgSoLuong ON dbo.tblReceiptNoteDetail
AFTER INSERT, UPDATE AS
BEGIN
 SET NOCOUNT ON;
 IF EXISTS (SELECT 1 FROM inserted WHERE QtyReceipted<=0)
    THROW 50010,N'Số lượng phải dương',1;
END;
GO
INSERT dbo.tblReceiptNoteDetail(RepID,ProductID,QtyReceipted,RepPrice)
VALUES('R000001','P000001',2,100),('R000001','P000002',0,50);""",
"Chọn bảng ghi số lượng và hai sự kiện có ảnh mới.|Bỏ thông báo đếm dòng phụ của trigger.|EXISTS tìm chỉ một dòng vi phạm cũng đủ.|THROW báo lỗi khi có vi phạm.|Thử một lệnh hai dòng, một dòng có lượng bằng 0.",
"Trong lab mới, trigger từ chối cả lệnh; không lưu riêng dòng hợp lệ. Đây là lỗi có chủ đích để học.",
"Quên trường hợp nhiều dòng; nếu chỉ xét SL > 0 ở cùng bảng thì CHECK kèm NOT NULL thường gọn hơn.",
"Tìm bảng bị ghi trước; chọn ảnh cũ hay mới sau.",
"Đổi lượng 0 thành 1 để kiểm tra lô hợp lệ. Thử UPDATE cả hai dòng về âm.",
"Với UPDATE thay 5 thành 9, mỗi bảng logic chứa giá trị nào?","deleted chứa 5, inserted chứa 9.","trigger",
diagram="Bảng đích → Sự kiện → AFTER / INSTEAD OF → Ảnh cũ, mới\n→ Luật → Vi phạm: từ chối | Hợp lệ: cập nhật theo tập → Thử nhiều dòng\n\nSự kiện     inserted      deleted\nINSERT      dòng mới      rỗng\nUPDATE      sau sửa       trước sửa\nDELETE      rỗng          dòng cũ",
extra="Bổ sung: THROW tuân theo XACT_ABORT (mặc định ON trong trigger); RAISERROR không thay thế tương đương. Nếu chọn hủy toàn giao tác bằng ROLLBACK TRANSACTION, cần kết thúc luồng rõ ràng bằng RETURN hoặc THROW. Lưu ý phần ghi trước đó của bên gọi cũng có thể bị hủy.")
lesson("3.7.2","30–31, 39, 75","Trigger • sửa trgCalculateAmount",
"Ví dụ gốc bổ sung Amount vào tblReceiptNoteDetail. Mã dùng QtyReceipted × RepPrice. Hình 2.8 và DDL xác định khóa ghép (RepID, ProductID).",
"Ba SELECT gán biến không giữ được cả tập và không bảo đảm chọn cùng một hàng. WHERE RepID=@id có thể sửa cả sản phẩm cũ của phiếu, ngay cả khi chỉ chèn một dòng.",
"Khi cần cập nhật đúng từng chi tiết mới, kể cả nhiều sản phẩm chung một phiếu.",
"UPDATE d SET … FROM dbo.tblReceiptNoteDetail d JOIN inserted i ON i.RepID=d.RepID AND i.ProductID=d.ProductID;",
"""ALTER TABLE dbo.tblReceiptNoteDetail ADD Amount money NULL DEFAULT 0;
GO
CREATE OR ALTER TRIGGER dbo.trgCalculateAmount
ON dbo.tblReceiptNoteDetail AFTER INSERT AS
BEGIN
 SET NOCOUNT ON;
 UPDATE d SET Amount=i.QtyReceipted*i.RepPrice
 FROM dbo.tblReceiptNoteDetail AS d
 JOIN inserted AS i ON i.RepID=d.RepID AND i.ProductID=d.ProductID;
END;
GO
INSERT dbo.tblReceiptNoteDetail(RepID,ProductID,QtyReceipted,RepPrice)
VALUES('R000001','P000003',1,70);
INSERT dbo.tblReceiptNoteDetail(RepID,ProductID,QtyReceipted,RepPrice)
VALUES('R000001','P000001',2,100),('R000001','P000002',3,40);
SELECT ProductID,Amount FROM dbo.tblReceiptNoteDetail ORDER BY ProductID;""",
"Trên lab Bán hàng mới, thêm Amount một lần. GO bắt đầu batch tạo trigger.|AFTER INSERT dùng ảnh mới. SET NOCOUNT ON chỉ tắt thông báo đếm.|Nhân trên từng dòng i, không gán biến đơn.|Nối đủ hai thành phần PK để không chạm sản phẩm khác.|Thử lần lượt một dòng cũ rồi một lệnh hai dòng cùng phiếu.",
"P000001 = 200, P000002 = 120, P000003 vẫn 70. Không dòng nào bị gán nhầm thành tiền.",
"Phần mô tả tr. 75 ghi QtyOrdered, thuộc chiều bán; DDL chi tiết nhập dùng QtyReceipted. Hai IN độc lập không bảo toàn cặp khóa.",
"Cặp khóa nào xác định một chi tiết, nối đúng cặp ấy.",
"Tạo thử (R1,P1), (R2,P2) và hai dòng chéo (R1,P2), (R2,P1). Khi cập nhật hai cặp đầu, dự đoán lỗi nếu dùng hai IN riêng.",
"Chỉ thêm một dòng có đủ để bảo đảm bản gốc đúng không?","Không. RepID có thể đã tồn tại ở sản phẩm khác và WHERE theo mỗi RepID sẽ sửa cả dòng cũ.","trigger",
original="""--bổ sung thêm cột thành tiền (Amount) trên bảng tblReceiptNoteDetail
alter table tblReceiptNoteDetail
    add Amount money null default 0
--trigger tự động cập nhật giá trị cột Amount trong tblReceiptNoteDetail
create trigger trgCalculateAmount
on tblReceiptNoteDetail
after insert
AS
BEGIN
    declare @id char(7), @qty int, @price money
    declare @amount money
    select @id=RepID from inserted
    select @qty=QtyReceipted from inserted
    select @price=RepPrice from inserted
    set @amount=@qty * @price
    update tblReceiptNoteDetail
    set Amount=@amount
    where RepID=@id
END""",
extra="Nếu chỉ cần kết quả tính từ hai cột của chính dòng, cột tính toán là phương án thay thế. Bản sửa bám đúng sự kiện INSERT của đề, không tự tính lại nếu sau đó sửa đơn giá. Trường hợp mở rộng UPDATE cần kiểm soát vòng tự kích hoạt.")
lesson("3.7.2","74–76","Trigger • tồn kho theo chênh lệch",
"UPDATE cung cấp cả ảnh cũ và mới; INSERT chỉ có mới, DELETE chỉ có cũ. Một trigger có thể đăng ký cả ba sự kiện.",
"Bổ sung: hàng nhập làm tăng tồn, nên cộng lượng mới và trừ lượng cũ. Gom một dòng chênh lệch cho mỗi sản phẩm. Cách này vẫn đúng khi cập nhật đổi cả mã sản phẩm.",
"Khi một đơn vị hàng có thể xuất hiện trên nhiều phiếu trong cùng một lệnh.",
"SELECT ProductID, SUM(delta) FROM (phần_mới UNION ALL phần_cũ_đổi_dấu) d GROUP BY ProductID;",
"""CREATE OR ALTER TRIGGER dbo.trgNhapTon ON dbo.tblReceiptNoteDetail
AFTER INSERT, UPDATE, DELETE AS
BEGIN
 SET NOCOUNT ON;
 ;WITH D AS (
  SELECT ProductID, CONVERT(bigint,QtyReceipted) AS n FROM inserted
  UNION ALL
  SELECT ProductID, -CONVERT(bigint,QtyReceipted) FROM deleted
 ), G AS (
  SELECT ProductID,SUM(n) AS delta FROM D GROUP BY ProductID
 )
 UPDATE p SET QtyOnHand=p.QtyOnHand+g.delta
 FROM dbo.tblProduct p JOIN G g ON g.ProductID=p.ProductID
 WHERE g.delta<>0;
END;
GO
INSERT dbo.tblReceiptNoteDetail(RepID,ProductID,QtyReceipted,RepPrice)
VALUES('R000001','P000001',2,100),('R000002','P000001',2,100);
UPDATE dbo.tblReceiptNoteDetail SET QtyReceipted=5 WHERE ProductID='P000001';
SELECT QtyOnHand FROM dbo.tblProduct WHERE ProductID='P000001';""",
"Ba sự kiện cùng quy tắc dấu.|Chuyển rộng trước khi cộng hoặc đổi dấu.|UNION ALL không bỏ hai lượng giống hệt.|GROUP BY sản phẩm trước UPDATE.|Nối kho với một chênh lệch mỗi mã.|Chèn hai phiếu mỗi phiếu 2, sau đó đổi cả hai thành 5.",
"Lab Bán hàng mới: 30 → 34 → 40. Xóa cả hai chi tiết sau đó sẽ trả 30.",
"JOIN trực tiếp với nhiều chi tiết cùng một mã không tự cộng hết. UNION làm mất bản trùng.",
"Nhập: mới trừ cũ. Xuất: cũ trừ mới.",
"Viết biến thể xử lý bán hàng; bảo vệ tồn không âm bằng CHECK phù hợp. Thử chuyển dòng từ P1 sang P2.",
"Nếu một dòng nhập đổi từ 8 sang 3 thì tồn đổi bao nhiêu?","Giảm 5 vì 3 − 8 = −5.","trigger",
extra="Mẫu giả định lượng nhập hợp lệ và tồn vừa kiểu int. Có thể thêm ràng buộc CHECK cho miền nghiệp vụ. Với tổng hóa đơn, gom chênh lệch thành tiền theo mã hóa đơn; khi xóa dòng cuối, tổng phải về 0.")
lesson("3.7.2","74–76","Trigger • thay thao tác và quản lý vòng đời",
"INSTEAD OF thay cho thao tác gốc. ENABLE, DISABLE đổi trạng thái; DROP bỏ định nghĩa. EXECUTE AS xác định ngữ cảnh quyền.",
"Ví dụ bổ sung: bảo vệ các mặt hàng còn tồn khỏi xóa. Kiểm tra toàn bộ deleted trước, sau đó mới xóa đúng các mã hợp lệ. Khóa ngoại vẫn có thể ngăn xóa.",
"Khi phải thay hành vi ghi thay vì chỉ phản ứng sau ghi.",
"DISABLE TRIGGER dbo.Ten ON dbo.Bang;\nENABLE TRIGGER dbo.Ten ON dbo.Bang;\nDROP TRIGGER dbo.Ten;",
"""CREATE OR ALTER TRIGGER dbo.trgXoaSanPham ON dbo.tblProduct
INSTEAD OF DELETE AS
BEGIN
 SET NOCOUNT ON;
 IF EXISTS (SELECT 1 FROM deleted WHERE QtyOnHand<>0)
    THROW 50011,N'Chỉ xóa sản phẩm hết hàng',1;
 DELETE p FROM dbo.tblProduct p JOIN deleted d ON p.ProductID=d.ProductID;
END;
GO
DELETE dbo.tblProduct WHERE ProductID='P000003';
SELECT COUNT(*) FROM dbo.tblProduct;""",
"Đăng ký thay DELETE.|Đọc lượng tồn trong ảnh cũ.|Từ chối toàn lô có hàng chưa hết.|Thực hiện xóa thực sự theo khóa nếu hợp lệ.|Thử sản phẩm hết hàng và không có chi tiết tham chiếu.",
"Lab mới còn 2 sản phẩm. Nếu xóa chung P000001 và P000003 từ đầu thì cả lệnh bị từ chối.",
"Không ghi thao tác thật trong INSTEAD OF thì dữ liệu không tự thay đổi. Không tùy tiện nâng quyền EXECUTE AS.",
"AFTER kiểm tra sau; INSTEAD OF tự làm thay.",
"Thiết kế INSTEAD OF INSERT trên view: lấy dữ liệu mới từ inserted, kiểm tra rồi ghi bảng nguồn. Với UPDATE xác định khóa bền vững ghép ảnh cũ và mới.",
"Một bảng có thể có hai INSTEAD OF DELETE cùng lúc không?","Không. Tối đa một cho mỗi sự kiện trên cùng đối tượng.","trigger",
extra="Bổ sung: INSTEAD OF INSERT đọc inserted; INSTEAD OF UPDATE dùng cả hai. Trigger lồng khi một thay đổi kích hoạt trigger ở đối tượng khác; đệ quy khi quay lại chính nó trực tiếp hoặc gián tiếp. Thiết kế đường ghi không tạo vòng, không phụ thuộc thứ tự chạy. Để so sánh thay đổi thực, xét cả chuyển NULL ↔ giá trị; UPDATE(cột) không chứng minh giá trị khác trước.")
lesson("3.8","76–78","Đọc lần lượt bằng CURSOR",
"Cursor duyệt tập kết quả từng dòng. Khai báo, mở, lấy dòng, kiểm tra trạng thái, đóng và giải phóng tham chiếu.",
"LOCAL giới hạn phạm vi, GLOBAL rộng hơn theo kết nối. FAST_FORWARD tối ưu cho đọc xuôi; SCROLL hỗ trợ thêm cách di chuyển tùy loại. Ưu tiên xử lý theo tập khi có thể.",
"Khi mỗi dòng cần hành động tuần tự khác nhau mà một phép toán tập hợp không phù hợp.",
"DECLARE c CURSOR LOCAL FAST_FORWARD FOR SELECT …;\nOPEN c;\nFETCH NEXT FROM c INTO @v;\nCLOSE c;\nDEALLOCATE c;",
"""DECLARE @n int, @tong int=0;
DECLARE c CURSOR LOCAL FAST_FORWARD FOR SELECT n FROM (VALUES(3),(4)) a(n);
OPEN c;
FETCH NEXT FROM c INTO @n;
WHILE @@FETCH_STATUS=0 BEGIN
 SET @tong+=@n;
 FETCH NEXT FROM c INTO @n;
END;
CLOSE c;
DEALLOCATE c;
SELECT @tong;""",
"Chuẩn bị biến và tập 3,4.|OPEN và lấy dòng đầu.|Lặp khi FETCH thành công rồi lấy dòng kế tiếp.|Đóng và bỏ tham chiếu.|Trả tổng.",
"7. Trong bài này dùng SUM đơn giản hơn; cursor dùng để xem đúng vòng đời.",
"Không FETCH cuối vòng hoặc dùng trạng thái sau khi con trỏ khác đã FETCH.",
"DECLARE → OPEN → FETCH → CLOSE → DEALLOCATE.",
"Thay tập bằng tập rỗng và xác định số lần vòng WHILE chạy.",
"@@FETCH_STATUS bằng 0 cho biết điều gì?","FETCH gần nhất trên kết nối đã thành công.",
extra="STATIC giữ ảnh lúc mở, KEYSET cố định tập khóa, DYNAMIC có thể thấy thay đổi. FETCH FIRST/LAST/PRIOR/NEXT/ABSOLUTE/RELATIVE tùy loại. READ_ONLY, SCROLL_LOCKS, OPTIMISTIC chi phối cập nhật; TYPE_WARNING cảnh báo chuyển kiểu. @@CURSOR_ROWS có thể âm khi số dòng chưa xác định, không thay COUNT(*).")
lesson("3.9","79–80","#Bảng_tạm, ##Toàn_cục và @Biến_bảng",
"tempdb lưu đối tượng tạm người dùng và đối tượng nội bộ như vùng làm việc của truy vấn. Bảng # cục bộ, ## toàn cục, biến bảng dùng DECLARE.",
"Thủ tục con có thể truy cập bảng # do thủ tục cha đang chạy tạo. Biến @ bị giới hạn trong batch hoặc mô-đun; không tự truyền sang thủ tục khác.",
"Khi cần lưu tập trung gian trong quá trình xử lý.",
"CREATE TABLE #T(i int);\nDECLARE @V TABLE(i int);","CREATE TABLE #T(i int);\nINSERT #T VALUES(1),(2);\nDECLARE @V TABLE(i int);\nINSERT @V SELECT i FROM #T WHERE i>1;\nSELECT i FROM @V;\nDROP TABLE #T;",
"Tạo bảng tạm và ghi hai dòng.|Tạo biến bảng trong cùng batch.|Chuyển dòng lớn hơn 1.|Hiển thị rồi dọn #T.","Một dòng 2.",
"Không dùng ## cho dữ liệu cần riêng tư giữa các phiên. Không nhầm @V với bảng tồn tại sau GO.",
"# theo phiên, @ theo phạm vi, ## dùng chung.",
"Đặt GO trước SELECT cuối và giải thích sự khác biệt phạm vi.",
"Đối tượng nào của SQL Server lưu các bảng tạm?","Cơ sở dữ liệu hệ thống tempdb.")


lesson("4.1","82–84","Một giao tác, hai vế thay đổi",
"Giao tác là đơn vị công việc logic. ACID gồm nguyên tử, nhất quán, cô lập và bền vững. Transaction log cung cấp thông tin để hoàn tác và phục hồi.",
"Chuyển 20 từ A sang B phải trừ và cộng cùng thành công. Tính nhất quán còn tùy quy tắc do người thiết kế định nghĩa. Không phải cứ viết BEGIN TRAN thì mọi lỗi đều được xử lý đúng ý.",
"Khi nhiều thao tác phải có một kết quả chung.",
"BEGIN TRAN; … COMMIT TRAN;","CREATE TABLE #Vi(Ma char PRIMARY KEY, Tien int NOT NULL CHECK(Tien>=0));\nINSERT #Vi VALUES('A',100),('B',10);\nBEGIN TRAN;\nUPDATE #Vi SET Tien=Tien-20 WHERE Ma='A';\nUPDATE #Vi SET Tien=Tien+20 WHERE Ma='B';\nCOMMIT;\nSELECT SUM(Tien) FROM #Vi;\nDROP TABLE #Vi;",
"Tạo đúng hai dòng đã biết.|Mở giao tác và cập nhật hai phía.|Cam kết ở cấp ngoài.|Tính tổng và dọn bảng thử.","A còn 80, B có 30; tổng 110. Mẫu chỉ dành cho hai mã đã tồn tại.",
"Autocommit từng lệnh khác với SET IMPLICIT_TRANSACTIONS ON. Chế độ sau tự mở khi gặp lệnh phù hợp nhưng vẫn cần COMMIT hoặc ROLLBACK.",
"Nguyên tử hỏi đủ hai vế chưa; nhất quán hỏi quy tắc có còn đúng không.",
"Thay COMMIT bằng ROLLBACK và so từng số dư, không chỉ tổng.",
"Thuộc tính ACID nào bảo đảm thay đổi đã cam kết vẫn tồn tại sau sự cố theo chế độ bền vững đầy đủ?","Durability, tính bền vững.",
extra="Nhật ký ghi nhận thay đổi cần cho redo và undo, không phải chế độ giao tác thứ ba hay bản chép tất cả SELECT. SQL Server cũng cho phép nhiều DDL như CREATE TABLE tham gia giao tác.")
lesson("4.2","83–86","SAVE TRAN và điểm quay lui",
"BEGIN TRAN mở giao tác, SAVE TRAN ghi mốc. ROLLBACK TRAN tên_mốc lùi một phần; COMMIT cấp ngoài cùng xác nhận phần còn lại.",
"Đặt mốc sau phần bắt buộc. Nếu phần tùy chọn không đạt, quay lại mốc khi giao tác còn có khả năng commit.",
"Khi muốn giữ phần đã hợp lệ và bỏ phần thử sau nó.",
"BEGIN TRAN;\nSAVE TRAN Moc;\nROLLBACK TRAN Moc;\nCOMMIT;","CREATE TABLE #DS(i int);\nBEGIN TRAN;\nINSERT #DS VALUES(1);\nSAVE TRAN Moc;\nINSERT #DS VALUES(2);\nROLLBACK TRAN Moc;\nSELECT @@TRANCOUNT AS SauMoc;\nCOMMIT;\nSELECT i FROM #DS;\nDROP TABLE #DS;",
"Tạo bảng tạm trước khi mở giao tác.|Ghi 1 rồi đặt mốc.|Ghi 2 và hoàn tác tới mốc.|Đọc độ sâu trước COMMIT.|Kiểm tra phần còn lại.","Phiên mới, autocommit thông thường: SauMoc = 1, còn hàng 1.",
"Không COMMIT sau ROLLBACK toàn phần. Không thể cứu giao tác không còn commit được bằng savepoint.",
"Lùi mốc không đóng giao tác.",
"Chuyển SAVE TRAN lên trước cả hai INSERT và vẽ lại trạng thái.",
"ROLLBACK TRAN Moc có giảm @@TRANCOUNT không?","Không.")
lesson("4.2.4","85–88","TRY…CATCH và tín hiệu lỗi",
"@@ERROR cho mã lỗi lệnh trước, @@ROWCOUNT cho số dòng liên quan, @@TRANCOUNT cho độ sâu. TRY…CATCH xử lý lỗi khi thực thi; tr. 87–88 minh họa prReportError và pr_DeletetblCustomer.",
"XACT_STATE() = 0 không có giao tác; 1 còn có thể commit; −1 không thể commit. Có thể commit không có nghĩa nên commit sau lỗi. Mẫu chọn hủy để giữ nguyên tử.",
"Khi xóa khách bị cản bởi hóa đơn hoặc chuyển sai kiểu ngày.",
"BEGIN TRY … END TRY BEGIN CATCH IF XACT_STATE()<>0 ROLLBACK; THROW; END CATCH;",
"""SET XACT_ABORT ON;
BEGIN TRY
 BEGIN TRAN;
 DELETE dbo.tblCustomer WHERE CustID='C000001';
 IF @@ROWCOUNT<>1 THROW 50030,N'Không thấy khách',1;
 COMMIT;
END TRY
BEGIN CATCH
 IF XACT_STATE()<>0 ROLLBACK;
 SELECT ERROR_NUMBER() AS Ma, ERROR_MESSAGE() AS MoTa;
END CATCH;""",
"Chỉ chạy trên lab mới, không có giao tác ngoài.|Xóa khách đã có đơn liên kết.|Nếu không có khách cũng phát lỗi rõ.|CATCH hủy giao tác còn hoạt động và trả thông tin.",
"Lab Bán hàng mới có đơn của C000001: lỗi FK, khách vẫn còn.",
"XACT_ABORT OFF có lỗi chỉ hủy một câu, không luôn hủy toàn giao tác. ON không tự chọn một savepoint để lùi. TRY…CATCH không bắt mọi lỗi biên dịch cùng cấp.",
"Đọc @@ROWCOUNT ngay; trong CATCH xem trạng thái rồi quyết định.",
"Thử ép chuỗi 'SQL Server!' sang datetime trong TRY và đọc ERROR_NUMBER như tr. 86.",
"Hàm nào cho biết dòng phát sinh lỗi trong CATCH?","ERROR_LINE().",
extra="Các hàm khác: ERROR_SEVERITY() mức nghiêm trọng, ERROR_STATE() trạng thái, ERROR_PROCEDURE() tên mô-đun khi có. Trong ứng dụng, THROW; trong CATCH truyền lỗi gốc cho bên gọi. Mẫu chỉ SELECT lỗi để quan sát.")
lesson("4.5",88,"COMMIT bên trong chưa phải kết thúc",
"Giao tác lồng xuất hiện khi thủ tục chứa giao tác được gọi từ một giao tác khác.",
"Mỗi BEGIN TRAN tăng @@TRANCOUNT. COMMIT trong chỉ giảm một mức; ROLLBACK toàn phần trả về 0. Không thể coi mỗi mức lồng là một giao tác độc lập.",
"Khi thủ tục phải dùng được cả độc lập lẫn trong quy trình lớn.",
"BEGIN TRAN; BEGIN TRAN; COMMIT; ROLLBACK;","BEGIN TRAN;\nBEGIN TRAN;\nSELECT @@TRANCOUNT AS Trong;\nCOMMIT;\nSELECT @@TRANCOUNT AS SauTrong;\nROLLBACK;\nSELECT @@TRANCOUNT AS SauNgoai;",
"Mở hai mức ở phiên sạch.|Đo độ sâu trước và sau COMMIT con.|Hủy phần ngoài rồi kiểm tra lại.","Lần lượt 2, 1, 0 nếu ban đầu 0 và IMPLICIT_TRANSACTIONS OFF.",
"Không hủy giao tác của người gọi khi chưa thỏa thuận trách nhiệm xử lý lỗi.",
"Ai mở ngoài cùng, người đó quyết định kết thúc.",
"Nêu chiến lược dùng SAVE TRAN khi thủ tục gặp sẵn giao tác của bên gọi.",
"Nếu bên trong đã COMMIT thì bên ngoài còn có thể hủy thay đổi bên trong không?","Có, vì COMMIT trong chưa cam kết độc lập.")
lesson("5.1","90–92","Nhìn lịch đọc ghi để nhận ra bốn lỗi",
"Dirty Read đọc giá trị chưa commit. Lost Update ghi đè thay đổi. Nonrepeatable Read thấy cùng hàng đổi giá trị. Phantom Read thấy tập hàng thỏa điều kiện thay đổi.",
"Đánh dấu dữ liệu đã commit và thứ tự đọc ghi của từng phiên. Một lượt đọc chậm chưa đủ để gọi là deadlock.",
"Khi hai phiên cùng truy cập tồn kho, số dư hoặc báo cáo.",
"UPDATE bảng SET n=n+@delta WHERE mã=@mã;","-- Mô phỏng: ban đầu x=10; A và B đều đọc 10.\n-- A ghi 10+2 và commit. B dùng bản đọc cũ để ghi 10+3.\nSELECT 10+3 AS GhiDe, 10+2+3 AS MongDoi;",
"Hai lượt đọc cùng giá trị gốc.|B không cộng trên kết quả mới của A.|So hai kết quả tính tay.","13 thay vì 15 là mất cập nhật. Không phải bằng chứng đã chạy hai phiên.",
"Chỉ tăng mức cô lập cho một lượt SELECT ngoài giao tác chưa bảo vệ toàn chuỗi đọc–sửa–ghi.",
"Chưa commit: bẩn; ghi chồng: mất; đổi giá trị: đọc không lặp; đổi tập: ma.",
"Vẽ hai phiên trong đó B đọc giá chưa commit, sau đó A rollback.",
"Nếu A đọc lại cùng hóa đơn sau khi B cam kết đổi tổng tiền, A thấy số mới thì hiện tượng gì?","Nonrepeatable Read.",
diagram="A đọc 10 → A ghi 12 → A commit\nB đọc 10 ─────────────────────→ B ghi 13 từ dữ liệu cũ")
lesson("5.3.1","93–94","Lịch biểu và nhãn thời gian",
"Lịch biểu bảo toàn thứ tự lệnh trong từng giao tác. Serial thực hiện trọn từng giao tác; nonserial có xen kẽ; serializable tương đương một cách thực hiện tuần tự.",
"Nếu hai giao tác chỉ tác động hai mục độc lập thì có thể xen kẽ mà vẫn đúng. Nhãn thời gian ở §5.3.3 đánh thứ tự giao tác, khác kiểu timestamp của T-SQL.",
"Khi kiểm tra xem xen kẽ có làm lộ một kết quả không thể có khi thực hiện tuần tự hay không.",
"R_A(x): A đọc x; W_B(y): B ghi y.","-- Mô phỏng A: x=x+1; B: y=y*2. Ban đầu x=1,y=3.\n-- R_A(x), R_B(y), W_A(x), W_B(y)\nSELECT 1+1 AS x, 3*2 AS y;",
"Giữ thứ tự đọc rồi ghi của mỗi phiên.|A và B làm việc trên hai dữ liệu tách biệt.|So với lịch A rồi B.","x=2, y=6. Lịch xen kẽ vẫn khả tuần tự.",
"Không suy ra tính đúng tổng quát chỉ từ một lần trùng trạng thái cuối.",
"Tuần tự mô tả thứ tự; khả tuần tự mô tả tính tương đương.",
"Đổi y thành x và tìm lượt ghi có thể làm mất cập nhật.",
"Mọi lịch không tuần tự đều sai, đúng không?","Không. Lịch có thể xen kẽ nhưng vẫn tương đương lịch tuần tự.",
extra="Bổ sung: để xét khả tuần tự xung đột, lập cạnh giữa hai giao tác khi cùng tài nguyên và ít nhất một bên ghi. Đồ thị không chu trình là tiêu chí cho loại tương đương này. Xem thêm nhãn thời gian ở PDF tr. 97.")
lesson("5.3.2","94–97","Khóa, chờ và vòng chờ",
"Khóa có thể ở RID, key, page, extent, table hoặc database. S để đọc; U chuẩn bị cập nhật; X khi ghi. Intent báo ý định ở cấp dưới; Sch-S ổn định lược đồ, Sch-M thay lược đồ.",
"Với khóa dữ liệu thông thường trên cùng tài nguyên, S đi cùng S hoặc U; U không đi cùng U; X xung đột S/U/X của giao tác khác. Khóa nhỏ tăng song song nhưng tốn chi phí quản lý.",
"Khi chẩn đoán một bên chờ tài nguyên hay hai bên chờ vòng.",
"SELECT … FROM bảng WITH (UPDLOCK) WHERE khóa=giá_trị;","-- Mô phỏng hình 5.8, không tạo deadlock thật\n-- A giữ X trên P1, B giữ X trên P2\n-- A xin P2, B xin P1\nSELECT N'A → B → A' AS VongCho;",
"Mỗi phiên đã giữ một khóa.|Tài nguyên cần tiếp nằm ở phiên đối diện.|Chu trình chờ phân biệt với chờ một chiều.","Deadlock; SQL Server có thể chọn một giao tác làm nạn nhân và rollback.",
"Từ Live Lock trong giáo trình mô tả chờ kéo dài, gần với starvation; đừng nhầm với vòng chờ deadlock.",
"Cùng thứ tự cập nhật, ít tài nguyên, giao tác ngắn.",
"Vẽ lại lịch khi cả hai bên đều xin P1 trước P2.",
"Trên cùng tài nguyên, phiên B đang giữ U có cho A lấy U khác không?","Không, U xung đột U.",
diagram="Chế độ    S     U     X\nS         Có    Có    Không\nU         Có    Không Không\nX         Không Không Không",
extra="Đây là bảng tương thích giản lược. IS, IX và SIX thể hiện ý định theo phân cấp. Hạn chế giữ khóa qua nhiều lượt đi về mạng. Mô hình FIFO trong bài là cách giải thích công bằng, không phải cam kết thời gian phục vụ.")
lesson("5.4","97–98","Đọc có khóa hay dùng phiên bản?",
"READ UNCOMMITTED cho phép đọc bẩn. READ COMMITTED ngăn đọc bẩn. REPEATABLE READ bảo vệ các hàng đã đọc; SERIALIZABLE còn bảo vệ phạm vi. RCSI và SNAPSHOT dùng phiên bản dòng.",
"RCSI thường đọc ảnh theo từng câu, SNAPSHOT đọc theo giao tác khi được cấu hình. SNAPSHOT có thể ghi nhưng có thể gặp xung đột cập nhật. Đọc phiên bản không có nghĩa không còn bất kỳ khóa nào.",
"Khi muốn báo cáo nhất quán mà không buộc mọi lượt đọc và ghi chờ nhau.",
"SET TRANSACTION ISOLATION LEVEL READ COMMITTED;","-- Mẫu phiên A trong lab riêng\nSET TRANSACTION ISOLATION LEVEL SERIALIZABLE;\nBEGIN TRAN;\nSELECT COUNT(*) FROM dbo.tblProduct WHERE QtyOnHand>=20;\nCOMMIT;\nSET TRANSACTION ISOLATION LEVEL READ COMMITTED;",
"Đặt mức cho kết nối.|Đếm sản phẩm trong giao tác.|Đóng và khôi phục mức thông thường.","Lab mới có 2 sản phẩm đạt. Muốn quan sát phantom phải đặt thêm một lần đọc và xen thao tác của phiên B.",
"REPEATABLE READ chưa loại trừ mọi phantom. Dùng SERIALIZABLE có thể làm tăng chờ.",
"Khóa dòng đã thấy khác khóa cả khoảng có thể xuất hiện.",
"So hai lần đọc cùng điều kiện khi có thêm một sản phẩm đủ chuẩn giữa hai lần.",
"Cơ chế đọc phiên bản nào lấy ảnh theo từng câu ở READ COMMITTED?","READ_COMMITTED_SNAPSHOT, gọi tắt RCSI.")
lesson("6.1","100–102","Full-text Search khác LIKE ở đâu?",
"LIKE so khớp mẫu ký tự. Full-text dùng chỉ mục từ, có thể tìm từ, cụm, biến thể và bỏ từ nhiễu tùy tài nguyên ngôn ngữ.",
"Trước hết kiểm tra thành phần đã cài. Sau đó cấu hình catalog, độ nhạy dấu, chỉ mục khóa duy nhất thích hợp, cột, ngôn ngữ và chính sách cập nhật chỉ mục.",
"Khi cần tìm theo từ trong văn bản thay vì một chuỗi ký tự bất kỳ.",
"SELECT SERVERPROPERTY('IsFullTextInstalled');","-- Chỉ minh họa trên máy đã cấu hình catalog và chỉ mục\nSELECT EmpID FROM dbo.tblEmployee\nWHERE CONTAINS(EmpName,N'Nguyen');",
"Cần đối tượng đã bật chỉ mục toàn văn; lab mặc định chưa tạo chỉ mục này.|CONTAINS kiểm tra token trên cột được đánh chỉ mục.","Ảnh minh họa tr. 102 có 3 hàng; kết quả trên máy khác phụ thuộc dữ liệu, cấu hình dấu và ngôn ngữ.",
"Cài full-text không tự làm LIKE đổi cách khớp. LIKE còn phụ thuộc collation.",
"Có dịch vụ chưa đủ, phải có chỉ mục trên cột.",
"Mô tả điều kiện để truy vấn không dấu tìm được Nguyễn trong danh sách tên.",
"SERVERPROPERTY('IsFullTextInstalled') trả 1 chứng minh điều gì?","Thành phần đã cài, không chứng minh bảng có chỉ mục sẵn.",
extra="Kiểm tra thêm SQL Full-text Filter Daemon Launcher khi cần. Có thể chọn cập nhật chỉ mục tự động hoặc chủ động theo lịch; không chạy thao tác quản trị trong phòng SQL học tập.")
lesson("6.2","103–105","Sao lưu nào là nền, sao lưu nào nối tiếp?",
"Full sao lưu đầy đủ; differential chứa những extent thay đổi kể từ nền phù hợp. Log backup bảo vệ chuỗi nhật ký. SQL Server Agent có thể lập lịch theo edition.",
"Một differential thứ Năm không cần differential thứ Ba nếu cùng nền Chủ nhật. Log backup bổ sung thay đổi chưa có trong bản dữ liệu.",
"Khi lập kế hoạch sao lưu dựa trên lượng dữ liệu có thể chấp nhận mất.",
"-- Mô phỏng quản trị\n-- BACKUP DATABASE Ten TO DISK = 'duong-dan.bak' WITH DIFFERENTIAL;","-- Mô phỏng, không chạy\n-- Chủ nhật: Full F\n-- Thứ Ba: Differential D1\n-- Thứ Năm: Differential D2\n-- Sau D2: log L1, L2",
"Xác định F là nền của cả hai bản chênh lệch.|Chọn D2 mới hơn nếu còn dùng được.|Giữ chuỗi log nối tiếp D2.","Để tới cuối L2, dùng F → D2 → L1 → L2 theo giả định chuỗi phù hợp.",
"Chỉ sao lưu log không thể thay thế bản nền. Thu hồi chỗ trống log không đồng nghĩa thu nhỏ tệp vật lý.",
"Kiểm tra phục hồi thử chứ không chỉ kiểm tra có tệp.",
"Đề xuất lịch Agent gồm tên job, bước, tần suất và cách phát hiện thất bại.",
"Nếu chỉ còn D2 mà thiếu F tương ứng, có thể khôi phục độc lập D2 không?","Không.")
lesson("6.3","105–108","Khôi phục đúng chuỗi",
"Full recovery hỗ trợ chuỗi log; Bulk-logged có thể ghi tối thiểu cho một số tác vụ lớn; Simple không hỗ trợ sao lưu log. RESTORE có thể qua T-SQL hoặc SSMS.",
"Ví dụ tr. 106: trước hết đánh giá lấy tail-log nếu còn khả thi. Áp full Chủ nhật, differential thứ Năm, các log cần thiết và phần đuôi. Giữ NORECOVERY tới khi đủ chuỗi.",
"Khi cần khôi phục tới điểm đã chọn trong giới hạn các bản còn dùng được.",
"-- RESTORE DATABASE … WITH NORECOVERY;\n-- RESTORE LOG … WITH RECOVERY;","-- Mô phỏng thứ tự, không chạy lệnh quản trị\n-- 1. F: NORECOVERY\n-- 2. D2: NORECOVERY\n-- 3. L1: NORECOVERY\n-- 4. Tail: RECOVERY",
"Xác minh đúng bản nền, đường dẫn và đích độc lập.|Không mở database giữa các lần restore.|Hoàn tất recovery một lần ở cuối.|Đối chiếu dữ liệu sau phục hồi.",
"CSDL có thể được đưa về trạng thái dùng được sau bước 4 nếu chuỗi, tệp và quyền đều hợp lệ.",
"FULL là mô hình khôi phục, full backup là loại sao lưu, RECOVERY là tùy chọn phục hồi. Ba khái niệm khác nhau.",
"NORECOVERY còn chờ; RECOVERY chốt chuỗi.",
"Vì sao không thể tùy ý bỏ qua một log ở giữa chuỗi cần áp?",
"Nếu thiếu tail-log thì có thể cam kết không mất thay đổi sau log cuối cùng không?","Không; mốc bảo đảm bị giới hạn bởi các bản sao lưu hợp lệ còn lại.",
extra="Bulk-logged có thể không cho dừng giữa bản log chứa thao tác ghi tối thiểu. Trong SSMS: Tasks → Restore → Database → Device, kiểm tra Files, Options, đường dẫn trước khi tiến hành. Không dùng bản dữ liệu đang hoạt động để thử.")
lesson("6.4","108–109","Di chuyển tệp và sao lưu",
"Detach gỡ CSDL khỏi instance, giữ các tệp. Attach gắn lại tập tệp phù hợp. Giáo trình cũng nêu dừng dịch vụ để giải phóng tệp.",
"Không sao chép rời một .mdf đang do Engine quản lý rồi coi đó là bản sao nhất quán. Tính cả .ndf và .ldf nếu có.",
"Khi di chuyển có kiểm soát giữa môi trường tương thích.",
"-- Mô phỏng: kiểm kê tệp → dừng ghi hợp lệ → di chuyển → Attach → kiểm tra","-- Ví dụ kiểm kê, không can thiệp máy chủ\nSELECT COUNT(*) AS SoTep FROM (VALUES('Kho.mdf'),('Kho2.ndf'),('Kho.ldf')) f(Ten);",
"Liệt kê ba tệp giả định.|Đếm tất cả trước khi chuyển.","Ba tệp; không bỏ quên tệp phụ.",
"Không dùng detach thay cho chính sách sao lưu hoặc thử trên CSDL đang phục vụ người dùng.",
"Biết đủ tệp, kiểm tra tương thích và luôn có phương án khôi phục.",
"Với CSDL có hai tệp phụ, một tệp chính và một log, lập danh sách tối thiểu phải kiểm tra.",
"Attach có nghĩa là tạo bản backup mới không?","Không. Nó gắn tập tệp CSDL vào instance.")
lesson("6.5","109–111","Xác thực và phân quyền theo phạm vi",
"Login thuộc máy chủ, user thuộc CSDL. Có Windows Authentication và SQL Server Authentication. Server role nhóm quyền cấp instance, database role nhóm quyền trong một CSDL.",
"Một login có thể ánh xạ sang hai user với quyền khác nhau ở hai CSDL. Xác thực thành công không tự cấp quyền sửa bảng. Mọi login thuộc public, quyền hiệu lực còn tùy cấu hình.",
"Khi cần giải thích vì sao một tài khoản có thể đọc ở nơi này nhưng không được ghi ở nơi khác.",
"-- Mô phỏng phân quyền: GRANT SELECT ON dbo.Bang TO NguoiDoc;","-- Ví dụ khái niệm, không tạo tài khoản\nSELECT * FROM (VALUES(N'Kho',N'Đọc'),(N'Nhập',N'Đọc và ghi')) q(CSDL,Quyen);",
"Đặt cùng danh tính vào hai phạm vi giả định.|Phân biệt quyền được phép trong từng CSDL.","Kho chỉ đọc; Nhập cho phép đọc và ghi. Không thay đổi quyền thật.",
"Không dùng sysadmin cho tài khoản học. Không coi public mặc nhiên có quyền đọc tất cả bảng, cũng không giả định public luôn không có quyền nào.",
"Xác thực: là ai? Phân quyền: làm được gì, ở đâu?",
"Thiết kế quyền cho người chỉ xem tên hàng và tồn, không được đọc lương.",
"SQL Server Authentication có dựa vào tài khoản Windows hiện tại để tự xác thực không?","Không. Cần SQL login theo cơ chế máy chủ cho phép; Windows Authentication dựa trên danh tính Windows.",
extra="Sơ đồ 6.9 mô tả các vai trò server bản 2017 như sysadmin, serveradmin, securityadmin, processadmin, setupadmin, dbcreator, diskadmin, bulkadmin và public. Ưu tiên quyền tối thiểu; GRANT cấp, REVOKE gỡ quyết định cấp hoặc từ chối trực tiếp, DENY từ chối rõ ràng.")


lesson("3.6.5 · PL I","113–114","Chuyển kiểu • định dạng ngày không mơ hồ",
"CAST chuyển kiểu tường minh. CONVERT cho phép thêm style. Ngầm định, thứ tự ưu tiên kiểu ảnh hưởng việc kết hợp biểu thức.",
"Nếu cộng chuỗi với date, SQL Server có thể cố đổi cả phần chữ thành ngày. Phải chuyển ngày sang chuỗi khi mục tiêu là ghép nhãn.",
"Khi nhập ngày dạng dd/mm/yyyy hoặc xuất ngày cho người xem.",
"CAST(giá_trị AS kiểu)\nCONVERT(kiểu, giá_trị, style)","DECLARE @d date=CONVERT(date,'25/09/2019',103);\nSELECT N'Today is '+CONVERT(nvarchar(10),@d,103) AS Nhan,\n       CONVERT(char(8),@d,112) AS Ma;",
"Đọc chuỗi bằng style 103.|Đổi date về nvarchar trước khi ghép.|Xuất yyyymmdd không cần phân cách.","Today is 25/09/2019 và 20190925.",
"Tránh nháy cong và ngày nhập kiểu 03/04 không nêu quy ước.",
"Đọc vào theo định dạng nguồn; xuất ra theo nhu cầu.",
"Đổi cùng ngày từ 103 sang 101. Thử TRY_CONVERT với 31/02/2026.",
"CONVERT với style 112 biểu diễn ngày theo thứ tự nào?","Năm bốn chữ số rồi tháng, ngày; không có dấu phân cách.","function",
original="print 'Today is ' + CONVERT(date, ’25/09/2019’, 103)",
extra="Tra nhanh tr. 113–114: 0/100 tháng chữ mặc định; 1/101 m/d/y, 2/102 y.m.d, 3/103 d/m/y, 4/104 d.m.y, 5/105 d-m-y; 6/106, 7/107 dùng tên tháng; 8/108 giờ phút giây; 9/109 kèm mili giây; 10/110 m-d-y, 11/111 y/m/d, 12/112 ymd, 13/113 ngày tháng chữ kèm giờ 24h, 14/114 giờ kèm mili giây. 20/120 và 21/121 chuẩn ODBC; 126, 127 ISO 8601; 130, 131 Hijri. Ưu tiên năm bốn chữ số.")
lesson("3.6.5 · PL II","114–121","FORMAT • ngày, giờ, số và tiền tệ",
"FORMAT(value, format, culture) tạo chuỗi theo mẫu và văn hóa. SET DATEFORMAT ảnh hưởng thứ tự khi đọc một số chuỗi nhập, không phải định dạng hiển thị của giá trị đã lưu.",
"Dùng 'd' và 'D' cho ngày ngắn và dài. Với time phải escape dấu hai chấm hoặc dấu chấm; datetime2 dùng HH:mm cho 24 giờ hay hh:mm tt cho 12 giờ.",
"Khi cần hiển thị số theo vùng, tiền tệ hoặc mã có số 0 ở đầu.",
"FORMAT(giá_trị, N'mẫu', N'vi-VN')","SELECT FORMAT(20,'D8','en-US') AS Ma,\n FORMAT(CAST('07:35' AS time),N'hh\\:mm') AS Gio,\n FORMAT(1200.5,'N2','en-US') AS So;",
"Đệm số nguyên 20 thành 8 chữ số.|Thoát dấu : cho kiểu time.|Nhóm phần nghìn và giữ hai số lẻ theo en-US.","00000020, 07:35 và 1,200.50.",
"Tr. 121 ghi vn-VN và kết quả D8 là 00000021. Dùng vi-VN và kiểm tra giá trị đầu vào 20. Không sắp xếp giá theo chuỗi đã định dạng.",
"Để số là số cho đến bước trình bày.",
"Đổi N2 thành F2 trên 1200.5 và so dấu phân nhóm.",
"FORMAT(20,'D8','en-US') cho chuỗi nào?","00000020.","function",
original="declare @so int=20\nselect format(@so,'D8') --return 00000021",
extra="Mẫu số tr. 115–120: C tiền, D số nguyên, E khoa học, F phần lẻ cố định, G tổng quát, N nhóm số, P phần trăm, R khôi phục gần đúng cho kiểu hỗ trợ, X thập lục phân. Mẫu riêng: 0 ép chữ số, # tùy chọn, . phân cách thập phân, , nhóm hoặc chia theo nghìn khi đặt cuối, % nhân 100, ‰ nhân 1000, E+0 ký pháp mũ, dấu gạch chéo ngược bảo toàn ký tự đặc biệt, nháy bao chữ cố định, dấu ; tách các trường hợp dương/âm/không.")

