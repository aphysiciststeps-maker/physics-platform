{
/* منصة «فيزيائي» — تصميم وإعداد: المعلم سليمان بن سالم العامري © 2026 */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const app=$('#app');
const AR='٠١٢٣٤٥٦٧٨٩';
const ar=s=>String(s).replace(/\d/g,d=>AR[d]);
const strip=h=>String(h).replace(/<span class="de">/g,'/').replace(/<[^>]+>/g,'');
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const GNAME={9:'الصف التاسع',10:'الصف العاشر',11:'الصف الحادي عشر',12:'الصف الثاني عشر'};
const UNAME=['','الأولى','الثانية','الثالثة','الرابعة','الخامسة','السادسة','السابعة','الثامنة','التاسعة','العاشرة','الحادية عشرة','الثانية عشرة','الثالثة عشرة','الرابعة عشرة','الخامسة عشرة','السادسة عشرة'];
const GR=[9,10,11,12],SEM={1:'الفصل الدراسي الأول',2:'الفصل الدراسي الثاني'};
/* الفصل الدراسي للوحدة (الصف التاسع يشمل الفصلين) */
const semOf=(g,u)=>CURR[g].units[u-1].s||1,hasSem=g=>!!ASSESS.BP[g].sems,finKey=(g,s)=>s===2?g+'-2':String(g);
const ICON={
 sum:'<path d="M5 4h14v16H5z"/><path d="M8 8h8M8 12h8M8 16h5"/>',
 show:'<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M12 16v4M8 20h8"/>',
 video:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9l5 3-5 3z" fill="currentColor"/>',
 lab:'<path d="M9 3h6M10 3v6L4 19a2 2 0 0 0 2 3h12a2 2 0 0 0 2-3l-6-10V3"/><path d="M7 15h10"/>',
 game:'<rect x="2" y="7" width="20" height="11" rx="5"/><path d="M7 11v4M5 13h4"/><circle cx="16" cy="12" r="1" fill="currentColor"/><circle cx="18" cy="14" r="1" fill="currentColor"/>',
 ex:'<path d="M9 11l3 3 8-8"/><path d="M20 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',
 test:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>',
 rev:'<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
 bank:'<path d="M4 4h12l4 4v12H4z"/><path d="M8 10h8M8 14h8M8 18h5"/><path d="M16 4v4h4"/>',
 map:'<circle cx="12" cy="12" r="3"/><circle cx="4" cy="5" r="2"/><circle cx="20" cy="5" r="2"/><circle cx="4" cy="19" r="2"/><circle cx="20" cy="19" r="2"/><path d="M6 6l4 4M18 6l-4 4M6 18l4-4M18 18l-4-4"/>'
};
const ic=(n,cls='')=>`<svg class="${cls}" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[n]}</svg>`;

/* ---------- storage ---------- */
let S={name:'',les:{},tests:{},finals:{},xp:0,bk:{}};
try{S=Object.assign(S,JSON.parse(localStorage.getItem('phy.v1')||'{}'))}catch(e){}
const save=()=>{try{localStorage.setItem('phy.v1',JSON.stringify(S))}catch(e){}};
const L=id=>S.les[id]||(S.les[id]={v:{},q:0});
const mark=(id,tab)=>{const r=L(id);if(!r.v[tab]){r.v[tab]=1;S.xp+=5;save()}};
const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('show');clearTimeout(toast.h);toast.h=setTimeout(()=>t.classList.remove('show'),2200)};
window.PHY={toast,addXP:n=>{S.xp+=n;save()},ar,shuffle};

/* ---------- curriculum helpers ---------- */
const C=window.CURR;
/* القسمة على شكل بسط ومقام */
if(window.FRAC)for(const g in C)for(const u of C[g].units)for(const l of u.L){
 if(l.e)l.e=l.e.map(([f,d])=>[FRAC.render(f),d]);
 if(l.p)l.p=l.p.map(FRAC.text);
 if(l.q)l.q=l.q.map(([q,o,e])=>[FRAC.text(q),o.split('|').map(FRAC.text).join('|'),e?FRAC.text(e):e]);
 if(l.n)l.n=l.n.map(([q,a,u2,so])=>[FRAC.text(q),a,u2,FRAC.text(so)]);
}
function lessonsOf(g){const out=[];C[g].units.forEach((u,ui)=>u.L.forEach((l,li)=>out.push({g,u:ui+1,i:li+1,l,unit:u,id:`${g}-${ui+1}-${li+1}`})));return out}
function getLesson(g,u,i){const unit=C[g]&&C[g].units[u-1];const l=unit&&unit.L[i-1];return l?{g,u,i,l,unit,id:`${g}-${u}-${i}`}:null}
function stars(id){const r=S.les[id];if(!r)return 0;return r.q>=90?3:r.q>=70?2:r.q>=40?1:0}
function gradeProgress(g){const ls=lessonsOf(g);let t=0;ls.forEach(x=>{const r=S.les[x.id];if(r)t+=Math.min(6,Object.keys(r.v).length)/6*0.6+(r.q/100)*0.4});return Math.round(t/ls.length*100)}
function setG(g){document.documentElement.style.setProperty('--g',C[g]?C[g].color:'#12a4d9')}

/* ---------- question building ---------- */
function mcItems(l){return (l.q||[]).map(([q,o,e])=>{const opts=o.split('|');const sh=shuffle(opts.map((t,k)=>({t,k})));return Object.assign({type:'mc',q,opts:sh.map(x=>x.t),ans:sh.findIndex(x=>x.k===0),exp:e||''},ASSESS.tagMC(q,opts))})}
function numItems(l){return (l.n||[]).map(([q,a,u,s])=>Object.assign({type:'num',q,ans:a,unit:u||'',exp:s||''},ASSESS.tagNum(q,s)))}
/* ترتيب التمارين من الأسهل إلى الأصعب وفق مستويات الصعوبة (منخفض ← متوسط ← مرتفع) */
const byLv=a=>a.slice().sort((x,y)=>ASSESS.RANK[x.lv]-ASSESS.RANK[y.lv]);
const LVSEC={l:'المستوى الأول · أسئلة أساسية (منخفضة الصعوبة)',m:'المستوى الثاني · أسئلة متوسطة الصعوبة',h:'المستوى الثالث · أسئلة مرتفعة الصعوبة (تحدٍّ)'};
function leveled(items){let p='';return byLv(items).map(it=>{const s=it.lv!==p?LVSEC[it.lv]:'';p=it.lv;return Object.assign({},it,{sec:s})})}
const goalName=(g,goal)=>g<=10?ASSESS.GOALS10[goal]:(goal==='k'?'AO1 · المعرفة والفهم':'AO2 · التطبيق والتحليل');
const tagHTML=(it,g)=>it.goal?`<span class="qtag g-${it.goal}">${goalName(g,it.goal)}</span><span class="qtag lv-${it.lv}">${ASSESS.LV[it.lv]}</span>`:'';
function allItems(l){return [...mcItems(l),...numItems(l)]}
function parseNum(v){v=String(v).trim().replace(/[٠-٩]/g,d=>AR.indexOf(d)).replace(/[٫,]/g,'.').replace(/×\s*10\^?/,'e').replace(/\s/g,'');return v===''?NaN:Number(v)}
function numOK(v,a){const x=parseNum(v);if(!isFinite(x))return false;if(a===0)return Math.abs(x)<1e-9;return Math.abs(x-a)/Math.abs(a)<=0.03}

