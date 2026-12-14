import {P,E,$,$$,data,link,icon,topic,solo,page,button,badge,note,field,select,meter,block,details,table,Empty,find,url,skills,names,levels,rowLink,bookmark,save,submit,download,refresh,toast,route,normal,copy} from './ui.js'
import {fmt,date} from './progress.js'
const {schemas,exercises}=data
let editor,issue,model,token,assisted,busy=false
export const localOnly=()=>typeof location!=='undefined'&&['127.0.0.1','localhost'].includes(location.hostname)&&location.port==='4317'&&location.protocol==='http:'
export async function api(path,payload){
 if(!localOnly())throw Error('Web học cá nhân không gửi câu lệnh SQL ra ngoài. Hãy mở bản cục bộ có SQL Server.')
 const res=await fetch('/api/'+path,{method:payload?'POST':'GET',cache:'no-store',credentials:'same-origin',signal:AbortSignal.timeout(payload?130000:5000),headers:payload?{'Content-Type':'application/json','X-DBM-Lab':'1'}:{},body:payload?JSON.stringify(payload):undefined})
 const out=await res.json()
 if(!res.ok)throw Error(out.error||'SQL Server chưa sẵn sàng.')
 return out
}
export async function sqlStatus(){try{const status=await api('status');return status.online===true}catch{return false}}
export const sqlHelp=()=>details('Cách bật SQL Server thật',
 '<p>Bản web tĩnh chỉ hỗ trợ viết, rà soát sơ bộ, lưu nháp và tự đối chiếu. Không giả lập kết quả SQL. Để chấm trên máy cá nhân, mở gói mã nguồn, đọc README và khởi động bộ Docker SQL Server Developer tách biệt. Mở lại địa chỉ <code>http://127.0.0.1:4317/</code>. Chuyển tiến độ bằng JSON trong Cài đặt.</p>')
export function schemaView(s){
 return `<div class="stack tight"><h3>${E(s.title)}</h3><small>${E(s.description)}</small>${details('ERD và quan hệ',note(s.erd,'highlight')+s.erd.split(';').map(r=>'<div class="flow">'+r.trim().split(/\s+(?:1[-–—]N|N[-–—]1|1[-–—]1|N[-–—]N)\s+/).map(t=>'<div class="mono">'+E(t)+'</div>').join('')+'</div>').join(''))}
 ${s.tables.map(t=>details(t.name,table(t.columns,t.rows))).join('')}
 ${details('Lệnh tạo bảng, khóa và dữ liệu',block(s.sql,'SQL Server · khởi tạo'))}</div>`
}
export function publicTests(e){return details('Ca thử công khai · '+e.tests.length,e.tests.map(t=>`<div class="stack tight"><h3>${E(t.name)}</h3>${t.setup?block(t.setup,'Chuẩn bị trước lời giải'):''}
 ${t.sql?block(t.sql,'Chạy sau lời giải'):note('Đối chiếu trạng thái đầy đủ của các bảng sau lệnh.')}
 <small>${t.expectError?'Phải phát lỗi nghiệp vụ và giữ nguyên dữ liệu.':t.ordered?'Đối chiếu đúng thứ tự kết quả.':'Không bắt buộc thứ tự nếu đề không yêu cầu.'}</small></div>`).join(''))}
