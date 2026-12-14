"""Authoring format: one curated prompt per distinct situation; distractors share the same domain."""
import random
from pathlib import Path
def rows(data):
    for line in data.strip().splitlines():
        if line.strip(): yield line.split('|')
def build(ls,book,fs,errors):
    rng=random.Random(5505128)
    cards=[];qs=[]
    def card(x,front,back,suffix=''):
        cards.append(dict(id='card-'+x['id']+suffix,skill=x['skill'],chapter=x['chapter'],front=front,back=back,source=x['source']))
    def q(n,t,p,a,opt=(),ex='',difficulty=2,goal='',s='',clue=''):
        l=ls[n-1]; k=len(qs)+1; opt=list(opt)
        if t in ('single','multi','predict','error','order'): rng.shuffle(opt)
        qs.append(dict(id=f'qa-{k:03}',type=t,prompt=p,answer=a,options=opt,explanation=ex or l['explain'],source=clue or f"Tự luyện · {l['source']}",skill=s or l['skill'],chapter=l['chapter'],level=difficulty,goal=goal or l['title']))
    for line in rows(concepts):
        n=int(line[0]); head=line[1];values=[v.split('~') for v in line[2:]]; opts=[v[0] for v in values]
        for k,(answer,case) in enumerate(values):
            q(n,"single",head+" "+case,answer,opts,ex=f"{answer}: {case.rstrip('?.')}. Phân biệt với {values[(k+1)%len(values)][0]}: {values[(k+1)%len(values)][1].rstrip('?.')}. "+ls[n-1]['tip'],difficulty=1 if n<=15 or n>50 else 2)
            if k in (0,1):card(qs[-1],head+' '+case,answer+' · '+ls[n-1]['tip'])
    for n,l in enumerate(ls,1):
        prompt=more.get(n,l['check'])
        q(n,'essay',prompt,l['answer'],ex=l['explain'])
        card(qs[-1],prompt,l['answer'])
    for n,term,stem,why in rows(fill):
        q(int(n),'fill','Điền phần còn thiếu: '+stem,term,ex=why,difficulty=2)
        card(qs[-1],stem,term+' · '+why)
    for n,t,*v in rows(order):
        q(int(n),'order',t,v,v,ex=' → '.join(v)+'. '+ls[int(n)-1]['tip'],difficulty=2)
    for n,t,*v in rows(match):
        a,b=zip(*(x.split('~') for x in v));q(int(n),'match',t,list(b),a,ex='; '.join(k+': '+x for k,x in zip(a,b)),difficulty=2)
    for n,t,a,b,c,d,why in rows(multi):
        q(int(n),'multi',t,[a,b],[a,b,c,d],ex=why,difficulty=3)
    for n,expected,t,why in rows(boolean):
        q(int(n),'bool',t,'Đúng' if expected=='1' else 'Sai',['Đúng','Sai'],ex=why,difficulty=2)
    for n,task,sql,why in rows(write):
        q(int(n),'sql',task,sql,ex=why,difficulty=3)
    for i,e in enumerate(errors):
        answer=e['title']
        q(16 if i!=12 else 38,'error','Trong lab Bán hàng mới hoặc bảng thử ghi trong đề, lỗi chính là gì?\n'+e['wrong'],answer,[answer]+rng.sample([v['title'] for v in errors if v['title']!=answer],3),ex=e['cause']+' '+e['fix']+'\n'+e['correct'],difficulty=2)
        card(qs[-1],'Chẩn đoán: '+e['wrong'],e['cause']+' '+e['fix'])
    for f in fs:
        ms=f['dialect']=='MySQL'
        p=(f"Đối chiếu {f['name']} ({f['dialect']}) với ví dụ T-SQL sau: kết quả là gì và có giới hạn nào khi chuyển hệ?\n"+f['example'] if ms else f"Đọc mã T-SQL sau. Hãy nêu mục đích và dự đoán kết quả hoặc cách kết quả phụ thuộc môi trường:\n{f['example']}")
        q(34,'essay',p,f['answer']+' '+f['purpose'],ex=f['note'],difficulty=3 if ms else 2,goal=f['group']+' · '+f['name'],clue='Tự luyện · '+f['source'])
        if not ms:card(qs[-1],f['name']+' dùng để làm gì? Viết cách gọi trong T-SQL.',f['purpose']+' '+f['example']+' → '+f['answer'])
    if Path('tools/supplement.py').exists():
        from supplement import supplement
        qs.extend(supplement)
    qs.extend(book)
    return qs,cards