/* ---------- quiz engine ---------- */
function quiz(box,items,{exam=false,onDone,title='',g=0,marks=false,units=null}={}){
 const ans=new Array(items.length).fill(null);let finished=false;
 const num=(it,n)=>it.no?`${ar(it.no)}${it.part?` ${it.part})`:'.'}`:`${ar(n+1)}.`;
 box.innerHTML=(title?`<h2>${title}</h2>`:'')+items.map((it,n)=>`${it.sec?`<h3 class="qsec">${it.sec}</h3>`:''}<div class="q${it.part&&it.part!=='أ'?' qpart':''}" data-n="${n}"><div class="qmeta">${g?tagHTML(it,g):''}${marks?`<span class="mk">[${ar(it.marks)}]</span>`:''}</div><div class="qt"><span class="qn">${num(it,n)}</span>${it.q}</div>${
  it.type==='mc'?`<div class="opts">${it.opts.map((o,k)=>`<button class="opt" type="button" data-k="${k}">${o}</button>`).join('')}</div>`
  :`<div class="numin"><input inputmode="decimal" aria-label="الإجابة" placeholder="الإجابة"> <span class="ltr">${it.unit}</span>${exam?'':'<button class="btn sm" type="button">تحقّق</button>'}</div>`
 }<div class="fb"></div></div>`).join('')+`<div class="row" style="margin-top:14px">${exam?'<button class="btn" type="button" id="submit">تسليم الإجابات</button>':''}</div><div id="result"></div>`;
 const show=(n)=>{const it=items[n],q=$$('.q',box)[n],fb=$('.fb',q);const ok=it.type==='mc'?ans[n]===it.ans:numOK(ans[n],it.ans);
  if(it.type==='mc'){$$('.opt',q).forEach((b,k)=>{b.disabled=true;b.classList.remove('sel');if(k===it.ans)b.classList.add('ok');else if(k===ans[n])b.classList.add('no')})}
  else{const inp=$('input',q);inp.disabled=true;inp.style.borderColor=ok?'var(--ok)':'var(--bad)';const b=$('button',q);if(b)b.disabled=true}
  fb.className='fb show '+(ok?'good':'bad');fb.innerHTML=(ok?'<b>إجابة صحيحة ✓</b> ':'<b>إجابة غير صحيحة.</b> ')+(it.type==='num'?`الإجابة: <span class="ltr">${fmt(it.ans)} ${it.unit}</span>. `:'')+(it.exp||'');return ok};
 const finish=()=>{if(finished)return;finished=true;let c=0,got=0,tot=0;const br={goal:{},lv:{},unit:{}};const add=(o,k,m,ok)=>{o[k]=o[k]||[0,0];o[k][1]+=m;if(ok)o[k][0]+=m};
  items.forEach((it,n)=>{const ok=show(n);if(ok)c++;const m=marks?it.marks:1;tot+=m;if(ok)got+=m;if(marks){add(br.goal,g<=10?it.goal:ASSESS.gk(g,it.goal),m,ok);add(br.lv,it.lv,m,ok);if(units)add(br.unit,it.u,m,ok)}});
  const pct=Math.round(got/tot*100);
  const tbl=(t,o,nm)=>`<table class="bp"><caption>${t}</caption><tr><th></th><th>درجتك</th><th>من</th></tr>${Object.keys(o).map(k=>`<tr><td>${nm(k)}</td><td>${ar(o[k][0])}</td><td>${ar(o[k][1])}</td></tr>`).join('')}</table>`;
  $('#result',box).innerHTML=`<div class="score" style="margin-top:14px"><b>${ar(pct)}٪</b>${marks?`درجتك ${ar(got)} من ${ar(tot)}`:`${ar(c)} من ${ar(items.length)} إجابات صحيحة`}<br>${pct>=90?'ممتاز! أداء رائع':pct>=70?'جيد جدًا، راجع الأخطاء':pct>=50?'جيد، تحتاج إلى مراجعة بعض المفاهيم':'راجع ملخص الدرس ثم أعد المحاولة'}</div>${marks?`<div class="bps">${tbl('حسب أهداف التقويم',br.goal,k=>g<=10?ASSESS.GOALS10[k]:(k==='k'?'AO1 المعرفة والفهم':'AO2 التطبيق والتحليل والتقييم'))}${tbl('حسب مستوى الصعوبة',br.lv,k=>ASSESS.LV[k])}${units?tbl('حسب الوحدات',br.unit,k=>units[k-1]):''}</div>`:''}`;
  const s=$('#submit',box);if(s)s.remove();S.xp+=c*2;save();onDone&&onDone(pct);$('#result',box).scrollIntoView({behavior:'smooth',block:'center'})};
 const checkAll=()=>{if(!exam&&ans.every(a=>a!==null))finish()};
 box.addEventListener('click',e=>{const q=e.target.closest('.q');if(!q||finished)return;const n=+q.dataset.n,it=items[n];
  const o=e.target.closest('.opt');
  if(o&&!o.disabled){ans[n]=+o.dataset.k;if(exam){$$('.opt',q).forEach(b=>b.classList.toggle('sel',b===o))}else{show(n);checkAll()}}
  if(e.target.matches('.numin .btn')){const v=$('input',q).value;if(v.trim()===''){toast('اكتب إجابتك أولًا');return}ans[n]=v;show(n);checkAll()}});
 box.addEventListener('input',e=>{if(exam&&e.target.matches('.numin input')){ans[+e.target.closest('.q').dataset.n]=e.target.value}});
 box.addEventListener('keydown',e=>{if(!exam&&e.key==='Enter'&&e.target.matches('.numin input')){const b=$('.btn',e.target.parentNode);b&&b.click()}});
 const sb=$('#submit',box);if(sb)sb.onclick=()=>{const left=ans.filter(a=>a===null||a==='').length;if(left&&!sb.dataset.c){sb.dataset.c=1;sb.textContent=`بقي ${ar(left)} سؤال دون إجابة — اضغط مرة أخرى للتسليم`;return}finish()};
 return{finish};
}
function fmt(x){if(Math.abs(x)>=1e5||(Math.abs(x)<1e-3&&x!==0)){const e=Math.floor(Math.log10(Math.abs(x)));return `${+(x/10**e).toFixed(2)} × 10^${e}`}return String(+x.toFixed(4))}
window.PHY.quiz=quiz;window.PHY.allItems=allItems;

/* ---------- slides & video ---------- */
function slidesOf(x){const l=x.l,s=[];const IL=window.ILLUS?ILLUS.forLesson(x.id):[];
 const fig=(i,cls='')=>IL.length?`<figure class="sfig ${cls}">${IL[i%IL.length].svg}</figure>`:'';
 s.push({c:IL.length?'split':'',h:`<div class="stxt"><span class="k">${GNAME[x.g]} · الوحدة ${UNAME[x.u]}: ${x.unit.t}</span><h2>${l.t}</h2><p>الدرس ${ar(l.c)}</p></div>${fig(0)}`,say:`درس ${l.t}`});
 if(l.o&&l.o.length)s.push({h:`<span class="k">أهداف الدرس</span><h2>في نهاية هذا الدرس ستكون قادرًا على</h2><ul>${l.o.map(o=>`<li>${o}</li>`).join('')}</ul>`,say:'في نهاية هذا الدرس ستكون قادرًا على: '+l.o.join('. ')});
 IL.forEach((il,k)=>s.push({c:'watch',h:`<span class="k">شاهد وافهم${IL.length>1?` (${ar(k+1)})`:''}</span><figure class="sfig wide">${il.svg}</figure><p class="scap">${il.cap}</p>`,say:il.cap}));
 l.p.forEach((p,k)=>{const side=IL.length&&k%2===1;s.push({c:side?'split side':'',h:`<div class="stxt"><span class="k">الفكرة ${ar(k+1)} من ${ar(l.p.length)}</span><p style="font-size:clamp(18px,3vw,32px);color:var(--ink);font-weight:600">${p}</p></div>${side?fig(k>>1,'opt'):''}`,say:strip(p)})});
 (l.e||[]).forEach(([f,d])=>s.push({h:`<span class="k">العلاقة الرياضية</span><div class="big">${f}</div><p style="text-align:center">${d}</p>`,say:strip(d)}));
 if(l.k&&l.k.length)s.push({h:`<span class="k">مصطلحات الدرس</span><ul>${l.k.slice(0,5).map(([a,b])=>`<li><b class="kt">${a}:</b> ${b}</li>`).join('')}</ul>`,say:l.k.slice(0,5).map(([a,b])=>a+': '+strip(b)).join('. ')});
 const q=l.q&&l.q[0];if(q){const o=shuffle(q[1].split('|'));s.push({h:`<span class="k">تحقّق من فهمك</span><h2 style="font-size:clamp(20px,3vw,32px)">${q[0]}</h2><ul>${o.map(t=>`<li>${t}</li>`).join('')}</ul><details><summary style="cursor:pointer;font-weight:700">اعرض الإجابة</summary><p>${q[1].split('|')[0]}</p></details>`,say:strip(q[0])+'. فكّر في الإجابة. الإجابة الصحيحة هي: '+strip(q[1].split('|')[0])})}
 s.push({h:`<span class="k">الخلاصة</span><h2>أحسنت!</h2><p>انتقل الآن إلى المختبر الافتراضي والألعاب، ثم حلّ تمارين الدرس.</p>`,say:'أحسنت. انتقل الآن إلى المختبر الافتراضي والألعاب، ثم حل تمارين الدرس.'});
 return s}
const ytId=x=>window.YT&&YT.v[x.id];
/* فيديو الدرس من قناة المعلم، ومعه الشرح المتحرك الذي يعمل دون إنترنت */
function videoPane(pane,x){const id=ytId(x);if(!id)return deck(pane,x,true);
 const off=navigator.onLine===false,url='https://www.youtube.com/watch?v='+id,org='https://www.youtube-nocookie.com';
 pane.innerHTML=`${off?'<p class="note">فيديو القناة يحتاج إلى إنترنت. يمكنك متابعة الشرح المتحرك أدناه دون اتصال.</p>':`<div class="ytbox"><iframe src="${org}/embed/${id}?rel=0&hl=ar&playsinline=1&enablejsapi=1&origin=${encodeURIComponent(location.origin)}" title="فيديو درس ${x.l.t}" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>`}
 <div class="row" style="margin:12px 0"><a class="btn sm" href="${url}" target="_blank" rel="noopener">شاهد على يوتيوب</a><a class="btn alt sm" href="${YT.channel}" target="_blank" rel="noopener">قناة خُطى فيزيائي</a></div>
 <details class="card" ${off?'open':''}><summary style="cursor:pointer;font-weight:800">الشرح المتحرك بصوت الجهاز (يعمل دون إنترنت)</summary><div class="ytalt" style="margin-top:12px"></div></details>`;
 const det=$('details',pane);let made=false;const mk=()=>{if(det.open&&!made){made=true;deck($('.ytalt',pane),x,true)}};det.addEventListener('toggle',mk);mk();
 const fr=$('iframe',pane);if(!fr)return;
 fr.addEventListener('load',()=>{try{fr.contentWindow.postMessage(JSON.stringify({event:'listening',id:1,channel:'widget'}),org)}catch(e){}});
 const onMsg=e=>{if(e.origin!==org||e.source!==fr.contentWindow)return;try{const d=typeof e.data==='string'?JSON.parse(e.data):e.data,s=d.event==='onStateChange'?d.info:d.info&&d.info.playerState;if(s===0)mark(x.id,'video')}catch(err){}};
 window.addEventListener('message',onMsg);CLEAN.push(()=>window.removeEventListener('message',onMsg))}
