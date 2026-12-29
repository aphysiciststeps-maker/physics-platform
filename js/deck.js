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
const ISO=t=>t.replace(/[0-9A-Za-zΩ°ληΔθ√₀-₉⁰-⁹⁻¹²³·][0-9A-Za-zΩ°ληΔθ√₀-₉⁰-⁹⁻¹²³· .,=÷×+\-−/()%±∝≈]*[0-9A-Za-zΩ°ληΔθ₀-₉⁰-⁹¹²³)%]|[0-9A-Za-zΩ]/g,m=>'\u2066'+m+'\u2069');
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
/* اتجاه النقاط = التيار الاصطلاحي: يخرج من القطب الموجب (الخط الطويل يسار الخلية) */
const CCWL='M240,70 H80 V230 H400 V70 Z';
const circuitParts=()=>{let s=W(LOOP)+flow(CCWL,8,6);
 s+=cellH(160,70)+swS(320,70)+lampS(400,150)+resS(240,230)+`<circle cx="80" cy="150" r="0"/>`;
 s+=tag(160,38,'خلية (مصدر جهد)',K.ink,K.ambL,13)+tag(320,38,'مفتاح',K.ink,'#f1f5f9',13)+tag(430,196,'مصباح',K.ink,'#fff7ed',13)+tag(240,272,'مقاومة',K.ink,'#f1f5f9',13)+tag(110,150,'أسلاك',K.mute,'#fff',12);
 return SV(s)};
const ammeter=()=>{let s=W(LOOP)+flow(CCWL,8,5);
 s+=cellH(240,70,'6 V')+lampS(400,150)+meter(240,230,'A')+tag(240,276,'الأميتر على التوالي: يمر فيه التيار نفسه',K.neg,K.negL,13)+tag(110,150,'0.5 A',K.neg,'#fff',14);
 return SV(s)};
const voltmeter=()=>{let s=W(LOOP)+flow(CCWL,8,5)+W('M400,110 H450 V190 H400',K.grn,2.5);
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
 const c=(ox,rev)=>{const P=`M${ox+30},70 H${ox+190} V210 H${ox+30} Z`;return W(P)+(rev?'':flow(`M${ox+110},70 H${ox+30} V210 H${ox+190} V70 Z`,6,4))+cellH(ox+110,70)+diodeS(ox+110,210,rev)+lampS(ox+190,140,!rev)};
 s+=c(250,0)+c(10,1)+T(360,262,'اتجاه السماح: يمر التيار',{s:14,c:K.grn})+T(120,262,'الاتجاه المعاكس: لا يمر',{s:14,c:K.pos});
 return SV(s)};
const series=()=>{const P='M80,70 H400 V230 H80 Z';let s=W(P)+flow(CCWL,8,5);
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

/* ===================== الصف العاشر – الوحدة السادسة: الشغل والقدرة ===================== */
const bar=(x,y,h,max,fill,lab)=>`<rect x="${x}" y="${y-max}" width="34" height="${max}" rx="6" fill="#f1f5f9" stroke="${K.line}"/><rect x="${x}" y="${y-h}" width="34" height="${h}" rx="6" fill="${fill}"/>`+T(x+17,y+20,lab,{s:12,c:K.mute});
const hand=(x,y)=>`<path d="M${x} ${y-12} q-20 0 -30 10 l-30 0 v14 l30 0 q10 10 30 10z" fill="#f2c9a0" stroke="#b07a4e" stroke-width="2"/>`;
const workPush=()=>{let s=floor(30,450,210)+`<rect x="70" y="140" width="90" height="70" rx="8" fill="#e0f2fe" stroke="#0369a1" stroke-width="2" stroke-dasharray="6 5" opacity=".6"/>`;
 s+=`<g>${tr('translate','0 0;230 0;230 0;0 0',4,' keyTimes="0;.6;.9;1"')}${box(70,140,90,70,'')}${hand(70,176)}${FA(165,175,215,175,'F',K.pos,5,{d:16})}</g>`;
 s+=W('M115,236 H345',K.neg,2.4)+W('M115,228 v16 M345,228 v16',K.neg,2.4)+T(230,262,'d: المسافة في اتجاه القوة',{s:14,c:K.neg});
 return SV(s+tag(240,50,'قوة + حركة في اتجاهها = شغل',K.ink,K.ambL,14))};
const workEnergy=()=>{let s=person(110,220,'#0ea5e9')+FA(140,170,200,170,'',K.pos,5)+box(206,140,80,80,'')+floor(40,440,220);
 s+=`<g>${bar(316,200,0,120,K.amb,'الجسم')}<rect x="316" y="80" width="34" height="0" rx="6" fill="${K.amb}">${an('height','0;110;110',3)}${an('y','200;90;90',3)}</rect></g>`;
 s+=`<g>${bar(410,200,0,120,K.grn,'أنت')}<rect x="410" y="80" width="34" height="120" rx="6" fill="${K.grn}">${an('height','120;10;10',3)}${an('y','80;190;190',3)}</rect></g>`;
 return SV(s+tag(220,40,'الشغل = الطاقة المنقولة، ويقاس بالجول J',K.ink,K.ambL,13))};
const pushWall=()=>{let s=`<rect x="300" y="30" width="90" height="220" fill="#a8a29e"/>`+Array.from({length:7},(_,i)=>`<line x1="300" y1="${60+i*30}" x2="390" y2="${60+i*30}" stroke="#78716c"/>`).join('')+floor(30,450,250)+person(240,250,'#e11d48')+FA(250,170,296,170,'',K.pos,5);
 return SV(s+tag(150,80,'الجدار لا يتحرك: d = 0',K.ink,'#fff',14)+tag(150,116,'إذن الشغل W = 0',K.pos,K.posL,14))};
const carryBag=()=>{let s=floor(30,450,250)+`<g>${tr('translate','-60 0;60 0;-60 0',4)}${person(140,250,'#16a34a')}<rect x="150" y="170" width="40" height="34" rx="6" fill="#a16207"/>${FA(170,170,170,100,'قوة الحمل',K.pos,5,{d:14})}</g>`+FA(120,80,330,80,'',K.grn,0).replace(/.*/,'');
 s+=FA(260,276,400,276,'الحركة',K.grn,5,{d:30,dy:-2});
 return SV(s+tag(380,40,'القوة عمودية على الحركة',K.ink,K.ambL,13)+tag(380,76,'فلا تبذل شغلًا',K.pos,K.posL,13))};
const lift=()=>{let s=floor(30,300,260)+`<g>${tr('translate','0 0;0 -140;0 -140;0 0',4,' keyTimes="0;.55;.9;1"')}${box(110,200,80,60,'')}${FA(150,200,150,150,'',K.pos,5)}</g>`;
 s+=W('M60,260 V120',K.neg,2.4)+W('M52,260 h16 M52,120 h16',K.neg,2.4)+T(40,194,'h',{s:18,c:K.neg,ltr:1,it:1});
 s+=`<rect x="350" y="80" width="40" height="160" rx="8" fill="#f1f5f9" stroke="${K.line}"/><rect x="350" y="240" width="40" height="0" rx="8" fill="#8b5cf6">${an('height','0;150;150;0',4,' keyTimes="0;.55;.9;1"')}${an('y','240;90;90;240',4,' keyTimes="0;.55;.9;1"')}</rect>`+T(370,266,'طاقة وضع',{s:13,c:'#6d28d9'});
 return SV(s+tag(240,40,'الشغل ضد الجاذبية يصبح طاقة وضع',K.ink,K.ambL,13))};
const frictionHeat=()=>{let s=floor(30,450,200)+`<g>${tr('translate','-40 0;40 0;-40 0',3)}${box(180,130,110,70,'')}${FA(170,196,110,196,'الاحتكاك',K.amb,4,{d:40,dy:-14})}</g>`;
 for(let i=0;i<5;i++)s+=`<path d="M${180+i*24} 200 q6 14 0 28" fill="none" stroke="#ef4444" stroke-width="2.5">${an('opacity','0;1;0',1.2,` begin="${i*.2}s"`)}</path>`;
 return SV(s+tag(240,262,'شغل الاحتكاك يتحول إلى طاقة حرارية',K.pos,K.posL,14))};
const calcFd=()=>floor(30,450,160)+'';
const workCalc=()=>SV(floor(30,450,150)+box(150,80,90,70,'')+FA(240,115,320,115,'F = 50 N',K.pos,5,{d:-40,dy:-24})+W('M150,174 H390',K.neg,2.4)+W('M150,166 v16 M390,166 v16',K.neg,2.4)+T(270,198,'d = 4 m',{s:15,c:K.neg,ltr:1})+card(110,214,260,60,K.ambL,K.amb)+T(240,252,'W = 50 × 4 = 200 J',{s:18,c:'#92400e',ltr:1}));
const mgh=()=>SV(floor(30,250,250)+box(90,90,80,60,'10 kg')+FA(130,90,130,50,'',K.pos,4)+W('M60,250 V150',K.neg,2.4)+W('M52,250 h16 M52,150 h16',K.neg,2.4)+T(36,206,'2 m',{s:14,c:K.neg,ltr:1})+card(250,90,210,130,K.ambL,K.amb)+T(355,128,'W = m g h',{s:18,c:'#92400e',ltr:1})+T(355,162,'= 10 × 10 × 2',{s:16,c:'#92400e',ltr:1})+T(355,196,'= 200 J',{s:20,c:'#92400e',w:900,ltr:1}));
const ladder=(items)=>{let s='';items.forEach(([a,b],i)=>{const x=30+i*150;s+=card(x,100,130,80,i?K.ambL:'#fff',i?K.amb:K.line)+T(x+65,150,a,{s:22,c:i?'#92400e':K.ink,w:900,ltr:1})+T(x+65,210,b,{s:13,c:K.mute,ltr:1});if(i)s+=ARW(x-18,140,x-2,140,K.ink,3)});return SV(s)};
const jUnits=()=>ladder([['1 J','1 J'],['1 kJ','= 1000 J'],['1 MJ','= 1 000 000 J']]);
const fwd=()=>SV(card(40,70,400,80,'#fff7ed',K.cuL)+T(240,120,'F = W ÷ d',{s:26,c:K.cu,w:900,ltr:1})+card(80,180,320,70,K.ambL,K.amb)+T(240,224,'= 600 J ÷ 3 m = 200 N',{s:19,c:'#92400e',ltr:1}));
const constSpeed=()=>{let s=floor(30,450,200)+`<g>${tr('translate','-30 0;30 0;-30 0',4)}${box(180,130,110,70,'')}${FA(290,165,370,165,'الدفع 30 N',K.pos,5,{d:-30,dy:-22})}${FA(180,196,100,196,'الاحتكاك 30 N',K.amb,5,{d:-30,dy:-22})}</g>`;
 return SV(s+tag(240,256,'سرعة ثابتة: الدفع = الاحتكاك',K.grn,K.grnL,14))};
const clock=(x,y,r=30,dur=3)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="${K.ink}" stroke-width="3"/><line x1="${x}" y1="${y}" x2="${x}" y2="${y-r*.75}" stroke="${K.pos}" stroke-width="3" stroke-linecap="round">${tr('rotate',`0 ${x} ${y};360 ${x} ${y}`,dur)}</line><rect x="${x-6}" y="${y-r-10}" width="12" height="8" fill="${K.ink}"/>`;
const powerIdea=()=>SV(clock(120,130,46,2)+clock(360,130,46,6)+T(120,220,'شغل سريع: قدرة كبيرة',{s:15,c:K.grn})+T(360,220,'الشغل نفسه ببطء: قدرة أقل',{s:15,c:K.pos})+tag(240,270,'القدرة: معدل بذل الشغل',K.ink,K.ambL,14));
const watt=()=>SV(clock(110,130,46,1)+card(200,80,250,110,K.ambL,K.amb)+T(325,130,'1 W = 1 J/s',{s:26,c:'#92400e',w:900,ltr:1})+T(325,170,'جول واحد في كل ثانية',{s:14,c:'#92400e'}));
const pwt=()=>SV(card(40,60,400,80,'#fff7ed',K.cuL)+T(240,110,'P = W ÷ t',{s:26,c:K.cu,w:900,ltr:1})+card(80,170,320,70,K.ambL,K.amb)+T(240,214,'= 600 J ÷ 10 s = 60 W',{s:19,c:'#92400e',ltr:1}));
const stairs=()=>{let s='';const st=(ox)=>{let d=`M${ox},260`;for(let i=0;i<5;i++)d+=` h30 v-34`;return W(d+' h30','#78716c',4)};
 s+=st(250)+st(20)+`<g>${person(30,260,'#16a34a',.7)}${mv('M0,0 L150,-170',2.4)}</g><g>${person(260,260,'#e11d48',.7)}${mv('M0,0 L150,-170',4.8)}</g>`;
 s+=T(110,30,'10 s ← 60 W',{s:15,c:K.grn,ltr:1})+T(340,30,'20 s ← 30 W',{s:15,c:K.pos,ltr:1})+tag(240,290,'الشغل نفسه، والأسرع قدرته أكبر',K.ink,K.ambL,13);return SV(s)};
const kw=()=>ladder([['1 W','1 J/s'],['1 kW','= 1000 W'],['5 kW','= 5000 W']]);
/* ===================== الصف العاشر – الوحدة السابعة: الضغط ===================== */
const pressureDef=()=>{let s=`<path d="M80 200 L200 140 H420 L300 200 Z" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2.5"/>`+T(250,180,'A',{s:22,c:'#1d4ed8',ltr:1,it:1});
 for(let i=0;i<5;i++)s+=ARW(170+i*40,40,150+i*40,152,K.pos,3);
 return SV(s+T(250,30,'F',{s:22,c:K.pos,ltr:1,it:1})+tag(240,250,'الضغط = القوة العمودية ÷ المساحة',K.ink,K.ambL,14))};
const brickSand=()=>{let s=`<rect x="20" y="200" width="440" height="80" fill="#fde68a"/>`;
 s+=`<rect x="90" y="70" width="50" height="150" fill="#b45309"/>`+T(115,250,'مساحة صغيرة: يغوص',{s:14,c:K.pos})+`<rect x="280" y="164" width="150" height="50" fill="#b45309"/>`+T(355,250,'مساحة كبيرة: لا يغوص',{s:14,c:K.grn});
 return SV(s+tag(240,36,'الوزن نفسه، والضغط يختلف',K.ink,'#fff',14))};
const sharp=()=>{let s='';const tl=(x,t,inner)=>card(x,30,140,220)+inner+T(x+70,236,t,{s:15});
 s+=tl(16,'سكين',`<path d="M40 160 L130 90 L140 104 L60 170z" fill="#cbd5e1" stroke="#475569" stroke-width="2"/><rect x="26" y="160" width="34" height="18" rx="4" transform="rotate(-38 43 169)" fill="#334155"/>`);
 s+=tl(170,'مسمار',`<rect x="230" y="60" width="20" height="10" fill="#475569"/><path d="M236 70 h8 v110 l-4 14 l-4 -14z" fill="#94a3b8"/>`);
 s+=tl(324,'إبرة',`<path d="M392 60 v130 l2 8 l2 -8 v-130z" fill="#94a3b8" stroke="#475569"/><ellipse cx="394" cy="70" rx="2" ry="6" fill="#fff"/>`);
 return SV(s+tag(240,286,'مساحة صغيرة جدًا ← ضغط كبير',K.pos,K.posL,13))};
const wide=()=>{let s='';const tl=(x,t,inner)=>card(x,30,140,220)+inner+T(x+70,236,t,{s:15});
 s+=tl(16,'خف الجمل',`<ellipse cx="86" cy="160" rx="50" ry="22" fill="#d6a76a"/><rect x="70" y="70" width="32" height="90" rx="10" fill="#c08a4b"/>`);
 s+=tl(170,'حذاء الثلج',`<ellipse cx="240" cy="160" rx="56" ry="26" fill="none" stroke="#475569" stroke-width="5"/><path d="M200 160 h80 M210 145 v30 M240 140 v40 M270 145 v30" stroke="#94a3b8" stroke-width="2"/>`);
 s+=tl(324,'عجلة الجرار',`<circle cx="394" cy="150" r="54" fill="#334155"/><circle cx="394" cy="150" r="24" fill="#f59e0b"/>`+Array.from({length:12},(_,i)=>{const a=i*Math.PI/6;return `<rect x="${394+Math.cos(a)*50-5}" y="${150+Math.sin(a)*50-5}" width="10" height="10" fill="#1e293b"/>`}).join(''));
 return SV(s+tag(240,286,'مساحة كبيرة ← ضغط صغير فلا تغوص',K.grn,K.grnL,13))};
const pascal=()=>SV(`<path d="M80 200 L200 140 H400 L280 200 Z" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2.5"/>`+FA(240,40,240,166,'',K.pos,5)+T(270,70,'1 N',{s:18,c:K.pos,ltr:1})+T(240,234,'1 m²',{s:18,c:'#1d4ed8',ltr:1})+tag(240,276,'1 Pa = 1 N/m²',K.ink,K.ambL,16));
const unitsCheck=()=>SV(card(40,70,180,110,K.negL,K.neg)+T(130,120,'F',{s:30,c:K.neg,w:900,ltr:1,it:1})+T(130,160,'بالنيوتن N',{s:15,c:K.neg})+card(260,70,180,110,K.grnL,K.grn)+T(350,120,'A',{s:30,c:K.grn,w:900,ltr:1,it:1})+T(350,160,'بالمتر المربع m²',{s:15,c:K.grn})+tag(240,240,'عندها يكون الضغط بالباسكال Pa',K.ink,K.ambL,15));
const m2cm2=()=>{let s=`<rect x="140" y="20" width="200" height="200" fill="#dbeafe" stroke="#1d4ed8" stroke-width="3"/>`;
 for(let i=1;i<10;i++)s+=`<line x1="${140+i*20}" y1="20" x2="${140+i*20}" y2="220" stroke="#93c5fd"/><line x1="140" y1="${20+i*20}" x2="340" y2="${20+i*20}" stroke="#93c5fd"/>`;
 s+=T(240,246,'1 m = 100 cm',{s:15,ltr:1})+tag(240,282,'1 m² = 100 × 100 = 10 000 cm²',K.ink,K.ambL,15);return SV(s)};
