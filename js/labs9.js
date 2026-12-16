/* مختبرات الصف التاسع الافتراضية — تصميم وإعداد: المعلم سليمان بن سالم العامري © 2026 */
(function(){
const LABS=window.LABS;const def=(id,o)=>LABS[id]=Object.assign({g:[9]},o);
const f=(x,n=2)=>{if(!isFinite(x))return '—';const a=Math.abs(x);if(a!==0&&(a>=1e6||a<1e-3)){const e=Math.floor(Math.log10(a));return (x/10**e).toFixed(2)+'×10^'+e}return String(+x.toFixed(n))};
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const CY='#12a4d9',MG='#e0115f',OR='#f29c1f',GR='#14a05a',RD='#d7263d',NV='#0b1f4b',GY='#8a96b3';
const mix=(a,b,t)=>{const p=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16));const A=p(a),B=p(b);t=clamp(t,0,1);return `rgb(${A.map((x,i)=>Math.round(x+(B[i]-x)*t)).join(',')})`};
const heat=t=>mix('#3b82f6','#ef4444',t);
const poly=(ctx,pts,c,st)=>{ctx.save();ctx.beginPath();pts.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();if(c){ctx.fillStyle=c;ctx.fill()}if(st){ctx.strokeStyle=st;ctx.lineWidth=2;ctx.stroke()}ctx.restore()};
const flame=(a,x,y,k=1)=>{const s=1+.12*Math.sin(performance.now()/70);const c=a.ctx;c.save();c.translate(x,y);c.scale(k,k*s);[['#f97316',1],['#fde047',.55]].forEach(([col,q])=>{c.fillStyle=col;c.beginPath();c.moveTo(0,-34*q);c.quadraticCurveTo(15*q,-10*q,10*q,0);c.lineTo(-10*q,0);c.quadraticCurveTo(-15*q,-10*q,0,-34*q);c.fill()});c.restore()};
/* جسيمات داخل صندوق */
const mkP=(n)=>Array.from({length:n},()=>{const a=Math.random()*6.28;return{x:Math.random(),y:Math.random(),c:Math.cos(a),s:Math.sin(a)}});

/* ---------- 1) الكثافة ---------- */
const MAT={wood:['خشب',.6,'#b98a52'],ice:['جليد',.92,'#bfe3f5'],al:['ألومنيوم',2.7,'#b8c0cc'],fe:['حديد',7.9,'#6b7280'],pb:['رصاص',11.34,'#4b5563'],au:['ذهب',19.3,'#eab308']};
const LIQ={water:['ماء',1,'rgba(56,160,230,.35)'],alc:['كحول',.79,'rgba(160,120,230,.28)'],hg:['زئبق',13.6,'rgba(120,130,145,.75)']};
def('density',{t:'الكثافة والطفو وطريقة الإزاحة',d:'اختر مادة وحجمًا وسائلًا، ثم اغمر الجسم. اقرأ الميزان والمخبار المدرّج واحسب الكثافة.',
 c:[{id:'m',type:'sel',l:'مادة الجسم',v:'al',o:Object.entries(MAT).map(([k,x])=>[k,x[0]])},{id:'V',type:'range',l:'حجم الجسم',min:5,max:40,st:1,v:20,u:'cm³'},{id:'q',type:'sel',l:'السائل',v:'water',o:Object.entries(LIQ).map(([k,x])=>[k,x[0]])},{id:'go',type:'btn',l:'اغمر الجسم في السائل'},{id:'rs',type:'btn',l:'أخرج الجسم',alt:1}],
 r:[['ma','قراءة الميزان (الكتلة)'],['v1','قراءة المخبار'],['ro','كثافة الجسم ρ = m / V'],['rl','كثافة السائل'],['st','النتيجة']],
 how:'حجم السائل في البداية 50 mL.',task:'جد مادة تطفو على الماء ولا تطفو على الكحول. لماذا يطفو الحديد على الزئبق؟',
 init(a){a.s={p:0,t:0}},on(a,b){a.s.t=b==='go'?1:0},change(a){a.s={p:0,t:0}},
 draw(a,dt){const {h,W,H,v,s}=a;const [n,ro,col]=MAT[v.m],[ln,rl,lc]=LIQ[v.q];s.p+=clamp(s.t-s.p,-dt*1.2,dt*1.2);
  const fl=ro<rl,frac=fl?ro/rl:1,dV=v.V*frac;
  const cw=W*.3,cx=W*.56,top=H*.1,bot=H*.9,sc=(bot-top)/105;
  const side=clamp(Math.sqrt(v.V*sc*52),22,cw*.8),hh=v.V*sc*cw/side;
  const e=s.p,sub=e>.6?(e-.6)/.4:0,lev=50+dV*sub,ly=bot-lev*sc;
  h.rect(cx,ly,cw,bot-ly,lc);h.line(cx,top,cx,bot,h.ink,2);h.line(cx+cw,top,cx+cw,bot,h.ink,2);h.line(cx,bot,cx+cw,bot,h.ink,3);
  for(let i=0;i<=100;i+=10){const y=bot-i*sc;h.line(cx+cw-(i%50?10:18),y,cx+cw,y,h.ink,1);if(i%20===0)h.t(String(i),cx+cw+16,y,{s:11,ltr:1})}h.t('mL',cx+cw+16,top-8,{s:11,ltr:1});
  const rest=[W*.22,H*.72-hh],yEnd=fl?ly-hh*(1-frac):bot-hh-2;let bx,by;
  if(e<.6){const q=e/.6;bx=rest[0]+(cx+cw/2-rest[0])*q;by=rest[1]-Math.sin(q*Math.PI)*H*.3+(top-10-rest[1]+20)*q}else{const q=(e-.6)/.4;bx=cx+cw/2;by=top+10+(yEnd-top-10)*q}
  h.rect(bx-side/2,by,side,hh,col,4,h.ink);
  h.rect(W*.07,H*.72,W*.3,8,GY,3);h.rect(W*.11,H*.72+8,W*.22,H*.14,NV,6);h.t(e<.05?f(ro*v.V,1)+' g':'0.0 g',W*.22,H*.72+8+H*.07,{c:'#7CFC9A',b:1,ltr:1,s:16});h.t('ميزان إلكتروني',W*.22,H*.93,{s:12});h.t(n,bx,by+hh/2,{b:1,s:13,c:v.m==='fe'||v.m==='pb'?'#fff':NV});
  a.R('ma',f(ro*v.V,1)+' g');a.R('v1',f(lev,1)+' mL');a.R('ro',f(ro)+' g/cm³');a.R('rl',f(rl)+' g/cm³');a.R('st',e<.98?'اغمر الجسم':(fl?'يطفو: كثافته أقل من السائل':'يغوص: كثافته أكبر من السائل'))}});