function deck(box,x,video){const sl=slidesOf(x);let cur=0,playing=false,tm=null;
 box.innerHTML=`<div class="deck">${video?'<div class="prog"><i></i></div>':''}<div class="slides" tabindex="0" aria-label="شرائح العرض">${sl.map(s=>`<section class="slide ${s.c||''}">${s.h}<div class="deco"></div></section>`).join('')}</div>${video?'<div class="cap" aria-live="polite"></div>':''}<div class="deckbar"><button type="button" data-a="prev" aria-label="السابق">→</button>${video?'<button type="button" data-a="play">▶ تشغيل</button><select aria-label="السرعة" style="background:#fff;color:var(--ink);border:1px solid var(--line);border-radius:12px;height:44px;padding:0 8px"><option value="0.8">بطيء</option><option value="1" selected>عادي</option><option value="1.25">سريع</option></select>':''}<button type="button" data-a="next" aria-label="التالي">←</button><button type="button" data-a="fs" aria-label="ملء الشاشة">⛶</button><span class="pg"></span></div></div>${video?`<p class="note">الفيديو التعليمي يُشغَّل بصوت عربي من جهازك (إن توفّر) مع ترجمة نصية. للمزيد: ${ytId(x)?`<a href="${YT.channel}" target="_blank" rel="noopener">قناة «خُطى فيزيائي» على يوتيوب</a>`:`<a href="https://www.youtube.com/results?search_query=${encodeURIComponent('شرح '+x.l.t+' فيزياء')}" target="_blank" rel="noopener">فيديوهات إضافية عن «${x.l.t}» على يوتيوب</a>`} (يتطلب إنترنت).</p>`:''}`;
 const wrap=$('.slides',box),pg=$('.pg',box),cap=$('.cap',box),bar=$('.prog i',box),pb=$('[data-a=play]',box),sel=$('select',box);
 const go=(n,scroll=true)=>{cur=Math.max(0,Math.min(sl.length-1,n));if(scroll)wrap.children[cur].scrollIntoView({behavior:'smooth',block:'nearest',inline:'start'});pg.textContent=`${ar(cur+1)} / ${ar(sl.length)}`;if(bar)bar.style.width=((cur+1)/sl.length*100)+'%';if(cap)cap.textContent=sl[cur].say};
 const synth=window.speechSynthesis;let voice=null;
 const pickVoice=()=>{try{voice=synth.getVoices().find(v=>/^ar/i.test(v.lang))||null}catch(e){}};
 if(synth){pickVoice();try{synth.onvoiceschanged=pickVoice}catch(e){}}
 const stop=()=>{playing=false;clearTimeout(tm);try{synth&&synth.cancel()}catch(e){}if(pb)pb.textContent='▶ تشغيل'};
 const speak=()=>{if(!playing)return;go(cur);const txt=sl[cur].say,rate=+sel.value;
  const next=()=>{if(!playing)return;if(cur<sl.length-1){cur++;speak()}else{stop();mark(x.id,'video');toast('انتهى الفيديو')}};
  if(synth&&voice){try{const u=new SpeechSynthesisUtterance(txt);u.lang='ar';u.voice=voice;u.rate=rate;u.onend=()=>{tm=setTimeout(next,600)};u.onerror=()=>{tm=setTimeout(next,600)};synth.cancel();synth.speak(u);return}catch(e){}}
  tm=setTimeout(next,Math.max(3500,txt.length*75/rate))};
 box.addEventListener('click',e=>{const a=e.target.closest('[data-a]');if(!a)return;const k=a.dataset.a;
  if(k==='prev'){if(playing){stop()}go(cur-1)}if(k==='next'){if(playing){stop()}go(cur+1);if(cur===sl.length-1&&!video)mark(x.id,'show')}
  if(k==='fs'){const d=$('.deck',box);try{document.fullscreenElement?document.exitFullscreen():d.requestFullscreen().catch(()=>toast('ملء الشاشة غير متاح هنا'))}catch(e){toast('ملء الشاشة غير متاح هنا')}}
  if(k==='play'){if(playing){stop()}else{playing=true;pb.textContent='⏸ إيقاف';if(!voice)toast('لا يتوفر صوت عربي في جهازك؛ سيُعرض الفيديو مع الترجمة النصية');speak()}}});
 wrap.addEventListener('scroll',()=>{clearTimeout(wrap.t);wrap.t=setTimeout(()=>{const n=Math.round(Math.abs(wrap.scrollLeft)/wrap.clientWidth);if(n!==cur&&!playing){go(n,false);if(n===sl.length-1&&!video)mark(x.id,'show')}},80)});
 wrap.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')go(cur+1);if(e.key==='ArrowRight')go(cur-1)});
 go(0,false);CLEAN.push(stop);
}

/* ---------- views ---------- */
let CLEAN=[];
const crumbs=a=>`<nav class="crumbs" aria-label="المسار"><a href="#home">الرئيسية</a>${a.map(([t,h])=>` / ${h?`<a href="#${h}">${t}</a>`:`<span>${t}</span>`}`).join('')}</nav>`;

function home(){setG(10);
 const last=S.last&&getLesson(...S.last.split('-').map(Number));
 app.innerHTML=`<section class="hero"><div><h1>تعلّم الفيزياء خطوة بخطوة</h1><p>الصف التاسع (الفصلان الأول والثاني) · الصفوف العاشر والحادي عشر والثاني عشر (الفصل الأول)</p>
 <div class="row">${S.name?`<span>أهلًا ${esc(S.name)} 👋 رصيدك <b>${ar(S.xp)}</b> نقطة</span>`:`<input class="name" id="nm" placeholder="اكتب اسمك" aria-label="اسمك" maxlength="30"><button class="btn" id="nmb" type="button">ابدأ</button>`}</div>
 ${last?`<p style="margin-top:14px"><a class="btn" href="#l${last.id}">تابع من حيث توقفت: ${last.l.t} ←</a></p>`:''}</div><div class="atom"><canvas id="heroc" aria-label="رسم متحرك لذرة" role="img"></canvas><p class="by"><span>تصميم وإعداد</span><b>المعلم سليمان بن سالم العامري</b></p></div></section>
 <ol class="steps3"><li><b>١</b><span>اختر صفك</span></li><li><b>٢</b><span>اختر الدرس</span></li><li><b>٣</b><span>تعلّم بالترتيب: ملخص ← عرض ← فيديو ← مختبر ← لعبة ← تمارين</span></li></ol>
 <h2 class="sec">١. اختر صفك</h2>
 <div class="grades">${GR.map(g=>{const c=C[g];const n=lessonsOf(g).length;const p=gradeProgress(g);return `<a class="gcard" href="#g${g}" style="--g:${c.color}"><div class="band"><span>${GNAME[g]}</span><b>${ar(g)}</b></div><div class="body"><div class="meter" aria-label="التقدّم"><i style="width:${p}%"></i></div><small>${nw(c.units.length,'u')} · ${nw(n,'l')} · أنجزت ${ar(p)}٪</small></div></a>`}).join('')}</div>
 <h2 class="sec">أو تصفّح حسب النوع</h2><div class="feat">${FEATS.map(([i,a,b])=>`<a href="${i==='lab'?'#labs':i==='bank'?'#bank':'#x-'+i}">${ic(i,'ico')}<b>${a}</b><small>${b}</small></a>`).join('')}</div>
 <p class="foot">المحتوى مبني على كتب الطالب والنشاط لمادة الفيزياء (سلطنة عُمان) · <a href="#me">عن المنصة</a>. يعمل التطبيق دون إنترنت بعد تثبيته.</p>`;
 const b=$('#nmb');if(b)b.onclick=()=>{const v=$('#nm').value.trim();if(v){S.name=v;save();home()}};
 heroAnim($('#heroc'));
}
/* صياغة العدد مع المعدود */
const NW={x:['امتحان واحد','امتحانان','امتحانات','امتحانًا'],u:['وحدة واحدة','وحدتان','وحدات','وحدة'],l:['درس واحد','درسان','دروس','درسًا'],d:['درجة واحدة','درجتان','درجات','درجة'],i:['مفردة واحدة','مفردتان','مفردات','مفردة'],q:['سؤال واحد','سؤالان','أسئلة','سؤالًا']};
const nw=(n,k)=>{const w=NW[k];return n===1?w[0]:n===2?w[1]:n>=3&&n<=10?`${ar(n)} ${w[2]}`:`${ar(n)} ${w[3]}`};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function heroAnim(cv){const ctx=cv.getContext('2d');let raf,t=0;const red=matchMedia('(prefers-reduced-motion:reduce)').matches;
 const draw=()=>{const w=cv.width=cv.clientWidth*devicePixelRatio,h=cv.height=cv.clientHeight*devicePixelRatio;const s=Math.min(w,h)/2.4,cx=w/2,cy=h/2;ctx.clearRect(0,0,w,h);
  ctx.lineWidth=2*devicePixelRatio;
  for(let k=0;k<7;k++){ctx.strokeStyle=`rgba(18,164,217,${.08+k*.03})`;ctx.beginPath();for(let x=0;x<=w;x+=6){const y=h*.85+Math.sin(x/(40*devicePixelRatio)+t*2+k)*(8+k*3)*devicePixelRatio-k*10*devicePixelRatio;x?ctx.lineTo(x,y):ctx.moveTo(x,y)}ctx.stroke()}
  [0,60,120].forEach((a,k)=>{ctx.save();ctx.translate(cx,cy);ctx.rotate(a*Math.PI/180);ctx.strokeStyle='rgba(2,132,199,.45)';ctx.beginPath();ctx.ellipse(0,0,s,s*.38,0,0,7);ctx.stroke();const ph=t*(1.2+k*.3)+k*2;ctx.fillStyle='#0284c7';ctx.beginPath();ctx.arc(Math.cos(ph)*s,Math.sin(ph)*s*.38,6*devicePixelRatio,0,7);ctx.fill();ctx.restore()});
  const cols=['#f472b6','#94a3b8','#f472b6','#94a3b8','#f472b6'];[[0,0],[1,0],[-.5,.9],[.5,.9],[0,-.9]].forEach(([x,y],k)=>{ctx.fillStyle=cols[k];ctx.beginPath();ctx.arc(cx+x*9*devicePixelRatio,cy+y*9*devicePixelRatio,9*devicePixelRatio,0,7);ctx.fill()});
  t+=.012;if(!red)raf=requestAnimationFrame(draw)};draw();CLEAN.push(()=>cancelAnimationFrame(raf))}

const BANKS={9:{items:()=>window.BANK9||[],dir:'bank9',pre:'9:',n:6,yrs:'٢٠٢٤/٢٠٢٥ – ٢٠٢٥/٢٠٢٦'},10:{items:()=>window.BANK10||[],dir:'bank10',pre:'',n:9,yrs:'٢٠٢٢/٢٠٢٣ – ٢٠٢٥/٢٠٢٦'}};
const bankAll=g=>BANKS[g]?BANKS[g].items():[];
const XB={11:{it:()=>window.BANK11||[],an:()=>window.A11||{},dir:'bank11',h1:'الامتحانات النهائية السابقة – الفيزياء',kind:'امتحان',tot:'٦٠',time:'ساعتان ونصف'},12:{it:()=>window.BANK12||[],an:()=>window.A12||{},dir:'bank12',h1:'امتحانات دبلوم التعليم العام – الفيزياء',kind:'دبلوم',tot:'٧٠',time:'ثلاث ساعات'}};
const XBof=(g,u)=>XB[g]?XB[g].it().filter(b=>b[1]===u):[];const XEX=g=>[...new Set(XB[g].it().map(b=>b[2]))];
const B12=()=>XB[12].it(),EX12=()=>XEX(12);
const spr=(d,f,y,h,w,alt)=>`<span class="spr" role="img" aria-label="${alt}" title="اضغط للتكبير" tabindex="0" style="aspect-ratio:${w}/${h}"><img src="assets/${d}/${f}.webp" style="margin-top:-${(y/w*100).toFixed(4)}%" loading="lazy" alt=""></span>`;

