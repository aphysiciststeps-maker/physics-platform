{
const LABS={};const def=(id,o)=>LABS[id]=o;
const ar=s=>String(s).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const f=(x,n=2)=>{if(!isFinite(x))return '—';const a=Math.abs(x);if(a!==0&&(a>=1e5||a<1e-3)){const e=Math.floor(Math.log10(a));return (x/10**e).toFixed(2)+'×10^'+e}return String(+x.toFixed(n))};
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const CY='#12a4d9',MG='#e0115f',OR='#f29c1f',GR='#14a05a',RD='#d7263d',NV='#0b1f4b',GY='#8a96b3';

/* ---------- drawing helpers ---------- */
function H(ctx){return{
 line(x1,y1,x2,y2,c,w=2,dash){ctx.save();ctx.strokeStyle=c;ctx.lineWidth=w;if(dash)ctx.setLineDash(dash);ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.stroke();ctx.restore()},
 arrow(x1,y1,x2,y2,c,w=3,lab){const a=Math.atan2(y2-y1,x2-x1),L=Math.hypot(x2-x1,y2-y1);if(L<2)return;const h=Math.min(12,L*.5);ctx.save();ctx.strokeStyle=c;ctx.fillStyle=c;ctx.lineWidth=w;ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2-Math.cos(a)*h*.8,y2-Math.sin(a)*h*.8);ctx.stroke();ctx.beginPath();ctx.moveTo(x2,y2);ctx.lineTo(x2-h*Math.cos(a-.4),y2-h*Math.sin(a-.4));ctx.lineTo(x2-h*Math.cos(a+.4),y2-h*Math.sin(a+.4));ctx.fill();ctx.restore();if(lab)this.t(lab,(x1+x2)/2,(y1+y2)/2-12,{c,b:1})},
 t(s,x,y,o={}){ctx.save();ctx.fillStyle=o.c||this.ink;ctx.font=`${o.b?700:500} ${o.s||14}px Cairo,sans-serif`;ctx.textAlign=o.a||'center';ctx.textBaseline=o.bl||'middle';ctx.direction=o.ltr?'ltr':'rtl';ctx.fillText(o.ltr||!window.BIDI?s:BIDI.plain(s),x,y);ctx.restore()},
 rect(x,y,w,h,c,r=0,st){ctx.save();ctx.beginPath();ctx.roundRect(x,y,w,h,r);if(c){ctx.fillStyle=c;ctx.fill()}if(st){ctx.strokeStyle=st;ctx.lineWidth=2;ctx.stroke()}ctx.restore()},
 circ(x,y,r,c,st,w=2){ctx.save();ctx.beginPath();ctx.arc(x,y,r,0,7);if(c){ctx.fillStyle=c;ctx.fill()}if(st){ctx.strokeStyle=st;ctx.lineWidth=w;ctx.stroke()}ctx.restore()},
 charge(x,y,s,r=7){this.circ(x,y,r,s>0?MG:CY);this.t(s>0?'+':'−',x,y+1,{c:'#fff',b:1,s:r*1.8})},
 axes(x,y,w,h,xmax,ymax,xl,yl,ymin=0){const X=v=>x+v/xmax*w,Y=v=>y+h-(v-ymin)/(ymax-ymin)*h;ctx.save();ctx.strokeStyle=this.grid;ctx.lineWidth=1;for(let i=1;i<=5;i++){ctx.beginPath();ctx.moveTo(x+w*i/5,y);ctx.lineTo(x+w*i/5,y+h);ctx.moveTo(x,y+h*i/5-h/5);ctx.lineTo(x+w,y+h*i/5-h/5);ctx.stroke()}ctx.restore();
  this.line(x,y+h,x+w+6,y+h,this.ink,1.5);this.line(x,y-6,x,y+h,this.ink,1.5);if(ymin<0)this.line(x,Y(0),x+w,Y(0),this.ink,1);
  this.t(xl,x+w,y+h+16,{s:12,a:'end',ltr:1});this.t(yl,x+4,y-12,{s:12,a:'start',ltr:1});this.t(f(xmax,2),x+w,y+h+30,{s:11,c:GY,ltr:1});this.t(f(ymax,2),x-4,y+6,{s:11,c:GY,a:'end',ltr:1});return{X,Y}},
 curve(pts,X,Y,c,w=2.5){if(pts.length<2)return;ctx.save();ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();pts.forEach(([a,b],i)=>i?ctx.lineTo(X(a),Y(b)):ctx.moveTo(X(a),Y(b)));ctx.stroke();ctx.restore()},
 dot(x,y,c=MG,r=4){this.circ(x,y,r,c)}
}}

/* ---------- mount ---------- */
window.LABMOUNT=function(box,id){const L=LABS[id],M=h=>window.BIDI?BIDI.mark(h):h;let raf=0,alive=true;
 box.innerHTML=`<div class="card" style="margin-top:4px"><h2>${L.t}</h2><p style="margin:0">${L.d}</p></div><div class="lab"><div><canvas aria-label="${L.t}" role="img"></canvas>${L.how?`<p class="note">${L.how}</p>`:''}</div><div class="ctl">${(L.c||[]).map(c=>c.type==='sel'?`<label>${M(c.l)}<select data-id="${c.id}">${c.o.map(([v,t])=>`<option value="${v}" ${v==c.v?'selected':''}>${window.BIDI?BIDI.plain(t):t}</option>`).join('')}</select></label>`:c.type==='btn'?`<button class="btn ${c.alt?'alt':''}" type="button" data-b="${c.id}">${M(c.l)}</button>`:c.type==='in'?`<label>${M(c.l)}<span class="numin"><input data-in="${c.id}" inputmode="decimal" style="width:120px"><button class="btn sm" type="button" data-b="${c.id}">تحقّق</button></span></label>`:`<label>${M(c.l)}: <span><span class="v" data-v="${c.id}"></span> ${c.u?`<span class="ltr">${c.u}</span>`:''}</span><input type="range" data-id="${c.id}" min="${c.min}" max="${c.max}" step="${c.st||1}" value="${c.v}"></label>`).join('')}<div class="read">${(L.r||[]).map(([k,t])=>`<div>${M(t)}<b data-r="${k}">—</b></div>`).join('')}</div>${L.task?`<div class="task"><b>مهمّتك:</b> ${M(L.task)}</div>`:''}</div></div>`;
 const cv=box.querySelector('canvas'),ctx=cv.getContext('2d'),h=H(ctx);
 const api={cv,ctx,h,v:{},W:0,H:0,s:{},ptr:{x:0,y:0,down:false},
  R(k,v){const e=box.querySelector(`[data-r="${k}"]`);if(e&&e.textContent!==String(v))e.innerHTML=M(String(v).replace(/&/g,'&amp;').replace(/</g,'&lt;'))},
  sv(k,v){api.v[k]=v;const i=box.querySelector(`[data-id="${k}"]`);if(i)i.value=v;upd(k)},
  inp:k=>box.querySelector(`[data-in="${k}"]`).value,toast:m=>window.PHY&&PHY.toast(m)};
 const upd=k=>{const c=(L.c||[]).find(c=>c.id===k);const i=box.querySelector(`[data-id="${k}"]`);if(!i)return;api.v[k]=c.type==='sel'?i.value:+i.value;const s=box.querySelector(`[data-v="${k}"]`);if(s)s.innerHTML=M(String(c.fmt?c.fmt(api.v[k]):f(api.v[k],3)))};
 (L.c||[]).forEach(c=>{if(c.type!=='btn'&&c.type!=='in')upd(c.id)});
 box.querySelector('.ctl').addEventListener('input',e=>{const k=e.target.dataset.id;if(k){upd(k);L.change&&L.change(api,k)}});
 box.querySelector('.ctl').addEventListener('click',e=>{const b=e.target.closest('[data-b]');if(b&&L.on)L.on(api,b.dataset.b)});
 const size=()=>{const d=devicePixelRatio||1;api.W=cv.clientWidth;api.H=Math.round(api.W*(L.ar||.62));cv.style.height=api.H+'px';cv.width=api.W*d;cv.height=api.H*d;ctx.setTransform(d,0,0,d,0,0)};
 const ro=new ResizeObserver(size);ro.observe(cv);size();
 const pos=e=>{const r=cv.getBoundingClientRect();api.ptr.x=e.clientX-r.left;api.ptr.y=e.clientY-r.top};
 cv.addEventListener('pointerdown',e=>{pos(e);api.ptr.down=true;try{cv.setPointerCapture(e.pointerId)}catch(_){}L.down&&L.down(api)});
 cv.addEventListener('pointermove',e=>{pos(e);L.move&&L.move(api)});
 const up=()=>{api.ptr.down=false;L.up&&L.up(api)};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
 L.init&&L.init(api);let last=performance.now(),k=0;
 const frame=now=>{if(!alive)return;const dt=Math.min(.05,(now-last)/1000);last=now;if(!(k++%30)){const cs=getComputedStyle(document.body);h.ink=cs.color;h.grid=cs.color.replace('rgb','rgba').replace(')',',.12)')}ctx.clearRect(0,0,api.W,api.H);try{L.draw(api,dt)}catch(err){console.error(err)}raf=requestAnimationFrame(frame)};
 raf=requestAnimationFrame(frame);
 return()=>{alive=false;cancelAnimationFrame(raf);ro.disconnect()}};

/* ======================= GRADE 10 ======================= */
def('static',{t:'الشحن بالدلك',g:[10],d:'ادلك جسمين عازلين معًا وشاهد انتقال الإلكترونات من أحدهما إلى الآخر، ثم لاحظ قوى التجاذب والتنافر.',
 c:[{id:'m',type:'sel',l:'الجسمان',v:'poly',o:[['poly','قضيب بولي إيثيلين + قطعة صوف'],['acet','قضيب أسيتات + قطعة قماش'],['bal','بالون + شعر']]},{id:'rub',type:'btn',l:'ادلك الجسمين'},{id:'sep',type:'btn',l:'افصل الجسمين وقرّبهما',alt:1},{id:'two',type:'btn',l:'قرّب جسمين مشحونين بالطريقة نفسها',alt:1},{id:'rs',type:'btn',l:'إعادة',alt:1}],
 r:[['a','شحنة الجسم الأول'],['b','شحنة الجسم الثاني'],['f','نوع القوة']],
 task:'ادلك القضيب ٥ مرات، ثم حدّد: أي الجسمين اكتسب إلكترونات؟ ولماذا لا تنتقل الشحنات الموجبة؟',
 init(a){a.s={n:0,mode:'rub',rub:0}},
 on(a,b){const s=a.s;if(b==='rub'){if(s.n<10){s.n++;s.rub=1}s.mode='rub'}if(b==='sep')s.mode=s.n?'sep':(a.toast('ادلك الجسمين أولًا'),'rub');if(b==='two')s.mode=s.n?'two':(a.toast('ادلك الجسمين أولًا'),'rub');if(b==='rs'){s.n=0;s.mode='rub'}},
 change(a){a.s.n=0;a.s.mode='rub'},
 draw(a,dt){const {h,W,H,s,v}=a;const gain=v.m!=='acet';const names={poly:['البولي إيثيلين','الصوف'],acet:['الأسيتات','القماش'],bal:['البالون','الشعر']}[v.m];
  s.rub=Math.max(0,s.rub-dt*1.5);const off=Math.sin(s.rub*20)*20*s.rub;
  const drawObj=(x,y,w,hh,base,q,col,lab,round)=>{if(round)h.circ(x+w/2,y+hh/2,hh/2,col);else h.rect(x,y,w,hh,col,10);const N=10;for(let i=0;i<N;i++){const px=x+18+(i%5)*(w-36)/4,py=y+hh*.32+(i/5|0)*hh*.36;h.charge(px-8,py,1,7);if(i<N-(q>0?q:0))h.charge(px+8,py,-1,7)}for(let i=0;i<(q<0?-q:0);i++){h.charge(x+16+i*(w-32)/9,y+hh-12,-1,7)}h.t(lab,x+w/2,y-14,{b:1})};
  const qa=gain?-s.n:s.n,qb=-qa;
  if(s.mode==='rub'){drawObj(W*.12,H*.3,W*.42,H*.36,0,qa,'#c9d3ea',names[0],v.m==='bal');drawObj(W*.5+off,H*.36,W*.36,H*.3,0,qb,'#e8c9a8',names[1]);if(s.rub>0)h.t('احتكاك…',W/2,H*.85,{c:OR,b:1,s:18})}
  else if(s.mode==='sep'){const g=Math.sin(performance.now()/300)*3;drawObj(W*.05+g,H*.3,W*.36,H*.36,0,qa,'#c9d3ea',names[0],v.m==='bal');drawObj(W*.59-g,H*.33,W*.36,H*.3,0,qb,'#e8c9a8',names[1]);h.arrow(W*.43,H*.5,W*.5,H*.5,GR,4);h.arrow(W*.57,H*.5,W*.5,H*.5,GR,4);h.t('تجاذب: شحنتان مختلفتان',W/2,H*.85,{c:GR,b:1,s:18})}
  else{const g=Math.sin(performance.now()/300)*3;drawObj(W*.05-g,H*.3,W*.36,H*.36,0,qa,'#c9d3ea',names[0],v.m==='bal');drawObj(W*.59+g,H*.3,W*.36,H*.36,0,qa,'#c9d3ea',names[0]+' (٢)',v.m==='bal');h.arrow(W*.47,H*.5,W*.4,H*.5,RD,4);h.arrow(W*.53,H*.5,W*.6,H*.5,RD,4);h.t('تنافر: شحنتان متشابهتان',W/2,H*.85,{c:RD,b:1,s:18})}
  a.R('a',qa===0?'متعادل':(qa>0?'+':'−')+ar(Math.abs(qa))+' e');a.R('b',qb===0?'متعادل':(qb>0?'+':'−')+ar(Math.abs(qb))+' e');a.R('f',s.mode==='sep'?'تجاذب':s.mode==='two'?'تنافر':'—')}});

