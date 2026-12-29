/* منصة «فيزيائي» — رسوم عروض الصفين الحادي عشر والثاني عشر. تصميم وإعداد: المعلم سليمان بن سالم العامري © 2026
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

/* ===== أدوات الوحدات ١٠–١٦ ===== */
const ray=(x1,y1,x2,y2,c='#f59e0b',w=3,dash)=>`<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${c}" stroke-width="${w}"${dash?' stroke-dasharray="7 6"':''}/>`+(dash?'':ARW(x1+(x2-x1)*.42,y1+(y2-y1)*.42,x1+(x2-x1)*.58,y1+(y2-y1)*.58,c,w));
const house=(x,y,sc=1)=>`<g transform="translate(${x} ${y}) scale(${sc})"><path d="M-90 0 L0 -70 L90 0z" fill="#b45309"/><rect x="-75" y="0" width="150" height="110" fill="#fde68a" stroke="#a16207" stroke-width="3"/><rect x="-55" y="25" width="40" height="34" fill="#bae6fd" stroke="#475569" stroke-width="2"/><rect x="18" y="45" width="34" height="65" fill="#92400e"/></g>`;
const sun=(x,y,r=34)=>`<g><circle cx="${x}" cy="${y}" r="${r}" fill="#fbbf24"/>${radial(x,y,r+6,r+18,10,1,'#f59e0b',3)}</g>`;
const nucleus=(x,y,n,r=7,seed=1)=>{const R=RN(seed);let s='';for(let i=0;i<n;i++){const a=i*2.4,d=r*.9*Math.sqrt(i);s+=`<circle cx="${f(x+Math.cos(a)*d)}" cy="${f(y+Math.sin(a)*d)}" r="${r}" fill="${R()<.5?'url(#gP)':'url(#gZ)'}"/>`}return s};
const neutron=(x,y)=>`<circle cx="${x}" cy="${y}" r="7" fill="url(#gZ)" stroke="#64748b"/>`;
const mirror=(x,y1,y2)=>`<line x1="${x}" y1="${y1}" x2="${x}" y2="${y2}" stroke="#64748b" stroke-width="5"/>`+Array.from({length:Math.floor((y2-y1)/14)},(_,i)=>`<line x1="${x+3}" y1="${y1+i*14}" x2="${x+12}" y2="${y1+i*14+9}" stroke="#94a3b8" stroke-width="2"/>`).join('');
const flag=(x,y,flip=0,o=1)=>`<g transform="translate(${x} ${y}) scale(${flip?-1:1} 1)" opacity="${o}"><rect x="-3" y="-60" width="6" height="70" fill="#475569"/><path d="M3 -60 h40 l-12 14 l12 14 h-40z" fill="${K.pos}"/></g>`;

/* ===== أدوات الصف الحادي عشر ===== */
const vec=(x1,y1,x2,y2,c,lab,o={})=>ARW(x1,y1,x2,y2,c,o.w||4)+(lab?T((x1+x2)/2+(o.dx||0),(y1+y2)/2+(o.dy||-10),lab,{s:o.s||16,c,ltr:1,w:800,it:o.it}):'');
const tbl=(x,y,cols,rows,cw=110,rh=36)=>{let s=card(x-10,y-28,cols.length*cw+20,(rows.length+1)*rh+20);cols.forEach((c,j)=>s+=T(x+cw/2+j*cw,y,c,{s:14,c:K.neg,ltr:1}));s+=tick(x,y+12,x+cols.length*cw,y+12,K.line,2);
 rows.forEach((r,i)=>r.forEach((c,j)=>s+=T(x+cw/2+j*cw,y+(i+1)*rh,c,{s:14,ltr:1})));return s};
const numLine=(x1,x2,y,a,b,step,fmt=v=>v)=>{let s=W(`M${x1},${y} H${x2}`,K.ink,2);const n=Math.round((b-a)/step);for(let i=0;i<=n;i++){const X=x1+(x2-x1)*i/n;s+=tick(X,y-6,X,y+6,K.ink,1.6)+T(X,y+24,String(fmt(+(a+i*step).toFixed(3))),{s:12,ltr:1,c:K.mute})}return s};
const px=(x1,x2,a,b)=>v=>x1+(x2-x1)*(v-a)/(b-a);