const prio=(g,u)=>{const m=ASSESS.BP[g].units[u-1];return g===10?m>=7:g===9?semOf(9,u)===1&&m>=5:false};
const FEATS=[['sum','ملخصات','نقاط مركّزة ومعادلات ومصطلحات'],['show','عروض تقديمية','شرائح لكل درس'],['video','فيديو بصوت','شرح متحرك مع ترجمة'],['lab','مختبرات افتراضية',`${ar(Object.keys(LABS).length)} محاكاة تفاعلية`],['game','ألعاب تعليمية','مطابقة، سباق، صح أم خطأ، حروف'],['test','اختبارات','قصيرة لكل وحدة ونهائية وفق جدول المواصفات'],['bank','بنك الاختبارات السابقة',`${nw(bankAll(9).length+bankAll(10).length,'q')} من ${ar(15)} اختبارًا نهائيًا – التاسع والعاشر، و${nw(XEX(11).length+EX12().length,'x')} للحادي عشر والثاني عشر بنماذج إجابتها`]];
function hub(kind){const f=FEATS.find(x=>x[0]===kind);if(!f||kind==='lab'||kind==='bank')return notFound();
 app.innerHTML=crumbs([[f[1]]])+`<div class="ghead"><div><h1>${f[1]}</h1><p>${kind==='test'?'الاختبارات مبنية وفق وثيقة تقويم تعلّم الطلبة: اختبار قصير لكل وحدة (١٠ درجات) واختبار نهائي تجريبي بجدول المواصفات.':'اختر الصف ثم الدرس.'}</p></div></div>
 <div class="hubtabs">${GR.map(g=>`<a class="btn alt" href="#x-${kind}" data-g="${g}">${GNAME[g]}</a>`).join('')}</div>
 ${GR.map(g=>`<div class="hubg" data-g="${g}" hidden><div class="units">${C[g].units.map((u,ui)=>`<section class="unit"><h3><span class="n">الوحدة ${UNAME[ui+1]}</span>${u.t}</h3>${kind==='test'
  ?`<div class="row"><a class="btn sm" href="#t${g}-${ui+1}">${ic('test')} اختبار قصير (١٠ درجات)</a><a class="btn alt sm" href="#r${g}-${ui+1}">${ic('rev')} مراجعة الوحدة</a></div>`
  :`<div class="lessons">${u.L.map((l,li)=>`<a class="lesson" href="#l${g}-${ui+1}-${li+1}-${kind}"><span class="c">${ar(l.c)}</span><span>${l.t}</span></a>`).join('')}</div>`}</section>`).join('')}</div>${kind==='test'?`<div class="row" style="margin-top:14px">${(hasSem(g)?[1,2]:[0]).map(s=>`<a class="btn" href="#f${s===2?g+'-2':g}">${ic('test')} الاختبار النهائي التجريبي – ${GNAME[g]}${s?' – '+SEM[s]:''} (${ar(ASSESS.BP[g].total)} درجة)</a>`).join('')}${BANKS[g]?` <a class="btn alt" href="#b${g}">${ic('bank')} بنك الاختبارات السابقة</a>`:''}</div>`:''}</div>`).join('')}`;
 const pick=g=>{setG(g);$$('.hubg').forEach(d=>d.hidden=+d.dataset.g!==g);$$('.hubtabs a').forEach(a=>a.classList.toggle('alt',+a.dataset.g!==g));HUBG=g};
 $('.hubtabs').onclick=e=>{const a=e.target.closest('a');if(!a)return;e.preventDefault();pick(+a.dataset.g)};
 pick(HUBG);
}
let HUBG=10;
/* دليل امتحان الصف التاسع لكل فصل */
const guide9=g=>{const bp=ASSESS.BP[g];return `<div class="card guide"><h2>${ic('test')} دليل الامتحان</h2><p><b>${SEM[1]}:</b> ${bp.note} ${bp.items}. التوزيع وأوزان الوحدات مستخلصة من نماذج إجابة اختبارات ٢٠٢٥/٢٠٢٦، وابدأ بالوحدات المميزة بـ«أولوية» (مجموعها ٢٥ درجة من ٤٠).</p><p><b>${SEM[2]}:</b> أوزان الوحدات <b>مقترحة للتدريب</b> وليست رسمية، بالدرجة والزمن نفسيهما.</p><div class="row"><a class="btn sm" href="#f${g}">${ic('test')} النهائي التجريبي – ${SEM[1]}</a><a class="btn sm" href="#f${g}-2">${ic('test')} النهائي التجريبي – ${SEM[2]}</a><a class="btn alt sm" href="#b${g}">${ic('bank')} بنك الاختبارات السابقة</a></div></div>`};
function grade(g){HUBG=g;setG(g);const c=C[g];
 const CARD=(u,ui)=>{const best=S.tests[`${g}-${ui+1}`];return `<section class="unit" id="u${g}-${ui+1}"><h3><span class="n">الوحدة ${UNAME[ui+1]}</span>${u.t}${(()=>{const m=ASSESS.BP[g].units[ui];return `<span class="wt">${ar(m)} / ${ar(ASSESS.BP[g].total)} درجة${u.s===2?' (مقترح)':''}</span>${prio(g,ui+1)?'<span class="prio">أولوية</span>':''}`})()}</h3><div class="lessons">${u.L.map((l,li)=>{const id=`${g}-${ui+1}-${li+1}`;const st=stars(id);return `<a class="lesson" href="#l${id}"><span class="c">${ar(l.c)}</span><span>${l.t}</span><span class="s" aria-label="${st} نجوم">${'★'.repeat(st)}${'☆'.repeat(3-st)}</span></a>`}).join('')}</div>
 <div class="row"><a class="btn alt sm" href="#r${g}-${ui+1}">${ic('rev')} مراجعة الوحدة</a><a class="btn sm" href="#t${g}-${ui+1}">${ic('test')} اختبار قصير</a>${bankAll(g).some(b=>b[1]===ui+1)||XBof(g,ui+1).length?`<a class="btn alt sm" href="#b${g}-${ui+1}">${ic('bank')} أسئلة سابقة</a>`:''}${best!=null?`<span class="note">أفضل نتيجة: ${ar(best)}٪</span>`:''}</div></section>`};
 app.innerHTML=crumbs([[GNAME[g]]])+`<div class="ghead"><div><h1>فيزياء ${GNAME[g]}</h1><p>${hasSem(g)?'الفصلان الدراسيان الأول والثاني':SEM[1]} · ${nw(c.units.length,'u')} · ${nw(lessonsOf(g).length,'l')} · أنجزت ${ar(gradeProgress(g))}٪</p></div>${hasSem(g)?'':`<a class="btn w" href="#f${g}">${ic('test')} الاختبار النهائي التجريبي</a>`}</div>
 ${hasSem(g)?guide9(g):(()=>{const bp=ASSESS.BP[g];return `<div class="card guide"><h2>${ic('test')} دليل الامتحان</h2><p>${bp.note} ${bp.items}. يُعرض بجانب كل وحدة وزنها في الامتحان${g===10?'، وابدأ بالوحدات المميزة بـ«أولوية» (مجموعها ٣٧ درجة من ٦٠)':''}.</p><div class="row"><a class="btn sm" href="#f${g}">${ic('test')} الاختبار النهائي التجريبي (${ar(bp.total)} درجة)</a>${g===10?`<a class="btn alt sm" href="#b10">${ic('bank')} بنك الاختبارات السابقة</a>${mapImgLink(19,'القوانين في صفحة')}`:g===11?`<a class="btn alt sm" href="#b11">${ic('bank')} الامتحانات النهائية السابقة ونماذج إجابتها</a>`:g===12?`<a class="btn alt sm" href="#b12">${ic('bank')} امتحانات الدبلوم السابقة ونماذج إجابتها</a>`:''}</div></div>`})()}
 ${(hasSem(g)?[1,2]:[0]).map(s=>`<h2 class="sec" ${s?`id="sem${s}"`:''}>${s?SEM[s]:'٢. اختر الدرس'}</h2><div class="units">${c.units.map((u,ui)=>s&&u.s!==s?'':CARD(u,ui)).join('')}</div>`).join('')}`;
}

