/* منصة «فيزيائي» — تصميم وإعداد: المعلم سليمان بن سالم العامري © 2026
   عدّاد الزوار والتثبيت: رقمان مجمّعان فقط في خدمة Abacus المجانية، دون اسم أو معرّف للطالب.
   كل متصفح يُحسب مرة واحدة (العلامة في phy.ct على الجهاز، ولا تدخل في نسخ التقدّم). */
const COUNT=(()=>{
 const HOST='aphysiciststeps-maker.github.io',API='https://abacus.jasoncameron.dev/',NS='aphysiciststeps-physics',KEY={v:'visitors',i:'installs'};
 const on=location.hostname===HOST&&!window.claude;
 const read=()=>{try{return JSON.parse(localStorage.getItem('phy.ct'))||{}}catch(e){return null}};
 const write=o=>{try{localStorage.setItem('phy.ct',JSON.stringify(o));return true}catch(e){return false}};
 const standalone=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
 const val={},busy={};
 const ask=async(op,k)=>{const r=await fetch(`${API}${op}/${NS}/${KEY[k]}`,{cache:'no-store',keepalive:true,credentials:'omit',referrerPolicy:'no-referrer'});
  if(op==='get'&&r.status===404)return 0;if(!r.ok)throw 0;const n=(await r.json()).value;if(!Number.isFinite(n))throw 0;return n};
 const put=(k,n)=>{val[k]=n;const o=read();if(o){o['n'+k]=n;write(o)}draw()};
 /* نحفظ العلامة قبل الطلب ونتراجع إن فشل، حتى لا يُحسب الجهاز مرتين إن أُعيد تحميل الصفحة */
 const once=k=>{const o=read();if(!on||!o||o[k]||busy[k]||!write({...o,[k]:1}))return null;
  return busy[k]=ask('hit',k).then(n=>{put(k,n)}).catch(()=>{const q=read();if(q){delete q[k];write(q)}}).finally(()=>{busy[k]=null})};
 const look=k=>ask('get',k).then(n=>put(k,n)).catch(()=>{});
 const fmt=n=>String(n).replace(/\B(?=(\d{3})+$)/g,'٬').replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
 function draw(){const b=document.getElementById('cnt');if(!b)return;const o=read()||{};let any=false;
  for(const k of['v','i']){const n=val[k]??o['n'+k];if(n!=null)any=true;b.querySelector(`[data-n=${k}]`).textContent=n==null?'—':fmt(n)}b.hidden=!any}
 const html=()=>on?`<section class="cnt" id="cnt" aria-label="أعداد المستخدمين" hidden><div><b data-n="v">—</b><span>زاروا المنصة</span></div><div><b data-n="i">—</b><span>ثبّتوا التطبيق</span></div></section>`:'';
 function start(){if(!on)return;const st=standalone(),ios=navigator.standalone!==undefined;
  /* في الآيفون ذاكرة التطبيق المثبّت منفصلة عن سفاري، فلا نعدّ صاحبه زائرًا مرة ثانية */
  (!(st&&ios)&&once('v'))||look('v');(st&&once('i'))||look('i');
  addEventListener('appinstalled',()=>once('i'))}
 return{html,draw,start}
})();
