"""Run inside the private source checkout after extracting source/curriculum.txt with pdftotext -layout."""
from pathlib import Path
from lessons import lessons,chapters
from book import book
from appendix import functions
from collections import Counter
import re, unicodedata
p=Path('source/curriculum.txt').read_text().split('\f')
if not p[-1].strip(): p.pop()
assert len(p)==127
toc=set(re.findall(r'(?m)^\s*(\d(?:\.\d+)+)\.\s+', '\n'.join(p[4:9])))
sec=[(i,x[1],unicodedata.normalize('NFC',x[2]).strip()) for i,a in enumerate(p[10:112],11) for x in re.finditer(r'(?m)^\s*(\d(?:\.\d+)+)\.\s+([A-Za-zÀ-ỹ].*)$',a)]
assert toc==set(s[1] for s in sec) and len(sec)==135
mapping="""1.1:1 1.2:1,2,3,4 1.2.1.1:2 1.2.1.2:3 1.2.1.3:4 1.2.2:5 1.2.3:6 1.3:7
2.1:8 2.1.2.3:9 2.1.3:9 2.1.4:10 2.2:11,12,13 2.2.1.1:11 2.2.1.2:12 2.2.1.3:12 2.2.1.4:12 2.2.1.5:13 2.2.1.6:13 2.2.1.7:13
2.2.2:14,15 2.2.2.1:14 2.2.2.2:15 2.2.2.3:15 2.2.2.4:15
2.2.3:16,20,21 2.2.3.1:16,17,18,19,20 2.2.3.1.1:16,17,18,19 2.2.3.1.2:20 2.2.3.1.3:20
2.2.3.2:21,22,23,24,25 2.2.3.2.1:21,22 2.2.3.2.2:23 2.2.3.2.3:24 2.2.3.2.4:25 2.3:26 2.4:27 2.5:28
3.1:29 3.2:30 3.3:29 3.4:30 3.5:31,32,33 3.5.3:31 3.5.4:31,32 3.6:34,35,36 3.6.3:34 3.6.5:56,57 3.7:37,38,39,40 3.7.1:37 3.7.3:40 3.7.4:40 3.8:41 3.9:42
4.1:43 4.2:43,44 4.2.1:43 4.2.2:44 4.2.4:45,46 4.3:45 4.4:45,33 4.5:46
5.1:47 5.2:47 5.3:48 5.3.2:49 5.4:50
6.1:51 6.2:52 6.3:53 6.4:54 6.5:55"""
keys=dict(pair.split(':') for pair in mapping.split())
a=['''# Đối chiếu CSDL II • Bản học cá nhân

**Nguồn chính:** ThS. Nguyễn Thị Hà Quyên, *Giáo trình Cơ sở dữ liệu II*, Trường Đại học Sư phạm Kỹ thuật, Đại học Đà Nẵng, bản tháng 6/2026. Cột **PDF** tính từ bìa = 1, không dùng số in dưới chân trang hoặc số trang trong mục lục. **Bài** là phần số của mã bài học, ví dụ 38 = `lesson-38` trong `dist/data/curriculum.js`.

- Trang 1–10: bìa, thông tin đầu sách, mục lục; dùng để nhận diện sách và kiểm tra kết cấu. Trang 127: tài liệu tham khảo. Đây không phải các bài thi.
- Trang 11–112: đối chiếu 135 mục đánh số trong mục lục với đề mục ở thân sách. Trang ghi dưới đây là trang bắt đầu mục; mỗi bài trên web có khoảng trang trực tiếp. Một bài có thể gộp các tiểu mục liên quan hoặc một mục được triển khai thành nhiều bài.
- Trang 113–126: hai bài về chuyển kiểu và định dạng, kèm danh mục hàm theo hệ quản trị.
- Đây là bản **học lại theo chủ đề**, không phải bản sao 127 trang. Hình, bảng, ERD được diễn giải có chọn lọc bằng mô hình, ví dụ và sơ đồ; không tái bản mọi hình, mọi ví dụ hay mọi câu chữ. Đối chiếu đề mục không đồng nghĩa đã thẩm định mọi mệnh đề, thực thi SQL hoặc đo chất lượng sư phạm.
- Khái niệm bám giáo trình. Diễn giải, ví dụ rút gọn, gợi ý, bài tự luyện, đáp án và các lược đồ thực hành do nhóm biên soạn; **không** phải đáp án chính thức. Các đoạn trích gốc có nhãn riêng. Không phân phối PDF nội bộ.
''']
qs=book(); checked=set()
for ch in chapters:
    i=ch['id'];it=[x for x in qs if x['chapter']==i];pno=ch['pages'].split('–')[-1]
    a+=[f"## {i}. {ch['title']} · PDF {ch['pages']}",'',f"Ôn cuối chương, PDF {pno}: **{len(it)} câu** (`{it[0]['id']}` đến `{it[-1]['id']}`).",'','| Mục | Tên trong sách | PDF | Bài |','|---|---|---:|---|']
    for num,k,title in sec:
        if int(k[0])!=i:continue
        parent=max((key for key in keys if k==key or k.startswith(key+'.')),key=len)
        ids=[int(x) for x in keys[parent].split(',')]
        checked.update(ids)
        a.append(f"| {k} | {title} | {num} | "+', '.join(f'{id:02}' for id in ids)+' |')
    a.append('')