const TABS=[['sum','الملخص'],['show','العرض'],['video','الفيديو'],['lab','المختبر'],['game','الألعاب'],['ex','التمارين']];
function lesson(g,u,i,tab){const x=getLesson(g,u,i);if(!x)return notFound();setG(g);tab=TABS.some(t=>t[0]===tab)?tab:'sum';S.last=x.id;save();
 const all=lessonsOf(g),k=all.findIndex(y=>y.id===x.id),prev=all[k-1],next=all[k+1];
 app.innerHTML=crumbs([[GNAME[g],'g'+g],[`الوحدة ${UNAME[u]}`,`g${g}`],[x.l.t]])+`<div class="lhead"><div><span class="code">الدرس ${ar(x.l.c)} · ${x.unit.t}</span><h1>${x.l.t}</h1></div><span class="note">نجوم التمارين: <b style="color:var(--warn)">${'★'.repeat(stars(x.id))}${'☆'.repeat(3-stars(x.id))}</b></span></div>
 <div class="tabs stepper" role="tablist">${TABS.map(([k,t],n)=>{const done=S.les[x.id]&&S.les[x.id].v[k];return `<button type="button" role="tab" data-t="${k}" aria-selected="${k===tab}" class="${done?'done':''}"><i>${done?'✓':ar(n+1)}</i>${t}</button>`}).join('')}</div><div id="pane"></div>
 ${(()=>{const n=TABS.findIndex(t=>t[0]===tab),pv=TABS[n-1],nx=TABS[n+1];return `<div class="stepnav">${pv?`<button type="button" class="btn alt" data-t="${pv[0]}">→ ${pv[1]}</button>`:'<span></span>'}<span class="note">الخطوة ${ar(n+1)} من ${ar(TABS.length)}</span>${nx?`<button type="button" class="btn" data-t="${nx[0]}">التالي: ${nx[1]} ←</button>`:(next?`<a class="btn" href="#l${next.id}">الدرس التالي ←</a>`:`<a class="btn" href="#t${g}-${u}">اختبار الوحدة ←</a>`)}</div>`})()}
 <div class="row lnav">${prev?`<a class="btn alt sm" href="#l${prev.id}">→ الدرس السابق</a>`:'<span></span>'}${next?`<a class="btn alt sm" href="#l${next.id}">الدرس التالي ←</a>`:`<a class="btn alt sm" href="#t${g}-${u}">اختبار الوحدة</a>`}</div>`;
 const goTab=e=>{const b=e.target.closest('[data-t]');if(b){const bottom=!!e.target.closest('.stepnav');history.replaceState(null,'',`#l${x.id}${b.dataset.t==='sum'?'':'-'+b.dataset.t}`);route();if(bottom){const t=$('.tabs');if(t)window.scrollTo({top:Math.max(0,t.getBoundingClientRect().top+scrollY-80),behavior:'smooth'})}}};
 $('.tabs').onclick=goTab;$('.stepnav').onclick=goTab;
 {const sb=$('.tabs [aria-selected=true]');if(sb)sb.scrollIntoView({block:'nearest',inline:'center'})}
 const pane=$('#pane'),l=x.l;
 if(tab==='sum'){mark(x.id,'sum');pane.innerHTML=`${l.o?`<div class="card"><h2>أهداف التعلّم</h2><ul class="obj">${l.o.map(o=>`<li>${o}</li>`).join('')}</ul></div>`:''}
  ${window.ILLUS&&ILLUS.forLesson(x.id).length?`<div class="card"><h2>توضيح متحرك</h2><div class="figs">${ILLUS.forLesson(x.id).map(il=>`<figure class="sumfig">${il.svg}<figcaption>${il.cap}</figcaption></figure>`).join('')}</div></div>`:''}
  <div class="card"><h2>ملخص الدرس</h2><ul class="pts">${l.p.map((p,k)=>`<li><b>${ar(k+1)}</b><span>${p}</span></li>`).join('')}</ul></div>
  ${l.e&&l.e.length?`<div class="card"><h2>المعادلات والعلاقات</h2><div class="eqs">${l.e.map(([f,d])=>`<div class="eq"><div class="f">${f}</div><small>${d}</small></div>`).join('')}</div></div>`:''}
  ${l.k&&l.k.length?`<div class="card"><h2>المصطلحات العلمية</h2><div class="terms">${l.k.map(([a,b])=>`<div class="term"><b>${a}</b><br>${b}</div>`).join('')}</div></div>`:''}
  ${l.x?`<div class="card"><h2>مثال محلول</h2>${l.x}</div>`:''}`}
 if(tab==='show'){deck(pane,x,false)}
 if(tab==='video'){videoPane(pane,x)}
 if(tab==='lab'){mark(x.id,'lab');const ids=[].concat(l.lab||[]);pane.innerHTML=ids.length>1?`<div class="row" style="margin:8px 0">${ids.map((id,n)=>`<button class="btn ${n?'alt':''} sm" data-lab="${id}" type="button">${LABS[id].t}</button>`).join('')}</div><div id="labbox"></div>`:'<div id="labbox"></div>';
  const open=id=>{runClean();CLEAN.push(LABMOUNT($('#labbox'),id))};open(ids[0]);
  pane.onclick=e=>{const b=e.target.closest('[data-lab]');if(b){$$('[data-lab]',pane).forEach(z=>z.classList.toggle('alt',z!==b));open(b.dataset.lab)}}}
 if(tab==='game'){mark(x.id,'game');CLEAN.push(GAMES.stop);GAMES.hub(pane,{terms:l.k||[],items:()=>allItems(l),mc:()=>mcItems(l),title:l.t})}
 if(tab==='ex'){mark(x.id,'ex');const box=document.createElement('div');pane.appendChild(box);pane.insertAdjacentHTML('afterbegin',`<p class="note">التمارين مرتبة من الأسهل إلى الأصعب، ولكل سؤال هدف التقويم ومستوى صعوبته. أجب عن الأسئلة لتظهر التغذية الراجعة فورًا. تُحسب أفضل نتيجة لك في نجوم الدرس. للأسئلة العددية: اكتب الرقم فقط (يُقبل فرق بسيط في التقريب).</p>`);
  quiz(box,leveled(allItems(l)),{g,onDone:p=>{const r=L(x.id);if(p>r.q){r.q=p;save()}const b=document.createElement('button');b.className='btn alt';b.textContent='أعد التمارين بترتيب جديد';b.onclick=()=>route();box.appendChild(b)}})}
}
function runClean(){CLEAN.forEach(f=>{try{f()}catch(e){}});CLEAN=[]}

function review(g,u){const unit=C[g]&&C[g].units[u-1];if(!unit)return notFound();setG(g);
 const terms=unit.L.flatMap(l=>l.k||[]),eqs=unit.L.flatMap(l=>l.e||[]);
 app.innerHTML=crumbs([[GNAME[g],'g'+g],[`مراجعة الوحدة ${UNAME[u]}`]])+`<div class="ghead"><div><h1>مراجعة: ${unit.t}</h1><p>أهم الأفكار والمعادلات والمصطلحات في الوحدة ${UNAME[u]}، مع تدريب سريع ولعبة تحدٍّ.</p></div><a class="btn w" href="#t${g}-${u}">ابدأ الاختبار القصير</a></div>
 ${g===10&&MAP10[u]?`<div class="card"><h2>${ic('map')} الخريطة الذهنية للوحدة</h2><p class="note">من «رحلة الفيزياء: ١١ محطة» – إعداد المعلم سليمان بن سالم العامري. اقرأ الوسط ثم الفروع، واضغط على الصورة لتكبيرها.</p><div class="maps">${MAP10[u].map(n=>mapImg(n,'الخريطة الذهنية: '+unit.t)).join('')}</div></div>
 <div class="card bankcta"><div><h2>${ic('bank')} أسئلة الاختبارات النهائية السابقة</h2><p>${nw(bankOf(10,u).length,'q')} من اختبارات ٢٠٢٢/٢٠٢٣ – ٢٠٢٥/٢٠٢٦ في هذه الوحدة، مصنفة حسب المستوى.</p></div><a class="btn" href="#b10-${u}">افتح بنك الوحدة</a></div>`:''}${g!==10&&bankOf(g,u).length?`<div class="card bankcta"><div><h2>${ic('bank')} أسئلة الاختبارات النهائية السابقة</h2><p>${nw(bankOf(g,u).length,'q')} من اختبارات ${BANKS[g].yrs} في هذه الوحدة مع نموذج الإجابة.</p></div><a class="btn" href="#b${g}-${u}">افتح بنك الوحدة</a></div>`:''}
 ${XBof(g,u).length?`<div class="card bankcta"><div><h2>${ic('bank')} أسئلة ${g===12?'امتحانات الدبلوم':'الامتحانات النهائية'} السابقة</h2><p>${nw(XBof(g,u).length,'q')} من امتحانات ٢٠٢٤/٢٠٢٥ و٢٠٢٥/٢٠٢٦ في هذه الوحدة، مع نموذج الإجابة الرسمي لكل سؤال.</p></div><a class="btn" href="#b${g}-${u}">افتح بنك الوحدة</a></div>`:''}
 <div class="card"><h2>ملخص دروس الوحدة</h2>${unit.L.map((l,k)=>`<details ${k?'':'open'} style="margin:8px 0"><summary style="cursor:pointer;font-weight:800;font-size:17px">${ar(l.c)} ${l.t}</summary><ul>${l.p.map(p=>`<li>${p}</li>`).join('')}</ul></details>`).join('')}</div>
 ${eqs.length?`<div class="card"><h2>معادلات الوحدة</h2><div class="eqs">${eqs.map(([f,d])=>`<div class="eq"><div class="f">${f}</div><small>${d}</small></div>`).join('')}</div></div>`:''}
 <div class="card"><h2>بطاقات المصطلحات</h2><p class="note">اضغط على البطاقة لقلبها ورؤية التعريف.</p><div class="mem" id="flash">${terms.map(([a,b],k)=>`<button class="mc" type="button" data-k="${k}">${a}</button>`).join('')}</div></div>
 <div class="card"><h2>لعبة تحدي الوحدة</h2><div id="ug"></div></div>
 <div class="card"><h2>تدريب متدرّج (١٠ أسئلة من الأسهل إلى الأصعب)</h2><div id="prac"></div></div>`;
 $('#flash').onclick=e=>{const b=e.target.closest('.mc');if(!b)return;const [a,d]=terms[+b.dataset.k];const o=b.classList.toggle('open');b.innerHTML=o?d:a};
 const pool=()=>unit.L.flatMap(l=>allItems(l));
 CLEAN.push(GAMES.stop);GAMES.hub($('#ug'),{terms,items:pool,mc:()=>unit.L.flatMap(l=>mcItems(l)),title:unit.t});
 quiz($('#prac'),leveled(shuffle(pool()).slice(0,10)),{g});
}
/* ---------- الاختبارات وفق جداول المواصفات الرسمية ---------- */
function partsOf(g,us){const out=[];us.forEach(ui=>C[g].units[ui-1].L.forEach((l,li)=>{mcItems(l).forEach(it=>out.push(Object.assign(it,{u:ui,li})));numItems(l).forEach(it=>out.push(Object.assign(it,{u:ui,li})))}));return out}
const poolMarks=(g,u)=>partsOf(g,[u]).reduce((a,p)=>a+p.marks,0);
function quizPlan(g,u){const p=ASSESS.plan(g,'quiz',u);const n=C[g].units.length;
 if(poolMarks(g,u)<14){const nb=u>1&&semOf(g,u-1)===semOf(g,u)?u-1:u+1;if(nb<=n){const mine=Math.min(5,poolMarks(g,u));p.unitMarks={[u]:mine,[nb]:10-mine};p.extra=nb}}
 return p}
