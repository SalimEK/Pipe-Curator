// © 2019–2026 Salim El Khoury. All rights reserved. See LICENSE. Third-party rights reserved.
const key='pipe-curator-17'
const url=path=>new URL(path,self.location.href).href
const home=url('./'), script=url('./app.js'), manifest=url('./curator.webmanifest')
const desk=url('./desk.js'),atlas=url('./atlas.js'),excel=url('./exceljs.min.js')
const assets=[home,script,manifest,desk,atlas,excel]
async function verified(path,res){
 if(!res.ok||res.redirected||res.type==='opaque')return false
 let body=await res.clone().text()
 if(path===home)return body.includes('id=stats')&&body.includes('src="./app.js"')
 if(path===script)return body.includes('pc2-local')&&body.includes('function show(')&&!body.trimStart().startsWith('<')
 if(path===desk)return body.includes('function lotEditor(')
 if(path===atlas)return body.startsWith('const atlas=')
 if(path===excel)return body.includes('ExcelJS')
 return body.includes('start_url')
}
async function install(){
 let c=await caches.open(key)
 await Promise.all(assets.map(async path=>{
  let res=await fetch(path,{cache:'no-store',credentials:'same-origin'}).catch(err=>{if(path!==manifest)throw err})
  if(!res)return
  if(!await verified(path,res)){if(path===manifest)return;throw Error('App file unavailable')}
  await c.put(path,res)
 }))
 await self.skipWaiting()
}
self.oninstall=e=>e.waitUntil(install())
self.onactivate=e=>e.waitUntil(self.clients.claim())
async function serve(path,req){
 try{
 let c=await caches.open(key)
 let saved=await c.match(path,{ignoreVary:true})
 if(saved)return saved
 }catch{}
 try{
 let res=await fetch(req)
 if(await verified(path,res)){
 try{await (await caches.open(key)).put(path,res.clone())}catch{}
 }
 return res
 }catch{
 return new Response('Reconnect and reopen Pipe Curator to finish offline setup. Keep your website data.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}})
 }
}
self.onfetch=e=>{
 let req=e.request,u=new URL(req.url)
 if(req.method!=='GET'||u.origin!==self.location.origin)return
 let path=u.origin+u.pathname
 if(req.mode==='navigate'&&[url('./index.html'),url('./pipe-curator.html')].includes(path))path=home
 if(assets.includes(path))e.respondWith(serve(path,req))
}
self.onmessage=e=>{
 if(e.data!=='psa-check'||!e.ports[0])return
 e.waitUntil((async()=>{
 let ready=false
 try{
 let c=await caches.open(key)
 for(let path of [home,script,desk,atlas,excel]){
 let saved=await c.match(path,{ignoreVary:true})
 if(!saved||!await verified(path,saved)){
 let fresh=await fetch(path,{cache:'no-store'})
 if(!await verified(path,fresh))throw Error()
 await c.put(path,fresh)
 }}
 ready=true
 }catch{}
 e.ports[0].postMessage(ready)
 })())
}