def('efield',{t:'خطوط المجال الكهربائي',g:[10,12],d:'اختر توزيعًا للشحنات واسحب الشحنات لتغيير مواقعها. حرّك المؤشر لقياس شدة المجال واتجاهه عند أي نقطة.',
 c:[{id:'cfg',type:'sel',l:'التوزيع',v:'dip',o:[['p','شحنة موجبة منفردة'],['n','شحنة سالبة منفردة'],['dip','شحنتان مختلفتان (ثنائي قطب)'],['pp','شحنتان موجبتان'],['pl','لوحان متوازيان']]},{id:'q',type:'range',l:'مقدار الشحنة',min:1,max:10,v:4,u:'nC'}],
 r:[['E','شدة المجال عند المؤشر'],['d','الاتجاه']],how:'المقياس: ١ بكسل = ١ ملم. اسحب الشحنات بإصبعك أو بالفأرة.',
 task:'قارن تقارب خطوط المجال قرب الشحنة وبعيدًا عنها. ماذا يدل تقارب الخطوط؟ وفي اللوحين المتوازيين: كيف يبدو المجال بينهما؟',
 init(a){this.reset(a)},change(a,k){if(k==='cfg')this.reset(a)},
 reset(a){const W=a.W||600,H=a.H||370,c=a.v.cfg;a.s.drag=null;a.s.Q=c==='p'?[[W/2,H/2,1]]:c==='n'?[[W/2,H/2,-1]]:c==='dip'?[[W*.35,H/2,1],[W*.65,H/2,-1]]:c==='pp'?[[W*.35,H/2,1],[W*.65,H/2,1]]:[]},
 field(a,x,y){let ex=0,ey=0;const q=a.v.q*1e-9,k=9e9;for(const [cx,cy,s] of a.s.Q){const dx=(x-cx)/1000,dy=(y-cy)/1000,r2=dx*dx+dy*dy+1e-6,r=Math.sqrt(r2),E=k*q*s/r2;ex+=E*dx/r;ey+=E*dy/r}return[ex,ey]},
 down(a){a.s.drag=a.s.Q.find(c=>Math.hypot(c[0]-a.ptr.x,c[1]-a.ptr.y)<30)||null},move(a){if(a.s.drag&&a.ptr.down){a.s.drag[0]=clamp(a.ptr.x,20,a.W-20);a.s.drag[1]=clamp(a.ptr.y,20,a.H-20)}},up(a){a.s.drag=null},
 draw(a){const {h,W,H,v,s}=a;
  if(v.cfg==='pl'){const t=H*.2,b=H*.8;h.rect(W*.15,t-10,W*.7,10,MG);h.rect(W*.15,b,W*.7,10,CY);for(let i=0;i<9;i++){const x=W*.18+i*W*.64/8;h.t('+',x,t-5,{c:'#fff',b:1});h.t('−',x,b+5,{c:'#fff',b:1});h.arrow(x,t+4,x,b-4,OR,2)}
   const V=v.q*100,d=(b-t)/1000,E=V/d;const inside=a.ptr.x>W*.15&&a.ptr.x<W*.85&&a.ptr.y>t&&a.ptr.y<b;a.R('E',inside?f(E,0)+' N/C':'≈ ٠ (خارج اللوحين)');a.R('d',inside?'من الموجب إلى السالب ↓':'—');h.t('مجال منتظم: خطوط متوازية متساوية التباعد',W/2,H*.93,{b:1,c:OR});return}
  // field lines from positive charges (or toward negative)
  const pos=s.Q.filter(c=>c[2]>0),src=pos.length?pos:s.Q,dir=pos.length?1:-1;const n=16;
  for(const [cx,cy] of src)for(let i=0;i<n;i++){let x=cx+12*Math.cos(i/n*6.283),y=cy+12*Math.sin(i/n*6.283);const pts=[[x,y]];for(let st=0;st<500;st++){const [ex,ey]=this.field(a,x,y);const m=Math.hypot(ex,ey);if(!m)break;x+=dir*ex/m*4;y+=dir*ey/m*4;pts.push([x,y]);if(x<0||y<0||x>W||y>H)break;if(s.Q.some(c=>c[2]!==dir&&Math.hypot(c[0]-x,c[1]-y)<10))break}
   a.ctx.save();a.ctx.strokeStyle=OR;a.ctx.lineWidth=1.6;a.ctx.beginPath();pts.forEach((p,j)=>j?a.ctx.lineTo(p[0],p[1]):a.ctx.moveTo(p[0],p[1]));a.ctx.stroke();a.ctx.restore();const m=pts[Math.min(60,pts.length-2)];const m2=pts[Math.min(61,pts.length-1)];if(m&&m2){const [p,q]=dir>0?[m,m2]:[m2,m];h.arrow(p[0],p[1],q[0],q[1],OR,1.6)}}
  s.Q.forEach(([x,y,c])=>h.charge(x,y,c,14));
  const [ex,ey]=this.field(a,a.ptr.x,a.ptr.y),m=Math.hypot(ex,ey);if(m&&a.ptr.x){h.arrow(a.ptr.x,a.ptr.y,a.ptr.x+ex/m*30,a.ptr.y+ey/m*30,GR,3);a.R('E',f(m,0)+' N/C');a.R('d',`${ar(Math.round((Math.atan2(-ey,ex)*180/Math.PI+360)%360))}° مع الأفقي`)}}});

def('conduct',{t:'الموصلات والعوازل',g:[10],d:'ضع مواد مختلفة في الفجوة بين طرفي الدائرة الكهربائية، ولاحظ هل يضيء المصباح.',
 c:[{id:'m',type:'sel',l:'المادة في الفجوة',v:'cu',o:[['cu','سلك نحاس'],['al','رقاقة ألومنيوم'],['fe','مسمار حديد'],['gr','قلم رصاص (جرافيت)'],['sw','ماء مالح'],['pl','مسطرة بلاستيك'],['wd','قطعة خشب جاف'],['gl','قطعة زجاج'],['rb','ممحاة مطاطية']]}],
 r:[['t','التصنيف'],['i','التيار التقريبي']],
 task:'جرّب كل المواد وصنّفها في جدول: موصلات وعوازل. لماذا تُصنع أسلاك التوصيل من النحاس وتُغلَّف بالبلاستيك؟',
 draw(a){const {h,W,H,v}=a;const M={cu:[1,'#c87533'],al:[.95,'#c0c4cc'],fe:[.8,'#7a7f88'],gr:[.45,'#333'],sw:[.25,'#7cc8f0'],pl:[0,'#f2c14e'],wd:[0,'#a0703c'],gl:[0,'#bfe6f5'],rb:[0,'#e66']};const [c,col]=M[v.m];const t=performance.now()/1000;
  const x1=W*.15,x2=W*.85,y1=H*.25,y2=H*.75;h.line(x1,y1,x2,y1,a.h.ink,3);h.line(x1,y1,x1,y2,a.h.ink,3);h.line(x2,y1,x2,y2,a.h.ink,3);h.line(x1,y2,W*.4,y2,a.h.ink,3);h.line(W*.6,y2,x2,y2,a.h.ink,3);
  h.rect(x1-18,H*.42,36,H*.16,NV,4);h.t('بطارية',x1-40,H*.5,{s:12,a:'end'});h.line(x1-10,H*.46,x1+10,H*.46,'#fff',3);
  h.circ(W/2,y1,22,c?`rgba(255,${200+c*55|0},80,${.3+c*.7})`:'#ddd',a.h.ink);if(c){for(let k=0;k<8;k++){const an=k/8*6.28;h.line(W/2+Math.cos(an)*28,y1+Math.sin(an)*28,W/2+Math.cos(an)*(36+c*10),y1+Math.sin(an)*(36+c*10),OR,2)}}h.t('مصباح',W/2,y1-48,{s:13});
  h.rect(W*.4,y2-14,W*.2,28,col,6);h.t({cu:'نحاس',al:'ألومنيوم',fe:'حديد',gr:'جرافيت',sw:'ماء مالح',pl:'بلاستيك',wd:'خشب',gl:'زجاج',rb:'مطاط'}[v.m],W/2,y2+30,{b:1});
  if(c){const path=[[x1,y2],[x1,y1],[x2,y1],[x2,y2],[x1,y2]];const len=2*(x2-x1)+2*(y2-y1);for(let k=0;k<18;k++){let d=((k/18)*len+t*60*c)%len;let p=0;for(let j=0;j<4;j++){const [ax,ay]=path[j],[bx,by]=path[j+1];const sl=Math.hypot(bx-ax,by-ay);if(d<=sl){p=[ax+(bx-ax)*d/sl,ay+(by-ay)*d/sl];break}d-=sl}if(p)h.circ(p[0],p[1],4,CY)}}
  a.R('t',c?'موصل كهربائي':'عازل كهربائي');a.R('i',c?f(0.3*c,2)+' A':'٠ A')}});

def('circuit',{t:'توصيل المقاومات على التوالي والتوازي',g:[10,12],d:'غيّر جهد البطارية وقيم المقاومات وطريقة التوصيل، وراقب قراءات الأميتر والفولتميتر.',
 c:[{id:'mode',type:'sel',l:'طريقة التوصيل',v:'s',o:[['s','على التوالي'],['p','على التوازي']]},{id:'V',type:'range',l:'جهد البطارية',min:1,max:12,st:.5,v:6,u:'V'},{id:'R1',type:'range',l:'المقاومة R₁',min:1,max:30,v:10,u:'Ω'},{id:'R2',type:'range',l:'المقاومة R₂',min:1,max:30,v:20,u:'Ω'}],
 r:[['Rt','المقاومة الكلية'],['I','التيار الكلي'],['I1','التيار في R₁'],['I2','التيار في R₂'],['V1','الجهد على R₁'],['V2','الجهد على R₂']],
 task:'في التوالي: هل يتغير التيار من مقاومة لأخرى؟ وفي التوازي: تحقق أن I = I₁ + I₂ وأن المقاومة الكلية أصغر من أصغر مقاومة.',
 draw(a){const {h,W,H,v}=a;const s=v.mode==='s';const Rt=s?v.R1+v.R2:1/(1/v.R1+1/v.R2),I=v.V/Rt;const I1=s?I:v.V/v.R1,I2=s?I:v.V/v.R2,V1=I1*v.R1,V2=I2*v.R2;const ink=h.ink;const t=performance.now()/1000;
  const L=W*.12,R=W*.88,T=H*.18,B=H*.82;
  const res=(x,y,lab,val,vert)=>{if(vert){h.rect(x-12,y-28,24,56,'#fff',3,ink)}else h.rect(x-30,y-12,60,24,'#fff',3,ink);h.t(lab+' = '+val+' Ω',x,vert?y:y-26,{s:12,b:1,ltr:1,c:MG,a:vert?'start':'center'})};
  const meter=(x,y,l,val)=>{h.circ(x,y,16,'#fff',ink);h.t(l,x,y+1,{b:1,c:NV,ltr:1});h.t(val,x,y+30,{s:12,b:1,ltr:1,c:GR})};
  // outer loop
  h.line(L,T,R,T,ink,2.5);h.line(L,B,R,B,ink,2.5);h.line(L,T,L,B,ink,2.5);
  // battery on left
  h.rect(L-14,H/2-22,28,44,a.h.ink===''?'#fff':'rgba(0,0,0,0)');h.line(L-16,H/2-6,L+16,H/2-6,ink,4);h.line(L-9,H/2+6,L+9,H/2+6,ink,4);h.t(f(v.V,1)+' V',L-22,H/2,{a:'end',ltr:1,b:1});
  meter(W*.3,T,'A',f(I,2)+' A');
  if(s){h.line(R,T,R,B,ink,2.5);res(W*.6,T,'R₁',v.R1);res(R,H/2,'R₂',v.R2,1);meter(W*.6,T+52,'V',f(V1,2)+' V');h.line(W*.6-30,T,W*.6-30,T+52,GY,1,[4,3]);h.line(W*.6+30,T,W*.6+30,T+52,GY,1,[4,3]);h.line(W*.6-30,T+52,W*.6-16,T+52,GY,1,[4,3]);h.line(W*.6+16,T+52,W*.6+30,T+52,GY,1,[4,3])}
  else{const x1=W*.55,x2=W*.75;h.line(R,T,R,B,ink,2.5);h.line(x1,T,x1,B,ink,2.5);h.line(x2,T,x2,B,ink,2.5);res(x1,H/2,'R₁',v.R1,1);res(x2,H/2,'R₂',v.R2,1);h.t(f(I1,2)+' A',x1-16,H/2+44,{s:12,ltr:1,c:GR,a:'end',b:1});h.t(f(I2,2)+' A',x2-16,H/2+44,{s:12,ltr:1,c:GR,a:'end',b:1});h.line(x1,T,R,T,ink,2.5)}
  // moving charges on top and bottom wires
  for(let k=0;k<12;k++){const p=((k/12)+t*I*.15)%1;h.circ(L+p*(R-L),T,3.5,CY);h.circ(R-p*(R-L),B,3.5,CY)}
  h.t('حركة الإلكترونات عكس اتجاه التيار الاصطلاحي',W/2,H*.95,{s:12,c:GY});
  a.R('Rt',f(Rt,2)+' Ω');a.R('I',f(I,3)+' A');a.R('I1',f(I1,3)+' A');a.R('I2',f(I2,3)+' A');a.R('V1',f(V1,2)+' V');a.R('V2',f(V2,2)+' V')}});

def('fuse',{t:'اختيار المنصهر المناسب',g:[10],d:'اختر جهازًا كهربائيًا ومنصهرًا، ثم شغّل الجهاز. إذا زاد التيار عن تقدير المنصهر ينصهر السلك ويقطع الدائرة.',
 c:[{id:'ap',type:'sel',l:'الجهاز (جهد المصدر 220 V)',v:'tv',o:[['lamp','مصباح 60 W'],['tv','تلفاز 150 W'],['pc','حاسوب 400 W'],['iron','مكواة 1000 W'],['kettle','غلاية 2200 W'],['heat','مدفأة 3000 W']]},{id:'fz',type:'sel',l:'تقدير المنصهر',v:'3',o:[['1','1 A'],['3','3 A'],['5','5 A'],['10','10 A'],['13','13 A']]},{id:'on',type:'btn',l:'شغّل الجهاز'},{id:'rs',type:'btn',l:'استبدل المنصهر',alt:1}],
 r:[['P','القدرة'],['I','التيار I = P / V'],['st','الحالة'],['best','المنصهر الأنسب']],
 task:'احسب التيار لكل جهاز، واختر أصغر منصهر تقديره أكبر قليلًا من التيار. ماذا يحدث لو اخترت منصهرًا كبيرًا جدًا؟',
 init(a){a.s={on:0,blown:0,melt:0}},on(a,b){if(b==='on'){a.s.on=1}if(b==='rs'){a.s={on:0,blown:0,melt:0}}},change(a){a.s={on:0,blown:0,melt:0}},
 draw(a,dt){const {h,W,H,v,s}=a;const P={lamp:60,tv:150,pc:400,iron:1000,kettle:2200,heat:3000}[v.ap],I=P/220,F=+v.fz;const best=[1,3,5,10,13].find(x=>x>I);
  if(s.on&&I>F&&!s.blown){s.melt+=dt;if(s.melt>.8){s.blown=1;a.toast('انصهر المنصهر! التيار أكبر من تقديره')}}
  const flow=s.on&&!s.blown;h.rect(W*.1,H*.35,W*.2,H*.3,NV,10);h.t('المقبس',W*.2,H*.5,{c:'#fff',b:1});
  h.line(W*.3,H*.42,W*.62,H*.42,MG,4);h.line(W*.3,H*.58,W*.62,H*.58,CY,4);
  h.rect(W*.38,H*.36,W*.12,H*.12,'rgba(200,220,255,.5)',6,h.ink);const wob=s.melt>0&&!s.blown?Math.sin(performance.now()/30)*2:0;
  if(!s.blown)h.line(W*.38,H*.42,W*.5,H*.42+wob,s.melt>0?`rgb(255,${200-s.melt*200|0},0)`:'#999',s.melt>0?4:2);else{h.line(W*.38,H*.42,W*.42,H*.44,'#999',2);h.line(W*.46,H*.4,W*.5,H*.42,'#999',2);h.t('✱',W*.44,H*.42,{c:OR,s:22})}
  h.t('المنصهر '+v.fz+' A',W*.44,H*.3,{s:13,b:1});
  h.rect(W*.62,H*.3,W*.28,H*.4,flow?'rgba(242,156,31,.25)':'rgba(140,150,180,.2)',14,h.ink);h.t(a.cv.parentNode.parentNode.querySelector('select').selectedOptions[0].text,W*.76,H*.5,{b:1});if(flow)h.t('يعمل',W*.76,H*.62,{c:GR,b:1});
  if(flow){const t=performance.now()/1000;for(let k=0;k<8;k++){const p=(k/8+t*I*.08)%1;h.circ(W*.3+p*W*.32,H*.42,3,OR)}}
  a.R('P',P+' W');a.R('I',f(I,2)+' A');a.R('st',s.blown?'انصهر — الدائرة مفتوحة':flow?(I>F?'التيار يتجاوز التقدير!':'يعمل بأمان'):'متوقف');a.R('best',best+' A')}});