/* ===== 11-1-1 الأدوات ===== */
const tools3=()=>useTiles([['📏','المسطرة: 1 mm'],['🔧','القدمة ذات الورنية: 0.1 mm'],['🔩','الميكروميتر: 0.01 mm']],'نختار الأداة حسب المقدار والدقة');
const vernier=()=>{const X=px(30,450,18,34);let s=`<rect x="20" y="70" width="440" height="60" fill="#e2e8f0" stroke="#475569" stroke-width="2"/>`;
 for(let m=18;m<=34;m++){const x=X(m);s+=tick(x,130,x,m%10===0?92:m%5===0?102:112,K.ink,1.6);if(m%10===0)s+=T(x,88,String(m/10),{s:13,ltr:1})}
 const z=X(23.4);s+=`<rect x="${f(z-10)}" y="130" width="${f(X(23.4+9.9)-z+20)}" height="50" fill="#cbd5e1" stroke="#475569" stroke-width="2"/>`;
 for(let k=0;k<=10;k++){const x=X(23.4+0.9*k);s+=tick(x,130,x,k%5===0?162:150,k===4?K.pos:K.ink,k===4?3:1.6);if(k%5===0)s+=T(x,178,String(k),{s:12,ltr:1})}
 s+=ARW(f(z),222,f(z),186,K.neg,2.5)+T(f(z),240,'صفر الورنية بعد 23 mm',{s:12,c:K.neg})+ARW(X(27),222,X(27),186,K.pos,2.5)+T(X(27)+70,240,'الخط 4 ينطبق',{s:12,c:K.pos});
 return SV(s+tag(240,284,'القراءة = 23 + 4 × 0.1 = 23.4 mm',K.grn,K.grnL,14)+T(240,40,'cm',{s:12,c:K.mute,ltr:1}))};
const micro11=()=>{let s=`<rect x="60" y="108" width="206" height="54" rx="4" fill="#e2e8f0" stroke="#475569" stroke-width="2"/>`+tick(60,135,266,135,K.ink,2);
 for(let i=0;i<=7;i++){const x=70+i*25;s+=tick(x,135,x,116,K.ink,2)+T(x,110,String(i),{s:11,ltr:1})}for(let i=0;i<8;i++){const x=82.5+i*25;s+=tick(x,135,x,148,K.ink,1.6)}
 s+=`<rect x="264" y="94" width="124" height="82" rx="6" fill="#94a3b8" stroke="#475569" stroke-width="2"/>`;for(let j=-3;j<=3;j++){const y=135+j*11;s+=tick(264,y,j%5?278:284,y,K.ink,1.6)+(j%2===0?T(298,y+4,String(23-j),{s:11,ltr:1}):'')}
 s+=tick(264,135,292,135,K.pos,2.6)+`<rect x="388" y="116" width="54" height="38" rx="5" fill="#64748b"/>`;
 return SV(s+tag(110,230,'الجلبة: 7.5 mm',K.ink,'#fff',13)+tag(260,230,'الأسطوانة: 23 × 0.01',K.pos,K.posL,13)+tag(400,230,'= 7.73 mm',K.grn,K.grnL,13))};
const zeroErr=()=>{let s=card(30,40,200,200)+`<rect x="60" y="120" width="60" height="40" fill="#64748b"/><rect x="120" y="120" width="70" height="40" fill="#cbd5e1"/>`+T(130,200,'الفكّان مغلقان',{s:13})+T(130,226,'القراءة +0.03 mm',{s:13,c:K.pos});
 s+=card(250,40,200,200,K.grnL,K.grn)+T(350,100,'القراءة 5.48 mm',{s:15})+T(350,140,'− 0.03',{s:18,c:K.pos,ltr:1})+T(350,190,'= 5.45 mm',{s:22,c:K.grn,w:800,ltr:1});return SV(s+tag(240,280,'افحص خطأ الصفر ثم اطرحه',K.ink,K.ambL,13))};
const variables=()=>{let s=pend(240,40,120,18,2.2);s+=tag(100,220,'المستقل: الطول (نغيّره)',K.neg,K.negL,12)+tag(380,220,'التابع: الزمن الدوري (نقيسه)',K.pos,K.posL,12)+tag(240,266,'المضبوطة: الكتلة وزاوية الإزاحة (ثابتة)',K.grn,K.grnL,12);return SV(s)};
const average=()=>{const X=px(60,420,2.0,3.0);let s=numLine(60,420,200,2.0,3.0,.2);[2.38,2.52,2.44,2.61,2.47,2.31].forEach((v,i)=>s+=`<circle cx="${f(X(v))}" cy="${170-i%3*16}" r="7" fill="${K.neg}" opacity=".8"/>`);
 s+=W(`M${f(X(2.455))},90 V210`,K.grn,3)+T(X(2.455),80,'المتوسط 2.46 s',{s:14,c:K.grn});return SV(s+tag(240,268,'التكرار والمتوسط يقللان الخطأ العشوائي',K.ink,K.ambL,13))};

