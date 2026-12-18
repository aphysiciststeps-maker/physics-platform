/* منصة «فيزيائي» — مشغّل الأفلام التعليمية: مشاهد مرسومة ومتحركة، راوٍ، ترجمة، وأسئلة داخل الفيلم. تصميم وإعداد: المعلم سليمان بن سالم العامري © 2026 */
(function(){
const W=1280,H=720,S={};
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),ez=x=>{x=cl(x);return x*x*(3-2*x)},seg=(t,a,b)=>ez((t-a)/(b-a)),mix=(a,b,p)=>a+(b-a)*p;
const rnd=i=>{const s=Math.sin(i*127.1+311.7)*43758.5453;return s-Math.floor(s)};
/* ---------- صوت خافت ومؤثرات ---------- */
let AC=null,bus=null,pad=null;
function audio(){if(AC)return AC;try{AC=new (window.AudioContext||window.webkitAudioContext)();bus=AC.createGain();bus.gain.value=1;bus.connect(AC.destination)}catch(e){}return AC}
function music(on){if(!audio())return;if(on&&!pad){AC.resume();const g=AC.createGain();g.gain.value=0;g.gain.linearRampToValueAtTime(.022,AC.currentTime+2);const lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.value=700;g.connect(lp);lp.connect(bus);
  const ch=[[146.8,220,293.7,349.2],[116.5,174.6,233.1,293.7],[130.8,196,261.6,329.6],[110,164.8,220,261.6]];const os=ch[0].map((f,i)=>{const o=AC.createOscillator();o.type=i%2?'triangle':'sine';o.frequency.value=f;o.connect(g);o.start();return o});
  let n=0;const iv=setInterval(()=>{n=(n+1)%4;os.forEach((o,i)=>o.frequency.setTargetAtTime(ch[n][i],AC.currentTime,.6))},5200);pad={g,os,iv}}
 if(!on&&pad){const p=pad;pad=null;clearInterval(p.iv);p.g.gain.cancelScheduledValues(AC.currentTime);p.g.gain.setTargetAtTime(0,AC.currentTime,.2);setTimeout(()=>p.os.forEach(o=>o.stop()),900)}}
const FX={pop:[520,880,.12,'sine'],whoosh:[700,120,.45,'sine'],zap:[1800,90,.22,'sawtooth'],boom:[110,32,.7,'sine'],ding:[880,1320,.4,'triangle'],ouch:[300,900,.18,'square']};
function fx(n){if(!pad||!FX[n])return;const[a,b,d,t]=FX[n],o=AC.createOscillator(),g=AC.createGain(),T=AC.currentTime;o.type=t;o.frequency.setValueAtTime(a,T);o.frequency.exponentialRampToValueAtTime(b,T+d);g.gain.setValueAtTime(t==='square'||t==='sawtooth'?.035:.11,T);g.gain.exponentialRampToValueAtTime(.0005,T+d);o.connect(g);g.connect(bus);o.start();o.stop(T+d)}
/* ---------- أفلام مولَّدة من رسوم الدرس (لما لم يُكتب له فيلم قصصي بعد) ---------- */
function auto(x,A){const l=x.l,IL=window.ILLUS?ILLUS.forLesson(x.id):[],sc=[],col='#38bdf8';
 const sky=(c,t)=>{const g=c.createLinearGradient(0,0,W,H);g.addColorStop(0,'#0b1230');g.addColorStop(1,'#14304f');c.fillStyle=g;c.fillRect(0,0,W,H);for(let i=0;i<70;i++){const z=.3+rnd(i)*.7,px=(rnd(i+9)*W+t*14*z)%W,py=rnd(i+50)*H;c.globalAlpha=z*.6;c.fillStyle=i%6?'#9fc9ea':col;c.beginPath();c.arc(px,py,1+z*2.2,0,7);c.fill()}c.globalAlpha=1};
 sc.push({draw:sky,html:()=>`<div class="fk big"><small>${A.GNAME[x.g]} · ${x.unit.t}</small><b>${l.t}</b></div>`,lines:[{s:'موضوعنا اليوم: '+l.t+'. راقب الحركة جيدًا.'}]});
 const ch=SHOW.chunk(l.p);
 ch.forEach((pts,k)=>{const il=IL[k%IL.length];sc.push({draw:sky,html:()=>il?`<div class="fscreen">${il.svg}</div><div class="fkey"></div>`:'<div class="fkey solo"></div>',key:1,lines:pts.map(p=>{const m=p.match(/<b>([\s\S]*?)<\/b>/);return{s:A.strip(p),k:m&&A.strip(m[1]).length<34?m[1]:''}})})});
 (l.e||[]).slice(0,3).forEach(([f,d])=>sc.push({draw:sky,html:()=>`<div class="fk eq"><b>${f}</b></div>`,lines:[{s:A.strip(d),m:4,fx:'ding'}]}));
 const q=l.q&&l.q[l.q.length-1];if(q){const o=q[1].split('|');sc.push({draw:sky,html:()=>'',lines:[{s:'سؤال قبل النهاية: '+A.strip(q[0]),ask:{o,a:0,e:q[2]}}]})}
 sc.push({draw:sky,html:()=>`<div class="fk big"><small>جرّب بنفسك</small><b>إلى المختبر الافتراضي</b></div>`,lines:[{s:'والآن جرّب الفكرة بنفسك في المختبر الافتراضي.'}]});
 return{t:l.t,auto:1,sc}}
/* ---------- المشغّل ---------- */
function mount(box,x,A){const own=S[x.id],F=own||auto(x,A),{ar}=A;
 box.innerHTML=`<div class="film"><div class="fstage"><canvas width="${W}" height="${H}" role="img" aria-label="فيلم: ${F.t}"></canvas><div class="fhtml"></div><div class="fask" hidden></div><button type="button" class="fplay" data-f="play" aria-label="تشغيل الفيلم"><svg viewBox="0 0 24 24" width="44" height="44"><path d="M8 5l12 7-12 7z" fill="currentColor"/></svg><span>${F.t}</span></button></div><div class="fcap" aria-live="off"></div><div class="fseg">${F.sc.map((s,i)=>`<button type="button" data-sc="${i}" aria-label="المشهد ${ar(i+1)}"><i></i></button>`).join('')}</div><div class="fbar"><button type="button" data-f="play" class="pp">▶ تشغيل</button><button type="button" data-f="cc" aria-pressed="true">الترجمة</button><button type="button" data-f="mu" aria-pressed="true">الموسيقى</button><select aria-label="سرعة الراوي"><option value="0.85">بطيء</option><option value="1" selected>عادي</option><option value="1.2">سريع</option></select><button type="button" data-f="fs" aria-label="ملء الشاشة">⛶</button></div></div><p class="note"></p>`;
 const q=s=>box.querySelector(s),cv=q('canvas'),c=cv.getContext('2d'),ht=q('.fhtml'),cap=q('.fcap'),ask=q('.fask'),pp=q('.pp'),big=q('.fplay'),sel=q('select'),film=q('.film'),segs=[...box.querySelectorAll('.fseg i')];
 let si=0,li=0,t=own?(F.poster||2.2):0,lt=0,play=false,raf=0,last=0,spoken=false,waiting=false,dur=3,started=false,mus=true,cc=true,dead=false,shown=-1,ans=null,key=0,answered=false;
 const synth=window.speechSynthesis;let voice=null;const pick=()=>{try{const v=synth.getVoices().filter(v=>/^ar/i.test(v.lang));voice=v.find(v=>/natural|online|neural|premium/i.test(v.name))||v[0]||null}catch(e){}};
 if(synth){pick();try{synth.addEventListener('voiceschanged',pick)}catch(e){}}
 /* الراوي: ملف صوتي واحد لكل فيلم (audio/<الدرس>.mp3) ومواضع جمله في js/voice.js. الجملة التي تغيّر نصها بعد التسجيل يقرؤها صوت الجهاز */
 const VX=window.VOICE&&VOICE.of(x.id),au=VX?new Audio():null;let url=null,vfail=false,hold=false,cut=null;
 const clip=()=>{if(!VX||vfail)return null;let n=li;for(let k=0;k<si;k++)n+=F.sc[k].lines.length;const v=VX[n];return v&&v.h===VOICE.hash(line().s)?v:null};
 const vload=VX?fetch(`audio/${x.id}.mp3?v=${VOICE.v}`).then(r=>{if(!r.ok)throw 0;return r.blob()}).then(b=>{if(dead)return;url=URL.createObjectURL(b.type?b:new Blob([b],{type:'audio/mpeg'}))}).catch(()=>{vfail=true;if(!dead)note()}):null;
 const hush=()=>{cut=null;if(au)try{au.pause()}catch(e){}};
 const note=()=>{q('.note').textContent=VX&&!vfail?'الراوي صوت اصطناعي. يتوقف الفيلم عند السؤال حتى تختار إجابة.':(synth&&voice?'يُروى الفيلم بصوت عربي من جهازك.':'لا يوجد صوت عربي في جهازك، فيُعرض الفيلم مع الترجمة النصية.')+' يتوقف الفيلم عند السؤال حتى تختار إجابة.'};
 const line=()=>F.sc[si].lines[li];
 const draw=()=>{const s=F.sc[si];c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.direction='rtl';c.lineCap=c.lineJoin='round';c.save();s.draw(c,t,li,lt,ans);c.restore();
  if(started&&t<.6){c.globalAlpha=1-t/.6;c.fillStyle='#05070f';c.fillRect(0,0,W,H);c.globalAlpha=1}
  if(shown!==si){shown=si;ht.innerHTML=s.html?s.html():''}};
 const sub=()=>{const L=line();if(!cc){cap.innerHTML='';return}const w=L.s.split(' '),k=Math.floor(cl(lt/dur)*w.length*1.05);if(cap.dataset.k===si+'.'+li+'.'+k)return;cap.dataset.k=si+'.'+li+'.'+k;/* المقادير اللاتينية المتتالية تُجمع في مقطع يُقرأ من اليسار */
  let run=[];const out=[],fl=()=>{if(run.length)out.push(run.length>1?`<bdi dir="ltr">${run.join(' ')}</bdi>`:run[0]);run=[]};w.forEach((z,i)=>{const s=`<span class="${i<=k?'on':''}">${z}</span>`;if(/[\u0600-\u06FF]/.test(z)||!/[^.:;!?()]/.test(z)){fl();out.push(s)}else{run.push(s);if(/[.:;!?]$/.test(z))fl()}});fl();cap.innerHTML=out.join(' ')};
 const bars=()=>segs.forEach((b,i)=>{const n=F.sc[i].lines.length;b.style.width=(i<si?100:i>si?0:(li+cl(lt/dur))/n*100)+'%'});
 const say=()=>{const L=line(),r=+sel.value,my=++key;lt=0;spoken=false;waiting=false;ask.hidden=true;dur=Math.max(L.m||0,2.2,L.s.length*.078/r);if(L.fx)fx(L.fx);
  const k=ht.querySelector('.fkey');if(k){k.innerHTML=L.k?`<b>${L.k}</b>`:''}const sn=ht.querySelector('.fscreen');if(sn)sn.dataset.cam=li%3;
  hush();const v=clip();if(v){
   if(!url){hold=true;vload.then(()=>{hold=false;if(my===key&&play&&!dead)say()});return}
   try{if(au.src!==url)au.src=url;const go=()=>{if(my!==key||!play||dead)return;au.currentTime=v.a;au.playbackRate=r;cut=v;dur=Math.max(L.m||0,(v.b-v.a)/r);au.play().catch(()=>{if(my===key){cut=null;spoken=true}})};if(au.readyState>0)go();else{au.addEventListener('loadedmetadata',go,{once:true});au.load()}return}catch(e){}}
  if(synth&&voice){try{synth.cancel();const u=new SpeechSynthesisUtterance(L.v||L.s);u.lang=voice.lang;u.voice=voice;u.rate=r*.95;u.onend=u.onerror=()=>{if(my===key)spoken=true};synth.speak(u)}catch(e){spoken=true}}else spoken=true};
 const openAsk=L=>{waiting=true;answered=false;hush();try{synth&&synth.cancel()}catch(e){}const o=L.ask.o.map((s,i)=>({s,i}));if(!L.ask.ord)L.ask.ord=A.shuffle(o);ask.innerHTML=`<p>${L.s}</p><div>${L.ask.ord.map(z=>`<button type="button" data-an="${z.i}">${z.s}</button>`).join('')}</div><p class="ffb" aria-live="polite"></p>`;ask.hidden=false};
 const adv=()=>{const s=F.sc[si];if(li<s.lines.length-1){li++;say()}else if(si<F.sc.length-1){si++;li=0;t=0;say()}else{pause();started=false;A.mark(x.id,'video');big.hidden=false;big.querySelector('span').textContent='انتهى الفيلم — أعد المشاهدة';film.classList.add('ended')}};
 const tick=n=>{if(dead||!play)return;const d=hold?0:Math.min(.05,(n-last)/1000);last=n;t+=d;lt+=d;const L=line();
  if(cut&&(au.ended||au.currentTime>=cut.b)){hush();spoken=true}
  if(!waiting){if(hold);else if(L.ask&&(lt>dur*.35&&(spoken||lt>dur*2.4)))openAsk(L);else if(!L.ask&&((spoken&&lt>=Math.max(L.m||0,voice||clip()?1.2:dur)+.45)||lt>dur*2.6+3))adv()}
  if(!play)return;draw();sub();bars();raf=requestAnimationFrame(tick)};
 const pause=()=>{play=false;cancelAnimationFrame(raf);key++;hold=false;hush();try{synth&&synth.cancel()}catch(e){}music(false);pp.textContent='▶ تشغيل';film.classList.remove('on')};
 const start=()=>{/* iOS لا يسمح بالصوت إلا إذا بدأ من اللمسة نفسها */if(au&&!url&&!vfail){au.src=VOICE.silent;au.play().catch(()=>{})}if(film.classList.contains('ended')||!started){if(!started){si=0;li=0;t=0;ans=null}started=true;film.classList.remove('ended')}play=true;big.hidden=true;pp.textContent='⏸ إيقاف';film.classList.add('on');if(mus)music(true);note();last=performance.now();raf=requestAnimationFrame(tick);if(!waiting)say();else if(answered){waiting=false;ask.hidden=true;adv()}};
 box.addEventListener('click',e=>{const b=e.target.closest('[data-f]'),sg=e.target.closest('[data-sc]'),an=e.target.closest('[data-an]');
  if(an&&!an.disabled){const L=line(),i=+an.dataset.an,ok=i===L.ask.a;ans=ok;answered=true;ask.querySelectorAll('[data-an]').forEach(z=>{z.disabled=true;if(+z.dataset.an===L.ask.a)z.classList.add('ok');else if(z===an)z.classList.add('no')});ask.querySelector('.ffb').textContent=(ok?'إجابة صحيحة! ':'ليست هذه. ')+(L.ask.e||'');fx(ok?'ding':'whoosh');const at=key;setTimeout(()=>{if(!dead&&waiting&&at===key){waiting=false;ask.hidden=true;if(play)adv()}},4200);return}
  if(sg){const was=play;if(play)pause();si=+sg.dataset.sc;li=0;t=0;lt=0;started=true;waiting=false;ask.hidden=true;film.classList.remove('ended');start();return}
  if(!b){if(e.target===cv&&started)play?pause():start();return}const k=b.dataset.f;
  if(k==='play')play?pause():start();
  if(k==='cc'){cc=!cc;b.setAttribute('aria-pressed',cc);cap.dataset.k='';sub()}
  if(k==='mu'){mus=!mus;b.setAttribute('aria-pressed',mus);if(play)music(mus)}
  if(k==='fs')A.full(film)});
 const hid=()=>{if(document.hidden&&play)pause()};document.addEventListener('visibilitychange',hid);
 const first=()=>{if(!dead&&!started){shown=-1;draw();}};first();if(document.fonts&&document.fonts.load)document.fonts.load('700 40px Cairo','فيزياء').then(first).catch(()=>{});note();
 A.onClean(()=>{dead=true;pause();document.removeEventListener('visibilitychange',hid);if(url)URL.revokeObjectURL(url)});
 const api={F,at(i,j,time,l2){si=i;li=j;t=time;lt=l2===undefined?time:l2;started=true;big.hidden=true;dur=5;draw();sub();const k=ht.querySelector('.fkey'),L=line();if(k)k.innerHTML=L.k?`<b>${L.k}</b>`:''}};mount.last=api;return api}
window.FILM={mount,S,W,H,u:{cl,ez,seg,mix,rnd}};
})();
