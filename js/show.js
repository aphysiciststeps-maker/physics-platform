/* منصة «فيزيائي» — العرض التفاعلي: توقّع، شاهد، اكشف، تحدَّ. تصميم وإعداد: المعلم سليمان بن سالم العامري © 2026 */
(function(){
const reduce=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const chunk=a=>{const n=a.length<=3?1:a.length<=6?2:3,out=[];let i=0;for(let k=0;k<n;k++){const m=Math.ceil((a.length-i)/(n-k));out.push(a.slice(i,i+m));i+=m}return out};
/* كلمات العنوان تدخل واحدة بعد الأخرى */
const words=t=>t.split(' ').map((w,i)=>`<span class="w" style="--i:${i}">${w}</span>`).join(' ');
function build(x,A){const l=x.l,IL=window.ILLUS?ILLUS.forLesson(x.id):[],s=[],{ar}=A;
 /* العرض المصوّر (js/deck.js): صورة واقعية ورسم لكل فكرة */
 const D0=window.DECK&&DECK.get(x.id),D=D0||(window.DECK?DECK.auto(x,IL,A):null);
 const fig=i=>IL.length?`<figure class="sfig">${IL[i%IL.length].svg}</figure>`:'';
 const Q=(l.q||[]).map(([q,o,e])=>{const a=o.split('|');return{q,o:A.shuffle(a),a:a[0],e:e||''}});
 if(D){const n=l.p.length;s.push({c:'dk-cover'+(D.img?'':' nophoto'),h:`${D.img?`<div class="dk-bg" data-dkimg="${x.id}"></div>`:(IL[0]?`<div class="dk-art" aria-hidden="true">${IL[0].svg}</div>`:'')}<div class="dk-shade"></div><div class="dk-ct"><span class="dk-chip">${A.GNAME[x.g]} · الوحدة ${A.UNAME[x.u]}: ${x.unit.t}</span><h2>${words(l.t)}</h2><p>الدرس ${ar(l.c)} · ${ar(n)} أفكار مصوّرة · أسئلة وتحديات</p><button type="button" class="dk-go" data-next>ابدأ العرض ←</button></div>`})}
 else s.push({c:'sv-cover',h:`${fig(0)}<div class="sv-title"><span class="k">${A.GNAME[x.g]} · الوحدة ${A.UNAME[x.u]}: ${x.unit.t}</span><h2>${words(l.t)}</h2><p>اضغط «التالي» لنبدأ</p></div>`});
 const lf=window.LIFE&&LIFE.of(x.id);if(lf&&D&&D.img)s.push({c:'dk-life',steps:1,h:`<figure class="dk-photo"><img data-dkimg="${x.id}" alt=""></figure><div class="dk-lcard"><span class="k">من واقع الحياة</span><h2>${lf.t}</h2><p class="lfb">${lf.b}</p><p class="lfq"><b>فكّر:</b> ${lf.q}</p><p class="lfa" data-s="1">${lf.a}</p></div>`});
 else if(lf)s.push({c:'sv-life',steps:1,h:`<span class="k">من واقع الحياة</span><h2>${lf.t}</h2><p class="lfb">${lf.b}</p><p class="lfq"><b>فكّر:</b> ${lf.q}</p><p class="lfa" data-s="1">${lf.a}</p>`});
 if(Q[0])s.push({c:'sv-q',kind:'guess',q:Q[0],h:`<span class="k">توقّع أولًا</span><h2>${Q[0].q}</h2>${opts(Q[0])}<p class="sv-fb" aria-live="polite">اختر ما تظنه صحيحًا. لا تقلق من الخطأ، سنعود إلى توقّعك في النهاية.</p>`});
 if(!D||D0)IL.forEach((il,k)=>s.push({c:'sv-watch',steps:1,h:`<figure class="sfig">${il.svg}</figure><div class="sv-under"><button type="button" class="sv-ask" data-next>ماذا تلاحظ في الحركة؟</button><p data-s="1">${il.cap}</p></div>`}));
 if(D){const N=l.p.length;l.p.forEach((p,k)=>{const fg=D.figs[k];s.push({c:'dk-idea'+(fg?'':' nofig')+(k%2?' swap':''),h:`${fg?`<figure class="dk-fig">${fg()}${D.caps&&D.caps[k]?`<figcaption>${D.caps[k]}</figcaption>`:''}</figure>`:''}<div class="dk-txt"><span class="dk-n"><b>${ar(k+1)}</b> الفكرة ${ar(k+1)} من ${ar(N)}</span><p>${p}</p><div class="dk-prog">${l.p.map((_,j)=>`<i class="${j<=k?'on':''}"></i>`).join('')}</div></div>`})})}
 const ch=D?[]:chunk(l.p);let n=0;
 ch.forEach((pts,k)=>{const from=n;n+=pts.length;s.push({c:'sv-ideas'+(IL.length?'':' nofig')+(k%2?' swap':''),steps:pts.length-1,ideas:1,h:`${fig(k)}<ol>${pts.map((p,j)=>`<li data-s="${j}"><b class="n">${ar(from+j+1)}</b><span>${p}</span></li>`).join('')}</ol>`})});
 if(D&&D.eq)s.push({c:'dk-eq',steps:D.eq.length*2-1,h:`<span class="k">العلاقة الرياضية — ماذا يعني كل رمز؟</span>${D.eq.map((q,j)=>`<div class="dk-e" data-s="${j*2}"><div class="dk-f">${q.f}</div><div class="dk-parts" data-s="${j*2+1}">${q.parts.map(([sy,m,u])=>`<div class="dk-part"><b>${sy}</b><span>${m}</span><small>${u}</small></div>`).join('')}</div>${q.note?`<p class="dk-note">${q.note}</p>`:''}</div>`).join('')}`});
 else if(l.e&&l.e.length)s.push({c:'sv-eq'+(l.e.length>2?' many':''),steps:l.e.length*2-1,h:`<span class="k">${l.e.length>1?'العلاقات الرياضية':'العلاقة الرياضية'} — ماذا تعني كل علاقة؟</span><div class="sv-eqs">${l.e.map(([f,d],j)=>`<div class="sv-e" data-s="${j*2}"><div class="f">${f}</div><p data-s="${j*2+1}">${d}</p></div>`).join('')}</div>`});
 /* أكمل الفراغ: الكلمات المهمة في الأفكار تُخفى ويكشفها الطالب */
 const gaps=l.p.filter(p=>/[^>]\s*<b>[^<]{2,40}<\/b>/.test(p.replace(/<\/?span[^>]*>/g,''))&&A.strip(p).length<150).slice(0,3);
 if(gaps.length>1)s.push({c:'sv-gap',h:`<span class="k">من ذاكرتك</span><h2>قل الكلمة الناقصة، ثم اضغط عليها لتتأكد</h2><ul>${gaps.map(p=>`<li>${gapify(p,A)}</li>`).join('')}</ul>`});
 if(l.k&&l.k.length)s.push({c:'sv-terms',h:`<span class="k">بطاقات المصطلحات — عرّف المصطلح ثم اقلب البطاقة</span><div class="sv-cards">${l.k.slice(0,6).map(([a,b],i)=>`<button type="button" class="flip" style="--i:${i}"><span class="in"><span class="fr1">${a}</span><span class="bk">${b}</span></span></button>`).join('')}</div>`});
 Q.slice(1,3).forEach((q,k)=>s.push({c:'sv-q',kind:'race',q,h:`<span class="k">تحدّي الثواني ${k?'الثاني':'الأول'}</span><div class="sv-time"><i></i></div><h2>${q.q}</h2>${opts(q)}<p class="sv-fb" aria-live="polite"></p>`}));
 if(D&&D.recap)s.push({c:'dk-recap',steps:D.recap.length-1,h:`<span class="k">الخلاصة في ${D.recap.length===4?'أربع':ar(D.recap.length)} بطاقات</span><h2>${l.t}</h2><div class="dk-tiles">${D.recap.map(([e,t],j)=>`<div class="dk-tile" data-s="${j}"><span aria-hidden="true">${e}</span><p>${t}</p></div>`).join('')}</div>`});
 if(Q[0])s.push({c:'sv-q',kind:'back',q:Q[0],h:`<span class="k">عودة إلى توقّعك</span><h2>${Q[0].q}</h2>${opts(Q[0])}<p class="sv-fb" aria-live="polite"></p>`});
 s.push({c:'sv-end',kind:'end',h:`<h2>${words('أحسنت! أنهيت العرض')}</h2><p class="sv-fb"></p><div class="row"><button type="button" class="btn" data-go="video">شاهد الفيلم</button><button type="button" class="btn alt" data-go="lab">جرّب في المختبر</button></div>`});
 return s}
/* أكمل الفراغ: إن كانت الكلمات المخفية أكثر الجملة، يبقى بعضها ظاهرًا ليفكّر الطالب:
   «الشحنات المتشابهة تتنافر، و[؟]» بدل إخفاء الجملة كلها */
function gapify(p,A){const B='<button type="button" class="gap" aria-label="اكشف الكلمة"><b>',E='</b></button>';
 const bs=[...p.matchAll(/<b>([\s\S]*?)<\/b>/g)],len=h=>A.strip(h).trim().length,tot=len(p),hid=bs.reduce((a,m)=>a+len(m[1]),0);
 if(!bs.length||hid<=tot*.45)return p.replace(/<b>([\s\S]*?)<\/b>/g,B+'$1'+E);
 let k=0;return p.replace(/<b>([\s\S]*?)<\/b>/g,(m,t)=>{k++;if(bs.length>1)return k===bs.length?B+t+E:`<b>${t}</b>`;
  const w=t.trim().split(/\s+/);if(w.length<2)return B+t+E;const last=w.pop();return `<b>${w.join(' ')}</b> ${B+last+E}`})}
const opts=q=>`<div class="sv-opts">${q.o.map((o,i)=>`<button type="button" data-o="${i}">${o}</button>`).join('')}</div>`;
function party(el){if(reduce())return;const b=document.createElement('div');b.className='sv-party';const col=['#f59e0b','#db2777','#0284c7','#16a34a','#7c3aed'];
 b.innerHTML=Array.from({length:36},(_,i)=>`<i style="left:${Math.random()*100}%;background:${col[i%5]};animation-delay:${(Math.random()*.5).toFixed(2)}s;--r:${Math.random()*720|0}deg"></i>`).join('');el.append(b);setTimeout(()=>b.remove(),2800)}
/* ملف رسوم العروض كبير، فيُحمَّل عند فتح أول عرض فقط ثم يبقى في الذاكرة */
const LD={},DONE=new Set(),js=src=>LD[src]||(LD[src]=new Promise(ok=>{const sc=document.createElement('script');sc.src=src;sc.onload=()=>{DONE.add(src);ok()};sc.onerror=()=>{delete LD[src];ok()};document.head.append(sc)}));
const GF={9:'js/deck9.js',11:'js/deck1112.js',12:'js/deck1112.js'};/* رسوم كل صف في ملفها، تُحمَّل بعد الملف الأساسي */
const loadDeck=id=>js('js/deck.js').then(()=>{const g=String(id).split('-')[0];return GF[g]?js(GF[g]):0});
function mount(box,x,A){const g=String(x.id).split('-')[0];if(DONE.has('js/deck.js')&&(!GF[g]||DONE.has(GF[g])))return mount0(box,x,A);box.innerHTML='<p class="note" style="text-align:center;padding:40px">جارٍ تحميل العرض…</p>';loadDeck(x.id).then(()=>{if(box.isConnected)mount0(box,x,A)})}
function mount0(box,x,A){const sl=build(x,A),{ar}=A;let cur=0,step=0,guess=null,score=0,tm=null;const done={},at={};
 box.innerHTML=`<div class="deck sv"><div class="sv-dots">${sl.map(()=>'<i></i>').join('')}</div><div class="sv-stage" tabindex="0" aria-label="العرض التفاعلي"></div><div class="deckbar"><button type="button" data-a="prev" aria-label="السابق">→</button><button type="button" data-a="next" class="pri">التالي ←</button><button type="button" data-a="fs" aria-label="ملء الشاشة">⛶</button><span class="pg"></span></div></div><p class="note">اضغط «التالي» أو مفتاح المسافة لكشف كل خطوة. على السبورة الذكية اطلب من الطلاب الإجابة قبل الكشف.</p>`;
 const st=box.querySelector('.sv-stage'),pg=box.querySelector('.pg'),dots=[...box.querySelectorAll('.sv-dots i')];
 const paint=()=>{st.querySelectorAll('[data-s]').forEach(e=>{const k=+e.dataset.s;e.classList.toggle('on',k<=step);if(sl[cur].ideas)e.classList.toggle('now',k===step)});
  const ask=st.querySelector('.sv-ask');if(ask)ask.hidden=step>0};
 const grade=(q,pick,msg)=>{st.querySelectorAll('[data-o]').forEach((b,i)=>{b.disabled=true;if(q.o[i]===q.a)b.classList.add('ok');else if(i===pick)b.classList.add('no')});st.querySelector('.sv-fb').innerHTML=msg};
 const load=(n,back)=>{clearInterval(tm);cur=Math.max(0,Math.min(sl.length-1,n));const s=sl[cur];step=back?(s.steps||0):0;
  st.className='sv-stage '+s.c;st.innerHTML=s.h;if(window.DECK)DECK.fill(st);st.scrollTop=0;if(window.ILLUS)ILLUS.settle(st);paint();
  dots.forEach((d,i)=>d.className=i<cur?'past':i===cur?'cur':'');pg.textContent=`${ar(cur+1)} / ${ar(sl.length)}`;
  if(s.kind==='guess'&&guess!==null)pickGuess(guess);
  if(s.kind==='back'){const ok=guess!==null&&s.q.o[guess]===s.q.a;if(guess===null){st.querySelector('.sv-fb').textContent='لم تتوقّع في البداية. ما إجابتك الآن؟'}
   else{const g=st.querySelector(`[data-o="${guess}"]`);g.classList.add('was');st.querySelector('.sv-fb').textContent='هذا كان توقّعك. بعد ما تعلّمته، ما إجابتك الآن؟'}}
  if(s.kind==='race'){if(done[cur]!==undefined)grade(s.q,done[cur],s.q.e);else{let left=30;const bar=st.querySelector('.sv-time i');const at0=cur;tm=setInterval(()=>{left-=.1;bar.style.width=left/30*100+'%';if(left<=0){clearInterval(tm);done[at0]=-1;grade(s.q,-1,'<b>انتهى الوقت.</b> '+s.q.e)}},100)}}
  if(s.kind==='end'){const t=sl.filter(z=>z.kind==='race'||z.kind==='back').length;st.querySelector('.sv-fb').textContent=`أجبت إجابة صحيحة عن ${ar(score)} من ${ar(t)} أسئلة في هذا العرض.`;A.mark(x.id,'show');if(score)party(st)}};
 const pickGuess=i=>{guess=i;st.querySelectorAll('[data-o]').forEach((b,k)=>b.classList.toggle('was',k===i));st.querySelector('.sv-fb').textContent='سجّلنا توقّعك. هل هو صحيح؟ تابع لتكتشف.'};
 const next=()=>{const s=sl[cur];if(step<(s.steps||0)){step++;paint();const e=st.querySelector(`[data-s="${step}"]`);if(e&&st.scrollHeight>st.clientHeight+4)e.scrollIntoView({block:'nearest',behavior:'smooth'})}else if(cur<sl.length-1)load(cur+1)};
 const prev=()=>{if(step>0&&sl[cur].steps){step--;paint()}else if(cur)load(cur-1,true)};
 box.addEventListener('click',e=>{const a=e.target.closest('[data-a]');
  if(a){if(a.dataset.a==='next')next();if(a.dataset.a==='prev')prev();if(a.dataset.a==='fs')A.full(box.querySelector('.deck'));return}
  if(e.target.closest('[data-next]'))return next();
  const go=e.target.closest('[data-go]');if(go)return A.goTab(go.dataset.go);
  const f=e.target.closest('.flip');if(f)return void f.classList.toggle('open');
  const g=e.target.closest('.gap');if(g)return void g.classList.add('open');
  const o=e.target.closest('[data-o]');if(!o||o.disabled)return;const i=+o.dataset.o,s=sl[cur],ok=s.q.o[i]===s.q.a;
  if(s.kind==='guess')return pickGuess(i);
  clearInterval(tm);const first=done[cur]===undefined;done[cur]=i;if(ok&&first){score++;party(st)}
  grade(s.q,i,(ok?'<b>إجابة صحيحة!</b> ':'<b>ليست هذه.</b> ')+s.q.e)});
 const deck=box.querySelector('.deck');
 deck.addEventListener('keydown',e=>{const btn=e.target.closest('button');if(e.key==='ArrowLeft'||e.key==='PageDown'||(e.key===' '&&!btn)){e.preventDefault();next()}if(e.key==='ArrowRight'||e.key==='PageUp'){e.preventDefault();prev()}});
 let tx=null,ty=0;st.addEventListener('touchstart',e=>{tx=e.touches[0].clientX;ty=e.touches[0].clientY},{passive:true});
 st.addEventListener('touchend',e=>{if(tx===null)return;const dx=e.changedTouches[0].clientX-tx,dy=e.changedTouches[0].clientY-ty;tx=null;if(Math.abs(dx)>60&&Math.abs(dx)>2*Math.abs(dy))dx>0?next():prev()},{passive:true});
 load(0);A.onClean(()=>clearInterval(tm));
 return{load,next,count:sl.length}}
window.SHOW={mount,chunk};
})();