function specTable(g,final,paper,p){const bp=ASSESS.BP[g];const gn=k=>g<=10?ASSESS.GOALS10[k]:(k==='k'?'AO1 المعرفة والفهم':'AO2 التطبيق والتحليل والتقييم');
 const T=final?bp.goals:bp.quiz;
 return `<table class="bp"><caption>جدول المواصفات${final?' (امتحان نهاية الفصل)':' (الاختبار القصير)'}</caption><tr><th>البند</th><th>${g===9?(final&&p.sem===2?'توزيع مقترح':final?'نماذج ٢٠٢٥/٢٠٢٦':'التوزيع المستهدف'):'المواصفة الرسمية'}</th><th>هذا النموذج</th></tr>
 <tr><td>عدد المفردات</td><td>${final?bp.items:'٥–٧ مفردات'}</td><td>${ar(paper.items)}</td></tr>
 <tr><td>الدرجة الكلية</td><td>${ar(final?bp.total:10)}</td><td>${ar(paper.marks)}</td></tr>
 ${Object.keys(T).map(k=>`<tr><td>${gn(k)}</td><td>${ar(T[k])}</td><td>${ar(paper.got[k]||0)}</td></tr>`).join('')}
 ${final?`<tr><td>منخفض / متوسط / مرتفع الصعوبة</td><td>${ar(Math.round(bp.total*.4))} / ${ar(Math.round(bp.total*.4))} / ${ar(Math.round(bp.total*.2))}</td><td>${ar(paper.lvGot.l)} / ${ar(paper.lvGot.m)} / ${ar(paper.lvGot.h)}</td></tr>`:''}
 <tr><td>الاختيار من متعدد</td><td>${final?`${nw(p.singles,'i')} (درجة لكل مفردة)`:'مفردتان'}</td><td>${ar(paper.singles)}</td></tr>
 <tr><td>مفردات الإجابة الطويلة</td><td>${final?'مفردتان على الأقل':'مفردة واحدة (٤–٥ درجات)'}</td><td>${ar(paper.longs)}</td></tr>
 <tr><td>زمن الإجابة</td><td>${final?(g===9?'ساعة ونصف':g===10?'ساعتان':g===11?'ساعتان ونصف':'ثلاث ساعات'):'حصة دراسية واحدة'}</td><td>${ar(p.mins)} دقيقة</td></tr></table>`}
function exam(g,u,sem=1){const final=!u;if(!C[g]||(!final&&!C[g].units[u-1]))return notFound();setG(g);
 const bp=ASSESS.BP[g];const p=final?ASSESS.plan(g,'final',0,sem):quizPlan(g,u);p.sem=final?sem:semOf(g,u);const sn=hasSem(g)?' – '+SEM[p.sem]:'';p.mins=final?bp.time:40;
 const us=Object.keys(p.unitMarks).map(Number);const paper=ASSESS.compose(g,partsOf(g,us),p);
 const key=`${g}-${u}`,fk=finKey(g,sem);const best=final?S.finals[fk]:S.tests[key];
 const unitNames=C[g].units.map((x,k)=>`الوحدة ${UNAME[k+1]}: ${x.t}`);
 const wt=final?'':(()=>{const m=bp.units[u-1];return m?` · وزن الوحدة${g===9&&p.sem===2?' المقترح':''} في امتحان نهاية الفصل ${nw(m,'d')} من ${ar(bp.total)}`:''})();
 app.innerHTML=crumbs([[GNAME[g],'g'+g],[final?'الاختبار النهائي التجريبي'+sn:`الاختبار القصير – الوحدة ${UNAME[u]}`]])+`<div class="ghead"><div><h1>${final?'الاختبار النهائي التجريبي'+sn:'اختبار قصير: '+C[g].units[u-1].t}</h1><p>${nw(paper.items,'i')} · ${nw(paper.marks,'d')} · الزمن ${ar(p.mins)} دقيقة${p.extra?` · يشمل أيضًا دروس الوحدة ${UNAME[p.extra]}`:''}${wt}${best!=null?` · أفضل نتيجة سابقة ${ar(best)}٪`:''}</p></div></div>
 <div id="intro" class="card"><h2>تعليمات الاختبار</h2><ul><li>${g===9?(p.sem===2?'أوزان وحدات الفصل الثاني في هذا النموذج <b>مقترحة للتدريب</b> وليست جدول مواصفات رسميًا، وروعي فيها':'بُني هذا النموذج على غرار <b>اختبارات نهاية الفصل الأول ٢٠٢٥/٢٠٢٦</b> للصف التاسع:'):'بُني هذا النموذج وفق <b>وثيقة تقويم تعلّم الطلبة في مواد العلوم</b> (إصدار ٢٠٢٦/٢٠٢٧):'} توزيع الدرجات حسب أهداف التقويم ومستويات الصعوبة${final?' وأوزان الوحدات':''}.</li><li>القسم الأول أسئلة اختيار من متعدد (درجة لكل مفردة)، والقسم الثاني مفردات قصيرة وطويلة من عدة أجزاء (أ، ب، ج...)، والدرجة مكتوبة بجانب كل جزء [ ].</li><li>في المسائل الحسابية اكتب القيمة العددية فقط بالوحدة المذكورة، ويُسمح باستخدام الآلة الحاسبة غير القابلة للبرمجة.</li><li>عند انتهاء الوقت تُسلَّم الإجابات تلقائيًا، ثم تظهر درجتك مع تحليلها حسب الأهداف${final?' والوحدات':''} والحلول.</li></ul>${specTable(g,final,paper,p)}<button class="btn" id="go" type="button">ابدأ الاختبار</button></div><div id="exam"></div>`;
 $('#go').onclick=()=>{$('#intro').remove();const box=$('#exam');box.insertAdjacentHTML('beforebegin','<div class="timer" id="tmr"><span>الوقت المتبقي</span><span id="tl"></span></div>');
  let left=p.mins*60;const tl=$('#tl');const tick=()=>{const h=Math.floor(left/3600),m=Math.floor(left%3600/60),s2=left%60;tl.textContent=ar(`${h?h+':'+String(m).padStart(2,'0'):m}:${String(s2).padStart(2,'0')}`);if(left--<=0){clearInterval(iv);toast('انتهى الوقت');q.finish()}};
  const q=quiz(box,paper.parts,{exam:true,g,marks:true,units:final||p.extra?unitNames:null,onDone:pc=>{clearInterval(iv);$('#tmr').remove();if(final){if(!(S.finals[fk]>=pc))S.finals[fk]=pc}else{if(!(S.tests[key]>=pc))S.tests[key]=pc}save()}});
  const iv=setInterval(tick,1000);tick();CLEAN.push(()=>clearInterval(iv))};
}
/* ---------- الخرائط الذهنية وبنك أسئلة الاختبارات السابقة (الصف العاشر) ---------- */
const MAP10={1:[3,4],2:[5,6],3:[7],4:[8,9],5:[10,11],6:[12],7:[13],8:[14],9:[15,16],10:[17],11:[18]};
const mapImg=(n,alt)=>`<a class="mapimg" href="assets/maps10/m-${String(n).padStart(2,'0')}.webp" target="_blank" rel="noopener"><img src="assets/maps10/m-${String(n).padStart(2,'0')}.webp" width="994" height="1404" loading="lazy" alt="${alt}"></a>`;
const LVK={k:'معرفة',a:'تطبيق',r:'استدلال'},DFK={l:'منخفض',m:'متوسط',h:'مرتفع'};
const bankOf=(g,u)=>bankAll(g).filter(b=>b[1]===u);
/* ---------- امتحانات دبلوم التعليم العام السابقة (الصف الثاني عشر) مع نماذج الإجابة الرسمية ---------- */
function xbIndex(g){setG(g);const X=XB[g],ex=XEX(g),all=X.it(),s2=all.filter(b=>!b[1]).length;
 app.innerHTML=crumbs([['بنك الاختبارات','bank'],[GNAME[g]]])+`<div class="ghead"><div><h1>${X.h1} – ${GNAME[g]}</h1><p>الفصل الدراسي الأول · ${nw(ex.length,'x')} · ${nw(all.length,'q')} مقسّمة حسب الوحدات، ولكل سؤال نموذج الإجابة الرسمي (الإجابة، توزيع الدرجات، الوحدة، هدف التقويم).${s2?` يشمل الامتحان الشامل ${nw(s2,'q')} من الفصل الدراسي الثاني تظهر في عرض الامتحان كاملًا فقط.`:''}</p></div></div>
 <div class="card"><h2>كيف تستخدم البنك؟</h2><ol class="obj"><li>تدرّب حسب الوحدة بعد إنهاء دروسها، أو حلّ امتحانًا كاملًا في ${X.time} كما في الامتحان الرسمي (${X.tot} درجة).</li><li>حلّ السؤال في دفترك أولًا، ثم افتح «نموذج الإجابة الرسمي» وصحّح لنفسك.</li><li>ضع علامة «حللته» لتتابع تقدّمك.</li></ol></div>
 <h2 class="sec">حسب الوحدة</h2><div class="units">${C[g].units.map((u,k)=>{const b=XBof(g,k+1);const done=b.filter(x=>S.bk&&S.bk[g+':'+x[0]]).length;return `<a class="unit bankunit" href="#b${g}-${k+1}"><h3><span class="n">الوحدة ${UNAME[k+1]}</span>${u.t}<span class="wt">${ar(ASSESS.BP[g].units[k])} / ${X.tot} درجة</span></h3><p class="note">${nw(b.length,'q')} · حللت ${ar(done)}</p><div class="meter"><i style="width:${b.length?Math.round(done/b.length*100):0}%"></i></div></a>`}).join('')}</div>
 <h2 class="sec">امتحانات كاملة</h2><div class="units">${ex.map((e,k)=>`<a class="unit bankunit" href="#b${g}-e${k+1}"><h3><span class="n">امتحان</span>${e}</h3><p class="note">${nw(all.filter(b=>b[2]===e).length,'i')}${/الشامل/.test(e)?' · يشمل الفصلين الدراسيين':` · ${X.tot} درجة · ${X.time}`}</p></a>`).join('')}</div>`}
