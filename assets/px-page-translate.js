/* International access: local UI dictionary, optional on-device translation, explicit external public-page fallback. */
(async function () {
"use strict";
if (document.getElementById("px-international") || /(?:translate\.goog|translate\.googleusercontent\.com)$/.test(location.hostname)) return;
const root=document.documentElement;
const langs=["ar","en","zh-CN","hi","es","fr","bn","he"];
const native=new Map((window.PX_TRANSLATIONS||[]).map(row=>[row[0],row]));
const rtl=new Set(["ar","he","iw","fa","ur","ps","sd","ckb","yi","ug","dv","pa-Arab","ms-Arab"]);
const homepage=document.body.classList.contains("phome") && (location.pathname==="/" || location.pathname==="/index.html");
const publicReading=new Set(["/","/index.html","/platform.html","/books/","/journal/","/library/","/music/","/projects/","/heritage/","/portfolio/","/publications/","/read/","/ethics/","/business/","/services/","/institutional-review/"]);
const publicPath=location.pathname.replace(/\/index\.html$/,"/") || "/";
const externalAllowed=publicReading.has(publicPath);
const info={
 ar:["اللغة","اختر لغتك","ابحث عن لغة","اللغات الشائعة","كل اللغات","الترجمة على الجهاز","فتح ترجمة Google للصفحة العامة","هذه ترجمة آلية وقد لا تكون دقيقة. لا تدخل بيانات شخصية في النسخة الخارجية.","الصفحة الأصلية","جارٍ الترجمة…","الملفات والتنزيلات والنصوص الدينية الأصلية تبقى دون تغيير.","الترجمة الكاملة تعتمد على الجهاز واللغة. اختر ترجمة على الجهاز أو استخدام متصفحك."],
 en:["Language","Choose your language","Search languages","Popular languages","All languages","Translate on this device","Open public page in Google Translate","Machine translation may be inaccurate. Do not enter personal information in the external copy.","Original page","Translating…","Original files, downloads and Qur’an verses remain unchanged.","Full translation depends on language and device. Try on-device translation or your browser’s Translate option."],
 "zh-CN":["语言","选择语言","搜索语言","常用语言","所有语言","在本设备翻译","在谷歌翻译中打开公开页面","机器翻译可能不准确。请勿在外部译本中输入个人信息。","原始页面","正在翻译…","原始文件、下载内容及古兰经经文保持不变。","完整翻译取决于语言和设备。请尝试设备翻译或浏览器翻译。"],
 hi:["भाषा","अपनी भाषा चुनें","भाषाएँ खोजें","लोकप्रिय भाषाएँ","सभी भाषाएँ","इस डिवाइस पर अनुवाद","Google Translate में सार्वजनिक पृष्ठ खोलें","मशीनी अनुवाद गलत हो सकता है। बाहरी प्रति में निजी जानकारी न भरें।","मूल पृष्ठ","अनुवाद हो रहा है…","मूल फ़ाइलें, डाउनलोड और क़ुरआन की आयतें अपरिवर्तित रहेंगी।","पूरा अनुवाद भाषा और डिवाइस पर निर्भर है। डिवाइस या ब्राउज़र का अनुवाद आज़माएँ।"],
 es:["Idioma","Elige tu idioma","Buscar idiomas","Idiomas populares","Todos los idiomas","Traducir en este dispositivo","Abrir la página pública en Google Translate","La traducción automática puede ser imprecisa. No introduzcas información personal en la copia externa.","Página original","Traduciendo…","Los archivos, descargas y versículos originales del Corán no se modifican.","La traducción completa depende del idioma y el dispositivo. Prueba la traducción local o la de tu navegador."],
 fr:["Langue","Choisissez votre langue","Rechercher une langue","Langues populaires","Toutes les langues","Traduire sur cet appareil","Ouvrir la page publique dans Google Traduction","La traduction automatique peut être inexacte. Ne saisissez pas de données personnelles dans la copie externe.","Page originale","Traduction en cours…","Les fichiers, téléchargements et versets originaux du Coran ne sont pas modifiés.","La traduction complète dépend de la langue et de l’appareil. Essayez la traduction locale ou celle de votre navigateur."],
 bn:["ভাষা","আপনার ভাষা বেছে নিন","ভাষা খুঁজুন","জনপ্রিয় ভাষা","সব ভাষা","এই ডিভাইসে অনুবাদ","Google Translate-এ সাধারণ পৃষ্ঠা খুলুন","যান্ত্রিক অনুবাদ ভুল হতে পারে। বাইরের কপিতে ব্যক্তিগত তথ্য দেবেন না।","মূল পৃষ্ঠা","অনুবাদ হচ্ছে…","মূল ফাইল, ডাউনলোড ও কুরআনের আয়াত অপরিবর্তিত থাকবে।","পূর্ণ অনুবাদ ভাষা ও ডিভাইসের উপর নির্ভর করে। ডিভাইস বা ব্রাউজারে অনুবাদ চেষ্টা করুন।"],
 he:["שפה","בחרו את השפה שלכם","חיפוש שפות","שפות נפוצות","כל השפות","תרגום במכשיר זה","פתיחת העמוד הציבורי ב-Google Translate","תרגום אוטומטי עלול להיות לא מדויק. אל תזינו מידע אישי בעותק החיצוני.","העמוד המקורי","מתרגם…","קבצים מקוריים, הורדות ופסוקי הקוראן יישארו ללא שינוי.","תרגום מלא תלוי בשפה ובמכשיר. נסו תרגום במכשיר או בדפדפן."]
};
const pick=(l)=>info[l]||info.en;
const saved=()=>{try{return localStorage.getItem("px-language-international")}catch{return null}};
function save(l){try{localStorage.setItem("px-language-international",l)}catch{}}
const browserLanguage=(navigator.languages||[navigator.language]).map(l=>/^zh/i.test(l)?"zh-CN":l?.split("-")[0]).find(l=>langs.includes(l))||"en";
let lang=saved()||browserLanguage;
if(!/^[a-z]{2,3}(?:-[A-Za-z]{2,4})?$/.test(lang))lang="en";
let selected=lang, token=0, engine=null, processing=false, failed=false, translatedCount=0;
const translations=new Map(), seen=new WeakMap(), attrSeen=new WeakMap(), queue=new Map();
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
 $("px-lang-title").textContent=t[1];search.placeholder=t[2];$("px-lang-search").setAttribute("aria-label",t[2]);menu.querySelector(".px-lang-search-label").textContent=t[2];$("px-lang-popular-label").textContent=t[3];$("px-lang-all-label").textContent=t[4];device.textContent=t[5];external.textContent=t[6];$("px-lang-note").textContent=t[7];$("px-lang-original").textContent=t[8];$("px-lang-files").textContent=t[10];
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
function localText(text,l){const row=native.get(text.trim()), i=langs.indexOf(l);return row&&i>=0?text.replace(text.trim(),row[i]):null}
const skip="script,style,noscript,code,pre,textarea,input,svg,canvas,[translate=no],.notranslate,[data-px-no-translate],[contenteditable],#verses .arabic,#focus-verse,#output,#draft-text,.px-lang-panel,#px-international";
function eligible(node){const el=node.parentElement;return el&&!el.closest(skip)}
function applyDirection(l,complete){root.lang=complete?l:"ar";root.dir=complete?(rtl.has(l)?"rtl":"ltr"):"rtl";document.body.dataset.pxLanguage=l;document.querySelectorAll(".par").forEach(el=>{if(complete){el.lang=l;el.dir="auto"}else{el.lang="ar";el.dir=""}});const brand=document.querySelector(".pword");if(brand)brand.dir=complete?"auto":"rtl"}
function translateNode(node){
 if(!eligible(node))return;if(node.parentElement.tagName==="OPTION"&&!node.parentElement.hasAttribute("value"))node.parentElement.value=node.parentElement.textContent;
 const val=node.nodeValue||"", prev=seen.get(node);let original=prev&&prev.last===val?prev.original:val;
 if(!original.trim()||!/\p{Script=Arabic}/u.test(original))return;
 const st={original,last:val};seen.set(node,st);
 let direct=selected==="ar"?original:localText(original,selected);
 if(direct!==null){if(direct!==val){st.last=direct;node.nodeValue=direct}return}
 if(engine){const key=original.trim(), cached=translations.get(key);if(cached){st.last=original.replace(key,cached);if(st.last!==val)node.nodeValue=st.last;return}if(!queue.has(key))queue.set(key,[]);queue.get(key).push({node,st})}
 else if(prev&&prev.last===val&&val!==original){st.last=original;node.nodeValue=original}
}
const attrs=["aria-label","placeholder","title","alt"];
function translateAttrs(el){if(el.closest("#px-international,[translate=no],.notranslate,[data-px-no-translate],#verses .arabic,#focus-verse"))return;let map=attrSeen.get(el);if(!map){map=new Map();attrSeen.set(el,map)}for(const key of attrs){if(!el.hasAttribute(key))continue;const value=el.getAttribute(key), prev=map.get(key), original=prev&&prev.last===value?prev.original:value;if(!original||!/\p{Script=Arabic}/u.test(original))continue;
 const out=selected==="ar"?original:localText(original,selected)??translations.get(original)??original;
 map.set(key,{original,last:out});if(out!==value)el.setAttribute(key,out);
 if(engine&&out===original&&!translations.has(original)){if(!queue.has(original))queue.set(original,[]);queue.get(original).push({el,key,original})}
 }}
function scan(){
 const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);while(walker.nextNode())translateNode(walker.currentNode);
 document.querySelectorAll("[aria-label],[placeholder],[title],[alt]").forEach(translateAttrs);
 const title=document.title;const known=localText(title,selected);if(known)document.title=known;
 if(homepage && langs.includes(selected))document.title=(["Psyché","Psyché","Psyché","Psyché","Psyché","Psyché","Psyché","Psyché"][langs.indexOf(selected)])+" · "+(native.get("علم النفس")?.[langs.indexOf(selected)]||"Psychology");
 if(engine)drain(token);
}
async function textTranslation(text,instance){const chunks=text.match(/[^\n]{1,900}(?:\s|$)|[^\n]{1,900}/g)||[text];if(chunks.length===1)return instance.translate(text);const out=[];for(const c of chunks)out.push(await instance.translate(c));return out.join(" ")}
async function drain(run){
 if(processing||!engine||run!==token)return;processing=true;const instance=engine;
 try{while(queue.size&&run===token&&engine===instance){const [key,targets]=queue.entries().next().value;queue.delete(key);if(translations.has(key))continue;const result=await textTranslation(key,instance);if(run!==token)return;translations.set(key,result);for(const item of targets){if(item.node&&item.node.isConnected&&seen.get(item.node)===item.st&&item.node.nodeValue===item.st.last){item.st.last=item.st.original.replace(key,result);item.node.nodeValue=item.st.last}else if(item.el?.isConnected&&item.el.getAttribute(item.key)===item.original){const m=attrSeen.get(item.el);m.set(item.key,{original:item.original,last:result});item.el.setAttribute(item.key,result)}}translatedCount++;if(translatedCount%15===0)status.textContent=pick(selected)[9]+" "+translatedCount;}
 if(run===token){scan();status.textContent=languageName(selected)+" · "+(translatedCount?"✓":"");applyDirection(selected,true)}
 }catch(e){if(run===token){failed=true;status.textContent=pick(selected)[11];engine=null;device.hidden=false;updateFallback()}}
 finally{processing=false;if(engine&&queue.size)drain(token)}
}
function updateFallback(){
 const supported=selected!=="ar";
 device.hidden=!supported||!("Translator" in window);
 external.hidden=!supported||!externalAllowed;
 if(supported&&externalAllowed){const uri=new URL("https://translate.google.com/translate");uri.searchParams.set("sl","auto");uri.searchParams.set("tl",selected==="he"?"iw":selected);uri.searchParams.set("u","https://psychologistx.art"+location.pathname);external.href=uri.href}
}
async function startNative(){
 if(selected==="ar"||!("Translator" in window)){status.textContent=pick(selected)[11];return}
 const run=token;const options={sourceLanguage:"ar",targetLanguage:selected==="zh-CN"?"zh":selected};
 try{status.textContent=pick(selected)[9];let state=await Translator.availability(options);if(state==="unavailable")throw Error("unavailable");
 const instance=await Translator.create({...options,monitor(m){m.addEventListener("downloadprogress",e=>{if(run===token)status.textContent=pick(selected)[9]+" "+Math.round(e.loaded*100)+"%"})}});
 if(run!==token){instance.destroy();return}
 engine=instance;failed=false;scan();
 }catch(e){if(run===token){status.textContent=pick(selected)[11];updateFallback()}}
}
function select(code,explicit){
 if(!code)return;token++;queue.clear();translations.clear();translatedCount=0;failed=false;if(engine){try{engine.destroy()}catch{}engine=null}
 selected=code;save(code);ui();updateFallback();
 const complete=code==="ar"||(homepage&&langs.includes(code));applyDirection(code,complete);
 scan();
 status.textContent=complete?"":pick(code)[11];
 if(code!=="ar"&&!complete&&"Translator" in window&&explicit)startNative();
 if(explicit&&complete)close();
}
device.addEventListener("click",startNative);$("px-lang-original").addEventListener("click",()=>select("ar",true));
let scanTimer;new MutationObserver(records=>{if(records.every(m=>menu.contains(m.target)))return;clearTimeout(scanTimer);scanTimer=setTimeout(scan,80)}).observe(document.body,{childList:true,subtree:true,characterData:true});
renderLanguages();select(lang,false);if(selected!=="ar"&&!homepage&&"Translator" in window){const requested=selected;Translator.availability({sourceLanguage:"ar",targetLanguage:selected==="zh-CN"?"zh":selected}).then(a=>{if(a==="available"&&requested===selected)startNative()}).catch(()=>{})}
try{
 const r=await fetch("/assets/languages.json",{credentials:"same-origin"});
 if(!r.ok)throw Error("catalog");
 const entries=await r.json();catalog=Array.from(new Map([...entries,...Object.entries(commonNames)]), ([c,n])=>[c,n]).sort((a,b)=>a[1].localeCompare(b[1],"en"));renderLanguages();ui();
}catch(e){renderLanguages()}
})();
