/* English-first multilingual site access. First-party translations and on-device full-page translation. Public-page external fallback only when selected. */
(async function () {
"use strict";
if (document.getElementById("px-international") || /(?:translate\.goog|translate\.googleusercontent\.com)$/.test(location.hostname)) return;
const root=document.documentElement;
const langs=["ar","en","zh-CN","hi","es","fr","bn","he"];
const native=window.PX_ENGLISH_TRANSLATIONS||{};
const rtl=new Set(["ar","he","iw","fa","ur","ps","sd","ckb","yi","ug","dv","pa-Arab","ms-Arab"]);
const publicReading=new Set(["/","/index.html","/platform.html","/books/","/journal/","/library/","/music/","/projects/","/heritage/","/portfolio/","/publications/","/read/","/ethics/","/business/","/services/","/institutional-review/","/ex-voluntate-mea/"]);
const publicPath=location.pathname.replace(/\/index\.html$/,"/") || "/";
const externalAllowed=publicReading.has(publicPath);
const info={
 ar:["اللغة","اختر لغتك","ابحث عن لغة","اللغات الشائعة","كل اللغات","الترجمة على الجهاز","فتح ترجمة Google للصفحة العامة","هذه ترجمة آلية وقد لا تكون دقيقة. لا تدخل بيانات شخصية في النسخة الخارجية.","الصفحة الأصلية","جارٍ الترجمة…","الملفات والتنزيلات والنصوص الدينية الأصلية تبقى دون تغيير.","الترجمة الكاملة تعتمد على الجهاز واللغة. اختر ترجمة على الجهاز أو استخدام متصفحك."],
 en:["Translate","Choose your language","Search languages","Popular languages","All languages","Translate on this device","Open public page in Google Translate","Machine translation may be inaccurate. Do not enter personal information in the external copy.","Original page","Translating…","Original files, downloads and Qur’an verses remain unchanged.","Full translation depends on language and device. Try on-device translation or your browser’s Translate option."],
 "zh-CN":["语言","选择语言","搜索语言","常用语言","所有语言","在本设备翻译","在谷歌翻译中打开公开页面","机器翻译可能不准确。请勿在外部译本中输入个人信息。","原始页面","正在翻译…","原始文件、下载内容及古兰经经文保持不变。","完整翻译取决于语言和设备。请尝试设备翻译或浏览器翻译。"],
 hi:["भाषा","अपनी भाषा चुनें","भाषाएँ खोजें","लोकप्रिय भाषाएँ","सभी भाषाएँ","इस डिवाइस पर अनुवाद","Google Translate में सार्वजनिक पृष्ठ खोलें","मशीनी अनुवाद गलत हो सकता है। बाहरी प्रति में निजी जानकारी न भरें।","मूल पृष्ठ","अनुवाद हो रहा है…","मूल फ़ाइलें, डाउनलोड और क़ुरआन की आयतें अपरिवर्तित रहेंगी।","पूरा अनुवाद भाषा और डिवाइस पर निर्भर है। डिवाइस या ब्राउज़र का अनुवाद आज़माएँ।"],
 es:["Idioma","Elige tu idioma","Buscar idiomas","Idiomas populares","Todos los idiomas","Traducir en este dispositivo","Abrir la página pública en Google Translate","La traducción automática puede ser imprecisa. No introduzcas información personal en la copia externa.","Página original","Traduciendo…","Los archivos, descargas y versículos originales del Corán no se modifican.","La traducción completa depende del idioma y el dispositivo. Prueba la traducción local o la de tu navegador."],
 fr:["Langue","Choisissez votre langue","Rechercher une langue","Langues populaires","Toutes les langues","Traduire sur cet appareil","Ouvrir la page publique dans Google Traduction","La traduction automatique peut être inexacte. Ne saisissez pas de données personnelles dans la copie externe.","Page originale","Traduction en cours…","Les fichiers, téléchargements et versets originaux du Coran ne sont pas modifiés.","La traduction complète dépend de la langue et de l’appareil. Essayez la traduction locale ou celle de votre navigateur."],
 bn:["ভাষা","আপনার ভাষা বেছে নিন","ভাষা খুঁজুন","জনপ্রিয় ভাষা","সব ভাষা","এই ডিভাইসে অনুবাদ","Google Translate-এ সাধারণ পৃষ্ঠা খুলুন","যান্ত্রিক অনুবাদ ভুল হতে পারে। বাইরের কপিতে ব্যক্তিগত তথ্য দেবেন না।","মূল পৃষ্ঠা","অনুবাদ হচ্ছে…","মূল ফাইল, ডাউনলোড ও কুরআনের আয়াত অপরিবর্তিত থাকবে।","পূর্ণ অনুবাদ ভাষা ও ডিভাইসের উপর নির্ভর করে। ডিভাইস বা ব্রাউজারে অনুবাদ চেষ্টা করুন।"],
 he:["שפה","בחרו את השפה שלכם","חיפוש שפות","שפות נפוצות","כל השפות","תרגום במכשיר זה","פתיחת העמוד הציבורי ב-Google Translate","תרגום אוטומטי עלול להיות לא מדויק. אל תזינו מידע אישי בעותק החיצוני.","העמוד המקורי","מתרגם…","קבצים מקוריים, הורדות ופסוקי הקוראן יישארו ללא שינוי.","תרגום מלא תלוי בשפה ובמכשיר. נסו תרגום במכשיר או בדפדפן."]
};
const pick=(l)=>info[l]||info.en;

const storageKey="px-language-english-v2";
let selected="en",token=0,engine=null,processing=false,done=0,requested=false;
try { selected=localStorage.getItem(storageKey)||"en"; } catch {}
if(!/^[a-z]{2,3}(?:-[A-Za-z]{2,8})?$/.test(selected))selected="en";
const textState=new WeakMap(),attributeState=new WeakMap(),cache=new Map(),queue=new Map();
let pending=0, scanTimer;
const menu=document.createElement("div");menu.id="px-international";menu.className="notranslate";menu.translate=false;menu.lang="en";
menu.innerHTML='<button class="px-lang-trigger" id="px-lang-toggle" type="button" aria-controls="px-lang-panel" aria-expanded="false"><span aria-hidden="true">◎</span> <span id="px-lang-trigger-label">Language</span></button><section class="px-lang-panel" id="px-lang-panel" hidden role="region" aria-labelledby="px-lang-title"><div class="px-lang-head"><h2 id="px-lang-title">Choose your language</h2><button id="px-lang-close" type="button" aria-label="Close">×</button></div><label class="px-lang-search-label" for="px-lang-search">Search languages</label><input id="px-lang-search" type="search" autocomplete="off" placeholder="Search languages"><p class="px-lang-sub" id="px-lang-popular-label">Popular languages</p><div id="px-lang-popular" class="px-lang-grid"></div><p class="px-lang-sub" id="px-lang-all-label">All languages</p><div id="px-lang-list" class="px-lang-grid" role="group"></div><div class="px-lang-actions"><p id="px-lang-status" role="status" aria-live="polite"></p><button id="px-lang-device" type="button" hidden>Translate on this device</button><a id="px-lang-external" target="_blank" rel="noopener noreferrer" hidden>Open public page in Google Translate</a><button id="px-lang-original" type="button">Original page</button><p id="px-lang-note"></p><p id="px-lang-files"></p></div></section>';
const nav=document.querySelector("nav.pnav");
if(nav)nav.append(menu);else{menu.classList.add("px-lang-floating");document.body.prepend(menu)}
const $=(id)=>document.getElementById(id), panel=$("px-lang-panel"), trigger=$("px-lang-toggle"), search=$("px-lang-search"), list=$("px-lang-list"), popular=$("px-lang-popular"), status=$("px-lang-status"), external=$("px-lang-external"), device=$("px-lang-device");
const commonNames={"ar":"Arabic","en":"English","zh-CN":"Chinese (Simplified)","hi":"Hindi","es":"Spanish","fr":"French","bn":"Bengali","he":"Hebrew"};
const autonyms={"ar":"العربية","en":"English","zh-CN":"简体中文","zh-TW":"繁體中文","hi":"हिन्दी","es":"Español","fr":"Français","bn":"বাংলা","he":"עברית","eu":"Euskara","ca":"Català","ast":"Asturianu","de":"Deutsch","pt":"Português","ru":"Русский","it":"Italiano","yi":"ייִדיש"};
let catalog=Object.entries(commonNames);
function ownName(code,name){if(autonyms[code])return autonyms[code];try{return new Intl.DisplayNames([code],{type:"language",fallback:"none"}).of(code)||name}catch{return name}}
function languageName(code){let name=catalog.find(e=>e[0]===code)?.[1]||code;return ownName(code,name)}
function ui(){
 const t=pick(selected);menu.lang=info[selected]?selected:"en";panel.dir=rtl.has(selected)?"rtl":"ltr";$("px-lang-trigger-label").textContent=t[0]+" · "+languageName(selected);
 $("px-lang-title").textContent=t[1];search.placeholder=t[2];$("px-lang-search").setAttribute("aria-label",t[2]);menu.querySelector(".px-lang-search-label").textContent=t[2];$("px-lang-popular-label").textContent=t[3];$("px-lang-all-label").textContent=t[4];device.textContent=t[5];external.textContent=t[6];$("px-lang-note").textContent=t[7]+" "+(externalAllowed?"Public pages may open a full-page translation service when local translation is unavailable.":"For this page, translation stays on your device.");$("px-lang-original").textContent="English · Original";$("px-lang-files").textContent=t[10];
 $("px-lang-close").setAttribute("aria-label",selected==="ar"?"إغلاق":"Close");
 menu.querySelectorAll("[data-code]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.code===selected)));
}
function makeButton(code,name){const b=document.createElement("button");b.type="button";b.dataset.code=code;b.setAttribute("aria-pressed",String(code===selected));const main=document.createElement("strong");main.textContent=ownName(code,name);main.lang=code;main.dir="auto";const second=document.createElement("small");second.textContent=name;second.dir="auto";b.append(main,second);b.addEventListener("click",()=>select(code,true));return b}
function renderLanguages(){const q=search.value.trim().toLocaleLowerCase();const items=catalog.filter(([code,name])=>!q||[code,name,ownName(code,name)].some(x=>x.toLocaleLowerCase().includes(q)));list.replaceChildren(...items.map(([c,n])=>makeButton(c,n)));if(!items.length){const p=document.createElement("p");p.textContent="No matching language";list.append(p)}}
for(const code of langs)popular.append(makeButton(code,commonNames[code]));
search.addEventListener("input",renderLanguages);
function open(){panel.hidden=false;trigger.setAttribute("aria-expanded","true");search.focus()}
function close(){panel.hidden=true;trigger.setAttribute("aria-expanded","false");trigger.focus()}
trigger.addEventListener("click",()=>panel.hidden?open():close());
$("px-lang-close").addEventListener("click",close);
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!panel.hidden){e.stopPropagation();close()}});
document.addEventListener("click",e=>{if(!panel.hidden&&!menu.contains(e.target)){panel.hidden=true;trigger.setAttribute("aria-expanded","false")}});

