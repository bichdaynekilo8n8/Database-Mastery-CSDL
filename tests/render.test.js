import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync,existsSync,readdirSync} from 'node:fs'
Object.defineProperty(globalThis,'localStorage',{value:{setItem(){},getItem(){return null}},configurable:true})
const {P,data,index,find,url}=await import('../dist/js/ui.js')
const learn=await import('../dist/js/learn.js')
const dash=await import('../dist/js/dashboard.js')
const sim=await import('../dist/js/sim.js')
const lab=await import('../dist/js/lab.js')
const train=await import('../dist/js/train.js')
const exam=await import('../dist/js/exam.js')
function visible(page,id){
 assert.equal(typeof page,'string',id)
 assert.ok(page.length>100,id);assert.doesNotMatch(page,/>(?:undefined|NaN)<|#(?:[^"]*\/)?undefined"/,id)
}
test('App index links have unique ids; every lecture, appendix entry, challenge and exam renders',()=>{
 assert.equal(index.length,new Set(index.map(x=>x.id)).size)
 for(const i of index){
  assert.equal(find(i.id),i)
  const parts=url(i).split('/')
  if(i.concept||i.dialect)visible(learn.view(...parts),i.id)
  if(i.solution)visible(lab.view(...parts),i.id)
  if(i.items)visible(exam.view(...parts),i.id)
  if(i.front){P.study={ids:[i.id],n:0};visible(train.view('cards','resume'),i.id)}
  if(i.type){P.quiz={ids:[i.id],n:0,results:[]};visible(train.view('quiz','resume'),i.id)}
 }
})
test('Core pages, simulations, all learning stages and exam layouts render',()=>{
 for(const f of ['dashboard','settings','plan','errors','stats'])visible(dash[f](),f)
 for(const k of ['book','compare','fn','sheet','practice'])visible(learn.view(k),k)
 for(const k of ['trigger','function','procedure','insert','deleted']){
  if(k!=='deleted')visible(learn.view('academy',k),k)
  for(let lvl=1;lvl<=7;lvl++)visible(train.view('syntax',k,lvl),k)
 }
 for(const k of ['architecture','trigger','transaction','sessions'])visible(sim.view('sim',k),k)
 for(const e of data.exams){
  const r={...e,items:e.items.map(i=>({...i,a:null,score:null})),at:123456789,start:123450000}
  P.exam=r
  for(const j of r.items.keys()){r.n=j;visible(exam.view('take'),e.id)}
  P.reports=[r];visible(exam.view('report',String(r.at)),e.id)
 }
})
test('Offline cache manifest covers all built assets and no sources',()=>{
 const base=new URL('../dist/',import.meta.url),manifest=readFileSync(new URL('sw.js',base),'utf8').split('\n')[0].match(/files=(.*);/)[1]
 const files=JSON.parse(manifest)
 assert.ok(files.includes('index.html')&&files.includes('data/curriculum.js'))
 for(const f of files){assert.ok(existsSync(new URL(f,base)),f);assert.ok(!f.includes('..'))}
 const deployed=readdirSync(base,{recursive:true,withFileTypes:true}).filter(f=>f.isFile()&&f.name!=='sw.js')
 assert.equal(files.length,deployed.length)
})
