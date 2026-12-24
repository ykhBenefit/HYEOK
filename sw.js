// FIT5. Cache only validated app pages and public interface assets.
// All workout records stay in the original IndexedDB database.
const BUILD='2.4.0', CACHE='fit5-hyeok-v'+BUILD;
const BASE=new URL('./',self.location.href);
const INDEX=new URL('index.html',BASE).href;
const FILES=['icon-192.png','icon-512.png','fit5.webp','pretendard.woff2','manifest.webmanifest'].map(p=>new URL(p,BASE).href);
const htmlOK=async r=>r.ok&&!r.redirected&&/text\/html/i.test(r.headers.get('content-type')||'')&&
 (await r.clone().text()).includes('<meta name="fit5-build" content="'+BUILD+'">');
self.addEventListener('install',ev=>ev.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 const r=await fetch(BASE.href+'?fit5='+BUILD,{cache:'no-store',redirect:'error'});
 if(!await htmlOK(r))throw Error('FIT5 shell unavailable');
 await cache.put(INDEX,r);
 await Promise.allSettled(FILES.map(async url=>{
  const res=await fetch(url,{cache:'reload',redirect:'error'});
  if(res.ok&&!/text\/html/i.test(res.headers.get('content-type')||''))await cache.put(url,res)
 }));
 await self.skipWaiting()
})()));
self.addEventListener('activate',ev=>ev.waitUntil((async()=>{
 await self.clients.claim();
 for(const k of await caches.keys())if(k==='fit5-offline-v2.2'||(k.startsWith('fit5-hyeok-v')&&k!==CACHE))await caches.delete(k)
})()));
async function page(request){
 try{
  const res=await fetch(request,{cache:'no-store'});
  if(res.status>=500)throw Error('Server unavailable');
  if(await htmlOK(res)){
   try{const cache=await caches.open(CACHE);await cache.put(INDEX,res.clone())}catch{}
  }
  return res
 }catch{
  const cache=await caches.open(CACHE);
  return (await cache.match(INDEX))||Response.error()
 }
}
self.addEventListener('fetch',ev=>{
 const req=ev.request,url=new URL(req.url);
 if(req.method!=='GET'||url.origin!==BASE.origin)return;
 if(req.mode==='navigate'&&[BASE.pathname,new URL(INDEX).pathname].includes(url.pathname)){
  ev.respondWith(page(req));return
 }
 if(FILES.includes(url.href))ev.respondWith(caches.open(CACHE).then(c=>c.match(req)).then(found=>found||fetch(req)))
});

// Open FIT5 when the user taps a rest-finished notification.
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(clients=>{const match=clients.find(c=>c.url.startsWith(self.registration.scope));return match?match.focus():self.clients.openWindow('./')}))});