/* ---------- 2) الوزن على الكواكب ---------- */
const PL={earth:['الأرض',10,'#3b82f6'],moon:['القمر',1.67,'#9ca3af'],mercury:['عطارد',3.7,'#a78b6d'],venus:['الزهرة',8.9,'#e9b44c'],mars:['المريخ',3.7,'#c2410c'],jupiter:['المشتري',25,'#d6a77a']};
def('weight',{t:'الكتلة والوزن على الكواكب',d:'علّق جسمًا في ميزان زنبركي وانقله بين الكواكب. راقب ما يتغير: الكتلة أم الوزن؟',
 c:[{id:'m',type:'range',l:'كتلة الجسم',min:.5,max:10,st:.5,v:4,u:'kg'},{id:'p',type:'sel',l:'المكان',v:'earth',o:Object.entries(PL).map(([k,x])=>[k,x[0]])}],
 r:[['m','الكتلة m'],['g','شدة مجال الجاذبية g'],['w','الوزن w = m g'],['e','مقارنة بوزنه على الأرض']],
 task:'انقل الجسم نفسه من الأرض إلى القمر ثم المشتري. أي الكميتين بقيت ثابتة؟ احسب كتلة جسم وزنه 37 N على المريخ.',
 init(a){a.s={x:0}},
 draw(a,dt){const {h,W,H,v,s}=a;const [n,g,col]=PL[v.p],w=v.m*g;s.x+=(w-s.x)*Math.min(1,dt*5);const gy=H*.86;
  a.ctx.save();a.ctx.fillStyle=col;a.ctx.beginPath();a.ctx.ellipse(W/2,gy+H*.5,W*.75,H*.5,0,0,7);a.ctx.fill();a.ctx.restore();h.t('سطح '+n,W/2,H*.94,{c:'#fff',b:1,s:16});
  const x=W*.36,top=H*.06,L=H*.36;h.line(x-60,top,x+60,top,h.ink,5);h.rect(x-20,top+8,40,L,'#fff',8,h.ink);
  for(let i=0;i<=10;i++){const y=top+20+i*(L-26)/10;h.line(x-18,y,x-(i%5?10:4),y,NV,1);if(i%5===0)h.t(String(i*25),x-40,y,{s:11,ltr:1})}
  const py=top+20+s.x/250*(L-26);h.line(x-18,py,x+18,py,RD,4);h.line(x,top+8+L,x,top+L+24+s.x*.12,h.ink,3);const bs=26+v.m*3.4,by=top+L+24+s.x*.12;h.rect(x-bs/2,by,bs,bs,OR,5,h.ink);h.t(v.m+' kg',x,by+bs/2,{b:1,s:12,ltr:1,c:NV});
  h.t('N',x+36,top+18,{s:12,ltr:1});const al=clamp(w*.45,12,H*.34);h.arrow(W*.66,H*.16,W*.66,H*.16+al,RD,6);h.t('الوزن w',W*.66+46,H*.16+al/2,{c:RD,b:1});h.t(f(w,1)+' N',W*.66+46,H*.16+al/2+22,{c:RD,b:1,ltr:1});
  a.R('m',v.m+' kg (ثابتة)');a.R('g',g+' N/kg');a.R('w',f(w,1)+' N');a.R('e',f(g/10*100,0)+'٪')}});

/* ---------- 3) منحنى التسخين ---------- */
def('heating',{t:'منحنى التسخين وتغيرات الحالة',d:'سخّن الجليد من −20 °C حتى يصبح بخارًا، وراقب الجسيمات ومنحنى (درجة الحرارة-الزمن).',
 c:[{id:'P',type:'range',l:'شدة الموقد',min:1,max:5,st:1,v:2},{id:'go',type:'btn',l:'ابدأ التسخين'},{id:'ps',type:'btn',l:'إيقاف مؤقت',alt:1},{id:'rs',type:'btn',l:'إعادة',alt:1}],
 r:[['T','درجة الحرارة'],['st','الحالة'],['en','أين تذهب الطاقة؟']],
 task:'حدّد على المنحنى مرحلتي ثبات درجة الحرارة. لماذا مرحلة الغليان أطول من مرحلة الانصهار؟',
 init(a){a.s={q:0,t:0,run:0,P:[],ps:mkP(48)}},on(a,b){if(b==='go'){if(a.s.q>=100)this.init(a);a.s.run=1}if(b==='ps')a.s.run=0;if(b==='rs')this.init(a)},
 /* q من 0 إلى 100: جليد 0-5، انصهار 5-20، ماء 20-42، غليان 42-92، بخار 92-100 */
 st(q){return q<5?['a',-20+q*4]:q<20?['b',0]:q<42?['c',(q-20)/22*100]:q<92?['d',100]:['e',100+(q-92)*3]},
 draw(a,dt){const {h,W,H,v,s}=a;if(s.run){s.q=Math.min(100,s.q+dt*v.P*2.2);s.t+=dt;if(s.q>=100)s.run=0;s.P.push([s.t,this.st(s.q)[1]])}
  const [k,T]=this.st(s.q);const bx=W*.05,by=H*.14,bw=W*.38,bh=H*.56;h.rect(bx,by,bw,bh,'rgba(120,180,240,.12)',8,h.ink);
  const gas=k==='e'?1:k==='d'?(s.q-42)/50:0,liq=k==='a'?0:k==='b'?(s.q-5)/15:1;const n=s.ps.length,now=performance.now()/1000;
  s.ps.forEach((p,i)=>{const isG=i/n<gas||k==='e',isL=!isG&&(n-i)/n<=liq+.001;const r=6.5;let x,y;
   if(isG){const sp=.45;p.x+=p.c*sp*dt;p.y+=p.s*sp*dt;if(p.x<0||p.x>1){p.c*=-1;p.x=clamp(p.x,0,1)}if(p.y<0||p.y>1){p.s*=-1;p.y=clamp(p.y,0,1)}x=bx+r+p.x*(bw-2*r);y=by+r+p.y*(bh-2*r)}
   else{const col=i%8,row=5-(i/8|0);const g=15.5;const ox=bx+bw/2-g*3.5,oy=by+bh-r-2;if(isL){const w=(bw-2*r)/7.2;x=bx+r+2+col*w+Math.sin(now*2+i*1.7)*7;y=oy-(5-row)*14.5+Math.cos(now*2.3+i)*3}else{const am=.6+(T+20)/20*1.6;x=ox+col*g+Math.sin(now*22+i*3)*am;y=oy-(5-row)*g+Math.cos(now*19+i*5)*am}p.x=clamp((x-bx-r)/(bw-2*r),0,1);p.y=clamp((y-by-r)/(bh-2*r),0,1)}
   h.circ(x,y,r,isG?OR:isL?CY:'#93c5fd','#fff',1)});
  if(s.run)for(let i=0;i<v.P;i++)flame(a,bx+bw/2+(i-(v.P-1)/2)*24,H*.86,.9);h.rect(bx+bw*.2,H*.87,bw*.6,10,GY,3);
  const tm=Math.max(20,s.t*1.1);const g=h.axes(W*.54,H*.14,W*.42,H*.66,tm,130,'t (s)','T (°C)',-20);h.line(g.X(0),g.Y(100),g.X(tm),g.Y(100),GY,1,[4,4]);h.curve(s.P,g.X,g.Y,RD,3);if(s.P.length)h.dot(g.X(s.t),g.Y(T),MG,5);
  a.R('T',f(T,0)+' °C');a.R('st',{a:'صلبة',b:'انصهار: صلبة + سائلة',c:'سائلة',d:'غليان: سائلة + غازية',e:'غازية'}[k]);a.R('en',k==='b'||k==='d'?'التغلب على قوى التجاذب':'زيادة طاقة حركة الجسيمات')}});

