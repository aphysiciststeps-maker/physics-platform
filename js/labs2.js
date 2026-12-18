/* مختبرات الفصل الدراسي الثاني (الصفوف ١٠–١٢) — تصميم وإعداد: المعلم سليمان بن سالم العامري © 2026 */
(function(){
const LABS=window.LABS;const def=(id,o)=>LABS[id]=o;
const f=(x,n=2)=>{if(!isFinite(x))return '—';const a=Math.abs(x);if(a!==0&&(a>=1e5||a<1e-3)){const e=Math.floor(Math.log10(a));return (x/10**e).toFixed(2)+'×10^'+e}return String(+x.toFixed(n))};
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const CY='#12a4d9',MG='#e0115f',OR='#f29c1f',GR='#14a05a',RD='#d7263d',NV='#0b1f4b',GY='#8a96b3',PU='#7c3aed';
const P2=Math.PI*2,now=()=>performance.now()/1000;
const add=(id,...g)=>{if(LABS[id])g.forEach(x=>{if(!LABS[id].g.includes(x))LABS[id].g.push(x)})};
add('bfield',10);add('induction',10);add('halflife',12);add('gas',11);
/* لون الطول الموجي */
const wl=(n,al=1)=>{let r=0,g=0,b=0;if(n<440){r=-(n-440)/60;b=1}else if(n<490){g=(n-440)/50;b=1}else if(n<510){g=1;b=-(n-510)/20}else if(n<580){r=(n-510)/70;g=1}else if(n<645){r=1;g=-(n-645)/65}else r=1;
 const k=n<420?.3+.7*(n-380)/40:n>700?.3+.7*(780-n)/80:1;const q=c=>Math.round(255*clamp(c*clamp(k,.25,1),0,1));return `rgba(${q(r)},${q(g)},${q(b)},${al})`};
const tone=(fr,dur=.6,vol=.15)=>{try{const C=window.__ac||(window.__ac=new (window.AudioContext||window.webkitAudioContext)());const o=C.createOscillator(),g=C.createGain(),t=C.currentTime;o.frequency.value=fr;g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g);g.connect(C.destination);o.start(t);o.stop(t+dur)}catch(e){}};
const spring=(h,x1,x2,y,n,amp,c)=>{const pts=[];for(let i=0;i<=n*2;i++){const x=x1+(x2-x1)*i/(n*2);pts.push([x,y+(i===0||i===n*2?0:(i%2?-amp:amp))])}h.curve(pts,x=>x,y=>y,c||h.ink,2)};
const wavy=(h,x1,y1,x2,y2,c,lam=10)=>{const L=Math.hypot(x2-x1,y2-y1),a=Math.atan2(y2-y1,x2-x1),pts=[];for(let s=0;s<=L;s+=2){const o=5*Math.sin(s/lam*P2);pts.push([x1+Math.cos(a)*s-Math.sin(a)*o,y1+Math.sin(a)*s+Math.cos(a)*o])}h.curve(pts,x=>x,y=>y,c,2)};
/* شبكة ألوان سريعة */
const grid=(a,fn,cell=5)=>{const {ctx,W,H,s}=a;const w=Math.ceil(W/cell),hh=Math.ceil(H/cell);if(!s.oc||s.oc.width!==w||s.oc.height!==hh){s.oc=document.createElement('canvas');s.oc.width=w;s.oc.height=hh;s.od=s.oc.getContext('2d').createImageData(w,hh)}
 const d=s.od.data;for(let j=0;j<hh;j++)for(let i=0;i<w;i++){const c=fn(i*cell,j*cell),k=(j*w+i)*4;d[k]=c[0];d[k+1]=c[1];d[k+2]=c[2];d[k+3]=c[3]}s.oc.getContext('2d').putImageData(s.od,0,0);ctx.save();ctx.imageSmoothingEnabled=true;ctx.drawImage(s.oc,0,0,W,H);ctx.restore()};
const water=v=>{const t=clamp((v+1)/2,0,1);return [Math.round(20+90*t),Math.round(110+120*t),Math.round(200+55*t),255]};

/* =================== الصف العاشر =================== */
def('wave',{t:'الموجات المستعرضة والطولية',g:[10,12],d:'شاهد جسيمات الوسط وهي تهتز عموديًا على اتجاه انتشار الموجة أو موازيًا له، وغيّر السعة والتردد والطول الموجي.',
 c:[{id:'ty',type:'sel',l:'نوع الموجة',v:'tr',o:[['tr','موجة مستعرضة'],['lo','موجة طولية']]},{id:'A',type:'range',l:'السعة',min:5,max:40,st:1,v:25,u:'mm'},{id:'f',type:'range',l:'التردد',min:.2,max:2,st:.1,v:.5,u:'Hz'},{id:'lam',type:'range',l:'الطول الموجي',min:.6,max:2.4,st:.1,v:1.2,u:'m'}],
 r:[['v','سرعة الموجة v = f λ'],['T','الزمن الدوري T = 1 / f'],['ph','فرق الطور بين P و Q']],
 how:'المنحنى السفلي يمثل إزاحة الجسيم P مع الزمن؛ المسافة بين قمتين فيه تساوي الزمن الدوري.',
 task:'ضاعف التردد مع ثبات الطول الموجي: ماذا يحدث للسرعة؟ ثم غيّر الطول الموجي حتى يصبح P و Q في الطور نفسه.',
 init(a){a.s={t:0}},
 draw(a,dt){const {h,W,H,v,s}=a;s.t+=dt;const x0=W*.06,x1=W*.94,span=4,px=m=>x0+m/span*(x1-x0),yc=H*.3,k=P2/v.lam,w=P2*v.f,Ap=v.A*H/260;
  h.line(x0,yc,x1,yc,GY,1,[4,4]);const y=m=>Ap*Math.sin(k*m-w*s.t);const mP=.6,mQ=1.5;
  if(v.ty==='tr'){const pts=[];for(let i=0;i<=200;i++){const m=i/200*span;pts.push([px(m),yc-y(m)])}h.curve(pts,x=>x,y=>y,CY,3);for(let i=0;i<=32;i++){const m=i/32*span;h.circ(px(m),yc-y(m),3.2,NV)}
   h.arrow(x1-30,yc-Ap-26,x1+2,yc-Ap-26,GR,2);h.t('اتجاه الانتشار',x1-40,yc-Ap-26,{s:12,c:GR,a:'end'});h.arrow(px(mP),yc+Ap+8,px(mP),yc+Ap+26,OR,2);h.arrow(px(mP),yc-Ap-8,px(mP),yc-Ap-26,OR,2)}
  else{for(let i=0;i<=60;i++){const m=i/60*span,dx=y(m)*.7;h.line(px(m)+dx,yc-Ap-12,px(m)+dx,yc+Ap+12,i%10?'rgba(18,164,217,.75)':NV,i%10?2:3)}h.t('تضاغط حيث تتقارب الخطوط وتخلخل حيث تتباعد',W/2,yc-Ap-30,{s:12,c:GY})}
  const mark=(m,l,c)=>{const X=v.ty==='tr'?px(m):px(m)+y(m)*.7,Y=v.ty==='tr'?yc-y(m):yc;h.circ(X,Y,7,c);h.t(l,X,Y-16,{b:1,c,ltr:1})};mark(mP,'P',MG);mark(mQ,'Q',OR);
  const xs=px(.2),xe=px(.2+v.lam),yy=yc+Ap+40;if(xe<x1){h.line(xs,yy,xe,yy,PU,2);h.line(xs,yy-6,xs,yy+6,PU,2);h.line(xe,yy-6,xe,yy+6,PU,2);h.t('λ',(xs+xe)/2,yy-10,{c:PU,b:1})}
  const {X,Y}=h.axes(W*.08,H*.62,W*.84,H*.28,4,v.A,'t (s)','x (mm)',-v.A);const pts=[];for(let i=0;i<=160;i++){const tt=i/160*4;pts.push([tt,v.A*Math.sin(k*mP-w*(s.t-4+tt))])}h.curve(pts,X,Y,MG,2.5);
  let ph=((mQ-mP)/v.lam*360)%360;a.R('v',f(v.f*v.lam,2)+' m/s');a.R('T',f(1/v.f,2)+' s');a.R('ph',f(ph,0)+'°'+(ph<8||ph>352?' (في الطور نفسه)':Math.abs(ph-180)<8?' (طوران متعاكسان)':''))}});

def('ripple',{t:'حوض الموجات: الحيود والانكسار والتداخل',g:[10,12],d:'موجات ماء في حوض: مرّرها عبر فتحة، أو إلى منطقة ضحلة، أو أطلقها من مصدرين مترابطين وشاهد نمط التداخل.',
 c:[{id:'m',type:'sel',l:'التجربة',v:'diff',o:[['diff','الحيود عبر فتحة'],['refr','الانكسار عند منطقة ضحلة'],['int','التداخل من مصدرين']]},{id:'lam',type:'range',l:'الطول الموجي',min:1,max:4,st:.1,v:2,u:'cm'},{id:'g',type:'range',l:'عرض الفتحة / البعد بين المصدرين',min:1,max:12,st:.5,v:3,u:'cm'},{id:'i',type:'range',l:'زاوية السقوط (للانكسار)',min:0,max:60,st:1,v:35,u:'°'}],
 r:[['a','الملاحظة'],['b','قياس'],['c','عند المؤشر']],
 how:'في تجربة التداخل: المس أي نقطة في الحوض لحساب فرق المسار عندها.',
 task:'في الحيود: اجعل عرض الفتحة قريبًا من الطول الموجي ثم أكبر منه بكثير. متى يكون الحيود أوضح؟ وفي التداخل: أين يكون فرق المسار عددًا صحيحًا من λ؟',
 init(a){a.s={t:0}},
 draw(a,dt){const {h,W,H,v,s,ptr}=a;s.t+=dt;const cm=W/32,lam=v.lam*cm,k=P2/lam,w=P2*.8,t=s.t;
  if(v.m==='int'){const d=v.g*cm,x0=W*.1,y1=H/2-d/2,y2=H/2+d/2;grid(a,(x,y)=>{const r1=Math.hypot(x-x0,y-y1),r2=Math.hypot(x-x0,y-y2);const z=(Math.sin(k*r1-w*t)+Math.sin(k*r2-w*t))/2;return water(x<x0?-1:z)});
   h.circ(x0,y1,6,OR);h.circ(x0,y2,6,OR);const px=ptr.x||W*.7,py=ptr.y||H*.3;const r1=Math.hypot(px-x0,py-y1)/cm,r2=Math.hypot(px-x0,py-y2)/cm,dd=Math.abs(r1-r2)/v.lam,fr=dd-Math.floor(dd);
   h.line(x0,y1,px,py,'#fff',1,[4,3]);h.line(x0,y2,px,py,'#fff',1,[4,3]);h.circ(px,py,7,null,'#fff',2);
   a.R('a','خطوط هادئة (تداخل هدّام) بين خطوط مضطربة (تداخل بنّاء)');a.R('b','المصدران مترابطان: التردد نفسه وفرق طور ثابت');a.R('c','فرق المسار = '+f(dd,2)+' λ ← '+(fr<.15||fr>.85?'تداخل بنّاء':Math.abs(fr-.5)<.15?'تداخل هدّام':'بينهما'));return}
  if(v.m==='refr'){const xb=W*.5,i=v.i*Math.PI/180,n=1.6,r=Math.asin(Math.sin(i)/n),k2=k*n;grid(a,(x,y)=>{const ph=x<xb?k*(x*Math.cos(i)+y*Math.sin(i)):k*(xb*Math.cos(i)+y*Math.sin(i))+k2*(x-xb)*Math.cos(r);const z=Math.sin(ph-w*t);const c=water(z);if(x>=xb){c[0]+=25;c[1]+=15}return c});
   h.line(xb,0,xb,H,'#fff',2,[6,4]);h.t('عميق',W*.25,22,{c:'#fff',b:1});h.t('ضحل',W*.75,22,{c:'#fff',b:1});const cy=H*.55;h.line(xb-90,cy,xb+90,cy,'rgba(255,255,255,.7)',1,[3,3]);
   h.arrow(xb-Math.cos(i)*110,cy-Math.sin(i)*110,xb,cy,'#fde047',3);h.arrow(xb,cy,xb+Math.cos(r)*110,cy+Math.sin(r)*110,'#fde047',3);
   a.R('a','في الماء الضحل تقل السرعة ويقصر الطول الموجي ويبقى التردد ثابتًا');a.R('b','λ في الضحل = '+f(v.lam/n,2)+' cm');a.R('c','زاوية الانكسار = '+f(r*180/Math.PI,1)+'° (تنحرف نحو العمود)');return}
  const xb=W*.38,gap=v.g*cm,cy=H/2;h.rect(0,0,W,H,'rgb(40,140,215)');const ph=(w*t/k)%lam;
  for(let x=xb-ph;x>0;x-=lam)h.line(x,8,x,H-8,'rgba(255,255,255,.85)',3);
  const th=gap<=lam?Math.PI/2:Math.asin(lam/gap);for(let r=lam-ph;r<W;r+=lam){const al=clamp(1-r/(W*.75),.15,.85);const c=`rgba(255,255,255,${al})`;h.line(xb+r,cy-gap/2,xb+r,cy+gap/2,c,3);
   const ctx=a.ctx;ctx.save();ctx.strokeStyle=c;ctx.lineWidth=3;ctx.beginPath();ctx.arc(xb,cy-gap/2,r,-th,0);ctx.stroke();ctx.beginPath();ctx.arc(xb,cy+gap/2,r,0,th);ctx.stroke();ctx.restore()}
  h.rect(xb-5,0,10,cy-gap/2,'#334155');h.rect(xb-5,cy+gap/2,10,H-cy-gap/2,'#334155');
  a.R('a',gap<=lam*1.3?'حيود واضح: تنتشر الموجات في كل الاتجاهات تقريبًا':gap<4*lam?'حيود متوسط':'حيود ضئيل: الفتحة أكبر بكثير من λ');a.R('b','عرض الفتحة ÷ λ = '+f(v.g/v.lam,2));a.R('c','الطول الموجي لا يتغير بعد الحيود')}});

const EM=[['راديو',-1,3,'#64748b','البث الإذاعي والتلفزيوني والاتصالات','لا خطر يُذكر بالشدات المعتادة'],['ميكروويف',-3,-1,'#0ea5e9','الهواتف المحمولة والأقمار الصناعية وأفران الميكروويف','تسخين أنسجة الجسم الداخلية'],['تحت الحمراء',-6.15,-3,'#ef4444','أجهزة التحكم عن بُعد والتصوير الحراري والتدفئة','حروق الجلد'],['الضوء المرئي',-6.4,-6.15,'#22c55e','الرؤية والتصوير والألياف البصرية','الضوء الشديد يضر شبكية العين'],['فوق البنفسجية',-8,-6.4,'#8b5cf6','كشف العملات المزورة وتعقيم المياه','حروق الشمس وسرطان الجلد وتلف العين'],['السينية',-11,-8,'#475569','التصوير الطبي والفحص الأمني في المطارات','تلف الخلايا وطفرات وسرطان'],['جاما',-14,-11,'#111827','تعقيم الأدوات الطبية وعلاج السرطان','تلف الخلايا وطفرات وسرطان']];
def('emspec',{t:'الطيف الكهرومغناطيسي',g:[10],d:'حرّك المؤشر عبر الطيف من موجات الراديو إلى أشعة جاما، واقرأ الطول الموجي والتردد والاستخدامات والمخاطر.',
 c:[{id:'L',type:'range',l:'لوغاريتم الطول الموجي log λ',min:-13.5,max:2.5,st:.05,v:-6.3,fmt:x=>'10^'+(+x).toFixed(1)+' m'}],
 r:[['n','نوع الموجة'],['l','الطول الموجي'],['fr','التردد f = c / λ'],['u','استخدامات'],['d','مخاطر']],
 how:'جميع الموجات الكهرومغناطيسية موجات مستعرضة تنتقل في الفراغ بسرعة الضوء 3.0 × 10⁸ m/s.',
 task:'رتّب الموجات تصاعديًا حسب التردد. أيها أخطر على الخلايا؟ ولماذا؟',
 init(a){a.s={t:0}},
 draw(a,dt){const {h,W,H,v,s}=a;s.t+=dt;const x0=W*.04,x1=W*.96,X=L=>x0+(3-L)/17*(x1-x0),by=H*.5,bh=H*.12;
  EM.forEach(([n,lo,hi,c])=>{if(n==='الضوء المرئي'){for(let i=0;i<20;i++){h.rect(X(hi)+(X(lo)-X(hi))*i/20,by,(X(lo)-X(hi))/20+1,bh,wl(700-i*15))}}else h.rect(X(hi),by,X(lo)-X(hi),bh,c);h.t(n,(X(lo)+X(hi))/2,by+bh+16,{s:11})});
  const cur=EM.find(e=>v.L>=e[1]&&v.L<=e[2])||EM[0];const mx=X(v.L);h.line(mx,by-12,mx,by+bh+4,MG,3);h.circ(mx,by-12,6,MG);
  h.arrow(x1,by+bh+38,x0,by+bh+38,GY,2);h.t('التردد والطاقة يزدادان',W/2,by+bh+52,{s:12,c:GY});
  const lpx=8+(v.L+13.5)/16*190,pts=[];for(let x=0;x<=W*.8;x+=1.5)pts.push([W*.1+x,H*.22+22*Math.sin(P2*(x/lpx)-s.t*6)]);const col=cur[0]==='الضوء المرئي'?wl(700-(v.L+6.4)/.25*300):cur[3];h.curve(pts,x=>x,y=>y,col,2.5);
  const lam=10**v.L;a.R('n',cur[0]);a.R('l',f(lam,3)+' m');a.R('fr',f(3e8/lam,3)+' Hz');a.R('u',cur[4]);a.R('d',cur[5])}});

def('sound',{t:'الصوت: درجة الصوت وارتفاعه وسرعته',g:[10],d:'شاهد تضاغطات الهواء وتخلخلاته وأثرها على شاشة الأوسيلوسكوب، واستخدم الصدى لقياس سرعة الصوت.',
 c:[{id:'m',type:'sel',l:'التجربة',v:'osc',o:[['osc','الأوسيلوسكوب'],['echo','الصدى وقياس السرعة']]},{id:'f',type:'range',l:'التردد',min:100,max:1000,st:10,v:300,u:'Hz'},{id:'A',type:'range',l:'السعة (الارتفاع)',min:1,max:10,st:1,v:6},{id:'med',type:'sel',l:'الوسط (للصدى)',v:'330',o:[['330','هواء 330 m/s'],['1500','ماء 1500 m/s (السونار)']]},{id:'d',type:'range',l:'البعد عن الحاجز',min:20,max:500,st:10,v:170,u:'m'},{id:'play',type:'btn',l:'شغّل الصوت / صفّق'}],
 r:[['l','الطول الموجي في الهواء λ = v / f'],['T','الزمن الدوري'],['e','زمن الصدى t = 2d / v'],['q','الوصف']],
 how:'قاعدة الزمن في الأوسيلوسكوب 1 ms لكل تقسيم. التردد الأعلى = صوت أكثر حدّة، والسعة الأكبر = صوت أعلى.',
 task:'ضاعف التردد وعُدّ الموجات على الشاشة. ثم احسب سرعة الصوت إذا سُمع الصدى بعد 1.0 s من حاجز يبعد 165 m.',
 init(a){a.s={t:0,p:-1}},
 on(a,b){if(b==='play'){if(a.v.m==='osc')tone(a.v.f,.8,.03*a.v.A);else{a.s.p=0;tone(900,.08,.2)}}},
 draw(a,dt){const {h,W,H,v,s}=a;s.t+=dt;const vs=+v.med;
  if(v.m==='osc'){const lpx=(330/v.f)*W/4,cx=W*.1,y0=H*.06,y1=H*.42;const vib=Math.sin(s.t*12)*v.A*.6;h.rect(W*.03,y0+30,cx-W*.03+vib,y1-y0-60,NV,4);
   for(let j=0;j<7;j++)for(let i=0;i<46;i++){const x=cx+12+i*(W*.86/46),dx=v.A*1.2*Math.sin(P2*(x-cx)/lpx-s.t*5);h.circ(x+dx,y0+10+j*(y1-y0-20)/6,2.4,'rgba(18,164,217,.8)')}
   const sx=W*.1,sy=H*.5,sw=W*.8,sh=H*.44;h.rect(sx,sy,sw,sh,'#0b2a1e',8);for(let i=1;i<10;i++)h.line(sx+sw*i/10,sy,sx+sw*i/10,sy+sh,'rgba(74,222,128,.15)',1);for(let j=1;j<8;j++)h.line(sx,sy+sh*j/8,sx+sw,sy+sh*j/8,'rgba(74,222,128,.15)',1);
   const pts=[];for(let i=0;i<=600;i++){const tt=i/600*.01;pts.push([sx+sw*i/600,sy+sh/2-v.A*sh/24*Math.sin(P2*v.f*tt+s.t*3)])}h.curve(pts,x=>x,y=>y,'#4ade80',2);
   a.R('l',f(330/v.f,2)+' m');a.R('T',f(1000/v.f,2)+' ms');a.R('e','—');a.R('q',(v.f<250?'صوت منخفض الحدة':v.f>600?'صوت حاد':'صوت متوسط الحدة')+'، '+(v.A>6?'مرتفع':v.A<4?'منخفض':'متوسط الارتفاع'));return}
  const x0=W*.1,xw=W*.9,y=H*.5,te=2*v.d/vs;h.rect(xw,H*.15,16,H*.7,'#94a3b8',3);h.circ(x0,y-30,12,NV);h.rect(x0-8,y-18,16,40,NV,4);h.t('الحاجز',xw+8,H*.12,{s:12});h.line(x0,y+40,xw,y+40,GY,1);h.t(f(v.d,0)+' m',(x0+xw)/2,y+54,{s:12,ltr:1});
  if(s.p>=0){s.p+=dt;const vis=te/3,fr=s.p/vis*2;if(fr<=2){const pos=fr<=1?x0+(xw-x0)*fr:xw-(xw-x0)*(fr-1);const ctx=a.ctx;ctx.save();ctx.strokeStyle=fr<=1?OR:MG;ctx.lineWidth=3;ctx.beginPath();ctx.arc(pos+(fr<=1?-20:20),y,26,fr<=1?-.7:Math.PI-.7,fr<=1?.7:Math.PI+.7);ctx.stroke();ctx.restore();h.t('زمن الصدى: '+f(Math.min(fr/2,1)*te,2)+' s',W/2,H*.1,{b:1})}else{if(s.p<vis*2+.05)tone(900,.08,.08);h.t('سُمع الصدى بعد '+f(te,2)+' s',W/2,H*.1,{b:1,c:GR})}}
  a.R('l',f(330/v.f,2)+' m');a.R('T',f(1000/v.f,2)+' ms');a.R('e',f(te,3)+' s');a.R('q','سرعة الصوت = 2d / t = '+f(2*v.d/te,0)+' m/s')}});

const poles=m=>m==='one'?[[-1.6,0,1],[1.6,0,-1]]:m==='nn'?[[-3.2,0,-1],[-.9,0,1],[.9,0,1],[3.2,0,-1]]:[[-3.2,0,-1],[-.9,0,1],[.9,0,-1],[3.2,0,1]];
const Bf=(P,x,y)=>{let bx=0,by=0;P.forEach(([px,py,q])=>{const dx=x-px,dy=y-py,r=Math.max(.05,Math.hypot(dx,dy));bx+=q*dx/r**3;by+=q*dy/r**3});return[bx,by]};
def('magnet',{t:'المجال المغناطيسي حول المغانط',g:[10],d:'ارسم خطوط المجال حول مغناطيس أو مغناطيسين، وحرّك البوصلة لترى اتجاه المجال في كل نقطة.',
 c:[{id:'m',type:'sel',l:'الترتيب',v:'one',o:[['one','مغناطيس واحد'],['nn','قطبان شماليان متقابلان'],['ns','قطب شمالي مقابل قطب جنوبي']]},{id:'fl',type:'sel',l:'خطوط المجال',v:'y',o:[['y','إظهار'],['n','إخفاء']]}],
 r:[['f','القوة بين المغناطيسين'],['b','شدة المجال عند البوصلة (نسبية)'],['n','ملاحظة']],
 how:'اسحب البوصلة داخل المختبر. يشير قطبها الشمالي (الأحمر) في اتجاه خطوط المجال: من الشمال إلى الجنوب خارج المغناطيس.',
 task:'أين تتقارب خطوط المجال؟ وماذا تستنتج عن شدة المجال هناك؟ ابحث عن النقطة المحايدة بين القطبين الشماليين.',
 init(a){a.s={key:''}},
 draw(a,dt){const {h,W,H,v,s,ptr}=a;const sc=W/10,X=x=>W/2+x*sc,Y=y=>H/2-y*sc,P=poles(v.m);const key=v.m+W+'x'+H;
  if(s.key!==key){s.key=key;s.L=[];P.filter(p=>p[2]>0).forEach(([px,py])=>{for(let i=0;i<14;i++){const an=i/14*P2;let x=px+.12*Math.cos(an),y=py+.12*Math.sin(an);const ln=[[x,y]];for(let st=0;st<600;st++){const [bx,by]=Bf(P,x,y),b=Math.hypot(bx,by);if(!b)break;x+=bx/b*.05;y+=by/b*.05;ln.push([x,y]);if(Math.abs(x)>6||Math.abs(y)>4||P.some(p=>p[2]<0&&Math.hypot(x-p[0],y-p[1])<.1))break}s.L.push(ln)}})}
  if(v.fl==='y')s.L.forEach(ln=>{h.curve(ln,X,Y,'rgba(18,164,217,.55)',1.5);const m=ln[Math.floor(ln.length/2)],n=ln[Math.floor(ln.length/2)+1];if(n)h.arrow(X(m[0]),Y(m[1]),X(n[0]),Y(n[1]),CY,2)});
  const bar=(x1,x2,lft)=>{const w=X(x2)-X(x1),hh=sc*.7;h.rect(X(x1),Y(0)-hh/2,w/2,hh,lft==='N'?RD:'#2563eb',3);h.rect(X(x1)+w/2,Y(0)-hh/2,w/2,hh,lft==='N'?'#2563eb':RD,3);h.t(lft,X(x1)+w*.22,Y(0),{c:'#fff',b:1,ltr:1});h.t(lft==='N'?'S':'N',X(x1)+w*.78,Y(0),{c:'#fff',b:1,ltr:1})};
  if(v.m==='one')bar(-1.7,1.7,'N');else{bar(-3.3,-.8,'S');bar(.8,3.3,v.m==='nn'?'N':'S')}
  const cx=ptr.x||W*.5,cy=ptr.y||H*.2,wx=(cx-W/2)/sc,wy=(H/2-cy)/sc,[bx,by]=Bf(P,wx,wy),b=Math.hypot(bx,by),an=Math.atan2(-by,bx);
  h.circ(cx,cy,20,'#fff',NV,2);h.arrow(cx-Math.cos(an)*14,cy-Math.sin(an)*14,cx+Math.cos(an)*15,cy+Math.sin(an)*15,RD,4);
  a.R('f',v.m==='one'?'—':v.m==='nn'?'تنافر: الأقطاب المتشابهة تتنافر':'تجاذب: الأقطاب المختلفة تتجاذب');a.R('b',f(b*10,2));a.R('n',b<.02?'نقطة محايدة تقريبًا: المجال المحصل صفر':'المجال أقوى حيث تتقارب الخطوط (عند الأقطاب)')}});

def('solenoid',{t:'المجال المغناطيسي للتيار والمغناطيس الكهربائي',g:[10],d:'استكشف المجال حول سلك مستقيم وحول ملف لولبي، ثم ابنِ مغناطيسًا كهربائيًا والتقط به مشابك ورق.',
 c:[{id:'m',type:'sel',l:'التجربة',v:'wire',o:[['wire','سلك مستقيم (منظر علوي)'],['coil','ملف لولبي'],['em','مغناطيس كهربائي']]},{id:'I',type:'range',l:'شدة التيار',min:0,max:5,st:.5,v:2,u:'A'},{id:'N',type:'range',l:'عدد اللفات',min:5,max:50,st:5,v:20},{id:'core',type:'sel',l:'القلب',v:'fe',o:[['fe','حديد مطاوع'],['air','بدون قلب (هواء)']]},{id:'dir',type:'btn',l:'اعكس اتجاه التيار'}],
 r:[['b','شدة المجال (نسبية)'],['p','الأقطاب / الاتجاه'],['c','مشابك الورق الملتقطة']],
 how:'قاعدة القبضة لليد اليمنى: إذا أشار الإبهام إلى اتجاه التيار التفّت الأصابع في اتجاه خطوط المجال.',
 task:'ما العوامل التي تزيد قوة المغناطيس الكهربائي؟ جرّب تغيير التيار وعدد اللفات والقلب، وسجّل عدد المشابك.',
 init(a){a.s={d:1,t:0}},on(a,b){if(b==='dir')a.s.d*=-1},
 draw(a,dt){const {h,W,H,v,s}=a;s.t+=dt;const d=s.d,cx=W/2,cy=H/2;const B=v.I*(v.m==='wire'?1:v.N/10)*(v.m!=='wire'&&v.core==='fe'?5:1);
  if(v.m==='wire'){const n=Math.round(v.I*2);for(let i=1;i<=n;i++){const r=22+i*(Math.min(W,H)*.42-22)/Math.max(n,1);h.circ(cx,cy,r,null,'rgba(18,164,217,.6)',2);const an=s.t*.8*d+i;const x=cx+r*Math.cos(an),y=cy+r*Math.sin(an);h.arrow(x,y,x-Math.sin(an)*12*d*-1,y+Math.cos(an)*12*d*-1,CY,2)}
   h.circ(cx,cy,14,'#f59e0b',NV,2);if(d>0)h.circ(cx,cy,4,NV);else{h.line(cx-7,cy-7,cx+7,cy+7,NV,3);h.line(cx-7,cy+7,cx+7,cy-7,NV,3)}
   a.R('b',f(B,1));a.R('p',v.I?(d>0?'التيار خارج من الصفحة ⊙: الخطوط عكس عقارب الساعة':'التيار داخل الصفحة ⊗: الخطوط مع عقارب الساعة'):'لا تيار: لا مجال');a.R('c','—');return}
  const L=W*.44,R=H*.16,x1=cx-L/2,x2=cx+L/2,yc=v.m==='em'?H*.3:cy;if(v.core==='fe')h.rect(x1-10,yc-R*.55,L+20,R*1.1,'#9ca3af',4);
  const nl=Math.round(v.N/4)+3;for(let i=0;i<nl;i++){const x=x1+L*i/(nl-1);h.line(x,yc-R,x+L/nl*.4,yc+R,'#b45309',3)}
  const lines=v.I?Math.min(6,Math.ceil(B/4)):0;const nRight=d>0;
  if(v.m==='coil'){for(let j=1;j<=lines;j++){const off=(j/(lines+1)-.5)*R*1.6;h.line(x1-30,yc+off,x2+30,yc+off,'rgba(18,164,217,.7)',2);const ph=(s.t*60*d)%40;for(let x=x1-20;x<x2+20;x+=40){const xx=x+(d>0?ph:40+ph);if(xx<x2+20)h.arrow(xx,yc+off,xx+10*d,yc+off,CY,2)}
    const ctx=a.ctx,ry=R*(1+j*.6);ctx.save();ctx.strokeStyle='rgba(18,164,217,.45)';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(cx,yc,L/2+40+j*14,ry,0,Math.PI*1.04,Math.PI*1.96);ctx.stroke();ctx.beginPath();ctx.ellipse(cx,yc,L/2+40+j*14,ry,0,Math.PI*.04,Math.PI*.96);ctx.stroke();ctx.restore()}
   if(v.I){h.t(nRight?'N':'S',x2+44,yc,{b:1,s:20,c:nRight?RD:'#2563eb',ltr:1});h.t(nRight?'S':'N',x1-44,yc,{b:1,s:20,c:nRight?'#2563eb':RD,ltr:1})}
   a.R('b',f(B,1));a.R('p',v.I?(nRight?'القطب الشمالي يمينًا':'القطب الشمالي يسارًا'):'لا تيار');a.R('c','—');return}
  const clips=v.I?Math.min(12,Math.floor(B/3)):0;for(let i=0;i<12;i++){const hang=i<clips;const x=cx-L*.35+(i%6)*L*.14,y=hang?yc+R+12+(i/6|0)*26:H*.86;h.rect(x-6,y,12,20,null,6,hang?GY:'#94a3b8')}
  h.rect(W*.1,H*.9,W*.8,6,'#cbd5e1',2);a.R('b',f(B,1));a.R('p',v.I?(nRight?'القطب الشمالي يمينًا':'القطب الشمالي يسارًا'):'لا تيار: يفقد الحديد المطاوع مغناطيسيته');a.R('c',String(clips))}});

def('dcmotor',{t:'المحرك الكهربائي ذو التيار المستمر',g:[10],d:'ملف يحمل تيارًا بين قطبي مغناطيس. شاهد القوتين المتعاكستين على جانبي الملف، ودور الحلقة المشقوقة (المبدّل).',
 c:[{id:'I',type:'range',l:'شدة التيار',min:0,max:5,st:.5,v:2,u:'A'},{id:'B',type:'range',l:'قوة المغناطيس',min:1,max:5,st:1,v:3},{id:'N',type:'range',l:'عدد لفات الملف',min:1,max:50,st:1,v:10},{id:'c',type:'sel',l:'التوصيل',v:'split',o:[['split','حلقة مشقوقة (مبدّل)'],['none','بدون مبدّل']]}],
 r:[['w','سرعة الدوران'],['F','القوة على كل جانب (نسبية)'],['n','ملاحظة']],
 how:'منظر جانبي: الدائرة الصفراء جانب يخرج تياره من الصفحة ⊙، والأخرى جانب يدخل تياره ⊗. القوة رأسية دائمًا (قاعدة فلمنج لليد اليسرى).',
 task:'ما ثلاث طرائق لزيادة سرعة دوران المحرك؟ ولماذا يتوقف الملف عن الدوران المستمر بدون المبدّل؟',
 init(a){a.s={th:.3,w:0}},
 draw(a,dt){const {h,W,H,v,s}=a;const F=v.I*v.B*v.N/10;let sgn=1;if(v.c==='split')sgn=Math.cos(s.th)>=0?1:-1;const tq=F*sgn*Math.cos(s.th);s.w+=(tq*4-s.w*.8)*dt;s.th+=s.w*dt;
  const cx=W/2,cy=H*.48,R=Math.min(W,H)*.3;h.rect(W*.04,cy-H*.3,W*.16,H*.6,RD,6);h.rect(W*.8,cy-H*.3,W*.16,H*.6,'#2563eb',6);h.t('N',W*.12,cy,{c:'#fff',b:1,s:24,ltr:1});h.t('S',W*.88,cy,{c:'#fff',b:1,s:24,ltr:1});
  for(let j=-2;j<=2;j++)h.arrow(W*.21,cy+j*H*.1,W*.79,cy+j*H*.1,'rgba(18,164,217,.35)',1.5);
  const ax=Math.sin(s.th)*R,ay=Math.cos(s.th)*R;h.line(cx-ax,cy-ay,cx+ax,cy+ay,'#b45309',5);const A=[cx-ax,cy-ay],Bp=[cx+ax,cy+ay];
  const curA=v.c==='split'?(Math.cos(s.th)>=0?1:-1):1;const side=(p,q)=>{h.circ(p[0],p[1],12,'#f59e0b',NV,2);if(q>0)h.circ(p[0],p[1],3.5,NV);else{h.line(p[0]-6,p[1]-6,p[0]+6,p[1]+6,NV,2.5);h.line(p[0]-6,p[1]+6,p[0]+6,p[1]-6,NV,2.5)}if(v.I)h.arrow(p[0],p[1],p[0],p[1]-q*Math.min(70,14+F*6),GR,3)};
  side(A,curA);side(Bp,-curA);h.circ(cx,cy,5,NV);
  a.R('w',f(Math.abs(s.w)*60/P2,0)+' دورة/دقيقة');a.R('F',f(F,2));a.R('n',v.c==='split'?'المبدّل يعكس التيار كل نصف دورة فيستمر الدوران في الاتجاه نفسه':'بدون مبدّل يهتز الملف ثم يستقر عموديًا على المجال')}});

def('transformer',{t:'المحوّل الكهربائي',g:[10],d:'غيّر عدد لفات الملفين وجهد الدخل، وقارن الجهد الناتج. لاحظ أن المحوّل لا يعمل بالتيار المستمر.',
 c:[{id:'Vp',type:'range',l:'جهد الملف الابتدائي Vp',min:0,max:240,st:10,v:230,u:'V'},{id:'Np',type:'range',l:'لفات الملف الابتدائي Np',min:50,max:1000,st:50,v:1000},{id:'Ns',type:'range',l:'لفات الملف الثانوي Ns',min:50,max:2000,st:50,v:50},{id:'s',type:'sel',l:'نوع المصدر',v:'ac',o:[['ac','تيار متردد AC'],['dc','تيار مستمر DC']]}],
 r:[['Vs','الجهد الثانوي Vs = Vp × Ns / Np'],['ty','نوع المحوّل'],['I','التيار الثانوي (حمل 10 Ω) والابتدائي']],
 how:'في المحوّل المثالي (كفاءة 100%): Vp × Ip = Vs × Is. التيار المتردد يولّد مجالًا مغناطيسيًا متغيرًا في القلب الحديدي فيُستحث جهد في الملف الثانوي.',
 task:'صمّم محوّلًا يحوّل 240 V إلى 12 V. ما نسبة اللفات؟ ثم بدّل إلى التيار المستمر وفسّر النتيجة.',
 init(a){a.s={t:0}},
 draw(a,dt){const {h,W,H,v,s}=a;s.t+=dt;const ac=v.s==='ac',Vs=ac?v.Vp*v.Ns/v.Np:0,Is=Vs/10,Ip=v.Vp?Vs*Is/v.Vp:0,ph=Math.sin(s.t*4);
  const x1=W*.25,x2=W*.75,y1=H*.12,y2=H*.62,th=H*.08;h.rect(x1-th/2,y1,x2-x1+th,th,'#64748b',3);h.rect(x1-th/2,y2-th,x2-x1+th,th,'#64748b',3);h.rect(x1-th/2,y1,th,y2-y1,'#64748b',3);h.rect(x2-th/2,y1,th,y2-y1,'#64748b',3);
  const coil=(x,n,c)=>{const k=clamp(Math.round(n/60),3,24);for(let i=0;i<k;i++){const y=y1+th+8+i*(y2-y1-2*th-16)/(k-1||1);h.line(x-th,y,x+th,y+5,c,3)}};coil(x1,v.Np,'#b45309');coil(x2,v.Ns,'#0f766e');
  if(ac&&v.Vp){const k=ph;for(let i=0;i<4;i++){const p=((s.t*.3+i/4)%1);const pos=[[x1,y2-(y2-y1)*p],[x1+(x2-x1)*p,y1+th/2],[x2,y1+(y2-y1)*p],[x2-(x2-x1)*p,y2-th/2]];const q=pos[i];h.circ(q[0],q[1],5,`rgba(18,164,217,${Math.abs(k)})`)}}
  h.t('ابتدائي '+v.Np,x1,y2+16,{s:12});h.t('ثانوي '+v.Ns,x2,y2+16,{s:12});const lb=clamp(Vs/24,0,1.5);h.circ(W*.92,H*.37,16,`rgba(250,204,21,${clamp(lb,0,1)})`,NV,2);if(lb>1.05)h.t('سيحترق!',W*.92,H*.37-30,{c:RD,b:1,s:12});
  const {X,Y}=h.axes(W*.08,H*.74,W*.84,H*.2,2,Math.max(v.Vp,Vs,1)*1.1,'t','V',-Math.max(v.Vp,Vs,1)*1.1);const P1=[],P2_=[];for(let i=0;i<=200;i++){const tt=i/100;P1.push([tt,ac?v.Vp*Math.sin(P2*tt*2-s.t*3):v.Vp]);P2_.push([tt,ac?Vs*Math.sin(P2*tt*2-s.t*3):0])}h.curve(P1,X,Y,'#b45309',2);h.curve(P2_,X,Y,'#0f766e',2);
  a.R('Vs',f(Vs,2)+' V');a.R('ty',!ac?'لا يعمل مع التيار المستمر (لا تغير في المجال)':v.Ns>v.Np?'رافع للجهد':v.Ns<v.Np?'خافض للجهد':'نسبة 1 : 1');a.R('I','Is = '+f(Is,2)+' A ، Ip = '+f(Ip,3)+' A')}});

/* =================== الصف الحادي عشر =================== */
def('collide',{t:'التصادمات وحفظ كمية التحرك',g:[11],d:'عربتان على مسار هوائي عديم الاحتكاك: اختر الكتل والسرعات ونوع التصادم، وقارن كمية التحرك وطاقة الحركة قبل التصادم وبعده.',
 c:[{id:'ty',type:'sel',l:'النوع',v:'el',o:[['el','تصادم مرن كليًا'],['in','تصادم غير مرن (التحام)'],['ex','انفجار (عربتان ساكنتان بينهما زنبرك)']]},{id:'m1',type:'range',l:'كتلة العربة A',min:.5,max:5,st:.5,v:2,u:'kg'},{id:'m2',type:'range',l:'كتلة العربة B',min:.5,max:5,st:.5,v:1,u:'kg'},{id:'u1',type:'range',l:'سرعة A (أو سرعة A بعد الانفجار)',min:-4,max:4,st:.5,v:3,u:'m/s'},{id:'u2',type:'range',l:'سرعة B',min:-4,max:4,st:.5,v:0,u:'m/s'},{id:'go',type:'btn',l:'ابدأ'},{id:'rs',type:'btn',l:'إعادة',alt:1}],
 r:[['p','كمية التحرك الكلية: قبل ← بعد'],['k','طاقة الحركة الكلية: قبل ← بعد'],['v','السرعتان بعد التصادم']],
 how:'الاتجاه الموجب نحو اليمين. كمية التحرك محفوظة في جميع الحالات، أما طاقة الحركة فمحفوظة في التصادم المرن كليًا فقط.',
 task:'اجعل m₁ = m₂ وB ساكنة في تصادم مرن: ماذا تلاحظ؟ ثم احسب الطاقة المفقودة في الالتحام وتحقق منها.',
 init(a){const v=a.v,ex=v.ty==='ex';a.s={run:0,x1:ex?4.7:1.5,x2:ex?5.3:7,v1:ex?0:v.u1,v2:ex?0:v.u2,done:0,b:null}},change(a){this.init(a)},
 on(a,b){if(b==='rs')this.init(a);if(b==='go'){const v=a.v,s=a.s;if(v.ty==='ex'){const v1=-Math.abs(v.u1)||-1;s.v1=v1;s.v2=-v.m1*v1/v.m2;s.done=1;s.b=[0,0];s.run=1;return}if(v.u1<=v.u2){a.toast('يجب أن تكون سرعة A أكبر من سرعة B لكي تلحق بها');return}s.run=1}},
 draw(a,dt){const {h,W,H,v,s}=a;const L=10,X=x=>W*.05+x/L*W*.9,ty=H*.36,w1=.5+v.m1*.1,w2=.5+v.m2*.1;
  if(s.run){s.x1+=s.v1*dt;s.x2+=s.v2*dt;if(!s.done&&s.x1+w1/2>=s.x2-w2/2){const m1=v.m1,m2=v.m2,u1=s.v1,u2=s.v2;s.b=[u1,u2];if(v.ty==='el'){s.v1=((m1-m2)*u1+2*m2*u2)/(m1+m2);s.v2=((m2-m1)*u2+2*m1*u1)/(m1+m2)}else{s.v1=s.v2=(m1*u1+m2*u2)/(m1+m2)}s.done=1}if(s.x1<-1||s.x2>L+1||s.x2<-1||s.x1>L+1)s.run=0}
  h.rect(X(0),ty+28,X(L)-X(0),8,'#cbd5e1',3);const cart=(x,w,c,l,vel)=>{h.rect(X(x-w/2),ty-20,X(w)-X(0),46,c,6);h.t(l,X(x),ty+3,{c:'#fff',b:1,ltr:1});if(Math.abs(vel)>.01)h.arrow(X(x),ty-34,X(x)+vel*W*.025,ty-34,GR,3)};
  cart(s.x1,w1,CY,'A',s.v1);cart(s.x2,w2,MG,'B',s.v2);
  const ex=v.ty==='ex',pb=ex?0:v.m1*v.u1+v.m2*v.u2,kb=ex?0:.5*v.m1*v.u1**2+.5*v.m2*v.u2**2,pa=v.m1*s.v1+v.m2*s.v2,ka=.5*v.m1*s.v1**2+.5*v.m2*s.v2**2;
  const bars=[['p قبل',pb,CY],['p بعد',s.done?pa:null,CY],['Ek قبل',kb,OR],['Ek بعد',s.done?ka:null,OR]],mx=Math.max(1,...bars.map(b=>Math.abs(b[1]||0))),by=H*.82;h.line(W*.08,by,W*.92,by,h.ink,1);
  bars.forEach(([l,val,c],i)=>{const x=W*.14+i*W*.2;if(val!==null){const hh=val/mx*H*.2;h.rect(x,hh>0?by-hh:by,W*.1,Math.abs(hh),c,3);h.t(f(val,2),x+W*.05,hh>0?by-hh-10:by-hh+10,{s:11,ltr:1})}h.t(l,x+W*.05,by+14,{s:12})});
  a.R('p',f(pb,2)+' ← '+(s.done?f(pa,2):'?')+' kg m/s');a.R('k',f(kb,2)+' ← '+(s.done?f(ka,2):'?')+' J');a.R('v',s.done?'A: '+f(s.v1,2)+' m/s ، B: '+f(s.v2,2)+' m/s':'—')}});

def('circular',{t:'الحركة الدائرية والقوة المركزية',g:[11],d:'جسم مربوط بخيط يدور في دائرة أفقية بسرعة ثابتة. غيّر نصف القطر والسرعة والكتلة، ثم اقطع الخيط.',
 c:[{id:'r',type:'range',l:'نصف القطر r',min:.5,max:2,st:.1,v:1.2,u:'m'},{id:'v',type:'range',l:'السرعة v',min:1,max:6,st:.5,v:3,u:'m/s'},{id:'m',type:'range',l:'الكتلة m',min:.1,max:2,st:.1,v:.5,u:'kg'},{id:'cut',type:'btn',l:'اقطع الخيط'},{id:'rs',type:'btn',l:'إعادة',alt:1}],
 r:[['w','السرعة الزاوية ω = v / r'],['T','الزمن الدوري T = 2πr / v'],['a','التسارع المركزي a = v² / r'],['F','القوة المركزية F = m v² / r']],
 how:'السهم الأخضر: السرعة المتجهة (مماسية). السهم الأحمر: القوة المركزية نحو المركز. عند قطع الخيط يتحرك الجسم في خط مستقيم مماسي.',
 task:'ضاعف السرعة مع ثبات نصف القطر: كم مرة تتغير القوة المركزية؟ ثم ضاعف نصف القطر مع ثبات السرعة.',
 init(a){a.s={th:0,cut:0,p:null,u:null}},on(a,b){if(b==='rs')this.init(a);if(b==='cut'&&!a.s.cut)a.s.cut=1},
 draw(a,dt){const {h,W,H,v,s}=a;const cx=W/2,cy=H/2,sc=Math.min(W,H)*.42/2,R=v.r*sc,w=v.v/v.r;
  h.circ(cx,cy,R,null,'rgba(138,150,179,.5)',1.5);h.circ(cx,cy,5,NV);
  if(!s.cut){s.th+=w*dt;const x=cx+R*Math.cos(s.th),y=cy-R*Math.sin(s.th);h.line(cx,cy,x,y,GY,2);const tx=-Math.sin(s.th),ty=-Math.cos(s.th),vl=v.v*14;h.arrow(x,y,x+tx*vl,y+ty*vl,GR,3);const fl=Math.min(90,v.m*v.v**2/v.r*4+12);h.arrow(x,y,x+(cx-x)/R*fl,y+(cy-y)/R*fl,RD,3);h.circ(x,y,8+v.m*4,MG);s.p=[x,y];s.u=[tx*v.v*sc,ty*v.v*sc]}
  else{s.p[0]+=s.u[0]*dt*.5;s.p[1]+=s.u[1]*dt*.5;h.circ(s.p[0],s.p[1],8+v.m*4,MG);h.arrow(s.p[0],s.p[1],s.p[0]+s.u[0]/sc*14/1,s.p[1]+s.u[1]/sc*14,GR,3);h.t('لا قوة محصلة: حركة في خط مستقيم (قانون نيوتن الأول)',W/2,H*.08,{b:1,c:RD})}
  a.R('w',f(w,2)+' rad/s');a.R('T',f(P2*v.r/v.v,2)+' s');a.R('a',f(v.v**2/v.r,2)+' m/s²');a.R('F',f(v.m*v.v**2/v.r,2)+' N')}});

def('shm',{t:'الحركة التوافقية البسيطة',g:[11],d:'كتلة على زنبرك أفقي عديم الاحتكاك. راقب منحنيات الإزاحة والسرعة والتسارع، وتبادل طاقتي الحركة والوضع.',
 c:[{id:'m',type:'range',l:'الكتلة m',min:.2,max:2,st:.1,v:.5,u:'kg'},{id:'k',type:'range',l:'ثابت الزنبرك k',min:5,max:50,st:1,v:20,u:'N/m'},{id:'A',type:'range',l:'السعة x₀',min:2,max:10,st:1,v:8,u:'cm'},{id:'g',type:'sel',l:'المنحنيات',v:'all',o:[['all','الإزاحة والسرعة والتسارع'],['x','الإزاحة فقط'],['E','الطاقة مع الزمن']]}],
 r:[['T','الزمن الدوري T = 2π √(m/k)'],['w','التردد الزاوي ω'],['v','أقصى سرعة v₀ = ω x₀'],['a','أقصى تسارع a₀ = ω² x₀'],['E','الطاقة الكلية ½ m ω² x₀²']],
 how:'لاحظ: التسارع يعاكس الإزاحة دائمًا (a = −ω² x)، والسرعة أكبر ما يمكن عند موضع الاتزان.',
 task:'ضاعف السعة: هل يتغير الزمن الدوري؟ ثم اجعل الكتلة أربعة أمثالها ولاحظ الزمن الدوري.',
 init(a){a.s={t:0}},change(a){a.s.t=0},
 draw(a,dt){const {h,W,H,v,s}=a;s.t+=dt;const w=Math.sqrt(v.k/v.m),T=P2/w,x0=v.A/100,x=x0*Math.cos(w*s.t),vel=-w*x0*Math.sin(w*s.t),acc=-w*w*x;
  const yc=H*.2,eq=W*.5,sc=W*.35/0.1;h.rect(W*.04,yc-30,10,60,'#475569');h.line(W*.04,yc+26,W*.96,yc+26,GY,2);const mx=eq+x*sc;spring(h,W*.04+10,mx-22,yc,10,10,'#475569');h.rect(mx-22,yc-22,44,44,MG,5);h.line(eq,yc-38,eq,yc+30,GY,1,[3,3]);h.t('موضع الاتزان',eq,yc-46,{s:11,c:GY});
  if(Math.abs(vel)>.02*w*x0)h.arrow(mx,yc-32,mx+vel/(w*x0)*70,yc-32,GR,3);if(Math.abs(acc)>.02*w*w*x0)h.arrow(mx,yc+38,mx+acc/(w*w*x0)*70,yc+38,RD,3);
  const Ep=.5*v.k*x*x,Ek=.5*v.m*vel*vel,E=.5*v.k*x0*x0;const bx=W*.86,bb=H*.92,bh=H*.42;h.rect(bx,bb-Ek/E*bh,W*.04,Ek/E*bh,OR,3);h.rect(bx+W*.05,bb-Ep/E*bh,W*.04,Ep/E*bh,PU,3);h.t('Ek',bx+W*.02,bb+12,{s:11,ltr:1});h.t('Ep',bx+W*.07,bb+12,{s:11,ltr:1});
  const tw=Math.max(2*T,1),t0=Math.max(0,s.t-tw);const {X,Y}=h.axes(W*.07,H*.46,W*.74,H*.44,tw,1,'t (s)',v.g==='E'?'E':'x , v , a',v.g==='E'?0:-1);const pts=q=>{const p=[];for(let i=0;i<=200;i++){const tt=t0+i/200*Math.min(tw,s.t);p.push([tt-t0,q(tt)])}return p};
  if(v.g==='E'){h.curve(pts(tt=>Math.sin(w*tt)**2),X,Y,OR,2.5);h.curve(pts(tt=>Math.cos(w*tt)**2),X,Y,PU,2.5);h.curve(pts(()=>1),X,Y,GR,2)}else{h.curve(pts(tt=>Math.cos(w*tt)),X,Y,MG,2.5);if(v.g==='all'){h.curve(pts(tt=>-Math.sin(w*tt)),X,Y,GR,2);h.curve(pts(tt=>-Math.cos(w*tt)),X,Y,RD,2)}}
  a.R('T',f(T,3)+' s');a.R('w',f(w,2)+' rad/s');a.R('v',f(w*x0,3)+' m/s');a.R('a',f(w*w*x0,2)+' m/s²');a.R('E',f(E,4)+' J')}});

def('resonance',{t:'الاهتزازات المخمدة والقسرية والرنين',g:[11],d:'نظام مهتز تردده الطبيعي f₀ تدفعه قوة دورية. غيّر تردد الدافع ودرجة التخميد، وشاهد منحنى الرنين أو الاهتزاز الحر المخمد.',
 c:[{id:'m',type:'sel',l:'التجربة',v:'f',o:[['f','اهتزاز قسري ورنين'],['d','اهتزاز حر مخمد']]},{id:'f0',type:'range',l:'التردد الطبيعي f₀',min:.5,max:2,st:.1,v:1,u:'Hz'},{id:'fd',type:'range',l:'تردد الدافع',min:.1,max:3,st:.05,v:.6,u:'Hz'},{id:'dp',type:'sel',l:'التخميد',v:'l',o:[['l','خفيف'],['md','متوسط'],['c','حرج'],['o','زائد']]}],
 r:[['A','سعة الاهتزاز (نسبية)'],['s','الحالة']],
 how:'عند تساوي تردد الدافع مع التردد الطبيعي يمتص النظام أكبر طاقة ممكنة فتكون السعة عظمى. زيادة التخميد تخفض القمة وتجعلها أعرض.',
 task:'حرّك تردد الدافع ببطء نحو f₀ وسجّل السعة. ثم كرر مع تخميد متوسط. وفي الاهتزاز الحر: أي تخميد يعيد النظام إلى الاتزان أسرع دون اهتزاز؟',
 init(a){a.s={t:0}},change(a){a.s.t=0},
 draw(a,dt){const {h,W,H,v,s}=a;s.t+=dt;const G={l:.12,md:.5,c:2,o:4}[v.dp],w0=P2*v.f0;
  if(v.m==='d'){const g=G*w0,x=t=>{if(G<2){const wd=w0*Math.sqrt(1-G*G/4);return Math.exp(-g*t/2)*Math.cos(wd*t)}if(G===2)return (1+w0*t)*Math.exp(-w0*t);const r1=(-g+Math.sqrt(g*g-4*w0*w0))/2,r2=(-g-Math.sqrt(g*g-4*w0*w0))/2,B=-r1/(r2-r1),A=1-B;return A*Math.exp(r1*t)+B*Math.exp(r2*t)};
   const tw=6/v.f0,tt=s.t%(tw+1.5);const xv=x(Math.min(tt,tw));const yc=H*.2,eq=W*.5;h.rect(eq-2,8,4,10,'#475569');const sx=eq;spring2(h,sx,12,yc+xv*H*.12-16);h.rect(sx-20,yc+xv*H*.12-16,40,32,MG,5);
   const {X,Y}=h.axes(W*.08,H*.46,W*.84,H*.44,tw,1,'t (s)','x',-1);const p=[];for(let i=0;i<=300;i++){const t=i/300*Math.min(tt,tw);p.push([t,x(t)])}h.curve(p,X,Y,MG,2.5);
   if(G<2){const e=[];for(let i=0;i<=100;i++){const t=i/100*tw;e.push([t,Math.exp(-G*w0*t/2)])}h.curve(e,X,Y,GY,1)}
   a.R('A','تتناقص السعة مع الزمن');a.R('s',{l:'تخميد خفيف: تتناقص السعة تدريجيًا ويبقى الزمن الدوري ثابتًا',md:'تخميد متوسط: تتناقص السعة بسرعة',c:'تخميد حرج: يعود إلى الاتزان في أقل زمن دون اهتزاز',o:'تخميد زائد: يعود ببطء دون اهتزاز'}[v.dp]);return}
  const amp=(fd,g)=>{const w=P2*fd;return w0*w0/Math.sqrt((w0*w0-w*w)**2+(g*w0*w)**2)};const Am=amp(v.fd,G);const {X,Y}=h.axes(W*.08,H*.42,W*.56,H*.48,3,9,'f (Hz)','A',0);
  [['l',.12],['md',.5],['c',2]].forEach(([k,g])=>{const p=[];for(let i=1;i<=300;i++){const fd=i/100;p.push([fd,Math.min(9,amp(fd,g))])}h.curve(p,X,Y,k===v.dp?MG:'rgba(138,150,179,.6)',k===v.dp?3:1.5)});h.line(X(v.f0),Y(0),X(v.f0),Y(9),GY,1,[4,4]);h.dot(X(v.fd),Y(Math.min(9,Am)),OR,6);
  const yd=H*.1+.04*H*Math.sin(P2*v.fd*s.t),bx=W*.82;h.rect(bx-30,yd-6,60,8,'#475569',2);const ph=Math.atan2(G*w0*P2*v.fd,w0*w0-(P2*v.fd)**2);const yb=H*.5+clamp(Am,0,9)*H*.035*Math.sin(P2*v.fd*s.t-ph);spring2(h,bx,yd+2,yb-16);h.rect(bx-22,yb-16,44,32,MG,5);h.t('الدافع',bx,yd-16,{s:11});
  a.R('A',f(Am,2));a.R('s',Math.abs(v.fd-v.f0)<.06?'رنين! تردد الدافع = التردد الطبيعي ← سعة عظمى':v.fd<v.f0?'تردد الدافع أقل من التردد الطبيعي':'تردد الدافع أكبر من التردد الطبيعي')}});
function spring2(h,x,y1,y2){const n=10,pts=[];for(let i=0;i<=n*2;i++){const y=y1+(y2-y1)*i/(n*2);pts.push([x+(i===0||i===n*2?0:(i%2?-9:9)),y])}h.curve(pts,a=>a,b=>b,'#475569',2)}

def('gaslaw',{t:'قوانين الغازات: بويل وشارل وجاي لوساك',g:[11],d:'غاز مثالي في أسطوانة بمكبس. ثبّت متغيرًا وغيّر آخر، وسجّل القراءات لترسم العلاقة وتتحقق من القانون.',
 c:[{id:'law',type:'sel',l:'القانون',v:'b',o:[['b','بويل: درجة الحرارة ثابتة'],['c','شارل: الضغط ثابت'],['g','جاي لوساك: الحجم ثابت']]},{id:'V',type:'range',l:'الحجم V',min:5,max:50,st:1,v:25,u:'L'},{id:'T',type:'range',l:'درجة الحرارة T',min:100,max:600,st:10,v:300,u:'K'},{id:'n',type:'range',l:'كمية الغاز n',min:.5,max:3,st:.5,v:1,u:'mol'},{id:'rec',type:'btn',l:'سجّل القراءة'},{id:'clr',type:'btn',l:'امسح',alt:1}],
 r:[['p','الضغط p'],['vv','الحجم V'],['k','الكمية الثابتة'],['N','عدد الجزيئات N = n N_A']],
 how:'p V = n R T حيث R = 8.31 J mol⁻¹ K⁻¹. في قانون شارل يتحرك المكبس بحرية فيبقى الضغط 101 kPa. استخدم درجة الحرارة المطلقة (K) دائمًا.',
 task:'في قانون بويل: سجّل خمس قراءات بأحجام مختلفة. هل حاصل الضرب p V ثابت؟ وفي شارل: إلى أين يمتد خط V مع T عند V = 0؟',
 init(a){a.s={pts:[],ps:Array.from({length:60},()=>({x:Math.random(),y:Math.random(),a:Math.random()*P2}))}},change(a,k){if(k==='law'||k==='n')a.s.pts=[]},
 on(a,b){const st=this.state(a.v);if(b==='clr')a.s.pts=[];if(b==='rec'){const pt=a.v.law==='b'?[st.V,st.p]:a.v.law==='c'?[st.T,st.V]:[st.T,st.p];a.s.pts.push(pt)}},
 state(v){const R=8.314;let V=v.V,p;if(v.law==='c'){p=101.3;V=v.n*R*v.T/p}else p=v.n*R*v.T/V;return{V,p,T:v.T}},
 draw(a,dt){const {h,W,H,v,s}=a;const st=this.state(v),cx=W*.06,cw=W*.3,cb=H*.9,ch=H*.75,top=cb-ch*Math.min(1,st.V/60);
  h.rect(cx,H*.12,cw,ch+(cb-H*.12-ch),'rgba(59,130,246,.06)',4,h.ink);h.rect(cx+2,top-12,cw-4,12,'#475569',2);h.rect(cx+cw/2-5,H*.04,10,top-12-H*.04,'#94a3b8');
  const sp=.25*Math.sqrt(v.T/300),N=Math.round(v.n*20);s.ps.slice(0,N).forEach(p=>{p.x+=Math.cos(p.a)*sp*dt;p.y+=Math.sin(p.a)*sp*dt*(H*.75/(cb-top));if(p.x<0||p.x>1){p.a=Math.PI-p.a;p.x=clamp(p.x,0,1)}if(p.y<0||p.y>1){p.a=-p.a;p.y=clamp(p.y,0,1)}h.circ(cx+6+p.x*(cw-12),top+6+p.y*(cb-top-12),4,`hsl(${220-v.T/600*220},80%,50%)`)});
  const lw=v.law,xs=lw==='b'?60:600,ys=lw==='c'?160:Math.max(500,...s.pts.map(q=>q[1]))*1.05;const {X,Y}=h.axes(W*.47,H*.1,W*.48,H*.72,xs,ys,lw==='b'?'V (L)':'T (K)',lw==='c'?'V (L)':'p (kPa)');
  const th=[];for(let i=1;i<=200;i++){const q=i/200*xs;th.push([q,lw==='b'?Math.min(ys,v.n*8.314*v.T/q):lw==='c'?v.n*8.314*q/101.3:v.n*8.314*q/v.V])}h.curve(th,X,Y,'rgba(138,150,179,.6)',1.5);s.pts.forEach(q=>h.dot(X(q[0]),Y(Math.min(q[1],ys)),MG,5));
  const cur=lw==='b'?[st.V,st.p]:lw==='c'?[st.T,st.V]:[st.T,st.p];h.dot(X(cur[0]),Y(Math.min(cur[1],ys)),OR,6);
  a.R('p',f(st.p,1)+' kPa');a.R('vv',f(st.V,1)+' L');a.R('k',lw==='b'?'p V = '+f(st.p*st.V,0)+' J':lw==='c'?'V / T = '+f(st.V/st.T,4)+' L/K':'p / T = '+f(st.p/st.T,3)+' kPa/K');a.R('N',f(v.n*6.02e23,3))}});

/* =================== الصف الثاني عشر =================== */
def('doppler',{t:'تأثير دوبلر',g:[12],d:'مصدر صوت يتحرك نحو اليمين ويُصدر مقدمات موجات دائرية. قارن التردد الذي يسمعه مراقب أمام المصدر ومراقب خلفه.',
 c:[{id:'fs',type:'range',l:'تردد المصدر f_s',min:200,max:1000,st:10,v:500,u:'Hz'},{id:'vs',type:'range',l:'سرعة المصدر v_s',min:0,max:300,st:5,v:120,u:'m/s'},{id:'play',type:'btn',l:'استمع: أمام ثم خلف'}],
 r:[['a','التردد الملاحظ أمام المصدر f = f_s v / (v − v_s)'],['b','التردد الملاحظ خلف المصدر f = f_s v / (v + v_s)'],['l','الطول الموجي أمام / خلف']],
 how:'سرعة الصوت v = 340 m/s. تتزاحم مقدمات الموجات أمام المصدر المتحرك فيقل الطول الموجي ويزداد التردد.',
 task:'احسب التردد الملاحظ أمام المصدر عندما تكون سرعته 170 m/s. ماذا يحدث عندما تقترب سرعة المصدر من سرعة الصوت؟',
 init(a){a.s={t:0,x:0,wf:[],acc:0}},change(a){this.init(a)},
 on(a,b){if(b==='play'){const v=a.v,fa=v.fs*340/(340-v.vs),fb=v.fs*340/(340+v.vs);tone(fa,.7,.12);setTimeout(()=>tone(fb,.7,.12),850)}},
 draw(a,dt){const {h,W,H,v,s}=a;const c=W*.16,us=v.vs/340*c,per=.35*500/v.fs;s.t+=dt;s.acc+=dt;s.x+=us*dt;if(s.x>W*.8){s.x=0;s.wf=[]}const sx=W*.1+s.x,sy=H*.5;if(s.acc>=per){s.acc=0;s.wf.push([sx,s.t])}s.wf=s.wf.filter(w=>(s.t-w[1])*c<W*1.2);
  s.wf.forEach(([x,t0])=>{const r=(s.t-t0)*c;h.circ(x,sy,r,null,`rgba(18,164,217,${clamp(1-r/(W*.9),.1,.9)})`,2)});h.circ(sx,sy,10,MG);h.arrow(sx,sy-18,sx+20+us*.3,sy-18,GR,3);
  const ob=(x,l)=>{h.circ(x,sy+50,10,NV);h.rect(x-7,sy+60,14,26,NV,4);h.t(l,x,sy+100,{s:12})};ob(W*.95,'مراقب أمام المصدر');ob(W*.04,'مراقب خلفه');
  const fa=v.fs*340/(340-v.vs),fb=v.fs*340/(340+v.vs);a.R('a',f(fa,0)+' Hz');a.R('b',f(fb,0)+' Hz');a.R('l',f(340/fa,3)+' m / '+f(340/fb,3)+' m')}});

def('young',{t:'تجربة يونج ومحزوز الحيود',g:[12],d:'ضوء أحادي اللون يمر عبر شقين متقاربين أو عبر محزوز حيود. غيّر الطول الموجي والمسافات وراقب نمط الأهداب على الشاشة.',
 c:[{id:'m',type:'sel',l:'التجربة',v:'y',o:[['y','الشق المزدوج (يونج)'],['g','محزوز الحيود']]},{id:'lam',type:'range',l:'الطول الموجي λ',min:400,max:700,st:5,v:600,u:'nm'},{id:'a',type:'range',l:'المسافة بين الشقين a',min:.1,max:1,st:.05,v:.5,u:'mm'},{id:'D',type:'range',l:'البعد عن الشاشة D',min:.5,max:3,st:.1,v:1.5,u:'m'},{id:'N',type:'range',l:'خطوط المحزوز لكل mm',min:100,max:800,st:50,v:300}],
 r:[['x','المسافة بين هدبين x = λ D / a'],['t','زوايا الرتب (المحزوز) d sin θ = n λ'],['n','أعلى رتبة ممكنة']],
 how:'في الشق المزدوج: المقياس الرأسي على الشاشة من −15 mm إلى +15 mm. وفي المحزوز تُرسم الأشعة الخارجة عند زوايا الرتب.',
 task:'غيّر لون الضوء من الأحمر إلى البنفسجي: هل تتقارب الأهداب أم تتباعد؟ وفي المحزوز: لماذا يقل عدد الرتب كلما زاد عدد الخطوط لكل mm؟',
 init(a){a.s={}},
 draw(a,dt){const {h,W,H,v}=a;const lam=v.lam*1e-9,col=wl(v.lam),cy=H/2;h.rect(W*.02,cy-10,W*.08,20,'#334155',4);h.line(W*.1,cy,W*.22,cy,col,4);
  if(v.m==='y'){const a_=v.a*1e-3,x=lam*v.D/a_*1e3;const sx=W*.22,scx=W*.62;h.rect(sx-3,H*.08,6,H*.84,'#334155');h.rect(sx-3,cy-14,6,4,'#fff');h.rect(sx-3,cy+10,6,4,'#fff');
   for(let i=-6;i<=6;i++){const y=cy+i*(x/15)*(H*.42);if(Math.abs(y-cy)<H*.42){h.line(sx,cy-12,scx,y,wl(v.lam,.25),1);h.line(sx,cy+12,scx,y,wl(v.lam,.25),1)}}
   const sw=W*.06;for(let j=0;j<=200;j++){const ym=-15+j*.15,I=Math.cos(Math.PI*ym/x)**2,yy=cy+ym/15*H*.42;h.rect(scx,yy,sw,H*.42/100+1,wl(v.lam,I))}h.line(scx+sw,H*.08,scx+sw,H*.92,GY,1);
   const pts=[];for(let j=0;j<=300;j++){const ym=-15+j*.1;pts.push([scx+sw+8+Math.cos(Math.PI*ym/x)**2*W*.2,cy+ym/15*H*.42])}h.curve(pts,q=>q,q=>q,col,2);
   h.line(scx-14,cy,scx-14,cy+x/15*H*.42,MG,2);h.t('x',scx-24,cy+x/30*H*.42,{c:MG,b:1,ltr:1});h.t('D = '+v.D+' m',(sx+scx)/2,H*.95,{s:12,ltr:1});
   a.R('x',f(x,2)+' mm');a.R('t','—');a.R('n','—');return}
  const d=1e-3/v.N,nmax=Math.floor(d/lam);const gx=W*.25,L=W*.6;h.rect(gx-3,H*.06,6,H*.88,'#334155');const ang=[];
  for(let n=-nmax;n<=nmax;n++){const th=Math.asin(n*lam/d);ang.push(th);const ex=gx+L*Math.cos(th),ey=cy-L*Math.sin(th);h.line(gx,cy,ex,ey,wl(v.lam,n?0.9:1),n?2:3);h.circ(ex,ey,6,col);h.t('n = '+n,ex+(n?18:22),ey,{s:11,ltr:1})}
  a.R('x','—');a.R('t',nmax?'θ₁ = '+f(Math.asin(lam/d)*180/Math.PI,1)+'°'+(nmax>1?' ، θ₂ = '+f(Math.asin(2*lam/d)*180/Math.PI,1)+'°':''):'لا توجد رتبة أولى');a.R('n',String(nmax)+' (d / λ = '+f(d/lam,2)+')')}});

def('standing',{t:'الموجات المستقرة في وتر وعمود هواء',g:[12],d:'موجتان متساويتان في التردد تنتقلان باتجاهين متعاكسين فتكوّنان موجة مستقرة بعقد وبطون. غيّر النمط وطول الوتر.',
 c:[{id:'m',type:'sel',l:'النظام',v:'s',o:[['s','وتر مشدود من طرفيه'],['p','أنبوب مغلق من طرف واحد']]},{id:'n',type:'range',l:'رقم النمط',min:1,max:6,st:1,v:2},{id:'L',type:'range',l:'الطول L',min:.3,max:2,st:.05,v:1.2,u:'m'},{id:'vw',type:'range',l:'سرعة الموجة v',min:50,max:400,st:10,v:120,u:'m/s'},{id:'cp',type:'sel',l:'الموجتان المكوّنتان',v:'n',o:[['n','إخفاء'],['y','إظهار']]}],
 r:[['l','الطول الموجي λ'],['f','التردد f = v / λ'],['d','المسافة بين عقدتين متجاورتين'],['c','العقد / البطون']],
 how:'في الأنبوب المغلق: عقدة عند الطرف المغلق وبطن عند المفتوح، فلا تتكون إلا الأنماط الفردية (L = λ/4 ، 3λ/4 ، ...). المنحنى يمثل إزاحة جزيئات الهواء.',
 task:'في الوتر: ما العلاقة بين عدد البطون والطول الموجي؟ وفي الأنبوب: احسب تردد أقصر عمود هواء يحدث رنينًا مع v = 340 m/s.',
 init(a){a.s={t:0}},
 draw(a,dt){const {h,W,H,v,s}=a;s.t+=dt;const pipe=v.m==='p',lam=pipe?4*v.L/(2*v.n-1):2*v.L/v.n,fr=v.vw/lam;const x0=W*.08,x1=W*.92,cy=H*.45,Ap=H*.16,k=P2/lam,w=P2*.6,X=m=>x0+m/v.L*(x1-x0);
  if(pipe){h.rect(x0,cy-Ap-20,x1-x0,2*Ap+40,'rgba(59,130,246,.06)');h.line(x0,cy-Ap-20,x1,cy-Ap-20,h.ink,3);h.line(x0,cy+Ap+20,x1,cy+Ap+20,h.ink,3);h.line(x0,cy-Ap-20,x0,cy+Ap+20,h.ink,5)}else{h.rect(x0-8,cy-30,8,60,'#475569');h.rect(x1,cy-30,8,60,'#475569')}
  const y=(m,t)=>pipe?Ap*Math.sin(k*m)*Math.cos(w*t):Ap*Math.sin(k*m)*Math.cos(w*t);const env=[],env2=[],cur=[];for(let i=0;i<=300;i++){const m=i/300*v.L;env.push([X(m),cy-Ap*Math.sin(k*m)]);env2.push([X(m),cy+Ap*Math.sin(k*m)]);cur.push([X(m),cy-y(m,s.t)])}
  h.curve(env,q=>q,q=>q,'rgba(138,150,179,.6)',1);h.curve(env2,q=>q,q=>q,'rgba(138,150,179,.6)',1);
  if(v.cp==='y'){const c1=[],c2=[];for(let i=0;i<=300;i++){const m=i/300*v.L;c1.push([X(m),cy-Ap/2*Math.sin(k*m-w*s.t)]);c2.push([X(m),cy-Ap/2*Math.sin(k*m+w*s.t)])}h.curve(c1,q=>q,q=>q,'rgba(242,156,31,.8)',1.5);h.curve(c2,q=>q,q=>q,'rgba(124,58,237,.8)',1.5)}
  h.curve(cur,q=>q,q=>q,MG,3);let nN=0,nA=0;for(let j=0;j<=12;j++){const mn=j*lam/2;if(mn<=v.L+1e-6){nN++;h.t('N',X(mn),cy+Ap+(pipe?38:30),{b:1,c:NV,ltr:1});h.circ(X(mn),cy,4,NV)}const ma=lam/4+j*lam/2;if(ma<=v.L+1e-6){nA++;h.t('A',X(ma),cy-Ap-(pipe?38:30),{b:1,c:MG,ltr:1})}}
  a.R('l',f(lam,3)+' m');a.R('f',f(fr,1)+' Hz');a.R('d',f(lam/2,3)+' m');a.R('c',nN+' عقد / '+nA+' بطون')}});

const MET={cs:['سيزيوم',2.1],na:['صوديوم',2.3],zn:['خارصين',4.3],cu:['نحاس',4.7]};
def('photo',{t:'التأثير الكهروضوئي وطول موجة دي بروي',g:[12],d:'أسقط فوتونات على سطح فلز وراقب الإلكترونات المتحررة وطاقتها، أو عجّل إلكترونات نحو شريحة جرافيت لترى حلقات الحيود.',
 c:[{id:'m',type:'sel',l:'التجربة',v:'p',o:[['p','التأثير الكهروضوئي'],['b','حيود الإلكترونات (دي بروي)']]},{id:'mt',type:'sel',l:'الفلز',v:'na',o:Object.entries(MET).map(([k,q])=>[k,q[0]+' Φ = '+q[1]+' eV'])},{id:'lam',type:'range',l:'الطول الموجي للضوء λ',min:150,max:700,st:5,v:400,u:'nm'},{id:'I',type:'range',l:'شدة الضوء',min:0,max:10,st:1,v:5},{id:'V',type:'range',l:'جهد تعجيل الإلكترونات',min:1,max:10,st:.5,v:4,u:'kV'}],
 r:[['E','طاقة الفوتون E = h c / λ'],['K','الطاقة الحركية القصوى KE = E − Φ'],['f0','تردد العتبة f₀ = Φ / h ، وطول موجة العتبة'],['b','طول موجة دي بروي λ = h / p']],
 how:'زيادة الشدة تزيد عدد الإلكترونات فقط، أما زيادة التردد (تقصير الطول الموجي) فتزيد طاقتها. أسفل اليسار: تمثيل KE_max مع التردد (الميل = h).',
 task:'أوجد أطول طول موجي يحرر إلكترونات من الصوديوم. ثم ارفع الشدة إلى أقصاها بضوء أحمر: هل تتحرر إلكترونات؟',
 init(a){a.s={ph:[],el:[],acc:0}},change(a){a.s.ph=[];a.s.el=[]},
 draw(a,dt){const {h,W,H,v,s}=a;const h_=6.63e-34,c=3e8,e=1.6e-19;
  if(v.m==='b'){const p=Math.sqrt(2*9.11e-31*e*v.V*1e3),lb=h_/p;h.rect(W*.04,H*.45,W*.1,H*.1,'#334155',4);h.t('مدفع إلكترونات',W*.09,H*.4,{s:11});const gx=W*.45;h.rect(gx-3,H*.38,6,H*.24,'#111827');h.t('جرافيت',gx,H*.34,{s:11});
   for(let i=0;i<6;i++){const x=W*.15+((now()*120+i*40)%(gx-W*.15));h.circ(x,H/2,3,CY)}const sx=W*.8;h.circ(sx,H/2,H*.38,'#052e16');const r=lb*1e12*H*.0085;[1,1.73].forEach(k=>h.circ(sx,H/2,r*k,null,'rgba(74,222,128,.85)',3));h.circ(sx,H/2,5,'#4ade80');
   a.R('E','—');a.R('K','KE = eV = '+f(v.V,1)+' keV');a.R('f0','الإلكترون معجل بفرق جهد '+v.V+' kV');a.R('b',f(lb*1e12,2)+' pm ← الحلقات تصغر بزيادة الجهد');return}
  const Phi=MET[v.mt][1],E=h_*c/(v.lam*1e-9)/e,K=E-Phi,f0=Phi*e/h_,col=v.lam>=380&&v.lam<=700?wl(v.lam):v.lam<380?PU:RD;const px=W*.12,py=H*.12,ph_=H*.42;h.rect(px,py,14,ph_,'#94a3b8',3);h.t(MET[v.mt][0],px+7,py-10,{s:12});
  s.acc+=dt;if(v.I&&s.acc>.5/v.I){s.acc=0;s.ph.push({x:W*.55,y:py+Math.random()*ph_});}s.ph.forEach(q=>{q.x-=W*.5*dt;wavy(h,q.x,q.y-12,q.x+24,q.y+12-24,col,6);if(q.x<=px+14){q.dead=1;if(K>0)s.el.push({x:px+16,y:q.y,vx:Math.sqrt(K)*W*.12*(.4+.6*Math.random()),vy:(Math.random()-.5)*40})}});s.ph=s.ph.filter(q=>!q.dead);
  s.el.forEach(q=>{q.x+=q.vx*dt;q.y+=q.vy*dt;h.circ(q.x,q.y,4,CY)});s.el=s.el.filter(q=>q.x<W*.62);
  const {X,Y}=h.axes(W*.66,H*.12,W*.3,H*.6,2e15,6,'f (Hz)','KE (eV)',0);const p=[];for(let i=0;i<=100;i++){const fr=f0+(2e15-f0)*i/100;p.push([fr,(h_*fr)/e-Phi])}h.curve(p,X,Y,MG,2);const fr=c/(v.lam*1e-9);if(K>0)h.dot(X(fr),Y(K),OR,6);else h.dot(X(Math.min(fr,2e15)),Y(0),GY,6);
  a.R('E',f(E,2)+' eV');a.R('K',K>0?f(K,2)+' eV':'لا تتحرر إلكترونات (E < Φ)');a.R('f0',f(f0,3)+' Hz ، λ₀ = '+f(h_*c/(Phi*e)*1e9,0)+' nm');a.R('b','—')}});

def('spectra',{t:'مستويات الطاقة والأطياف الخطية (ذرة الهيدروجين)',g:[12],d:'اختر انتقالًا للإلكترون بين مستويين للطاقة في ذرة الهيدروجين، واحسب طاقة الفوتون المنبعث أو الممتص وموقع خطه في الطيف.',
 c:[{id:'up',type:'range',l:'المستوى الأعلى',min:2,max:6,st:1,v:3},{id:'lo',type:'range',l:'المستوى الأدنى',min:1,max:5,st:1,v:2},{id:'m',type:'sel',l:'نوع الطيف',v:'e',o:[['e','طيف انبعاث خطي'],['a','طيف امتصاص خطي']]}],
 r:[['E','طاقة الفوتون h f = E₁ − E₂'],['l','الطول الموجي λ = h c / ΔE'],['z','المنطقة']],
 how:'مستويات طاقة الهيدروجين: Eₙ = −13.6 / n² eV. الخطوط المرئية (سلسلة بالمر) تنتج من الانتقالات إلى المستوى n = 2.',
 task:'أي انتقال يعطي الخط الأحمر 656 nm؟ ولماذا تقع خطوط الامتصاص لعنصر عند الأطوال الموجية نفسها لخطوط انبعاثه؟',
 init(a){a.s={t:0}},
 draw(a,dt){const {h,W,H,v,s}=a;s.t+=dt;let up=v.up,lo=v.lo;if(lo>=up)lo=up-1;const En=n=>-13.6/n/n,dE=En(up)-En(lo),lam=1240/dE;const lx=W*.06,lw=W*.36,Y=E=>H*.06+(E/-14)*H*.62;
  for(let n=1;n<=6;n++){h.line(lx,Y(En(n)),lx+lw,Y(En(n)),n===up||n===lo?MG:GY,n===up||n===lo?3:1.5);h.t('n='+n+'  '+f(En(n),2)+' eV',lx+lw+4,Y(En(n)),{s:11,a:'start',ltr:1})}
  const ax=lx+lw*.5,em=v.m==='e';if(em)h.arrow(ax,Y(En(up)),ax,Y(En(lo)),OR,4);else h.arrow(ax,Y(En(lo)),ax,Y(En(up)),OR,4);const col=lam>=380&&lam<=750?wl(lam):lam<380?PU:RD;const pp=(s.t*.6)%1;if(em)wavy(h,ax+10+pp*lw*.4,Y(En(lo))-20,ax+40+pp*lw*.4,Y(En(lo))-40,col,6);else wavy(h,ax-50+pp*40,Y(En(lo))+10,ax-20+pp*40,Y(En(lo))-10,col,6);
  const sx=W*.05,sw=W*.9,sy=H*.8,sh=H*.1,L2X=l=>sx+(l-380)/(750-380)*sw;if(em)h.rect(sx,sy,sw,sh,'#0b0b12',3);else for(let i=0;i<120;i++)h.rect(sx+sw*i/120,sy,sw/120+1,sh,wl(380+370*i/120));
  [656.3,486.1,434.0,410.2].forEach(l=>h.rect(L2X(l)-1.5,sy,3,sh,em?wl(l):'#000'));if(lam>=380&&lam<=750){h.rect(L2X(lam)-3,sy-8,6,sh+16,null,0,MG)}h.t('380 nm',sx,sy+sh+12,{s:10,ltr:1});h.t('750 nm',sx+sw,sy+sh+12,{s:10,ltr:1});
  a.R('E',f(dE,3)+' eV = '+f(dE*1.6e-19,3)+' J');a.R('l',f(lam,1)+' nm');a.R('z',lam<380?'فوق بنفسجية (غير مرئي)':lam>750?'تحت حمراء (غير مرئي)':'ضوء مرئي')}});

const NUC=[[2,'H-2',1.112],[3,'H-3',2.827],[4,'He-4',7.074],[6,'Li-6',5.332],[7,'Li-7',5.606],[9,'Be-9',6.463],[12,'C-12',7.680],[16,'O-16',7.976],[20,'Ne-20',8.032],[24,'Mg-24',8.261],[28,'Si-28',8.448],[40,'Ca-40',8.551],[56,'Fe-56',8.790],[62,'Ni-62',8.795],[92,'Kr-92',8.513],[120,'Sn-120',8.505],[141,'Ba-141',8.326],[208,'Pb-208',7.868],[235,'U-235',7.591],[238,'U-238',7.570]];
def('binding',{t:'طاقة الربط النووي لكل نيوكليون',g:[12],d:'اختر نواة لتقرأ طاقة الربط لكل نيوكليون من المنحنى، ثم احسب الطاقة المنبعثة في الانشطار والاندماج.',
 c:[{id:'nu',type:'sel',l:'النواة',v:'Fe-56',o:NUC.map(q=>[q[1],q[1]])},{id:'fis',type:'btn',l:'انشطار اليورانيوم-235'},{id:'fus',type:'btn',l:'اندماج H-2 و H-3',alt:1}],
 r:[['b','طاقة الربط لكل نيوكليون'],['B','طاقة الربط الكلية'],['m','نقص الكتلة Δm = E / c²'],['r','الطاقة المنبعثة']],
 how:'1 u يكافئ 931.5 MeV. الأنوية القريبة من الحديد-56 هي الأكثر استقرارًا، لذلك تنطلق طاقة عند انشطار الأنوية الثقيلة أو اندماج الأنوية الخفيفة.',
 task:'احسب طاقة الربط الكلية لنواة الهيليوم-4، ثم تحقق من الطاقة المنبعثة في تفاعل الاندماج: ²H + ³H → ⁴He + n.',
 init(a){a.s={show:'',t:0}},on(a,b){a.s.show=b;a.s.t=0},
 draw(a,dt){const {h,W,H,v,s}=a;s.t+=dt;const q=NUC.find(n=>n[1]===v.nu)||NUC[12];const {X,Y}=h.axes(W*.08,H*.08,W*.86,H*.56,240,9,'A','BE / A (MeV)');
  h.curve(NUC.map(n=>[n[0],n[2]]),X,Y,CY,2.5);NUC.forEach(n=>h.dot(X(n[0]),Y(n[2]),n===q?MG:GY,n===q?7:3.5));h.t(q[1],X(q[0]),Y(q[2])-16,{b:1,c:MG,ltr:1});
  h.arrow(X(8),Y(5.2),X(45),Y(7.4),GR,2);h.t('اندماج',X(30),Y(5.4),{c:GR,b:1,s:12});h.arrow(X(230),Y(6.9),X(130),Y(7.9),OR,2);h.t('انشطار',X(190),Y(6.6),{c:OR,b:1,s:12});
  const BE=q[0]*q[2];let rel='—';const yb=H*.8;
  if(s.show==='fis'){const u=235*7.591,p=141*8.326+92*8.513;rel=f(p-u,0)+' MeV';h.t('²³⁵U + n → ¹⁴¹Ba + ⁹²Kr + 3n',W/2,yb,{b:1,ltr:1});h.t('الطاقة = ('+f(p,0)+' − '+f(u,0)+') = '+rel,W/2,yb+24,{s:13,c:OR})}
  if(s.show==='fus'){rel='17.6 MeV';h.t('²H + ³H → ⁴He + n',W/2,yb,{b:1,ltr:1});h.t('الطاقة = 28.30 − (2.22 + 8.48) ≈ 17.6 MeV',W/2,yb+24,{s:13,c:GR})}
  a.R('b',f(q[2],3)+' MeV');a.R('B',f(BE,1)+' MeV');a.R('m',f(BE/931.5,4)+' u');a.R('r',rel)}});
})();