function xbView(g,sel){S.bk=S.bk||{};setG(g);const X=XB[g],ex=XEX(g);let B,title,sub2,crumb;
 if(sel[0]==='e'){const e=ex[+sel.slice(1)-1];if(!e)return notFound();B=X.it().filter(b=>b[2]===e).sort((a,b)=>a[3]-b[3]);title='امتحان '+e;sub2=`${nw(B.length,'i')}${/الشامل/.test(e)?' · يشمل الفصلين الدراسيين':` · ${X.tot} درجة · ${X.time}`} · مرتبة كما في ورقة الامتحان`;crumb=e}
 else{const u=+sel,unit=C[g].units[u-1];if(!unit)return notFound();B=XBof(g,u);title=(g===12?'أسئلة الدبلوم السابقة: ':'أسئلة الامتحانات السابقة: ')+unit.t;sub2=`${nw(B.length,'q')} · وزن الوحدة ${nw(ASSESS.BP[g].units[u-1],'d')} من ${X.tot}`;crumb=`الوحدة ${UNAME[u]}`}
 app.innerHTML=crumbs([['بنك الاختبارات','bank'],[GNAME[g],'b'+g],[crumb]])+`<div class="ghead"><div><h1>${title}</h1><p>${sub2}</p></div>${sel[0]!=='e'?`<a class="btn w" href="#r${g}-${sel}">${ic('rev')} مراجعة الوحدة</a>`:''}</div>
 ${sel[0]!=='e'?`<div class="chips" role="group" aria-label="تصفية حسب الامتحان"><button type="button" class="chip on" data-f="">الكل</button>${ex.map(e=>`<button type="button" class="chip" data-f="${e}">${e} (${ar(B.filter(b=>b[2]===e).length)})</button>`).join('')}<button type="button" class="chip" data-f="todo">لم أحلّه بعد</button></div>`:''}
 <div class="bank">${B.map(b=>`<article class="bq" data-ex="${b[2]}" data-id="${g}:${b[0]}"><header><b>${ar(b[3])}</b><span>${X.kind} ${b[2]}</span><small>${b[1]?`الوحدة ${UNAME[b[1]]}: ${C[g].units[b[1]-1].t}`:'من الفصل الدراسي الثاني'}</small></header>${spr(X.dir,b[6],b[7],b[4],1000,`المفردة ${ar(b[3])} من امتحان ${b[2]}`)}
  <details class="ansm"><summary>نموذج الإجابة الرسمي</summary><p class="note">ابحث في الجدول عن «رقم المفردة» ${ar(b[3])}، فقد تتضمن الصفحة مفردات أخرى.</p><div class="ansimgs" data-p="${b[5].join(',')}"></div></details>
  <label class="done"><input type="checkbox" ${S.bk[g+':'+b[0]]?'checked':''}> حللته</label></article>`).join('')}</div>`;
 $$('details.ansm').forEach(d=>d.addEventListener('toggle',()=>{const box=$('.ansimgs',d);if(d.open&&!box.innerHTML)box.innerHTML=box.dataset.p.split(',').map(p=>{const a=X.an()[p];return a?spr(X.dir,a[0],a[1],a[2],1200,'صفحة من نموذج الإجابة الرسمي'):''}).join('')}));
 const zoom=sp=>{const o=document.createElement('div');o.className='zoomov';o.innerHTML='<button type="button" class="btn sm" aria-label="إغلاق">✕ إغلاق</button><div class="zin"></div>';$('.zin',o).append(sp.cloneNode(true));const close=()=>{o.remove();document.removeEventListener('keydown',esc)},esc=e=>{if(e.key==='Escape')close()};o.onclick=e=>{if(e.target===o||e.target.closest('button'))close()};document.addEventListener('keydown',esc);document.body.append(o);$('button',o).focus()};
 $('.bank').addEventListener('click',e=>{const sp=e.target.closest('.spr');if(sp)zoom(sp)});
 $('.bank').addEventListener('keydown',e=>{const sp=e.target.closest('.spr');if(sp&&(e.key==='Enter'||e.key===' ')){e.preventDefault();zoom(sp)}});
 const ch=$('.chips');if(ch)ch.onclick=e=>{const c=e.target.closest('.chip');if(!c)return;$$('.chip').forEach(x=>x.classList.toggle('on',x===c));const f=c.dataset.f;$$('.bq').forEach(a=>a.hidden=f==='todo'?!!S.bk[a.dataset.id]:f?a.dataset.ex!==f:false)};
 $('.bank').onchange=e=>{const a=e.target.closest('.bq');if(!a)return;if(e.target.checked)S.bk[a.dataset.id]=1;else delete S.bk[a.dataset.id];save()};
}
function bankHome(){setG(10);app.innerHTML=crumbs([['بنك الاختبارات السابقة']])+`<div class="ghead"><div><h1>بنك الاختبارات النهائية السابقة</h1><p>اختر الصف.</p></div></div><div class="units">${[9,10].map(g=>`<a class="unit bankunit" href="#b${g}" style="--g:${C[g].color}"><h3>${GNAME[g]}</h3><p class="note">${nw(bankAll(g).length,'q')} من ${ar(BANKS[g].n)} اختبارات نهائية (${BANKS[g].yrs})${g===9?' للفصل الدراسي الأول، مع نموذج الإجابة لكل سؤال':''}</p></a>`).join('')}${[11,12].map(g=>`<a class="unit bankunit" href="#b${g}" style="--g:${C[g].color}"><h3>${GNAME[g]}</h3><p class="note">${nw(XEX(g).length,'x')}${g===12?' دبلوم':' نهائية'} (${nw(XB[g].it().length,'q')}) للفصل الدراسي الأول ٢٠٢٤/٢٠٢٥ و٢٠٢٥/٢٠٢٦، مع نموذج الإجابة الرسمي لكل سؤال</p></a>`).join('')}</div>`}
function bankIndex(g){setG(g);const B=bankAll(g),K=BANKS[g],tot=ASSESS.BP[g].total;const cnt=k=>B.filter(b=>b[4].includes(k)).length;
 app.innerHTML=crumbs([['بنك الاختبارات السابقة','bank'],[GNAME[g]]])+`<div class="ghead"><div><h1>بنك أسئلة الاختبارات النهائية – ${GNAME[g]}</h1><p>${nw(B.length,'q')} من ${ar(K.n)} اختبارات نهائية (${K.yrs}) مرتبة حسب وحدات كتاب الطالب ومستويات الأسئلة${g===9?' لـ'+SEM[1]+'، مع نموذج الإجابة':''}. إعداد المعلم سليمان بن سالم العامري.</p></div></div>
 <div class="card"><h2>كيف تستخدم البنك؟</h2><ol class="obj"><li>ابدأ بالوحدات الأعلى وزنًا في الامتحان (المميزة بشارة «أولوية»).</li><li>حلّ السؤال في دفترك أولًا، ثم ${g===9?'قارن بنموذج الإجابة و':''}ضع علامة «حللته» لتتابع تقدّمك.</li><li>صفِّ الأسئلة حسب المستوى: معرفة (${ar(cnt('k'))}) · تطبيق (${ar(cnt('a'))}) · استدلال (${ar(cnt('r'))}).</li></ol>${g===10?`<div class="row">${mapImgLink(2,'دليل الامتحان وأوزان الوحدات')}${mapImgLink(19,'كل القوانين في صفحة')}${mapImgLink(20,'تعريفات متكررة في الاختبارات')}</div>`:''}</div>
 <div class="units">${C[g].units.map((u,k)=>{const b=bankOf(g,k+1);if(!b.length)return '';const done=b.filter(x=>S.bk&&S.bk[K.pre+x[0]]).length;const m=ASSESS.BP[g].units[k];return `<a class="unit bankunit" href="#b${g}-${k+1}"><h3><span class="n">الوحدة ${UNAME[k+1]}</span>${u.t}${prio(g,k+1)?'<span class="prio">أولوية</span>':''}</h3><p class="note">${nw(b.length,'q')} · وزنها ${nw(m,'d')} من ${ar(tot)} · حللت ${ar(done)}</p><div class="meter"><i style="width:${b.length?Math.round(done/b.length*100):0}%"></i></div></a>`}).join('')}</div>`}
