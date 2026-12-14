// Local-only study mode. No npm dependency and deliberately no SQL execution.
import {createServer} from 'node:http';
import {readFile,realpath,stat} from 'node:fs/promises';
import {resolve,sep,extname} from 'node:path';
import {fileURLToPath} from 'node:url';
const root=await realpath(fileURLToPath(new URL('../dist/',import.meta.url)));
const port=Number(process.env.DB_STUDY_PORT||4316);
if(!Number.isInteger(port)||port<1024||port>65535)throw new Error('DB_STUDY_PORT phải từ 1024 đến 65535');
const MIME={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.png':'image/png','.svg':'image/svg+xml','.woff2':'font/woff2','.webmanifest':'application/manifest+json','.txt':'text/plain; charset=utf-8','.json':'application/json; charset=utf-8'};
const server=createServer(async(req,res)=>{
  res.setHeader('X-Content-Type-Options','nosniff');
  res.setHeader('Referrer-Policy','no-referrer');
  res.setHeader('Cross-Origin-Resource-Policy','same-origin');
  const finish=(c,s='')=>{res.writeHead(c,{'Content-Type':'text/plain; charset=utf-8'});res.end(req.method==='HEAD'?'':s)};
  if(req.method!=='GET'&&req.method!=='HEAD')return finish(405,'Chỉ hỗ trợ đọc học liệu.');
  if(!['localhost:'+port,'127.0.0.1:'+port].includes(req.headers.host))return finish(421);
  try{
    const path=decodeURIComponent(new URL(req.url,'http://127.0.0.1').pathname);
    if(path==='/api/status'){res.writeHead(200,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'});return res.end(req.method==='HEAD'?'':JSON.stringify({online:false,busy:false,message:'Chế độ học ngoại tuyến, không chạy T-SQL'}));}
    if(path.startsWith('/api/')||path.includes('\\')||path.includes('\0')||path.split('/').some(p=>p.startsWith('.')))return finish(404);
    const item=await realpath(resolve(root,'.'+(path==='/'?'/index.html':path)));
    const type=MIME[extname(item)];
    if(!item.startsWith(root+sep)||!type||!(await stat(item)).isFile())return finish(404);
    const b=await readFile(item);
    res.writeHead(200,{'Content-Type':type,'Content-Length':b.length,'Cache-Control':'no-cache'});
    res.end(req.method==='HEAD'?'':b);
  }catch{finish(404,'Không tìm thấy tệp học tập.');}
});
server.on('error',err=>{console.error('Không mở được trang học:',err.message);process.exitCode=1;});
server.listen(port,'127.0.0.1',()=>console.log(`Database Mastery (không cần npm, không chạy SQL): http://127.0.0.1:${port}/\nGiữ cửa sổ này khi học. Ctrl+C để dừng.`));
