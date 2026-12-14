import {exercises,gradingCases,schemas} from './practice.mjs';
import {writeFileSync,mkdirSync} from 'node:fs';
const groups=Object.groupBy(exercises,e=>e.skill), expected={trigger:70,function:50,procedure:50,insert:40}, unique=new Set();
for(const [k,v] of Object.entries(expected)) if(groups[k].length<v)throw new Error('Missing '+k);
const grading=gradingCases();
for(const e of exercises){
 if(unique.has(e.id)||!schemas.some(s=>s.id===e.schema)||!grading[e.id]?.length||e.tests.length<1||e.solution.length<20)throw new Error(e.id);
 unique.add(e.id);
}
writeFileSync(new URL('../dist/data/practice.js',import.meta.url),"// Generated with node authoring/build-practice.mjs. Hidden cases intentionally excluded.\nexport {schemas} from './schemas.js';\nexport const exercises = "+JSON.stringify(exercises,null,2)+";\n");
writeFileSync(new URL('../backend/hidden.json',import.meta.url),JSON.stringify(grading,null,2)+'\n');
const folder=new URL('../backend/sql/',import.meta.url);mkdirSync(folder,{recursive:true});
for(const s of schemas)writeFileSync(new URL(s.id+'.sql',folder),'-- '+s.title+' — chỉ chạy trên cơ sở dữ liệu thực hành trống.\n'+s.sql+'\n');
console.log(JSON.stringify({exercises:exercises.length,categories:Object.fromEntries(Object.entries(groups).map(([k,v])=>[k,v.length])),publicTests:exercises.reduce((n,e)=>n+e.tests.length,0),privateTests:Object.values(grading).reduce((n,a)=>n+a.length,0),schemas:schemas.length}));
