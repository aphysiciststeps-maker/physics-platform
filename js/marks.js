/* كشف درجات الواجبات: يلصق المعلم رسائل النتائج فتُرتَّب في جدول — تصميم وإعداد: المعلم سليمان بن سالم العامري © 2026
   تُحفظ النتائج على جهاز المعلم فقط (phy.marks) */
window.MARKS=(()=>{
const load=()=>{try{const a=JSON.parse(localStorage.getItem('phy.marks')||'[]');return Array.isArray(a)?a:[]}catch(e){return[]}};
let M=null,cur='',sort='name';
const store=()=>{try{localStorage.setItem('phy.marks',JSON.stringify(M));return true}catch(e){return false}};
const nk=s=>s.replace(/[\u064B-\u065F\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/\s+/g,' ').trim();
const same=(a,b)=>a.id===b.id&&nk(a.name)===nk(b.name)&&a.n===b.n&&a.time===b.time&&a.got===b.got;
/* صف لكل طالب: المحاولة الأولى هي المعتمدة في التحليل */
function rows(id){const by=new Map();M.filter(r=>r.id===id).forEach(r=>{const k=nk(r.name);(by.get(k)||by.set(k,[]).get(k)).push(r)});
 return [...by.values()].map(a=>{a.sort((x,y)=>x.n-y.n);const first=a[0],last=a[a.length-1];return{name:first.name,first,last,f:first.n===1?first.p:last.f,best:Math.max(...a.map(x=>x.p),last.f),n:last.n,late:first.late,bad:a.some(x=>x.ok===0),old:a.every(x=>x.ok===2)}})}
function view(A){const {app,ar,nw,esc,$,$$,crumbs,GNAME}=A;if(!M)M=load();A.setG(10);
 const ids=[...new Set(M.map(r=>r.id))].reverse();if(!ids.includes(cur))cur=ids[0]||'';
 app.innerHTML=`<div class="noprint">${crumbs([['أوراق العمل والواجبات','ws'],['كشف الدرجات']])}<div class="ghead"><div><h1>كشف درجات الواجبات</h1><p>الصق رسائل النتائج من واتساب، واحدة أو أكثر معًا. تُحفظ على جهازك فقط.</p></div></div>
 <div class="card hwc"><label for="mi"><b>رسائل النتائج</b></label><textarea class="code" id="mi" rows="5" placeholder="نتيجة واجب: …"></textarea><div class="row"><button class="btn" type="button" id="ma">أضف إلى الكشف</button><span id="mm" role="status"></span></div><p class="note">في واتساب: اضغط مطولًا على أول رسالة، ثم حدّد بقية الرسائل وانسخها معًا.</p></div>
 ${ids.length?`<div class="chips" role="group" aria-label="اختر الواجب">${ids.map(i=>{const r=M.find(x=>x.id===i);return `<button type="button" class="chip${i===cur?' on':''}" aria-pressed="${i===cur}" data-id="${esc(i)}">${esc(r.title)} <span dir="ltr">${esc(i)}</span></button>`}).join('')}</div>`:''}</div><div id="mt"></div>`;
 $('#ma').onclick=()=>{const a=HW.read(A,$('#mi').value),m=$('#mm');if(!a.length){m.className='bad';m.textContent='لم أجد نتيجة كاملة في النص. انسخ رسالة الطالب كلها.';return}
  let k=0;a.forEach(r=>{if(!M.some(x=>same(x,r))){M.push(r);k++}});cur=a[a.length-1].id;const ok=store();view(A);const z=$('#mm');z.className='good';z.textContent=`أُضيفت ${ar(k)} من ${ar(a.length)}${k<a.length?'، والبقية موجودة في الكشف':''}.${ok?'':' لم يسمح المتصفح بالحفظ، فاطبع الكشف قبل الإغلاق.'}`};
 $$('[data-id]').forEach(b=>b.onclick=()=>{cur=b.dataset.id;view(A)});if(cur)table(A)}
function table(A){const {ar,nw,esc,$,GNAME}=A,R=rows(cur),r0=M.find(r=>r.id===cur),tot=r0.tot;
 R.sort((a,b)=>sort==='name'?a.name.localeCompare(b.name,'ar'):b.f-a.f||a.name.localeCompare(b.name,'ar'));
 const P=R.map(r=>r.f),avg=Math.round(P.reduce((a,b)=>a+b,0)/P.length);
 /* أكثر الأسئلة خطأً، من أول محاولة متوفرة لكل طالب */
 const w={};R.forEach(r=>r.first.wrong.forEach(q=>w[q]=(w[q]||0)+1));const top=Object.entries(w).sort((a,b)=>b[1]-a[1]||a[0]-b[0]).slice(0,6);
 const h=HW.sent()[cur],o=h&&HW.parse(h),Q=o?HW.items(A,o,cur):[],LS=o?o.q.map(([u,i])=>A.getLesson(o.g,u,i)):[];
 const paper=`<article class="paper mkp"><header class="phead"><div><h2>كشف درجات: ${esc(r0.title)}</h2><p>${GNAME[r0.g]||''} · رقم الواجب <span dir="ltr">${esc(cur)}</span> · الدرجة الكلية ${ar(tot)}</p></div><p class="pby">منصة فيزيائي<br>المعلم سليمان بن سالم العامري</p></header>
 <div class="mks"><div><b>${ar(R.length)}</b>سلّموا الواجب</div><div><b>${ar(avg)}٪</b>متوسط المحاولة الأولى</div><div><b>${ar(Math.max(...P))}٪</b>الأعلى</div><div><b>${ar(Math.min(...P))}٪</b>الأدنى</div><div><b>${ar(P.filter(x=>x<50).length)}</b>دون ٥٠٪</div></div>
 <table class="pk"><thead><tr><th>م</th><th>الطالب</th><th>المحاولة الأولى</th><th>أفضل نتيجة</th><th>المحاولات</th><th>وقت التسليم</th><th class="noprint">حذف</th></tr></thead><tbody>${R.map((r,k)=>`<tr><td>${ar(k+1)}</td><td>${esc(r.name)}${r.bad?' <span class="qtag lv-h">الرمز غير مطابق</span>':r.old?' <span class="qtag">بلا رمز تحقق</span>':''}</td><td><b>${ar(r.f)}٪</b>${r.first.n===1?` <small>(${ar(r.first.got)} من ${ar(r.first.tot)})</small>`:''}</td><td>${ar(r.best)}٪</td><td>${ar(r.n)}</td><td><span dir="ltr">${esc(r.first.time)}</span>${r.late?' <span class="qtag lv-m">متأخر</span>':''}</td><td class="noprint"><button type="button" class="btn alt sm" data-del="${k}" aria-label="حذف ${esc(r.name)}">✕</button></td></tr>`).join('')}</tbody></table>
 ${top.length?`<h3 class="psec">أكثر الأسئلة خطأً</h3><ol class="mw">${top.map(([q,n])=>{const it=Q[q-1],x=LS[q-1];return `<li><div class="mwh"><b>السؤال ${ar(q)}</b><span>أخطأ ${ar(n)} من ${ar(R.length)}</span></div><div class="meter"><i style="width:${Math.round(n/R.length*100)}%"></i></div>${it?`<p>${it.q}${it.vary?' <small>(تختلف الأرقام بين الطلاب)</small>':''}</p>`:''}${x?`<a class="noprint" href="#l${x.id}">الدرس: ${x.l.t}</a>`:''}</li>`}).join('')}</ol>${o?'':'<p class="note noprint">يظهر نص الأسئلة إذا أُرسل الواجب من هذا الجهاز.</p>'}`:''}</article>`;
 const bx=$('#mt');bx.innerHTML=`<div class="row noprint mkb"><button class="btn" type="button" data-m="copy">نسخ لـ Excel</button><button class="btn alt" type="button" data-m="print">${PAPER.printLabel()}</button><button class="btn alt" type="button" data-m="sort">${sort==='name'?'رتّب حسب الدرجة':'رتّب حسب الاسم'}</button><button class="btn alt" type="button" data-m="clr">حذف هذا الواجب</button></div>
 ${R.some(r=>r.bad)?'<p class="note noprint"><b>الرمز غير مطابق</b> يعني أن نص الرسالة تغيّر بعد التسليم. اطلب من الطالب إرسالها كما هي، أو راجعها معه.</p>':''}<div class="scroll">${paper}</div>`;
 bx.onclick=e=>{const d=e.target.closest('[data-del]'),b=e.target.closest('[data-m]');
  if(d){if(!d.dataset.c){d.dataset.c=1;d.textContent='تأكيد';return}const k=nk(R[+d.dataset.del].name);M=M.filter(r=>!(r.id===cur&&nk(r.name)===k));store();view(A);return}
  if(!b)return;const m=b.dataset.m;
  if(m==='sort'){sort=sort==='name'?'p':'name';table(A)}
  if(m==='print')PAPER.print(A,`كشف درجات ${cur}`,paper);
  if(m==='clr'){if(!b.dataset.c){b.dataset.c=1;b.textContent='اضغط مرة أخرى للحذف';return}M=M.filter(r=>r.id!==cur);cur='';store();view(A)}
  /* خلية تبدأ بـ = أو + قد يفهمها Excel معادلة */
  if(m==='copy'){const c=s=>String(s).replace(/[\t\n]/g,' ').replace(/^[=+\-@]/,"'$&");HW.copy(A,[['الطالب','المحاولة الأولى ٪','أفضل نتيجة ٪','المحاولات','وقت التسليم','ملاحظات'],...R.map(r=>[c(r.name),r.f,r.best,r.n,c(r.first.time),[r.late?'متأخر':'',r.bad?'الرمز غير مطابق':''].filter(Boolean).join('، ')])].map(x=>x.join('\t')).join('\n'))}}}
return{view};
})();
