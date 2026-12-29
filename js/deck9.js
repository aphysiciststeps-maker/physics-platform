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

/* ===== أدوات الوحدات ٥–٧ ===== */
const RN=s=>{let k=s;return()=>(k=(k*9301+49297)%233280)/233280};
/* جسيمات: solid صلب يهتز، liquid سائل ينزلق، gas غاز حر */
const parts=(x,y,w,h,mode,o={})=>{const r=o.r||9,c=o.c||'url(#gN)',R=RN(o.seed||7),fast=o.fast||1;let s='';
 if(mode==='gas'){const n=o.n||7;for(let i=0;i<n;i++){let d='M'+f(x+r+R()*(w-2*r))+','+f(y+r+R()*(h-2*r));for(let j=0;j<4;j++)d+=' L'+f(x+r+R()*(w-2*r))+','+f(y+r+R()*(h-2*r));d+=' Z';s+=`<circle r="${r}" fill="${c}">${mv(d,f((3+R()*2)/fast))}</circle>`}return s}
 const g=mode==='solid'?2*r+2:2*r+6,cols=Math.floor((w-4)/g),rows=Math.floor((h-4)/g),ox=x+(w-cols*g)/2+g/2,oy=y+h-rows*g+g/2-2;
 for(let i=0;i<rows;i++)for(let j=0;j<cols;j++){if(mode==='liquid'&&R()<.12)continue;const cx=ox+j*g+(mode==='liquid'?R()*6-3:0),cy=oy+i*g+(mode==='liquid'?R()*6-3:0),a=mode==='solid'?(o.amp||1.6):6;
  s+=`<circle cx="${f(cx)}" cy="${f(cy)}" r="${r}" fill="${c}">${tr('translate',`0 0;${f(a*(R()-.5)*2)} ${f(a*(R()-.5)*2)};0 0`,f(mode==='solid'?(.25+R()*.2)/fast:2+R()*1.5))}</circle>`}return s};