def('forces',{t:'القوة والكتلة والتسارع',g:[10,11],d:'أثّر بقوة على عربة، وأضف قوة احتكاك، وغيّر الكتلة. شاهد القوة المحصلة والتسارع الناتج وفق F = m a.',
 c:[{id:'F',type:'range',l:'القوة المؤثرة (الدفع)',min:0,max:40,v:20,u:'N'},{id:'fr',type:'range',l:'قوة الاحتكاك',min:0,max:20,v:5,u:'N'},{id:'m',type:'range',l:'الكتلة',min:1,max:20,v:5,u:'kg'},{id:'go',type:'btn',l:'انطلق'},{id:'rs',type:'btn',l:'إعادة',alt:1}],
 r:[['Fn','القوة المحصلة'],['ac','التسارع'],['vv','السرعة'],['x','المسافة'],['t','الزمن']],
 task:'ضاعف الكتلة مع ثبات القوة المحصلة: ماذا يحدث للتسارع؟ اجعل الدفع يساوي الاحتكاك: هل تتحرك العربة الساكنة؟',
 init(a){a.s={x:0,v:0,t:0,run:0}},on(a,b){if(b==='go')a.s.run=1;if(b==='rs')a.s={x:0,v:0,t:0,run:0}},
 draw(a,dt){const {h,W,H,v,s}=a;let Fn=v.F-v.fr;if(s.v<=1e-6&&Fn<=0)Fn=0;const acc=Fn/v.m;if(s.run){s.v=Math.max(0,s.v+acc*dt);s.x+=s.v*dt;s.t+=dt;if(s.t>12)s.run=0}
  const sc=W/30,px=W*.08+((s.x*sc)%(W*.8));h.line(0,H*.7,W,H*.7,h.ink,3);for(let k=0;k<30;k++){const x=((k*sc*2-s.x*sc)%W+W)%W;h.line(x,H*.7,x-10,H*.76,GY,1)}
  const cw=60+v.m*3,ch=40+v.m;const cx=W*.4,cy=H*.7-ch-14;h.rect(cx,cy,cw,ch,CY,8);h.circ(cx+14,H*.7-8,8,NV);h.circ(cx+cw-14,H*.7-8,8,NV);h.t(v.m+' kg',cx+cw/2,cy+ch/2,{c:'#fff',b:1,ltr:1});
  const k=3;h.arrow(cx+cw,cy+ch/2,cx+cw+v.F*k,cy+ch/2,GR,4);h.t('الدفع '+v.F+' N',cx+cw+v.F*k/2+10,cy+ch/2-16,{c:GR,b:1,s:12});
  if(v.fr)h.arrow(cx,cy+ch*.75,cx-v.fr*k,cy+ch*.75,RD,4);h.t('الاحتكاك',cx-v.fr*k/2-10,cy+ch*.75+16,{c:RD,s:12,b:1});
  h.arrow(W/2-Fn*k/2,H*.18,W/2+Fn*k/2,H*.18,MG,5);h.t('القوة المحصلة = '+f(Fn,1)+' N',W/2,H*.1,{c:MG,b:1});
  a.R('Fn',f(Fn,1)+' N');a.R('ac',f(acc,2)+' m/s²');a.R('vv',f(s.v,2)+' m/s');a.R('x',f(s.x,1)+' m');a.R('t',f(s.t,1)+' s')}});

def('hooke',{t:'قانون هوك واستطالة الزنبرك',g:[10],d:'علّق أثقالًا في الزنبرك وسجّل الاستطالة، وارسم منحنى القوة-الاستطالة. احذر تجاوز حد المرونة!',
 c:[{id:'k',type:'sel',l:'الزنبرك',v:'25',o:[['25','زنبرك أ (k = 25 N/m)'],['50','زنبرك ب (k = 50 N/m)']]},{id:'m',type:'range',l:'الكتلة المعلّقة',min:0,max:800,st:50,v:100,u:'g'},{id:'rec',type:'btn',l:'سجّل القراءة'},{id:'cl',type:'btn',l:'امسح الجدول',alt:1}],
 r:[['F','القوة (الوزن)'],['x','الاستطالة'],['st','الحالة']],how:'شدة مجال الجاذبية g = 10 N/kg. حد المرونة عند قوة 6 N.',
 task:'سجّل ٦ قراءات على الأقل. احسب ثابت الزنبرك من ميل الخط المستقيم k = F / x. عند أي قوة يبدأ المنحنى بالانحناء؟',
 init(a){a.s={pts:[],perm:0}},change(a,k){if(k==='k')a.s={pts:[],perm:0}},
 ext(a){const k=+a.v.k,F=a.v.m/1000*10;let x=F/k;if(F>6){x=6/k+(F-6)/k*2.2+((F-6)**2)/k*.5}return x},
 on(a,b){if(b==='rec'){const F=a.v.m/100;a.s.pts=a.s.pts.filter(p=>p[0]!==F);a.s.pts.push([F,this.ext(a)*100]);a.s.pts.sort((p,q)=>p[0]-q[0])}if(b==='cl')a.s.pts=[]},
 draw(a){const {h,W,H,v,s}=a;const F=v.m/100,x=this.ext(a);if(F>6)s.perm=1;const top=H*.08,L0=H*.25,Lx=L0+x*H*1.3,sx=W*.2;
  h.rect(sx-50,top-8,100,8,h.ink);h.line(sx-60,top+L0+Lx+80,sx+60,top+L0+Lx+80,'transparent');
  const coils=14;a.ctx.save();a.ctx.strokeStyle=s.perm&&F>6?RD:GY;a.ctx.lineWidth=2.5;a.ctx.beginPath();a.ctx.moveTo(sx,top);for(let i=0;i<=coils*2;i++){a.ctx.lineTo(sx+(i%2?14:-14),top+10+i*(L0+Lx-20)/(coils*2))}a.ctx.lineTo(sx,top+L0+Lx);a.ctx.stroke();a.ctx.restore();
  if(v.m>0){const bh=10+v.m/30;h.rect(sx-22,top+L0+Lx,44,bh,NV,4);h.t(v.m+' g',sx,top+L0+Lx+bh/2,{c:'#fff',s:11,b:1,ltr:1})}
  const rx=W*.36;h.line(rx,top,rx,H*.95,h.ink,1);for(let c=0;c<=40;c++){const y=top+L0+c*H*.013;if(y>H*.95)break;h.line(rx,y,rx+(c%5?6:12),y,h.ink,1);if(!(c%10))h.t(ar(c)+' سم',rx+16,y,{s:10,a:'start'})}
  h.line(sx+18,top+L0,rx,top+L0,GY,1,[3,3]);h.line(sx+18,top+L0+Lx,rx,top+L0+Lx,MG,1.5,[3,3]);
  const gx=W*.5,gy=H*.1,gw=W*.45,gh=H*.72;const {X,Y}=h.axes(gx,gy,gw,gh,40,8,'x (cm)','F (N)');
  s.pts.forEach(([F,xx])=>h.dot(X(xx),Y(F)));if(s.pts.length>1)h.curve(s.pts.map(p=>[p[1],p[0]]),X,Y,CY,1.5);
  a.R('F',f(F,2)+' N');a.R('x',f(x*100,1)+' cm');a.R('st',F>6?'تجاوز حد المرونة — تشوه دائم':s.perm?'لن يعود الزنبرك لطوله الأصلي':'مرن (يخضع لقانون هوك)')}});

def('moments',{t:'عزم القوة والاتزان',g:[10,11],d:'ضع ثقلين على جانبي لوح ارتكاز. يتزن اللوح عندما يتساوى مجموع العزوم مع اتجاه عقارب الساعة وعكسها.',
 c:[{id:'w1',type:'range',l:'الثقل الأيسر W₁',min:0,max:20,v:10,u:'N'},{id:'d1',type:'range',l:'بُعده عن المحور d₁',min:.1,max:1,st:.05,v:.6,u:'m'},{id:'w2',type:'range',l:'الثقل الأيمن W₂',min:0,max:20,v:12,u:'N'},{id:'d2',type:'range',l:'بُعده عن المحور d₂',min:.1,max:1,st:.05,v:.5,u:'m'}],
 r:[['ac','العزم عكس عقارب الساعة'],['cw','العزم مع عقارب الساعة'],['net','محصلة العزوم'],['st','الحالة']],
 task:'اجعل W₁ = 8 N عند 0.75 m، ثم أوجد بُعد W₂ = 12 N اللازم للاتزان. تحقق بالحساب: W₁ × d₁ = W₂ × d₂.',
 init(a){a.s.ang=0},
 draw(a,dt){const {h,W,H,v,s}=a;const ac=v.w1*v.d1,cw=v.w2*v.d2,net=cw-ac;const target=clamp(net*.04,-.3,.3);s.ang+=(target-s.ang)*Math.min(1,dt*4);
  const cx=W/2,cy=H*.58,L=W*.42;a.ctx.save();a.ctx.translate(cx,cy);a.ctx.rotate(s.ang);h.rect(-L,-7,2*L,14,'#a0703c',4);for(let i=-10;i<=10;i++)h.line(i*L/10,-7,i*L/10,i%5?-1:3,'#5a3d1f',1);
  const blk=(d,w,c,side)=>{if(!w)return;const x=side*d*L,sz=14+w*1.6;h.rect(x-sz/2,-7-sz,sz,sz,c,4);h.t(w+'N',x,-7-sz/2,{c:'#fff',s:11,b:1,ltr:1});h.arrow(x,4,x,4+w*3.5,c,3)};blk(v.d1,v.w1,CY,-1);blk(v.d2,v.w2,MG,1);a.ctx.restore();
  a.ctx.save();a.ctx.fillStyle=h.ink;a.ctx.beginPath();a.ctx.moveTo(cx,cy+7);a.ctx.lineTo(cx-22,cy+46);a.ctx.lineTo(cx+22,cy+46);a.ctx.fill();a.ctx.restore();h.line(W*.05,cy+46,W*.95,cy+46,h.ink,2);
  h.t('d₁ = '+v.d1+' m',cx-v.d1*L/2,H*.12,{c:CY,b:1,ltr:1});h.t('d₂ = '+v.d2+' m',cx+v.d2*L/2,H*.12,{c:MG,b:1,ltr:1});
  const bal=Math.abs(net)<0.051;a.R('ac',f(ac,2)+' N·m');a.R('cw',f(cw,2)+' N·m');a.R('net',f(net,2)+' N·m');a.R('st',bal?'متزن ✓':net>0?'يدور مع عقارب الساعة':'يدور عكس عقارب الساعة');if(bal)h.t('اللوح متزن',cx,H*.22,{c:GR,b:1,s:20})}});

def('stability',{t:'الاستقرار ومركز الكتلة',g:[10],d:'أمِل الجسم تدريجيًا. يبقى مستقرًا ما دام الخط الرأسي المار بمركز كتلته يقع داخل قاعدته.',
 c:[{id:'th',type:'range',l:'زاوية الإمالة',min:0,max:60,v:10,u:'°'},{id:'b',type:'range',l:'عرض القاعدة',min:20,max:120,v:60,u:'cm'},{id:'hh',type:'range',l:'الارتفاع',min:40,max:200,v:120,u:'cm'},{id:'cm',type:'sel',l:'موضع مركز الكتلة',v:'mid',o:[['low','منخفض (ثقل في الأسفل)'],['mid','في المنتصف'],['high','مرتفع (ثقل في الأعلى)']]}],
 r:[['crit','زاوية الانقلاب الحرجة'],['st','الحالة']],
 task:'كيف تزيد استقرار جسم؟ جرّب قاعدة أعرض ومركز كتلة أخفض. لماذا تُصمَّم سيارات السباق منخفضة وعريضة؟',
 draw(a){const {h,W,H,v}=a;const fr={low:.25,mid:.5,high:.75}[v.cm];const cmh=v.hh*fr;const crit=Math.atan((v.b/2)/cmh)*180/Math.PI;let th=v.th;const tip=th>crit;const ang=(tip?Math.min(90,th+ (performance.now()/20%1000)*0):th)*Math.PI/180;
  const sc=Math.min(W*.6/220,H*.7/220),px=W*.5,py=H*.88;h.line(W*.05,py,W*.95,py,h.ink,2);
  a.ctx.save();a.ctx.translate(px+v.b/2*sc,py);a.ctx.rotate(-(tip?Math.min(Math.PI/2,ang+0.6):ang));h.rect(-v.b*sc,-v.hh*sc,v.b*sc,v.hh*sc,tip?'rgba(215,38,61,.35)':'rgba(18,164,217,.35)',4,h.ink);
  const cx=-v.b/2*sc,cy=-cmh*sc;h.circ(cx,cy,7,MG);h.t('م.ك',cx+20,cy,{s:12,b:1});a.ctx.restore();
  const a2=-(tip?Math.min(Math.PI/2,ang+0.6):ang);const gx=px+v.b/2*sc+(-v.b/2*sc)*Math.cos(a2)-(-cmh*sc)*Math.sin(a2),gy=py+(-v.b/2*sc)*Math.sin(a2)+(-cmh*sc)*Math.cos(a2);h.line(gx,gy,gx,py,MG,2,[5,4]);h.arrow(gx,gy,gx,gy+40,MG,3,'');
  h.circ(px+v.b/2*sc,py,5,OR);h.t('نقطة الارتكاز (حافة القاعدة)',px+v.b/2*sc,py+18,{s:11,c:OR});
  a.R('crit',f(crit,1)+'°');a.R('st',tip?'ينقلب! (الخط الرأسي خارج القاعدة)':'مستقر (يعود لوضعه)')}});