export function resultBox(out,e){
 const rows=out.tests.map(t=>[t.name,t.pass?'Đạt':'Chưa đạt',t.message])
 return note((out.passed?'Đạt':'Chưa đạt')+' · '+fmt(out.score)+'/100 · Kiểm thử trên SQL Server Developer',out.passed?'ok':'bad')+table(['Hạng mục','Điểm'],['Biên dịch và đối tượng','Cấu trúc / tham số','Nghiệp vụ công khai','Biên và hồi quy'].map((x,i)=>[x,out.points[i]+' / '+e.rubric[i]]))+table(['Ca kiểm thử','Kết quả','Chi tiết'],rows)
}
export function inspect(sql){
 if(!sql.trim())return ['Cần nhập mã SQL.']
 const issues=[]
 const code=sql.replace(/'(?:''|[^'])*'|--[^\r\n]*|\/\*[\s\S]*?\*\//g,' ')
 if(code.includes("'"))issues.push('Kiểm tra cặp dấu nháy đơn.')
 let depth=0
 for(const c of code){if(c==='(')depth++;if(c===')')depth--;if(depth<0)break}
 if(depth)issues.push('Ngoặc đơn chưa cân bằng.')
 if(/\b(?:delimiter|auto_increment|limit\s+\d+|ifnull\s*\(|date_format\s*\()/i.test(code))issues.push('Có dấu hiệu cú pháp ngoài SQL Server. Kiểm tra TOP, IDENTITY hoặc ISNULL.')
 if(/\b(?:create|alter)\s+function\b/i.test(code)&&(!/\breturns\b/i.test(code)||!/\breturn\b/i.test(code)))issues.push('Kiểm tra khai báo RETURNS và phần RETURN trong UDF.')
 if(/\btrigger\b/i.test(code)&&/\bselect\s+@\w+\s*=[^;]*?\bfrom\s+(?:inserted|deleted)\b/i.test(code))issues.push('Gán một biến từ bảng ảo có thể bỏ sót dòng. Dùng EXISTS, JOIN đủ khóa hoặc GROUP BY.')
 if(/\b(?:update|delete)\b/i.test(code)&&!/\b(?:where|join|trigger)\b/i.test(code))issues.push('UPDATE/DELETE không lọc có thể tác động toàn bảng.')
 if(/\b(?:begin\s+tran(?:saction)?)\b/i.test(code)&&!/\b(?:commit|rollback)\b/i.test(code))issues.push('Giao dịch có thể chưa kết thúc.')
 if(/\b(?:insert|update)\b/i.test(code)&&/(?:^|[^nN\w])'[^']*[^\x00-\x7f][^']*'/u.test(sql))issues.push('Chuỗi Unicode: cân nhắc tiền tố N ngay trước dấu nháy.')
 return issues
}
export function view(_,id,sid){
 issue=find(id);if(!issue?.solution)issue=null
 model=schemas.find(s=>s.id===(issue?.schema||sid))||schemas[0]
 token=issue?.id||'free-'+model.id;assisted=false
 if(issue){P.last=issue.id;save()}
 const opts=[['free','Tự do'],...exercises.map(x=>[x.id,x.id.toUpperCase()+' · '+x.title])]
 return page(issue?.title||'SQL Playground',issue?issue.source+' · '+levels[issue.level]:'Soạn T-SQL · Mỗi lần chạy khởi tạo dữ liệu mới.',
 (issue?bookmark(issue.id):'')+link('Kho bài tập','practice/all','btn','library'))+
 `<div class="row">${field('Bài tập',select('pickEx',opts,issue?.id||'free'),'grow')}${field('Dữ liệu',select('pickSchema',schemas.map(s=>[s.id,s.title]),model.id,issue?'disabled':''),'grow')}</div>
 ${issue?`<section class="box"><div class="between"><h2>Yêu cầu</h2>${badge(skills[issue.skill])}</div><p class="pre">${E(issue.prompt)}</p>${publicTests(issue)}</section>`:''}
 <div class="side"><section class="box"><div class="between"><h2>Trình soạn thảo</h2><span id="status">${badge('Ngoại tuyến')}</span></div>
 <div id="offline">${note('Chưa kết nối SQL Server. Có thể lưu, kiểm tra sơ bộ và đối chiếu lời giải, không có kết quả chạy hay điểm máy.')}${sqlHelp()}</div>
 <div class="between"><div class="row">${button('Chạy','run','play','primary','disabled id="run"') }${issue&&P.opt.mode!=='manual'?button('Chấm SQL','grade','clipboard-check','','disabled id="grade"'):''}${button('Rà soát','lint','search')}</div>
 <div>${solo('Hoàn thành từ khóa','complete','braces')}${solo('Sao chép SQL','copycode','copy')}${solo('Tải SQL','filecode','download')}${solo('Ghi nháp','savecode','save')}${solo('Khởi tạo lại mã và dữ liệu','resetcode','rotate-ccw')}</div></div>
 <div class="editor"><textarea id="editor" aria-label="Trình soạn thảo SQL"></textarea></div>
 <small>Ctrl + Space: gợi ý · Ctrl + Enter: chạy vùng chọn hoặc toàn bộ. Chấm bài dùng toàn bộ mã. Nháp tự lưu.</small>
 <div class="stack tight" id="output" role="status" aria-live="polite"></div>
 ${issue?`<div class="stack tight" id="solution">${P.opt.hint?details('Gợi ý',note(issue.hint)):''}${details('Lời giải tham khảo · tự đối chiếu',block(issue.solution,'T-SQL')+note(issue.explanation)+(P.opt.mode!=='server'?'<div class="row">'+button('Cần ôn lại','selfsql','rotate-ccw')+button('Đã đối chiếu','reviewcode','check')+'</div><small>Tự đối chiếu không được tính là vượt bộ kiểm thử.</small>':''))}</div>`:''}
 <div id="past">${historyPanel()}</div></section>
 <aside class="box">${schemaView(model)}</aside></div>`
}
function historyPanel(){
 const list=P.history.map((r,i)=>[r,i]).filter(([r])=>r.id===token)
 return details('Lịch sử bài này · '+list.length,list.map(([r,i])=>`<div class="stack tight">${block(r.code,date(r.at)+' · '+r.action)}${button('Khôi phục','restorecode:'+i,'history')}</div>`).join('')||note('Lưu nháp bằng nút lưu hoặc dùng Rà soát để ghi một phiên bản.'))
}
function history(code,action){
 P.history.unshift({code:code.slice(0,16000),id:token,action,at:Date.now()});P.history=P.history.slice(0,80)
 save();if($('#past'))$('#past').innerHTML=historyPanel()
}
const first=()=>issue?'':'SELECT TOP (10) *\nFROM dbo.'+model.tables[0].name+';'
export function createEditor(textarea,s,initial,onChange,run){
 textarea.value=initial
 const cm=window.CodeMirror.fromTextArea(textarea,{mode:'text/x-mssql',theme:P.opt.theme==='dark'?'midnight':'default',lineNumbers:true,lineWrapping:true,indentUnit:4,tabSize:4,smartIndent:true,matchBrackets:true,screenReaderLabel:'Viết T-SQL',
  hintOptions:{tables:Object.fromEntries(s.tables.flatMap(t=>[[t.name,t.columns],['dbo.'+t.name,t.columns]])),completeSingle:false},
  extraKeys:{'Ctrl-Space':'autocomplete','Ctrl-Enter':()=>run?.(),'Cmd-Enter':()=>run?.(),'Ctrl-S':()=>{save();toast('Đã yêu cầu ghi nháp.')},Tab:cm=>cm.somethingSelected()?cm.indentSelection('add'):cm.replaceSelection('    '),'Shift-Tab':'indentLess',Esc:cm=>{cm.getWrapperElement().parentElement.nextElementSibling?.focus?.()}}})
 cm.on('change',()=>onChange(cm.getValue()))
 return cm
}
export async function mount(){
 const el=$('#editor')
 if(!el)return
 $('#pickEx').onchange=e=>route('lab',e.target.value,model.id)
 $('#pickSchema').onchange=e=>route('lab','free',e.target.value)
 for(const d of $$('#solution details'))d.ontoggle=()=>{if(d.open)assisted=true}
 editor=createEditor(el,model,P.drafts[token]??first(),s=>{if(s.length>16000)toast('Nháp dài hơn 16.000 ký tự. Hãy tải .sql để giữ đủ nội dung.');P.drafts[token]=s.slice(0,16000);save()},()=>act('run',[]))
 if(localOnly()){
 $('#offline').innerHTML=note('Đang kiểm tra phòng SQL trên máy này…')
 const live=await sqlStatus()
 if($('#editor')!==el)return
 $('#offline').innerHTML=live?note('SQL Server Developer · CSDL dùng một lần. Dữ liệu mới ở mỗi lượt; gửi mọi lô cần thiết trong một lần chạy.','ok'):note('Phòng SQL trên máy chưa sẵn sàng. Chưa thực thi lệnh. Mở lại bài khi Docker đã chạy.')+sqlHelp()
 if(live){$('#status').innerHTML=badge('SQL Server thật','ok');$('#run').disabled=false;if($('#grade'))$('#grade').disabled=false}
 }
}
export function unmount(){if(editor){editor.toTextArea();editor=null}}
function results(r){
 const before=r.before||[],after=r.after||[]
 return note('Đã thực thi trên SQL Server · '+(r.affected.length?'SQL Server báo số dòng theo từng lệnh: '+r.affected.join(', '):'Không có bộ đếm dòng.')+' Môi trường đã được dọn.','ok')+
 r.messages.map(m=>note(m)).join('')+r.sets.map((s,i)=>'<h3>Kết quả '+(i+1)+' · '+s.rows.length+' dòng</h3>'+table(s.columns,s.rows)).join('')+
 [...new Set([...before,...after].map(i=>i.name))].map(n=>{
 const a=before.find(t=>t.name===n),b=after.find(t=>t.name===n),changed=JSON.stringify(a)!==JSON.stringify(b)
 const show=t=>t?table(t.columns,t.rows):note('Bảng không tồn tại.')
 return details(n+(changed?' · có thay đổi':''),'<h3>Trước</h3>'+show(a)+'<h3>Sau</h3>'+show(b),changed)
 }).join('')
}
export async function act(a,[i]){
 if(!editor)return
 const all=editor.getValue(),src=a==='run'&&editor.somethingSelected()?editor.getSelection():all,output=$('#output')
 if(a==='copycode')return copy(all)
 if(a==='filecode')return download(token+'.sql',all)
 if(a==='complete'){editor.focus();return editor.showHint()}
 if(a==='resetcode'){if(all!==first()&&!confirm('Khôi phục mã ban đầu? Bản hiện tại sẽ được lưu vào lịch sử.'))return;history(all,'Trước đặt lại');editor.setValue(first());output.innerHTML=note('Đã đặt lại. Lượt chạy tiếp theo khởi tạo từ dữ liệu gốc.');return}
 if(a==='restorecode'){
   const entry=P.history[i]
   if(entry?.id===token&&entry.code!==all){history(all,'Trước khôi phục');editor.setValue(entry.code);output.replaceChildren()}
   return
 }
 if(!src.trim())return toast('Nhập SQL trước nhé.')
 if(a==='savecode'){history(all,'Nháp');if(save())toast('Đã thêm bản nháp vào lịch sử.');return}
 if(a==='selfsql'&&issue){submit(issue,0,all,issue.solution,issue.explanation,'manual',true);return toast('Đã thêm vào sổ lỗi sai.')}
 if(a==='reviewcode'){history(all,'Tự đối chiếu');return toast('Đã lưu lần tự đối chiếu, không tính điểm máy.')}
 if(a==='lint'){
   const warnings=inspect(all);history(all,'Rà soát sơ bộ')
   output.innerHTML=note('Chỉ kiểm tra một số dấu hiệu, không biên dịch T-SQL.','highlight')+(warnings.length?warnings.map(x=>note(x,'bad')).join(''):note('Chưa thấy lỗi trong các mẫu đã kiểm tra.'))
   // Heuristic warnings are advice, never a graded attempt.
   return
 }
 if(!['run','grade'].includes(a))return
 if(!$('#'+a)||$('#'+a).disabled||busy)return toast('Chưa thể chạy. Kiểm tra trạng thái SQL Server.')
 busy=true;$('#run').disabled=true;if($('#grade'))$('#grade').disabled=true
 const ex=issue,usedHelp=assisted
 output.innerHTML=note('Đang khởi tạo CSDL riêng và kiểm tra…')
 history(all,a==='run'?'Chạy SQL':'Chấm SQL')
 try{
  const r=await api(a,{id:ex?.id,schema:model.id,code:src})
  if(a==='grade'){output.innerHTML=resultBox(r,ex);submit(ex,r.passed?1:Math.min(.99,r.score/100),src,ex.solution,r.tests.filter(t=>!t.pass).map(t=>t.message).join('\n'),'graded',usedHelp)}
  else output.innerHTML=results(r)
 }catch(e){
   output.innerHTML=note(e.message+' Không tính điểm.','bad')
   // Execution failures have no rubric score.
 }finally{busy=false;if(output.isConnected){$('#run').disabled=false;if($('#grade'))$('#grade').disabled=false}}
}