const ncm2=()=>SV(card(40,70,400,80,'#fff7ed',K.cuL)+T(240,120,'p = 200 N ÷ 50 cm² = 4 N/cm²',{s:21,c:K.cu,w:900,ltr:1})+tag(240,220,'وحدة مناسبة عندما تكون المساحة صغيرة',K.ink,'#fff',14));
const triangle=()=>SV(`<path d="M240 30 L420 260 H60 Z" fill="#fef3c7" stroke="${K.amb}" stroke-width="4"/><line x1="130" y1="170" x2="350" y2="170" stroke="${K.amb}" stroke-width="3"/><line x1="240" y1="170" x2="240" y2="260" stroke="${K.amb}" stroke-width="3"/>`+T(240,140,'F',{s:40,c:'#92400e',w:900,ltr:1,it:1})+T(180,232,'p',{s:34,c:'#92400e',w:900,ltr:1,it:1})+T(300,232,'A',{s:34,c:'#92400e',w:900,ltr:1,it:1})+T(426,60,'F = p × A',{s:14,c:K.mute,ltr:1,a:'end'})+T(426,84,'A = F ÷ p',{s:14,c:K.mute,ltr:1,a:'end'}));
const feet=()=>{let s=floor(30,450,250)+person(140,250,'#0ea5e9')+`<g transform="translate(340 250)"><circle cx="0" cy="-58" r="11" fill="#f2c9a0"/><path d="M-12 -44 h24 l4 34 h-32z" fill="#0ea5e9"/><path d="M-4 -10 l0 34" stroke="#334155" stroke-width="7" stroke-linecap="round"/><path d="M6 -10 l14 14" stroke="#334155" stroke-width="7" stroke-linecap="round"/></g>`;
 return SV(s+T(140,40,'قدمان: p',{s:16,c:K.grn,ltr:0})+T(340,40,'قدم واحدة: 2p',{s:16,c:K.pos})+tag(240,286,'نصف المساحة ← ضعف الضغط',K.ink,K.ambL,13))};
const kpa=()=>ladder([['1 Pa','1 N/m²'],['1 kPa','= 1000 Pa'],['5 kPa','= 5000 Pa']]);
/* ===================== الصف العاشر – الوحدة الثامنة: فيزياء النواة ===================== */
const nucleusTiny=()=>{const cx=240,cy=150;let s=`<circle cx="${cx}" cy="${cy}" r="130" fill="#eff6ff"/>`;
 [0,60,120].forEach((a,i)=>{const rx=118,ry=44;s+=`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" transform="rotate(${a} ${cx} ${cy})" fill="none" stroke="#bfdbfe" stroke-width="1.5"/><g transform="rotate(${a} ${cx} ${cy})"><g>${E(0,0,7)}${mv(`M${cx+rx},${cy} A${rx},${ry} 0 1,1 ${cx-rx},${cy} A${rx},${ry} 0 1,1 ${cx+rx},${cy}`,4+i,-i)}</g></g>`});
 s+=`<circle cx="${cx}" cy="${cy}" r="4" fill="${K.pos}"/>`;
 return SV(s+tag(330,40,'النواة: صغيرة جدًا وموجبة',K.pos,K.posL,13)+ARW(300,52,246,144,K.pos,2)+T(240,292,'الرسم ليس بمقياس حقيقي: النواة أصغر بكثير',{s:12,c:K.mute}))};
const nucleons=()=>{let s='';const n=[[0,0,'p'],[-16,-10,'n'],[16,-10,'p'],[-16,12,'n'],[16,12,'p'],[0,-24,'n'],[0,24,'p'],[-30,0,'n'],[30,0,'n']];n.forEach(([dx,dy,t])=>s+=t==='p'?P(200+dx*1.6,150+dy*1.6,14):Nn(200+dx*1.6,150+dy*1.6,14));
 s+=tag(390,100,'بروتون: شحنة +1',K.pos,K.posL,14)+tag(390,170,'نيوترون: متعادل',K.mute,'#f1f5f9',14)+tag(200,262,'كلاهما يسمّى نيوكليون',K.ink,K.ambL,14);return SV(s)};
const nuc=(cx,cy,np,nn,r=11)=>{let s='';const a=[];for(let i=0;i<np;i++)a.push('p');for(let i=0;i<nn;i++)a.push('n');a.sort((x,y)=>0);
 a.forEach((t,i)=>{const k=i,ang=k*2.4,d=k?6*Math.sqrt(k)+4:0;const x=cx+Math.cos(ang)*d*1.6,y=cy+Math.sin(ang)*d*1.6;s+=t==='p'?P(x,y,r):Nn(x,y,r)});return s};
const zElem=()=>{let s=nuc(90,130,1,0)+nuc(240,130,2,2)+nuc(390,130,3,4);
 s+=T(90,220,'هيدروجين',{s:15})+T(90,244,'Z = 1',{s:15,c:K.pos,ltr:1})+T(240,220,'هيليوم',{s:15})+T(240,244,'Z = 2',{s:15,c:K.pos,ltr:1})+T(390,220,'ليثيوم',{s:15})+T(390,244,'Z = 3',{s:15,c:K.pos,ltr:1});
 return SV(s+tag(240,32,'عدد البروتونات يحدد نوع العنصر',K.ink,K.ambL,14))};
const aZN=()=>{let s=nuc(120,140,6,6,10)+T(120,240,'كربون',{s:15});
 s+=card(230,60,230,160,K.ambL,K.amb)+T(345,100,'Z = 6',{s:18,c:K.pos,ltr:1})+T(345,134,'N = 6',{s:18,c:K.mute,ltr:1})+`<line x1="270" y1="150" x2="420" y2="150" stroke="${K.amb}" stroke-width="2"/>`+T(345,186,'A = 6 + 6 = 12',{s:18,c:'#92400e',w:900,ltr:1});
 return SV(s+tag(240,276,'N = A − Z',K.ink,'#fff',15))};
const notation=()=>{let s=T(250,190,'C',{s:120,c:K.ink,w:800,ltr:1})+T(186,118,'12',{s:46,c:K.neg,w:800,ltr:1})+T(186,206,'6',{s:46,c:K.pos,w:800,ltr:1});
 s+=ARW(150,104,100,80,K.neg,3)+tag(80,64,'A: العدد الكتلي',K.neg,K.negL,13)+ARW(150,196,100,226,K.pos,3)+tag(80,246,'Z: العدد الذري',K.pos,K.posL,13)+ARW(320,150,370,120,K.ink,3)+tag(400,104,'رمز العنصر',K.ink,'#f1f5f9',13);
 return SV(s)};
const isotopes=()=>{let s=`<line x1="240" y1="14" x2="240" y2="286" stroke="${K.line}" stroke-dasharray="6 6"/>`+nuc(360,130,6,6,10)+nuc(120,130,6,8,10);
 s+=T(360,234,'C-12',{s:20,ltr:1})+T(360,260,'6 بروتونات · 6 نيوترونات',{s:13,c:K.mute})+T(120,234,'C-14',{s:20,ltr:1})+T(120,260,'6 بروتونات · 8 نيوترونات',{s:13,c:K.mute});
 return SV(s+tag(240,30,'نظائر: العدد الذري نفسه وعدد نيوترونات مختلف',K.ink,K.ambL,13))};
const massCmp=()=>{let s=`<rect x="60" y="150" width="360" height="10" rx="5" fill="#475569"/><polygon points="240,160 220,200 260,200" fill="#64748b"/>`+P(140,128,22)+Nn(340,128,22);
 s+=T(140,92,'بروتون',{s:14})+T(340,92,'نيوترون',{s:14})+tag(240,40,'كتلتاهما متقاربتان',K.grn,K.grnL,14);
 s+=E(110,250,5)+T(240,256,'كتلة الإلكترون أصغر بنحو 1840 مرة',{s:14,c:K.neg});
 return SV(s)};

D['10-6-1']={img:null,figs:[workPush,workEnergy,pushWall,carryBag,lift,frictionHeat],eq:[{f:'W = F d',parts:[['W','الشغل','J (جول)'],['F','القوة','N'],['d','المسافة في اتجاه القوة','m']]}],
 recap:[['🏋️','الشغل: قوة تحرك جسمًا في اتجاهها'],['⚡','الشغل = الطاقة المنقولة بالجول'],['🧱','لا حركة ← لا شغل'],['⬆️','الرفع يخزّن طاقة وضع']]};
D['10-6-2']={img:null,figs:[workCalc,mgh,jUnits,fwd,constSpeed],eq:[{f:'W = F d',parts:[['W','الشغل','J'],['F','القوة','N'],['d','المسافة','m']]},{f:'W = m g h',parts:[['m','الكتلة','kg'],['g','شدة الجاذبية','N/kg'],['h','الارتفاع','m']]}],
 recap:[['📐','W = F d والمسافة في اتجاه القوة'],['⬆️','للرفع: W = m g h'],['🔢','1 kJ = 1000 J'],['🟰','سرعة ثابتة: الدفع = الاحتكاك']]};
D['10-6-3']={img:null,figs:[powerIdea,watt,pwt,stairs,kw],eq:[{f:'P = W / t',parts:[['P','القدرة','W (واط)'],['W','الشغل','J'],['t','الزمن','s']]},{f:'P = E / t',parts:[['E','الطاقة المنقولة','J']]}],
 recap:[['⏱️','القدرة: معدل بذل الشغل'],['💡','1 W = 1 J/s'],['🏃','الأسرع قدرته أكبر'],['⚙️','1 kW = 1000 W']]};
D['10-7-1']={img:null,figs:[pressureDef,brickSand,sharp,wide,pascal],eq:[{f:'p = F / A',parts:[['p','الضغط','Pa (باسكال)'],['F','القوة العمودية','N'],['A','المساحة','m²']]}],
 recap:[['📏','الضغط = القوة ÷ المساحة'],['🔪','مساحة صغيرة ← ضغط كبير'],['🐪','مساحة كبيرة ← ضغط صغير'],['🧮','1 Pa = 1 N/m²']]};
D['10-7-2']={img:null,figs:[unitsCheck,m2cm2,ncm2,triangle,feet,kpa],eq:[{f:'p = F / A',parts:[['p','الضغط','Pa'],['F','القوة','N'],['A','المساحة','m²']]},{f:'F = p A',parts:[['F','القوة','N']]}],
 recap:[['📏','القوة بالنيوتن والمساحة بالمتر المربع'],['🔁','1 m² = 10 000 cm²'],['🔺','مثلث p و F و A'],['🦶','قدم واحدة: ضعف الضغط']]};
D['10-8-1']={img:null,figs:[nucleusTiny,nucleons,zElem,aZN,notation,isotopes,massCmp],eq:[{f:'A = Z + N',parts:[['A','العدد الكتلي','عدد النيوكليونات'],['Z','العدد الذري','عدد البروتونات'],['N','عدد النيوترونات','A − Z']]}],
 recap:[['⚛️','النواة: بروتونات ونيوترونات'],['🔢','Z يحدد نوع العنصر'],['➕','A = Z + N'],['👯','النظائر: Z نفسه وN مختلف']]};

/* ===================== الصف العاشر – الوحدة التاسعة: النشاط الإشعاعي ===================== */
const AL='#e11d48',BE='#2563eb',GA='#16a34a';
const trefoil=(x,y,r=26)=>{let s=`<circle cx="${x}" cy="${y}" r="${r+8}" fill="#facc15"/>`;for(let i=0;i<3;i++){const a=-Math.PI/2+i*2*Math.PI/3,a0=a-.5,a1=a+.5;s+=`<path d="M${f(x+Math.cos(a0)*r*.3)},${f(y+Math.sin(a0)*r*.3)} L${f(x+Math.cos(a0)*r)},${f(y+Math.sin(a0)*r)} A${r},${r} 0 0,1 ${f(x+Math.cos(a1)*r)},${f(y+Math.sin(a1)*r)} L${f(x+Math.cos(a1)*r*.3)},${f(y+Math.sin(a1)*r*.3)} Z" fill="#111827"/>`}return s+`<circle cx="${x}" cy="${y}" r="${r*.18}" fill="#111827"/>`};
const wave=(x1,y,x2,c=GA,amp=8,len=18)=>{let d=`M${x1},${y}`;for(let x=x1;x<x2;x+=len)d+=` q${len/4},${-amp} ${len/2},0 q${len/4},${amp} ${len/2},0`;return W(d,c,3)};
const alphaP=(x,y,r=7)=>P(x-r*.6,y-r*.6,r)+P(x+r*.6,y+r*.6,r)+Nn(x+r*.6,y-r*.6,r)+Nn(x-r*.6,y+r*.6,r);
const dots=(n,seed,x0,y0,w,h,c)=>{let s='';let k=seed;const R=()=>(k=(k*9301+49297)%233280)/233280;for(let i=0;i<n;i++){const x=x0+R()*w,y=y0+R()*h;s+=`<circle cx="${f(x)}" cy="${f(y)}" r="2.6" fill="${c}"><animate attributeName="opacity" values="0;1;0" dur="${f(1.5+R()*2)}s" begin="${f(R()*2)}s" repeatCount="indefinite"/></circle>`}return s};
const background=()=>{let s=`<rect x="0" y="0" width="480" height="300" fill="#eff6ff"/><path d="M0 220 Q120 180 240 210 T480 200 V300 H0z" fill="#a3e635"/><rect x="300" y="140" width="80" height="80" fill="#e2e8f0"/><path d="M290 140 l50 -40 l50 40z" fill="#f87171"/>`;
 s+=dots(60,7,0,0,480,300,'#7c3aed');return SV(s+tag(240,36,'إشعاع خلفي منخفض حولنا دائمًا',K.ink,'#fff',14))};
const tiles4=(items,foot)=>{let s='';items.forEach(([ic,t],i)=>{const x=20+(i%2)*226,y=20+Math.floor(i/2)*124;s+=card(x,y,214,112)+T(x+107,y+58,ic,{s:38,ltr:1})+T(x+107,y+96,t,{s:14})});return SV(s+(foot?tag(240,288,foot,K.ink,K.ambL,12):''))};
const natural=()=>tiles4([['🪨','غاز الرادون من الصخور والتربة'],['🌌','الأشعة الكونية من الفضاء'],['🏠','الصخور ومواد البناء'],['🍌','الأطعمة: البوتاسيوم-40']]);
const artificial=()=>{let s='';[['🩻','الأشعة الطبية'],['💥','تجارب الأسلحة النووية'],['🏭','محطات الطاقة النووية']].forEach(([ic,t],i)=>{const x=16+i*154;s+=card(x,40,140,200)+T(x+70,140,ic,{s:44,ltr:1})+T(x+70,214,t,{s:13})});return SV(s)};
const gm=()=>{let s=`<rect x="40" y="120" width="180" height="40" rx="20" fill="#cbd5e1" stroke="#475569" stroke-width="2"/><rect x="40" y="128" width="20" height="24" rx="6" fill="#94a3b8"/>`+W('M220,140 C260,140 260,200 290,200','#334155',4);
 s+=`<rect x="290" y="150" width="160" height="110" rx="16" fill="#1e293b"/><rect x="306" y="168" width="128" height="44" rx="8" fill="#052e16"/>`+T(370,200,'',{s:1});
 s+=`<text x="370" y="200" text-anchor="middle" font-size="26" font-weight="800" fill="#4ade80" font-family="monospace">0<animate attributeName="opacity" values="1;1" dur="1s"/></text>`.replace('>0<','><tspan>0</tspan><');
 s=s.replace(/<text x="370" y="200"[\s\S]*?<\/text>/,['142','143','145','146','149','150'].map((n,i)=>`<text x="370" y="200" text-anchor="middle" font-size="26" font-weight="800" fill="#4ade80" font-family="monospace" opacity="0">${n}<animate attributeName="opacity" values="0;1;1;0;0" keyTimes="0;.005;.16;.165;1" dur="3s" begin="${i*.5}s" repeatCount="indefinite"/></text>`).join(''));
 s+=T(370,240,'عدّات/دقيقة',{s:12,c:'#94a3b8'})+trefoil(30,60,16)+[0,1,2].map(i=>`<circle r="4" fill="${AL}">${mv('M44,60 L60,130',1.5,-i*.5)}</circle>`).join('');
 return SV(s+tag(150,210,'أنبوب جايجر-مولر',K.ink,'#fff',13))};
const corrected=()=>SV(card(20,60,140,100,'#fff')+T(90,104,'150',{s:30,w:900,ltr:1})+T(90,140,'القراءة الكلية',{s:13,c:K.mute})+T(176,116,'−',{s:34,ltr:1})+card(190,60,120,100,'#f5f3ff','#a78bfa')+T(250,104,'30',{s:30,c:'#6d28d9',w:900,ltr:1})+T(250,140,'الخلفي',{s:13,c:'#6d28d9'})+T(326,116,'=',{s:34,ltr:1})+card(342,60,120,100,K.grnL,K.grn)+T(402,104,'120',{s:30,c:K.grn,w:900,ltr:1})+T(402,140,'المصححة',{s:13,c:K.grn})+tag(240,230,'عدّة في الدقيقة',K.ink,K.ambL,14));
const randomDecay=()=>{let s='';let k=3;const R=()=>(k=(k*9301+49297)%233280)/233280;for(let i=0;i<8;i++)for(let j=0;j<5;j++){const x=50+i*54,y=50+j*46,b=f(R()*5);s+=`<circle cx="${x}" cy="${y}" r="14" fill="#f87171"><animate attributeName="fill" values="#f87171;#f87171;#cbd5e1;#cbd5e1" keyTimes="0;.5;.52;1" dur="6s" begin="${b}s" repeatCount="indefinite"/></circle>`}
 return SV(s+tag(240,288,'عشوائي: لا نعرف أي نواة ستضمحل ولا متى',K.ink,K.ambL,13))};
const emit=()=>{let s=`<g>${tr('translate','-2 0;2 0;-2 0',.2)}${nuc(120,150,8,9,10)}</g>`+tag(120,250,'نواة غير مستقرة',K.pos,K.posL,13);
 s+=`<g>${alphaP(0,0,7)}${mv('M150,120 L440,50',2.4)}</g>`+`<g>${E(0,0,7)}${mv('M160,150 L440,150',1.6)}</g>`+`<g>${wave(170,190,420,GA,8,18)}</g>`;
 s+=T(400,40,'α',{s:22,c:AL,ltr:1})+T(450,136,'β',{s:22,c:BE,ltr:1})+T(440,214,'γ',{s:22,c:GA,ltr:1});return SV(s)};