more={2:"Giữa Shared Memory, Named Pipes và TCP/IP, giao thức nào đòi hỏi cùng máy?",
19:"Tạo thủ tục, sau đó BEGIN TRAN; INSERT … EXEC; ROLLBACK. Thủ tục đã tạo trước giao tác có mất không?",
22:"Trong SELECT ma, SUM(sl) FROM CT …, mệnh đề nào cần chỉ rõ ma để có một dòng cho từng mã?",
23:"Tập trái có 1,1,2; tập phải 2,3. Dùng INTERSECT được giá trị nào?",
24:"Bảng trái có mã 1,2; bảng phải có 1,1,3. INNER JOIN theo mã cho mấy dòng?",
26:"View có WHERE Position IS NOT NULL WITH CHECK OPTION sẽ ngăn UPDATE nào qua view đối với Position?",
31:"dbo.prBestSell_Top có @n int=5 và @nam int=2019. Viết lệnh truyền riêng năm 2026, giữ số lượng mặc định.",
32:"Thủ tục đếm tồn > @moc vào @so OUTPUT. Tồn là 30,20,0. Với @moc=25, @so bằng bao nhiêu?",
34:"Hàm tính số lượng × đơn giá × (1 − tỷ lệ giảm). fnCalPriceDiscount(3,20000,0.25) cho bao nhiêu?",
35:"P000001 tồn 30, P000002 tồn 20, P000003 tồn 0. Đổi lọc >=20 thành >20 sẽ mất mã nào?",
36:"Hàm bảng fnMuc khai báo bảng ban đầu rỗng, IF @x IS NULL RETURN; trước mọi INSERT. fnMuc(NULL) trả mấy dòng?",
38:"trgCalculateAmount gốc gán biến từ inserted và chỉ lọc WHERE RepID=@id. Chèn một dòng đã bảo đảm đúng chưa?",
52:"D2 là bản differential của nền F. Nếu chỉ còn D2, có thể khôi phục độc lập không?"}
concepts="""
1|Trong kiến trúc SQL Server, thành phần nào|SSMS~cung cấp cửa sổ nhập T-SQL và xem kết quả?|Protocol Layer~chuyển yêu cầu và kết quả qua lớp giao tiếp?|Relational Engine~chịu trách nhiệm chính xử lý truy vấn ở mức logic?|Storage Engine~đảm nhận đọc và ghi cấu trúc lưu trữ?
2|Chọn thuật ngữ phù hợp:|Shared Memory~Ứng dụng và SQL Server trao đổi bằng bộ nhớ dùng chung.|Named Pipes~Hai tiến trình trao đổi qua một đường ống có tên.|TCP/IP~Kết nối sử dụng địa chỉ IP và số cổng TCP.|TDS~Khuôn dạng luồng thông điệp bảng giữa khách và máy chủ.
3|Theo mô hình giản lược trong giáo trình, ai xử lý việc này?|CMD Parser~Phát hiện từ khóa bị gõ sai, chưa thể tạo cây hợp lệ.|Optimizer~Cân nhắc chi phí đọc chỉ mục và quét cả bảng.|Query Executor~Thực thi các toán tử theo kế hoạch đã chọn.|Access Methods~Cung cấp đường truy cập trang và chỉ mục cho tầng thực thi.
4|Thông tin sau nằm ở đâu?|Plan cache~Bản kế hoạch biên dịch có thể dùng lại.|Data cache~Trang dữ liệu đang có trong bộ nhớ.|Page header~Siêu dữ liệu chiếm 96 byte đầu trang.|Transaction log~Bản ghi biến đổi phục vụ undo và redo.
4|Chọn cấu trúc quản lý cấp phát:|PFS~Theo dõi mức trống của các trang.|GAM~Theo dõi extent còn trống để cấp phát.|IAM~Ánh xạ extent thuộc đơn vị cấp phát của bảng hoặc chỉ mục.|DCM~Đánh dấu extent thay đổi kể từ nền sao lưu chênh lệch.
5|Đang kiểm tra một máy chủ phòng lab. Chọn dịch vụ liên quan trực tiếp nhất:|SQL Server Service~Instance không thể xử lý bất kỳ lệnh dữ liệu nào vì Engine đã dừng.|SQL Server Browser~Ứng dụng cần tra thông tin cổng của instance có tên.|SQL Server Agent~Máy chủ có lịch nhưng job sao lưu không được khởi chạy.|MSDTC~Hai nguồn dữ liệu cần phối hợp cam kết một giao tác phân tán.
6|Phòng đào tạo cần công cụ nào?|SSIS~Đưa dữ liệu từ các nguồn khác vào kho qua bước làm sạch.|SSAS~Phân tích khối dữ liệu đa chiều theo khoa và thời gian.|SSRS~Phân phối báo cáo bằng Report Server.|SSMS~Quản trị bảng trong Object Explorer.
7|Phân biệt thuật ngữ:|Build~Bản biên dịch cụ thể.|Edition~Biến thể sản phẩm dành cho từng nhóm nhu cầu.|Release~Lần đưa phiên bản ra cho người dùng.|Version~Mã phiên bản để phân biệt các thế hệ phần mềm.
8|Chọn mô hình phù hợp với đặc tả:|Phân cấp~Cây trong đó mỗi nút trừ gốc chỉ có một cha.|Mạng~Một bản ghi liên kết với nhiều cha theo mô hình record.|Quan hệ~Dữ liệu biểu diễn bằng bộ và thuộc tính trong bảng.|ERM~Biểu diễn khái niệm thực thể và quan hệ trước khi cài đặt.
9|Đây là hệ ký hiệu nào?|Chen~Hình thoi mang tên quan hệ giữa hai thực thể.|Crow’s Foot~Đầu nối có vòng tròn, vạch hoặc chân quạ.|UML~Ghi bội số 0..* tại đầu quan hệ.
9|Chọn giai đoạn thiết kế sát nhất:|Khái niệm~Trao đổi với thủ kho để thống nhất “một phiếu nhập” là gì.|Logic~Tách bảng nối và rà phụ thuộc hàm để đạt 3NF.|Vật lý~Chọn kiểu nvarchar(50), chỉ mục rồi dùng CREATE TABLE trên SQL Server.
10|Xếp thuộc tính theo đặc điểm được nhấn mạnh:|Đơn trị~Mỗi khách chỉ mang đúng một mã.|Phức hợp~Địa chỉ có thể tách ra số nhà, đường và phường.|Đa trị~Một liên hệ có danh sách nhiều số điện thoại.|Dẫn xuất~Tuổi tròn tính được từ ngày sinh và ngày tham chiếu.
10|Chọn đúng tên khóa theo vai trò:|Khóa ngoại~Dùng giá trị mã phiếu để tham chiếu dòng cha.|Khóa chính~Ứng viên đã được chọn làm định danh của bảng.|Khóa ứng viên~Duy nhất, tối thiểu, có thể được chọn làm PK.|Khóa ghép~Cần phối hợp cả hai mã mới phân biệt từng dòng chi tiết.
11|Trong các kiểu sau, chọn kiểu sát nhất với yêu cầu:|nvarchar(50)~Tên người Việt có độ dài thay đổi, dùng Unicode.|char(6)~Chuỗi mã ASCII cố định 6 ký tự, giữ số 0 đầu.|decimal(10,2)~Tối đa 8 chữ số phần nguyên và 2 chữ số sau dấu thập phân.|datetime2(7)~Ngày giờ cần phần lẻ giây 7 chữ số, không cần offset.
11|Chọn kiểu dữ liệu đặc thù:|tinyint~Số nguyên không âm, miền từ 0 đến 255.|bit~Chỉ báo 0 và 1, cột có thể cho phép NULL.|uniqueidentifier~Cột lưu GUID.|rowversion~Giá trị nhị phân tự thay đổi khi hàng cập nhật.
12|Chọn cách biểu diễn thích hợp:|%~Toán tử số học lấy số dư.|IS NULL~Kiểm tra xem giá trị chưa được biết.|BETWEEN~Khoảng đóng có cả hai đầu.|LIKE~Khớp mẫu với ký tự đại diện.
13|Xếp lệnh vào nhóm theo hình 2.10:|DDL~ALTER TABLE đổi độ dài cột.|DML~UPDATE thay giá bán.|DCL~REVOKE thu hồi quyền đã cấp.|TCL~ROLLBACK trả lại trạng thái giao tác.
14|Khi xóa một dòng cha còn dòng con, hành động FK nào|CASCADE~xóa cả các dòng con liên quan?|NO ACTION~từ chối nếu kết quả còn tham chiếu bị vi phạm?|SET NULL~giữ dòng con, bỏ liên kết bằng giá trị trống được phép?|SET DEFAULT~giữ dòng con, đổi về mã mặc định hợp lệ?
14|Chọn ràng buộc trực tiếp nhất:|CHECK~Cấm số lượng ngoài [1,100] trên cột đã NOT NULL.|UNIQUE~Số liên lạc bắt buộc không được lặp dù đã có khóa chính khác.|DEFAULT~Khi bỏ cột địa chỉ muốn nhận Đà Nẵng.|FOREIGN KEY~Mỗi mã lớp được điền phải trỏ đến lớp có thật.
15|Nên chọn câu lệnh nào?|TRUNCATE TABLE~Dọn cả bảng thử hợp lệ, giữ cấu trúc và đặt lại IDENTITY.|DROP TABLE~Bỏ hẳn bảng thử, cả định nghĩa và dữ liệu.|ALTER TABLE~Bổ sung một cột Email có thể bỏ trống.|DELETE FROM~Loại bỏ riêng các dòng có trạng thái hủy.
16|Chọn cách nạp theo yêu cầu:|INSERT … VALUES~Một câu lệnh ghi sẵn ba bộ giá trị cụ thể.|INSERT … SELECT~Ghi vào bảng có sẵn các dòng lọc trực tiếp từ bảng nguồn.|SELECT … INTO~Vừa tạo bảng mới vừa đổ dữ liệu từ truy vấn.|INSERT … EXEC~Đưa tập dòng do một thủ tục trả về vào bảng đã tạo.
17|Khi INSERT, cơ chế nào|DEFAULT VALUES~thêm đúng một bản ghi mà không liệt kê giá trị nào?|IDENTITY~sinh mã theo seed và increment?|IDENTITY_INSERT~cho phép chỉ định mã số tự sinh trên bảng thường khi đủ quyền?|NOT NULL~ngăn người gọi ghi NULL dù có khai báo mặc định?
18|Đang chuyển dữ liệu từ bảng đệm. Yêu cầu nào phù hợp với toán tử này?|NOT EXISTS~Chỉ nhận dòng khi không có khóa trùng bên đích.|COALESCE~Lấy giá trị đầu tiên khác NULL trong các lựa chọn.|UNION ALL~Gộp hai lô mà không loại các dòng lặp ở bước đọc.|DISTINCT~Khử các bộ giống hệt nhau theo danh sách chiếu trước khi ghi.
21|Cần thêm thành phần SELECT nào?|ORDER BY~Đảm bảo danh sách tăng dần theo mã khi xuất.|TOP (3) WITH TIES~Giữ cả các dòng có giá bằng dòng thứ ba khi chỉ xếp theo giá.|WHERE~Loại những hàng không có địa chỉ trước bước nhóm.|HAVING~Loại những nhóm có tổng lượng nhập dưới 10.
22|Trong hàm tổng hợp cho cột Gia, lựa chọn nào|COUNT(*)~đếm cả dòng có giá chưa biết?|COUNT(Gia)~đếm riêng số dòng đã có giá, kể cả giá 0?|AVG(Gia)~tính trung bình các giá có giá trị?|MIN(Gia)~lấy giá nhỏ nhất trong các giá không NULL?|MAX(Gia)~lấy giá lớn nhất trong các giá không NULL?
23|Hai tập mã A và B cùng một kiểu. Chọn phép toán:|EXCEPT~Tìm mã từng có ở A nhưng không có ở B.|INTERSECT~Tìm các mã có ở cả hai, mỗi mã một lần.|UNION~Tìm mã ở một trong hai hoặc cả hai, bỏ trùng.|UNION ALL~Giữ phiếu của cả hai nguồn kể cả các bộ khớp nhau.
24|Chọn phép nối cho hai bảng trái và phải:|LEFT JOIN~Giữ mọi nhà cung cấp ở trái kể cả khi chưa có phiếu ở phải.|RIGHT JOIN~Giữ mọi mặt hàng ở phải kể cả chưa xuất hiện trong chi tiết ở trái, không đảo bảng.|FULL JOIN~Đối soát và giữ cả các bản ghi lệch mỗi bên.|INNER JOIN~Chỉ giữ những cặp đơn và chi tiết khớp.|CROSS JOIN~Liệt kê tất cả cặp màu và kích cỡ không cần điều kiện.
25|Chọn toán tử thể hiện trực tiếp yêu cầu:|EXISTS~Có ít nhất một hàng thỏa, không cần đọc giá trị cột.|> ALL~Giá đang xét phải lớn hơn mọi giá được trả về.|> ANY~Giá đang xét phải lớn hơn ít nhất một giá trong danh sách.|IN~Mã đang xét thuộc danh sách một cột.
26|Đối tượng khung nhìn: chọn từ khóa tương ứng.|WITH CHECK OPTION~Không cho sửa qua view khiến hàng rời khỏi tập điều kiện.|WITH SCHEMABINDING~Bảo vệ định nghĩa trước thay đổi cấu trúc nguồn không tương thích.|DROP VIEW~Bỏ định nghĩa nhưng giữ bảng cơ sở.|ALTER VIEW~Đổi phần SELECT của khung nhìn đang có.
27|Trong bảng temporal, chọn thành phần:|ROW START~Mốc bắt đầu hiệu lực của phiên bản.|ROW END~Mốc kết thúc hiệu lực của phiên bản.|PERIOD FOR SYSTEM_TIME~Ghép hai cột thời gian làm khoảng hệ thống.|SYSTEM_VERSIONING~Bật cơ chế lưu phiên bản.
28|Chọn thông tin dùng khi đo truy vấn:|Estimated Plan~Chỉ xem kế hoạch dự kiến, không chạy câu chính.|Actual Plan~Đối chiếu số dòng ước tính với số dòng thực tế ở từng toán tử.|STATISTICS IO~Xem logical reads của từng bảng.|STATISTICS TIME~Xem CPU time và thời gian đã trôi qua.
29|Chọn cấu trúc khi lập trình T-SQL:|IF…ELSE~Chọn một trong hai nhóm lệnh cập nhật tùy số lượng.|CASE~Chọn nhãn theo nhiều khoảng điểm trong cột kết quả.|BEGIN…END~Bọc ba lệnh thành một khối sau IF.|GOTO~Chuyển trực tiếp tới một nhãn đặt tên.
30|Đang duyệt vòng WHILE, chọn đúng cách:|BREAK~Thoát hẳn vòng đang chạy, thực hiện lệnh sau nó.|CONTINUE~Bỏ phần thân còn lại chỉ ở lượt gặp số chẵn.|RETURN~Kết thúc hẳn thủ tục hiện tại, kể cả đang trong vòng lặp.
31|Đối với thủ tục, chọn đúng từ khóa:|ALTER PROC~Sửa định nghĩa thủ tục đã có, không xóa đối tượng.|DROP PROC~Bỏ thủ tục cùng các quyền đã cấp trực tiếp lên nó.|EXEC~Thực hiện thủ tục báo cáo với bộ tham số mới.|WITH RECOMPILE~Yêu cầu tạo lại kế hoạch mỗi lần gọi ở mức định nghĩa.
32|Chọn kênh trả kết quả của thủ tục:|OUTPUT~Truyền số dòng về đúng biến người gọi đã cung cấp.|RETURN~Kết thúc sớm và gửi mã trạng thái nguyên qua EXEC @rc=…|Result Set~Trả danh sách nhiều nhân viên và nhiều cột cho ứng dụng.
33|Thủ tục tiếp nhận dữ liệu và xử lý lỗi. Cần dùng gì?|READONLY~Đánh dấu tham số kiểu bảng chỉ được đọc.|THROW~Phát lại đúng ngoại lệ đang bắt trong CATCH.|XACT_STATE()~Phân biệt không có giao tác, còn commit được và chỉ có thể rollback.|@@ROWCOUNT~Biết ngay thao tác trừ tồn có tìm thấy đúng dòng không.
34|Trong định nghĩa scalar UDF, chọn đúng thành phần:|RETURNS~Chỉ định kiểu money trước thân hàm.|RETURN~Kết thúc và chuyển kết quả biểu thức ra khỏi hàm.|DEFAULT~Từ khóa ở vị trí đối số để dùng mức giảm ngầm định.|DECLARE~Tạo biến cục bộ cho phần tiền trước chiết khấu.
35|Chọn dạng hàm:|Scalar UDF~Dùng trong danh sách cột như một giá trị duy nhất cho từng dòng.|Inline TVF~Nguồn bảng mô tả bằng một SELECT trong RETURN.|Multi-statement TVF~Nhiều bước INSERT vào biến bảng đã khai báo làm kết quả.|Aggregate CLR~Hàm tổng hợp tự định nghĩa qua lớp .NET theo giáo trình.
37|Chọn loại sự kiện thích hợp:|DML trigger~Lập nhật ký thêm, sửa hoặc xóa ở bảng chi tiết.|DDL trigger~Ghi nhận ALTER TABLE trong phạm vi định nghĩa.|LOGON trigger~Phản ứng khi một phiên đăng nhập được thiết lập.
37|Trigger cần xem dữ liệu nào?|Chỉ inserted~Xem giá mới của những mặt hàng vừa thêm.|Chỉ deleted~Lưu nguyên thông tin của các dòng vừa bị xóa.|Cả inserted và deleted~Tìm những dòng thực sự thay đổi số lượng ở UPDATE.|Không dùng hai bảng này~Nhận thông tin sự kiện DDL thay đổi cấu trúc.
38|Để sửa trigger tính tiền, thao tác nào|JOIN đủ RepID và ProductID~định vị chính xác chi tiết ngay cả khi trùng phiếu?|GROUP BY RepID~gom các chi tiết thành một tổng theo phiếu?|SET NOCOUNT ON~giảm thông báo số dòng do các thao tác phụ?|EXISTS~phát hiện có dòng chứa đơn giá không hợp lệ?
39|Theo quy ước tồn kho, dấu nào phù hợp với sự kiện này?|+ lượng mới~Chèn một dòng nhập hàng.|− lượng cũ~Xóa một dòng nhập hàng.|mới − cũ~Thay đổi lượng nhập của một mặt hàng giữ nguyên mã.|cũ − mới~Thay đổi lượng bán khi mỗi đơn vị bán làm giảm tồn.
40|Cần thao tác nào với trigger đã có?|DISABLE TRIGGER~Tạm ngừng kích hoạt trong môi trường thử mà giữ định nghĩa.|ENABLE TRIGGER~Bật lại sau một thời gian tạm ngừng.|DROP TRIGGER~Xóa hẳn định nghĩa trigger.|ALTER TRIGGER~Sửa logic bên trong trigger đã tồn tại.
41|Chọn tùy chọn cursor đúng yêu cầu:|STATIC~Làm việc trên ảnh dữ liệu tại lúc mở.|DYNAMIC~Muốn thấy thay đổi khi duyệt tùy điều kiện cô lập.|KEYSET~Cố định tập khóa của hàng ngay từ lúc mở.|FAST_FORWARD~Tối ưu cho duyệt xuôi và chỉ đọc.
42|Chọn cách lưu tập tạm:|#Tam~Thủ tục cha tạo và thủ tục con cùng phiên có thể thấy.|##Tam~Muốn nhiều phiên dùng cùng bảng tạm toàn cục.|@Tam~Dùng DECLARE tạo biến bảng chỉ trong batch hiện tại.
43|Nhận diện thuộc tính ACID:|Atomicity~Một vế chuyển tiền lỗi thì không giữ vế còn lại.|Consistency~Dữ liệu sau cam kết vẫn thỏa các quy tắc toàn vẹn.|Isolation~Ngăn giao tác khác quan sát trạng thái trung gian không được phép.|Durability~Kết quả đã commit được giữ qua sự cố theo chế độ bền vững đầy đủ.
44|Chọn lệnh đúng ở phiên không có giao tác khác:|BEGIN TRAN~Mở nhóm thao tác tường minh.|SAVE TRAN A~Đặt mốc trước phần việc tùy chọn.|ROLLBACK TRAN A~Lùi riêng tới mốc A khi giao tác vẫn cho phép.|COMMIT~Xác nhận phần thay đổi được giữ lại.
45|Bên trong CATCH, dùng hàm nào lấy|ERROR_NUMBER()~mã số lỗi?|ERROR_SEVERITY()~độ nghiêm trọng?|ERROR_MESSAGE()~mô tả lỗi dạng văn bản?|ERROR_PROCEDURE()~tên thủ tục hoặc trigger gây lỗi?|ERROR_STATE()~chỉ số trạng thái của lỗi?
47|Gọi tên hiện tượng:|Dirty Read~Đọc giá 90 khi thay đổi này chưa được xác nhận rồi bên bán rollback.|Lost Update~Hai bên đều dựa vào tồn 10 để lần lượt đặt 9 và 8, dù đã bán tổng 3.|Nonrepeatable Read~Cùng khóa P1 đổi giá giữa hai lần đọc trong một giao tác.|Phantom Read~Lượt truy vấn sau có thêm một mã thỏa điều kiện giá.
49|Cùng một tài nguyên, xét khóa dữ liệu theo mô hình truyền thống:|S~Cho phép nhiều lượt đọc đồng thời.|U~Chỉ một phiên có ý định cập nhật, vẫn tương thích với đọc S.|X~Khóa dành cho sửa dữ liệu, xung đột với S và U khác.|Sch-M~Bảo vệ thao tác thay đổi cấu trúc bảng.
50|Chọn mức hoặc cơ chế tương ứng:|READ UNCOMMITTED~Có thể thấy thay đổi chưa cam kết.|REPEATABLE READ~Giữ ổn định dòng đã đọc bằng khóa nhưng vẫn có thể có phantom.|SERIALIZABLE~Bảo vệ cả khoảng khóa để ngăn chèn vào tập đang đọc.|RCSI~READ COMMITTED dùng ảnh dữ liệu theo từng câu.|SNAPSHOT~Đọc ảnh dữ liệu nhất quán ở cấp giao tác.
52|Theo kế hoạch bảo vệ dữ liệu, chọn đúng loại bản sao:|Full~Bản dữ liệu toàn phần làm nền thông thường.|Differential~Các extent thay đổi tính từ nền chứ không từ bản chênh lệch trước.|Log~Phần nhật ký sao lưu định kỳ để đi tiếp trong chuỗi.|Tail-log~Phần nhật ký cuối cần cố thu thập khi xảy ra sự cố nếu khả thi.
53|Chọn khái niệm phục hồi:|Simple~Mô hình không hỗ trợ sao lưu transaction log.|Bulk-logged~Mô hình có thể ghi tối thiểu một số thao tác lớn và vẫn có log backup.|NORECOVERY~Giữ đích chưa mở để áp thêm bản sao tiếp theo.|RECOVERY~Kết thúc chuỗi và mở dữ liệu sử dụng khi phục hồi thành công.
55|Chọn đúng phạm vi quản trị:|Login~Danh tính kết nối ở cấp instance.|User~Chủ thể trong một CSDL nhận quyền cục bộ.|Server role~Nhóm quyền ở cấp máy chủ.|Database role~Nhóm quyền trong phạm vi một CSDL.
"""


