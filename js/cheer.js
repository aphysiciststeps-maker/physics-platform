/* العبارات التحفيزية أعلى المنصة — أضف أو عدّل أي عبارة في القائمة */
(()=>{
const LINES=[
 'كل درس تنجزه اليوم يقرّبك من هدفك',
 'الفيزياء فهم لما يحدث حولك',
 'الخطأ خطوة نحو الفهم، حاول ثانية',
 'ابدأ بخطوة صغيرة، فالبداية تكسر السكون',
 'اسأل «لماذا؟» فمن السؤال يبدأ العلم',
 'ربع ساعة كل يوم تصنع فرقًا كبيرًا',
 'أنت أقدر مما تظن، ثق بنفسك وواصل',
 'افهم الفكرة أولًا، وسيأتي القانون بعدها',
 'قسّم المسألة الصعبة إلى خطوات سهلة',
 'قارن نفسك بالأمس، لا بغيرك',
 'ارسم المسألة، فالرسم نصف الحل',
 'جرّب في المختبر، فالتجربة تثبّت الفهم',
 'اشرح الدرس لزميلك، وستفهمه أكثر',
 'اجتهادك اليوم طاقة مختزنة لنجاح الغد',
 'إن واجهت عقبة فغيّر الطريقة وأكمل'
];
const bar=document.getElementById('cheer');if(!bar)return;
const t=bar.firstElementChild,calm=matchMedia('(prefers-reduced-motion:reduce)');
let i=Math.floor(Math.random()*LINES.length),timer,swap;
t.textContent=LINES[i];
const next=()=>{i=(i+1)%LINES.length;clearTimeout(swap);bar.classList.add('out');swap=setTimeout(()=>{t.textContent=LINES[i];bar.classList.remove('out')},calm.matches?0:350)};
const play=()=>{clearInterval(timer);timer=setInterval(()=>{if(!document.hidden)next()},9000)};
bar.onclick=()=>{next();play()};
play();
})();
