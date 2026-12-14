import re, unicodedata
from pathlib import Path

pages=[23,66,81,89,99,112]
def book():
    items=[]
    for ch,(p,part) in enumerate(zip(pages,answers.strip().split("\n\n")),1):
        content=Path(f"source/pages/{p}").read_text().split('Giáo trình Cơ sở dữ liệu II')[0]
        qs=re.split(r"(?m)^\s*(\d+)\.\s+",content)[1:]
        aa=part.splitlines()
        assert len(aa)==len(qs)//2, (ch,len(aa),len(qs))
        for i,(no,q,a) in enumerate(zip(qs[::2],qs[1::2],aa),1):
            assert i==int(no)
            goal,answer,why=a.split('|')
            skill={4:'procedure',5:'procedure',6:'function',7:'trigger',8:'trigger',9:'trigger'}.get(i,'general') if ch==3 else 'general'
            q=unicodedata.normalize('NFC',' '.join(q.strip().split())).replace('T- SQL','T-SQL')
            items.append(dict(id=f'book-{ch}-{i:02}',chapter=ch,skill=skill,level=1 if i<4 else 2,type='essay',prompt=q,options=[],answer=answer,goal=goal,explanation=why,source=f"Giáo trình · PDF tr. {p} · Câu {i} chương {ch}"))
    return items