const originalTitle=document.title;
const rtlLang=(l)=>rtl.has(l)||rtl.has(l.split("-")[0]);
const skip="script,style,noscript,code,textarea,input,svg,canvas,[translate=no],.notranslate,[data-px-no-translate],[contenteditable],#verses .arabic,#focus-verse,#output,#draft-text,#px-international,.languages";
const clean=s=>s.trim().replace(/\s+/g," ");
const hasLanguageText=s=>/[\p{L}]/u.test(s)&&!/^\s*(?:(?:https?:\/\/|mailto:|tel:)|\+?[\d\s.,:·/%€₪$()-]+$)/iu.test(s)&&!/^\S+@\S+\.\S+$/.test(s)&&!/^Psyché$/i.test(s);
function direct(original,l){
 if(l==="en")return original;
 const r=Object.hasOwn(native,clean(original))?native[clean(original)]:null,i=langs.indexOf(l);
 if(r&&i>=0&&typeof r[i]==="string"&&r[i])return original.replace(original.trim(),r[i]);
 return null;
}
function enqueue(key,target){if(!queue.has(key))queue.set(key,[]);queue.get(key).push(target)}
function transform(original,target){
 const immediate=direct(original,selected);
 if(immediate!==null){target.apply(immediate);return}
 if(!hasLanguageText(original)){target.apply(original);return}
 const key=original.trim();
 if(cache.has(key)){target.apply(original.replace(key,cache.get(key)));return}
 target.apply(original);
 pending++;
 if(engine)enqueue(key,target);
}
function scan(){
 pending=0;
 const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
 while(walker.nextNode()){
  const n=walker.currentNode,p=n.parentElement;
  if(!p||p.closest(skip))continue;
  const val=n.nodeValue||"",prior=textState.get(n);
  const original=prior&&prior.last===val?prior.original:val;
  if(!original.trim())continue;
  if(p.tagName==="OPTION"&&!p.hasAttribute("value"))p.value=p.textContent;
  const st={original,last:val};textState.set(n,st);
  transform(original,{apply(next){if(n.isConnected&&textState.get(n)===st&&n.nodeValue===st.last){st.last=next;if(next!==n.nodeValue)n.nodeValue=next}}});
 }
 for(const el of document.querySelectorAll("[aria-label],[placeholder],[title],[alt]")){
  if(el.closest(skip)&&!(el.matches("input")&&!el.closest("#px-international,[translate=no],[data-px-no-translate]")))continue;
  let m=attributeState.get(el);if(!m){m=new Map();attributeState.set(el,m)}
  for(const key of ["aria-label","placeholder","title","alt"]){
   if(!el.hasAttribute(key))continue;
   const val=el.getAttribute(key),prev=m.get(key),original=prev&&prev.last===val?prev.original:val;
   if(!original||!original.trim())continue;
   const st={original,last:val};m.set(key,st);
   transform(original,{apply(next){if(el.isConnected&&m.get(key)===st&&el.getAttribute(key)===st.last){st.last=next;if(next!==el.getAttribute(key))el.setAttribute(key,next)}}});
  }
 }
 transform(originalTitle,{apply(next){if(document.title!==next)document.title=next}});
 if(engine&&queue.size)drain(token);
}
function direction(){
 root.lang=selected;root.dir=rtlLang(selected)?"rtl":"ltr";
 document.body.dataset.pxLanguage=selected;
 document.querySelectorAll(".pword").forEach(e=>e.dir="auto");
}
function fallbackURL(){
 if(!externalAllowed||selected==="en")return null;
 const u=new URL("https://translate.google.com/translate");u.searchParams.set("sl","en");
 u.searchParams.set("tl",selected==="he"?"iw":selected);
 const path=location.pathname;
 const safeURL=new URL(path,"https://psychologistx.art");
 if(path.startsWith("/read/")){const id=new URLSearchParams(location.search).get("id");if(id&&/^\d{1,4}$/.test(id))safeURL.searchParams.set("id",id)}
 u.searchParams.set("u",safeURL.href);return u.href;
}
function updateFallback(){
 const u=fallbackURL();external.hidden=!u;device.hidden=selected==="en"||!("Translator" in window);
 if(u)external.href=u;
}
function announce(message){status.textContent=message;document.dispatchEvent(new CustomEvent("px-translation-status",{detail:message}))}
function fallback(auto){
 const url=fallbackURL();
 direction();updateFallback();
 if(selected==="en"){announce("");return}
 if(url&&auto){announce("Opening full-page translation…");location.assign(url);return}
 announce(pending?pick(selected)[11]:languageName(selected)+" · ✓");
 if(pending){panel.hidden=false;trigger.setAttribute("aria-expanded","true")}
}
async function drain(run){
 if(processing||!engine||run!==token)return;processing=true;
 const instance=engine;
 try{
  while(queue.size&&run===token&&instance===engine){
    const [key,targets]=queue.entries().next().value;queue.delete(key);
    let result=cache.get(key);
    if(!result){
      const parts=key.match(/[^\n]{1,850}(?:\s|$)|[^\n]{1,850}/g)||[key];
      result=(await Promise.all(parts.map(part=>instance.translate(part)))).join(" ");
      if(run!==token)return;cache.set(key,result);done++;
    }
    targets.forEach(t=>t.apply(result));
    if(done%12===0)announce(pick(selected)[9]+" "+done);
  }
 }catch(e){if(run===token){try{instance.destroy()}catch{}engine=null;fallback(requested)}}
 finally{
   processing=false;
   if(run===token&&engine){scan();if(!queue.size){announce(languageName(selected)+" · ✓");direction();if(requested){requested=false;close()}}}
   else if(engine&&queue.size)drain(token);
 }
}
async function startNative(auto=false){
 if(selected==="en")return;
 if(!("Translator" in window)){fallback(auto);return}
 const run=token, options={sourceLanguage:"en",targetLanguage:selected==="zh-CN"?"zh":selected};
 try{
   announce(pick(selected)[9]);
   const state=await Translator.availability(options);
   if(state==="unavailable")throw Error("unavailable");
   if(!auto&&state!=="available"){fallback(false);return}
   const instance=await Translator.create({...options,monitor(m){m.addEventListener("downloadprogress",e=>{if(run===token)announce(pick(selected)[9]+" "+Math.round(e.loaded*100)+"%")})}});
   if(run!==token){instance.destroy();return}
   engine=instance;scan();
   if(!queue.size&&!pending){announce(languageName(selected)+" · ✓");if(requested){requested=false;close()}}
 }catch(e){if(run===token)fallback(auto)}
}
function select(code,explicit){
 token++;requested=explicit;queue.clear();cache.clear();done=0;
 if(engine){try{engine.destroy()}catch{}engine=null}
 selected=code;try{localStorage.setItem(storageKey,selected)}catch{}
 ui();direction();updateFallback();scan();
 if(code==="en"){announce("");if(explicit)close();return}
 if(!pending){announce(languageName(selected)+" · ✓");if(explicit)close();return}
 if(explicit){startNative(true)}
 else if("Translator" in window){startNative(false)}
 else fallback(false);
}
device.addEventListener("click",()=>{requested=true;startNative(true)});
$("px-lang-original").addEventListener("click",()=>select("en",true));
external.addEventListener("click",()=>{try{localStorage.setItem(storageKey,selected)}catch{}});
new MutationObserver(records=>{
 if(records.every(m=>menu.contains(m.target)||m.target.id==="px-site-announcements"||m.target.parentElement?.id==="px-site-announcements"))return;
 clearTimeout(scanTimer);scanTimer=setTimeout(()=>{if(selected!=="en")scan()},120);
}).observe(document.body,{childList:true,subtree:true,characterData:true});
renderLanguages();select(selected,false);
try{
 const r=await fetch("/assets/languages.json",{credentials:"same-origin"});if(!r.ok)throw Error("catalog");
 const entries=await r.json();catalog=Array.from(new Map([...entries,...Object.entries(commonNames)]),([c,n])=>[c,n]).sort((a,b)=>a[1].localeCompare(b[1],"en"));
 renderLanguages();ui();
}catch{renderLanguages()}
})();
