// © 2019–2026 Salim El Khoury. All rights reserved. See LICENSE. Third-party rights reserved.
const releaseBuild=20
const key='pipe-curator-'+releaseBuild
const url=path=>new URL(path,self.location.href).href
const home=url('./'), script=url('./app.js'), manifest=url('./curator.webmanifest')
const desk=url('./desk.js'),atlas=url('./atlas.js'),excel=url('./exceljs.min.js')
const assets=[home,script,manifest,desk,atlas,excel]
// A new worker may take control, but serve the last user-selected files
// across restarts until a user explicitly applies this release.
const selection=url('./.installed-build')
async function chosen(){
 const entry=await (await caches.open('pipe-curator-selection')).match(selection)
 return entry?Number(await entry.text()):0
}
async function selectRelease(){
 const staged=await caches.open(key)
 for(const path of assets){
  if(!await verified(path,await staged.match(path)))throw Error('Incomplete build')
 }
 await (await caches.open('pipe-curator-selection')).put(selection,new Response(String(releaseBuild)))
}
async function activeCache(){
 const number=await chosen()
 return caches.open('pipe-curator-'+(number||releaseBuild))
}
async function verified(path,res,build=releaseBuild){
 if(!res||!res.ok||res.redirected||res.type==='opaque')return false
 let body=await res.clone().text()
 if(path===home)return body.includes('id=stats')&&body.includes('src="./app.js"')
 if(path===script)return body.includes('const installedBuild='+build+'\n')&&body.includes('pc2-local')&&body.includes('function show(')&&!body.trimStart().startsWith('<')
 if(path===desk)return body.includes('function lotEditor(')
 if(path===atlas)return body.startsWith('const atlas=')
 if(path===excel)return body.includes('ExcelJS')
 return body.includes('start_url')
}
async function install(){
 let c=await caches.open(key)
 await Promise.all(assets.map(async path=>{
  let res=await fetch(path,{cache:'no-store',credentials:'same-origin'})
  if(!await verified(path,res)){throw Error('App file unavailable')}
  await c.put(path,res)
 }))
 await self.skipWaiting()
}
self.oninstall=e=>e.waitUntil(install())
self.onactivate=e=>e.waitUntil((async()=>{
 // Bootstrap only for first installs and legacy clients without updater support.
 if(!await chosen())await selectRelease()
 await self.clients.claim()
})())
async function serve(path,req){
 try{
  const c=await activeCache()
  const saved=await c.match(path,{ignoreVary:true})
  if(saved)return saved
  if(await chosen()===releaseBuild){
   const res=await fetch(req,{cache:'no-store'})
   if(await verified(path,res)){
    await c.put(path,res.clone())
    return res
   }
  }
 }catch{}
 return new Response('Reconnect and reopen Pipe Curator. Keep your website data.',{status:503})
}
self.onfetch=e=>{
 let req=e.request,u=new URL(req.url)
 if(req.method!=='GET'||u.origin!==self.location.origin)return
 let path=u.origin+u.pathname
 if(req.mode==='navigate'&&[url('./index.html'),url('./pipe-curator.html')].includes(path))path=home
 if(assets.includes(path))e.respondWith(serve(path,req))
}
self.onmessage=e=>{
 if(e.data==='pc-build'){e.ports[0]?.postMessage(releaseBuild);return}
 if(!e.ports[0])return
 e.waitUntil((async()=>{
  let ok=false
  try{
   if(e.data?.type==='pc-apply'&&e.data.build===releaseBuild){
    await selectRelease()
    ok=true
   }else if(e.data==='psa-check'){
    const c=await activeCache()
    const number=await chosen()
    ok=true
    for(const path of assets){
     if(!await verified(path,await c.match(path),number)){ok=false;break}
    }
   }
  }catch{}
  e.ports[0].postMessage(ok)
 })())
}