const jar=(x,y,w,h,lab)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="#f8fafc" stroke="#475569" stroke-width="2.5"/>`+(lab?T(x+w/2,y+h+24,lab,{s:15}):'');
const flame=(x,y,sc=1)=>`<g transform="translate(${x} ${y}) scale(${sc})"><path d="M0 0 q-16 -14 -6 -34 q4 10 10 4 q-2 -14 8 -22 q6 22 10 30 q4 14 -8 22z" fill="#f97316">${an('opacity','.75;1;.75',.6)}</path><path d="M3 -2 q-8 -8 -2 -18 q4 8 8 2 q6 10 -6 16z" fill="#fde047"/></g>`;
/* ميزان حرارة: lev من 0 إلى 1 */
const thermo=(x,top,h,lev,o={})=>{const c=o.c||K.pos,yl=top+h-lev*h;let s=`<rect x="${x-9}" y="${top-6}" width="18" height="${h+12}" rx="9" fill="#fff" stroke="#475569" stroke-width="2"/><circle cx="${x}" cy="${top+h+18}" r="16" fill="${c}" stroke="#475569" stroke-width="2"/><rect x="${x-4}" y="${f(yl)}" width="8" height="${f(top+h+6-yl)}" fill="${c}"${o.anim?'':''}/>`;
 (o.marks||[]).forEach(([v,t])=>{const Y=top+h-v*h;s+=tick(x+9,Y,x+20,Y,K.ink,1.8)+T(x+26,Y+5,t,{s:12,a:'start',ltr:1})});return s};
const beaker=(x,y,w,h,lev,fill='#7dd3fc')=>`<rect x="${x}" y="${y+h-lev*h}" width="${w}" height="${lev*h}" fill="${fill}" opacity=".7"/><path d="M${x} ${y} V${y+h} H${x+w} V${y}" fill="none" stroke="#475569" stroke-width="3"/>`;
const rangeBars=(hi)=>{const X=v=>f(80+(v+150)*0.62),rows=[['الزئبق',-39,350,'#94a3b8'],['الكحول',-114,78,K.pos]];let s=W(`M${X(-150)},240 H${X(400)}`,K.ink,2);
 [-100,0,100,200,300].forEach(v=>s+=tick(X(v),234,X(v),246,K.ink,2)+T(X(v),266,v+' °C',{s:11,ltr:1}));
 rows.forEach(([n,a,b,c],i)=>{const y=70+i*80,on=i===hi;s+=`<rect x="${X(a)}" y="${y}" width="${f(X(b)-X(a))}" height="36" rx="10" fill="${c}" opacity="${on?1:.3}"/>`+T(f(X(a)-8),y+24,String(a),{s:13,ltr:1,a:'end',c:on?K.ink:K.mute})+T(f(+X(b)+8),y+24,String(b),{s:13,ltr:1,a:'start',c:on?K.ink:K.mute})+T(f((+X(a)+ +X(b))/2),y-8,n,{s:15,c:on?K.ink:K.mute})});return s};

/* ===== 9-5-1 حالات المادة ===== */
const shapes3=()=>{let s=floor(20,460,236);s+=`<rect x="50" y="150" width="90" height="86" rx="6" fill="#93c5fd" stroke="#1d4ed8" stroke-width="2"/>`+T(95,270,'صلب: شكله ثابت',{s:13});
 s+=`<path d="M190 120 v116 h100 v-116" fill="none" stroke="#475569" stroke-width="3"/><rect x="192" y="176" width="96" height="58" fill="#7dd3fc" opacity=".8"/>`+T(240,270,'سائل: يأخذ شكل الوعاء',{s:13});
 s+=jar(340,110,110,126)+parts(342,112,106,122,'gas',{n:7,r:7,seed:3})+T(395,270,'غاز: يملأ الوعاء',{s:13});return SV(s)};
const changes=()=>{let s='';[['صلب',80,'solid'],['سائل',240,'liquid'],['غاز',400,'gas']].forEach(([n,x,m],i)=>{s+=jar(x-55,105,110,90)+parts(x-53,107,106,86,m,{r:7,n:6,seed:i+2})+T(x,222,n,{s:16})});
 const cv=(x1,x2,up,lab,c)=>W(`M${x1},${up?96:232} Q${(x1+x2)/2},${up?40:288} ${x2},${up?96:232}`,c,3)+ARW((x1+x2)/2+(x2>x1?20:-20),up?68:260,(x1+x2)/2+(x2>x1?34:-34),up?70:258,c,3)+T((x1+x2)/2,up?50:290,lab,{s:13,c});
 s+=cv(100,220,1,'انصهار',K.pos)+cv(260,380,1,'تبخّر',K.pos)+cv(220,100,0,'تجمّد',K.neg)+cv(380,260,0,'تكثّف',K.neg);return SV(s)};
const HC='M60,250 L130,200 H190 L270,110 H400 L430,80';
const heatCurve=(marks)=>{let s=graph(60,250,380,210,'الزمن','درجة الحرارة °C')+W(HC,K.pos,3.5)+dotOn(HC,6,K.neg);
 s+=T(52,204,marks?'0':'',{s:12,a:'end',ltr:1})+T(52,114,marks?'100':'',{s:12,a:'end',ltr:1});return s};
const mpbp=()=>SV(heatCurve(1)+tag(160,184,'درجة الانصهار',K.neg,K.negL,12)+tag(335,94,'درجة الغليان',K.pos,K.posL,12)+tag(250,282,'صلب ← سائل ← غاز (عند ضغط ثابت)',K.ink,K.ambL,12));
const plateau=()=>SV(heatCurve(1)+`<rect x="130" y="190" width="60" height="20" fill="${K.amb}" opacity=".35"/><rect x="270" y="100" width="130" height="20" fill="${K.amb}" opacity=".35"/>`+tag(250,40,'خطّان أفقيان: التسخين مستمر والحرارة ثابتة',K.amb,K.ambL,13)+'');
const waterPts=()=>SV(heatCurve(1)+dim(130,226,190,226,'قصير',K.neg,{dy:20,s:13})+dim(270,140,400,140,'أطول',K.pos,{dy:24,s:13})+tag(160,60,'الماء النقي: ينصهر 0 °C ويغلي 100 °C',K.ink,K.ambL,12)+T(335,180,'الغليان يحتاج طاقة أكبر',{s:13,c:K.pos}));
const salty=()=>{let s=card(30,30,200,240)+card(250,30,200,240,K.ambL,K.amb)+T(130,62,'ماء نقي',{s:16})+T(350,62,'ماء مالح',{s:16});
 s+=thermo(130,86,130,.82,{marks:[[.82,'100 °C'],[.15,'0 °C']]})+thermo(350,86,130,.88,{marks:[[.88,'> 100 °C'],[.1,'< 0 °C']]});
 return SV(s+tag(240,292,'الملح يرفع درجة الغليان ويخفض درجة التجمد',K.ink,'#fff',12))};

/* ===== 9-5-2 نموذج الحركة الجزيئية ===== */
const kmModel=()=>SV(jar(60,40,360,200)+parts(62,42,356,196,'gas',{n:12,r:9,seed:11})+tag(240,282,'جسيمات صغيرة جدًا في حركة عشوائية مستمرة',K.neg,K.negL,13));
const three=()=>{let s='';[['صلب','تهتز في مواقعها','solid'],['سائل','تنزلق متقاربة','liquid'],['غاز','متباعدة وحرة','gas']].forEach(([n,d,m],i)=>{const x=20+i*153;s+=jar(x,40,140,160)+parts(x+2,42,136,156,m,{r:9,n:6,seed:i+5})+T(x+70,230,n,{s:16})+T(x+70,256,d,{s:12,c:K.mute})});return SV(s)};
const evaporate=()=>{let s=beaker(140,120,200,150,.6)+parts(142,182,196,86,'liquid',{r:7,seed:9});
 [0,1,2].forEach(i=>s+=`<circle r="7" fill="url(#gN)">${mv(`M${190+i*50},182 q${i%2?20:-20},-60 ${i*10},-150`,3,i)}</circle>`);
 s+=thermo(420,90,120,.25,{marks:[[.25,'25 °C']]})+tag(240,40,'تبخّر من السطح عند درجة أقل من الغليان',K.neg,K.negL,13);return SV(s)};
const sweat=()=>{let s=`<path d="M20 230 q220 -40 440 0 v70 h-440z" fill="#f2c9a0"/>`;[[120,206],[240,196],[360,206]].forEach(([x,y])=>s+=`<path d="M${x} ${y-24} q-14 18 0 24 q14 -6 0 -24z" fill="#7dd3fc"/>`);
 [0,1,2,3].forEach(i=>s+=`<circle r="6" fill="${K.pos}">${mv(`M${100+i*90},190 l${i%2?30:-20},-160`,1.6,i*.4)}</circle>`);
 s+=tag(140,60,'الأسرع تغادر',K.pos,K.posL,13)+tag(350,140,'المتبقية أبطأ ⟵ يبرد الجلد',K.neg,K.negL,13);return SV(s)};
const brownian=()=>{let s=jar(40,30,400,220);const R=RN(5);let d='M240,140';for(let i=0;i<14;i++)d+=` L${f(140+R()*200)},${f(70+R()*140)}`;
 s+=W(d,K.amb,1.5).replace('/>',' stroke-dasharray="4 4"/>')+`<circle r="16" fill="#64748b">${mv(d+' Z',9)}</circle>`+parts(42,32,396,216,'gas',{n:16,r:4,c:'#93c5fd',seed:8,fast:3});
 s+=tag(240,284,'حبيبة دخان تتحرك عشوائيًا بسبب اصطدام جسيمات الهواء غير المرئية',K.ink,K.ambL,12);return SV(s)};

/* ===== 9-5-3 القوى بين الجسيمات ===== */
const bonds=()=>{let s='';const box=(x,lab,d,st,gap)=>{let g=jar(x,40,140,160);const P=[];for(let i=0;i<3;i++)for(let j=0;j<3;j++)P.push([x+30+j*gap+(st?(i*7+j*3)%(gap>40?20:1):(i*13+j*7)%22-6),70+i*gap+(st?(i*3+j*5)%(gap>40?20:1):(i*5+j*11)%26-6)]);
  P.forEach(([a,b],k)=>P.forEach(([c,e],m)=>{if(m>k&&Math.hypot(a-c,b-e)<gap*1.1&&st)g+=W(`M${a},${b} L${c},${e}`,K.amb,st==='s'?4:2).replace('/>',st==='s'?'/>':' stroke-dasharray="4 4"/>')}));
  P.forEach(([a,b])=>g+=`<circle cx="${a}" cy="${b}" r="10" fill="url(#gN)"/>`);return g+T(x+70,230,lab,{s:16})+T(x+70,256,d,{s:12,c:K.mute})};
 s+=box(20,'صلب','تجاذب قوي','s',40)+box(173,'سائل','أضعف قليلًا','w',42)+box(326,'غاز','مهمل تقريبًا','',38);return SV(s)};
const breakBonds=()=>{let s=heatCurve(1)+`<rect x="270" y="100" width="130" height="20" fill="${K.amb}" opacity=".35"/>`;
 s+=tag(330,170,'الطاقة تفكّ الروابط',K.amb,K.ambL,13)+tag(330,200,'لا تزيد السرعة ⟵ الحرارة ثابتة',K.ink,'#fff',12);return SV(s)};
const boilEvap=()=>{let s=beaker(50,80,160,150,.75)+flame(130,290,1);[0,1,2,3,4].forEach(i=>s+=`<circle r="${5+i%3*2}" fill="#fff" stroke="#0284c7">${mv(`M${70+i*28},228 V118`,1.4+i*.2,i*.3)}</circle>`);
 s+=T(130,60,'غليان: في كل السائل، 100 °C',{s:13,c:K.pos});s+=beaker(270,80,160,150,.75)+[0,1].map(i=>`<circle r="6" fill="url(#gN)">${mv(`M${310+i*60},118 l${i?10:-10},-80`,2.4,i)}</circle>`).join('')+T(350,60,'تبخّر: من السطح، أي درجة',{s:13,c:K.neg});return SV(s)};
const evapRate=()=>useTiles([['🌡️','حرارة أعلى'],['↔️','سطح أوسع'],['🌬️','تيار هواء']],'ثلاثة عوامل تزيد معدل التبخّر');
const condense=()=>{let s=`<path d="M190 60 h100 l-10 200 h-80z" fill="#e0f2fe" stroke="#475569" stroke-width="2.5"/>`+T(240,170,'ماء بارد',{s:14,c:'#0369a1'});
 [[186,110],[184,150],[182,190],[296,120],[294,170],[292,210]].forEach(([x,y],i)=>s+=`<circle cx="${x}" cy="${y}" r="6" fill="#7dd3fc" stroke="#0284c7"><animate attributeName="r" values="0;6;6" dur="4s" begin="${i*.4}s" repeatCount="indefinite"/></circle>`);
 [0,1,2,3].forEach(i=>s+=`<circle r="7" fill="url(#gN)">${mv(`M${i<2?40:440},${80+i*50} L${i<2?180:300},${110+i*30}`,3/(1+i*.1),i*.5)}</circle>`);
 s+=tag(240,286,'الجسيمات تبطؤ عند السطح البارد فتتلاصق: تكثّف',K.neg,K.negL,13);return SV(s)};

/* ===== 9-5-4 الغازات ===== */
const pressure=()=>{let s=jar(80,40,320,200)+parts(82,42,316,196,'gas',{n:9,r:9,seed:21,fast:1.6});
 [[80,90],[400,170],[200,40],[300,240],[80,200]].forEach(([x,y],i)=>s+=`<circle cx="${x}" cy="${y}" r="10" fill="none" stroke="${K.pos}" stroke-width="3"><animate attributeName="r" values="2;14" dur="1s" begin="${i*.35}s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;0" dur="1s" begin="${i*.35}s" repeatCount="indefinite"/></circle>`);
 return SV(s+tag(240,282,'كل اصطدام بالجدار دفعة صغيرة ⟵ ضغط الغاز',K.pos,K.posL,13))};
const gauge=(x,y,v,c)=>`<circle cx="${x}" cy="${y}" r="30" fill="#fff" stroke="#475569" stroke-width="2.5"/>`+arc(x,y,22,Math.PI*.8,Math.PI*2.2,'#e2e8f0',3).replace(/<g>.*$/,'')+ARW(x,y,x+22*Math.cos(Math.PI*(.9+v*1.2)),y+22*Math.sin(Math.PI*(.9+v*1.2)),c,3);
const hotGas=()=>{let s=jar(40,60,170,150,'بارد: أبطأ')+parts(42,62,166,146,'gas',{n:6,r:8,c:'#60a5fa',seed:4})+gauge(125,30,.25,K.neg);
 s+=jar(270,60,170,150,'ساخن: أسرع وأقوى')+parts(272,62,166,146,'gas',{n:6,r:8,c:'url(#gP)',seed:4,fast:3})+gauge(355,30,.8,K.pos)+flame(355,280,.6);return SV(s)};
const piston=(x,w,h,lab,n,seed)=>`<rect x="${x}" y="${250-h}" width="${w}" height="${h}" fill="#f8fafc"/><path d="M${x} 60 V250 H${x+w} V60" fill="none" stroke="#475569" stroke-width="3"/><rect x="${x+2}" y="${238-h}" width="${w-4}" height="12" fill="#64748b"/><rect x="${x+w/2-5}" y="40" width="10" height="${198-h}" fill="#94a3b8"/>`+parts(x+2,250-h,w-4,h-2,'gas',{n,r:7,seed})+T(x+w/2,280,lab,{s:15,ltr:1});
const halfV=()=>SV(piston(70,130,170,'V , p',7,6)+piston(280,130,85,'V/2 , 2p',7,6)+ARW(212,150,268,150,K.ink,4)+T(240,30,'نصف الحجم ⟵ ضعف الضغط (والحرارة ثابتة)',{s:14,c:K.neg}));
const doubleN=()=>{let s=jar(40,50,170,160,'عدد N')+parts(42,52,166,156,'gas',{n:5,r:8,seed:2})+jar(270,50,170,160,'عدد 2N')+parts(272,52,166,156,'gas',{n:10,r:8,seed:2});
 return SV(s+tag(240,280,'الكتلة × 2   الكثافة × 2   الضغط × 2',K.grn,K.grnL,14))};
const speed500=()=>{let s=`<circle r="14" fill="url(#gN)">${mv('M40,110 H440',1.2)}</circle>`+W('M40,110 H440',K.line,2).replace('/>',' stroke-dasharray="6 6"/>')+tag(240,60,'جسيم هواء ≈ 500 m/s',K.neg,K.negL,15);
 s+=`<g transform="translate(240 200)"><path d="M-80 0 h140 q20 0 30 10 q-10 10 -30 10 h-140z M-10 0 l-30 -36 h16 l40 36z M-10 20 l-30 30 h16 l40 -30z" fill="#94a3b8"/></g>`+T(240,268,'طائرة ركاب ≈ 250 m/s',{s:14,c:K.mute});return SV(s)};
const aerosol=()=>{let s=`<rect x="190" y="70" width="100" height="160" rx="18" fill="#e2e8f0" stroke="#475569" stroke-width="3"/><rect x="225" y="46" width="30" height="24" rx="4" fill="#64748b"/>`+parts(196,80,88,144,'gas',{n:6,r:7,c:'url(#gP)',seed:9,fast:3});
 s+=flame(240,290,1.1)+`<path d="M380 60 l40 70 h-80z" fill="#fde047" stroke="#a16207" stroke-width="3"/>`+T(380,120,'!',{s:30,c:'#a16207',w:900,ltr:1})+tag(380,170,'الضغط يزداد',K.pos,K.posL,13)+tag(380,206,'قد تنفجر',K.pos,K.posL,13);return SV(s)};

/* ===== 9-6-1 التمدد الحراري ===== */
const ballRing=()=>{let s='';[[120,'بارد: تمر',0,'#94a3b8'],[360,'ساخنة: لا تمر',1,'#f97316']].forEach(([x,lab,hot,c])=>{s+=`<rect x="${x-70}" y="150" width="140" height="10" fill="#475569"/><circle cx="${x}" cy="155" r="38" fill="none" stroke="#475569" stroke-width="8"/>`;
  s+=`<circle cx="${x}" cy="${hot?100:155}" r="${hot?40:32}" fill="${c}">${hot?'':tr('translate','0 -80;0 0;0 0;0 -80',4)}</circle>`+T(x,240,lab,{s:15,c:hot?K.pos:K.ink})+ok(x,276,!hot)});return SV(s)};
const spread=()=>{let s=jar(30,50,200,170,'بارد')+parts(32,52,196,166,'solid',{r:10,amp:1,seed:2})+jar(250,40,220,190,'ساخن')+parts(252,42,216,186,'solid',{r:10,amp:4,seed:2,fast:.8});
 s=s.replace(/(<rect x="250"[^>]*>)/,'$1');return SV(s+tag(240,286,'الجسيمات لا تكبر: تهتز أكثر وتتباعد',K.ink,K.ambL,13))};
const expandBars=()=>{let s='';[['الغازات',200,'#a5b4fc'],['السوائل',90,'#7dd3fc'],['الصلبة',30,'#cbd5e1']].forEach(([n,w,c],i)=>{const y=60+i*70;s+=`<rect x="80" y="${y}" width="140" height="40" rx="8" fill="${c}" opacity=".45"/><rect x="80" y="${y}" width="${140+w}" height="40" rx="8" fill="${c}"><animate attributeName="width" values="140;${140+w};${140+w};140" dur="4s" repeatCount="indefinite"/></rect>`+T(460,y+26,n,{s:15,a:'end'})});
 return SV(s+tag(240,280,'لنفس الارتفاع في درجة الحرارة: الغاز أكثر تمددًا',K.ink,K.ambL,13))};
const bimetal=()=>{let s=`<rect x="40" y="70" width="360" height="12" fill="#f59e0b"/><rect x="40" y="82" width="360" height="12" fill="#94a3b8"/>`+T(420,80,'نحاس أصفر',{s:12,a:'start'})+T(420,98,'حديد',{s:12,a:'start'})+T(40,56,'بارد: مستقيم',{s:14,a:'start'});
 s+=`<path d="M40 170 Q220 170 380 250" stroke="#f59e0b" stroke-width="12" fill="none"/><path d="M40 182 Q215 182 372 260" stroke="#94a3b8" stroke-width="12" fill="none"/>`+flame(200,290,.8)+T(40,156,'ساخن: يتقوّس',{s:14,a:'start',c:K.pos})+tag(380,180,'الأكثر تمددًا في الخارج',K.amb,K.ambL,12);
 return SV(s)};
const apps=()=>{let s=card(20,30,210,230)+card(250,30,210,230);s+=`<rect x="50" y="110" width="150" height="20" fill="#94a3b8"/><rect x="50" y="130" width="150" height="20" fill="#cbd5e1"/><rect x="117" y="96" width="16" height="70" rx="3" fill="#f97316"/><rect x="108" y="92" width="34" height="10" rx="4" fill="#f97316"/>`+T(125,206,'مسمار يُركَّب ساخنًا',{s:13})+T(125,232,'فيبرد وينكمش فيشدّ',{s:12,c:K.mute});
 s+=`<rect x="320" y="120" width="70" height="90" rx="10" fill="#e0f2fe" stroke="#475569" stroke-width="2"/><rect x="314" y="104" width="82" height="20" rx="5" fill="#94a3b8"/>`+[0,1,2].map(i=>`<circle r="4" fill="#f97316">${mv(`M${330+i*20},70 V102`,1,i*.3)}</circle>`).join('')+T(355,236,'ماء ساخن على الغطاء',{s:13})+T(355,256,'فيتمدد ويُفتح',{s:12,c:K.mute});return SV(s)};
const bridge=()=>{let s=`<path d="M20 160 h200 v20 h-200z M260 160 h200 v20 h-200z" fill="#94a3b8"/><path d="M20 180 v100 M460 180 v100" stroke="#64748b" stroke-width="16"/><rect x="200" y="180" width="80" height="100" fill="#cbd5e1"/>`;
 s+=`<rect x="220" y="160" width="40" height="20" fill="#fde68a"><animate attributeName="width" values="40;14;40" dur="4s" repeatCount="indefinite"/><animate attributeName="x" values="220;233;220" dur="4s" repeatCount="indefinite"/></rect>`;
 s+=ARW(240,120,240,156,K.amb,3)+tag(240,104,'فاصل تمدد',K.amb,K.ambL,14)+T(120,220,'صيفًا يتمدد',{s:13,c:K.pos})+T(360,220,'شتاءً ينكمش',{s:13,c:K.neg})+tag(240,40,'زجاج البيركس قليل التمدد فلا يتهشّم',K.ink,'#fff',12);return SV(s)};

/* ===== 9-7-1 درجة الحرارة ===== */
const tempNotSize=()=>{let s=beaker(50,120,90,110,.8,'#fca5a5')+parts(52,144,86,84,'liquid',{r:6,c:'url(#gP)',seed:3})+T(95,262,'كوب 80 °C',{s:14,c:K.pos});
 s+=beaker(200,80,250,150,.8,'#bfdbfe')+parts(202,112,246,116,'liquid',{r:6,seed:4})+T(325,262,'حوض كبير 40 °C',{s:14,c:K.neg});
 return SV(s+tag(240,40,'الحرارة = متوسط طاقة حركة الجسيمات، لا حجم الجسم',K.ink,K.ambL,12))};
const props=()=>tiles4([['🌡️','حجم سائل'],['📏','طول مادة صلبة'],['Ω','مقاومة سلك'],['V','جهد بين فلزين']],'خصائص تتغير بتغير درجة الحرارة');
const sensitivity=()=>{let s=thermo(150,40,190,.55,{})+thermo(330,40,190,.55,{});for(let i=0;i<=4;i++){s+=tick(159,170-i*8,170,170-i*8,K.ink,1.4)+tick(339,170-i*24,350,170-i*24,K.ink,1.4)}
 s+=T(150,290,'علامات متقاربة',{s:13,c:K.mute})+T(330,290,'متباعدة: أكثر حساسية',{s:13,c:K.grn})+T(225,80,'1 °C',{s:14,ltr:1,c:K.amb});return SV(s)};
const rangeFig=()=>SV(thermo(200,40,200,.5,{marks:[[0,'−10 °C'],[1,'110 °C']]})+dim(300,40,300,240,'المدى = 120 °C',K.amb,{dx:60,s:14})+T(200,292,'',{}));
const linear=()=>{let s=graph(70,250,360,210,'درجة الحرارة °C','الخاصية')+W('M70,250 L410,70',K.neg,3.5)+pts([[138,214],[206,178],[274,142],[342,106]]);
 [138,206,274,342].forEach(x=>s+=tick(x,250,x,258,K.ink,2));return SV(s+tag(220,60,'خط مستقيم: تدريج متساوي التباعد',K.grn,K.grnL,13))};
const fixedPts=()=>{let s=beaker(40,110,130,120,.75,'#e0f2fe')+[0,1,2,3].map(i=>`<rect x="${52+i*28}" y="${150+i%2*20}" width="22" height="18" rx="4" fill="#fff" stroke="#93c5fd"/>`).join('')+T(105,262,'جليد ينصهر: 0 °C',{s:13});
 s+=beaker(310,110,130,120,.75)+[0,1,2].map(i=>`<circle r="5" fill="#fff" stroke="#0284c7">${mv(`M${335+i*35},226 V140`,1.3,i*.3)}</circle>`).join('')+T(375,262,'ماء يغلي: 100 °C',{s:13});
 s+=thermo(240,40,170,.6,{marks:[[0,'0'],[1,'100']]})+tag(240,286,'بينهما 100 قسم متساوٍ',K.ink,K.ambL,12);return SV(s)};

/* ===== 9-7-2 تصميم ميزان حرارة ===== */
const mercury=()=>SV(rangeBars(0)+tag(240,30,'الزئبق: تمدد منتظم (خطي) ومدى واسع',K.ink,K.ambL,13));
const alcohol=()=>SV(rangeBars(1)+tag(240,30,'الكحول: أكثر حساسية ويقيس البرد الشديد، لكنه يغلي عند 78 °C',K.pos,K.posL,12));
const moreSens=()=>{let s='';const tl=(x,lab,w,b)=>card(x,30,140,240)+`<rect x="${x+70-w/2-4}" y="60" width="${w+8}" height="130" rx="4" fill="#fff" stroke="#475569" stroke-width="2"/><rect x="${x+70-w/2}" y="110" width="${w}" height="${80+b}" fill="${K.pos}"/><circle cx="${x+70}" cy="${200+b}" r="${12+b}" fill="${K.pos}" stroke="#475569" stroke-width="2"/>`+T(x+70,256,lab,{s:13});
 s+=tl(20,'أنبوبة أضيق',3,0)+tl(170,'مستودع أكبر',8,8)+tl(320,'سائل أكثر تمددًا',8,0);return SV(s)};
const thermocouple=()=>{let s=W('M100,200 L240,80 L380,200',K.cu,5)+W('M100,200 Q240,250 380,200','#64748b',5)+`<circle cx="100" cy="200" r="9" fill="${K.ink}"/><circle cx="380" cy="200" r="9" fill="${K.ink}"/>`;
 s=W('M100,200 H380',K.cu,5)+W('M100,200 Q100,80 200,80 M380,200 Q380,80 280,80','#64748b',5)+`<circle cx="100" cy="200" r="9" fill="${K.ink}"/><circle cx="380" cy="200" r="9" fill="${K.ink}"/>`+meter(240,80,'V',K.neg);
 s+=flame(100,262,.8)+T(100,290,'نقطة ساخنة',{s:13,c:K.pos})+`<rect x="350" y="214" width="60" height="40" rx="8" fill="#e0f2fe" stroke="#7dd3fc"/>`+T(380,290,'نقطة باردة',{s:13,c:K.neg});
 s+=T(240,40,'فرق حرارة أكبر ⟵ جهد أكبر',{s:15,c:K.grn});return SV(s)};
const tcPros=()=>{let s=card(20,30,200,230)+`<circle cx="120" cy="110" r="6" fill="${K.ink}"/>`+W('M120,110 L60,180 M120,110 L180,180',K.cu,3)+T(120,212,'صغير: يستجيب بسرعة',{s:13})+T(120,238,'يقيس أكثر من 1000 °C',{s:13,c:K.pos});
 s+=graph(270,240,180,180,'°C','V')+W('M270,240 Q380,236 450,80',K.amb,3)+T(360,286,'مقياسه غير خطي',{s:13,c:K.amb});return SV(s)};
const tcUses=()=>useTiles([['🔥','أفران الغاز'],['🚿','سخانات الغاز'],['🌡️','موازين إلكترونية']],'استخدامات المزدوج الحراري');

D['9-5-1']={img:null,figs:[shapes3,changes,mpbp,plateau,waterPts,salty],recap:[['🧊','ثلاث حالات للمادة'],['🔄','انصهار وتجمّد وتبخّر وتكثّف'],['➖','الحرارة ثابتة أثناء تغيّر الحالة'],['🧂','الملح يرفع درجة الغليان']]};
D['9-5-2']={img:null,figs:[kmModel,three,evaporate,sweat,brownian],recap:[['⚛️','جسيمات في حركة عشوائية'],['🧊','صلب يهتز، وسائل ينزلق، وغاز حر'],['💧','التبخّر من السطح يبرّد'],['💨','الحركة البراونية دليل على الجسيمات']]};
D['9-5-3']={img:null,figs:[bonds,breakBonds,boilEvap,evapRate,condense],recap:[['🔗','التجاذب أقوى في الصلب'],['🔥','طاقة تغيّر الحالة تفكّ الروابط'],['🫧','الغليان في كل السائل'],['🌬️','الحرارة والمساحة والهواء تسرّع التبخّر']]};
D['9-5-4']={img:null,figs:[pressure,hotGas,halfV,doubleN,speed500,aerosol],recap:[['💥','الضغط من الاصطدامات بالجدران'],['🔥','تسخين ⟵ ضغط أكبر'],['🗜️','نصف الحجم ⟵ ضعف الضغط'],['⚠️','لا تسخّن البخّاخ']]};
D['9-6-1']={img:null,figs:[ballRing,spread,expandBars,bimetal,apps,bridge],recap:[['↔️','التسخين يزيد الحجم'],['⚛️','الجسيمات تتباعد ولا تكبر'],['〰️','الشريط الثنائي يتقوّس'],['🌉','فواصل التمدد في الجسور']]};
D['9-7-1']={img:null,figs:[tempNotSize,props,sensitivity,rangeFig,linear,fixedPts],recap:[['🌡️','الحرارة = متوسط طاقة الحركة'],['🔍','الحساسية: علامات متباعدة'],['📏','المدى: أعلى − أدنى'],['🧊','النقطتان الثابتتان 0 و 100']]};
D['9-7-2']={img:null,figs:[mercury,alcohol,moreSens,thermocouple,tcPros,tcUses],recap:[['🪙','الزئبق: خطي ومدى واسع'],['🍷','الكحول: حساس وللبرد الشديد'],['🔬','أنبوبة ضيقة تزيد الحساسية'],['⚡','المزدوج الحراري: سريع ولحرارة عالية']]};

/* ===== أدوات الوحدتين ٨–٩ ===== */
const tiles6=(items,foot)=>{let s='';items.forEach(([ic,t],i)=>{const x=20+(i%3)*150,y=20+Math.floor(i/3)*124;s+=card(x,y,140,112)+T(x+70,y+58,ic,{s:36,ltr:1})+T(x+70,y+96,t,{s:13})});return SV(s+(foot?tag(240,288,foot,K.ink,K.ambL,12):''))};
/* مخطط انتقال الطاقة: المصدر يمينًا والمخرجات يسارًا، وعرض السهم يتناسب مع المقدار */
const flowD=(icon,src,outs,foot)=>{let s=card(320,90,140,120,K.ambL,K.amb)+T(390,140,icon,{s:36,ltr:1})+T(390,186,src,{s:15,c:'#92400e'});const n=outs.length,tot=outs.reduce((a,o)=>a+(o[2]||1),0);
 outs.forEach(([t,sub,w=1,c=K.neg],i)=>{const y=150+(i-(n-1)/2)*Math.min(62,240/n),sw=Math.max(4,30*w/tot*n/1.6);s+=`<path d="M320 150 C260 150 250 ${f(y)} 190 ${f(y)}" fill="none" stroke="${c}" stroke-opacity=".35" stroke-width="${f(sw)}"/>`+ARW(250,f((150+y)/2+(y-150)*.25),186,f(y),c,2.5)+card(20,f(y-22),164,44,'#fff',c+'88')+T(102,f(y+(sub?-1:6)),t,{s:14,c})+(sub?T(102,f(y+16),sub,{s:11,c:K.mute}):'')});
 return SV(s+(foot?tag(240,290,foot,K.ink,'#fff',12):''))};
const sankey=(inT,outs,foot)=>{const tot=outs.reduce((a,o)=>a+o[1],0),H=150;let s=`<rect x="360" y="${150-H/2}" width="100" height="${H}" rx="8" fill="${K.amb}"/>`+T(410,150,inT,{s:16,c:'#fff',ltr:1})+T(410,150+H/2+22,'الداخلة',{s:13});
 let y0=150-H/2,gap=14,yy=150-(H+gap*(outs.length-1))/2;outs.forEach(([t,v,c],i)=>{const h=H*v/tot;s+=`<path d="M360 ${f(y0)} C260 ${f(y0)} 250 ${f(yy)} 170 ${f(yy)} V${f(yy+h)} C250 ${f(yy+h)} 260 ${f(y0+h)} 360 ${f(y0+h)}z" fill="${c}" opacity=".75"/>`+T(160,f(yy+h/2+5),t,{s:13,a:'end',c});y0+=h;yy+=h+gap});return SV(s+(foot?tag(240,290,foot,K.ink,K.ambL,12):''))};
const stairs=(x,y,n=5,st=22)=>{let d=`M${x},${y}`;for(let i=0;i<n;i++)d+=` v${-st} h${st*1.6}`;return `<path d="${d} V${y}z" fill="#e2e8f0" stroke="#94a3b8" stroke-width="2"/>`};
const swapBars=(x,y,la='',lb='')=>`<rect x="${x}" y="${y-110}" width="34" height="110" rx="6" fill="#f1f5f9"/><rect x="${x}" width="34" rx="6" fill="${K.neg}"><animate attributeName="height" values="110;0;110" dur="3s" repeatCount="indefinite"/><animate attributeName="y" values="${y-110};${y};${y-110}" dur="3s" repeatCount="indefinite"/></rect><rect x="${x+46}" y="${y-110}" width="34" height="110" rx="6" fill="#f1f5f9"/><rect x="${x+46}" width="34" rx="6" fill="${K.pos}"><animate attributeName="height" values="0;110;0" dur="3s" repeatCount="indefinite"/><animate attributeName="y" values="${y};${y-110};${y}" dur="3s" repeatCount="indefinite"/></rect>`+T(x+17,y+20,la,{s:12,ltr:1})+T(x+63,y+20,lb,{s:12,ltr:1});
const crane=(x,load,lab,d)=>`<rect x="${x}" y="40" width="12" height="220" fill="#f59e0b"/><rect x="${x}" y="40" width="130" height="10" fill="#f59e0b"/>`+`<g>${tr('translate','0 120;0 0;0 120',d)}<line x1="${x+110}" y1="50" x2="${x+110}" y2="110" stroke="${K.ink}" stroke-width="2"/>${box(x+110-load/2,110,load,30,'','#94a3b8','#475569')}</g>`+T(x+70,286,lab,{s:13});
const IR=(x,y,n,len,c=K.pos,a0=0,r0=30)=>Array.from({length:n},(_,i)=>{const a=a0+i*2*Math.PI/n,x1=x+Math.cos(a)*r0,y1=y+Math.sin(a)*r0;return `<g opacity=".85">${wave(0,0,len,c,5,14).replace('<path',`<path transform="translate(${f(x1)} ${f(y1)}) rotate(${f(a*180/Math.PI)})"`)}</g>`}).join('');

/* ===== 9-8-1 التغيرات في الطاقة ===== */
const energyJ=()=>{let s=floor(40,440,240)+person(160,238,'#0ea5e9')+`<g>${tr('translate','0 0;0 -60;0 0',3)}${box(230,180,70,56,'','#fde68a','#a16207')}</g>`+ARW(320,220,320,140,K.grn,4);
 return SV(s+tag(330,60,'الطاقة: المقدرة على بذل شغل',K.neg,K.negL,14)+tag(330,100,'وحدتها الجول J',K.ink,K.ambL,14))};
const stores=()=>tiles6([['🏃','الحركة'],['⛰️','وضع الجاذبية'],['🔋','الكيميائية'],['🌀','المرونية'],['☢️','النووية'],['🔥','الحرارية']],'طاقات مخزّنة');
const transfers=()=>tiles4([['⚡','كهربائية'],['💡','ضوئية'],['🔊','صوتية'],['♨️','حرارية من الساخن للبارد']],'طاقات منتقلة');
const ways=()=>tiles4([['💪','بواسطة القوة'],['🔥','بالتسخين'],['〰️','بالموجات'],['🔌','بالكهرباء']],'أربع طرق لنقل الطاقة');
const running=()=>flowD('🏃','كيميائية (العضلات)',[['طاقة حركة','',1,K.grn],['طاقة حرارية','الجسم يسخن',1,K.pos]]);

/* ===== 9-8-2 تطبيقات ===== */
const storeSwap=()=>SV(swapBars(160,230,'','')+T(177,256,'الأول',{s:13})+T(223,256,'الثاني',{s:13})+tag(240,40,'ما ينقص من الأول يزداد في الثاني',K.ink,K.ambL,13));
const rocket=()=>flowD('🚀','وضع كيميائية',[['حركة'],['وضع الجاذبية'],['حرارية','',1,K.pos],['ضوئية','',1,K.amb],['صوتية','',1,K.mute]]);
const lampF=()=>flowD('💡','كهربائية',[['ضوئية','مفيدة',1,K.grn],['حرارية','غير مرغوبة',3,K.pos]],'معظم طاقة المصباح التقليدي تضيع حرارة');
const dryer=()=>flowD('💨','كهربائية',[['حرارية','',2,K.pos],['حركة (المروحة)','',1,K.grn],['صوتية','',.5,K.mute]]);
const turbine=()=>{let s=`<rect x="236" y="120" width="8" height="160" fill="#cbd5e1"/><g>${tr('rotate','0 240 120;360 240 120',3)}${[0,120,240].map(a=>`<path d="M240 120 l-7 -80 q7 -10 14 0z" fill="#e2e8f0" stroke="#94a3b8" transform="rotate(${a} 240 120)"/>`).join('')}</g><circle cx="240" cy="120" r="9" fill="#64748b"/>`;
 [0,1,2].forEach(i=>s+=`<g opacity=".7">${wave(20,80+i*40,140,'#7dd3fc',5,20)}</g>`);s+=tag(90,40,'حركة الهواء',K.neg,K.negL,12)+tag(240,24,'حركة الشفرات',K.amb,K.ambL,12)+tag(390,200,'كهربائية ⚡',K.grn,K.grnL,13)+ARW(300,170,350,190,K.grn,3);return SV(s)};

/* ===== 9-8-3 حفظ الطاقة ===== */
const conserve2=()=>sankey('100 J',[['مفيدة 60 J',60,K.grn],['مهدورة 40 J',40,K.pos]],'الداخلة = المفيدة + المهدورة');
const rampSwap=()=>{let s=`<path d="M40 70 Q160 250 300 250 H440" fill="none" stroke="#94a3b8" stroke-width="6"/><circle r="14" fill="url(#gN)">${mv('M40,56 Q160,236 300,236 H440',3)}</circle>`;
 s=`<path d="M30 60 Q120 250 230 250" fill="none" stroke="#94a3b8" stroke-width="6"/><circle r="14" fill="url(#gN)"><animateMotion dur="3s" repeatCount="indefinite" keyPoints="0;1;0" keyTimes="0;.5;1" calcMode="linear" path="M30,46 Q120,236 230,236"/></circle>`;
 s+=`<g transform="translate(0 0)">${swapBars(300,230,'G.P.E.','K.E.').replace(/values="110;0;110"/g,'values="110;0;110"')}</g>`+T(400,70,'المجموع ثابت',{s:15,c:K.grn});return SV(s+tag(240,286,'لا تفنى ولا تُستحدث: تنتقل من مخزن إلى آخر',K.ink,K.ambL,12))};
const wasteHeat=()=>{let s=carS(240,200,'#0ea5e9').replace('translate(240 200)','translate(240 200) scale(2.4)')+floor(20,460,218);
 [0,1,2,3].forEach(i=>s+=`<path d="M${150+i*60} 110 q-10 -15 0 -30 q10 -15 0 -30" fill="none" stroke="${K.pos}" stroke-width="3" stroke-linecap="round">${an('opacity','0;1;0',2,` begin="${i*.4}s"`)}</path>`);
 return SV(s+tag(240,30,'المهدورة تنتقل إلى المحيط حرارةً ولا تفنى',K.pos,K.posL,13))};
const carSankey=()=>sankey('80 kJ',[['حرارة المحرك 50 kJ',50,K.pos],['الاحتكاك الداخلي 10 kJ',10,K.amb],['مقاومة الهواء 20 kJ',20,K.neg]],'كل ثانية: 80 = 50 + 10 + 20');
const kJ=()=>conversion('1 kJ','1000 J','كيلوجول','جول');

/* ===== 9-8-4 حسابات الطاقة ===== */
const gpeLift=()=>{let s=floor(40,440,250)+`<g>${tr('translate','0 0;0 -120;0 -120;0 0',4)}${box(120,190,80,60,'5 kg','#fde68a','#a16207')}</g>`+dim(240,130,240,250,'h = 2 m',K.amb,{dx:-44});
 s+=card(300,70,160,120,K.grnL,K.grn)+T(380,108,'G.P.E. = m g h',{s:15,c:K.grn,ltr:1})+T(380,140,'= 5 × 10 × 2',{s:15,c:K.grn,ltr:1})+T(380,172,'= 100 J',{s:20,c:K.grn,w:800,ltr:1});return SV(s)};
const vertical=()=>{let s=`<path d="M60 250 L380 250 L380 70z" fill="#e2e8f0" stroke="#94a3b8" stroke-width="2"/>`+T(200,148,'طول المنحدر 5 m',{s:14,c:K.mute})+ok(150,190,0);
 s+=dim(410,250,410,70,'h = 3 m',K.grn,{dx:30})+ok(450,140,1)+box(340,56,40,30,'','#fde68a','#a16207');return SV(s+tag(220,40,'نستخدم الارتفاع الرأسي فقط',K.grn,K.grnL,14))};
const keFig=()=>{let s=floor(20,460,200)+`<g>${carS(0,198)}${mv('M40,0 H440',3)}</g>`+tag(240,120,'v = 10 m/s',K.neg,K.negL,14);
 s+=card(80,226,320,64,K.grnL,K.grn)+T(240,254,'K.E. = ½ × 1000 × 10²',{s:15,c:K.grn,ltr:1})+T(240,280,'= 50 000 J',{s:16,c:K.grn,w:800,ltr:1});return SV(s+T(240,40,'سيارة كتلتها 1000 kg',{s:14,c:K.mute}))};
const squares=()=>{let s='';[['v',1],['2v',4],['3v',9]].forEach(([l,k],i)=>{const x=90+i*120,h=k*22;s+=`<rect x="${x}" y="${240-h}" width="60" height="${h}" rx="8" fill="${K.pos}" opacity="${.5+i*.25}"/>`+T(x+30,232-h,`× ${k}`,{s:16,c:K.pos,ltr:1})+T(x+30,266,l,{s:16,ltr:1,it:1})});
 return SV(s+T(240,290,'السرعة',{s:13,c:K.mute})+tag(240,24,'السرعة وحدها مربّعة',K.ink,K.ambL,13))};
const fallSwap=()=>{let s=`<circle cx="120" r="16" fill="url(#gN)"><animate attributeName="cy" values="40;250;40" dur="3s" repeatCount="indefinite" keyTimes="0;.5;1" calcMode="spline" keySplines=".5 0 1 1;0 0 .5 1"/></circle>`+floor(60,180,266)+dim(40,40,40,250,'5 m',K.amb,{dx:-30});
 s+=swapBars(230,230,'G.P.E.','K.E.')+card(340,80,130,110,K.grnL,K.grn)+T(405,114,'m g h = ½ m v²',{s:12,c:K.grn,ltr:1})+T(405,144,'10 × 5 = ½ v²',{s:12,c:K.grn,ltr:1})+T(405,174,'v = 10 m/s',{s:15,c:K.grn,w:800,ltr:1});return SV(s)};

/* ===== 9-8-5 القدرة ===== */
const powerRate=()=>{let s=card(150,60,180,160,K.ambL,K.amb)+T(240,130,'P',{s:60,c:'#92400e',w:900,ltr:1,it:1})+T(240,190,'جول في كل ثانية',{s:15,c:'#92400e'});
 [0,1,2].forEach(i=>s+=`<circle r="8" fill="${K.amb}">${mv('M330,140 H460',1,i*.33)}</circle>`);return SV(s+tag(240,270,'القدرة: معدل نقل الطاقة',K.ink,'#fff',14))};
const climb=()=>{let s='';[[20,'10 s','قدرة أصغر',K.neg],[250,'5 s','قدرة أكبر',K.pos]].forEach(([x,t,l,c],i)=>{s+=stairs(x+20,240,5,30)+person(x+60+i*0,236,c,.8).replace(`translate(${x+60} 236)`,`translate(${x+60} 236)`);
  s+=`<g>${tr('translate',`0 0;${5*48} -150;${5*48} -150`,i?2.5:5)}${person(x+30,236,c,.7)}</g>`.replace(person(x+60,236,c,.8),'')+T(x+110,280,`${t}: ${l}`,{s:14,c})});
 s=stairs(40,240,5,30)+stairs(270,240,5,30);[[40,'10 s',K.neg,5],[270,'5 s',K.pos,2.5]].forEach(([x,t,c,d])=>s+=`<g>${tr('translate',`0 0;192 -150;192 -150`,d,' keyTimes="0;.8;1"')}${person(x+10,240,c,.7)}</g>`+T(x+100,282,t,{s:15,c,ltr:1}));
 return SV(s+tag(240,26,'الطاقة نفسها في زمن أقصر ⟵ قدرة أكبر',K.ink,K.ambL,13))};
const lifter=()=>tiles4([['🏋️','جسم أثقل'],['⏱️','في الزمن نفسه'],['🏋️','الجسم نفسه'],['⚡','بسرعة أكبر']],'طريقتان لزيادة قدرتك');
const cranes=()=>SV(crane(40,50,'رافعة عادية',4)+crane(270,80,'أقوى: حمل أكبر وأسرع',2));
const lamp60=()=>{let s=lampS(160,140,1,40)+tag(160,240,'60 W',K.amb,K.ambL,20);s+=card(260,80,190,120,K.grnL,K.grn)+T(355,124,'60 J',{s:28,c:K.grn,w:800,ltr:1})+T(355,170,'في كل ثانية',{s:15,c:K.grn});return SV(s+ARW(210,140,252,140,K.grn,3))};

/* ===== 9-8-6 حساب القدرة ===== */
const wattDef=()=>conversion('1 W','1 J/s','واط','جول في الثانية');
const wattLadder=()=>ladder([['1 W','J/s'],['1 kW','1000 W'],['1 MW','10⁶ W']]);
const liftCalc=()=>{let s=crane(20,60,'',4)+T(110,286,'200 kg ، 10 m ، 20 s',{s:13,ltr:1});s+=card(220,60,240,170,K.grnL,K.grn)+T(340,96,'ΔE = m g h = 200 × 10 × 10',{s:13,c:K.grn,ltr:1})+T(340,124,'= 20 000 J',{s:15,c:K.grn,ltr:1})+T(340,170,'P = 20 000 ÷ 20',{s:15,c:K.grn,ltr:1})+T(340,204,'= 1000 W',{s:20,c:K.grn,w:800,ltr:1});return SV(s)};
const accCalc=()=>{let s=floor(20,460,120)+`<g>${carS(0,118)}${mv('M40,0 H440',3)}</g>`+T(240,40,'1000 kg من السكون إلى 20 m/s في 10 s',{s:14,c:K.mute});
 s+=card(60,150,360,130,K.grnL,K.grn)+T(240,184,'ΔK.E. = ½ × 1000 × 20² = 200 000 J',{s:14,c:K.grn,ltr:1})+T(240,220,'P = 200 000 ÷ 10',{s:15,c:K.grn,ltr:1})+T(240,256,'= 20 000 W = 20 kW',{s:18,c:K.grn,w:800,ltr:1});return SV(s)};
const myPower=()=>{let s=stairs(30,250,6,30)+`<g>${tr('translate','0 0;230 -180;230 -180',4,' keyTimes="0;.8;1"')}${person(40,250,'#f97316',.7)}</g>`+dim(345,250,345,70,'3 m',K.amb,{dx:-22});
 s+=card(380,60,90,190,K.grnL,K.grn)+T(425,92,'W = 500 N',{s:11,c:K.grn,ltr:1})+T(425,120,'h = 3 m',{s:11,c:K.grn,ltr:1})+T(425,148,'t = 6 s',{s:11,c:K.grn,ltr:1})+T(425,190,'P =',{s:13,c:K.grn,ltr:1})+T(425,222,'250 W',{s:17,c:K.grn,w:800,ltr:1});return SV(s)};

/* ===== 9-9-1 التوصيل ===== */
const condRod=()=>{let s=`<defs><linearGradient id="gHot" x1="0" x2="1"><stop offset="0" stop-color="#ef4444"/><stop offset="1" stop-color="#94a3b8"><animate attributeName="offset" values=".05;1;.05" dur="6s" repeatCount="indefinite"/></stop></linearGradient></defs><rect x="60" y="110" width="380" height="40" rx="8" fill="url(#gHot)"/>`+flame(80,210,1.3);
 for(let i=0;i<10;i++)s+=`<circle cx="${80+i*38}" cy="130" r="9" fill="#fff" opacity=".85">${tr('translate',`0 0;${f(3-i*.25)} ${f(2-i*.18)};0 0`,.3)}</circle>`;
 return SV(s+ARW(140,80,400,80,K.pos,4)+T(270,60,'الطاقة تنتقل من الساخن إلى البارد',{s:14,c:K.pos})+tag(300,250,'المادة نفسها لا تتحرك',K.ink,K.ambL,13))};
const condList=()=>{let s=card(20,30,210,220,K.grnL,K.grn)+T(125,64,'موصلات جيدة',{s:16,c:K.grn});['نحاس','فضة','ألومنيوم'].forEach((t,i)=>s+=T(125,110+i*40,t,{s:15}));
 s+=card(250,30,210,220,K.ambL,K.amb)+T(355,64,'موصلات رديئة (عوازل)',{s:15,c:'#92400e'});['خشب، بلاستيك','بوليسترين، صوف زجاجي','الهواء والماء'].forEach((t,i)=>s+=T(355,110+i*40,t,{s:14}));return SV(s)};
const vibrate=()=>{let s=flame(40,210,1)+W('M60,140 H440',K.amb,2).replace('/>',' stroke-dasharray="4 6"/>');for(let i=0;i<9;i++)s+=`<circle cx="${70+i*46}" cy="140" r="15" fill="url(#gZ)">${tr('translate',`0 0;${f(8-i*.7)} 0;0 0`,.5,` begin="${f(i*.25)}s"`)}</circle>`;
 return SV(s+tag(240,60,'اللافلزات: كل ذرة تدفع جارتها (بطيء)',K.amb,K.ambL,13))};
const freeEl=()=>{let s=`<rect x="40" y="60" width="400" height="160" rx="14" fill="#fff7ed" stroke="${K.cuL}" stroke-width="2"/>`+flame(40,280,.9);for(let r=0;r<3;r++)for(let c=0;c<7;c++)s+=`<circle cx="${80+c*54}" cy="${100+r*50}" r="13" fill="${K.cuL}"/>`;
 [0,1,2,3,4].forEach(i=>s+=`<circle r="6" fill="${K.neg}">${mv(`M60,${80+i*30} L420,${200-i*25} L80,${130+i*10}z`,1.6,i*.3)}</circle>`);return SV(s+tag(240,36,'الفلزات: إلكترونات حرة تنقل الطاقة بسرعة',K.neg,K.negL,13))};
const spoon=()=>{let s='';[[120,'ملعقة فلزية','#94a3b8',3,'تبدو أبرد'],[360,'ملعقة بلاستيك','#fda4af',1,'تبدو أدفأ']].forEach(([x,n,c,k,t])=>{s+=`<rect x="${x-14}" y="60" width="28" height="150" rx="12" fill="${c}"/><ellipse cx="${x}" cy="60" rx="30" ry="40" fill="${c}"/>`+T(x,236,n,{s:14})+T(x,262,'25 °C',{s:13,c:K.mute,ltr:1})+T(x,286,t,{s:13,c:k>1?K.neg:K.pos});
  for(let j=0;j<k;j++)s+=`<circle r="5" fill="${K.pos}">${mv(`M${x+60},150 H${x+16}`,1,j*.33)}</circle>`;s+=hand(x+84,160)});return SV(s)};
const waxTest=()=>{let s=`<rect x="222" y="50" width="36" height="200" rx="8" fill="#64748b"/>`+flame(240,284,1);const R=[['نحاس',K.cu,2],['ألومنيوم','#cbd5e1',3],['حديد','#64748b',5],['زجاج','#bae6fd',9]];
 R.forEach(([n,c,t],i)=>{const a=-60+i*40,rad=a*Math.PI/180,x2=240+Math.cos(rad)*200*(i%2?-1:1),y=60+i*50;const L=i%2?40:440;s+=`<rect x="${Math.min(240,L)}" y="${y+10}" width="${Math.abs(L-240)}" height="12" fill="${c}"/>`;
  s+=`<circle cx="${L+(i%2?-6:6)}" cy="${y+28}" r="9" fill="#fef9c3" stroke="#ca8a04"><animate attributeName="cy" values="${y+28};${y+28};290;290" keyTimes="0;${f(t/10)};${f(t/10+.08)};1" dur="10s" repeatCount="indefinite"/></circle>`+T(i%2?120:360,y+6,n,{s:13})});
 return SV(s+tag(240,286,'أول كرة شمع تسقط: الفلز الأفضل توصيلًا',K.ink,K.ambL,12))};

/* ===== 9-9-2 الحمل الحراري ===== */
const LOOP2='M130,240 C100,160 120,80 240,80 C360,80 380,160 350,240 C300,250 180,250 130,240z';
const convection=()=>{let s=beaker(80,50,320,210,.95)+flame(130,300,.9);[0,1,2,3,4,5].forEach(i=>s+=`<circle r="7" fill="${i%2?K.pos:K.neg}">${mv(LOOP2,6,-i)}</circle>`);
 s+=ARW(125,170,125,120,K.pos,3)+ARW(355,120,355,170,K.neg,3);return SV(s+tag(240,30,'تيار حمل: الساخن يرتفع والبارد يهبط',K.ink,K.ambL,13))};
const riseSink=()=>{let s=`<rect x="40" y="40" width="400" height="230" rx="14" fill="#e0f2fe"/>`;s+=`<g>${tr('translate','0 60;0 -80;0 60',5)}<circle cx="140" cy="150" r="34" fill="#fca5a5"/>${parts(110,120,60,60,'gas',{n:3,r:6,c:'url(#gP)',seed:3,fast:2})}</g>`+T(140,290,'ساخن: يتمدد ⟵ أقل كثافة ⟵ يرتفع',{s:12,c:K.pos});
 s+=`<g>${tr('translate','0 -60;0 70;0 -60',5)}<circle cx="340" cy="150" r="26" fill="#93c5fd"/></g>`+T(340,30,'بارد: أكثر كثافة ⟵ يهبط',{s:12,c:K.neg});return SV(s)};
const noSolid=()=>{let s=jar(30,50,200,170,'صلب: لا حمل')+parts(32,52,196,166,'solid',{r:10,seed:2})+jar(250,50,200,170,'مائع: يحدث الحمل')+parts(252,52,196,166,'liquid',{r:10,seed:4});return SV(s+tag(240,290,'جسيمات الصلب لا تنتقل من مكانها',K.ink,K.ambL,12))};
const acRoom=()=>{let s=`<rect x="30" y="30" width="420" height="240" fill="#f8fafc" stroke="#94a3b8" stroke-width="3"/><rect x="300" y="40" width="130" height="40" rx="8" fill="#fff" stroke="#475569" stroke-width="2"/>`+T(365,66,'مكيّف',{s:13});
 const P='M360,90 C360,200 300,250 200,250 C80,250 60,150 120,90 C180,50 300,60 360,90z';[0,1,2,3].forEach(i=>s+=`<circle r="7" fill="${i%2?K.pos:K.neg}">${mv(P,6,-i*1.5)}</circle>`);
 s+=ARW(360,110,360,180,K.neg,3)+T(390,210,'البارد يهبط',{s:13,c:K.neg});return SV(s+tag(150,60,'لذلك يوضع قرب السقف',K.ink,K.ambL,12))};
const permang=()=>{let s=beaker(80,50,320,210,.95)+flame(130,300,.9)+`<path d="M110 236 l14 -8 l8 10z" fill="#7e22ce"/>`;
 s+=`<path d="${LOOP2}" fill="none" stroke="#a855f7" stroke-width="10" stroke-linecap="round" stroke-dasharray="40 900" opacity=".8"><animate attributeName="stroke-dashoffset" values="0;-940" dur="6s" repeatCount="indefinite"/></path>`;
 return SV(s+tag(240,30,'اللون البنفسجي يرسم مسار تيار الحمل',K.ink,'#f3e8ff',13))};
const condVsConv=()=>{let s=card(20,30,210,240)+card(250,30,210,240);s+=T(125,62,'التوصيل',{s:17})+W('M50,140 H200','#94a3b8',14)+flame(56,196,.7)+ARW(70,110,190,110,K.pos,3)+T(125,236,'الطاقة تنتقل والمادة ثابتة',{s:12});
 s+=T(355,62,'الحمل',{s:17})+[0,1,2].map(i=>`<circle r="7" fill="${K.pos}">${mv('M290,200 C270,120 300,90 355,90 C410,90 440,120 420,200z',4,-i*1.3)}</circle>`).join('')+T(355,236,'المائع نفسه يتحرك',{s:12});return SV(s)};

/* ===== 9-9-3 الإشعاع ===== */
const sunEarth=()=>{let s=`<rect x="0" y="0" width="480" height="300" fill="#0f172a"/><circle cx="40" cy="150" r="80" fill="#fbbf24"/><circle cx="420" cy="150" r="34" fill="#3b82f6"/>`;
 [0,1,2].forEach(i=>s+=`<g>${wave(130,110+i*40,370,'#fca5a5',6,22)}</g>`);return SV(s+T(260,40,'فراغ: لا مادة',{s:15,c:'#fff'})+T(260,272,'الإشعاع لا يحتاج إلى وسط',{s:15,c:'#fde68a'}))};
const infrared=()=>{let s=`<circle cx="240" cy="150" r="42" fill="#f97316"/>`+IR(240,150,8,56,K.pos,.39,48)+T(110,60,'جسم ساخن',{s:15,c:K.pos});s+=eye(420,60)+T(420,96,'لا تراها العين',{s:12,c:K.mute});return SV(s+tag(240,286,'أشعة تحت حمراء = إشعاع حراري',K.pos,K.posL,13))};
const hotter=()=>{let s=`<circle cx="130" cy="150" r="30" fill="#fdba74"/>`+IR(130,150,4,30,K.pos)+T(130,260,'دافئ',{s:15});s+=`<circle cx="350" cy="150" r="30" fill="#ef4444"/>`+IR(350,150,10,60,K.pos)+T(350,260,'أسخن: إشعاع أكثر',{s:15,c:K.pos});return SV(s)};
const blackWhite=()=>{let s=`<circle cx="240" cy="40" r="26" fill="#fbbf24"/>`;s+=`<rect x="80" y="120" width="100" height="130" rx="12" fill="#1e293b"/>`+ARW(200,60,140,140,K.pos,4)+T(130,276,'أسود غير لامع: يمتص ويبعث أكثر',{s:12});
 s+=`<rect x="300" y="120" width="100" height="130" rx="12" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>`+ARW(280,60,340,118,K.pos,4)+ARW(342,118,440,70,K.amb,4)+T(350,276,'أبيض لامع: يعكس أكثر',{s:12});return SV(s)};
const fairTest=()=>{let s=`<rect x="215" y="90" width="50" height="140" rx="8" fill="#ef4444"/>`+T(240,252,'مصدر',{s:13});[[120,'#1e293b','#fff'],[360,'#f8fafc',K.ink]].forEach(([x,c])=>s+=`<rect x="${x-35}" y="120" width="70" height="110" rx="10" fill="${c}" stroke="#94a3b8" stroke-width="2"/>`+thermo(x,60,60,.5,{c:K.pos}).replace(/<circle[^>]*\/>/,''));
 s+=dim(155,262,215,262,'d',K.amb,{dy:22,s:14})+dim(265,262,325,262,'d',K.amb,{dy:22,s:14});return SV(s+tag(240,30,'نغيّر لون السطح فقط، ونقيس درجة الحرارة',K.ink,K.ambL,12))};
const thermalCam=()=>{let s=`<rect x="80" y="30" width="320" height="230" rx="16" fill="#1e1b4b"/><defs><radialGradient id="gTh"><stop offset="0" stop-color="#fef08a"/><stop offset=".45" stop-color="#f97316"/><stop offset=".8" stop-color="#be123c"/><stop offset="1" stop-color="#4c1d95"/></radialGradient></defs>`;
 s+=`<circle cx="240" cy="100" r="34" fill="url(#gTh)"/><path d="M180 260 q0 -90 60 -100 q60 10 60 100z" fill="url(#gTh)"/>`+T(240,288,'الكاميرا الحرارية ترى الأشعة تحت الحمراء',{s:13});return SV(s)};

D['9-8-1']={img:null,figs:[energyJ,stores,transfers,ways,running],recap:[['⚡','الطاقة: المقدرة على بذل شغل (J)'],['🔋','طاقات مخزّنة'],['💡','طاقات منتقلة'],['🔁','أربع طرق لنقلها']]};
D['9-8-2']={img:null,figs:[storeSwap,rocket,lampF,dryer,turbine],recap:[['⚖️','ينقص مخزن ويزداد آخر'],['🚀','الصاروخ: كيميائية ⟵ حركة ووضع'],['💡','المصباح: ضوء مفيد وحرارة مهدورة'],['🌬️','التوربين: حركة ⟵ كهرباء']]};
D['9-8-3']={img:null,figs:[conserve2,rampSwap,wasteHeat,carSankey,kJ],eq:[{f:'E<sub>in</sub> = E<sub>useful</sub> + E<sub>waste</sub>',parts:[['E<sub>in</sub>','الطاقة الداخلة','J'],['E<sub>useful</sub>','المفيدة','J'],['E<sub>waste</sub>','المهدورة','J']]}],recap:[['♾️','الطاقة لا تفنى ولا تُستحدث'],['🔄','تنتقل من مخزن إلى آخر'],['♨️','المهدورة تذهب حرارةً للمحيط'],['🔢','1 kJ = 1000 J']]};
D['9-8-4']={img:null,figs:[gpeLift,vertical,keFig,squares,fallSwap],eq:[{f:'G.P.E. = m g h',parts:[['m','الكتلة','kg'],['g','شدة مجال الجاذبية','N/kg'],['h','الارتفاع الرأسي','m']]},{f:'K.E. = ½ m v²',parts:[['v','السرعة','m/s'],['K.E.','طاقة الحركة','J']]}],recap:[['⛰️','G.P.E. = m g h'],['📐','الارتفاع الرأسي فقط'],['🏎️','K.E. = ½ m v²'],['×4','ضعف السرعة ⟵ أربعة أمثال الطاقة']]};
D['9-8-5']={img:null,figs:[powerRate,climb,lifter,cranes,lamp60],eq:[{f:'P = ΔE / t',parts:[['P','القدرة','W'],['ΔE','الطاقة المنتقلة','J'],['t','الزمن','s']]}],recap:[['⚡','القدرة: معدل نقل الطاقة'],['⏱️','زمن أقصر ⟵ قدرة أكبر'],['🏗️','الرافعة الأقوى أسرع'],['💡','60 W = 60 J كل ثانية']]};
D['9-8-6']={img:null,figs:[wattDef,wattLadder,liftCalc,accCalc,myPower],eq:[{f:'P = ΔE / t',parts:[['P','القدرة','W'],['ΔE','الطاقة','J'],['t','الزمن','s']]},{f:'P = m g h / t',parts:[['m g h','طاقة وضع الجاذبية المكتسبة','J']]}],recap:[['🔢','1 W = 1 J/s'],['📈','kW و MW'],['🏗️','الرفع: m g h ÷ t'],['🪜','قدرتك: الوزن × الارتفاع ÷ الزمن']]};
D['9-9-1']={img:null,figs:[condRod,condList,vibrate,freeEl,spoon,waxTest],recap:[['🔥','التوصيل دون حركة المادة'],['🥄','الفلزات موصلات جيدة'],['⚛️','الإلكترونات الحرة أسرع'],['🕯️','تجربة الشمع تقارن الفلزات']]};
D['9-9-2']={img:null,figs:[convection,riseSink,noSolid,acRoom,permang,condVsConv],recap:[['🔄','الحمل: حركة المائع نفسه'],['⬆️','الساخن أقل كثافة فيرتفع'],['🧊','لا حمل في الصلب'],['❄️','المكيّف قرب السقف']]};
D['9-9-3']={img:null,figs:[sunEarth,infrared,hotter,blackWhite,fairTest,thermalCam],recap:[['☀️','الإشعاع ينتقل في الفراغ'],['🔴','أشعة تحت حمراء غير مرئية'],['⚫','الأسود غير اللامع ماص وباعث جيد'],['⚪','الأبيض اللامع عاكس']]};

/* ===== أدوات الوحدات ١٠–١٦ ===== */
const ray=(x1,y1,x2,y2,c='#f59e0b',w=3,dash)=>`<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${c}" stroke-width="${w}"${dash?' stroke-dasharray="7 6"':''}/>`+(dash?'':ARW(x1+(x2-x1)*.42,y1+(y2-y1)*.42,x1+(x2-x1)*.58,y1+(y2-y1)*.58,c,w));
const house=(x,y,sc=1)=>`<g transform="translate(${x} ${y}) scale(${sc})"><path d="M-90 0 L0 -70 L90 0z" fill="#b45309"/><rect x="-75" y="0" width="150" height="110" fill="#fde68a" stroke="#a16207" stroke-width="3"/><rect x="-55" y="25" width="40" height="34" fill="#bae6fd" stroke="#475569" stroke-width="2"/><rect x="18" y="45" width="34" height="65" fill="#92400e"/></g>`;
const sun=(x,y,r=34)=>`<g><circle cx="${x}" cy="${y}" r="${r}" fill="#fbbf24"/>${radial(x,y,r+6,r+18,10,1,'#f59e0b',3)}</g>`;
const nucleus=(x,y,n,r=7,seed=1)=>{const R=RN(seed);let s='';for(let i=0;i<n;i++){const a=i*2.4,d=r*.9*Math.sqrt(i);s+=`<circle cx="${f(x+Math.cos(a)*d)}" cy="${f(y+Math.sin(a)*d)}" r="${r}" fill="${R()<.5?'url(#gP)':'url(#gZ)'}"/>`}return s};
const neutron=(x,y)=>`<circle cx="${x}" cy="${y}" r="7" fill="url(#gZ)" stroke="#64748b"/>`;
const mirror=(x,y1,y2)=>`<line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}" stroke="#64748b" stroke-width="5"/>`+Array.from({length:Math.floor((y2-y1)/14)},(_,i)=>`<line x1="${x+3}" y1="${y1+i*14}" x2="${x+12}" y2="${y1+i*14+9}" stroke="#94a3b8" stroke-width="2"/>`).join('');
const flag=(x,y,flip=0,o=1)=>`<g transform="translate(${x} ${y}) scale(${flip?-1:1} 1)" opacity="${o}"><rect x="-3" y="-60" width="6" height="70" fill="#475569"/><path d="M3 -60 h40 l-12 14 l12 14 h-40z" fill="${K.pos}"/></g>`;

