import {P,E,$,$$,data,link,icon,topic,solo,page,button,badge,note,field,select,meter,block,details,table,Empty,find,url,skills,names,levels,rowLink,bookmark,save,submit,download,refresh,toast,route,normal} from './ui.js'
import {schedule,clock,adaptive,shuffled,evaluate,dueCards,str,fmt} from './progress.js'
const {cards,questions,exercises}=data
const types={single:'Chọn một đáp án',multi:'Chọn nhiều đáp án',bool:'Đúng hoặc sai',fill:'Điền khuyết',match:'Nối khái niệm',order:'Sắp xếp thứ tự',error:'Nhận diện lỗi',predict:'Dự đoán kết quả',essay:'Tự luận',sql:'Viết SQL'}
const decks={due:'Đến hạn và mới',weak:'Chưa thuộc',wrong:'Từng quên',new:'Chưa ôn',all:'Tất cả'}
const chapterOpt=[['','Mọi chương'],...data.chapters.map(c=>[c.id,'Chương '+c.id])]
const skillOpt=[['','Mọi chủ đề'],...Object.entries(skills)]
let timer,flip=false
function cardsView(b,c){
 if(!b||b==='weak'&&!P.study)return page('Flashcard','Nhớ lại trước khi lật thẻ. Những thẻ khó sẽ xuất hiện sớm hơn.')+
 `<section class="box"><div class="between"><h2>${cards.length} thẻ ghi nhớ</h2>${badge(dueCards(P,cards).length+' thẻ đến hạn hoặc mới')}</div>
 <div class="trio">${field('Bộ thẻ',select('scope',decks,b||'due'))}${field('Chủ đề',select('skill',skillOpt,P.opt.priority))}${field('Chương',select('chapter',chapterOpt,''))}</div>
 <div class="row">${button('Bắt đầu ôn','deck','play','primary')}${P.study&&P.study.n<P.study.ids.length?link('Tiếp tục phiên trước','cards/resume','btn'):''}</div></section>
 <section class="box"><h2>Thẻ theo chủ đề</h2><div>${names.map(k=>rowLink('cards/skill/'+k,skills[k],cards.filter(i=>i.skill===k).length+' thẻ','layers')).join('')}</div></section>`
 if(b==='one'||b==='skill'||b==='weak'){startDeck(b==='weak'?dueCards(P,cards,'weak'):cards.filter(i=>b==='one'?i.id===c:i.skill===c));return ''}
 const s=P.study
 if(!s||!s.ids.length)return Empty('Chưa có thẻ phù hợp','Thử một bộ thẻ khác.',link('Chọn bộ thẻ','cards','btn'))
 const f=find(s.ids[s.n])
 if(!f)return Empty('Đã ôn hết phiên',s.ids.length+' thẻ · '+s.good+' lượt nhớ hoặc rất dễ. Hẹn gặp lại ở lần ôn tới.',link('Chọn bộ thẻ','cards','btn primary'))
 return page('Flashcard','Thẻ '+(s.n+1)+' / '+s.ids.length+' · '+skills[f.skill],bookmark(f.id)+link('Đổi bộ thẻ','cards','btn'))+meter((s.n+1)*100/s.ids.length)+
 `<section class="box cardface"><small>${E(f.source)}</small><h2>${E(f.front)}</h2>${flip?note(f.back,'highlight'):button('Lật thẻ','flip','eye','primary')}
 ${flip?`<div class="row">${['Quên','Khó','Nhớ','Rất dễ'].map((x,i)=>{const gap=schedule(P.cards[f.id],i+1).gap;return button(x+' · '+(i===0?'10 phút':gap<1?'12 giờ':fmt(gap)+' ngày'),'rate:'+(i+1),'',i===0?'bad':i===2?'primary':'')}).join('')}</div>`:'<small>Nhấn phím cách để xem câu trả lời.</small>'}</section>`
}
function enterSession(kind){
 const h=location.hash.slice(1).split('/')
 if(h[0]===kind&&h[1]&&h[1]!=='resume')location.replace('#'+kind+'/resume')
 else route(kind,'resume')
}
function startDeck(pool){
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
const valid=a=>Array.isArray(a)?a.length>0&&a.every(Boolean):String(a??'').trim()!==''
function startQuiz(items,order=P.opt.order,count=P.opt.count){
 const arr=order==='mix'?adaptive(P,items,count):(order==='linear'?items:shuffled(items)).slice(0,count)
 P.quiz={ids:arr.map(q=>q.id),n:0,results:[],a:null,mix:mixed(arr[0]||{}),start:Date.now(),end:Date.now()+P.opt.min*60000}
 save();enterSession('quiz')
}
function quizView(b,c){
 if(!b)return page('Ngân hàng câu hỏi',questions.length+' câu · Chọn một phiên ngắn hoặc ôn nguyên nhóm cuối chương.')+
 `<section class="box"><h2>Tạo phiên ôn tập</h2><div class="trio">${field('Chủ đề',select('skill',skillOpt,P.opt.priority))}${field('Chương',select('chapter',chapterOpt,''))}${field('Mức độ',select('difficulty',levels,P.opt.level))}${field('Dạng câu',select('format',[['','Mọi dạng'],...Object.entries(types)],''))}${field('Số câu',`<input id="size" required type="number" min="1" max="100" value="${P.opt.count}">`)}${field('Thứ tự',select('sort',{mix:'Xen kẽ thích ứng',linear:'Theo giáo trình',random:'Ngẫu nhiên'},P.opt.order))}</div>
 <div class="row">${button('Bắt đầu','startquiz','play','primary')}${P.quiz&&P.quiz.n<P.quiz.ids.length?link('Tiếp tục phiên trước','quiz/resume','btn'):''}</div></section>
 <section class="box"><h2>Câu hỏi cuối chương</h2><div>${data.chapters.map(i=>rowLink('quiz/book/'+i.id,'Chương '+i.id+' · '+i.title,questions.filter(q=>q.chapter===i.id&&q.id.startsWith('book-')).length+' câu','book-open')).join('')}</div></section>`
 if(b!=='resume'){
   const f={book:q=>q.id.startsWith('book-')&&q.chapter===+c,one:q=>q.id===c,chapter:q=>q.chapter===+c,level:q=>q.level===+c,skill:q=>q.skill===c,mix:()=>true}[b]
   if(!f)return
   startQuiz(questions.filter(f),b==='book'?'linear':P.opt.order,b==='book'?questions.length:P.opt.count);return ''
 }
 const s=P.quiz
 if(!s?.ids.length)return Empty('Không có câu hỏi phù hợp','Hãy bỏ bớt bộ lọc.',link('Chọn lại','quiz','btn'))
 const q=find(s.ids[s.n])
 if(!q){
 const n=s.results.filter(x=>x===1).length,pct=Math.round(n/s.ids.length*100)
 return page('Kết quả phiên học','Gồm cả những câu tự đối chiếu.')+
 `<section class="box"><h2>${n} / ${s.ids.length} câu đúng · ${pct}%</h2>${meter(pct)}${note(pct>=P.opt.pass?'Đạt ngưỡng đã đặt.':'Chưa đạt ngưỡng '+P.opt.pass+'%. Xem lại những câu bên dưới.',pct>=P.opt.pass?'ok':'bad')}<div>${s.ids.map((id,i)=>s.results[i]===1?'':rowLink('quiz/one/'+id,find(id).prompt,'Làm lại','rotate-ccw')).join('')}</div><div class="row">${link('Phiên mới','quiz','btn primary')}${link('Sổ lỗi sai','errors','btn')}</div></section>`
 }
 const result=s.results[s.n],settled=result!==undefined,revealed=settled||s.reveal
 return page('Câu '+(s.n+1)+' / '+s.ids.length,types[q.type]+' · '+levels[q.level]+' · '+skills[q.skill],bookmark(q.id)+link('Thoát và lưu','quiz','btn'))+meter((s.n+1)*100/s.ids.length)+
 `<section class="box"><div class="between"><small>${E(q.source)}</small><small id="timer"></small></div><h2 class="question">${E(q.prompt)}</h2>
 <div id="responses" class="stack tight">${revealed?note('Câu trả lời của cậu: '+str(s.a)):inputFor(q,s.a,s.mix)}</div>
 ${revealed?`<div class="stack">${settled?note(result?'Chính xác.':'Cần xem lại.',result?'ok':'bad'):''}${note('Đáp án: '+str(q.answer),'highlight')}<p>${E(q.explanation)}</p><small>Mục tiêu · ${E(q.goal)}</small><div class="row">${settled?button(s.n===s.ids.length-1?'Xem kết quả':'Câu tiếp theo','nextquiz','play','primary'):button('Còn thiếu ý','judged:0','x')+button('Tự đối chiếu: đúng','judged:1','check','primary')}</div></div>`:`<div>${button(['essay','sql'].includes(q.type)?'Đối chiếu lời giải':'Kiểm tra','checkquiz','check','primary')}</div>`}</section>`
}
function gradeQuiz(score,assisted=false){
 const s=P.quiz,q=find(s.ids[s.n]);if(!q||s.results[s.n]!==undefined)return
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
const stageNames=['Đọc mẫu','Điền từ','Xếp dòng','Viết có gợi ý','Tự viết','Bài nghiệp vụ','Bấm giờ']
function training(k='trigger',lv=1){
 if(!Object.hasOwn(trainer,k)||!(lv>=1&&lv<=7))return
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
 ${store.show?(n<=3?note(store.ok?'Khớp mẫu.':'Chưa khớp mẫu. Thử viết lại sau khi xem. › '+q.answer.join(' • '),store.ok?'ok':'bad'):block(sample,'Tự đối chiếu · có thể có cách viết khác')):''}
 <div class="row">${n>=2&&n<=5?button(n>=4?'Xem mẫu đối chiếu':'Kiểm tra mẫu','syntax-check','check','primary'):''}${n<7?link('Mức tiếp theo','syntax/'+k+'/'+(n+1),'btn'):''}</div></section>`
}
export function view(a,b,c){if(a==='cards')return cardsView(b,c);if(a==='quiz')return quizView(b,c);return training(b,c)}
export function tick(){const d=$('#timer');if(d&&P.quiz){const sec=Math.ceil((P.quiz.end-Date.now())/1000);d.textContent=sec>0?'Mục tiêu phiên · '+clock(sec):'Đã hết thời gian mục tiêu · có thể tiếp tục'}}
export function mount(){
 const resp=$('#responses'),s=P.quiz
 if(resp&&s){resp.oninput=()=>{s.a=readAnswer(find(s.ids[s.n]),resp);save()};tick()}
 const t=$('#trainer')
 if(t)t.oninput=()=>{const {k,n}=t.dataset,v=P.syntax[k+'-'+n];v.a=+n<=3?$$('select,input',t).map(e=>e.value):$('textarea',t).value;v.show=false;save()}
}
export function act(a,[x]){
 switch(a){
 case 'startquiz':{
 const f=$('#format').value,skill=$('#skill').value,ch=+$('#chapter').value,level=+$('#difficulty').value
 if(!$('#size').reportValidity())return
 return startQuiz(questions.filter(i=>(!skill||i.skill===skill)&&(!ch||i.chapter===ch)&&(!level||i.level===level)&&(!f||f===i.type)),$('#sort').value,+$('#size').value)}
 case 'checkquiz':{
 const s=P.quiz,q=find(s.ids[s.n]);s.a=readAnswer(q,$('#responses'));if(!valid(s.a))return toast('Hãy trả lời đầy đủ trước khi đối chiếu.')
 const ok=evaluate(q,s.a);if(ok===null){s.reveal=true;save();return refresh()}return gradeQuiz(ok)}
 case 'judged':return gradeQuiz(+x,true)
 case 'nextquiz':return nextQuiz()
 case 'deck':{const k=$('#skill').value,ch=+$('#chapter').value;return startDeck(dueCards(P,cards.filter(i=>(!k||i.skill===k)&&(!ch||i.chapter===ch)),$('#scope').value))}
 case 'flip':flip=true;return refresh()
 case 'rate':return rate(+x)
 case 'syntax-check':{
 const t=$('#trainer'),{k,n,expected}=t.dataset,v=P.syntax[k+'-'+n]
 if(!valid(v.a))return toast('Nhập câu trả lời trước nhé.')
 v.show=true
 if(+n<=3){const exp=JSON.parse(expected);v.ok=exp.every((s,i)=>s.toLowerCase()===v.a[i]?.trim().toLowerCase()||s.trim().toLowerCase()===v.a[i]?.trim().toLowerCase())
 submit({id:'syntax-'+k+'-'+n,skill:k==='deleted'?'trigger':k,title:trainer[k][0]},+v.ok,v.a,exp,'Ôn đúng trật tự và từ khóa của mẫu.','syntax')}
 save();return refresh()}
 case 'sprint':return route('exams','sprint',x)
 }}
export function key(e){if(e.code==='Space'&&$('.cardface')&&!flip){e.preventDefault();act('flip',[])}}
export function unmount(){clearTimeout(timer)}

