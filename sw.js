const key="dbm-1af36855a3f8c7be",files=["data/curriculum.js","data/ntbb-schema.js","data/ntbb.js","data/practice.js","data/schemas.js","data/transactions.js","hero.svg","index.html","js/dashboard.js","js/exam.js","js/icons.js","js/lab.js","js/learn.js","js/main.js","js/ntbb.js","js/progress.js","js/quick.js","js/sim.js","js/train.js","js/transactions.js","js/ui.js","lib/LICENSES.txt","lib/codemirror.css","lib/codemirror.js","lib/inter-latin-ext.woff2","lib/inter-latin.woff2","lib/inter-vietnamese.woff2","lib/jetbrains-mono-latin-ext.woff2","lib/jetbrains-mono-latin.woff2","lib/jetbrains-mono-vietnamese.woff2","lib/matchbrackets.js","lib/show-hint.css","lib/show-hint.js","lib/sql-hint.js","lib/sql.js","logo.svg","logo192.png","logo512.png","manifest.webmanifest","styles.css"];
const paths=new Set(files.map(f=>new URL(f,self.registration.scope).href))
self.addEventListener('install',event=>event.waitUntil((async()=>{
  const cache=await caches.open(key)
  await cache.addAll(files.map(f=>new Request(new URL(f,self.registration.scope),{cache:'reload'})))
  await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  await Promise.all((await caches.keys()).filter(x=>x.startsWith('dbm-')&&x!==key).map(x=>caches.delete(x)))
  await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
  const {request}=event, u=new URL(request.url)
  if(request.method!=='GET'||!u.href.startsWith(self.registration.scope))return
  // Hash routes share the same cached document, including after an offline reload.
  u.hash=''
  if(request.mode==='navigate'&&u.search!=='?nocache')u.search=''
  if(u.href===self.registration.scope)u.pathname+='index.html'
  if(!paths.has(u.href))return
  const cached=()=>caches.open(key).then(c=>c.match(u.href))
  // Prefer fresh entry points and lesson data after a course update. Never cache API responses.
  if(/\.(?:js|css|html)$/.test(u.pathname)){
    event.respondWith(fetch(request,{cache:'no-cache'}).then(async r=>{
      if(!r.ok)return (await cached())||r
      if(!r.redirected){
        try{const c=await caches.open(key);await c.put(u.href,r.clone())}catch{/* Keep the network response if storage is full. */}
      }
      return r
    }).catch(()=>cached()))
  }else event.respondWith(cached().then(hit=>hit||fetch(request)))
})