/* ===== 11-1-2 الدقة والضبط ===== */
const target=(cx,cy,pts,lab,c)=>{let g='';[56,40,24,10].forEach((r,i)=>g+=`<circle cx="${cx}" cy="${cy}" r="${r}" fill="${i%2?'#fff':'#fee2e2'}" stroke="${K.pos}" stroke-width="1.6"/>`);pts.forEach(([dx,dy])=>g+=`<circle cx="${cx+dx}" cy="${cy+dy}" r="5" fill="${K.neg}" stroke="#fff" stroke-width="1.5"/>`);return g+T(cx,cy+84,lab,{s:13,c})};
const accur=()=>SV(target(130,130,[[30,-28],[-34,20],[26,32],[-22,-34],[4,40]],'غير دقيقة: بعيدة عن المركز',K.pos)+target(350,130,[[6,-4],[-5,6],[4,7],[-6,-6],[2,-1]],'دقيقة: قريبة من القيمة الحقيقية',K.grn)+T(240,30,'الدقة Accuracy',{s:16}));
const precis=()=>SV(target(130,130,[[30,-28],[-34,20],[26,32],[-22,-34],[4,40]],'غير مضبوطة: متشتتة',K.pos)+target(350,130,[[30,-26],[34,-22],[28,-20],[35,-28],[31,-31]],'مضبوطة: متقاربة (لكنها غير دقيقة)',K.amb)+T(240,30,'الضبط Precision',{s:16}));
const randomErr=()=>{let s=W('M40,150 H440',K.grn,3).replace('/>',' stroke-dasharray="8 6"/>')+T(440,140,'القيمة الحقيقية',{s:12,c:K.grn,a:'end'});[[70,118],[120,178],[170,132],[220,170],[270,124],[320,182],[370,140],[420,166]].forEach(([x,y])=>s+=`<circle cx="${x}" cy="${y}" r="7" fill="${K.neg}"/>`);
 return SV(s+tag(240,250,'عشوائي: تشتت على الجانبين ⟵ يقل بالتكرار والمتوسط',K.neg,K.negL,12))};
const sysErr=()=>{let s=W('M40,190 H440',K.grn,3).replace('/>',' stroke-dasharray="8 6"/>')+T(440,214,'القيمة الحقيقية',{s:12,c:K.grn,a:'end'});[70,140,210,280,350,420].forEach((x,i)=>s+=`<circle cx="${x}" cy="${120+(i%2)*4}" r="7" fill="${K.pos}"/>`);
 s+=dim(60,122,60,190,'+2 mm',K.amb,{dx:30,s:13});return SV(s+tag(240,270,'منتظم: كل القراءات مزاحة بالمقدار نفسه ⟵ صحّح الأداة',K.pos,K.posL,12))};
const uncert=()=>{const X=px(60,420,9.4,10.2);let s=numLine(60,420,180,9.4,10.2,.2)+`<rect x="${f(X(9.6))}" y="150" width="${f(X(10.0)-X(9.6))}" height="20" rx="6" fill="${K.amb}" opacity=".45"/><circle cx="${f(X(9.8))}" cy="160" r="8" fill="${K.neg}"/>`;
 return SV(s+tag(240,80,'g = 9.8 ± 0.2 m s⁻²',K.neg,K.negL,16)+T(240,250,'القيمة الحقيقية متوقعة في الشريط',{s:14,c:K.mute}))};

/* ===== 11-1-3 حساب عدم اليقين ===== */
const smallDiv=()=>{let s=ruler(60,120,9,40)+`<rect x="60" y="90" width="${4.6*40}" height="26" rx="5" fill="${K.cuL}" stroke="${K.cu}" stroke-width="2"/>`;return SV(s+tag(240,220,'عدم اليقين = أصغر تدريج: 4.6 ± 0.1 cm',K.ink,K.ambL,14))};
const halfRange=()=>{const X=px(60,420,2.2,2.7);let s=numLine(60,420,200,2.2,2.7,.1);[2.3,2.5,2.4,2.6].forEach((v,i)=>s+=`<circle cx="${f(X(v))}" cy="170" r="8" fill="${K.neg}"/>`);
 s+=dim(X(2.3),130,X(2.6),130,'المدى 0.3',K.amb,{dy:-10,s:13});return SV(s+tag(240,60,'Δx = (2.6 − 2.3) ÷ 2 = 0.15',K.grn,K.grnL,15)+T(240,262,'النتيجة: 2.45 ± 0.15 s',{s:15,c:K.neg}))};
