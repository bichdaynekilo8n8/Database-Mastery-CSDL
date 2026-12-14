export const skills={trigger:'Trigger',function:'Function',procedure:'Procedure',insert:'INSERT INTO',general:'Kiến thức chung'}
export const names=Object.keys(skills)
export const levels=['Mọi mức','Cơ bản','Vận dụng','Nâng cao']
export const plans=['Từ nền tảng','Toàn giáo trình','Cấp tốc 1 ngày','Tăng tốc 3 ngày','Lộ trình 7 ngày','Chuyên đề trọng tâm','Củng cố điểm yếu','Luyện đề nâng cao']
export const day=864e5, key='dbm-study-v1'
export const defaults={theme:'light',focus:false,scale:16,font:'Inter',plan:4,priority:'',level:0,count:10,min:25,pass:80,hint:true,mode:'both',exam:60,repeats:2,sound:false,auto:false,order:'mix',weights:[25,20,20,15,20]}
export function fresh(){return {version:1,opt:structuredClone(defaults),events:[],recall:{},cards:{},errors:[],drafts:{},answers:{},history:[],reports:[],bookmarks:[],time:{},last:'',exam:null,quiz:null,study:null,syntax:{}}}
function safeParse(raw){return JSON.parse(raw,(k,v)=>['__proto__','constructor','prototype'].includes(k)?undefined:v)}
export function restore(raw){
 const o=safeParse(raw),p=fresh()
 if(o?.version!==1||raw.length>4_100_000)throw Error('Cần tệp sao lưu Database Mastery phiên bản 1, nhỏ hơn 4 MB.')
 for(const [k,v] of Object.entries(p)){
   const x=o[k];if(v===null){if(x!=null&&typeof x!=='object')throw Error('Sai định dạng phiên học.');continue}
   if(x==null||typeof v!==typeof x||Array.isArray(v)!==Array.isArray(x))throw Error('Thiếu mục '+k)
 }
 const s=o.opt
 if(!Array.isArray(s.weights)||s.weights.length!==5||s.weights.some(n=>!Number.isInteger(n)||n<0||n>100)||s.weights.reduce((x,y)=>x+y,0)!==100)throw Error('Tổng tỷ trọng phải bằng 100%.')
 for(const k in defaults)if(typeof defaults[k]!==typeof s[k])throw Error('Cấu hình bị lỗi: '+k)
 for(const [k,max] of Object.entries({level:3,scale:24,count:100,min:180,pass:100,exam:120,repeats:9,plan:7}))if(!Number.isInteger(s[k])||s[k]<0||s[k]>max)throw Error('Giá trị ngoài giới hạn: '+k)
 if((s.priority&&!names.includes(s.priority))||!['dark','light'].includes(s.theme)||!['Inter','Arial','system-ui'].includes(s.font)||s.scale<14||s.pass<1||s.repeats<1||![30,45,60,90,120].includes(s.exam)||s.min<1||s.count<1||!['mix','linear','random'].includes(s.order)||!['both','manual','server'].includes(s.mode))throw Error('Cấu hình không hợp lệ.')
 if(o.events.some(v=>!v||!names.includes(v.skill)||!Number.isFinite(v.at)||!Number.isFinite(v.score)||v.score<0||v.score>1)||o.errors.some(v=>!v||typeof v.id!=='string'||!Number.isInteger(v.left))||o.reports.some(v=>!v||!Array.isArray(v.items)||!Number.isFinite(v.at)))throw Error('Lịch sử học không hợp lệ.')
 if(Object.values(o.cards).some(v=>!v||!Number.isFinite(v.due))||Object.values(o.time).some(v=>!Number.isFinite(v)))throw Error('Lịch ôn không hợp lệ.')
 for(const session of [o.quiz,o.study]){
   if(!session)continue
   if(!Array.isArray(session.ids)||session.ids.some(id=>typeof id!=='string')||!Number.isInteger(session.n)||session.n<0||session.n>session.ids.length)throw Error('Phiên học không hợp lệ.')
 }
 if(o.quiz){
  const q=o.quiz
  const results=q.results??[]
  if(!Array.isArray(results)||results.some(v=>v!==0&&v!==1)||results.length<q.n||results.length>Math.min(q.n+1,q.ids.length)||q.answers!=null&&!Array.isArray(q.answers))throw Error('Kết quả phiên học không hợp lệ.')
 }
 if(Object.values(o.drafts).some(v=>typeof v!=='string')||Object.values(o.recall).some(v=>!v||typeof v!=='object')||o.history.some(v=>!v||typeof v.code!=='string')||o.bookmarks.some(id=>typeof id!=='string'))throw Error('Dữ liệu học không hợp lệ.')
 if(o.exam){
  const x=o.exam
  if(!Array.isArray(x.items)||!x.items.length||!Number.isInteger(x.n)||!x.items[x.n]||!Number.isFinite(x.start))throw Error('Phiên thi không hợp lệ.')
  if(![10,30,45,60,90,120].includes(x.minutes))x.minutes=o.opt.exam||60
  x.end=x.start+x.minutes*60000
 }
 return Object.assign(p,o)
}
export const today=(now=new Date())=>[now.getFullYear(),now.getMonth()+1,now.getDate()].map(n=>(''+n).padStart(2,'0')).join('-')
export const clock=n=>[Math.floor(n/60),Math.floor(n%60)].map(x=>String(Math.max(x,0)).padStart(2,'0')).join(':')
export const date=t=>new Date(t).toLocaleDateString('vi-VN',{day:'2-digit',month:'2-digit',year:'numeric'})
export const fmt=n=>Math.round(n*100)/100
export const normal=s=>String(s).normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replaceAll('đ','d').trim()
export const str=s=>Array.isArray(s)?s.join(' • '):s??''
export const shuffled=a=>{const r=[...a];for(let i=r.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[r[i],r[j]]=[r[j],r[i]]}return r}
export const masteryText=p=>['Chưa nắm kiến thức','Đang làm quen','Hiểu cơ bản','Vận dụng khá','Thành thạo','Làm chủ các bài đã kiểm tra'][[20,40,60,80,95,100].findIndex(t=>p<=t)]
export function mastery(p,k,now=Date.now()){
 const events=p.events.filter(e=>e.skill===k).slice(-100)
 const samples=new Map();let hits=0,weight=0
 for(const e of events){
   const age=Math.max(0,(now-e.at)/day),level=Math.max(1,Math.min(3,e.level||1)), independent=e.assisted?.65:1
   const w=(.75+.25*level)*Math.pow(.5,age/21)
   weight+=w;hits+=e.score*w*independent
   if(e.score>=.8)samples.set(e.id,Math.min(1.5,(samples.get(e.id)||0)+w*independent))
 }
 return Math.min(100,Math.round(100*hits/Math.max(weight,.1)*Math.min(1,[...samples.values()].reduce((a,b)=>a+b,0)/8)))
}
export const masteries=p=>names.map(k=>mastery(p,k))
export function schedule(previous,rating,now=Date.now()){
 const n=previous?.gap||0
 const gap=[0,10/1440,Math.max(0.5,n*1.15),Math.max(1,n*2.2),Math.max(4,n*3.2)][rating]
 return {rating,gap:Math.min(150,gap),due:now+Math.round(Math.min(150,gap)*day),reviews:1+(previous?.reviews||0),wrong:(previous?.wrong||0)+(rating===1?1:0)}
}
export function dueCards(p,cards,scope='due',now=Date.now()){
 return cards.filter(c=>{const a=p.cards[c.id];return scope==='all'||(scope==='due'?(!a||a.due<=now):scope==='weak'?(!a||a.rating<3):scope==='new'?!a:a?.wrong>0)}).sort((a,b)=>(p.cards[a.id]?.due??Infinity)-(p.cards[b.id]?.due??Infinity))
}
export function errorKind(text){
 const s=normal(text)
 for(const [r,n] of [[/return(s)?\b/,'RETURN và RETURNS'],[/inserted|deleted/,'INSERTED và DELETED'],[/instead of|after /,'AFTER và INSTEAD OF'],[/foreign key|primary key|khoa chinh|khoa ngoai|unique/,'Khóa và ràng buộc'],[/parameter|tham so|output/,'Tham số'],[/nhieu dong|group by|nhieu hang/,'Xử lý nhiều dòng'],[/convert|kieu du lieu|overflow/,'Kiểu dữ liệu'],[/\bjoin\b/,'JOIN'],[/transaction|rollback|commit/,'Transaction'],[/procedure|function/,'Function và Procedure'],[/syntax|cu phap|incorrect|keyword/,'Cú pháp']])if(r.test(s))return n
 return 'Logic nghiệp vụ'
}
export function record(p,item,score,answer,expected,why,kind='quiz',assisted=false){
 const {id,skill='general',level=1}=item,at=Date.now()
 p.events.push({id,skill,score,at,level,kind,assisted});p.events=p.events.slice(-5000)
 if(score===1&&!assisted){for(const e of p.errors)if(e.id===id&&e.left>0)e.left--}
 if(score<1){
   p.errors.unshift({id,skill,kind,at,answer:String(str(answer)).slice(0,7000),expected:String(str(expected)).slice(0,7000),why:str(why),name:item.prompt||item.check||item.front||item.title||id,category:errorKind(why+' '+(item.prompt||item.title||'')),left:p.opt.repeats})
   p.errors=p.errors.slice(0,250)
 }
}
export function adaptive(p,pool,count=p.opt.count){
 const open=new Set(p.errors.filter(e=>e.left>0).map(e=>e.id))
 const prior=new Set(p.events.filter(e=>e.score===1&&!e.assisted).map(e=>e.id))
 const scores=masteries(p),q=names.map((k,i)=>({i,k,items:shuffled(pool.filter(x=>x.skill===k)).sort((a,b)=>rank(b)-rank(a)),w:(p.opt.weights[i]||0)*(1+(100-scores[i])/100)*(p.opt.priority===k?1.75:1),n:0}))
 function rank(x){return (open.has(x.id)?3:0)+(prior.has(x.id)?-1:0)+(x.level===p.opt.level?1:0)}
 const out=[]
 while(out.length<count){
   const chosen=q.filter(x=>x.items.length).sort((a,b)=>b.w/(1+b.n)-a.w/(1+a.n))[0]
   if(!chosen)break
   out.push(chosen.items.shift());chosen.n++
 }
 return out
}
export function evaluate(q,answer){
 const norm=x=>String(x??'').trim().toLocaleLowerCase('vi').replace(/\s+/g,' ').replace(/;$/,'').trimEnd()
 if(['essay','sql'].includes(q.type))return null
 if(q.type==='multi')return Array.isArray(answer)&&JSON.stringify([...answer].sort())===JSON.stringify([...q.answer].sort())
 if(['match','order'].includes(q.type))return Array.isArray(answer)&&JSON.stringify(answer)===JSON.stringify(q.answer)
 return q.type==='fill'?norm(answer)===norm(q.answer):answer===q.answer
}
