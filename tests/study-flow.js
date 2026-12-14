import {chromium} from 'playwright'
import assert from 'node:assert/strict'
import {guides} from '../dist/js/quick.js'
import {find} from '../dist/js/ui.js'

const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH})
const p=await browser.newPage({viewport:{width:1280,height:800}})
p.setDefaultTimeout(6000)
const errors=[]
p.on('pageerror',e=>errors.push(e.message))
p.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
const state=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('dbm-study-v1')))
const go=async (route,selector)=>{
 await p.goto('http://127.0.0.1:4316/#'+route)
 await p.locator(selector).first().waitFor()
}
const click=a=>p.locator('[data-a="'+a+'"]').first().click()
const visible=s=>p.locator(s).first().waitFor()
try{
 for(const [key,g] of Object.entries(guides)){
  await go('quick/'+key,'[data-topic="'+key+'"]')
  for(const i of g.variants.keys()){
   await p.selectOption('#variant',String(i))
   await click('predict:'+g.correct[i])
   await visible('#reason .ok')
   assert.ok((await p.innerText('#reason')).includes(g.why(i)))
  }
 }
 await go('quick/trigger','[data-topic=trigger]')
 await p.click('a[href="#quiz/quick/trigger"]')
 for(const [n,id] of guides.trigger.ids.entries()){
  const q=find(id)
  await p.getByRole('heading',{name:'Câu '+(n+1)+' / 5'}).waitFor()
  const answer=n===0?q.options.find(v=>v!==q.answer):q.answer
  if(q.type==='fill')await p.fill('[name=answer]',answer)
  else await p.getByText(answer,{exact:true}).click()
  if(n===1){
   await p.reload()
   await visible('#responses')
   assert.equal(await p.locator('input:checked').inputValue(),answer)
  }
  await click('checkquiz')
  await click('nextquiz')
 }
 await visible('a[href="#quiz/retry"]')
 assert.deepEqual((await state()).quiz.results,[0,1,1,1,1])
 await p.reload()
 await visible('a[href="#quiz/retry"]')
 assert.equal(await p.locator('#main details').count(),5)
 await p.click('a[href="#quiz/retry"]')
 await visible('#responses')
 assert.deepEqual((await state()).quiz.ids,['qa-154'])
 await p.getByText(find('qa-154').answer,{exact:true}).click()
 await click('checkquiz');await click('nextquiz')
 await visible('#main details')
 assert.equal((await state()).errors[0].left,1)
 await go('errors','.err')
 await click('reviewed:0')
 assert.equal((await state()).errors[0].left,0)
 await go('quiz','#format')
 const previous=(await state()).quiz
 await p.selectOption('#chapter','1')
 await p.selectOption('#skill','trigger')
 await click('startquiz')
 await visible('#toast')
 assert.deepEqual((await state()).quiz,previous)
 await go('cards/skill/trigger','.cardface')
 await p.keyboard.press('Space')
 await visible('[data-a="rate:3"]')
 await p.keyboard.press('3')
 await p.getByText(/Thẻ 2 \//).waitFor()
 const deck=(await state()).study
 await go('cards','#scope')
 p.once('dialog',d=>d.dismiss())
 await click('deck')
 await visible('.cardface')
 assert.deepEqual((await state()).study,deck)
 await go('lesson/lesson-37','#recall')
 await p.fill('#recall','Bảng inserted lưu dữ liệu mới')
 await click('reveal');await click('mark:1')
 await visible('[data-a=again]')
 assert.match(await p.innerText('#toast'),/Đã ghi nhận/)
 await go('lab/trigger-001','.CodeMirror')
 const n=(await state()).events.length
 await p.locator('.CodeMirror').click()
 await p.keyboard.type('SELECT (1;')
 await click('lint')
 await visible('#output .bad')
 await click('theme')
 await click('star:trigger-001')
 await visible('#output .bad')
 assert.equal((await state()).events.length,n)
 await go('syntax/function/2','#trainer')
 for(const [j,w] of ['function','returns','return'].entries())await p.locator('[name=slot]').nth(j).fill(w)
 await click('syntax-check');await visible('#syntax-result .ok')
 await p.locator('[name=slot]').first().fill('wrong')
 assert.equal(await p.locator('#syntax-result .ok').count(),0)
 await click('reset-syntax')
 assert.equal(await p.locator('[name=slot]').first().inputValue(),'')
 await go('home','.shortcuts')
 await p.keyboard.press('Control+k')
 await p.fill('#query','thu tuc')
 await visible('#matches a')
 await p.keyboard.press('Escape')
 await p.evaluate(async()=>{await navigator.serviceWorker.ready})
 await p.context().setOffline(true)
 await p.reload()
 await visible('.shortcuts')
 await go('quick/insert','[data-topic=insert]')
 await p.context().setOffline(false)
 for(const width of [320,390,768,1024,1440]){
  await p.setViewportSize({width,height:844})
  for(const [path,sel] of Object.entries({home:'.shortcuts','quick/function':'[data-topic=function]',book:'.grid','academy/trigger':'.exercise','syntax/trigger/3':'#trainer',settings:'#prefs',lab:'.CodeMirror',exams:'#main details',errors:'.err'})){
   await go(path,sel)
   assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),width+'px '+path)
  }
 }
 assert.deepEqual(errors,[])
 console.log('E2E passed · guided study, retry, recall, cards, SQL hints, syntax, offline, five viewport widths')
}finally{await browser.close()}
