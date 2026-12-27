/* Phuc vu app khi khong co mang. Vo app nam trong kho 'vo-<ban>', tranh va giong nam trong kho 'goi' (cac goi ~2 MB, xem goi.js) */
importScripts('goi.js');
const BAN='2-0ac6258864',VO=["./", "ds_giong.js", "ds_tranh.js", "du_lieu.js", "giong_viet.js", "goi.js", "huou_nai.css", "huou_nai.js", "index.html", "nhan_vat.js", "noi_dung12.js", "tai.js", "tranh_them.js", "truyen.js", "ve.html", "co_bac.webp", "co_nam.webp", "font.woff2", "bieu_tuong_180.png", "bieu_tuong_192.png", "bieu_tuong_512.png"],goc=new URL('./',self.location).pathname;
const KIEU={webp:'image/webp',mp3:'audio/mpeg'};
self.addEventListener('install',e=>e.waitUntil(caches.open('vo-'+BAN).then(c=>c.addAll(VO.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('vo-')&&k!=='vo-'+BAN).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||!u.pathname.startsWith(goc))return;
 const f=decodeURIComponent(u.pathname.slice(goc.length))||'index.html',v=GOI.tep[f];
 if(v)return e.respondWith((async()=>{const g='goi/'+GOI.goi[v[0]][0],c=await caches.open('goi');let r=await c.match(g);if(!r){r=await fetch(g);if(!r.ok)return r;await c.put(g,r.clone())}
  return new Response((await r.blob()).slice(v[1],v[1]+v[2],KIEU[f.split('.').pop()]),{headers:{'Content-Type':KIEU[f.split('.').pop()],'Content-Length':String(v[2])}})})());
 if(f.startsWith('goi/'))return;
 e.respondWith(caches.open('vo-'+BAN).then(c=>c.match(f,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
