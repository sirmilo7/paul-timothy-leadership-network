// Paul-Timothy Leadership Network: offline support for the game apps
const CACHE='ptln-games-v6';
const CORE=['app.html','app-mode.js','games.webmanifest','icon-games-192.png','icon-games-512.png','icon-games-maskable-512.png','privacy.html','fonts.css','baloo2.woff2','nunito.woff2','figtree.woff2','youngserif.woff2','play.html','steps-of-faith.html','akosua-wondering.html','akosua-wondering-fr.html','akosua-wondering-es.html','index.html',
 'strings.js','i18n.js','lof-data.js','sof-data.js','verses.js','favicon.png','emblem-white.png',
 'icon-ladders-192.png','icon-ladders-512.png','icon-steps-192.png','icon-steps-512.png','icon-akosua-192.png','icon-akosua-512.png',
 'ladders.webmanifest','steps.webmanifest','akosua.webmanifest'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET')return;
 const u=new URL(r.url);
 const fonts=u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com';
 if(u.origin!==location.origin&&!fonts)return; // online play (Firebase) always uses the network
 if(r.mode==='navigate'){ // pages: newest version when online, saved copy when offline
  e.respondWith(fetch(r).then(res=>{const c=res.clone();caches.open(CACHE).then(x=>x.put(r,c));return res;})
   .catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('index.html'))));
  return;}
 e.respondWith(caches.match(r).then(m=>{
  const net=fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const c=res.clone();caches.open(CACHE).then(x=>x.put(r,c));}return res;}).catch(()=>m);
  return m||net;}));
});
