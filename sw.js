const prefix="slope-notes-"+self.registration.scope+"-";
const version=prefix+"5";
const base=new URL("./",self.location.href);
const files=["index.html","style.css","content.js","plans.js","warmups.js","groups.js","app.js","peaks.svg","icon-192.png","icon-512.png","app.webmanifest"].map(s=>new URL(s,base).href);
self.addEventListener("install",event=>event.waitUntil((async()=>{
 const cache=await caches.open(version);
 await cache.addAll(files.map(url=>new Request(url,{cache:"reload"})));
 await self.skipWaiting();
})()));
self.addEventListener("activate",event=>event.waitUntil((async()=>{
 const old=(await caches.keys()).filter(k=>k.startsWith(prefix)&&k!==version);
 await Promise.all(old.map(k=>caches.delete(k)));
 await self.clients.claim();
})()));
self.addEventListener("message",event=>{
 if(event.data!=="verify")return;
 event.waitUntil((async()=>{
  const c=await caches.open(version);
  event.ports[0].postMessage((await Promise.all(files.map(url=>c.match(url)))).every(Boolean));
 })());
});
self.addEventListener("fetch",event=>{
 if(event.request.method!=="GET")return;
 const url=new URL(event.request.url);
 url.search="";url.hash="";
 const key=url.href===base.href?files[0]:url.href;
 if(!files.includes(key))return;
 event.respondWith((async()=>{
  const c=await caches.open(version);
  const saved=await c.match(key);
  if(saved)return saved;
  const res=await fetch(event.request);
  if(res.ok)await c.put(key,res.clone());
  return res;
 })());
});
