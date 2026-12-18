/* صفحات القوانين وأوراق العمل القابلة للطباعة — تصميم وإعداد: المعلم سليمان بن سالم العامري © 2026
   PAPER.laws(A,g,sem) و PAPER.sheet(A,g,unit)، حيث A أدوات المنصة التي يمررها app.js (كائن PAPI) */
window.PAPER=(()=>{
const TEACHER='المعلم سليمان بن سالم العامري';
const LET=['أ','ب','ج','د','هـ','و'];
const load=()=>{try{return JSON.parse(localStorage.getItem('phy.ws')||'null')}catch(e){return null}};
const store=o=>{try{localStorage.setItem('phy.ws',JSON.stringify(o))}catch(e){}};

const rich=h=>BIDI.rich(h);

/* ---------- الطباعة ---------- */
/* على الموقع: نافذة الطباعة مباشرة. داخل Claude الطباعة محجوبة، فيُحفظ ملف مستقل يُفتح ويُطبع. */
const inClaude=()=>!!(window.claude&&typeof window.claude.use==='function');
let dl;const downloads=()=>dl||(dl=inClaude()?window.claude.use('downloads').catch(()=>null):Promise.resolve(null));
let ASSETS;
const assets=()=>ASSETS||(ASSETS=(async()=>{
 const txt=u=>fetch(u).then(r=>{if(!r.ok)throw 0;return r.text()});
 const uri=u=>fetch(u).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>{let s='';const a=new Uint8Array(b);for(let i=0;i<a.length;i+=8192)s+=String.fromCharCode(...a.subarray(i,i+8192));return 'data:font/woff2;base64,'+btoa(s)});
 const [a,p,f1,f2]=await Promise.all([txt('css/app.css'),txt('css/paper.css'),uri('fonts/cairo-ar.woff2'),uri('fonts/cairo-lat.woff2')]);
 return a.replace('../fonts/cairo-ar.woff2',f1).replace('../fonts/cairo-lat.woff2',f2)+'\n'+p})().catch(e=>{ASSETS=null;throw e}));
async function print(A,name,html){
 if(!inClaude()){window.print();return}
 const d=await downloads();
 if(!d){A.toast('الطباعة غير متاحة هنا. افتح المنصة في المتصفح من رابطها ثم اطبع.');return}
 try{
  const css=await assets();
  const color=getComputedStyle(document.documentElement).getPropertyValue('--g').trim();
  const data=`<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${A.esc(name)}</title><style>${css}\n:root{--g:${A.esc(color)}}</style></head><body class="alone"><div class="row noprint" style="padding:16px"><button class="btn" type="button" onclick="print()">طباعة</button></div><main>${html}</main><script>document.fonts.ready.then(()=>setTimeout(()=>print(),300))<\/script></body></html>`;
  await d.save({filename:name+'.html',data});A.toast('افتح الملف المحفوظ، فتظهر نافذة الطباعة');
 }catch(e){A.toast(e&&e.code==='declined'?'أُلغي حفظ الملف':e&&e.code==='rate_limited'?'انتظر لحظة ثم أعد المحاولة':'تعذّر حفظ الملف. افتح المنصة في المتصفح واطبع منها.')}
}
const printLabel=()=>inClaude()?'حفظ ملف للطباعة':'طباعة';
const note=()=>inClaude()?'<p class="note noprint">الطباعة المباشرة غير متاحة داخل Claude. يُحفظ ملف على جهازك، وعند فتحه تظهر نافذة الطباعة، ومنها يمكنك أيضًا الحفظ بصيغة PDF.</p>':'<p class="note noprint">من نافذة الطباعة يمكنك أيضًا اختيار «حفظ بصيغة PDF».</p>';
const head=(A,t,sub)=>`<header class="phead"><div><h2>${t}</h2><p>${sub}</p></div><p class="pby">منصة فيزيائي<br>${TEACHER}</p></header>`;

/* ---------- القوانين ---------- */
const keyOf=f=>f.replace(/<[^>]+>/g,'').replace(/\s+/g,'');
const rawLaws=(A,g,ui)=>A.C[g].units[ui].L.flatMap((l,li)=>{
 const extra=((window.LAWS&&LAWS.x[`${g}-${ui+1}-${li+1}`])||[]).map(([f,d])=>[window.FRAC?FRAC.render(f):f,d]);
 return [...(l.e||[]),...extra].map(([f,d])=>({f,d,li}))});
/* قوانين الوحدة دون تكرار؛ الرمز المنفرد ليس قانونًا */
function unitLaws(A,g,u){const m=new Map();
 rawLaws(A,g,u-1).forEach(x=>{const k=keyOf(x.f);if(k.length<2)return;
  const no=x.d.match(/^بدون (\S+)$/),d=no?`معادلة حركة لا تظهر فيها ${no[1]}`:x.d,o=m.get(k);
  if(!o)m.set(k,{...x,d});else if(no)o.d+=` (لا تظهر فيها ${no[1]})`;else if(d.length>o.d.length)o.d=d});
 return [...m.values()]}
function laws(A,g,s){
 const {C,GNAME,SEM,UNAME,ar,nw,ic,crumbs,app}=A,us=C[g].units.map((u,k)=>({u,n:k+1})).filter(x=>(x.u.s||1)===s).map(x=>({...x,laws:unitLaws(A,g,x.n)}));
 const full=us.filter(x=>x.laws.length),none=us.filter(x=>!x.laws.length),tot=full.reduce((a,x)=>a+x.laws.length,0),K=(window.LAWS&&LAWS.k[`${g}-${s}`])||[];
 const paper=`<article class="paper laws">${head(A,`قوانين الفيزياء – ${GNAME[g]}`,SEM[s])}
 ${full.map(x=>`<section class="lu"><h3><span>الوحدة ${UNAME[x.n]}</span> ${x.u.t}</h3><div class="lgrid">${x.laws.map(l=>`<a class="law" href="#l${g}-${x.n}-${l.li+1}" title="افتح الدرس: ${A.strip(x.u.L[l.li].t)}"><span class="f" dir="ltr">${l.f}</span><small>${rich(l.d)}</small></a>`).join('')}</div></section>`).join('')}
 ${K.length?`<section class="lu"><h3>ثوابت تحتاج إليها</h3><div class="kgrid">${K.map(([a,v,d])=>`<div><b dir="ltr">${a}</b><span dir="ltr">${v}</span><small>${rich(d)}</small></div>`).join('')}</div></section>`:''}
 ${none.length?`<p class="lnone">وحدات ليس فيها قوانين حسابية: ${none.map(x=>x.u.t).join('، ')}.</p>`:''}</article>`;
 app.innerHTML=`<div class="noprint">${crumbs([[GNAME[g],'g'+g],['قوانين الفصل']])}<div class="ghead"><div><h1>قوانين ${GNAME[g]}</h1><p>${SEM[s]} · ${nw(tot,'w')} في ${nw(full.length,'u')}. اضغط على القانون لفتح درسه.</p></div><button class="btn w" id="pr" type="button">${printLabel()}</button></div>
 <div class="chips" role="group" aria-label="اختر الصف">${A.GR.map(k=>`<a class="chip${k===g?' on':''}" href="#laws${k}-${s}"${k===g?' aria-current="page"':''}>${GNAME[k]}</a>`).join('')}</div>
 <div class="chips" role="group" aria-label="اختر الفصل">${[1,2].map(k=>`<a class="chip${k===s?' on':''}" href="#laws${g}-${k}"${k===s?' aria-current="page"':''}>${SEM[k]}</a>`).join('')}</div>${note()}</div>${paper}`;
 downloads();A.$('#pr').onclick=()=>print(A,`قوانين ${GNAME[g]} - ${SEM[s]}`,paper);
}

/* ---------- أوراق العمل ---------- */
const LV={all:'كل المستويات',l:'منخفض',m:'متوسط',h:'مرتفع'};
let W=null;/* {cfg:{g,s,us,mc,num,lv,title,school},items:[{key,ord}]} */
/* الترتيب المحفوظ ord هو ترتيب الخيارات الأصلي؛ الخيار ٠ هو الصحيح دائمًا في ملفات المحتوى */
/* مسائل تبني على سؤال قبلها («للسيارة السابقة»، «في الدائرة السابقة») لا تصلح منفردة */
const DEP=/سابق(ة|ين)?(?=[\s،:]|$)/;
const LAST=/^(كلاهما|جميع ما|كل ما|لا شيء|لا يصلح أي|لا فرق)/;
function ordOf(A,opts){const idx=A.shuffle(opts.map((_,k)=>k));return [...idx.filter(k=>!LAST.test(opts[k])),...idx.filter(k=>LAST.test(opts[k]))]}
function poolOf(A,g,us){const out=[];us.forEach(u=>{const un=A.C[g].units[u-1];un&&un.L.forEach((l,li)=>{
 (l.q||[]).forEach(([q,o,e])=>{if(DEP.test(q))return;const opts=o.split('|');out.push({key:A.qkey(l,'m',q),type:'mc',q,opts,exp:e||'',u,li,...A.ASSESS.tagMC(q,opts)})});
 (l.n||[]).forEach(([q,a,unit,s])=>DEP.test(q)||out.push({key:A.qkey(l,'n',q),type:'num',q,ans:a,unit:unit||'',exp:s||'',u,li,...A.ASSESS.tagNum(q,s)}))})});return out}
/* توزيع متوازن: سؤال من كل درس بالدور، ثم ترتيب من الأسهل إلى الأصعب */
function pick(A,pool,n){const by=new Map();A.shuffle(pool).forEach(x=>{const k=x.u+'-'+x.li;(by.get(k)||by.set(k,[]).get(k)).push(x)});
 const qs=A.shuffle([...by.values()]),out=[];while(out.length<n&&qs.some(a=>a.length))qs.forEach(a=>{if(out.length<n&&a.length)out.push(a.pop())});
 return out.sort((a,b)=>A.ASSESS.RANK[a.lv]-A.ASSESS.RANK[b.lv])}
const ref=(A,x)=>x.type==='mc'?{key:x.key,ord:ordOf(A,x.opts)}:{key:x.key};
const okCfg=(A,c)=>c&&A.C[c.g]&&(c.s===1||c.s===2)&&Array.isArray(c.us)&&c.us.length&&c.us.every(u=>A.C[c.g].units[u-1]&&A.semOf(c.g,u)===c.s);
const semUnits=(A,g,s)=>A.C[g].units.map((u,k)=>k+1).filter(u=>A.semOf(g,u)===s);
const sup=s=>s.replace(/10\^(-?\d+)/g,(_,n)=>`10<sup>${n.replace('-','−')}</sup>`);
const sheetNo=(A,items)=>A.hash(items.map(x=>x.key+(x.ord||[]).join('')).join()).slice(-5).toUpperCase();

function sheet(A,g0,u0){
 const {C,GNAME,SEM,UNAME,ar,nw,ic,crumbs,app,esc,$,$$}=A;
 if(!W){const o=load();if(o&&okCfg(A,o.cfg)&&Array.isArray(o.items))W={cfg:{lv:'all',title:'',school:'',...o.cfg},items:o.items.filter(x=>x&&typeof x.key==='string')}}
 if(!W)W={cfg:{g:10,s:1,us:[1],mc:6,num:3,lv:'all',title:'',school:''},items:[]};
 /* رابط بصف أو وحدة: يبدأ إعدادًا جديدًا ما لم يكن هو نفسه الحالي */
 if(g0){const s=u0?A.semOf(g0,u0):1,us=[u0||semUnits(A,g0,s)[0]];if(W.cfg.g!==g0||(u0&&!(W.cfg.us.length===1&&W.cfg.us[0]===u0)))W={cfg:{...W.cfg,g:g0,s,us,title:'',due:''},items:[]}}
 const c=W.cfg;A.setG(c.g);
 const avail=()=>{const p=poolOf(A,c.g,c.us).filter(x=>c.lv==='all'||x.lv===c.lv);return{p,mc:p.filter(x=>x.type==='mc'),num:p.filter(x=>x.type==='num')}};
 const defTitle=()=>c.us.length===1?`ورقة عمل: ${C[c.g].units[c.us[0]-1].t}`:'ورقة عمل: مراجعة '+nw(c.us.length,'u');
 const resolve=()=>{const m=new Map(poolOf(A,c.g,c.us).map(x=>[x.key,x]));return W.items.map(r=>{const x=m.get(r.key);if(!x)return null;
   if(x.type==='mc'){const ok=Array.isArray(r.ord)&&r.ord.length===x.opts.length&&x.opts.every((_,k)=>r.ord.includes(k));const ord=ok?r.ord:x.opts.map((_,k)=>k);return{...x,ord,o:ord.map(k=>x.opts[k]),ans:ord.indexOf(0)}}return x}).filter(Boolean)};
 const make=()=>{const a=avail();W.items=[...pick(A,a.mc,Math.min(c.mc,a.mc.length)),...pick(A,a.num,Math.min(c.num,a.num.length))].map(x=>ref(A,x));store(W)};

 app.innerHTML=`<div class="noprint">${crumbs([['أوراق العمل']])}<div class="ghead"><div><h1>أوراق عمل للطباعة</h1><p>اختر الوحدات وعدد الأسئلة، فتحصل على ورقة للطالب ونموذج إجابتها في صفحة منفصلة.</p></div><a class="btn w" href="#marks">كشف درجات الواجبات</a></div>
 <form class="card wsf" id="wsf"></form></div><div id="wsp"></div>`;
 const form=$('#wsf'),out=$('#wsp');
 const step=(id,t,v,max)=>`<label class="wsn">${t}<span><button type="button" class="btn alt sm" data-st="${id}" data-d="-1" aria-label="أقل"${v<=0?' disabled':''}>−</button><output id="${id}">${ar(v)}</output><button type="button" class="btn alt sm" data-st="${id}" data-d="1" aria-label="أكثر"${v>=max?' disabled':''}>+</button></span><small>المتاح ${ar(max)}</small></label>`;
 const drawForm=()=>{const a=avail(),mm=Math.min(30,a.mc.length),mn=Math.min(15,a.num.length),mc=Math.min(c.mc,mm),num=Math.min(c.num,mn);
  form.innerHTML=`<fieldset><legend>الصف</legend><div class="chips">${A.GR.map(g=>`<button type="button" class="chip${g===c.g?' on':''}" aria-pressed="${g===c.g}" data-g="${g}">${GNAME[g]}</button>`).join('')}</div></fieldset>
  <fieldset><legend>الفصل الدراسي</legend><div class="chips">${[1,2].map(s=>`<button type="button" class="chip${s===c.s?' on':''}" aria-pressed="${s===c.s}" data-s="${s}">${SEM[s]}</button>`).join('')}</div></fieldset>
  <fieldset><legend>الوحدات (يمكن اختيار أكثر من وحدة)</legend><div class="chips">${semUnits(A,c.g,c.s).map(u=>`<button type="button" class="chip${c.us.includes(u)?' on':''}" aria-pressed="${c.us.includes(u)}" data-u="${u}">${ar(u)}. ${C[c.g].units[u-1].t}</button>`).join('')}</div></fieldset>
  <fieldset><legend>مستوى الصعوبة</legend><div class="chips">${Object.entries(LV).map(([k,t])=>`<button type="button" class="chip${k===c.lv?' on':''}" aria-pressed="${k===c.lv}" data-lv="${k}">${t}</button>`).join('')}</div></fieldset>
  <div class="wsnums">${step('mc','اختيار من متعدد',mc,mm)}${step('num','مسائل حسابية',num,mn)}</div>
  <div class="wstx"><label>عنوان الورقة<input class="name" id="wst" maxlength="80" value="${esc(c.title)}" placeholder="${esc(defTitle())}"></label><label>المدرسة (اختياري)<input class="name" id="wss" maxlength="80" value="${esc(c.school)}"></label></div>
  <div class="row"><button class="btn" type="submit"${mc+num?'':' disabled'}>${W.items.length?'إنشاء ورقة بأسئلة أخرى':'إنشاء الورقة'}</button>${mc+num?'':'<span class="note">لا توجد أسئلة بهذه الخيارات. اختر مستوى أو وحدة أخرى.</span>'}</div>`};
 const changed=()=>{W.items=[];store(W);drawForm();drawPaper()};
 form.onclick=e=>{const b=e.target.closest('button');if(!b||b.type==='submit')return;const d=b.dataset;
  if(d.st){const a=avail(),mx=d.st==='mc'?Math.min(30,a.mc.length):Math.min(15,a.num.length);c[d.st]=Math.max(0,Math.min(mx,Math.min(c[d.st],mx)+ +d.d));store(W);drawForm();const n=form.querySelector(`[data-st="${d.st}"][data-d="${d.d}"]`);n&&n.focus();return}
  if(d.g){if(+d.g===c.g)return;c.g=+d.g;c.us=[semUnits(A,c.g,c.s)[0]];c.title='';A.setG(c.g)}
  else if(d.s){if(+d.s===c.s)return;c.s=+d.s;c.us=[semUnits(A,c.g,c.s)[0]];c.title=''}
  else if(d.u){const u=+d.u;if(c.us.includes(u)){if(c.us.length===1){A.toast('اختر وحدة واحدة على الأقل');return}c.us=c.us.filter(x=>x!==u)}else c.us=[...c.us,u].sort((x,y)=>x-y)}
  else if(d.lv)c.lv=d.lv;else return;
  const sel=['g','s','u','lv'].find(k=>d[k]);changed();const n=form.querySelector(`[data-${sel}="${d[sel]}"]`);n&&n.focus({preventScroll:true})};
 form.oninput=e=>{if(e.target.id==='wst')c.title=e.target.value;else if(e.target.id==='wss')c.school=e.target.value;else return;store(W);drawPaper()};
 form.onsubmit=e=>{e.preventDefault();make();drawForm();drawPaper();out.scrollIntoView({behavior:'smooth',block:'start'})};

 const build=(its,ctl)=>{const no=sheetNo(A,its),title=esc(c.title.trim()||defTitle()),sub=`${GNAME[c.g]} · ${SEM[c.s]}${c.us.length===1?` · الوحدة ${UNAME[c.us[0]]}`:''}`,tot=its.reduce((s,x)=>s+x.marks,0);
  const top=k=>head(A,k?`نموذج الإجابة – ${title}`:title,`${c.school.trim()?esc(c.school.trim())+' · ':''}${sub} · رقم الورقة <span dir="ltr">${no}</span>`);
  const mcs=its.filter(x=>x.type==='mc'),nums=its.filter(x=>x.type==='num');
  const bt=n=>ctl?`<button type="button" class="btn alt sm noprint swap" data-sw="${n}">بدّل السؤال</button>`:'';
  const sec=(t,a)=>`<h3 class="psec">${t}<span>[${ar(a.reduce((s,x)=>s+x.marks,0))}]</span></h3>`;
  const sh=`<article class="paper sheet">${top(0)}<div class="pinfo"><span>الاسم: <i></i></span><span>الشعبة: <i></i></span><span>التاريخ: <i></i></span><span>الدرجة: <i></i> / ${ar(tot)}</span></div>
  ${mcs.length?sec('أولًا: ظلّل الشكل المقترن بالإجابة الصحيحة',mcs)+mcs.map((x,n)=>`<div class="pq"><p><b>${ar(n+1)}.</b> ${rich(x.q)}</p><ol class="po${x.o.every(o=>A.strip(o).length<=16)?' c4':x.o.every(o=>A.strip(o).length<=38)?' c2':''}">${x.o.map((o,k)=>`<li><i></i><b>${LET[k]}</b><span>${rich(o)}</span></li>`).join('')}</ol>${bt(n)}</div>`).join(''):''}
  ${nums.length?sec(`${mcs.length?'ثانيًا':'أولًا'}: حلّ المسائل الآتية موضّحًا خطوات الحل`,nums)+nums.map((x,k)=>{const n=mcs.length+k;return `<div class="pq"><p><b>${ar(n+1)}.</b> ${rich(x.q)}<span class="pm">[${ar(x.marks)}]</span></p><div class="plines">${'<i></i>'.repeat(x.lv==='h'?5:x.lv==='m'?4:3)}</div><p class="pans">الإجابة: <i></i> <span dir="ltr">${x.unit}</span></p>${bt(n)}</div>`}).join(''):''}</article>`;
  const key=`<article class="paper key">${top(1)}
  ${mcs.length?sec('أولًا: الاختيار من متعدد',mcs)+`<table class="pk"><thead><tr><th>السؤال</th><th>الإجابة</th><th>التوضيح</th></tr></thead><tbody>${mcs.map((x,n)=>`<tr><td>${ar(n+1)}</td><td><b>${LET[x.ans]})</b> ${rich(x.o[x.ans])}</td><td>${x.exp?rich(x.exp):'—'}</td></tr>`).join('')}</tbody></table>`:''}
  ${nums.length?sec(`${mcs.length?'ثانيًا':'أولًا'}: المسائل الحسابية`,nums)+`<table class="pk"><thead><tr><th>السؤال</th><th>الإجابة</th><th>خطوات الحل</th><th>الدرجة</th></tr></thead><tbody>${nums.map((x,k)=>`<tr><td>${ar(mcs.length+k+1)}</td><td><b dir="ltr" class="nw">${sup(A.fmt(x.ans))} ${x.unit}</b></td><td>${x.exp?rich(x.exp):'—'}</td><td>${ar(x.marks)}</td></tr>`).join('')}</tbody></table>`:''}</article>`;
  return{sh,key,no}};
 const drawPaper=()=>{const its=resolve();if(!its.length){out.innerHTML='';return}
  const b=build(its,true);
  out.innerHTML=`<div class="card noprint wsbar"><h2>الورقة جاهزة للطباعة</h2><div class="row"><button class="btn" type="button" data-p="sheet">${printLabel()}: ورقة الطالب</button><button class="btn alt" type="button" data-p="key">${printLabel()}: نموذج الإجابة</button><button class="btn alt" type="button" data-p="both">الاثنان معًا</button></div>${note()}</div><div class="noprint" id="hwbox"></div>${b.sh}${b.key}`;
  HW.teacher(A,$('#hwbox'),ch=>{if(ch){Object.assign(c,ch);store(W)}return{g:c.g,title:c.title.trim()||defTitle(),due:c.due||'',vary:!!c.vary,keys:W.items.map(x=>x.key)}})};
 out.onclick=async e=>{const s=e.target.closest('[data-sw]'),p=e.target.closest('[data-p]');
  if(s){const n=+s.dataset.sw,its=resolve(),x=its[n],used=new Set(its.map(y=>y.key)),a=avail()[x.type].filter(y=>!used.has(y.key));
   if(!a.length){A.toast('لا يوجد سؤال آخر بهذه الخيارات');return}
   const same=a.filter(y=>y.lv===x.lv);W.items=its.map((y,k)=>k===n?ref(A,A.shuffle(same.length?same:a)[0]):{key:y.key,...(y.ord?{ord:y.ord}:{})});store(W);drawPaper();const nb=out.querySelector(`[data-sw="${n}"]`);nb&&nb.focus({preventScroll:true});return}
  if(p){const m=p.dataset.p,b=build(resolve(),false),html=m==='sheet'?b.sh:m==='key'?b.key:b.sh+b.key;document.body.dataset.pr=m;
   await print(A,`${m==='sheet'?'ورقة عمل':m==='key'?'نموذج إجابة':'ورقة عمل مع نموذج الإجابة'} - ${GNAME[c.g]} - ${b.no}`,html);
   if(!inClaude())setTimeout(()=>delete document.body.dataset.pr,500);else delete document.body.dataset.pr}};
 downloads();drawForm();drawPaper();
}
return{laws,sheet,unitLaws,print,printLabel};
})();
/* ---------- واجب برابط ----------
   الرابط نفسه يحمل الأسئلة ولا يحتاج إلى خادم: ‎#hw10-d20261225-t<العنوان بالست عشري>-2x1m1ab3c-…‎
   كل سؤال: الوحدة x الدرس، ثم m أو n وبعدها بصمة نصه كما في qkey، أو g وبعدها رقم القالب المتجدد في js/gen.js */
