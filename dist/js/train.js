import {P,E,$,$$,data,link,icon,topic,solo,page,button,badge,note,field,select,meter,block,details,table,Empty,find,url,skills,names,levels,rowLink,bookmark,save,submit,download,refresh,toast,route,normal} from './ui.js'
import {schedule,clock,adaptive,shuffled,evaluate,dueCards,str,fmt} from './progress.js'
import {guides} from './quick.js'
const {cards,questions,exercises}=data
const types={single:'Chọn một đáp án',multi:'Chọn nhiều đáp án',bool:'Đúng hoặc sai',fill:'Điền khuyết',match:'Nối khái niệm',order:'Sắp xếp thứ tự',error:'Nhận diện lỗi',predict:'Dự đoán kết quả',essay:'Tự luận',sql:'Viết SQL'}
const decks={due:'Đến hạn và mới',weak:'Chưa thuộc',wrong:'Từng quên',new:'Chưa ôn',all:'Tất cả'}
const chapterOpt=[['','Mọi chương'],...data.chapters.map(c=>[c.id,'Chương '+c.id])]
const skillOpt=[['','Mọi chủ đề'],...Object.entries(skills)]
let timer,flip=false
function cardsView(b,c){
 if(!b)return page('Flashcard','Nhớ lại trước khi lật thẻ. Những thẻ khó sẽ xuất hiện sớm hơn.')+
 `<section class="box"><div class="between"><h2>${cards.length} thẻ ghi nhớ</h2>${badge(dueCards(P,cards).length+' thẻ đến hạn hoặc mới')}</div>
 <div class="trio">${field('Bộ thẻ',select('scope',decks,b||'due'))}${field('Chủ đề',select('skill',skillOpt,P.opt.priority))}${field('Chương',select('chapter',chapterOpt,''))}</div>
 <div class="row">${button('Bắt đầu ôn','deck','play','primary')}${P.study&&P.study.n<P.study.ids.length?link('Tiếp tục phiên trước','cards/resume','btn'):''}</div></section>
 <section class="box"><h2>Thẻ theo chủ đề</h2><div>${names.map(k=>rowLink('cards/skill/'+k,skills[k],cards.filter(i=>i.skill===k).length+' thẻ','layers')).join('')}</div></section>`
 if(['one','skill','weak','due'].includes(b)){
   const pool=b==='one'?cards.filter(i=>i.id===c):dueCards(P,cards.filter(i=>b!=='skill'||i.skill===c),b==='weak'?'weak':'due')
   if(!pool.length)return Empty('Không còn thẻ phù hợp','Hãy chọn bộ khác hoặc ôn tự do.',link('Chọn bộ thẻ','cards','btn'))
   startDeck(pool);return ''
 }
 const s=P.study
 if(!s||!s.ids.length)return Empty('Chưa có thẻ phù hợp','Thử một bộ thẻ khác.',link('Chọn bộ thẻ','cards','btn'))
 const f=find(s.ids[s.n])
 if(!f)return Empty('Đã ôn hết phiên',s.ids.length+' thẻ · '+s.good+' lượt nhớ hoặc rất dễ. Hẹn gặp lại ở lần ôn tới.',link('Chọn bộ thẻ','cards','btn primary'))
 return page('Flashcard','Thẻ '+(s.n+1)+' / '+s.ids.length+' · '+skills[f.skill],bookmark(f.id)+link('Đổi bộ thẻ','cards','btn'))+meter((s.n+1)*100/s.ids.length)+
 `<section class="box cardface"><small>${E(f.source)}</small><h2>${E(f.front)}</h2>${flip?note(f.back,'highlight'):button('Lật thẻ','flip','eye','primary')}
 ${flip?`<div class="row">${['Quên','Khó','Nhớ','Rất dễ'].map((x,i)=>{const gap=schedule(P.cards[f.id],i+1).gap;return button(x+' · '+(i===0?'10 phút':gap<1?'12 giờ':fmt(gap)+' ngày'),'rate:'+(i+1),'',i===0?'bad':i===2?'primary':'')}).join('')}</div>`:'<small>Nhấn phím cách để lật thẻ, sau đó dùng phím 1–4 để đánh giá.</small>'}</section>`
}
function enterSession(kind){
 const h=location.hash.slice(1).split('/')
 if(h[0]===kind&&h[1]&&h[1]!=='resume')location.replace('#'+kind+'/resume')
 else route(kind,'resume')
}
function mayStart(kind,s){
 if(!s||s.n>=s.ids.length||s.results?.length===s.ids.length||(!s.n&&!s.a&&!s.results?.length))return true
 if(confirm('Bạn còn một phiên chưa xong. Thay phiên đó bằng phiên mới? Các lượt đã chấm vẫn được lưu.'))return true
 enterSession(kind)
 return false
}
function startDeck(pool){
 if(!pool.length)return toast('Không có thẻ phù hợp. Hãy đổi bộ lọc.')
 if(!mayStart('cards',P.study))return
 P.study={ids:pool.slice(0,P.opt.count).map(i=>i.id),n:0,good:0};flip=false;save();enterSession('cards')
}
function rate(n){
 if(!flip||!P.study)return
 const s=P.study,f=find(s.ids[s.n]);if(!f)return
 P.cards[f.id]=schedule(P.cards[f.id],n)
 if(n>=3)s.good++
 s.n++;flip=false
 submit(f,[0,0,.6,1,1][n],['','Quên','Khó','Nhớ','Rất dễ'][n],f.back,'Tự nhắc lại: '+f.back,'cards',false)
 refresh(false)
}
export function inputFor(q,a,mix){
 const text=E(str(a))
 switch(q.type){
  case 'multi':case 'bool':case 'single':case 'error':case 'predict':
   return q.options.map((x,i)=>`<label class="choice"><input name="answer" type="${q.type==='multi'?'checkbox':'radio'}" value="${E(x)}" ${(Array.isArray(a)?a.includes(x):a===x)?'checked':''}><span>${E(x)}</span></label>`).join('')
  case 'match':case 'order':{
   const items=q.type==='match'?q.options:q.options.map((_,i)=>'Dòng '+(i+1))
   return items.map((v,i)=>field(v,select('line'+i,[['','Chọn…'],...(mix||q.options).map(x=>[x,x])],a?.[i]||'','class="wide"'))).join('')
  }
  case 'fill':return field('Câu trả lời',`<input class="wide" autocomplete="off" name="answer" value="${text}">`)
  default:return `<textarea name="answer" aria-label="Bài làm" maxlength="12000" class="${q.type==='sql'||q.solution?'mono':''}" placeholder="Nhập bài làm của cậu…">${text}</textarea>`
 }
}
export function readAnswer(q,root){
 if(['order','match'].includes(q.type))return $$('select',root).map(e=>e.value)
 if(q.type==='multi')return $$('input:checked',root).map(e=>e.value)
 return $('input:checked,textarea,input:not([type])',root)?.value||''
}
export const mixed=q=>q.type==='match'?shuffled(q.answer):q.type==='order'?shuffled(q.options):null
export const objective=q=>q?.type&&!['essay','sql'].includes(q.type)
const valid=a=>Array.isArray(a)?a.length>0&&a.every(Boolean):String(a??'').trim()!==''
function startQuiz(items,order=P.opt.order,count=P.opt.count,topic=''){
 if(!items.length)return toast('Không có câu phù hợp. Hãy đổi bộ lọc.')
 if(!mayStart('quiz',P.quiz))return
 const arr=order==='mix'?adaptive(P,items,count):(order==='linear'?items:shuffled(items)).slice(0,count)
 P.quiz={topic,ids:arr.map(q=>q.id),n:0,results:[],a:null,mix:mixed(arr[0]||{}),start:Date.now(),end:Date.now()+P.opt.min*60000}
 save();enterSession('quiz')
}
function filteredQuestions(){
 const f=$('#format').value,skill=$('#skill').value,ch=+$('#chapter').value,level=+$('#difficulty').value
 return questions.filter(i=>(!skill||i.skill===skill)&&(!ch||i.chapter===ch)&&(!level||i.level===level)&&(!f||f===i.type))
}
function quizView(b,c){
 if(!b)return page('Ngân hàng câu hỏi',questions.length+' câu · Chọn một phiên ngắn hoặc ôn nguyên nhóm cuối chương.')+
 `<section class="box"><h2>Tạo phiên ôn tập</h2><div class="trio">${field('Chủ đề',select('skill',skillOpt,P.opt.priority))}${field('Chương',select('chapter',chapterOpt,''))}${field('Mức độ',select('difficulty',levels,P.opt.level))}${field('Dạng câu',select('format',[['','Mọi dạng'],...Object.entries(types)],''))}${field('Số câu',`<input id="size" required type="number" min="1" max="100" value="${P.opt.count}">`)}${field('Thứ tự',select('sort',{mix:'Xen kẽ thích ứng',linear:'Theo giáo trình',random:'Ngẫu nhiên'},P.opt.order))}</div>
 <small id="available" role="status"></small>
 <div class="row">${button('Bắt đầu','startquiz','play','primary')}${P.quiz&&P.quiz.n<P.quiz.ids.length?link('Tiếp tục phiên trước','quiz/resume','btn'):''}</div></section>
 <section class="box"><h2>Câu hỏi cuối chương</h2><div>${data.chapters.map(i=>rowLink('quiz/book/'+i.id,'Chương '+i.id+' · '+i.title,questions.filter(q=>q.chapter===i.id&&q.id.startsWith('book-')).length+' câu','book-open')).join('')}</div></section>`
 if(b!=='resume'){
   if(b==='tx'){
     startQuiz(data.transactions.map(t=>t.pick),'mix',5);return ''
   }
   if(b==='quick'&&Object.hasOwn(guides,c)){
     startQuiz(guides[c].ids.map(find),'linear',5,c);return ''
   }
   if(b==='retry'||b==='errors'||b==='short'){
     const pool=b==='short'?questions.filter(q=>objective(q)&&(!c||q.chapter===+c)):
       [...new Set(b==='retry'?P.quiz?.ids.filter((_,i)=>P.quiz.results[i]===0):P.errors.filter(e=>e.left>0).map(e=>e.id))].map(find).filter(i=>i?.type)
     if(!pool.length)return Empty('Chưa có câu phù hợp','Chọn nhóm khác để luyện tiếp.',link('Ngân hàng câu hỏi','quiz','btn'))
     startQuiz(pool,b==='short'?'mix':'linear',b==='short'?5:b==='retry'?pool.length:P.opt.count,b==='retry'?P.quiz.topic:'')
     return ''
   }
   const filters={modes:q=>q.id.startsWith('ntbb-mode-'),ntbb:q=>q.ntbb&&q.type==='single'&&q.schema==='ntbb',book:q=>q.id.startsWith('book-')&&q.chapter===+c,one:q=>q.id===c,chapter:q=>q.chapter===+c,level:q=>q.level===+c,skill:q=>q.skill===c,mix:()=>true}
   if(!Object.hasOwn(filters,b))return
   const pool=questions.filter(filters[b])
   if(!pool.length)return Empty('Không có câu phù hợp','Hãy chọn nhóm câu hỏi khác.',link('Chọn lại','quiz','btn'))
   const full=['book','ntbb','modes'].includes(b)
   startQuiz(pool,full?'linear':P.opt.order,full?pool.length:P.opt.count);return ''
 }
 const s=P.quiz
 if(!s?.ids.length)return Empty('Không có câu hỏi phù hợp','Hãy bỏ bớt bộ lọc.',link('Chọn lại','quiz','btn'))
 const q=find(s.ids[s.n])
 if(!q){
 const n=s.results.filter(x=>x===1).length,pct=fmt(n/s.ids.length*100),pass=n*100>=P.opt.pass*s.ids.length
 return page('Kết quả phiên học','Xem lại từng câu trước khi chuyển sang phần tiếp theo.')+
 `<section class="box"><h2>${n} / ${s.ids.length} câu đúng · ${pct}%</h2>${meter(pct)}${note(pass?'Đạt ngưỡng đã đặt.':'Chưa đạt ngưỡng '+P.opt.pass+'%. Xem lại những câu bên dưới.',pass?'ok':'bad')}<div class="row">${s.ids.every(id=>find(id)?.ntbb)?link('Về NTBB_5106','ntbb','btn primary'):''}${s.ids.every(id=>find(id)?.tx)?link('Học tiếp theo tình huống','transactions/'+s.ids.at(-1).slice(-2),'btn soft'):''}${n<s.ids.length?link('Làm lại '+(s.ids.length-n)+' câu sai','quiz/retry','btn primary','rotate-ccw'):''}${s.topic&&Object.hasOwn(guides,s.topic)?link('Tập viết '+skills[s.topic],'syntax/'+s.topic+'/2','btn soft','braces')+link('Xem lại ví dụ','quick/'+s.topic,'btn'):''}${link('Phiên mới','quiz','btn')}${link('Sổ lỗi sai','errors','btn')}</div></section>
 <section class="box"><h2>Xem lại bài làm</h2>${s.ids.map((id,i)=>{
   const q=find(id)
   return details((s.results[i]?'Đúng':'Cần ôn')+' · Câu '+(i+1)+' · '+q.prompt,
     (s.answers?.[i]!=null?note('Bạn trả lời • '+str(s.answers[i])):'')+note('Đáp án • '+str(q.answer),'ok')+'<p>'+E(q.explanation)+'</p>'+link('Làm lại câu này','quiz/one/'+id,'btn'))
 }).join('')}</section>`
 }
 const result=s.results[s.n],settled=result!==undefined,revealed=settled||s.reveal
 return page('Câu '+(s.n+1)+' / '+s.ids.length,types[q.type]+' · '+levels[q.level]+' · '+(q.ntbb?q.topic:q.tx?'Trigger và Transaction':skills[q.skill]),(q.ntbb?link('NTBB_5106','ntbb','btn','database'):'')+bookmark(q.id)+link('Thoát và lưu','quiz','btn'))+meter((s.n+1)*100/s.ids.length)+
 `<section class="box"><div class="between"><small>${E(q.source)}</small><small id="timer"></small></div><h2 class="question">${E(q.prompt)}</h2>
 ${(q.ntbb||q.tx)&&q.type==='sql'?details('Lược đồ và dữ liệu mẫu',block(data.schemas.find(s=>s.id===q.schema).sql,'Khởi tạo')+(q.setup?block(q.setup,'Chuẩn bị thêm'):'')):''}
 <div id="responses" class="stack tight">${revealed?q.ntbb&&q.type==='sql'?block(str(s.a),'Bài làm'):note('Câu trả lời của cậu: '+str(s.a)):inputFor(q,s.a,s.mix)}</div>
 ${revealed?`<div class="stack">${settled?note(result?'Chính xác.':'Cần xem lại.',result?'ok':'bad'):''}${(q.ntbb||q.tx)&&q.type==='sql'?block(q.answer,'Lời giải tham khảo'):note('Đáp án: '+str(q.answer),'highlight')}<p>${E(q.explanation)}</p><small>Mục tiêu · ${E(q.goal)}</small>${q.tx?link('Xem cả Trigger và Transaction','transactions/'+q.id.slice(-2),'text','book-open'):''}<div class="row">${settled?button(s.n===s.ids.length-1?'Xem kết quả':'Câu tiếp theo','nextquiz','play','primary'):button('Còn thiếu ý','judged:0','x')+button('Tự đối chiếu: đúng','judged:1','check','primary')}</div></div>`:`<div>${button(['essay','sql'].includes(q.type)?'Đối chiếu lời giải':'Kiểm tra','checkquiz','check','primary')}</div>`}</section>`
}
function gradeQuiz(score,assisted=false){
 const s=P.quiz,q=find(s.ids[s.n]);if(!q||s.results[s.n]!==undefined)return
 s.answers??=[]
 s.answers[s.n]=s.a
 s.results.push(+score);submit(q,+score,s.a,q.answer,q.explanation,'quiz',assisted)
 refresh();if(P.opt.auto&&score){clearTimeout(timer);timer=setTimeout(()=>{if(P.quiz===s&&q===find(s.ids[s.n]))nextQuiz()},2000)}
}
function nextQuiz(){
 const s=P.quiz;if(!s||s.results[s.n]===undefined)return
 s.n++;s.mix=mixed(find(s.ids[s.n])||{});s.a=null;s.reveal=false;save();refresh(false)
}
const trainer={
 trigger:['Từ chối số lượng âm khi thêm hoặc sửa chi tiết phiếu.',['TRIGGER','AFTER','INSERTED','THROW'],`CREATE OR ALTER TRIGGER dbo.trgSL
ON dbo.tblReceiptNoteDetail
AFTER INSERT, UPDATE AS
BEGIN
    SET NOCOUNT ON;
    IF EXISTS (SELECT 1 FROM inserted WHERE QtyReceipted < 0)
        THROW 51001, N'Số lượng âm', 1;
END;`],
 function:['Viết hàm tính thành tiền từ số lượng và giá.',['FUNCTION','RETURNS','RETURN'],`CREATE OR ALTER FUNCTION dbo.fnTien(@SL int, @Gia money)
RETURNS money
AS
BEGIN
    RETURN @SL * @Gia;
END;`],
 procedure:['Liệt kê sản phẩm còn ít nhất @N đơn vị, sau đó gọi thử.',['PROCEDURE','SELECT','EXEC'],`CREATE OR ALTER PROCEDURE dbo.uspTon @N int
AS
BEGIN
    SET NOCOUNT ON;
    SELECT ProductID FROM dbo.tblProduct WHERE QtyOnHand >= @N;
END;
GO
EXEC dbo.uspTon @N = 5;`],
 insert:['Thêm một nhà cung cấp với tên tiếng Việt.',['INSERT','INTO','VALUES'],`INSERT INTO dbo.tblSupplier
    (SuppID, SuppName, TelNo)
VALUES
    ('S00006', N'Sớm Mai', '0900000006');`],
 deleted:['Ghi nhận số dòng bị xóa bằng PRINT trong trigger.',['TRIGGER','DELETE','DELETED'],`CREATE OR ALTER TRIGGER dbo.trgXoa
ON dbo.tblReceiptNoteDetail
AFTER DELETE AS
BEGIN
    SET NOCOUNT ON;
    DECLARE @n int = (SELECT COUNT(*) FROM deleted);
    PRINT @n;
END;`]
}
export function mismatches(expected,actual){
 const norm=s=>String(s??'').trim().toLowerCase()
 return expected.flatMap((s,i)=>norm(s)===norm(actual?.[i])?[]:[i+1])
}
function feedback(store,n,expected,sample){
 if(!store.show)return ''
 if(n>3)return block(sample,'Tự đối chiếu · có thể có cách viết khác')
 const wrong=mismatches(expected,store.a)
 if(!wrong.length)return note('Khớp mẫu.','ok')
 return note((n===2?'Ô cần sửa':'Dòng chưa đúng vị trí')+' • '+wrong.join(', ')+'. Thử lại trước khi xem mẫu.','bad')+
   details('Xem đáp án từng vị trí sai',table([n===2?'Ô':'Dòng','Bạn nhập','Theo mẫu'],wrong.map(i=>[i,store.a?.[i-1],expected[i-1]])))
}
const stageNames=['Đọc mẫu','Điền từ','Xếp dòng','Viết có gợi ý','Tự viết','Bài nghiệp vụ','Bấm giờ']
function training(k='trigger',lv=1){
 if(!Object.hasOwn(trainer,k)||!Number.isInteger(+lv)||!(lv>=1&&lv<=7))return
 const [prompt,words,sample]=trainer[k],skill=k==='deleted'?'trigger':k,lines=sample.split('\n'),n=+lv
 const row=`<div class="row">${Object.keys(trainer).map(t=>link(t==='deleted'?'DELETED':skills[t],'syntax/'+t+'/1','btn '+(t===k?'active':''))).join('')}</div>`
 let masked=sample,store=P.syntax[k+'-'+n]||{}
 const answers=[]
 if(n===2)masked=sample.replace(/\b[A-Za-z_]+\b/g,s=>{if(words.includes(s.toUpperCase())){answers.push(s);return '['+answers.length+']'}return s})
 const q={id:'syntax-'+k+'-'+n,title:prompt,skill,type:n===3?'order':'fill',answer:n===2?answers:lines,options:lines}
 let work=''
 if(n===1)work=block(sample,'Mẫu bổ sung · Bán hàng')
 if(n===2)work=block(masked,'Điền theo thứ tự',false)+`<div class="grid">${answers.map((a,j)=>field('['+(j+1)+']',`<input autocomplete="off" name="slot" value="${E(store.a?.[j])}">`)).join('')}</div>`
 if(n===3){store.mix||=shuffled(lines);work=block(store.mix.join('\n'),'Các dòng đã trộn',false)+inputFor(q,store.a,store.mix)}
 if(n===4||n===5)work=(n===4?details('Xem từng bước gợi ý',words.map((w,i)=>details('Bước '+(i+1),note(w))).join('')):'')+`<textarea class="mono" name="answer" rows="9" aria-label="Viết SQL">${E(store.a)}</textarea>`
 if(n===6)work=link('Mở bài viết SQL','lab/'+exercises.find(i=>i.skill===skill).id,'btn primary')
 if(n===7)work=button('Làm bài 10 phút','sprint:'+skill,'timer','primary')
 if(n<=5){P.syntax[k+'-'+n]=store;save()}
 return page('Luyện cú pháp','Bảy mức tự luyện · Bài viết SQL chỉ được chấm tự động bằng SQL Server thật.')+row+'<div class="row">'+stageNames.map((x,j)=>link((j+1)+'. '+x,'syntax/'+k+'/'+(j+1),'btn '+(j+1===n?'active':''))).join('')+'</div>'+
 `<section class="box" id="trainer" data-k="${k}" data-n="${n}" data-expected="${E(JSON.stringify(q.answer))}"><h2>${n>=6?'Vận dụng · '+skills[skill]:prompt}</h2>${work}
 <div id="syntax-result" role="status">${feedback(store,n,q.answer,sample)}</div>
 <div class="row">${n>=2&&n<=5?button(n>=4?'Xem mẫu đối chiếu':'Kiểm tra mẫu','syntax-check','check','primary'):''}${n>=2&&n<=5?button('Làm lại','reset-syntax','rotate-ccw'):''}${n<7?link('Mức tiếp theo','syntax/'+k+'/'+(n+1),'btn'):''}</div></section>`
}
export function view(a,b,c){if(a==='cards')return cardsView(b,c);if(a==='quiz')return quizView(b,c);return training(b,c)}
export function tick(){const d=$('#timer');if(d&&P.quiz){const sec=Math.ceil((P.quiz.end-Date.now())/1000);d.textContent=sec>0?'Mục tiêu phiên · '+clock(sec):'Đã hết thời gian mục tiêu · có thể tiếp tục'}}
export function mount(){
 const resp=$('#responses'),s=P.quiz
 if($('#format')){
  const showCount=()=>{
   const count=filteredQuestions().length
   $('#available').textContent=count?'Có '+count+' câu phù hợp. Phiên này lấy tối đa '+Math.min(count,+$('#size').value||0)+' câu.':'Chưa có câu phù hợp. Hãy bỏ bớt bộ lọc.'
  }
  for(const el of $$('#skill,#chapter,#difficulty,#format,#size'))el.oninput=showCount
  showCount()
 }
 if(resp&&s){resp.oninput=()=>{s.a=readAnswer(find(s.ids[s.n]),resp);save()};tick()}
 const t=$('#trainer')
 if(t)t.oninput=()=>{const {k,n}=t.dataset,v=P.syntax[k+'-'+n];v.a=+n<=3?$$('select,input',t).map(e=>e.value):$('textarea',t).value;v.show=false;$('#syntax-result').replaceChildren();save()}
}
export function act(a,[x]){
 switch(a){
 case 'startquiz':{
 if(!$('#size').reportValidity())return
 return startQuiz(filteredQuestions(),$('#sort').value,+$('#size').value)}
 case 'checkquiz':{
 const s=P.quiz,q=find(s.ids[s.n]);s.a=readAnswer(q,$('#responses'));if(!valid(s.a))return toast('Hãy trả lời đầy đủ trước khi đối chiếu.')
 const ok=evaluate(q,s.a);if(ok===null){s.reveal=true;save();return refresh()}return gradeQuiz(ok)}
 case 'judged':return gradeQuiz(+x,true)
 case 'nextquiz':return nextQuiz()
 case 'deck':{
 const k=$('#skill').value,ch=+$('#chapter').value,scope=$('#scope').value
 const pool=dueCards(P,cards.filter(i=>(!k||i.skill===k)&&(!ch||i.chapter===ch)),scope)
 return startDeck(scope==='all'||scope==='wrong'?shuffled(pool):pool)}
 case 'flip':flip=true;return refresh()
 case 'rate':return rate(+x)
 case 'reset-syntax':{
 const {k,n}=$('#trainer').dataset
 delete P.syntax[k+'-'+n];save();return refresh()}
 case 'syntax-check':{
 const t=$('#trainer'),{k,n,expected}=t.dataset,v=P.syntax[k+'-'+n]
 if(v.show)return toast('Hãy sửa bài hoặc chọn Làm lại trước khi kiểm tra.')
 if(!valid(v.a))return toast('Nhập câu trả lời trước nhé.')
 v.show=true
 if(+n<=3){const exp=JSON.parse(expected);v.ok=mismatches(exp,v.a).length===0
 submit({id:'syntax-'+k+'-'+n,skill:k==='deleted'?'trigger':k,title:trainer[k][0]},+v.ok,v.a,exp,'Ôn đúng trật tự và từ khóa của mẫu.','syntax')}
 save();return refresh()}
 case 'sprint':return route('exams','sprint',x)
 }}
export function key(e){
 if(e.repeat)return
 if(/^[1-4]$/.test(e.key)&&$('.cardface')&&flip)return rate(+e.key)
 if(/^[1-9]$/.test(e.key)&&$('#responses'))return $$('#responses .choice input')[+e.key-1]?.click()
 if(e.key==='Enter'&&$('#responses')){
   e.preventDefault();return $('[data-a="checkquiz"],[data-a="nextquiz"]')?.click()
 }
 if(e.code==='Space'&&$('.cardface')&&!flip){e.preventDefault();act('flip',[])}}
export function unmount(){clearTimeout(timer);if(!location.hash.startsWith('#cards/resume'))flip=false}
