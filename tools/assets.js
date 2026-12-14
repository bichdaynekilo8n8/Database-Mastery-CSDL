import {Resvg} from "@resvg/resvg-js"
import {copyFileSync as cp,readFileSync as read,writeFileSync as write,readdirSync} from 'node:fs'
import {createHash} from 'node:crypto'
const dir='dist/lib/', base='node_modules/'
for(const name of ['lib/codemirror.js','lib/codemirror.css','mode/sql/sql.js','addon/hint/show-hint.js','addon/hint/show-hint.css','addon/hint/sql-hint.js','addon/edit/matchbrackets.js'])cp(base+'codemirror/'+name,dir+name.split('/').at(-1))
for(const font of ['inter','jetbrains-mono'])for(const section of ['latin','vietnamese','latin-ext'])cp(base+'@fontsource-variable/'+font+'/files/'+font+'-'+section+'-wght-normal.woff2',dir+font+'-'+section+'.woff2')
write(dir+'LICENSES.txt',['codemirror','lucide-static','@fontsource-variable/inter','@fontsource-variable/jetbrains-mono'].map(p=>p+'\n'+read(base+p+'/LICENSE','utf8')).join('\n\n\n'))
const icons='database house book-open zap square-function workflow layers square-plus terminal square-terminal copy copy-check gallery-vertical-end library list-checks clipboard-list clipboard-check notebook-pen notebook-tabs chart-no-axes-column chart-column settings search moon sun menu maximize minimize timer clock alarm-clock flame check x download upload triangle-alert rotate-ccw bookmark bookmark-check circle-check circle-x chevron-down chevron-right chevron-left play file-text calendar calendar-days target graduation-cap panels-top-left files folder-code shuffle refresh-cw brain eye eye-off lightbulb trophy keyboard panel-left-close panel-left-open laptop pause save printer list-filter list-ordered triangle ruler boxes table-2 rows-3 columns-2 code-xml braces bolt list-restart list-x book-marked notebook-text book-open-check book-text circle-dot history tags pencil sticky-note message-circle square-pen send puzzle user-round circle-play badge-check database-zap flask-conical file-code-2 binary wand sparkles mouse-pointer-click line-squiggle lock lock-open server folder lock-keyhole messages-square minus plus grid-2x2 grid-3x3 highlighter rotate-cw text-search'.split(' ')
const obj={}
for(const icon of icons){try{obj[icon]=read(base+'lucide-static/icons/'+icon+'.svg','utf8').split('>\n').slice(2).join('>\n').split('</svg>')[0].trim()}catch{console.warn('not included:',icon)}}
write('dist/js/icons.js','export default '+JSON.stringify(obj)+';\n')
for(const width of [192,512]) write("dist/logo"+width+".png",new Resvg(read("dist/logo.svg"),{fitTo:{mode:"width",value:width}}).render().asPng())
const files=readdirSync('dist',{recursive:true,withFileTypes:true}).filter(f=>f.isFile()&&f.name!=='sw.js').map(f=>(f.parentPath+'/'+f.name).replaceAll('\\','/').slice(5)).sort()
const sw=read('tools/sw.js','utf8')
const hash=createHash('sha256').update(sw)
for(const f of files)hash.update(f).update(read('dist/'+f))
write('dist/sw.js','const key="dbm-'+hash.digest('hex').slice(0,16)+'",files='+JSON.stringify(files)+';\n'+sw)