fill="""
12|DECLARE|___ @Gia decimal(10,2) = 12.50;|Khai báo tên và kiểu trước khi dùng biến.
16|VALUES|INSERT INTO dbo.tblSupplier(SuppID,SuppName) ___ ('S00009',N'Hải');|Liệt kê các bộ hằng sau VALUES.
17|IDENTITY|Tạo cột Ma int ___(100,5) PRIMARY KEY để phát số từ 100, bước 5.|IDENTITY là thuộc tính phát số, không phải ràng buộc duy nhất.
18|INTO|SELECT ProductID ___ #Mau FROM dbo.tblProduct; để tạo bảng tạm mới.|SELECT INTO tạo đích; INSERT INTO SELECT dùng đích đã có.
20|SET|UPDATE dbo.tblProduct ___ QtyOnHand=QtyOnHand+1 WHERE ProductID='P000001';|SET liệt kê cột cần gán.
21|DESC|ORDER BY UnitPrice ___, ProductID ASC để ưu tiên đơn giá cao nhất.|DESC giảm dần ở khóa chính của phép sắp xếp này.
22|HAVING|SELECT RepID FROM dbo.tblReceiptNoteDetail GROUP BY RepID ___ SUM(QtyReceipted)>5;|Lọc tổng nhóm sau GROUP BY.
23|ALL|SELECT 1 UNION ___ SELECT 1; cần giữ hai dòng.|UNION ALL không loại bản ghi trùng.
24|CROSS|SELECT * FROM A ___ JOIN B; cần tạo mọi cặp dòng.|Tích Đề-các không đòi hỏi ON.
25|EXISTS|WHERE NOT ___ (SELECT 1 FROM Don d WHERE d.Ma=k.Ma)|NOT EXISTS chọn trường hợp không có dòng phù hợp.
27|END|Cột Den datetime2 GENERATED ALWAYS AS ROW ___ NOT NULL biểu diễn cận trên.|PERIOD có một ROW START và một ROW END.
29|THEN|CASE WHEN @diem>=5 ___ N'Đạt' ELSE N'Chưa' END|THEN ngăn cách điều kiện và giá trị trả về.
31|TOP|SELECT ___ (@n) ProductID FROM dbo.tblProduct ORDER BY ProductID; lấy tối đa @n dòng.|Biểu thức giới hạn biến đặt trong ngoặc.
32|OUTPUT|EXEC dbo.prTon @so=@n ___; điền dạng đầy đủ để bên gọi nhận biến.|Cả lúc khai báo và lúc gọi đều cần chỉ định đầu ra.
33|READONLY|CREATE PROC dbo.p @ds dbo.DanhSach ___ AS SELECT * FROM @ds; với DanhSach là kiểu bảng.|Tham số dạng bảng chỉ đọc trong thân thủ tục.
34|RETURNS|CREATE FUNCTION dbo.f(@x int) ___ int AS BEGIN RETURN @x; END;|Khai báo kiểu đầu ra có S, trao giá trị không có S.
34|DEFAULT|SELECT dbo.fnCalPriceDiscount(2,25000,___); dùng đối số mặc định của phiên bản mở rộng.|Không bỏ trống vị trí tham số thứ ba khi gọi trong biểu thức.
35|TABLE|CREATE FUNCTION dbo.ds() RETURNS ___ AS RETURN (SELECT 1 AS Ma);|Inline TVF suy ra các cột từ SELECT.
36|RETURN|Trong multi-statement TVF sau khi đã điền biến bảng đầu ra, kết thúc bằng lệnh một từ: ___;|Không kèm tên biến bảng sau RETURN.
37|inserted|Trong AFTER INSERT: IF EXISTS (SELECT 1 FROM ___ WHERE QtyReceipted<0) …|Dữ liệu mới ở bảng logic inserted.
38|ProductID|ON d.RepID=i.RepID AND d.___=i.ProductID; hoàn thiện nối khóa ghép.|Mã phiếu riêng lẻ chưa xác định một dòng.
39|deleted|Trong trigger giảm tồn khi hủy phiếu nhập: SELECT ProductID,SUM(QtyReceipted) FROM ___ GROUP BY ProductID;|Sau xóa phải đọc ảnh cũ.
40|INSTEAD OF|___ UPDATE AS … để viết logic thay thế cập nhật gốc.|AFTER không thay thao tác đã diễn ra.
41|@@FETCH_STATUS|WHILE ___ = 0 BEGIN … END; tiếp tục khi FETCH gần nhất thành công.|Kiểm tra trước khi thao tác trên biến vừa nhận.
44|SAVE|___ TRAN DaGhi; đặt điểm lùi sau bước đầu.|Đặt mốc không tương đương COMMIT.
45|THROW|Trong CATCH dùng ___; không tham số để phát lại ngoại lệ ban đầu.|Đặt dấu chấm phẩy đúng chỗ trước THROW.
46|@@TRANCOUNT|SELECT ___; để đọc số cấp giao tác đang mở trong kết nối hiện tại.|XACT_STATE() chỉ mô tả trạng thái chứ không đo độ sâu.
50|SERIALIZABLE|SET TRANSACTION ISOLATION LEVEL ___; chọn mức khóa ngăn phantom bằng bảo vệ phạm vi.|REPEATABLE READ bảo vệ hàng đã đọc nhưng chưa nhất thiết bảo vệ cả khoảng.
53|NORECOVERY|RESTORE DATABASE … WITH ___; giữ trạng thái chờ để nạp tiếp log.|RECOVERY chỉ dùng khi đã tới mốc mong muốn.
"""
order="""
3|Xếp luồng yêu cầu mới cần tối ưu, chưa có kế hoạch sẵn.|Nhận lệnh T-SQL|Phân tích và liên kết tên|Chọn kế hoạch|Thực hiện kế hoạch|Trả kết quả
9|Xếp quá trình từ nhu cầu đến kiểm tra ràng buộc chạy thật.|Trao đổi với người sử dụng|Vẽ mô hình khái niệm|Ánh xạ và chuẩn hóa logic|Tạo bảng vật lý|Thử dữ liệu vi phạm
16|Xếp các dòng của một INSERT hai bộ vào bảng một cột.|INSERT INTO dbo.So|(GiaTri)|VALUES (1),|(2);
18|Thêm sản phẩm còn tồn vào bảng có sẵn, ghép thành một lệnh.|INSERT dbo.HangCon(Ma)|SELECT ProductID|FROM dbo.tblProduct|WHERE QtyOnHand>0;
22|Ghép các mệnh đề theo thứ tự viết T-SQL, không phải thứ tự đánh giá.|SELECT RepID, SUM(QtyReceipted) AS SL|FROM dbo.tblReceiptNoteDetail|WHERE RepPrice>0|GROUP BY RepID|HAVING SUM(QtyReceipted)>2|ORDER BY SL DESC;
31|Lắp định nghĩa không tham số và lời gọi ở batch riêng.|CREATE PROC dbo.prMot|AS BEGIN|SELECT 1 AS k;|END;|GO|EXEC dbo.prMot;
34|Xếp định nghĩa hàm lấy bình phương của số int nhỏ.|CREATE FUNCTION dbo.fnBinhPhuong(@x int)|RETURNS int|AS BEGIN|RETURN @x*@x;|END;
37|Lắp trigger chỉ kiểm tra ảnh mới khi thêm sản phẩm.|CREATE TRIGGER dbo.trgGia|ON dbo.tblProduct|AFTER INSERT|AS BEGIN|IF EXISTS (SELECT 1 FROM inserted WHERE UnitPrice<0)|THROW 50100,N'Giá âm',1;|END;
41|Một lần lấy dữ liệu bằng cursor chỉ đọc, sau đó giải phóng.|DECLARE c CURSOR FOR SELECT 1;|OPEN c;|FETCH NEXT FROM c;|CLOSE c;|DEALLOCATE c;
44|Xếp đúng để giữ lần thêm 1 và bỏ lần thêm 2 vào #T.|BEGIN TRAN;|INSERT #T VALUES(1);|SAVE TRAN A;|INSERT #T VALUES(2);|ROLLBACK TRAN A;|COMMIT;
53|Xếp quy trình khôi phục có đủ chuỗi và có thể lấy phần đuôi.|Thu thập tail-log an toàn|Áp full với NORECOVERY|Áp differential tương thích|Áp các log cần thiết theo thứ tự|Áp phần đuôi và RECOVERY
"""
match="""
4|Nối phần mở rộng theo quy ước SQL Server.|.mdf~Tệp chính|.ndf~Tệp dữ liệu phụ|.ldf~Nhật ký
9|Ghép quan hệ với ví dụ theo giả định đã nêu.|1:1~Mỗi đơn có đúng một hóa đơn và ngược lại|1:N~Một phòng có nhiều nhân viên, mỗi nhân viên thuộc đúng một phòng|N:N~Nhiều sinh viên học nhiều môn
11|Ghép yêu cầu với kiểu phù hợp.|date~Ngày sinh không giờ|time~Giờ mở cửa|datetimeoffset~Ngày giờ có độ lệch UTC|decimal~Tiền chính xác với số chữ số lẻ quy định
16|Ghép giá trị thiếu với kết quả khi các ràng buộc khác thỏa.|Bỏ cột có DEFAULT 7~Nhận 7|Ghi NULL hợp lệ dù có mặc định~Nhận NULL|Bỏ cột NOT NULL không có nguồn sinh hay mặc định~Lỗi thiếu dữ liệu
25|Giả sử B rỗng. Ghép biểu thức với kết quả logic.|EXISTS(SELECT 1 FROM B)~FALSE|5 > ALL(SELECT v FROM B)~TRUE|(SELECT v FROM B)~NULL
32|Ghép ví dụ với cách đọc kết quả.|EXEC @rc=dbo.p~Mã nguyên trạng thái|EXEC dbo.q @x=@n OUTPUT~Giá trị qua biến|SELECT ma,ten FROM dbo.Hang~Bảng dòng kết quả
34|Ghép tỷ lệ với tiền thanh toán khi giá gốc là 200000.|0.05~190000|0.25~150000|1.00~0
37|Nối một thao tác thành công trên 3 dòng với số dòng trong hai ảnh (mới, cũ).|INSERT~(3,0)|UPDATE~(3,3)|DELETE~(0,3)
38|Nối từng chi tiết phiếu với Amount, quy tắc SL × giá.|P1: 3 × 80~240|P2: 2 × 130~260|P3: 7 × 40~280
45|XACT_STATE() cho biết gì?|−1~Còn giao tác nhưng không thể commit|0~Không có giao tác|1~Giao tác có thể commit
49|Nối tên khóa và ý nghĩa.|IS~Ý định chia sẻ ở cấp dưới|IX~Ý định độc quyền ở cấp dưới|Sch-S~Ổn định lược đồ|Sch-M~Thay đổi lược đồ
55|Ghép sử dụng quyền trên đối tượng với thao tác.|GRANT~Cấp quyền|REVOKE~Gỡ quyết định quyền trực tiếp|DENY~Từ chối rõ ràng
"""
multi="""
15|Chọn hai đặc tính của TRUNCATE toàn bảng SQL Server thông thường.|Không có WHERE|Đặt lại bộ đếm IDENTITY|Kích hoạt trigger DELETE từng dòng|Luôn bỏ cả định nghĩa bảng|TRUNCATE bỏ dữ liệu toàn bảng theo cơ chế giải phóng trang; không thay cho DROP.
18|Chọn hai bước giảm lỗi chuyển từ bảng đệm nhiều hàng.|Kiểm tra trùng giữa các dòng nguồn|So kiểu và độ dài từng cột đích|Bỏ mọi UNIQUE để khỏi lỗi|Dựa vào thứ tự SELECT * không cần xem bảng|Nguồn và đích đều cần kiểm tra; không chấp nhận mất tính toàn vẹn để đổi lấy việc ghi thành công.
24|A có hai dòng, B có ba dòng. Chọn hai kết luận luôn đúng.|A CROSS JOIN B có sáu dòng|A LEFT JOIN B có ít nhất hai dòng trước WHERE|INNER JOIN luôn đúng hai dòng|FULL JOIN luôn đúng năm dòng|CROSS nhân lực lượng; LEFT bảo toàn phía trái. Số cặp khớp tùy dữ liệu.
31|Chọn hai phát biểu đúng về @n và báo cáo bán chạy.|TOP (@n) cho giới hạn qua biến|Có thể phá hòa bằng ProductID sau tổng lượng|COUNT(*) luôn bằng tổng QtyOrdered|TOP bảo đảm thứ hạng khi không ORDER BY|Đếm dòng không đo tổng đơn vị; cần thứ tự rõ.
33|Thủ tục ghi nhiều bước cần tự quản lý lỗi khi không có giao tác ngoài. Chọn hai việc nên làm.|Kiểm tra hậu điều kiện trước COMMIT|Xem XACT_STATE() trong CATCH|COMMIT khi XACT_STATE()=-1|Cứ có CATCH là dữ liệu tự hoàn tác|Xử lý lỗi không đồng nghĩa dữ liệu đã về trạng thái cũ.
34|Chọn hai thao tác phù hợp trong UDF T-SQL thông thường.|Khai báo biến cục bộ|Đọc bảng để tính một tổng|Thay đổi tồn kho trên bảng thường|Tạo #bảng tạm nội bộ|UDF có thể tính và đọc; không dùng để gây thay đổi dữ liệu nghiệp vụ hoặc tạo bảng tạm.
37|Trigger muốn từ chối cả lệnh khi có bất kỳ lượng không dương nào. Chọn hai cách kiểm tra bộ dữ liệu hữu ích.|Lô chỉ có một dòng sai ở cuối|Lô toàn hợp lệ có số lượng thấp nhất là 1|Chỉ thử đúng một dòng hợp lệ rồi kết luận|Thử trên bảng không có trigger và suy ra trigger đúng|Cần kiểm chứng cả trường hợp từ chối lẫn không từ chối nhầm.
38|Khi rà lại trgCalculateAmount, hai dấu hiệu nào chứng minh lời giải còn yếu?|Gán toàn bộ inserted vào một biến đơn|Chỉ nối theo RepID|Nối đủ cặp khóa với inserted|Nhân QtyReceipted với RepPrice từng dòng|Cả mất tập và thiếu khóa đều có thể làm sai thành tiền.
39|Khi tổng hợp chênh lệch nhập cho một sản phẩm, chọn hai nguyên tắc đúng.|Giữ các lượng trùng bằng UNION ALL|Gom theo ProductID trước UPDATE|Dùng UNION để loại lô trùng giá trị|Chỉ dùng inserted khi DELETE|Mỗi thay đổi đóng góp riêng một lượng; DELETE chỉ cung cấp ảnh cũ.
45|Khi đang trong CATCH, chọn hai cách đọc thông tin đúng.|ERROR_LINE() cho vị trí dòng|ERROR_STATE() cho trạng thái lỗi|ERROR_SEVERITY() cho tên bảng|ERROR_MESSAGE() là số nguyên mã lỗi|Không nhầm số trạng thái và mức nghiêm trọng với thông báo văn bản.
49|Chọn hai biện pháp giảm rủi ro deadlock.|Quy định cùng thứ tự lấy tài nguyên|Rút ngắn thời gian giữ giao tác|Chờ người dùng nhập trong giao tác|Luôn cập nhật bảng theo thứ tự ngược giữa hai phiên|Giảm thời gian chiếm tài nguyên và nguy cơ chu trình chờ.
53|Nếu cần phục hồi qua nhiều bản, chọn hai điều kiện thích hợp.|Bản differential phải khớp nền|Các bản trung gian dùng NORECOVERY|Có thể bỏ tùy ý một log trong chuỗi|Simple cho phép tạo log backup bình thường|Không áp thêm log sau khi kết thúc chuỗi bằng RECOVERY.
"""
boolean="""
4|0|Một extent chứa tám trang nên một extent chứa đúng 65536 byte dữ liệu người dùng.|Có cả phần đầu trang và chi phí cấu trúc, không phải mọi byte đều là nội dung bản ghi.
14|1|CHECK (Gia>0) có thể vẫn cho phép Gia=NULL nếu không có NOT NULL.|UNKNOWN không phải FALSE trong kiểm tra CHECK.
17|0|Một cột UNIQUE đơn trong SQL Server cho phép vô hạn bản ghi chứa NULL.|UNIQUE một cột thông thường chỉ cho một NULL. Chỉ mục lọc là trường hợp khác.
18|0|Chỉ dùng NOT EXISTS trong INSERT SELECT luôn ngăn ghi trùng ngay cả khi nhiều phiên cùng đọc.|Hai phiên có thể cùng thấy chưa có; cần bảo vệ bằng ràng buộc và chiến lược đồng thời.
24|1|Đổi điều kiện b.trangthai=1 từ ON xuống WHERE của LEFT JOIN có thể loại hàng trái chưa khớp.|Ở hàng chưa khớp, b.trangthai là NULL nên điều kiện không đúng.
31|0|Dữ liệu của báo cáo được cố định vĩnh viễn vì kế hoạch procedure được lưu trong cache.|Cache kế hoạch giữ cách thực hiện, không cố định dữ liệu trả về.
32|1|Một procedure có thể đồng thời trả một tập dòng và ghi hai tham số OUTPUT.|Các kênh độc lập miễn định nghĩa và lời gọi khớp.
34|0|Mọi UDF đều phải trả đúng một ô dữ liệu.|Table-valued function trả một bảng, có thể rỗng.
37|0|Một INSERT có 15 dòng chắc chắn chạy cùng một AFTER INSERT 15 lần.|DML trigger chạy theo câu lệnh, nhận tập ảnh của lệnh.
38|1|Hai danh sách IN riêng cho RepID và ProductID có thể làm thay đổi cả cặp khóa chéo không thuộc inserted.|Hai kiểm tra độc lập không ràng buộc hai giá trị cùng thuộc một dòng.
39|0|Một UPDATE chuyển hàng nhập từ P1 sang P2 chỉ cần cập nhật P2.|Phải trừ ảnh cũ khỏi P1, cộng ảnh mới vào P2.
40|1|DISABLE TRIGGER vẫn giữ định nghĩa trong cơ sở dữ liệu.|Tạm dừng không phải DROP.
45|0|SET XACT_ABORT OFF bảo đảm mọi lỗi lúc chạy đều hủy toàn bộ giao tác.|Có trường hợp chỉ câu lệnh gây lỗi bị hủy.
50|0|REPEATABLE READ luôn ngăn một giao tác khác chèn thêm khóa mới đáp ứng điều kiện truy vấn cũ.|Không mặc định bảo vệ khoảng khóa như SERIALIZABLE.
51|1|Một cột có chỉ mục toàn văn chưa chắc khiến LIKE tự đổi cách so khớp dấu.|LIKE còn phụ thuộc collation và không trở thành CONTAINS.
"""
write="""
12|Khai báo @n int bằng 9, lấy phần dư chia 2 và trả một ô.|DECLARE @n int=9; SELECT @n%2;|Dùng toán tử %, kết quả là 1.
16|Nạp S00008 tên Trúc trong lab Bán hàng mới, chỉ ghi hai cột bắt buộc.|INSERT dbo.tblSupplier(SuppID,SuppName) VALUES('S00008',N'Trúc');|Tên dùng Unicode, địa chỉ nhận mặc định; chỉ áp dụng nếu TelNo chưa có NULL.
18|Viết INSERT tạo bản ghi ở #Con(Ma) đã có từ sản phẩm tồn dương.|INSERT #Con(Ma) SELECT ProductID FROM dbo.tblProduct WHERE QtyOnHand>0;|Không dùng SELECT INTO vì bảng đã tạo.
20|Chỉ tăng tồn của P000002 thêm 5 trong bảng sản phẩm.|UPDATE dbo.tblProduct SET QtyOnHand=QtyOnHand+5 WHERE ProductID='P000002';|Cộng trực tiếp trên cột, không gán cố định số cuối.
22|Tìm mã phiếu nhập có tổng số lượng trên 10.|SELECT RepID FROM dbo.tblReceiptNoteDetail GROUP BY RepID HAVING SUM(QtyReceipted)>10;|Đặt điều kiện tổng sau nhóm.
24|Lấy từng mã sản phẩm kể cả chưa từng bán và đếm số đơn có chứa sản phẩm đó.|SELECT p.ProductID,COUNT(d.OrderID) FROM dbo.tblProduct p LEFT JOIN dbo.tblOrderInvoiceDetail d ON d.ProductID=p.ProductID GROUP BY p.ProductID;|Không COUNT(*) vì dòng không khớp vẫn tồn tại. Mỗi cặp đơn và sản phẩm là duy nhất.
25|Tìm mã nhà cung cấp chưa từng có phiếu nhập.|SELECT s.SuppID FROM dbo.tblSupplier s WHERE NOT EXISTS(SELECT 1 FROM dbo.tblReceiptNote r WHERE r.SuppNo=s.SuppID);|Truy vấn tương quan theo mã nhà cung cấp.
32|Gọi prTon với @moc bằng 10; nhận cả trạng thái lẫn @so rồi hiển thị.|DECLARE @rc int,@n int; EXEC @rc=dbo.prTon @moc=10,@so=@n OUTPUT; SELECT @rc,@n;|OUTPUT cần ghi ở bên gọi. Dùng bản định nghĩa trong bài thủ tục.
34|Gọi hàm giảm giá của giáo trình cho 4 món giá 15000, giảm 10%.|SELECT dbo.fnCalPriceDiscount(4,15000,0.10);|Giá sau giảm dự kiến 54000.
37|Trong AFTER UPDATE của tblProduct, viết điều kiện từ chối giá mới không dương.|IF EXISTS(SELECT 1 FROM inserted WHERE UnitPrice<=0) THROW 50099,N'Giá không hợp lệ',1;|Trên lab, cột này đã NOT NULL; nếu dùng schema khác, kiểm tra cả NULL.
38|Trong trigger chi tiết nhập, tính Amount cho các dòng mới, không sửa dòng khác cùng phiếu.|UPDATE d SET Amount=i.QtyReceipted*i.RepPrice FROM dbo.tblReceiptNoteDetail d JOIN inserted i ON d.RepID=i.RepID AND d.ProductID=i.ProductID;|Cần cột Amount như ví dụ tr. 75 và khóa ghép tr. 39.
39|Bên trong AFTER DELETE của chi tiết nhập, trả tập tổng lượng bị hủy cho mỗi sản phẩm để dự tính giảm kho.|SELECT ProductID,SUM(CONVERT(bigint,QtyReceipted)) AS Giam FROM deleted GROUP BY ProductID;|Đây là biểu thức nguồn cho cập nhật theo tập, không nên gửi tập dòng cho ứng dụng từ trigger thật.
44|Tạo giao tác, ghi 1 vào #T(n), đặt mốc B, ghi 2, hủy riêng dòng 2 rồi xác nhận.|BEGIN TRAN; INSERT #T VALUES(1); SAVE TRAN B; INSERT #T VALUES(2); ROLLBACK TRAN B; COMMIT;|Bảng tạm cần tồn tại trước. Giao tác vẫn hoạt động sau khi lùi mốc.
51|Chỉ kiểm tra thành phần tìm kiếm toàn văn đã cài chưa, không thay đổi cấu hình.|SELECT SERVERPROPERTY('IsFullTextInstalled');|Một cách khác là FULLTEXTSERVICEPROPERTY với cùng tên thuộc tính.
"""


concepts+="""
37|Ưu tiên cách đơn giản nhất trong bốn công cụ cho yêu cầu sau:|Constraint~Mỗi mức điểm phải nằm trong 0–10 và không thiếu; không phụ thuộc hàng khác.|Function~Dùng một công thức tính học phí trong nhiều SELECT, không ghi dữ liệu.|Procedure~Khi người dùng gọi, mở giao tác gồm lập hóa đơn, trừ tồn và trả kết quả.|Trigger~Tự động ghi lịch sử gồm lương cũ và mới sau mọi UPDATE từ nhiều ứng dụng vào cùng bảng.
"""