/* ===== 9-10-1 تطبيقات نقل الحرارة ===== */
const threeWays=()=>{let s=`<path d="M150 150 h180 v90 q0 14 -14 14 h-152 q-14 0 -14 -14z" fill="#e2e8f0" stroke="#475569" stroke-width="3"/><rect x="153" y="168" width="174" height="84" fill="#7dd3fc" opacity=".7"/>`+flame(240,296,1.1)+flame(190,296,.8)+flame(290,296,.8);
 s+=[0,1,2,3].map(i=>`<circle r="6" fill="${i%2?K.pos:K.neg}">${mv('M190,240 C170,200 190,180 240,180 C290,180 310,200 290,240z',4,-i)}</circle>`).join('');
 s+=tag(240,40,'الطرق الثلاث معًا',K.ink,K.ambL,14)+tag(80,250,'توصيل: القاع',K.cu,'#fff',12)+tag(240,120,'حمل: الماء',K.neg,K.negL,12)+IR(400,180,3,40,K.pos,-.6,0).replace(/translate\(400 180\)/g,'translate(400 180)')+tag(410,120,'إشعاع: لليد',K.pos,K.posL,12)+hand(450,190);return SV(s)};
const leaks=()=>{let s=house(240,130,1.2);[[240,40,240,10],[130,180,70,180],[350,180,410,180]].forEach(([a,b,c,d])=>s+=ARW(a,b,c,d,K.pos,4));
 return SV(s+tag(240,286,'العزل يقلل الطاقة الهاربة ⟵ كهرباء وتكييف أقل',K.grn,K.grnL,12))};
