import {$,$$,P,E,data,find,url,icon,button,link,solo,index,topics,names,skills,rowLink,normal,save,toast,route,copy,download,refresh,Empty} from './ui.js'
import {today,clock} from './progress.js'
import {dashboard,stats,errors,settings,plan,mountDash,dashAction} from './dashboard.js'
const nav=[
 ['home','Trang chủ','house'],['ntbb','NTBB_5106','database'],['quick','Ôn nhanh','timer'],['book','Giáo trình','book-open'],['topics','Chuyên đề'],
 ...names.slice(0,4).map((k,i)=>['academy/'+k,(k==='insert'?'INSERT':skills[k])+' Academy',topics[i]]),
 ['transactions','Trigger và Transaction','refresh-cw'],
 ['practice','Luyện tập'],['lab','SQL Playground','square-terminal'],['syntax','Luyện cú pháp','braces'],['cards','Flashcard','gallery-vertical-end'],['quiz','Ngân hàng câu hỏi','list-checks'],['exams','Luyện đề','clipboard-list'],
 ['personal','Cá nhân'],['errors','Sổ lỗi sai','notebook-pen'],['sheet','Cheat Sheet','notebook-tabs'],['stats','Thống kê','chart-column']
]
const groups={ntbb:['ntbb'],transactions:['transactions'],quick:['quick'],learn:['book','lesson','academy','practice','sheet','fn','compare'],sim:['sim'],train:['cards','quiz','syntax'],lab:['lab'],exam:['exams','take','report']}
let plugin,serial=0,lock=false,active=Date.now()
function shell(a,b){
 document.documentElement.dataset.theme=P.opt.theme
 document.documentElement.style.setProperty('--face',P.opt.font)
 document.documentElement.style.fontSize=P.opt.scale+'px'
 document.documentElement.classList.toggle('focus',P.opt.focus)
 const marked=a==='academy'?'academy/'+b:a==='lesson'?'book':a==='report'||a==='take'?'exams':a
 $('#nav').innerHTML=`<div class="between"><a href="#home" class="brand"><img alt="" src="logo.svg"><div>Database Mastery<small>CƠ SỞ DỮ LIỆU II</small></div></a></div>
 <nav>${nav.map(([to,name,k])=>k?`<a href="#${to}" ${to===marked?'class="active" aria-current="page"':''}>${icon(k,18)}${E(name)}</a>`:`<h4>${E(name)}</h4>`).join('')}</nav>
 <div class="bottom">${link('Cài đặt','settings','navfoot '+(a==='settings'?'active':''),'settings')}</div>`
 $('#bar').innerHTML=`<button title="Hiện menu" aria-label="Hiện menu" class="solo menu" data-a="menu">${icon('menu')}</button>
 <button class="search" data-a="search">${icon('search',18)}<span>Tìm bài học, hàm, câu lệnh…</span><kbd>Ctrl K</kbd></button>
 <div class="tools"><a href="#${P.exam?'take':'plan'}" class="time" title="${P.exam?'Đề đang làm':'Thời gian học hôm nay'}">${icon(P.exam?'alarm-clock':'timer',18)}<span id="duration"></span></a>
 ${solo(P.opt.focus?'Hiện thanh bên':'Chế độ tập trung','focus',P.opt.focus?'minimize':'maximize')}
 ${solo(P.opt.theme==='light'?'Giao diện tối':'Giao diện sáng','theme',P.opt.theme==='light'?'moon':'sun')}</div>`
 tick(false)
}
async function render(stay=false){
 const stamp=++serial,[a,b,c,d]=location.hash.slice(1).split('/'),main=$('#main')
 plugin?.unmount?.();plugin=null
 document.documentElement.classList.remove('menu-open')
 shell(a||'home',b)
 try{
   const key=Object.keys(groups).find(k=>groups[k].includes(a)),builtin={home:dashboard,stats,errors,settings,plan}[a||'home']
   const mod=key?await import('./'+key+'.js'):null
   if(stamp!==serial)return
   plugin=mod
   const markup=mod?mod.view(a,b,c,d):typeof builtin==='function'?builtin():null
   main.innerHTML=markup||Empty('Không tìm thấy bài','Mở giáo trình để chọn bài khác.',link('Mở giáo trình','book','btn'))
   if(!stay){window.scrollTo(0,0);main.focus({preventScroll:true})}
   if(mod)await mod.mount?.(a,b,c,d);else mountDash()
   if(stamp!==serial)return
   document.title=($('#main h1')?.textContent||'Học tập')+' · Database Mastery'
   tick(false)
 }catch(error){
   main.innerHTML=Empty('Không mở được nội dung','Kiểm tra kết nối hoặc tải lại trang.',link('Trang chủ','home','btn'))
   console.error(error)
 }
}
let searchIndex
function search(){
 searchIndex??=index.map(i=>{
   const name=i.title||i.name||i.front||i.prompt||'',n=normal(name)
   const all=n+' '+normal([i.tx?'Transaction giao dịch giao tác Trigger':'',skills[i.skill],i.source,i.syntax,i.concept,i.explain,i.goal,i.prompt,i.purpose,i.section,i.example,i.tip,i.mistake,i.check].join(' '))
   return {i,name,n,all}
 })
 const dialog=$('#finder')
 dialog.innerHTML=`<div class="row"><input type="search" autocomplete="off" class="grow" id="query" aria-label="Tìm kiếm" placeholder="Thử: inserted, điều kiện, khóa ngoại…">${solo('Đóng','dismiss','x')}</div><div id="matches"></div>`
 const q=$('#query')
 q.oninput=()=>{
 const term=normal(q.value),words=term.split(/\s+/),navHits=nav.filter(([k,n,i])=>i&&normal(n).includes(term)).map(([k,n,i])=>rowLink(k,n,'Chuyên mục',i))
 const hits=term?searchIndex.filter(x=>words.every(w=>x.all.includes(w))).map(x=>({...x,score:x.n===term?4:x.n.startsWith(term)?3:x.n.includes(term)?2:x.all.includes(term)?1:0})).sort((a,b)=>b.score-a.score):[]
 $('#matches').innerHTML=navHits.join('')+hits.slice(0,40).map(({name,i})=>rowLink(url(i),name.slice(0,175),(i.solution?'Bài SQL':i.front?'Thẻ':i.concept?'Bài học':i.name?'Hàm':i.items?'Đề thi':'Câu hỏi')+' · '+(i.source||i.title))).join('')+(hits.length>40?'<small>Hiện 40 kết quả đầu. Thêm từ khóa để thu hẹp.</small>':'')||'<p>Không có kết quả phù hợp.</p>'
 }
 q.onkeydown=e=>{if(e.key==='Enter')$('#matches a')?.click()};q.oninput();dialog.showModal();q.focus()
}
document.addEventListener('click',async e=>{
 const a=e.target.closest('a')
 if(a){if(a.hash==='#main'){e.preventDefault();$('#main').focus();return}$('#finder').close();document.documentElement.classList.remove('menu-open');if(a.hash===location.hash&&location.hash&&a.hash!=='#main'){e.preventDefault();render()}return}
 const b=e.target.closest('[data-a]');if(!b||b.disabled)return
 const [act,...args]=b.dataset.a.split(':')
 if(act==='menu')return document.documentElement.classList.toggle('menu-open')
 if(act==='search')return search()
 if(act==='dismiss')return $('#finder').close()
 if(act==='theme'||act==='focus'){
   if(act==='focus')P.opt.focus=!P.opt.focus
   else P.opt.theme=P.opt.theme==='light'?'dark':'light'
   save()
   const [page,section]=location.hash.slice(1).split('/')
   shell(page||'home',section)
   const pref=$('#prefs')?.elements.namedItem(act)
   if(pref){if(act==='focus')pref.checked=P.opt.focus;else pref.value=P.opt.theme}
   for(const el of $$('.CodeMirror')){
     el.CodeMirror?.setOption('theme',P.opt.theme==='dark'?'midnight':'default')
     el.CodeMirror?.refresh()
   }
   return}
 if(act==='star'){
   const id=args[0],on=!P.bookmarks.includes(id)
   P.bookmarks=on?[id,...P.bookmarks]:P.bookmarks.filter(x=>x!==id)
   save();b.setAttribute('aria-pressed',String(on));b.setAttribute('aria-label',b.title=on?'Bỏ đánh dấu':'Đánh dấu')
   b.innerHTML=icon(on?'bookmark-check':'bookmark');return
 }
 if(act==='copy'||act==='download'){const s=$('code',b.closest('.code')).textContent;return act==='copy'?copy(s):download('Mastery.sql',s)}
 if(act==='print'){const closed=$$('details:not([open])');closed.forEach(el=>el.open=true);window.addEventListener('afterprint',()=>closed.forEach(el=>el.open=false),{once:true});return print()}
 if(!plugin)return dashAction(act,args)
 try{await plugin.act?.(act,args,b)}catch{toast('Thao tác chưa hoàn tất. Hãy kiểm tra và thử lại.')}
})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape')document.documentElement.classList.remove('menu-open')
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();search()}
 if(e.target.closest('input:not([type=radio],[type=checkbox]),textarea,select,button,a,summary,[contenteditable],.CodeMirror')||$('#finder').open)return
 if(e.key==='/'){e.preventDefault();search()}
 if(!e.metaKey&&!e.ctrlKey&&!e.altKey)plugin?.key?.(e)
})
function tick(count=true){
 if(count&&document.visibilityState==='visible'&&Date.now()-active<90000){const d=today();P.time[d]=(P.time[d]||0)+1;if(P.time[d]%15===0)save()}
 const d=$('#duration'),left=P.exam?Math.max(0,Math.ceil((P.exam.end-Date.now())/1000)):null
 if(d)d.textContent=P.exam?clock(left):Math.floor((P.time[today()]||0)/60)+' phút hôm nay'
 if(count&&P.exam&&left===0&&!lock){lock=true;import('./exam.js').then(m=>m.finish(true)).finally(()=>lock=false)}
 if(count)plugin?.tick?.()
}
for(const event of ['pointerdown','keydown','scroll','mousemove','focus'])window.addEventListener(event,()=>active=Date.now(),{passive:true})
window.addEventListener('hashchange',()=>render())
window.addEventListener('redraw',e=>render(e.detail))
window.addEventListener('pagehide',()=>save())
document.addEventListener('visibilitychange',()=>{if(document.hidden)save();else tick(false)})
setInterval(tick,1000)
render()
if('serviceWorker' in navigator&&window.isSecureContext&&location.search!=='?nocache')navigator.serviceWorker.register('./sw.js').catch(()=>toast('Không bật được bộ nhớ đệm ngoại tuyến.'))