def('work',{t:'الشغل والقدرة',g:[10],d:'ارفع صندوقًا بقوة تساوي وزنه إلى ارتفاع معيّن خلال زمن تختاره، واحسب الشغل المبذول والقدرة.',
 c:[{id:'m',type:'range',l:'كتلة الصندوق',min:1,max:50,v:20,u:'kg'},{id:'d',type:'range',l:'الارتفاع',min:.5,max:5,st:.5,v:2,u:'m'},{id:'t',type:'range',l:'زمن الرفع',min:1,max:10,st:.5,v:4,u:'s'},{id:'go',type:'btn',l:'ارفع الصندوق'}],
 r:[['F','القوة (الوزن)'],['Wk','الشغل W = F d'],['P','القدرة P = W / t'],['E','الطاقة المكتسبة']],how:'g = 10 N/kg',
 task:'ارفع الصندوق نفسه للارتفاع نفسه مرة في ٢ ثانية ومرة في ٨ ثوانٍ. هل يتغير الشغل؟ وماذا عن القدرة؟',
 init(a){a.s={p:0,run:0}},on(a){a.s={p:0,run:1}},
 draw(a,dt){const {h,W,H,v,s}=a;if(s.run){s.p+=dt/v.t;if(s.p>=1){s.p=1;s.run=0}}const F=v.m*10,Wk=F*v.d;
  const g=H*.9,top=H*.12,sc=(g-top-60)/5;h.line(W*.05,g,W*.95,g,h.ink,2);h.rect(W*.6,g-v.d*sc,W*.3,v.d*sc,'rgba(160,112,60,.4)',0,h.ink);h.t('رف',W*.75,g-v.d*sc/2,{b:1});
  const y=g-s.p*v.d*sc,bs=24+v.m*.6;h.rect(W*.35-bs/2,y-bs,bs,bs,OR,4);h.t(v.m+' kg',W*.35,y-bs/2,{c:'#fff',s:11,b:1,ltr:1});h.arrow(W*.35,y-bs,W*.35,y-bs-50,GR,4);h.t('F',W*.35+14,y-bs-40,{c:GR,b:1,ltr:1});
  h.line(W*.22,g,W*.22,g-v.d*sc,MG,2);h.t('d = '+v.d+' m',W*.2,g-v.d*sc/2,{a:'end',c:MG,b:1,ltr:1});h.t('t = '+f(s.p*v.t,1)+' s',W*.5,top,{b:1,ltr:1});
  a.R('F',f(F,0)+' N');a.R('Wk',f(Wk*s.p,0)+' J');a.R('P',f(Wk/v.t,1)+' W');a.R('E',f(Wk*s.p,0)+' J')}});

def('pressure',{t:'الضغط على سطح',g:[10],d:'ضع قالبًا على الرمل على أوجه مختلفة المساحة، ولاحظ عمق الغوص. الضغط هو القوة العمودية على وحدة المساحة.',
 c:[{id:'F',type:'range',l:'وزن القالب (القوة)',min:10,max:200,st:10,v:60,u:'N'},{id:'A',type:'sel',l:'الوجه الملامس للرمل',v:'0.02',o:[['0.06','الوجه الكبير (0.06 m²)'],['0.03','الوجه المتوسط (0.03 m²)'],['0.02','الوجه الصغير (0.02 m²)'],['0.0005','مسمار حاد (0.0005 m²)']]}],
 r:[['p','الضغط p = F / A'],['A','المساحة'],['d','عمق الغوص']],
 task:'لماذا تمتلك الجِمال أخفافًا عريضة؟ ولماذا تكون رؤوس المسامير مدببة؟ فسّر باستخدام p = F / A.',
 draw(a){const {h,W,H,v}=a;const A=+v.A,p=v.F/A;const depth=clamp(Math.log10(p)*18-40,2,H*.3);const sandY=H*.55;
  h.rect(0,sandY,W,H-sandY,'#e8c98a');for(let i=0;i<80;i++){h.circ((i*97)%W,sandY+10+(i*53)%(H-sandY-10),1.5,'#c9a45c')}
  const w={0.06:W*.45,0.03:W*.3,0.02:W*.18,0.0005:14}[v.A],hh=A===0.0005?H*.25:Math.min(H*.3,(W*.45*H*.12)/w*1.3);
  if(A===0.0005){const x=W/2;h.rect(x-40,sandY+depth-hh-14,80,14,GY,3);a.ctx.save();a.ctx.fillStyle=GY;a.ctx.beginPath();a.ctx.moveTo(x-6,sandY+depth-hh);a.ctx.lineTo(x+6,sandY+depth-hh);a.ctx.lineTo(x,sandY+depth);a.ctx.fill();a.ctx.restore()}
  else h.rect(W/2-w/2,sandY+depth-hh,w,hh,CY,4,h.ink);
  h.arrow(W/2,H*.05,W/2,H*.18,RD,4);h.t('F = '+v.F+' N',W/2+50,H*.1,{c:RD,b:1,ltr:1});
  a.R('p',f(p,0)+' Pa');a.R('A',A+' m²');a.R('d',f(depth/10,1)+' cm (تقريبي)')}});

def('atom',{t:'بناء النواة والنظائر',g:[10],d:'أضف بروتونات ونيوترونات إلى النواة وإلكترونات حولها. لاحظ الرمز النووي وكيف تنشأ النظائر.',
 c:[{id:'Z',type:'range',l:'عدد البروتونات (العدد الذري Z)',min:1,max:10,v:6},{id:'N',type:'range',l:'عدد النيوترونات N',min:0,max:12,v:6},{id:'e',type:'range',l:'عدد الإلكترونات',min:0,max:12,v:6}],
 r:[['el','العنصر'],['A','عدد النيوكليونات A'],['q','شحنة الذرة/الأيون'],['iso','ملاحظة']],
 task:'كوّن الكربون-١٢ ثم الكربون-١٤. ما الذي تغيّر؟ وما الذي بقي ثابتًا؟ ماذا يحدث لو غيّرت عدد البروتونات؟',
 draw(a){const {h,W,H,v}=a;const EL=['','الهيدروجين H','الهيليوم He','الليثيوم Li','البريليوم Be','البورون B','الكربون C','النيتروجين N','الأكسجين O','الفلور F','النيون Ne'];const SYM=['','H','He','Li','Be','B','C','N','O','F','Ne'];
  const A=v.Z+v.N,cx=W*.35,cy=H*.5,t=performance.now()/1000;const T=[];let pz=v.Z,nn=v.N;while(pz||nn){if(pz&&(pz/(pz+nn)>=.5||!nn)){T.push(MG);pz--}else{T.push(GY);nn--}}T.forEach((c,i)=>{const r=Math.sqrt(i)*7.5,an=i*2.4;h.circ(cx+Math.cos(an)*r,cy+Math.sin(an)*r,7,c,'#fff',1)});
  const sh=[2,8,8];let left=v.e;sh.forEach((n,k)=>{const R=60+k*45;h.circ(cx,cy,R,null,'rgba(18,164,217,.4)',1);const m=Math.min(n,left);left-=m;for(let j=0;j<m;j++){const an=j/m*6.283+t*(1-k*.3);h.circ(cx+Math.cos(an)*R,cy+Math.sin(an)*R,5,CY)}});
  const nx=W*.78,ny=H*.45;h.t(SYM[v.Z],nx,ny,{s:64,b:1,ltr:1});h.t(String(A),nx-46,ny-28,{s:22,b:1,ltr:1,c:OR});h.t(String(v.Z),nx-46,ny+26,{s:22,b:1,ltr:1,c:MG});h.t('A',nx-72,ny-28,{s:12,c:OR,ltr:1});h.t('Z',nx-72,ny+26,{s:12,c:MG,ltr:1});
  h.circ(W*.62,H*.88,6,MG);h.t('بروتون',W*.62-12,H*.88,{s:12,a:'end'});h.circ(W*.78,H*.88,6,GY);h.t('نيوترون',W*.78-12,H*.88,{s:12,a:'end'});h.circ(W*.93,H*.88,5,CY);h.t('إلكترون',W*.93-10,H*.88,{s:12,a:'end'});
  const q=v.Z-v.e;const stable={1:[0,1],2:[1,2],3:[3,4],4:[5],5:[5,6],6:[6,7],7:[7,8],8:[8,9,10],9:[10],10:[10,11,12]}[v.Z];
  a.R('el',EL[v.Z]);a.R('A',ar(A));a.R('q',q===0?'متعادلة':q>0?`أيون موجب (+${q})`:`أيون سالب (${q})`);a.R('iso',stable.includes(v.N)?'نظير مستقر':'نظير غير مستقر (مشع غالبًا)')}});

def('penetrate',{t:'قدرة الإشعاعات على النفاذ',g:[10],d:'اختر مصدرًا مشعًا ومادة ماصّة، وراقب معدل العدّ في الكاشف (عدّاد جايجر).',
 c:[{id:'s',type:'sel',l:'المصدر',v:'a',o:[['a','ألفا α'],['b','بيتا β'],['g','جاما γ']]},{id:'ab',type:'sel',l:'المادة الماصّة',v:'0',o:[['0','لا شيء (هواء)'],['p','ورقة'],['al','ألومنيوم سمكه 5 mm'],['pb','رصاص سمكه 3 cm']]},{id:'d',type:'range',l:'المسافة بين المصدر والكاشف',min:2,max:30,v:4,u:'cm'}],
 r:[['c','معدل العدّ'],['bg','الإشعاع الخلفي'],['res','الاستنتاج']],
 task:'أكمل جدولًا: أي المواد توقف كل نوع من الإشعاع؟ لماذا لا يصل إشعاع ألفا إلى الكاشف إذا كانت المسافة أكبر من ٥ سم؟',
 init(a){a.s.P=[]},
 draw(a,dt){const {h,W,H,v,s}=a;const sx=W*.1,dx=W*.1+v.d/30*W*.75,abx=sx+(dx-sx)*.5;const range={a:5,b:100,g:1e4}[v.s];const stop={a:['p','al','pb'],b:['al','pb'],g:[]}[v.s];const blocked=stop.includes(v.ab)||v.d>range;const gpart=v.s==='g'&&v.ab==='pb';
  if(Math.random()<.5)s.P.push({x:sx+20,y:H/2+(Math.random()-.5)*30,vy:(Math.random()-.5)*20});
  s.P.forEach(p=>{p.x+=dt*(v.s==='a'?140:260);p.y+=p.vy*dt;const lim=(v.ab!=='0'&&stop.includes(v.ab))?abx:(v.s==='a'?sx+20+range/30*W*.75:1e9);if(p.x>lim)p.dead=1;if(gpart&&p.x>abx&&Math.random()<.02)p.dead=1});s.P=s.P.filter(p=>!p.dead&&p.x<dx);
  h.rect(sx-26,H/2-26,46,52,NV,6);h.t('المصدر',sx,H/2+44,{s:12});s.P.forEach(p=>{if(v.s==='g'){h.line(p.x-10,p.y,p.x,p.y,OR,2)}else h.circ(p.x,p.y,v.s==='a'?6:3,v.s==='a'?MG:CY)});
  if(v.ab!=='0'){const w={p:4,al:10,pb:30}[v.ab];h.rect(abx-w/2,H*.2,w,H*.6,{p:'#f5f5f5',al:'#c0c4cc',pb:'#555c66'}[v.ab],2,h.ink);h.t({p:'ورقة',al:'ألومنيوم',pb:'رصاص'}[v.ab],abx,H*.15,{b:1})}
  h.rect(dx,H/2-22,70,44,'#333',8);h.t('GM',dx+35,H/2,{c:'#0f0',b:1,ltr:1});h.t('الكاشف',dx+35,H/2+38,{s:12});
  const bg=20;const base={a:3000,b:2200,g:900}[v.s]*Math.min(1,(4/v.d)**2);let c=blocked?0:base;if(gpart)c*=.25;if(v.s==='b'&&v.ab==='p')c*=.9;
  h.t('المسافة '+ar(v.d)+' سم',(sx+dx)/2,H*.9,{c:GY});a.R('c',Math.round(c+bg+(Math.random()-.5)*4)+' عدّة/دقيقة');a.R('bg','≈ '+bg+' عدّة/دقيقة');a.R('res',blocked&&!gpart?'الإشعاع لم يصل (القراءة = الخلفية فقط)':gpart?'الرصاص يقلل جاما ولا يوقفها تمامًا':'الإشعاع يصل إلى الكاشف')}});

def('halflife',{t:'محاكاة عمر النصف',g:[10],d:'عيّنة من ٤٠٠ نواة غير مستقرة. كل نواة تضمحل عشوائيًا، لكن عدد الأنوية المتبقية ينخفض إلى النصف كل فترة عمر نصف.',
 c:[{id:'T',type:'range',l:'عمر النصف',min:1,max:10,v:4,u:'s'},{id:'go',type:'btn',l:'ابدأ / أوقف'},{id:'rs',type:'btn',l:'عيّنة جديدة',alt:1}],
 r:[['N','الأنوية المتبقية'],['t','الزمن'],['h','الزمن حتى بقي النصف']],
 task:'من المنحنى، أوجد الزمن اللازم لينخفض العدد من ٤٠٠ إلى ٢٠٠ ثم من ٢٠٠ إلى ١٠٠. هل الفترتان متساويتان؟ لماذا لا تكون النتيجة متطابقة تمامًا في كل مرة؟',
 init(a){a.s={n:Array(400).fill(1),t:0,run:0,pts:[[0,400]],half:null,acc:0}},on(a,b){if(b==='go')a.s.run=!a.s.run;if(b==='rs')this.init(a)},change(a){this.init(a)},
 draw(a,dt){const {h,W,H,v,s}=a;if(s.run){s.t+=dt;s.acc+=dt;if(s.acc>=.1){const p=1-Math.pow(.5,s.acc/v.T);s.acc=0;s.n=s.n.map(x=>x&&Math.random()<p?0:x);const N=s.n.reduce((p,q)=>p+q,0);s.pts.push([s.t,N]);if(!s.half&&N<=200)s.half=s.t;if(s.t>v.T*5)s.run=0}}
  const N=s.n.reduce((p,q)=>p+q,0);const gs=Math.min(W*.4,H*.85)/20;s.n.forEach((x,i)=>h.circ(W*.03+(i%20)*gs+gs/2,H*.07+(i/20|0)*gs+gs/2,gs*.38,x?MG:'rgba(138,150,179,.35)'));
  const {X,Y}=h.axes(W*.5,H*.08,W*.45,H*.75,v.T*5,400,'t (s)','N');h.curve(s.pts,X,Y,CY);for(let k=1;k<=4;k++){h.line(X(v.T*k),Y(0),X(v.T*k),Y(400/2**k),GY,1,[3,3]);h.line(X(0),Y(400/2**k),X(v.T*k),Y(400/2**k),GY,1,[3,3])}
  a.R('N',ar(N));a.R('t',f(s.t,1)+' s');a.R('h',s.half?f(s.half,1)+' s':'—')}});