const penetrate=(hi)=>{let s='';const L=[['α',AL,70,'ورقة','#f8fafc'],['β',BE,150,'ألومنيوم','#cbd5e1'],['γ',GA,250,'رصاص','#64748b']];
 s+=`<rect x="160" y="30" width="10" height="210" fill="#f8fafc" stroke="#94a3b8"/><rect x="260" y="30" width="16" height="210" fill="#cbd5e1" stroke="#64748b"/><rect x="360" y="30" width="44" height="210" fill="#64748b"/>`;
 s+=T(165,262,'ورقة',{s:13})+T(268,262,'ألومنيوم',{s:13})+T(382,262,'رصاص',{s:13});
 const row=(k,y)=>{const [n,c,_,__]=L[k];const end=[158,258,358][k],op=hi===k||hi==null?1:.25;let r=`<g opacity="${op}">`+T(36,y+7,n,{s:24,c,ltr:1});
  r+=k===2?wave(56,y,end,c,7,16)+`<path d="M406 ${y} h50" stroke="${c}" stroke-width="2" stroke-dasharray="3 5" opacity=".6"/>`:ARW(56,y,end,y,c,4);return r+'</g>'};
 s+=row(0,70)+row(1,135)+row(2,200);
 const tx=[[ 'ألفا: 2 بروتون + 2 نيوترون، شحنته +2، توقفه ورقة'],['بيتا: إلكترون سريع، شحنته −1، يوقفه الألومنيوم'],['جاما: موجة بلا شحنة ولا كتلة، يضعفها الرصاص']];
 return SV(s+(hi!=null?tag(240,290,tx[hi][0],L[hi][1],'#fff',12):''))};
const deflect=()=>{let s=`<rect x="140" y="30" width="300" height="16" rx="4" fill="${K.pos}"/>`+Array.from({length:7},(_,i)=>ms(170+i*42,44,'+','#fff',18)).join('')+`<rect x="140" y="254" width="300" height="16" rx="4" fill="${K.neg}"/>`+Array.from({length:7},(_,i)=>ms(170+i*42,268,'−','#fff',18)).join('');
 s+=`<rect x="20" y="130" width="60" height="40" rx="8" fill="#475569"/>`+W('M80,150 H140',K.ink,2);
 s+=W('M140,150 Q300 150 440 210',AL,3.5)+W('M140,150 Q230 150 300 60',BE,3.5)+W('M140,150 H460',GA,3.5);
 s+=T(452,232,'α',{s:22,c:AL,ltr:1})+T(316,80,'β',{s:22,c:BE,ltr:1})+T(470,144,'γ',{s:22,c:GA,ltr:1});
 return SV(s+tag(250,112,'β ينحرف أكثر، وγ لا ينحرف',K.ink,'#fff',12))};
const ionise=()=>{let s=`<circle cx="260" cy="150" r="70" fill="none" stroke="#93c5fd" stroke-width="2"/>`+nuc(260,150,3,3,9);
 s+=`<g>${E(0,0,8)}${mv('M330,150 L460,60',3,0)}</g>`+`<g>${alphaP(0,0,7)}${mv('M20,240 L460,110',3)}</g>`;
 s+=E(190,150,8)+tag(240,282,'الإشعاع ينزع إلكترونًا ← أيون',K.pos,K.posL,13)+T(110,60,'لذلك يضر الخلايا الحية',{s:13,c:K.mute});return SV(s)};
const medGamma=()=>{let s=`<ellipse cx="240" cy="160" rx="130" ry="80" fill="#fde7d4" stroke="#b07a4e" stroke-width="2"/><circle cx="240" cy="160" r="18" fill="#be123c"/>`;
 s+=`<g>${tr('rotate','0 240 160;360 240 160',8)}<rect x="226" y="6" width="28" height="30" rx="6" fill="#475569"/>${wave(240,40,240,GA)}<line x1="240" y1="40" x2="240" y2="138" stroke="${GA}" stroke-width="4" stroke-dasharray="8 6"/></g>`;
 return SV(s+tag(240,280,'أشعة جاما من اتجاهات عدة تتجمع على الورم',K.ink,K.ambL,13))};
const thickness=()=>{let s=`<circle cx="90" cy="150" r="30" fill="#94a3b8"/><circle cx="390" cy="150" r="30" fill="#94a3b8"/><rect x="60" y="145" width="360" height="10" fill="#fef3c7" stroke="#d97706"/>`;
 s+=`<rect x="220" y="210" width="40" height="30" rx="6" fill="#475569"/>`+T(240,268,'مصدر بيتا',{s:13,c:BE})+`<rect x="215" y="60" width="50" height="40" rx="8" fill="#1e293b"/>`+T(240,48,'كاشف',{s:13});
 s+=[0,1,2].map(i=>`<circle r="4" fill="${BE}">${mv('M240,208 L240,102',1.2,-i*.4)}</circle>`).join('');
 return SV(s+tag(110,40,'سمك أكبر ← جسيمات نافذة أقل',K.ink,K.ambL,12))};
const leakPipe=()=>{let s=`<rect x="0" y="100" width="480" height="200" fill="#d6b48a"/><rect x="0" y="80" width="480" height="20" fill="#86efac"/><rect x="30" y="190" width="420" height="30" rx="15" fill="#94a3b8"/>`;
 s+=`<g>${[0,1,2,3,4,5].map(i=>`<circle cx="${280+((i*37)%40)-20}" cy="${180-((i*23)%50)}" r="${5+i%3}" fill="${GA}" opacity=".6"/>`).join('')}</g>`;
 s+=`<g>${tr('translate','-120 0;40 0;-120 0',5)}${person(300,80,'#0ea5e9',.8)}<rect x="306" y="50" width="20" height="14" rx="3" fill="#1e293b"/></g>`;
 return SV(s+tag(240,270,'مقتفٍ باعث لجاما يكشف مكان التسرب',K.ink,'#fff',13))};
const smoke=()=>{let s=`<circle cx="240" cy="150" r="110" fill="#f8fafc" stroke="#cbd5e1" stroke-width="3"/><rect x="170" y="100" width="140" height="8" fill="#64748b"/><rect x="170" y="196" width="140" height="8" fill="#64748b"/>`+trefoil(150,150,12);
 s+=dots(14,5,180,112,120,80,AL)+`<g opacity="0"><circle cx="260" cy="150" r="30" fill="#9ca3af" opacity=".7"/><circle cx="230" cy="140" r="24" fill="#9ca3af" opacity=".7"/>${an('opacity','0;0;.9;0',6,' keyTimes="0;.5;.7;1"')}</g>`;
 return SV(s+tag(370,40,'ألفا يؤين الهواء فيمر تيار',AL,K.posL,12)+tag(370,270,'الدخان يقلل التيار ← إنذار',K.ink,K.ambL,12))};
const carbon=()=>{let s=`<path d="M80 200 q40 -60 120 -40 q60 -40 120 0 q60 20 80 40 q-150 30 -320 0z" fill="#e7e5e4" stroke="#78716c" stroke-width="2"/>`+dots(18,9,120,160,240,40,'#7c3aed');
 return SV(s+tag(240,60,'C-14 يضمحل ببطء: كمية المتبقي تحدد العمر',K.ink,K.ambL,13)+T(240,250,'بقايا عضوية قديمة',{s:14,c:K.mute}))};
const foodIrr=()=>{let s=`<rect x="120" y="190" width="240" height="20" rx="6" fill="#a16207"/>`+T(180,186,'🍎',{s:40,ltr:1})+T(240,186,'🍓',{s:40,ltr:1})+T(300,186,'🥭',{s:40,ltr:1});
 for(let i=0;i<4;i++)s+=wave(110+i*80,40,110+i*80+1,GA)+`<line x1="${130+i*70}" y1="20" x2="${150+i*60}" y2="140" stroke="${GA}" stroke-width="3" stroke-dasharray="8 6"/>`;
 return SV(s+tag(240,262,'جاما تقتل البكتيريا، والطعام لا يصبح مشعًا',K.grn,K.grnL,13))};
/* ===================== الصف العاشر – الوحدة العاشرة: الاضمحلال وعمر النصف ===================== */
const samples=()=>{let s='';[[16,'t = 0'],[8,'بعد مدة'],[4,'بعد مدة أطول']].forEach(([n,t],k)=>{const x0=20+k*154;s+=card(x0,40,140,170);for(let i=0;i<16;i++){const x=x0+24+(i%4)*30,y=66+Math.floor(i/4)*34;s+=`<circle cx="${x}" cy="${y}" r="11" fill="${i<n?'#f87171':'#e2e8f0'}"/>`}s+=T(x0+70,240,t,{s:14})});
 return SV(s+tag(240,284,'تقل الأنوية غير المستقرة فيقل النشاط',K.ink,K.ambL,13))};
const decayCurve=(marks)=>{let s=axes(60,250,390,220,'الزمن','النشاط');let d='M60,50';for(let x=0;x<=380;x+=8)d+=` L${60+x},${f(250-200*Math.pow(.5,x/95))}`;s+=W(d,K.pos,3.5);
 if(marks){[[0,200],[95,100],[190,50],[285,25]].forEach(([x,v],i)=>{const X=60+x,Y=250-v;s+=`<line x1="60" y1="${Y}" x2="${X}" y2="${Y}" stroke="${K.line}" stroke-dasharray="4 4"/><line x1="${X}" y1="${Y}" x2="${X}" y2="250" stroke="${K.line}" stroke-dasharray="4 4"/><circle cx="${X}" cy="${Y}" r="5" fill="${K.pos}"/>`;if(i)s+=T(X,272,`${i}T½`,{s:13,c:K.neg,ltr:1})})}
 return s};
const expCurve=()=>SV(decayCurve(0)+tag(300,90,'ينخفض بسرعة ثم ببطء',K.pos,K.posL,13));
const proportional=()=>{let s=floor(60,420,240)+`<rect x="110" y="40" width="70" height="200" rx="8" fill="#f87171"/><rect x="300" y="140" width="70" height="100" rx="8" fill="#f87171"/>`;
 s+=T(145,270,'أنوية كثيرة',{s:14})+T(335,270,'نصفها',{s:14})+T(145,30,'نشاط كبير',{s:13,c:K.pos})+T(335,130,'نصف النشاط',{s:13,c:K.pos});return SV(s)};
const statistics=()=>{let s='';for(let i=0;i<20;i++)for(let j=0;j<10;j++){const x=30+i*21,y=30+j*21;s+=`<circle cx="${x}" cy="${y}" r="8" fill="#f87171"><animate attributeName="fill" values="#f87171;#cbd5e1" dur="0.01s" begin="${f(((i*7+j*13)%40)/10+.5)}s" fill="freeze"/></circle>`}
 return SV(s+tag(240,270,'نواة واحدة: عشوائية · عدد كبير: نصفها بعد عمر نصف',K.ink,K.ambL,12))};
const noEffect=()=>{let s='';[['🌡️','الحرارة'],['🧭','الضغط'],['⚗️','التفاعلات الكيميائية']].forEach(([ic,t],i)=>{const x=16+i*154;s+=card(x,40,140,180)+T(x+70,120,ic,{s:44,ltr:1})+T(x+70,190,t,{s:14})+`<line x1="${x+30}" y1="70" x2="${x+110}" y2="150" stroke="${K.pos}" stroke-width="5" opacity=".75"/>`});
 return SV(s+tag(240,262,'لا تغير سرعة الاضمحلال',K.pos,K.posL,14))};
const nucEq=(a,b,c,note)=>card(16,50,448,110,'#fff7ed',K.cuL)+T(240,118,`${a}  →  ${b}  +  ${c}`,{s:26,c:K.cu,w:800,ltr:1})+(note?tag(240,230,note,K.ink,K.ambL,14):'');
const balance238=()=>SV(nucEq('²³⁸₉₂U','²³⁴₉₀Th','⁴₂He')+T(240,200,'238 = 234 + 4     ·     92 = 90 + 2',{s:18,c:K.grn,ltr:1})+tag(240,262,'مجموع الأعداد الكتلية والذرية متساوٍ في الطرفين',K.grn,K.grnL,13));
const alphaDecay=()=>{let s=nuc(110,150,8,8,9)+ARW(170,150,250,150,K.ink,3)+nuc(320,150,7,7,9)+`<g>${alphaP(0,0,8)}${mv('M340,140 L450,60',2)}</g>`;
 return SV(s+T(110,240,'A , Z',{s:16,ltr:1})+T(320,240,'A − 4 , Z − 2',{s:16,c:AL,ltr:1})+tag(240,40,'ألفا: العدد الكتلي −4 والذري −2',AL,K.posL,13))};
const betaDecay=()=>{let s=Nn(110,140,22)+ARW(150,140,220,140,K.ink,3)+P(270,140,22)+`<g>${E(0,0,10)}${mv('M300,140 L450,80',1.6)}</g>`;
 s+=T(110,190,'نيوترون',{s:14})+T(270,190,'بروتون',{s:14})+T(420,120,'β',{s:20,c:BE,ltr:1});
 return SV(s+T(240,236,'¹⁴₆C → ¹⁴₇N + ⁰₋₁e',{s:22,c:K.cu,w:800,ltr:1})+tag(240,276,'بيتا: A ثابت، وZ يزيد 1',BE,K.negL,13))};
const gammaEmit=()=>{let s=`<circle cx="140" cy="150" r="60" fill="#fecaca">${an('r','54;64;54',.6)}</circle>`+nuc(140,150,6,7,9)+wave(210,150,440,GA,10,20);
 return SV(s+T(330,124,'γ',{s:24,c:GA,ltr:1})+tag(240,256,'جاما: لا يتغير A ولا Z، وتقل طاقة النواة',GA,K.grnL,13))};
const transmute=()=>{let s=card(40,80,150,140,'#fee2e2','#b91c1c')+T(115,160,'U',{s:60,c:'#b91c1c',w:900,ltr:1})+ARW(206,150,274,150,K.ink,4)+card(290,80,150,140,'#ede9fe','#6d28d9')+T(365,160,'Th',{s:56,c:'#6d28d9',w:900,ltr:1});
 return SV(s+T(115,248,'يورانيوم',{s:14})+T(365,248,'ثوريوم',{s:14})+tag(240,40,'في ألفا وبيتا تصبح النواة عنصرًا آخر',K.ink,K.ambL,13))};
const halfCurve=()=>SV(decayCurve(1)+tag(330,70,'عمر النصف: النشاط يصبح النصف',K.neg,K.negL,12));
const halfTable=()=>{let s='';[['رادون-222','3.8 أيام'],['يود-131','8 أيام'],['كربون-14','5730 سنة'],['يورانيوم-238','4.5 مليار سنة']].forEach(([a,b],i)=>{const y=30+i*60;s+=card(40,y,400,50)+T(400,y+32,a,{s:16,a:'end'})+T(80,y+32,b,{s:16,c:K.neg,a:'start'})});return SV(s+T(240,286,'لكل نظير عمر نصف ثابت',{s:14,c:K.mute}))};
const halves=()=>{let s='';[[1,'1'],[.5,'½'],[.25,'¼'],[.125,'⅛']].forEach(([v,t],i)=>{const x=30+i*112,h=180*v;s+=`<rect x="${x}" y="${220-h}" width="90" height="${h}" rx="8" fill="#f87171"/><rect x="${x}" y="40" width="90" height="180" rx="8" fill="none" stroke="${K.line}" stroke-dasharray="5 5"/>`+T(x+45,252,t,{s:22,c:K.pos,w:900,ltr:1})+T(x+45,280,i?`بعد ${i} عمر نصف`.replace('بعد 1 عمر نصف','بعد عمر نصف'):'البداية',{s:12,c:K.mute})});return SV(s)};
const readHalf=()=>{let s=decayCurve(0);const Y1=250-160,X1=60+95*Math.log2(200/160),Y2=250-80,X2=60+95*Math.log2(200/80);
 s+=`<line x1="60" y1="${Y1}" x2="${f(X1)}" y2="${Y1}" stroke="${K.neg}" stroke-dasharray="5 4" stroke-width="2"/><line x1="${f(X1)}" y1="${Y1}" x2="${f(X1)}" y2="250" stroke="${K.neg}" stroke-dasharray="5 4" stroke-width="2"/><line x1="60" y1="${Y2}" x2="${f(X2)}" y2="${Y2}" stroke="${K.grn}" stroke-dasharray="5 4" stroke-width="2"/><line x1="${f(X2)}" y1="${Y2}" x2="${f(X2)}" y2="250" stroke="${K.grn}" stroke-dasharray="5 4" stroke-width="2"/>`;
 s+=T(36,Y1+5,'80',{s:13,c:K.neg,ltr:1})+T(36,Y2+5,'40',{s:13,c:K.grn,ltr:1})+W(`M${f(X1)},262 H${f(X2)}`,K.amb,3)+T((X1+X2)/2,282,'T½',{s:15,c:'#92400e',ltr:1});
 return SV(s)};
const nHalf=()=>SV(T(240,40,'الزمن 24 يومًا، وعمر النصف 8 أيام',{s:15,c:K.mute})+card(40,56,400,74,'#fff7ed',K.cuL)+T(240,104,'n = 24 ÷ 8 = 3',{s:24,c:K.cu,w:800,ltr:1})+card(80,156,320,74,K.ambL,K.amb)+T(240,204,'N = (½)³ N₀ = ⅛ N₀',{s:24,c:'#92400e',w:800,ltr:1})+T(240,264,'يبقى الثُّمن',{s:16,c:'#92400e'}));
/* ===================== الصف العاشر – الوحدة الحادية عشرة: السلامة ===================== */
const dna=()=>{let s='';for(let i=0;i<12;i++){const x=40+i*34,y1=150+Math.sin(i*.8)*60,y2=150-Math.sin(i*.8)*60;s+=`<line x1="${x}" y1="${f(y1)}" x2="${x}" y2="${f(y2)}" stroke="${i===6?'transparent':'#cbd5e1'}" stroke-width="5"/>`}
 let d1='M40,150',d2='M40,150';for(let x=0;x<=374;x+=6){d1+=` L${40+x},${f(150+Math.sin(x/34*.8)*60)}`;d2+=` L${40+x},${f(150-Math.sin(x/34*.8)*60)}`}
 s+=W(d1,'#2563eb',5)+W(d2,'#e11d48',5)+`<line x1="244" y1="40" x2="244" y2="260" stroke="${K.amb}" stroke-width="4" stroke-dasharray="6 6"/>`+`<path d="M232 120 l24 30 l-24 30" fill="none" stroke="#111827" stroke-width="3"/>`;
 return SV(s+tag(240,30,'الإشعاع المؤيِّن قد يتلف DNA',K.pos,K.posL,13))};
