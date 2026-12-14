import sql from 'mssql'
import {randomBytes} from 'node:crypto'
import {readFileSync,existsSync} from 'node:fs'
import {exercises,schemas as baseSchemas} from '../dist/data/practice.js'
import {ntbb} from '../dist/data/ntbb-schema.js'
const schemas=[ntbb,...baseSchemas]
import {compare,aggregate} from './grade.js'
import {batches,validate,InputError} from './policy.js'
const hidden=JSON.parse(readFileSync(new URL('./hidden.json',import.meta.url),'utf8'))
const enabled=process.env.DBM_SANDBOX==='isolated-developer'&&existsSync('/.dockerenv')&&process.env.DBM_ADMIN_SECRET?.length>=18
const config={server:'labdb',port:1433,options:{encrypt:true,trustServerCertificate:true,appName:'DBMasteryLab',enableArithAbort:true},requestTimeout:5000,connectionTimeout:5000,pool:{max:1,min:0,idleTimeoutMillis:8000}}
const connection=(user,password,database='master')=>new sql.ConnectionPool({...config,user,password,database})
const root=()=>connection('sa',process.env.DBM_ADMIN_SECRET)
const close=async pool=>{if(pool)await pool.close().catch(()=>{})}
const safeMessage=err=>err instanceof InputError?err.message:err?.number?('SQL '+err.number+(err.lineNumber?' · dòng '+err.lineNumber:'')+': '+err.message).replace(/dbm_[0-9a-f]{24}/ig,'Lab').slice(0,650):err?.code==='ETIMEOUT'?'Vượt thời gian 5 giây.':'Không hoàn thành lô SQL. Kiểm tra kết nối và giới hạn tài nguyên.'
async function checkHost(admin){
 if(!enabled)throw new Error('SQL disabled')
 await admin.connect()
 const {recordset:[host]}=await admin.request().query(`SELECT CAST(SERVERPROPERTY('MachineName') AS nvarchar(100)) AS machine,
 CAST(SERVERPROPERTY('Edition') AS nvarchar(120)) AS edition,
 (SELECT COUNT(*) FROM sys.databases WHERE database_id>4) AS extras`)
 if(host.machine.toLowerCase()!=='dbmlab'||!host.edition.includes('Developer')||host.extras!==0)throw Error('Not a fresh lab')
}
export async function ready(){
 if(!enabled)return false
 const p=root()
 try{await checkHost(p);return true}catch{return false}finally{await close(p)}
}
export function validatePayload(path,body){
 if(!body||typeof body!=='object')throw new InputError('Thiếu tham số.')
 const ex=body.id?exercises.find(x=>x.id===body.id):null
 if((path==='grade'||body.id)&&!ex)throw new InputError('Không nhận diện bài tập.')
 const schema=schemas.find(s=>s.id===(ex?.schema||body.schema))
 if(!schema)throw new InputError('Không nhận diện bộ dữ liệu.')
 const code=validate(body.code)
 return {schema,ex,code}
}
async function stream(pool,code){
 const req=pool.request(),sets=[],messages=[]
 req.stream=true;req.arrayRowMode=true
 let invalid,err,count=0,bytes=0
 function stop(){if(!invalid){invalid=true;req.cancel()}}
 req.on('error',e=>{err||=e})
 req.on('recordset',cols=>{
  if(sets.length>=24||cols.length>64)return stop()
  sets.push({columns:cols.map(c=>c.name||'Cột '+(c.index+1)),types:cols.map(c=>[c.type?.declaration||c.type?.name,c.scale??null,c.precision??null]),rows:[]})
 })
 req.on('row',row=>{
  if(invalid)return
  if(++count>500||(bytes+=Buffer.byteLength(JSON.stringify(row)))>300000||!sets.length)return stop()
  sets.at(-1).rows.push(row)
 })
 req.on('info',m=>{if(messages.length<12)messages.push(m.message.slice(0,450))})
 let late=false,result
 const timer=setTimeout(()=>{late=true;req.cancel()},5000)
 try{result=await req.batch(code)}finally{clearTimeout(timer)}
 if(late)throw new InputError('Vượt giới hạn 5 giây. Hãy thu gọn lô SQL.')
 if(invalid)throw new InputError('Vượt giới hạn 500 dòng, 24 tập, 64 cột hoặc 300 KB. Hãy dùng TOP và thu gọn kết quả.')
 if(err)throw err
 return {sets,messages,affected:result.rowsAffected||[]}
}
async function batch(pool,lines){
 const result={sets:[],messages:[],affected:[]}
 for(const line of lines){
   const run=await stream(pool,line)
   for(const k of Object.keys(result))result[k].push(...run[k])
   if(result.sets.reduce((n,s)=>n+s.rows.length,0)>500||JSON.stringify(result).length>480000)throw new InputError('Tổng kết quả quá lớn. Dùng TOP và giảm số lô.')
 }
 return result
}
async function snapshot(pool){
 // Catalog is read by the restricted test principal. Table names never cross into a privileged session.
 const tables=(await pool.request().query("SELECT name FROM sys.tables WHERE schema_id=SCHEMA_ID('dbo') ORDER BY name")).recordset
 if(!tables.length||tables.length>20||tables.some(x=>!/^[A-Za-z_][A-Za-z_0-9]*$/.test(x.name)))throw new InputError('Giới hạn 20 bảng dbo, tên bảng dùng chữ ASCII, số hay dấu gạch dưới.')
 const r=await stream(pool,tables.map(x=>'SELECT * FROM dbo.['+x.name+'];').join('\n'))
 return r.sets.map((s,i)=>({...s,name:tables[i].name,types:[tables[i].name,...s.types]}))
}
async function signature(pool,ex){
 if(!ex?.object)return {type:ex?'DML':'free',params:[],events:[]}
 const r=await pool.request().input('q',sql.NVarChar,'dbo.'+ex.object).query(`DECLARE @id int=OBJECT_ID(@q);
 SELECT RTRIM(o.type) typ, OBJECT_NAME(o.parent_object_id) parentName FROM sys.objects o WHERE object_id=@id;
 SELECT parameter_id, TYPE_NAME(user_type_id) typ, max_length, precision, scale, is_output FROM sys.parameters WHERE object_id=@id ORDER BY parameter_id;
 SELECT e.type_desc, t.is_instead_of_trigger, t.is_disabled FROM sys.trigger_events e JOIN sys.triggers t ON t.object_id=e.object_id WHERE e.object_id=@id ORDER BY e.type_desc;`)
 const [obj,params,events]=r.recordsets
 return {type:obj[0]?.typ||'missing',params,events:[obj[0]?.parentName,...events]}
}
async function ensureSettled(pool){
 const check=await pool.request().batch('SELECT @@TRANCOUNT AS tr; IF @@TRANCOUNT>0 ROLLBACK TRANSACTION;')
 if(check.recordset?.[0]?.tr)throw new InputError('Cuối bài còn giao dịch mở. Bổ sung COMMIT hoặc ROLLBACK.')
}
const id=()=>randomBytes(12).toString('hex')
async function isolated(schema,ex,code,test,interactive=false){
 const admin=root(),name='dbm_'+id(),user='dbm_'+id(),passwd='Aa7!'+id()+id()
 let p,setup,db=false,login=false
 try{
  await checkHost(admin)
  // Only server-generated names and hex credentials are used in administrative batches.
  await admin.request().batch(`CREATE DATABASE [${name}] ON PRIMARY
  (NAME=N'${name}', FILENAME=N'/var/opt/mssql/data/${name}.mdf', SIZE=16MB, MAXSIZE=64MB, FILEGROWTH=8MB)
  LOG ON (NAME=N'${name}_log', FILENAME=N'/var/opt/mssql/data/${name}.ldf', SIZE=16MB, MAXSIZE=48MB, FILEGROWTH=8MB);`);db=true
  await admin.request().batch(`CREATE LOGIN [${user}] WITH PASSWORD='${passwd}', DEFAULT_DATABASE=[${name}], CHECK_POLICY=ON;`);login=true
  await admin.request().batch(`DENY VIEW ANY DATABASE TO [${user}];
   ALTER DATABASE [${name}] SET TRUSTWORTHY OFF;
   ALTER DATABASE [${name}] SET DB_CHAINING OFF;`)
  setup=connection('sa',process.env.DBM_ADMIN_SECRET,name)
  await setup.connect()
  await setup.request().batch(`CREATE USER [${user}] FOR LOGIN [${user}] WITH DEFAULT_SCHEMA=dbo;
   GRANT CONNECT,CREATE TABLE,CREATE FUNCTION,CREATE PROCEDURE,CREATE VIEW TO [${user}];
   GRANT SELECT,UPDATE,DELETE,INSERT,EXECUTE,REFERENCES,ALTER,VIEW DEFINITION ON SCHEMA::dbo TO [${user}];`)
  await close(setup);setup=null
  p=connection(user,passwd,name);await p.connect()
  await p.request().batch('SET LOCK_TIMEOUT 1800; SET TEXTSIZE 65536; SET DEADLOCK_PRIORITY LOW;')
  await batch(p,batches(schema.sql))
  if(test?.setup)await batch(p,batches(test.setup))
  const before=interactive||ex?.skill==='insert'?await snapshot(p):null
  let out
  try{
   const result=await batch(p,code)
   await ensureSettled(p)
   const signatureData=await signature(p,ex)
   out={compiled:true,...signatureData,...result,before,rejected:false}
   if(test?.sql){
    try{const r=await batch(p,batches(test.sql));out.sets.push(...r.sets)}
    catch(e){
      if(!test.expectError||!(e.number>=50000||e.number===3609))throw e
      out.rejected=true
    }
    await ensureSettled(p)
   }
   out.after=await snapshot(p)
   // No object metadata exists for plain INSERT; assess actual table growth instead.
   if(!interactive&&ex?.skill==='insert'){
    const delta=out.after.map(s=>[s.name,s.rows.length-(before.find(b=>b.name===s.name)?.rows.length||0)])
    out.changed=delta.filter(([,count])=>count>0).map(([name])=>name)
    out.shape=delta.filter(([,count])=>count!==0)
   }
  }catch(err){
   const msg=safeMessage(err)
   if(interactive)throw new InputError(msg)
   return {...(out||{compiled:false,sets:[]}),error:msg}
  }
  return out
 }finally{
  await close(p);await close(setup)
  try{
   if(db)await admin.request().batch(`ALTER DATABASE [${name}] SET SINGLE_USER WITH ROLLBACK IMMEDIATE; DROP DATABASE [${name}];`)
   if(login)await admin.request().batch(`DROP LOGIN [${user}];`)
  }finally{await close(admin)}
 }
}
export async function execute(path,body){
 const {schema,ex,code}=validatePayload(path,body)
 if(!enabled)throw Error('Offline')
 if(path==='run')return isolated(schema,ex,code,ex?.tests?.[0]?{setup:ex.tests[0].setup}:null,true)
 const tests=[...ex.tests,...(hidden[ex.id]||[])],rows=[]
 const deadline=Date.now()+90000
 for(const [index,test] of tests.entries()){
   if(Date.now()>deadline)throw new InputError('Chấm bài quá 90 giây. Chưa tính điểm.')
   const expected=await isolated(schema,ex,batches(ex.solution),test)
   if(expected.error||expected.type==='missing'||expected.rejected!==!!test.expectError)throw new InputError('Ca đối chứng của lời giải mẫu chưa đạt. Chưa tính điểm; kiểm tra bộ dữ liệu của '+ex.id+'.')
   const actual=await isolated(schema,ex,code,test),isHidden=index>=ex.tests.length
   const result=compare(actual,expected,test)
   rows.push({...result,name:isHidden?'Ca ẩn '+(index-ex.tests.length+1):test.name,hidden:isHidden,message:isHidden&&!result.pass?'Chưa đạt ca ẩn. Kiểm tra giá trị biên, nhiều dòng và dữ liệu không liên quan.':result.message})
 }
 return aggregate(rows,ex.rubric)
}