assert checked==set(range(1,58))
a+=["## Chỉ mục bài học","","| Mã | Nội dung | PDF |","|---|---|---|"]
for l in lessons: a.append(f"| {l['id']} | {l['title']} | {l['pages']} |")
a+=['','## Điểm cần đối chiếu với ví dụ nguồn','','Các bài sau lưu đoạn tham chiếu riêng với nhận xét và ví dụ học. Dấu cách, thụt dòng và ngắt trang có thể khác bản in. Không chạy khối trích dẫn như mã mẫu đã sửa.','','| Bài | PDF | Điều cần kiểm tra |','|---|---|---|']
for l in lessons:
    if l.get('original'):a.append(f"| {l['id']} | {l['pages']} | {l['mistake'].replace('|','/')} |")
a+=['','## Phụ lục hàm','','I. CAST, CONVERT (113–114) • II. FORMAT (114–121) • phần còn lại (121–126): nhóm logic, toán, chuỗi và thời gian. Nếu tên xuất hiện trong hai hệ, đối chiếu cách gọi trong cột ghi chú của thư viện, không cộng hai lần. Ví dụ T-SQL là bài đọc, không phải bản sao nguyên văn; các tên MySQL không được dạy như cú pháp SQL Server.','','| Tham chiếu | Hệ | Nhóm | Hàm |','|---|---|---|---|']
for s,d,g in dict.fromkeys((f['source'],f['dialect'],f['group']) for f in functions):
    a.append(f"| {s.split('|')[0].strip()} | {d} | {g} | "+', '.join(f['name'] for f in functions if (f['source'],f['dialect'],f['group'])==(s,d,g))+' |')
a+=['','## Ranh giới đối chiếu và thực hành','',f"- Tổng: {len(lessons)} bài; {len(qs)} câu cuối chương tách từ bản PDF (chuẩn hóa xuống dòng và Unicode); {len(functions)} mục hàm ({Counter(f['dialect'] for f in functions)['T-SQL']} T-SQL, {Counter(f['dialect'] for f in functions)['MySQL']} MySQL).",'- Khóa ghép của chi tiết nhập phải xác nhận bằng DDL và dữ liệu mẫu. Không thay điều kiện JOIN đủ khóa bằng hai IN độc lập; không gán cả tập inserted vào biến đơn. Đối chiếu trực tiếp bài 38, 39 và các ca thử trong phòng SQL.','- Các ví dụ về quản trị, sao lưu, tạo quyền, thao tác dịch vụ và lịch phiên song song chỉ phục vụ giải thích, không phải quyền được cấp cho tài khoản học viên. Xem README về việc chạy chấm thực và các giới hạn kiểm thử.','- Tài liệu đối chiếu kỹ thuật: [Microsoft Learn: trigger nhiều dòng](https://learn.microsoft.com/en-us/sql/relational-databases/triggers/create-dml-triggers-to-handle-multiple-rows-of-data), [hàm do người dùng định nghĩa](https://learn.microsoft.com/en-us/sql/relational-databases/user-defined-functions/create-user-defined-functions-database-engine), [phạm vi FORMAT](https://learn.microsoft.com/en-us/sql/t-sql/functions/format-transact-sql), [hàm ngày giờ MySQL](https://dev.mysql.com/doc/refman/8.4/en/date-and-time-functions.html).','']
Path('CURRICULUM_COVERAGE.md').write_text('\n'.join(a))
print(len(sec),len(checked),len(qs),len(functions))

