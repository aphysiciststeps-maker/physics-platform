/* منصة «فيزيائي» — رسوم توضيحية متحركة للعروض. تصميم وإعداد: المعلم سليمان بن سالم العامري © 2026 */
(function(){
const C={b:'#0284c7',p:'#db2777',g:'#16a34a',o:'#ea580c',y:'#f59e0b',v:'#7c3aed',k:'#1e293b',m:'#64748b',l:'#cbd5e1',bl:'#e0f2fe',pl:'#fce7f3',gl:'#dcfce7'};
const f=n=>+n.toFixed(1);
const SV=b=>`<svg viewBox="0 0 400 250" class="ill" role="img" xmlns="http://www.w3.org/2000/svg" font-family="Cairo,Tahoma,sans-serif">${b}</svg>`;
const AR=/[\u0600-\u06FF]/;
const T=(x,y,t,o={})=>{const d=o.d||(AR.test(t)?'rtl':'ltr');let a=o.a||'middle';if(d==='rtl'&&a!=='middle')a=a==='start'?'end':'start';return `<text x="${x}" y="${y}" direction="${d}" unicode-bidi="embed" text-anchor="${a}" font-size="${o.s||14}" font-weight="${o.w||700}" fill="${o.c||C.k}"${o.it?' font-style="italic" font-family="Times New Roman,serif"':''}${o.x||''}>${t}</text>`};
function A(x1,y1,x2,y2,c=C.k,w=3,ex=''){const a=Math.atan2(y2-y1,x2-x1),h=4+w*2.2,s=2+w*1.2;const bx=x2-h*Math.cos(a),by=y2-h*Math.sin(a);
 return `<g${ex}><line x1="${f(x1)}" y1="${f(y1)}" x2="${f(bx)}" y2="${f(by)}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${f(x2)},${f(y2)} ${f(bx+s*Math.sin(a))},${f(by-s*Math.cos(a))} ${f(bx-s*Math.sin(a))},${f(by+s*Math.cos(a))}" fill="${c}"/></g>`}
const Q=(x,y,sg,r=14)=>`<g><circle cx="${x}" cy="${y}" r="${r}" fill="${sg==='+'?C.p:C.b}"/>${T(x,y+r*.36,sg==='+'?'+':'−',{c:'#fff',s:r*1.15})}</g>`;
const mv=(path,dur,begin=0,extra='')=>`<animateMotion dur="${dur}s" begin="${begin}s" repeatCount="indefinite" path="${path}"${extra}/>`;
const dot=(path,dur,begin,r=4,c=C.b)=>`<circle r="${r}" fill="${c}">${mv(path,dur,begin)}</circle>`;
const dots=(path,dur,n,r=4,c=C.b)=>Array.from({length:n},(_,i)=>dot(path,dur,f(-i*dur/n),r,c)).join('');
const an=(attr,values,dur,kt='',extra='')=>`<animate attributeName="${attr}" values="${values}" dur="${dur}s" repeatCount="indefinite"${kt?` keyTimes="${kt}"`:''}${extra}/>`;
const tr=(type,values,dur,kt='',extra='')=>`<animateTransform attributeName="transform" type="${type}" values="${values}" dur="${dur}s" repeatCount="indefinite"${kt?` keyTimes="${kt}"`:''}${extra}/>`;
const show=(t0,t1,dur)=>an('opacity',`0;0;1;1`,dur,`0;${t0};${t1};1`);
const cap=(t)=>T(200,242,t,{s:13,c:C.m,w:600});
const ground=(y=210)=>`<line x1="10" y1="${y}" x2="390" y2="${y}" stroke="${C.m}" stroke-width="2"/>`;
const AX=(x0,y0,x1,y1,xl,yl)=>A(x0,y0,x1,y0,C.k,2)+A(x0,y0,x0,y1,C.k,2)+T(x1-4,y0+18,xl,{s:13,it:1})+T(x0-14,y1+12,yl,{s:13,it:1});
const resH=(x,y,w=34,h=14)=>`<rect x="${x-w/2}" y="${y-h/2}" width="${w}" height="${h}" fill="#fff" stroke="${C.k}" stroke-width="2.5"/>`;
const resV=(x,y)=>resH(x,y,14,34);
const cellV=(x,y)=>`<rect x="${x-16}" y="${y-14}" width="32" height="28" fill="#fff"/><line x1="${x-18}" y1="${y-6}" x2="${x+18}" y2="${y-6}" stroke="${C.k}" stroke-width="3"/><line x1="${x-9}" y1="${y+6}" x2="${x+9}" y2="${y+6}" stroke="${C.k}" stroke-width="6"/>`;
const lamp=(x,y)=>`<circle cx="${x}" cy="${y}" r="24" fill="#fde68a">${an('opacity','.35;.95;.35',1.6)}</circle><circle cx="${x}" cy="${y}" r="13" fill="#fff" stroke="${C.k}" stroke-width="2.5"/><path d="M${x-9},${y-9} L${x+9},${y+9} M${x+9},${y-9} L${x-9},${y+9}" stroke="${C.k}" stroke-width="2"/>`;
const nuc=(x,y,n=12,r=8)=>{let s='';for(let i=0;i<n;i++){const a=i*2.4,d=Math.sqrt(i)*r*.9;s+=`<circle cx="${f(x+Math.cos(a)*d)}" cy="${f(y+Math.sin(a)*d)}" r="${r}" fill="${i%2?'#94a3b8':C.p}" stroke="#fff" stroke-width="1.5"/>`}return s};
const box=(x,y,w,h,fill=C.bl,st=C.b,t='',ts=16)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${fill}" stroke="${st}" stroke-width="2.5"/>${t?T(x+w/2,y+h/2+ts*.35,t,{s:ts,c:st}):''}`;

const L={};
/* ---------- الصف العاشر ---------- */
L.rub=['عند الدلك تنتقل الإلكترونات من القماش إلى القضيب، فيصبح القضيب سالب الشحنة والقماش موجب الشحنة.',()=>{
 let m='';for(let i=0;i<7;i++)m+=`<g opacity="0">${T(80+i*40,148,'−',{s:22,c:C.b})}${an('opacity','0;0;1;1;0',6,`0;${f(.08+i*.09)};${f(.13+i*.09)};.95;1`)}</g>`;
 let p='';for(let i=0;i<3;i++)p+=`<g opacity="0">${T(-24+i*24,-2,'+',{s:18,c:C.p})}${an('opacity','0;0;1;1;0',6,`0;${f(.2+i*.2)};${f(.25+i*.2)};.95;1`)}</g>`;
 return `<rect x="50" y="122" width="300" height="34" rx="17" fill="#94a3b8"/>${m}
 <g>${tr('translate','80 92;250 92;80 92',1.4)}<rect x="-40" y="-30" width="80" height="38" rx="10" fill="${C.pl}" stroke="${C.p}" stroke-width="2.5"/>${p}</g>
 ${T(200,190,'قضيب بوليثين',{c:C.m})}${T(200,40,'قطعة قماش تدلك القضيب',{c:C.p})}${cap('الإلكترونات (−) هي التي تنتقل، أما البروتونات فلا تتحرك')}`}];
L.charges=['الشحنات المتشابهة تتنافر، والشحنات المختلفة تتجاذب.',()=>`
 ${T(200,30,'شحنتان متشابهتان: تنافر',{c:C.p})}
 <g>${tr('translate','0 0;-60 0;-60 0;0 0',3,'0;.5;.9;1')}${Q(170,75,'+',18)}${A(150,75,118,75,C.k,2.5)}</g>
 <g>${tr('translate','0 0;60 0;60 0;0 0',3,'0;.5;.9;1')}${Q(230,75,'+',18)}${A(250,75,282,75,C.k,2.5)}</g>
 ${T(200,140,'شحنتان مختلفتان: تجاذب',{c:C.b})}
 <g>${tr('translate','0 0;55 0;55 0;0 0',3,'0;.5;.9;1')}${Q(110,185,'+',18)}${A(130,185,160,185,C.k,2.5)}</g>
 <g>${tr('translate','0 0;-55 0;-55 0;0 0',3,'0;.5;.9;1')}${Q(290,185,'−',18)}${A(270,185,240,185,C.k,2.5)}</g>`];
L.efield=['خطوط المجال الكهربائي تخرج من الشحنة الموجبة في جميع الاتجاهات، وتتحرك الشحنة الموجبة الصغيرة مبتعدة عنها.',()=>{
 let s='';for(let i=0;i<12;i++){const a=i*Math.PI/6;s+=A(200+Math.cos(a)*30,120+Math.sin(a)*30,200+Math.cos(a)*105,120+Math.sin(a)*105,C.m,2)}
 return s+Q(200,120,'+',22)+`<g>${Q(0,0,'+',8)}${mv('M232,120 L330,120',2.2)}</g><g>${Q(0,0,'+',8)}${mv('M178,98 L110,30',2.2,-1.1)}</g>`+cap('كلما تقاربت الخطوط كان المجال أقوى')}];
L.plates=['بين لوحين متوازيين مشحونين يكون المجال منتظمًا، فينحرف الإلكترون نحو اللوح الموجب في مسار منحنٍ.',()=>{
 let s=`<rect x="60" y="34" width="280" height="14" rx="3" fill="${C.p}"/><rect x="60" y="194" width="280" height="14" rx="3" fill="${C.b}"/>`;
 for(let i=0;i<7;i++)s+=T(80+i*40,46,'+',{c:'#fff',s:14})+T(80+i*40,206,'−',{c:'#fff',s:14});
 for(let i=0;i<5;i++)s+=A(100+i*50,58,100+i*50,186,'#94a3b8',2);
 return s+`<path d="M10,120 L60,120 Q200,120 330,62" fill="none" stroke="${C.b}" stroke-width="2" stroke-dasharray="5 5"/><g>${Q(0,0,'−',8)}${mv('M10,120 L60,120 Q200,120 330,62',3)}</g>`+T(365,125,'E',{s:20,it:1,c:C.m})+cap('شدة المجال المنتظم = فرق الجهد ÷ المسافة بين اللوحين')}];
L.conduct=['في الموصلات إلكترونات حرة تتحرك بسهولة، أما في العوازل فالإلكترونات مقيدة بذراتها.',()=>{
 let s=`<rect x="30" y="34" width="340" height="80" rx="10" fill="#f1f5f9" stroke="${C.m}" stroke-width="2"/><rect x="30" y="140" width="340" height="80" rx="10" fill="#fff7ed" stroke="${C.o}" stroke-width="2"/>`;
 for(let i=0;i<6;i++)for(let j=0;j<2;j++){s+=`<circle cx="${70+i*52}" cy="${58+j*32}" r="10" fill="${C.l}"/>`+T(70+i*52,63+j*32,'+',{s:12,c:C.m});
  s+=`<circle cx="${70+i*52}" cy="${164+j*32}" r="10" fill="#fed7aa"/>`+T(70+i*52,169+j*32,'+',{s:12,c:C.o})+`<circle cx="${82+i*52}" cy="${164+j*32}" r="4" fill="${C.b}">${tr('rotate',`0 ${70+i*52} ${164+j*32};360 ${70+i*52} ${164+j*32}`,1.5+((i+j)%3)*.4)}</circle>`}
 for(let k=0;k<8;k++)s+=dot(`M30,${74+(k%3-1)*8} L370,${74+(k%3-1)*8}`,4,f(-k*.5),4);
 return s+T(200,28,'موصل (فلز): إلكترونات حرة',{s:13,c:C.m})+T(200,238,'عازل: إلكترونات مقيدة بذراتها',{s:13,c:C.o})}];
L.circuit=['في الدائرة المغلقة يسري التيار من القطب الموجب للبطارية عبر المصباح والمقاوم ثم يعود إلى القطب السالب.',()=>`
 <path d="M80,60 H320 V190 H80 Z" fill="none" stroke="${C.k}" stroke-width="3"/>${dots('M80,190 V60 H320 V190 Z',6,12)}
 ${cellV(80,125)}${lamp(200,60)}${resV(320,125)}
 ${T(36,130,'بطارية',{s:13,c:C.m})}${T(200,24,'مصباح',{s:13,c:C.m})}${T(364,130,'مقاوم',{s:13,c:C.m})}${T(56,118,'+',{s:14})}
 ${cap('النقاط الزرقاء تمثل اتجاه التيار الاصطلاحي')}`];
L.seriespar=['على التوالي يمر التيار نفسه في جميع المقاومات، وعلى التوازي يتفرع التيار بين الفروع.',()=>`
 <path d="M30,60 H180 V200 H30 Z" fill="none" stroke="${C.k}" stroke-width="3"/>${cellV(30,130)}${resH(80,60)}${resH(140,60)}
 ${dots('M30,200 V60 H180 V200 Z',5,10)}
 <path d="M220,60 H370 V200 H220 Z M250,60 V140 H340 V60" fill="none" stroke="${C.k}" stroke-width="3"/>${cellV(220,130)}${resH(295,60)}${resH(295,140)}
 ${dots('M220,200 V60 H370 V200 Z',5,6,4,C.b)}${dots('M220,200 V60 H250 V140 H340 V60 H370 V200 Z',5,6,4,C.p)}
 ${T(105,30,'توالي',{c:C.b})}${T(295,30,'توازي',{c:C.p})}${cap('التوالي: مسار واحد · التوازي: أكثر من مسار')}`];
L.plug=['في القابس ثلاثة أسلاك: البني هو الحي، والأزرق المتعادل، والأخضر والأصفر هو السلك الأرضي، والمنصهر يوصل بالسلك الحي.',()=>`
 <rect x="110" y="20" width="180" height="200" rx="26" fill="#f8fafc" stroke="${C.k}" stroke-width="3"/>
 <path d="M200,250 V200 C200,180 200,120 200,60" fill="none" stroke="${C.g}" stroke-width="7"/><path d="M200,250 V200 C200,180 200,120 200,60" fill="none" stroke="#facc15" stroke-width="7" stroke-dasharray="7 7"/>
 <path d="M196,250 V205 C150,200 150,180 150,160" fill="none" stroke="#2563eb" stroke-width="7"/>
 <path d="M204,250 V205 C250,200 250,190 250,175" fill="none" stroke="#92400e" stroke-width="7"/>
 <path d="M204,250 V205 C250,200 250,190 250,175" fill="none" stroke="#fdba74" stroke-width="3" stroke-dasharray="4 14">${an('stroke-dashoffset','36;0',.8)}</path>
 <rect x="238" y="100" width="24" height="75" rx="10" fill="#fff" stroke="${C.o}" stroke-width="2.5"/><line x1="250" y1="100" x2="250" y2="75" stroke="#92400e" stroke-width="6"/>
 <rect x="190" y="40" width="20" height="22" fill="${C.l}" stroke="${C.k}" stroke-width="2"/><rect x="140" y="140" width="20" height="22" fill="${C.l}" stroke="${C.k}" stroke-width="2"/><rect x="240" y="55" width="20" height="22" fill="${C.l}" stroke="${C.k}" stroke-width="2"/>
 ${T(190,100,'أرضي',{s:13,c:C.g,a:'end'})}${T(80,165,'متعادل',{s:13,c:'#2563eb'})}${T(325,190,'حي',{s:14,c:'#92400e'})}${T(320,140,'منصهر',{s:13,c:C.o})}`];
L.fuse=['عندما يزيد التيار عن الحد المسموح يسخن سلك المنصهر وينصهر، فتنقطع الدائرة ويتوقف التيار.',()=>`
 <path d="M70,70 H330 V190 H70 Z" fill="none" stroke="${C.k}" stroke-width="3"/>${cellV(70,130)}
 <rect x="150" y="56" width="90" height="28" rx="14" fill="#f8fafc" stroke="${C.k}" stroke-width="2"/>
 <line x1="155" y1="70" x2="235" y2="70" stroke-width="3">${an('stroke','#64748b;#f59e0b;#dc2626;#dc2626;#64748b',7,'0;.3;.5;.55;1')}${an('opacity','1;1;1;0;0;1',7,'0;.3;.54;.56;.97;1')}</line>
 <g>${an('opacity','1;1;0;0;1',7,'0;.55;.56;.97;1')}${lamp(330,130)}${dots('M70,190 V70 H330 V190 Z',4,10)}</g>
 <g opacity="0">${an('opacity','0;0;1;1;0',7,'0;.55;.58;.95;1')}${T(195,48,'انصهر!',{c:C.bad||'#dc2626'})}</g>
 ${T(195,110,'المنصهر',{s:13,c:C.m})}${cap('تيار كبير ← يسخن السلك ← ينصهر ← تنقطع الدائرة')}`];
L.roller=['أثناء حركة عربة الملاهي يؤثر عليها الوزن إلى أسفل دائمًا، وتتغير سرعتها صعودًا وهبوطًا.',()=>{
 const P='M15,70 C110,70 120,205 200,205 S300,55 385,85';
 return `<path d="${P}" fill="none" stroke="${C.m}" stroke-width="6" stroke-linecap="round"/><path d="${P}" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="6 8"/>
 <g><animateMotion dur="5s" repeatCount="indefinite" path="${P}" calcMode="spline" keyTimes="0;.5;1" keyPoints="0;.5;1" keySplines=".5 0 .5 1;.5 0 .5 1"/>
 <rect x="-20" y="-28" width="40" height="22" rx="5" fill="${C.b}"/><circle cx="-11" cy="-5" r="5" fill="${C.k}"/><circle cx="11" cy="-5" r="5" fill="${C.k}"/>${A(0,-17,0,30,'#dc2626',3)}${T(16,30,'W',{s:13,it:1,c:'#dc2626',a:'start'})}</g>
 ${cap('الوزن (W) يتجه دائمًا نحو مركز الأرض')}`}];
L.rocket=['عند الإقلاع تكون قوة الدفع أكبر من وزن المركبة، فتكون القوة المحصلة إلى أعلى وتتسارع المركبة.',()=>`
 <g>${tr('translate','140 70;140 -10;140 70',4,'0;.95;1')}
 <polygon points="0,0 -10,40 -10,150 10,150 10,40" fill="${C.bl}" stroke="${C.b}" stroke-width="2.5"/><polygon points="-10,125 -26,155 -10,150" fill="${C.b}"/><polygon points="10,125 26,155 10,150" fill="${C.b}"/>
 <polygon points="-8,152 0,${190} 8,152" fill="${C.o}">${an('opacity','1;.5;1',.25)}</polygon>
 ${A(30,120,30,20,C.g,4)}${A(-30,70,-30,120,'#dc2626',3)}</g>
 ${T(290,80,'قوة الدفع',{c:C.g})}${T(290,105,'أكبر من',{s:13,c:C.m})}${T(290,130,'الوزن',{c:'#dc2626'})}${cap('القوة المحصلة إلى أعلى ← تسارع إلى أعلى')}`];
L.fma=['القوة المحصلة الثابتة تكسب الجسم تسارعًا ثابتًا، فتزداد المسافات التي يقطعها في كل ثانية.',()=>{
 let g='';[0,14,55,124,220].forEach((x,i)=>g+=`<rect x="${60+x}" y="140" width="60" height="50" rx="6" fill="${C.b}" opacity="${.08+i*.03}"/>`);
 return ground(190)+g+`<g>${tr('translate','0 0;220 0;220 0',3.5,'0;.8;1',' calcMode="spline" keySplines=".6 0 1 1;0 0 1 1"')}${box(60,140,60,50,C.bl,C.b,'m',18)}${A(10,165,58,165,C.p,4)}${T(30,155,'F',{s:16,it:1,c:C.p})}</g>
 ${T(300,60,'a = F ÷ m',{s:20,it:1,c:C.k})}${cap('التسارع يزداد بزيادة القوة ويقل بزيادة الكتلة')}`}];
L.spring=['كلما زاد الثقل المعلق زادت استطالة الزنبرك بالمقدار نفسه، وهذا هو قانون هوك (حتى حد التناسب).',()=>{
 const kt='0;.15;.3;.45;.6;.85;1';
 let r='';for(let i=0;i<=12;i++)r+=`<line x1="290" y1="${100+i*10}" x2="${i%5?300:308}" y2="${100+i*10}" stroke="${C.k}" stroke-width="1.5"/>`;
 return `<rect x="120" y="14" width="120" height="12" fill="${C.m}"/><g transform="translate(180,26)"><g>${tr('scale','1 1;1 1;1 1.4;1 1.4;1 1.8;1 1.8;1 1',7,kt)}
 <path d="M0,0 L0,8 L-14,14 L14,22 L-14,30 L14,38 L-14,46 L14,54 L-14,62 L14,70 L0,76 L0,84" fill="none" stroke="${C.k}" stroke-width="2.5" vector-effect="non-scaling-stroke"/></g></g>
 <g>${tr('translate','0 0;0 0;0 34;0 34;0 67;0 67;0 0',7,kt)}<line x1="196" y1="110" x2="288" y2="110" stroke="${C.p}" stroke-width="2" stroke-dasharray="4 3"/>
 ${box(160,110,40,28,C.pl,C.p,'1 N',12)}<g opacity="0">${an('opacity','0;0;1;1;1;1;0',7,kt)}${box(160,140,40,28,C.pl,C.p,'1 N',12)}</g><g opacity="0">${an('opacity','0;0;0;0;1;1;0',7,kt)}${box(160,170,40,28,C.pl,C.p,'1 N',12)}</g></g>
 <rect x="280" y="96" width="34" height="128" fill="none" stroke="${C.m}"/>${r}${T(345,150,'المسطرة',{s:12,c:C.m})}${cap('ضعف القوة ← ضعف الاستطالة')}`}];
L.seesaw=['يتزن اللوح عندما يتساوى عزم القوة على اليسار مع عزمها على اليمين: القوة الأكبر تحتاج بعدًا أصغر.',()=>`
 <polygon points="200,198 182,232 218,232" fill="${C.m}"/>
 <g>${tr('rotate','-12 200 196;8 200 196;-4 200 196;0 200 196;0 200 196',5,'0;.25;.5;.7;1')}
 <rect x="40" y="190" width="320" height="10" rx="4" fill="${C.k}"/>${box(130,150,40,40,C.pl,C.p,'40 N',12)}${box(290,170,20,20,C.bl,C.b,'',12)}${T(300,160,'20 N',{s:12,c:C.b})}
 <line x1="150" y1="212" x2="200" y2="212" stroke="${C.p}" stroke-width="2"/><line x1="200" y1="212" x2="300" y2="212" stroke="${C.b}" stroke-width="2"/>${T(175,228,'0.5 m',{s:11,c:C.p})}${T(250,228,'1.0 m',{s:11,c:C.b})}</g>
 ${T(200,50,'40 × 0.5 = 20 × 1.0',{s:18,c:C.k})}${T(200,80,'العزم مع عقارب الساعة = العزم عكسها',{s:14,c:C.g})}`];
L.stability=['الجسم ذو القاعدة العريضة ومركز الكتلة المنخفض يعود لوضعه بعد إمالته، أما الطويل الضيق فينقلب بسهولة.',()=>`
 ${ground(210)}
 <g>${tr('rotate','0 170 210;-14 170 210;0 170 210;0 170 210',3,'0;.4;.8;1')}<rect x="70" y="170" width="100" height="40" rx="4" fill="${C.gl}" stroke="${C.g}" stroke-width="2.5"/><circle cx="120" cy="190" r="5" fill="${C.k}"/></g>
 <g>${tr('rotate','0 250 210;0 250 210;14 250 210;90 250 210;90 250 210;0 250 210',5,'0;.1;.35;.55;.95;1')}<rect x="222" y="70" width="28" height="140" rx="4" fill="${C.pl}" stroke="${C.p}" stroke-width="2.5"/><circle cx="236" cy="140" r="5" fill="${C.k}"/></g>
 ${T(120,150,'مستقر',{c:C.g})}${T(236,50,'غير مستقر',{c:C.p})}${cap('النقطة السوداء: مركز الكتلة')}`];
L.work=['يُبذل شغل عندما تحرك القوة الجسم مسافة في اتجاهها: الشغل = القوة × المسافة.',()=>`
 ${ground(190)}<g>${tr('translate','0 0;200 0;200 0;0 0',4,'0;.75;.95;1')}${box(70,140,60,50,C.bl,C.b,'',16)}${A(20,165,68,165,C.p,4)}${T(40,155,'F',{s:16,it:1,c:C.p})}</g>
 <line x1="100" y1="214" x2="300" y2="214" stroke="${C.g}" stroke-width="3" stroke-dasharray="200" stroke-dashoffset="200">${an('stroke-dashoffset','200;0;0;200',4,'0;.75;.95;1')}</line>${T(200,236,'d (المسافة)',{s:13,c:C.g})}
 ${T(270,70,'W = F × d',{s:22,it:1})}`];
L.power=['القدرة هي معدل بذل الشغل: من يرفع الحمل نفسه في زمن أقل تكون قدرته أكبر.',()=>`
 ${ground(215)}<circle cx="110" cy="30" r="10" fill="${C.m}"/><circle cx="290" cy="30" r="10" fill="${C.m}"/>
 <line x1="110" y1="30" x2="110" y2="175" stroke="${C.k}" stroke-width="2">${an('y2','175;45;45;175',4,'0;.375;.95;1')}</line>
 <line x1="290" y1="30" x2="290" y2="175" stroke="${C.k}" stroke-width="2">${an('y2','175;45;175',4,'0;.95;1')}</line>
 <g>${tr('translate','0 0;0 -130;0 -130;0 0',4,'0;.375;.95;1')}${box(85,175,50,40,C.gl,C.g,'',14)}</g>
 <g>${tr('translate','0 0;0 -130;0 0',4,'0;.95;1')}${box(265,175,50,40,C.pl,C.p,'',14)}</g>
 ${T(150,120,'سريع',{c:C.g,a:'start'})}${T(250,120,'بطيء',{c:C.p,a:'end'})}${cap('الشغل نفسه، لكن الأسرع قدرته أكبر: القدرة = الشغل ÷ الزمن')}`];
L.pressure=['القوة نفسها تُحدث ضغطًا أكبر عندما تؤثر على مساحة أصغر، لذلك يغوص الطوب القائم أكثر في الرمل.',()=>`
 <rect x="10" y="170" width="380" height="60" fill="#fde68a"/>
 <g>${tr('translate','0 0;0 5;0 5;0 0',4,'0;.4;.9;1')}${box(40,130,150,40,C.bl,C.b,'',14)}</g>
 <g>${tr('translate','0 0;0 24;0 24;0 0',4,'0;.4;.9;1')}${box(285,30,40,140,C.pl,C.p,'',14)}</g>
 ${T(115,110,'مساحة كبيرة',{c:C.b})}${T(115,250-4,'ضغط قليل',{s:13,c:C.b})}${T(305,18,'مساحة صغيرة',{c:C.p})}${T(305,250-4,'ضغط كبير',{s:13,c:C.p})}`];
L.atom=['تتكون الذرة من نواة صغيرة جدًا فيها البروتونات والنيوترونات، وتدور حولها الإلكترونات.',()=>{
 const E='M60,120 A140,42 0 1,1 340,120 A140,42 0 1,1 60,120';let s='';
 [0,60,120].forEach((a,i)=>s+=`<g transform="rotate(${a} 200 120)"><path d="${E}" fill="none" stroke="#bae6fd" stroke-width="1.5"/><circle r="6" fill="${C.b}">${mv(E,3+i*.7,-i)}</circle></g>`);
 return s+nuc(200,120,12,7)+`<circle cx="70" cy="232" r="6" fill="${C.p}"/>${T(82,237,'بروتون',{s:12,a:'start'})}<circle cx="170" cy="232" r="6" fill="#94a3b8"/>${T(182,237,'نيوترون',{s:12,a:'start'})}<circle cx="275" cy="232" r="5" fill="${C.b}"/>${T(287,237,'إلكترون',{s:12,a:'start'})}`}];
L.radiation=['أشعة ألفا يوقفها الورق، وبيتا توقفها صفيحة ألومنيوم، أما جاما فتضعف كثيرًا بالرصاص السميك.',()=>{
 let s=`<rect x="14" y="60" width="44" height="130" rx="8" fill="${C.k}"/>${T(36,212,'المصدر',{s:12,c:C.m})}
 <rect x="148" y="40" width="5" height="160" fill="#f1f5f9" stroke="${C.m}"/><rect x="236" y="40" width="10" height="160" fill="#cbd5e1"/><rect x="318" y="40" width="24" height="160" fill="#475569"/>
 ${T(150,32,'ورق',{s:12,c:C.m})}${T(241,32,'ألومنيوم',{s:12,c:C.m})}${T(330,32,'رصاص',{s:12,c:C.m})}`;
 for(let i=0;i<3;i++){s+=`<g>${mv('M60,80 L143,80',1.6,-i*.53)}<circle r="9" fill="${C.p}"/>${T(0,4,'α',{s:11,c:'#fff'})}</g>`;
  s+=`<g>${mv('M60,120 L233,120',1.6,-i*.53)}<circle r="5" fill="${C.b}"/></g>`;
  s+=`<g>${mv('M60,165 L395,165',2.2,-i*.73)}<path d="M-12,0 q3,-6 6,0 t6,0 t6,0 t6,0" fill="none" stroke="${C.o}" stroke-width="2.5"/>${an('opacity','1;1;.3;.3',2.2,'0;.76;.79;1',` begin="${-i*.73}s"`)}</g>`}
 return s+T(80,72,'α',{s:13,c:C.p,a:'start'})+T(80,112,'β',{s:13,c:C.b,a:'start'})+T(80,157,'γ',{s:13,c:C.o,a:'start'})}];
L.decay=['في اضمحلال ألفا تفقد النواة جسيم ألفا (بروتونان ونيوترونان)، وفي اضمحلال بيتا يتحول نيوترون إلى بروتون ويخرج إلكترون.',()=>`
 ${nuc(90,70,14,7)}<g>${tr('translate','0 0;230 -10',2.5)}${an('opacity','1;1;0',2.5,'0;.85;1')}${nuc(125,70,4,6)}</g>${T(330,40,'جسيم ألفا α',{s:13,c:C.p})}
 ${nuc(90,180,12,7)}<g>${tr('translate','0 0;230 10',2)}${an('opacity','1;1;0',2,'0;.85;1')}<circle cx="120" cy="180" r="5" fill="${C.b}"/></g>${T(330,215,'إلكترون β',{s:13,c:C.b})}
 <line x1="20" y1="125" x2="380" y2="125" stroke="${C.l}" stroke-dasharray="5 5"/>${T(200,110,'اضمحلال ألفا',{s:13,c:C.m})}${T(200,148,'اضمحلال بيتا',{s:13,c:C.m})}`];
L.halflife=['في كل عمر نصف يتحلل نصف الأنوية المشعة المتبقية، فيتناقص النشاط الإشعاعي إلى النصف ثم الربع ثم الثمن.',()=>{
 const D=10,H=2;let s='';const order=[...Array(64).keys()].sort((a,b)=>((a*37)%64)-((b*37)%64));
 order.forEach((idx,i)=>{const t=-Math.log(1-(i+.5)/64)/Math.LN2*H;const x=30+(idx%8)*20,y=40+Math.floor(idx/8)*20;
  s+=t<D-.2?`<circle cx="${x}" cy="${y}" r="7">${an('fill',`${C.p};${C.p};#e2e8f0;#e2e8f0`,D,`0;${f(t/D)};${f(t/D+.01)};1`)}</circle>`:`<circle cx="${x}" cy="${y}" r="7" fill="${C.p}"/>`});
 let p='';for(let t=0;t<=10;t+=.25)p+=(t?'L':'M')+f(215+16.5*t)+','+f(205-150*Math.pow(2,-t/H));
 s+=AX(210,205,385,40,'t','N')+`<path d="${p}" fill="none" stroke="${C.p}" stroke-width="3"/>`;
 [[2,'½'],[4,'¼']].forEach(([t,l])=>{const x=215+16.5*t,y=205-150*Math.pow(2,-t/H);s+=`<path d="M210,${f(y)} H${f(x)} V205" fill="none" stroke="${C.m}" stroke-dasharray="4 3"/>`+T(200,y+4,l,{s:12,c:C.m})});
 s+=`<line x1="215" y1="45" x2="215" y2="205" stroke="${C.b}" stroke-width="2">${tr('translate','0 0;165 0',D)}</line>`;
 return s+T(100,215,'الأنوية المشعة',{s:12,c:C.m})+cap('عمر النصف: الزمن اللازم لتحلل نصف الأنوية')}];
/* ---------- الصف الحادي عشر ---------- */
L.vernier=['القدمة ذات الورنية تقيس الأطوال الصغيرة بدقة: نغلق الفكين على الجسم ثم نقرأ التدريج الرئيسي وتدريج الورنية.',()=>{
 let t='';for(let i=0;i<=38;i++)t+=`<line x1="${50+i*8}" y1="90" x2="${50+i*8}" y2="${i%5?98:104}" stroke="${C.k}" stroke-width="1.3"/>`;
 return `<rect x="40" y="86" width="330" height="30" rx="3" fill="#f1f5f9" stroke="${C.m}" stroke-width="2"/>${t}<rect x="40" y="116" width="16" height="80" fill="${C.m}"/>
 <rect x="58" y="140" width="84" height="44" rx="10" fill="${C.bl}" stroke="${C.b}" stroke-width="2"/>${T(100,167,'الجسم',{s:13,c:C.b})}
 <g>${tr('translate','110 0;0 0;0 0;110 0',5,'0;.4;.8;1')}<rect x="142" y="80" width="70" height="56" rx="4" fill="${C.pl}" stroke="${C.p}" stroke-width="2" opacity=".9"/><rect x="142" y="116" width="16" height="80" fill="${C.p}"/>${T(184,132,'الورنية',{s:11,c:C.p})}</g>
 ${T(200,40,'التدريج الرئيسي',{s:13,c:C.m})}${cap('اقرأ المليمترات من التدريج الرئيسي والأجزاء من تدريج الورنية')}`}];
L.targets=['الدقة: قرب القراءات من القيمة الحقيقية (مركز الهدف). الضبط: تقارب القراءات من بعضها.',()=>{
 const sets=[[[0,0],[4,-3],[-3,3],[2,4],[-4,-2]],[[20,-18],[23,-15],[17,-20],[21,-22],[25,-19]],[[0,-22],[20,8],[-18,10],[12,-14],[-14,-6]],[[22,-20],[-25,5],[8,26],[-10,-28],[28,14]]];
 const lab=[['دقيق','ومضبوط'],['مضبوط','غير دقيق'],['دقيق','غير مضبوط'],['غير دقيق','وغير مضبوط']];let s='';
 sets.forEach((pts,k)=>{const x=55+k*97,y=100;s+=`<circle cx="${x}" cy="${y}" r="42" fill="#fff" stroke="${C.l}" stroke-width="2"/><circle cx="${x}" cy="${y}" r="28" fill="none" stroke="${C.l}" stroke-width="2"/><circle cx="${x}" cy="${y}" r="13" fill="#fee2e2" stroke="#fca5a5" stroke-width="2"/>`;
  pts.forEach(([dx,dy],i)=>s+=`<circle cx="${x+dx}" cy="${y+dy}" r="4" fill="${C.b}" opacity="0">${an('opacity','0;0;1;1;0',6,`0;${f(.05+i*.12)};${f(.08+i*.12)};.95;1`)}</circle>`);
  s+=T(x,172,lab[k][0],{s:12,c:k?C.m:C.g})+T(x,190,lab[k][1],{s:12,c:k?C.m:C.g})});
 return s+cap('النقاط الزرقاء قراءات متكررة، والمركز هو القيمة الحقيقية')}];
L.graph=['نمثل القراءات بنقاط على المحورين، ثم نرسم أفضل خط مستقيم يمر بينها لنستنتج العلاقة والميل.',()=>{
 let s=AX(50,210,380,30,'x','y');const pts=[[80,184],[120,165],[160,135],[200,120],[240,92],[280,78],[320,52]];
 pts.forEach(([x,y],i)=>s+=`<g opacity="0">${an('opacity','0;0;1;1;0',7,`0;${f(.04+i*.07)};${f(.07+i*.07)};.95;1`)}<line x1="${x}" y1="${y-8}" x2="${x}" y2="${y+8}" stroke="${C.m}"/><path d="M${x-5},${y-5} L${x+5},${y+5} M${x+5},${y-5} L${x-5},${y+5}" stroke="${C.p}" stroke-width="2.5"/></g>`);
 return s+`<line x1="60" y1="196" x2="345" y2="40" stroke="${C.b}" stroke-width="3" stroke-dasharray="330" stroke-dashoffset="330">${an('stroke-dashoffset','330;330;0;0;330',7,'0;.55;.75;.95;1')}</line>`+cap('أفضل خط: تتوزع النقاط على جانبيه بالتساوي')}];
L.si=['الكميات الأساسية السبع في النظام الدولي، ومنها نشتق جميع الوحدات الأخرى مثل النيوتن والجول.',()=>{
 const u=[['الطول','m'],['الكتلة','kg'],['الزمن','s'],['التيار','A'],['درجة الحرارة','K'],['كمية المادة','mol']];let s='';
 u.forEach(([a,b],i)=>{const x=20+(i%3)*124,y=30+Math.floor(i/3)*100;s+=`<g opacity="0">${an('opacity','0;0;1;1;0',7,`0;${f(.05+i*.1)};${f(.1+i*.1)};.95;1`)}<rect x="${x}" y="${y}" width="112" height="84" rx="14" fill="${[C.bl,C.pl,C.gl][i%3]}" stroke="${[C.b,C.p,C.g][i%3]}" stroke-width="2"/>${T(x+56,y+40,b,{s:26,c:[C.b,C.p,C.g][i%3],it:1})}${T(x+56,y+68,a,{s:12})}</g>`});
 return s+cap('الوحدات المشتقة: N = kg m s⁻²')}];
L.disp=['المسافة هي طول المسار الفعلي، أما الإزاحة فهي الخط المستقيم من نقطة البداية إلى النهاية مع اتجاهه.',()=>{
 const P='M50,190 C70,30 250,10 350,190';
 return `<path d="${P}" fill="none" stroke="${C.p}" stroke-width="3" stroke-dasharray="6 6"/><circle r="9" fill="${C.p}">${mv(P,4)}</circle>
 <circle cx="50" cy="190" r="6" fill="${C.k}"/><circle cx="350" cy="190" r="6" fill="${C.k}"/>${T(50,214,'البداية',{s:12})}${T(350,214,'النهاية',{s:12})}
 <g opacity="0">${an('opacity','0;0;1;1;0',4,'0;.85;.9;.98;1')}${A(56,190,343,190,C.b,4)}</g>${T(200,175,'الإزاحة',{c:C.b})}${T(200,30,'المسافة (طول المسار)',{c:C.p})}`}];
L.speedcar=['عندما تتحرك السيارة بسرعة ثابتة تقطع مسافات متساوية في أزمنة متساوية.',()=>{
 let s=`<rect x="10" y="150" width="380" height="40" fill="#e2e8f0"/><line x1="10" y1="170" x2="390" y2="170" stroke="#fff" stroke-width="3" stroke-dasharray="16 12"/>`;
 for(let i=0;i<5;i++)s+=`<line x1="${50+i*75}" y1="190" x2="${50+i*75}" y2="202" stroke="${C.k}" stroke-width="2"/>`+T(50+i*75,220,`${i*20} m`,{s:12})+T(50+i*75,140,`${i} s`,{s:12,c:C.m});
 return s+`<g>${tr('translate','0 0;300 0',4)}<rect x="20" y="96" width="62" height="24" rx="8" fill="${C.b}"/><rect x="34" y="84" width="34" height="16" rx="5" fill="${C.b}"/><circle cx="36" cy="122" r="7" fill="${C.k}"/><circle cx="68" cy="122" r="7" fill="${C.k}"/></g>`+T(200,50,'v = d ÷ t = 20 m/s',{s:18,it:1})}];
L.stgraph=['في منحنى (الإزاحة-الزمن) يدل الميل على السرعة: الخط الأفقي يعني سكونًا، والأشد انحدارًا يعني سرعة أكبر.',()=>{
 const P='M60,205 L160,145 L230,145 L330,50';
 return AX(55,205,380,30,'t','s')+`<path d="${P}" fill="none" stroke="${C.b}" stroke-width="3" stroke-dasharray="380" stroke-dashoffset="380">${an('stroke-dashoffset','380;0;0',5,'0;.85;1')}</path><circle r="6" fill="${C.p}"><animateMotion dur="5s" repeatCount="indefinite" path="${P}" keyPoints="0;1;1" keyTimes="0;.85;1"/></circle>
 ${T(95,160,'سرعة ثابتة',{s:12,c:C.m})}${T(195,135,'سكون',{s:12,c:C.m})}${T(320,100,'سرعة أكبر',{s:12,c:C.m})}`}];
L.vectors=['لجمع متجهين نرسم ذيل الثاني عند رأس الأول، فيكون المحصل من ذيل الأول إلى رأس الثاني.',()=>`
 ${A(60,190,230,190,C.b,4)}${T(145,212,'A',{s:18,it:1,c:C.b})}
 <g opacity="0">${an('opacity','0;0;1;1;0',6,'0;.25;.3;.95;1')}${A(230,190,300,70,C.p,4)}${T(285,140,'B',{s:18,it:1,c:C.p,a:'start'})}</g>
 <g opacity="0">${an('opacity','0;0;1;1;0',6,'0;.55;.6;.95;1')}${A(60,190,300,70,C.g,4)}${T(165,115,'R = A + B',{s:16,it:1,c:C.g})}</g>
 ${cap('المحصلة (الأخضر) تربط بداية الأول بنهاية الثاني')}`];
L.vtgraph=['في منحنى (السرعة المتجهة-الزمن) يمثل الميل التسارع، وتمثل المساحة تحت المنحنى الإزاحة.',()=>`
 ${AX(55,205,380,30,'t','v')}<polygon points="60,180 300,60 300,205 60,205" fill="${C.gl}" opacity="0">${an('opacity','0;0;1;1;0',6,'0;.5;.6;.95;1')}</polygon>
 <path d="M60,180 L300,60" fill="none" stroke="${C.b}" stroke-width="3" stroke-dasharray="270" stroke-dashoffset="270">${an('stroke-dashoffset','270;0;0;270',6,'0;.45;.95;1')}</path>
 ${T(180,170,'المساحة = الإزاحة',{c:C.g})}${T(235,75,'الميل = التسارع',{c:C.b,a:'end'})}`];
L.lightgate=['تقيس البوابة الضوئية زمن انقطاع الشعاع عند مرور البطاقة، ومنه نحسب السرعة: طول البطاقة ÷ الزمن.',()=>`
 <rect x="10" y="190" width="380" height="8" fill="${C.m}"/><rect x="222" y="60" width="10" height="130" fill="${C.k}"/><rect x="262" y="60" width="10" height="130" fill="${C.k}"/>
 <line x1="232" y1="120" x2="262" y2="120" stroke="#dc2626" stroke-width="3" stroke-dasharray="4 3">${an('opacity','1;1;.1;.1;1;1',4,'0;.5;.52;.66;.68;1')}</line>
 <g>${tr('translate','0 0;300 0',4)}<rect x="-60" y="150" width="70" height="30" rx="6" fill="${C.b}"/><rect x="-40" y="100" width="30" height="50" fill="${C.y}"/><circle cx="-48" cy="184" r="6" fill="${C.k}"/><circle cx="-2" cy="184" r="6" fill="${C.k}"/></g>
 ${T(247,48,'بوابة ضوئية',{s:13,c:C.m})}${T(100,60,'v = L ÷ Δt',{s:18,it:1})}${T(100,85,'L: طول البطاقة',{s:12,c:C.m})}`];
L.freefall=['الجسم الساقط سقوطًا حرًا تزداد سرعته بانتظام، فتزداد المسافة بين مواقعه في فترات زمنية متساوية.',()=>{
 let s='';for(let k=0;k<6;k++)s+=`<circle cx="150" cy="${24+k*k*7.4}" r="11" fill="${C.p}" opacity=".18"/>`+`<line x1="175" y1="${24+k*k*7.4}" x2="190" y2="${24+k*k*7.4}" stroke="${C.m}"/>`+(k===1?'':T(225,28+k*k*7.4,`t = ${k} s`,{s:11,c:C.m}));
 return s+`<circle cx="150" r="11" fill="${C.p}">${an('cy','24;209;209',2.2,'0;.8;1',' calcMode="spline" keySplines=".5 0 1 1;0 0 1 1"')}</circle>`+T(320,110,'g ≈ 9.81 m/s²',{s:16,it:1})+cap('مسافات متزايدة في أزمنة متساوية ← تسارع ثابت')}];
L.projectile=['في حركة المقذوف تبقى السرعة الأفقية ثابتة، بينما تتغير السرعة الرأسية بسبب تسارع الجاذبية.',()=>{
 let g='',cx='',cy='';for(let i=0;i<=8;i++){const t=i/8,x=40+320*t,y=210-640*t*(1-t);g+=`<circle cx="${f(x)}" cy="${f(y)}" r="5" fill="${C.b}" opacity=".25"/>`}
 for(let i=0;i<=16;i++){const t=i/16;cx+=(i?';':'')+f(40+320*t);cy+=(i?';':'')+f(210-640*t*(1-t))}
 return ground(216)+`<path d="M40,210 Q200,-110 360,210" fill="none" stroke="${C.l}" stroke-width="2" stroke-dasharray="5 5"/>${g}<circle r="9" fill="${C.p}">${an('cx',cx+';360',3.5,'')}${an('cy',cy+';210',3.5,'')}</circle>
 ${A(40,210,95,210,C.g,3)}${A(40,210,40,140,C.o,3)}${A(200,50,255,50,C.g,3)}${T(70,200,'uₓ',{s:13,c:C.g,it:1})}${T(28,170,'uᵧ',{s:13,c:C.o,it:1})}${T(200,24,'عند القمة: سرعة أفقية فقط',{s:12,c:C.m})}`}];
L.forcetypes=['على السطح المائل يؤثر على الجسم ثلاث قوى: الوزن إلى أسفل، ورد الفعل العمودي على السطح، والاحتكاك عكس اتجاه الانزلاق.',()=>`
 <polygon points="30,215 370,215 370,90" fill="#f1f5f9" stroke="${C.m}" stroke-width="2"/>
 <g transform="translate(200,152.5) rotate(-20.2)"><rect x="-28" y="-38" width="56" height="38" rx="5" fill="${C.bl}" stroke="${C.b}" stroke-width="2.5"/></g>
 <g opacity="0">${an('opacity','0;0;1;1;0',6,'0;.05;.1;.95;1')}${A(193.4,134.7,193.4,222,'#dc2626',3.5)}${T(205,232,'الوزن',{s:12,c:'#dc2626',a:'start'})}</g>
 <g opacity="0">${an('opacity','0;0;1;1;0',6,'0;.3;.35;.95;1')}${A(193.4,134.7,167,63,C.g,3.5)}${T(160,55,'رد الفعل العمودي',{s:12,c:C.g})}</g>
 <g opacity="0">${an('opacity','0;0;1;1;0',6,'0;.55;.6;.95;1')}${A(193.4,134.7,252,113,C.o,3.5)}${T(262,108,'الاحتكاك',{s:12,c:C.o,a:'start'})}</g>`];
L.fluid=['الجسم في السائل تؤثر عليه قوة الطفو إلى أعلى، وعندما يطفو يكون الطفو مساويًا للوزن.',()=>{
 let b='';for(let i=0;i<6;i++)b+=`<circle cx="${80+i*45}" r="3" fill="#fff" stroke="${C.b}">${an('cy','215;95',2+i%3*.5,'',` begin="${-i*.4}s"`)}</circle>`;
 return `<rect x="40" y="90" width="320" height="130" fill="${C.bl}" stroke="${C.b}" stroke-width="2"/>${b}
 <g>${tr('translate','0 0;0 6;0 0',2.4)}${box(160,62,80,56,'#fde68a',C.o,'',14)}${A(200,90,200,10,C.g,4)}${A(222,90,222,170,'#dc2626',4)}</g>
 ${T(150,30,'قوة الطفو',{s:13,c:C.g,a:'end'})}${T(232,175,'الوزن',{s:13,c:'#dc2626',a:'start'})}${cap('جسم طافٍ: قوة الطفو = الوزن')}`}];
L.newton3=['عندما يدفع شخص آخر يؤثر كل منهما على الآخر بقوة مساوية في المقدار ومعاكسة في الاتجاه.',()=>{
 const P=(x,c)=>`<circle cx="${x}" cy="70" r="16" fill="${c}"/><rect x="${x-16}" y="90" width="32" height="70" rx="12" fill="${c}"/><rect x="${x-14}" y="160" width="10" height="40" fill="${c}"/><rect x="${x+4}" y="160" width="10" height="40" fill="${c}"/>`;
 return ground(205)+`<g>${tr('translate','0 0;-70 0;-70 0;0 0',4,'0;.5;.9;1')}${P(165,C.b)}${A(165,38,115,38,C.k,3)}${T(140,28,'F',{s:14,it:1})}</g>
 <g>${tr('translate','0 0;70 0;70 0;0 0',4,'0;.5;.9;1')}${P(235,C.p)}${A(235,38,285,38,C.k,3)}${T(260,28,'F',{s:14,it:1})}</g>${T(130,232,'أ',{c:C.b})}${T(270,232,'ب',{c:C.p})}${cap('القوتان على جسمين مختلفين، لذلك لا تلغي إحداهما الأخرى')}`}];
/* ---------- الصف الثاني عشر ---------- */
L.gravity=['تتجاذب أي كتلتين بقوة متساوية على كل منهما، وتقل القوة بزيادة البعد بينهما (قانون التربيع العكسي).',()=>`
 <circle cx="110" cy="120" r="42" fill="${C.bl}" stroke="${C.b}" stroke-width="2.5"/>${T(110,127,'M',{s:22,it:1,c:C.b})}
 <line x1="154" y1="120" x2="192" y2="120" stroke="${C.b}" stroke-width="3">${an('stroke-width','3;8;3',4)}</line>
 <g>${tr('translate','0 0;-90 0;0 0',4)}<circle cx="310" cy="120" r="18" fill="${C.pl}" stroke="${C.p}" stroke-width="2.5"/>${T(310,126,'m',{s:18,it:1,c:C.p})}<line x1="290" y1="120" x2="250" y2="120" stroke="${C.p}" stroke-width="3">${an('stroke-width','3;8;3',4)}</line>
 <line x1="110" y1="185" x2="310" y2="185" stroke="${C.m}" stroke-dasharray="4 4"/>${T(230,205,'r',{s:16,it:1,c:C.m})}</g>
 ${T(200,40,'F = G M m ÷ r²',{s:18,it:1})}${cap('عندما يقل البعد تزداد قوة التجاذب (سُمك السهم)')}`];
L.gfield=['خطوط مجال الجاذبية حول الكوكب تتجه نحو مركزه، وتقل شدة المجال كلما ابتعدنا عنه.',()=>{
 let s='';for(let i=0;i<12;i++){const a=i*Math.PI/6;s+=A(200+Math.cos(a)*112,122+Math.sin(a)*112,200+Math.cos(a)*54,122+Math.sin(a)*54,C.m,2)}
 return s+`<circle cx="200" cy="122" r="46" fill="${C.bl}" stroke="${C.b}" stroke-width="3"/>`+`<circle r="7" fill="${C.p}">${mv('M330,40 L240,95',2.5)}</circle>`+cap('شدة المجال: قوة الجاذبية على كل وحدة كتلة')}];
L.potwell=['جهد الجاذبية سالب دائمًا، ويقترب من الصفر كلما ابتعدنا إلى ما لا نهاية، ويكون أقل ما يمكن قرب الكوكب.',()=>{
 let p='';for(let r=.42;r<=4.01;r+=.06)p+=(p?'L':'M')+f(40+r*85)+','+f(45+62/r);
 return `<line x1="40" y1="45" x2="385" y2="45" stroke="${C.k}" stroke-width="2"/>${T(378,36,'r',{s:14,it:1})}${T(30,50,'0',{s:12})}${T(30,215,'φ',{s:15,it:1})}<line x1="40" y1="30" x2="40" y2="225" stroke="${C.k}" stroke-width="2"/>
 <path d="${p}" fill="none" stroke="${C.v}" stroke-width="3"/><circle cx="40" cy="225" r="0"/><circle r="8" fill="${C.p}">${mv(p,4)}</circle>
 <circle cx="40" cy="200" r="26" fill="${C.bl}" stroke="${C.b}" stroke-width="2"/>${T(220,140,'φ = − G M ÷ r',{s:17,it:1,c:C.v})}`}];
L.twomass=['بين كتلتين توجد نقطة تكون عندها شدة المجال المحصلة صفرًا، وتكون أقرب إلى الكتلة الأصغر.',()=>`
 <circle cx="100" cy="120" r="36" fill="${C.bl}" stroke="${C.b}" stroke-width="2.5"/>${T(100,127,'M₁',{s:16,it:1,c:C.b})}
 <circle cx="320" cy="120" r="20" fill="${C.pl}" stroke="${C.p}" stroke-width="2.5"/>${T(320,126,'M₂',{s:13,it:1,c:C.p})}
 ${A(225,120,145,120,C.b,3)}${A(255,120,292,120,C.p,3)}
 <circle cx="247" cy="120" r="6" fill="${C.g}">${an('r','5;10;5',1.6)}</circle>${T(247,90,'نقطة التعادل',{s:13,c:C.g})}${T(247,165,'g = 0',{s:15,it:1,c:C.g})}
 ${cap('عندها: G M₁ ÷ r₁² = G M₂ ÷ r₂²')}`];
L.orbit=['يدور القمر الصناعي لأن قوة الجاذبية تعمل كقوة مركزية تتجه دائمًا نحو مركز الكوكب، وسرعته مماسية للمدار.',()=>{
 const O='M105,122 A95,95 0 1,1 295,122 A95,95 0 1,1 105,122';
 return `<path d="${O}" fill="none" stroke="${C.l}" stroke-width="2" stroke-dasharray="5 5"/><circle cx="200" cy="122" r="32" fill="${C.bl}" stroke="${C.b}" stroke-width="3"/>
 <g><animateMotion dur="7s" repeatCount="indefinite" path="${O}" rotate="auto"/><rect x="-9" y="-6" width="18" height="12" rx="3" fill="${C.k}"/><rect x="-22" y="-3" width="10" height="6" fill="${C.b}"/><rect x="12" y="-3" width="10" height="6" fill="${C.b}"/>${A(0,0,0,40,'#dc2626',3)}${A(10,0,52,0,C.g,3)}</g>
 <line x1="20" y1="238" x2="40" y2="238" stroke="${C.g}" stroke-width="3"/>${T(46,243,'السرعة (مماسية)',{s:12,c:C.g,a:'start'})}<line x1="250" y1="238" x2="270" y2="238" stroke="#dc2626" stroke-width="3"/>${T(276,243,'القوة (نحو المركز)',{s:12,c:'#dc2626',a:'start'})}`}];
L.coulomb=['قانون كولوم: القوة بين شحنتين تتناسب طرديًا مع حاصل ضربهما وعكسيًا مع مربع البعد بينهما.',()=>`
 ${Q(110,120,'+',26)}<line x1="140" y1="120" x2="170" y2="120" stroke="${C.k}" stroke-width="3">${an('stroke-width','3;8;3',4)}</line>
 <g>${tr('translate','0 0;-90 0;0 0',4)}${Q(310,120,'−',18)}<line x1="288" y1="120" x2="255" y2="120" stroke="${C.k}" stroke-width="3">${an('stroke-width','3;8;3',4)}</line><line x1="110" y1="180" x2="310" y2="180" stroke="${C.m}" stroke-dasharray="4 4"/>${T(230,200,'r',{s:16,it:1,c:C.m})}</g>
 ${T(200,45,'F = Q₁Q₂ ÷ (4πε₀ r²)',{s:17,it:1})}${cap('نصف البعد ← أربعة أضعاف القوة')}`];
L.resist=['تزداد مقاومة السلك بزيادة طوله وتقل بزيادة مساحة مقطعه، لأن الإلكترونات تصطدم بأيونات الفلز أثناء حركتها.',()=>{
 let s=`<rect x="40" y="40" width="320" height="26" rx="13" fill="#f1f5f9" stroke="${C.m}" stroke-width="2"/><rect x="120" y="130" width="160" height="70" rx="20" fill="#f1f5f9" stroke="${C.m}" stroke-width="2"/>`;
 for(let i=0;i<9;i++)s+=`<circle cx="${60+i*35}" cy="53" r="5" fill="${C.l}">${tr('translate','0 0;1 -1;-1 1;0 0',.4)}</circle>`;
 for(let i=0;i<4;i++)for(let j=0;j<3;j++)s+=`<circle cx="${140+i*40}" cy="${145+j*20}" r="5" fill="${C.l}">${tr('translate','0 0;1 -1;-1 1;0 0',.4)}</circle>`;
 s+=dots('M40,53 L55,49 L90,57 L130,49 L170,57 L210,49 L250,57 L290,49 L330,57 L360,53',6,4,3.5);
 for(let j=0;j<3;j++)s+=dots(`M120,${145+j*20} L280,${145+j*20}`,3,4,3.5);
 return s+T(200,30,'سلك طويل ورفيع: مقاومة كبيرة',{s:13,c:C.p})+T(200,222,'سلك قصير وسميك: مقاومة صغيرة',{s:13,c:C.g})+T(292,172,'R = ρL ÷ A',{s:14,it:1,a:'start'})}];
L.emf=['البطارية لها مقاومة داخلية، فيُفقد جزء من القوة الدافعة الكهربائية داخلها ويصل الباقي إلى المقاومة الخارجية.',()=>`
 <path d="M70,60 H330 V190 H70 Z" fill="none" stroke="${C.k}" stroke-width="3"/>${dots('M70,190 V60 H330 V190 Z',6,12)}
 <rect x="34" y="80" width="72" height="90" rx="10" fill="none" stroke="${C.o}" stroke-width="2" stroke-dasharray="6 4"/>${cellV(70,100)}${resV(70,150)}${T(18,105,'ε',{s:16,it:1,c:C.o})}${T(18,155,'r',{s:16,it:1,c:C.o})}
 ${resV(330,125)}${T(365,130,'R',{s:16,it:1})}${T(200,120,'ε = V + I r',{s:20,it:1})}${T(200,150,'جهد مفقود داخل البطارية: I r',{s:13,c:C.o})}`];
L.divider=['مجزّئ الجهد: بتحريك المنزلق على المقاومة نحصل على جهد خرج يتغير من الصفر حتى جهد المصدر.',()=>`
 <rect x="168" y="40" width="24" height="170" fill="#fff" stroke="${C.k}" stroke-width="2.5"/>${T(180,30,'V<tspan font-size="9" dy="3">in</tspan>',{s:13,it:1})}${T(180,232,'0 V',{s:13})}
 <g>${tr('translate','0 0;0 140;0 0',5)}${A(240,60,196,60,C.p,3)}<line x1="240" y1="60" x2="290" y2="60" stroke="${C.p}" stroke-width="3"/></g>
 <rect x="300" y="45" width="40" height="165" rx="6" fill="#f1f5f9" stroke="${C.m}"/><rect x="306" width="28" rx="4" fill="${C.p}">${an('y','55;195;55',5)}${an('height','150;10;150',5)}</rect>${T(320,232,'V<tspan font-size="9" dy="3">out</tspan>',{s:13,it:1,c:C.p})}
 ${T(90,120,'المنزلق',{s:13,c:C.p})}`];
L.capacitor=['عند شحن المكثف تتراكم شحنات موجبة على لوح وشحنات سالبة مساوية على اللوح الآخر، ويزداد الجهد بين اللوحين.',()=>{
 let s=`<path d="M70,60 H280 M300,60 H330 V190 H70 V60" fill="none" stroke="${C.k}" stroke-width="3"/><line x1="280" y1="25" x2="280" y2="95" stroke="${C.k}" stroke-width="5"/><line x1="300" y1="25" x2="300" y2="95" stroke="${C.k}" stroke-width="5"/>${cellV(70,125)}`;
 for(let i=0;i<5;i++){const kt=`0;${f(.08+i*.12)};${f(.12+i*.12)};.95;1`;s+=`<g opacity="0">${an('opacity','0;0;1;1;0',6,kt)}${T(268,36+i*14,'+',{s:13,c:C.p})}${T(312,36+i*14,'−',{s:13,c:C.b})}</g>`}
 return s+`<g>${an('opacity','1;0;0;1',6,'0;.7;.95;1')}${dots('M70,190 V60 H280',2,5)}${dots('M300,60 H330 V190 H70',2,5)}</g>`+T(290,125,'C',{s:18,it:1})+T(200,230,'Q = C V',{s:17,it:1})}];
L.discharge=['عند تفريغ المكثف عبر مقاومة يتناقص الجهد أسيًا، وبعد زمن يساوي RC يصبح نحو ٣٧٪ من قيمته الأولى.',()=>{
 let p='';for(let t=0;t<=5;t+=.1)p+=(p?'L':'M')+f(60+60*t)+','+f(205-150*Math.exp(-t));
 return AX(55,205,385,35,'t','V')+`<path d="${p}" fill="none" stroke="${C.p}" stroke-width="3"/><path d="M55,${f(205-150*Math.exp(-1))} H120 V205" fill="none" stroke="${C.m}" stroke-dasharray="4 3"/>${T(120,222,'RC',{s:13,it:1,c:C.m})}${T(85,f(198-150*Math.exp(-1)),'٣٧٪',{s:12,c:C.m})}
 <line x1="60" y1="50" x2="60" y2="205" stroke="${C.b}" stroke-width="2">${tr('translate','0 0;300 0',6)}</line>${T(270,80,'V = V₀ e^(−t/RC)',{s:16,it:1})}`}];
L.bfield=['خطوط المجال المغناطيسي تخرج من القطب الشمالي وتدخل في القطب الجنوبي، وتكون أكثر تقاربًا عند القطبين.',()=>{
 let s='';[[40,1],[75,1],[40,-1],[75,-1]].forEach(([h,d],i)=>{const P=`M270,${125-d*6} C${330+h*.4},${125-d*(h+70)} ${70-h*.4},${125-d*(h+70)} 130,${125-d*6}`;s+=`<path d="${P}" fill="none" stroke="${C.l}" stroke-width="2"/><polygon points="0,-5 9,0 0,5" fill="${C.m}">${`<animateMotion dur="4s" repeatCount="indefinite" path="${P}" rotate="auto" begin="${-i}s"/>`}</polygon>`});
 s+=`<path d="M270,125 H390 M130,125 H10" stroke="${C.l}" stroke-width="2"/>`;
 return s+`<rect x="130" y="108" width="70" height="34" fill="#3b82f6"/><rect x="200" y="108" width="70" height="34" fill="#ef4444"/>`+T(165,131,'S',{s:18,c:'#fff'})+T(235,131,'N',{s:18,c:'#fff'})+cap('اتجاه المجال: من الشمالي (N) إلى الجنوبي (S) خارج المغناطيس')}];
L.motor=['السلك الذي يحمل تيارًا داخل مجال مغناطيسي تؤثر عليه قوة، ونحدد اتجاهها بقاعدة اليد اليسرى لفليمنج.',()=>{
 let s=`<rect x="30" y="50" width="60" height="150" rx="6" fill="#ef4444"/><rect x="310" y="50" width="60" height="150" rx="6" fill="#3b82f6"/>${T(60,132,'N',{s:22,c:'#fff'})}${T(340,132,'S',{s:22,c:'#fff'})}`;
 for(let i=0;i<4;i++)s+=A(100,75+i*33,300,75+i*33,C.l,2);
 return s+`<g>${tr('translate','0 0;0 45;0 45;0 0',3,'0;.5;.9;1')}<circle cx="200" cy="110" r="18" fill="#fff" stroke="${C.k}" stroke-width="3"/><path d="M190,100 L210,120 M210,100 L190,120" stroke="${C.k}" stroke-width="3"/>${A(200,130,200,175,C.g,4)}${T(215,165,'F',{s:16,it:1,c:C.g,a:'start'})}</g>`+cap('⊗ التيار داخل إلى الصفحة · المجال من N إلى S · القوة إلى أسفل')}];
L.flux=['الفيض المغناطيسي عبر الملف يساوي كثافة الفيض × المساحة العمودية على المجال، ويتغير عند دوران الملف.',()=>{
 let s='';for(let i=0;i<6;i++)for(let j=0;j<4;j++)s+=`<g>${T(70+i*52,62+j*46,'×',{s:16,c:'#94a3b8'})}</g>`;
 return s+`<ellipse cx="200" cy="120" rx="95" ry="80" fill="${C.v}" fill-opacity=".12" stroke="${C.v}" stroke-width="4">${an('ry','80;6;80',4)}</ellipse>
 <g>${an('opacity','1;0;1',4,'0;.5;1')}${T(200,228,'الملف عمودي على المجال: فيض أكبر',{s:13,c:C.v})}</g>${T(200,26,'Φ = B A cos θ',{s:17,it:1})}${T(360,40,'B',{s:16,it:1,c:C.m})}`}];
L.induction=['عند تحريك المغناطيس داخل الملف أو خارجه يتغير الفيض، فتتولد قوة دافعة مستحثة ويتحرك مؤشر الجلفانومتر في اتجاهين متعاكسين.',()=>{
 let c='';for(let i=0;i<7;i++)c+=`<ellipse cx="${210+i*16}" cy="110" rx="8" ry="34" fill="none" stroke="${C.o}" stroke-width="3"/>`;
 return c+`<path d="M210,144 V200 H170 M306,144 V200 H250" fill="none" stroke="${C.k}" stroke-width="2"/><circle cx="210" cy="200" r="28" fill="#fff" stroke="${C.k}" stroke-width="2.5"/>${T(210,222,'G',{s:12,c:C.m})}
 <line x1="210" y1="204" x2="210" y2="180" stroke="#dc2626" stroke-width="3">${tr('rotate','0 210 204;35 210 204;0 210 204;-35 210 204;0 210 204',3,'0;.25;.5;.75;1')}</line>
 <g>${tr('translate','0 0;100 0;0 0',3)}<rect x="40" y="96" width="60" height="28" fill="#3b82f6"/><rect x="100" y="96" width="60" height="28" fill="#ef4444"/>${T(70,116,'S',{c:'#fff'})}${T(130,116,'N',{c:'#fff'})}</g>
 ${cap('لا حركة ← لا تيار · إدخال وإخراج ← تيار باتجاهين متعاكسين')}`}];
L.transformer=['في المحوّل يولّد التيار المتردد في الملف الابتدائي فيضًا متغيرًا يحث جهدًا في الملف الثانوي، ونسبة الجهدين تساوي نسبة عدد اللفات.',()=>{
 let s=`<rect x="110" y="40" width="180" height="170" rx="6" fill="none" stroke="${C.m}" stroke-width="22"/>`;
 for(let i=0;i<5;i++)s+=`<line x1="90" y1="${80+i*20}" x2="130" y2="${70+i*20}" stroke="${C.b}" stroke-width="4"/>`;
 for(let i=0;i<9;i++)s+=`<line x1="270" y1="${62+i*14}" x2="310" y2="${54+i*14}" stroke="${C.p}" stroke-width="4"/>`;
 s+=dots('M110,40 H290 V210 H110 Z',4,8,4,'#facc15');
 return s+T(60,130,'ابتدائي',{s:13,c:C.b})+T(60,150,'Nₚ',{s:14,it:1,c:C.b})+T(345,130,'ثانوي',{s:13,c:C.p})+T(345,150,'Nₛ',{s:14,it:1,c:C.p})+cap('Vₛ ÷ Vₚ = Nₛ ÷ Nₚ')}];

const MAP={'10-1-1':['rub','charges'],'10-1-2':['rub','charges'],'10-1-3':['efield','charges'],'10-1-4':['conduct'],'10-2-1':['circuit'],'10-2-2':['seriespar'],
'10-3-1':['plug'],'10-3-2':['fuse'],'10-4-1':['roller'],'10-4-2':['rocket'],'10-4-3':['fma'],'10-4-4':['spring'],'10-4-5':['spring'],'10-5-1':['seesaw'],'10-5-2':['seesaw'],
'10-5-3':['stability'],'10-6-1':['work'],'10-6-2':['work'],'10-6-3':['power'],'10-7-1':['pressure'],'10-7-2':['pressure'],'10-8-1':['atom'],'10-9-1':['radiation'],
'10-9-2':['radiation','decay'],'10-9-3':['radiation','halflife'],'10-10-1':['halflife'],'10-10-2':['decay','atom'],'10-10-3':['halflife'],'10-11-1':['radiation'],
'11-1-1':['vernier'],'11-1-2':['targets'],'11-1-3':['targets'],'11-1-4':['graph'],'11-1-5':['si'],'11-2-1':['disp'],'11-2-2':['speedcar'],'11-2-3':['stgraph'],
'11-2-4':['vectors'],'11-2-5':['vectors','disp'],'11-3-1':['vtgraph','fma'],'11-3-2':['vtgraph'],'11-3-3':['lightgate'],'11-3-4':['vtgraph'],'11-3-5':['freefall'],
'11-3-6':['projectile'],'11-4-1':['fma'],'11-4-2':['forcetypes'],'11-4-3':['fma'],'11-4-4':['fluid'],'11-4-5':['newton3'],'11-4-6':['vectors','forcetypes'],
'12-1-1':['gravity'],'12-1-2':['gfield'],'12-1-3':['potwell'],'12-1-4':['twomass'],'12-1-5':['orbit'],'12-2-1':['efield'],'12-2-2':['plates'],'12-2-3':['plates'],
'12-2-4':['coulomb','efield'],'12-2-5':['coulomb'],'12-3-1':['circuit'],'12-3-2':['conduct'],'12-3-3':['resist'],'12-3-4':['seriespar'],'12-3-5':['emf'],
'12-3-6':['divider'],'12-4-1':['capacitor'],'12-4-2':['capacitor'],'12-4-3':['capacitor'],'12-4-4':['discharge'],'12-5-1':['bfield'],'12-5-2':['motor'],
'12-5-3':['flux'],'12-5-4':['induction'],'12-5-5':['induction','transformer']};
const cache={};
function get(k){if(!L[k])return null;if(!cache[k])cache[k]=SV(L[k][1]());return {svg:cache[k],cap:window.BIDI?BIDI.mark(L[k][0]):L[k][0]}}
window.ILLUS={lib:L,kit:{C,f,T,A,Q,mv,dot,dots,an,tr,cap,ground,AX,resH,cellV,lamp,box},forLesson:id=>(MAP[id]||[]).map(get).filter(Boolean),get,keys:()=>Object.keys(L),map:MAP,
 settle:root=>{if(matchMedia('(prefers-reduced-motion:reduce)').matches)(root||document).querySelectorAll('svg.ill').forEach(s=>{try{s.pauseAnimations();s.setCurrentTime(2)}catch(e){}})}};
})();