const dblGlaze=()=>{let s=`<rect x="170" y="40" width="22" height="220" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/><rect x="288" y="40" width="22" height="220" fill="#bae6fd" stroke="#0284c7" stroke-width="2"/><rect x="192" y="40" width="96" height="220" fill="#f8fafc"/>`+T(240,96,'فراغ',{s:16,c:K.mute});
 s+=ARW(60,150,160,150,K.pos,5)+T(90,130,'داخل دافئ',{s:13,c:K.pos})+T(380,130,'خارج بارد',{s:13,c:K.neg})+`<line x1="200" y1="135" x2="280" y2="165" stroke="${K.pos}" stroke-width="4"/><line x1="200" y1="165" x2="280" y2="135" stroke="${K.pos}" stroke-width="4"/>`;
 return SV(s+tag(240,288,'لا توصيل ولا حمل عبر الفراغ',K.grn,K.grnL,13))};
const cavity=()=>{let s=`<rect x="120" y="40" width="70" height="230" fill="#fca5a5" stroke="#b91c1c" stroke-width="2"/><rect x="190" y="40" width="80" height="230" fill="#fef9c3"/>`+dots(40,3,192,44,76,222,'#eab308')+`<rect x="270" y="40" width="70" height="230" fill="#fca5a5" stroke="#b91c1c" stroke-width="2"/><rect x="340" y="40" width="8" height="230" fill="#fff" stroke="#cbd5e1"/>`;
 s+=T(230,30,'رغوة',{s:14})+sun(440,50,22)+ARW(420,70,352,120,K.amb,3)+ARW(352,120,420,170,K.amb,3)+T(410,200,'الطلاء الأبيض يعكس',{s:12});return SV(s+tag(120,290,'الرغوة موصل رديء وتوقف الحمل',K.ink,K.ambL,12))};
