import express from 'express'
import {fileURLToPath} from 'node:url'
import {resolve} from 'node:path'
import {execute,ready,validatePayload} from './sandbox.js'
import {InputError} from './policy.js'
const localPort=4317
export function makeApp({run=execute,available=ready}={}){
 const app=express(),calls=[]
 let busy=false
 app.disable('x-powered-by')
 app.use((req,res,next)=>{
   const host=req.get('host')
   res.set({'Content-Security-Policy':"default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; object-src 'none'; frame-ancestors 'none'; base-uri 'none'",'X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer','Cross-Origin-Resource-Policy':'same-origin'})
   if(!['127.0.0.1:'+localPort,'localhost:'+localPort].includes(host))return res.status(403).end()
   if(req.path.startsWith('/api/')){
    res.set('Cache-Control','no-store')
    if(req.method!=='GET'&&(req.get('origin')!=='http://'+host||req.get('x-dbm-lab')!=='1'||!req.is('application/json')))return res.status(403).json({error:'Chỉ chấp nhận yêu cầu từ chính ứng dụng trên máy.'})
   }
   next()
 })
 app.get('/api/status',async(req,res)=>res.json({online:!busy&&await available(),busy}))
 app.post(['/api/run','/api/grade'],express.json({limit:'30kb'}),async(req,res)=>{
  const route=req.path.slice(5)
  if(busy)return res.status(429).json({error:'Đang xử lý một bài khác. Vui lòng chờ.'})
  const now=Date.now();while(calls.length&&calls[0]<=now-60000)calls.shift()
  if(calls.length>=18)return res.status(429).json({error:'Tối đa 18 lượt mỗi phút. Hãy chờ rồi thử lại.'})
  calls.push(now);busy=true
  try{
    validatePayload(route,req.body)
    if(!await available())return res.status(503).json({error:'SQL Server cách ly chưa sẵn sàng. Bài chưa chạy.'})
    res.json(await run(route,req.body))
  }catch(e){res.status(e instanceof InputError?400:503).json({error:e instanceof InputError?e.message:'Không thể mở hoặc dọn môi trường cách ly. Kiểm tra Docker. Không tính điểm.'})}
  finally{busy=false}
 })
 app.use('/api',(req,res)=>res.status(404).json({error:'Không có phương thức này.'}))
 app.use(express.static(fileURLToPath(new URL('../dist/',import.meta.url)),{dotfiles:'deny',index:'index.html'}))
 app.use((err,req,res,next)=>res.status(400).json({error:'Dữ liệu đầu vào không hợp lệ hoặc quá lớn.'}))
 return app
}
if(resolve(process.argv[1]||'')===fileURLToPath(import.meta.url)){
 const docker=process.env.DBM_SANDBOX==='isolated-developer'
 makeApp().listen(localPort,docker?'0.0.0.0':'127.0.0.1',()=>console.log('Database Mastery · http://127.0.0.1:'+localPort))
}
