'use strict';
(()=>{
const doc=document;
const isGame=()=>!!doc.querySelector('#app>.mat, #app>.balance-finale, body.playing');
const editable=t=>t instanceof Element&&!!t.closest('input,textarea,select,[contenteditable="true"]');
const scrolling=t=>{for(let e=t instanceof Element?t:null;e&&e!==doc.body;e=e.parentElement){let s=getComputedStyle(e);if(/auto|scroll/.test(s.overflowY)&&e.scrollHeight>e.clientHeight+1)return true}return false};
function cancel(e){if(e.cancelable)e.preventDefault()}
for(const event of ['gesturestart','gesturechange','gestureend'])doc.addEventListener(event,cancel,{passive:false});
doc.addEventListener('touchstart',e=>{if(e.touches.length>1)cancel(e)},{passive:false});
doc.addEventListener('touchmove',e=>{if(e.touches.length>1||(isGame()&&!editable(e.target)&&!scrolling(e.target)))cancel(e)},{passive:false});
doc.addEventListener('dblclick',e=>{if(!editable(e.target))cancel(e)},{passive:false});
doc.addEventListener('contextmenu',e=>{if(!editable(e.target))cancel(e)});
doc.addEventListener('dragstart',e=>{if(!editable(e.target))cancel(e)});
doc.addEventListener('selectstart',e=>{if(isGame()&&!editable(e.target))cancel(e)},true);
doc.addEventListener('selectionchange',()=>{if(!isGame())return;const s=window.getSelection?.();if(s&&!s.isCollapsed&&!editable(s.anchorNode?.parentElement))s.removeAllRanges()});
})();
