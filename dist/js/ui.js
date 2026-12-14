import icons from './icons.js'
import * as course from '../data/curriculum.js'
import {buildTransactions,withTransactions} from '../data/transactions.js'
import {ntbb} from '../data/ntbb-schema.js'
import {drills,papers,decisions} from '../data/ntbb.js'
const transactions=buildTransactions(course.exercises)
const data={...course,transactions,papers,schemas:[ntbb,...course.schemas],
 questions:[...course.questions,...drills,...decisions,...transactions.flatMap(t=>[t.pick,t.write])],
 exams:withTransactions(course.exams,transactions)
}
import {skills,names,levels,restore,key,fresh,normal,record} from './progress.js'
export {data,skills,names,levels,normal}
export const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)]
export const E=s=>String(s??'').replace(/[&<>"']/g,k=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[k])
export const icon=(k,size=19)=>`<svg class="i" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[k]||icons.braces}</svg>`
export const topics=['zap','square-function','workflow','square-plus','book-open']
export const topic=k=>`<span class="tile t${names.indexOf(k)}">${icon(topics[names.indexOf(k)],24)}</span>`
export const button=(title,a,k='',style='',attrs='')=>`<button type="button" class="btn ${style}" data-a="${E(a)}" ${attrs}>${k?icon(k,17):''}${E(title)}</button>`
export const solo=(title,a,k,attrs='')=>`<button type="button" class="solo" title="${E(title)}" aria-label="${E(title)}" data-a="${E(a)}" ${attrs}>${icon(k)}</button>`
export const link=(label,target,style='',k='')=>`<a href="#${E(target)}" class="${style}">${k?icon(k,17):''}${E(label)}</a>`
export const badge=(s,style='')=>`<span class="badge ${style}">${E(s)}</span>`
export const field=(label,input,style='')=>`<label class="field ${style}"><span>${E(label)}</span>${input}</label>`
export const select=(id,list,value,attrs='')=>`<select name="${E(id)}" id="${E(id)}" ${attrs}>${(Array.isArray(list)?list.map((v,i)=>Array.isArray(v)?v:[i,v]):Object.entries(list)).map(([k,v])=>`<option value="${E(k)}" ${String(k)===String(value)?'selected':''}>${E(v)}</option>`).join('')}</select>`
export const page=(title,sub='',buttons='')=>`<div class="title"><div><h1>${E(title)}</h1>${sub?' <p>'+E(sub)+'</p>':''}</div><div class="row">${buttons}</div></div>`
export const note=(msg,style='')=>`<div class="note ${style}">${E(msg)}</div>`
export const meter=n=>`<progress aria-label="Tiến độ" max="100" value="${Math.max(0,Math.min(100,n))}"></progress>`
export const block=(src,title='T-SQL',tools=true)=>`<div class="code"><div class="between"><small>${E(title)}</small><div>${tools?solo('Sao chép','copy','copy')+solo('Tải .sql','download','download'):''}</div></div><pre><code>${E(src)}</code></pre></div>`
export const table=(headers,rows)=>`<div class="scroll"><table><thead><tr>${headers.map(h=>'<th>'+E(h)+'</th>').join('')}</tr></thead><tbody>${rows.length?rows.map(row=>`<tr>${row.map(x=>'<td>'+(x===null?'<em>NULL</em>':E(x))+'</td>').join('')}</tr>`).join(''):`<tr><td colspan="${headers.length}">Không có dòng nào</td></tr>`}</tbody></table></div>`
export const details=(name,content,open=false)=>`<details ${open?'open':''}><summary>${E(name)}</summary><div class="detail">${content}</div></details>`
export const Empty=(title,sub,more='')=>`<section class="box empty">${icon('book-open-check',34)}<h2>${E(title)}</h2><p>${E(sub)}</p>${more}</section>`
export const index=[...data.lessons,...data.questions,...data.exercises,...data.cards,...data.functions,...data.exams,...papers]
export const byID=new Map(index.map(i=>[i.id,i]))
export const find=id=>byID.get(id)
export const url=i=>!i?'home':i.solution?'lab/'+i.id:i.front?'cards/one/'+i.id:i.syntax&&i.dialect?'fn/'+i.id:i.concept?'lesson/'+i.id:i.items?'exams/'+i.id:'quiz/one/'+i.id
export function route(...parts){const s=parts.join('/');if(location.hash==='#'+s)refresh();else location.hash=s}
export function refresh(stay=true){window.dispatchEvent(new CustomEvent('redraw',{detail:stay}))}
export function download(name,src,mime='text/plain'){
 const a=document.createElement('a'),url=URL.createObjectURL(new Blob([mime==='text/plain'?'\ufeff':'',src],{type:mime+';charset=UTF-8'}))
 a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),5000)
}
export async function copy(text){try{await navigator.clipboard.writeText(text);toast('Đã sao chép.')}catch{const t=document.createElement('textarea');t.value=text;document.body.appendChild(t);t.select();const ok=document.execCommand('copy');t.remove();toast(ok?'Đã sao chép.':'Trình duyệt chặn sao chép. Chọn mã và nhấn Ctrl + C.')} }
let notice
export function toast(msg){const e=$('#toast');e.hidden=false;e.textContent=msg;clearTimeout(notice);notice=setTimeout(()=>e.hidden=true,3600)}
export const P=fresh()
let readFailure=false
try{const raw=localStorage.getItem(key);if(raw)Object.assign(P,restore(raw))}catch{readFailure=true}
export function save(){
 if(readFailure){toast('Dữ liệu cũ chưa đọc được. Hãy sao lưu phiên này trước khi thoát.');return false}
 try{const raw=JSON.stringify(P);if(raw.length>4100000)throw Error();localStorage.setItem(key,raw);return true}catch{toast('Không lưu được. Hãy xuất JSON ngay trong Cài đặt.');return false}
}
export function replace(p){
 const raw=JSON.stringify(p)
 if(raw.length>4100000)throw Error('Bản sao lưu quá lớn.')
 localStorage.setItem(key,raw)
 readFailure=false
 Object.assign(P,p)
}
export function submit(item,score,answer,expected,why,kind,assisted){
 record(P,item,score,answer,expected,why,kind,assisted);save()
 if(P.opt.sound)try{const ctx=new AudioContext(),o=ctx.createOscillator(),g=ctx.createGain();o.frequency.value=score===1?660:330;g.gain.setValueAtTime(.03,ctx.currentTime);g.gain.exponentialRampToValueAtTime(.0001,ctx.currentTime+.15);o.connect(g).connect(ctx.destination);o.start();o.stop(ctx.currentTime+.2);o.onended=()=>ctx.close()}catch{}
}
export function bookmark(id){const on=P.bookmarks.includes(id);return solo(on?'Bỏ đánh dấu':'Đánh dấu','star:'+id,on?'bookmark-check':'bookmark',`aria-pressed="${on}"`)}
export const rowLink=(target,title,sub='',k='book-open',end='')=>`<a class="item" href="#${E(target)}">${icon(k)}<div><strong>${E(title)}</strong>${sub?'<small>'+E(sub)+'</small>':''}</div>${end}</a>`
export const bars=(v,k)=>`<div class="skill"><div class="between"><span>${E(skills[k])}</span><b>${v}%</b></div>${meter(v)}</div>`
