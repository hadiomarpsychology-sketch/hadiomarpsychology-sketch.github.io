/* Ordinary browser copy/print deterrents. These do not block OS capture or source retrieval. */
(() => {
 "use strict";
 const editable = target => target instanceof Element && Boolean(target.closest('input,textarea,select,[contenteditable="true"]'));
 const restrict = event => { if(!editable(event.target)) { event.preventDefault(); } };
 document.addEventListener("copy", restrict, true);
 document.addEventListener("cut", restrict, true);
 document.addEventListener("contextmenu", restrict, true);
 document.addEventListener("selectstart", restrict, true);
 document.addEventListener("dragstart", restrict, true);
 document.addEventListener("keydown", event => {
   const key = event.key.toLowerCase();
   if ((event.ctrlKey || event.metaKey) && (key === "p" || (!editable(event.target) && ["a","c","x"].includes(key)))) {
      event.preventDefault();
   }
 }, true);
})();
