const prefix="slope-notes-"+self.registration.scope+"-";
const release=9;
const version=prefix+release;
const base=new URL("./",self.location.href);
const files=["index.html","style.css","content.js","plans.js","warmups.js","groups.js","coaching.js","app.js","peaks.svg","icon-192.png","icon-512.png","app.webmanifest"].map(s=>new URL(s,base).href);
self.addEventListener("install",event=>event.waitUntil((async()=>{
 const cache=await caches.open(version);
 // A fresh URL per release also avoids stale files at the hosting edge.
 await Promise.all(files.map(async url=>{
  const response=await fetch(url+"?release="+release,{cache:"no-store"});
  if(!response.ok)throw Error("Could not download "+url);
  if(url===files[0]&&!(await response.clone().text()).includes('<span id="version">v'+release+'</span>'))
   throw Error("Mismatched release");
  await cache.put(url,response);
 }));
 await self.skipWaiting();
})()));
self.addEventListener("activate",event=>event.waitUntil((async()=>{
 const old=(await caches.keys()).filter(k=>k.startsWith(prefix)&&k!==version);
 await Promise.all(old.map(k=>caches.delete(k)));
 await self.clients.claim();
})()));
self.addEventListener("message",event=>{
 if(event.data!=="verify"&&event.data!=="installed")return;
 event.waitUntil((async()=>{
  const c=await caches.open(version);
  const ready=(await Promise.all(files.map(url=>c.match(url)))).every(Boolean);
  event.ports[0].postMessage(event.data==="verify"?ready:{ready,release});
 })());
});
self.addEventListener("fetch",event=>{
 if(event.request.method!=="GET")return;
 const url=new URL(event.request.url);
 // A manual check must never report an offline cache hit as the live release.
 if(url.searchParams.has("check-update"))return;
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
