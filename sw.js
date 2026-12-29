// Huyen Khong: co mang thi lay ban moi nhat, mat mang thi dung ban da luu
const TEN='huyenkhong',TEP=['./','index.html','icon.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(TEN).then(c=>Promise.all(TEP.map(u=>fetch(u,{cache:'reload'}).then(r=>{if(r.ok)return c.put(u,r);if(u==='./')throw new Error(u);})))));});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  const trang=r.mode==='navigate',khoa=trang?'./':r;
  e.respondWith((async()=>{const c=await caches.open(TEN),cu=await c.match(khoa,{ignoreSearch:true}),mang=fetch(trang?'./':r.url,{cache:'no-cache'}).then(async x=>{if(x.ok)await c.put(khoa,x.clone());return x;});
    if(!cu)return mang;e.waitUntil(mang.catch(()=>{}));
    return Promise.race([mang.then(x=>x.ok?x:cu,()=>cu),new Promise(k=>setTimeout(()=>k(cu),6000))]);})());});