/* ---------- 4) ضغط الغاز ---------- */
def('gas',{t:'ضغط الغاز وحركة الجسيمات',d:'غيّر درجة الحرارة والحجم وعدد الجسيمات، وراقب تصادمها بالجدران ومقدار الضغط. ثم شاهد الحركة البراونية.',
 c:[{id:'mode',type:'sel',l:'التجربة',v:'gas',o:[['gas','ضغط الغاز'],['br','الحركة البراونية لحبيبة دخان']]},{id:'T',type:'range',l:'درجة الحرارة',min:0,max:300,st:10,v:20,u:'°C'},{id:'V',type:'range',l:'الحجم',min:2,max:10,st:1,v:8,u:'L'},{id:'N',type:'range',l:'عدد الجسيمات',min:10,max:80,st:10,v:40}],
 r:[['p','الضغط'],['hit','اصطدامات بالجدران في الثانية'],['sp','سرعة الجسيمات']],
 how:'الضغط محسوب بنموذج مبسط: يتناسب مع عدد الجسيمات ودرجة الحرارة المطلقة، وعكسيًا مع الحجم.',
 task:'أنقص الحجم من 8 L إلى 4 L مع ثبات الحرارة. كم مرة تغير الضغط؟ ثم ارفع الحرارة مع ثبات الحجم وفسّر النتيجة بالتصادمات.',
 init(a){a.s={ps:mkP(80),h:0,w:0,hr:0,d:{x:.5,y:.5,vx:0,vy:0},tr:[]}},
 draw(a,dt){const {h,W,H,v,s}=a;const K=v.T+273,br=v.mode==='br',fr=br?1:v.V/10;const bx=W*.06,by=H*.12,bh=H*.74,bw=W*.88*fr,r=br?3:6;const sp=.32*Math.sqrt(K/293);
  h.rect(bx,by,bw,bh,br?'#0f172a':'rgba(59,130,246,.07)',4,h.ink);if(!br){h.rect(bx+bw,by-4,14,bh+8,GY,3,h.ink);h.line(bx+bw+14,by+bh/2,Math.min(W-4,bx+bw+60),by+bh/2,GY,10)}
  let hits=0;const D=s.d,R=20,dx=bx+D.x*bw,dy=by+D.y*bh;
  s.ps.slice(0,v.N).forEach(p=>{p.x+=p.c*sp*dt*(W*.88/bw);p.y+=p.s*sp*dt*(W*.88/bh);if(p.x<0||p.x>1){p.c*=-1;p.x=clamp(p.x,0,1);hits++}if(p.y<0||p.y>1){p.s*=-1;p.y=clamp(p.y,0,1);hits++}
   const x=bx+r+p.x*(bw-2*r),y=by+r+p.y*(bh-2*r);if(br){const ax=x-dx,ay=y-dy,L=Math.hypot(ax,ay);if(L<R+r&&L>0){const nx=ax/L,ny=ay/L,d=p.c*nx+p.s*ny;if(d<0){p.c-=2*d*nx;p.s-=2*d*ny;D.vx+=d*nx*.05;D.vy+=d*ny*.05}}h.circ(x,y,r,'rgba(125,211,252,.75)')}else h.circ(x,y,r,heat(v.T/300))});
  if(br){D.vx*=.985;D.vy*=.985;D.x=clamp(D.x+D.vx*dt*sp*4,.06,.94);D.y=clamp(D.y+D.vy*dt*sp*4,.08,.92);s.tr.push([dx,dy]);if(s.tr.length>700)s.tr.shift();h.curve(s.tr,x=>x,y=>y,'#fbbf24',1.5);h.circ(dx,dy,R,'#e5e7eb','#fff');h.t('حبيبة دخان',dx,dy-R-12,{c:'#fff',s:12,b:1})}
  s.h+=hits;s.w+=dt;if(s.w>=1){s.hr=s.h/s.w;s.h=0;s.w=0}
  a.R('p',br?'—':f(100*(v.N/40)*(K/293)*(8/v.V),0)+' kPa');a.R('hit',f(s.hr,0));a.R('sp',v.T>200?'كبيرة جدًا':v.T>80?'كبيرة':'متوسطة')}});

/* ---------- 5) الشريط الثنائي الفلز ---------- */
const MET={cu:['نحاس',17,'#d97706'],fe:['حديد',12,'#64748b'],inv:['إنفار',1.2,'#94a3b8'],br:['نحاس أصفر',19,'#eab308'],al:['ألومنيوم',23,'#cbd5e1']};
def('bimetal',{t:'الشريط الثنائي الفلز ومنظم الحرارة',d:'اختر فلزين وغيّر درجة الحرارة. يتقوس الشريط فيفتح الدائرة الكهربائية أو يغلقها.',
 c:[{id:'A',type:'sel',l:'الفلز العلوي',v:'br',o:Object.entries(MET).map(([k,x])=>[k,x[0]])},{id:'B',type:'sel',l:'الفلز السفلي',v:'inv',o:Object.entries(MET).map(([k,x])=>[k,x[0]])},{id:'T',type:'range',l:'درجة الحرارة',min:20,max:220,st:5,v:20,u:'°C'}],
 r:[['a','تمدد العلوي لكل درجة'],['b','تمدد السفلي لكل درجة'],['d','اتجاه التقوس'],['k','الدائرة']],
 how:'قيم التمدد بالجزء من المليون من الطول لكل درجة. التقوس مكبّر للتوضيح.',
 task:'جد زوج الفلزين الذي يعطي أكبر تقوس. ماذا يحدث إذا كان الفلزان متماثلين؟ أيهما يكون في الجهة الخارجية؟',
 draw(a){const {h,W,H,v,ctx}=a;const A=MET[v.A],B=MET[v.B],dT=v.T-20;const k=(A[1]-B[1])*dT/4000*1.15;const L=W*.6,x0=W*.14,y0=H*.42,N=40,t=9;
  const up=[],mid=[],dn=[];let x=x0,y=y0,an=0;for(let i=0;i<=N;i++){const nx=-Math.sin(an),ny=Math.cos(an);up.push([x-nx*t,y-ny*t]);mid.push([x,y]);dn.push([x+nx*t,y+ny*t]);x+=Math.cos(an)*L/N;y+=Math.sin(an)*L/N;an+=k/N}
  poly(ctx,[...up,...mid.slice().reverse()],A[2],NV);poly(ctx,[...mid,...dn.slice().reverse()],B[2],NV);h.rect(x0-26,y0-34,28,68,GY,4,h.ink);
  const e=mid[N];const closed=Math.abs(e[1]-y0)<5;const cx=x0+L;h.circ(cx,y0-t-7,6,RD);h.line(cx,y0-t-12,cx,H*.1,h.ink,2);h.line(cx,H*.1,W*.5,H*.1,h.ink,2);h.line(W*.36,H*.1,x0-12,H*.1,h.ink,2);h.line(x0-12,H*.1,x0-12,y0-34,h.ink,2);
  if(closed)h.circ(W*.43,H*.1,30,'rgba(250,204,21,.45)');h.circ(W*.43,H*.1,15,closed?'#fde047':'#fff',h.ink);h.t('سخان',W*.43,H*.1+30,{s:12});
  const fl=dT/200;if(fl>0.02)for(let i=0;i<4;i++)flame(a,x0+L*(.2+i*.2),H*.94,.5+fl);
  h.t('العلوي: '+A[0],W*.3,H*.28,{b:1,s:13});h.t('السفلي: '+B[0],W*.3,H*.58,{b:1,s:13});h.t(v.T+' °C',W*.88,H*.28,{b:1,s:20,ltr:1,c:heat(fl)});
  a.R('a',A[1]+' ppm/°C');a.R('b',B[1]+' ppm/°C');a.R('d',Math.abs(k)<.01?'لا يتقوس':k>0?'إلى الأسفل (العلوي في الخارج)':'إلى الأعلى (السفلي في الخارج)');a.R('k',closed?'مغلقة: السخان يعمل':'مفتوحة: السخان متوقف')}});

