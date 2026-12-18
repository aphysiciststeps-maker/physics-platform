/* يحوّل القسمة a / b إلى كسر (بسط ومقام) */
(function(){
const OPS=new Set(['=','+','−','-','→','⇒','±','≈','×','·',',','،']);
const UL='(?:m|km|cm|mm|N|kN|J|kJ|V|C|kg|g|W|kW|Pa|s|A|Ω|mol|K|°C|rad|Hz|μC|mC)',UR='(?:s|s²|h|kg|m|m²|m³|cm³|mL|L|C|A|K|°C|mol|min|kg°C|kg K)';
const UNIT=new RegExp('^'+UL+'/'+UR+'$');
const AR=/[؀-ۿ]/;
function tok(s){const t=[];let cur='',d=0,tag=0;for(let i=0;i<s.length;i++){const c=s[i];
 if(c==='<'){tag++;cur+=c;continue}if(c==='>'){tag--;cur+=c;continue}
 if(!tag&&c==='(')d++;if(!tag&&c===')')d--;
 if(c===' '&&!d&&!tag){if(cur)t.push(cur);cur='';continue}cur+=c}if(cur)t.push(cur);return t}
function splitSlash(w){if(UNIT.test(w.replace(/[.،,؛:)]+$/,'')))return[w];let d=0,tag=0,sup=0;for(let i=0;i<w.length;i++){const c=w[i];
 if(w.startsWith('<sup>',i)||w.startsWith('<sub>',i))sup++;if(w.startsWith('</sup>',i)||w.startsWith('</sub>',i))sup--;
 if(c==='<')tag++;else if(c==='>')tag--;else if(!tag&&c==='(')d++;else if(!tag&&c===')')d--;
 else if(c==='/'&&!tag&&!d&&!sup&&i>0&&i<w.length-1){return[...splitSlash(w.slice(0,i)),'/',...splitSlash(w.slice(i+1))]}}return[w]}
function inner(w){/* عالج ما داخل الأقواس */let out='',d=0,st=-1;for(let i=0;i<w.length;i++){const c=w[i];if(c==='('){if(!d)st=i;d++}else if(c===')'){d--;if(!d&&st>=0){out+='('+render(w.slice(st+1,i))+')';st=-1;continue}}if(!d&&st<0)out+=c}return d?w:out}
const isGroup=w=>/^\(.*\)$/.test(w)&&(()=>{let d=0;for(let i=0;i<w.length;i++){if(w[i]==='(')d++;else if(w[i]===')'){d--;if(!d&&i<w.length-1)return false}}return true})();
const stop=w=>OPS.has(w)||AR.test(w)||w==='/';
const part=a=>a.length===1&&isGroup(a[0])?render(a[0].slice(1,-1)):a.map(inner).join(' ');
/* عدد بالصيغة العلمية: ‎×10ⁿ‎ جزء من العدد الذي قبله، فلا يُفصل عنه في البسط أو المقام */
const NUM=/^[(−-]*\d[\d.]*$/,P10=/^10(?:[⁰¹²³⁴-⁹⁻]+|<sup>[^<]*<\/sup>)[.،,؛:)]*$/;
function render(s){let t=[];tok(s).forEach(w=>{const m=w.match(/^(\d{1,2})\/(\d{1,2})([.،,؛:]*)$/);/* كسر عددي ملتصق مثل 3/2 لا يبتلع ما بعده */
  if(m)t.push({h:`<span class="fr"><span class="nu">${m[1]}</span><span class="de">${m[2]}</span></span>`,tail:m[3]});else t.push(...splitSlash(w))});const out=[];
 for(let i=0;i<t.length;i++){
  if(t[i]==='/'&&out.length&&i<t.length-1){
   const nu=[];while(out.length&&!stop(out[out.length-1])&&!(typeof out[out.length-1]==='object'))nu.unshift(out.pop());
   /* a × 10ⁿ × b × 10ᵐ / c : البسط هو حاصل الضرب كله (القيمة نفسها) */
   if(nu.length===1&&(P10.test(nu[0])||NUM.test(nu[0])))while(out.length>1&&out[out.length-1]==='×'&&typeof out[out.length-2]==='string'&&(NUM.test(out[out.length-2])||P10.test(out[out.length-2])))nu.unshift(...out.splice(-2));
   if(!nu.length&&out.length&&typeof out[out.length-1]==='object'&&!out[out.length-1].tail)nu.unshift(out.pop().h);
   const de=[];let j=i+1;while(j<t.length&&typeof t[j]==='string'&&!stop(t[j]))de.push(t[j++]);
   if(de.length===1&&NUM.test(de[0])&&t[j]==='×'&&P10.test(t[j+1]||''))de.push(t[j++],t[j++]);
   let tail='';if(de.length){const m=de[de.length-1].match(/^(.*?)([.،,؛:]+)$/);if(m&&m[1]){de[de.length-1]=m[1];tail=m[2]}}
   if(!nu.length||!de.length){out.push(...nu,'/');continue}
   out.push({h:`<span class="fr"><span class="nu">${typeof nu[0]==='string'?part(nu):nu[0]}</span><span class="de">${part(de)}</span></span>`,tail});i=j-1;
  }else out.push(t[i]);
 }
 if(!TXT)return out.map(x=>typeof x==='object'?x.h+x.tail:(x==='/'?'/':inner(x))).join(' ');
 /* في النص العربي: اجمع المعادلة في مقطع من اليسار لليمين */
 const res=[];let run=[],has=false;const flush=()=>{if(run.length)res.push(has?`<span class="ml" dir="ltr">${run.join(' ')}</span>`:run.join(' '));run=[];has=false};
 out.forEach(x=>{if(typeof x==='object'){run.push(x.h);has=true;if(x.tail){flush();res[res.length-1]+=x.tail}}else if(AR.test(x)){flush();res.push(inner(x))}else run.push(x==='/'?'/':inner(x))});flush();
 return res.join(' ')}
let TXT=false;
function text(h){/* نص مختلط */TXT=true;try{return String(h).split(/(<\/?b>|<\/?span[^>]*>)/).map(p=>/^</.test(p)?p:(p.includes('/')?render(p):p)).join('')}finally{TXT=false}}
window.FRAC={render,text};
})();