/* ======================= GRADE 11 ======================= */
def('vernier',{t:'القدمة ذات الورنية والميكروميتر',g:[11],d:'اقرأ القياس المعروض بدقة ثم اكتب قراءتك للتحقق منها. القدمة دقتها 0.1 mm، والميكروميتر دقته 0.01 mm.',
 c:[{id:'tool',type:'sel',l:'الأداة',v:'v',o:[['v','القدمة ذات الورنية'],['m','الميكروميتر']]},{id:'new',type:'btn',l:'قياس جديد'},{id:'ans',type:'in',l:'قراءتك (mm)'}],
 r:[['res','دقة الأداة'],['sc','نتيجتك']],how:'في القدمة: اقرأ التدريج الرئيسي قبل صفر الورنية، ثم ابحث عن خط الورنية المنطبق تمامًا على خط رئيسي.',
 task:'اقرأ ٥ قياسات متتالية بشكل صحيح. اذكر عدم اليقين في كل قراءة (± أصغر تدريج).',
 init(a){this.gen(a)},change(a){this.gen(a)},gen(a){a.s.r=a.v.tool==='v'?Math.round((10+Math.random()*40)*10)/10:Math.round((2+Math.random()*20)*100)/100;a.s.ok=0;a.s.n=a.s.n||0},
 on(a,b){if(b==='new')this.gen(a);if(b==='ans'){const x=parseFloat(a.inp('ans').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace('٫','.'));const tol=a.v.tool==='v'?.051:.0051;if(Math.abs(x-a.s.r)<=tol){a.s.n++;a.toast('قراءة صحيحة ✓');this.gen(a)}else a.toast(`ليست صحيحة. القراءة: ${a.s.r.toFixed(a.v.tool==='v'?1:2)} mm`)}},
 draw(a){const {h,W,H,v,s}=a;a.R('res',v.tool==='v'?'± 0.1 mm':'± 0.01 mm');a.R('sc',ar(s.n)+' صحيحة');
  if(v.tool==='v'){const sc=W/70,x0=W*.08,y=H*.45;a.ctx.save();a.ctx.direction='ltr';h.rect(x0-20,y-60,W*.9,60,'#dde3ee',4,h.ink);for(let mm=0;mm<=62;mm++){const x=x0+mm*sc;h.line(x,y,x,y-(mm%10?mm%5?10:16:24),'#111',1);if(!(mm%10))h.t(String(mm/10),x,y-34,{s:12,ltr:1,c:'#111'})}
   h.t('cm',x0+63*sc,y-34,{s:11,ltr:1,c:'#111'});const vx=x0+s.r*sc;h.rect(vx-10,y,10*.9*sc+30,40,'#f5d77a',4,h.ink);for(let i=0;i<=10;i++){const x=vx+i*.9*sc;h.line(x,y,x,y+(i%5?10:16),'#111',1);if(!(i%5))h.t(String(i),x,y+28,{s:11,ltr:1,c:'#111'})}
   h.rect(x0-20,y-140,24,80,'#c0c4cc',2,h.ink);h.rect(vx-10,y-140,14,80,'#c0c4cc',2,h.ink);h.rect(x0+4,y-120,vx-x0-14,40,'rgba(18,164,217,.45)',4);h.t('الجسم المقيس',(x0+vx)/2,y-100,{s:12,b:1});a.ctx.restore()}
  else{const x0=W*.12,y=H*.5,sc=W*.045;h.rect(x0,y-20,W*.55,40,'#dde3ee',2,h.ink);h.line(x0,y,x0+W*.55,y,'#111',1.5);const full=Math.floor(s.r*2)/2;for(let k=0;k*.5<=full+1e-9;k++){const x=x0+10+k*.5*sc;h.line(x,y,x,k%2?y+10:y-12,'#111',1.4);if(!(k%10))h.t(String(k/2),x,y-22,{s:11,ltr:1,c:'#111'})}
   const tx=x0+10+full*sc+8;h.rect(tx,y-60,W*.28,120,'#c9d3ea',10,h.ink);const div=(s.r-full)*100;for(let j=-6;j<=6;j++){const val=Math.round(div)+j;const yy=y+(j-(div-Math.round(div)))*-9;if(yy<y-56||yy>y+56)continue;h.line(tx,yy,tx+(((val%50)+50)%5?10:18),yy,'#111',1.2);if(!((((val%50)+50))%5))h.t(String(((val%50)+50)%50),tx+30,yy,{s:11,ltr:1,c:'#111'})}
   h.rect(x0-60,y-30,40,60,'rgba(18,164,217,.45)',4);h.t('الجسم',x0-40,y+48,{s:12})}}});

def('uncert',{t:'القياسات المتكررة وعدم اليقين',g:[11],d:'قِس زمن ١٠ اهتزازات لبندول بساعة إيقاف عدة مرات. احسب المتوسط وعدم اليقين المطلق والنسبة المئوية لعدم اليقين.',
 c:[{id:'err',type:'sel',l:'نوع الخطأ',v:'r',o:[['r','أخطاء عشوائية فقط (زمن رد فعل)'],['s','خطأ منتظم: الساعة تبدأ من 0.3 s']]},{id:'take',type:'btn',l:'خذ قراءة'},{id:'cl',type:'btn',l:'ابدأ من جديد',alt:1}],
 r:[['n','عدد القراءات'],['m','المتوسط'],['u','عدم اليقين = نصف المدى'],['p','النسبة المئوية'],['T','الزمن الدوري T']],how:'القيمة الحقيقية لزمن ١٠ اهتزازات = 14.20 s.',
 task:'خذ ٦ قراءات. هل يقلل تكرار القراءات الخطأ المنتظم؟ ما الفرق بين الدقة (accuracy) والضبط (precision)؟',
 init(a){a.s.L=[]},change(a){a.s.L=[]},on(a,b){if(b==='cl')a.s.L=[];if(b==='take'&&a.s.L.length<12){const g=()=>{let u=0;for(let i=0;i<6;i++)u+=Math.random();return u-3};a.s.L.push(+(14.2+g()*.12+(a.v.err==='s'?.3:0)).toFixed(2))}},
 draw(a){const {h,W,H,s}=a;const L=s.L,n=L.length,m=n?L.reduce((p,q)=>p+q,0)/n:0,u=n>1?(Math.max(...L)-Math.min(...L))/2:0;
  const {X,Y}=h.axes(W*.08,H*.1,W*.85,H*.6,13,15.2,'رقم القراءة','t (s)',13.2);h.line(X(0),Y(14.2),X(13),Y(14.2),GR,2,[6,4]);h.t('القيمة الحقيقية',X(12.5),Y(14.2)-10,{c:GR,s:12,b:1});
  if(n){h.line(X(0),Y(m),X(13),Y(m),MG,2);a.ctx.save();a.ctx.fillStyle='rgba(224,17,95,.12)';a.ctx.fillRect(X(0),Y(m+u),X(13)-X(0),Y(m-u)-Y(m+u));a.ctx.restore()}
  L.forEach((t,i)=>{h.dot(X(i+1),Y(t),CY,5);h.t(t.toFixed(2),X(i+1),Y(t)-14,{s:10,ltr:1})});
  a.ctx.save();a.ctx.direction='ltr';h.t(n?`t = (${m.toFixed(2)} ± ${u.toFixed(2)}) s`:'خذ قراءات…',W/2,H*.88,{s:18,b:1,ltr:!!n});a.ctx.restore();
  a.R('n',ar(n));a.R('m',n?m.toFixed(2)+' s':'—');a.R('u',n>1?'± '+u.toFixed(2)+' s':'—');a.R('p',n>1?(u/m*100).toFixed(1)+' %':'—');a.R('T',n?(m/10).toFixed(3)+' s':'—')}});

def('graph',{t:'رسم خط أفضل مطابقة وحساب الميل',g:[11],d:'اسحب طرفي الخط ليمرّ بأفضل شكل بين النقاط التجريبية، ثم اقرأ الميل والمقطع. قارن بالخط المحسوب رياضيًا.',
 c:[{id:'ds',type:'sel',l:'البيانات',v:'h',o:[['h','الاستطالة مقابل القوة (زنبرك)'],['v','السرعة مقابل الزمن (عربة)'],['o','الجهد مقابل التيار (مقاوم)']]},{id:'best',type:'btn',l:'أظهر الخط المحسوب'},{id:'nw',type:'btn',l:'بيانات جديدة',alt:1}],
 r:[['m','ميل خطك'],['c','المقطع الصادي'],['mb','الميل المحسوب'],['diff','الفرق']],how:'اسحب النقطتين البرتقاليتين.',
 task:'ما المعنى الفيزيائي للميل في كل مجموعة بيانات؟ (ثابت الزنبرك؟ التسارع؟ المقاومة؟) اكتب الميل مع وحدته.',
 init(a){this.gen(a)},change(a){this.gen(a)},on(a,b){if(b==='best')a.s.show=1;if(b==='nw')this.gen(a)},
 gen(a){const d=a.v.ds;const cfg={h:[0.04,0,'F (N)','x (m)',10,0.5],v:[2.5,1,'t (s)','v (m/s)',8,25],o:[12,0,'I (A)','V (V)',1,14]}[d];const [m,c,xl,yl,xm,ym]=cfg;const P=[];for(let i=1;i<=7;i++){const x=xm*i/8;P.push([x,m*x+c+(Math.random()-.5)*ym*.06])}a.s={P,xl,yl,xm,ym,show:0,A:[0,c+ym*.1],B:[xm,m*xm+c-ym*.1],drag:null};
  const n=P.length,sx=P.reduce((p,q)=>p+q[0],0),sy=P.reduce((p,q)=>p+q[1],0),sxx=P.reduce((p,q)=>p+q[0]*q[0],0),sxy=P.reduce((p,q)=>p+q[0]*q[1],0);a.s.mb=(n*sxy-sx*sy)/(n*sxx-sx*sx);a.s.cb=(sy-a.s.mb*sx)/n},
 box(a){return[a.W*.12,a.H*.08,a.W*.8,a.H*.75]},
 down(a){const [x,y,w,hh]=this.box(a),s=a.s;const X=v=>x+v/s.xm*w,Y=v=>y+hh-v/s.ym*hh;['A','B'].forEach(k=>{if(Math.hypot(X(s[k][0])-a.ptr.x,Y(s[k][1])-a.ptr.y)<28)s.drag=k})},
 move(a){const s=a.s;if(!s.drag||!a.ptr.down)return;const [x,y,w,hh]=this.box(a);s[s.drag]=[clamp((a.ptr.x-x)/w*s.xm,0,s.xm),clamp((y+hh-a.ptr.y)/hh*s.ym,0,s.ym)]},up(a){a.s.drag=null},
 draw(a){const {h,s}=a;const [x,y,w,hh]=this.box(a);const {X,Y}=h.axes(x,y,w,hh,s.xm,s.ym,s.xl,s.yl);s.P.forEach(([p,q])=>{h.line(X(p)-5,Y(q)-5,X(p)+5,Y(q)+5,CY,2);h.line(X(p)-5,Y(q)+5,X(p)+5,Y(q)-5,CY,2)});
  const m=(s.B[1]-s.A[1])/(s.B[0]-s.A[0]||1e-9),c=s.A[1]-m*s.A[0];h.line(X(s.A[0]),Y(s.A[1]),X(s.B[0]),Y(s.B[1]),MG,2.5);h.circ(X(s.A[0]),Y(s.A[1]),10,OR);h.circ(X(s.B[0]),Y(s.B[1]),10,OR);
  if(s.show)h.line(X(0),Y(s.cb),X(s.xm),Y(s.mb*s.xm+s.cb),GR,2,[6,4]);
  a.R('m',f(m,4));a.R('c',f(c,3));a.R('mb',s.show?f(s.mb,4):'مخفي');a.R('diff',s.show?f(Math.abs(m-s.mb)/Math.abs(s.mb)*100,1)+' %':'—')}});

def('motion',{t:'التمثيلات البيانية للحركة',g:[11],d:'حدّد السرعة الابتدائية والتسارع لسيارة، وشاهد منحنيي (الإزاحة-الزمن) و(السرعة المتجهة-الزمن) يُرسمان أثناء الحركة.',
 c:[{id:'u',type:'range',l:'السرعة الابتدائية u',min:-5,max:20,st:.5,v:2,u:'m/s'},{id:'acc',type:'range',l:'التسارع a',min:-4,max:4,st:.25,v:1.5,u:'m/s²'},{id:'go',type:'btn',l:'ابدأ'},{id:'rs',type:'btn',l:'إعادة',alt:1}],
 r:[['t','الزمن t'],['s','الإزاحة s'],['v','السرعة المتجهة v'],['chk','تحقق: v = u + at']],
 task:'اجعل التسارع صفرًا: ما شكل منحنى (s-t)؟ ثم اجعله موجبًا. أثبت من منحنى (v-t) أن المساحة تحته تساوي الإزاحة وأن ميله يساوي التسارع.',
 init(a){a.s={t:0,run:0,P:[]}},on(a,b){if(b==='go'){this.init(a);a.s.run=1}if(b==='rs')this.init(a)},change(a){this.init(a)},
 draw(a,dt){const {h,W,H,v,s}=a;const T=8;if(s.run){s.t=Math.min(T,s.t+dt);if(s.t>=T)s.run=0;const sv=v.u*s.t+.5*v.acc*s.t*s.t,vv=v.u+v.acc*s.t;s.P.push([s.t,sv,vv])}
  const sv=v.u*s.t+.5*v.acc*s.t*s.t,vv=v.u+v.acc*s.t;const smax=Math.max(10,...[0,2,4,6,8].map(t=>Math.abs(v.u*t+.5*v.acc*t*t)),Math.abs(v.u*T+.5*v.acc*T*T));const vmax=Math.max(5,Math.abs(v.u),Math.abs(v.u+v.acc*T));
  const ry=H*.12;h.line(W*.03,ry+16,W*.97,ry+16,h.ink,2);const cx=W*.5+sv/smax*W*.45;h.rect(cx-22,ry-6,44,20,MG,6);h.circ(cx-12,ry+15,5,NV);h.circ(cx+12,ry+15,5,NV);h.line(W*.5,ry+10,W*.5,ry+24,GR,2);h.t('0',W*.5,ry+34,{s:11,ltr:1});
  const g1=h.axes(W*.08,H*.32,W*.38,H*.55,T,smax,'t (s)','s (m)',-smax);h.curve(s.P.map(p=>[p[0],p[1]]),g1.X,g1.Y,CY);
  const g2=h.axes(W*.58,H*.32,W*.38,H*.55,T,vmax,'t (s)','v (m/s)',-vmax);h.curve(s.P.map(p=>[p[0],p[2]]),g2.X,g2.Y,MG);
  if(s.P.length>1){a.ctx.save();a.ctx.fillStyle='rgba(224,17,95,.15)';a.ctx.beginPath();a.ctx.moveTo(g2.X(0),g2.Y(0));s.P.forEach(p=>a.ctx.lineTo(g2.X(p[0]),g2.Y(p[2])));a.ctx.lineTo(g2.X(s.t),g2.Y(0));a.ctx.fill();a.ctx.restore()}
  a.R('t',f(s.t,2)+' s');a.R('s',f(sv,2)+' m');a.R('v',f(vv,2)+' m/s');a.R('chk',`${f(v.u,2)} + ${f(v.acc,2)}×${f(s.t,1)} = ${f(vv,2)}`)}});