/* ---------- 6) معايرة ميزان الحرارة ---------- */
def('thermo',{t:'معايرة ميزان حرارة وحساسيته',d:'ضع الميزان غير المدرّج في ثلج ينصهر ثم في ماء يغلي لتثبيت النقطتين، ثم قِس درجة حرارة مجهولة.',
 c:[{id:'L',type:'sel',l:'السائل داخل الميزان',v:'alc',o:[['hg','زئبق'],['alc','كحول (يتمدد أكثر)']]},{id:'w',type:'range',l:'قطر الأنبوبة الداخلي',min:1,max:3,st:.5,v:2},{id:'ice',type:'btn',l:'ضعه في ثلج ينصهر وضع علامة 0 °C'},{id:'boil',type:'btn',l:'ضعه في ماء يغلي وضع علامة 100 °C'},{id:'un',type:'btn',l:'ضعه في ماء مجهول الحرارة',alt:1},{id:'ans',type:'in',l:'درجة الحرارة المجهولة (°C)'}],
 r:[['l','طول العمود الآن'],['z','طول العمود عند 0 °C'],['b','طول العمود عند 100 °C'],['s','الحساسية']],
 how:'الكحول النقي يغلي عند 78 °C؛ في هذه المحاكاة المبسطة نفترض أن السائل بقي سائلًا حتى 100 °C لتوضيح فكرة المعايرة.',
 task:'استخدم العلاقة: درجة الحرارة = (الطول − طول الصفر) ÷ (طول المئة − طول الصفر) × 100. ثم ضيّق الأنبوبة ولاحظ الحساسية.',
 sens(v){return (v.L==='alc'?.16:.07)*(2/v.w)**1},
 init(a){a.s={T:20,to:20,z:0,b:0,u:Math.round(25+Math.random()*50),place:'هواء الغرفة'}},change(a){this.init(a)},
 on(a,b){const s=a.s;if(b==='ice'){s.to=0;s.z=1;s.place='ثلج ينصهر'}if(b==='boil'){s.to=100;s.b=1;s.place='ماء يغلي'}if(b==='un'){s.to=s.u;s.place='ماء مجهول الحرارة'}
  if(b==='ans'){if(s.to!==s.u||!s.z||!s.b)return a.toast('ضع العلامتين أولًا ثم ضع الميزان في الماء المجهول');const x=parseFloat(String(a.inp('ans')).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)));if(Math.abs(x-s.u)<=2){a.toast('أحسنت! الدرجة '+s.u+' °C');s.u=Math.round(25+Math.random()*50)}else a.toast('راجع الحساب وحاول مرة أخرى')}},
 draw(a,dt){const {h,W,H,v,s}=a;s.T+=(s.to-s.T)*Math.min(1,dt*2.2);const k=this.sens(v),l=T=>2+k*(T)*.62;const x=W*.42,bot=H*.86,sc=H*.7/24;const len=l(s.T);
  const col=s.to===0?'#bfdbfe':s.to===100?'#fecaca':'#bae6fd';h.rect(W*.24,H*.62,W*.36,H*.3,col,8,h.ink);h.t(s.place,W*.42,H*.96,{b:1,s:13});if(s.to===0)for(let i=0;i<7;i++)h.rect(W*.26+i*W*.047,H*.66+(i%2)*18,18,16,'#fff',3,'#93c5fd');if(s.to===100){for(let i=0;i<9;i++)h.circ(W*.27+i*W*.038,H*.9-((performance.now()/12+i*37)%(H*.24)),4,null,'#fff',2)}
  h.rect(x-10,H*.08,20,bot-H*.08,'rgba(255,255,255,.85)',10,h.ink);const c=v.L==='alc'?RD:'#6b7280';h.circ(x,bot-6,13,c,h.ink);h.rect(x-v.w*1.4,bot-10-len*sc,v.w*2.8,len*sc,c);
  const mk=(T,t)=>{const y=bot-10-l(T)*sc;h.line(x+10,y,x+34,y,GR,3);h.t(t,x+60,y,{c:GR,b:1,ltr:1})};if(s.z)mk(0,'0 °C');if(s.b)mk(100,'100 °C');
  h.line(W*.74,bot-10,W*.74,bot-10-20*sc,h.ink,2);for(let i=0;i<=20;i++){const y=bot-10-i*sc;h.line(W*.74,y,W*.74+(i%5?6:12),y,h.ink,1);if(i%5===0)h.t(i+' cm',W*.74+34,y,{s:11,ltr:1})}h.line(x+12,bot-10-len*sc,W*.74,bot-10-len*sc,GY,1,[4,4]);
  a.R('l',f(len,1)+' cm');a.R('z',s.z?f(l(0),1)+' cm':'—');a.R('b',s.b?f(l(100),1)+' cm':'—');a.R('s','\u2066'+f(k*.62*10,2)+' mm/°C\u2069')}});

/* ---------- 7) حفظ الطاقة ---------- */
def('energy',{t:'حفظ الطاقة: من الوضع إلى الحركة',d:'أفلت كرة من ارتفاع، وشاهد طاقة وضع الجاذبية تتحول إلى طاقة حركة، مع مجموع ثابت.',
 c:[{id:'m',type:'range',l:'الكتلة',min:.5,max:5,st:.5,v:2,u:'kg'},{id:'h0',type:'range',l:'الارتفاع الابتدائي',min:1,max:10,st:1,v:5,u:'m'},{id:'los',type:'range',l:'طاقة مهدورة في كل ارتداد',min:0,max:50,st:10,v:0,u:'%'},{id:'go',type:'btn',l:'أفلت الكرة'},{id:'rs',type:'btn',l:'إعادة',alt:1}],
 r:[['h','الارتفاع h'],['v','السرعة v'],['gp','G.P.E. = m g h'],['ke','K.E. = ½ m v²'],['th','طاقة حرارية وصوتية'],['tot','المجموع']],how:'g = 10 N/kg، ومقاومة الهواء مهملة.',
 task:'عند أي ارتفاع تتساوى طاقتا الوضع والحركة؟ احسب السرعة قبل الأرض مباشرة من m g h = ½ m v² وقارنها بالقراءة.',
 init(a){a.s={y:a.v.h0,v:0,run:0,E:a.v.m*10*a.v.h0}},change(a){this.init(a)},on(a,b){this.init(a);if(b==='go')a.s.run=1},
 draw(a,dt){const {h,W,H,v,s}=a;const E0=v.m*10*v.h0;if(s.run){let n=4;while(n--){const d=dt*.55/4;s.v-=10*d;s.y+=s.v*d;if(s.y<=0){s.E*=1-v.los/100;s.y=0;s.v=s.E>E0*.004?Math.sqrt(2*s.E/v.m):0;if(!s.v)s.run=0}}if(s.run){const gp=v.m*10*s.y;s.v=Math.sign(s.v||-1)*Math.sqrt(Math.max(0,2*(s.E-gp)/v.m))||0;if(gp>=s.E){s.y=s.E/(v.m*10);s.v=-1e-3}}}
  const gy=H*.88,sc=H*.76/10.5,bx=W*.22;h.line(W*.04,gy,W*.42,gy,h.ink,3);for(let i=0;i<=10;i+=2){h.line(W*.08,gy-i*sc,W*.1,gy-i*sc,h.ink,1);h.t(i+' m',W*.05,gy-i*sc,{s:11,ltr:1})}
  const R=8+v.m*2.4;h.circ(bx,gy-R-s.y*sc,R,OR,h.ink);h.line(bx-30,gy-R-v.h0*sc,bx+30,gy-R-v.h0*sc,GY,1,[4,4]);
  const gp=v.m*10*s.y,ke=.5*v.m*s.v*s.v,th=E0-s.E;const bw=W*.11,bh=H*.66;[['وضع',gp,CY],['حركة',ke,MG],['مهدورة',th,OR],['المجموع',gp+ke+th,GR]].forEach(([n,e,c],i)=>{const x=W*.5+i*W*.125,hh=e/E0*bh;h.rect(x,gy-bh,bw*.8,bh,'rgba(120,130,150,.1)',4);h.rect(x,gy-hh,bw*.8,hh,c,4);h.t(n,x+bw*.4,gy+16,{s:12,b:1})});
  a.R('h',f(s.y,2)+' m');a.R('v',f(Math.abs(s.v),2)+' m/s');a.R('gp',f(gp,1)+' J');a.R('ke',f(ke,1)+' J');a.R('th',f(th,1)+' J');a.R('tot',f(gp+ke+th,1)+' J')}});

