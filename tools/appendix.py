# Hand-authored reference based on PDF pp.113–126. All executable example fields use T-SQL.
functions=[]
def card(name,group,pg,purpose,syntax,params,result,expr,note='',task='',answer='',dialect='T-SQL',tail=''):
    id='f-'+name.lower().replace(' ','-').replace('(','').replace(')','').replace(';','')
    functions.append(dict(id=id,name=name,group=group,dialect=dialect,purpose=purpose,syntax=syntax,params=params,result=result,
        example='SELECT '+expr+';'+tail,note=note,task=task or 'Đọc ví dụ, dự đoán kết quả rồi đổi một đầu vào sát biên hoặc thành NULL để so sánh.',
        answer=answer or result,source=f'PDF tr. {pg} | Phụ lục'))
cv='Chuyển kiểu';fmt='Định dạng';logic='Logic';math='Toán học';string='Chuỗi';dt='Ngày giờ';mx='Ngày giờ MySQL'
card('CAST',cv,'113–114','Đổi kiểu rõ ràng theo chuẩn SQL.','CAST(value AS data_type)','value: biểu thức; data_type: kiểu đích.','Kiểu đích; chuỗi không hợp lệ thường gây lỗi.',"CAST(N'12.5' AS decimal(5,1))",'Không cho style; dùng TRY_CAST khi đầu vào không chắc.',answer='decimal 12.5')
card('CONVERT',cv,'113–114','Đổi kiểu và dùng style khi định dạng ngày.','CONVERT(data_type, value [, style])','Kiểu đích trước; style số nguyên tùy kiểu nguồn/đích.','Giá trị đã đổi sang kiểu đích.',"CONVERT(char(10),DATEFROMPARTS(2026,12,14),103)",'101 mm/dd/yyyy; 103 dd/mm/yyyy; 112 yyyymmdd; 126 ISO với T.',answer='14/12/2026')
card('FORMAT',fmt,'114–121','Định dạng ngày, giờ hoặc số cho người đọc.','FORMAT(value, format [, culture])','Mẫu theo .NET; culture ví dụ vi-VN, en-US.','nvarchar hoặc NULL tùy định dạng.',"FORMAT(CAST(12345.5 AS decimal(9,2)),N'N2',N'vi-VN')",'Dùng vi-VN (không phải vn-VN). Không thay cho CONVERT khi lưu, WHERE, hay sắp xếp kiểu số.',answer='Số 12345.5 theo kiểu hiển thị Việt Nam, có hai chữ số thập phân.')
card('IIF',logic,'121','Chọn một trong hai biểu thức theo điều kiện.','IIF(condition, true_value, false_value)','condition ba giá trị; các nhánh cần tương thích kiểu.','Nhánh đúng nếu TRUE; FALSE hoặc UNKNOWN dùng nhánh còn lại.',"IIF(CAST(NULL AS int)>3,N'Đúng',N'Không đúng')",'Không phải IFF. Cùng ý tưởng với CASE; dùng CASE khi nhiều nhánh hoặc cần tính tương thích.',answer='Không đúng')
def mathcard(n,pattern,purpose,expr,ans,note=''):
    card(n,math,'122',purpose,n+'('+pattern+')',pattern+': đối số số học; dùng NULL để thử trường hợp chưa biết.','Một giá trị số. Ví dụ → '+ans,expr,note or 'Không so sánh số dấu chấm động bằng tuyệt đối khi đã làm tròn.',answer=ans)