const thermos=()=>{let s=`<rect x="150" y="50" width="180" height="230" rx="30" fill="#94a3b8"/><rect x="164" y="64" width="152" height="204" rx="24" fill="#f8fafc"/><rect x="176" y="76" width="128" height="180" rx="18" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="5"/><rect x="186" y="110" width="108" height="140" rx="12" fill="#f97316" opacity=".7"/><rect x="200" y="30" width="80" height="50" rx="10" fill="#92400e"/>`;
 s+=tag(400,50,'سدادة: لا حمل ولا تبخّر',K.ink,'#fff',11)+ARW(330,54,284,54,K.ink,2)+tag(400,130,'فراغ: لا توصيل ولا حمل',K.ink,'#fff',11)+ARW(330,134,170,134,K.ink,2)+tag(400,210,'سطح فضي يعكس الإشعاع',K.ink,'#fff',11)+ARW(330,214,304,214,K.ink,2);return SV(s)};
const winds=()=>{let s=`<circle cx="200" cy="150" r="120" fill="#60a5fa"/><path d="M80 150 h240" stroke="#fbbf24" stroke-width="4" stroke-dasharray="8 6"/>`+T(200,170,'خط الاستواء',{s:13,c:'#fff'});
 [[-1],[1]].forEach(([d])=>{const P=`M200,${150-d*10} C260,${150-d*80} 200,${150-d*110} 140,${150-d*100} C110,${150-d*70} 150,${150-d*20} 200,${150-d*10}z`;s+=W(P,'#fff',2).replace('/>',' stroke-dasharray="4 5" opacity=".6"/>')+[0,1].map(i=>`<circle r="6" fill="${i?K.neg:K.pos}">${mv(P,4,-i*2)}</circle>`).join('')});
 return SV(s+tag(390,110,'الدافئ يرتفع عند الاستواء',K.pos,K.posL,12)+tag(390,190,'البارد يهبط',K.neg,K.negL,12))};
const trees=()=>{let s=sun(60,50,26)+house(300,150,1)+`<rect x="180" y="190" width="12" height="70" fill="#92400e"/><circle cx="186" cy="170" r="44" fill="#22c55e"/><circle cx="160" cy="190" r="30" fill="#16a34a"/>`+floor(20,460,262);
 s+=ARW(90,70,150,140,K.amb,3)+ARW(100,60,230,80,K.amb,3);return SV(s+tag(240,290,'الأشجار تظلل وتلطّف الجو',K.grn,K.grnL,13))};