/* ---------- 8) الكفاءة ومخطط تدفق الطاقة ---------- */
const DEV={tung:['مصباح فتيل تنغستن',15,'ضوئية'],led:['مصباح موفر للطاقة',60,'ضوئية'],heat:['سخان كهربائي',100,'حرارية'],mot:['محرك كهربائي كبير',90,'حركة'],wash:['محرك غسالة',70,'حركة'],gas:['محطة كهرباء تعمل بالغاز',50,'كهربائية'],die:['محرك ديزل',40,'حركة'],pet:['محرك سيارة بنزين',30,'حركة'],st:['قاطرة بخارية',10,'حركة']};
def('sankey',{t:'الكفاءة ومخطط تدفق الطاقة',d:'اختر جهازًا وطاقة داخلة، وشاهد كيف تنقسم الطاقة إلى مفيدة ومهدورة. عرض السهم يمثل مقدار الطاقة.',
 c:[{id:'d',type:'sel',l:'الجهاز',v:'tung',o:Object.entries(DEV).map(([k,x])=>[k,x[0]])},{id:'E',type:'range',l:'الطاقة الداخلة',min:20,max:500,st:10,v:100,u:'J'}],
 r:[['i','الطاقة الداخلة'],['u','الطاقة المفيدة'],['w','الطاقة المهدورة'],['e','الكفاءة']],
 how:'قيم كفاءة الأجهزة نموذجية من كتاب الطالب؛ وكفاءة المصباح الموفر من مثال الكتاب (15 J من 25 J).',
 task:'كم جولًا يحتاج مصباح التنغستن لينتج 15 J ضوءًا؟ وكم يحتاج المصباح الموفر للضوء نفسه؟ لماذا لا تزيد الكفاءة على 100٪؟',
 init(a){a.s={t:0}},
 draw(a,dt){const {h,W,H,v,s,ctx}=a;s.t+=dt;const D=DEV[v.d],e=D[1]/100,u=v.E*e,w=v.E-u;const T=H*.42,x0=W*.1,x1=W*.46,x2=W*.84,yT=H*.16;const uh=T*e,wh=T*(1-e);
  h.rect(x0,yT,x1-x0,T,CY);if(uh>0){h.rect(x1,yT,x2-x1-16,uh,GR);poly(ctx,[[x2-16,yT-8],[x2+18,yT+uh/2],[x2-16,yT+uh+8]],GR)}
  if(wh>0){ctx.save();ctx.fillStyle=OR;ctx.beginPath();const bx=W*.62,R=H*.3;ctx.moveTo(x1,yT+uh);ctx.quadraticCurveTo(bx+wh*.75,yT+uh,bx+wh*.75,yT+T+R*.62);ctx.lineTo(bx-wh*.25,yT+T+R*.62);ctx.quadraticCurveTo(bx-wh*.25,yT+T,x1,yT+T);ctx.fill();ctx.restore();const cx=bx+wh*.25;poly(ctx,[[cx-wh*.5-10,yT+T+R*.62-1],[cx+wh*.5+10,yT+T+R*.62-1],[cx,yT+T+R*.62+26]],OR)}
  for(let i=0;i<9;i++){const p=(s.t*.25+i/9)%1;h.circ(x0+p*(x1-x0),yT+T*((i*.37)%1*.8+.1),3,'#fff')}
  h.t('طاقة داخلة',(x0+x1)/2,yT-14,{b:1,c:CY});h.t(f(v.E,0)+' J',(x0+x1)/2,yT+T/2,{c:'#fff',b:1,s:18,ltr:1});h.t('مفيدة: '+D[2],W*.72,yT-18,{b:1,c:GR});h.t(f(u,0)+' J',W*.92,yT+uh/2,{b:1,c:GR,ltr:1});if(wh>0){h.t('مهدورة (حرارية غالبًا)',W*.24,H*.8,{b:1,c:OR});h.t(f(w,0)+' J',W*.24,H*.88,{b:1,c:OR,ltr:1})}
  a.R('i',v.E+' J');a.R('u',f(u,1)+' J');a.R('w',f(w,1)+' J');a.R('e',D[1]+'٪')}});

/* ---------- 9) التوصيل ---------- */
const ROD=[['نحاس',1,'#d97706'],['ألومنيوم',.6,'#cbd5e1'],['حديد',.22,'#64748b'],['زجاج',.006,'#a5f3fc']];
def('conduction',{t:'مقارنة توصيل المواد للحرارة',d:'أربعة قضبان متماثلة الأبعاد يُسخَّن أحد أطرافها، وعلى الطرف الآخر شمع. أيها يسقط شمعه أولًا؟',
 c:[{id:'go',type:'btn',l:'أشعل الموقد'},{id:'rs',type:'btn',l:'إعادة',alt:1}],r:ROD.map((r,i)=>['r'+i,r[0]]).concat([['t','الزمن (مسرّع)']]),
 how:'محاكاة مبسطة لانتقال الطاقة؛ الترتيب صحيح والأزمنة تقريبية.',task:'رتّب المواد من الأفضل توصيلًا إلى الأردأ. ما العوامل التي ثُبّتت ليكون الاختبار عادلًا؟',
 init(a){a.s={run:0,t:0,T:ROD.map(()=>new Float64Array(24)),m:[0,0,0,0],y:[0,0,0,0]}},on(a,b){this.init(a);if(b==='go')a.s.run=1},
 draw(a,dt){const {h,W,H,s}=a;const N=24;if(s.run){s.t+=dt*10;ROD.forEach((r,i)=>{const T=s.T[i];for(let q=0;q<8;q++){T[0]=1;const o=T.slice();for(let j=1;j<N;j++){const R=j<N-1?o[j+1]:o[j];T[j]=o[j]+r[1]*.42*(o[j-1]-2*o[j]+R)-o[j]*.00012}}if(!s.m[i]&&T[N-1]>.3)s.m[i]=s.t;if(s.m[i])s.y[i]=Math.min(1,s.y[i]+dt*1.6)})}
  const x0=W*.2,L=W*.58;ROD.forEach((r,i)=>{const y=H*(.14+i*.2);for(let j=0;j<N;j++)h.rect(x0+j*L/N,y,L/N+1,16,mix(r[2].length===7?r[2]:'#999999','#ef4444',s.T[i][j]));h.rect(x0,y,L,16,null,0,h.ink);h.t(r[0],x0+L/2,y-11,{b:1,s:13});if(s.run)flame(a,x0-16,y+22,.7);const wy=y+20+s.y[i]*H*.1;h.circ(x0+L-6,wy+(s.y[i]?6:0),7,'#fde68a','#d4a72c');if(s.m[i])h.t('سقط الشمع',x0+L+44,y+8,{c:RD,b:1,s:12})});
  h.t('طرف ساخن',W*.1,H*.95,{s:12});h.t('طرف عليه شمع',x0+L,H*.95,{s:12});
  ROD.forEach((r,i)=>a.R('r'+i,s.m[i]?'سقط بعد '+f(s.m[i],0)+' s':s.run?'لم يسقط بعد':'—'));a.R('t',f(s.t,0)+' s')}});

/* ---------- 10) الحمل ---------- */
def('convection',{t:'تيارات الحمل الحراري في غرفة',d:'ضع مدفأة أو مكيفًا في مواقع مختلفة، وراقب حركة الهواء وتوزع درجة الحرارة.',
 c:[{id:'k',type:'sel',l:'الجهاز',v:'heat',o:[['heat','مدفأة'],['cool','جهاز تبريد']]},{id:'p',type:'sel',l:'الموقع',v:'low',o:[['low','قرب الأرضية'],['high','قرب السقف']]},{id:'rs',type:'btn',l:'ابدأ من جديد',alt:1}],
 r:[['u','حرارة الهواء قرب السقف'],['d','حرارة الهواء قرب الأرضية'],['r','النتيجة']],how:'نموذج مبسط: الهواء الساخن أقل كثافة فيرتفع، والبارد أكثر كثافة فيهبط.',
 task:'أين يجب وضع المدفأة؟ وأين يجب وضع جهاز التبريد؟ فسّر باستخدام كلمات: يتمدد، كثافة، يرتفع، يهبط.',
 init(a){a.s={P:Array.from({length:170},()=>({x:Math.random(),y:Math.random(),T:.5}))}},on(a){this.init(a)},change(a){this.init(a)},
 draw(a,dt){const {h,W,H,v,s}=a;const x0=W*.06,y0=H*.08,w=W*.88,hh=H*.82;const ht=v.k==='heat',low=v.p==='low',good=ht===low;const sx=.88,sy=low?.9:.1;h.rect(x0,y0,w,hh,'rgba(148,163,184,.08)',4,h.ink);
  let U=0,Un=0,Dn=0,D=0;s.P.forEach(p=>{const near=Math.hypot(p.x-sx,(p.y-sy)*.8)<.17;if(near)p.T+=((ht?1:0)-p.T)*dt*2.5;
   let vx,vy;if(good){const X=(p.x-.5)*2,Y=(p.y-.5)*2,q=ht?1:-1;vx=-.2*q*-Math.sin(Math.PI*Y/2)*Math.cos(Math.PI*X/2)*-1;vy=-.26*q*Math.sin(Math.PI*X/2)*Math.cos(Math.PI*Y/2);vx=q*.2*Math.sin(Math.PI*Y/2)*Math.cos(Math.PI*X/2)}
   else{const inB=Math.abs(p.y-sy)<.2;vx=inB?Math.sin(performance.now()/900+p.y*30)*.05:0;vy=0;}
   p.x=clamp(p.x+vx*dt+(Math.random()-.5)*.012,0,1);p.y=clamp(p.y+vy*dt+(Math.random()-.5)*(good?.012:.004),0,1);if(p.y<.3){U+=p.T;Un++}if(p.y>.7){D+=p.T;Dn++}h.circ(x0+6+p.x*(w-12),y0+6+p.y*(hh-12),4.5,heat(p.T))});
  if(good){/* تبادل الطاقة */const A=s.P[Math.random()*s.P.length|0],B=s.P[Math.random()*s.P.length|0];if(Math.hypot(A.x-B.x,A.y-B.y)<.3){const m=(A.T+B.T)/2;A.T=B.T=m}}
  h.rect(x0+w*sx-34,y0+hh*sy-18,68,36,ht?RD:CY,6,h.ink);h.t(ht?'مدفأة':'مبرّد',x0+w*sx,y0+hh*sy,{c:'#fff',b:1});
  if(good){const q=ht?-1:1;h.arrow(x0+w*.8,y0+hh*(.5-q*.14),x0+w*.8,y0+hh*(.5+q*.14),ht?RD:CY,4);h.arrow(x0+w*.2,y0+hh*(.5+q*.14),x0+w*.2,y0+hh*(.5-q*.14),ht?CY:RD,4)}
  const g=x=>f(14+x*20,0)+' °C';a.R('u',g(Un?U/Un:.5));a.R('d',g(Dn?D/Dn:.5));a.R('r',good?'تيار حمل يشمل الغرفة كلها':(ht?'الهواء الساخن يبقى قرب السقف':'الهواء البارد يبقى قرب الأرضية'))}});