const threeRules=()=>{let s='';[['⏱️','زمن أقل'],['↔️','مسافة أكبر'],['🧱','حاجز من الرصاص']].forEach(([ic,t],i)=>{const x=16+i*154;s+=card(x,40,140,200,K.grnL,K.grn)+T(x+70,136,ic,{s:48,ltr:1})+T(x+70,210,t,{s:15,c:K.grn})});return SV(s)};
const tongs=()=>{let s=`<rect x="300" y="170" width="140" height="90" rx="10" fill="#64748b"/>`+trefoil(370,215,22)+W('M60,90 L250,150','#94a3b8',6)+W('M60,104 L250,158','#94a3b8',6)+`<circle cx="256" cy="156" r="10" fill="#facc15"/>`+person(40,250,'#0ea5e9',.9);
 return SV(s+tag(150,40,'ملقط طويل: بعيدًا عن الجسم',K.ink,K.ambL,13)+T(370,286,'صندوق رصاص مع علامة التحذير',{s:12,c:K.mute}))};
const badge=()=>{let s=`<rect x="170" y="50" width="140" height="190" rx="18" fill="#f1f5f9" stroke="#475569" stroke-width="3"/><rect x="200" y="90" width="80" height="60" rx="6" fill="#1e293b"/><rect x="214" y="104" width="52" height="32" fill="#334155"/><rect x="226" y="30" width="28" height="30" rx="6" fill="#94a3b8"/>`;
 return SV(s+T(240,190,'شارة الجرعة',{s:15})+tag(240,276,'تقيس مقدار تعرض العامل للإشعاع',K.ink,K.ambL,13))};
const irrContam=()=>{let s=`<line x1="240" y1="14" x2="240" y2="286" stroke="${K.line}" stroke-dasharray="6 6"/>`+person(360,230,'#0ea5e9',1.3)+trefoil(440,60,14);
 for(let i=0;i<3;i++)s+=`<line x1="430" y1="${70+i*10}" x2="380" y2="${120+i*20}" stroke="${GA}" stroke-width="3" stroke-dasharray="6 5"/>`;
 s+=person(120,230,'#0ea5e9',1.3)+dots(10,4,95,130,50,90,AL)+T(360,288,'تشعيع: من مصدر خارجي',{s:13,c:K.grn})+T(120,288,'تلوث: المادة على الجسم أو داخله',{s:13,c:K.pos});
 return SV(s+tag(120,40,'التلوث أخطر',K.pos,K.posL,13))};
const alphaInside=()=>{let s=`<path d="M190 70 q-80 20 -80 120 q0 50 50 50 q40 0 50 -40 v-110z" fill="#fca5a5"/><path d="M290 70 q80 20 80 120 q0 50 -50 50 q-40 0 -50 -40 v-110z" fill="#fca5a5"/><path d="M240 30 v60 M240 90 l-50 -20 M240 90 l50 -20" stroke="#f87171" stroke-width="8" fill="none"/>`;
 s+=dots(16,11,130,110,220,110,AL);
 return SV(s+tag(240,280,'ألفا داخل الجسم: تأيين عالٍ للخلايا القريبة',AL,K.posL,13))};

D['10-9-1']={img:null,figs:[background,natural,artificial,gm,corrected,randomDecay],eq:[{f:'المصححة = الكلية − الخلفي',parts:[['الكلية','قراءة العدّاد مع المصدر','عدّة/دقيقة'],['الخلفي','القراءة دون المصدر','عدّة/دقيقة']]}],
 recap:[['🌍','الإشعاع الخلفي حولنا دائمًا'],['🪨','مصادر طبيعية وأخرى صناعية'],['📟','يقاس بعدّاد جايجر-مولر'],['🎲','الاضمحلال عشوائي وتلقائي']]};
D['10-9-2']={img:null,figs:[emit,()=>penetrate(0),()=>penetrate(1),()=>penetrate(2),deflect,ionise],
 recap:[['α','ألفا: تأيين كبير ونفاذ قليل'],['β','بيتا: إلكترون سريع، متوسط'],['γ','جاما: نفاذ كبير وتأيين قليل'],['⚡','التأيين سبب خطورة الإشعاع']]};
D['10-9-3']={img:null,figs:[medGamma,thickness,leakPipe,smoke,carbon,foodIrr],
 recap:[['🏥','الطب: علاج وتعقيم ومقتفيات'],['📄','الصناعة: التحكم في السمك'],['🚨','كاشف الدخان يستخدم ألفا'],['🦴','الكربون-14 يحدد العمر']]};
D['10-10-1']={img:null,figs:[samples,expCurve,proportional,statistics,noEffect],
 recap:[['📉','النشاط يقل مع الزمن'],['〽️','منحنى أسّي: سريع ثم بطيء'],['🔢','النشاط يتناسب مع الأنوية المتبقية'],['🌡️','لا تؤثر الحرارة ولا الضغط']]};
D['10-10-2']={img:null,figs:[balance238,alphaDecay,betaDecay,gammaEmit,transmute],
 recap:[['🟰','الأعداد الكتلية والذرية متوازنة'],['α','ألفا: A − 4 و Z − 2'],['β','بيتا: A ثابت و Z + 1'],['γ','جاما: لا تغيّر A ولا Z']]};
D['10-10-3']={img:null,figs:[halfCurve,halfTable,halves,readHalf,nHalf],eq:[{f:'N = N₀ (½)ⁿ',parts:[['N','العدد المتبقي','نواة'],['N₀','العدد الأصلي','نواة'],['n','عدد أعمار النصف','بلا وحدة']]},{f:'n = t / T½',parts:[['t','الزمن الكلي','s أو يوم'],['T½','عمر النصف','الوحدة نفسها']]}],
 recap:[['⏳','عمر النصف: زمن اضمحلال النصف'],['🧪','ثابت لكل نظير'],['½','½ ثم ¼ ثم ⅛'],['➗','n = الزمن ÷ عمر النصف']]};
D['10-11-1']={img:null,figs:[dna,threeRules,tongs,badge,irrContam,alphaInside],
 recap:[['🧬','الإشعاع قد يتلف الخلايا وDNA'],['🛡️','زمن أقل ومسافة أكبر وحاجز'],['🗜️','ملقط طويل وصندوق رصاص'],['⚠️','التلوث أخطر من التشعيع']]};

/* ===================== أدوات الموجات ===================== */
let CLP=0;
/* موجة جيبية من x0 إلى x0+len؛ إن كانت متحركة تنزاح بطول موجي واحد بلا توقف داخل إطار يقصّها */
const sine=(x0,y0,len,lam,A,c=K.neg,w=3.5,dur=0)=>{let d='';const ext=dur?lam:0;for(let x=-ext;x<=len+.1;x+=lam/24)d+=(d?' L':'M')+f(x0+x)+','+f(y0-A*Math.sin(2*Math.PI*x/lam));
 const path=`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round">${dur?tr('translate',`0 0;${lam} 0`,dur):''}</path>`;
 if(!dur)return path;const id='dkc'+(++CLP);return `<clipPath id="${id}"><rect x="${x0}" y="${y0-A-w}" width="${len}" height="${2*A+2*w}"/></clipPath><g clip-path="url(#${id})">${path}</g>`};
/* جسيمات موجة طولية: خطوط تهتز أفقيًا بفارق طور */
const longi=(x0,y,n,gap,A,dur=1.6,h=60,c=K.neg,mark=-1)=>{let s='';for(let i=0;i<n;i++){const ph=-(i/12)*dur;s+=`<line x1="${x0+i*gap}" y1="${y-h/2}" x2="${x0+i*gap}" y2="${y+h/2}" stroke="${i===mark?K.pos:c}" stroke-width="${i===mark?5:3}">${tr('translate',`${-A} 0;${A} 0;${-A} 0`,dur,` begin="${f(ph)}s"`)}</line>`}return s};
const dotRow=(x0,y,n,gap,A,dur=1.6,mark=-1,vert=1)=>{let s='';for(let i=0;i<n;i++){const ph=-(i/12)*dur;s+=`<circle cx="${x0+i*gap}" cy="${y}" r="${i===mark?8:5.5}" fill="${i===mark?K.pos:K.neg}">${tr('translate',vert?`0 ${-A};0 ${A};0 ${-A}`:`${-A} 0;${A} 0;${-A} 0`,dur,` begin="${f(ph)}s" calcMode="spline" keySplines=".45 0 .55 1;.45 0 .55 1"`)}</circle>`}return s};
const dim=(x1,y1,x2,y2,lab,c=K.amb,o={})=>{const v=x1===x2;return W(`M${x1},${y1} L${x2},${y2}`,c,2.4)+(v?W(`M${x1-7},${y1} h14 M${x2-7},${y2} h14`,c,2.4):W(`M${x1},${y1-7} v14 M${x2},${y2-7} v14`,c,2.4))+T(v?x1+(o.dx||22):(x1+x2)/2,v?(y1+y2)/2+6:y1+(o.dy||-12),lab,{s:o.s||17,c,ltr:1,it:o.it!==0})};
/* ===================== الصف العاشر – الوحدة ١٢: خصائص الموجات ===================== */
const energyNotMatter=()=>{let s=sine(30,150,420,140,50,K.neg,3.5,2)+`<line x1="30" y1="150" x2="450" y2="150" stroke="${K.line}" stroke-dasharray="5 5"/>`;
 s+=`<circle cx="240" cy="150" r="9" fill="${K.pos}">${tr('translate','0 -50;0 50;0 -50',2,' calcMode="spline" keySplines=".45 0 .55 1;.45 0 .55 1"')}</circle>`+FA(300,250,420,250,'الطاقة تنتقل',K.amb,4,{d:-160,dy:-2});
 return SV(s+tag(240,36,'الجسيم الأحمر يهتز في مكانه فقط',K.pos,K.posL,13))};
const transverse=()=>{let s=dotRow(40,140,25,17,40,1.6,12)+ARW(254,70,254,40,K.pos,2.5)+ARW(254,210,254,240,K.pos,2.5)+FA(300,270,420,270,'اتجاه الانتقال',K.amb,4,{d:-170,dy:-2});
 return SV(s+tag(110,40,'مستعرضة: الاهتزاز عمودي',K.ink,K.ambL,13))};
const longitudinal=()=>{let s=longi(30,140,36,12,14,1.6,90)+FA(300,264,420,264,'اتجاه الانتقال',K.amb,4,{d:-170,dy:-2})+tag(380,40,'طولية: الاهتزاز في اتجاه الانتقال',K.ink,K.ambL,13);return SV(s)};
const amplitude=()=>{let s=`<line x1="30" y1="150" x2="450" y2="150" stroke="${K.line}" stroke-dasharray="5 5"/>`+sine(30,150,420,210,80,K.neg,3.5)+dim(82,150,82,70,'A',K.pos,{dx:-20})+sine(30,150,420,210,30,'#93c5fd',2.5);
 return SV(s+tag(330,270,'سعة أكبر ← طاقة أكبر',K.pos,K.posL,13)+T(410,168,'موضع الاتزان',{s:12,c:K.mute}))};
const wavelength=()=>{let s=`<line x1="30" y1="150" x2="450" y2="150" stroke="${K.line}" stroke-dasharray="5 5"/>`+sine(30,150,420,180,70,K.neg,3.5);
 s+=dim(75,60,255,60,'λ',K.amb,{dy:-14})+dim(165,238,345,238,'λ',K.amb,{dy:30});
 return SV(s+T(75,92,'قمة',{s:13,c:K.mute})+T(165,214,'قاع',{s:13,c:K.mute}))};
const frequency=()=>{let s=sine(30,140,420,140,46,K.neg,3.5,1/3*3)+`<line x1="240" y1="60" x2="240" y2="220" stroke="${K.pos}" stroke-width="3" stroke-dasharray="6 5"/>`+T(240,50,'نقطة ثابتة',{s:13,c:K.pos});
 s+=card(90,232,300,56,K.ambL,K.amb)+T(240,268,'f = 3 Hz  ←  T = 1/f ≈ 0.33 s',{s:17,c:'#92400e',ltr:1});
 return SV(s.replace(tr('translate','0 0;140 0',1),tr('translate','0 0;140 0',1/3)))};
const wavefronts=()=>{let s=`<rect x="20" y="20" width="200" height="260" rx="14" fill="#e0f2fe"/><rect x="260" y="20" width="200" height="260" rx="14" fill="#e0f2fe"/>`;
 for(let i=0;i<5;i++)s+=`<line x1="${40+i*40}" y1="40" x2="${40+i*40}" y2="260" stroke="#0369a1" stroke-width="3">${tr('translate','0 0;40 0',1.5)}</line>`;
 s=s.replace(/<line x1="(\d+)" y1="40" x2="\1" y2="260"/g,(m)=>m);s+=`<clipPath id="wfc"><rect x="20" y="20" width="200" height="260" rx="14"/></clipPath>`;
 s=s.replace(/(<line x1="\d+" y1="40"[^>]*>.*?<\/line>)/g,'$1');
 for(let i=1;i<5;i++)s+=`<circle cx="360" cy="150" r="${i*26}" fill="none" stroke="#0369a1" stroke-width="3">${an('r',`${i*26};${i*26+26}`,1.5)}${an('opacity',i===4?'1;0':'1;1',1.5)}</circle>`;
 s+=`<circle cx="360" cy="150" r="6" fill="${K.pos}"/>`+T(120,296,'جبهات مستوية',{s:13})+T(360,296,'جبهات دائرية',{s:13});
 return SV(s.replace(/<line x1="(\d+)" y1="40" x2="\1" y2="260" stroke="#0369a1" stroke-width="3">/g,'<line x1="$1" y1="40" x2="$1" y2="260" stroke="#0369a1" stroke-width="3" clip-path="url(#wfc)">'))};
const waveSpeed=()=>{let s=`<line x1="30" y1="150" x2="450" y2="150" stroke="${K.line}" stroke-dasharray="5 5"/>`+sine(30,150,420,140,50,K.neg,3.5,2.5);
 s+=dim(65,240,345,240,'d',K.amb,{dy:30})+clock(410,60,24,2.5)+T(370,66,'t',{s:18,c:K.pos,ltr:1,it:1});
 return SV(s+tag(150,40,'السرعة: المسافة في الثانية (m/s)',K.ink,'#fff',13))};
const vflam=()=>SV(card(30,50,420,80,'#fff7ed',K.cuL)+T(240,102,'v = f λ',{s:34,c:K.cu,w:900,ltr:1,it:1})+card(70,160,340,74,K.ambL,K.amb)+T(240,206,'= 5 Hz × 2 m = 10 m/s',{s:20,c:'#92400e',ltr:1}));
const vdt=()=>SV(card(30,50,420,80,'#fff7ed',K.cuL)+T(240,102,'v = d / t',{s:34,c:K.cu,w:900,ltr:1,it:1})+card(70,160,340,74,K.ambL,K.amb)+T(240,206,'= 60 m ÷ 4 s = 15 m/s',{s:20,c:'#92400e',ltr:1}));
const mediumChange=()=>{let s=`<rect x="20" y="60" width="220" height="180" fill="#bfdbfe"/><rect x="240" y="60" width="220" height="180" fill="#dbeafe"/>`+sine(20,150,220,110,40,K.neg,3.5)+sine(240,150,220,60,40,K.neg,3.5);
 s+=T(130,50,'وسط ١',{s:14})+T(350,50,'وسط ٢ (أبطأ)',{s:14})+tag(240,272,'التردد ثابت، والسرعة وطول الموجة يتغيران',K.ink,K.ambL,13);return SV(s)};
const inverse=()=>{let s=sine(30,80,420,200,34,K.neg,3.5)+sine(30,210,420,70,34,K.pos,3.5);
 s+=T(240,30,'تردد منخفض ← طول موجة كبير',{s:14,c:K.neg})+T(240,282,'تردد عالٍ ← طول موجة صغير',{s:14,c:K.pos});return SV(s)};
const shallow=()=>{let s=`<rect x="20" y="20" width="440" height="260" rx="14" fill="#93c5fd"/><rect x="240" y="20" width="220" height="260" fill="#dbeafe"/>`;
 for(let i=0;i<4;i++)s+=`<line x1="${40+i*52}" y1="30" x2="${40+i*52}" y2="270" stroke="#1e3a8a" stroke-width="3"/>`;for(let i=0;i<7;i++)s+=`<line x1="${256+i*30}" y1="30" x2="${256+i*30}" y2="270" stroke="#1e3a8a" stroke-width="3"/>`;
 return SV(s+tag(130,150,'عميق: أسرع',K.ink,'#fff',13)+tag(350,150,'ضحل: أبطأ وλ أصغر',K.ink,'#fff',13))};
/* انعكاس وانكسار وحيود من الأعلى */
const reflect=()=>{let s=`<rect x="20" y="20" width="440" height="260" rx="14" fill="#e0f2fe"/><rect x="40" y="250" width="400" height="14" fill="#475569"/><line x1="240" y1="60" x2="240" y2="250" stroke="${K.mute}" stroke-dasharray="5 5"/>`;
 s+=ARW(80,80,236,246,K.neg,3.5)+ARW(244,246,400,80,K.pos,3.5)+arc(240,250,60,-Math.PI/2,-2.35,K.neg,2.5)+arc(240,250,74,-Math.PI/2,-.79,K.pos,2.5);
 return SV(s+T(196,170,'i',{s:18,c:K.neg,ltr:1,it:1})+T(286,164,'r',{s:18,c:K.pos,ltr:1,it:1})+tag(240,40,'زاوية الانعكاس = زاوية السقوط',K.ink,K.ambL,13))};