for row in [
('ACOS','x','Góc arccos tính bằng radian.','ACOS(1.0)','0','Miền x: −1 đến 1.'),
('ASIN','x','Góc arcsin tính bằng radian.','ASIN(0.0)','0','Miền x: −1 đến 1.'),
('ATAN','x','Góc arctan tính bằng radian.','ATAN(1.0)','xấp xỉ π/4','Chú ý thứ tự tham số khác ATN2.'),
('ATN2','y, x','Góc theo hai tọa độ với đúng góc phần tư.','ATN2(1.0,0.0)','xấp xỉ π/2','y đặt trước x.'),
('COS','x','Cosin của góc theo radian.','COS(0.0)','1','Đổi độ sang radian trước khi gọi.'),
('COT','x','Cotang của góc radian.','COT(PI()/4.0)','xấp xỉ 1','Không dùng ở điểm kỳ dị như 0.'),
('RADIANS','degrees','Đổi độ sang radian.','RADIANS(180.0)','xấp xỉ π','Dùng float/decimal thay đầu vào int nếu cần phần lẻ.'),
('SIN','x','Sin của góc radian.','SIN(PI()/2)','xấp xỉ 1','Sai số float có thể xuất hiện ở biên.'),
('TAN','x','Tang của góc radian.','TAN(PI()/4)','xấp xỉ 1','Không đánh giá tại π/2 như số hữu hạn đáng tin.'),
('DEGREES','radians','Đổi radian sang độ.','DEGREES(PI())','xấp xỉ 180','Tên T-SQL là DEGREES, không phải DEGREE.'),
('EXP','x','Lũy thừa e^x.','EXP(0)','1','Số rất lớn có thể tràn.'),
('LOG','x [, base]','Log tự nhiên hoặc log theo cơ số đã cho.','LOG(8.0,2)','xấp xỉ 3','x phải dương; cơ số hợp lệ khác 1, đường cơ sở T-SQL nhận số nguyên.'),
('LOG10','x','Logarit cơ số 10.','LOG10(100.0)','2','Đầu vào phải dương.'),
('PI','','Hằng số π.','PI()','xấp xỉ 3.14159265358979','Không có tham số.'),
('POWER','x, exponent','Lũy thừa; kiểu kết quả phụ thuộc kiểu x.','POWER(CAST(2 AS float),-2)','0.25','POWER(2,-2) với int khác POWER(2.0,-2).'),
('SQUARE','x','Bình phương của x.','SQUARE(-4.0)','16','Kết quả float trong SQL Server.'),
('SQRT','x','Căn bậc hai, kết quả float.','SQRT(81.0)','9','Đầu vào không âm.'),
('CEILING','x','Số nguyên nhỏ nhất không dưới x.','CEILING(-1.25)','-1','Chú ý số âm: làm tròn về phía +∞.'),
('FLOOR','x','Số nguyên lớn nhất không trên x.','FLOOR(-1.25)','-2','Chú ý số âm: về phía −∞.'),
('ROUND','x, digits [, trunc]','Làm tròn đến số chữ số; trunc khác 0 cắt bớt.','ROUND(12.345,2)','12.350','Trung điểm làm tròn ra xa 0; làm tròn trái dấu thập phân có thể tràn decimal.'),
('ABS','x','Trị tuyệt đối.','ABS(-11)','11','ABS giá trị int nhỏ nhất có thể tràn; CAST sang bigint trước.'),
('SIGN','x','Dấu của giá trị.','SIGN(-0.25)','-1','Số 0 trả 0; dương trả 1.'),
('RAND','[seed]','Số giả ngẫu nhiên float trong [0,1).','RAND(42)','một số trong [0,1)','Dùng seed để minh họa; không coi RAND() là ngẫu nhiên độc lập từng dòng.')
]: mathcard(*row)
def strcard(n,pg,d,a,ex,r,note=''):
    card(n,string,pg,d,n+'('+a+')',a,'Chuỗi hoặc số theo lời gọi. Ví dụ → '+r,ex,note or 'Dùng N cho tiếng Việt; xét collation nếu so khớp chuỗi.',answer=r)
