/* تحليل المستوى: من إجابات الطالب إلى نقاط القوة والضعف والدرس المقترح — تصميم وإعداد: المعلم سليمان بن سالم العامري © 2026
   S.an[معرّف الدرس] = {n عدد الإجابات، k/a/r: [صحيح، الكل]} والإجابات القديمة يقل وزنها تدريجيًا، فيظهر المستوى الحالي */
window.LEVEL=(()=>{
const KEEP=.93,MIN=3;
function log(S,id,goal,ok){if(!id||!'kar'.includes(goal))return;S.an=S.an||{};const o=S.an[id]=S.an[id]||{n:0};o.n++;'kar'.split('').forEach(g=>{if(o[g])o[g]=o[g].map(x=>+(x*KEEP).toFixed(3))});const c=o[goal]=o[goal]||[0,0];if(ok)c[0]=+(c[0]+1).toFixed(3);c[1]=+(c[1]+1).toFixed(3)}
const sum=(o,gs)=>gs.reduce((a,g)=>{const c=o&&o[g];if(c){a[0]+=c[0];a[1]+=c[1]}return a},[0,0]);
const pc=([a,b])=>b?Math.round(a/b*100):null;
/* مستوى الدرس: من إجاباته إن كفت، وإلا من أفضل نتيجة سابقة في تمارينه */
function lesson(S,id){const o=S.an&&S.an[id];if(o&&o.n>=MIN)return{p:pc(sum(o,['k','a','r'])),n:o.n};const r=S.les[id];return r&&r.q?{p:r.q,n:0}:null}
const tag=p=>p===null?['لم تُختبر بعد','']:p>=80?['متقن','ok']:p>=60?['جيد','mid']:['يحتاج إلى مراجعة','low'];
let G=0;
function view(A,g0){const {app,S,C,GR,GNAME,SEM,UNAME,ar,nw,ic,crumbs,$,$$,ASSESS}=A,LS=g=>C[g].units.flatMap((u,ui)=>u.L.map((l,li)=>({id:`${g}-${ui+1}-${li+1}`,l,u:ui+1,unit:u})));
 const data=g=>LS(g).filter(x=>lesson(S,x.id)).length,has=GR.filter(data);
 const g=G=g0||(has.includes(G)?G:has.sort((a,b)=>data(b)-data(a))[0]||10);A.setG(g);
 const all=LS(g).map(x=>({...x,m:lesson(S,x.id)})),seen=all.filter(x=>x.m),ans=all.reduce((a,x)=>a+((S.an&&S.an[x.id]||{}).n||0),0);
 const head=crumbs([['تقدّمي','me'],['تحليل المستوى']])+`<div class="ghead"><div><h1>تحليل المستوى</h1><p>${GNAME[g]}${seen.length?` · ${ans?`${nw(ans,'q')} أجبت عنها`:'من نتائج تمارينك السابقة'} في ${nw(seen.length,'l')}`:''}</p></div></div><div class="chips" role="group" aria-label="اختر الصف">${GR.map(k=>`<button type="button" class="chip${k===g?' on':''}" aria-pressed="${k===g}" data-g="${k}">${GNAME[k]}</button>`).join('')}</div>`;
 const wire=()=>$$('[data-g]').forEach(b=>b.onclick=()=>view(A,+b.dataset.g));
 if(!seen.length){app.innerHTML=head+`<div class="empty"><h2>لا توجد إجابات كافية بعد</h2><p>أجب عن ثلاثة أسئلة على الأقل من تمارين أي درس في ${GNAME[g]}، وسيظهر تحليلك هنا.</p><a class="btn" href="#g${g}">اختر درسًا</a></div>`;wire();return}
 const goals=(g<=10?[['k',['k']],['a',['a']],['r',['r']]]:[['k',['k']],['a',['a','r']]]).map(([k,gs])=>{const t=[0,0];all.forEach(x=>{const z=sum(S.an&&S.an[x.id],gs);t[0]+=z[0];t[1]+=z[1]});return{k,t,p:t[1]>=MIN*.9?pc(t):null,name:g<=10?ASSESS.GOALS10[k]:k==='k'?'المعرفة والفهم (AO1)':'التطبيق والتحليل (AO2)'}});
 const HELP={k:'راجع الملخصات وبطاقات المصطلحات.',a:'تدرّب على المسائل المتجددة، وابدأ بكتابة القانون ثم التعويض.',r:'اقرأ شرح كل إجابة بعد حلها، واسأل نفسك: لماذا؟'};
 const low=goals.filter(x=>x.p!==null&&x.p<75).sort((a,b)=>a.p-b.p)[0];
 /* الأولوية: ضعف الدرس × وزن وحدته في الامتحان مقسومًا على دروسها */
 const wt=x=>Math.sqrt((ASSESS.BP[g].units[x.u-1]||1)/x.unit.L.length);
 const weak=seen.filter(x=>x.m.p<80).sort((a,b)=>(100-b.m.p)*wt(b)-(100-a.m.p)*wt(a)).slice(0,3);
 const next=all.find((x,i)=>!x.m&&all.slice(0,i).some(y=>y.m))||all.find(x=>!x.m);
 const why=x=>{const o=S.an&&S.an[x.id],c=o&&o.n>=MIN?['k','a','r'].filter(k=>o[k]&&o[k][1]>=1).map(k=>[k,pc(o[k])]).sort((a,b)=>a[1]-b[1])[0]:null;return c&&c[1]<80?`أضعف ما فيه أسئلة ${ASSESS.GOALS10[c[0]]} (${ar(c[1])}٪)`:`${x.unit.t}`};
 const unit=(u,k)=>{const L=all.filter(x=>x.u===k+1),m=L.filter(x=>x.m),p=m.length?Math.round(m.reduce((a,x)=>a+x.m.p,0)/m.length):null,[t,c]=tag(p);
  return `<details class="lvu"><summary><span class="lvt">${ar(k+1)}. ${u.t}</span><span class="lvs ${c}">${t}${p!==null?` · ${ar(p)}٪`:''}</span><span class="meter"><i class="${c}" style="width:${p||0}%"></i></span></summary><ul>${L.map(x=>{const [tt,cc]=tag(x.m?x.m.p:null);return `<li><a href="#l${x.id}-ex">${x.l.t}</a><span class="lvs ${cc}">${tt}${x.m?` · ${ar(x.m.p)}٪`:''}</span></li>`}).join('')}</ul></details>`};
 app.innerHTML=head+`<div class="card"><h2>ابدأ من هنا</h2>${weak.length?`<ol class="lvn">${weak.map(x=>`<li><div><b>${x.l.t}</b><small>مستواك ${ar(x.m.p)}٪ · ${why(x)}</small></div><div class="row"><a class="btn alt sm" href="#l${x.id}">${ic('sum')} راجع الملخص</a><a class="btn sm" href="#l${x.id}-ex">${ic('ex')} تدرّب</a></div></li>`).join('')}</ol>`:`<p>أداؤك ممتاز في الدروس التي تدربت عليها.</p>`}${next&&weak.length<3?`<p class="row"><span>الدرس التالي لك: <b>${next.l.t}</b></span><a class="btn sm" href="#l${next.id}">ابدأ الدرس</a></p>`:''}</div>
 ${goals.some(x=>x.p!==null)?`<div class="card"><h2>حسب نوع السؤال</h2><div class="lvg">${goals.map(x=>`<div><div class="mwh"><b>${x.name}</b><span>${x.p===null?'إجابات قليلة':ar(x.p)+'٪'}</span></div><div class="meter"><i class="${tag(x.p)[1]}" style="width:${x.p||0}%"></i></div></div>`).join('')}</div>${low?`<p class="note"><b>نصيحة:</b> أضعف نوع لديك هو ${low.name}. ${HELP[low.k]}</p>`:''}</div>`:''}
 <div class="card"><h2>حسب الوحدات</h2><p class="note">اضغط على الوحدة لترى دروسها. نتيجة الوحدة متوسط الدروس التي أجبت عن أسئلتها فقط.</p>${[1,2].map(s=>{const z=C[g].units.map((u,k)=>(u.s||1)===s?unit(u,k):'').join('');return z?`<h3 class="qsec">${SEM[s]}</h3>${z}`:''}).join('')}</div>
 <p class="note">يُحسب المستوى من إجاباتك في التمارين والاختبارات والواجبات والمسائل المتجددة، والإجابات الأحدث وزنها أكبر. وهو مؤشر للمذاكرة وليس درجة رسمية.</p>`;wire()}
return{log,lesson,view};
})();