def('vectors',{t:'جمع المتجهات وتحليلها',g:[11],d:'كوّن متجهين بالمقدار والاتجاه، وشاهد طريقة الرأس-للذيل لإيجاد المحصلة، أو حلّل متجهًا إلى مركبتين.',
 c:[{id:'mode',type:'sel',l:'العملية',v:'add',o:[['add','جمع A + B'],['sub','طرح A − B'],['res','تحليل A إلى مركبتين']]},{id:'A',type:'range',l:'مقدار A',min:1,max:10,st:.5,v:6},{id:'a',type:'range',l:'اتجاه A',min:0,max:360,st:5,v:30,u:'°'},{id:'B',type:'range',l:'مقدار B',min:0,max:10,st:.5,v:4},{id:'b',type:'range',l:'اتجاه B',min:0,max:360,st:5,v:120,u:'°'}],
 r:[['R','مقدار المحصلة'],['th','اتجاه المحصلة'],['ax','المركبة الأفقية'],['ay','المركبة الرأسية']],how:'الزاوية تُقاس من الاتجاه الأفقي الموجب (يمين) عكس عقارب الساعة.',
 task:'اجمع متجهين متعامدين ٣ و٤: ما المحصلة؟ ثم حلّل متجهًا مقداره ١٠ بزاوية ٣٠°، وتحقّق أن Aₓ = A cos θ و Aᵧ = A sin θ.',
 draw(a){const {h,W,H,v}=a;const sc=Math.min(W,H)/24,ox=W*.5,oy=H*.55;const r=d=>d*Math.PI/180;const ax=v.A*Math.cos(r(v.a)),ay=v.A*Math.sin(r(v.a));let bx=v.B*Math.cos(r(v.b)),by=v.B*Math.sin(r(v.b));
  for(let i=-12;i<=12;i++){h.line(ox+i*sc,0,ox+i*sc,H,h.grid,1);h.line(0,oy+i*sc,W,oy+i*sc,h.grid,1)}h.line(0,oy,W,oy,GY,1.5);h.line(ox,0,ox,H,GY,1.5);
  const P=(x,y)=>[ox+x*sc,oy-y*sc];
  if(v.mode==='res'){h.arrow(...P(0,0),...P(ax,0),CY,3);h.arrow(...P(ax,0),...P(ax,ay),MG,3);h.arrow(...P(0,0),...P(ax,ay),OR,4);h.t('Aₓ',...P(ax/2,-.6),{c:CY,b:1,ltr:1});h.t('Aᵧ',...P(ax+.7,ay/2),{c:MG,b:1,ltr:1});h.t('A',...P(ax/2-.5,ay/2+.5),{c:OR,b:1,ltr:1});a.R('R',f(v.A,2));a.R('th',ar(v.a)+'°');a.R('ax',f(ax,2));a.R('ay',f(ay,2));return}
  if(v.mode==='sub'){bx=-bx;by=-by}const rx=ax+bx,ry=ay+by;
  h.arrow(...P(0,0),...P(ax,ay),CY,4);h.arrow(...P(ax,ay),...P(rx,ry),MG,4);h.arrow(...P(0,0),...P(rx,ry),OR,4);h.t('A',...P(ax/2-.5,ay/2+.5),{c:CY,b:1,ltr:1});h.t(v.mode==='sub'?'−B':'B',...P(ax+bx/2+.5,ay+by/2+.5),{c:MG,b:1,ltr:1});h.t('R',...P(rx/2+.5,ry/2-.5),{c:OR,b:1,ltr:1});
  a.R('R',f(Math.hypot(rx,ry),2));a.R('th',f((Math.atan2(ry,rx)*180/Math.PI+360)%360,1)+'°');a.R('ax',f(rx,2));a.R('ay',f(ry,2))}});

def('freefall',{t:'السقوط الحر والسرعة الحدّية',g:[11],d:'أسقط كرة ثقيلة وقطعة ورق من الارتفاع نفسه مع مقاومة الهواء أو بدونها. لاحظ كيف تصل الورقة إلى سرعة حدّية.',
 c:[{id:'air',type:'sel',l:'الوسط',v:'1',o:[['1','هواء (مقاومة الهواء موجودة)'],['0','فراغ (بدون مقاومة)']]},{id:'h',type:'range',l:'ارتفاع الإسقاط',min:5,max:60,v:30,u:'m'},{id:'go',type:'btn',l:'أسقط الجسمين'}],
 r:[['t','الزمن'],['v1','سرعة الكرة'],['v2','سرعة الورقة'],['a2','تسارع الورقة']],how:'g = 9.81 m/s². مقاومة الهواء تتناسب مع مربع السرعة.',
 task:'في الهواء: لماذا يقل تسارع الورقة حتى يصبح صفرًا؟ ما القوى المؤثرة عليها عند السرعة الحدّية؟ وفي الفراغ: ماذا تلاحظ؟',
 init(a){a.s={t:0,run:0,o:[{y:0,v:0,m:.5,k:.0025,c:CY},{y:0,v:0,m:.005,k:.0025,c:OR}],P:[]}},on(a){this.init(a);a.s.run=1},change(a){this.init(a)},
 draw(a,dt){const {h,W,H,v,s}=a;const g=9.81;if(s.run){for(let k=0;k<5;k++){const d=dt/5;s.t+=d;s.o.forEach(o=>{if(o.y>=v.h)return;o.a=g-(+v.air?o.k*o.v*o.v/o.m:0);o.v+=o.a*d;o.y=Math.min(v.h,o.y+o.v*d)})}s.P.push([s.t,s.o[0].v,s.o[1].v]);if(s.o.every(o=>o.y>=v.h)||s.t>12)s.run=0}
  const top=H*.06,bot=H*.92,sc=(bot-top)/v.h;h.line(W*.05,bot,W*.45,bot,h.ink,2);s.o.forEach((o,i)=>{const x=W*(.15+i*.2),y=top+o.y*sc;if(i===0)h.circ(x,y-10,10,o.c);else h.rect(x-14,y-6,28,6,o.c,1);h.t(i?'ورقة':'كرة',x,top-2,{s:11})});
  const vm=+v.air?Math.max(35,...s.P.map(p=>p[1])):35;const {X,Y}=h.axes(W*.55,H*.1,W*.4,H*.72,Math.max(4,s.t),vm,'t (s)','v (m/s)');h.curve(s.P.map(p=>[p[0],p[1]]),X,Y,CY);h.curve(s.P.map(p=>[p[0],p[2]]),X,Y,OR);
  if(+v.air){const vt=Math.sqrt(.005*g/.0025);h.line(X(0),Y(vt),X(Math.max(4,s.t)),Y(vt),GY,1,[4,4]);h.t('السرعة الحدّية للورقة',X(Math.max(4,s.t))-4,Y(vt)-10,{s:11,a:'end',c:GY})}
  a.R('t',f(s.t,2)+' s');a.R('v1',f(s.o[0].v,2)+' m/s');a.R('v2',f(s.o[1].v,2)+' m/s');a.R('a2',f(s.o[1].a||0,2)+' m/s²')}});

def('projectile',{t:'حركة المقذوفات',g:[11],d:'أطلق مقذوفًا بسرعة وزاوية تختارهما. الحركة الأفقية منتظمة والرأسية متسارعة بتسارع الجاذبية.',
 c:[{id:'u',type:'range',l:'سرعة الإطلاق',min:5,max:30,st:.5,v:20,u:'m/s'},{id:'th',type:'range',l:'زاوية الإطلاق',min:0,max:90,v:45,u:'°'},{id:'y0',type:'range',l:'ارتفاع الإطلاق',min:0,max:20,v:0,u:'m'},{id:'go',type:'btn',l:'أطلق'},{id:'cl',type:'btn',l:'امسح المسارات',alt:1}],
 r:[['R','المدى الأفقي'],['Hm','أقصى ارتفاع'],['T','زمن التحليق'],['vx','المركبة الأفقية (ثابتة)']],how:'g = 9.81 m/s²، بإهمال مقاومة الهواء.',
 task:'أطلق بزاويتي ٣٠° و٦٠° بالسرعة نفسها: ماذا تلاحظ عن المدى؟ ما الزاوية التي تعطي أكبر مدى من سطح الأرض؟',
 init(a){a.s={t:0,run:0,tr:[]}},on(a,b){if(b==='go'){a.s.t=0;a.s.run=1;a.s.tr.push({u:a.v.u,th:a.v.th,y0:a.v.y0,p:[]});if(a.s.tr.length>5)a.s.tr.shift()}if(b==='cl')this.init(a)},
 draw(a,dt){const {h,W,H,v,s}=a;const g=9.81,r=v.th*Math.PI/180,ux=v.u*Math.cos(r),uy=v.u*Math.sin(r);const T=(uy+Math.sqrt(uy*uy+2*g*v.y0))/g,R=ux*T,Hm=v.y0+uy*uy/(2*g);
  const X0=W*.06,Y0=H*.9,sc=Math.min(W*.9/95,H*.8/(50));h.line(0,Y0,W,Y0,h.ink,2);for(let m=0;m<=90;m+=10){h.line(X0+m*sc,Y0,X0+m*sc,Y0+6,h.ink,1);h.t(String(m),X0+m*sc,Y0+16,{s:10,ltr:1})}h.t('m',X0+95*sc,Y0+16,{s:10,ltr:1});
  h.rect(X0-6,Y0-v.y0*sc,12,v.y0*sc,'#a0703c');const cur=s.tr[s.tr.length-1];
  if(s.run&&cur){s.t+=dt*1.2;const ct=(cur.uy=cur.u*Math.sin(cur.th*Math.PI/180),(cur.uy+Math.sqrt(cur.uy**2+2*g*cur.y0))/g);if(s.t>=ct){s.t=ct;s.run=0}const x=cur.u*Math.cos(cur.th*Math.PI/180)*s.t,y=cur.y0+cur.uy*s.t-.5*g*s.t*s.t;cur.p.push([x,Math.max(0,y)])}
  s.tr.forEach((tr,i)=>{const last=i===s.tr.length-1;a.ctx.save();a.ctx.strokeStyle=last?MG:'rgba(18,164,217,.6)';a.ctx.lineWidth=last?3:2;a.ctx.beginPath();tr.p.forEach(([x,y],j)=>j?a.ctx.lineTo(X0+x*sc,Y0-y*sc):a.ctx.moveTo(X0+x*sc,Y0-y*sc));a.ctx.stroke();a.ctx.restore();const p=tr.p[tr.p.length-1];if(p&&last){h.circ(X0+p[0]*sc,Y0-p[1]*sc,7,MG);const tt=s.t,vy=tr.uy-g*tt;h.arrow(X0+p[0]*sc,Y0-p[1]*sc,X0+p[0]*sc+ux*2,Y0-p[1]*sc,GR,2);h.arrow(X0+p[0]*sc,Y0-p[1]*sc,X0+p[0]*sc,Y0-p[1]*sc-vy*2,OR,2)}});
  h.arrow(X0,Y0-v.y0*sc,X0+Math.cos(r)*40,Y0-v.y0*sc-Math.sin(r)*40,GY,2);
  a.R('R',f(R,2)+' m');a.R('Hm',f(Hm,2)+' m');a.R('T',f(T,2)+' s');a.R('vx',f(ux,2)+' m/s')}});

/* ======================= GRADE 12 ======================= */
def('orbit',{t:'مجال الجاذبية والمدارات',g:[12],d:'غيّر نصف قطر مدار قمر صناعي حول الأرض، ولاحظ شدة مجال الجاذبية والسرعة المدارية والزمن الدوري. ابحث عن المدار الثابت بالنسبة إلى الأرض.',
 c:[{id:'r',type:'range',l:'نصف قطر المدار (من مركز الأرض)',min:6.6,max:50,st:.1,v:10,u:'×10⁶ m'},{id:'M',type:'sel',l:'الكوكب',v:'e',o:[['e','الأرض (M = 5.97×10²⁴ kg)'],['m','المريخ (M = 6.42×10²³ kg)']]}],
 r:[['g','شدة مجال الجاذبية g'],['v','السرعة المدارية'],['T','الزمن الدوري'],['phi','جهد الجاذبية φ'],['geo','ملاحظة']],how:'G = 6.67×10⁻¹¹ N m² kg⁻². نصف قطر الأرض 6.37×10⁶ m.',
 task:'أوجد نصف القطر الذي يكون عنده الزمن الدوري ٢٤ ساعة (المدار الثابت بالنسبة إلى الأرض). تحقّق أن T² ∝ r³ بمضاعفة r ومقارنة T.',
 init(a){a.s.an=0},
 draw(a,dt){const {h,W,H,v,s}=a;const G=6.67e-11,M=v.M==='e'?5.97e24:6.42e23,R=v.M==='e'?6.37e6:3.39e6,r=v.r*1e6;const g=G*M/r**2,vo=Math.sqrt(G*M/r),T=2*Math.PI*r/vo,phi=-G*M/r;s.an+=dt*2*Math.PI/(T/3600)*0.5;
  const cx=W*.3,cy=H*.5,sc=Math.min(W*.27,H*.45)/50e6;h.circ(cx,cy,R*sc,v.M==='e'?'#2f7fd6':'#c1440e');for(let k=1;k<=4;k++)h.circ(cx,cy,R*sc+k*14,null,'rgba(18,164,217,'+(.2-k*.04)+')',1);
  h.circ(cx,cy,r*sc,null,GY,1);const sx=cx+Math.cos(s.an)*r*sc,sy=cy-Math.sin(s.an)*r*sc;h.rect(sx-7,sy-5,14,10,OR,2);h.line(sx-16,sy,sx+16,sy,CY,3);h.arrow(sx,sy,sx+(cx-sx)*.25,sy+(cy-sy)*.25,MG,2);h.arrow(sx,sy,sx-Math.sin(s.an)*30,sy-Math.cos(s.an)*30,GR,2);
  const {X,Y}=h.axes(W*.62,H*.1,W*.34,H*.7,50,10,'r (×10⁶ m)','g (N/kg)');const pts=[];for(let x=R/1e6;x<=50;x+=.5)pts.push([x,G*M/(x*1e6)**2]);h.curve(pts,X,Y,CY);h.dot(X(v.r),Y(Math.min(10,g)),MG,6);
  const hrs=T/3600;a.R('g',f(g,3)+' N/kg');a.R('v',f(vo/1000,2)+' km/s');a.R('T',hrs<48?f(hrs,2)+' h':f(hrs/24,2)+' يوم');a.R('phi',f(phi,3)+' J/kg');a.R('geo',v.M==='e'&&Math.abs(hrs-24)<.3?'مدار ثابت بالنسبة إلى الأرض ✓':'—')}});