/* ---------- 11) الإشعاع والأسطح ---------- */
const SF=[['أسود غير لامع',1,'#1f2937'],['أبيض غير لامع',.62,'#e5e7eb'],['أبيض لامع',.3,'#ffffff']];
def('cans',{t:'امتصاص الأسطح للإشعاع وبعثها له',d:'ثلاث عبوات متماثلة بألوان مختلفة: املأها بماء ساخن لتبرد (بعث)، أو بماء بارد أمام مصدر إشعاع (امتصاص).',
 c:[{id:'k',type:'sel',l:'التجربة',v:'emit',o:[['emit','ماء ساخن يبرد: أيها أفضل باعث؟'],['abs','ماء بارد يسخن: أيها أفضل ماص؟']]},{id:'lid',type:'sel',l:'الأغطية',v:'1',o:[['1','جميع العبوات مغطاة'],['0','العبوة السوداء وحدها دون غطاء']]},{id:'go',type:'btn',l:'ابدأ'},{id:'rs',type:'btn',l:'إعادة',alt:1}],
 r:SF.map((x,i)=>['t'+i,x[0]]).concat([['fair','هل التجربة عادلة؟']]),how:'معدلات نموذجية للتوضيح وليست قياسات لمادة بعينها.',
 task:'حدد المتغير المستقل والمتغير التابع وثلاثة متغيرات ثابتة. ثم انزع غطاء العبوة السوداء وفسّر لماذا تصبح المقارنة غير عادلة.',
 init(a){const e=a.v.k==='emit';a.s={t:0,run:0,T:e?[85,85,85]:[15,15,15],P:[[],[],[]]}},change(a){this.init(a)},on(a,b){this.init(a);if(b==='go')a.s.run=1},
 draw(a,dt){const {h,W,H,v,s}=a;const e=v.k==='emit';if(s.run&&s.t<20){const d=dt*1.6;s.t+=d;SF.forEach((x,i)=>{const k=.022+.05*x[1]+(i===0&&v.lid==='0'&&e?.05:0);const tg=e?22:15+55*x[1];s.T[i]+=(tg-s.T[i])*(e?k:.07)*d;s.P[i].push([s.t,s.T[i]])})}
  SF.forEach((x,i)=>{const cx=W*(.1+i*.15),y=H*.36,w=W*.1,hh=H*.34;h.rect(cx-w/2,y,w,hh,x[2],6,h.ink);if(!(i===0&&v.lid==='0'))h.rect(cx-w/2-3,y-8,w+6,9,GY,3);h.line(cx,y-34,cx,y+hh*.5,RD,3);h.t(f(s.T[i],0)+' °C',cx,y-46,{b:1,s:13,ltr:1});h.t(x[0],cx,y+hh+18,{s:11,b:1});if(s.run){const n=performance.now()/300;for(let k=0;k<3;k++){const r=6+((n+k*8)%24);a.ctx.globalAlpha=x[1]*.8*(1-r/30);e?h.line(cx+w/2+r*.5,y+20+k*28,cx+w/2+r*.5+8,y+20+k*28,OR,3):h.line(cx-12+k*12,y+hh+60-r,cx-12+k*12,y+hh+50-r,OR,3);a.ctx.globalAlpha=1}}});
  if(!e)h.rect(W*.04,H*.92,W*.44,10,RD,5);const g=h.axes(W*.58,H*.12,W*.38,H*.7,20,90,'t (min)','T (°C)');['#1f2937',CY,OR].forEach((c,i)=>{h.curve(s.P[i],g.X,g.Y,c,3);h.t(SF[i][0],W*.58+W*.12*i+26,H*.95,{c,s:10.5,b:1})});
  SF.forEach((x,i)=>a.R('t'+i,f(s.T[i],1)+' °C'));a.R('fair',v.lid==='1'?'نعم: اللون وحده متغير':'لا: الغطاء متغير أيضًا')}});

/* ---------- 12) الانعكاس ---------- */
def('reflect',{t:'قانون الانعكاس والصورة في المرآة المستوية',d:'غيّر زاوية السقوط وقارنها بزاوية الانعكاس، أو انقل الجسم أمام المرآة لترى موقع صورته.',
 c:[{id:'k',type:'sel',l:'التجربة',v:'law',o:[['law','قانون الانعكاس'],['img','الصورة في مرآة مستوية']]},{id:'i',type:'range',l:'زاوية السقوط i',min:0,max:80,v:40,u:'°'},{id:'d',type:'range',l:'بُعد الجسم عن المرآة',min:1,max:8,st:.5,v:4,u:'cm'}],
 r:[['i','زاوية السقوط'],['r','زاوية الانعكاس'],['s','الزاوية مع سطح المرآة'],['im','بُعد الصورة خلف المرآة'],['q','خصائص الصورة']],
 task:'إذا كانت الزاوية بين الشعاع والمرآة 30°، فما زاوية السقوط؟ تحقق بالمحاكاة. لماذا تُرسم الأشعة خلف المرآة متقطعة؟',
 draw(a){const {h,W,H,v,ctx}=a;const law=v.k==='law';if(law){const mx=W/2,my=H*.2,L=H*.66,r=v.i*Math.PI/180;h.line(W*.12,my,W*.88,my,CY,5);for(let x=W*.12;x<W*.88;x+=14)h.line(x,my,x+9,my-10,GY,1.5);h.line(mx,my,mx,my+L,GY,2,[7,6]);h.t('العمودي',mx,my+L+14,{s:13,c:GY});
   const sx=mx+Math.sin(r)*L,sy=my+Math.cos(r)*L,ex=mx-Math.sin(r)*L;h.arrow(sx,sy,(sx+mx)/2,(sy+my)/2,OR,3.5);h.line(sx,sy,mx,my,OR,3.5);h.arrow(mx,my,(ex+mx)/2,(sy+my)/2,RD,3.5);h.line(mx,my,ex,sy,RD,3.5);ctx.save();ctx.lineWidth=2.5;ctx.strokeStyle=OR;ctx.beginPath();ctx.arc(mx,my,56,Math.PI/2-r,Math.PI/2);ctx.stroke();ctx.strokeStyle=RD;ctx.beginPath();ctx.arc(mx,my,66,Math.PI/2,Math.PI/2+r);ctx.stroke();ctx.restore();
   if(v.i>6){h.t('i',mx+Math.sin(r/2)*82,my+Math.cos(r/2)*82,{b:1,c:OR,ltr:1,s:18});h.t('r',mx-Math.sin(r/2)*90,my+Math.cos(r/2)*90,{b:1,c:RD,ltr:1,s:18})}h.t('الشعاع الساقط',Math.min(sx+10,W*.86),sy+14,{c:OR,b:1,s:13});h.t('الشعاع المنعكس',Math.max(ex-10,W*.14),sy+14,{c:RD,b:1,s:13})}
  else{const mx=W/2,sc=W*.4/8.5,oy=H*.34,ox=mx-v.d*sc,ix=mx+v.d*sc,ey=H*.86,ex=mx-W*.3;h.line(mx,H*.06,mx,H*.94,CY,5);for(let y=H*.06;y<H*.94;y+=14)h.line(mx,y,mx+10,y+9,GY,1.5);h.t('المرآة',mx+30,H*.1,{s:12});
   const bul=(x,c,al)=>{ctx.globalAlpha=al;h.rect(x-7,oy,14,30,c,3);flame(a,x,oy,.55);ctx.globalAlpha=1};bul(ox,MG,1);bul(ix,MG,.4);h.t('الجسم O',ox,oy+48,{b:1,s:13});h.t('الصورة I',ix,oy+48,{b:1,s:13,c:GY});
   [0,26].forEach(k=>{const E=[ex,ey-k],t=(mx-ix)/(E[0]-ix),my=oy+(E[1]-oy)*t;h.line(ox,oy,mx,my,OR,2.5);h.arrow(mx,my,E[0],E[1],RD,2.5);h.line(mx,my,ix,oy,GY,1.6,[6,5])});h.circ(ex-12,ey-8,11,'#fff',h.ink);h.circ(ex-9,ey-8,5,NV);h.t('عين المشاهد',ex,ey+18,{s:12});h.line(ox,H*.14,mx,H*.14,GR,2);h.line(mx,H*.14,ix,H*.14,GR,2);h.t(v.d+' cm',(ox+mx)/2,H*.1,{c:GR,b:1,ltr:1});h.t(v.d+' cm',(ix+mx)/2+16,H*.18,{c:GR,b:1,ltr:1})}
  a.R('i',law?v.i+'°':'—');a.R('r',law?v.i+'°':'—');a.R('s',law?90-v.i+'°':'—');a.R('im',law?'—':v.d+' cm');a.R('q',law?'—':'تقديرية، مساوية للجسم، مقلوبة جانبيًا')}});