answers="""
SQL Server|Hệ quản trị CSDL quan hệ của Microsoft, theo kiến trúc máy khách/máy chủ.|Máy khách gửi T-SQL; máy chủ truy cập dữ liệu và trả kết quả.
Kiến trúc|Protocol Layer đảm nhiệm giao tiếp; Relational Engine xử lý truy vấn; Storage Engine quản lý lưu trữ và truy xuất.|Theo sơ đồ 1.1, luồng kết quả lại qua lớp giao tiếp để về ứng dụng.
Giao thức|Shared Memory, TCP/IP và Named Pipes.|Đây là ba cách giao tiếp; chỉ Shared Memory đòi hỏi cùng máy.
Xử lý truy vấn|Phân tích cú pháp và liên kết tên, sinh cây truy vấn, tối ưu và thực thi kế hoạch, nhận dữ liệu từ tầng lưu trữ rồi trả kết quả.|Phân biệt chọn kế hoạch với thực hiện kế hoạch.
CMD Parser|Kiểm tra cú pháp theo ngữ pháp T-SQL và ngữ nghĩa như tên bảng, tên cột trong lược đồ.|Mô hình giáo trình gộp cả bước binding vào phần phân tích.
Tối ưu|Chọn kế hoạch cho DML dựa trên ước lượng chi phí; theo mô hình giáo trình, DDL như CREATE, ALTER biên dịch thành biểu diễn nội bộ.|Không suy rộng rằng mọi thao tác phụ của một DDL phức tạp đều không có kế hoạch.
Lưu trữ|Page 8 KiB, extent 64 KiB.|Một extent chứa tám page liên tiếp.
Tệp dữ liệu|Tệp chính .mdf chứa thông tin khởi động và có thể chứa dữ liệu; tệp phụ .ndf chứa thêm dữ liệu, không bắt buộc; .ldf ghi nhật ký giao tác.|Các đuôi là quy ước. Một CSDL thông thường cần tệp chính và ít nhất một tệp log.
Agent|Chạy công việc lập lịch như backup, bảo trì, giám sát. Phụ thuộc dịch vụ SQL Server Database Engine.|Có Engine chưa chắc có Agent, chẳng hạn Express không có Agent.
BI|SSIS tích hợp và chuyển đổi dữ liệu; SSRS thiết kế, xử lý, phân phối báo cáo; SSAS phân tích dữ liệu theo mô hình, gồm OLAP.|Đừng đổi chỗ công cụ nhập liệu với công cụ lập báo cáo.
Edition|Enterprise cho khối lượng lớn và tính năng nâng cao, Standard cho nhu cầu phổ thông của tổ chức, Express miễn phí cho học tập và ứng dụng nhỏ.|Edition nói về gói chức năng, không phải năm phát hành.

Mô hình dữ liệu|Phân cấp là cây, mỗi nút con có một cha; mạng cho phép nhiều cha; quan hệ dùng bảng với hàng và cột, liên kết qua giá trị.|Bảng liên kết cho phép mô tả quan hệ nhiều–nhiều mà không cần cây.
Ánh xạ vật lý|Thực thể thành bảng, thuộc tính thành cột có kiểu dữ liệu cụ thể.|Ví dụ Employee thành bảng, EmpName thành cột; thuộc tính đa trị thường cần bảng riêng.
Ràng buộc|PK định danh duy nhất, không NULL. FK tham chiếu khóa duy nhất hợp lệ ở bảng cha hoặc chính bảng đó; có thể NULL nếu cột cho phép.|Một bảng có một PK, có thể nhiều FK. PK có thể gồm nhiều cột.
Nhóm lệnh|DDL: CREATE TABLE và ALTER TABLE định nghĩa, đổi cấu trúc. DML: INSERT và UPDATE thêm, sửa dữ liệu; còn có SELECT, DELETE.|Ví dụ CREATE TABLE #T(id int); ALTER TABLE #T ADD v int; INSERT #T VALUES(1,2); UPDATE #T SET v=3 WHERE id=1;
Schema|Không gian tên chứa đối tượng trong CSDL. Schema thường dùng mặc định là dbo; có thể đặt mặc định riêng theo user.|dbo.Don và Kho.Don là hai đối tượng phân biệt.
TRUNCATE và DELETE|TRUNCATE cả bảng không có WHERE, đặt lại bộ đếm IDENTITY, không kích hoạt trigger DELETE; DELETE có WHERE, không tự đặt lại IDENTITY.|Thông thường không TRUNCATE được bảng bị FK bảng khác tham chiếu; DELETE chịu quy tắc FK. Cả hai có thể rollback trong giao tác SQL Server.
Lọc|WHERE loại dòng trước nhóm; HAVING loại nhóm sau tổng hợp.|WHERE Gia>0 lọc giá từng dòng, HAVING SUM(Gia)>100 lọc trên tổng.
Phép nối|INNER chỉ giữ cặp khớp. LEFT giữ cả dòng trái không khớp. FULL giữ cả dòng không khớp của hai phía.|Phía thiếu giá trị được bù NULL; một dòng khớp nhiều dòng có thể xuất hiện nhiều lần.
Truy vấn con|SELECT nằm trong câu khác; scalar chỉ một cột và tối đa một hàng, không hàng là NULL. Truy vấn nhiều giá trị có thể trả nhiều hàng.|So sánh bằng với scalar trả hai hàng gây lỗi. Dùng IN để so với tập một cột hoặc EXISTS để kiểm tra có hàng.
Khung nhìn|VIEW lưu định nghĩa truy vấn. Có thể chỉ cấp quyền trên một tập hàng và cột cần thiết thay vì toàn bảng.|Ví dụ chỉ hiển thị mã và tên nhân viên, không trả lương; phải kiểm tra thêm quyền trực tiếp trên bảng gốc.
Cập nhật VIEW|Không thể cập nhật trực tiếp cột tính toán, tổng hợp hoặc thay đổi đồng thời cột của nhiều bảng nguồn bằng một lệnh qua view thông thường. DISTINCT và GROUP BY cũng giới hạn cập nhật.|WITH CHECK OPTION có thể từ chối dòng ra khỏi điều kiện. Có thể bổ sung INSTEAD OF; không phải cứ có DEFAULT hay JOIN là mọi cập nhật đều bị cấm.
Temporal|Bảng lưu phiên bản hệ thống, liên kết bảng lịch sử. Hai mốc kiểu datetime2 NOT NULL, lần lượt GENERATED ALWAYS AS ROW START và ROW END.|Khai báo PERIOD FOR SYSTEM_TIME và bật SYSTEM_VERSIONING; bảng chính cần khóa chính.
Kế hoạch|Execution Plan mô tả cách lấy và xử lý dữ liệu. Scan duyệt cấu trúc, Seek định vị khóa hoặc vùng khóa theo chỉ mục.|Seek có thể vẫn đọc rất nhiều dòng, nên đo I/O thực tế thay vì chỉ xem tên toán tử.
Hiệu năng|Chỉ lấy cột cần; viết điều kiện có thể tận dụng chỉ mục; chọn chỉ mục phù hợp cột lọc và nối; giới hạn kết quả nếu đúng nghiệp vụ.|Đối chiếu actual plan và số đọc logic với cùng dữ liệu. Đổi thứ tự AND đơn thuần không đảm bảo nhanh hơn.

Khối lệnh|BEGIN…END gộp nhiều câu thành một khối cho IF, ELSE, WHILE hoặc thân mô-đun.|Không tự mở giao tác. Không có khối, IF thường chỉ điều khiển một câu tiếp theo.
Vòng lặp|BREAK thoát vòng gần nhất. CONTINUE bỏ phần còn lại của lượt hiện tại rồi xét điều kiện lại.|Cập nhật biến điều khiển trước khi bỏ lượt để tránh lặp vô hạn.
Rẽ nhánh|IF điều_kiện BEGIN lệnh END ELSE … điều khiển câu lệnh. CASE WHEN điều_kiện THEN giá_trị ELSE … END là biểu thức.|Dùng CASE để tính từng giá trị trong SELECT hoặc UPDATE, không dùng để thay nguyên một khối hành động.
Thủ tục|Nhóm lệnh SQL lưu thành đối tượng có thể gọi. Tái sử dụng kế hoạch trong cache giúp giảm chi phí biên dịch.|Kế hoạch có thể bị loại bỏ hoặc biên dịch lại; cache không lưu sẵn mọi kết quả.
Tham số|OUTPUT trả dữ liệu qua biến của bên gọi; READONLY chỉ cho đọc, bắt buộc với tham số dạng bảng.|Muốn nhận giá trị OUTPUT phải ghi OUTPUT cả lúc định nghĩa lẫn lúc gọi với biến.
Hàm và thủ tục|UDF trả giá trị hoặc bảng để ghép vào truy vấn. Procedure gọi bằng EXEC, có thể thay đổi dữ liệu, trả tập dòng, OUTPUT và mã trạng thái.|Không dùng UDF T-SQL để sửa bảng thường; RETURN của procedure là mã nguyên.
Sự kiện|Trigger là mô-đun chạy tự động theo sự kiện. DML trigger phản ứng với INSERT, UPDATE, DELETE.|Một lệnh có thể ảnh hưởng đồng thời nhiều dòng; không mặc định mỗi dòng một lần.
Thời điểm|AFTER hay FOR chạy sau khi thao tác và kiểm tra ràng buộc thành công, vẫn trong giao tác. INSTEAD OF chạy thay cho thao tác.|INSTEAD OF phải tự mô tả thay đổi mong muốn, nếu không thay đổi đó không tự diễn ra.
Bảng logic|deleted chứa các phiên bản cũ của dòng cập nhật, inserted chứa các phiên bản mới.|Muốn ghép từng cặp cũ–mới, dùng định danh ổn định; không dựa vào thứ tự.
Con trỏ|Cursor duyệt từng dòng để xử lý tuần tự; có thể tốn tài nguyên và chậm hơn cách xử lý theo tập.|Trước hết thử một truy vấn hoặc UPDATE theo tập, chỉ duyệt khi quy tắc yêu cầu.
Vòng đời cursor|DECLARE khai báo, OPEN mở, FETCH lấy từng dòng, CLOSE đóng, DEALLOCATE bỏ tham chiếu.|FETCH trước vòng lặp và lặp lại cuối mỗi lượt; giải phóng cả khi tập rỗng.
Trạng thái FETCH|Kết quả FETCH gần nhất trên kết nối: 0 thành công, -1 thất bại hoặc quá biên, -2 thiếu dòng, -9 chưa thực hiện thao tác fetch.|Kiểm tra ngay sau FETCH, tránh bị thao tác con trỏ khác thay đổi.
Bảng tạm|#Ten là bảng tạm cục bộ theo phiên hoặc phạm vi tạo; ##Ten là bảng tạm toàn cục dùng chung giữa phiên.|@Ten khai báo bằng DECLARE là biến bảng, không phải ##Ten.

Giao tác|Đơn vị công việc logic gồm một hay nhiều thao tác. Hoàn tất thành công khi các bước cần thiết hợp lệ và giao tác ngoài cùng được commit.|Một câu con chạy xong chưa chứng minh toàn bộ giao tác đã lưu.
ACID|Atomicity: tất cả hoặc không. Consistency: bảo toàn quy tắc. Isolation: cô lập theo mức chọn. Durability: thay đổi đã cam kết bền vững theo chế độ lưu.|Chuyển tiền gồm hai vế; thiếu một vế phá vỡ tính toàn vẹn.
Kiểu giao tác|Explicit bắt đầu với BEGIN TRAN; implicit tự mở khi bật IMPLICIT_TRANSACTIONS và gặp lệnh phù hợp, vẫn cần COMMIT hoặc ROLLBACK.|Implicit không đồng nghĩa tự động commit sau mỗi câu.
Log|Ghi thông tin bắt đầu, thay đổi, cấp phát và kết thúc giao tác để hỗ trợ redo, undo và phục hồi.|Nhật ký không phải danh sách nguyên văn mọi truy vấn SELECT.
Kết thúc|COMMIT ngoài cùng xác nhận thay đổi; ROLLBACK toàn phần hủy phần chưa cam kết của giao tác.|ROLLBACK đến savepoint chỉ hoàn tác phần sau mốc nếu trạng thái cho phép.
XACT_ABORT|ON khiến nhiều lỗi lúc chạy hủy toàn giao tác hoặc khiến nó không còn commit được trong TRY; OFF có lỗi chỉ hủy riêng câu lệnh.|Lỗi biên dịch không theo quy tắc này. Trong CATCH kiểm tra XACT_STATE(); THROW tuân theo XACT_ABORT, RAISERROR thì không.
Điểm lưu|SAVE TRANSACTION tên đặt mốc; ROLLBACK TRANSACTION tên hoàn tác từ mốc mà không kết thúc giao tác ngoài.|Không giảm @@TRANCOUNT khi lùi mốc; không dùng được trong giao tác đã mất khả năng commit.
Biến hệ thống|@@TRANCOUNT là độ sâu giao tác; @@ERROR là mã lỗi câu vừa chạy; @@ROWCOUNT là số dòng chịu ảnh hưởng, đọc hay xử lý tùy câu.|Lưu hai thông tin cuối ngay sau lệnh cần quan sát.
Xử lý lỗi|Đặt BEGIN TRAN, thao tác và COMMIT trong TRY. Trong CATCH, nếu XACT_STATE() khác 0 thì rollback giao tác mình sở hữu rồi THROW lại.|Nếu dùng chung giao tác bên gọi phải phân định ai quyết định rollback toàn bộ.
Thông tin lỗi|Trong CATCH, ERROR_NUMBER() trả mã, ERROR_SEVERITY() trả mức nghiêm trọng và ERROR_MESSAGE() trả nội dung lỗi.|Ngoài phạm vi CATCH các hàm này trả NULL.

Đọc bẩn|Một phiên đọc thay đổi chưa cam kết của phiên khác.|Nếu bên ghi rollback, giá trị đã được dùng chưa từng được xác nhận.
Mất cập nhật|Hai phiên cùng dựa vào giá trị cũ; phiên ghi sau dùng kết quả đã tính sẵn, ghi đè thay đổi của phiên trước.|Ví dụ cùng đọc 10 rồi đặt 12 và 13; đúng ra cộng cả hai lần là 15.
Đọc lại|Nonrepeatable read: giá trị dòng đã đọc thay đổi hoặc dòng biến mất. Phantom: tập dòng thỏa một điều kiện thay đổi khi truy vấn lại.|Phân biệt theo việc theo dõi khóa cụ thể hay tập thỏa điều kiện.
Lịch biểu|Thứ tự các thao tác của nhiều giao tác, giữ thứ tự nội bộ từng giao tác. Tuần tự không xen kẽ, không tuần tự có xen kẽ.|Xen kẽ chưa chắc sai: lịch vẫn có thể tương đương một lịch tuần tự.
Khóa|Cơ chế phối hợp truy cập tài nguyên theo chế độ tương thích, cho phép nhiều lượt đọc phù hợp và ngăn xung đột đọc/ghi hoặc ghi/ghi.|Mức độ giữ khóa tùy chế độ cô lập và chiến lược phiên bản dòng.
S và X|S cho phép đọc, tương thích S khác trên cùng tài nguyên. X cho thay đổi và xung đột S, U, X của giao tác khác trên tài nguyên đó.|Đọc dựa vào phiên bản có thể không cần S trên dữ liệu.
U|Khóa U đánh dấu ý định cập nhật trong lúc đọc tìm dòng, tương thích S nhưng không tương thích U khác trên cùng tài nguyên; có thể chuyển sang X.|Giảm nguy cơ hai phiên đều giữ S rồi cùng chờ chuyển sang X, không loại bỏ mọi deadlock.
Deadlock|Vòng chờ tài nguyên giữa các giao tác. Truy cập theo cùng thứ tự, rút ngắn giao tác, dùng chỉ mục phù hợp để giảm phạm vi khóa.|Một bên chờ bên kia nhưng không có vòng chưa phải deadlock.
READ COMMITTED|Mặc định trên SQL Server thông thường; khi READ_COMMITTED_SNAPSHOT OFF, lượt đọc dùng khóa chia sẻ để không thấy dữ liệu chưa commit.|Không giữ ổn định toàn bộ kết quả tới cuối giao tác. Khi bật RCSI, cách đọc dựa trên phiên bản.
SERIALIZABLE|Bảo đảm hiệu ứng tương đương một thứ tự tuần tự; có thể giữ khóa đến cuối và bảo vệ khoảng khóa để ngăn phantom.|Đổi lại mức song song có thể giảm và thời gian chờ tăng.

Tìm kiếm văn bản|Tìm theo từ, cụm, dạng biến đổi hoặc gần nhau với chỉ mục toàn văn; LIKE chủ yếu khớp mẫu ký tự.|Khả năng ngôn ngữ phụ thuộc cấu hình tách từ và tài nguyên được cài.
Kiểm tra cài đặt|SELECT FULLTEXTSERVICEPROPERTY('IsFullTextInstalled');|1 là đã cài, 0 là chưa; nếu NULL cần kiểm tra ngữ cảnh và đối số.
Full và Differential|Full sao lưu toàn CSDL trong phạm vi chọn. Differential lấy extent đã thay đổi kể từ bản nền thích hợp.|Differential không chỉ chứa thay đổi kể từ lần differential gần nhất.
Log backup|Sao lưu phần nhật ký theo chuỗi để phục hồi tiếp sau bản dữ liệu; thường nhỏ hơn việc lặp lại nhiều full backup.|Kích thước tùy khối lượng thay đổi; cần chế độ hỗ trợ log backup và chuỗi không đứt.
Lập lịch|SQL Server Agent với job và schedule trên edition hỗ trợ.|Kiểm tra dịch vụ, lịch, quyền thư mục và lịch sử chạy; Express không có Agent.
Recovery model|Full hỗ trợ log backup và phục hồi tới thời điểm với đủ chuỗi. Bulk-logged cho phép ghi tối thiểu một số thao tác lớn, giới hạn dừng giữa bản log có thao tác đó. Simple không hỗ trợ log backup.|Mô hình khôi phục khác tùy chọn RECOVERY của RESTORE.
NORECOVERY|Giữ CSDL ở trạng thái khôi phục, chưa undo phần chưa hoàn tất để còn áp dụng bản kế tiếp.|Chỉ RECOVERY khi đã áp dụng đủ chuỗi mong muốn.
Di chuyển dữ liệu|Detach tách CSDL khỏi instance nhưng giữ tệp. Chuyển đủ tệp .mdf, .ndf nếu có và .ldf rồi attach lại trên máy đích phù hợp.|Không phải cơ chế thay thế sao lưu định kỳ.
Danh tính|Login xác thực vào instance. User hiện diện trong từng database để nhận quyền, thường được ánh xạ từ login.|Một login có thể ứng với user của nhiều CSDL.
Xác thực|Windows dùng danh tính hệ điều hành hoặc miền, ưu tiên khi khả dụng; SQL Server Authentication dùng login và mật khẩu do SQL Server quản lý khi bật Mixed Mode.|Chọn theo môi trường đăng nhập và chính sách; không nhúng mật khẩu vào mã nguồn.
Vai trò|Server role gom quyền cấp máy chủ. Mọi login thuộc public, nhận quyền cơ sở được cấp cho public; không mặc định có quyền quản trị hay đọc mọi bảng.|Quyền cụ thể có thể đổi theo cấu hình, cần kiểm tra quyền hiệu lực thay vì đoán.
"""

