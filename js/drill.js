/* التدريب بأرقام متجددة: مسألة واحدة في كل مرة، وثلاثة تلميحات متدرجة (القانون، التعويض، الحل) — تصميم وإعداد: المعلم سليمان بن سالم العامري © 2026
   DRILL.mount(box,ids,A): ids معرّفات الدروس، وA أدوات المنصة */
window.DRILL=(()=>{
const R=h=>BIDI.rich(h),F=h=>FRAC.render(h);
const NEXT=['تلميح: ما القانون؟','تلميح: كيف أعوّض؟','اعرض الحل'];
function mount(box,ids,A){
 const {ar,$}=A;let o,h=0,done=false,logged=false,streak=0,solved=0;
 box.innerHTML=`<div class="card drill"><div class="dh"><h2>مسائل بأرقام متجددة</h2><span class="note" data-k="st"></span></div><p class="note">تتغيّر الأرقام في كل مرة. اطلب تلميحًا إن تعثّرت، ولا تدخل هذه المسائل في نجوم الدرس.</p><div data-k="b"></div></div>`;
 const b=$('[data-k=b]',box),st=$('[data-k=st]',box);
 const stat=()=>{st.textContent=solved?`حللت ${ar(solved)}${streak>1?` · متتالية دون حل جاهز: ${ar(streak)}`:''}`:''};
 const hints=()=>{const L=[`<b>القانون:</b> <span class="f" dir="ltr">${/[\u0621-\u064A]/.test(o.l)?`<span dir="rtl">${R(F(o.l))}</span>`:F(o.l)}</span>`,`<b>التعويض:</b> <span class="f" dir="ltr">${F(o.t)}</span>`,`<b>الحل:</b> <span class="f" dir="ltr">${F(o.eq)}</span>`];
  $('.dhints',b).innerHTML=L.slice(0,h).map(x=>`<li>${x}</li>`).join('');const hb=$('[data-a=hint]',b);hb.hidden=done||h>2;if(h<3)hb.textContent=NEXT[h]};
 const msg=(t,c)=>{const m=$('.fb',b);m.className='fb show '+c;m.innerHTML=t};
 const lock=()=>{done=true;$('input',b).disabled=true;$('[data-a=ok]',b).hidden=true;$('[data-a=new]',b).classList.remove('alt')};
 const fresh=focus=>{o=window.GEN.make(ids);if(!o){box.innerHTML='';return}h=0;done=false;logged=false;
  b.innerHTML=`<p class="qt">${R(o.q)}</p><div class="numin"><input inputmode="decimal" autocomplete="off" aria-label="الإجابة" placeholder="الإجابة"><span class="ltr">${o.u}</span><button class="btn sm" type="button" data-a="ok">تحقّق</button></div><div class="fb" role="status"></div><ol class="dhints"></ol><div class="row"><button class="btn alt sm" type="button" data-a="hint"></button><button class="btn alt sm" type="button" data-a="new">مسألة جديدة</button></div>`;
  hints();stat();if(focus)$('input',b).focus({preventScroll:true})};
 /* يدخل تحليل المستوى مرة واحدة لكل مسألة: صحيحة من أول محاولة دون تلميح، أو خاطئة */
 const rec=ok=>{if(!logged){logged=true;window.LEVEL&&LEVEL.log(A.S,o.id,'a',ok);A.save&&A.save()}};
 const check=()=>{const v=$('input',b).value;if(done)return;if(!v.trim()){A.toast('اكتب إجابتك أولًا');return}
  if(A.numOK(v,o.a)){if(!h)rec(true);solved++;streak++;window.PHY.addXP(h?2:5);const used=h;h=3;lock();hints();stat();msg(`<b>إجابة صحيحة ✓</b> ${used?'':'دون أي تلميح!'}`,'good');return}
  rec(false);if(h<2){h++;hints();msg(h===1?'<b>ليست صحيحة.</b> راجع القانون أدناه ثم حاول مرة أخرى.':'<b>ليست صحيحة بعد.</b> تأكد من التعويض والوحدات أدناه ثم حاول.','bad');$('input',b).select()}
  else{h=3;streak=0;lock();hints();stat();msg('<b>راجع الحل أدناه</b>، ثم جرّب مسألة جديدة مشابهة.','bad')}};
 box.onclick=e=>{const t=e.target.closest('[data-a]');if(!t)return;const a=t.dataset.a;if(a==='ok')check();else if(a==='new')fresh(true);else{h++;if(h===3){rec(false);streak=0;lock();stat()}hints()}};
 box.onkeydown=e=>{if(e.key==='Enter'&&e.target.matches('input')){e.preventDefault();check()}};
 fresh()}
return{mount};
})();