const refract=()=>{let s=`<rect x="20" y="20" width="440" height="130" fill="#93c5fd"/><rect x="20" y="150" width="440" height="130" fill="#dbeafe"/>`;
 for(let i=0;i<5;i++){const y0=20+i*32;s+=`<line x1="${40+i*0}" y1="${y0}" x2="${200+i*60}" y2="${y0-10}" stroke="#1e3a8a" stroke-width="3" transform="rotate(30 ${120+i*30} ${y0})"/>`}
 s='<rect x="20" y="20" width="440" height="130" fill="#93c5fd"/><rect x="20" y="150" width="440" height="130" fill="#dbeafe"/>';
 s+=ARW(100,40,220,148,K.neg,4)+ARW(220,152,270,270,K.pos,4)+`<line x1="220" y1="40" x2="220" y2="270" stroke="${K.mute}" stroke-dasharray="5 5"/>`;
 for(let i=0;i<4;i++){const t=.18+i*.22,x=100+t*120,y=40+t*108;s+=`<line x1="${f(x-40)}" y1="${f(y+45)}" x2="${f(x+40)}" y2="${f(y-45)}" stroke="#1e3a8a" stroke-width="3"/>`}
 for(let i=0;i<5;i++){const t=.1+i*.2,x=220+t*50,y=152+t*118;s+=`<line x1="${f(x-46)}" y1="${f(y+20)}" x2="${f(x+46)}" y2="${f(y-20)}" stroke="#1e3a8a" stroke-width="3"/>`}
 return SV(s+tag(380,80,'عميق: أسرع',K.ink,'#fff',13)+tag(380,220,'ضحل: أبطأ فينحرف',K.ink,'#fff',13))};
const propTable=(title,rows)=>{let s=T(240,34,title,{s:16});rows.forEach(([a,b,ok],i)=>{const y=56+i*70;s+=card(60,y,360,56,ok?K.grnL:K.ambL,ok?K.grn:K.amb)+T(380,y+36,a,{s:17,a:'end'})+T(100,y+36,b,{s:17,c:ok?K.grn:'#92400e',a:'start'})});return SV(s)};
const refractProps=()=>propTable('عند الانكسار',[['التردد f','ثابت',1],['السرعة v','تتغير',0],['طول الموجة λ','يتغير',0]]);
const gapRow=(gw,lam=26)=>{let s=`<rect x="20" y="20" width="440" height="260" rx="14" fill="#e0f2fe"/><rect x="220" y="30" width="12" height="${150-gw/2-30}" fill="#475569"/><rect x="220" y="${150+gw/2}" width="12" height="${270-150-gw/2}" fill="#475569"/>`;
 for(let i=0;i<7;i++)s+=`<line x1="${40+i*lam}" y1="40" x2="${40+i*lam}" y2="260" stroke="#0369a1" stroke-width="3"/>`;
 for(let i=1;i<9;i++){const r=i*lam;s+=gw<60?`<path d="M232,${150-r} A${r},${r} 0 0,1 232,${150+r}" fill="none" stroke="#0369a1" stroke-width="3"/>`:`<path d="M${232+r},${150-gw/2+6} v${gw-12}" stroke="#0369a1" stroke-width="3"/><path d="M${232+r},${150-gw/2+6} q${-6},${-r*.4} ${-r*.9},${-r*.5}" fill="none" stroke="#0369a1" stroke-width="2" opacity=".5"/><path d="M${232+r},${150+gw/2-6} q${-6},${r*.4} ${-r*.9},${r*.5}" fill="none" stroke="#0369a1" stroke-width="2" opacity=".5"/>`}
 return s};
const diffraction=()=>{let s=gapRow(30);return SV(`<clipPath id="dgc"><rect x="20" y="20" width="440" height="260" rx="14"/></clipPath><g clip-path="url(#dgc)">${s}</g>`+tag(360,40,'تنتشر الموجة بعد الفجوة',K.ink,'#fff',13))};
const gapCompare=()=>{const a=gapRow(28),b=gapRow(150);return SV(`<clipPath id="gc1"><rect x="20" y="20" width="440" height="260" rx="14"/></clipPath><g transform="translate(240 0) scale(.5 1)" clip-path="url(#gc1)">${a}</g><g transform="translate(0 0) scale(.5 1)" clip-path="url(#gc1)">${b}</g>`+tag(360,292,'فجوة ≈ λ: حيود واضح',K.grn,K.grnL,12)+tag(120,292,'فجوة واسعة: حيود قليل',K.mute,'#fff',12))};
const diffProps=()=>propTable('عند الحيود',[['التردد f','ثابت',1],['طول الموجة λ','ثابت',1],['الاتجاه','يتغير',0]]);
const rippleTank=()=>{let s=`<circle cx="240" cy="36" r="14" fill="#fde68a"/><path d="M226 50 h28 l10 14 h-48z" fill="#475569"/>`+`<path d="M90 120 h300 l30 40 h-360z" fill="#93c5fd" stroke="#1e3a8a" stroke-width="2"/>`;
 for(let i=0;i<6;i++)s+=`<line x1="${100+i*50}" y1="124" x2="${80+i*50}" y2="156" stroke="#1e3a8a" stroke-width="2"/>`;
 s+=W('M240,64 L120,260 M240,64 L360,260','#fde68a',2).replace(/stroke-linecap="round"/,'stroke-dasharray="4 6"')+`<rect x="80" y="250" width="320" height="30" fill="#f8fafc" stroke="#94a3b8"/>`;
 for(let i=0;i<8;i++)s+=`<rect x="${92+i*38}" y="254" width="14" height="22" fill="#e2e8f0"/>`;
 return SV(s+T(240,296,'شاشة: تظهر جبهات الموجة خطوطًا مضيئة',{s:12,c:K.mute}))};
/* ===================== الصف العاشر – الوحدة ١٣: الطيف الكهرومغناطيسي ===================== */
const ROYGBV=['#ef4444','#f97316','#facc15','#22c55e','#3b82f6','#6366f1','#a855f7'];
const prism=()=>{let s=`<rect x="0" y="0" width="480" height="300" fill="#0f172a"/><polygon points="200,240 260,80 320,240" fill="#e0f2fe" fill-opacity=".3" stroke="#e0f2fe" stroke-width="2"/>`+W('M20,170 L235,160','#fff',5);
 ROYGBV.forEach((c,i)=>s+=W(`M285,160 L460,${110+i*20}`,c,5));
 return SV(s+T(80,140,'ضوء أبيض',{s:14,c:'#fff'})+T(440,100,'أحمر',{s:12,c:'#fca5a5'})+T(440,264,'بنفسجي',{s:12,c:'#d8b4fe'}))};
const specBar=(hl)=>{let s='';const x0=140,w=200;ROYGBV.forEach((c,i)=>s+=`<rect x="${x0+i*w/7}" y="110" width="${w/7+1}" height="60" fill="${c}"/>`);
 s+=`<rect x="20" y="110" width="120" height="60" fill="${hl==='ir'?'#7f1d1d':'#e2e8f0'}"/><rect x="340" y="110" width="120" height="60" fill="${hl==='uv'?'#4c1d95':'#e2e8f0'}"/>`;
 s+=T(80,148,'تحت الحمراء',{s:14,c:hl==='ir'?'#fff':K.mute})+T(400,148,'فوق البنفسجية',{s:14,c:hl==='uv'?'#fff':K.mute})+T(240,96,'الضوء المرئي',{s:14});
 s+=FA(440,214,40,214,'',K.ink,3)+T(240,240,'طول الموجة يزداد',{s:13,c:K.mute})+FA(40,264,440,264,'',K.ink,3)+T(240,292,'التردد يزداد',{s:13,c:K.mute});
 return SV(s+(hl==='ir'?tag(80,60,'الإشعاع الحراري',K.pos,K.posL,13):hl==='uv'?tag(400,60,'تردد أعلى من البنفسجي',K.ink,'#f5f3ff',12):''))};
const useTiles=(items,foot,c)=>{let s='';const n=items.length,w=(440-(n-1)*12)/n;items.forEach(([ic,t],i)=>{const x=20+i*(w+12);s+=card(x,40,w,190,c?c[0]:'#fff',c?c[1]:K.line)+T(x+w/2,140,ic,{s:44,ltr:1})+T(x+w/2,204,t,{s:13})});return SV(s+(foot?tag(240,272,foot,K.ink,K.ambL,13):''))};
const irUses=()=>useTiles([['📺','جهاز التحكم'],['🌡️','الكاميرا الحرارية'],['🍞','الطهي والتدفئة'],['🔦','الألياف البصرية']]);
const uvUses=()=>useTiles([['💵','كشف النقود المزوّرة'],['💧','تعقيم المياه'],['💡','المصابيح الفلورية']]);
const uvRisk=()=>useTiles([['☀️','حروق الجلد'],['🧴','واقي الشمس'],['🕶️','نظارات شمسية']],'الحماية من الأشعة فوق البنفسجية',[K.posL,K.pos]);
const irRisk=()=>{let s=`<rect x="140" y="60" width="200" height="150" rx="16" fill="#334155"/>`;for(let i=0;i<4;i++)s+=`<rect x="160" y="${80+i*30}" width="160" height="12" rx="6" fill="#f97316">${an('fill','#f97316;#ef4444;#f97316',1.4,` begin="${i*.2}s"`)}</rect>`;
 for(let i=0;i<3;i++)s+=`<path d="M${200+i*40} 50 q8 -12 0 -24 q-8 -12 0 -24" fill="none" stroke="#ef4444" stroke-width="3">${an('opacity','0;1;0',1.4,` begin="${i*.3}s"`)}</path>`;
 return SV(s+tag(240,260,'شدة كبيرة من تحت الحمراء تحرق الجلد',K.pos,K.posL,13))};
const EMS=[['راديو',260,'#64748b'],['ميكروويف',150,'#0ea5e9'],['تحت الحمراء',90,'#ef4444'],['المرئي',60,'#22c55e'],['فوق البنفسجية',42,'#8b5cf6'],['السينية',28,'#6366f1'],['جاما',18,'#16a34a']];
const emSpectrum=(arrows)=>{let s='';const w=64,PER=[150,80,44,28,18,11,6];EMS.forEach(([n,lam,c],k)=>{const x=20+k*w;s+=`<rect x="${x}" y="70" width="${w-4}" height="90" rx="8" fill="#f8fafc" stroke="${K.line}"/>`;let d='';for(let t=0;t<=w-12;t+=.5)d+=(t?' L':'M')+f(x+6+t)+','+f(115-24*Math.sin(2*Math.PI*t/PER[k]));s+=W(d,c,2);s+=T(x+w/2-2,186,n,{s:11})});
 if(arrows){s+=FA(440,226,40,226,'',K.ink,3)+T(240,250,'الطول الموجي يزداد',{s:13,c:K.mute})+FA(40,272,440,272,'',K.pos,3)+T(240,296,'التردد والطاقة يزدادان',{s:13,c:K.pos})}
 return SV(s+tag(240,36,'من موجات الراديو إلى أشعة جاما',K.ink,K.ambL,13))};
const emCommon=()=>{let s='';[['〰️','كلها موجات مستعرضة'],['🚀','سرعتها في الفراغ 3×10⁸ m/s'],['⚡','تنقل الطاقة'],['🔁','تنعكس وتنكسر وتحيد']].forEach(([ic,t],i)=>{const y=24+i*64;s+=card(40,y,400,54,K.grnL,K.grn)+T(400,y+35,ic,{s:24,ltr:1})+T(366,y+35,t,{s:16,c:K.grn,a:'end'})});return SV(s)};
const radioMicro=()=>useTiles([['📻','البث الإذاعي'],['📡','الأقمار الصناعية'],['📱','الهواتف النقالة'],['🍲','فرن الميكروويف']]);
const xGamma=()=>useTiles([['🦴','تصوير العظام'],['🛄','الكشف في المطارات'],['🎗️','علاج السرطان'],['🧪','تعقيم الأدوات']]);
const ionizing=()=>{let s='';const w=64;EMS.forEach(([n,_,c],i)=>{const x=20+i*w,hot=i>=4;s+=`<rect x="${x}" y="90" width="${w-4}" height="80" rx="8" fill="${hot?K.posL:'#f8fafc'}" stroke="${hot?K.pos:K.line}" stroke-width="${hot?2.5:1}"/>`+T(x+w/2-2,136,n,{s:11,c:hot?K.pos:K.ink})});
 s+=`<rect x="272" y="80" width="196" height="100" rx="12" fill="none" stroke="${K.pos}" stroke-width="3" stroke-dasharray="7 5"/>`+tag(370,214,'مؤيِّنة: قد تتلف الخلايا',K.pos,K.posL,13)+tag(120,214,'الميكروويف قد يسخن الأنسجة',K.ink,'#fff',12);
 return SV(s)};

D['10-12-1']={img:null,figs:[energyNotMatter,transverse,longitudinal,amplitude,wavelength,frequency,wavefronts],eq:[{f:'T = 1 / f',parts:[['T','الزمن الدوري','s'],['f','التردد','Hz']]}],
 recap:[['🌊','الموجة تنقل الطاقة لا المادة'],['↕️','مستعرضة وطولية'],['📏','السعة A وطول الموجة λ'],['⏱️','التردد f بالهرتز، و T = 1/f']]};
D['10-12-2']={img:null,figs:[waveSpeed,vflam,vdt,mediumChange,inverse,shallow],eq:[{f:'v = f λ',parts:[['v','سرعة الموجة','m/s'],['f','التردد','Hz'],['λ','طول الموجة','m']]},{f:'v = d / t',parts:[['d','المسافة','m'],['t','الزمن','s']]}],
 recap:[['🟰','v = f λ'],['🎛️','التردد يحدده المصدر'],['↔️','في الوسط نفسه: f أكبر ← λ أصغر'],['🏖️','الماء الضحل أبطأ']]};
D['10-12-3']={img:null,figs:[reflect,refract,refractProps,diffraction,gapCompare,diffProps,rippleTank],
 recap:[['🪞','الانعكاس: زاوية السقوط = زاوية الانعكاس'],['↘️','الانكسار: تغير السرعة يغير الاتجاه'],['🌀','الحيود: انتشار بعد الفجوة'],['📐','أوضح حيود: فجوة ≈ طول الموجة']]};
D['10-13-1']={img:null,figs:[prism,()=>specBar('ir'),irUses,()=>specBar('uv'),uvUses,uvRisk,irRisk],
 recap:[['🌈','الضوء الأبيض ألوان الطيف'],['🔥','تحت الحمراء: بعد الأحمر، حرارية'],['🟣','فوق البنفسجية: بعد البنفسجي'],['🧴','احمِ جلدك وعينيك']]};
D['10-13-2']={img:null,figs:[()=>emSpectrum(0),()=>emSpectrum(1),emCommon,radioMicro,xGamma,ionizing],
 recap:[['📻','من الراديو إلى جاما'],['📈','التردد والطاقة يزدادان نحو جاما'],['🚀','كلها بسرعة 3×10⁸ m/s في الفراغ'],['☢️','العالية التردد مؤيِّنة']]};

/* ===================== الصف العاشر – الوحدة ١٤: الصوت ===================== */
const speaker=(x,y,sc=1)=>`<g transform="translate(${x} ${y}) scale(${sc})"><rect x="-30" y="-24" width="24" height="48" fill="#334155"/><path d="M-6 -24 L24 -50 V50 L-6 24z" fill="#475569"/></g>`;
const sources=()=>useTiles([['🎸','أوتار الجيتار'],['🔊','غشاء السماعة'],['🗣️','الأحبال الصوتية']],'كل صوت سببه جسم يهتز');
const mediumNeeded=()=>{let s='';const box2=(x,t,pts)=>{let r=card(x,30,100,190);let k=7;const R=()=>(k=(k*9301+49297)%233280)/233280;for(let i=0;i<pts;i++)r+=`<circle cx="${f(x+12+R()*76)}" cy="${f(44+R()*162)}" r="5" fill="${K.neg}"/>`;return r+T(x+50,246,t,{s:14})};
 s+=box2(16,'صلب',120)+box2(130,'سائل',60)+box2(244,'غاز',16)+card(358,30,100,190,'#0f172a','#0f172a')+T(408,246,'فراغ',{s:14})+`<line x1="378" y1="60" x2="438" y2="190" stroke="${K.pos}" stroke-width="5"/>`;
 return SV(s+tag(240,286,'الصوت يحتاج وسطًا ولا ينتقل في الفراغ',K.ink,K.ambL,13))};
const bellJar=()=>{let s=`<path d="M120 250 V110 a120 90 0 0 1 240 0 V250z" fill="#e0f2fe" fill-opacity=".5" stroke="#64748b" stroke-width="3"/><rect x="100" y="250" width="280" height="16" rx="4" fill="#475569"/>`;
 s+=`<g>${tr('rotate','-8 240 150;8 240 150;-8 240 150',.25)}<path d="M216 130 q24 -40 48 0 v24 h-48z" fill="#facc15" stroke="#a16207" stroke-width="2"/></g>`+W('M380,258 H440 V200','#334155',6)+`<rect x="424" y="160" width="34" height="40" rx="6" fill="#64748b"/>`;
 for(let i=1;i<4;i++)s+=`<path d="M${270+i*16} ${120-i*6} q${10} ${30+i*6} 0 ${60+i*12}" fill="none" stroke="${K.neg}" stroke-width="3">${an('opacity','1;1;0;0',6,' keyTimes="0;.3;.7;1"')}</path>`;
 return SV(s+tag(240,36,'كلما سُحب الهواء خفت الصوت',K.ink,K.ambL,13)+T(440,150,'مضخة',{s:12,c:K.mute}))};
const hearing=()=>{let s=`<rect x="40" y="110" width="400" height="50" rx="10" fill="#f1f5f9"/><rect x="110" y="110" width="250" height="50" fill="#bbf7d0"/>`;
 s+=T(240,142,'مدى سمع الإنسان',{s:15,c:K.grn})+T(110,186,'20 Hz',{s:14,ltr:1})+T(360,186,'20 000 Hz',{s:14,ltr:1})+T(75,142,'أقل',{s:12,c:K.mute})+T(400,142,'فوق صوتية',{s:12,c:K.pos});
 return SV(s+tag(240,250,'يضيق المدى مع التقدم في العمر',K.ink,K.ambL,13))};
const ultrasound=()=>useTiles([['🤰','التصوير الطبي'],['🚢','قياس أعماق البحر']],'موجات فوق صوتية: أعلى من 20 000 Hz');
const thunder=()=>{let s=`<rect x="0" y="0" width="480" height="300" fill="#1e293b"/><path d="M80 20 l-20 60 h20 l-24 70 l50 -84 h-22 l20 -46z" fill="#fde68a">${an('opacity','1;0;0;1',3,' keyTimes="0;.05;.95;1"')}</path>`;
 for(let i=0;i<4;i++)s+=`<path d="M${150+i*70} 90 q14 40 0 80" fill="none" stroke="#93c5fd" stroke-width="3" opacity="0">${an('opacity','0;0;1;0',3,` keyTimes="0;${f(.2+i*.15)};${f(.25+i*.15)};1"`)}</path>`;
 s+=person(430,260,'#0ea5e9',.9)+T(240,236,'الضوء: 3×10⁸ m/s',{s:15,c:'#fde68a'})+T(240,266,'الصوت: نحو 340 m/s',{s:15,c:'#93c5fd'});
 return SV(s+tag(240,30,'نرى البرق قبل سماع الرعد',K.ink,'#fff',13))};