/* ---------- 13) الانكسار والانعكاس الداخلي الكلي ---------- */
const MED={air:['هواء',1],water:['ماء',1.33],per:['برسبيكس',1.5],glass:['زجاج',1.6],dia:['ألماس',2.4]};
def('refract',{t:'الانكسار والانعكاس الداخلي الكلي',d:'اختر الوسطين وغيّر زاوية السقوط. شاهد الشعاع ينحرف نحو العمودي أو بعيدًا عنه، وابحث عن الزاوية الحرجة.',
 c:[{id:'a',type:'sel',l:'الوسط الأول (الشعاع الساقط)',v:'air',o:Object.entries(MED).map(([k,x])=>[k,x[0]+' n = '+x[1]])},{id:'b',type:'sel',l:'الوسط الثاني',v:'glass',o:Object.entries(MED).map(([k,x])=>[k,x[0]+' n = '+x[1]])},{id:'i',type:'range',l:'زاوية السقوط',min:0,max:89,v:45,u:'°'}],
 r:[['i','زاوية السقوط'],['r','زاوية الانكسار'],['n','sin i / sin r'],['c','الزاوية الحرجة'],['s','ماذا يحدث؟']],
 task:'اجعل الشعاع ينتقل من الماء إلى الهواء، وزد زاوية السقوط حتى تصبح زاوية الانكسار 90°. ما الزاوية الحرجة للماء؟ كرر للزجاج والألماس.',
 draw(a){const {h,W,H,v,ctx}=a;const A=MED[v.a],B=MED[v.b],i=v.i*Math.PI/180,sr=A[1]*Math.sin(i)/B[1],tir=sr>1;const mx=W/2,my=H/2,L=H*.44;const shade=n=>`rgba(56,140,220,${clamp((n-1)*.32,.02,.45)})`;h.rect(0,0,W,my,shade(A[1]));h.rect(0,my,W,my,shade(B[1]));h.line(0,my,W,my,h.ink,2);h.line(mx,my-L,mx,my+L,GY,2,[7,6]);h.t(A[0],W*.07,my-16,{b:1});h.t(B[0],W*.07,my+18,{b:1});
  const sx=mx-Math.sin(i)*L*1.05,sy=my-Math.cos(i)*L*1.05;h.line(sx,sy,mx,my,OR,4);h.arrow(sx,sy,(sx+mx)/2,(sy+my)/2,OR,4);const part=tir?1:clamp(.12+.5*(v.i/90)**4,0,.8);ctx.globalAlpha=tir?1:Math.max(.2,part);h.arrow(mx,my,mx+Math.sin(i)*L*1.05,my-Math.cos(i)*L*1.05,OR,tir?4:2);ctx.globalAlpha=1;
  const r=tir?0:Math.asin(sr);if(!tir){h.arrow(mx,my,mx+Math.sin(r)*L*1.05,my+Math.cos(r)*L*1.05,RD,4);if(v.i>5){ctx.save();ctx.strokeStyle=RD;ctx.lineWidth=2;ctx.beginPath();ctx.arc(mx,my,46,Math.PI/2-r,Math.PI/2);ctx.stroke();ctx.restore();h.t('r = '+f(r*180/Math.PI,1)+'°',mx+Math.sin(r/2)*74+16,my+Math.cos(r/2)*74,{c:RD,b:1,ltr:1})}}
  if(v.i>5){ctx.save();ctx.strokeStyle=OR;ctx.lineWidth=2;ctx.beginPath();ctx.arc(mx,my,46,-Math.PI/2-i,-Math.PI/2);ctx.stroke();ctx.restore();h.t('i = '+v.i+'°',mx-Math.sin(i/2)*74-16,my-Math.cos(i/2)*74,{c:OR,b:1,ltr:1})}if(tir)h.t('انعكاس داخلي كلي',W*.5,H*.86,{b:1,s:20,c:RD});
  a.R('i',v.i+'°');a.R('r',tir?'لا يوجد شعاع منكسر':f(r*180/Math.PI,1)+'°');a.R('n',tir||v.i===0?'—':f(Math.sin(i)/Math.sin(r),2));a.R('c',A[1]>B[1]?f(Math.asin(B[1]/A[1])*180/Math.PI,1)+'°':'لا توجد في هذا الاتجاه');a.R('s',tir?'انعكاس داخلي كلي':v.i===0||A[1]===B[1]?'يمر دون انحراف':A[1]<B[1]?'ينحرف نحو العمودي':'ينحرف بعيدًا عن العمودي')}});

