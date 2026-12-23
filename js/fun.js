/* التشويق: الرتب، سلسلة الأيام، تحدّي اليوم، الأوسمة، ومؤثرات الإجابة — تصميم وإعداد: المعلم سليمان بن سالم العامري © 2026
   البيانات في S.fun = {d آخر يوم نشاط، st السلسلة، bs أفضل سلسلة، dc {اليوم: نتيجة التحدي}، b {الوسام: وقت الحصول}، lv آخر رتبة، cb أطول تتابع، snd الصوت} */
window.FUN=(()=>{
let A=null,combo=0;
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
/* ---------- الرتب ---------- */
const RANKS=[[0,'مبتدئ فضولي','🔭'],[60,'مستكشف','🧭'],[160,'ملاحظ دقيق','🔍'],[320,'مجرّب','🧪'],[550,'باحث صغير','📐'],[850,'محلّل','📊'],[1250,'مخترع','💡'],[1750,'مهندس','⚙️'],[2400,'فيزيائي ناشئ','⚛️'],[3200,'فيزيائي','🧲'],[4200,'عالم','🔬'],[5500,'عالم متميز','🛰️'],[7200,'عبقري','🌌'],[9500,'أسطورة الفيزياء','🏆']];
function rank(xp){let i=0;while(i+1<RANKS.length&&xp>=RANKS[i+1][0])i++;const [lo,t,e]=RANKS[i],nx=RANKS[i+1];return{i,lv:i+1,t,e,lo,hi:nx?nx[0]:null,next:nx&&nx[1],p:nx?Math.min(100,Math.round((xp-lo)/(nx[0]-lo)*100)):100}}
/* ---------- الأيام ---------- */
const day=(t=new Date())=>`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,'0')}-${String(t.getDate()).padStart(2,'0')}`;
const dayDiff=(a,b)=>Math.round((new Date(b+'T12:00')-new Date(a+'T12:00'))/864e5);
const F=()=>{const S=A.S;if(!S.fun||typeof S.fun!=='object')S.fun={};const f=S.fun;f.dc=f.dc&&typeof f.dc==='object'?f.dc:{};f.b=f.b&&typeof f.b==='object'?f.b:{};if(f.snd===undefined)f.snd=1;return f};
/* السلسلة الحالية: تنقطع إن مضى أكثر من يوم دون نشاط */
const streak=()=>{const f=F();return f.d&&dayDiff(f.d,day())<=1?(f.st||0):0};
/* ---------- الأوسمة ---------- */
const nLes=S=>Object.keys(S.les).length,gold=S=>Object.values(S.les).filter(r=>r.q>=90).length,full=S=>Object.values(S.les).filter(r=>Object.keys(r.v).length>=6).length,labs=S=>Object.values(S.les).filter(r=>r.v.lab).length;
const BADGES=[
 ['start','🚀','الانطلاقة','ابدأ أول درس',S=>nLes(S)>=1],
 ['full','🎯','الدرس الكامل','أكمل خطوات الدرس الست',S=>full(S)>=1],
 ['l10','📚','قارئ نهم','ابدأ ١٠ دروس',S=>nLes(S)>=10],
 ['l40','🗺️','رحّالة المعرفة','ابدأ ٤٠ درسًا',S=>nLes(S)>=40],
 ['gold','⭐','النجمة الذهبية','احصل على ٩٠٪ في تمارين درس',S=>gold(S)>=1],
 ['gold10','🌟','مجرة النجوم','٩٠٪ في تمارين ١٠ دروس',S=>gold(S)>=10],
 ['lab5','🧪','عالم المختبر','افتح مختبرات ٥ دروس',S=>labs(S)>=5],
 ['test','✅','اجتياز الاختبار','٨٠٪ في اختبار قصير',S=>Object.values(S.tests).some(v=>v>=80)],
 ['final','🎓','جاهز للامتحان','٧٠٪ في اختبار نهائي تجريبي',S=>Object.values(S.finals).some(v=>v>=70)],
 ['combo10','🔥','سلسلة نارية','١٠ إجابات صحيحة متتالية',S=>(S.fun.cb||0)>=10],
 ['st3','📅','ثلاثة أيام','ادرس ٣ أيام متتالية',S=>(S.fun.bs||0)>=3],
 ['st7','🗓️','أسبوع كامل','ادرس ٧ أيام متتالية',S=>(S.fun.bs||0)>=7],
 ['daily5','⚡','صائد التحديات','أنجز تحدّي اليوم ٥ مرات',S=>Object.keys(S.fun.dc).length>=5],
 ['xp1000','💎','ألف نقطة','اجمع ١٠٠٠ نقطة',S=>S.xp>=1000]];
/* ---------- الصوت (يُولَّد في المتصفح، دون ملفات) ---------- */
let AC=null;
function tone(seq){const f=F();if(!f.snd)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();const t0=AC.currentTime;
 seq.forEach(([hz,at,len,vol=.07,type='sine'])=>{const o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.value=hz;g.gain.setValueAtTime(0,t0+at);g.gain.linearRampToValueAtTime(vol,t0+at+.01);g.gain.exponentialRampToValueAtTime(.0001,t0+at+len);o.connect(g).connect(AC.destination);o.start(t0+at);o.stop(t0+at+len+.02)})}catch(e){}}
const SND={ok:()=>tone([[660,0,.12],[990,.07,.18]]),no:()=>tone([[220,0,.18,.05,'triangle']]),combo:n=>tone([[523*Math.pow(2,Math.min(n,12)/12),0,.1],[784*Math.pow(2,Math.min(n,12)/12),.06,.16]]),
 win:()=>tone([[523,0,.15],[659,.1,.15],[784,.2,.15],[1047,.3,.35]]),badge:()=>tone([[880,0,.12],[1175,.09,.12],[1568,.18,.3]])};
/* ---------- قصاصات الاحتفال ---------- */
function confetti(n=90){if(calm())return;const c=document.createElement('canvas');c.className='fx-confetti';c.setAttribute('aria-hidden','true');document.body.append(c);
 const dpr=Math.min(2,devicePixelRatio||1),W=innerWidth,H=innerHeight;c.width=W*dpr;c.height=H*dpr;const x=c.getContext('2d');x.scale(dpr,dpr);
 const COL=['#0284c7','#7c3aed','#f59e0b','#16a34a','#e11d48','#06b6d4'];
 const P=Array.from({length:n},()=>({x:W*(.2+Math.random()*.6),y:H*.35,vx:(Math.random()-.5)*9,vy:-6-Math.random()*8,r:Math.random()*6.3,vr:(Math.random()-.5)*.3,w:6+Math.random()*6,h:8+Math.random()*8,c:COL[Math.random()*COL.length|0]}));
 const t0=performance.now();const step=t=>{const k=(t-t0)/1600;x.clearRect(0,0,W,H);P.forEach(p=>{p.vy+=.28;p.vx*=.99;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;x.save();x.globalAlpha=Math.max(0,1-k*k);x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;x.fillRect(-p.w/2,-p.h/2,p.w,p.h);x.restore()});
  if(k<1)requestAnimationFrame(step);else c.remove()};requestAnimationFrame(step)}
/* نقاط تطفو من مكان الإجابة */
function floatXP(el,txt){if(!el)return;const r=el.getBoundingClientRect(),s=document.createElement('span');s.className='fx-float';s.textContent=txt;s.style.left=(r.left+r.width/2)+'px';s.style.top=(r.top+8)+'px';document.body.append(s);setTimeout(()=>s.remove(),1000)}
/* شريط التتابع */
function comboBadge(n){let b=document.getElementById('fxcombo');if(!b){b=document.createElement('div');b.id='fxcombo';b.className='fx-combo';b.setAttribute('role','status');document.body.append(b)}
 b.innerHTML=`<span>🔥</span><b>${A.ar(n)}</b> إجابات صحيحة متتالية`;b.classList.remove('show');void b.offsetWidth;b.classList.add('show');clearTimeout(b.h);b.h=setTimeout(()=>b.classList.remove('show'),1600)}
/* ---------- نافذة الاحتفال (رتبة جديدة أو وسام) ---------- */
let queue=[],open=false;
function celebrate(o){queue.push(o);if(!open)nextCel()}
function nextCel(){const o=queue.shift();if(!o){open=false;return}open=true;const d=document.createElement('dialog');d.className='dlg fx-cel';
 d.innerHTML=`<div class="fx-medal" aria-hidden="true">${o.e}</div><small>${o.k}</small><h3>${o.t}</h3><p>${o.d}</p>${o.bar!=null?`<div class="meter"><i style="width:${o.bar}%"></i></div><p class="note">${o.sub||''}</p>`:''}<button class="btn" type="button">رائع!</button>`;
 document.body.append(d);d.addEventListener('close',()=>{d.remove();setTimeout(nextCel,150)});d.querySelector('button').onclick=()=>d.close();d.addEventListener('click',e=>{if(e.target===d)d.close()});
 try{d.showModal()}catch(e){d.setAttribute('open','')}confetti(o.big?140:70);(o.badge?SND.badge:SND.win)()}
/* ---------- بعد كل حفظ: اليوم، الرتبة، الأوسمة ---------- */
let lastXP=null,busy=false;
function after(){if(!A||busy)return;busy=true;try{const S=A.S,f=F();
 if(lastXP!==null&&S.xp>lastXP){const t=day();if(f.d!==t){f.st=f.d&&dayDiff(f.d,t)===1?(f.st||0)+1:1;f.d=t;f.bs=Math.max(f.bs||0,f.st);if(f.st>1)A.toast(`🔥 سلسلة ${A.ar(f.st)} أيام متتالية! واصل`)}}
 lastXP=S.xp;
 const r=rank(S.xp);if(f.lv==null)f.lv=r.i;else if(r.i>f.lv){f.lv=r.i;celebrate({k:`المستوى ${A.ar(r.lv)}`,e:r.e,t:`رتبة جديدة: ${r.t}`,d:'ارتقيت بجهدك، وكل نقطة جديدة تقرّبك من الرتبة التالية.',bar:r.p,sub:r.next?`الرتبة التالية: ${r.next}`:'وصلت إلى أعلى رتبة!',big:1})}
 BADGES.forEach(([id,e,t,d,ok])=>{if(!f.b[id]&&ok(S)){f.b[id]=Date.now();celebrate({k:'وسام جديد',e,t,d,badge:1})}});
 A.rawSave()}finally{busy=false}}
/* ---------- مؤثرات الإجابة ---------- */
function answer(ok,q){const f=F();if(ok){combo++;if(combo>(f.cb||0)){f.cb=combo}
  q&&q.classList.add('fx-ok');floatXP(q&&q.querySelector('.fb'),combo>=3?`+١ 🔥×${A.ar(combo)}`:'✓');
  if(combo>=3){comboBadge(combo);SND.combo(combo)}else SND.ok()}
 else{combo=0;q&&q.classList.add('fx-no');SND.no()}}
function done(pct){combo=0;if(pct>=90){confetti();SND.win()}else if(pct>=70)confetti(40)}
const reset=()=>{combo=0};
/* ---------- بطاقة اللاعب في الواجهة ---------- */
function card(){const S=A.S,f=F(),r=rank(S.xp),st=streak(),t=day(),dd=f.dc[t];
 return `<section class="player" aria-label="مستواك">
 <a class="pl-rank" href="#me" title="رتبتي وأوسمتي"><span class="pl-ring" style="--p:${r.p}"><span>${r.e}</span></span><span><small>المستوى ${A.ar(r.lv)}</small><b>${r.t}</b><span class="pl-bar"><i style="width:${r.p}%"></i></span><small>${A.ar(S.xp)} نقطة${r.hi?` · ${A.ar(r.hi-S.xp)} للرتبة التالية`:''}</small></span></a>
 <div class="pl-streak${st?' on':''}" title="أيام متتالية"><span class="pl-flame" aria-hidden="true">🔥</span><b>${A.ar(st)}</b><small>${st===1?'يوم':'أيام متتالية'}</small></div>
 <a class="pl-daily${dd!=null?' done':''}" href="#daily"><span aria-hidden="true">${dd!=null?'✅':'⚡'}</span><span><b>تحدّي اليوم</b><small>${dd!=null?`أنجزته: ${A.ar(dd)} من ٥ · عُد غدًا`:'٥ أسئلة سريعة · نقاط مضاعفة'}</small></span></a>
 <button class="pl-snd" type="button" id="plsnd" aria-pressed="${!!f.snd}" title="المؤثرات الصوتية">${f.snd?'🔊':'🔇'}</button></section>`}
function bindCard(){const b=document.getElementById('plsnd');if(b)b.onclick=()=>{const f=F();f.snd=f.snd?0:1;A.rawSave();b.textContent=f.snd?'🔊':'🔇';b.setAttribute('aria-pressed',!!f.snd);if(f.snd)SND.ok()}}
/* ---------- تحدّي اليوم ---------- */
/* الأسئلة ثابتة طوال اليوم للصف نفسه (بذرة من التاريخ)، ومن الدروس التي بدأها الطالب إن وُجدت */
const rnd=seed=>()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
let DG=0;
function daily(){const S=A.S,f=F(),t=day();const g=DG||(S.last?+S.last.split('-')[0]:10);DG=g;A.setG(g);
 const ls=A.lessonsOf(g),mine=ls.filter(x=>S.les[x.id]),pool=(mine.length>=3?mine:ls).flatMap(x=>A.mcItems(x.l).map(it=>Object.assign(it,{lid:x.id})));
 const R=rnd([...t+g].reduce((a,c)=>a*31+c.charCodeAt(0)>>>0,7));const items=[];const used=new Set();while(items.length<5&&used.size<pool.length){const k=Math.floor(R()*pool.length);if(!used.has(k)){used.add(k);items.push(pool[k])}}
 const doneScore=f.dc[t];
 A.app.innerHTML=A.crumbs([['تحدّي اليوم']])+`<div class="ghead daily-h"><div><h1>⚡ تحدّي اليوم</h1><p>خمسة أسئلة جديدة كل يوم. كل إجابة صحيحة بـ٤ نقاط، و٢٠ نقطة إضافية إذا أجبت عنها كلها. تُحسب أول محاولة في اليوم فقط.</p></div><div class="pl-streak on big"><span class="pl-flame">🔥</span><b>${A.ar(streak())}</b><small>أيام متتالية</small></div></div>
 <div class="chips" role="group" aria-label="اختر الصف">${A.GR.map(k=>`<button type="button" class="chip${k===g?' on':''}" aria-pressed="${k===g}" data-g="${k}">${A.GNAME[k]}</button>`).join('')}</div>
 ${doneScore!=null?`<div class="card daily-done"><h2>أنجزت تحدّي اليوم: ${A.ar(doneScore)} من ٥</h2><p>يمكنك التدرّب على الأسئلة مرة أخرى، لكن النقاط تُحسب مرة واحدة. تحدٍّ جديد ينتظرك غدًا!</p></div>`:''}<div id="dq"></div>`;
 document.querySelector('.chips').onclick=e=>{const c=e.target.closest('.chip');if(c){DG=+c.dataset.g;daily()}};
 A.quiz(document.getElementById('dq'),items,{g,onDone:(p,r)=>{const c=Math.round(p*items.length/100);if(f.dc[t]==null){f.dc[t]=c;const bonus=c*4+(c===items.length?20:0);A.S.xp+=bonus;A.save();A.toast(`⚡ +${A.ar(bonus)} نقطة من تحدّي اليوم`)}
  const keep={};Object.keys(f.dc).sort().slice(-60).forEach(k=>keep[k]=f.dc[k]);f.dc=keep;A.rawSave();
  const b=document.createElement('a');b.className='btn';b.href='#home';b.textContent='العودة إلى الرئيسية';document.getElementById('dq').appendChild(b)}})}
/* ---------- صفحة الأوسمة والرتب في «تقدّمي» ---------- */
function meHTML(){const S=A.S,f=F(),r=rank(S.xp),got=BADGES.filter(b=>f.b[b[0]]).length;
 return `<div class="card fx-me"><h2>رتبتك وأوسمتك</h2><div class="player solo">${card().replace(/^<section class="player"[^>]*>|<\/section>$/g,'')}</div>
 <h3>الأوسمة (${A.ar(got)} من ${A.ar(BADGES.length)})</h3><div class="badges">${BADGES.map(([id,e,t,d])=>`<div class="bdg${f.b[id]?' got':''}" title="${d}"><span aria-hidden="true">${f.b[id]?e:'🔒'}</span><b>${t}</b><small>${d}</small></div>`).join('')}</div>
 <h3>سلّم الرتب</h3><ol class="ranks">${RANKS.map(([x,t,e],k)=>`<li class="${k<r.i?'past':k===r.i?'now':''}"><span aria-hidden="true">${k<=r.i?e:'·'}</span><b>${t}</b><small>${A.ar(x)} نقطة</small></li>`).join('')}</ol>
 <p class="note">أطول سلسلة أيام: ${A.ar(f.bs||0)} · أطول تتابع إجابات صحيحة: ${A.ar(f.cb||0)}</p></div>`}
/* أول تشغيل: تُمنح الأوسمة التي استحقها الطالب سابقًا دون نوافذ متتالية */
function init(api){A=api;lastXP=A.S.xp;const f=F();if(!f.seen){f.seen=1;f.lv=rank(A.S.xp).i;let n=0;BADGES.forEach(([id,,,,ok])=>{if(!f.b[id]&&ok(A.S)){f.b[id]=Date.now();n++}});A.rawSave();if(n)setTimeout(()=>A.toast(`🏅 حصلت على ${A.ar(n)} من الأوسمة على ما أنجزته سابقًا – تجدها في «تقدّمي»`),1200)}}
return{init,after,answer,done,reset,card,bindCard,daily,meHTML,rank,streak,confetti,BADGES,RANKS}})();