/* ===== 9-11-1 الطاقة التي نستخدمها ===== */
const renew=()=>tiles6([['☀️','الشمسية'],['🌬️','الرياح'],['🌊','الأمواج'],['💧','الكهرومائية'],['🌙','المد والجزر'],['🌋','الحرارية الجوفية']],'متجددة، ومعها وقود الكتلة الحيوية');
const nonRenew=()=>tiles4([['🛢️','النفط'],['🔥','الغاز الطبيعي'],['⚫','الفحم الحجري'],['☢️','الوقود النووي']],'غير متجددة: تنفد مع الاستخدام');
const solar2=()=>{let s=sun(240,40,26)+card(20,100,210,180)+card(250,100,210,180);s+=`<path d="M60 220 l40 -60 h90 l-40 60z" fill="#1e3a8a" stroke="#93c5fd" stroke-width="2"/>`+T(125,250,'خلية شمسية: ضوء ⟵ كهرباء',{s:12})+T(125,272,'⚡',{s:16,ltr:1});
 s+=`<path d="M290 220 l40 -60 h90 l-40 60z" fill="#0f172a" stroke="#475569" stroke-width="2"/>`+[0,1,2,3].map(i=>W(`M${300+i*22},214 l36 -52`,'#ef4444',2)).join('')+T(355,250,'سخان شمسي: يسخّن الماء',{s:12})+ARW(225,62,130,150,K.amb,3)+ARW(255,62,350,150,K.amb,3);return SV(s)};
const fossil=()=>{let s=`<rect x="90" y="150" width="140" height="110" fill="#94a3b8"/><rect x="180" y="70" width="28" height="80" fill="#64748b"/>`+[0,1,2].map(i=>`<circle cx="${194+i*30}" cy="${50-i*10}" r="${16+i*6}" fill="#475569" opacity=".55">${tr('translate',`0 0;${10+i*6} -12;0 0`,3+i)}</circle>`).join('');
 s+=tag(370,70,'CO₂ ⟵ احتباس حراري',K.pos,K.posL,13)+tag(370,120,'غازات ⟵ مطر حمضي',K.amb,K.ambL,13)+T(160,284,'احتراق الوقود الأحفوري',{s:13});return SV(s+T(370,170,'الطاقة المخزنة أصلها الشمس',{s:12,c:K.mute}))};
const fission=()=>{let s=neutron(30,150)+`<g>${ARW(40,150,110,150,K.ink,2)}</g>`+nucleus(160,150,24,7,3)+T(160,220,'نواة ثقيلة',{s:13});
 s+=ARW(215,150,265,150,K.ink,4)+nucleus(330,95,12,7,5)+nucleus(330,205,12,7,7)+neutron(420,150)+neutron(440,120)+neutron(440,180)+ARW(380,150,410,150,K.ink,2);
 s+=`<g>${radial(330,150,40,60,8,1,K.amb,3)}</g>`+tag(240,30,'الانشطار: نواة كبيرة تنقسم وتطلق طاقة',K.amb,K.ambL,13)+T(330,286,'نفايات مشعّة',{s:13,c:K.pos});return SV(s)};
const dam=()=>{let s=`<path d="M20 90 H200 V270 H20z" fill="#60a5fa"/><path d="M200 60 L250 60 L290 270 L200 270z" fill="#94a3b8"/><path d="M290 250 H460 V270 H290z" fill="#60a5fa"/>`;
 s+=W('M200,230 C230,240 250,250 270,250',K.neg,6)+`<g>${tr('rotate','0 270 250;360 270 250',1.2)}${W('M258,250 h24 M270,238 v24',K.ink,4)}</g>`+tag(110,60,'طاقة وضع الجاذبية',K.neg,K.negL,12)+tag(360,200,'حركة ⟵ كهرباء ⚡',K.grn,K.grnL,12);
 return SV(s+tag(240,26,'الطاقة الكهرومائية',K.ink,K.ambL,13))};
const compare=()=>useTiles([['♻️','التجدد'],['💰','التكلفة'],['⏱️','الموثوقية'],['📐','الحيّز'],['🌍','البيئة']],'أسس المقارنة بين المصادر');

/* ===== 9-11-2 الشمس مصدرًا للطاقة ===== */
const direct=()=>{let s=sun(80,80,40);s+=`<path d="M260 230 l40 -60 h90 l-40 60z" fill="#1e3a8a" stroke="#93c5fd" stroke-width="2"/>`+[0,1,2].map(i=>ray(120+i*10,100+i*8,300+i*30,190,'#f59e0b',3)).join('');return SV(s+tag(240,280,'مباشرة: أشعة الشمس تمتصها السخانات والخلايا',K.amb,K.ambL,13))};
const indirect=()=>{let s=sun(240,50,30);const items=[['🌳','الكتلة الحيوية والوقود الأحفوري',80],['🌬️','الرياح والأمواج',240],['🌧️','الكهرومائية (تبخّر ومطر)',400]];
 items.forEach(([ic,t,x])=>{s+=ARW(240,90,x,150,K.amb,3)+card(x-75,160,150,110)+T(x,206,ic,{s:32,ltr:1})+T(x,246,t,{s:11})});return SV(s)};
const notSun=()=>useTiles([['🌙','المد والجزر: القمر'],['☢️','النووية: اليورانيوم'],['🌋','الجوفية: باطن الأرض']],'مصادر ليست من الشمس');
const fusion=()=>{let s=`<circle cx="70" cy="110" r="10" fill="url(#gP)"><animate attributeName="cx" values="70;200;200" dur="3s" repeatCount="indefinite"/></circle><circle cx="70" cy="190" r="10" fill="url(#gP)"><animate attributeName="cx" values="70;210;210" dur="3s" repeatCount="indefinite"/><animate attributeName="cy" values="190;150;150" dur="3s" repeatCount="indefinite"/></circle>`;
 s+=T(70,230,'نواتا هيدروجين',{s:13})+ARW(250,150,300,150,K.ink,4)+nucleus(360,150,4,10,2)+radial(360,150,34,56,8,1,K.amb,3)+T(360,230,'هيليوم + طاقة',{s:13});return SV(s+tag(240,30,'الاندماج: نوى صغيرة تتحد ⟵ طاقة الشمس',K.amb,K.ambL,13))};
const sunHot=()=>{let s=`<circle cx="190" cy="150" r="110" fill="#fbbf24"/><circle cx="190" cy="150" r="60" fill="#f97316"><animate attributeName="r" values="56;64;56" dur="2s" repeatCount="indefinite"/></circle>`+thermo(360,50,170,.95,{marks:[[.95,'15 مليون °C']]}).replace('font-size="12"','font-size="12"');
 return SV(s+tag(190,286,'حرارة هائلة وضغط مرتفع جدًا',K.pos,K.posL,13))};
const fisFus=()=>{let s=card(20,30,210,240)+card(250,30,210,240)+T(125,62,'الانشطار',{s:17})+T(355,62,'الاندماج',{s:17});
 s+=nucleus(125,130,14,6,3)+ARW(125,170,90,205,K.ink,2)+ARW(125,170,160,205,K.ink,2)+nucleus(80,225,6,6,4)+nucleus(170,225,6,6,5)+T(125,262,'نواة كبيرة تنقسم',{s:12});
 s+=`<circle cx="320" cy="120" r="9" fill="url(#gP)"/><circle cx="390" cy="120" r="9" fill="url(#gP)"/>`+ARW(330,135,350,170,K.ink,2)+ARW(380,135,360,170,K.ink,2)+nucleus(355,210,4,9,2)+T(355,262,'نوى صغيرة تتحد',{s:12});return SV(s)};

/* ===== 9-11-3 الكفاءة ===== */
const eff=()=>sankey('100 J',[['ضوء مفيد 25 J',25,K.grn],['حرارة مهدورة 75 J',75,K.pos]],'الكفاءة = 25 ÷ 100 × 100% = 25%');
const heater100=()=>sankey('100 J',[['حرارة 100 J (مفيدة)',100,K.pos]],'السخان الكهربائي: الحرارة هي المطلوبة ⟵ كفاءة نحو 100%');
const bulbs=()=>{let s='';[[130,'فتيل التنغستن',60,K.pos],[350,'موفّر',12,K.grn]].forEach(([x,n,p,c])=>{s+=lampS(x,90,1,26)+T(x,150,n,{s:14})+`<rect x="${x-25}" y="${270-p*1.2}" width="50" height="${p*1.2}" rx="8" fill="${c}"/>`+T(x,262-p*1.2,p+' W',{s:15,c,ltr:1})});
 return SV(s+tag(240,30,'الضوء نفسه بطاقة أقل',K.grn,K.grnL,13))};
const lessWaste=()=>useTiles([['🧱','العزل الجيد'],['🛢️','تشحيم الأجزاء'],['🏎️','تصميم انسيابي']],'تقليل الطاقة المهدورة');
const effP=()=>{let s=`<circle cx="120" cy="140" r="60" fill="#e2e8f0" stroke="#475569" stroke-width="3"/>`+T(120,148,'محرك',{s:16});s+=ARW(10,140,56,140,K.amb,5)+T(30,120,'800 W',{s:13,ltr:1})+ARW(184,140,240,140,K.grn,5)+T(212,120,'600 W',{s:13,c:K.grn,ltr:1});
 s+=card(260,70,200,140,K.grnL,K.grn)+T(360,110,'η = P(out) ÷ P(in)',{s:14,c:K.grn,ltr:1})+T(360,146,'= 600 ÷ 800 × 100%',{s:14,c:K.grn,ltr:1})+T(360,184,'= 75%',{s:22,c:K.grn,w:800,ltr:1});return SV(s)};

/* ===== 9-12-1 انعكاس الضوء ===== */
const reflect=()=>{let s=`<rect x="40" y="250" width="400" height="10" fill="#94a3b8"/>`+ray(80,60,240,250)+ray(240,250,400,60);s+=`<circle r="6" fill="#fde047">${mv('M80,60 L240,250 L400,60',3)}</circle>`;return SV(s+tag(240,30,'الضوء يسير في خطوط مستقيمة ويرتد عن السطح العاكس',K.ink,K.ambL,12))};
const normal=()=>{let s=`<rect x="40" y="250" width="400" height="10" fill="#94a3b8"/>`+`<line x1="240" y1="50" x2="240" y2="250" stroke="${K.ink}" stroke-width="2" stroke-dasharray="8 6"/>`+W('M240,232 h18 v18',K.ink,2)+T(270,240,'90°',{s:13,ltr:1,a:'start'});
 s+=ray(110,90,240,250)+arc(240,250,70,-Math.PI/2,-Math.PI/2-.68,K.pos,3)+T(205,170,'i',{s:20,c:K.pos,w:800,ltr:1,it:1})+T(250,40,'العمودي',{s:14,a:'start'});return SV(s+tag(240,288,'الزوايا تُقاس من العمودي لا من السطح',K.ink,K.ambL,12))};
const lawIR=()=>{let s=`<rect x="40" y="250" width="400" height="10" fill="#94a3b8"/><line x1="240" y1="50" x2="240" y2="250" stroke="${K.ink}" stroke-width="2" stroke-dasharray="8 6"/>`+ray(100,85,240,250)+ray(240,250,380,85);
 s+=arc(240,250,70,-Math.PI/2,-Math.PI/2-.7,K.pos,3)+arc(240,250,70,-Math.PI/2,-Math.PI/2+.7,K.neg,3)+T(212,166,'i',{s:20,c:K.pos,w:800,ltr:1,it:1})+T(268,166,'r',{s:20,c:K.neg,w:800,ltr:1,it:1});
 return SV(s+tag(240,30,'زاوية السقوط = زاوية الانعكاس:  i = r',K.grn,K.grnL,14))};
const planeImg=()=>{let s=mirror(240,40,250)+flag(130,230)+flag(350,230,1,.45)+dim(130,262,240,262,'d',K.amb,{dy:22,s:14})+dim(240,262,350,262,'d',K.amb,{dy:22,s:14});
 s+=T(130,150,'الجسم',{s:14})+T(350,150,'الصورة',{s:14,c:K.mute});return SV(s+tag(240,26,'مساوية الحجم، مقلوبة جانبيًا، تقديرية',K.ink,K.ambL,12))};
const virtualImg=()=>{let s=mirror(220,40,260)+`<circle cx="110" cy="150" r="8" fill="${K.pos}"/>`+`<circle cx="330" cy="150" r="8" fill="none" stroke="${K.pos}" stroke-width="2"/>`;
 s+=ray(110,150,220,100)+ray(220,100,60,40)+ray(220,100,330,150,K.amb,2,1)+ray(110,150,220,200)+ray(220,200,60,260)+ray(220,200,330,150,K.amb,2,1)+`<rect x="400" y="80" width="10" height="140" fill="#cbd5e1"/>`+T(405,240,'شاشة: لا صورة',{s:12,c:K.mute});
 return SV(s+tag(240,286,'الأشعة تبدو قادمة من الصورة ولا تمر بها',K.ink,K.ambL,12))};
const rayDiag=()=>{let s=mirror(260,30,270)+eye(60,230)+flag(160,200);const O=[160,140],I=[360,140];s+=ray(160,140,260,100)+ray(260,100,70,40)+ray(160,140,260,190)+ray(260,190,70,224)+ray(260,100,360,140,K.amb,2,1)+ray(260,190,360,140,K.amb,2,1)+`<circle cx="360" cy="140" r="7" fill="none" stroke="${K.pos}" stroke-width="2.5"/>`;
 return SV(s+tag(370,250,'تقاطع الامتدادين = الصورة',K.pos,K.posL,12))};

D['9-10-1']={img:null,figs:[threeWays,leaks,dblGlaze,cavity,thermos,winds,trees],recap:[['🔥','توصيل وحمل وإشعاع معًا'],['🏠','العزل يوفّر الطاقة'],['🫙','الترموس يوقف الطرق الثلاث'],['🌍','الرياح وتيارات المحيط حمل']]};
D['9-11-1']={img:null,figs:[renew,nonRenew,solar2,fossil,fission,dam,compare],recap:[['♻️','المتجددة لا تنفد'],['🛢️','الأحفوري والنووي ينفدان'],['💨','الاحتراق: CO₂ ومطر حمضي'],['⚖️','نقارن بالتكلفة والموثوقية والبيئة']]};
D['9-11-2']={img:null,figs:[direct,indirect,notSun,fusion,sunHot,fisFus],recap:[['☀️','مباشرة: سخانات وخلايا'],['🌳','غير مباشرة: وقود ورياح ومطر'],['🌙','المد والنووي والجوفي ليست من الشمس'],['⚛️','الاندماج يطلق طاقة الشمس']]};
D['9-11-3']={img:null,figs:[eff,heater100,bulbs,lessWaste,effP],eq:[{f:'η = E<sub>out</sub> / E<sub>in</sub> × 100%',parts:[['η','الكفاءة','%'],['E<sub>out</sub>','الطاقة المفيدة الخارجة','J'],['E<sub>in</sub>','الطاقة الداخلة','J']]},{f:'η = P<sub>out</sub> / P<sub>in</sub> × 100%',parts:[['P','القدرة','W']]}],recap:[['📊','الكفاءة: نسبة الطاقة المفيدة'],['♨️','معظم الأجهزة تهدر حرارة'],['💡','المصباح الموفّر أكفأ'],['🛢️','العزل والتشحيم يقللان الهدر']]};
D['9-12-1']={img:null,figs:[reflect,normal,lawIR,planeImg,virtualImg,rayDiag],eq:[{f:'i = r',parts:[['i','زاوية السقوط','°'],['r','زاوية الانعكاس','°']]}],recap:[['📐','الزوايا من العمودي'],['🪞','i = r'],['↔️','الصورة مقلوبة جانبيًا ومساوية'],['👻','الصورة تقديرية']]};