const mapImgLink=(n,t)=>`<a class="btn alt sm" href="assets/maps10/m-${String(n).padStart(2,'0')}.webp" target="_blank" rel="noopener">${ic('map')} ${t}</a>`;
function bankView(g,u){const unit=BANKS[g]&&C[g].units[u-1],B=bankOf(g,u);if(!unit||!B.length)return notFound();setG(g);const K=BANKS[g],P=K.pre;S.bk=S.bk||{};const has=n=>bankOf(g,n).length;
 app.innerHTML=crumbs([['بنك الاختبارات – '+GNAME[g],'b'+g],[`الوحدة ${UNAME[u]}`]])+`<div class="ghead"><div><h1>أسئلة الاختبارات السابقة: ${unit.t}</h1><p>${nw(B.length,'q')} · وزن الوحدة ${nw(ASSESS.BP[g].units[u-1],'d')} من ${ar(ASSESS.BP[g].total)} في امتحان نهاية الفصل</p></div><a class="btn w" href="#r${g}-${u}">${g===10?ic('map')+' الخريطة الذهنية والمراجعة':ic('rev')+' مراجعة الوحدة'}</a></div>
 <div class="chips" role="group" aria-label="تصفية حسب المستوى"><button type="button" class="chip on" data-f="">الكل</button>${['k','a','r'].map(k=>`<button type="button" class="chip" data-f="${k}">${LVK[k]} (${ar(B.filter(b=>b[4].includes(k)).length)})</button>`).join('')}<button type="button" class="chip" data-f="todo">لم أحلّه بعد</button></div>
 <div class="bank">${B.map(b=>{const lv=[...b[4]];const many=lv.length>1;return `<article class="bq" data-lv="${b[4]}" data-id="${P+b[0]}"><header><b>${ar(b[7].join(' و'))}</b><span>اختبار ${b[2]}</span><small>${b[3]}</small></header><div class="bqlv">المستوى: ${lv.map((k,j)=>`<span class="qtag g-${k}">${many?ASSESS.LET[j]+') ':''}${LVK[k]}${b[5][j]?' · '+DFK[b[5][j]]:''}</span>`).join('')}</div><a href="assets/${K.dir}/${b[0]}.webp" target="_blank" rel="noopener" title="اضغط للتكبير"><img src="assets/${K.dir}/${b[0]}.webp" width="1000" height="${b[6]}" loading="lazy" alt="سؤال ${b[3]} من اختبار ${b[2]}"></a>${b[8]?`<details class="bans"><summary>نموذج الإجابة</summary><div>${b[8]}</div></details>`:''}<label class="done"><input type="checkbox" ${S.bk[P+b[0]]?'checked':''}> حللته</label></article>`}).join('')}</div>
 <div class="row lnav">${has(u-1)?`<a class="btn alt sm" href="#b${g}-${u-1}">→ الوحدة السابقة</a>`:'<span></span>'}${has(u+1)?`<a class="btn alt sm" href="#b${g}-${u+1}">الوحدة التالية ←</a>`:'<span></span>'}</div>`;
 const filt=f=>$$('.bq').forEach(a=>a.hidden=f==='todo'?!!S.bk[a.dataset.id]:f?!a.dataset.lv.includes(f):false);
 $('.chips').onclick=e=>{const c=e.target.closest('.chip');if(!c)return;$$('.chip').forEach(x=>x.classList.toggle('on',x===c));filt(c.dataset.f)};
 $('.bank').onchange=e=>{const a=e.target.closest('.bq');if(!a)return;if(e.target.checked)S.bk[a.dataset.id]=1;else delete S.bk[a.dataset.id];save()};
}
function labsView(){setG(9);const gs=GR;
 app.innerHTML=crumbs([['المختبرات الافتراضية']])+`<div class="ghead"><div><h1>المختبرات الافتراضية</h1><p>${ar(Object.keys(LABS).length)} محاكاة تفاعلية: غيّر المتغيرات، شاهد النتائج، وسجّل القراءات.</p></div></div>`+
 gs.map(g=>`<h2 class="sec" style="color:${C[g].color}">${GNAME[g]}</h2><div class="labgrid">${Object.entries(LABS).filter(([k,v])=>v.g.includes(g)).map(([k,v])=>`<a class="labcard" href="#lab-${k}" style="--g:${C[g].color}"><span>${ic('lab','ico')}</span><b>${v.t}</b><small>${v.d}</small></a>`).join('')}</div>`).join('');
}
function labView(id){if(!LABS[id])return notFound();setG(LABS[id].g[0]);app.innerHTML=crumbs([['المختبرات','labs'],[LABS[id].t]])+'<div id="labbox"></div>';CLEAN.push(LABMOUNT($('#labbox'),id))}
function me(){setG(10);const done=Object.keys(S.les).length;
 app.innerHTML=crumbs([['تقدّمي']])+`<div class="ghead"><div><h1>${S.name?esc(S.name):'تقدّمي'}</h1><p>تُحفظ بياناتك على هذا الجهاز فقط.</p></div></div>
 <div class="stat"><div><b>${ar(S.xp)}</b>نقطة خبرة</div><div><b>${ar(done)}</b>درسًا بدأتَه</div><div><b>${ar(Object.keys(S.tests).length)}</b>اختبار قصير</div><div><b>${ar(Object.keys(S.bk||{}).length)}</b>سؤالًا سابقًا حللته</div><div><b>${ar(Object.keys(S.finals).length)}</b>اختبار نهائي</div></div>
 ${GR.map(g=>`<div class="card" style="--g:${C[g].color}"><h2>${GNAME[g]} — ${ar(gradeProgress(g))}٪</h2><div class="meter"><i style="width:${gradeProgress(g)}%"></i></div>${C[g].units.map((u,k)=>`<p style="margin:8px 0 0">الوحدة ${UNAME[k+1]}: ${u.t} — الاختبار القصير: <b>${S.tests[`${g}-${k+1}`]!=null?ar(S.tests[`${g}-${k+1}`])+'٪':'لم يُجرَ'}</b></p>`).join('')}${(hasSem(g)?[1,2]:[0]).map(s=>{const f=S.finals[finKey(g,s)];return `<p>الاختبار النهائي التجريبي${s?' – '+SEM[s]:''}: <b>${f!=null?ar(f)+'٪':'لم يُجرَ'}</b></p>`}).join('')}</div>`).join('')}
 <div class="card about"><h2>عن المنصة</h2><p>منصة «فيزيائي» التفاعلية لمادة الفيزياء للصف التاسع (الفصلان الأول والثاني) والصفوف العاشر والحادي عشر والثاني عشر (الفصل الدراسي الأول)، مبنية على كتب الطالب والنشاط في سلطنة عُمان.</p><p>فكرة وتصميم وإعداد: <b>المعلم سليمان بن سالم العامري</b></p><p class="note">© ٢٠٢٦ سليمان بن سالم العامري — جميع الحقوق محفوظة.</p></div>
 <div class="card"><h2>الإعدادات</h2><div class="row"><input class="name" id="nm" value="${esc(S.name)}" placeholder="اسمك" aria-label="الاسم" maxlength="30"><button class="btn" id="sv" type="button">حفظ الاسم</button><button class="btn alt" id="rs" type="button">مسح التقدّم</button></div></div>`;
 $('#sv').onclick=()=>{S.name=$('#nm').value.trim();save();toast('تم الحفظ')};
 $('#rs').onclick=e=>{if(!e.target.dataset.c){e.target.dataset.c=1;e.target.textContent='اضغط مرة أخرى للتأكيد';return}S={name:S.name,les:{},tests:{},finals:{},xp:0,bk:{}};save();me();toast('تم مسح التقدّم')};
}
function notFound(){app.innerHTML='<div class="empty"><h2>الصفحة غير موجودة</h2><a class="btn" href="#home">العودة للرئيسية</a></div>'}

let LASTBASE=null;
function animIn(el){if(!el)return;el.classList.remove('enter');void el.offsetWidth;el.classList.add('enter')}
function route(){runClean();const h=location.hash.slice(1)||'home';let m;
 if(h==='home')home();
 else if(m=h.match(/^g(\d+)$/))C[m[1]]?grade(+m[1]):notFound();
 else if(m=h.match(/^l(\d+)-(\d+)-(\d+)(?:-(\w+))?$/))lesson(+m[1],+m[2],+m[3],m[4]);
 else if(m=h.match(/^r(\d+)-(\d+)$/))review(+m[1],+m[2]);
 else if(m=h.match(/^t(\d+)-(\d+)$/))exam(+m[1],+m[2]);
 else if(m=h.match(/^f(\d+)(-2)?$/))C[m[1]]&&(!m[2]||hasSem(+m[1]))?exam(+m[1],0,m[2]?2:1):notFound();
 else if(h==='bank')bankHome();
 else if(m=h.match(/^b(11|12)$/))xbIndex(+m[1]);
 else if(m=h.match(/^b(11|12)-(e?\d+)$/))xbView(+m[1],m[2]);
 else if(m=h.match(/^b(9|10)$/))bankIndex(+m[1]);
 else if(m=h.match(/^b(9|10)-(\d+)$/))bankView(+m[1],+m[2]);
 else if(h==='labs')labsView();
 else if(m=h.match(/^x-(\w+)$/))hub(m[1]);
 else if(m=h.match(/^lab-(\w+)$/))labView(m[1]);
 else if(h==='me')me();
 else notFound();
 const base=h.replace(/^(l\d+-\d+-\d+)(-[a-z]+)?$/,'$1');
 if(base===LASTBASE&&$('#pane'))animIn($('#pane'));else{animIn(app);window.scrollTo(0,0)}
 LASTBASE=base;if(window.ILLUS)ILLUS.settle(app);
}
addEventListener('hashchange',route);route();

/* ---------- PWA ---------- */
let dp=null;const ib=$('#install');
const standalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
if(!standalone())ib.style.display='grid';
addEventListener('beforeinstallprompt',e=>{e.preventDefault();dp=e});
addEventListener('appinstalled',()=>{ib.style.display='none';toast('تم تثبيت التطبيق')});
function installHelp(){
 const ua=navigator.userAgent,ios=/iPhone|iPad|iPod/.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1),and=/Android/.test(ua);
 let framed=false;try{framed=window.top!==window.self}catch(e){framed=true}
 const sw='serviceWorker' in navigator&&isSecureContext;
 const steps=ios?`<ol><li>افتح رابط المنصة في متصفح <b>Safari</b>.</li><li>اضغط زر <b>المشاركة</b> <span class="kbd">⬆︎</span> أسفل الشاشة (أو أعلاها في الآيباد).</li><li>اختر <b>إضافة إلى الشاشة الرئيسية</b> ثم <b>إضافة</b>.</li></ol>`
 :and?`<ol><li>افتح رابط المنصة في متصفح <b>Chrome</b>.</li><li>اضغط قائمة <b>⋮</b> أعلى الشاشة.</li><li>اختر <b>تثبيت التطبيق</b> أو <b>إضافة إلى الشاشة الرئيسية</b>.</li></ol>`
 :`<ol><li>افتح رابط المنصة في <b>Chrome</b> أو <b>Edge</b>.</li><li>اضغط أيقونة التثبيت <span class="kbd">⊕</span> في نهاية شريط العنوان، أو من القائمة <b>⋮</b> اختر <b>تثبيت فيزيائي</b> (في Edge: التطبيقات ← تثبيت هذا الموقع كتطبيق).</li></ol>`;
 const note=framed||!sw?`<div class="note"><b>ملاحظة:</b> أنت تفتح المنصة الآن داخل إطار معاينة، والمتصفح لا يسمح بالتثبيت من داخله. لتثبيتها: ارفع نسخة المنصة (ملف zip) على أي استضافة مجانية (مثل Netlify Drop أو GitHub Pages) وافتح رابطها، ثم اتبع الخطوات أعلاه. بعد أول فتح تعمل بلا إنترنت.</div>`:'';
 const d=document.createElement('dialog');d.className='dlg';
 d.innerHTML=`<h3>تثبيت المنصة على جهازك</h3>${steps}${note}<div class="row"><button class="btn alt">إغلاق</button></div>`;
 document.body.append(d);d.addEventListener('close',()=>d.remove());$('button',d).onclick=()=>d.close();d.addEventListener('click',e=>{if(e.target===d)d.close()});d.showModal();
}
ib.onclick=async()=>{if(dp){dp.prompt();try{const c=await dp.userChoice;if(c.outcome==='accepted')ib.style.display='none'}catch(e){}dp=null;return}installHelp()};
try{if('serviceWorker' in navigator&&/^https?:$/.test(location.protocol)){const had=!!navigator.serviceWorker.controller;let reloaded=false;
 navigator.serviceWorker.addEventListener('controllerchange',()=>{if(had&&!reloaded){reloaded=true;location.reload()}});
 navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(r=>{r.update().catch(()=>{});setInterval(()=>r.update().catch(()=>{}),30*60*1000)}).catch(()=>{})}}catch(e){}
}