const measureV=()=>{let s=floor(20,460,230)+person(60,230,'#e11d48',.9)+`<rect x="74" y="140" width="24" height="10" fill="#334155"/>`+person(420,230,'#16a34a',.9)+clock(420,110,22,1);
 s+=dim(60,262,420,262,'d',K.amb,{dy:28});return SV(s+card(150,60,180,60,K.ambL,K.amb)+T(240,98,'v = d / t',{s:22,c:'#92400e',w:900,ltr:1,it:1}))};
const echo=()=>{let s=floor(20,460,240)+`<rect x="420" y="40" width="40" height="200" fill="#a8a29e"/>`+person(70,240,'#0ea5e9');
 for(let i=0;i<3;i++)s+=`<path d="M0 -30 q10 30 0 60" fill="none" stroke="${K.neg}" stroke-width="3"><animateMotion dur="3s" begin="${i*.3}s" repeatCount="indefinite" path="M100,150 L410,150 L100,150" rotate="auto"/></path>`;
 s+=dim(70,280,420,280,'d',K.amb,{dy:-12});return SV(s+card(150,40,190,60,K.ambL,K.amb)+T(245,78,'v = 2d / t',{s:22,c:'#92400e',w:900,ltr:1,it:1})+T(245,124,'ذهابًا وإيابًا',{s:13,c:K.mute}))};
const solidsFaster=()=>{let s='';[[16,'صلب',140,K.grn],[170,'سائل',70,K.amb],[324,'غاز',18,K.mute]].forEach(([x,t,n,c],j)=>{s+=card(x,30,140,190);let k=3+j;const R=()=>(k=(k*9301+49297)%233280)/233280;for(let i=0;i<n;i++)s+=`<circle cx="${f(x+12+R()*116)}" cy="${f(44+R()*162)}" r="5" fill="${K.neg}"/>`;s+=T(x+70,246,t,{s:15,c})});
 return SV(s+FA(440,280,40,280,'',K.grn,4)+T(240,272,'أسرع',{s:13,c:K.grn}))};
const speedsBar=()=>{let s=floor(40,440,250);[['الهواء',340,K.mute],['الماء',1500,K.neg],['الفولاذ',5000,K.grn]].forEach(([t,v,c],i)=>{const x=80+i*130,h=v/5000*190;s+=`<rect x="${x}" y="${250-h}" width="80" height="${h}" rx="8" fill="${c}"/>`+T(x+40,240-h,v+' m/s',{s:14,c,ltr:1})+T(x+40,276,t,{s:15})});return SV(s)};
const sonar=()=>{let s=`<rect x="0" y="70" width="480" height="230" fill="#bfdbfe"/><path d="M0 260 Q120 240 240 262 T480 250 V300 H0z" fill="#d6b48a"/><path d="M170 50 h140 l-20 30 h-100z" fill="#475569"/>`;
 s+=`<path d="M0 0 q14 -8 28 0" fill="none" stroke="${K.pos}" stroke-width="3"><animateMotion dur="2.4s" repeatCount="indefinite" path="M226,84 L226,246 L226,84"/></path>`;
 s+=dim(330,84,330,250,'d',K.amb,{dx:24});return SV(s+tag(110,120,'عمق البحر = v × t ÷ 2',K.ink,'#fff',13))};
const scope=(lam,A,lab,col=K.grn,x=40,y=40,w=400,h=200)=>{let s=`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="#052e16"/>`;for(let i=1;i<10;i++)s+=`<line x1="${x+i*w/10}" y1="${y}" x2="${x+i*w/10}" y2="${y+h}" stroke="#14532d"/>`;for(let i=1;i<6;i++)s+=`<line x1="${x}" y1="${y+i*h/6}" x2="${x+w}" y2="${y+i*h/6}" stroke="#14532d"/>`;
 return s+sine(x+4,y+h/2,w-8,lam,A,col,3)+(lab?T(x+w/2,y+h+26,lab,{s:14}):'')};
const oscilloscope=()=>{let s=scope(80,50,'',K.grn,160,40,290,190)+`<circle cx="70" cy="140" r="22" fill="#334155"/><rect x="62" y="160" width="16" height="50" fill="#475569"/>`+W('M78,190 C120,200 120,140 160,140','#334155',3);
 return SV(s+T(70,250,'ميكروفون',{s:13})+T(305,262,'راسم الذبذبات',{s:13}))};
const pitch=()=>{const a=`<g transform="translate(240 0) scale(.5 .75)">${scope(160,50,'')}</g>`,b=`<g transform="scale(.5 .75)">${scope(50,50,'')}</g>`;return SV(a+b+T(360,226,'تردد منخفض: صوت غليظ',{s:14,c:K.neg})+T(120,226,'تردد عالٍ: صوت حاد',{s:14,c:K.pos}))};
const loudness=()=>{const a=`<g transform="translate(240 0) scale(.5 .75)">${scope(100,24,'')}</g>`,b=`<g transform="scale(.5 .75)">${scope(100,80,'')}</g>`;return SV(a+b+T(360,226,'سعة صغيرة: صوت منخفض',{s:14,c:K.neg})+T(120,226,'سعة كبيرة: صوت عالٍ',{s:14,c:K.pos}))};
const soundSummary=()=>{let s='';[[0,0,160,24,'هادئ وغليظ'],[1,0,160,70,'عالٍ وغليظ'],[0,1,50,24,'هادئ وحاد'],[1,1,50,70,'عالٍ وحاد']].forEach(([cx,cy,l,A,t])=>{const x=cx?16:248,y=cy?150:4;s+=`<g transform="translate(${x} ${y}) scale(.54 .5)">${scope(l,A,'')}</g>`+T(x+130,y+142,t,{s:13})});return SV(s)};
const scopeCalc=()=>{let s=scope(160,60,'')+W('M44,250 H204',K.amb,3)+T(124,276,'4 تدريجات',{s:13,c:'#92400e'});
 return SV(s+card(250,250,210,44,K.ambL,K.amb)+T(355,278,'T = 4 ms ← f = 250 Hz',{s:14,c:'#92400e',ltr:1})+T(240,26,'التدريج الزمني: 1 ms',{s:13,c:K.mute}))};
const timbre=()=>{let s=`<g transform="translate(240 0) scale(.5 .75)">${scope(130,60,'')}</g>`;let d='';for(let t=0;t<=392;t+=1){const v=Math.sin(2*Math.PI*t/130)+.5*Math.sin(4*Math.PI*t/130)+.3*Math.sin(6*Math.PI*t/130);d+=(t?' L':'M')+f(44+t)+','+f(140-v*38)}
 s+=`<g transform="scale(.5 .75)"><rect x="40" y="40" width="400" height="200" rx="14" fill="#052e16"/>${W(d,K.amb,3)}</g>`;
 return SV(s+T(360,226,'شوكة رنانة',{s:14})+T(120,226,'آلة موسيقية',{s:14})+tag(240,274,'التردد نفسه وشكل الموجة مختلف',K.ink,K.ambL,13))};
const speakerAir=()=>SV(speaker(50,150)+longi(90,150,32,12,12,1.2,120)+tag(270,40,'السماعة تدفع الهواء وتسحبه',K.ink,K.ambL,13));
const staticLongi=(x0,y,n,gap,A,h=120)=>{let s='';for(let i=0;i<n;i++){const x=x0+i*gap+A*Math.sin(2*Math.PI*i/12);s+=`<line x1="${f(x)}" y1="${y-h/2}" x2="${f(x)}" y2="${y+h/2}" stroke="${K.neg}" stroke-width="3"/>`}return s};
const compRare=(which)=>{let s=speaker(50,150)+staticLongi(90,150,32,12,14);const x=which?90+6*12:90+12*12;s=`<rect x="${x-26}" y="80" width="52" height="140" rx="10" fill="${which?'#fee2e2':'#e0f2fe'}"/>`+s;
 return SV(s+tag(240,40,which?'التضاغط: جسيمات متقاربة وضغط أعلى':'التخلخل: جسيمات متباعدة وضغط أقل',which?K.pos:K.neg,which?K.posL:K.negL,13))};
const soundLam=()=>SV(staticLongi(40,140,34,12,12)+dim(112,232,256,232,'λ',K.amb,{dy:30})+T(112,66,'تضاغط',{s:12,c:K.pos})+T(256,66,'تضاغط',{s:12,c:K.pos}));
const particleOsc=()=>SV(longi(40,150,34,12,14,1.6,110,'#93c5fd',17)+tag(240,40,'الجسيم الأحمر يهتز للأمام والخلف فقط',K.pos,K.posL,13)+FA(300,270,420,270,'الموجة',K.amb,4,{d:-150,dy:-2}));
const slinky=()=>{let s=`<g>`;for(let i=0;i<40;i++){const ph=-(i/14)*1.4;s+=`<ellipse cx="${60+i*9}" cy="150" rx="4" ry="40" fill="none" stroke="#a855f7" stroke-width="3">${tr('translate','-8 0;8 0;-8 0',1.4,` begin="${f(ph)}s"`)}</ellipse>`}
 return SV(s+'</g>'+`<path d="M30 140 h24 v20 h-24z" fill="#f2c9a0"/>`+FA(20,220,60,220,'',K.pos,3)+FA(60,236,20,236,'',K.pos,3)+tag(260,262,'دفع وسحب طرف النابض يكوّن موجة طولية',K.ink,K.ambL,13))};
/* ===================== الصف العاشر – الوحدة ١٥: المغناطيسية ===================== */
const barMag=(x,y,w=140,h=40,rot=0,lN='N',lS='S')=>`<g transform="rotate(${rot} ${x+w/2} ${y+h/2})"><rect x="${x}" y="${y}" width="${w/2}" height="${h}" fill="#ef4444"/><rect x="${x+w/2}" y="${y}" width="${w/2}" height="${h}" fill="#3b82f6"/>`+T(x+w/4,y+h/2+7,lN,{s:18,c:'#fff',w:900,ltr:1})+T(x+3*w/4,y+h/2+7,lS,{s:18,c:'#fff',w:900,ltr:1})+'</g>';
/* تتبع خطوط المجال لقطبين نقطيين (يكفي لرسم مدرسي دقيق الشكل) */
function fieldLines(poles,starts,box=[10,10,470,290],stopR=8){let out='';starts.forEach(([x,y])=>{let px=x,py=y,d=`M${f(px)},${f(py)}`,pts=[[px,py]];for(let k=0;k<900;k++){let ex=0,ey=0;poles.forEach(([qx,qy,q])=>{const dx=px-qx,dy=py-qy,r2=dx*dx+dy*dy,r3=Math.pow(r2,1.5)||1;ex+=q*dx/r3;ey+=q*dy/r3});const m=Math.hypot(ex,ey)||1;px+=3*ex/m;py+=3*ey/m;
 if(px<box[0]||py<box[1]||px>box[2]||py>box[3])break;d+=` L${f(px)},${f(py)}`;pts.push([px,py]);if(poles.some(([qx,qy,q])=>q<0&&Math.hypot(px-qx,py-qy)<stopR))break}
 out+=`<path d="${d}" fill="none" stroke="#475569" stroke-width="2"/>`;const m=pts[Math.floor(pts.length/2)],n=pts[Math.min(pts.length-1,Math.floor(pts.length/2)+3)];if(m&&n&&pts.length>12)out+=ARW(m[0],m[1],n[0],n[1],'#475569',2)});return out}
const magStarts=(nx,ny,n,r=10,skipRight=1)=>{const a=[];for(let i=0;i<n;i++){const t=(i+.5)/n*2*Math.PI;if(skipRight&&Math.cos(t)>.55)continue;a.push([nx+Math.cos(t)*r,ny+Math.sin(t)*r])}return a};
const poles=()=>{let s='';[[40,'تجاذب',0,K.grn],[150,'تنافر',1,K.pos]].forEach(([y,t,rep,c])=>{s+=barMag(30,y,140)+(rep?barMag(250,y,140,40,180):barMag(250,y,140))+(rep?FA(200,y+20,180,y+20,'',c,3)+FA(220,y+20,240,y+20,'',c,3):ARW(184,y+20,204,y+20,c,3)+ARW(236,y+20,216,y+20,c,3))+T(440,y+28,t,{s:15,c})});
 return SV(s+tag(240,276,'المتشابهة تتنافر، والمختلفة تتجاذب',K.ink,K.ambL,13))};
const magMaterials=()=>{let s=card(16,30,214,200,K.grnL,K.grn)+T(123,60,'مواد مغناطيسية',{s:15,c:K.grn})+T(123,130,'🔩 🪙',{s:34,ltr:1})+T(123,190,'حديد، فولاذ، نيكل، كوبالت',{s:13,c:K.grn});
 s+=card(250,30,214,200,'#f8fafc',K.line)+T(357,60,'غير مغناطيسية',{s:15,c:K.mute})+T(357,130,'🥉 🪵',{s:34,ltr:1})+T(357,190,'نحاس، ألومنيوم، خشب',{s:13,c:K.mute});return SV(s)};
const induced=()=>{let s=barMag(40,130,150)+`<rect x="230" y="138" width="200" height="24" rx="4" fill="#cbd5e1" stroke="#64748b" stroke-width="2"/>`+T(250,156,'S',{s:16,c:'#3b82f6',w:900,ltr:1})+T(410,156,'N',{s:16,c:'#ef4444',w:900,ltr:1});
 return SV(s+ARW(224,150,200,150,K.grn,3)+tag(330,100,'قطعة حديد تتمغنط مؤقتًا',K.ink,K.ambL,13)+tag(240,230,'القطب المعاكس قريب ← تنجذب',K.grn,K.grnL,13))};
const softIron=()=>{let s=`<rect x="140" y="110" width="200" height="40" rx="6" fill="#cbd5e1" stroke="#64748b" stroke-width="2"/>`;for(let i=0;i<9;i++)s+=`<ellipse cx="${156+i*21}" cy="130" rx="8" ry="26" fill="none" stroke="#c2410c" stroke-width="3"/>`;
 s+=W('M156,156 V230 H100',"#c2410c",3)+W('M324,156 V230 H380',"#c2410c",3)+cellH(240,230)+W('M100,230 H222 M258,230 H380',"#c2410c",3);
 return SV(s+T(240,96,'قلب من الحديد المطاوع',{s:14})+tag(240,282,'يتمغنط بسهولة ويفقد مغنطته بسهولة',K.ink,K.ambL,13))};
const steelMag=()=>SV(barMag(140,110,200,60,0,'N','S')+T(240,94,'فولاذ',{s:15})+tag(240,230,'يصعب إزالة مغنطته: مغناطيس دائم',K.ink,K.ambL,13));
const demag=()=>useTiles([['🔥','التسخين'],['🔨','الطَّرق'],['🔁','ملف بتيار متردد']]);
const repelTest=()=>{let s=barMag(30,130,140)+`<g>${tr('translate','0 0;20 0;0 0',1.4)}${barMag(240,130,140,40,180,'N','S')}</g>`+FA(196,150,176,150,'',K.pos,3)+FA(214,150,234,150,'',K.pos,3);
 return SV(s+tag(240,60,'التنافر وحده يثبت أن الجسم مغناطيس',K.pos,K.posL,13)+tag(240,240,'التجاذب يحدث مع الحديد العادي أيضًا',K.ink,'#fff',12))};
const N0=[170,150],S0=[310,150];
/* خطوط متماثلة: تُتتبع من القطب الشمالي حتى منتصف المغناطيس ثم تُعكس على الجانب الجنوبي */
function barLines(n){const P=[[N0[0],N0[1],1],[S0[0],S0[1],-1]],mid=(N0[0]+S0[0])/2;let out='';
 magStarts(N0[0],N0[1],n,10,0).forEach(([x,y])=>{if(x>N0[0]+4&&Math.abs(y-N0[1])<14)return;let px=x,py=y,closed=0;const pts=[[px,py]];for(let k=0;k<1500;k++){let ex=0,ey=0;P.forEach(([qx,qy,q])=>{const dx=px-qx,dy=py-qy,r3=Math.pow(dx*dx+dy*dy,1.5)||1;ex+=q*dx/r3;ey+=q*dy/r3});const m=Math.hypot(ex,ey)||1;px+=2.5*ex/m;py+=2.5*ey/m;if(px>mid){closed=1;break}if(px<-60||py<-60||py>360)break;pts.push([px,py])}
  if(pts.length<6)return;const L=pts.map(([a,b])=>`${f(a)},${f(b)}`).join(' L'),R=pts.slice().reverse().map(([a,b])=>`${f(2*mid-a)},${f(b)}`).join(' L');
  out+=closed?`<path d="M${L} L${R}" fill="none" stroke="#475569" stroke-width="2"/>`:`<path d="M${L}" fill="none" stroke="#475569" stroke-width="2"/><path d="M${R}" fill="none" stroke="#475569" stroke-width="2"/>`;const k=Math.floor(pts.length*.6),q=pts[k],q2=pts[Math.min(pts.length-1,k+2)];if(q&&q2&&q[0]>12&&q[1]>12&&q[1]<288)out+=ARW(q[0],q[1],q2[0],q2[1],'#475569',2)+ARW(2*mid-q2[0],q2[1],2*mid-q[0],q[1],'#475569',2)});
 return `<g><clipPath id="bfc"><rect x="0" y="0" width="480" height="300"/></clipPath><g clip-path="url(#bfc)">${out}</g></g>`}
