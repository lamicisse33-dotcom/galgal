/* KHALAM · ATOUT VIE — installation et mises à jour communes */
(function(){
'use strict';
const sw=navigator.serviceWorker;
const modes=['standalone','fullscreen','minimal-ui'].map(x=>matchMedia('(display-mode: '+x+')'));
function standalone(){return navigator.standalone===true||modes.some(m=>m.matches)}
function remember(){try{localStorage.setItem('av_installed','1')}catch(_){}}
function installed(){if(standalone()){remember();return true}try{return localStorage.getItem('av_installed')==='1'}catch(_){return false}}
function hideInstall(){if(!installed())return;const el=document.getElementById('install');if(el)el.hidden=true;const p=document.getElementById('poser');if(p)p.style.display='none'}
window.avIsInstalled=installed;
window.addEventListener('appinstalled',()=>{remember();hideInstall()});
modes.forEach(m=>m.addEventListener?.('change',hideInstall));
window.addEventListener('pageshow',hideInstall);hideInstall();
if(!sw)return;
let waiting=null,applying=false,reloaded=false,dismissed=null;
function show(w){
 if(!w||!sw.controller||w===dismissed)return;
 waiting=w;window.swEnAttente=w;
 if(document.getElementById('av-update-banner'))return;
 const b=document.createElement('aside');b.id='av-update-banner';b.setAttribute('role','status');
 b.style.cssText='position:fixed;left:12px;right:12px;bottom:calc(12px + env(safe-area-inset-bottom, 0px));z-index:2147483000;background:linear-gradient(145deg,#172c43,#0a1728);border:1px solid #c5a665;border-radius:16px;padding:13px 14px;box-shadow:0 10px 34px #0009;display:flex;align-items:center;gap:9px;flex-wrap:wrap;max-width:520px;margin:auto;color:#f0d28f;font:14px Georgia,serif;box-sizing:border-box';
 b.innerHTML='<span aria-hidden="true" style="font-size:21px">✦</span><div style="flex:1;min-width:140px"><strong>Nouvelle version disponible</strong><div style="font-size:12px;color:#d5c9ad;margin-top:4px">Profitez des dernières améliorations.</div></div><button type="button" id="av-update-later" style="font:13px Georgia,serif;background:transparent;color:#d8c9ad;border:0;padding:8px;cursor:pointer">Plus tard</button><button type="button" id="av-update-now" style="font:bold 13px Georgia,serif;background:#e6c77e;color:#102139;border:0;border-radius:9px;padding:10px 12px;cursor:pointer">Mettre à jour</button>';
 document.body.appendChild(b);b.querySelector('#av-update-later').onclick=()=>{dismissed=w;b.remove()};b.querySelector('#av-update-now').onclick=apply;
 const p=document.getElementById('poser');if(p)p.style.display='none';
}
function apply(){if(applying||!waiting)return;applying=true;const btn=document.getElementById('av-update-now');if(btn){btn.disabled=true;btn.textContent='Mise à jour…'}try{waiting.postMessage({type:'SKIP_WAITING'})}catch(_){applying=false;if(btn){btn.disabled=false;btn.textContent='Réessayer'}}setTimeout(()=>{if(applying&&!reloaded){applying=false;if(btn){btn.disabled=false;btn.textContent='Réessayer'}}},8000)}
window.avApplyUpdate=apply;
sw.addEventListener('controllerchange',()=>{if(applying&&!reloaded){reloaded=true;location.reload()}});
function start(){sw.register('sw.js',{updateViaCache:'none'}).then(reg=>{
 const check=()=>{if(reg.waiting)show(reg.waiting);if(navigator.onLine!==false)reg.update().catch(()=>{})};
 function watch(w){if(!w)return;w.addEventListener('statechange',()=>{if(w.state==='installed'&&sw.controller)show(reg.waiting||w)})}
 watch(reg.installing);reg.addEventListener('updatefound',()=>watch(reg.installing));check();window.addEventListener('focus',check);window.addEventListener('online',check);document.addEventListener('visibilitychange',()=>{if(!document.hidden)check()});setInterval(check,60000);
 }).catch(()=>{})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();