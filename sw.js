/* منصة «فيزيائي» — تصميم وإعداد: المعلم سليمان بن سالم العامري © 2026 */
const V='phy-v43';
/* صوت الأفلام في مخزن مستقل لا يُمسح مع كل تحديث؛ رقم ?v= في الرابط يتغير إذا أُعيد التسجيل */
const AU='phy-audio';
const FILES=['./','index.html','manifest.webmanifest','css/app.css','css/paper.css','js/content-g9.js','js/content-g9-2.js','js/content-g10.js','js/content-g10-2.js','js/content-g11.js','js/content-g11-2.js','js/content-g12.js','js/content-g12-2.js','js/videos.js','js/frac.js','js/life.js','js/illus.js','js/illus9.js','js/illus2.js','js/labs.js','js/labs9.js','js/labs2.js','js/assess.js','js/bank-g9.js','js/bank-g10.js','js/bank-g11.js','js/bank-g12.js','js/games.js','js/cheer.js','js/deck.js','js/deck9.js','js/deck1112.js','js/show.js','js/voice.js','js/film.js','js/films.js','js/films9.js','js/films12.js','js/films11.js','js/laws.js','js/gen.js','js/drill.js','js/paper.js','js/marks.js','js/level.js','js/count.js','js/fun.js','js/app.js','fonts/cairo-ar.woff2','fonts/cairo-lat.woff2','icons/fa-192.png','icons/fa-512.png','icons/fa-maskable-512.png','icons/fa-apple-180.png',...Array.from({length:21},(_,i)=>`assets/maps10/m-${String(i+1).padStart(2,'0')}.webp`)];
/* صور بنك الأسئلة تُحفظ تلقائيًا عند فتحها أول مرة */
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(FILES.map(f=>fetch(new Request(f,{cache:'reload'})).then(r=>r.ok&&c.put(f,r)).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V&&x!==AU).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
/* الشبكة أولًا (لتصل التحديثات فورًا)، والنسخة المحفوظة عند انقطاع الإنترنت */
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||new URL(q.url).origin!==location.origin)return;
 if(/\/audio\/[^/]+\.mp3$/.test(new URL(q.url).pathname)){e.respondWith(caches.open(AU).then(c=>c.match(q).then(r=>r||fetch(q).then(res=>{if(res.status===200)c.put(q,res.clone()).catch(()=>{});return res}).catch(()=>c.match(q,{ignoreSearch:true}).then(r=>r||Response.error())))));return}
 e.respondWith(fetch(q,{cache:'no-cache'}).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(q,cp))}return res})
  .catch(()=>caches.match(q,{ignoreSearch:true}).then(r=>r||(q.mode==='navigate'?caches.match('index.html'):Response.error()))))});
