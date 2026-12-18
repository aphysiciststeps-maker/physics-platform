/* تنظيم التقويم وفق وثيقة تقويم تعلّم الطلبة في مواد العلوم (إصدار ٢٠٢٦/٢٠٢٧)
   تصميم وإعداد: المعلم سليمان بن سالم العامري */
(function(){
const txt=h=>String(h).replace(/<span class="lt">((?:[^<]|<\/?su[bp]>)*)<\/span>/g,'$1').replace(/<span class="de">/g,'/').replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim();
const RX_R=/لماذا|فسّر|فسر|علّل|علل|السبب|سبب|ماذا يحدث|ماذا يحصل|ماذا سيحدث|ما الذي يحدث|ما الذي سيحدث|نستنتج|يُستنتج|استنتج|تستنتج|توقّع|توقع|ما التفسير|يفسّر|يفسر|أفضل تفسير|أيّ العبارات|أي العبارات|أيّ الاستنتاجات|عند مضاعفة|عند زيادة|عند نقصان|إذا ضوعف|إذا تضاعف|إذا زاد|إذا قلّ|إذا قل|إذا نقص|يتضاعف|تتضاعف|يصبح .* مرات|الأكثر أمانًا|الأفضل|الأنسب|مقارنة|قارن|أكبر ما يمكن|أقل ما يمكن|يحدث للـ|يحدث ل|متى |إذا .*ف(إنّ|إن) |فإنّ|فإن |أيّهما|أيهما|يزداد|يقلّ|يقل |ينخفض|يرتفع|ماذا /;
const RX_A=/[0-9٠-٩]|احسب|كم |كم$|مقدار|قيمة|المنحنى|الرسم البياني|التمثيل البياني|الميل|المساحة تحت|الدائرة المجاورة|في الشكل|الجدول/;
function tagMC(q,opts){const t=txt(q),o=opts.map(txt).join(' ');
 let goal=RX_R.test(t)?'r':(RX_A.test(t)||/[0-9٠-٩]/.test(o))?'a':'k';
 const len=t.length;let lv=goal==='k'?(len>90?'m':'l'):goal==='a'?(len>150?'h':'m'):(len<45?'m':'h');
 return{goal,lv,marks:1}}
function tagNum(q,sol){const s=txt(sol||''),t=txt(q);const steps=(s.match(/=/g)||[]).length;
 const multi=/ثم|ومنه|أولًا|أولا|إذن|بالتعويض.*بالتعويض/.test(s);
 const lv=steps>=4||(steps>=3&&multi)||t.length>190?'h':steps<=1&&t.length<90?'l':'m';
 const goal=lv==='h'&&/استنتج|فسّر|قارن|لماذا/.test(t)?'r':'a';
 return{goal,lv,marks:lv==='h'?3:2}}
const GOALS10={k:'المعرفة',a:'التطبيق',r:'الاستدلال'};
const LV={l:'منخفض',m:'متوسط',h:'مرتفع'};
const BP={
 // التاسع: الفصل الأول مستخلص من نماذج إجابة الاختبارات الرسمية ٢٠٢٥/٢٠٢٦، والفصل الثاني توزيع مقترح (لا يوجد له نموذج رسمي هنا)
 9:{goals:{k:16,a:16,r:8},goalNames:GOALS10,total:40,items:'١٩–٢٢ مفردة',time:90,singles:8,longN:3,
  units:[3,7,4,2,7,2,3,5,6,1, 10,5,7,5,8,5],sems:{1:[1,10],2:[11,16]},quiz:{k:4,a:4,r:2},
  note:'امتحان نهاية الفصل الأول للصف التاسع: ٤٠ درجة، ساعة ونصف، المعرفة ١٦ والتطبيق ١٦ والاستدلال ٨.'},
 10:{goals:{k:24,a:24,r:12},goalNames:GOALS10,total:60,items:'٣٠–٤٠ مفردة',time:120,
  units:[6,12,3,11,7,3,2,4,7,3,2, 10,7,10,7,7,7,6,6],sems:{1:[1,11],2:[12,19]},quiz:{k:4,a:4,r:2},
  note:'جدول مواصفات امتحان نهاية الفصل للصف العاشر: ٦٠ درجة، ساعتان، المعرفة ٢٤ والتطبيق ٢٤ والاستدلال ١٢.'},
 11:{goals:{k:20,ar:40},goalNames:{k:'المعرفة والفهم (AO1)',ar:'التطبيق والتحليل والتقييم (AO2)'},total:60,items:'٣٠–٤٠ مفردة',time:150,
  units:[15,11,20,14, 15,13,17,15],sems:{1:[1,4],2:[5,8]},quiz:{k:3,ar:7},
  note:'جدول مواصفات امتحان نهاية الفصل للصف الحادي عشر: ٦٠ درجة، ساعتان ونصف، AO1 = ٢٠ وAO2 = ٤٠.'},
 12:{goals:{k:24,ar:46},goalNames:{k:'المعرفة والفهم (AO1)',ar:'التطبيق والتحليل والتقييم (AO2)'},total:70,items:'٣٥–٤٥ مفردة',time:180,
  units:[13,13,16,12,16, 14,20,18,18],sems:{1:[1,5],2:[6,9]},quiz:{k:3,ar:7},
  note:'جدول مواصفات امتحان نهاية الفصل للصف الثاني عشر: ٧٠ درجة، ثلاث ساعات، AO1 = ٢٤ وAO2 = ٤٦.'}
};
// الصفوف ١٠–١٢: أوزان الفصل الثاني مقترحة للتدريب (مجموعها كمجموع الفصل الأول) إلى أن تتوفر نماذج رسمية
// بالنسبة للصفين ١١ و١٢: التطبيق والاستدلال يندرجان تحت هدف التقويم الثاني AO2
const gk=(g,goal)=>g<=10?goal:(goal==='k'?'k':'ar');
const RANK={l:0,m:1,h:2};

/* ---- بناء ورقة اختبار وفق جدول المواصفات ----
   parts: [{goal,lv,marks,type,u,li,...}]  ← أجزاء المفردات (اختيار من متعدد = درجة، مسألة = ٢–٣ درجات)
   الناتج: قائمة أجزاء مرتبة مع رقم المفردة وحرف الجزء والقسم */
const LET=['أ','ب','ج','د','هـ','و'];
const rnd=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
function compose(g,parts,{unitMarks,goalT,singles,longN,itemMax,total}){
 const used=new Set(),got={},lvGot={l:0,m:0,h:0},lvT={l:total*.4,m:total*.4,h:total*.2};
 Object.keys(goalT).forEach(k=>got[k]=0);
 const key=p=>gk(g,p.goal);
 const score=(p,{wantNum=false}={})=>{const d=goalT[key(p)]-got[key(p)];return d*10+(lvT[p.lv]-lvGot[p.lv])*3+(wantNum&&p.type==='num'?40:0)+Math.random()*4};
 const take=p=>{used.add(p);got[key(p)]+=p.marks;lvGot[p.lv]+=p.marks};
 const best=(cands,o)=>cands.filter(p=>!used.has(p)).sort((a,b)=>score(b,o)-score(a,o))[0];
 parts=rnd(parts);
 const units=Object.keys(unitMarks).map(Number);const remU={};units.forEach(u=>remU[u]=unitMarks[u]);
 // ١) مفردات الاختيار من متعدد المستقلة موزعة على الوحدات حسب أوزانها
 const sum=units.reduce((a,u)=>a+unitMarks[u],0);const share=units.map(u=>({u,x:singles*unitMarks[u]/sum}));
 share.forEach(o=>o.n=Math.floor(o.x));let left=singles-share.reduce((a,o)=>a+o.n,0);
 share.slice().sort((a,b)=>(b.x-b.n)-(a.x-a.n)).forEach(o=>{if(left>0){o.n++;left--}});
 const A=[];share.forEach(o=>{for(let i=0;i<o.n;i++){const p=best(parts.filter(p=>p.u===o.u&&p.type==='mc'));if(p&&remU[o.u]>=1){take(p);remU[o.u]-=1;A.push(p)}}});
 // ٢) مفردات منظمة (قصيرة وطويلة) من أجزاء الدرس نفسه
 const B=[];let longs=0;
 const order=units.slice().sort((a,b)=>remU[b]-remU[a]);
 for(const u of order){let guard=0;
  while(remU[u]>0&&guard++<40){
   const wantLong=longs<longN&&remU[u]>=4;const cap=Math.min(remU[u],wantLong?Math.min(itemMax,6):Math.min(2,itemMax));
   const first=best(parts.filter(p=>p.u===u&&p.marks<=cap),{wantNum:wantLong});if(!first)break;
   const item=[first];take(first);let m=first.marks;
   while(m<cap&&item.length<4){const nx=best(parts.filter(p=>p.u===u&&p.marks<=cap-m&&(p.li===first.li||item.length>=2||!parts.some(q=>!used.has(q)&&q.u===u&&q.li===first.li&&q.marks<=cap-m))),{wantNum:wantLong&&!item.some(q=>q.type==='num')});if(!nx)break;item.push(nx);take(nx);m+=nx.marks;if(!wantLong&&m>=2)break}
   remU[u]-=m;if(m>=4)longs++;B.push(item)}}
 const out=[];let n=0;
 A.forEach(p=>{n++;out.push(Object.assign({},p,{no:n,part:'',sec:n===1?'القسم الأول: أسئلة الاختيار من متعدد':''}))});
 rnd(B).sort((a,b)=>a.reduce((s,p)=>s+p.marks,0)-b.reduce((s,p)=>s+p.marks,0)).forEach((item,k)=>{n++;item.forEach((p,j)=>out.push(Object.assign({},p,{no:n,part:item.length>1?LET[j]:'',sec:k===0&&j===0?'القسم الثاني: أسئلة الإجابة القصيرة والطويلة':''})))});
 return{parts:out,singles:A.length,items:n,marks:out.reduce((s,p)=>s+p.marks,0),got,lvGot,longs};
}
function plan(g,kind,unitIdx,sem=1){const bp=BP[g];
 if(kind==='final'){const um={},[a,b]=bp.sems?bp.sems[sem]:[1,99];bp.units.forEach((m,i)=>{if(i+1>=a&&i+1<=b)um[i+1]=m});return{unitMarks:um,goalT:bp.goals,singles:bp.singles||10,longN:bp.longN||2,itemMax:6,total:bp.total}}
 const um={};um[unitIdx]=10;return{unitMarks:um,goalT:bp.quiz,singles:2,longN:1,itemMax:5,total:10}}
window.ASSESS={tagMC,tagNum,BP,GOALS10,LV,gk,RANK,txt,compose,plan,LET};
})();