const pctU=()=>{let s=card(40,60,400,170,K.grnL,K.grn)+T(240,110,'%Δ = (0.15 ÷ 2.45) × 100%',{s:17,c:K.grn,ltr:1})+T(240,170,'≈ 6.1 %',{s:30,c:K.grn,w:900,ltr:1});return SV(s+T(240,262,'النسبة المئوية لعدم اليقين',{s:14,c:K.mute}))};
const addU=()=>{let s=`<rect x="60" y="80" width="200" height="30" rx="6" fill="#93c5fd"/><rect x="260" y="80" width="100" height="30" rx="6" fill="#fca5a5"/>`+T(160,100,'10.0 ± 0.1',{s:14,ltr:1})+T(310,100,'5.0 ± 0.1',{s:13,ltr:1});
 s+=`<rect x="60" y="150" width="300" height="30" rx="6" fill="#c4b5fd"/>`+T(210,170,'15.0 ± 0.2 cm',{s:15,ltr:1});return SV(s+tag(240,250,'الجمع والطرح: نجمع قيم عدم اليقين المطلقة',K.ink,K.ambL,13))};
const mulU=()=>{let s=`<rect x="140" y="60" width="200" height="120" fill="#e0f2fe" stroke="#0369a1" stroke-width="2"/>`+T(240,52,'l ± 2%',{s:15,ltr:1})+T(360,124,'w ± 3%',{s:15,ltr:1,a:'start'})+T(240,128,'A = l × w',{s:16,ltr:1});
 return SV(s+tag(240,226,'%ΔA = 2% + 3% = 5%',K.grn,K.grnL,16)+T(240,272,'الضرب والقسمة: نجمع النسب المئوية',{s:14,c:K.mute}))};
const powU=()=>{let s=`<circle cx="130" cy="140" r="70" fill="url(#gZ)"/>`+W('M130,140 H200',K.pos,3)+T(165,130,'r',{s:18,c:K.pos,ltr:1,it:1});
 s+=card(240,60,220,160,K.grnL,K.grn)+T(350,100,'r ± 5%',{s:17,ltr:1})+T(350,140,'V ∝ r³',{s:17,ltr:1})+T(350,190,'%ΔV = 3 × 5% = 15%',{s:15,c:K.grn,w:800,ltr:1});return SV(s+tag(240,272,'القوة n: اضرب النسبة المئوية في n',K.ink,K.ambL,13))};

/* ===== 11-1-4 الجداول والتمثيلات ===== */
const tableHd=()=>SV(tbl(130,60,['l / m','T / s'],[['0.20','0.90'],['0.40','1.27'],['0.60','1.55'],['0.80','1.79']])+tag(240,270,'رأس العمود: الكمية / الوحدة، وعدد عشري ثابت',K.ink,K.ambL,12));
const axesInd=()=>SV(graph(70,250,360,210,'','')+tag(330,282,'ما نغيّره: أفقي',K.neg,K.negL,12)+tag(150,30,'ما نقيسه: رأسي',K.pos,K.posL,12));
const crosses=()=>{let s=graph(60,250,380,220,'','');[[100,218],[160,190],[220,168],[280,136],[340,114],[400,86]].forEach(([x,y])=>s+=T(x,y+6,'×',{s:20,c:K.neg,w:800,ltr:1}));return SV(s+tag(240,30,'النقاط تشغل أكثر من نصف الورقة',K.ink,K.ambL,13))};
const bestFit=()=>{let s=graph(60,250,380,220,'','');[[100,214],[160,196],[220,160],[280,142],[340,108],[400,92]].forEach(([x,y])=>s+=T(x,y+6,'×',{s:20,c:K.neg,w:800,ltr:1}));s+=W('M70,236 L430,74',K.pos,3);return SV(s+tag(240,30,'خط أفضل مطابقة: النقاط موزعة بالتساوي على جانبيه',K.pos,K.posL,12))};
const gradient=()=>{let s=graph(60,250,380,220,'x','y')+W('M60,230 L430,60',K.neg,3)+W('M110,207 H390 V78',K.amb,3)+T(250,226,'Δx',{s:16,c:K.amb,ltr:1})+T(404,150,'Δy',{s:16,c:K.amb,ltr:1,a:'start'});
 return SV(s+tag(220,40,'الميل m = Δy ÷ Δx بمثلث كبير',K.grn,K.grnL,13))};
const ymxc=()=>{let s=graph(60,250,380,220,'x','y')+W('M60,200 L430,60',K.neg,3)+`<circle cx="60" cy="200" r="7" fill="${K.pos}"/>`+T(46,206,'c',{s:18,c:K.pos,ltr:1,a:'end',it:1})+T(300,96,'m الميل',{s:15,c:K.neg});
 return SV(s+tag(250,30,'y = m x + c',K.ink,K.ambL,17))};

