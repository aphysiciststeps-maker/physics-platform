/* منصة «فيزيائي» — رسوم عروض الصف التاسع. تصميم وإعداد: المعلم سليمان بن سالم العامري © 2026
   يُحمَّل بعد deck.js ويستعمل أدواته المشتركة (DECK.H) */
(function(){if(!window.DECK||!DECK.H)return;const {K,f,AR,SV,ISO,T,ARW,sg,P,E,Nn,ms,an,tr,mv,pill,tag,ground,rod,radial,atom,balance,forces,paper,coulomb,staticVsCurrent,rubbing,beforeAfter,conserve,pairs,examples,fieldRegion,direction,dipole,density,uniform,condVsIns,freeE,bound,leak,earth,cable,W,gap,cellH,lampS,resS,meter,swS,diodeS,flow,card,sym,LOOP,circuitParts,ammeter,voltmeter,ohm,sensors,diode,series,seriesR,parallel,parallelR,homeWiring,brokenLamp,hazards,wetHands,overload,plug,earthWire,doubleIns,fuse,fuseLive,powerCurrent,chooseFuse,bigFuse,breaker,box,FA,floor,spring,mass,axes,pts,person,arc,vecForce,coasterForces,resultant,tug,friction,massSame,weightDiff,gBars,launch,orbit,reentry,accelCar,fma,cart,moreForce,truck,moreMass,newton1,brake,deform,extension,hookeLab,graphLine,elasticPlastic,springUses,hooke3,fkx,stiff,propLimit,toMetre,nut,spanner,momentTurn,perpDist,mfd,cwAcw,doorPush,tools,beam,principle,twoConds,seesaw,steps3,reaction,cm,shapesCM,plumb,tipBox,stableCars,bar,hand,workPush,workEnergy,pushWall,carryBag,lift,frictionHeat,calcFd,workCalc,mgh,ladder,jUnits,fwd,constSpeed,clock,powerIdea,watt,pwt,stairs,kw,pressureDef,brickSand,sharp,wide,pascal,unitsCheck,m2cm2,ncm2,triangle,feet,kpa,nucleusTiny,nucleons,nuc,zElem,aZN,notation,isotopes,massCmp,AL,trefoil,wave,alphaP,dots,background,tiles4,natural,artificial,gm,corrected,randomDecay,emit,penetrate,deflect,ionise,medGamma,thickness,leakPipe,smoke,carbon,foodIrr,samples,decayCurve,expCurve,proportional,statistics,noEffect,nucEq,balance238,alphaDecay,betaDecay,gammaEmit,transmute,halfCurve,halfTable,halves,readHalf,nHalf,dna,threeRules,tongs,badge,irrContam,alphaInside,sine,longi,dotRow,dim,energyNotMatter,transverse,longitudinal,amplitude,wavelength,frequency,wavefronts,waveSpeed,vflam,vdt,mediumChange,inverse,shallow,reflect,refract,propTable,refractProps,gapRow,diffraction,gapCompare,diffProps,rippleTank,ROYGBV,prism,specBar,useTiles,irUses,uvUses,uvRisk,irRisk,EMS,emSpectrum,emCommon,radioMicro,xGamma,ionizing,speaker,sources,mediumNeeded,bellJar,hearing,ultrasound,thunder,measureV,echo,solidsFaster,speedsBar,sonar,scope,oscilloscope,pitch,loudness,soundSummary,scopeCalc,timbre,speakerAir,staticLongi,compRare,soundLam,particleOsc,slinky,barMag,fieldLines,magStarts,poles,magMaterials,induced,softIron,steelMag,demag,repelTest,N0,barLines,barField,magField,magDir,magDense,compassN,compasses,uniformNeutral,earthMag,coilH,nail,oersted,electromagnet,emFactors,softCore,emUses,emAdvantage,dotI,wireCircles,gripHand,solenoid,reverseField,poleBlocks,motorEffect,catapult,fleming,perpPar,motorFactors,reverseTable,motorDiagram,motorParts,coilForces,commutator,verticalCoil,speedFactors,conversion,galvo,induction,noMotion,emfFactors,reverseInd,acGen,acOutput,core,transformer,changingFlux,dcNo,tfEq,upDown,powerEq,grid,CUT,cut,fill,words,auto}=DECK.H;const D=DECK.D;
(function(){
/* ===== أدوات خاصة بالصف التاسع ===== */
const tick=(x1,y1,x2,y2,c=K.ink,w=1.6)=>`<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${c}" stroke-width="${w}"/>`;
/* مسطرة أفقية: كل سنتيمتر px بكسل */
const ruler=(x,y,n,px=36,lab=1)=>{let s=`<rect x="${x-8}" y="${y}" width="${n*px+16}" height="40" rx="5" fill="#fef9c3" stroke="#ca8a04" stroke-width="1.6"/>`;
 for(let i=0;i<=n*10;i++){const X=x+i*px/10,h=i%10?(i%5?7:11):16;s+=tick(X,y,X,y+h,'#713f12',i%10?1:1.8);if(i%10===0&&lab)s+=T(X,y+31,String(i/10),{s:11,c:'#713f12',ltr:1})}return s};
/* مخبار مدرّج: lev بين 0 و1 */
const cyl=(x,top,w,h,lev,o={})=>{const y0=top+h,yl=y0-lev*h;let s=`<rect x="${x}" y="${f(yl)}" width="${w}" height="${f(lev*h)}" fill="#7dd3fc" opacity=".75"/>`+
 `<path d="M${x} ${f(yl)} q${w/2} 12 ${w} 0" fill="#7dd3fc" opacity=".75"/>`+
 `<path d="M${x} ${top-8} v${h+8} h${w} v${-h-8}" fill="none" stroke="#475569" stroke-width="3"/><rect x="${x-14}" y="${y0}" width="${w+28}" height="9" rx="3" fill="#475569"/>`;
 const n=o.n||10;for(let i=1;i<n;i++){const Y=top+h-i*h/n;s+=tick(x,Y,x+(i%5?10:18),Y,'#475569',1.4);if(o.lab&&i%(o.every||2)===0)s+=T(x+w+6,Y+4,String(i*(o.lab/n)),{s:10,c:K.mute,a:'start',ltr:1})}return s};
const eye=(x,y,flip=0)=>`<g transform="translate(${x} ${y}) scale(${flip?-1:1} 1)"><path d="M-16 0 q16 -14 32 0 q-16 14 -32 0z" fill="#fff" stroke="${K.ink}" stroke-width="2"/><circle cx="4" cy="0" r="5" fill="${K.ink}"/></g>`;
const ok=(x,y,good)=>T(x,y,good?'✓':'✗',{s:28,c:good?K.grn:K.pos,w:900,ltr:1});
const pend=(x,y,L,amp=22,dur=2)=>`<rect x="${x-50}" y="${y-8}" width="100" height="8" rx="3" fill="#475569"/><g>${tr('rotate',`${amp} ${x} ${y};${-amp} ${x} ${y};${amp} ${x} ${y}`,dur,' calcMode="spline" keySplines=".45 0 .55 1;.45 0 .55 1"')}<line x1="${x}" y1="${y}" x2="${x}" y2="${y+L}" stroke="${K.ink}" stroke-width="2"/><circle cx="${x}" cy="${y+L}" r="14" fill="url(#gN)"/></g>`;
const gate=(x,y,lab)=>`<rect x="${x-6}" y="${y-70}" width="12" height="78" rx="3" fill="#334155"/><line x1="${x}" y1="${y-62}" x2="${x}" y2="${y}" stroke="${K.pos}" stroke-width="2" stroke-dasharray="4 4">${an('opacity','.3;1;.3',1)}</line>`+(lab?T(x,y-78,lab,{s:12,c:K.mute}):'');
const carS=(x,y,c='#0ea5e9')=>`<g transform="translate(${x} ${y})"><rect x="-30" y="-24" width="60" height="22" rx="8" fill="${c}"/><path d="M-18 -24 l8 -12 h22 l8 12z" fill="${c}" opacity=".8"/><circle cx="-16" cy="0" r="7" fill="#1e293b"/><circle cx="16" cy="0" r="7" fill="#1e293b"/></g>`;
const lcd=(x,y,t,w=130)=>`<rect x="${x-w/2}" y="${y-26}" width="${w}" height="44" rx="8" fill="#0f172a"/>`+T(x,y+6,t,{s:24,c:'#4ade80',w:800,ltr:1});
const graph=(x0,y0,w,h,xl,yl)=>`<rect x="${x0}" y="${y0-h}" width="${w}" height="${h}" fill="#f8fafc"/>`+Array.from({length:5},(_,i)=>tick(x0+(i+1)*w/5,y0,x0+(i+1)*w/5,y0-h,'#e2e8f0',1)+tick(x0,y0-(i+1)*h/5,x0+w,y0-(i+1)*h/5,'#e2e8f0',1)).join('')+axes(x0,y0,w+10,h+10,xl,yl);
const dotOn=(path,d=4,c=K.pos)=>`<circle r="7" fill="${c}" stroke="#fff" stroke-width="2">${mv(path,d)}</circle>`;
const cube=(x,y,a,fill,st,lab)=>{const d=a*.35;return `<path d="M${x} ${y} h${a} l${d} ${-d} h${-a}z" fill="${fill}" stroke="${st}" stroke-width="2" opacity=".85"/><path d="M${x+a} ${y} v${a} l${d} ${-d} v${-a}z" fill="${fill}" stroke="${st}" stroke-width="2" opacity=".65"/><rect x="${x}" y="${y}" width="${a}" height="${a}" fill="${fill}" stroke="${st}" stroke-width="2"/>`+(lab?T(x+a/2,y+a/2+6,lab,{s:14,c:st}):'')};
const scale=(x,y,read,o={})=>`<rect x="${x-70}" y="${y}" width="140" height="44" rx="10" fill="#e2e8f0" stroke="#475569" stroke-width="2.5"/><rect x="${x-58}" y="${y-8}" width="116" height="8" rx="3" fill="#94a3b8"/>`+lcd(x,y+26,read,96).replace('font-size="24"','font-size="17"').replace('height="44"','height="30"').replace(`y="${y}"`,`y="${y+12}"`);

/* ===== 9-1-1 أهمية القياس ===== */
const sameMetre=()=>{let s='';[[30,'مسقط'],[250,'طوكيو']].forEach(([x,c])=>{s+=card(x,40,200,150)+T(x+100,74,c,{s:17})+ruler(x+28,104,4,36)});
 s+=T(240,128,'=',{s:30,c:K.grn,w:900,ltr:1})+tag(240,240,'المتر هو نفسه في كل مكان: وحدة متفق عليها دوليًا',K.grn,K.grnL,14);return SV(s)};
const accuracy=()=>{let s='';const tgt=(cx,lab,good,dots)=>{let g='';[60,44,28,12].forEach((r,i)=>g+=`<circle cx="${cx}" cy="130" r="${r}" fill="${i%2?'#fff':'#fee2e2'}" stroke="${K.pos}" stroke-width="2"/>`);
  dots.forEach(([dx,dy],j)=>g+=`<circle cx="${cx+dx}" cy="${130+dy}" r="6" fill="${K.neg}" stroke="#fff" stroke-width="2"><animate attributeName="r" values="0;6;6" dur="3s" begin="${j*.3}s" fill="freeze"/></circle>`);
  return g+T(cx,222,lab,{s:16,c:good?K.grn:K.pos})+ok(cx,262,good)};
 s+=tgt(130,'بعيدة: غير دقيقة',0,[[38,-30],[-40,22],[30,36],[-28,-40]])+tgt(350,'قريبة: دقيقة',1,[[4,-3],[-5,4],[3,6],[-2,-6]]);
 s+=T(240,30,'مركز الهدف = القيمة الحقيقية',{s:14,c:K.mute});return SV(s)};
const siUnits=()=>useTiles([['m','المتر: وحدة الطول'],['s','الثانية: وحدة الزمن'],['kg','الكيلوغرام: وحدة الكتلة']],'نظام الوحدات الدولي SI',[K.grnL,K.grn]);
const gps=()=>{let s=`<circle cx="240" cy="520" r="290" fill="#bfdbfe"/><path d="M60 300 q60 -40 120 -20 q60 20 110 -10 q60 -30 130 10" fill="#86efac" opacity=".8"/>`;
 s+=`<g transform="translate(90 60)"><rect x="-18" y="-12" width="36" height="24" rx="4" fill="#94a3b8"/><rect x="-60" y="-8" width="36" height="16" fill="#2563eb"/><rect x="24" y="-8" width="36" height="16" fill="#2563eb"/></g>`+T(70,40,'قمر صناعي',{s:13,c:K.mute});
 s+=W('M110,80 L360,220',K.amb,2.5).replace('/>',' stroke-dasharray="6 6"/>')+[0,1,2].map(i=>`<circle r="6" fill="${K.amb}">${mv('M110,80 L360,220',2,i*.66)}</circle>`).join('');
 s+=`<rect x="350" y="200" width="30" height="52" rx="6" fill="#0f172a"/><circle cx="365" cy="220" r="6" fill="${K.pos}">${an('r','4;8;4',1.2)}</circle>`;
 s+=tag(330,44,'الإشارة تقطع نحو 0.3 m في 1 ns',K.ink,'#fff',13)+tag(300,140,'خطأ 3 ns في الزمن ⟵ خطأ 1 m تقريبًا في الموقع',K.pos,K.posL,13);return SV(s)};
const numUnit=()=>{let s=card(30,40,190,110,K.posL,K.pos)+T(125,104,'5',{s:46,c:K.pos,w:900,ltr:1})+T(125,140,'5 ماذا؟ ناقص!',{s:14,c:K.pos});
 s+=card(260,40,190,110,K.grnL,K.grn)+T(355,104,'5 m',{s:46,c:K.grn,w:900,ltr:1})+T(355,140,'قيمة عددية + وحدة',{s:14,c:K.grn});
 s+=card(30,180,420,90)+T(240,216,'الوحدة تغيّر المعنى كليًا',{s:17})+T(240,250,'5 m ≠ 5 km',{s:18,c:K.pos,ltr:1})+'';return SV(s)};

/* ===== 9-1-2 قياس الطول والحجم ===== */
const rulerUse=()=>{let s=ruler(70,150,9,38)+`<rect x="70" y="118" width="${3.4*38}" height="30" rx="5" fill="${K.cuL}" stroke="${K.cu}" stroke-width="2"/>`+T(70+1.7*38,139,'قلم',{s:13,c:K.cu});
 s+=eye(70+3.4*38,70)+W(`M${70+3.4*38},84 V150`,K.grn,2).replace('/>',' stroke-dasharray="5 5"/>')+ok(70+3.4*38+30,80,1);
 s+=eye(330,70)+W(`M330,84 L${70+3.4*38+6},150`,K.pos,2).replace('/>',' stroke-dasharray="5 5"/>')+ok(362,80,0);
 s+=tag(240,240,'الطرف عند الصفر، والعين عمودية فوق التدريج: القراءة 3.4 cm',K.ink,K.ambL,13);return SV(s)};
const stack=()=>{let s='';for(let i=0;i<20;i++)s+=`<rect x="120" y="${80+i*7}" width="160" height="6" fill="${i%2?'#fff':'#f1f5f9'}" stroke="#94a3b8" stroke-width="1"/>`;
 s+=dim(310,80,310,220,'1.0 cm',K.amb,{dx:44})+T(200,60,'100 ورقة',{s:16});
 s+=card(40,236,400,52,K.grnL,K.grn)+T(240,269,'سمك الورقة = 1.0 cm ÷ 100 = 0.01 cm',{s:17,c:K.grn});return SV(s)};
const micrometer=()=>{let s=`<path d="M40 60 h40 v150 h-40z" fill="#64748b"/><rect x="80" y="120" width="40" height="30" fill="#cbd5e1"/><rect x="120" y="108" width="160" height="54" rx="4" fill="#e2e8f0" stroke="#475569" stroke-width="2"/>`;
 s+=tick(120,135,280,135,K.ink,2);for(let i=0;i<=5;i++){const x=130+i*28;if(i===5){s+=tick(x,135,x,118,K.ink,2)+T(x,112,'5',{s:11,ltr:1})+tick(x+14,135,x+14,146,K.ink,1.6);break}s+=tick(x,135,x,118,K.ink,2)+T(x,112,String(i),{s:11,ltr:1});s+=tick(x+14,135,x+14,146,K.ink,1.6)}
 s+=`<rect x="286" y="96" width="120" height="78" rx="6" fill="#94a3b8" stroke="#475569" stroke-width="2"/>`;for(let j=-3;j<=3;j++){const y=135+j*10;s+=tick(286,y,j%5?300:306,y,K.ink,1.6)}
 s+=T(320,139,'28',{s:12,c:K.pos,ltr:1})+tick(286,135,310,135,K.pos,2.4)+`<rect x="396" y="116" width="50" height="38" rx="5" fill="#64748b"/>`;
 s+=tag(110,238,'الرئيسي: 5.5 mm',K.ink,'#fff',13)+tag(240,238,'الكسري: 28 × 0.01',K.pos,K.posL,13)+tag(380,238,'القراءة 5.78 mm',K.grn,K.grnL,13);
 s+=T(240,286,'دورة كاملة = 50 قسمًا = 0.50 mm',{s:13,c:K.mute});return SV(s)};
const boxVol=()=>{let s=cube(120,110,150,'#e0f2fe','#0369a1');s+=dim(120,280,270,280,'l = 4 cm',K.amb,{dy:-8}).replace(/y1="280"/,'y1="280"');
 s=cube(110,100,150,'#e0f2fe','#0369a1')+dim(110,268,260,268,'4 cm',K.amb,{dy:24})+dim(90,100,90,250,'2 cm',K.amb,{dx:-36})+T(330,120,'3 cm',{s:17,c:K.amb,ltr:1,a:'start'});
 s+=card(330,150,140,90,K.grnL,K.grn)+T(400,186,'V = 4 × 3 × 2',{s:15,c:K.grn,ltr:1})+T(400,220,'= 24 cm³',{s:18,c:K.grn,ltr:1});return SV(s)};
const displacement=()=>{let s=cyl(90,40,70,200,.5,{lab:100})+T(125,280,'قبل: 50 mL',{s:14});
 s+=cyl(300,40,70,200,.7,{lab:100})+`<path d="M318 222 l14 -10 l16 6 l-4 14 l-20 4z" fill="#78716c"/>`+T(335,280,'بعد: 70 mL',{s:14});
 s+=`<g><path d="M218 70 l14 -10 l16 6 l-4 14 l-20 4z" fill="#78716c">${tr('translate','0 0;0 0;40 0',3)}</path></g>`+ARW(190,150,270,150,K.ink,3);
 s+=tag(240,30,'حجم الحجر = 70 − 50 = 20 cm³',K.grn,K.grnL,14);return SV(s)};
const meniscus=()=>{let s=`<rect x="170" y="70" width="140" height="190" fill="#7dd3fc" opacity=".7"/><path d="M170 70 q70 44 140 0 v-10 h-140z" fill="#fff"/><path d="M170 70 q70 44 140 0" fill="none" stroke="#0284c7" stroke-width="3"/>`;
 s+=`<path d="M170 30 V260 M310 30 V260" stroke="#475569" stroke-width="3"/>`;[54,92,130].forEach((y,i)=>s+=tick(170,y,200,y,'#475569',2)+T(206,y+5,['80','70','60'][i],{s:12,a:'start',ltr:1}));
 s+=eye(100,92)+W('M116,92 H240',K.grn,2).replace('/>',' stroke-dasharray="5 5"/>')+tag(390,96,'اقرأ عند أسفل التقعّر',K.grn,K.grnL,13);
 s+=tag(240,288,'1 mL = 1 cm³    1 L = 1000 cm³',K.ink,K.ambL,13);return SV(s)};

/* ===== 9-1-3 قياس الزمن ===== */
const stopwatches=()=>{let s=card(30,40,200,210)+clock(130,130,56,6)+T(130,228,'تناظرية: 0.1 s',{s:15});
 s+=card(250,40,200,210)+`<rect x="280" y="70" width="140" height="120" rx="30" fill="#e2e8f0" stroke="#475569" stroke-width="2"/>`+lcd(350,136,'12.47',110)+T(350,228,'رقمية: 0.01 s',{s:15});return SV(s)};
const reaction=()=>{let s=W('M50,150 H430',K.line,6)+`<circle cx="80" cy="150" r="12" fill="${K.grn}"/>`+T(80,124,'انطلاق',{s:14,c:K.grn});
 s+=`<circle cx="400" cy="150" r="12" fill="${K.pos}"/>`+T(400,124,'ضغط الزر',{s:14,c:K.pos})+`<circle r="9" fill="${K.amb}">${mv('M80,150 H400',2.5)}</circle>`;
 s+=dim(80,200,400,200,'0.2 s – 0.3 s',K.amb,{dy:30})+tag(240,70,'الدماغ يحتاج وقتًا ليرى ويقرر ويحرّك اليد',K.ink,K.ambL,13);return SV(s)};
const period=()=>{let s=pend(240,30,170,26,2.4);const b=240+170*Math.sin(26*Math.PI/180),yb=30+170*Math.cos(26*Math.PI/180);
 s+=`<circle cx="240" cy="200" r="5" fill="${K.mute}"/><circle cx="${f(480-b)}" cy="${f(yb)}" r="5" fill="${K.mute}"/><circle cx="${f(b)}" cy="${f(yb)}" r="5" fill="${K.mute}"/>`;
 s+=T(240,236,'١ المركز',{s:13,c:K.mute})+T(f(480-b-10),f(yb+30),'٢ جانب',{s:13,c:K.mute})+T(f(b+10),f(yb+30),'٣ الجانب الآخر',{s:13,c:K.mute})+tag(240,284,'ثم العودة إلى المركز = تأرجح كامل واحد',K.neg,K.negL,13);return SV(s)};
const manySwings=()=>{let s=pend(110,30,150,20,1.6)+card(220,50,240,200,K.grnL,K.grn)+T(340,92,'زمن 20 تأرجحًا',{s:16})+lcd(340,140,'32.0 s',120);
 s+=T(340,200,'T = 32.0 ÷ 20',{s:17,c:K.grn,ltr:1})+T(340,232,'= 1.60 s',{s:20,c:K.grn,w:800,ltr:1})+tag(110,270,'خطأ الاستجابة يتوزع على 20',K.ink,K.ambL,12);return SV(s)};
const lightGates=()=>{let s=floor(20,460,220)+gate(140,220,'بوابة ١')+gate(340,220,'بوابة ٢')+`<g>${carS(0,218,'#f59e0b').replace('translate(0 218)','translate(0 218)')}${mv('M40,0 H440',3)}</g>`;
 s+=W('M140,140 V100 H210 M340,140 V100 H270',K.ink,2)+lcd(240,82,'0.412 s',110)+tag(240,272,'المؤقّت يبدأ ويتوقف آليًا: لا زمن استجابة',K.grn,K.grnL,13);return SV(s.replace(`<g>${carS(0,218,'#f59e0b')}`,`<g>${carS(0,218,'#f59e0b')}`))};

/* ===== 9-2-1 السرعة ===== */
const speedMarks=()=>{let s=floor(20,460,200);for(let i=0;i<5;i++){const x=40+i*100;s+=tick(x,200,x,214,K.ink,2)+T(x,234,`${i*20} m`,{s:12,ltr:1})+T(x,258,`${i} s`,{s:12,c:K.neg,ltr:1})}
 s+=`<g>${carS(0,198)}${mv('M40,0 H440',4)}</g>`+tag(240,70,'يقطع 20 m في كل ثانية ⟵ السرعة 20 m/s',K.neg,K.negL,14);return SV(s)};
const avgSpeed=()=>{let s=W('M40,180 C120,80 200,260 300,160 S420,120 450,140',K.line,8)+`<circle cx="40" cy="180" r="10" fill="${K.grn}"/><circle cx="450" cy="140" r="10" fill="${K.pos}"/>`;
 s+=`<circle r="8" fill="${K.amb}">${mv('M40,180 C120,80 200,260 300,160 S420,120 450,140',5)}</circle>`+tag(160,70,'تسرع هنا',K.ink,'#fff',12)+tag(300,226,'تتوقف هنا',K.ink,'#fff',12);
 s+=card(60,246,360,48,K.grnL,K.grn)+T(240,277,'120 km ÷ 2 h = 60 km/h  (متوسط الرحلة كلها)',{s:15,c:K.grn});return SV(s)};
const twoGates=()=>{let s=floor(20,460,210)+gate(120,210)+gate(360,210)+dim(120,240,360,240,'d = 0.60 m',K.amb,{dy:26})+`<g>${carS(0,208,'#f59e0b')}${mv('M30,0 H450',3)}</g>`;
 s+=lcd(240,84,'0.30 s',110)+T(240,40,'v = 0.60 ÷ 0.30 = 2.0 m/s',{s:17,c:K.grn,ltr:1});return SV(s)};
const triangle=()=>{let s=`<path d="M240 20 L410 240 H70z" fill="${K.negL}" stroke="${K.neg}" stroke-width="3"/>`+tick(132,160,348,160,K.neg,3)+tick(240,160,240,240,K.neg,3);
 s+=T(240,130,'d',{s:46,c:K.neg,w:900,ltr:1,it:1})+T(176,218,'v',{s:40,w:900,ltr:1,it:1})+T(304,218,'t',{s:40,w:900,ltr:1,it:1});
 s+=tag(240,280,'غطِّ الكمية المطلوبة بإصبعك فتظهر علاقتها',K.ink,K.ambL,13);return SV(s)};
const units=()=>conversion('72','20','km/h','m/s')+'';
const unitsFig=()=>{let s=card(20,70,180,130)+T(110,140,'72',{s:46,c:K.ink,w:900,ltr:1})+T(110,180,'km/h',{s:16,ltr:1});
 s+=ARW(214,120,266,120,K.ink,4)+T(240,108,'÷ 3.6',{s:15,c:K.pos,ltr:1})+ARW(266,160,214,160,K.ink,4)+T(240,188,'× 3.6',{s:15,c:K.neg,ltr:1});
 s+=card(280,70,180,130,K.grnL,K.grn)+T(370,140,'20',{s:46,c:K.grn,w:900,ltr:1})+T(370,180,'m/s',{s:16,c:K.grn,ltr:1});
 s+=tag(240,250,'وحِّد الوحدات قبل التعويض في القانون',K.ink,K.ambL,14);return SV(s)};

/* ===== 9-2-2 منحنى المسافة-الزمن ===== */
const DT=(inner,o='')=>SV(graph(60,250,380,210,'الزمن s','المسافة m')+inner+o);
const dtAxes=()=>DT(W('M60,250 L400,70',K.neg,3.5)+dotOn('M60,250 L400,70',4)+tag(330,280,'الأفقي: الزمن',K.ink,'#fff',12)+tag(250,60,'الرأسي: المسافة',K.ink,'#fff',12));
const dtSlope=()=>DT(W('M60,250 L400,70',K.neg,3.5)+W('M160,197 H300 V123',K.amb,3)+T(230,220,'Δt = 4 s',{s:15,c:K.amb,ltr:1})+T(312,164,'Δd = 40 m',{s:15,c:K.amb,ltr:1,a:'start'})+tag(170,64,'الميل = 40 ÷ 4 = 10 m/s = السرعة',K.grn,K.grnL,13));
const dtTwo=()=>DT(W('M60,250 L260,50',K.pos,3.5)+W('M60,250 L430,160',K.neg,3.5)+dotOn('M60,250 L260,50',3,K.pos)+dotOn('M60,250 L430,160',3,K.neg)+tag(190,70,'ميل أشد: أسرع',K.pos,K.posL,13)+tag(380,136,'أبطأ',K.neg,K.negL,13));
const dtStop=()=>DT(W('M60,250 L180,140 H320 L420,60',K.neg,3.5)+dotOn('M60,250 L180,140 H320 L420,60',6)+tag(250,118,'خط أفقي: متوقف (السرعة صفر)',K.amb,K.ambL,13));
const dtCurve=()=>DT(W('M60,250 Q300,250 420,60',K.pos,3.5)+dotOn('M60,250 Q300,250 420,60',4,K.pos)+tag(230,110,'الميل يزداد ⟵ الجسم يتسارع',K.pos,K.posL,13));

/* ===== 9-2-3 فهم التسارع ===== */
const accelIdea=()=>{let s=floor(20,460,130)+floor(20,460,260);[60,150,260,400].forEach((x,i)=>{s+=`<g opacity="${.35+i*.2}">${carS(x,128)}</g>`+T(x,84,`${i*5} m/s`,{s:13,c:K.grn,ltr:1})});
 s+=tag(240,40,'تسارع: المسافات تكبر والسرعة تزيد',K.grn,K.grnL,13);[60,200,310,400].forEach((x,i)=>{s+=`<g opacity="${.35+i*.2}">${carS(x,258,'#f43f5e')}</g>`+T(x,214,`${15-i*5} m/s`,{s:13,c:K.pos,ltr:1})});
 s+=tag(240,176,'تباطؤ: المسافات تصغر والسرعة تقل',K.pos,K.posL,13);return SV(s)};
const VT=(inner)=>SV(graph(60,250,380,210,'الزمن s','السرعة m/s')+inner);
const vtShapes=()=>VT(W('M60,250 L170,130 H300 L420,250',K.neg,3.5)+tag(110,160,'تسارع',K.grn,K.grnL,12)+tag(235,110,'سرعة ثابتة',K.amb,K.ambL,12)+tag(380,160,'تباطؤ',K.pos,K.posL,12));
const vtSteep=()=>VT(W('M60,250 L200,60',K.pos,3.5)+W('M60,250 L420,170',K.neg,3.5)+tag(220,90,'تسارع أكبر',K.pos,K.posL,13)+tag(370,150,'تسارع أصغر',K.neg,K.negL,13));
const vtArea=()=>VT(`<path d="M60,250 L180,130 H360 V250z" fill="${K.ambL}" stroke="${K.amb}" stroke-width="2"/>`+W('M60,250 L180,130 H400',K.neg,3.5)+T(140,220,'½ × 4 × 20',{s:13,ltr:1})+T(270,200,'6 × 20',{s:14,ltr:1})+tag(240,40,'المساحة تحت المنحنى = المسافة = 40 + 120 = 160 m',K.grn,K.grnL,12));
const freeFall=()=>{let s='';const col=(x,r,lab)=>{let g='';[0,1,2,3].forEach(i=>{const y=40+26*i*i;g+=`<circle cx="${x}" cy="${f(y)}" r="${r}" fill="${i===3?'url(#gN)':'#bfdbfe'}" opacity="${i===3?1:.6}"/>`});return g+T(x,280,lab,{s:14})};
 s+=col(150,7,'كرة صغيرة')+col(290,12,'كرة كبيرة');[0,1,2,3].forEach(i=>{const y=40+26*i*i;s+=tick(170,y,270,y,K.line,1.4).replace('/>',' stroke-dasharray="3 4"/>')+T(360,y+5,`${(i/10).toFixed(1)} s`,{s:13,c:K.mute,ltr:1})});
 s+=tag(410,150,'g ≈ 10 m/s²',K.neg,K.negL,14);return SV(s)};

/* ===== 9-2-4 حساب السرعة والتسارع ===== */
const aCalc=()=>{let s=floor(20,460,150);[0,1,2,3,4].forEach(i=>{const x=50+i*96;s+=`<g opacity="${.4+i*.15}">${carS(x,148)}</g>`+lcd(x,206,`${i*5}`,54).replace('font-size="24"','font-size="18"')+T(x,250,`${i} s`,{s:12,c:K.mute,ltr:1})});
 s+=tag(240,40,'السرعة تزيد 5 m/s كل ثانية ⟵ a = 5 m/s²',K.grn,K.grnL,13)+T(240,284,'a = (20 − 0) ÷ 4 = 5 m/s²',{s:15,c:K.grn,ltr:1});return SV(s)};
const symbols=()=>{let s=floor(20,460,180)+`<g opacity=".5">${carS(80,178)}</g>`+carS(400,178)+tag(80,120,'u',K.neg,K.negL,18)+tag(400,120,'v',K.pos,K.posL,18);
 s+=ARW(130,90,350,90,K.amb,3)+T(240,76,'t',{s:22,c:K.amb,w:800,ltr:1,it:1})+[['u','السرعة الابتدائية',120,230],['v','السرعة النهائية',360,230],['t','الزمن',120,270],['a','التسارع',360,270]].map(([k,t,x,y])=>T(x+60,y,t,{s:14,a:'end'})+T(x+76,y,k,{s:18,c:K.neg,w:800,ltr:1,it:1})).join('');return SV(s)};
const aSlope=()=>VT(W('M60,230 L400,70',K.neg,3.5)+W('M120,202 H320 V108',K.amb,3)+T(220,224,'t = 4 s',{s:14,c:K.amb,ltr:1})+T(330,160,'v − u = 8 m/s',{s:14,c:K.amb,ltr:1,a:'start'})+tag(180,60,'الميل = 8 ÷ 4 = 2 m/s² = التسارع',K.grn,K.grnL,13));
const aConst=()=>{let s=graph(40,250,180,190,'t','v')+W('M40,250 L210,80',K.neg,3)+T(130,286,'مستقيم: تسارع ثابت',{s:13,c:K.neg});
 s+=graph(270,250,180,190,'t','v')+W('M270,250 Q300,90 450,70',K.pos,3)+T(360,286,'منحنٍ: تسارع متغير',{s:13,c:K.pos});return SV(s)};
const velocity=()=>{let s=`<circle cx="400" cy="80" r="44" fill="#fff" stroke="${K.line}" stroke-width="2"/>`+ARW(400,110,400,46,K.pos,3)+T(400,40,'N',{s:14,c:K.pos,ltr:1})+T(400,136,'S',{s:12,c:K.mute,ltr:1});
 s+=`<g transform="translate(180 170)"><path d="M0 -70 q8 10 8 40 v70 l40 24 v12 l-40 -10 v20 l14 10 v8 l-22 -6 l-22 6 v-8 l14 -10 v-20 l-40 10 v-12 l40 -24 v-70 q0 -30 8 -40z" fill="#94a3b8" stroke="#475569" stroke-width="2"/></g>`;
 s+=ARW(240,240,240,60,K.neg,5)+tag(320,180,'200 m/s نحو الشمال',K.neg,K.negL,14)+tag(240,284,'السرعة المتجهة = المقدار + الاتجاه',K.ink,K.ambL,13);return SV(s)};
const fromRest=()=>{let s=floor(20,460,200)+`<rect x="60" y="60" width="36" height="96" rx="8" fill="#1e293b"/><circle cx="78" cy="82" r="10" fill="#475569"/><circle cx="78" cy="108" r="10" fill="#475569"/><circle cx="78" cy="134" r="10" fill="${K.grn}">${an('opacity','.4;1;.4',1)}</circle>`;
 s+=`<g>${carS(0,198)}${tr('translate','140 0;140 0;420 0',3,' keyTimes="0;.3;1" calcMode="spline" keySplines="0 0 1 1;.5 0 1 1"')}</g>`;
 s+=tag(300,90,'«بدأ من السكون» ⟵ u = 0',K.grn,K.grnL,15);return SV(s)};

/* ===== 9-3-1 الكتلة والوزن ===== */
const massSame2=()=>{let s=card(20,40,210,220,'#eff6ff','#60a5fa')+card(250,40,210,220,'#f1f5f9','#94a3b8')+T(125,74,'على الأرض',{s:16})+T(355,74,'على القمر',{s:16});
 s+=box(85,120,80,70,'6 kg','#fde68a','#a16207')+box(315,120,80,70,'6 kg','#fde68a','#a16207');s+=tag(240,284,'الكتلة نفسها: كمية المادة لا تتغير بتغير المكان',K.grn,K.grnL,13);return SV(s)};
const weightDown=()=>{let s=`<circle cx="240" cy="380" r="230" fill="#60a5fa"/><path d="M60 230 q80 -30 150 -10 q90 20 200 -16" fill="#86efac"/>`+person(240,170,'#f97316',1.2);
 s+=FA(240,180,240,262,'',K.pos,5)+tag(370,140,'الوزن W بالنيوتن N',K.pos,K.posL,14)+T(240,30,'قوة الجاذبية تشد الجسم نحو مركز الأرض',{s:15,c:K.mute});return SV(s)};
const gField=()=>{let s=`<rect x="60" y="20" width="360" height="10" rx="4" fill="#475569"/>`+spring(140,30,70)+mass(140,100,'1 kg')+FA(140,140,140,200,'10 N',K.pos,4,{d:20})+spring(330,30,130)+mass(330,160,'2 kg')+FA(330,200,330,270,'20 N',K.pos,4,{d:16});
 s+=tag(240,250,'g = 10 N/kg',K.neg,K.negL,16);return SV(s)};
const planets=()=>{let s='';const P=[['القمر',1.6,'#cbd5e1'],['المريخ',3.7,'#f97316'],['الأرض',10,'#60a5fa'],['المشتري',25,'#d6a36b']];
 P.forEach(([n,g,c],i)=>{const x=50+i*108,h=g*8;s+=`<rect x="${x}" y="${f(230-h)}" width="64" height="${f(h)}" rx="8" fill="${c}"/>`+T(x+32,f(222-h),`${g} N/kg`,{s:12,ltr:1})+T(x+32,256,n,{s:14})+T(x+32,280,`${Math.round(60*g)} N`,{s:12,c:K.pos,ltr:1})});
 s+=T(240,30,'وزن طالب كتلته 60 kg على كل جرم:',{s:14,c:K.mute});return SV(s)};
const beamBal=()=>{let s=`<path d="M220 270 h40 l-8 -150 h-24z" fill="#64748b"/><g>${tr('rotate','4 240 120;0 240 120;4 240 120',4)}${W('M80,120 H400','#475569',6)}`;
 s+=W('M100,120 L80,180 M100,120 L120,180 M380,120 L360,180 M380,120 L400,180','#94a3b8',2)+`<path d="M70 180 h60 q-30 20 -60 0z M350 180 h60 q-30 20 -60 0z" fill="#94a3b8"/>`;
 s+=`<rect x="84" y="150" width="32" height="30" rx="4" fill="${K.cuL}" stroke="${K.cu}" stroke-width="2"/><rect x="366" y="154" width="28" height="26" rx="3" fill="#64748b"/></g>`+T(240,108,'▲',{s:14,ltr:1});
 s+=T(100,230,'الجسم',{s:14})+T(380,230,'كتلة معيارية',{s:14})+tag(240,40,'الاتزان ⟵ تساوي الكتلتين',K.grn,K.grnL,14);return SV(s)};
const springBal=()=>{let s=`<rect x="200" y="20" width="80" height="200" rx="12" fill="#f1f5f9" stroke="#475569" stroke-width="2.5"/>`;for(let i=0;i<=10;i++){const y=40+i*16;s+=tick(250,y,i%5?262:270,y,K.ink,1.6);if(i%5===0)s+=T(276,y+4,`${i} N`,{s:11,a:'start',ltr:1})}
 s+=spring(230,30,90,8,10)+tick(220,120,246,120,K.pos,3)+W('M230,220 V240',K.ink,2)+box(205,240,50,40,'','#fde68a','#a16207');
 s+=ARW(160,120,214,120,K.pos,3)+T(110,124,'القراءة 5 N',{s:15,c:K.pos})+tag(380,140,'يقيس الوزن بالنيوتن',K.neg,K.negL,14);return SV(s)};

/* ===== 9-4-1 الكثافة ===== */
const sameVol=()=>{let s='';[['خشب','#d6a36b','#92400e','0.6 g'],['ألومنيوم','#cbd5e1','#475569','2.7 g'],['رصاص','#64748b','#1e293b','11.3 g']].forEach(([n,c,st,m],i)=>{const x=50+i*150;s+=cube(x,90,80,c,st)+T(x+54,210,n,{s:15})+T(x+54,238,m,{s:15,c:K.pos,ltr:1})});
 s+=T(240,40,'مكعبات حجم كل منها 1 cm³',{s:15,c:K.mute})+tag(240,282,'الكثافة ρ = الكتلة ÷ الحجم',K.neg,K.negL,14);return SV(s)};
const densUnits=()=>{let s=card(20,70,180,130)+T(110,140,'1.0',{s:46,w:900,ltr:1})+T(110,180,'g/cm³',{s:16,ltr:1})+T(240,140,'=',{s:40,c:K.ink,ltr:1});
 s+=card(280,70,180,130,K.grnL,K.grn)+T(370,140,'1000',{s:42,c:K.grn,w:900,ltr:1})+T(370,180,'kg/m³',{s:16,c:K.grn,ltr:1})+tag(240,250,'كثافة الماء',K.neg,K.negL,15);return SV(s)};
const states3=()=>{let s='';const b=(x,lab,val,fn)=>{let g=card(x,40,140,150);g+=fn(x);return g+T(x+70,220,lab,{s:15})+T(x+70,248,val,{s:12,c:K.mute,ltr:1})};
 const grid=(x,gap,j=0)=>{let g='';for(let r=0;r<5;r++)for(let c=0;c<5;c++)g+=`<circle cx="${x+26+c*gap+(j?(r*7+c*3)%9-4:0)}" cy="${72+r*gap*.9+(j?(r*5+c*7)%9-4:0)}" r="10" fill="url(#gN)"/>`;return g};
 s+=b(20,'صلب','7800 kg/m³',x=>grid(x,22));s+=b(170,'سائل','1000 kg/m³',x=>grid(x,23,1));
 s+=b(320,'غاز','1.2 kg/m³',x=>[[30,40],[100,70],[60,120],[115,150],[25,160]].map(([dx,dy],i)=>`<circle cx="${x+dx}" cy="${dy+10}" r="10" fill="url(#gN)">${tr('translate',`0 0;${i%2?12:-12} ${i%3?10:-10};0 0`,2+i*.4)}</circle>`).join(''));
 s+=tag(240,286,'الجسيمات المتباعدة في الغاز ⟵ كثافة صغيرة جدًا',K.ink,K.ambL,12);return SV(s)};
const floatSink=()=>{let s=`<rect x="40" y="120" width="400" height="160" fill="#7dd3fc" opacity=".6"/>`+W('M40,120 H440','#0284c7',3);
 s+=`<g>${tr('translate','0 0;0 4;0 0',3)}<path d="M80 114 h70 l10 70 h-90z" fill="#e0f2fe" stroke="#38bdf8" stroke-width="2"/></g>`+T(115,104,'جليد 920',{s:13});
 s+=`<g>${tr('translate','0 0;0 4;0 0',2.6)}<rect x="210" y="100" width="50" height="26" rx="6" fill="#d6a36b"/></g>`+T(235,90,'فلين 240',{s:13});
 s+=`<g><path d="M350 140 l20 -12 l26 8 l-4 20 l-30 6z" fill="#78716c">${tr('translate','0 0;0 110;0 110',4)}</path></g>`+T(372,108,'حجر 2600',{s:13});
 s+=T(250,240,'ماء 1000',{s:14,c:'#0369a1'})+tag(240,30,'الأقل كثافة من الماء يطفو، والأكبر يغوص',K.ink,K.ambL,13)+T(240,62,'الكثافات بوحدة kg/m³',{s:12,c:K.mute});return SV(s)};
const liquidDens=()=>{let s=scale(130,230,'0.0 g')+cyl(100,40,60,180,0,{lab:100})+T(130,296,'١ اضبط الصفر',{s:13});
 s+=scale(350,230,'80.0 g')+cyl(320,40,60,180,.5,{lab:100})+T(350,296,'٢ أضف 100 mL',{s:13}).replace('100 mL','السائل');
 s+=tag(240,30,'ρ = 80 g ÷ 100 cm³ = 0.80 g/cm³',K.grn,K.grnL,13);return SV(s)};
const irregDens=()=>{let s=scale(110,220,'54.0 g')+`<path d="M86 212 l20 -16 l30 8 l-6 10z" fill="#78716c"/>`+T(110,290,'الكتلة بالميزان',{s:13});
 s+=cyl(320,40,64,170,.6,{lab:100})+`<path d="M336 192 l14 -10 l16 6 l-4 12 l-20 4z" fill="#78716c"/>`+T(352,290,'الحجم بالإزاحة: 20 cm³',{s:13});
 s+=tag(240,30,'ρ = 54 ÷ 20 = 2.7 g/cm³',K.grn,K.grnL,14);return SV(s)};

D['9-1-1']={img:null,figs:[sameMetre,accuracy,siUnits,gps,numUnit],
 recap:[['🌍','وحدات موحّدة دوليًا'],['🎯','الدقة: القرب من القيمة الحقيقية'],['📏','SI: المتر والثانية والكيلوغرام'],['🔢','قيمة عددية + وحدة']]};
D['9-1-2']={img:null,figs:[rulerUse,stack,micrometer,boxVol,displacement,meniscus],
 eq:[{f:'V = l × w × h',parts:[['l , w , h','الطول والعرض والارتفاع','cm'],['V','الحجم','cm³']]},{f:'V = V₂ − V₁',parts:[['V₁','القراءة قبل غمر الجسم','mL'],['V₂','القراءة بعد غمره','mL']]}],
 recap:[['📏','العين عمودية والطرف عند الصفر'],['📚','قِس كثيرًا ثم اقسم'],['🔩','الميكرومتر: رئيسي + كسري'],['🪨','الحجم غير المنتظم بالإزاحة']]};
D['9-1-3']={img:null,figs:[stopwatches,reaction,period,manySwings,lightGates],
 eq:[{f:'T = t / n',parts:[['T','الزمن الدوري','s'],['t','زمن التأرجحات كلها','s'],['n','عدد التأرجحات','—']]}],
 recap:[['⏱️','رقمية إلى 0.01 s'],['🧠','زمن الاستجابة 0.2 s – 0.3 s'],['🔁','T = زمن تأرجح كامل'],['🚦','البوابات الضوئية أدق']]};
D['9-2-1']={img:null,figs:[speedMarks,avgSpeed,twoGates,triangle,unitsFig],
 eq:[{f:'v = d / t',parts:[['v','السرعة','m/s'],['d','المسافة','m'],['t','الزمن','s']]}],
 recap:[['🚗','السرعة = المسافة ÷ الزمن'],['📊','المتوسطة: الكلية ÷ الكلي'],['🚦','بوابتان ومسافة معلومة'],['🔄','km/h ÷ 3.6 = m/s']]};
D['9-2-2']={img:null,figs:[dtAxes,dtSlope,dtTwo,dtStop,dtCurve],
 eq:[{f:'v = Δd / Δt',parts:[['Δd','التغير في المسافة','m'],['Δt','التغير في الزمن','s']]}],
 recap:[['📈','الميل = السرعة'],['⚡','الميل الأشد أسرع'],['➖','الأفقي: متوقف'],['⤴️','المنحني المتزايد: يتسارع']]};
D['9-2-3']={img:null,figs:[accelIdea,vtShapes,vtSteep,vtArea,freeFall],
 recap:[['🚀','التسارع: تغيّر السرعة'],['📈','الميل الموجب تسارع، والسالب تباطؤ'],['🟧','المساحة تحت المنحنى = المسافة'],['🌍','g ≈ 10 m/s² لكل الكتل']]};
D['9-2-4']={img:null,figs:[aCalc,symbols,aSlope,aConst,velocity,fromRest],
 eq:[{f:'a = (v − u) / t',parts:[['a','التسارع','m/s²'],['u','السرعة الابتدائية','m/s'],['v','السرعة النهائية','m/s'],['t','الزمن','s']]}],
 recap:[['➗','a = التغير في السرعة ÷ الزمن'],['📈','التسارع = ميل السرعة-الزمن'],['🧭','المتجهة: مقدار واتجاه'],['🚦','من السكون: u = 0']]};
D['9-3-1']={img:null,figs:[massSame2,weightDown,gField,planets,beamBal,springBal],
 eq:[{f:'W = m × g',parts:[['W','الوزن','N'],['m','الكتلة','kg'],['g','شدة مجال الجاذبية','N/kg']]}],
 recap:[['⚖️','الكتلة: كمية المادة (kg)'],['⬇️','الوزن: قوة الجاذبية (N)'],['🪐','g يتغير من كوكب لآخر'],['🔩','الميزان الزنبركي يقيس الوزن']]};
D['9-4-1']={img:null,figs:[sameVol,densUnits,states3,floatSink,liquidDens,irregDens],
 eq:[{f:'ρ = m / V',parts:[['ρ','الكثافة','kg/m³ أو g/cm³'],['m','الكتلة','kg أو g'],['V','الحجم','m³ أو cm³']]}],
 recap:[['🧊','ρ = m ÷ V'],['💧','الماء 1000 kg/m³'],['🛟','الأقل كثافة يطفو'],['🪨','غير المنتظم: ميزان وإزاحة']]};

})();
})();