for row in [
('CHARINDEX','122','Vị trí chuỗi con, đếm từ 1.','needle, haystack [, start]',"CHARINDEX(N'ba',N'ababa')",'2','0 nếu không có; không dùng ký tự đại diện.'),
('LEN','122','Số ký tự, bỏ khoảng trắng cuối.','string',"LEN(N'An  ')",'2','DATALENGTH trả byte, không đồng nghĩa LEN.'),
('PATINDEX','122','Vị trí đầu khớp mẫu LIKE.','pattern, string',"PATINDEX(N'%[0-9]%',N'mã8')",'3','Pattern với % và []; phân biệt NULL với chuỗi rỗng.'),
('LEFT','122','Lấy n ký tự bên trái.','string, n',"LEFT(N'Đà Nẵng',2)",'Đà','n âm gây lỗi.'),
('RIGHT','122','Lấy n ký tự bên phải.','string, n',"RIGHT(N'UTE226',3)",'226','n âm gây lỗi.'),
('LOWER','122','Đổi chữ thường theo collation.','string',"LOWER(N'ĐÀ NẴNG')",'đà nẵng'),
('UPPER','122','Đổi chữ hoa theo collation.','string',"UPPER(N'Đà Nẵng')",'ĐÀ NẴNG'),
('SUBSTRING','123','Cắt đoạn bắt đầu từ vị trí đếm 1.','string, start, length',"SUBSTRING(N'SQL Server',5,6)",'Server'),
('REPLACE','123','Thay mọi đoạn khớp chuỗi.','string, find, replacement',"REPLACE(N'A-A-A',N'A',N'B')",'B-B-B','Dùng kiểu max khi cần kết quả dài vượt 8000 byte.'),
('REPLICATE','123','Lặp một chuỗi n lần.','s, n',"REPLICATE(N'✓',3)",'✓✓✓','n âm trả NULL.'),
('REVERSE','123','Đảo trật tự ký tự.','s',"REVERSE(N'SQL')",'LQS'),
('SPACE','123','Tạo chuỗi n dấu cách.','n',"DATALENGTH(SPACE(3))",'3 byte','LEN(SPACE(3)) là 0.'),
('STR','123','Chuyển số sang chuỗi căn phải.','n [, length [, decimals]]',"STR(12.5,5,1)",'một khoảng trắng rồi 12.5','Chiều dài thiếu có thể nhận dấu *.'),
('STUFF','123','Bỏ một đoạn rồi chèn chuỗi tại vị trí ấy.','s, start, length, replacement',"STUFF(N'ABCDE',2,2,N'-')",'A-DE'),
('LTRIM','123','Bỏ khoảng trắng đầu.','s',"LTRIM(N'  A  ')",'A và hai khoảng trắng cuối','SQL Server 2022/compatibility 160 hỗ trợ tham số ký tự cắt tùy chọn.'),
('RTRIM','123','Bỏ khoảng trắng cuối.','s',"RTRIM(N'  A  ')",'hai khoảng trắng đầu và A','Muốn bỏ cả hai đầu dùng TRIM.'),
('TRIM','123','Bỏ ký tự ở hai đầu.','[characters FROM] s',"TRIM(N'-' FROM N'--A-')",'A','Biến thể LEADING/TRAILING/BOTH dùng compatibility 160.'),
('ASCII','123','Mã ký tự đầu của biểu thức dạng varchar.','s',"ASCII('A')",'65','Không dùng để lấy mã Unicode của chữ tiếng Việt.'),
('CHAR','123','Ký tự theo code page từ mã byte 0–255.','n',"CHAR(65)",'A','NCHAR dùng cho mã Unicode.'),
('NCHAR','123','Ký tự Unicode từ số mã.','n',"NCHAR(272)",'Đ','Độ hỗ trợ ký tự bổ sung phụ thuộc collation.'),
('UNICODE','123','Mã Unicode ký tự đầu.','s',"UNICODE(N'Đ')",'272','Khác ASCII.'),
('DIFFERENCE','123','So tương đồng theo SOUNDEX, mức 0–4.','a, b',"DIFFERENCE('Smith','Smyth')",'4','Không phù hợp làm chuẩn tìm tiếng Việt.'),
('SOUNDEX','123','Mã 4 ký tự theo âm tiếng Anh.','s',"SOUNDEX('Smith')",'S530','Phụ thuộc collation; không phải hàm sắp chữ.'),
('CONCAT','123','Nối chuỗi, đổi NULL thành chuỗi rỗng.','a, b [, ...]',"CONCAT(N'UTE',NULL,226)",'UTE226','Khác toán tử + với NULL.'),
('PARSENAME','123','Lấy tên thành phần đếm từ phải trong tên SQL tối đa bốn phần.','sql_name, part',"PARSENAME(N'dbo.tblSupplier',2)",'dbo','Không là hàm split tổng quát cho chuỗi dấu chấm tùy ý.')
]: strcard(*row)
def datecard(n,pg,purpose,args,ex,r,note=''):
    card(n,dt,pg,purpose,n+('('+args+')' if n!='CURRENT_TIMESTAMP' else ''),args or 'Không có tham số.','Ví dụ → '+r,ex,note or 'Ưu tiên literal YYYYMMDD hoặc DATEFROMPARTS để không lệ thuộc DATEFORMAT.',answer=r)