/* ===== 11-1-5 وحدات SI ===== */
const baseSI=()=>tiles6([['kg','الكتلة'],['m','الطول'],['s','الزمن'],['A','التيار'],['K','درجة الحرارة'],['mol','كمية المادة']],'الكميات الأساسية ووحداتها');
const derived=()=>{let s=card(30,40,420,220);[['السرعة','m s⁻¹'],['القوة N','kg m s⁻²'],['الطاقة J','kg m² s⁻²']].forEach(([a,b],i)=>s+=T(420,94+i*64,a,{s:16,a:'end'})+T(80,94+i*64,b,{s:20,c:K.neg,a:'start',ltr:1}));return SV(s)};
const prefixes=()=>{let s='';[['n','10⁻⁹'],['μ','10⁻⁶'],['m','10⁻³'],['k','10³'],['M','10⁶'],['G','10⁹']].forEach(([p,v],i)=>{const x=20+i*76;s+=card(x,90,68,100,i<3?K.negL:K.posL,i<3?K.neg:K.pos)+T(x+34,140,p,{s:30,w:900,ltr:1,c:i<3?K.neg:K.pos})+T(x+34,174,v,{s:13,ltr:1})});
 return SV(s+T(240,60,'البادئات',{s:16})+tag(240,250,'نانو، ميكرو، ملّي، كيلو، ميجا، جيجا',K.ink,K.ambL,13))};
const homog=()=>{let s=card(30,50,420,190)+T(240,96,'s = u t + ½ a t²',{s:22,ltr:1})+T(240,150,'m = (m s⁻¹)(s) + (m s⁻²)(s²)',{s:16,c:K.neg,ltr:1})+T(240,200,'m = m + m',{s:20,c:K.grn,w:800,ltr:1});return SV(s+tag(240,280,'متجانسة: الوحدات متساوية على الطرفين',K.grn,K.grnL,13))};
const notEnough=()=>{let s=card(30,50,420,190,K.ambL,K.amb)+T(240,100,'s = u t + a t²',{s:22,ltr:1})+T(240,150,'متجانسة أيضًا!',{s:17,c:'#92400e'})+T(240,200,'لكنها خاطئة: تنقصها ½',{s:16,c:K.pos});return SV(s+tag(240,280,'التجانس شرط ضروري لكنه غير كافٍ',K.ink,'#fff',13))};

/* ===== 11-2-1 المسافة والإزاحة ===== */
const P21='M70,220 C120,60 220,60 260,150 S380,260 410,90';
const distance=()=>{let s=W(P21,K.amb,5)+`<circle cx="70" cy="220" r="9" fill="${K.grn}"/><circle cx="410" cy="90" r="9" fill="${K.pos}"/>`+dotOn(P21,4,K.neg)+T(70,250,'A',{s:16,ltr:1})+T(424,80,'B',{s:16,ltr:1});
 return SV(s+tag(240,280,'المسافة: طول المسار كله (كمية عددية)',K.amb,K.ambL,13))};
const displacement2=()=>{let s=W(P21,K.line,4)+`<circle cx="70" cy="220" r="9" fill="${K.grn}"/><circle cx="410" cy="90" r="9" fill="${K.pos}"/>`+vec(70,220,404,92,K.neg,'')+T(70,250,'A',{s:16,ltr:1})+T(424,80,'B',{s:16,ltr:1});
 return SV(s+tag(240,280,'الإزاحة: خط مستقيم من البداية للنهاية مع الاتجاه',K.neg,K.negL,13))};
const roundTrip=()=>{const P='M240,60 a150,90 0 1,1 -0.1,0';let s=`<ellipse cx="240" cy="150" rx="150" ry="90" fill="none" stroke="#fca5a5" stroke-width="16"/>`+`<circle r="9" fill="${K.neg}">${mv(P,4)}</circle><circle cx="240" cy="60" r="8" fill="${K.grn}"/>`;
 return SV(s+T(240,150,'دورة كاملة',{s:15})+tag(240,272,'المسافة 400 m ، الإزاحة 0',K.ink,K.ambL,15))};
