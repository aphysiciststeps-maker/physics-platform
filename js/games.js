{
const $=(s,r=document)=>r.querySelector(s);
const ar=s=>String(s).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
const strip=h=>String(h).replace(/<span class="de">/g,'/').replace(/<\/?[a-zA-Z][^>]*>/g,'');
const ord=a=>a.slice().sort((x,y)=>(x.lv?'lmh'.indexOf(x.lv):1)-(y.lv?'lmh'.indexOf(y.lv):1));
const sh=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const LIST=[
 ['memory','مطابقة المصطلحات','اقلب البطاقات وطابق كل مصطلح مع تعريفه',d=>d.terms.length>=3],
 ['speed','سباق الزمن','أجب قبل انتهاء الوقت، ولديك ٣ محاولات',d=>d.mc().length>=2],
 ['tf','صح أم خطأ؟','قرّر بسرعة: هل الإجابة المعروضة صحيحة؟',d=>d.mc().length>=2],
 ['scramble','رتّب الحروف','كوّن المصطلح العلمي من حروفه المبعثرة',d=>d.terms.filter(t=>strip(t[0]).length<=16).length>=2],
 ['catch','اصطد الإجابة','الإجابات تتساقط! المس الإجابة الصحيحة قبل أن تسقط',d=>d.mc().length>=2]];
let stop=()=>{};
function hub(box,d){stop();
 box.innerHTML=`<div class="ggrid">${LIST.map(([k,t,s,ok])=>`<button class="gpick" type="button" data-g="${k}" ${ok(d)?'':'disabled style="opacity:.4"'}><b>${t}</b><small>${s}</small></button>`).join('')}</div><div class="stage" id="stage" hidden></div>`;
 box.onclick=e=>{const b=e.target.closest('.gpick');if(!b||b.disabled)return;stop();const old=$('#stage',box);const st=old.cloneNode(false);old.replaceWith(st);st.hidden=false;G[b.dataset.g](st,d,b.querySelector('b').textContent);st.scrollIntoView({behavior:'smooth',block:'start'})}}
function end(st,score,max,again,name){stop();const pct=max?Math.round(score/max*100):0;window.PHY.addXP(Math.round(score));if(window.FUN)FUN.done(pct);
 st.innerHTML=`<div class="score"><b>${ar(score)}</b>نقاطك في «${name}»${max?` من ${ar(max)}`:''}<br>${pct>=80?'رائع! أنت بطل الفيزياء':pct>=50?'أحسنت، يمكنك تحقيق أكثر':'حاول مرة أخرى وستتحسّن'}</div><div class="row" style="margin-top:12px;justify-content:center"><button class="btn" type="button" id="again">العب مرة أخرى</button></div>`;
 $('#again',st).onclick=again}
const G={
 memory(st,d,name){const pairs=sh(d.terms).slice(0,6);let cards=sh(pairs.flatMap(([a,b],k)=>[{k,t:a,term:1},{k,t:strip(b),term:0}]));let open=[],moves=0,found=0,t0=Date.now(),lock=false;
  const draw=()=>{st.innerHTML=`<div class="hud"><span>محاولات: ${ar(moves)}</span><span>أزواج: ${ar(found)} / ${ar(pairs.length)}</span></div><div class="mem">${cards.map((c,i)=>`<button class="mc ${c.done?'done':c.o?'open':''}" type="button" data-i="${i}" aria-label="بطاقة">${c.done||c.o?(c.term?`<b>${c.t}</b>`:`<span style="font-size:12.5px;font-weight:600">${c.t}</span>`):'<span class="bk">⚛</span>'}</button>`).join('')}</div>`};
  draw();st.onclick=e=>{const b=e.target.closest('.mc');if(!b||lock)return;const c=cards[+b.dataset.i];if(c.done||c.o)return;c.o=1;open.push(c);draw();
   if(open.length===2){moves++;lock=true;const [x,y]=open;setTimeout(()=>{if(x.k===y.k&&x.term!==y.term){x.done=y.done=1;found++}x.o=y.o=0;open=[];lock=false;draw();
    if(found===pairs.length){const sec=Math.round((Date.now()-t0)/1000);const sc=Math.max(10,pairs.length*20-(moves-pairs.length)*4);st.onclick=null;end(st,sc,pairs.length*20,()=>G.memory(st,d,name),name);st.insertAdjacentHTML('beforeend',`<p class="note" style="text-align:center">الزمن: ${ar(sec)} ثانية · المحاولات: ${ar(moves)}</p>`)}},x.k===y.k&&x.term!==y.term?350:900)}}},
 speed(st,d,name){const qs=ord(sh(d.mc()).slice(0,10));let i=0,score=0,lives=3,streak=0,tl,iv;
  const next=()=>{clearInterval(iv);if(i>=qs.length||lives<=0)return end(st,score,qs.length*15,()=>G.speed(st,d,name),name);const q=qs[i];tl=15;
   st.innerHTML=`<div class="hud"><span>السؤال ${ar(i+1)} / ${ar(qs.length)}</span><span>النقاط ${ar(score)}</span><span>${'❤'.repeat(lives)}${'♡'.repeat(3-lives)}</span>${streak>1?`<span>سلسلة ×${ar(streak)}</span>`:''}</div><div class="bar"><i id="tb" style="width:100%"></i></div><div class="q" style="border:0;padding:12px 0"><div class="qt">${q.q}</div><div class="opts">${q.opts.map((o,k)=>`<button class="opt" type="button" data-k="${k}">${o}</button>`).join('')}</div></div>`;
   iv=setInterval(()=>{tl-=.1;const b=$('#tb',st);if(b)b.style.width=(tl/15*100)+'%';if(tl<=0){clearInterval(iv);lives--;streak=0;reveal(-1)}},100)};
  const reveal=k=>{const q=qs[i];[...st.querySelectorAll('.opt')].forEach((b,j)=>{b.disabled=true;if(j===q.ans)b.classList.add('ok');else if(j===k)b.classList.add('no')});i++;setTimeout(next,k===q.ans?700:1600)};
  st.onclick=e=>{const b=e.target.closest('.opt');if(!b||b.disabled)return;clearInterval(iv);const k=+b.dataset.k;if(k===qs[i].ans){streak++;score+=Math.round(5+tl*(streak>2?1.2:1)*.66)}else{lives--;streak=0}reveal(k)};
  stop=()=>clearInterval(iv);next()},
 tf(st,d,name){const base=ord(sh(d.mc()).slice(0,10));const rounds=base.map(q=>{const truth=Math.random()<.5;let k=q.ans;if(!truth){const w=q.opts.map((_,j)=>j).filter(j=>j!==q.ans);k=w[Math.random()*w.length|0]}return{q:q.q,a:q.opts[k],truth,right:q.opts[q.ans]}});let i=0,score=0,tl,iv;
  const next=()=>{clearInterval(iv);if(i>=rounds.length)return end(st,score,rounds.length*10,()=>G.tf(st,d,name),name);const r=rounds[i];tl=10;
   st.innerHTML=`<div class="hud"><span>${ar(i+1)} / ${ar(rounds.length)}</span><span>النقاط ${ar(score)}</span></div><div class="bar"><i id="tb" style="width:100%"></i></div><p class="qt" style="font-weight:700;font-size:18px;margin-top:12px">${r.q}</p><p style="font-size:20px;background:var(--panel2);padding:12px;border-radius:12px">الإجابة: <b>${r.a}</b></p><div class="tf"><button type="button" data-v="1" style="background:var(--ok)">صح ✓</button><button type="button" data-v="0" style="background:var(--bad)">خطأ ✗</button></div><div class="fb" id="tfb"></div>`;
   iv=setInterval(()=>{tl-=.1;const b=$('#tb',st);if(b)b.style.width=(tl*10)+'%';if(tl<=0)ans(null)},100)};
  const ans=v=>{clearInterval(iv);const r=rounds[i];const ok=v!==null&&(v===1)===r.truth;if(ok)score+=Math.max(4,Math.round(tl));st.querySelectorAll('.tf button').forEach(b=>b.disabled=true);const f=$('#tfb',st);f.className='fb show '+(ok?'good':'bad');f.innerHTML=(ok?'<b>صحيح!</b> ':v===null?'<b>انتهى الوقت.</b> ':'<b>لا.</b> ')+(r.truth?'الإجابة المعروضة صحيحة.':`الإجابة الصحيحة: ${r.right}`);i++;setTimeout(next,ok?900:2000)};
  st.onclick=e=>{const b=e.target.closest('[data-v]');if(b&&!b.disabled)ans(+b.dataset.v)};stop=()=>clearInterval(iv);next()},
 scramble(st,d,name){const words=sh(d.terms.filter(t=>strip(t[0]).length<=16)).slice(0,5);let i=0,score=0;
  const next=()=>{if(i>=words.length)return end(st,score,words.length*10,()=>G.scramble(st,d,name),name);const [w,def]=words[i];const word=strip(w).replace(/[ًٌٍَُِّْـ]/g,'');const letters=[...word].map((c,k)=>({c,k}));let mix=sh(letters.filter(x=>x.c!==' '));if(mix.map(x=>x.c).join('')===word.replace(/ /g,'')&&mix.length>1)mix=mix.reverse();let picked=[],hints=0;
   const draw=()=>{const built=picked.map(x=>x.c).join('');st.innerHTML=`<div class="hud"><span>الكلمة ${ar(i+1)} / ${ar(words.length)}</span><span>النقاط ${ar(score)}</span></div><p><b>الدليل:</b> ${def}</p><p class="note">عدد الحروف: ${ar(word.replace(/ /g,'').length)}${word.includes(' ')?` (المصطلح من ${ar(word.split(' ').length)} كلمات)`:''}</p><div class="ans" aria-live="polite">${built||'&nbsp;'}</div><div class="scr">${mix.map((x,j)=>`<button type="button" data-j="${j}" ${picked.includes(x)?'disabled':''}>${x.c}</button>`).join('')}</div><div class="row" style="justify-content:center"><button class="btn alt sm" type="button" data-a="undo">تراجع</button><button class="btn alt sm" type="button" data-a="clr">مسح</button><button class="btn alt sm" type="button" data-a="hint">تلميح</button><button class="btn alt sm" type="button" data-a="skip">تخطَّ</button></div>`};
   draw();st.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.j!=null){picked.push(mix[+b.dataset.j]);draw();const built=picked.map(x=>x.c).join(''),target=word.replace(/ /g,'');
     if(built.length===target.length){if(built===target){score+=Math.max(2,10-hints*3);PHY.toast('أحسنت! '+word);i++;setTimeout(next,700)}else{PHY.toast('ليست الكلمة الصحيحة، حاول مجددًا');setTimeout(()=>{picked=[];draw()},600)}}}
    const a=b.dataset.a;if(a==='undo'){picked.pop();draw()}if(a==='clr'){picked=[];draw()}if(a==='hint'){hints++;PHY.toast('الحرف الأول: '+word[0]+' — والأخير: '+word[word.length-1])}if(a==='skip'){PHY.toast('الكلمة: '+word);i++;setTimeout(next,900)}}};next()},
 catch(st,d,name){const qs=ord(sh(d.mc()).slice(0,8));let i=0,score=0,raf,items=[],lives=3;
  st.innerHTML=`<div class="hud"><span id="ch">السؤال ١</span><span id="cs">النقاط ٠</span><span id="cl">❤❤❤</span></div><p id="cq" style="font-weight:700;font-size:17px;min-height:3em"></p><canvas id="cc" style="width:100%;height:min(60vh,420px);background:linear-gradient(#f0f9ff,#f5f3ff);border:1px solid var(--line);border-radius:16px;display:block;touch-action:none"></canvas>`;
  const cv=$('#cc',st),ctx=cv.getContext('2d');const dpr=devicePixelRatio||1;
  const fit=()=>{cv.width=cv.clientWidth*dpr;cv.height=cv.clientHeight*dpr};fit();
  const wrap=(t,max)=>{const w=t.split(' ');const lines=[];let cur='';w.forEach(x=>{const tr=cur?cur+' '+x:x;if(ctx.measureText(tr).width>max&&cur){lines.push(cur);cur=x}else cur=tr});lines.push(cur);return lines.slice(0,3)};
  const load=()=>{if(i>=qs.length||lives<=0){cancelAnimationFrame(raf);return end(st,score,qs.length*10,()=>G.catch(st,d,name),name)}const q=qs[i];$('#cq',st).innerHTML=q.q;$('#ch',st).textContent='السؤال '+ar(i+1)+' / '+ar(qs.length);
   const W=cv.width,n=q.opts.length,col=W/n;items=sh(q.opts.map((t,k)=>({t:strip(t),ok:k===q.ans}))).map((o,k)=>({...o,x:col*k+col/2,y:-40*dpr-k*70*dpr,v:(0.55+Math.random()*.35)*dpr,w:col-12*dpr}))};
  const loop=()=>{const W=cv.width,H=cv.height;ctx.clearRect(0,0,W,H);ctx.font=`700 ${14*dpr}px Cairo,sans-serif`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.direction='rtl';
   let miss=false;items.forEach(o=>{if(o.hit)return;o.y+=o.v;const lines=wrap(o.t,o.w-14*dpr);const h=(lines.length*18+16)*dpr;o.h=h;ctx.fillStyle=o.flash||'#0284c7';ctx.beginPath();ctx.roundRect(o.x-o.w/2,o.y-h/2,o.w,h,12*dpr);ctx.fill();ctx.fillStyle='#fff';lines.forEach((ln,j)=>{ctx.direction=/[\u0621-\u064A]/.test(ln)?'rtl':'ltr';ctx.fillText(ln,o.x,o.y-h/2+(12+9+j*18)*dpr)});if(o.y-h/2>H&&o.ok)miss=true});
   if(miss){lives--;$('#cl',st).textContent='❤'.repeat(lives)+'♡'.repeat(3-lives);PHY.toast('سقطت الإجابة الصحيحة!');i++;load()}
   raf=requestAnimationFrame(loop)};
  cv.onpointerdown=e=>{const r=cv.getBoundingClientRect();const x=(e.clientX-r.left)*dpr,y=(e.clientY-r.top)*dpr;const o=items.find(o=>!o.hit&&Math.abs(x-o.x)<o.w/2&&Math.abs(y-o.y)<(o.h||40)/2);if(!o)return;
   if(o.ok){score+=10;$('#cs',st).textContent='النقاط '+ar(score);PHY.toast('صحيح!');i++;load()}else{o.flash='#d7263d';o.v*=1.6;lives--;$('#cl',st).textContent='❤'.repeat(Math.max(0,lives))+'♡'.repeat(3-Math.max(0,lives));if(lives<=0){i=qs.length;load()}}};
  stop=()=>cancelAnimationFrame(raf);load();loop()}
};
window.GAMES={hub,stop:()=>stop()};
}
