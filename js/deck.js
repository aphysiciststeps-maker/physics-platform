/* منصة «فيزيائي» — العروض المصوّرة: صورة واقعية لكل درس ورسم علمي لكل فكرة. تصميم وإعداد: المعلم سليمان بن سالم العامري © 2026
   DECK[الدرس] = {img صورة الغلاف والواقع، figs رسوم بترتيب أفكار الملخص (l.p)، eq شرح رموز المعادلات، recap بطاقات الخلاصة}
   الدروس التي ليس لها مدخل هنا تبقى على العرض السابق. */
(function(){
const K={pos:'#e11d48',posL:'#ffe4e6',neg:'#2563eb',negL:'#dbeafe',neu:'#94a3b8',ink:'#0f172a',mute:'#64748b',line:'#cbd5e1',amb:'#f59e0b',ambL:'#fef3c7',grn:'#16a34a',grnL:'#dcfce7',cu:'#c2410c',cuL:'#fdba74',pl:'#f1f5f9'};
const f=n=>+(+n).toFixed(1);
const AR=/[\u0600-\u06FF]/;
const SV=(b,vb='0 0 480 300')=>`<svg viewBox="${vb}" class="ill dk-svg" role="img" xmlns="http://www.w3.org/2000/svg" font-family="Cairo,Tahoma,sans-serif"><defs><radialGradient id="gP"><stop offset="0" stop-color="#fb7185"/><stop offset="1" stop-color="${K.pos}"/></radialGradient><radialGradient id="gN"><stop offset="0" stop-color="#60a5fa"/><stop offset="1" stop-color="${K.neg}"/></radialGradient><radialGradient id="gZ"><stop offset="0" stop-color="#e2e8f0"/><stop offset="1" stop-color="${K.neu}"/></radialGradient><linearGradient id="gRod" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e2e8f0"/><stop offset="1" stop-color="#94a3b8"/></linearGradient><linearGradient id="gCu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fed7aa"/><stop offset=".5" stop-color="#ea580c"/><stop offset="1" stop-color="#9a3412"/></linearGradient><radialGradient id="gHalo"><stop offset="0" stop-color="${K.pos}" stop-opacity=".28"/><stop offset="1" stop-color="${K.pos}" stop-opacity="0"/></radialGradient></defs>${b}</svg>`;
/* نص: العربي من اليمين، والمقادير من اليسار */
/* المقادير داخل النص العربي تُعزل لتُقرأ من اليسار: «10 A» لا «A 10» */
const ISO=t=>t.replace(/[0-9A-Za-zΩ°λ₀-₉⁰-⁹⁻¹²³·][0-9A-Za-zΩ°λ₀-₉⁰-⁹⁻¹²³· .,=÷×+\-−/()]*[0-9A-Za-zΩ°λ₀-₉⁰-⁹¹²³)]|[0-9A-Za-zΩ]/g,m=>'\u2066'+m+'\u2069');
const T=(x,y,t,o={})=>{const rtl=AR.test(t)&&!o.ltr,a=o.a||'middle';if(rtl)t=ISO(t);const an=rtl&&a!=='middle'?(a==='start'?'end':'start'):a;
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

/* ===================== رموز الدوائر الكهربائية ===================== */
const W=(d,c=K.ink,w=3)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
const gap=(x,y,w,h)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#fff"/>`;
/* خلية أفقية: الموجب الطويل يسارًا */
const cellH=(x,y,lab)=>gap(x-12,y-18,24,36)+`<line x1="${x-6}" y1="${y-16}" x2="${x-6}" y2="${y+16}" stroke="${K.ink}" stroke-width="3"/><line x1="${x+6}" y1="${y-9}" x2="${x+6}" y2="${y+9}" stroke="${K.ink}" stroke-width="6"/>`+(lab?T(x,y-24,lab,{s:13,c:K.mute,ltr:1}):'');
const lampS=(x,y,on=1,r=15)=>`${on?`<circle cx="${x}" cy="${y}" r="${r+12}" fill="#fde68a">${an('opacity','.35;.9;.35',1.6)}</circle>`:''}<circle cx="${x}" cy="${y}" r="${r}" fill="${on?'#fffbeb':'#fff'}" stroke="${K.ink}" stroke-width="3"/><path d="M${x-r*.7},${y-r*.7} L${x+r*.7},${y+r*.7} M${x+r*.7},${y-r*.7} L${x-r*.7},${y+r*.7}" stroke="${K.ink}" stroke-width="2.5"/>`;
const resS=(x,y,v=0,lab)=>{const [w,h]=v?[16,40]:[40,16];return `<rect x="${x-w/2}" y="${y-h/2}" width="${w}" height="${h}" fill="#fff" stroke="${K.ink}" stroke-width="3"/>`+(lab?T(v?x+30:x,v?y+5:y-16,lab,{s:13,c:K.mute,ltr:1}):'')};
const meter=(x,y,l,c=K.neg)=>`<circle cx="${x}" cy="${y}" r="16" fill="#fff" stroke="${c}" stroke-width="3"/>`+T(x,y+6,l,{s:16,c,w:800,ltr:1});
const swS=(x,y,open=0)=>gap(x-20,y-4,40,8)+`<circle cx="${x-18}" cy="${y}" r="3.5" fill="${K.ink}"/><circle cx="${x+18}" cy="${y}" r="3.5" fill="${K.ink}"/><line x1="${x-18}" y1="${y}" x2="${x+18}" y2="${open?y-16:y}" stroke="${K.ink}" stroke-width="3"/>`;
const diodeS=(x,y,rev=0)=>{const d=rev?-1:1;return gap(x-12,y-14,24,28)+`<polygon points="${x-10*d},${y-11} ${x-10*d},${y+11} ${x+9*d},${y}" fill="${K.ink}"/><line x1="${x+10*d}" y1="${y-12}" x2="${x+10*d}" y2="${y+12}" stroke="${K.ink}" stroke-width="3"/>`};
/* نقاط تيار تجري على مسار مغلق */
const flow=(path,n=6,d=4,c=K.amb)=>Array.from({length:n},(_,i)=>`<circle r="4.5" fill="${c}">${mv(path,d,-i*d/n)}</circle>`).join('');
const card=(x,y,w,h,fill='#fff',st=K.line)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="${fill}" stroke="${st}" stroke-width="2"/>`;
const sym=(x,y,kind)=>{let s=resS(x,y);if(kind==='var')s+=ARW(x-24,y+16,x+24,y-16,K.ink,2.2);if(kind==='th')s+=W(`M${x-26},${y+14} L${x+20},${y-14} h10`,K.ink,2.2);if(kind==='ldr')s+=`<circle cx="${x}" cy="${y}" r="28" fill="none" stroke="${K.ink}" stroke-width="2"/>`+ARW(x-34,y-40,x-16,y-22,K.amb,2)+ARW(x-20,y-46,x-2,y-28,K.amb,2);return s};

/* ===================== الصف العاشر – الوحدة الثانية: مخططات الدوائر ===================== */
const LOOP='M80,70 H400 V230 H80 Z';
const circuitParts=()=>{let s=W(LOOP)+flow(LOOP,8,6);
 s+=cellH(160,70)+swS(320,70)+lampS(400,150)+resS(240,230)+`<circle cx="80" cy="150" r="0"/>`;
 s+=tag(160,38,'خلية (مصدر جهد)',K.ink,K.ambL,13)+tag(320,38,'مفتاح',K.ink,'#f1f5f9',13)+tag(430,196,'مصباح',K.ink,'#fff7ed',13)+tag(240,272,'مقاومة',K.ink,'#f1f5f9',13)+tag(110,150,'أسلاك',K.mute,'#fff',12);
 return SV(s)};
const ammeter=()=>{let s=W(LOOP)+flow(LOOP,8,5);
 s+=cellH(240,70,'6 V')+lampS(400,150)+meter(240,230,'A')+tag(240,276,'الأميتر على التوالي: يمر فيه التيار نفسه',K.neg,K.negL,13)+tag(110,150,'0.5 A',K.neg,'#fff',14);
 return SV(s)};
const voltmeter=()=>{let s=W(LOOP)+flow(LOOP,8,5)+W('M400,110 H450 V190 H400',K.grn,2.5);
 s+=cellH(240,70,'6 V')+lampS(400,150)+meter(450,150,'V',K.grn)+`<circle cx="400" cy="110" r="4" fill="${K.grn}"/><circle cx="400" cy="190" r="4" fill="${K.grn}"/>`;
 s+=tag(240,276,'الفولتميتر على التوازي مع المكوّن',K.grn,K.grnL,13)+tag(240,150,'قراءته 6 V',K.grn,'#fff',14);
 return SV(s)};
const ohm=()=>{let s=W('M40,120 H440')+resS(240,120)+T(240,90,'R = ?',{s:18,c:K.ink,ltr:1});
 s+=`<g>${flow('M40,120 H440',5,2.5)}</g>`+tag(80,160,'I = 2 A',K.neg,K.negL,14)+tag(400,160,'V = 6 V',K.grn,K.grnL,14);
 s+=card(110,196,260,64,K.ambL,K.amb)+T(240,236,'R = V ÷ I = 6 ÷ 2 = 3 Ω',{s:18,c:'#92400e',ltr:1});
 return SV(s)};
const sensors=()=>{let s='';const tl=(x,kind,t1,t2)=>card(x,30,140,220)+sym(x+70,110,kind)+T(x+70,196,t1,{s:14})+T(x+70,222,t2,{s:12,c:K.mute});
 s+=tl(16,'var','مقاومة متغيرة','تتحكم في شدة التيار')+tl(170,'th','ثرمستور','حرارة أعلى ← مقاومة أقل')+tl(324,'ldr','مقاوم ضوئي LDR','ضوء أكثر ← مقاومة أقل');
 return SV(s)};
const diode=()=>{let s=`<line x1="240" y1="14" x2="240" y2="286" stroke="${K.line}" stroke-dasharray="6 6" stroke-width="2"/>`;
 const c=(ox,rev)=>{const P=`M${ox+30},70 H${ox+190} V210 H${ox+30} Z`;return W(P)+(rev?'':flow(P,6,4))+cellH(ox+110,70)+diodeS(ox+110,210,rev)+lampS(ox+190,140,!rev)};
 s+=c(250,0)+c(10,1)+T(360,262,'اتجاه السماح: يمر التيار',{s:14,c:K.grn})+T(120,262,'الاتجاه المعاكس: لا يمر',{s:14,c:K.pos});
 return SV(s)};
const series=()=>{const P='M80,70 H400 V230 H80 Z';let s=W(P)+flow(P,8,5);
 s+=cellH(240,70,'6 V')+resS(180,230)+resS(300,230)+tag(180,270,'V₁ = 2 V',K.grn,K.grnL,13)+tag(300,270,'V₂ = 4 V',K.grn,K.grnL,13);
 s+=meter(80,150,'A')+tag(150,150,'التيار نفسه في كل مكان',K.neg,'#fff',12)+tag(330,124,'6 V = 2 V + 4 V',K.ink,K.ambL,13);
 return SV(s)};
const seriesR=()=>{let s=card(40,60,120,70,'#fff7ed',K.cuL)+T(100,102,'R₁ = 2 Ω',{s:17,ltr:1})+T(190,102,'+',{s:28,ltr:1})+card(220,60,120,70,'#fff7ed',K.cuL)+T(280,102,'R₂ = 4 Ω',{s:17,ltr:1});
 s+=ARW(190,150,190,184,K.ink,3)+card(60,196,260,70,K.ambL,K.amb)+T(190,238,'R = 6 Ω',{s:22,c:'#92400e',w:900,ltr:1});
 s+=T(420,120,'أكبر من',{s:15,c:K.mute})+T(420,146,'أي مقاومة',{s:15,c:K.mute})+T(420,172,'منفردة',{s:15,c:K.mute});
 return SV(s)};
const parallel=()=>{const A='M70,150 V60 H410 V150',B='M70,150 V240 H410 V150';let s=W('M70,60 V240')+W('M410,60 V240')+W('M150,150 H330');
 s=W('M40,150 H70')+W('M410,150 H440')+W('M70,70 V230')+W('M410,70 V230')+W('M70,70 H410')+W('M70,150 H410')+W('M70,230 H410');
 s+=flow('M70,70 H410',4,3,K.amb)+flow('M70,150 H410',2,3,K.amb)+flow('M70,230 H410',0,3);
 s+=resS(240,70)+resS(240,150)+cellH(240,230,'6 V');
 s+=tag(240,40,'I₁ = 2 A',K.neg,K.negL,13)+tag(240,120,'I₂ = 1 A',K.neg,K.negL,13)+tag(150,264,'I = 3 A',K.neg,'#fff',13)+tag(350,264,'كل فرع: 6 V',K.grn,K.grnL,13);
 return SV(s)};
const parallelR=()=>{let s=card(20,40,440,70,'#fff7ed',K.cuL)+T(240,84,'1/R = 1/6 + 1/3 = 1/2',{s:20,ltr:1});
 s+=ARW(240,120,240,150,K.ink,3)+card(150,160,180,64,K.ambL,K.amb)+T(240,200,'R = 2 Ω',{s:22,c:'#92400e',w:900,ltr:1});
 s+=tag(240,262,'المكافئة أصغر من أصغر مقاومة، وهي 3 Ω',K.grn,K.grnL,14);
 return SV(s)};
const homeWiring=()=>{let s=`<path d="M40 120 L240 30 L440 120 V280 H40 Z" fill="#f8fafc" stroke="${K.line}" stroke-width="2"/>`+W('M80,110 V270',K.pos,3)+W('M100,110 V270',K.neg,3);
 const dev=(y,t,ic)=>W(`M80,${y} H300`,K.pos,2.5)+W(`M100,${y+14} H300`,K.neg,2.5)+swS(200,y,0)+`<rect x="300" y="${y-12}" width="44" height="40" rx="8" fill="#fff" stroke="${K.ink}" stroke-width="2"/>`+T(322,y+16,ic,{s:20,ltr:1})+T(400,y+14,t,{s:14});
 s+=dev(120,'مصباح','💡')+dev(170,'تلفاز','📺')+dev(220,'ثلاجة','🧊')+T(90,96,'المصدر',{s:13,c:K.mute});
 return SV(s)};
const brokenLamp=()=>{let s=`<line x1="240" y1="14" x2="240" y2="286" stroke="${K.line}" stroke-dasharray="6 6" stroke-width="2"/>`;
 const P1='M290,80 H450 V200 H290 Z';s+=W(P1)+cellH(370,200)+lampS(330,80,0,12)+lampS(410,80,0,12)+`<path d="M402 70 l16 20" stroke="${K.pos}" stroke-width="4"/>`+T(370,250,'توالٍ: تنطفئ كلها',{s:15,c:K.pos});
 s+=W('M30,200 H210')+W('M30,80 H210')+W('M30,140 H210')+W('M30,80 V200')+W('M210,80 V200')+cellH(120,200)+lampS(120,80,1,12)+lampS(120,140,0,12)+`<path d="M112 130 l16 20" stroke="${K.pos}" stroke-width="4"/>`;
 s+=flow('M30,200 V80 H210 V200 Z',5,4)+T(120,250,'توازٍ: يبقى الباقي مضيئًا',{s:15,c:K.grn});
 return SV(s)};
/* ===================== الصف العاشر – الوحدة الثالثة: مخاطر الكهرباء ===================== */
const hazards=()=>{let s='';const tl=(x,y,ic,t)=>card(x,y,214,118)+T(x+107,y+62,ic,{s:40,ltr:1})+T(x+107,y+100,t,{s:14});
 s+=tl(20,20,'🔌','عزل تالف')+tl(246,20,'⚡','أسلاك مكشوفة')+tl(20,156,'💧','رطوبة قرب الأجهزة')+tl(246,156,'🔥','زيادة الحمل على المقبس');
 return SV(s)};
const wetHands=()=>{let s=`<rect x="300" y="60" width="120" height="160" rx="18" fill="#f8fafc" stroke="${K.ink}" stroke-width="3"/><rect x="336" y="104" width="14" height="30" rx="4" fill="${K.ink}"/><rect x="370" y="104" width="14" height="30" rx="4" fill="${K.ink}"/><circle cx="360" cy="170" r="10" fill="${K.ink}"/>`;
 s+=`<path d="M110 250 q-20 -80 30 -120 q40 -30 90 -10 l40 16 q12 8 0 18 l-40 -2 q-30 40 -40 100z" fill="#f2c9a0" stroke="#b07a4e" stroke-width="2"/>`;
 [[150,120],[180,150],[130,170],[200,110]].forEach(([x,y],i)=>s+=`<path d="M${x} ${y} q-7 10 0 14 q7 -4 0 -14z" fill="#60a5fa">${an('opacity','1;.4;1',1.6,` begin="${i*.3}s"`)}</path>`);
 s+=`<circle cx="290" cy="120" r="34" fill="none" stroke="${K.pos}" stroke-width="5"/><line x1="266" y1="96" x2="314" y2="144" stroke="${K.pos}" stroke-width="5"/>`;
 s+=tag(240,284,'الماء يوصل الكهرباء: لا تلمس الأجهزة بيد مبللة',K.pos,K.posL,13);
 return SV(s)};
const overload=()=>{let s=`<rect x="200" y="140" width="220" height="70" rx="14" fill="#f8fafc" stroke="${K.ink}" stroke-width="3"/>`;
 for(let i=0;i<4;i++)s+=`<rect x="${218+i*50}" y="120" width="34" height="44" rx="6" fill="#334155"/>`+W(`M${235+i*50},120 q0 -50 ${-40+i*10} -80`,'#334155',4);
 s+=`<path d="M200 175 H60" stroke="#ef4444" stroke-width="10" stroke-linecap="round">${an('stroke','#f97316;#ef4444;#f97316',1)}</path>`+T(100,120,'🔥',{s:40,ltr:1})+T(130,214,'السلك يسخن',{s:15,c:K.pos});
 s+=tag(300,262,'أجهزة كثيرة = تيار كبير = خطر حريق',K.pos,K.posL,13);
 return SV(s)};
const plug=()=>{let s=`<rect x="120" y="40" width="240" height="190" rx="28" fill="#f8fafc" stroke="${K.ink}" stroke-width="3"/>`;
 s+=`<rect x="226" y="58" width="28" height="44" rx="5" fill="#cbd5e1" stroke="${K.ink}" stroke-width="2"/>`+T(196,84,'أرضي',{s:13,c:'#15803d'});
 s+=`<rect x="152" y="168" width="28" height="40" rx="5" fill="#cbd5e1" stroke="${K.ink}" stroke-width="2"/><rect x="300" y="168" width="28" height="40" rx="5" fill="#cbd5e1" stroke="${K.ink}" stroke-width="2"/>`;
 s+=`<rect x="276" y="132" width="16" height="36" rx="5" fill="#fff" stroke="${K.ink}" stroke-width="2"/>`+T(326,154,'منصهر',{s:12,c:K.mute});
 s+=W('M240,102 V260','#16a34a',6)+W('M240,102 V260','#facc15',2)+W('M314,208 V230 Q314,250 270,262','#92400e',6)+W('M166,208 V230 Q166,250 210,262','#2563eb',6);
 s+=tag(400,200,'الحي (بني)',"#92400e",'#fff7ed',13)+tag(80,200,'المتعادل (أزرق)',K.neg,K.negL,13)+tag(240,286,'الأرضي (أخضر وأصفر) للحماية',K.grn,K.grnL,13);
 return SV(s)};
const earthWire=()=>{let s=`<rect x="150" y="50" width="180" height="130" rx="16" fill="url(#gRod)" stroke="#64748b" stroke-width="2"/>`+T(240,124,'غلاف فلزي',{s:15,c:K.ink});
 s+=W('M60,90 H150','#92400e',5)+`<path d="M150 90 l20 10" stroke="${K.amb}" stroke-width="4">${an('opacity','0;1;0',.6)}</path>`+T(100,40,'السلك الحي لامس الغلاف',{s:12,c:'#92400e'});
 s+=W('M240,180 V230',K.grn,5)+ground(240,246,50)+flow('M60,90 H150 V180 H240 V246',5,1.6,'#ef4444');
 s+=`<rect x="40" y="130" width="70" height="26" rx="8" fill="#fff" stroke="${K.ink}" stroke-width="2"/><line x1="48" y1="143" x2="102" y2="143" stroke="#ef4444" stroke-width="3" stroke-dasharray="20 6">${an('stroke-dasharray','54 0;20 14;20 14',2)}</line>`+T(75,176,'المنصهر ينصهر',{s:13,c:K.pos});
 s+=tag(240,288,'تيار كبير عبر الأرضي ← الدائرة تنقطع',K.ink,K.ambL,12);
 return SV(s)};
const doubleIns=()=>{let s=`<rect x="60" y="80" width="120" height="120" fill="none" stroke="${K.ink}" stroke-width="5"/><rect x="90" y="110" width="60" height="60" fill="none" stroke="${K.ink}" stroke-width="5"/>`+T(120,236,'رمز العزل المزدوج',{s:15});
 s+=`<path d="M280 110 h120 a40 40 0 0 1 0 80 h-60 l-14 70 h-30 l10 -70 h-26 a40 40 0 0 1 0 -80z" fill="#a78bfa" stroke="#6d28d9" stroke-width="2"/>`+T(360,286,'غلاف بلاستيكي: لا يحتاج سلكًا أرضيًا',{s:13,c:'#6d28d9'});
 return SV(s)};
const fuse=()=>{let s=`<rect x="80" y="110" width="320" height="80" rx="40" fill="#e0f2fe" fill-opacity=".6" stroke="#64748b" stroke-width="3"/><rect x="56" y="114" width="50" height="72" rx="10" fill="url(#gRod)" stroke="#64748b"/><rect x="374" y="114" width="50" height="72" rx="10" fill="url(#gRod)" stroke="#64748b"/>`;
 s+=`<path d="M106 150 C180 130 300 170 374 150" fill="none" stroke="#f97316" stroke-width="3">${an('stroke','#94a3b8;#f97316;#ef4444;#ef4444;#94a3b8',4)}${an('stroke-dasharray','400 0;400 0;400 0;180 40;400 0',4)}</path>`;
 s+=tag(240,74,'سلك رفيع يسخن إذا زاد التيار',K.ink,'#fff',13)+tag(240,236,'ينصهر فيقطع الدائرة',K.pos,K.posL,14);
 return SV(s)};
const fuseLive=()=>{let s=W('M40,90 H440','#92400e',6)+W('M40,170 H440','#2563eb',6)+W('M40,240 H440','#16a34a',6);
 s+=`<rect x="200" y="74" width="80" height="32" rx="16" fill="#fff" stroke="${K.ink}" stroke-width="3"/>`+T(240,96,'منصهر',{s:13});
 s+=tag(380,56,'الحي: هنا المنصهر',"#92400e",'#fff7ed',13)+tag(400,140,'المتعادل',K.neg,K.negL,13)+tag(400,212,'الأرضي',K.grn,K.grnL,13);
 s+=tag(150,284,'ينصهر فيفصل الجهاز عن الجهد العالي',K.ink,K.ambL,13);
 return SV(s)};
const powerCurrent=()=>{let s=`<path d="M70 210 h110 l-12 -100 a50 30 0 0 0 -86 0z" fill="#e2e8f0" stroke="${K.ink}" stroke-width="3"/><path d="M180 130 q40 10 30 60" fill="none" stroke="${K.ink}" stroke-width="5"/>`+T(125,240,'غلاية',{s:15});
 s+=tag(125,70,'P = 2300 W',K.pos,K.posL,14)+tag(125,96,'V = 230 V',K.grn,K.grnL,14).replace(/y="9[0-9]"/,m=>m);
 s+=card(250,90,210,110,K.ambL,K.amb)+T(355,134,'I = P ÷ V',{s:20,c:'#92400e',ltr:1})+T(355,170,'= 2300 ÷ 230 = 10 A',{s:16,c:'#92400e',ltr:1});
 return SV(s)};
const chooseFuse=()=>{let s=W('M40,150 H440',K.line,10);
 [[3,90],[5,170],[13,380]].forEach(([v,x])=>s+=`<rect x="${x-34}" y="120" width="68" height="60" rx="14" fill="${v===13?K.grnL:'#fff'}" stroke="${v===13?K.grn:K.ink}" stroke-width="${v===13?4:2}"/>`+T(x,158,v+' A',{s:18,c:v===13?K.grn:K.ink,ltr:1}));
 s+=`<line x1="320" y1="96" x2="320" y2="204" stroke="${K.pos}" stroke-width="3" stroke-dasharray="6 5"/>`+tag(320,84,'تيار التشغيل 10 A',K.pos,K.posL,13);
 s+=tag(240,250,'اختر أعلى قليلًا من تيار التشغيل: 13 A',K.grn,K.grnL,14);
 return SV(s)};
const bigFuse=()=>{let s=W('M40,120 H440','#ef4444',10)+`<path d="M40 120 H440" stroke="#f97316" stroke-width="10">${an('opacity','0;1;0',1.2)}</path>`;
 s+=`<rect x="190" y="98" width="100" height="44" rx="22" fill="#fff" stroke="${K.ink}" stroke-width="3"/>`+T(240,128,'30 A',{s:18,ltr:1});
 s+=T(100,90,'🔥',{s:34,ltr:1})+T(380,90,'🔥',{s:34,ltr:1})+tag(240,190,'عطل: تيار 20 A يسخّن السلك',K.pos,K.posL,14)+tag(240,240,'والمنصهر الكبير لا ينصهر ← لا حماية',K.ink,'#f1f5f9',14);
 return SV(s)};
const breaker=()=>{let s=`<rect x="120" y="30" width="240" height="230" rx="18" fill="#f1f5f9" stroke="${K.ink}" stroke-width="3"/>`;
 for(let i=0;i<4;i++){const x=150+i*50;s+=`<rect x="${x}" y="80" width="36" height="120" rx="8" fill="#fff" stroke="${K.ink}" stroke-width="2"/>`;
  s+=i===2?`<rect x="${x+6}" y="0" width="24" height="40" rx="6" fill="${K.pos}">${an('y','92;150;150;92',4,' keyTimes="0;.15;.85;1"')}</rect>`:`<rect x="${x+6}" y="92" width="24" height="40" rx="6" fill="${K.grn}"/>`}
 s+=tag(240,236,'يفصل آليًا ثم يُعاد تشغيله',K.ink,'#fff',13)+tag(420,140,'فصل!',K.pos,K.posL,14);
 return SV(s)};

D['10-2-1']={img:null,figs:[circuitParts,ammeter,voltmeter,ohm,sensors,diode],
 eq:[{f:'V = I R',parts:[['V','فرق الجهد','V (فولت)'],['I','التيار','A (أمبير)'],['R','المقاومة','Ω (أوم)']]},{f:'Q = I t',parts:[['Q','الشحنة','C'],['I','التيار','A'],['t','الزمن','s']]}],
 recap:[['🔋','الدائرة: مصدر وأسلاك ومفتاح وأحمال'],['🅰️','الأميتر على التوالي، والفولتميتر على التوازي'],['Ω','المقاومة R = V ÷ I'],['➡️','الدايود يمرر التيار في اتجاه واحد']]};
D['10-2-2']={img:null,figs:[series,seriesR,parallel,parallelR,homeWiring,brokenLamp],
 eq:[{f:'R = R₁ + R₂',parts:[['R','المقاومة المكافئة','على التوالي']]},{f:'1/R = 1/R₁ + 1/R₂',parts:[['R','المقاومة المكافئة','على التوازي']]},{f:'I = I₁ + I₂',parts:[['I','التيار الكلي','في التوازي']]}],
 recap:[['➖','التوالي: تيار واحد، والجهد يتوزع'],['➕','التوازي: الجهد نفسه، والتيار يتجزأ'],['📉','مكافئة التوازي أصغر من أصغر مقاومة'],['🏠','أجهزة البيت على التوازي']]};
D['10-3-1']={img:null,figs:[hazards,wetHands,overload,plug,earthWire,doubleIns],
 recap:[['⚠️','العزل التالف والرطوبة وزيادة الحمل مخاطر'],['💧','لا تلمس الأجهزة بيد مبللة'],['🔌','القابس: حي ومتعادل وأرضي'],['⏚','الأرضي يحمي من الغلاف المكهرب']]};
D['10-3-2']={img:null,figs:[fuse,fuseLive,powerCurrent,chooseFuse,bigFuse,breaker],
 eq:[{f:'P = V I',parts:[['P','القدرة','W (واط)'],['V','الجهد','V'],['I','التيار','A']]},{f:'I = P / V',parts:[['I','تيار التشغيل','A']]}],
 recap:[['🧯','المنصهر ينصهر فيقطع الدائرة'],['🟫','يوصل في السلك الحي'],['🔢','قيمته أعلى قليلًا من تيار التشغيل'],['🔁','القاطع يُعاد تشغيله دون استبدال']]};

/* ===================== أدوات الميكانيكا ===================== */
const box=(x,y,w,h,lab,fill='#e0f2fe',st='#0369a1')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${fill}" stroke="${st}" stroke-width="2.5"/>`+(lab?T(x+w/2,y+h/2+6,lab,{s:Math.min(17,h*.38),c:st}):'');
/* سهم قوة مع اسمها عند رأسه */
const FA=(x1,y1,x2,y2,lab,c=K.pos,w=4,o={})=>{const a=Math.atan2(y2-y1,x2-x1),lx=x2+Math.cos(a)*(o.d||22),ly=y2+Math.sin(a)*(o.d||22)+5;return ARW(x1,y1,x2,y2,c,w)+(lab?T(lx+(o.dx||0),ly+(o.dy||0),lab,{s:o.s||14,c}):'')};
const floor=(x1,x2,y)=>`<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="#78716c" stroke-width="3"/>`+Array.from({length:Math.floor((x2-x1)/16)},(_,i)=>`<line x1="${x1+8+i*16}" y1="${y}" x2="${x1+i*16}" y2="${y+9}" stroke="#a8a29e" stroke-width="1.5"/>`).join('');
/* زنبرك رأسي من (x,y) بطول L */
const spring=(x,y,L,n=9,w=14,c='#475569')=>{let d=`M${x},${y} v8`;const st=(L-16)/n;for(let i=0;i<n;i++)d+=` l${i%2?-w:w},${st/2} l${i%2?w:-w},${st/2}`;return W(d+' v8',c,2.6)};
const mass=(x,y,lab,w=44,h=30)=>`<rect x="${x-w/2}" y="${y}" width="${w}" height="${h}" rx="5" fill="#64748b"/>`+T(x,y+h/2+5,lab,{s:12,c:'#fff',ltr:1});
/* محاور رسم بياني: الأصل (x0,y0) */
const axes=(x0,y0,w,h,xl,yl)=>ARW(x0,y0,x0+w,y0,K.ink,2.4)+ARW(x0,y0,x0,y0-h,K.ink,2.4)+T(x0+w-4,y0+24,xl,{s:13,c:K.mute,a:'end'})+T(x0-6,y0-h-8,yl,{s:13,c:K.mute,a:'start'});
const pts=(a,c=K.neg)=>a.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4.5" fill="${c}"/>`).join('');
const person=(x,y,c='#0ea5e9',sc=1)=>`<g transform="translate(${x} ${y}) scale(${sc})"><circle cx="0" cy="-58" r="11" fill="#f2c9a0"/><path d="M-12 -44 h24 l4 34 h-32z" fill="${c}"/><path d="M-10 -10 l-6 34 M10 -10 l6 34" stroke="#334155" stroke-width="7" stroke-linecap="round"/></g>`;
const arc=(cx,cy,r,a0,a1,c=K.amb,w=4)=>{const P=a=>[cx+r*Math.cos(a),cy+r*Math.sin(a)],[x0,y0]=P(a0),[x1,y1]=P(a1),[x2,y2]=P(a1-(a1>a0?.25:-.25));return W(`M${f(x0)},${f(y0)} A${r},${r} 0 ${Math.abs(a1-a0)>Math.PI?1:0},${a1>a0?1:0} ${f(x2)},${f(y2)}`,c,w)+ARW(x2,y2,x1,y1,c,w)};

/* ===================== الصف العاشر – الوحدة الرابعة: تأثيرات القوى ===================== */
const vecForce=()=>SV(box(150,130,120,90,'صندوق')+floor(40,440,220)+`<path d="M100 160 q-20 0 -30 10 l-30 0 v14 l30 0 q10 10 30 10z" fill="#f2c9a0" stroke="#b07a4e" stroke-width="2"/>`+FA(104,175,148,175,'',K.pos,5)+FA(280,175,400,175,'F = 20 N',K.pos,6,{d:-60,dy:-22})+tag(240,60,'للقوة مقدار 20 N واتجاه يحدده السهم',K.ink,'#fff7ed',14));
const coasterForces=()=>{let s=`<path d="M20 250 Q200 250 300 150 T470 60" fill="none" stroke="#94a3b8" stroke-width="6"/>`;
 const x=230,y=208,a=-0.62;s+=`<g transform="rotate(${a*57.3} ${x} ${y})"><rect x="${x-34}" y="${y-30}" width="68" height="30" rx="8" fill="#f97316"/><circle cx="${x-20}" cy="${y+2}" r="7" fill="#334155"/><circle cx="${x+20}" cy="${y+2}" r="7" fill="#334155"/></g>`;
 const cx=x,cy=y-16,ux=Math.cos(a),uy=Math.sin(a),nx=Math.sin(a),ny=-Math.cos(a);
 s+=FA(cx,cy,cx,cy+66,'الوزن',K.pos,4)+FA(cx,cy,cx+Math.sin(a)*80,cy-Math.cos(a)*80,'رد الفعل',K.neg,4)+FA(cx,cy,cx+ux*90,cy+uy*90,'الدفع',K.grn,4)+FA(cx-ux*20,cy-uy*20,cx-ux*95,cy-uy*95,'الاحتكاك ومقاومة الهواء',K.amb,4,{d:30,dy:14,s:12});
 return SV(s)};
const resultant=()=>{let s=box(190,120,100,70,'جسم')+FA(290,155,410,155,'30 N',K.grn,5,{d:28})+FA(190,155,130,155,'10 N',K.pos,5,{d:28});
 s+=ARW(240,240,0,0)+`<line x1="160" y1="226" x2="320" y2="226" stroke="${K.line}" stroke-dasharray="5 5"/>`+FA(190,256,270,256,'',K.amb,7)+tag(370,256,'المحصلة 20 N',K.amb,K.ambL,14)+tag(240,60,'30 − 10 = 20 N نحو اليمين',K.ink,'#fff',14);
 return SV(s.replace(ARW(240,240,0,0),''))};
const tug=(net)=>{let s=floor(20,460,230)+W('M110,170 H370','#a16207',6);const shift=net?`${tr('translate','0 0;24 0;24 0;0 0',3,' keyTimes="0;.5;.9;1"')}`:'';
 s=`<g>${shift}${W('M110,170 H370','#a16207',6)}<line x1="240" y1="150" x2="240" y2="190" stroke="${K.pos}" stroke-width="4"/>${person(90,230,'#2563eb')}${person(60,230,'#2563eb')}${person(390,230,'#16a34a')}${person(420,230,'#16a34a')}</g>`+floor(20,460,230);
 s+=FA(150,110,80,110,'200 N',K.neg,5,{d:34})+FA(330,110,net?430:400,110,net?'300 N':'200 N',K.grn,5,{d:-30,dy:-16});
 s+=tag(240,274,net?'غير متزنة: محصلة 100 N فيتحرك الحبل':'متزنة: المحصلة صفر فيبقى ساكنًا',net?K.pos:K.grn,net?K.posL:K.grnL,13);
 return SV(s)};
const friction=()=>{let s=floor(30,450,200)+`<g>${tr('translate','-30 0;40 0;-30 0',4)}${box(170,130,110,70,'')}${FA(280,165,350,165,'الحركة',K.grn,4)}${FA(170,196,110,196,'الاحتكاك',K.amb,4,{d:40,dy:-14})}</g>`;
 for(let i=0;i<4;i++)s+=`<path d="M${190+i*24} 120 q6 -10 0 -20 q-6 -10 0 -20" fill="none" stroke="#ef4444" stroke-width="2.5">${an('opacity','0;1;0',1.6,` begin="${i*.3}s"`)}</path>`;
 return SV(s+tag(240,262,'يعاكس الحركة ويحوّل جزءًا من الطاقة إلى حرارة',K.ink,K.ambL,13))};
const massSame=()=>{let s=`<circle cx="120" cy="330" r="140" fill="#60a5fa"/><circle cx="360" cy="330" r="140" fill="#cbd5e1"/>`+person(120,190,'#f1f5f9',1.2)+person(360,190,'#f1f5f9',1.2);
 s+=T(120,240,'الأرض',{s:16,c:'#fff'})+T(360,240,'القمر',{s:16,c:K.ink})+tag(240,40,'الكتلة 60 kg في المكانين',K.ink,K.ambL,15);
 return SV(s)};
const weightDiff=()=>{let s=`<line x1="240" y1="20" x2="240" y2="280" stroke="${K.line}" stroke-dasharray="6 6"/>`+person(330,130,'#f1f5f9')+person(120,130,'#f1f5f9');
 s+=FA(330,140,330,264,'600 N',K.pos,5,{d:-6,dx:44})+FA(120,140,120,160,'96 N',K.pos,5,{d:-4,dx:40});
 s+=T(330,40,'على الأرض',{s:15})+T(120,40,'على القمر',{s:15})+tag(240,290,'الوزن يتغير بتغير الجاذبية',K.ink,'#fff',13);
 return SV(s)};
const gBars=()=>{let s=floor(60,440,240)+`<rect x="120" y="40" width="90" height="200" rx="10" fill="#60a5fa"/><rect x="290" y="208" width="90" height="32" rx="8" fill="#94a3b8"/>`;
 s+=T(165,140,'10 N/kg',{s:16,c:'#fff',ltr:1})+T(335,196,'1.6 N/kg',{s:16,ltr:1})+T(165,268,'الأرض',{s:15})+T(335,268,'القمر',{s:15});
 return SV(s)};
const launch=()=>{let s=`<g>${tr('translate','0 10;0 -20;0 10',3)}<path d="M240 40 l26 50 v90 h-52 v-90z" fill="#f1f5f9" stroke="#475569" stroke-width="2.5"/><path d="M214 150 l-20 30 h20z M266 150 l20 30 h-20z" fill="#ef4444"/>`;
 s+=`<path d="M222 180 q18 60 36 0z" fill="#f59e0b">${an('d','M222 180 q18 60 36 0z;M222 180 q18 90 36 0z;M222 180 q18 60 36 0z',.4)}</path></g>`;
 s+=FA(300,160,300,40,'الدفع',K.grn,6,{d:16})+FA(180,120,180,190,'الوزن',K.pos,6,{d:18})+tag(240,286,'الدفع أكبر من الوزن ← تتسارع لأعلى',K.grn,K.grnL,13);
 return SV(s)};
const orbit=()=>{let s=`<circle cx="240" cy="150" r="70" fill="#60a5fa"/><path d="M190 120 q20 -20 40 0 q20 20 40 -6" fill="#86efac"/><circle cx="240" cy="150" r="125" fill="none" stroke="#94a3b8" stroke-dasharray="6 6"/>`;
 s+=`<g><rect x="-14" y="-8" width="28" height="16" rx="4" fill="#f1f5f9" stroke="#475569"/><rect x="-30" y="-4" width="14" height="8" fill="#38bdf8"/><rect x="16" y="-4" width="14" height="8" fill="#38bdf8"/>${mv('M365,150 A125,125 0 1,1 115,150 A125,125 0 1,1 365,150',8)}</g>`;
 s+=FA(365,150,320,150,'الجاذبية',K.pos,4,{d:-60,dy:-16})+tag(240,286,'سقوط حر مستمر حول الأرض',K.ink,'#fff',13);
 return SV(s)};
const reentry=()=>{let s=`<g transform="rotate(-30 240 150)"><path d="M200 120 h80 l20 70 h-120z" fill="#475569"/><path d="M180 190 h120 q-60 40 -120 0z" fill="#f97316">${an('fill','#f97316;#ef4444;#f97316',.6)}</path></g>`;
 for(let i=0;i<5;i++)s+=`<path d="M${200+i*20} ${230+i*6} l${-40} ${30}" stroke="#fb923c" stroke-width="3" opacity=".7">${an('opacity','0;.9;0',.8,` begin="${i*.15}s"`)}</path>`;
 s+=FA(330,190,380,120,'مقاومة الهواء',K.neg,5,{d:20})+FA(170,110,110,190,'الحركة',K.grn,4,{d:20})+tag(240,40,'تبطئ المركبة وترتفع حرارتها',K.pos,K.posL,14);
 return SV(s)};
const accelCar=()=>{let s=floor(20,460,210);const car=(x,o)=>`<g opacity="${o}"><rect x="${x-28}" y="170" width="56" height="26" rx="8" fill="#0ea5e9"/><circle cx="${x-16}" cy="200" r="8" fill="#334155"/><circle cx="${x+16}" cy="200" r="8" fill="#334155"/></g>`;
 [[50,0],[120,5],[230,10],[380,15]].forEach(([x,v],i)=>s+=car(x,.35+i*.22)+T(x,150,v+' m/s',{s:13,c:K.neg,ltr:1})+T(x,236,`t = ${i} s`,{s:12,c:K.mute,ltr:1}));
 s+=tag(240,60,'السرعة تزداد 5 m/s كل ثانية: التسارع 5 m/s²',K.ink,K.ambL,13);
 return SV(s)};
const fma=()=>{let s=floor(40,440,190)+box(160,120,100,70,'m = 2 kg')+FA(260,155,360,155,'F = 10 N',K.pos,6,{d:-50,dy:-26})+FA(180,90,250,90,'a',K.neg,4,{d:14});
 s+=card(110,216,260,60,K.ambL,K.amb)+T(240,254,'a = F ÷ m = 10 ÷ 2 = 5 m/s²',{s:17,c:'#92400e',ltr:1});
 return SV(s)};
const cart=(x,y,lab)=>`<rect x="${x}" y="${y}" width="80" height="44" rx="8" fill="#e0f2fe" stroke="#0369a1" stroke-width="2.5"/><circle cx="${x+18}" cy="${y+50}" r="8" fill="#334155"/><circle cx="${x+62}" cy="${y+50}" r="8" fill="#334155"/>`+T(x+40,y+28,lab,{s:13,c:'#0369a1',ltr:1});
const moreForce=()=>{let s=cart(110,60,'2 kg')+FA(190,82,250,82,'10 N',K.pos,4,{d:28})+FA(110,40,150,40,'a',K.neg,3,{d:12})+floor(40,440,118);
 s+=cart(110,180,'2 kg')+FA(190,202,330,202,'20 N',K.pos,6,{d:28})+FA(110,160,190,160,'2a',K.neg,4,{d:16})+floor(40,440,238)+tag(240,276,'قوة أكبر ← تسارع أكبر (الكتلة ثابتة)',K.ink,K.ambL,13);
 return SV(s)};
const truck=(x,y,full)=>`<rect x="${x}" y="${y}" width="120" height="50" rx="6" fill="${full?'#a16207':'#e2e8f0'}" stroke="#475569" stroke-width="2"/>${full?`<rect x="${x+8}" y="${y-22}" width="50" height="22" fill="#d97706"/><rect x="${x+62}" y="${y-22}" width="50" height="22" fill="#b45309"/>`:''}<rect x="${x+120}" y="${y+10}" width="40" height="40" rx="6" fill="#0ea5e9"/><circle cx="${x+26}" cy="${y+56}" r="10" fill="#334155"/><circle cx="${x+134}" cy="${y+56}" r="10" fill="#334155"/>`;
const moreMass=()=>{let s=truck(60,50,0)+FA(230,80,300,80,'F',K.pos,5,{d:16})+ARW(60,30,180,30,K.neg,4)+T(250,36,'تسارع كبير',{s:13,c:K.neg})+floor(30,450,116);
 s+=truck(60,178,1)+FA(230,208,300,208,'F',K.pos,5,{d:16})+ARW(60,146,100,146,K.neg,4)+T(170,152,'تسارع صغير',{s:13,c:K.neg})+floor(30,450,244)+tag(240,282,'كتلة أكبر ← تسارع أقل (القصور الذاتي)',K.ink,K.ambL,13);
 return SV(s)};
const newton1=()=>{let s=floor(60,420,200)+box(170,130,100,70,'1 kg')+FA(270,165,360,165,'1 N',K.pos,5,{d:22})+ARW(170,104,240,104,K.neg,4)+T(205,92,'a = 1 m/s²',{s:14,c:K.neg,ltr:1});
 return SV(s+tag(240,256,'النيوتن: قوة تُكسب 1 kg تسارعًا 1 m/s²',K.ink,K.ambL,14))};
const brake=()=>{let s=floor(20,460,200);const car=(x,o)=>`<g opacity="${o}"><rect x="${x-28}" y="160" width="56" height="26" rx="8" fill="#0ea5e9"/><circle cx="${x-16}" cy="190" r="8" fill="#334155"/><circle cx="${x+16}" cy="190" r="8" fill="#334155"/></g>`;
 [[50,1],[200,.8],[310,.6],[380,.45]].forEach(([x,o])=>s+=car(x,o));
 s+=FA(120,110,220,110,'اتجاه الحركة',K.grn,4,{d:-60,dy:-20})+FA(400,140,330,140,'القوة المحصلة',K.pos,5,{d:-14,dy:-20})+tag(240,252,'القوة عكس الحركة ← يتباطأ الجسم',K.pos,K.posL,14);
 return SV(s)};
const deform=()=>{let s='';const tl=(x,t,inner)=>card(x,30,140,220)+inner+T(x+70,236,t,{s:15});
 s+=tl(16,'تمديد',spring(86,50,90+0)+FA(86,160,86,200,'',K.pos,4)+`<line x1="56" y1="50" x2="116" y2="50" stroke="${K.ink}" stroke-width="4"/>`);
 s+=tl(170,'ضغط',`<line x1="200" y1="190" x2="280" y2="190" stroke="${K.ink}" stroke-width="4"/>`+spring(240,110,80,9,14).replace('M240,110','M240,110')+FA(240,60,240,104,'',K.pos,4));
 s+=tl(324,'ثني',`<path d="M340 160 Q394 110 448 160" fill="none" stroke="#a16207" stroke-width="10" stroke-linecap="round"/>`+FA(394,70,394,120,'',K.pos,4));
 return SV(s)};
const extension=()=>{let s=`<rect x="60" y="20" width="360" height="12" rx="4" fill="#475569"/>`+spring(150,32,110)+spring(330,32,170)+mass(330,202,'200 g');
 s+=`<line x1="120" y1="142" x2="370" y2="142" stroke="${K.line}" stroke-dasharray="5 5"/>`+W('M400,142 V202',K.pos,3)+W('M392,142 h16 M392,202 h16',K.pos,3)+T(436,178,'x',{s:20,c:K.pos,ltr:1,it:1});
 s+=T(150,170,'L₀',{s:16,ltr:1})+T(330,260,'L',{s:16,ltr:1})+tag(240,288,'الاستطالة x = L − L₀',K.pos,K.posL,14);
 return SV(s)};
const hookeLab=()=>{let s=`<rect x="70" y="260" width="140" height="12" fill="#475569"/><rect x="86" y="30" width="10" height="232" fill="#64748b"/><rect x="86" y="30" width="110" height="10" fill="#64748b"/>`+spring(180,40,110)+mass(180,150,'100 g')+mass(180,182,'100 g');
 s+=`<rect x="226" y="36" width="26" height="220" fill="#fef9c3" stroke="#a16207"/>`+Array.from({length:22},(_,i)=>`<line x1="226" y1="${40+i*10}" x2="${i%5?236:244}" y2="${40+i*10}" stroke="#a16207" stroke-width="1.5"/>`).join('');
 s+=person(380,220,'#7c3aed').replace('scale(1)','scale(1)')+`<line x1="368" y1="160" x2="200" y2="160" stroke="${K.grn}" stroke-width="2" stroke-dasharray="6 4"/>`+tag(330,280,'العين في مستوى القراءة',K.grn,K.grnL,13);
 return SV(s)};
const graphLine=()=>{let s=axes(70,250,370,220,'الاستطالة cm','القوة N')+W('M70,250 L380,60',K.neg,3)+pts([[132,212],[194,174],[256,136],[318,98],[380,60]]);
 return SV(s+tag(260,286,'خط مستقيم يمر بنقطة الأصل',K.neg,K.negL,13))};
const elasticPlastic=()=>{let s=`<line x1="240" y1="14" x2="240" y2="286" stroke="${K.line}" stroke-dasharray="6 6"/>`;
 s+=`<path d="M300 120 Q360 ${120} 420 120" fill="none" stroke="#f59e0b" stroke-width="8" stroke-linecap="round">${an('d','M300 120 Q360 120 420 120;M300 120 Q360 200 420 120;M300 120 Q360 120 420 120',2)}</path>`+T(360,240,'مرن: يعود لشكله',{s:15,c:K.grn});
 s+=`<path d="M60 150 q30 -30 60 0 q30 30 60 0 v30 h-120z" fill="#a78bfa"/>`+T(120,240,'لدن: لا يعود',{s:15,c:K.pos});
 return SV(s)};
const springUses=()=>{let s=card(20,30,200,230)+card(260,30,200,230);
 s+=`<rect x="100" y="50" width="40" height="150" rx="10" fill="#e2e8f0" stroke="#475569" stroke-width="2"/>`+spring(120,60,90,7,8)+`<path d="M120 200 v30 m-8 0 h16" stroke="${K.ink}" stroke-width="3"/>`+T(120,252,'ميزان زنبركي',{s:14});
 s+=`<rect x="300" y="70" width="120" height="30" rx="8" fill="#0ea5e9"/>`+spring(360,100,80,8,14)+`<circle cx="360" cy="200" r="24" fill="#334155"/>`+T(360,252,'نوابض السيارة',{s:14});
 return SV(s)};
const hooke3=()=>{let s=`<rect x="40" y="20" width="400" height="12" rx="4" fill="#475569"/>`;
 [[100,1,60],[240,2,100],[380,3,140]].forEach(([x,n,L])=>{s+=spring(x,32,L);for(let i=0;i<n;i++)s+=mass(x,32+L+i*26,'1 N',44,24);s+=T(x,268,`x = ${n*2} cm`,{s:15,c:K.pos,ltr:1})});
 return SV(s+tag(240,294,'ضعف القوة ← ضعف الاستطالة',K.ink,K.ambL,13))};
const fkx=()=>{let s=spring(110,30,140)+mass(110,170,'F',44,30)+T(150,110,'k',{s:20,ltr:1,it:1});
 s+=card(200,80,250,140,K.ambL,K.amb)+T(325,120,'k = 50 N/m',{s:17,c:'#92400e',ltr:1})+T(325,152,'x = 0.1 m',{s:17,c:'#92400e',ltr:1})+T(325,196,'F = 50 × 0.1 = 5 N',{s:17,c:'#92400e',w:900,ltr:1});
 return SV(s)};
const stiff=()=>{let s=axes(70,250,370,220,'الاستطالة','القوة')+W('M70,250 L200,50',K.pos,3.5)+W('M70,250 L420,140',K.neg,3.5);
 return SV(s+tag(250,70,'ميل أكبر: k أكبر (أصلب)',K.pos,K.posL,13)+tag(380,190,'ميل أقل: أليَن',K.neg,K.negL,13))};
const propLimit=()=>{let s=axes(70,250,370,220,'الاستطالة','القوة')+W('M70,250 L250,110 Q330,60 420,48',K.neg,3.5)+`<circle cx="250" cy="110" r="7" fill="${K.pos}"/>`;
 return SV(s+tag(180,96,'حد التناسب',K.pos,K.posL,13)+tag(340,140,'بعده ينحني المنحنى',K.ink,'#fff',12))};
const toMetre=()=>SV(card(40,70,180,100,'#fff7ed',K.cuL)+T(130,130,'5 cm',{s:30,c:K.cu,w:900,ltr:1})+ARW(230,120,270,120,K.ink,4)+card(280,70,170,100,K.grnL,K.grn)+T(365,130,'0.05 m',{s:30,c:K.grn,w:900,ltr:1})+tag(240,240,'حوّل إلى المتر قبل حساب k بوحدة N/m',K.ink,K.ambL,14));
/* ===================== الصف العاشر – الوحدة الخامسة: العزم ومركز الكتلة ===================== */
const nut=(x,y)=>`<polygon points="${[0,1,2,3,4,5].map(i=>`${f(x+20*Math.cos(i*Math.PI/3))},${f(y+20*Math.sin(i*Math.PI/3))}`).join(' ')}" fill="#94a3b8" stroke="#475569" stroke-width="2"/>`;
const spanner=(x,y,len=230,rot=0)=>`<g transform="rotate(${rot} ${x} ${y})"><rect x="${x}" y="${y-12}" width="${len}" height="24" rx="12" fill="#64748b"/><circle cx="${x}" cy="${y}" r="30" fill="#64748b"/><circle cx="${x}" cy="${y}" r="18" fill="#fff"/></g>`;
const momentTurn=()=>{let s=`<g>${tr('rotate','0 130 170;-12 130 170;0 130 170',3)}${spanner(130,170,220)}${FA(340,150,340,90,'F',K.pos,5,{d:18})}</g>`+nut(130,170)+arc(130,170,62,-.3,-2.2,K.amb,4)+tag(240,270,'العزم: الأثر الدوراني للقوة',K.ink,K.ambL,14);return SV(s)};
const perpDist=()=>{let s=`<rect x="60" y="140" width="380" height="16" rx="4" fill="#a16207"/><circle cx="60" cy="148" r="10" fill="#334155"/>`+T(60,190,'المفصلة',{s:13,c:K.mute});
 s+=FA(400,240,400,160,'F',K.pos,5,{d:-90,dx:22})+W('M60,120 H400',K.neg,2.4).replace('stroke-linecap="round"','stroke-dasharray="7 5"')+W('M60,112 v16 M400,112 v16',K.neg,2.4)+T(230,108,'d (البعد العمودي)',{s:15,c:K.neg});
 return SV(s+tag(240,280,'يعتمد العزم على القوة F والبعد العمودي d',K.ink,K.ambL,13))};
const mfd=()=>{let s=spanner(90,110,280)+nut(90,110)+FA(360,90,360,30,'F = 20 N',K.pos,5,{d:14})+W('M90,150 H360',K.neg,2.4)+W('M90,142 v16 M360,142 v16',K.neg,2.4)+T(225,172,'d = 0.5 m',{s:15,c:K.neg,ltr:1});
 s+=card(110,200,260,64,K.ambL,K.amb)+T(240,240,'M = 20 × 0.5 = 10 N·m',{s:18,c:'#92400e',ltr:1});return SV(s)};
const cwAcw=()=>{let s=`<circle cx="130" cy="140" r="12" fill="${K.ink}"/>`+arc(130,140,70,-2.4,.8,K.neg,5)+T(130,256,'مع عقارب الساعة',{s:15,c:K.neg});
 s+=`<circle cx="350" cy="140" r="12" fill="${K.ink}"/>`+arc(350,140,70,.7,-2.5,K.pos,5)+T(350,256,'عكس عقارب الساعة',{s:15,c:K.pos});return SV(s)};
const doorPush=()=>{let s=`<rect x="40" y="40" width="20" height="230" fill="#94a3b8"/>`+`<rect x="60" y="56" width="360" height="18" rx="4" fill="#a16207"/><rect x="60" y="196" width="360" height="18" rx="4" fill="#a16207"/>`;
 s+=FA(110,30,110,54,'',K.pos,4)+T(110,110,'قرب المفصلة: صعب',{s:14,c:K.pos})+FA(400,170,400,194,'',K.grn,4)+T(330,250,'عند المقبض: سهل',{s:14,c:K.grn})+`<circle cx="395" cy="205" r="7" fill="#fde68a"/>`;
 s+=T(30,160,'المحور',{s:12,c:K.mute,a:'start'});return SV(s)};
const tools=()=>{let s='';const tl=(x,t,inner)=>card(x,30,140,220)+inner+T(x+70,236,t,{s:15});
 s+=tl(16,'مفتاح الربط',spanner(46,100,90,-20)+nut(46,100));
 s+=tl(170,'العتلة',`<path d="M190 180 L300 110" stroke="#475569" stroke-width="9" stroke-linecap="round"/><polygon points="226,160 210,190 242,190" fill="${K.amb}"/><rect x="186" y="160" width="26" height="26" fill="#a8a29e"/>`);
 s+=tl(324,'المقص',`<circle cx="360" cy="170" r="14" fill="none" stroke="#e11d48" stroke-width="6"/><circle cx="400" cy="170" r="14" fill="none" stroke="#e11d48" stroke-width="6"/><path d="M366 156 L420 70 M394 156 L360 70" stroke="#94a3b8" stroke-width="7" stroke-linecap="round"/>`);
 return SV(s)};
const beam=(L,R,dl,dr,lab)=>{let s=`<polygon points="240,170 220,206 260,206" fill="${K.amb}"/><rect x="40" y="158" width="400" height="12" rx="4" fill="#a16207"/>`;
 const xl=240-dl*60,xr=240+dr*60;s+=box(xl-24,118,48,40,L+' N','#fee2e2','#b91c1c')+box(xr-24,118,48,40,R+' N','#dbeafe','#1d4ed8');
 return s};
const principle=()=>{let s=beam(6,4,2,3)+T(120,240,'6 × 2 = 12 N·m',{s:15,c:'#b91c1c',ltr:1})+T(360,240,'4 × 3 = 12 N·m',{s:15,c:'#1d4ed8',ltr:1});
 s+=T(120,262,'عكس عقارب الساعة',{s:12,c:K.mute})+T(360,262,'مع عقارب الساعة',{s:12,c:K.mute})+tag(240,60,'العزوم متساوية ← الجسم متزن',K.grn,K.grnL,14);return SV(s)};
const twoConds=()=>SV(card(30,70,190,150,K.grnL,K.grn)+T(125,140,'Σ F = 0',{s:30,c:K.grn,w:900,ltr:1})+T(125,184,'القوة المحصلة صفر',{s:14,c:K.grn})+card(260,70,190,150,K.grnL,K.grn)+T(355,140,'Σ M = 0',{s:30,c:K.grn,w:900,ltr:1})+T(355,184,'محصلة العزوم صفر',{s:14,c:K.grn})+T(240,256,'شرطا الاتزان معًا',{s:16}));
const seesaw=()=>{let s=`<polygon points="240,200 214,250 266,250" fill="${K.amb}"/>`+floor(40,440,250)+`<g>${tr('rotate','-2 240 196;2 240 196;-2 240 196',4)}<rect x="40" y="190" width="400" height="12" rx="4" fill="#a16207"/>${person(170,190,'#2563eb',1.15)}${person(410,190,'#16a34a',.8)}</g>`;
 return SV(s+tag(170,40,'ثقيل: قريب من المحور',K.neg,K.negL,13)+tag(380,60,'خفيف: بعيد عنه',K.grn,K.grnL,13))};
const steps3=()=>{let s='';[['١','حدّد المحور'],['٢','احسب كل عزم: F × d'],['٣','ساوِ العزوم في الاتجاهين']].forEach(([n,t],i)=>{const y=34+i*84;s+=card(40,y,400,68)+`<circle cx="400" cy="${y+34}" r="20" fill="${K.neg}"/>`+T(400,y+41,n,{s:18,c:'#fff'})+T(360,y+41,t,{s:17,a:'end'})});return SV(s)};
const reaction=()=>{let s=beam(6,4,2,3)+FA(240,206,240,280,'',K.grn,0)+FA(240,250,240,176,'',K.grn,5)+T(240,290,'رد الفعل = 6 + 4 = 10 N',{s:15,c:K.grn});
 s=beam(6,4,2,3).replace('<polygon points="240,170 220,206 260,206"','<polygon points="240,170 220,206 260,206"')+FA(240,280,240,214,'',K.grn,6)+tag(240,60,'رد الفعل عند المحور = 6 + 4 = 10 N',K.grn,K.grnL,14);return SV(s)};
const cm=()=>{let s=`<path d="M120 80 Q200 30 300 70 Q380 100 360 170 Q340 240 240 230 Q130 220 110 160 Q100 110 120 80z" fill="#fde68a" stroke="#a16207" stroke-width="3"/><circle cx="240" cy="140" r="8" fill="${K.pos}"/>`;
 return SV(s+FA(240,148,240,260,'الوزن',K.pos,5,{d:-4,dx:40})+tag(330,40,'مركز الكتلة',K.pos,K.posL,14))};
const shapesCM=()=>{let s=`<rect x="30" y="80" width="120" height="120" fill="#e0f2fe" stroke="#0369a1" stroke-width="3"/><circle cx="90" cy="140" r="7" fill="${K.pos}"/>`+`<circle cx="240" cy="140" r="60" fill="#e0f2fe" stroke="#0369a1" stroke-width="3"/><circle cx="240" cy="140" r="7" fill="${K.pos}"/>`+`<circle cx="390" cy="140" r="60" fill="none" stroke="#0369a1" stroke-width="18"/><circle cx="390" cy="140" r="7" fill="${K.pos}"/>`;
 return SV(s+T(90,240,'مربع',{s:14})+T(240,240,'قرص',{s:14})+T(390,240,'حلقة',{s:14})+tag(390,270,'خارج المادة!',K.pos,K.posL,12))};
const plumb=()=>{let s=`<path d="M120 60 L360 40 L400 200 L200 250 L90 170z" fill="#e0f2fe" stroke="#0369a1" stroke-width="3"/>`;
 s+=`<circle cx="120" cy="60" r="6" fill="${K.ink}"/><circle cx="360" cy="40" r="6" fill="${K.ink}"/>`+W('M120,60 L262,262',K.pos,2.4).replace('stroke-linecap="round"','stroke-dasharray="7 5"')+W('M360,40 L190,248',K.neg,2.4).replace('stroke-linecap="round"','stroke-dasharray="7 5"');
 s+=`<circle cx="237" cy="155" r="8" fill="${K.amb}"/>`+tag(330,268,'التقاطع = مركز الكتلة',K.amb,K.ambL,13)+T(80,40,'تعليق ١',{s:12,c:K.pos})+T(420,30,'تعليق ٢',{s:12,c:K.neg});return SV(s)};
const tipBox=(ang,ok)=>{let s=floor(30,450,240);const px=290,py=240,r=ang*Math.PI/180,c=Math.cos(r),sn=Math.sin(r);
 s+=`<g transform="rotate(${ang} ${px} ${py})"><rect x="${px-90}" y="${py-170}" width="90" height="170" fill="#e0f2fe" stroke="#0369a1" stroke-width="3"/><circle cx="${px-45}" cy="${py-85}" r="7" fill="${K.pos}"/></g>`;
 const gx=px+c*-45-sn*-85,gy=py+sn*-45+c*-85;
 s+=W(`M${f(gx)},${f(gy)} V${py}`,K.pos,2.4).replace('stroke-linecap="round"','stroke-dasharray="6 5"')+`<circle cx="${f(gx)}" cy="${py}" r="5" fill="${K.pos}"/><circle cx="${px}" cy="${py}" r="5" fill="${K.ink}"/>`;
 s+=ok?arc(px,py,120,-2.2,-2.6,K.grn,3):arc(px,py,120,-1.9,-1.4,K.pos,3);
 s+=tag(240,280,ok?'الخط الرأسي داخل القاعدة ← يعود مستقرًا':'الخط الرأسي خارج القاعدة ← ينقلب',ok?K.grn:K.pos,ok?K.grnL:K.posL,13);
 return SV(s)};
const stableCars=()=>{let s=floor(20,460,240)+`<path d="M40 214 h170 q-10 -30 -50 -34 h-60 q-40 4 -60 34z" fill="#e11d48"/><circle cx="80" cy="226" r="16" fill="#334155"/><circle cx="180" cy="226" r="16" fill="#334155"/>`+T(125,270,'منخفض وقاعدته عريضة',{s:13,c:K.grn});
 s+=`<rect x="320" y="60" width="90" height="150" rx="10" fill="#94a3b8"/><circle cx="340" cy="222" r="14" fill="#334155"/><circle cx="390" cy="222" r="14" fill="#334155"/>`+T(365,270,'مرتفع: أقل استقرارًا',{s:13,c:K.pos});
 return SV(s)};

D['10-4-1']={img:null,figs:[vecForce,coasterForces,resultant,()=>tug(0),()=>tug(1),friction],eq:[{f:'Fnet = F₁ − F₂',parts:[['Fnet','القوة المحصلة','N'],['F₁ , F₂','قوتان متعاكستان','N']]}],
 recap:[['➡️','القوة كمية متجهة تقاس بالنيوتن'],['🎢','على القطار: وزن ورد فعل واحتكاك ودفع'],['⚖️','متزنة ← سكون أو سرعة ثابتة'],['🚀','غير متزنة ← تسارع']]};
D['10-4-2']={img:null,figs:[massSame,weightDiff,gBars,launch,orbit,reentry],eq:[{f:'W = m g',parts:[['W','الوزن','N'],['m','الكتلة','kg'],['g','شدة مجال الجاذبية','N/kg']]}],
 recap:[['🧱','الكتلة لا تتغير بتغير المكان'],['⬇️','الوزن يتغير بتغير الجاذبية'],['🚀','للإقلاع: الدفع أكبر من الوزن'],['🛰️','الطفو في المدار سقوط حر']]};
D['10-4-3']={img:null,figs:[accelCar,fma,moreForce,moreMass,newton1,brake],eq:[{f:'F = m a',parts:[['F','القوة المحصلة','N'],['m','الكتلة','kg'],['a','التسارع','m/s²']]},{f:'a = (v − u) / t',parts:[['v , u','السرعة النهائية والابتدائية','m/s'],['t','الزمن','s']]}],
 recap:[['📈','التسارع معدل تغير السرعة'],['🟰','F = m a'],['🚚','كتلة أكبر ← تسارع أقل'],['↩️','القوة عكس الحركة ← تباطؤ']]};
D['10-4-4']={img:null,figs:[deform,extension,hookeLab,graphLine,elasticPlastic,springUses],eq:[{f:'x = L − L₀',parts:[['x','الاستطالة','m'],['L','الطول الجديد','m'],['L₀','الطول الأصلي','m']]}],
 recap:[['🔧','القوى تمدد وتضغط وتثني'],['📏','الاستطالة = الطول الجديد − الأصلي'],['📉','القوة والاستطالة: خط مستقيم'],['🔁','المرن يعود، واللدن لا يعود']]};
D['10-4-5']={img:null,figs:[hooke3,fkx,stiff,propLimit,toMetre],eq:[{f:'F = k x',parts:[['F','القوة','N'],['k','ثابت الزنبرك','N/m'],['x','الاستطالة','m']]}],
 recap:[['🪝','الاستطالة تتناسب مع القوة'],['🟰','F = k x'],['📐','k هو الميل: أكبر = أصلب'],['⚠️','بعد حد التناسب ينحني المنحنى']]};
D['10-5-1']={img:null,figs:[momentTurn,perpDist,mfd,cwAcw,doorPush,tools],eq:[{f:'M = F × d',parts:[['M','العزم','N·m'],['F','القوة','N'],['d','البعد العمودي','m']]}],
 recap:[['🔄','العزم أثر دوراني للقوة'],['📏','يعتمد على القوة والبعد العمودي'],['🕒','مع عقارب الساعة أو عكسها'],['🚪','ادفع الباب بعيدًا عن المفصلة']]};
D['10-5-2']={img:null,figs:[principle,twoConds,seesaw,steps3,reaction],eq:[{f:'F₁ d₁ = F₂ d₂',parts:[['F₁ , F₂','القوتان على جانبي المحور','N'],['d₁ , d₂','بعدا القوتين','m']]}],
 recap:[['⚖️','في الاتزان: عزوم الاتجاهين متساوية'],['0️⃣','المحصلة صفر والعزوم صفر'],['🛝','الثقيل قريب والخفيف بعيد'],['⬆️','رد الفعل = مجموع القوى الأخرى']]};
D['10-5-3']={img:null,figs:[cm,shapesCM,plumb,()=>tipBox(18,1),()=>tipBox(40,0),stableCars],
 recap:[['🎯','مركز الكتلة: نقطة تأثير الوزن'],['⭕','قد يقع خارج الجسم كالحلقة'],['📍','خطا الشاقول يتقاطعان عنده'],['🏎️','للاستقرار: مركز منخفض وقاعدة عريضة']]};

/* صور الوحدة في ملف واحد (لحد عدد الملفات)، تُقصّ في المتصفح وتُحفظ مؤقتًا */
const CUT=new Map();
function cut([src,i,n]){const k=src+'#'+i;if(!CUT.has(k))CUT.set(k,new Promise((ok,no)=>{const im=new Image();im.onload=()=>{const h=im.naturalHeight/n,c=document.createElement('canvas');c.width=im.naturalWidth;c.height=Math.round(h);c.getContext('2d').drawImage(im,0,Math.round(i*h),c.width,c.height,0,0,c.width,c.height);c.toBlob(b=>b?ok(URL.createObjectURL(b)):no(),'image/jpeg',.9)};im.onerror=no;im.src=src}));return CUT.get(k)}
function fill(root){root.querySelectorAll('[data-dkimg]').forEach(el=>{const d=D[el.dataset.dkimg];if(!d)return;cut(d.img).then(u=>{if(el.tagName==='IMG')el.src=u;else el.style.backgroundImage=`url("${u}")`;el.classList.add('ready')}).catch(()=>{})})}
/* عرض تلقائي للدروس التي لم تُرسم لها رسوم خاصة بعد: كل رسم من رسوم الدرس بجانب الفكرة الأقرب إليه، وبطاقات الخلاصة من المصطلحات */
const words=h=>String(h).replace(/<[^>]+>/g,' ').replace(/[\u064B-\u065F\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').split(/[^\u0600-\u06FFa-zA-Z0-9]+/).map(w=>w.replace(/^(وال|بال|فال|كال|لل|ال|و)/,'')).filter(w=>w.length>2);
function auto(x,IL,A){const l=x.l,P=l.p||[],figs=new Array(P.length).fill(null),caps=[];const used=new Set();
 IL.forEach(il=>{const c=new Set(words(il.cap));let best=-1,bs=-1;P.forEach((p,k)=>{if(used.has(k))return;const sc=words(p).filter(w=>c.has(w)).length;if(sc>bs){bs=sc;best=k}});if(best>=0){used.add(best);figs[best]=()=>il.svg;caps[best]=il.cap}});
 const clause=t=>{const s=A.strip(t).trim();if(s.length<=110)return t;const m=s.match(/^[^،.؛:]{12,110}[،.؛:]/);return m?m[0].replace(/[،؛:]$/,'.'):s.slice(0,100).replace(/\s+\S*$/,'')+'…'};
 const recap=(l.k||[]).slice(0,4).map(([a,b],j)=>[A.ar(j+1),`<b>${a}</b>: ${clause(b)}`]);
 return{auto:1,img:null,figs,caps,recap:recap.length>=2?recap:null}}
window.DECK={has:id=>!!D[id],get:id=>D[id],auto,fill,all:()=>D};
})();