const dGeS=()=>{let s=W(P21,K.amb,4)+vec(70,220,404,92,K.neg,'')+`<rect x="60" y="250" width="330" height="14" rx="6" fill="${K.amb}"/>`;return SV(s+T(240,30,'المسافة ≥ مقدار الإزاحة',{s:16})+`<rect x="60" y="270" width="280" height="14" rx="6" fill="${K.neg}"/>`+T(450,262,'المسافة',{s:12,c:K.amb,a:'end'})+T(450,284,'الإزاحة',{s:12,c:K.neg,a:'end'}))};
const signs=()=>{const X=px(40,440,-5,5);let s=numLine(40,440,180,-5,5,1);s+=vec(X(0),140,X(4),140,K.grn,'+4 m',{dy:-12})+vec(X(0),100,X(-3),100,K.pos,'−3 m',{dy:-12});return SV(s+tag(240,260,'الإشارة تدل على الاتجاه على خط مستقيم',K.ink,K.ambL,13))};

/* ===== 11-2-2 السرعة والسرعة المتجهة ===== */
const speedScalar=()=>{let s=`<path d="M30 230 C150 230 150 80 260 80 S420 160 460 140" fill="none" stroke="#94a3b8" stroke-width="18"/>`+`<g>${carS(0,0)}<animateMotion dur="4s" repeatCount="indefinite" rotate="auto" path="M30,224 C150,224 150,74 260,74 S420,154 460,134"/></g>`;
 return SV(s+tag(240,286,'السرعة = المسافة ÷ الزمن: مقدار فقط',K.amb,K.ambL,13))};
const velVec=()=>{let s=floor(20,460,200)+carS(140,198)+vec(190,150,360,150,K.neg,'v = 20 m s⁻¹',{dy:-14});return SV(s+tag(240,262,'السرعة المتجهة = الإزاحة ÷ الزمن: مقدار واتجاه',K.neg,K.negL,13))};
const unitMS=()=>conversion('m/s','m s⁻¹','الطريقة المألوفة','طريقة الكتابة العلمية');
const avgInst=()=>{let s=graph(60,250,380,210,'t','v')+W('M60,230 C140,60 240,240 330,110 S420,80 440,100',K.neg,3)+W('M60,160 H440',K.amb,2.5).replace('/>',' stroke-dasharray="8 6"/>')+T(440,150,'المتوسط',{s:13,c:K.amb,a:'end'});
 s+=`<circle cx="330" cy="110" r="7" fill="${K.pos}"/>`+tag(330,80,'لحظية',K.pos,K.posL,12);return SV(s)};
const measureV=()=>useTiles([['🚦','بوابات ضوئية ومؤقت'],['🎞️','شريط المؤقت'],['📹','التصوير']],'قياس السرعة في المختبر');
const negV=()=>{const X=px(40,440,-6,6);let s=numLine(40,440,190,-6,6,2)+`<g>${carS(0,0)}${tr('translate',`${X(3)} 170;${X(-3)} 170;${X(3)} 170`,4,' calcMode="discrete" keyTimes="0;.99;1"').replace('discrete','linear')}</g>`;
 s+=vec(X(1),120,X(-3),120,K.pos,'v = −3 m s⁻¹',{dy:-14});return SV(s+tag(240,270,'السالب: الحركة في الاتجاه المعاكس',K.pos,K.posL,13))};

/* ===== 11-2-3 الإزاحة-الزمن ===== */
const ST=(inner)=>SV(graph(60,250,380,210,'t / s','s / m')+inner);
const stSlope=()=>ST(W('M60,240 L420,70',K.neg,3.5)+W('M120,212 H360 V99',K.amb,3)+T(240,232,'Δt',{s:15,c:K.amb,ltr:1})+T(372,160,'Δs',{s:15,c:K.amb,ltr:1,a:'start'})+tag(200,50,'الميل = Δs ÷ Δt = السرعة المتجهة',K.grn,K.grnL,13));
const stTwo=()=>ST(W('M60,250 L240,50',K.pos,3.5)+W('M60,250 L430,150',K.neg,3.5)+tag(200,70,'أشد: أسرع',K.pos,K.posL,12)+tag(390,130,'أبطأ',K.neg,K.negL,12));
const stRest=()=>ST(W('M60,120 H430',K.amb,3.5)+dotOn('M60,120 H430',4,K.amb)+tag(240,90,'أفقي: ساكن',K.amb,K.ambL,13));
const stBack=()=>ST(W('M60,250 L240,70 L430,230',K.neg,3.5)+dotOn('M60,250 L240,70 L430,230',5)+tag(360,110,'ميل سالب: يعود نحو البداية',K.pos,K.posL,12));
const stCurve=()=>{const x0=308.4,y0=174.4,m=-252/348;return ST(W('M60,250 Q300,250 430,40',K.pos,3.5)+W(`M${f(x0-120)},${f(y0-120*m)} L${f(x0+100)},${f(y0+100*m)}`,K.amb,2.5)+`<circle cx="${x0}" cy="${y0}" r="6" fill="${K.amb}"/>`+tag(190,60,'ميل المماس = السرعة اللحظية',K.amb,K.ambL,13))};