/* ---------- 14) العدسة المحدبة ---------- */
def('lens',{t:'الصور في العدسة المحدبة الرقيقة',d:'حرّك الجسم وغيّر البعد البؤري، وشاهد مخطط الأشعة وخصائص الصورة المتكونة.',ar:.56,
 c:[{id:'u',type:'range',l:'بُعد الجسم عن العدسة',min:2,max:40,st:1,v:30,u:'cm'},{id:'f',type:'range',l:'البعد البؤري f',min:5,max:15,st:1,v:10,u:'cm'},{id:'ho',type:'range',l:'طول الجسم',min:1,max:5,st:.5,v:3,u:'cm'}],
 r:[['v','بُعد الصورة'],['hi','طول الصورة'],['k','نوع الصورة'],['o','وضعها'],['z','حجمها']],how:'الشعاع المار بالمركز لا ينحرف، والشعاع الموازي للمحور ينكسر مارًّا بالبؤرة.',
 task:'جد موضع الجسم الذي يعطي: (أ) صورة مصغرة (ب) صورة بحجم الجسم (ج) صورة مكبرة حقيقية (د) صورة تقديرية. قارن كل موضع بـ f و 2f.',
 draw(a){const {h,W,H,v,ctx}=a;const sc=W/96,cx=W/2,cy=H/2,vs=sc*1.5;const u=v.u,F=v.f,inf=u===F,vi=inf?Infinity:1/(1/F-1/u),m=inf?0:-vi/u,hi=v.ho*m;const X=x=>cx+x*sc,Y=y=>cy-y*vs;
  h.line(0,cy,W,cy,GY,1.5);ctx.save();ctx.fillStyle='rgba(56,160,230,.25)';ctx.strokeStyle=CY;ctx.lineWidth=2;const t=6+(16-F)*1.1;ctx.beginPath();ctx.moveTo(cx,H*.08);ctx.quadraticCurveTo(cx+t*2,cy,cx,H*.92);ctx.quadraticCurveTo(cx-t*2,cy,cx,H*.08);ctx.fill();ctx.stroke();ctx.restore();
  [[-F,'F'],[F,'F'],[-2*F,'2F'],[2*F,'2F']].forEach(([x,n])=>{h.circ(X(x),cy,4,NV);h.t(n,X(x),cy+18,{s:12,b:1,ltr:1})});
  h.arrow(X(-u),cy,X(-u),Y(v.ho),GR,5);h.t('الجسم',X(-u),cy+36,{s:12,c:GR,b:1});const R=52,s1=-v.ho/u,s2=-v.ho/F;h.line(X(-u),Y(v.ho),X(0),Y(v.ho),OR,2.5);h.line(X(0),Y(v.ho),X(R),Y(v.ho+s2*R),OR,2.5);h.line(X(-u),Y(v.ho),X(R),Y(v.ho+s1*(R+u)),RD,2.5);
  if(!inf&&vi<0){h.line(X(0),Y(v.ho),X(vi),Y(hi),OR,1.5,[6,5]);h.line(X(-u),Y(v.ho),X(vi),Y(hi),RD,1.5,[6,5])}
  if(!inf&&Math.abs(vi)<60){ctx.globalAlpha=vi<0?.55:1;h.arrow(X(vi),cy,X(vi),Y(hi),MG,5);ctx.globalAlpha=1;h.t('الصورة',clamp(X(vi),30,W-30),cy+(vi<0?52:-16),{s:12,c:MG,b:1})}
  a.R('v',inf?'لا تتكون (الأشعة متوازية)':f(Math.abs(vi),1)+' cm');a.R('hi',inf?'—':f(Math.abs(hi),1)+' cm');a.R('k',inf?'—':vi>0?'حقيقية':'تقديرية');a.R('o',inf?'—':vi>0?'مقلوبة':'معتدلة');a.R('z',inf?'—':Math.abs(Math.abs(m)-1)<.02?'مساوية للجسم':Math.abs(m)>1?'مكبّرة':'مصغّرة')}});

/* ---------- 15) قانون أوم وخاصية التيار-الجهد ---------- */
def('ohm',{t:'التيار والجهد والمقاومة والقدرة',d:'غيّر جهد المصدر وسجّل قراءات الأميتر والفولتميتر لترسم خاصية (التيار-الجهد) لمقاوم أومي أو لمصباح.',ar:.6,
 c:[{id:'k',type:'sel',l:'المكوّن',v:'r',o:[['r','مقاوم أومي'],['l','مصباح ذو فتيل']]},{id:'V',type:'range',l:'جهد المصدر',min:0,max:12,st:.5,v:6,u:'V'},{id:'R',type:'range',l:'المقاومة (على البارد للمصباح)',min:5,max:50,st:5,v:25,u:'Ω'},{id:'add',type:'btn',l:'سجّل القراءة'},{id:'rs',type:'btn',l:'مسح القراءات',alt:1}],
 r:[['V','الفولتميتر V'],['I','الأميتر I'],['R','المقاومة R = V / I'],['P','القدرة P = I V'],['Q','الشحنة في دقيقة Q = I t']],
 task:'سجّل خمس قراءات للمقاوم ثم خمسًا للمصباح. أي المنحنيين مستقيم؟ ماذا يحدث لمقاومة المصباح عند زيادة الجهد؟ ولماذا؟',
 I(v){if(v.k==='r')return v.V/v.R;/* مقاومة المصباح تزداد مع التيار */let I=v.V/v.R;for(let i=0;i<60;i++)I=(I+v.V/(v.R*(1+.16*v.V*Math.min(1,I*v.R/ (v.V||1)))))/2;return I},
 init(a){a.s={P:[],t:0}},change(a,k){if(k!=='V')a.s.P=[]},on(a,b){if(b==='add'){if(!a.s.P.some(p=>p[0]===a.v.V))a.s.P.push([a.v.V,this.I(a.v)]);a.s.P.sort((x,y)=>x[0]-y[0])}else a.s.P=[]},
 draw(a,dt){const {h,W,H,v,s}=a;const I=this.I(v);s.t+=dt*Math.min(.6,I*1.2);const x0=W*.06,x1=W*.46,y0=H*.16,y1=H*.6,yv=H*.84;h.line(x0,y0,x1,y0,h.ink,2.5);h.line(x0,y0,x0,y1,h.ink,2.5);h.line(x1,y0,x1,y1,h.ink,2.5);h.line(x0,y1,x1,y1,h.ink,2.5);
  const mx=(x0+x1)/2;h.rect(mx-14,y0-20,28,40,'#fff');h.line(mx-8,y0-16,mx-8,y0+16,NV,2.5);h.line(mx+8,y0-9,mx+8,y0+9,NV,6);h.t(v.V+' V',mx,y0-30,{b:1,ltr:1});h.circ(x1,(y0+y1)/2,17,'#fff',NV,2.5);h.t('A',x1,(y0+y1)/2,{b:1,ltr:1,c:NV});
  h.line(mx-46,y1,mx-46,yv,h.ink,2);h.line(mx+46,y1,mx+46,yv,h.ink,2);h.line(mx-46,yv,mx+46,yv,h.ink,2);h.circ(mx,yv,17,'#fff',NV,2.5);h.t('V',mx,yv,{b:1,ltr:1,c:NV});
  if(v.k==='r'){h.rect(mx-26,y1-11,52,22,'#fff',0,NV);h.t(v.R+' Ω',mx,y1,{b:1,s:12,ltr:1,c:NV})}else{const g=clamp(I*v.V/4,0,1);if(g>.02){a.ctx.globalAlpha=g;h.circ(mx,y1,40,'rgba(250,204,21,.6)');a.ctx.globalAlpha=1}h.circ(mx,y1,19,'#fff',NV,2.5);h.line(mx-13,y1-13,mx+13,y1+13,NV,2);h.line(mx+13,y1-13,mx-13,y1+13,NV,2)}
  const per=2*(x1-x0)+2*(y1-y0);if(I>0)for(let i=0;i<14;i++){let d=((s.t*.5+i/14)%1)*per,x,y;/* الإلكترونات من السالب إلى الموجب */if(d<x1-x0){x=x0+d;y=y0}else if((d-=x1-x0)<y1-y0){x=x1;y=y0+d}else if((d-=y1-y0)<x1-x0){x=x1-d;y=y1}else{d-=x1-x0;x=x0;y=y1-d}if(Math.abs(y-y0)<1&&Math.abs(x-mx)<15)continue;if(Math.abs(y-y1)<1&&Math.abs(x-mx)<27)continue;h.circ(x,y,4,CY)}
  const im=Math.max(.1,12/v.R);const g=h.axes(W*.58,H*.14,W*.38,H*.68,12,im,'V (V)','I (A)');h.curve([[0,0],...s.P],g.X,g.Y,MG,2);s.P.forEach(p=>h.dot(g.X(p[0]),g.Y(p[1]),MG,5));h.circ(g.X(v.V),g.Y(I),6,null,GR,3);
  a.R('V',f(v.V,1)+' V');a.R('I',f(I,3)+' A');a.R('R',I>0?f(v.V/I,1)+' Ω':'—');a.R('P',f(I*v.V,2)+' W');a.R('Q',f(I*60,1)+' C')}});

/* مختبرات موجودة تناسب الصف التاسع أيضًا */
['vernier','uncert','motion','freefall','work','conduct','resistivity'].forEach(k=>{if(LABS[k]&&!LABS[k].g.includes(9))LABS[k].g=[9,...LABS[k].g]});
})();
