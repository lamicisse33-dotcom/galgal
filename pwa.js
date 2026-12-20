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
/* KHALAM — suivi d’audience interne (sans GPS, ni adresse IP conservée). */
(function(){try{if(!window.crypto||!crypto.getRandomValues)return;var game="atoutvie",endpoint='https://app.khalam.app/api/game-analytics',key='khalam_game_device',id=localStorage.getItem(key);if(!/^[a-f0-9]{64}$/.test(id||'')){id=Array.from(crypto.getRandomValues(new Uint8Array(32)),function(x){return x.toString(16).padStart(2,'0')}).join('');localStorage.setItem(key,id)}var installed=function(){var yes=navigator.standalone===true||['standalone','fullscreen','minimal-ui'].some(function(x){return matchMedia('(display-mode: '+x+')').matches});if(yes)localStorage.setItem('khalam_game_installed','1');return yes||localStorage.getItem('khalam_game_installed')==='1'||(window.avIsInstalled?.()===true)};var ua=navigator.userAgent,device=/iPad/.test(ua)||(/Mac/.test(ua)&&navigator.maxTouchPoints>1)?'iPad':/iPhone/.test(ua)?'iPhone':/Android/.test(ua)?'Android':'Ordinateur';var busy=false,last=0;function mesures(){try{var s=JSON.parse(localStorage.getItem('galgal_stats')||'null'),h=JSON.parse(localStorage.getItem('atoutvie_historique_scores')||'[]');return {parties:Math.max(s?.parties||0,Array.isArray(h)?h.length:0),points:Math.max(s?.meilleurScore||0,...(Array.isArray(h)?h.map(p=>Number(p.points)||0):[]),0)};}catch(_){return {}}}function mode(){if(game!=='atoutvie')return 'jeu';if(location.pathname.endsWith('accueil.html'))return 'accueil';if(location.pathname.endsWith('online.html'))return 'en ligne';return 'solo'}async function send(force){if(busy||document.hidden||!navigator.onLine||(!force&&Date.now()-last<25000))return;busy=true;last=Date.now();try{var region='';try{region=new Intl.Locale(navigator.language).region||''}catch(_){}await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({jeu:game,id:id,version:"v55",...mesures(),nom:game==='atoutvie'?(localStorage.getItem('atoutvie_nom_joueur')||''):'',zone:Intl.DateTimeFormat().resolvedOptions().timeZone,region:region,appareil:device,installe:!!installed(),mode:mode()}),signal:AbortSignal.timeout(12000)})}catch(_){}finally{busy=false}}window.addEventListener('appinstalled',function(){localStorage.setItem('khalam_game_installed','1');send(true)});window.addEventListener('online',function(){send(true)});document.addEventListener('visibilitychange',function(){if(!document.hidden)send(true)});setInterval(send,30000);send(true)}catch(_){}})();


/* KHALAM · ATOUT VIE — proposition d'installation sur Android, iOS et ordinateur.
   Le navigateur exige un geste de l'utilisateur pour ouvrir sa boîte de dialogue native. */
(function(){
 'use strict';
 var deferred=null, shown=false, timer=null;
 function standalone(){
  try{return navigator.standalone===true||['standalone','fullscreen','minimal-ui'].some(function(x){return matchMedia('(display-mode: '+x+')').matches;});}
  catch(_){return navigator.standalone===true;}
 }
 function installed(){try{return standalone()||localStorage.getItem('av_installed')==='1'||localStorage.getItem('khalam_game_installed')==='1';}catch(_){return standalone();}}
 function dismissed(){try{return sessionStorage.getItem('av_install_banner_dismissed')==='1';}catch(_){return false;}}
 function close(){var b=document.getElementById('av-install-banner');if(b)b.remove();}
 function later(){try{sessionStorage.setItem('av_install_banner_dismissed','1');}catch(_){}close();}
 function show(manual){
  if(shown||installed()||dismissed()||!document.body)return;
  shown=true;
  var ios=/iPhone|iPad|iPod/i.test(navigator.userAgent);
  var android=/Android/i.test(navigator.userAgent);
  var title=ios?'Installer ATOUT VIE': 'Installer ATOUT VIE';
  var detail=manual?(ios?'Touchez Partager ⬆️ puis « Sur l’écran d’accueil ».':android?'Ouvrez le menu ⋮ puis choisissez « Installer l’application » ou « Ajouter à l’écran d’accueil ».':'Utilisez l’icône d’installation dans la barre d’adresse ou le menu du navigateur.'):'Ajoutez le jeu à votre écran d’accueil pour le retrouver facilement.';
  var b=document.createElement('aside');b.id='av-install-banner';b.setAttribute('role','dialog');b.setAttribute('aria-label','Installer ATOUT VIE');
  b.style.cssText='position:fixed;left:12px;right:12px;bottom:calc(14px + env(safe-area-inset-bottom,0px));z-index:2147483000;max-width:480px;margin:0 auto;background:linear-gradient(145deg,#172c43,#0a1728);border:1.5px solid #c5a665;border-radius:16px;padding:13px 14px;box-shadow:0 10px 34px #0009;display:flex;align-items:center;gap:10px;color:#f0d28f;font:14px Georgia,serif;box-sizing:border-box';
  var msg=document.createElement('div');msg.style.cssText='flex:1;min-width:0;font-size:12px;line-height:1.45;color:#eee4cf';var strong=document.createElement('strong');strong.style.color='#f0d060';strong.textContent=title;var sub=document.createElement('div');sub.style.marginTop='3px';sub.textContent=detail;msg.append(strong,sub);
  var action=document.createElement('button');action.type='button';action.textContent=manual?'Voir comment':'Installer';action.style.cssText='min-height:40px;padding:0 13px;border:0;border-radius:10px;background:linear-gradient(135deg,#c9a227,#f0d060);color:#102139;font-weight:bold;white-space:nowrap';
  action.addEventListener('click',async function(){
   if(deferred){var e=deferred;deferred=null;close();try{await e.prompt();var choice=await e.userChoice;if(choice&&choice.outcome==='accepted'){try{localStorage.setItem('av_installed','1');}catch(_){}}}catch(_){}return;}
   if(!manual){show(true);return;}
   sub.textContent=detail;action.textContent='Compris';action.disabled=true;
  });
  var x=document.createElement('button');x.type='button';x.textContent='✕';x.setAttribute('aria-label','Plus tard');x.style.cssText='border:0;background:transparent;color:#d5c9ad;padding:5px;font-size:16px';x.addEventListener('click',later);
  b.append(msg,action,x);document.body.appendChild(b);
 }
 window.addEventListener('beforeinstallprompt',function(e){
  e.preventDefault();deferred=e;window.__avDeferredInstall=e;
  if(installed()||dismissed())return;
  clearTimeout(timer);timer=setTimeout(function(){show(false);},1200);
 });
 window.addEventListener('appinstalled',function(){try{localStorage.setItem('av_installed','1');localStorage.setItem('khalam_game_installed','1');}catch(_){}close();});
 function start(){
  if(installed()||dismissed())return;
  var ios=/iPhone|iPad|iPod/i.test(navigator.userAgent);
  if(ios){timer=setTimeout(function(){show(true);},3500);return;}
  timer=setTimeout(function(){if(!deferred)show(true);},6500);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
})();