/* ===== 11-2-4 جمع المتجهات ===== */
const headTail=()=>{let s=vec(60,230,260,230,K.neg,'A',{dy:24,it:1})+vec(260,230,380,90,K.pos,'B',{dx:18,it:1})+vec(60,230,380,90,K.grn,'R',{dx:-20,dy:-14,it:1});return SV(s+tag(240,40,'الرأس إلى الذيل: R من ذيل A إلى رأس B',K.ink,K.ambL,13))};
const pyth=()=>{let s=vec(80,240,320,240,K.neg,'4 N',{dy:24})+vec(320,240,320,60,K.pos,'3 N',{dx:30})+vec(80,240,320,60,K.grn,'5 N',{dx:-30,dy:-10})+W('M300,240 v-20 h20',K.ink,2)+arc(80,240,70,0,-0.6435,K.amb,3)+T(165,224,'θ',{s:16,c:K.amb,ltr:1});
 return SV(s+tag(380,140,'R = √(4² + 3²) = 5 N',K.grn,K.grnL,12)+tag(380,180,'tan θ = 3 ÷ 4',K.amb,K.ambL,12))};
const plane=()=>{let s=vec(120,250,120,60,K.neg,'200 km/h',{dx:-50})+vec(120,60,220,60,K.amb,'رياح 50',{dy:-12})+vec(120,250,220,60,K.grn,'',{})+T(210,170,'المحصلة ≈ 206 km/h',{s:13,c:K.grn,a:'start'});
 s+=`<g transform="translate(330 150) rotate(-62)"><path d="M0 -40 q6 8 6 30 v50 l30 18 v9 l-30 -8 v15 l10 8 v6 l-16 -5 l-16 5 v-6 l10 -8 v-15 l-30 8 v-9 l30 -18 v-50 q0 -22 6 -30z" fill="#94a3b8"/></g>`;return SV(s)};
const subtract=()=>{let s=vec(300,150,410,80,K.pos,'B',{dx:14,it:1})+vec(60,200,250,200,K.neg,'A',{dy:24,it:1})+ARW(250,200,140,270,K.pos,4).replace('<g','<g opacity=".75"')+T(170,250,'−B',{s:16,c:K.pos,ltr:1,it:1})+vec(60,200,140,270,K.grn,'',{});
 return SV(s+T(80,250,'A − B',{s:15,c:K.grn,ltr:1,w:800})+tag(240,40,'A − B = A + (−B)',K.ink,K.ambL,16)+T(330,286,'معكوس B: المقدار نفسه والاتجاه معاكس',{s:13,c:K.mute}))};
const deltaV=()=>{let s=floor(60,420,250)+`<circle cx="240" cy="226" r="20" fill="url(#gN)"/>`+vec(150,80,150,200,K.neg,'u = 5 ↓',{dx:-44})+vec(330,200,330,100,K.pos,'v = 4 ↑',{dx:44});
 return SV(s+tag(240,40,'Δv = v − u = 4 − (−5) = 9 m s⁻¹ للأعلى',K.grn,K.grnL,13))};

/* ===== 11-2-5 العددية والمتجهة ===== */
const scalars=()=>tiles6([['📏','المسافة'],['⏱️','الزمن'],['⚖️','الكتلة'],['⚡','الطاقة'],['🌡️','درجة الحرارة'],['🚀','السرعة']],'كميات عددية: مقدار فقط');
const vectors=()=>tiles6([['↗️','الإزاحة'],['➡️','السرعة المتجهة'],['⏩','التسارع'],['💪','القوة'],['⬇️','الوزن'],['🎱','الزخم']],'كميات متجهة: مقدار واتجاه');
const arrowLen=()=>{let s=vec(60,110,180,110,K.neg,'10 N',{dy:-14})+vec(60,200,300,200,K.pos,'20 N',{dy:-14});return SV(s+tag(240,270,'طول السهم = المقدار، واتجاهه = الاتجاه',K.ink,K.ambL,13))};
const addCompare=()=>{let s=card(20,30,210,230)+T(125,64,'عددية',{s:16})+T(125,150,'3 + 4 = 7',{s:24,ltr:1});s+=card(250,30,210,230)+T(355,64,'متجهة متعامدة',{s:15})+vec(280,220,400,220,K.neg,'4',{dy:22})+vec(400,220,400,130,K.pos,'3',{dx:16})+vec(280,220,400,130,K.grn,'5',{dx:-14});return SV(s)};
const wMass=()=>{let s=box(170,80,140,90,'m = 5 kg','#fde68a','#a16207')+FA(240,170,240,260,'W = 50 N',K.pos,5,{d:-4,dx:70,dy:-30});return SV(s+tag(100,40,'الكتلة: عددية',K.ink,K.ambL,13)+tag(380,40,'الوزن: متجه للأسفل',K.pos,K.posL,13))};

