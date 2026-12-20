(()=>{
 function recordVisit(){
  try{if(sessionStorage.getItem('px-visit-counted'))return;sessionStorage.setItem('px-visit-counted','1')}catch{return}
  fetch('https://psyche-consent-72ef1.hadiomarpsychology.chatgpt.site/visit',{method:'POST',credentials:'omit',referrerPolicy:'no-referrer',redirect:'error',headers:{'Content-Type':'text/plain'},body:'visit',keepalive:true}).catch(()=>{});
 }
 if(document.prerendering)document.addEventListener('prerenderingchange',recordVisit,{once:true});else recordVisit();
})();
(()=>{
const root=document.documentElement,key='px-entry-v1';
const enter=()=>root.classList.add('px-entered');
try{if(sessionStorage.getItem(key)==='yes'){enter();return}}catch{}
if(document.getElementById('px-entry'))return;
const box=document.createElement('div');
box.id='px-entry';box.dir='rtl';box.lang='ar';box.className='notranslate';box.translate=false;
box.innerHTML=`<section aria-labelledby="px-declaration"><strong>إقرار الدخول</strong>
<h1 id="px-declaration">أُقرّ بأنني فلسطيني وأعترف بدولة فلسطين.</h1>
<label><input type="checkbox" autocomplete="off"> أوافق على حفظ عنوان الإنترنت الخاص باتصالي وتاريخ اليوم في سجلّ خاص بصاحب الموقع لمتابعة الدخول (اختياري).</label>
<small>يُحتسب فتح الموقع مرة لكل علامة تبويب دون حفظ عنوانك في العدّاد. يمكنك الدخول دون حفظ عنوانك في سجل الدخول. تُحذف السجلات الأقدم من ٣٠ يومًا عند الحفظ التالي.</small>
<button type="button" aria-describedby="px-declaration">أُقرّ وأدخل</button>
<div role="status" aria-live="polite"></div></section>`;
const originalTitle=document.title;
document.title='إقرار الدخول';
document.body.prepend(box);
const input=box.querySelector('input'),btn=box.querySelector('button');
input.checked=false;
btn.addEventListener('click',async e=>{
 e.stopPropagation();if(btn.disabled)return;
 if(input.checked){
  btn.disabled=input.disabled=true;
  const ac=new AbortController(),timer=setTimeout(()=>ac.abort(),8000);
  try{
   const res=await fetch('https://psyche-consent-72ef1.hadiomarpsychology.chatgpt.site/consent',{method:'POST',credentials:'omit',redirect:'error',referrerPolicy:'no-referrer',headers:{'Content-Type':'application/json'},body:'{"allowIp":true}',signal:ac.signal});
   if(res.status!==204)throw Error();
  }catch{
   box.querySelector('[role=status]').textContent='تعذّر تأكيد الحفظ. اضغط مجددًا للدخول دون إعادة الإرسال.';
   input.checked=false;btn.disabled=input.disabled=false;btn.focus();return;
  }finally{clearTimeout(timer)}
 }
 try{sessionStorage.setItem(key,'yes')}catch{}
 box.remove();document.title=originalTitle;enter();window.scrollTo(0,0);
});
})();
(()=>{
const menu=document.querySelector('.pnav details'),lang=document.querySelector('.px-one-menu');
if(lang)document.querySelector('.pnav').append(lang);
document.addEventListener('click',e=>{
 if(menu&&(!menu.contains(e.target)||e.target.closest('a'))) menu.open=false;
 if(lang&&!lang.contains(e.target)&&!lang.querySelector('.px-global-panel').hidden)lang.querySelector('.px-global-trigger').click();
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu?.open){menu.open=false;menu.querySelector('summary').focus()}});
if(!document.body.classList.contains('phome')||!document.querySelector('figure canvas'))return;
const c=document.querySelector('figure canvas'),ctx=c.getContext('2d'),tau=Math.PI*2;
let index=0;
function render(){
 const {sin,cos}=Math,points=[];
 for(let i=0;i<220;i++){
  const t=i*tau/220, r=2+0.8*cos(3*t);
  let [x,y,z]=[[sin(t)+2*sin(2*t),cos(t)-2*cos(2*t),-sin(3*t)],[r*cos(t),r*sin(t),1.35*sin(3*t)],[2.6*cos(t),1.4*sin(2*t),1.6*sin(t)]][index];
  const a=[.42,.85,.28][index],b=[-.48,.3,-.4][index];
  const v=y*cos(a)-z*sin(a);
  points.push([x*cos(b)-v*sin(b),x*sin(b)+v*cos(b),y*sin(a)+z*cos(a)]);
 }
 const rings=[],xs=[],ys=[];
 points.forEach(([x,y,z],i)=>{
 const d=points[(i+1)%220].map((n,j)=>n-points[(i+219)%220][j]);
 const [u,v,w]=d.map(n=>n/Math.hypot(...d)),l=Math.hypot(u,v);
 const path=new Path2D();
 for(let j=0;j<=96;j++){
 const t=j*tau/96,R=.76+.16*sin(i*tau/220*4),p=R*cos(t),q=R*sin(t);
 const X=x+(v*p+w*u*q)/l,Y=y+(-u*p+w*v*q)/l;
 xs.push(X);ys.push(Y);path.lineTo(X,Y);
 }
 path.closePath();rings.push({z,path});
 });
 const minX=Math.min(...xs),minY=Math.min(...ys),W=Math.max(...xs)-minX,H=Math.max(...ys)-minY,k=Math.min(1130/W,975/H);
 ctx.resetTransform();ctx.clearRect(0,0,c.width,c.height);
 ctx.translate(600,525);ctx.scale(k,k);ctx.translate(-minX-W/2,-minY-H/2);
 ctx.lineWidth=2.6/k;
 rings.sort((a,b)=>a.z-b.z).forEach(({path,z})=>{
 ctx.fillStyle='rgba(21,10,8,.085)';ctx.fill(path);
 ctx.strokeStyle='hsl(6 100% '+(52+z*8)+'%)';ctx.stroke(path);
 });
 document.querySelector('#plate').innerHTML='الشكل 0'+(index+1)+' &nbsp; / &nbsp; <span class="par">'+['رنين','طور','استمرارية'][index]+'</span>';
}
document.querySelectorAll('figcaption button').forEach((b,i)=>b.onclick=()=>{index=(index+(i?1:2))%3;render()});
render();
})();