const barField=(dense)=>barLines(dense?22:14)+barMag(160,130,160);
const magField=()=>SV(barField(0)+tag(240,286,'المجال: الحيّز الذي يظهر فيه أثر المغناطيس',K.ink,K.ambL,12));
const magDir=()=>SV(barField(0)+tag(240,286,'خارج المغناطيس: من الشمالي إلى الجنوبي',K.ink,K.ambL,12));
const magDense=()=>SV(barField(1)+`<circle cx="160" cy="150" r="34" fill="none" stroke="${K.pos}" stroke-width="3" stroke-dasharray="6 5"/><circle cx="320" cy="150" r="34" fill="none" stroke="${K.pos}" stroke-width="3" stroke-dasharray="6 5"/>`+tag(240,286,'خطوط متقاربة عند القطبين: مجال أقوى',K.pos,K.posL,12));
const compassN=(x,y,ang)=>`<g transform="translate(${x} ${y}) rotate(${f(ang)})"><circle r="13" fill="#fff" stroke="#475569" stroke-width="2"/><path d="M0 -3 L11 0 L0 3z" fill="#ef4444"/><path d="M0 -3 L-11 0 L0 3z" fill="#94a3b8"/></g>`;
const compasses=()=>{let s=barMag(160,130,160);const P=[[N0[0],N0[1],1],[S0[0],S0[1],-1]];[[120,70],[240,60],[360,70],[90,150],[390,150],[120,230],[240,240],[360,230]].forEach(([x,y])=>{let ex=0,ey=0;P.forEach(([qx,qy,q])=>{const dx=x-qx,dy=y-qy,r3=Math.pow(dx*dx+dy*dy,1.5);ex+=q*dx/r3;ey+=q*dy/r3});s+=compassN(x,y,Math.atan2(ey,ex)*180/Math.PI)});
 return SV(s+tag(240,290,'يشير القطب الشمالي للبوصلة في اتجاه المجال',K.ink,K.ambL,12))};
const uniformNeutral=()=>{let s=barMag(10,40,100,30)+barMag(370,40,100,30,0,'S','N').replace('#ef4444','#3b82f6TMP').replace('#3b82f6"','#ef4444"').replace('#3b82f6TMP','#3b82f6');
 s=`<rect x="20" y="40" width="80" height="60" fill="#ef4444"/>`+T(60,78,'N',{s:18,c:'#fff',w:900,ltr:1})+`<rect x="380" y="40" width="80" height="60" fill="#3b82f6"/>`+T(420,78,'S',{s:18,c:'#fff',w:900,ltr:1});
 for(let i=0;i<5;i++)s+=ARW(106,46+i*12,374,46+i*12,'#475569',1.8);
 s+=`<rect x="20" y="180" width="80" height="60" fill="#ef4444"/>`+T(60,218,'N',{s:18,c:'#fff',w:900,ltr:1})+`<rect x="380" y="180" width="80" height="60" fill="#ef4444"/>`+T(420,218,'N',{s:18,c:'#fff',w:900,ltr:1});
 s+=fieldLines([[100,210,1],[380,210,1]],[...[-1.2,-.7,-.25,.25,.7,1.2].map(a=>[100+Math.cos(a)*6,210+Math.sin(a)*6]),...[-1.2,-.7,-.25,.25,.7,1.2].map(a=>[380-Math.cos(a)*6,210+Math.sin(a)*6])],[104,124,376,296])+`<circle cx="240" cy="210" r="7" fill="${K.amb}"/>`;
 return SV(s+tag(240,124,'مختلفان: مجال منتظم',K.ink,'#fff',12)+tag(240,284,'متشابهان: نقطة متعادلة',K.amb,K.ambL,12))};
const earthMag=()=>{let s=`<circle cx="200" cy="150" r="90" fill="#60a5fa"/><path d="M150 100 q30 -20 60 0 q30 20 50 -6 v40 q-40 20 -70 0z M160 180 q20 10 40 30 q-30 10 -50 -10z" fill="#86efac"/>`;
 s+=`<g transform="rotate(-11 200 150)"><rect x="190" y="70" width="20" height="80" fill="#3b82f6"/><rect x="190" y="150" width="20" height="80" fill="#ef4444"/></g>`;
 s+=T(200,44,'الشمال الجغرافي',{s:13,c:K.mute})+compassN(380,150,-90)+T(380,186,'البوصلة',{s:13});
 return SV(s+tag(240,284,'الأرض مغناطيس ضخم',K.ink,K.ambL,13))};

D['10-14-1']={img:null,figs:[sources,mediumNeeded,bellJar,hearing,ultrasound],
 recap:[['🎸','الصوت ينتج عن الاهتزاز'],['🫧','يحتاج وسطًا ولا ينتقل في الفراغ'],['👂','مدى السمع 20 Hz – 20 000 Hz'],['🩻','فوق الصوتية: أعلى من 20 000 Hz']]};
D['10-14-2']={img:null,figs:[thunder,measureV,echo,solidsFaster,speedsBar,sonar],eq:[{f:'v = d / t',parts:[['v','سرعة الصوت','m/s'],['d','المسافة','m'],['t','الزمن','s']]},{f:'v = 2d / t',parts:[['2d','ذهابًا وإيابًا في الصدى','m']]}],
 recap:[['⚡','الضوء أسرع من الصوت بكثير'],['🔁','الصدى: v = 2d / t'],['🧱','أسرع في الصلب ثم السائل ثم الغاز'],['🚢','السونار يقيس العمق']]};
D['10-14-3']={img:null,figs:[oscilloscope,pitch,loudness,soundSummary,scopeCalc,timbre],eq:[{f:'f = 1 / T',parts:[['f','التردد','Hz'],['T','الزمن الدوري','s']]}],
 recap:[['📺','راسم الذبذبات يعرض شكل الموجة'],['🎵','تردد أعلى ← صوت أحد'],['🔊','سعة أكبر ← صوت أعلى'],['🎻','شكل الموجة يحدد نوعية الصوت']]};
D['10-14-4']={img:null,figs:[speakerAir,()=>compRare(1),()=>compRare(0),soundLam,particleOsc,slinky],
 recap:[['🔊','المصدر يدفع الهواء ويسحبه'],['🟥','التضاغط: تقارب وضغط أعلى'],['🟦','التخلخل: تباعد وضغط أقل'],['📏','λ بين مركزي تضاغطين']]};
D['10-15-1']={img:null,figs:[poles,magMaterials,induced,softIron,steelMag,demag,repelTest],
 recap:[['🧲','قطبان: N و S'],['🔩','الحديد والنيكل والكوبالت مغناطيسية'],['🔁','الحديد مطاوع، والفولاذ صلب'],['✅','التنافر هو الاختبار الأكيد']]};
D['10-15-2']={img:null,figs:[magField,magDir,magDense,compasses,uniformNeutral,earthMag],
 recap:[['🧭','الخطوط من N إلى S خارج المغناطيس'],['🔴','متقاربة عند القطبين'],['➖','بين قطبين مختلفين: مجال منتظم'],['🌍','الأرض مغناطيس ضخم']]};

/* ===================== الصف العاشر – الوحدة ١٦: التأثير المغناطيسي للتيار ===================== */
const coilH=(x,y,n,w=180,h=60,c='#c2410c')=>{let s='';const st=w/n;for(let i=0;i<n;i++)s+=`<ellipse cx="${f(x+st/2+i*st)}" cy="${y}" rx="${f(st*.45)}" ry="${h/2}" fill="none" stroke="${c}" stroke-width="3"/>`;return s};
const nail=(x,y,rot=0)=>`<g transform="rotate(${rot} ${x} ${y})"><rect x="${x-3}" y="${y}" width="6" height="40" fill="#94a3b8"/><rect x="${x-7}" y="${y-4}" width="14" height="5" fill="#64748b"/></g>`;
const oersted=()=>{let s=W('M40,120 H440','#c2410c',5)+cellH(120,120)+swS(330,120,0);
 s+=`<g transform="translate(240 200)"><circle r="44" fill="#fff" stroke="#475569" stroke-width="3"/><g>${tr('rotate','0;0;70;70;0',5,' keyTimes="0;.2;.3;.8;1"')}<path d="M0 -5 L34 0 L0 5z" fill="#ef4444"/><path d="M0 -5 L-34 0 L0 5z" fill="#94a3b8"/></g></g>`;
 s+=flow('M440,120 H40',6,2.5);return SV(s+tag(240,40,'التيار يولّد مجالًا مغناطيسيًا فتنحرف البوصلة',K.ink,K.ambL,13))};
const electromagnet=()=>{let s=`<rect x="140" y="80" width="200" height="40" rx="6" fill="#cbd5e1" stroke="#64748b" stroke-width="2"/>`+coilH(150,100,10,180,58)+W('M150,128 V180 H200 M330,128 V180 H280','#c2410c',3)+cellH(240,180);
 for(let i=0;i<4;i++)s+=`<g>${tr('translate','0 0;0 0;0 80;0 80;0 0',4,' keyTimes="0;.45;.55;.95;1"')}${nail(180+i*40,138,(i%2?8:-8))}</g>`;
 return SV(s+tag(240,40,'تيار ← مغناطيس، ولا تيار ← لا مغنطة',K.ink,K.ambL,13)+floor(60,420,270))};
const emFactors=()=>useTiles([['⚡','تيار أكبر'],['🌀','لفات أكثر'],['🔩','قلب حديد مطاوع']],'تزيد قوة المغناطيس الكهربائي');
const softCore=()=>propTable('لماذا الحديد المطاوع؟',[['يتمغنط بقوة','نعم',1],['يفقد مغنطته فور قطع التيار','نعم',1],['الفولاذ يحتفظ بمغنطته','لا يناسب',0]]);
const emUses=()=>useTiles([['🏗️','رافعة الخردة'],['🔔','الجرس الكهربائي'],['🔀','المرحّل'],['🔊','السماعة']]);
const emAdvantage=()=>{let s=card(30,60,190,170)+swS(125,130,0)+T(125,200,'تشغيل وإيقاف',{s:15});
 s+=card(260,60,190,170)+`<circle cx="355" cy="130" r="40" fill="#f1f5f9" stroke="#475569" stroke-width="3"/><line x1="355" y1="130" x2="355" y2="98" stroke="${K.pos}" stroke-width="4" stroke-linecap="round">${tr('rotate','-60 355 130;60 355 130;-60 355 130',3)}</line>`+T(355,200,'التحكم في القوة',{s:15});
 return SV(s+tag(240,270,'ميزات المغناطيس الكهربائي على الدائم',K.ink,K.ambL,13))};