D['11-1-1']={img:null,figs:[tools3,vernier,micro11,zeroErr,variables,average],recap:[['📏','الأداة حسب الدقة'],['🔧','القدمة: رئيسي + ورنية × 0.1'],['0️⃣','اطرح خطأ الصفر'],['🔁','كرّر وخذ المتوسط']]};
D['11-1-2']={img:null,figs:[accur,precis,randomErr,sysErr,uncert],recap:[['🎯','الدقة: القرب من الحقيقية'],['🔗','الضبط: تقارب القراءات'],['🎲','العشوائي يقل بالتكرار'],['📐','المنتظم يُصحّح بالأداة']]};
D['11-1-3']={img:null,figs:[smallDiv,halfRange,pctU,addU,mulU,powU],eq:[{f:'Δx = (x<sub>max</sub> − x<sub>min</sub>) / 2',parts:[['Δx','عدم اليقين المطلق','وحدة الكمية']]},{f:'%Δ = (Δx / x) × 100%',parts:[['%Δ','النسبة المئوية لعدم اليقين','%']]}],recap:[['📏','قراءة واحدة: أصغر تدريج'],['↔️','تكرار: نصف المدى'],['➕','الجمع: المطلقة'],['✖️','الضرب: النسب المئوية']]};
D['11-1-4']={img:null,figs:[tableHd,axesInd,crosses,bestFit,gradient,ymxc],eq:[{f:'y = m x + c',parts:[['m','الميل','وحدة y ÷ وحدة x'],['c','المقطع الصادي','وحدة y']]}],recap:[['📋','الكمية / الوحدة في الرأس'],['📈','المستقل أفقي'],['➖','خط أفضل مطابقة'],['📐','الميل بمثلث كبير']]};
D['11-1-5']={img:null,figs:[baseSI,derived,prefixes,homog,notEnough],recap:[['🧱','ست كميات أساسية'],['🧮','المشتقة من الأساسية'],['🔢','البادئات من n إلى G'],['⚖️','التجانس ضروري لا كافٍ']]};
D['11-2-1']={img:null,figs:[distance,displacement2,roundTrip,dGeS,signs],recap:[['🛣️','المسافة عددية'],['➡️','الإزاحة متجهة'],['🔄','العودة للبداية: إزاحة صفر'],['➖','الإشارة تدل على الاتجاه']]};
D['11-2-2']={img:null,figs:[speedScalar,velVec,unitMS,avgInst,measureV,negV],eq:[{f:'v = Δs / Δt',parts:[['v','السرعة المتجهة','m s⁻¹'],['Δs','الإزاحة','m'],['Δt','الزمن','s']]}],recap:[['🚗','السرعة عددية'],['➡️','السرعة المتجهة متجهة'],['⏱️','المتوسطة واللحظية'],['⬅️','السالبة: اتجاه معاكس']]};
D['11-2-3']={img:null,figs:[stSlope,stTwo,stRest,stBack,stCurve],eq:[{f:'v = Δs / Δt',parts:[['Δs / Δt','ميل منحنى الإزاحة-الزمن','m s⁻¹']]}],recap:[['📈','الميل = السرعة المتجهة'],['➖','أفقي: ساكن'],['↘️','ميل سالب: يعود'],['📐','المماس: السرعة اللحظية']]};
D['11-2-4']={img:null,figs:[headTail,pyth,plane,subtract,deltaV],eq:[{f:'R = √(A² + B²)',parts:[['R','المحصلة','وحدة المتجه']]},{f:'tan θ = B / A',parts:[['θ','اتجاه المحصلة','°']]}],recap:[['➡️','الرأس إلى الذيل'],['📐','المتعامدان: فيثاغورس'],['✈️','الطائرة والرياح'],['➖','A − B = A + (−B)']]};
D['11-2-5']={img:null,figs:[scalars,vectors,arrowLen,addCompare,wMass],recap:[['🔢','العددية: مقدار فقط'],['➡️','المتجهة: مقدار واتجاه'],['📏','طول السهم = المقدار'],['⚖️','الوزن متجه والكتلة عددية']]};

})();
})();
