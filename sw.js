const C='blockverse-v7';
const CORE=['./','./index.html','./three.min.js','./manifest.webmanifest','./icon-192.png','./icon-512.png','./three-extra.js','./robot.json','./bark.jpg','./bark_n.jpg','./brick.jpg','./brick_b.jpg','./dirt.jpg','./grass.jpg','./grass_n.jpg','./lava.jpg','./rock.jpg','./rock_n.jpg','./sand.jpg','./sand_n.jpg','./water_n.jpg','./wood.jpg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const u=new URL(e.request.url);if(u.hostname.endsWith('peerjs.com'))return;
  const put=r=>{if(r&&(r.ok||r.type==='opaque')){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}return r};
  if(e.request.mode==='navigate'||u.pathname.endsWith('.html')||u.pathname.endsWith('/')){e.respondWith(fetch(e.request).then(put).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(h=>h||caches.match('./index.html'))));return}
  e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(hit=>{const net=fetch(e.request).then(put).catch(()=>hit);return hit||net}))});