/* ===== 9-13 الانكسار والانعكاس الداخلي الكلي ===== */
const rad=d=>d*Math.PI/180,deg=r=>r*180/Math.PI;
const glassBlock=(x,y,w,h)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#bae6fd" opacity=".55" stroke="#0284c7" stroke-width="2"/>`;
const nrm=(x,y,len=70)=>`<line x1="${x}" y1="${y-len}" x2="${x}" y2="${y+len}" stroke="${K.ink}" stroke-width="1.6" stroke-dasharray="6 5"/>`;
const refrBasic=()=>{const i=rad(50),r=Math.asin(Math.sin(i)/1.5);let s=glassBlock(40,150,400,130)+nrm(240,150,90)+ray(240-130*Math.sin(i),150-130*Math.cos(i),240,150)+ray(240,150,240+120*Math.sin(r),150+120*Math.cos(r));
 s+=T(80,130,'هواء: الضوء أسرع',{s:13,c:K.mute,a:'start'})+T(80,270,'زجاج: الضوء أبطأ',{s:13,c:'#0369a1',a:'start'});return SV(s+tag(240,30,'تغيّر السرعة ⟵ ينحرف الشعاع',K.amb,K.ambL,13))};
const towardAway=()=>{const i=rad(50),r=Math.asin(Math.sin(i)/1.5),P=[200,110],y2=210,Q=[200+(y2-110)*Math.tan(r),y2];let s=glassBlock(40,110,400,100)+nrm(P[0],P[1],50)+nrm(Q[0],Q[1],50);
 s+=ray(P[0]-90*Math.sin(i),P[1]-90*Math.cos(i),P[0],P[1])+ray(P[0],P[1],Q[0],Q[1])+ray(Q[0],Q[1],Q[0]+90*Math.sin(i),Q[1]+90*Math.cos(i));
 s+=tag(110,160,'نحو العمودي',K.neg,K.negL,12)+tag(380,250,'بعيدًا عن العمودي',K.pos,K.posL,12)+T(60,100,'هواء',{s:13,c:K.mute,a:'start'})+T(60,200,'زجاج',{s:13,c:'#0369a1',a:'start'});return SV(s)};
const normalInc=()=>{let s=glassBlock(40,130,400,110)+ray(240,30,240,130)+ray(240,130,240,240)+ray(240,240,240,290);return SV(s+tag(370,80,'زاوية السقوط 0°',K.ink,K.ambL,13)+tag(370,190,'لا ينحرف',K.grn,K.grnL,13))};
const lateral=()=>{const i=rad(50),r=Math.asin(Math.sin(i)/1.5),P=[150,100],Q=[150+120*Math.tan(r),220];let s=glassBlock(30,100,420,120)+nrm(P[0],P[1],45)+nrm(Q[0],Q[1],45);
 s+=ray(P[0]-80*Math.sin(i),P[1]-80*Math.cos(i),P[0],P[1])+ray(P[0],P[1],Q[0],Q[1])+ray(Q[0],Q[1],Q[0]+90*Math.sin(i),Q[1]+90*Math.cos(i))+ray(P[0],P[1],P[0]+120*Math.tan(i)+60*Math.sin(i),220+60*Math.cos(i),K.mute,2,1);
 return SV(s+tag(240,30,'الخارج موازٍ للساقط لكنه مُزاح جانبيًا',K.ink,K.ambL,13))};
const speeds=()=>{let s='';[['الفراغ',3,'3 × 10⁸'],['الماء',2.25,'2.25 × 10⁸'],['الزجاج',2,'2 × 10⁸']].forEach(([n,v,t],i)=>{const y=60+i*70;s+=T(450,y+26,n,{s:15,a:'end'})+`<rect x="60" y="${y}" width="${v*100}" height="36" rx="8" fill="#fbbf24" opacity="${1-i*.2}"/>`+T(70,y+24,t+' m/s',{s:13,a:'start',ltr:1})});return SV(s+tag(240,280,'الضوء أبطأ في الماء والزجاج',K.ink,K.ambL,13))};
const nValues=()=>{let s='';[['الماء',1.33],['الزجاج',1.5],['الألماس',2.4]].forEach(([n,v],i)=>{const x=90+i*120,h=(v-1)*120+20;s+=`<rect x="${x}" y="${250-h}" width="64" height="${h}" rx="8" fill="#38bdf8" opacity="${.5+i*.25}"/>`+T(x+32,240-h,'n = '+v,{s:14,ltr:1})+T(x+32,276,n,{s:15})});
 return SV(s+tag(240,30,'n أكبر من 1 ولا وحدة له',K.neg,K.negL,13))};
/* نصف دائرة زجاجية: الوجه المستوي في الأعلى */
const semi=(cx,cy,R,iD,o={})=>{const i=rad(iD),sn=1.5*Math.sin(i);let s=`<path d="M${cx-R} ${cy} A${R} ${R} 0 0 0 ${cx+R} ${cy}z" fill="#bae6fd" opacity=".6" stroke="#0284c7" stroke-width="2"/>`+nrm(cx,cy,R*.9);
 s+=ray(cx-R*Math.sin(i),cy+R*Math.cos(i),cx,cy);if(sn<1){const r=Math.asin(sn);s+=ray(cx,cy,cx+R*Math.sin(r),cy-R*Math.cos(r))+ray(cx,cy,cx+R*.8*Math.sin(i),cy+R*.8*Math.cos(i),K.amb,1.2)}else if(sn<1.01)s+=ray(cx,cy,cx+R,cy-1);else s+=ray(cx,cy,cx+R*Math.sin(i),cy+R*Math.cos(i),K.amb,3);
 return s+(o.lab?T(cx,cy+R+26,o.lab,{s:13,c:o.c||K.ink}):'')};
const growR=()=>SV(semi(130,110,90,25,{lab:'زاوية سقوط صغيرة'})+semi(350,110,90,38,{lab:'أكبر ⟵ انكسار أكبر'})+tag(240,288,'من الزجاج إلى الهواء: الانكسار يكبر مع السقوط',K.ink,K.ambL,12));
const critical=()=>SV(semi(240,110,120,41.8,{lab:'الزاوية الحرجة: الانكسار 90°',c:K.amb})+T(300,96,'90°',{s:14,c:K.amb,ltr:1}));
const tir=()=>SV(semi(240,110,120,55,{lab:'السقوط أكبر من الحرجة ⟵ انعكاس كلي',c:K.pos})+tag(240,286,'من الأبطأ (زجاج) إلى الأسرع (هواء)',K.ink,K.ambL,12));
const critBars=()=>{let s='';[['الألماس',25],['الزجاج',42],['الماء',49]].forEach(([n,v],i)=>{const y=50+i*70;s+=T(450,y+26,n,{s:15,a:'end'})+`<rect x="60" y="${y}" width="${v*6}" height="36" rx="8" fill="${i?'#7dd3fc':'#a78bfa'}"/>`+T(66+v*6,y+24,v+'°',{s:14,a:'start',ltr:1})});
 return SV(s+tag(240,280,'زاوية حرجة صغيرة ⟵ الألماس يتلألأ',K.ink,K.ambL,13))};
const fibre=()=>{let s=`<path d="M20 130 C160 130 220 90 460 110 L460 170 C220 150 160 190 20 190z" fill="#bae6fd" opacity=".7" stroke="#0284c7" stroke-width="2"/>`;const P='M20,160 L80,132 L140,186 L200,124 L260,176 L320,118 L380,166 L440,128 L460,140';
 s+=W(P,K.amb,2.5)+`<circle r="7" fill="#fde047" stroke="${K.amb}">${mv(P,3)}</circle>`;return SV(s+tag(240,250,'انعكاسات داخلية كلية متكررة في الليف البصري',K.ink,K.ambL,13))};
const fibreUses=()=>useTiles([['🌐','الإنترنت والهاتف'],['🩺','المنظار الطبي']],'استخدامات الألياف البصرية');

/* ===== 9-14 العدسات ===== */
const LX=240,LY=150;
const lens=(th=24,h=110)=>`<path d="M${LX} ${LY-h} Q${LX+th} ${LY} ${LX} ${LY+h} Q${LX-th} ${LY} ${LX} ${LY-h}z" fill="#bae6fd" opacity=".75" stroke="#0284c7" stroke-width="2"/>`+W(`M20,${LY} H460`,K.mute,1.4);
const fmark=(fp,lab='F')=>[-1,1].map(d=>`<circle cx="${LX+d*fp}" cy="${LY}" r="4" fill="${K.ink}"/>`+T(LX+d*fp,LY+22,lab,{s:13,ltr:1})).join('');
const arrowUp=(x,h,c,o=1,dash)=>`<g opacity="${o}">${dash?W(`M${x},${LY} V${LY-h}`,c,3).replace('/>',' stroke-dasharray="5 4"/>')+ARW(x,LY-h*.8,x,LY-h,c,3):ARW(x,LY,x,LY-h,c,4)}</g>`;
const lensDiag=(u,h,fp,o={})=>{const v=1/(1/fp-1/u),hi=-h*v/u,ox=LX-u,ix=LX+v,iy=LY-hi;let s=lens()+fmark(fp)+(o.two?[-1,1].map(d=>`<circle cx="${LX+d*2*fp}" cy="${LY}" r="3" fill="${K.mute}"/>`+T(LX+d*2*fp,LY+22,'2F',{s:12,c:K.mute,ltr:1})).join(''):'');
 s+=arrowUp(ox,h,K.neg)+T(ox,LY-h-10,'الجسم',{s:12,c:K.neg});
 if(v>0){s+=ray(ox,LY-h,LX,LY-h,'#f59e0b',2.4)+ray(LX,LY-h,ix,iy,'#f59e0b',2.4)+ray(ox,LY-h,ix,iy,K.grn,2.4)+arrowUp(ix,hi,K.pos)+T(ix,iy+22,'الصورة',{s:12,c:K.pos})}
 else{const ex=ix;s+=ray(ox,LY-h,LX,LY-h,'#f59e0b',2.4)+ray(LX,LY-h,460,LY-h+(460-LX)*h/fp,'#f59e0b',2.4)+ray(ex,iy,LX,LY-h,'#f59e0b',1.6,1)+ray(ox,LY-h,460,LY-h+(460-ox)*(h/u),K.grn,2.4)+ray(ex,iy,ox,LY-h,K.grn,1.6,1)+arrowUp(ex,hi,K.pos,.6,1)+T(ex,iy-10,'الصورة',{s:12,c:K.pos})}
 return s};
const converge=()=>{let s=lens()+fmark(80);[-60,-30,30,60].forEach(d=>s+=ray(20,LY+d,LX,LY+d)+ray(LX,LY+d,LX+80+(LX+80-LX)*0,LY,'#f59e0b',3));return SV(s+tag(240,286,'تجمع الأشعة الموازية في البؤرة F',K.amb,K.ambL,13))};
const thickThin=()=>{const L=(x,th,fp,c)=>`<path d="M${x} 60 Q${x+th} 150 ${x} 240 Q${x-th} 150 ${x} 60z" fill="#bae6fd" opacity=".75" stroke="#0284c7" stroke-width="2"/>`+[-50,50].map(d=>W(`M${x-90},${150+d} H${x} L${x+fp},150`,'#f59e0b',2.4)).join('')+`<circle cx="${x+fp}" cy="150" r="4" fill="${K.ink}"/>`+dim(x,262,x+fp,262,'f',K.amb,{dy:22,s:14});
 return SV(L(110,34,60)+L(330,12,110)+T(110,40,'سميكة: f قصير',{s:13})+T(360,40,'رقيقة: f أطول',{s:13}))};
const construct=()=>SV(lensDiag(170,50,60,{two:1})+tag(240,280,'شعاع عبر المركز لا ينحرف، وشعاع موازٍ يمر بالبؤرة',K.ink,K.ambL,12));
const beyond2f=()=>SV(lensDiag(170,50,60,{two:1})+tag(240,30,'أبعد من 2F: حقيقية مقلوبة مصغّرة',K.pos,K.posL,13)+tag(240,286,'بين F و 2F تصبح مكبّرة',K.ink,'#fff',12));
const magnifier=()=>SV(lensDiag(36,40,60)+tag(240,286,'أقرب من البؤرة: تقديرية معتدلة مكبّرة',K.grn,K.grnL,13)+eye(440,120));
const realVirt=()=>{let s=card(20,30,210,230)+card(250,30,210,230)+`<rect x="80" y="80" width="90" height="110" fill="#f8fafc" stroke="#475569" stroke-width="2"/>`+ARW(125,110,125,170,K.pos,4)+T(125,220,'حقيقية: تظهر على شاشة',{s:13})+ok(125,250,1);
 s+=eye(330,130)+ARW(360,170,360,110,K.grn,4).replace('<g','<g opacity=".5"')+T(355,220,'تقديرية: لا تظهر على شاشة',{s:13})+ok(355,250,0);return SV(s)};

/* ===== 9-15 الكهرباء ===== */
const CCW='M240,70 H80 V230 H400 V70 Z';/* الاتجاه الاصطلاحي: من الموجب (يسار الخلية) */
const eFlow=()=>{let s=`<rect x="30" y="110" width="420" height="80" rx="40" fill="url(#gCu)"/>`;for(let i=0;i<8;i++)s+=`<circle cx="${60+i*52}" cy="150" r="11" fill="${K.cuL}" opacity=".9"/>`;
 [0,1,2,3,4,5].forEach(i=>s+=`<circle r="7" fill="url(#gN)">${mv('M460,140 L20,160',4,-i*.66)}</circle>`);return SV(s+tag(240,60,'التيار في الفلز: تدفق إلكترونات سالبة',K.neg,K.negL,14))};
const closedOpen=()=>{const L=(dx,open)=>{const P=`M${dx+40},70 H${dx+200} V230 H${dx+40} Z`;return W(P)+(open?'':flow(`M${dx+120},70 H${dx+40} V230 H${dx+200} V70 Z`,6,4))+cellH(dx+120,70)+swS(dx+120,230,open)+lampS(dx+200,150,open?0:1,13)};
 return SV(L(0,0)+L(240,1)+T(120,276,'مغلقة: يمر التيار',{s:14,c:K.grn})+T(360,276,'مفتوحة: لا تيار',{s:14,c:K.pos}))};
const directions=()=>{let s=W(LOOP)+cellH(240,70)+lampS(400,150)+T(222,48,'+',{s:18,c:K.pos,ltr:1})+T(258,48,'−',{s:18,c:K.neg,ltr:1});
 s+=flow(CCW,6,6,K.pos)+flow(LOOP,6,6,K.neg)+tag(240,150,'الأحمر: الاتجاه الاصطلاحي من الموجب إلى السالب',K.pos,K.posL,12)+tag(240,190,'الأزرق: الإلكترونات من السالب إلى الموجب',K.neg,K.negL,12);return SV(s)};