def('coulomb',{t:'قانون كولوم',g:[12],d:'غيّر مقداري شحنتين نقطيتين والمسافة بينهما. القوة تتناسب طرديًا مع حاصل ضرب الشحنتين وعكسيًا مع مربع المسافة.',
 c:[{id:'q1',type:'range',l:'الشحنة Q₁',min:-10,max:10,st:.5,v:4,u:'μC'},{id:'q2',type:'range',l:'الشحنة Q₂',min:-10,max:10,st:.5,v:-3,u:'μC'},{id:'r',type:'range',l:'المسافة r',min:5,max:50,v:20,u:'cm'}],
 r:[['F','مقدار القوة'],['typ','نوع القوة'],['E','المجال عند Q₂ بسبب Q₁'],['V','الجهد عند Q₂ بسبب Q₁']],how:'k = 1/(4πε₀) = 8.99×10⁹ N m² C⁻²',
 task:'ضاعف المسافة: كم مرة تقل القوة؟ اجعل إحدى الشحنتين صفرًا: ماذا يحدث؟ تحقق من قانون التربيع العكسي من المنحنى.',
 draw(a){const {h,W,H,v}=a;const k=8.99e9,q1=v.q1*1e-6,q2=v.q2*1e-6,r=v.r/100,F=k*q1*q2/r**2;const cx=W*.5,cy=H*.3,d=v.r/50*W*.4;const x1=cx-d/2,x2=cx+d/2;
  h.line(x1,cy+40,x2,cy+40,GY,1);h.t('r = '+v.r+' cm',cx,cy+54,{s:12,ltr:1});const rr=q=>10+Math.abs(q)*1.3;
  if(v.q1)h.charge(x1,cy,v.q1,rr(v.q1));else h.circ(x1,cy,8,GY);if(v.q2)h.charge(x2,cy,v.q2,rr(v.q2));else h.circ(x2,cy,8,GY);
  const L=clamp(Math.abs(F)*4,0,W*.2);if(F){const s=F>0?1:-1;h.arrow(x2+rr(v.q2)*s,cy,x2+(rr(v.q2)+L)*s,cy,F>0?RD:GR,4);h.arrow(x1-rr(v.q1)*s,cy,x1-(rr(v.q1)+L)*s,cy,F>0?RD:GR,4)}
  const {X,Y}=h.axes(W*.12,H*.55,W*.8,H*.35,50,Math.max(1,Math.abs(k*q1*q2/0.05**2)),'r (cm)','|F| (N)');const pts=[];for(let x=5;x<=50;x+=.5)pts.push([x,Math.abs(k*q1*q2/(x/100)**2)]);h.curve(pts,X,Y,CY);h.dot(X(v.r),Y(Math.abs(F)),MG,6);
  a.R('F',f(Math.abs(F),3)+' N');a.R('typ',!F?'لا توجد قوة':F>0?'تنافر':'تجاذب');a.R('E',f(Math.abs(k*q1/r**2),3)+' N/C');a.R('V',f(k*q1/r,3)+' V')}});

def('plates',{t:'حركة إلكترون بين لوحين مشحونين',g:[12],d:'يدخل إلكترون أفقيًا بين لوحين متوازيين. المجال المنتظم E = V/d يؤثر بقوة ثابتة فيتحرك الإلكترون في مسار قطع مكافئ.',
 c:[{id:'V',type:'range',l:'فرق الجهد بين اللوحين',min:0,max:400,st:10,v:150,u:'V'},{id:'d',type:'range',l:'المسافة بين اللوحين',min:2,max:6,st:.5,v:4,u:'cm'},{id:'v0',type:'range',l:'السرعة الابتدائية',min:1,max:5,st:.1,v:2.5,u:'×10⁷ m/s'},{id:'p',type:'sel',l:'الجسيم',v:'e',o:[['e','إلكترون (سالب)'],['pos','بوزيترون (موجب، الكتلة نفسها)']]}],
 r:[['E','شدة المجال E = V/d'],['F','القوة F = eE'],['ac','التسارع'],['y','الانحراف عند الخروج']],how:'طول اللوحين 8 cm. e = 1.60×10⁻¹⁹ C، mₑ = 9.11×10⁻³¹ kg.',
 task:'كيف يتغير الانحراف عند مضاعفة فرق الجهد؟ وعند مضاعفة السرعة؟ لماذا يكون المسار قطعًا مكافئًا وليس دائريًا؟',
 draw(a){const {h,W,H,v}=a;const e=1.6e-19,me=9.11e-31,d=v.d/100,E=v.V/d,F=e*E,acc=F/me,v0=v.v0*1e7,Lp=.08;const sgn=v.p==='e'?-1:1;
  const x0=W*.15,x1=W*.75,cy=H*.5,sc=(x1-x0)/Lp,hh=d*sc/2;h.rect(x0,cy-hh-10,x1-x0,10,MG);h.rect(x0,cy+hh,x1-x0,10,CY);h.t('+'+v.V+' V',x0-8,cy-hh-5,{a:'end',b:1,ltr:1,c:MG});h.t('0 V',x0-8,cy+hh+5,{a:'end',b:1,ltr:1,c:CY});
  for(let i=0;i<6;i++){const x=x0+(i+.5)*(x1-x0)/6;h.arrow(x,cy-hh+4,x,cy+hh-4,'rgba(242,156,31,.5)',1.5)}
  const pts=[];let hit=false;for(let x=0;x<=W*.95-x0;x+=3){const xm=x/sc;let y;if(xm<=Lp){const t=xm/v0;y=sgn*.5*acc*t*t}else{const tL=Lp/v0,yL=sgn*.5*acc*tL*tL,vy=sgn*acc*tL;y=yL+vy*(xm-Lp)/v0}if(Math.abs(y)>d/2&&xm<=Lp){hit=true;pts.push([x0+x,cy-y*sc]);break}pts.push([x0+x,cy-y*sc])}
  a.ctx.save();a.ctx.strokeStyle=OR;a.ctx.lineWidth=2.5;a.ctx.beginPath();a.ctx.moveTo(W*.02,cy);pts.forEach(p=>a.ctx.lineTo(p[0],clamp(p[1],0,H)));a.ctx.stroke();a.ctx.restore();const t=(performance.now()/1500)%1;const pi=Math.floor(t*pts.length);if(pts[pi])h.charge(pts[pi][0],clamp(pts[pi][1],0,H),sgn,6);
  const tL=Lp/v0,yL=.5*acc*tL*tL;a.R('E',f(E,0)+' V/m');a.R('F',f(F,3)+' N');a.R('ac',f(acc,3)+' m/s²');a.R('y',hit?'يصطدم باللوح!':f(yL*100,2)+' cm')}});

def('resistivity',{t:'المقاومة النوعية لسلك فلزي',g:[12],d:'غيّر طول السلك ومساحة مقطعه ونوع مادته. المقاومة R = ρL/A، والمقاومة النوعية خاصية للمادة نفسها.',
 c:[{id:'m',type:'sel',l:'المادة',v:'ni',o:[['cu','نحاس ρ = 1.7×10⁻⁸ Ω m'],['fe','حديد ρ = 1.0×10⁻⁷ Ω m'],['co','كونستانتان ρ = 4.9×10⁻⁷ Ω m'],['ni','نيكروم ρ = 1.1×10⁻⁶ Ω m']]},{id:'L',type:'range',l:'طول السلك L',min:.1,max:1,st:.05,v:.5,u:'m'},{id:'dm',type:'range',l:'قطر السلك',min:.1,max:1,st:.02,v:.3,u:'mm'},{id:'rec',type:'btn',l:'سجّل نقطة'},{id:'cl',type:'btn',l:'امسح',alt:1}],
 r:[['A','مساحة المقطع A'],['R','المقاومة R'],['slope','ميل R-L'],['rho','ρ = ميل × A']],
 task:'سجّل المقاومة لخمسة أطوال، وارسم R مقابل L. احسب ρ من الميل: ρ = الميل × A. ماذا يحدث للمقاومة عند مضاعفة القطر؟',
 init(a){a.s.P=[]},change(a,k){if(k!=='L')a.s.P=[]},on(a,b){if(b==='rec')a.s.P.push([a.v.L,this.R(a)]);if(b==='cl')a.s.P=[]},
 R(a){const rho={cu:1.7e-8,fe:1e-7,co:4.9e-7,ni:1.1e-6}[a.v.m];const A=Math.PI*(a.v.dm/2000)**2;return rho*a.v.L/A},
 draw(a){const {h,W,H,v,s}=a;const A=Math.PI*(v.dm/2000)**2,R=this.R(a);const col={cu:'#c87533',fe:'#7a7f88',co:'#b8a07a',ni:'#9aa3ad'}[v.m];
  const x0=W*.06,y=H*.2,len=v.L*W*.85;h.line(x0,y,x0+W*.88,y,h.grid,1);h.line(x0,y,x0+len,y,col,2+v.dm*10);h.circ(x0,y,7,RD);h.circ(x0+len,y,7,RD);h.t('L = '+v.L+' m',x0+len/2,y-26,{b:1,ltr:1});
  const ymax=Math.max(1,...s.P.map(p=>p[1]),R)*1.2;const {X,Y}=h.axes(W*.12,H*.38,W*.8,H*.48,1,ymax,'L (m)','R (Ω)');s.P.forEach(p=>h.dot(X(p[0]),Y(p[1])));
  let slope=null;if(s.P.length>1){const n=s.P.length,sx=s.P.reduce((p,q)=>p+q[0],0),sy=s.P.reduce((p,q)=>p+q[1],0),sxx=s.P.reduce((p,q)=>p+q[0]**2,0),sxy=s.P.reduce((p,q)=>p+q[0]*q[1],0);slope=(n*sxy-sx*sy)/(n*sxx-sx*sx);h.line(X(0),Y((sy-slope*sx)/n),X(1),Y((sy-slope*sx)/n+slope),CY,2)}
  a.R('A',f(A,3)+' m²');a.R('R',f(R,3)+' Ω');a.R('slope',slope?f(slope,3)+' Ω/m':'—');a.R('rho',slope?f(slope*A,3)+' Ω m':'—')}});

def('emf',{t:'القوة الدافعة الكهربائية والمقاومة الداخلية',g:[12],d:'غيّر المقاومة الخارجية لدائرة بطارية لها مقاومة داخلية. سجّل فرق الجهد الطرفي مقابل التيار لتحديد ε و r من التمثيل البياني.',
 c:[{id:'E',type:'range',l:'القوة الدافعة ε',min:1.5,max:12,st:.5,v:6,u:'V'},{id:'r',type:'range',l:'المقاومة الداخلية r',min:.1,max:5,st:.1,v:1.5,u:'Ω'},{id:'R',type:'range',l:'المقاومة الخارجية R',min:0,max:30,st:.5,v:6,u:'Ω'},{id:'rec',type:'btn',l:'سجّل القراءة'},{id:'cl',type:'btn',l:'امسح',alt:1}],
 r:[['I','التيار I = ε/(R + r)'],['V','الجهد الطرفي V = ε − Ir'],['lost','الجهد المفقود Ir'],['P','القدرة في R']],
 task:'سجّل ٥ قراءات على الأقل. من منحنى V-I: المقطع الصادي = ε، والميل = −r. متى تكون القدرة المنقولة إلى R أكبر ما يمكن؟',
 init(a){a.s.P=[]},change(a,k){if(k!=='R')a.s.P=[]},on(a,b){if(b==='rec'){const I=a.v.E/(a.v.R+a.v.r);a.s.P.push([I,a.v.E-I*a.v.r])}if(b==='cl')a.s.P=[]},
 draw(a){const {h,W,H,v,s}=a;const I=v.E/(v.R+v.r),V=v.E-I*v.r;const ink=h.ink;
  const L=W*.05,R=W*.45,T=H*.15,B=H*.75;h.line(L,T,R,T,ink,2);h.line(L,B,R,B,ink,2);h.line(L,T,L,B,ink,2);h.line(R,T,R,B,ink,2);
  h.rect(L-30,H*.32,60,H*.26,'rgba(18,164,217,.15)',8,CY);h.line(L-14,H*.4,L+14,H*.4,ink,4);h.line(L-8,H*.44,L+8,H*.44,ink,4);h.rect(L-10,H*.48,20,24,'#fff',2,ink);h.t('r',L+20,H*.53,{ltr:1,b:1,c:CY});h.t('ε',L+20,H*.4,{ltr:1,b:1,c:CY});
  h.rect(R-12,H*.35,24,H*.22,'#fff',2,ink);h.t('R',R+20,H*.45,{ltr:1,b:1,c:MG});h.circ((L+R)/2,T,15,'#fff',ink);h.t('A',(L+R)/2,T,{ltr:1,b:1,c:NV});h.t(f(I,2)+' A',(L+R)/2,T-24,{ltr:1,s:12,b:1,c:GR});
  h.t('V = '+f(V,2)+' V',(L+R)/2,B+24,{ltr:1,b:1,c:GR});
  const {X,Y}=h.axes(W*.58,H*.1,W*.38,H*.7,Math.max(1,v.E/v.r),v.E*1.1,'I (A)','V (V)');h.line(X(0),Y(v.E),X(v.E/v.r),Y(0),'rgba(18,164,217,.3)',1,[4,4]);s.P.forEach(p=>h.dot(X(p[0]),Y(p[1])));h.dot(X(I),Y(V),OR,5);
  a.R('I',f(I,3)+' A');a.R('V',f(V,3)+' V');a.R('lost',f(I*v.r,3)+' V');a.R('P',f(I*I*v.R,3)+' W')}});

