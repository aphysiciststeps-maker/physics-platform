/* منصة «فيزيائي» — العروض المصوّرة: صورة واقعية لكل درس ورسم علمي لكل فكرة. تصميم وإعداد: المعلم سليمان بن سالم العامري © 2026
   DECK[الدرس] = {img صورة الغلاف والواقع، figs رسوم بترتيب أفكار الملخص (l.p)، eq شرح رموز المعادلات، recap بطاقات الخلاصة}
   الدروس التي ليس لها مدخل هنا تبقى على العرض السابق. */
(function(){
const K={pos:'#e11d48',posL:'#ffe4e6',neg:'#2563eb',negL:'#dbeafe',neu:'#94a3b8',ink:'#0f172a',mute:'#64748b',line:'#cbd5e1',amb:'#f59e0b',ambL:'#fef3c7',grn:'#16a34a',grnL:'#dcfce7',cu:'#c2410c',cuL:'#fdba74',pl:'#f1f5f9'};
const f=n=>+(+n).toFixed(1);
const AR=/[\u0600-\u06FF]/;
const SV=(b,vb='0 0 480 300')=>`<svg viewBox="${vb}" class="ill dk-svg" role="img" xmlns="http://www.w3.org/2000/svg" font-family="Cairo,Tahoma,sans-serif"><defs><radialGradient id="gP"><stop offset="0" stop-color="#fb7185"/><stop offset="1" stop-color="${K.pos}"/></radialGradient><radialGradient id="gN"><stop offset="0" stop-color="#60a5fa"/><stop offset="1" stop-color="${K.neg}"/></radialGradient><radialGradient id="gZ"><stop offset="0" stop-color="#e2e8f0"/><stop offset="1" stop-color="${K.neu}"/></radialGradient><linearGradient id="gRod" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e2e8f0"/><stop offset="1" stop-color="#94a3b8"/></linearGradient><linearGradient id="gCu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fed7aa"/><stop offset=".5" stop-color="#ea580c"/><stop offset="1" stop-color="#9a3412"/></linearGradient><radialGradient id="gHalo"><stop offset="0" stop-color="${K.pos}" stop-opacity=".28"/><stop offset="1" stop-color="${K.pos}" stop-opacity="0"/></radialGradient></defs>${b}</svg>`;
/* نص: العربي من اليمين، والمقادير من اليسار */
const T=(x,y,t,o={})=>{const rtl=AR.test(t)&&!o.ltr,a=o.a||'middle';const an=rtl&&a!=='middle'?(a==='start'?'end':'start'):a;
 return `<text x="${f(x)}" y="${f(y)}" direction="${rtl?'rtl':'ltr'}" unicode-bidi="embed" text-anchor="${an}" font-size="${o.s||15}" font-weight="${o.w||700}" fill="${o.c||K.ink}"${o.it?' font-style="italic"':''}${o.op!=null?` opacity="${o.op}"`:''}>${t}</text>`};
const ARW=(x1,y1,x2,y2,c=K.ink,w=3,ex='')=>{const a=Math.atan2(y2-y1,x2-x1),h=5+w*2,s=3+w*1.1,bx=x2-h*Math.cos(a),by=y2-h*Math.sin(a);
 return `<g${ex}><line x1="${f(x1)}" y1="${f(y1)}" x2="${f(bx)}" y2="${f(by)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${f(x2)},${f(y2)} ${f(bx+s*Math.sin(a))},${f(by-s*Math.cos(a))} ${f(bx-s*Math.sin(a))},${f(by+s*Math.cos(a))}" fill="${c}"/></g>`};
/* جسيمات */
const sg=(x,y,r,s)=>T(x,y+r*.38,s,{s:r*1.15,c:'#fff',w:800,ltr:1});
const P=(x,y,r=11)=>`<g><circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="url(#gP)"/>${sg(x,y,r,'+')}</g>`;
const E=(x,y,r=8)=>`<g><circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="url(#gN)"/>${sg(x,y,r,'−')}</g>`;
const Nn=(x,y,r=11)=>`<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="url(#gZ)"/>`;
const ms=(x,y,s='−',c=K.neg,z=18)=>T(x,y,s,{s:z,c,w:900,ltr:1});
const an=(at,v,d,ex='')=>`<animate attributeName="${at}" values="${v}" dur="${d}s" repeatCount="indefinite"${ex}/>`;
const tr=(t,v,d,ex='')=>`<animateTransform attributeName="transform" type="${t}" values="${v}" dur="${d}s" repeatCount="indefinite"${ex}/>`;
const mv=(path,d,b=0)=>`<animateMotion dur="${d}s" begin="${b}s" repeatCount="indefinite" path="${path}"/>`;
const pill=(x,y,w,h,fill,st)=>`<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${f(Math.min(h/2,14))}" fill="${fill}"${st?` stroke="${st}" stroke-width="2"`:''}/>`;
const tag=(x,y,t,c=K.ink,bg='#fff',s=13)=>{const w=t.replace(/<[^>]+>/g,'').length*s*.55+18;return `<g>${pill(x-w/2,y-s-3,w,s+12,bg,c+'55')}${T(x,y+1,t,{s,c})}</g>`};
const ground=(x,y,w=40)=>`<g stroke="${K.ink}" stroke-width="3" stroke-linecap="round"><line x1="${x}" y1="${y-16}" x2="${x}" y2="${y}"/><line x1="${x-w/2}" y1="${y}" x2="${x+w/2}" y2="${y}"/><line x1="${x-w/3}" y1="${y+7}" x2="${x+w/3}" y2="${y+7}"/><line x1="${x-w/6}" y1="${y+14}" x2="${x+w/6}" y2="${y+14}"/></g>`;
const rod=(x,y,w,h=26,fill='url(#gRod)')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${h/2}" fill="${fill}" stroke="#64748b" stroke-width="1.5"/>`;
/* خطوط مجال شعاعية */
const radial=(cx,cy,r0,r1,n,out,c,w=2.4,rot=0)=>Array.from({length:n},(_,i)=>{const a=rot+i*2*Math.PI/n,c0=Math.cos(a),s0=Math.sin(a);const [x1,y1,x2,y2]=out?[cx+c0*r0,cy+s0*r0,cx+c0*r1,cy+s0*r1]:[cx+c0*r1,cy+s0*r1,cx+c0*r0,cy+s0*r0];return ARW(x1,y1,x2,y2,c,w)}).join('');

const D={};
/* ===================== الصف العاشر – الوحدة الأولى: الشحنة الكهربائية ===================== */
/* ١-١ الكهرباء الساكنة */
const atom=()=>{const cx=240,cy=140;let s=`<circle cx="${cx}" cy="${cy}" r="120" fill="#eff6ff"/>`;
 const orb=[[110,40,0],[110,40,60],[110,40,120]];
 orb.forEach(([rx,ry,a],i)=>{s+=`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" transform="rotate(${a} ${cx} ${cy})" fill="none" stroke="#93c5fd" stroke-width="2"/>`;
  const p=`M${cx+rx},${cy} A${rx},${ry} 0 1,1 ${cx-rx},${cy} A${rx},${ry} 0 1,1 ${cx+rx},${cy}`;
  s+=`<g transform="rotate(${a} ${cx} ${cy})"><g>${E(0,0,9)}${mv(p,4+i*.8,-i)}</g></g>`});
 const nuc=[[0,0,'p'],[-11,-9,'n'],[11,-8,'p'],[-10,10,'p'],[10,10,'n'],[0,-17,'n'],[1,17,'n']];
 nuc.forEach(([dx,dy,t])=>s+=t==='p'?P(cx+dx,cy+dy,10):Nn(cx+dx,cy+dy,10));
 s+=ARW(372,64,cx+16,cy-6,K.pos,2)+tag(408,58,'بروتون موجب',K.pos,K.posL)+ARW(98,72,cx-14,cy-16,K.mute,2)+tag(72,64,'نيوترون متعادل',K.mute,'#f1f5f9')+ARW(380,236,330,186,K.neg,2)+tag(414,250,'إلكترون سالب',K.neg,K.negL);
 return SV(s+T(240,290,'نموذج مبسّط للذرة: نواة في الوسط وإلكترونات حولها',{s:14,c:K.mute}))};
const balance=()=>{let s;
 s=`<g>${tr('rotate','-2 240 170;2 240 170;-2 240 170',4)}<rect x="60" y="164" width="360" height="10" rx="5" fill="#475569"/>`+
  [0,1,2,3].map(i=>P(80+(i%2)*26,146-Math.floor(i/2)*24,11)).join('')+[0,1,2,3].map(i=>E(374+(i%2)*26,146-Math.floor(i/2)*24,10)).join('')+'</g>';
 s+=`<path d="M240 174 l-26 70 h52z" fill="#64748b"/>`;
 s+=tag(93,96,'٤ بروتونات',K.pos,K.posL)+tag(387,96,'٤ إلكترونات',K.neg,K.negL);
 s+=`<rect x="120" y="252" width="240" height="36" rx="18" fill="${K.grnL}" stroke="${K.grn}" stroke-width="2"/>`+T(240,276,'٤ موجبة و٤ سالبة: ذرة متعادلة',{s:15,c:K.grn});
 return SV(s)};
const forces=()=>{let s='';const row=(y,a,b,rep,lab,col)=>{const push=rep?-1:1;const x1=150,x2=330;
  const ga=`<g>${a==='+'?P(x1,y,16):E(x1,y,15)}${tr('translate',`0 0;${push*-8} 0;0 0`,1.6)}</g>`,gb=`<g>${b==='+'?P(x2,y,16):E(x2,y,15)}${tr('translate',`0 0;${push*8} 0;0 0`,1.6)}</g>`;
  const ar=rep?ARW(x1-22,y,x1-70,y,col,3)+ARW(x2+22,y,x2+70,y,col,3):ARW(x1+22,y,x1+62,y,col,3)+ARW(x2-22,y,x2-62,y,col,3);
  return `<rect x="30" y="${y-34}" width="420" height="68" rx="18" fill="${rep?'#fff1f2':'#f0fdf4'}"/>`+ga+gb+ar+T(452-12,y+5,lab,{s:16,c:col,a:'end'})};
 s+=row(56,'+','+',1,'تنافر',K.pos)+row(146,'−','−',1,'تنافر',K.pos)+row(236,'+','−',0,'تجاذب',K.grn);
 return SV(s.replace(/x="440" y="(\d+)" direction="rtl"/g,'x="70" y="$1" direction="rtl"'))};
const paper=()=>{let s=`<rect x="120" y="26" width="240" height="40" rx="10" fill="#334155"/>`+Array.from({length:9},(_,i)=>`<rect x="${132+i*25}" y="66" width="8" height="26" rx="3" fill="#334155"/>`).join('');
 s+=Array.from({length:8},(_,i)=>ms(150+i*26,52,'−','#93c5fd',20)).join('');
 const bits=[[150,236,-8],[215,250,6],[282,232,-4],[338,248,10]];
 bits.forEach(([x,y,r],i)=>{s+=`<g><g transform="rotate(${r} ${x} ${y})"><rect x="${x-24}" y="${y-16}" width="48" height="32" rx="3" fill="#fff" stroke="#cbd5e1" stroke-width="1.5"/>${ms(x-10,y-1,'+',K.pos,16)}${ms(x+10,y-1,'+',K.pos,16)}${ms(x-10,y+14,'−',K.neg,16)}${ms(x+10,y+14,'−',K.neg,16)}</g>${tr('translate',`0 0;0 ${-(40+i*8)};0 ${-(40+i*8)};0 0`,3.2,` keyTimes="0;.45;.7;1" begin="${i*.25}s"`)}</g>`});
 s+=tag(240,126,'مشط مشحون بشحنة سالبة',K.neg,K.negL,13)+tag(240,288,'في الورقة: الموجبة تقترب والسالبة تبتعد',K.ink,'#f8fafc',13);
 return SV(s)};
const coulomb=()=>{let s=`<rect x="20" y="30" width="200" height="200" rx="22" fill="${K.ambL}" stroke="${K.amb}" stroke-width="2"/>`;
 for(let i=0;i<10;i++)for(let j=0;j<10;j++)s+=`<circle cx="${42+i*17.6}" cy="${52+j*17.6}" r="4.5" fill="${K.neg}" opacity="${.35+((i+j)%3)*.2}"/>`;
 s+=T(120,256,'1 C ≈ 6.25×10¹⁸',{s:16,c:'#92400e',ltr:1})+T(120,276,'إلكترون',{s:14,c:'#92400e'});
 s+=`<rect x="262" y="70" width="196" height="120" rx="22" fill="${K.negL}" stroke="${K.neg}" stroke-width="2"/>`+E(360,112,20)+T(360,168,'e = 1.6×10⁻¹⁹ C',{s:17,c:K.neg,ltr:1});
 s+=T(360,224,'شحنة إلكترون واحد',{s:15,c:K.mute})+T(120,22,'كولوم واحد من الشحنة',{s:14,c:K.mute})+ARW(234,130,256,130,K.ink,2);
 return SV(s)};
const staticVsCurrent=()=>{let s=`<line x1="240" y1="20" x2="240" y2="280" stroke="${K.line}" stroke-dasharray="6 6" stroke-width="2"/>`;
 s+=`<ellipse cx="120" cy="120" rx="66" ry="80" fill="#fda4af"/><path d="M120 200 l-8 14 h16z" fill="#fb7185"/><path d="M120 214 q-12 30 6 60" stroke="#94a3b8" stroke-width="2" fill="none"/>`;
 [[-50,-30],[-58,10],[-40,50],[50,-30],[58,10],[40,50],[0,-72],[-24,-64],[24,-64]].forEach(([dx,dy])=>s+=E(120+dx,120+dy,9));
 s+=T(120,294,'شحنات ساكنة على السطح',{s:15,c:K.pos});
 s+=`<rect x="270" y="110" width="190" height="34" rx="17" fill="url(#gCu)"/>`+[0,1,2,3,4].map(i=>`<g>${E(0,127,8)}${mv('M270,0 L460,0',3,-i*.6)}</g>`).join('');
 s+=ARW(300,180,430,180,K.neg,3)+T(365,216,'شحنات تسري: تيار',{s:15,c:K.neg})+T(365,244,'(ليست كهرباء ساكنة)',{s:13,c:K.mute});
 return SV(s)};
/* ١-٢ الاحتكاك والشحن */
const rubbing=()=>{let s=rod(70,150,340,34)+T(240,210,'قضيب بولي إيثيلين',{s:15,c:K.mute});
 s+=`<g>${tr('translate','0 0;120 0;0 0',2.2)}<path d="M110 120 q30 -12 60 0 v34 q-30 12 -60 0z" fill="#fcd34d" stroke="#b45309" stroke-width="2"/>${T(140,108,'صوف',{s:15,c:'#92400e'})}</g>`;
 [0,1,2,3].forEach(i=>s+=`<g>${E(0,0,8)}${mv(`M${150+i*50},132 q10 -30 ${30} 30`,2.2,i*.5)}<animate attributeName="opacity" values="0;1;1;0" dur="2.2s" begin="${i*.5}s" repeatCount="indefinite"/></g>`);
 s+=Array.from({length:6},(_,i)=>ms(110+i*52,174,'−','#1d4ed8',22)).join('');
 s+=tag(240,256,'الإلكترونات تنتقل من الصوف إلى القضيب',K.neg,K.negL,14);
 return SV(s)};
const beforeAfter=()=>{const body=(x,y,np,ne,lab,col)=>{let s=`<rect x="${x-58}" y="${y-44}" width="116" height="88" rx="18" fill="#fff" stroke="${col}" stroke-width="2.5"/>`;
  for(let i=0;i<np;i++)s+=P(x-36+(i%3)*0+(i)*0,y,0);
  s='';s+=`<rect x="${x-60}" y="${y-46}" width="120" height="92" rx="18" fill="#fff" stroke="${col}" stroke-width="2.5"/>`;
  for(let i=0;i<np;i++)s+=P(x-38+i*26,y-18,10);for(let i=0;i<ne;i++)s+=E(x-38+(i%4)*25,y+12+Math.floor(i/4)*20,8);
  return s+T(x,y+66,lab,{s:14,c:col})};
 let s=T(360,26,'قبل الدلك',{s:16,c:K.mute})+T(120,26,'بعد الدلك',{s:16,c:K.mute})+`<line x1="240" y1="14" x2="240" y2="290" stroke="${K.line}" stroke-width="2" stroke-dasharray="6 6"/>`;
 s+=body(360,90,3,3,'متعادل',K.mute)+body(360,214,3,3,'متعادل',K.mute);
 s+=body(120,90,3,1,'فقد إلكترونين: موجب',K.pos)+body(120,214,3,5,'اكتسب إلكترونين: سالب',K.neg);
 s+=ARW(196,128,196,170,K.neg,3)+T(214,154,'e⁻',{s:14,c:K.neg,ltr:1});
 return SV(s)};
const conserve=()=>{let s=`<rect x="40" y="70" width="130" height="110" rx="20" fill="${K.posL}" stroke="${K.pos}" stroke-width="2.5"/>`+T(105,138,'+2',{s:40,c:K.pos,w:900,ltr:1})+T(105,206,'الصوف',{s:15,c:K.pos});
 s+=T(200,140,'+',{s:36,c:K.ink,w:800,ltr:1});
 s+=`<rect x="230" y="70" width="130" height="110" rx="20" fill="${K.negL}" stroke="${K.neg}" stroke-width="2.5"/>`+T(295,138,'−2',{s:40,c:K.neg,w:900,ltr:1})+T(295,206,'القضيب',{s:15,c:K.neg});
 s+=T(386,140,'=',{s:36,c:K.ink,w:800,ltr:1})+`<circle cx="436" cy="126" r="34" fill="${K.grnL}" stroke="${K.grn}" stroke-width="2.5"/>`+T(436,140,'0',{s:36,c:K.grn,w:900,ltr:1});
 s+=tag(240,262,'الشحنة لا تفنى ولا تُستحدث: تنتقل فقط',K.grn,K.grnL,15);
 return SV(s)};
const pairs=()=>{const row=(y,rodLab,clothLab,rodNeg)=>{const rc=rodNeg?K.neg:K.pos,cc=rodNeg?K.pos:K.neg;
  return `<rect x="20" y="${y-50}" width="440" height="110" rx="20" fill="#f8fafc" stroke="${K.line}"/>`+rod(40,y-16,250,32)+Array.from({length:6},(_,i)=>ms(62+i*40,y+8,rodNeg?'−':'+',rc,22)).join('')+T(165,y+44,rodLab,{s:14,c:rc})+
  `<path d="M330 ${y-30} q40 -14 80 0 v54 q-40 14 -80 0z" fill="${rodNeg?'#fde68a':'#e9d5ff'}" stroke="${rodNeg?'#b45309':'#7c3aed'}" stroke-width="2"/>`+Array.from({length:3},(_,i)=>ms(350+i*20,y+4,rodNeg?'+':'−',cc,20)).join('')+T(370,y+44,clothLab,{s:14,c:cc})};
 return SV(row(80,'بولي إيثيلين: سالب','صوف: موجب',1)+row(220,'أسيتات: موجب','قماش: سالب',0))};
const examples=()=>{let s='';const tile=(x,lab,inner)=>`<g><rect x="${x}" y="30" width="140" height="200" rx="22" fill="#fff" stroke="${K.line}" stroke-width="2"/>${inner}${T(x+70,262,lab,{s:15})}</g>`;
 s+=tile(16,'تمشيط الشعر الجاف',`<rect x="36" y="92" width="100" height="22" rx="6" fill="#334155"/>${Array.from({length:8},(_,i)=>`<rect x="${40+i*12}" y="114" width="5" height="22" rx="2" fill="#334155"/>`).join('')}${Array.from({length:7},(_,i)=>`<path d="M${46+i*13} 210 q${(i-3)*3} -30 ${(i-3)*2} -64" stroke="#78350f" stroke-width="2.4" fill="none">${an('d',`M${46+i*13} 210 q${(i-3)*3} -30 ${(i-3)*2} -64;M${46+i*13} 210 q${(i-3)*6} -30 ${(i-3)*4} -58;M${46+i*13} 210 q${(i-3)*3} -30 ${(i-3)*2} -64`,2)}</path>`).join('')}`);
 s+=tile(170,'دلك البالون بالشعر',`<ellipse cx="240" cy="106" rx="44" ry="54" fill="#fb7185"/><path d="M240 160 l-6 10 h12z" fill="#fb7185"/>${E(214,90,7)}${E(262,92,7)}${E(240,128,7)}<path d="M210 220 q30 -40 60 0" fill="#78350f"/>${Array.from({length:5},(_,i)=>`<line x1="${222+i*9}" y1="206" x2="${230+i*5}" y2="172" stroke="#78350f" stroke-width="2"/>`).join('')}`);
 s+=tile(324,'شرارة خلع الصوف',`<path d="M354 100 l30 -26 h44 l30 26 l-16 18 l-12 -8 v96 h-48 v-96 l-12 8z" fill="#a78bfa"/><path d="M394 96 l-10 22 h12 l-8 24" stroke="${K.amb}" stroke-width="4" fill="none" stroke-linejoin="round">${an('opacity','0;1;0;0',1.2)}</path>`);
 return SV(s)};
/* ١-٣ المجالات الكهربائية */
const fieldRegion=()=>{let s=`<circle cx="190" cy="150" r="130" fill="url(#gHalo)">${an('r','118;132;118',3)}</circle><circle cx="190" cy="150" r="130" fill="none" stroke="${K.pos}" stroke-dasharray="6 8" stroke-width="1.5" opacity=".6"/>`+P(190,150,22);
 s+=`<g>${P(300,112,10)}${ARW(312,108,356,92,K.pos,3)}</g>`+tag(370,64,'شحنة اختبار: تتأثر بقوة',K.pos,K.posL,13);
 s+=`<circle cx="432" cy="236" r="10" fill="url(#gP)"/>`+T(432,240,'+',{s:12,c:'#fff',ltr:1})+tag(392,268,'بعيدة: لا تكاد تتأثر',K.mute,'#f1f5f9',12);
 s+=T(190,290,'المجال الكهربائي: منطقة التأثير حول الشحنة',{s:14,c:K.mute});
 return SV(s)};
const direction=()=>{let s=`<line x1="240" y1="16" x2="240" y2="284" stroke="${K.line}" stroke-dasharray="6 6" stroke-width="2"/>`;
 s+=radial(120,140,28,94,8,1,K.pos,2.4,Math.PI/8)+P(120,140,20)+T(120,274,'تخرج من الموجبة',{s:15,c:K.pos});
 s+=radial(360,140,28,94,8,0,K.neg,2.4,Math.PI/8)+E(360,140,20)+T(360,274,'تدخل في السالبة',{s:15,c:K.neg});
  return SV(s)};
const dipole=()=>{const A=[130,150],B=[350,150];let s='';
 for(let k=-3;k<=3;k++){if(!k){s+=`<line x1="${A[0]+24}" y1="150" x2="${B[0]-24}" y2="150" stroke="${K.amb}" stroke-width="2.6"/>`+ARW(236,150,252,150,K.amb,2.6);continue}
  const h=k*30,y=150;const p=`M${A[0]+Math.cos(k*.42)*22},${y-Math.sin(k*.42)*22} C${A[0]+60},${y-h*1.55} ${B[0]-60},${y-h*1.55} ${B[0]-Math.cos(k*.42)*22},${y-Math.sin(k*.42)*22}`;
  s+=`<path d="${p}" fill="none" stroke="${K.amb}" stroke-width="2.4"/>`;const my=y-h*1.16;s+=ARW(236,my,252,my,K.amb,2.4)}
 s+=P(A[0],A[1],22)+E(B[0],B[1],21)+tag(240,290,'من الموجبة إلى السالبة، ولا تتقاطع أبدًا',K.ink,'#fff7ed',13);
 return SV(s)};
const density=()=>{let s=`<circle cx="240" cy="150" r="62" fill="${K.posL}" opacity=".9"/><circle cx="240" cy="150" r="128" fill="none" stroke="${K.line}" stroke-dasharray="5 6"/>`;
 s+=radial(240,150,24,140,12,1,K.pos,2.2,0)+P(240,150,20);
 s+=tag(240,104,'قوي: خطوط متقاربة',K.pos,'#fff',13)+tag(390,24,'أضعف: خطوط متباعدة',K.mute,'#fff',13);
 return SV(s)};
const uniform=()=>{let s=`<rect x="60" y="30" width="360" height="22" rx="6" fill="${K.pos}"/>`+Array.from({length:9},(_,i)=>ms(84+i*40,48,'+','#fff',20)).join('');
 s+=`<rect x="60" y="232" width="360" height="22" rx="6" fill="${K.neg}"/>`+Array.from({length:9},(_,i)=>ms(84+i*40,250,'−','#fff',20)).join('');
 for(let i=0;i<8;i++)s+=ARW(86+i*44,62,86+i*44,222,K.amb,2.4);
 s+=`<g><circle cx="0" cy="0" r="8" fill="#475569"/>${T(0,4,'−',{s:12,c:'#fff',ltr:1})}${mv('M196,214 L196,70',3)}</g>`;
 s+=tag(240,286,'مجال منتظم: خطوط متوازية متساوية التباعد',K.ink,'#fff7ed',13)+T(448,145,'E',{s:20,c:'#b45309',ltr:1,it:1});
 return SV(s)};
/* ١-٤ الموصلات والعوازل */
const condVsIns=()=>{let s=`<rect x="30" y="56" width="420" height="40" rx="20" fill="url(#gCu)"/>`+[0,1,2,3,4,5].map(i=>`<g>${E(0,76,9)}${mv('M30,0 L450,0',3.4,-i*.56)}</g>`).join('')+tag(240,130,'نحاس (موصل): الشحنات تتحرك بسهولة',K.cu,'#fff7ed',14);
 s+=`<rect x="30" y="176" width="420" height="40" rx="20" fill="#e2e8f0" stroke="#94a3b8"/>`+[0,1,2,3,4,5].map(i=>`<g>${E(70+i*68,196,9)}${tr('translate','-3 0;3 0;-3 0',.5,` begin="${i*.1}s"`)}</g>`).join('')+tag(240,252,'بلاستيك (عازل): الشحنات لا تكاد تتحرك',K.mute,'#f8fafc',14);
 return SV(s)};
const freeE=()=>{let s=`<rect x="30" y="30" width="420" height="220" rx="22" fill="#fff7ed" stroke="${K.cuL}" stroke-width="2"/>`;
 for(let i=0;i<7;i++)for(let j=0;j<4;j++)s+=P(70+i*57,70+j*48,13);
 const paths=['M60,94 L180,118 L300,92 L420,120 L300,146 L180,96 Z','M80,190 L200,166 L330,196 L430,166 L320,140 L190,196 Z','M100,46 L240,70 L380,48 L420,96 L260,118 L120,94 Z','M70,140 L170,214 L280,170 L400,216 L300,240 L140,170 Z','M420,44 L320,118 L200,140 L90,216 L230,190 L380,166 Z'];
 paths.forEach((p,i)=>{s+=`<g>${E(0,0,8)}${mv(p,5+i,-i)}</g>`;s+=`<g>${E(0,0,8)}${mv(p,6+i,-i*2-1)}</g>`});
 s+=tag(240,284,'أيونات ثابتة وبحر من الإلكترونات الحرة',K.cu,'#fff',14);
 return SV(s)};
const bound=()=>{let s=`<rect x="30" y="30" width="420" height="220" rx="22" fill="#f8fafc" stroke="${K.line}" stroke-width="2"/>`;
 for(let i=0;i<4;i++)for(let j=0;j<2;j++){const x=95+i*98,y=90+j*100;s+=`<circle cx="${x}" cy="${y}" r="30" fill="none" stroke="#cbd5e1" stroke-dasharray="4 4"/>`+P(x,y,12)+`<g>${E(0,0,7)}${mv(`M${x+30},${y} A30,30 0 1,1 ${x-30},${y} A30,30 0 1,1 ${x+30},${y}`,2.4,-(i+j)*.5)}</g>`}
 s+=tag(240,284,'عازل: كل إلكترون مرتبط بذرّته',K.mute,'#fff',14);
 return SV(s)};
const leak=()=>{let s=`<line x1="240" y1="14" x2="240" y2="252" stroke="${K.line}" stroke-dasharray="6 6" stroke-width="2"/><rect x="0" y="262" width="480" height="38" fill="#d6d3d1"/>`+T(240,288,'الأرض',{s:14,c:'#57534e'});
 const hand=x=>`<path d="M${x-24} 150 q-4 -24 10 -26 h28 q14 2 10 26 l-6 80 h-36z" fill="#f2c9a0" stroke="#b07a4e" stroke-width="2"/>`;
 s+=`<rect x="80" y="70" width="40" height="84" rx="12" fill="url(#gCu)"/>`+hand(100)+[0,1,2].map(i=>`<g>${E(0,0,7)}${mv('M100,90 L100,262',2,-i*.66)}</g>`).join('')+T(110,40,'موصل في اليد',{s:15,c:K.cu})+T(110,60,'تتسرب شحنته',{s:13,c:K.mute});
 s+=`<rect x="340" y="70" width="40" height="84" rx="12" fill="#e2e8f0" stroke="#94a3b8"/>`+hand(360)+[0,1,2].map(i=>E(360,88+i*22,7)).join('')+T(370,40,'عازل في اليد',{s:15,c:K.mute})+T(370,60,'تبقى شحنته',{s:13,c:K.mute});
 return SV(s)};
const earth=()=>{let s=`<circle cx="160" cy="100" r="62" fill="url(#gRod)" stroke="#64748b" stroke-width="2"/>`;
 [[-30,-30],[30,-30],[-40,10],[40,10],[0,40],[0,-44]].forEach(([dx,dy],i)=>s+=`<g>${E(160+dx,100+dy,9)}<animate attributeName="opacity" values="1;1;0;0;1" dur="4s" begin="${i*.3}s" repeatCount="indefinite"/></g>`);
 s+=`<path d="M160 162 V210 H360 V236" fill="none" stroke="#c2410c" stroke-width="5" stroke-linejoin="round"/>`+ground(360,252,56);
 s+=[0,1,2,3].map(i=>`<g>${E(0,0,7)}${mv('M160,162 V210 H360 V240',2.4,-i*.6)}</g>`).join('');
 s+=tag(352,90,'التأريض: الشحنات الزائدة',K.ink,K.ambL,14)+T(352,122,'تذهب إلى الأرض بأمان',{s:14,c:K.mute});
 return SV(s)};
const cable=()=>{let s=`<circle cx="160" cy="150" r="112" fill="#1e293b"/><circle cx="160" cy="150" r="96" fill="#f8fafc"/><circle cx="160" cy="150" r="70" fill="#e2e8f0"/>`;
 for(let r=0;r<3;r++){const n=r?r*7:1;for(let i=0;i<n;i++){const a=i*2*Math.PI/n,d=r*20;s+=`<circle cx="${f(160+Math.cos(a)*d)}" cy="${f(150+Math.sin(a)*d)}" r="10" fill="url(#gCu)" stroke="#9a3412" stroke-width="1"/>`}}
 s+=ARW(330,92,212,128,K.cu,2.4)+tag(386,84,'نحاس: موصل',K.cu,'#fff7ed',14)+ARW(330,206,248,186,K.ink,2.4)+tag(386,214,'بلاستيك: عازل',K.ink,'#f1f5f9',14);
 s+=T(386,250,'يحمي المستخدم',{s:13,c:K.mute});
 return SV(s)};

D['10-1-1']={img:['assets/deck/u10-1.jpg',0,4],figs:[atom,balance,forces,paper,coulomb,staticVsCurrent],
 eq:[{f:'Q',parts:[['Q','الشحنة الكهربائية','C (كولوم)']],note:'شحنة الإلكترون: e = 1.6×10⁻¹⁹ C'}],
 recap:[['⚛️','الذرة: بروتونات موجبة وإلكترونات سالبة ونيوترونات متعادلة'],['⚖️','عدد البروتونات = عدد الإلكترونات ← ذرة متعادلة'],['↔️','المتشابهة تتنافر، والمختلفة تتجاذب'],['🔢','الشحنة بالكولوم C']]};
D['10-1-2']={img:['assets/deck/u10-1.jpg',1,4],figs:[rubbing,beforeAfter,conserve,pairs,examples],
 recap:[['🧶','الدلك ينقل الإلكترونات فقط'],['➖','من يكتسب إلكترونات يصبح سالبًا'],['➕','من يفقد إلكترونات يصبح موجبًا'],['♻️','الشحنة محفوظة: لا تفنى ولا تُستحدث']]};
D['10-1-3']={img:['assets/deck/u10-1.jpg',2,4],figs:[fieldRegion,direction,dipole,density,uniform],
 recap:[['🧲','المجال: منطقة تأثير حول الشحنة'],['➡️','الاتجاه: القوة على شحنة اختبار موجبة'],['〰️','الخطوط من الموجبة إلى السالبة ولا تتقاطع'],['▤','بين لوحين: مجال منتظم']]};
D['10-1-4']={img:['assets/deck/u10-1.jpg',3,4],figs:[condVsIns,freeE,bound,leak,earth,cable],
 recap:[['🔌','الموصلات: الفلزات والجرافيت'],['⚡','السبب: إلكترونات حرة'],['🧱','العوازل: بلاستيك ومطاط وزجاج'],['⏚','التأريض يفرغ الشحنة بأمان']]};

/* صور الوحدة في ملف واحد (لحد عدد الملفات)، تُقصّ في المتصفح وتُحفظ مؤقتًا */
const CUT=new Map();
function cut([src,i,n]){const k=src+'#'+i;if(!CUT.has(k))CUT.set(k,new Promise((ok,no)=>{const im=new Image();im.onload=()=>{const h=im.naturalHeight/n,c=document.createElement('canvas');c.width=im.naturalWidth;c.height=Math.round(h);c.getContext('2d').drawImage(im,0,Math.round(i*h),c.width,c.height,0,0,c.width,c.height);c.toBlob(b=>b?ok(URL.createObjectURL(b)):no(),'image/jpeg',.9)};im.onerror=no;im.src=src}));return CUT.get(k)}
function fill(root){root.querySelectorAll('[data-dkimg]').forEach(el=>{const d=D[el.dataset.dkimg];if(!d)return;cut(d.img).then(u=>{if(el.tagName==='IMG')el.src=u;else el.style.backgroundImage=`url("${u}")`;el.classList.add('ready')}).catch(()=>{})})}
window.DECK={has:id=>!!D[id],get:id=>D[id],fill,all:()=>D};
})();