for row in [
('SYSDATETIME','123','Ngày giờ máy chủ độ chính xác datetime2(7).','','SYSDATETIME()','ngày giờ hiện tại của máy chủ','Phân biệt với UTC.'),
('SYSDATETIMEOFFSET','123','Giờ máy chủ kèm offset lệch UTC.','','SYSDATETIMEOFFSET()','datetimeoffset(7)','PDF có lỗi đánh máy SYSDATEIMEOFFSET.'),
('SYSUTCDATETIME','123','Ngày giờ UTC, độ chính xác datetime2(7).','','SYSUTCDATETIME()','datetime2(7) ở UTC','PDF có lỗi đánh máy SYNUTDATETIME.'),
('CURRENT_TIMESTAMP','123–124','Ngày giờ hiện tại kiểu datetime.','','CURRENT_TIMESTAMP','giờ máy chủ','T-SQL không viết dấu ngoặc.'),
('GETDATE','123','Ngày giờ máy chủ kiểu datetime.','','GETDATE()','giờ máy chủ','Dùng SYSUTCDATETIME() khi cần UTC chính xác.'),
('DATENAME','123','Trả phần của ngày dưới dạng chuỗi.','datepart, date',"DATENAME(month,CONVERT(date,'20261214',112))",'tên tháng 12 theo LANGUAGE của phiên','Không nên so sánh chuỗi tên tháng trong WHERE.'),
('DATEPART','123','Trả số ứng với phần ngày.','datepart, date',"DATEPART(quarter,CONVERT(date,'20261214',112))",'4','weekday/week tùy DATEFIRST; iso_week khác week.'),
('DAY','124','Lấy ngày trong tháng.','d',"DAY(CONVERT(date,'20261214',112))",'14','SQL Server cũng có DAY cho mục số 14 của bảng đối chiếu.'),
('MONTH','124–125','Lấy số tháng.','d',"MONTH(CONVERT(date,'20261214',112))",'12'),
('YEAR','124–126','Lấy năm.','d',"YEAR(CONVERT(date,'20261214',112))",'2026'),
('DATEDIFF','124','Đếm số ranh giới đơn vị thời gian.','datepart, start, end',"DATEDIFF(day,'20261214','20261216')",'2','MySQL DATEDIFF(end,start) hai đối số, chỉ phần ngày. T-SQL có datepart và start trước end.'),
('DATEADD','124','Cộng mốc thời gian theo đơn vị.','datepart, number, date',"DATEADD(month,1,CONVERT(date,'20260131',112))",'2026-02-28','Nếu đích không có ngày tương ứng thì lùi về cuối tháng.'),
]: datecard(*row)
# MySQL function signatures are catalog entries. Code examples are T-SQL equivalents
# for the stated teaching case, never a claim of general dialect equivalence.
m=[
(1,'ADDDATE','date, days | date, INTERVAL n unit','Cộng ngày hoặc một khoảng thời gian.','DATEADD(day,3,CAST(\'20261214\' AS date))','2026-12-17','Chọn datepart tương ứng ở T-SQL.'),
(2,'ADDTIME','expr1, expr2','Cộng thời lượng vào ngày giờ.','DATEADD(second,5,CAST(\'2026-12-14T08:00:00\' AS datetime2))','2026-12-14 08:00:05','Đổi khoảng thời gian sang giây rồi dùng DATEADD. MySQL TIME có thể là thời lượng vượt 24 giờ; SQL Server time thì không.'),
(3,'CONVERT_TZ','dt, from_tz, to_tz','Đổi múi giờ của một mốc.','(CAST(\'2026-12-14T08:00:00\' AS datetime2) AT TIME ZONE \'UTC\') AT TIME ZONE \'SE Asia Standard Time\'','2026-12-14 15:00:00 +07:00','T-SQL dùng tên Windows và AT TIME ZONE; dữ liệu múi giờ MySQL/IANA có thể khác.'),
(4,'CURDATE','','Ngày hiện tại theo phiên.','CAST(GETDATE() AS date)','ngày máy chủ','MySQL date theo múi giờ phiên; khi cần múi giờ Việt Nam, xác định rõ từ UTC.'),
(5,'CURRENT_DATE','','Ngày hiện tại.','CAST(GETDATE() AS date)','ngày máy chủ','SQL Server 2025+ có CURRENT_DATE không ngoặc; bản SQL Server 2022 của khóa học dùng CAST.'),
(6,'CURRENT_TIME','','Giờ hiện tại.','CAST(GETDATE() AS time(0))','giờ hiện tại đến giây','Không dùng cú pháp CURRENT_TIME trong T-SQL của khóa học.'),
(8,'CURTIME','','Lấy giờ hiện tại.','CONVERT(time(0),SYSDATETIME())','giờ hiện tại đến giây','Time ở máy chủ SQL Server, không phải một duration.'),
(9,'DATE_ADD','d, INTERVAL n unit','Cộng khoảng vào ngày.','DATEADD(month,1,CAST(\'20260131\' AS date))','2026-02-28','T-SQL đặt datepart và số lượng trước ngày.'),
(10,'DATE_FORMAT','d, format','Định dạng ngày bằng mã %, ví dụ %d/%m/%Y.','CONVERT(char(10),CAST(\'20261214\' AS date),103)','14/12/2026','Mã % MySQL không phải các mẫu .NET của FORMAT.'),
(11,'DATE_SUB','d, INTERVAL n unit','Trừ một khoảng thời gian.','DATEADD(day,-7,CAST(\'20261214\' AS date))','2026-12-07','T-SQL dùng số âm với DATEADD.'),
(12,'DATE','d','Lấy phần ngày.','CAST(CAST(\'2026-12-14T19:15:00\' AS datetime2) AS date)','2026-12-14','SQL Server có kiểu date, không có DATE(d) tương ứng.'),
(15,'DAYNAME','d','Tên ngày trong tuần.','DATENAME(weekday,CAST(\'20261214\' AS date))','tên Thứ Hai theo LANGUAGE','Không cố định trả tiếng Anh.'),
(16,'DAYOFMONTH','d','Số ngày trong tháng.','DAY(CAST(\'20261214\' AS date))','14','DAY là tên T-SQL tương ứng.'),
(17,'DAYOFWEEK','d','Chủ Nhật=1, thứ Bảy=7 trong MySQL.','((DATEDIFF(day,CAST(\'19000107\' AS date),CAST(\'20261214\' AS date))%7+7)%7)+1','2 (thứ Hai)','Mốc 1900-01-07 là Chủ Nhật; công thức không lệ thuộc DATEFIRST.'),
(18,'DAYOFYEAR','d','Ngày thứ mấy trong năm.','DATEPART(dayofyear,CAST(\'20240229\' AS date))','60','Ngày nhuận ảnh hưởng các ngày sau tháng 2.'),
(19,'EXTRACT','unit FROM d','Tách phần của mốc.','DATEPART(quarter,CAST(\'20261214\' AS date))','4','Không chuyển máy móc mọi unit kết hợp; chọn phần phù hợp ở DATEPART.'),
(20,'FROM_DAYS','n','Chuyển số ngày theo mốc MySQL.','DATEADD(day,10,CAST(\'20000101\' AS date))','2000-01-11 với mốc minh họa','Không tương đương trực tiếp: T-SQL cần mốc rõ và lịch hợp lệ. Không dùng lại n MySQL với mốc tùy ý.'),
(21,'FROM_UNIXTIME','s [, format]','Đổi Unix seconds thành ngày giờ.','DATEADD(second,86400,CAST(\'19700101\' AS datetime2))','1970-01-02 00:00:00 UTC','T-SQL SQL Server 2022: tách phần ngày/giây nếu n vượt int; đổi múi giờ riêng.'),
(22,'HOUR','t','Lấy phần giờ.','DATEPART(hour,CAST(\'08:25:40\' AS time))','8','Time trong T-SQL không biểu diễn thời lượng vài trăm giờ.'),
(23,'LAST_DAY','d','Ngày cuối tháng.','EOMONTH(CAST(\'20240214\' AS date))','2024-02-29','EOMONTH có đối số dịch tháng tùy chọn.'),
(24,'LOCALTIME','[fsp]','Ngày giờ phiên; bí danh NOW.','SYSDATETIME()','ngày giờ máy chủ','Không tự suy ra múi giờ ứng dụng.'),
(25,'LOCALTIMESTAMP','[fsp]','Ngày giờ phiên theo biến thể MySQL.','CURRENT_TIMESTAMP','ngày giờ máy chủ kiểu datetime','T-SQL dùng CURRENT_TIMESTAMP không ngoặc.'),
(26,'MAKEDATE','year, dayofyear','Dựng ngày dựa trên ngày thứ n.','DATEADD(day,60-1,DATEFROMPARTS(2024,1,1))','2024-02-29','Trừ 1 khi dayofyear đếm từ 1. Xác thực year/day ở dữ liệu đầu vào.'),
(27,'MAKETIME','hh, mm, ss','Dựng thời gian từ các thành phần.','TIMEFROMPARTS(8,2,3,0,0)','08:02:03','T-SQL chỉ nhận giờ 0–23 ở kiểu time.'),
(28,'MICROSECOND','t','Lấy phần vi giây nằm trong giây.','DATEPART(microsecond,CAST(\'12:00:00.123456\' AS time(6)))','123456','Khác chênh lệch giữa hai mốc.'),
(29,'MINUTE','t','Lấy phần phút.','DATEPART(minute,CAST(\'12:34:56\' AS time))','34','Kết quả int.'),
(31,'MONTHNAME','d','Tên tháng theo ngôn ngữ.','DATENAME(month,CAST(\'20261214\' AS date))','tên tháng 12 theo LANGUAGE','SQL Server phụ thuộc SET LANGUAGE.'),
(32,'NOW','[fsp]','Ngày giờ hiện tại trong phiên.','SYSDATETIME()','ngày giờ máy chủ','Không dùng NOW() trong SQL Server.'),
(33,'PERIOD_ADD','period, months','Cộng tháng trên kỳ YYYYMM, không phải ngày đầy đủ.','CONVERT(char(6),DATEADD(month,2,DATEFROMPARTS(2026,11,1)),112)','202701','Giải mã YYYYMM thành ngày đầu tháng trước.'),
(34,'PERIOD_DIFF','p1,p2','Số tháng chênh lệch giữa hai kỳ.','DATEDIFF(month,DATEFROMPARTS(2026,11,1),DATEFROMPARTS(2027,2,1))','3','MySQL p1−p2; DATEDIFF T-SQL truyền p2 rồi p1.'),
(35,'QUARTER','d','Phần quý 1–4.','DATEPART(quarter,CAST(\'20260601\' AS date))','2','Nhận datepart không có nháy trong DATEPART.'),
(36,'SEC_TO_TIME','seconds','Đổi tổng giây thành thời lượng.','CONVERT(time(0),DATEADD(second,3661,CAST(\'19000101\' AS datetime2)))','01:01:01','Ví dụ trong 0–86399; thời lượng dài/âm nên lưu giây và trình bày riêng.'),
(37,'SECOND','t','Phần giây 0–59.','DATEPART(second,CAST(\'12:34:56\' AS time))','56','T-SQL không có SECOND(t) riêng.'),
(38,'STR_TO_DATE','s,format','Phân tích chuỗi ngày theo mẫu.','TRY_CONVERT(date,\'14/12/2026\',103)','2026-12-14','Không dùng mã %d… trong CONVERT; TRY_CONVERT trả NULL khi dữ liệu không hợp lệ ở kiểu hỗ trợ.'),
(39,'SUBDATE','d,days | d,INTERVAL n unit','Trừ ngày hoặc khoảng.','DATEADD(day,-2,CAST(\'20260301\' AS date))','2026-02-27','Không nhầm tháng với ngày; xác định datepart rõ.'),
(40,'SUBTIME','dt,t','Trừ thời lượng khỏi mốc thời gian.','DATEADD(second,-1800,CAST(\'2026-12-14T08:00:00\' AS datetime2))','2026-12-14 07:30:00','T-SQL biểu diễn khoảng bằng số với đơn vị DATEADD.'),
(41,'SYSDATE','[fsp]','Thời điểm hàm thực thi; đối chiếu với NOW.','SYSDATETIME()','ngày giờ máy chủ','Không coi khác biệt thời điểm đánh giá giữa hai hệ là giống hệt.'),
(42,'TIME_FORMAT','t,format','Hiển thị giờ theo mẫu %.','CONVERT(char(5),CAST(\'07:40\' AS time),108)','07:40','Định dạng thời lượng dài của MySQL không tương đương kiểu time.'),
(43,'TIME_TO_SEC','t','Đổi thời gian thành tổng giây.','DATEDIFF(second,CAST(\'00:00:00\' AS time),CAST(\'01:01:01\' AS time))','3661','Ví dụ trong ngày; time T-SQL không có phần ngày.'),
(44,'TIME','x','Lấy phần giờ.','CAST(CAST(\'2026-12-14T05:06:07\' AS datetime2) AS time(0))','05:06:07','Ở SQL Server dùng kiểu dữ liệu, không dùng TIME(x).'),
(45,'TIMEDIFF','a,b','Chênh lệch a−b dưới dạng thời lượng MySQL.','DATEDIFF(second,CAST(\'07:10\' AS time),CAST(\'08:00\' AS time))','3000 giây','T-SQL cho kết quả số, không phải kiểu duration.'),
(46,'TIMESTAMP','d [, t]','MySQL dựng datetime từ mốc và phần giờ.','DATEADD(second,3600,CAST(\'20261214\' AS datetime2))','2026-12-14 01:00:00','SQL Server timestamp là bí danh rowversion (không phải ngày giờ).'),
(47,'TIMESTAMPADD','unit,n,dt','Cộng khoảng thời gian vào mốc.','DATEADD(hour,3,CAST(\'2026-12-14T08:00:00\' AS datetime2))','2026-12-14 11:00:00','Chuyển đơn vị và kiểu kết quả đúng đề.'),
(48,'TIMESTAMPDIFF','unit,start,end','Chênh lệch đơn vị nguyên của hai mốc.','DATEDIFF(second,CAST(\'08:00:00\' AS time),CAST(\'08:00:05\' AS time))','5','DATEDIFF đếm ranh giới và có thể lệch với TIMESTAMPDIFF ở biên phút/tháng. Chỉ coi là đối chiếu cho ca minh họa.'),
(49,'TO_DAYS','d','Đổi ngày sang thứ tự từ mốc đặc thù MySQL.','DATEDIFF(day,CAST(\'20000101\' AS date),CAST(\'20000103\' AS date))','2 theo mốc tự chọn','Không có hàm đồng nhất; không dùng mốc minh họa để trao đổi số ngày MySQL.'),
(50,'UNIX_TIMESTAMP','[d]','Số giây Unix, nhạy với múi giờ khi diễn giải d.','DATEDIFF_BIG(second,CAST(\'19700101\' AS datetime2),CAST(\'19700102\' AS datetime2))','86400 nếu đầu vào là UTC','Chuẩn hóa mốc UTC trước; DATEDIFF_BIG giảm rủi ro tràn.'),
(51,'UTC_DATE','','Lấy ngày UTC.','CAST(SYSUTCDATETIME() AS date)','ngày UTC','Có thể khác ngày địa phương quanh nửa đêm.'),
(52,'UTC_TIME','[fsp]','Lấy phần giờ UTC.','CAST(SYSUTCDATETIME() AS time(0))','giờ UTC đến giây','Không lấy phần giờ local rồi gắn nhãn UTC.'),
(53,'UTC_TIMESTAMP','[fsp]','Lấy ngày và giờ UTC.','SYSUTCDATETIME()','thời điểm UTC','SQL Server có GETUTCDATE() nếu cần kiểu datetime.'),
(54,'WEEK','d [,mode]','Số tuần theo mode MySQL.','DATEPART(iso_week,CAST(\'20260101\' AS date))','1 cho chế độ ISO','Không tương đương với mọi mode của MySQL.'),
(55,'WEEKDAY','d','Thứ Hai=0 đến Chủ Nhật=6.','(DATEDIFF(day,CAST(\'19000101\' AS date),CAST(\'20261214\' AS date))%7+7)%7','0 cho Thứ Hai','Công thức mốc thứ Hai không phụ thuộc DATEFIRST.'),
(56,'WEEKOFYEAR','d','Số tuần theo ISO, từ 1 đến 53.','DATEPART(iso_week,CAST(\'20260101\' AS date))','1','Không dùng DATEPART(week) để thay ISO.'),
(58,'YEARWEEK','d [,mode]','Ghép năm theo tuần với số tuần.','YEAR(DATEADD(day,26-DATEPART(iso_week,CAST(\'20210101\' AS date)),CAST(\'20210101\' AS date)))*100+DATEPART(iso_week,CAST(\'20210101\' AS date))','202053 theo ISO','Năm-tuần có thể khác YEAR(d). Công thức chỉ cho quy ước ISO, không thay mọi mode.')
]
for no,n,args,d,ex,ans,note in m:
    pg=124 if no<=17 else 125 if no<=38 else 126
    card(n,mx,pg,d,n+'('+args+')',args or 'Không có tham số.','Ví dụ tương đương giới hạn → '+ans,ex,'MySQL, không nhận trong bộ chấm SQL Server 2022. '+note,task=f'Chuyển cách dùng {n} trong tình huống minh họa sang T-SQL. Kết quả ở dữ liệu này là gì?',answer=ans,dialect='MySQL')
# Additional SQL Server idioms mentioned by source examples, explicitly supplementing safety.
card('TRY_CONVERT',cv,'113–114','Chuyển kiểu có thể thất bại trên dữ liệu bẩn.','TRY_CONVERT(data_type, expression [,style])','Kiểu đích, biểu thức và style nếu cần.','NULL khi chuyển đổi thất bại kiểu hợp lệ.',"TRY_CONVERT(date,N'31/02/2026',103)",'Bổ sung. Một số chuyển đổi bị cấm hoàn toàn vẫn báo lỗi.',answer='NULL')
card('GETUTCDATE',dt,'123–126','Giờ UTC kiểu datetime.','GETUTCDATE()','Không có tham số.','datetime UTC.','GETUTCDATE()','Bổ sung. SYSUTCDATETIME có độ chính xác cao hơn.',answer='Ngày giờ UTC, kiểu datetime.')
for a in functions:
    if a['task'].startswith('Đọc ví dụ,'):
        a['task']=f"Không chạy trước: dự đoán kiểu và kết quả của {a['example'].rstrip(';')}."
if len(functions)!=len({x['id'] for x in functions}): raise RuntimeError('Duplicate appendix IDs')