window.HW=(()=>{
const SITE='https://aphysiciststeps-maker.github.io/physics-platform/';
const hex=s=>[...new TextEncoder().encode(s)].map(b=>b.toString(16).padStart(2,'0')).join('');
const unhex=h=>{try{return new TextDecoder('utf-8',{fatal:true}).decode(Uint8Array.from(h.match(/../g)||[],x=>parseInt(x,16)))}catch(e){return ''}};
const base=()=>window.claude||!/^https?:$/.test(location.protocol)?SITE:location.origin+location.pathname;
const tok=k=>{const m=k.match(/^\d+-(\d+)-(\d+)\|([mn])([0-9a-z]+)$/);return m?`${m[1]}x${m[2]}${m[3]}${m[4]}`:''};
const link=({g,title,due,toks})=>`${base()}#hw${g}${due?'-d'+due.replace(/-/g,''):''}${title?'-t'+hex(title):''}-${toks.filter(Boolean).join('-')}`;
function parse(h){const m=h.match(/^hw(9|10|11|12)((?:-[0-9a-z]+)+)$/);if(!m)return null;const o={g:+m[1],due:'',title:'',q:[]};
 m[2].slice(1).split('-').forEach(p=>{let x;if(x=p.match(/^d(\d{4})(\d\d)(\d\d)$/))o.due=`${x[1]}-${x[2]}-${x[3]}`;else if(x=p.match(/^t((?:[0-9a-f]{2})+)$/))o.title=unhex(x[1]).slice(0,80);else if(x=p.match(/^(\d+)x(\d+)([mng][0-9a-z]+)$/))o.q.push([+x[1],+x[2],x[3]])});
 return o.q.length?o:null}
const day=(A,d)=>{const [y,m,x]=d.split('-').map(Number);return `${A.ar(x)}/${A.ar(m)}/${A.ar(y)}`};
const pad=n=>String(n).padStart(2,'0'),today=()=>{const d=new Date();return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`};
const wa=t=>'https://wa.me/?text='+encodeURIComponent(t);
async function copy(A,t,el){let ok=false;try{await navigator.clipboard.writeText(t);ok=true}catch(e){if(el){el.focus();el.select();try{ok=document.execCommand('copy')}catch(_){}}}A.toast(ok?'تم النسخ':'حدّد النص وانسخه يدويًا')}
/* نص النتيجة: يكتبه جهاز الطالب ويقرؤه كشف الدرجات. رمز التحقق يكشف التعديل العابر في النص، وليس حماية قوية */
const clean=s=>String(s).replace(/[\u200e\u200f\u202a-\u202e\u2066-\u2069\ufeff]/g,'').replace(/\s+/g,' ').trim();
const code=(A,r)=>A.hash(['فيزيائي',r.title,r.name,r.id,r.got,r.tot,r.p,r.wrong.join(','),r.n,r.f,r.time,r.late?1:0].join('|')).slice(-5).toUpperCase();
const report=(A,r)=>[`نتيجة واجب: ${r.title}`,`الطالب: ${r.name}`,`${A.GNAME[r.g]} · رقم الواجب ${r.id}`,`الدرجة: ${r.got} من ${r.tot} (${r.p}٪)`,r.wrong.length?`أخطأ في الأسئلة: ${r.wrong.join('، ')}`:'كل الإجابات صحيحة',r.n>1?`المحاولة رقم ${r.n}، ودرجة المحاولة الأولى ${r.f}٪`:'المحاولة الأولى',`وقت التسليم: ${r.time}${r.late?' (بعد الموعد)':''}`,`رمز التحقق: ${code(A,r)}`].join('\n');
function read(A,text){const out=[],t=String(text).replace(/[\u200e\u200f\u202a-\u202e\u2066-\u2069\ufeff]/g,'').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d));
 t.split(/(?=نتيجة واجب:)/).forEach(c=>{if(!c.startsWith('نتيجة واجب:'))return;const g=(re,k=1)=>{const m=c.match(re);return m?clean(m[k]):''};
  const gr=c.match(/الدرجة:\s*(\d+)\s*من\s*(\d+)\s*\((\d+)\s*[٪%]\)/),id=g(/رقم الواجب\s+([A-Z0-9]{1,5})/),name=g(/الطالب:([^\n]*)/).slice(0,40);if(!gr||!id||!name)return;
  const tm=c.match(/وقت التسليم:\s*([\d/]+ [\d:]+)(\s*\(بعد الموعد\))?/),at=c.match(/المحاولة رقم\s*(\d+)[^\d\n]*(\d+)\s*[٪%]/),gk=Object.keys(A.GNAME).sort((a,b)=>A.GNAME[b].length-A.GNAME[a].length).find(k=>c.includes(A.GNAME[k]+' ·'));
  const r={title:g(/نتيجة واجب:([^\n]*)/).slice(0,80),name,id,g:+gk||0,got:+gr[1],tot:+gr[2],p:+gr[3],wrong:(g(/أخطأ في الأسئلة:([^\n]*)/).match(/\d+/g)||[]).map(Number),n:at?+at[1]:1,f:at?+at[2]:+gr[3],time:tm?tm[1]:'',late:!!(tm&&tm[2])};
  const k=g(/رمز التحقق:\s*([A-Z0-9]{1,5})/);r.ok=k?(k===code(A,r)?1:0):2;out.push(r)});return out}
/* الواجبات التي أرسلها المعلم، ليعرض كشف الدرجات نص الأسئلة */
const sent=()=>{try{return JSON.parse(localStorage.getItem('phy.hws')||'{}')||{}}catch(e){return{}}};
const idOf=(A,h)=>A.hash(h).slice(-5).toUpperCase();
const remember=(A,h)=>{const o=sent();o[idOf(A,h)]=h;const k=Object.keys(o);while(k.length>60)delete o[k.shift()];try{localStorage.setItem('phy.hws',JSON.stringify(o))}catch(e){}};
/* من رمز السؤال في الرابط إلى سؤال؛ g = قالب متجدد، أرقامه من البذرة */
function items(A,o,seed){return o.q.map(([u,i,k],pos)=>{const x=A.getLesson(o.g,u,i);if(!x)return null;
 if(k[0]==='g'){const z=GEN.at(x.id,parseInt(k.slice(1),36),`${seed}|${pos}`);return z&&{type:'num',q:BIDI.rich(z.q),ans:+(+z.a).toPrecision(3),unit:z.u,exp:`<span class="lt">${FRAC.render(z.eq)}</span>`,goal:'a',lv:'m',marks:2,lid:x.id,vary:1}}
 return A.allItems(x.l).find(q=>q.key===`${x.id}|${k}`)||null})}
/* المسائل الحسابية تُستبدل بقوالب من الدرس نفسه إن وُجدت */
function varied(keys){const used={};return keys.map(k=>{const m=k.match(/^(\d+-(\d+)-(\d+))\|n/);const c=m&&GEN.count(m[1]);if(!c)return tok(k);const j=used[m[1]]||0;used[m[1]]=j+1;return `${m[2]}x${m[3]}g${(j%c).toString(36)}`})}
/* بطاقة المعلم أسفل ورقة العمل */
function teacher(A,box,get){const $=A.$,{ar,nw}=A;
 const d=get();box.innerHTML=`<div class="card hwc"><h2>أرسلها واجبًا برابط</h2><p class="note">يفتح الطالب الرابط فيحل الأسئلة وتُصحَّح تلقائيًا، ثم يرسل إليك نتيجته عبر واتساب. لا تظهر الإجابات قبل التسليم.</p>
 <div class="hwo"><label class="hwd">آخر موعد (اختياري)<input class="name" type="date" id="hwdue" value="${d.due||''}"></label>
 <label class="hwv"><input type="checkbox" id="hwvary"${d.vary?' checked':''}> <span><b>أرقام مختلفة لكل طالب</b><small id="hwvn"></small></span></label></div>
 <input class="code hwl" id="hwlink" readonly dir="ltr" aria-label="رابط الواجب">
 <div class="row"><button class="btn" type="button" data-h="copy">نسخ الرابط</button><a class="btn alt" id="hwwa" target="_blank" rel="noopener">إرسال عبر واتساب</a><a class="btn alt" id="hwtry">جرّبه كطالب</a><a class="btn alt" href="#marks">كشف الدرجات</a></div></div>`;
 let h='';const upd=()=>{const o=get(),nums=o.keys.filter(k=>/\|n/.test(k)).length,t=o.vary?varied(o.keys):o.keys.map(tok),v=varied(o.keys).filter(x=>/g[0-9a-z]+$/.test(x)&&/x\d+g/.test(x)).length,l=link({...o,toks:t});h=l.slice(l.indexOf('#')+1);
  $('#hwvn',box).textContent=!nums?'ليس في الورقة مسائل حسابية. أضف مسائل لتستخدم هذا الخيار.':!v?'لا توجد مسائل متجددة لدروس هذه الورقة.':`تُستبدل المسائل الحسابية بمسائل من الدروس نفسها تختلف أرقامها بين الطلاب (${ar(v)} من ${ar(nums)}). أما أسئلة الاختيار من متعدد فواحدة للجميع.`;$('#hwvary',box).disabled=!v;
  $('#hwlink',box).value=l;$('#hwtry',box).href='#'+h;$('#hwwa',box).href=wa(`${o.title}\n${A.GNAME[o.g]}${o.due?`\nآخر موعد: ${day(A,o.due)}`:''}\n${l}`)};
 $('#hwdue',box).onchange=e=>{get({due:e.target.value});upd()};$('#hwvary',box).onchange=e=>{get({vary:e.target.checked});upd()};
 $('[data-h=copy]',box).onclick=()=>{remember(A,h);copy(A,$('#hwlink',box).value,$('#hwlink',box))};$('#hwwa',box).addEventListener('click',()=>remember(A,h));$('#hwtry',box).addEventListener('click',()=>remember(A,h));upd()}
/* صفحة الطالب */
function student(A,h){const {C,GNAME,ar,nw,crumbs,app,$,esc,S}=A,o=parse(h);
 const bad=t=>{app.innerHTML=`<div class="empty"><h2>تعذّر فتح الواجب</h2><p>${t}</p><a class="btn" href="#home">الصفحة الرئيسية</a></div>`};
 if(!o)return bad('الرابط ناقص. اطلب من معلمك إرساله مرة أخرى، وافتحه كاملًا.');
 const id=idOf(A,h),pre=items(A,o,id).filter(Boolean);
 if(!pre.length)return bad('أسئلة هذا الواجب لم تعد موجودة في المنصة. اطلب من معلمك رابطًا جديدًا.');
 A.setG(o.g);const miss=o.q.length-pre.length,tot=pre.reduce((a,x)=>a+x.marks,0),vary=pre.some(x=>x.vary),title=esc(o.title||'واجب فيزياء'),late=()=>!!o.due&&today()>o.due;
 S.hw=S.hw||{};const old=S.hw[id];
 app.innerHTML=crumbs([[GNAME[o.g],'g'+o.g],['واجب']])+`<div class="ghead"><div><h1>${title}</h1><p>${GNAME[o.g]} · ${nw(pre.length,'q')} · ${nw(tot,'d')}${o.due?` · آخر موعد ${day(A,o.due)}`:''} · رقم الواجب <span dir="ltr">${id}</span></p></div></div>
 <div class="card" id="hwi"><h2>قبل أن تبدأ</h2><ul><li>حلّ كل الأسئلة ثم اضغط «تسليم الإجابات»، وبعدها تظهر درجتك والحلول.</li><li>في المسائل الحسابية اكتب الرقم فقط بالوحدة المكتوبة.</li>${vary?'<li>أرقام بعض المسائل خاصة بك، وتختلف عن أرقام زملائك.</li>':''}<li>أرسل النتيجة إلى معلمك من الزر الذي يظهر بعد التسليم.</li>${old?`<li>سلّمت هذا الواجب ${old.n===1?'مرة واحدة':old.n===2?'مرتين':`${ar(old.n)} مرات`}، ودرجتك في المحاولة الأولى ${ar(old.f)}٪.</li>`:''}</ul>${late()?'<p class="note"><b>انتهى موعد هذا الواجب.</b> يمكنك حله، وسيظهر لمعلمك أن التسليم متأخر.</p>':''}${miss?`<p class="note">${nw(miss,'q')} من هذا الواجب لم يعد في المنصة.</p>`:''}
 <form class="row" id="hwf"><input class="name" id="hwn" maxlength="30" value="${esc(S.name)}" placeholder="اكتب اسمك الكامل" aria-label="اسم الطالب" required><button class="btn" type="submit">ابدأ الواجب</button></form></div><div id="exam"></div>`;
 $('#hwf').onsubmit=e=>{e.preventDefault();const n=clean($('#hwn').value);if(!n){A.toast('اكتب اسمك أولًا');return}S.name=n;A.save();$('#hwi').remove();const box=$('#exam');
  /* البذرة: الواجب + اسم الطالب + رقم المحاولة */
  A.quiz(box,items(A,o,`${id}|${n}|${old?old.n:0}`).filter(Boolean),{exam:true,g:o.g,marks:true,onDone:(p,r)=>{const z=S.hw[id]||{n:0,f:p,b:0};z.n++;z.b=Math.max(z.b,p);S.hw[id]=z;A.save();
   const w=new Date(),t=report(A,{title:clean(o.title||'واجب فيزياء'),name:n,g:o.g,id,got:r.got,tot:r.tot,p,wrong:r.wrong,n:z.n,f:z.f,time:`${w.getDate()}/${w.getMonth()+1}/${w.getFullYear()} ${pad(w.getHours())}:${pad(w.getMinutes())}`,late:late()});
   box.insertAdjacentHTML('beforeend',`<div class="card hwc"><h2>أرسل نتيجتك إلى معلمك</h2><p class="note">أرسل النص كما هو دون تعديل، وإلا ظهر لمعلمك أن رمز التحقق غير مطابق.</p><textarea class="code" id="hwt" readonly rows="10" aria-label="نص النتيجة"></textarea><div class="row"><a class="btn" href="${esc(wa(t))}" target="_blank" rel="noopener">إرسال عبر واتساب</a><button class="btn alt" type="button" id="hwc">نسخ النتيجة</button></div></div>`);
   $('#hwt').value=t;$('#hwc').onclick=()=>copy(A,t,$('#hwt'))}});
  window.scrollTo(0,0)}}
return{link,parse,teacher,student,report,read,items,sent,copy};
})();