const ammeter9=()=>{let s=W(LOOP)+flow(CCW,8,5)+cellH(240,70)+lampS(400,150)+meter(240,230,'A')+lcd(110,150,'0.40 A',100).replace('font-size="24"','font-size="18"');
 return SV(s+tag(240,276,'الأميتر على التوالي',K.neg,K.negL,13))};
const qit=()=>{let s=W('M20,150 H460',K.cu,8)+`<line x1="240" y1="100" x2="240" y2="200" stroke="${K.pos}" stroke-width="2" stroke-dasharray="6 5"/>`;[0,1,2,3,4,5].forEach(i=>s+=`<circle r="8" fill="url(#gP)">${mv('M20,150 H460',3,-i*.5)}</circle>`);
 s+=clock(400,60,26,1)+tag(240,240,'1 A = عبور 1 C في كل ثانية',K.neg,K.negL,14)+T(240,280,'Q = I × t',{s:18,c:K.grn,ltr:1});return SV(s)};
const mA=()=>ladder([['1 A','1 C/s'],['1 mA','0.001 A'],['1 µA','0.000 001 A']]);
const pdIdea=()=>{let s=W('M40,150 H440')+lampS(240,150,1,22);s+=`<g>${mv('M40,150 H440',4)}<circle r="16" fill="url(#gP)"/><rect x="-8" y="-40" width="16" height="22" fill="#fde047"><animate attributeName="height" values="22;22;0;0" keyTimes="0;.4;.6;1" dur="4s" repeatCount="indefinite"/></rect></g>`;
 return SV(s+tag(240,60,'كل 1 C يعطي المصباح طاقة',K.amb,K.ambL,13)+tag(240,250,'1 V = 1 J/C',K.grn,K.grnL,15))};
const emf=()=>{let s=`<rect x="140" y="110" width="200" height="80" rx="14" fill="#f59e0b"/><rect x="340" y="132" width="14" height="36" rx="3" fill="#475569"/>`+T(240,158,'1.5 V',{s:22,c:'#fff',ltr:1})+W('M140,150 H90 V60 H190',K.ink,2.5)+W('M354,150 H400 V60 H290',K.ink,2.5)+meter(240,60,'V',K.grn);
 return SV(s+tag(240,250,'القوة الدافعة: فرق الجهد بين قطبي المصدر',K.grn,K.grnL,13))};
const notForce=()=>{let s=card(30,60,190,170)+T(125,140,'N',{s:60,c:K.mute,w:900,ltr:1})+`<line x1="60" y1="90" x2="190" y2="200" stroke="${K.pos}" stroke-width="6"/>`+T(125,212,'ليست قوة',{s:14,c:K.pos});
 s+=card(260,60,190,170,K.grnL,K.grn)+T(355,140,'V',{s:60,c:K.grn,w:900,ltr:1})+T(355,212,'بل جهد',{s:14,c:K.grn});return SV(s+tag(240,276,'«القوة الدافعة» اسم تاريخي فقط',K.ink,K.ambL,12))};
const vParallel=()=>{let s=W(LOOP)+flow(CCW,8,5)+W('M400,110 H450 V190 H400',K.grn,2.5)+cellH(240,70)+lampS(400,150)+meter(450,150,'V',K.grn)+`<circle cx="400" cy="110" r="4" fill="${K.grn}"/><circle cx="400" cy="190" r="4" fill="${K.grn}"/>`;
 return SV(s+tag(240,276,'الفولتميتر على التوازي بين طرفي المكوّن',K.grn,K.grnL,13))};
const v220=()=>{let s=card(30,80,180,140)+T(120,150,'220 V',{s:40,c:K.neg,w:900,ltr:1})+ARW(222,150,268,150,K.ink,4)+card(280,80,170,140,K.grnL,K.grn)+T(365,140,'220 J',{s:34,c:K.grn,w:800,ltr:1})+T(365,186,'لكل كولوم',{s:15,c:K.grn});return SV(s)};
const anaDig=()=>{let s=card(30,40,200,200)+`<path d="M60 170 A70 70 0 0 1 200 170" fill="none" stroke="${K.ink}" stroke-width="3"/>`;for(let k=0;k<=10;k++){const a=Math.PI+k*Math.PI/10;s+=tick(130+64*Math.cos(a),170+64*Math.sin(a),130+72*Math.cos(a),170+72*Math.sin(a),K.ink,2)}
 s+=`<line x1="130" y1="170" x2="${f(130+60*Math.cos(Math.PI*1.62))}" y2="${f(170+60*Math.sin(Math.PI*1.62))}" stroke="${K.pos}" stroke-width="3"/>`+T(130,222,'تناظري: نقدّر من المؤشر',{s:13});
 s+=card(250,40,200,200)+lcd(350,140,'3.47 V',130)+T(350,222,'رقمي: قراءة مباشرة',{s:13});return SV(s)};
const elecFlow=()=>flowD('🔋','المصدر',[['المكوّنات','مصباح، محرك…',1,K.neg],['المحيط','ضوء وحرارة وصوت',1,K.pos]],'الدائرة تنقل الطاقة من المصدر');
const kettle=()=>{let s=`<path d="M150 250 h150 l-14 -130 a60 30 0 0 0 -122 0z" fill="#e2e8f0" stroke="${K.ink}" stroke-width="3"/><path d="M300 150 q50 0 40 60 l-34 -6" fill="none" stroke="${K.ink}" stroke-width="5"/>`;
 [0,1,2].forEach(i=>s+=`<path d="M${200+i*20} 80 q-10 -15 0 -30 q10 -15 0 -30" fill="none" stroke="#cbd5e1" stroke-width="4">${an('opacity','0;1;0',2,` begin="${i*.5}s"`)}</path>`);
 return SV(s+tag(380,90,'2000 W',K.amb,K.ambL,18)+tag(240,286,'2000 J من الطاقة في كل ثانية',K.ink,'#fff',13))};
const piv=()=>{let s=W(LOOP)+flow(CCW,8,4)+cellH(240,70,'12 V')+lampS(400,150)+meter(240,230,'A');s+=card(110,105,180,90,K.grnL,K.grn)+T(200,140,'P = 2 A × 12 V',{s:14,c:K.grn,ltr:1})+T(200,176,'= 24 W',{s:20,c:K.grn,w:800,ltr:1});return SV(s)};
const ePt=()=>{let s=card(30,50,420,190,K.grnL,K.grn)+T(240,94,'مدفأة 1000 W تعمل دقيقتين',{s:16})+T(240,140,'t = 2 × 60 = 120 s',{s:18,c:K.neg,ltr:1})+T(240,180,'E = 1000 × 120',{s:18,c:K.grn,ltr:1})+T(240,220,'= 120 000 J',{s:22,c:K.grn,w:800,ltr:1});
 return SV(s+tag(240,278,'الزمن بالثواني دائمًا',K.pos,K.posL,13))};
const label=()=>{let s=`<rect x="120" y="50" width="240" height="180" rx="12" fill="#f8fafc" stroke="${K.ink}" stroke-width="3"/>`+T(240,90,'MODEL KT-20',{s:14,c:K.mute,ltr:1})+T(240,140,'220 V ~ 50 Hz',{s:20,ltr:1})+T(240,190,'2000 W',{s:30,c:K.pos,w:900,ltr:1});
 return SV(s+tag(240,276,'القدرة المكتوبة: أقصى قدرة يسحبها الجهاز',K.ink,K.ambL,12))};

/* ===== 9-16 المقاومة ===== */
const resist=()=>{let s=`<rect x="30" y="100" width="420" height="100" rx="14" fill="#fff7ed" stroke="${K.cuL}" stroke-width="2"/>`;for(let r=0;r<2;r++)for(let c=0;c<8;c++)s+=`<circle cx="${60+c*52+r*26}" cy="${128+r*44}" r="12" fill="${K.cuL}"/>`;
 const P='M30,150 L90,120 L130,170 L190,130 L240,175 L300,125 L350,172 L410,130 L450,150';s+=W(P,K.neg,1.2).replace('/>',' stroke-dasharray="4 5" opacity=".5"/>')+[0,1,2].map(i=>`<circle r="7" fill="url(#gN)">${mv(P,4,-i*1.3)}</circle>`).join('');
 return SV(s+tag(240,60,'المقاومة تمانع مرور التيار، ووحدتها الأوم Ω',K.ink,K.ambL,14)+T(240,240,'الإلكترونات تصطدم بالأيونات',{s:13,c:K.mute}))};
const rvi=()=>propTable('عند ثبات فرق الجهد أو المقاومة',[['R أكبر','I أصغر',0],['V أكبر','I أكبر',1],['R = V ÷ I','I = V ÷ R',1]]);
const ohmUnit=()=>{let s=card(30,60,420,170,K.grnL,K.grn)+T(240,110,'1 Ω = 1 V/A',{s:30,c:K.grn,w:800,ltr:1})+T(240,170,'مقاومة 10 Ω تحتاج 10 V',{s:17})+T(240,206,'ليمر فيها 1 A',{s:17});return SV(s)};
const measureR=()=>{let s=W(LOOP)+flow(CCW,8,5)+W('M200,230 V270 H280 V230',K.grn,2.5)+cellH(240,70)+meter(400,150,'A')+resS(240,230)+meter(240,270,'V',K.grn);
 return SV(s+tag(120,150,'R = V ÷ I',K.ink,K.ambL,15))};
const readings=()=>{let s=card(60,30,360,230);const rows=[['V (V)','I (A)','R (Ω)'],['2.0','0.20','10'],['4.0','0.41','9.8'],['6.0','0.59','10.2']];rows.forEach((r,i)=>r.forEach((c,j)=>s+=T(130+j*110,70+i*42,c,{s:i?15:14,c:i?K.ink:K.mute,ltr:1})));
 s+=tick(80,84,400,84,K.line,2)+T(240,248,'المتوسط R ≈ 10 Ω',{s:17,c:K.grn,ltr:1});return SV(s)};
const lengthR=()=>{let s=W('M60,100 H220',K.cu,6)+T(140,80,'L',{s:16,ltr:1,it:1})+T(300,106,'R',{s:18,c:K.neg,ltr:1})+W('M60,190 H380',K.cu,6)+T(220,170,'2L',{s:16,ltr:1,it:1})+T(430,196,'2R',{s:18,c:K.pos,ltr:1});
 return SV(s+tag(240,270,'ضعف الطول ⟵ ضعف المقاومة',K.ink,K.ambL,14))};
const areaR=()=>{let s=W('M60,100 H380',K.cu,6)+T(430,106,'R',{s:18,c:K.neg,ltr:1})+W('M60,190 H380',K.cu,14)+T(430,196,'R/2',{s:18,c:K.grn,ltr:1})+T(220,80,'A',{s:16,ltr:1,it:1})+T(220,170,'2A',{s:16,ltr:1,it:1});
 return SV(s+tag(240,270,'ضعف مساحة المقطع ⟵ نصف المقاومة',K.ink,K.ambL,14))};
const IV=(inner,lab)=>SV(graph(70,250,360,210,'V (V)','I (A)')+inner+lab);
const ohmic=()=>IV(W('M70,250 L410,70',K.neg,3.5)+pts([[138,214],[206,178],[274,142],[342,106]]),tag(260,60,'مستقيم يمر بالأصل: مقاوم أومي',K.neg,K.negL,13));
const lampIV=()=>IV(W('M70,250 Q160,110 420,90',K.amb,3.5),tag(280,150,'يتقوّس: الفتيل يسخن فتزداد مقاومته',K.amb,K.ambL,12));
const axesVI=()=>IV(W('M70,250 L410,70',K.mute,2),tag(250,282,'الجهد V أفقي لأننا نتحكم فيه، والتيار I رأسي',K.ink,K.ambL,13));

D['9-13-1']={img:null,figs:[refrBasic,towardAway,normalInc,lateral,speeds,nValues],eq:[{f:'n = c / v',parts:[['n','معامل الانكسار','—'],['c','سرعة الضوء في الفراغ','m/s'],['v','سرعته في الوسط','m/s']]},{f:'n = sin i / sin r',parts:[['i','زاوية السقوط','°'],['r','زاوية الانكسار','°']]}],recap:[['↘️','الانكسار: تغيّر السرعة'],['📐','للزجاج نحو العمودي'],['⏸️','السقوط العمودي لا ينحرف'],['💎','n أكبر من 1 ولا وحدة له']]};
D['9-13-2']={img:null,figs:[growR,critical,tir,critBars,fibre,fibreUses],recap:[['📈','الانكسار يكبر حتى 90°'],['🎯','الزاوية الحرجة'],['🔁','الانعكاس الكلي: من الأبطأ وبزاوية أكبر'],['🌐','الألياف البصرية']]};
D['9-14-1']={img:null,figs:[converge,thickThin,construct,beyond2f,magnifier,realVirt],eq:[{f:'m = h<sub>i</sub> / h<sub>o</sub>',parts:[['m','التكبير','—'],['h<sub>i</sub>','طول الصورة','cm'],['h<sub>o</sub>','طول الجسم','cm']]}],recap:[['🔍','المحدبة تجمع الأشعة في F'],['📏','أسمك ⟵ f أقصر'],['🔄','أبعد من F: حقيقية مقلوبة'],['🔎','أقرب من F: مكبّرة تقديرية']]};
D['9-15-1']={img:null,figs:[eFlow,closedOpen,directions,ammeter9,qit,mA],eq:[{f:'I = Q / t',parts:[['I','شدة التيار','A'],['Q','الشحنة','C'],['t','الزمن','s']]}],recap:[['⚡','التيار: تدفق شحنة'],['🔁','دائرة مغلقة ومصدر جهد'],['➡️','الاصطلاحي من الموجب إلى السالب'],['🅰️','الأميتر على التوالي']]};
D['9-15-2']={img:null,figs:[pdIdea,emf,notForce,vParallel,v220,anaDig],eq:[{f:'V = E / Q',parts:[['V','فرق الجهد','V'],['E','الطاقة','J'],['Q','الشحنة','C']]}],recap:[['🔋','فرق الجهد: طاقة لكل كولوم'],['⚡','القوة الدافعة: جهد المصدر'],['Ⓥ','الفولتميتر على التوازي'],['🔢','1 V = 1 J/C']]};
D['9-15-3']={img:null,figs:[elecFlow,kettle,piv,ePt,label],eq:[{f:'P = I × V',parts:[['P','القدرة','W'],['I','التيار','A'],['V','فرق الجهد','V']]},{f:'E = I × V × t',parts:[['E','الطاقة','J'],['t','الزمن','s']]}],recap:[['🔌','الدائرة تنقل الطاقة'],['✖️','P = I × V'],['⏱️','E = P × t بالثواني'],['🏷️','ملصق الجهاز: أقصى قدرة']]};
D['9-16-1']={img:null,figs:[resist,rvi,ohmUnit,measureR,readings,breaker],eq:[{f:'R = V / I',parts:[['R','المقاومة','Ω'],['V','فرق الجهد','V'],['I','شدة التيار','A']]}],recap:[['🚧','المقاومة تمانع التيار'],['Ω','1 Ω = 1 V/A'],['🔬','أميتر توالٍ وفولتميتر توازٍ'],['📊','عدة قراءات ثم المتوسط']]};
D['9-16-2']={img:null,figs:[lengthR,areaR,ohmic,lampIV,axesVI],recap:[['📏','ضعف الطول: ضعف R'],['⭕','ضعف المساحة: نصف R'],['📈','الأومي: مستقيم من الأصل'],['💡','المصباح: منحنٍ']]};

})();
})();
