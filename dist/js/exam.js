import {P,E,$,$$,data,link,icon,topic,solo,page,button,badge,note,field,select,meter,block,details,table,Empty,find,url,skills,names,levels,rowLink,bookmark,save,submit,download,refresh,toast,route,normal} from './ui.js'
import {clock,date,fmt,evaluate,shuffled,str} from './progress.js'
import {inputFor,readAnswer,mixed} from './train.js'
import {schemaView,api,sqlStatus,localOnly,createEditor,resultBox} from './lab.js'
import {times} from './dashboard.js'
const exams=[...data.papers,...data.exams]
const {questions,exercises,schemas}=data
const labels={general:'Lý thuyết',insert:'INSERT INTO',function:'Function',procedure:'Procedure',trigger:'Trigger',transaction:'Transaction'}
const defaults={general:1,insert:1,function:1.5,procedure:1.5,trigger:3,transaction:2}
const written=q=>q.solution||q.tx||(q.ntbb&&q.type==='sql')
const subject=q=>q?.ntbb?q.topic:q?.tx?'Transaction':q?.solution?skills[q.skill]:'Lý thuyết'
function candidates(k){
 if(k==='transaction')return data.transactions.map(t=>t.write)
 if(k==='general')return questions.filter(q=>!q.ntbb&&!q.tx&&!['essay','sql','match','order'].includes(q.type))
 return exercises.filter(q=>q.skill===k)
}
const parts=['Cú pháp, loại đối tượng','Tham số, cấu trúc','Nghiệp vụ','Xử lý biên']
let editor,checking=false
function pool(){
 return Object.keys(labels).map(k=>({k,weight:+$('#w'+k).value})).filter(o=>o.weight>0)
}
export function assemble(options,weights,count){
 const groups=weights.map(({k,weight})=>({k,weight,n:0,items:shuffled(candidates(k).filter(q=>!options.level||q.level===options.level))}))
 // Prefer matching cases for custom tests. Introductory triggers are drawn from mocks 1–6.
 const trigger=groups.find(g=>g.k==='trigger'),tx=groups.find(g=>g.k==='transaction')
 if(trigger){
   if(options.level===1)trigger.items=data.transactions.filter(t=>t.level===1).map(t=>t.trigger)
   if(tx){
     const matching=tx.items.map(q=>find(q.trigger))
     const ids=new Set(matching.map(t=>t.id))
     trigger.items=[...trigger.items.filter(t=>!ids.has(t.id)),...matching]
   }
 }
 if(!Number.isInteger(count)||count>15||!groups.length||count<groups.length||groups.some(g=>!g.items.length)||groups.reduce((s,g)=>g.items.length+s,0)<count)return null
 const list=[]
 for(let i=0;i<count;i++){
   const g=i<groups.length?groups[i]:groups.filter(o=>o.items.length).sort((a,b)=>b.weight/(b.n+1)-a.weight/(a.n+1))[0]
   g.n++;list.push({g,id:g.items.pop().id})
 }
 const total=groups.reduce((s,g)=>s+g.weight,0)
 return list.map(({g,id})=>({id,points:10*g.weight/total/g.n}))
}
function pairedExam(num){
 const t=data.transactions.find(s=>s.num===num)
 return t&&{title:'Trigger và Transaction · '+t.title,level:t.level,items:[{id:t.trigger.id,points:5},{id:t.write.id,points:5}]}
}
function picker(id,skill){
 const pair=id==='pair'?pairedExam(skill):null
 const fixed=pair||exams.find(e=>e.id===id),sprint=id==='sprint'&&names.slice(0,4).includes(skill),title=sprint?'Nước rút · '+skills[skill]:fixed?fixed.title:'Luyện đề cuối kỳ'
 const preset=sprint?[[10,'10 phút']]:times
 if(P.exam)return page('Đề đang làm','Thời gian vẫn tiếp tục khi chuyển trang.')+Empty(P.exam.title,'Chỉ có một phiên thi tại một thời điểm.',link('Tiếp tục làm bài','take','btn primary'))
 const list=id==='hard'?exams.filter(x=>x.level===3):exams
 return page(title,'Đề tự luyện, không phải cấu trúc thi chính thức.',link('Kết quả đã nộp','stats','btn','history'))+
 (fixed||sprint?`<section class="box"><h2>${sprint?'Một bài SQL':levels[fixed.level]+' · '+fixed.items.length+' câu'}</h2>
 ${fixed?table(['Mục','Kiến thức','Điểm'],fixed.items.map((i,j)=>[j+1,subject(find(i.id)),i.points])):''}
 <div class="row">${field('Thời gian',select('examMinutes',preset,sprint?10:P.opt.exam))}${hintCheck()}</div>
 <div class="row">${button('Bắt đầu thi',sprint?'sprint:'+skill:pair?'pair:'+skill:'fixed:'+fixed.id,'play','primary')}${link('Quay lại','exams','btn')}</div></section>`:
 `<div class="row">${link('Trigger và Transaction','transactions','btn soft','refresh-cw')}${link('Tất cả đề','exams','btn '+(id!=='hard'?'active':''))}${link('Đề nâng cao','exams/hard','btn '+(id==='hard'?'active':''))}</div>
 ${details('Tự ghép đề · chủ đề, số câu và tỷ trọng',`<div class="trio">${field('Thời lượng',select('examMinutes',times,P.opt.exam))}${field('Số câu','<input type="number" required min="1" max="15" value="6" id="nq">')}${field('Độ khó',select('level',levels,P.opt.level))}</div>
 <div class="row">${hintCheck()}<label class="check"><input type="checkbox" id="theory" checked>Có lý thuyết</label></div>
 ${field('Luyện riêng',select('just',[['','Tổng hợp'],...Object.entries(labels)],''))}
 <p class="sub">Đặt trọng số bằng 0 để bỏ chủ đề. Điểm tự quy đổi về thang 10. Mỗi chủ đề được chọn có ít nhất một câu. Ở mức cơ bản, bài Trigger lấy từ 6 đề đầu.</p><div class="grid">${Object.entries(labels).map(([k,v],i)=>field(v,`<input min="0" max="100" type="number" id="w${k}" step="0.5" required value="${defaults[k]}">`)).join('')}</div>
 <div>${button('Bắt đầu đề tự chọn','custom','play','primary')}</div>`)}
 <div class="grid">${list.map(x=>`<a class="box linked" href="#exams/${E(x.id)}"><div class="between">${badge(levels[x.level])}${icon('clipboard-list')}</div><h3>${E(x.title)}</h3><p class="sub">Có Trigger và Transaction</p><p class="sub">${x.items.length} câu · ${x.minutes} phút gợi ý</p></a>`).join('')}</div>`)+
 note('Hết giờ, bài tự nộp theo đồng hồ kể cả khi tải lại. Đóng trình duyệt: hoàn tất ở lần mở kế tiếp. Câu khách quan được chấm theo đáp án. Bài viết SQL cần SQL Server trên máy hoặc tự chấm theo tiêu chí. Không suy diễn điểm của câu chưa chấm.')
}
const hintCheck=()=>'<label class="check"><input type="checkbox" id="hint">Cho xem gợi ý khi thi</label>'
function begin(title,items){
 if(P.exam||!items?.length||items.some(i=>!find(i.id)))return toast('Chưa thể tạo đề. Hãy tăng số câu hoặc đổi bộ lọc.')
 const start=Date.now(),minutes=Number($('#examMinutes')?.value)
 if(![10,30,45,60,90,120].includes(minutes))return toast('Hãy chọn thời gian thi hợp lệ.')
 P.exam={title,start,end:start+minutes*60000,minutes,n:0,hint:$('#hint').checked,items:items.map(i=>({...i,a:null,mix:mixed(find(i.id)),score:null}))}
 save();route('take')
}
const blank=a=>Array.isArray(a)?a.every(x=>!x):!String(a??'').trim()
function taking(){
 const s=P.exam
 if(!s)return Empty('Chưa có đề đang làm','Chọn một đề để bắt đầu.',link('Chọn đề','exams','btn'))
 const i=s.items[s.n],q=find(i.id),schema=schemas.find(v=>v.id===q.schema)
 return page(s.title,'Bài làm tự lưu · Câu '+(s.n+1)+' / '+s.items.length,button('Nộp bài','finish','send','primary'))+
 `<section class="box"><div class="between"><div class="row">${s.items.map((v,j)=>button(j+1,'jump:'+j,'',s.n===j?'primary':blank(v.a)?'':'ok')).join('')}</div>
 <strong id="countdown" class="mono big"></strong></div>${meter(100*s.items.filter(i=>!blank(i.a)).length/s.items.length)}</section>
 <section class="box"><div class="between"><strong>${E(subject(q))}</strong>${badge(fmt(i.points)+' điểm')}</div>
 <h2 class="question">${E(q.prompt)}</h2>${schema?details('Dữ liệu · '+schema.title,schemaView(schema)+(q.setup||q.tests?.[0]?.setup?block(q.setup||q.tests[0].setup,'Chuẩn bị trước bài'):'')):''}
 ${s.hint&&q.hint?details('Gợi ý',note(q.hint)):''}
 ${q.tx?'<small>Viết SQL và ghi cách xử lý bằng chú thích. Sau khi nộp, tự đối chiếu theo bốn tiêu chí.</small>':''}
 <div id="exam-input" class="stack tight">${written(q)?'<div class="editor"><textarea aria-label="Bài làm SQL"></textarea></div>':inputFor(q,i.a,i.mix)}</div>
 <div class="between">${button('Câu trước','jump:'+(s.n-1),'','',!s.n?'disabled':'')}${s.n<s.items.length-1?button('Câu kế tiếp','jump:'+(s.n+1),'','primary'):button('Nộp bài','finish','send','primary')}</div>
 </section>`
}
function summary(r){
 const marked=r.items.filter(i=>i.score!=null),closed=marked.length===r.items.length,total=marked.reduce((n,x)=>n+x.score*x.points,0),weight=marked.reduce((n,x)=>n+x.points,0)
 const n=r.items.filter(i=>i.method==='Tự chấm').length
 return `<div class="trio"><div class="box tight"><b class="big">${closed?fmt(total)+' / 10':marked.length+' / '+r.items.length}</b><small>${closed?'Tổng điểm'+(n?' · có tự chấm':''):'Số câu đã chấm'}</small></div><div class="box tight"><b class="big">${clock(Math.ceil((r.at-r.start)/1000))}</b><small>Thời gian làm bài</small></div><div class="box tight"><b class="big">${r.items.filter(x=>x.score===1).length} câu</b><small>Đạt trọn điểm</small></div></div>
 ${closed?note((total*10>=P.opt.pass?'Đạt':'Chưa đạt')+' ngưỡng luyện tập '+P.opt.pass+'%.'+(n?' '+n+' câu tự chấm, không phải điểm máy.':''),total*10>=P.opt.pass?'ok':'bad'):note('Đã xác định '+fmt(total)+' / '+fmt(weight)+' điểm của các câu đã chấm. Chưa đủ căn cứ để tính tổng.'+(P.opt.mode==='server'?' Muốn tự chấm, đổi chế độ trong Cài đặt.':''),'highlight')}`
}
function report(at){
 const r=P.reports.find(r=>r.at===+at)
 if(!r)return Empty('Không tìm thấy bài đã nộp','Chọn báo cáo trong Thống kê.',link('Thống kê','stats','btn'))
 const weak=r.items.find(i=>i.score!==1),weakQ=weak&&find(weak.id)
 return page(r.title,date(r.at)+(r.auto?' · Tự nộp khi hết giờ':' · Đã nộp'),link('Chọn đề mới','exams','btn'))+summary(r)+
 (weakQ?rowLink(weakQ.ntbb?'ntbb':weakQ.tx?'transactions/'+weakQ.id.slice(-2):weakQ.solution?'practice/'+weakQ.skill:'quiz/chapter/'+weakQ.chapter,'Nên luyện tiếp: '+(weakQ.solution?skills[weakQ.skill]:weakQ.goal),weakQ.source,'target'):'')+
 (r.items.some(i=>find(i.id)?.solution&&i.score==null)&&P.opt.mode!=='manual'&&localOnly()?`<div class="row">${button(checking?'Đang chấm…':'Chấm câu còn lại trên SQL Server','server:'+at,'database','primary',checking?'disabled':'')}</div>`:'')+
 r.items.map((i,j)=>{
 const q=find(i.id),earned=i.score==null?'Chưa chấm':fmt(i.score*i.points)+' / '+fmt(i.points)+' điểm'
 return `<section class="box" id="result-${j}"><div class="between"><h2>Câu ${j+1} · ${E(subject(q))}</h2>${badge(earned,i.score==null?'':i.score===1?'ok':'bad')}</div>
 <small>${E(i.method||'Chưa có kết quả máy')} · ${E(q.source)}</small><p class="pre">${E(q.prompt)}</p>
 ${written(q)?block(i.a||'(Để trống)','Bài làm')+block(q.solution||q.answer,'Lời giải tham khảo'):note('Bài làm: '+(str(i.a)||'(Để trống)'))+note('Đáp án: '+str(q.answer),'highlight')}
 ${note(q.explanation)}${i.feedback?note(i.feedback):''}${i.machine?resultBox(i.machine,q):''}
 ${i.score==null&&(!q.solution||P.opt.mode!=='server')?`<div class="stack tight"><h3>Đối chiếu thủ công</h3>${written(q)?(q.rubric||[25,25,25,25]).map((x,k)=>`<label class="check"><input type="checkbox" name="self" value="${x}">${E(q.criteria?.[k]||parts[k])} · ${x}%</label>`).join(''):'<label class="check"><input type="checkbox" name="self" value="100">Đã đủ ý</label>'}
 <div>${button('Ghi điểm tự chấm','self:'+at+':'+j,'check')}</div></div>`:''}
 <div>${link('Làm lại câu này',url(q),'btn','refresh-cw')}${q.tx?link('Xem bài ghép','transactions/'+q.id.slice(-2),'btn soft'):''}</div></section>`
 }).join('')
}
function done(i,score,method,reason,assisted){
 const q=find(i.id);i.score=score;i.method=method
 submit(q,score,i.a,q.solution||q.answer,reason||q.explanation,'exam',assisted)
}
async function markSQL(r){
 if(checking)return
 checking=true
 try{
 if(!await sqlStatus()){toast('Chưa kết nối được SQL Server. Bài đã lưu, chưa tính điểm SQL.');return}
 for(const i of r.items){
   const q=find(i.id)
   if(!q?.solution||i.score!=null)continue
   try{
    const result=await api('grade',{code:i.a,id:i.id,schema:q.schema})
    if(i.score==null){
      i.machine=result;done(i,result.passed?1:Math.min(.99,result.score/100),'SQL Server',result.tests.filter(x=>!x.pass).map(x=>x.message).join('\n'),r.hint)
    }
   }catch(e){i.feedback=e.message;save()}
   if(location.hash==='#report/'+r.at)refresh()
 }
 }finally{checking=false;if(location.hash==='#report/'+r.at)refresh()}
}
export async function finish(auto=false){
 const r=P.exam;if(!r)return
 if(!auto&&Date.now()<r.end&&!confirm('Nộp đề ngay? Sau khi nộp không thể sửa câu trả lời.'))return
 r.at=Math.min(Date.now(),r.end);r.auto=auto||r.at===r.end
 P.exam=null;P.reports.unshift(r);P.reports=P.reports.slice(0,20)
 for(const i of r.items){const q=find(i.id)
 if(blank(i.a))done(i,0,'Để trống',q.explanation,false)
 else if(!q.solution){const score=evaluate(q,i.a);if(score!==null)done(i,+score,'Theo đáp án',q.explanation,!!(r.hint&&q.hint))}
 }
 save();route('report',r.at)
 if(!r.imported&&localOnly()&&P.opt.mode!=='manual'&&r.items.some(i=>find(i.id).solution&&i.score==null))await markSQL(r)
}
export function view(a,b,c){return a==='exams'?picker(b,c):a==='take'?taking():report(b)}
export function tick(){const el=$('#countdown');if(el&&P.exam){const left=Math.max(0,Math.ceil((P.exam.end-Date.now())/1000));el.textContent=clock(left);el.classList.toggle('danger',left<120)}}
export function mount(a){
 if($('#just')){
   $('#just').onchange=e=>{const k=e.target.value;Object.keys(labels).forEach((v,j)=>$('#w'+v).value=k?+(v===k):defaults[v]);$('#theory').checked=!k||k==='general';$('#nq').value=k?1:6}
   $('#theory').onchange=e=>{$('#wgeneral').value=+e.target.checked}
 }
 if(a!=='take'||!P.exam)return
 const ex=P.exam,i=ex.items[ex.n],q=find(i.id),el=$('#exam-input')
 const commit=s=>{
  if(Date.now()>=ex.end||P.exam!==ex)return
  i.a=s;save()
  const meter=$('#main progress')
  if(meter)meter.value=100*ex.items.filter(item=>!blank(item.a)).length/ex.items.length
 }
 if(written(q))editor=createEditor($('textarea',el),schemas.find(m=>m.id===q.schema),i.a||'',s=>{if(s.length>16000)toast('Bài vượt 16.000 ký tự. Chỉ lưu 16.000 ký tự đầu tiên.');commit(s.slice(0,16000))})
 else el.oninput=()=>commit(readAnswer(q,el))
 tick()
}
export function unmount(){if(editor){editor.toTextArea();editor=null}}
export function act(a,[x,y]){
 if(a==='pair'){
  const pair=pairedExam(x)
  if(pair)return begin(pair.title,pair.items)
 }
 if(a==='fixed'){const e=exams.find(q=>q.id===x);return begin(e.title,e.items)}
 if(a==='sprint')return begin('Nước rút '+skills[x],[{id:shuffled(exercises.filter(e=>e.skill===x))[0].id,points:10}])
 if(a==='custom'){
   if($$('#main input').some(el=>!el.reportValidity()))return
   return begin('Đề tự chọn',assemble({level:+$('#level').value},pool().filter(o=>o.k!=='general'||$('#theory').checked),+$('#nq').value))
 }
 if(a==='jump'&&P.exam){if(Date.now()>=P.exam.end)return finish(true);P.exam.n=+x;save();refresh(false)}
 if(a==='finish')return finish()
 if(a==='server')return markSQL(P.reports.find(v=>v.at===+x))
 if(a==='self'){
  const r=P.reports.find(v=>v.at===+x),i=r.items[+y];if(i.score!=null)return
  const pts=$$('#result-'+y+' [name=self]:checked').reduce((s,x)=>s+(+x.value),0)
  done(i,pts/100,'Tự chấm',find(i.id).explanation,true);refresh()
 }
}
