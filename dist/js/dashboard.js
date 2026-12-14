import {P,E,$,$$,data,link,icon,topic,solo,page,button,badge,note,field,select,meter,details,table,Empty,find,url,skills,names,levels,rowLink,bars,save,submit,download,refresh,toast,route,replace} from './ui.js'
import {fresh,restore,today,masteries,masteryText,normal,date,fmt,dueCards,plans} from './progress.js'
const minutes=()=>Math.floor((P.time[today()]||0)/60)
const solved=id=>P.events.some(e=>e.id===id&&e.score===1&&!e.assisted)
const reviewed=id=>!!P.recall[id]?.marked
const retryCount=()=>new Set(openErrors().filter(e=>find(e.id)?.type).map(e=>e.id)).size
const openErrors=()=>P.errors.filter(e=>e.left>0)
const due=()=>dueCards(P,data.cards)
const totalScore=a=>Math.round(a.reduce((n,x,i)=>n+x*P.opt.weights[i]/100,0))
function weak(a){return a.map((v,i)=>({k:names[i],w:P.opt.weights[i]*(1-v/100)})).sort((a,b)=>b.w-a.w)[0].k}
function lessonTarget(k){const pool=data.lessons.filter(l=>l.skill===k);return pool.find(l=>!reviewed(l.id))||pool[0]||data.lessons[0]}
export function dashboard(){
 const a=masteries(P),w=weak(a),done=data.lessons.filter(l=>reviewed(l.id)).length,todayMin=minutes(),last=P.reports[0],errors=openErrors()
 const chosen=find(P.last),focus=P.opt.priority||w,start=chosen||lessonTarget(focus)
 const scheduled=due().filter(c=>P.cards[c.id]).length,retries=retryCount()
 const quiz=P.quiz&&P.quiz.n<P.quiz.ids.length,study=P.study&&P.study.n<P.study.ids.length
 const quick=focus!=='general'&&!chosen
 const title=quiz?'Tiếp tục câu '+(P.quiz.n+1)+' / '+P.quiz.ids.length:quick?'Ôn nhanh '+skills[focus]:start.title
 const description=quiz?'Câu trả lời đang làm đã được lưu. Bạn có thể tiếp tục ngay.':quick?'Thử thay dữ liệu, đoán kết quả rồi luyện 5 câu trọng tâm.':start.solution?'Viết T-SQL trên bộ dữ liệu mẫu.':start.tip
 const daily=totalScore(a)
 return page('Tổng quan học tập','Cơ sở dữ liệu II · 5505128',link('Luyện NTBB_5106','ntbb','btn primary','database')+link(plans[P.opt.plan],'plan','btn','calendar-days'))+
 (P.exam?`<div class="box between"><strong>Đề đang làm · đồng hồ vẫn chạy</strong>${link('Quay lại đề','take','btn primary')}</div>`:'')+
 `<div class="home">
 <section class="hero"><div><small>${icon('book-open',17)} ${quiz?'Phiên đang làm':chosen?'Bài gần nhất':'Gợi ý hôm nay'}</small>
 <h2>${E(title)}</h2><p>${E(description)}</p>
 ${link(quiz?'Tiếp tục làm bài':chosen?'Tiếp tục học':'Bắt đầu học',quiz?'quiz/resume':quick?'quick/'+focus:url(start),'btn','play')}</div></section>
 <section class="box dash"><div class="between"><h2>Tiến độ học</h2>${link('Chi tiết','stats','text')}</div>
 <div class="row"><div class="ring" style="--angle:${daily*3.6}deg"><b>${daily}%</b></div>
 <div class="stack tight"><strong>Mức thành thạo</strong><small>${P.events.length?masteryText(daily):'Chưa có lượt tự kiểm tra'}</small></div></div>
 <div class="numbers"><div><b>${done}/${data.lessons.length}</b><small>Bài đã ôn</small></div><div><b>${P.events.length}</b><small>Lượt luyện</small></div><div><b>${todayMin} phút</b><small>Hôm nay</small></div></div>
 </section></div>
 <nav class="shortcuts" aria-label="Luyện tập nhanh">
 ${rowLink('quiz/short','Luyện 5 câu','Chấm ngay từng câu','list-checks')}
 ${rowLink(study?'cards/resume':due().length?'cards/due':'cards',study?'Tiếp tục lật thẻ':'Ôn thẻ',study?'Đang ở thẻ '+(P.study.n+1)+' / '+P.study.ids.length:scheduled?scheduled+' thẻ đến hạn':due().length?'Học thẻ mới':'Chọn bộ thẻ','gallery-vertical-end')}
 ${rowLink(retries?'quiz/errors':'errors',retries?'Làm lại câu sai':'Sổ lỗi sai',retries?retries+' câu cần ôn':errors.length?errors.length+' lượt cần ôn':'Chưa có lỗi cần ôn','rotate-ccw')}
 </nav>
 <div class="between"><h2>Chuyên đề trọng tâm</h2>${link('So sánh nhanh','compare','text','columns-2')}</div>
 <div class="quart">${names.slice(0,4).map((k,i)=>`<a class="box academy t${i}" href="#academy/${k}"><div class="between">${topic(k)}<span>${a[i]}%</span></div><div><h3>${skills[k]}</h3><p class="sub">${data.exercises.filter(e=>e.skill===k).length} bài thực hành</p></div>${meter(a[i])}</a>`).join('')}</div>
 <div class="home"><section class="box"><div class="between"><h2>Ôn tập hôm nay</h2>${link('Lộ trình','plan','text')}</div><div>
 ${rowLink('transactions','Trigger và Transaction','20 tình huống · Chọn cách mở và viết giao dịch','refresh-cw')}
 ${rowLink('quick','Ôn nhanh 4 chuyên đề','Thử 12 tình huống có giải thích','timer')}
 ${rowLink('syntax','Tập viết T-SQL','Từ điền từ khóa đến tự viết và bấm giờ','braces')}
 ${rowLink(last?'report/'+last.at:'exams',last?'Đề gần nhất: '+last.title:'Thử sức với đề mẫu',last?date(last.at)+' · '+scoreText(last):data.exams.length+' đề tự luyện có bấm giờ','clipboard-list',badge('Đề thi'))}
 </div></section>
 <section class="box"><div class="between"><h2>${P.events.length?'Cần củng cố':'Ưu tiên luyện'}</h2>${icon('target')}</div>
 <div class="row">${topic(w)}<strong>${skills[w]}</strong></div>
 <p class="sub">${E(lessonTarget(w).tip)}</p>${link('Luyện ngay',w==='general'?'quiz/skill/general':'academy/'+w,'btn soft')}</section></div>`
}
function scoreText(r){return r.items.every(i=>i.score!=null)?fmt(r.items.reduce((s,i)=>s+i.points*i.score,0))+'/10':'Còn câu cần chấm'}
const road=[
 ['SQL Server và dữ liệu','book/1'],['Khóa, bảng và ràng buộc','book/2'],['INSERT và kiểm tra dữ liệu','academy/insert'],['Hàm và kiểu trả về','academy/function'],['Thủ tục và tham số','academy/procedure'],['Trigger nhiều dòng','sim/trigger'],['Đề tổng hợp','exams']
]
export function plan(){
 const k=P.opt.plan,w=weak(masteries(P))
 const sessions=[
   road.slice(0,3).concat([['Trắc nghiệm mức cơ bản','quiz/level/1']]),
   data.chapters.map(c=>[c.title,'book/'+c.id]).concat([['Phụ lục hàm','fn']]),
   [['Xem mẫu lệnh','sheet'],['Mô phỏng INSERTED, DELETED','sim/trigger'],['Luyện cú pháp','syntax/trigger'],['Phân biệt đối tượng','compare'],road.at(-1)],
   [['Ngày 1 · Ràng buộc và INSERT','academy/insert'],['Ngày 2 · Function và Procedure','compare'],['Ngày 3 · Trigger, đề mẫu','academy/trigger'],road.at(-1)],
   road.map(([s,u],i)=>['Ngày '+(i+1)+' · '+s,u]),
   names.slice(0,4).map(s=>[skills[s]+' Academy','academy/'+s]),
   [['Chuyên đề ưu tiên: '+skills[w],'quiz/skill/'+w],['Ôn lỗi sai','errors'],['Thẻ chưa thuộc','cards/weak']],
   [['Bài viết SQL mức khó','practice/all/3'],['Luyện đề khó','exams/hard'],['Xem lại lỗi','errors']]
 ][k]
 return page('Lộ trình ôn thi','Chọn nhịp học. Không có bài nào bị khóa.')+`<div class="side"><div class="box">${field('Chế độ',select('road',plans,k))}<div>${sessions.map(([title,u])=>rowLink(u,title,'','calendar-days')).join('')}</div>
 <div class="row">${link('Luyện xen kẽ','quiz/mix','btn primary','shuffle')}${link('Mở đề thi','exams','btn')}</div></div>
 <section class="box"><h2>Phiên học ${P.opt.min} phút</h2>${meter(Math.min(100,100*minutes()/P.opt.min))}<p class="sub">Đã học ${minutes()} phút hôm nay. Nếu gặp câu sai, hãy tự viết lại trước khi xem lời giải.</p>${names.map((s,i)=>bars(P.opt.weights[i],s)).join('')}${link('Chỉnh tỷ trọng','settings','btn')}</section></div>`
}
export function stats(){
 const a=masteries(P),events=P.events,done=events.filter(e=>e.score===1&&!e.assisted)
 const days=Array.from({length:7},(_,i)=>{const d=new Date();d.setDate(d.getDate()-i);return [d.toLocaleDateString('vi-VN',{weekday:'short',day:'2-digit',month:'2-digit'}),fmt((P.time[today(d)]||0)/60),events.filter(e=>today(new Date(e.at))===today(d)).length]})
 return page('Thống kê học tập','Dựa trên dữ liệu lưu ở trình duyệt này.',link('Sao lưu','settings','btn','save'))+`<div class="trio">${[[totalScore(a)+'%','Thành thạo có trọng số'],[done.length+' / '+events.length,'Lượt đúng độc lập'],[Math.floor(Object.values(P.time).reduce((s,n)=>s+n,0)/60)+' phút','Tổng thời gian học']].map(([x,y])=>`<div class="box tight"><b class="big">${x}</b><small>${y}</small></div>`).join('')}</div><div class="duo"><div class="box"><h2>Theo kỹ năng</h2>${a.map((v,i)=>bars(v,names[i])+'<small>'+masteryText(v)+'</small>').join('')}</div><div class="box"><h2>Bảy ngày qua</h2>${table(['Ngày','Phút học','Lượt luyện'],days)}</div></div>
 ${details('Cách tính mức thành thạo','<p>Điểm dựa trên tối đa 100 lượt gần nhất mỗi kỹ năng. Lượt có gợi ý hay tự đánh giá chỉ nhận 65% trọng số. Câu khó có trọng số cao hơn, mỗi 21 ngày trọng số cũ giảm một nửa. Độ phủ tăng theo số bài đạt, tối đa 1,5 đơn vị mỗi bài và bão hòa ở 8 đơn vị. Đây là chỉ báo trong bộ luyện tập, không dự báo điểm thi thật.</p>')}
 <section class="box"><h2>Đề đã nộp</h2>${P.reports.map(r=>rowLink('report/'+r.at,r.title,date(r.at)+' · '+scoreText(r),'clipboard-check')).join('')||'<p class="sub">Chưa có bài thi đã nộp.</p>'}</section>
 <section class="box"><h2>Đã đánh dấu</h2>${P.bookmarks.map(find).filter(Boolean).map(i=>rowLink(url(i),i.title||i.prompt||i.front||i.name,i.source,'bookmark')).join('')||'<p class="sub">Bấm biểu tượng dấu trang trong bài để lưu lại.</p>'}</section>`
}
export function errors(){
 const items=[...P.errors].sort((a,b)=>Number(!a.left)-Number(!b.left))
 return page('Sổ lỗi sai',openErrors().length+' lượt cần ôn · làm đúng độc lập để giảm số lượt. Với bài tự chấm, bạn có thể tự xác nhận sau khi ôn.',retryCount()?link('Làm lại câu sai ('+retryCount()+')','quiz/errors','btn primary','rotate-ccw'):link('Luyện 5 câu','quiz/short','btn primary','target'))+
 (!items.length?Empty('Chưa có lỗi được ghi','Làm một phiên luyện để tìm phần còn yếu.',link('Bắt đầu','quiz','btn')):`<div class="row">${field('Nhóm lỗi',select('errorcat',[['','Tất cả'],...[...new Set(items.map(x=>x.category))].map(x=>[x,x])],''))}${field('Trạng thái',select('errstate',['Tất cả','Cần ôn','Đã ôn'],0))}</div>
 <div class="stack">${items.map(e=>{const obj=find(e.id),next=(obj?.solution?data.exercises:data.questions).find(i=>i.skill===e.skill&&i.id!==e.id&&!solved(i.id))
 return `<section class="box err" data-cat="${E(e.category)}" data-left="${+e.left}"><div class="between">${badge(e.category,e.left?'bad':'ok')}<small>${date(e.at)} · ${e.left?'Còn '+e.left+' lượt':e.manual?'Đã tự ôn':'Đã ôn'}</small></div><h3 class="pre">${E(e.name)}</h3>${note(e.answer||'(Để trống)','bad')}<p class="pre">${E(e.why)}</p>${details('Đáp án tham khảo',note(e.expected))}<div class="row">${link('Làm lại',e.id.startsWith('case-')?'compare':e.id.startsWith('syntax-')?e.id.replaceAll('-','/'):url(obj),'btn primary')}${next?link('Bài tương tự',url(next),'btn'):''}${e.left?button('Đã tự ôn','reviewed:'+P.errors.indexOf(e),'check'):''}</div></section>`}).join('')}</div>`)
}
const option=(k,label,options)=>field(label,select(k,options,P.opt[k]))
const check=(k,label)=>`<label class="check"><input type="checkbox" name="${k}" ${P.opt[k]?'checked':''}>${E(label)}</label>`
const num=(k,label,min,max,val=P.opt[k])=>field(label,`<input type="number" min="${min}" max="${max}" required name="${k}" value="${Number(val)}">`)
export const times=[30,45,60,90,120].map(t=>[t,t+' phút'])
export function settings(){
 return page('Cài đặt','Không cần tài khoản. Tiến độ chỉ lưu trong trình duyệt này.')+`<form id="prefs" class="stack">
 <section class="box"><h2>Học và luyện tập</h2><div class="trio">
 ${option('priority','Ưu tiên',[['','Tự điều chỉnh'],...Object.entries(skills)])}${option('plan','Lộ trình',plans)}${option('level','Độ khó',levels)}${num('count','Số câu mỗi phiên',1,100)}
 ${num('min','Thời gian phiên (phút)',1,180)}${num('pass','Ngưỡng đạt (%)',1,100)}${option('exam','Thời gian thi',times)}
 ${num('repeats','Số lượt ôn lại lỗi',1,9)}${option('order','Thứ tự câu',{mix:'Xen kẽ thích ứng',linear:'Theo giáo trình',random:'Ngẫu nhiên'})}${option('mode','Chấm bài SQL',{both:'Máy chủ hoặc tự đối chiếu',manual:'Chỉ tự đối chiếu',server:'Chỉ chấm bằng SQL Server'})}</div>
 <div class="row">${check('hint','Hiện tùy chọn gợi ý')}${check('auto','Tự chuyển khi đúng')}${check('sound','Âm báo')}</div></section>
 <section class="box"><div class="between"><h2>Tỷ trọng học tập</h2><strong id="weightTotal">100%</strong></div><div class="grid">${names.map((k,i)=>num('weight'+i,skills[k]+' (%)',0,100,P.opt.weights[i])).join('')}</div></section>
 <section class="box"><h2>Giao diện</h2><div class="trio">${option('theme','Giao diện',{light:'Sáng',dark:'Tối'})}${option('font','Phông chữ',{Inter:'Inter',Arial:'Arial','system-ui':'Hệ thống'})}${num('scale','Cỡ chữ (px)',14,24)}</div>${check('focus','Tập trung · ẩn điều hướng bên')}</section>
 <div><button type="submit" class="btn primary">Lưu cài đặt</button></div></form>
 <section class="box"><h2>Sao lưu và chuyển thiết bị</h2><p>Tệp JSON gồm bản nháp SQL, lịch ôn, lịch sử, bài thi và tùy chọn. Chỉ nhập tệp của chính cậu. Khi chuyển từ web sang bản máy tính, xuất ở đây rồi nhập ở bản mới.</p><div class="row">${button('Xuất JSON','backup','download')}${button('Nhập JSON','load','upload')}<input id="incoming" hidden type="file" accept=".json,application/json"></div></section>
 ${details('Tài liệu và quyền sử dụng','<p>ThS. Nguyễn Thị Hà Quyên, <i>Cơ sở dữ liệu II</i>, Trường Đại học Sư phạm Kỹ thuật, Đại học Đà Nẵng, 06/2026. Bài học diễn giải phục vụ ôn tập cá nhân. Không phát hành giáo trình nội bộ.</p><a href="lib/LICENSES.txt">Giấy phép CodeMirror, Lucide và phông chữ</a>')}`
}
export function mountDash(){
 if($('#road'))$('#road').onchange=e=>{P.opt.plan=Number(e.target.value);save();refresh()}
 for(const c of $$('#errorcat,#errstate'))c.onchange=()=>$$('.err').forEach(e=>e.hidden=!!($('#errorcat').value&&e.dataset.cat!==$('#errorcat').value||+$('#errstate').value===1&&!+e.dataset.left||+$('#errstate').value===2&&+e.dataset.left))
 const form=$('#prefs');if(!form)return
 const sum=()=>names.reduce((s,n,i)=>s+Number(form['weight'+i].value),0)
 form.oninput=()=>$('#weightTotal').textContent=sum()+'%'
 form.onsubmit=e=>{e.preventDefault();if(sum()!==100)return toast('Tổng tỷ trọng cần bằng 100%.')
  const o=P.opt
  for(const k of Object.keys(fresh().opt))if(k!=='weights'){const field=form.elements.namedItem(k);o[k]=typeof o[k]==='boolean'?field.checked:typeof o[k]==='number'?Number(field.value):field.value}
  o.weights=names.map((s,i)=>Number(form['weight'+i].value));if(save())toast('Đã lưu cài đặt.');refresh()
 }
 $('#incoming').onchange=async e=>{try{const f=e.target.files[0];if(!f)return;if(f.size>12300000)throw Error();const next=restore(await f.text())
 // Validate identifiers and restart only well-formed learning sessions.
 for(const r of next.reports.concat(next.exam?[next.exam]:[]))if(!Array.isArray(r.items)||r.items.some(i=>!find(i.id)||!Number.isFinite(i.points)))throw Error()
 if(next.quiz&&(!Array.isArray(next.quiz.ids)||next.quiz.ids.some(id=>!find(id)?.type)||!Number.isInteger(next.quiz.n)||!Array.isArray(next.quiz.results)))throw Error()
 if(next.study&&(!Array.isArray(next.study.ids)||next.study.ids.some(id=>!find(id)?.front)||!Number.isInteger(next.study.n)))throw Error()
 if(next.exam)next.exam.imported=true // Imported SQL remains inert until an explicit grade action.
 if(next.history.some(v=>!v||typeof v.code!=='string')||next.bookmarks.some(id=>typeof id!=='string'))throw Error()
 for(const r of next.reports.concat(next.exam?[next.exam]:[])){
  if(!Number.isFinite(r.start)||!r.items.length||r.items.length>15||r.items.some(i=>!find(i.id)?.type&&!find(i.id)?.solution||i.points<=0||i.points>10||i.score!=null&&(!Number.isFinite(i.score)||i.score<0||i.score>1)))throw Error()
  for(const i of r.items)if(i.machine&&(!Array.isArray(i.machine.tests)||!Array.isArray(i.machine.points)))throw Error()
 }
 if(!confirm('Thay thế toàn bộ tiến độ hiện tại bằng bản sao lưu?'))return
 replace(next);refresh();toast('Đã nhập bản sao lưu.')
 }catch{toast('Không thể nhập. Kiểm tra tệp và dung lượng trống. Tiến độ hiện tại được giữ nguyên.')}finally{e.target.value=''}}
}
export function dashAction(a,[id]){
 if(a==='reviewed'){
  const e=P.errors[id]
  if(!e?.left)return
  e.left=0;e.manual=true;save();refresh();return toast('Đã đóng lượt ôn này. Điểm số không thay đổi.')
 }
 if(a==='backup')download('Database-Mastery-'+today()+'.json',JSON.stringify(P),'application/json')
 if(a==='load')$('#incoming').click()
}