def('divider',{t:'مجزّئ الجهد والمستشعرات',g:[12],d:'مجزّئ جهد من مقاومتين على التوالي. استبدل R₂ بمقاوم ضوئي (LDR) أو ثرمستور ولاحظ تغيّر جهد الخرج.',
 c:[{id:'mode',type:'sel',l:'المكوّن R₂',v:'r',o:[['r','مقاومة ثابتة'],['ldr','مقاوم ضوئي LDR'],['th','ثرمستور NTC']]},{id:'Vin',type:'range',l:'جهد الدخل',min:1,max:12,st:.5,v:9,u:'V'},{id:'R1',type:'range',l:'R₁',min:1,max:50,v:10,u:'kΩ'},{id:'R2',type:'range',l:'R₂ (للمقاومة الثابتة)',min:1,max:50,v:20,u:'kΩ'},{id:'lux',type:'range',l:'شدة الضوء',min:0,max:100,v:50,u:'%'},{id:'T',type:'range',l:'درجة الحرارة',min:0,max:100,v:25,u:'°C'}],
 r:[['R2v','قيمة R₂'],['Vo','جهد الخرج على R₂'],['V1','الجهد على R₁'],['I','التيار']],
 task:'صمّم دائرة تُشغّل مصباح شارع في الظلام: أين تضع الـ LDR بحيث يزيد جهد الخرج عند انخفاض الضوء؟',
 draw(a){const {h,W,H,v}=a;const R2=v.mode==='r'?v.R2:v.mode==='ldr'?1*Math.pow(100,1-v.lux/100):10*Math.exp(3900*(1/(v.T+273)-1/298));const Vo=v.Vin*R2/(v.R1+R2),I=v.Vin/(v.R1+R2);
  const x=W*.3,T=H*.1,B=H*.9;const ink=h.ink;h.line(x,T,x,B,ink,2);h.line(W*.1,T,x,T,ink,2);h.line(W*.1,B,x,B,ink,2);h.t('+'+v.Vin+' V',W*.1,T-12,{ltr:1,b:1});h.t('0 V',W*.1,B+14,{ltr:1,b:1});
  h.rect(x-14,H*.18,28,H*.25,'#fff',3,ink);h.t('R₁ = '+v.R1+' kΩ',x+24,H*.3,{a:'start',ltr:1,b:1,c:MG});h.rect(x-14,H*.57,28,H*.25,v.mode==='r'?'#fff':v.mode==='ldr'?'#fff3c4':'#ffd6d6',3,ink);if(v.mode==='ldr'){h.arrow(x-50,H*.55,x-18,H*.65,OR,2);h.circ(x-60,H*.52,10,`rgba(242,200,40,${v.lux/100})`,OR)}
  h.t((v.mode==='r'?'R₂':v.mode==='ldr'?'LDR':'ثرمستور')+' = '+f(R2,2)+' kΩ',x+24,H*.7,{a:'start',ltr:1,b:1,c:CY});h.line(x,H*.5,W*.62,H*.5,ink,2);h.circ(W*.62,H*.5,5,ink);
  h.rect(W*.66,H*.36,W*.3,H*.28,NV,12);h.t('Vout',W*.81,H*.43,{c:'#fff',ltr:1});h.t(f(Vo,2)+' V',W*.81,H*.54,{c:'#fff',s:24,b:1,ltr:1});h.rect(W*.66,H*.68,W*.3*Vo/v.Vin,10,OR,4);
  a.R('R2v',f(R2,2)+' kΩ');a.R('Vo',f(Vo,3)+' V');a.R('V1',f(v.Vin-Vo,3)+' V');a.R('I',f(I,3)+' mA')}});

def('capacitor',{t:'شحن المكثف وتفريغه',g:[12],d:'اشحن مكثفًا عبر مقاومة ثم فرّغه. لاحظ المنحنى الأسي وثابت الزمن τ = RC، وجرّب توصيل مكثفين على التوالي أو التوازي.',
 c:[{id:'C',type:'range',l:'السعة C₁',min:100,max:2200,st:100,v:1000,u:'μF'},{id:'net',type:'sel',l:'المكثف الثاني C₂ = 1000 μF',v:'0',o:[['0','غير موصول'],['s','على التوالي'],['p','على التوازي']]},{id:'R',type:'range',l:'المقاومة R',min:1,max:20,st:.5,v:5,u:'kΩ'},{id:'V0',type:'range',l:'جهد المصدر',min:1,max:12,st:.5,v:6,u:'V'},{id:'ch',type:'btn',l:'اشحن'},{id:'dis',type:'btn',l:'فرّغ',alt:1}],
 r:[['Ce','السعة المكافئة'],['tau','ثابت الزمن τ'],['Vc','جهد المكثف'],['Q','الشحنة Q = CV'],['W','الطاقة W = ½CV²'],['I','التيار']],
 task:'قِس الزمن اللازم ليصل جهد التفريغ إلى ٣٧٪ من قيمته الابتدائية، وقارنه بـ RC. ما السعة المكافئة لمكثفين على التوازي؟ وعلى التوالي؟',
 init(a){a.s={Vc:0,mode:0,t:0,P:[]}},on(a,b){a.s.mode=b==='ch'?1:-1;a.s.t=0;a.s.P=[];a.s.V1=a.s.Vc},
 draw(a,dt){const {h,W,H,v,s}=a;const C1=v.C*1e-6,C2=1e-3,Ce=v.net==='0'?C1:v.net==='s'?1/(1/C1+1/C2):C1+C2,R=v.R*1e3,tau=R*Ce;
  if(s.mode){s.t+=dt;s.Vc=s.mode>0?v.V0-(v.V0-s.V1)*Math.exp(-s.t/tau):s.V1*Math.exp(-s.t/tau);s.P.push([s.t,s.Vc]);if(s.t>tau*6)s.mode=0}
  const I=s.mode>0?(v.V0-s.Vc)/R:s.mode<0?s.Vc/R:0;const ink=h.ink;
  const x0=W*.05,x1=W*.4,T=H*.2,B=H*.75;h.line(x0,T,x1,T,ink,2);h.line(x0,B,x1,B,ink,2);h.line(x0,T,x0,B,ink,2);h.line(x1,T,x1,B,ink,2);h.rect((x0+x1)/2-28,T-10,56,20,'#fff',3,ink);h.t('R',(x0+x1)/2,T-24,{ltr:1,b:1});
  const cy=(T+B)/2;h.line(x1-22,cy-6,x1+22,cy-6,ink,4);h.line(x1-22,cy+6,x1+22,cy+6,ink,4);const q=Math.round(s.Vc/v.V0*6);for(let i=0;i<q;i++){h.t('+',x1-18+i*7,cy-16,{c:MG,s:12,b:1});h.t('−',x1-18+i*7,cy+16,{c:CY,s:12,b:1})}
  h.t(s.mode>0?'الشحن…':s.mode<0?'التفريغ…':'',(x0+x1)/2,B+24,{b:1,c:OR});
  const tm=Math.max(tau*5,1);const {X,Y}=h.axes(W*.52,H*.1,W*.44,H*.7,tm,v.V0,'t (s)','V (V)');h.curve(s.P,X,Y,CY);h.line(X(tau),Y(0),X(tau),Y(v.V0),GY,1,[4,4]);h.t('τ',X(tau),Y(0)+14,{ltr:1,c:GY});
  a.R('Ce',f(Ce*1e6,1)+' μF');a.R('tau',f(tau,2)+' s');a.R('Vc',f(s.Vc,2)+' V');a.R('Q',f(Ce*s.Vc*1e3,3)+' mC');a.R('W',f(.5*Ce*s.Vc**2*1e3,2)+' mJ');a.R('I',f(I*1e3,3)+' mA')}});

def('bfield',{t:'القوة المغناطيسية على سلك يحمل تيارًا',g:[12],d:'سلك يمر فيه تيار بين قطبي مغناطيس. القوة F = BIL sinθ، واتجاهها يُحدَّد بقاعدة اليد اليسرى لفليمنج.',
 c:[{id:'I',type:'range',l:'التيار I (الموجب: نحو داخل الشاشة)',min:-5,max:5,st:.5,v:3,u:'A'},{id:'B',type:'range',l:'كثافة الفيض المغناطيسي B',min:0,max:.5,st:.01,v:.2,u:'T'},{id:'L',type:'range',l:'طول السلك داخل المجال L',min:.02,max:.2,st:.01,v:.1,u:'m'},{id:'th',type:'range',l:'الزاوية بين السلك والمجال θ',min:0,max:90,st:5,v:90,u:'°'}],
 r:[['F','القوة F = BIL sinθ'],['dir','اتجاه القوة'],['flux','ملاحظة']],how:'المجال من القطب الشمالي N (يمين) إلى الجنوبي S (يسار).',
 task:'اعكس اتجاه التيار: ماذا يحدث لاتجاه القوة؟ اجعل θ = 0: لماذا تنعدم القوة؟ احسب B إذا كانت F = 0.06 N و I = 3 A و L = 0.1 m.',
 draw(a){const {h,W,H,v}=a;const F=v.B*v.I*v.L*Math.sin(v.th*Math.PI/180);const cx=W/2,cy=H*.5;
  h.rect(W*.04,H*.2,W*.18,H*.6,CY,10);h.t('S',W*.13,cy,{c:'#fff',s:40,b:1,ltr:1});h.rect(W*.78,H*.2,W*.18,H*.6,MG,10);h.t('N',W*.87,cy,{c:'#fff',s:40,b:1,ltr:1});
  for(let i=0;i<5;i++){const y=H*.28+i*H*.11;h.arrow(W*.76,y,W*.24,y,`rgba(138,150,179,${.25+v.B})`,1.5)}h.t('B',W*.5,H*.24,{ltr:1,b:1,c:GY});
  const off=clamp(F*600,-H*.25,H*.25);h.circ(cx,cy-off,22,'#c87533',h.ink,2);if(v.I>0){h.line(cx-10,cy-off-10,cx+10,cy-off+10,'#fff',3);h.line(cx-10,cy-off+10,cx+10,cy-off-10,'#fff',3)}else if(v.I<0)h.circ(cx,cy-off,5,'#fff');
  if(F)h.arrow(cx,cy-off+(F>0?-26:26),cx,cy-off+(F>0?-26-60:26+60),GR,5);h.t(F?'F':'',cx+24,cy-off+(F>0?-70:70),{ltr:1,b:1,c:GR});
  a.R('F',f(Math.abs(F),4)+' N');a.R('dir',!F?'لا توجد قوة':F>0?'إلى أعلى ↑':'إلى أسفل ↓');a.R('flux',v.th===0?'السلك موازٍ للمجال: لا قوة':v.I>0?'التيار نحو داخل الشاشة ⊗':v.I<0?'التيار نحو خارج الشاشة ⊙':'لا تيار')}});

def('induction',{t:'الحث الكهرومغناطيسي (قانونا فاراداي ولنز)',g:[12],d:'حرّك المغناطيس داخل الملف وخارجه (اسحبه أو استخدم الحركة التلقائية). تتولد قوة دافعة مستحثة تتناسب مع معدل تغير الترابط الفيضي.',
 c:[{id:'auto',type:'sel',l:'حركة المغناطيس',v:'1',o:[['1','تلقائية (ذهاب وإياب)'],['0','يدوية (اسحب المغناطيس)']]},{id:'sp',type:'range',l:'سرعة الحركة',min:.2,max:3,st:.1,v:1},{id:'N',type:'range',l:'عدد لفات الملف N',min:50,max:500,st:50,v:200},{id:'pole',type:'sel',l:'القطب المواجه للملف',v:'n',o:[['n','الشمالي N'],['s','الجنوبي S']]}],
 r:[['ph','الترابط الفيضي NΦ'],['emf','القوة الدافعة المستحثة'],['lenz','قطب الملف القريب (لنز)']],
 task:'متى تكون القوة الدافعة صفرًا؟ ضاعف السرعة ثم عدد اللفات: كيف تتغير القراءة؟ فسّر اتجاه انحراف المؤشر باستخدام قانون لنز.',
 init(a){a.s={x:-.6,px:-.6,t:0,P:[],drag:0}},
 down(a){a.s.drag=1},up(a){a.s.drag=0},
 draw(a,dt){const {h,W,H,v,s}=a;s.t+=dt;if(v.auto==='1')s.x=-.15-.45*Math.cos(s.t*v.sp*1.6);else if(s.drag&&a.ptr.down)s.x=clamp((a.ptr.x/W-.55)/.4,-1,.3);
  const flux=x=>2e-3/(1+((x)/.12)**2);const sgn=v.pole==='n'?1:-1;const NPhi=v.N*flux(s.x)*sgn;const emf=-(NPhi-v.N*flux(s.px)*sgn)/Math.max(dt,1e-3);s.px=s.x;s.P.push([s.t,emf]);if(s.P.length>240)s.P.shift();
  const cx=W*.6,cy=H*.35;for(let i=0;i<10;i++){h.circ(cx-30+i*7,cy,26,null,'#c87533',3)}const mx=cx+s.x*W*.4-110;h.rect(mx,cy-16,55,32,v.pole==='n'?CY:MG,4);h.rect(mx+55,cy-16,55,32,v.pole==='n'?MG:CY,4);h.t(v.pole==='n'?'S':'N',mx+27,cy,{c:'#fff',b:1,ltr:1});h.t(v.pole==='n'?'N':'S',mx+82,cy,{c:'#fff',b:1,ltr:1});
  const gx=W*.25,gy=H*.32;h.circ(gx,gy,48,'#fff',h.ink,2);const ang=clamp(emf/8,-1.2,1.2);h.line(gx,gy+30,gx+Math.sin(ang)*44,gy+30-Math.cos(ang)*44,RD,3);h.t('G',gx,gy+36,{ltr:1,b:1,c:NV,s:12});h.line(gx+48,gy,cx-30,cy+26,GY,1.5);h.line(gx+30,gy+38,cx+40,cy+26,GY,1.5);
  const {X,Y}=h.axes(W*.08,H*.62,W*.84,H*.3,240,12,'t','ε (V)',-12);h.curve(s.P.map((p,i)=>[i,clamp(p[1],-12,12)]),X,Y,MG,2);
  a.R('ph',f(NPhi,4)+' Wb');a.R('emf',f(emf,2)+' V');a.R('lenz',Math.abs(emf)<.05?'لا تيار مستحث':(emf*sgn<0?`${v.pole==='n'?'شمالي N':'جنوبي S'} — يتنافر مع المغناطيس المقترب`:`${v.pole==='n'?'جنوبي S':'شمالي N'} — يجذب المغناطيس المبتعد`))}});

window.LABS=LABS;
}