const dotI=(x,y,out=1,r=14)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="${K.ink}" stroke-width="3"/>`+(out?`<circle cx="${x}" cy="${y}" r="4" fill="${K.ink}"/>`:`<path d="M${x-7},${y-7} L${x+7},${y+7} M${x+7},${y-7} L${x-7},${y+7}" stroke="${K.ink}" stroke-width="3"/>`);
const wireCircles=()=>{let s='';[34,62,98,140].forEach(r=>s+=`<circle cx="240" cy="150" r="${r}" fill="none" stroke="#475569" stroke-width="2"/>`+ARW(240-r,146,240-r,154,'#475569',2.4)+ARW(240+r,154,240+r,146,'#475569',2.4));
 s+=dotI(240,150,1)+tag(240,290,'دوائر متحدة المركز تتباعد بالابتعاد عن السلك',K.ink,K.ambL,12);return SV(s+T(270,138,'I',{s:16,c:K.pos,ltr:1,it:1}))};
const gripHand=(lab)=>{let s=W('M240,40 V270','#c2410c',6)+FA(240,120,240,40,'',K.pos,5)+T(262,60,'I',{s:20,c:K.pos,ltr:1,it:1});
 s+=`<path d="M196 150 q-20 30 10 50 h60 q30 -10 20 -40 q-6 -16 -22 -10 l-10 -26 q-8 -16 -20 -6 z" fill="#f2c9a0" stroke="#b07a4e" stroke-width="2"/><rect x="232" y="108" width="16" height="50" rx="8" fill="#f2c9a0" stroke="#b07a4e" stroke-width="2"/>`;
 s+=`<ellipse cx="240" cy="180" rx="80" ry="22" fill="none" stroke="${K.neg}" stroke-width="3"/>`+ARW(316,174,298,166,K.neg,3)+T(350,214,'B',{s:20,c:K.neg,ltr:1,it:1});
 return SV(s+(lab?tag(380,90,'الإبهام: اتجاه التيار',K.pos,K.posL,12)+tag(380,250,'الأصابع: اتجاه المجال',K.neg,K.negL,12):tag(240,290,'قاعدة قبضة اليد اليمنى',K.ink,K.ambL,13)))};
const solenoid=(withN)=>{const sv=barLines(14).replace(/#475569/g,'#64748b');let s=sv+`<rect x="160" y="128" width="160" height="44" fill="#fff" fill-opacity=".85"/>`+coilH(160,150,10,160,52);
 return SV(s+(withN?T(176,110,'N',{s:22,c:'#ef4444',w:900,ltr:1})+T(304,110,'S',{s:22,c:'#3b82f6',w:900,ltr:1})+tag(240,290,'لف الأصابع مع التيار ← الإبهام يشير إلى N',K.ink,K.ambL,12):tag(240,290,'مجال الملف يشبه مجال المغناطيس المستقيم',K.ink,K.ambL,12)))};
const reverseField=()=>{let s=`<line x1="240" y1="14" x2="240" y2="286" stroke="${K.line}" stroke-dasharray="6 6"/>`;
 [[360,1],[120,0]].forEach(([x,out])=>{[30,56,86].forEach(r=>s+=`<circle cx="${x}" cy="140" r="${r}" fill="none" stroke="#475569" stroke-width="2"/>`);s+=dotI(x,140,out)+(out?ARW(x+86,146,x+86,132,K.neg,3):ARW(x+86,132,x+86,146,K.neg,3))});
 return SV(s+T(360,256,'تيار خارج من الصفحة',{s:13})+T(120,256,'تيار داخل إلى الصفحة',{s:13})+tag(240,290,'عكس التيار يعكس اتجاه المجال',K.ink,K.ambL,12))};
/* ===================== الصف العاشر – الوحدة ١٧: تأثير المحرك ===================== */
const poleBlocks=(lN='N',lS='S')=>`<rect x="20" y="60" width="90" height="180" rx="8" fill="#ef4444"/><rect x="370" y="60" width="90" height="180" rx="8" fill="#3b82f6"/>`+T(65,160,lN,{s:28,c:'#fff',w:900,ltr:1})+T(415,160,lS,{s:28,c:'#fff',w:900,ltr:1});
const motorEffect=()=>{let s=poleBlocks();for(let i=0;i<5;i++)s+=ARW(112,90+i*30,366,90+i*30,'#cbd5e1',2);
 s+=`<g>${tr('translate','0 0;0 -50;0 0',2)}${dotI(240,150,1,16)}${FA(240,128,240,70,'F',K.grn,5,{d:16})}</g>`;
 return SV(s+tag(240,280,'سلك يحمل تيارًا في مجال: تؤثر عليه قوة',K.ink,K.ambL,13))};
const catapult=()=>{let s=poleBlocks();for(let i=0;i<5;i++){const y=90+i*30,b=(y-150);s+=`<path d="M112 ${y} C200 ${y+(y<150?-1:1)*0+ (y<150? -18:-10)} 280 ${y+(y<150?-18:-10)} 366 ${y}" fill="none" stroke="#94a3b8" stroke-width="2"/>`}
 [26,44].forEach(r=>s+=`<circle cx="240" cy="160" r="${r}" fill="none" stroke="${K.amb}" stroke-width="2" stroke-dasharray="5 4"/>`);s+=dotI(240,160,1,14)+FA(240,120,240,60,'F',K.grn,5,{d:14});
 return SV(s+tag(240,280,'تفاعل المجالين: كثيف تحت السلك فيُدفع لأعلى',K.ink,K.ambL,12))};
const fleming=()=>{let s=`<circle cx="220" cy="170" r="8" fill="${K.ink}"/>`+FA(220,170,220,50,'الإبهام: القوة F',K.grn,6,{d:20})+FA(220,170,380,170,'السبابة: المجال B',K.neg,6,{d:-40,dy:-22})+FA(220,170,120,250,'الوسطى: التيار I',K.pos,6,{d:20,dx:10});
 return SV(s+tag(370,40,'قاعدة اليد اليسرى لفلمنج',K.ink,K.ambL,13))};
const perpPar=()=>{let s=`<line x1="240" y1="14" x2="240" y2="286" stroke="${K.line}" stroke-dasharray="6 6"/>`;for(let i=0;i<4;i++){s+=ARW(260,80+i*40,460,80+i*40,'#cbd5e1',2)+ARW(20,80+i*40,220,80+i*40,'#cbd5e1',2)}
 s+=dotI(360,150,1,16)+FA(360,128,360,64,'F',K.grn,5,{d:16})+T(360,256,'عمودي على المجال: قوة عظمى',{s:14,c:K.grn});
 s+=W('M40,140 H200','#c2410c',6)+T(120,256,'موازٍ للمجال: لا قوة',{s:14,c:K.pos});return SV(s)};
const motorFactors=()=>useTiles([['⚡','تيار أكبر'],['🧲','مجال أقوى'],['📏','سلك أطول في المجال']],'تزداد القوة بزيادة');
const reverseTable=()=>propTable('اتجاه القوة',[['عكس التيار','تنعكس',0],['عكس المجال','تنعكس',0],['عكسهما معًا','كما هي',1]]);
const motorDiagram=(rot=0)=>{let s=poleBlocks();s+=`<g>${rot?tr('rotate','0 240 140;360 240 140',4):''}<rect x="170" y="110" width="140" height="60" fill="none" stroke="#c2410c" stroke-width="6"/></g>`;
 s+=`<path d="M222 200 a18 18 0 0 1 14 -16 v32 a18 18 0 0 1 -14 -16z M258 200 a18 18 0 0 0 -14 -16 v32 a18 18 0 0 0 14 -16z" fill="#f59e0b"/>`+W('M240,170 V184','#c2410c',4);
 s+=`<rect x="196" y="194" width="18" height="14" fill="#334155"/><rect x="266" y="194" width="18" height="14" fill="#334155"/>`+W('M196,201 H150 V262 H222 M284,201 H330 V262 H258','#334155',3)+cellH(240,262);
 return s};
const motorParts=()=>SV(motorDiagram(0)+tag(240,40,'ملف ومغناطيس ومبدّلة وفرشاتان',K.ink,K.ambL,13)+T(150,190,'فرشاة',{s:12,c:K.mute})+T(310,232,'مبدّلة',{s:12,c:'#b45309'}));
const coilForces=()=>{let s=poleBlocks();s+=`<g>${tr('rotate','0 240 150;30 240 150;0 240 150',2)}<line x1="160" y1="150" x2="320" y2="150" stroke="#c2410c" stroke-width="6"/>${dotI(160,150,1,14)}${dotI(320,150,0,14)}${FA(160,132,160,70,'F',K.grn,5,{d:14})}${FA(320,168,320,230,'F',K.grn,5,{d:16})}</g>`;
 return SV(s+arc(240,150,110,-2.6,-1.9,K.amb,3)+tag(240,286,'قوتان متعاكستان ← عزم يدير الملف',K.ink,K.ambL,13))};
const commutator=()=>{let s=`<g>${tr('rotate','0 240 140;360 240 140',4)}<path d="M180 140 a60 60 0 0 1 56 -60 v120 a60 60 0 0 1 -56 -60z" fill="#f59e0b"/><path d="M300 140 a60 60 0 0 0 -56 -60 v120 a60 60 0 0 0 56 -60z" fill="#d97706"/></g>`;
 s+=`<rect x="140" y="126" width="36" height="28" fill="#334155"/><rect x="304" y="126" width="36" height="28" fill="#334155"/>`+T(158,180,'فرشاة',{s:12})+T(322,180,'فرشاة',{s:12});
 return SV(s+tag(240,250,'تعكس التيار كل نصف دورة',K.ink,K.ambL,13)+T(240,40,'المبدّلة (حلقة مشقوقة)',{s:15}))};
const verticalCoil=()=>{let s=poleBlocks()+`<rect x="215" y="70" width="50" height="160" fill="none" stroke="#c2410c" stroke-width="6"/>`+arc(240,150,100,-.3,.6,K.amb,3);
 return SV(s+tag(240,280,'الوضع الرأسي: ينقطع التيار لحظيًا ويكمل بالقصور الذاتي',K.ink,K.ambL,11))};
const speedFactors=()=>tiles4([['⚡','تيار أكبر'],['🌀','لفات أكثر'],['🧲','مغناطيس أقوى'],['🔩','قلب حديدي']],'تزداد سرعة الدوران');
const conversion=(a,b,ta,tb)=>SV(card(30,80,160,140)+T(110,150,a,{s:52,ltr:1})+T(110,200,ta,{s:14})+ARW(206,150,274,150,K.ink,5)+card(290,80,160,140,K.grnL,K.grn)+T(370,150,b,{s:52,ltr:1})+T(370,200,tb,{s:14,c:K.grn}));
/* ===================== الصف العاشر – الوحدة ١٨: الحث الكهرومغناطيسي ===================== */
const galvo=(x,y,anim)=>`<g transform="translate(${x} ${y})"><circle r="34" fill="#fff" stroke="#475569" stroke-width="3"/><path d="M-24 0 A24 24 0 0 1 24 0" fill="none" stroke="#cbd5e1" stroke-width="2"/><line x1="0" y1="12" x2="0" y2="-24" stroke="${K.pos}" stroke-width="3" stroke-linecap="round">${anim||''}</line>${T(0,26,'G',{s:12,c:K.mute,ltr:1})}</g>`;
const induction=()=>{let s=coilH(200,140,9,160,70)+W('M200,176 V250 H380 V176','#c2410c',3).replace('M200,176 V250 H380 V176','M206,176 V250 H360 M354,176 V250')+galvo(300,250,tr('rotate','0 0 12;0 0 12;-40 0 12;0 0 12;40 0 12;0 0 12',4,' keyTimes="0;.15;.3;.5;.7;1"'));
 s+=`<g>${tr('translate','0 0;90 0;90 0;0 0;0 0',4,' keyTimes="0;.3;.5;.7;1"')}${barMag(20,120,140)}</g>`;
 return SV(s+tag(240,40,'حركة المغناطيس داخل الملف تولّد تيارًا',K.ink,K.ambL,13))};
const noMotion=()=>SV(coilH(200,140,9,160,70)+W('M206,176 V250 H360 M354,176 V250','#c2410c',3)+galvo(300,250)+barMag(40,120,140)+tag(240,40,'المغناطيس ساكن: لا تيار',K.pos,K.posL,13)+T(300,212,'0',{s:16,c:K.pos,ltr:1}));
const emfFactors=()=>useTiles([['💨','حركة أسرع'],['🧲','مجال أقوى'],['🌀','لفات أكثر']],'تزداد القوة الدافعة المستحثة');
const reverseInd=()=>{let s=`<line x1="240" y1="14" x2="240" y2="286" stroke="${K.line}" stroke-dasharray="6 6"/>`;
 s+=`<g transform="translate(250 0) scale(.48)">${coilH(200,140,9,160,70)}${barMag(30,120,140)}${FA(100,90,180,90,'',K.grn,5)}</g>`+galvo(360,200).replace('y2="-24"','y2="-24" transform="rotate(-40 0 12)"');
 s+=`<g transform="translate(10 0) scale(.48)">${coilH(200,140,9,160,70)}${barMag(30,120,140)}${FA(180,90,100,90,'',K.pos,5)}</g>`+galvo(120,200).replace('y2="-24"','y2="-24" transform="rotate(40 0 12)"');
 return SV(s+T(360,264,'إدخال',{s:14,c:K.grn})+T(120,264,'إخراج: ينعكس التيار',{s:14,c:K.pos}))};
const acGen=()=>{let s=poleBlocks()+`<g>${tr('rotate','0 240 130;360 240 130',4)}<rect x="170" y="100" width="140" height="60" fill="none" stroke="#c2410c" stroke-width="6"/></g>`;
 s+=W('M240,160 V230','#c2410c',4)+`<ellipse cx="240" cy="200" rx="22" ry="8" fill="none" stroke="#f59e0b" stroke-width="5"/><ellipse cx="240" cy="222" rx="22" ry="8" fill="none" stroke="#d97706" stroke-width="5"/><rect x="270" y="194" width="16" height="12" fill="#334155"/><rect x="270" y="216" width="16" height="12" fill="#334155"/>`;
 return SV(s+T(330,212,'حلقتان انزلاقيتان',{s:12,c:'#b45309'})+tag(240,40,'المولّد: ملف يدور في مجال مغناطيسي',K.ink,K.ambL,13))};
const acOutput=()=>{let s=scope(200,70,'',K.grn,40,40,400,200);[[44,'موازٍ: أكبر'],[94,'عمودي: صفر']].forEach(([x,t],i)=>{});
 return SV(s+tag(240,270,'يتغير اتجاه التيار كل نصف دورة',K.ink,K.ambL,13))};
/* ===================== الصف العاشر – الوحدة ١٩: المحوّلات ===================== */
const core=(np,ns,lab)=>{let s=`<path d="M140 50 h200 v200 h-200z M180 90 v120 h120 v-120z" fill="#94a3b8" fill-rule="evenodd" stroke="#475569" stroke-width="2"/>`;
 for(let i=0;i<np;i++)s+=`<ellipse cx="160" cy="${f(90+i*120/np+60/np)}" rx="30" ry="${f(Math.min(8,50/np))}" fill="none" stroke="#c2410c" stroke-width="3"/>`;
 for(let i=0;i<ns;i++)s+=`<ellipse cx="320" cy="${f(90+i*120/ns+60/ns)}" rx="30" ry="${f(Math.min(8,50/ns))}" fill="none" stroke="#2563eb" stroke-width="3"/>`;
 return s+(lab?T(100,150,'ابتدائي',{s:14,c:'#c2410c'})+T(384,150,'ثانوي',{s:14,c:'#2563eb'}):'')};
const transformer=()=>SV(core(4,8,1)+`<circle cx="60" cy="230" r="18" fill="#fff" stroke="${K.ink}" stroke-width="2"/>`+W('M50,230 q5 -10 10 0 q5 10 10 0',K.ink,2)+W('M60,212 V190 H130 M60,248 V270 H140',K.ink,2)+lampS(420,230,1,12)+W('M350,190 H420 V218 M350,250 V270 H420 V242',K.ink,2)+T(240,40,'قلب من الحديد المطاوع',{s:14,c:K.mute}));
const changingFlux=()=>{let s=core(4,8,0);[[160,'M160,70 H320'],[0,'']].forEach(()=>{});s+=`<path d="M160 70 H320 V230 H160 Z" fill="none" stroke="${K.amb}" stroke-width="4" stroke-dasharray="12 10">${an('stroke-dashoffset','0;-44',.8)}${an('opacity','.2;1;.2',1.2)}</path>`;
 return SV(s+tag(240,280,'تيار متردد ← مجال متغير ← جهد مستحث في الثانوي',K.ink,K.ambL,12))};
const dcNo=()=>SV(core(4,8,0)+cellH(80,150)+W('M80,132 V100 H130 M80,168 V200 H130',K.ink,2)+lampS(420,150,0,14)+W('M350,110 H420 V136 M350,190 H420 V164',K.ink,2)+`<line x1="396" y1="126" x2="444" y2="174" stroke="${K.pos}" stroke-width="5"/>`+tag(240,280,'تيار مستمر: مجال ثابت ← لا جهد مستحث',K.pos,K.posL,12));
const tfEq=()=>SV(card(30,40,420,90,'#fff7ed',K.cuL)+T(240,96,'Vₛ / Vₚ = Nₛ / Nₚ',{s:30,c:K.cu,w:900,ltr:1})+card(70,160,340,90,K.ambL,K.amb)+T(240,196,'Nₚ = 100 ، Nₛ = 500 ، Vₚ = 12 V',{s:16,c:'#92400e',ltr:1})+T(240,232,'Vₛ = 12 × 500 / 100 = 60 V',{s:18,c:'#92400e',w:900,ltr:1}));
const upDown=()=>{let s=`<line x1="240" y1="14" x2="240" y2="286" stroke="${K.line}" stroke-dasharray="6 6"/>`+`<g transform="translate(240 20) scale(.5)">${core(3,9,0)}</g><g transform="translate(0 20) scale(.5)">${core(9,3,0)}</g>`;
 return SV(s+T(360,190,'رافع: Nₛ > Nₚ',{s:16,c:K.grn,ltr:1})+T(360,220,'يرفع الجهد',{s:14,c:K.grn})+T(120,190,'خافض: Nₛ < Nₚ',{s:16,c:K.pos,ltr:1})+T(120,220,'يخفض الجهد',{s:14,c:K.pos}))};
const powerEq=()=>SV(card(30,40,420,90,'#fff7ed',K.cuL)+T(240,96,'Vₚ Iₚ = Vₛ Iₛ',{s:30,c:K.cu,w:900,ltr:1})+card(70,160,340,80,K.ambL,K.amb)+T(240,208,'240 × 0.5 = 12 × 10 = 120 W',{s:18,c:'#92400e',w:800,ltr:1})+T(240,276,'محوّل مثالي: القدرة الداخلة = الخارجة',{s:14,c:K.mute}));
const grid=()=>{let s=`<rect x="10" y="140" width="60" height="80" fill="#64748b"/><rect x="20" y="110" width="14" height="30" fill="#94a3b8"/>`+T(40,244,'محطة',{s:12});
 s+=`<rect x="90" y="170" width="40" height="50" fill="#f59e0b"/>`+T(110,244,'رافع',{s:12,c:K.grn});
 const pylon=x=>`<path d="M${x} 220 l20 -140 l20 140 M${x+6} 170 h28 M${x+12} 120 h16 M${x-10} 100 h60" fill="none" stroke="#475569" stroke-width="3"/>`;s+=pylon(160)+pylon(280)+W('M130,100 Q220 130 310 100 M310,100 Q350 120 370 160','#334155',2);
 s+=`<rect x="360" y="170" width="40" height="50" fill="#f59e0b"/>`+T(380,244,'خافض',{s:12,c:K.pos})+`<path d="M420 200 l25 -25 l25 25 v20 h-50z" fill="#fde68a" stroke="#a16207"/>`+T(445,244,'منزل',{s:12});
 return SV(s+floor(0,480,220)+tag(240,40,'جهد مرتفع وتيار صغير ← ضياع أقل (P = I²R)',K.ink,K.ambL,12))};

D['10-16-1']={img:null,figs:[oersted,electromagnet,emFactors,softCore,emUses,emAdvantage],
 recap:[['🧭','التيار يولّد مجالًا مغناطيسيًا'],['🌀','المغناطيس الكهربائي: ملف يمر به تيار'],['⬆️','أقوى بتيار ولفات أكثر وقلب حديدي'],['🔛','يمكن تشغيله وإيقافه']]};
D['10-16-2']={img:null,figs:[wireCircles,()=>gripHand(0),()=>gripHand(1),()=>solenoid(0),()=>solenoid(1),reverseField],
 recap:[['⭕','حول السلك: دوائر متحدة المركز'],['✊','قاعدة قبضة اليد اليمنى'],['🧲','الملف يشبه المغناطيس المستقيم'],['🔁','عكس التيار يعكس المجال']]};
D['10-17-1']={img:null,figs:[motorEffect,catapult,fleming,perpPar,motorFactors,reverseTable],
 recap:[['➡️','موصل بتيار في مجال: قوة'],['🤚','اليد اليسرى: إبهام F، سبابة B، وسطى I'],['📐','أكبر قوة عندما يتعامد السلك والمجال'],['🔁','عكس أحدهما يعكس القوة']]};
D['10-17-2']={img:null,figs:[motorParts,coilForces,commutator,verticalCoil,speedFactors,()=>conversion('⚡','⚙️','طاقة كهربائية','طاقة حركية')],
 recap:[['⚙️','ملف ومغناطيس ومبدّلة وفرشاتان'],['🔄','قوتان متعاكستان ← عزم'],['✂️','المبدّلة تعكس التيار كل نصف دورة'],['⚡','كهربائية ← حركية']]};
D['10-18-1']={img:null,figs:[induction,noMotion,emfFactors,reverseInd,acGen,acOutput,()=>conversion('⚙️','⚡','طاقة حركية','طاقة كهربائية')],
 recap:[['🧲','حركة نسبية ← تيار مستحث'],['⏸️','لا حركة ← لا تيار'],['🔁','عكس الحركة يعكس التيار'],['〰️','المولّد: تيار متردد جيبي']]};
D['10-19-1']={img:null,figs:[transformer,changingFlux,dcNo,tfEq,upDown,powerEq,grid],eq:[{f:'Vₛ / Vₚ = Nₛ / Nₚ',parts:[['Vₚ , Vₛ','جهدا الابتدائي والثانوي','V'],['Nₚ , Nₛ','عدد اللفات','لفة']]},{f:'Vₚ Iₚ = Vₛ Iₛ',parts:[['Iₚ , Iₛ','التياران','A']]}],
 recap:[['🔌','ملفان على قلب حديدي'],['〰️','يعمل بالتيار المتردد فقط'],['⬆️','رافع: Nₛ > Nₚ'],['🗼','النقل بجهد مرتفع يقلل الضياع']]};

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
/* أدوات الرسم مشتركة مع ملفات رسوم الصفوف الأخرى (deck9.js …) */
const H={K,f,AR,SV,ISO,T,ARW,sg,P,E,Nn,ms,an,tr,mv,pill,tag,ground,rod,radial,atom,balance,forces,paper,coulomb,staticVsCurrent,rubbing,beforeAfter,conserve,pairs,examples,fieldRegion,direction,dipole,density,uniform,condVsIns,freeE,bound,leak,earth,cable,W,gap,cellH,lampS,resS,meter,swS,diodeS,flow,card,sym,LOOP,circuitParts,ammeter,voltmeter,ohm,sensors,diode,series,seriesR,parallel,parallelR,homeWiring,brokenLamp,hazards,wetHands,overload,plug,earthWire,doubleIns,fuse,fuseLive,powerCurrent,chooseFuse,bigFuse,breaker,box,FA,floor,spring,mass,axes,pts,person,arc,vecForce,coasterForces,resultant,tug,friction,massSame,weightDiff,gBars,launch,orbit,reentry,accelCar,fma,cart,moreForce,truck,moreMass,newton1,brake,deform,extension,hookeLab,graphLine,elasticPlastic,springUses,hooke3,fkx,stiff,propLimit,toMetre,nut,spanner,momentTurn,perpDist,mfd,cwAcw,doorPush,tools,beam,principle,twoConds,seesaw,steps3,reaction,cm,shapesCM,plumb,tipBox,stableCars,bar,hand,workPush,workEnergy,pushWall,carryBag,lift,frictionHeat,calcFd,workCalc,mgh,ladder,jUnits,fwd,constSpeed,clock,powerIdea,watt,pwt,stairs,kw,pressureDef,brickSand,sharp,wide,pascal,unitsCheck,m2cm2,ncm2,triangle,feet,kpa,nucleusTiny,nucleons,nuc,zElem,aZN,notation,isotopes,massCmp,AL,trefoil,wave,alphaP,dots,background,tiles4,natural,artificial,gm,corrected,randomDecay,emit,penetrate,deflect,ionise,medGamma,thickness,leakPipe,smoke,carbon,foodIrr,samples,decayCurve,expCurve,proportional,statistics,noEffect,nucEq,balance238,alphaDecay,betaDecay,gammaEmit,transmute,halfCurve,halfTable,halves,readHalf,nHalf,dna,threeRules,tongs,badge,irrContam,alphaInside,sine,longi,dotRow,dim,energyNotMatter,transverse,longitudinal,amplitude,wavelength,frequency,wavefronts,waveSpeed,vflam,vdt,mediumChange,inverse,shallow,reflect,refract,propTable,refractProps,gapRow,diffraction,gapCompare,diffProps,rippleTank,ROYGBV,prism,specBar,useTiles,irUses,uvUses,uvRisk,irRisk,EMS,emSpectrum,emCommon,radioMicro,xGamma,ionizing,speaker,sources,mediumNeeded,bellJar,hearing,ultrasound,thunder,measureV,echo,solidsFaster,speedsBar,sonar,scope,oscilloscope,pitch,loudness,soundSummary,scopeCalc,timbre,speakerAir,staticLongi,compRare,soundLam,particleOsc,slinky,barMag,fieldLines,magStarts,poles,magMaterials,induced,softIron,steelMag,demag,repelTest,N0,barLines,barField,magField,magDir,magDense,compassN,compasses,uniformNeutral,earthMag,coilH,nail,oersted,electromagnet,emFactors,softCore,emUses,emAdvantage,dotI,wireCircles,gripHand,solenoid,reverseField,poleBlocks,motorEffect,catapult,fleming,perpPar,motorFactors,reverseTable,motorDiagram,motorParts,coilForces,commutator,verticalCoil,speedFactors,conversion,galvo,induction,noMotion,emfFactors,reverseInd,acGen,acOutput,core,transformer,changingFlux,dcNo,tfEq,upDown,powerEq,grid,CUT,cut,fill,words,auto};
window.DECK={has:id=>!!D[id],get:id=>D[id],auto,fill,all:()=>D,H,D};
})();
