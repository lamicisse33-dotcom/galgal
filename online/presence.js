'use strict';
(()=>{
const apiBase=location.hostname==='localhost'||location.hostname==='127.0.0.1'?'http://localhost:10000':'https://atoutvie-multijoueur.onrender.com';
const read=k=>{try{return localStorage.getItem(k)}catch{return null}},write=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
let secret=read('av_profile_secret');if(!secret){secret=Array.from(crypto.getRandomValues(new Uint8Array(32)),x=>x.toString(16).padStart(2,'0')).join('');write('av_profile_secret',secret)}
const friendsKey='av_friends_v1_'+secret,isPermanentId=id=>typeof id==='string'&&/^bot-(?:0|[1-9]\d{0,2})$/.test(id),validFriend=p=>p&&typeof p.id==='string'&&(/^[a-f0-9]{24}$/.test(p.id)||isPermanentId(p.id))&&typeof p.name==='string'&&p.name.trim();
function friends(){try{let v=JSON.parse(read(friendsKey)||'[]');return Array.isArray(v)?v.filter(validFriend):[]}catch{return []}}
function rememberFriends(list){let map=new Map(friends().map(p=>[p.id,p])),changed=false;for(const p of list||[]){if(!validFriend(p)||p.id===data?.me)continue;let n=p.name.trim().slice(0,32),old=map.get(p.id);const virtual=isPermanentId(p.id);if(!old||old.name!==n||!!old.virtual!==virtual){map.set(p.id,{id:p.id,name:n,virtual});changed=true}}if(changed){write(friendsKey,JSON.stringify([...map.values()]));previous=''}return changed}
window.avRememberFriends=list=>{if(rememberFriends(list))paint()};
let data=null,working=false,previous='',onlinePage=location.pathname.endsWith('/online.html'),root=document.getElementById('presence'),timer,solo=!!root?.hasAttribute('data-solo'),homePage=!onlinePage&&!solo,expanded=false,unavailable=false,polling=false;
function badge(){const real=data?(data.connections||data.players||[]).length:0,permanent=data?(data.bots||[]).length:0;const description=unavailable?'Annuaire momentanément indisponible':data?`${real} joueur${real===1?' réel':'s réels'} et ${permanent} joueur${permanent===1?' permanent':'s permanents'} en ligne`:'Joueurs en ligne';document.querySelectorAll('.av-online-count,.av-presence-dock').forEach(b=>{let count=b.querySelector('[data-av-count]');const value=unavailable?'—':data?String(real+permanent):'…';if(count&&count.textContent!==value)count.textContent=value;const pending=!!data?.invites.length;b.dataset.invites=String(pending);b.setAttribute('aria-expanded',String(pending?invitationOpen:expanded));b.setAttribute('aria-label',pending?'Invitation à jouer reçue — ouvrir la demande':description);b.title=pending?'Invitation reçue — appuie pour répondre':description;b.dataset.waiting=String(!!pendingDuel());if(!pending&&pendingDuel())b.title='Invitation envoyée — en attente de réponse'})}
if(!solo){const header=document.querySelector('main>header');if(header){let dock=document.createElement('button');dock.type='button';dock.onclick=()=>{if(data?.invites?.length)openInvitation();else if(root&&!document.body.classList.contains('playing')&&!document.body.classList.contains('result-screen')){if(homePage){expanded=!expanded;root.hidden=!expanded;badge();if(expanded){previous='';paint();void poll()}}else{root.hidden=false;root.scrollIntoView({block:'nearest',behavior:'smooth'})}}};dock.className='av-presence-dock';dock.setAttribute('aria-label','Joueurs disponibles en ligne');dock.innerHTML='<span aria-hidden="true">●</span> <b data-av-count>…</b> <span class="av-dock-label">en ligne</span>';const h=header.querySelector('h1');if(h)h.after(dock);else header.append(dock)}}
if(solo){window.avToggleSoloPresence=()=>{if(data?.invites?.length){openInvitation();return}expanded=!expanded;root.hidden=!expanded;badge();if(expanded)poll()};let app=document.getElementById('app');if(app)new MutationObserver(badge).observe(app,{childList:true});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&expanded){expanded=false;root.hidden=true;badge()}})}
if(homePage)document.addEventListener('keydown',e=>{if(e.key==='Escape'&&expanded){expanded=false;root.hidden=true;badge()}});
function el(tag,txt){let x=document.createElement(tag);if(txt)x.textContent=txt;return x}
async function fetchWithTimeout(url,options,ms){const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),ms);try{return await fetch(url,{...options,signal:controller.signal})}finally{clearTimeout(timer)}}
async function req(path,body){let r=await fetchWithTimeout(apiBase+path,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...body,secret})},15000);let v=await r.json();if(!r.ok)throw Error(v.error||'Connexion impossible');return v}
function message(t){let x=document.getElementById('presence-message');if(x)x.textContent=t}
// A duel invitation is a background reservation, never an obligatory lobby.
const PENDING_KEY='av_pending_duel_invitation';
function pendingDuel(){try{return JSON.parse(read(PENDING_KEY)||'null')}catch{return null}}
let checkingPending=false,transitioning=false,pendingTimer=null;
function saveSession(s){write('av_online_'+s.code,JSON.stringify(s));write('av_online_active',s.code)}
async function roomRequest(path,method,body,token){
 const headers={'Content-Type':'application/json'};if(token)headers.Authorization='Bearer '+token;
 const res=await fetchWithTimeout(apiBase+path,{method,headers,body:body?JSON.stringify(body):undefined,cache:'no-store'},12000);
 if(!res.ok)throw Object.assign(Error('Salon indisponible.'),{status:res.status});return res.json()
}
function pendingNotice(txt){
 let n=document.getElementById('av-pending-notice');if(!n){n=el('aside');n.id='av-pending-notice';n.setAttribute('role','status');document.body.append(n)}
 n.textContent=txt;n.hidden=false;clearTimeout(n._timer);n._timer=setTimeout(()=>n.hidden=true,3200);
}
function pendingBadge(){const p=pendingDuel();document.querySelectorAll('.av-online-count,.av-presence-dock').forEach(b=>{b.dataset.waiting=String(!!p);if(p&&!data?.invites?.length)b.title='Invitation envoyée — en attente de réponse'})}
function acceptedBoom(p,v){
 if(transitioning)return;transitioning=true;clearTimeout(pendingTimer);write(PENDING_KEY,'');saveSession(p.session);
 try{if(solo&&typeof sauverPartie==='function')sauverPartie();if(solo&&typeof MUSIQUE!=='undefined')MUSIQUE.arrete();if(solo&&typeof VOIX!=='undefined')VOIX.taire()}catch{}
 const overlay=el('div');overlay.id='av-accept-transition';overlay.setAttribute('role','status');overlay.setAttribute('aria-live','assertive');const burst=el('div');burst.className='av-accept-burst';overlay.append(burst,el('div','⚔'),el('h2','INVITATION ACCEPTÉE !'),el('p',(p.name||v.players?.find(x=>x.seat!==p.session.seat)?.name||'Ton adversaire')+' a accepté de jouer.'),el('p','Prépare-toi au duel…'));document.body.append(overlay);
 try{unlockChime();if(chimeContext?.state==='running'){const c=chimeContext,t=c.currentTime,o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.setValueAtTime(100,t);o.frequency.exponentialRampToValueAtTime(35,t+.42);g.gain.setValueAtTime(.27,t);g.gain.exponentialRampToValueAtTime(.0001,t+.6);o.connect(g);g.connect(c.destination);o.start();o.stop(t+.65)}}catch{}ting();
 setTimeout(()=>{location.href='online.html?room='+encodeURIComponent(p.session.code)},2800);
}
async function checkPending(){
 clearTimeout(pendingTimer);if(checkingPending||transitioning)return;
 const p=pendingDuel();if(!p)return;if(document.hidden){pendingTimer=setTimeout(checkPending,2000);return}
 checkingPending=true;
 try{const v=await roomRequest('/rooms/'+encodeURIComponent(p.session.code),'GET',null,p.session.token);if(pendingDuel()?.session?.code!==p.session.code)return;
  if(v.phase==='play'||v.phase==='balance'||v.phase==='decisive'||v.phase==='fin'){acceptedBoom(p,v);return}
  if(v.invitationReply?.id===p.invite&&v.invitationReply?.status==='rejected'){write(PENDING_KEY,'');pendingNotice((p.name||'Le joueur')+' a rejeté l’invitation.');pendingBadge();return}
  if(Date.now()>p.expiry){write(PENDING_KEY,'');pendingNotice('Invitation expirée.');pendingBadge();return}
 }catch(e){if([401,404].includes(e.status)||Date.now()>p.expiry+15000){write(PENDING_KEY,'');pendingNotice('Invitation terminée.');pendingBadge();return}}
 finally{checkingPending=false;if(!transitioning&&pendingDuel())pendingTimer=setTimeout(checkPending,1700)}
}
async function sendPlayerInvite(p){
 if(pendingDuel())throw Error('Une invitation est déjà en attente.');
 let result;
 if(onlinePage){result=await window.avInvitePlayer(p.id)}
 else{
  const name=read('atoutvie_nom_joueur');if(!name)throw Error('Enregistre ton nom.');
  const session=await roomRequest('/rooms','POST',{name,size:2,verdict:'piliers',secret,audioEnabled:window.AVAudioPreferences?.enabled()!==false});
  result={...await req('/invite',{room:session.code,token:session.token,target:p.id}),session,size:2};
 }
 if(result.virtual){rememberFriends([result.friend||p]);if(!onlinePage){saveSession(result.session);location.href='online.html?room='+encodeURIComponent(result.session.code)}return result}
 if(!result.virtual){const confirmed=result.friend||data?.connections?.find(x=>x.id===p.id);rememberFriends([confirmed||p])}
 if(result.size===2){
  const pending={session:result.session,invite:result.invite,name:p.name||'',expiry:result.expiry||Date.now()+120000};
  saveSession(result.session);write(PENDING_KEY,JSON.stringify(pending));pendingBadge();
  if(solo){expanded=false;root.hidden=true;badge();pendingNotice('Invitation envoyée. Continue ta partie !');void checkPending()}
  else{location.href='index.html?solo=1'}
 }
 return result
}
window.avSendPresenceInvite=sendPlayerInvite;
window.addEventListener('storage',e=>{if(e.key===friendsKey){previous='';paint()}});

// The incoming request only flashes the online-player button. Open it deliberately.
let inviteDialog=null,shownInvite=null,answering=false,invitationOpen=false;
const inviteStyle=el('style');
inviteStyle.textContent=`@keyframes avInviteFlash{0%,49%{background:#155fc4;border-color:#84c4ff;color:#fff;box-shadow:0 0 12px #4da5ff}50%,100%{background:#e67b18;border-color:#ffce91;color:#182334;box-shadow:0 0 14px #ffad55}}#av-invite-center{position:fixed;inset:0;z-index:2147483000;display:grid;place-items:center;background:#0007;padding:16px}#av-invite-center[hidden]{display:none!important}#av-invite-center .av-invite-card{width:min(390px,100%);padding:24px;border:3px solid #ffb44c;border-radius:20px;color:white;text-align:center;box-shadow:0 10px 45px #000a;background:#162d42}#av-invite-center h2{margin:0 0 12px;color:white;font-size:22px}#av-invite-center p{color:white;font-size:16px;margin:12px 0}#av-invite-center button{margin:6px;padding:12px 20px;border-radius:10px;color:white;font-weight:bold;border:1px solid #fff9;background:#146b36}#av-invite-center button:last-child{background:#972929}body .av-online-count[data-invites="true"],body .av-presence-dock[data-invites="true"]{animation:avInviteFlash 1.5s steps(1,end) infinite!important;cursor:pointer}body .av-presence-dock{cursor:pointer} @media(prefers-reduced-motion:reduce){body .av-online-count[data-invites="true"],body .av-presence-dock[data-invites="true"]{animation:none!important;background:#155fc4!important;border-color:#ffad55!important;color:#fff!important}}`;
document.head.append(inviteStyle);
function closeInvitation(){invitationOpen=false;shownInvite=null;if(inviteDialog)inviteDialog.hidden=true;badge()}
function openInvitation(){if(!data?.invites?.length)return;invitationOpen=true;if((solo||homePage)&&expanded){expanded=false;root.hidden=true}showInvitation();badge()}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&invitationOpen&&!answering)closeInvitation()});
function showInvitation(){
 const i=data?.invites?.[0];
 if(!i){if(inviteDialog)inviteDialog.hidden=true;shownInvite=null;invitationOpen=false;return}
 if(!invitationOpen)return;
 if(shownInvite===i.id&&inviteDialog&&!inviteDialog.hidden)return;
 if(!inviteDialog){inviteDialog=el('div');inviteDialog.id='av-invite-center';inviteDialog.setAttribute('role','dialog');inviteDialog.setAttribute('aria-modal','true');inviteDialog.setAttribute('aria-label','Invitation à jouer');inviteDialog.addEventListener('click',e=>{if(e.target===inviteDialog&&!answering)closeInvitation()});document.body.append(inviteDialog)}
 shownInvite=i.id;inviteDialog.replaceChildren();const card=el('div');card.className='av-invite-card';
 const title=el('h2','Invitation à jouer');const msg=el('p',i.from+' t’invite à jouer à '+i.size+' joueurs.');msg.setAttribute('aria-live','assertive');const status=el('p');status.setAttribute('role','status');
 card.append(title,msg,status);
 for(const accept of [true,false]){const b=el('button',accept?'Accepter':'Rejeter');b.type='button';b.onclick=async()=>{if(answering||working)return;answering=true;working=true;for(const x of card.querySelectorAll('button'))x.disabled=true;try{const result=await req('/invite/answer',{invite:i.id,accept,audioEnabled:window.AVAudioPreferences?.enabled()!==false});if(accept){rememberFriends([result.friend||{id:i.fromId,name:i.from}]);write('av_online_'+result.code,JSON.stringify(result));write('av_online_active',result.code);location.href='online.html?room='+encodeURIComponent(result.code)}else{data.invites=data.invites.filter(x=>x.id!==i.id);closeInvitation();previous='';paint();void poll()}}catch(e){status.textContent=e.message}finally{answering=false;working=false;for(const x of card.querySelectorAll('button'))x.disabled=false}};card.append(b)}
 inviteDialog.append(card);inviteDialog.hidden=false;
}
// Human and permanent-opponent arrivals: initial snapshots are silent, repeat heartbeats
// and busy transitions never create duplicate notifications.
let knownConnections=null,knownBots=null,lastBotSnapshot=0,arrivalQueue=[],arrivalToast=null,arrivalTimer=null,chimeContext=null,arrivalClosing=false;
function unlockChime(){try{const C=window.AudioContext||window.webkitAudioContext;if(!C)return;if(!chimeContext)chimeContext=new C();if(chimeContext.state==='suspended')void chimeContext.resume().catch(()=>{})}catch{}}
document.addEventListener('pointerdown',unlockChime,{passive:true});document.addEventListener('keydown',unlockChime);
function ting(){try{if(read('av_online_muted')==='1'&&onlinePage)return;if(solo&&typeof AUDIO!=='undefined'&&AUDIO.estMuet())return;unlockChime();if(!chimeContext||chimeContext.state!=='running')return;let c=chimeContext,t=c.currentTime;for(const [hz,vol,d] of [[988,.16,0],[1480,.09,.035],[1976,.035,.05]]){let o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.value=hz;g.gain.setValueAtTime(.0001,t+d);g.gain.exponentialRampToValueAtTime(vol,t+d+.012);g.gain.exponentialRampToValueAtTime(.0001,t+d+.55);o.connect(g);g.connect(c.destination);o.start(t+d);o.stop(t+d+.57)}}catch{}}
const arrivalStyle=el('style');arrivalStyle.textContent=`#av-pending-notice{position:fixed;top:calc(env(safe-area-inset-top,0px) + 55px);left:50%;transform:translateX(-50%);width:max-content;max-width:90vw;z-index:2147482880;padding:8px 16px;background:#1a3858;color:#e8f5ff;border:1px solid #84c4ff;border-radius:15px;text-align:center;font:600 14px system-ui,sans-serif}#av-pending-notice[hidden]{display:none}.av-online-count[data-waiting="true"],.av-presence-dock[data-waiting="true"]{box-shadow:0 0 8px #84c4ff; border-color:#84c4ff!important}#av-accept-transition{position:fixed;inset:0;display:grid;place-content:center;justify-items:center;isolation:isolate;background:radial-gradient(ellipse at center,#174987,#081423 65%);color:#fff0c8;z-index:2147483646;text-align:center;padding:20px;overflow:hidden;box-sizing:border-box}#av-accept-transition>div:not(.av-accept-burst){font-size:clamp(70px,18vw,180px);animation:avAcceptBoom .75s cubic-bezier(.12,.8,.25,1) both}#av-accept-transition h2{font:bold clamp(25px,6vw,64px) Georgia,serif;letter-spacing:.04em;margin:0;text-shadow:0 0 20px #eeb34f;animation:avAcceptBoom .8s .12s both}#av-accept-transition p{font-size:clamp(15px,3vw,24px);margin:10px;animation:avAcceptBoom .8s .3s both}.av-accept-burst{position:absolute;inset:-15%;background:radial-gradient(circle,#fff4cb 0, #f5a239 8%,transparent 50%);z-index:-1;animation:avAcceptFlash 1.5s ease-out both}@keyframes avAcceptBoom{from{transform:scale(.25);opacity:0}65%{transform:scale(1.12);opacity:1}to{transform:scale(1);opacity:1}}@keyframes avAcceptFlash{from{transform:scale(.15);opacity:1}to{transform:scale(2);opacity:0}}@media(prefers-reduced-motion:reduce){#av-accept-transition *{animation:none!important}.av-accept-burst{display:none}}#av-arrival-toast{position:fixed;z-index:2147482900;top:calc(env(safe-area-inset-top,0px) + 8px);left:50%;transform:translateX(-50%);width:max-content;max-width:calc(100% - 16px);min-height:36px;display:flex;align-items:center;gap:8px;padding:4px 8px;border:1px solid #8bffac;background:linear-gradient(140deg,#126339,#21864b);color:#fff;border-radius:18px;box-shadow:0 3px 12px #0006,0 0 10px #49df7255;font-family:system-ui,sans-serif;box-sizing:border-box;text-align:center;animation:avArrivalIn .28s ease-out}#av-arrival-toast[hidden]{display:none!important}#av-arrival-toast.av-arrival-closing{animation:none;pointer-events:none;transform-origin:center center}.av-presence-dock{display:inline-flex;align-items:center;gap:4px;white-space:nowrap;border:1px solid #53896b;border-radius:11px;padding:5px 8px;font:600 12px/1.2 system-ui,sans-serif;color:#a9f1bd;background:#102a27;vertical-align:middle;flex:none}.av-presence-dock>span:first-child{color:#6aff97}.av-presence-dock.av-arrival-pulse,.av-online-count.av-arrival-pulse{animation:avArrivalPulse .65s ease-out}@keyframes avArrivalPulse{40%{box-shadow:0 0 20px #73ff9c,0 0 6px #73ff9c;filter:brightness(1.5)}100%{box-shadow:none;filter:none}}@media(max-width:600px){body.playing .av-presence-dock{padding:4px 5px;font-size:11px}body.playing .av-presence-dock .av-dock-label{display:none}}#av-arrival-toast p{min-width:0;font-size:clamp(11px,3vw,13px);font-weight:600;margin:0;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#av-arrival-toast .av-arrival-actions{display:flex;flex:none;align-items:center;gap:4px;margin:0}#av-arrival-toast button{min-height:32px;padding:3px 8px;border:1px solid #c0ffcf;border-radius:12px;background:#e9fff0;color:#124927;font-weight:bold;font-size:12px}#av-arrival-toast button:last-child{background:#195e38;color:white}#av-arrival-toast button:disabled{opacity:.65}@keyframes avArrivalIn{from{opacity:0;transform:translate(-50%,-14px) scale(.95)}to{opacity:1;transform:translate(-50%,0) scale(1)}}@media(prefers-reduced-motion:reduce){#av-arrival-toast{animation:none}}`;document.head.append(arrivalStyle);
function closeArrival(){
 if(arrivalClosing||!arrivalToast||arrivalToast.hidden)return;
 clearTimeout(arrivalTimer);arrivalTimer=null;arrivalClosing=true;
 const toast=arrivalToast,box=toast.getBoundingClientRect();
 const target=[...document.querySelectorAll('.av-online-count,.av-presence-dock')].find(x=>{const r=x.getBoundingClientRect();return r.width&&r.height&&r.bottom>0&&r.top<innerHeight});
 const dest=target?.getBoundingClientRect(),dx=dest?dest.left+dest.width/2-(box.left+box.width/2):0,dy=dest?dest.top+dest.height/2-(box.top+box.height/2):-30;
 const scale=dest?Math.max(.08,Math.min(.45,dest.width/box.width,dest.height/box.height)):.2;
 toast.classList.add('av-arrival-closing');
 let finished=false;
 function done(){if(finished)return;finished=true;toast.hidden=true;toast.classList.remove('av-arrival-closing');arrivalClosing=false;if(target){target.classList.remove('av-arrival-pulse');void target.offsetWidth;target.classList.add('av-arrival-pulse');setTimeout(()=>target.classList.remove('av-arrival-pulse'),700)}showNextArrival()}
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(toast.animate&&!reduced){const anim=toast.animate([{transform:'translateX(-50%) scale(1)',opacity:1},{offset:.7,transform:'translate(calc(-50% + '+dx*.85+'px),'+dy*.85+'px) scale('+Math.max(scale,.35)+')',opacity:.8},{transform:'translate(calc(-50% + '+dx+'px),'+dy+'px) scale('+scale+')',opacity:0}],{duration:900,easing:'cubic-bezier(.2,.65,.25,1)',fill:'both'});anim.finished.then(()=>{anim.cancel();done()},done);setTimeout(()=>{if(!finished){anim.cancel();done()}},1050)}else if(toast.animate){const anim=toast.animate([{opacity:1},{opacity:0}],{duration:180});anim.finished.then(done,done)}else done();
}
function showNextArrival(){
 if(arrivalClosing||arrivalTimer||!arrivalQueue.length||document.hidden)return;
 const p=arrivalQueue.shift();if(!arrivalToast){arrivalToast=el('aside');arrivalToast.id='av-arrival-toast';arrivalToast.setAttribute('role','status');arrivalToast.setAttribute('aria-live','polite');document.body.append(arrivalToast)}
 arrivalToast.replaceChildren();arrivalToast.append(el('p','🟢 '+p.name+' a rejoint le jeu'));const actions=el('div');actions.className='av-arrival-actions';const invite=el('button',p.virtual?'Défier':'Inviter'),dismiss=el('button','×');dismiss.setAttribute('aria-label','Ignorer');invite.type=dismiss.type='button';
 const canInvite=()=>(p.virtual?data?.bots:data?.players)?.some(x=>x.id===p.id)&&(!onlinePage||!window.avPresenceBusy?.()||window.avPresenceCanInvite?.());
 invite.disabled=!canInvite();if(invite.disabled)invite.hidden=true;
 invite.onclick=async()=>{if(working||!canInvite())return;working=true;invite.disabled=true;dismiss.disabled=true;clearTimeout(arrivalTimer);try{await sendPlayerInvite(p);arrivalToast.querySelector('p').textContent=p.virtual?p.name+' a rejoint le salon.':'Invitation envoyée à '+p.name+'.';invite.textContent=p.virtual?'Défi lancé':'Envoyée';clearTimeout(arrivalTimer);arrivalTimer=setTimeout(closeArrival,1600)}catch(e){arrivalToast.querySelector('p').textContent=e.message;invite.disabled=!canInvite();arrivalTimer=setTimeout(closeArrival,3200)}finally{working=false;dismiss.disabled=false}};
 dismiss.onclick=closeArrival;actions.append(invite,dismiss);arrivalToast.append(actions);arrivalToast.hidden=false;ting();arrivalTimer=setTimeout(closeArrival,3200);
}
function detectArrivals(next){
 const list=next?.connections;if(!Array.isArray(list))return;
 const now=new Map(list.map(p=>[p.id,p.connectedAt]));
 const bots=Array.isArray(next?.bots)?next.bots.filter(p=>p.virtual):[],botNow=new Set(bots.map(p=>p.id));
 if(knownConnections)for(const p of list)if(p.connectedAt&&knownConnections.get(p.id)!==p.connectedAt){arrivalQueue.push(p);if(arrivalQueue.length>5)arrivalQueue.shift()}
 // A returning tab silently catches up instead of replaying old virtual arrivals.
 const snapshotAt=Date.now(),newBots=knownBots?bots.filter(p=>!knownBots.has(p.id)):[];
 if(newBots.length===1&&snapshotAt-lastBotSnapshot<60000&&arrivalQueue.length<5)arrivalQueue.push(newBots[0]);
 lastBotSnapshot=snapshotAt;knownConnections=now;knownBots=botNow;showNextArrival();
}

const friendStyle=el('style');friendStyle.textContent=`#presence .av-friends{margin:10px 0 15px;text-align:left;border-top:1px solid #b9985555;padding-top:9px}#presence .av-friends h3{margin:5px 0;color:#f4d583;font-size:16px}#presence .av-friend-row{display:flex;align-items:center;gap:8px;padding:7px 0;border-bottom:1px solid #ffffff15}#presence .av-friend-label{flex:1;min-width:0;overflow-wrap:anywhere}#presence .av-friend-label b{display:block;color:#d2d5d9}#presence .av-friend-label small{font:12px system-ui,sans-serif;color:#a6aab0}#presence .av-friend-online .av-friend-label b,#presence .av-friend-online .av-friend-label small{color:#8df3a8}#presence .av-friend-dot{width:10px;height:10px;border-radius:50%;flex:none;background:#92979e}#presence .av-friend-online .av-friend-dot{background:#52e77f;box-shadow:0 0 8px #52e77788}#presence .av-friend-row button:disabled{opacity:.45;cursor:default}#presence .av-friend-remove{min-width:32px;padding:5px!important;background:transparent!important;color:#b9bfc6!important;border:1px solid #99a1aa55!important}`;document.head.append(friendStyle);
function renderFriends(host){
 let section=el('section');section.className='av-friends';let list=friends(),known=!unavailable&&!!data,online=new Map((known?[...(data.connections||[]),...(data.bots||[]).map(p=>({...p,available:true}))]:[]).map(x=>[x.id,x]));
 section.append(el('h3','Mes amis ('+list.length+')'));
 if(!list.length){section.append(el('p','Les joueurs invités ou rencontrés en partie apparaîtront ici, même hors ligne.'));host.append(section);return}
 list.sort((a,b)=>Number(online.has(b.id))-Number(online.has(a.id))||a.name.localeCompare(b.name));
 for(const p of list){let current=online.get(p.id),row=el('div');row.className='av-friend-row'+(current?' av-friend-online':'');let dot=el('span');dot.className='av-friend-dot';dot.setAttribute('aria-hidden','true');let label=el('div');label.className='av-friend-label';const friendName=el('b',current?.name||p.name);friendName.setAttribute('data-av-no-translate','');label.append(friendName,el('small',current?(current.available?'En ligne':'En ligne · en partie'):known?'Déconnecté':'Statut indisponible'));const tally=window.AVWins?.against(p.id);if(tally?.played){const score=el('small',(window.AVLanguage?.get()==='en'?'All duels: ':'Duels cumulés : ')+tally.wins+' — '+tally.losses);score.style.color='#f4d583';label.append(score)}let b=el('button',isPermanentId(p.id)?'Défier':'Inviter');b.type='button';b.disabled=!current?.available||working||!!pendingDuel();b.onclick=async()=>{if(working)return;working=true;b.disabled=true;try{await sendPlayerInvite({id:p.id,name:current?.name||p.name,virtual:isPermanentId(p.id)});message(isPermanentId(p.id)?p.name+' a rejoint le salon.':'Invitation envoyée à '+p.name+'.')}catch(e){message(e.message)}finally{working=false;previous='';paint()}};let remove=el('button','×');remove.type='button';remove.className='av-friend-remove';remove.setAttribute('aria-label','Retirer '+p.name+' de mes amis');remove.onclick=()=>{if(!confirm('Retirer '+p.name+' de tes amis ?'))return;write(friendsKey,JSON.stringify(friends().filter(x=>x.id!==p.id)));previous='';paint()};row.append(dot,label,b,remove);section.append(row)}host.append(section)
}
function paint(){showInvitation();badge();if(!root)return;let name=read('atoutvie_nom_joueur');let playing=onlinePage&&document.body.classList.contains('playing');root.hidden=(solo||homePage)?!expanded:playing;badge();if(playing||(homePage&&!expanded))return;let signature=JSON.stringify([name,data,onlinePage,window.avPresenceBusy?.(),friends(),unavailable]);if(previous===signature)return;previous=signature;root.replaceChildren();let heading=el('h2',name?(solo?'Joueurs en ligne':'Adversaires disponibles'):'Bienvenue sur ATOUT VIE');if(homePage){let head=el('div');head.className='av-directory-head';let close=el('button','Fermer ×');close.type='button';close.onclick=()=>{expanded=false;root.hidden=true;badge();document.querySelector('.av-presence-dock')?.focus()};head.append(heading,close);root.append(head)}else{root.append(heading);if(solo){let close=el('button','Fermer');close.onclick=()=>window.avToggleSoloPresence();root.append(close)}}if(!name){let f=el('form'),input=el('input');input.placeholder='Ton nom';input.maxLength=32;input.required=true;let btn=el('button','Enregistrer mon nom');f.append(input,btn);f.onsubmit=e=>{e.preventDefault();let n=input.value.trim();if(!n)return;write('atoutvie_nom_joueur',n);window.avPresenceNamed?.(n);previous='';poll()};root.append(f);return}root.append(el('p','Connecté en tant que '+name));
renderFriends(root);if(!data||unavailable){root.append(el('p',unavailable?'Annuaire momentanément indisponible.':'Connexion à l’annuaire…'));return}

root.append(el('h3','Autres joueurs disponibles'));
function playerRow(p,host){let row=el('div');row.className='presence-player';const label=el('span',(solo&&p.virtual?'◇ ':'● ')+p.name);label.style.color='#8df3a8';label.setAttribute('data-av-no-translate','');row.append(label);let b=el('button',p.virtual?'Défier':'Inviter');b.onclick=async()=>{if(working)return;working=true;b.disabled=true;try{await sendPlayerInvite(p);message(p.virtual?p.name+' a rejoint le salon.':'Invitation envoyée à '+p.name+'.')}catch(e){message(e.message)}finally{working=false;b.disabled=false}};row.append(b);host.append(row)}
const saved=new Set(friends().map(x=>x.id));for(let p of data.players)if(!saved.has(p.id))playerRow(p,root);
if(data.bots?.length){let permanentHeading=el('p','Joueur permanent');permanentHeading.style.color='#8df3a8';root.append(permanentHeading);let details=el('details');details.className='virtual-directory';details.open=window.avBotsExpanded===true;details.ontoggle=()=>{window.avBotsExpanded=details.open};let summary=el('summary',data.bots.length+(data.bots.length===1?' joueur permanent connecté':' joueurs permanents connectés'));summary.title='Joueurs virtuels';summary.style.color='#8df3a8';details.append(summary);
 let search=el('input');search.type='search';search.placeholder='Rechercher un joueur';search.setAttribute('aria-label','Rechercher un joueur permanent');search.value=window.avBotsSearch||'';search.style.cssText='width:100%;box-sizing:border-box;margin:10px 0;padding:8px';details.append(search);
 let list=el('div');list.className='virtual-list';details.append(list);
 let more=el('button');more.type='button';more.style.cssText='width:100%;margin:8px 0';details.append(more);
 const fold=v=>String(v||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
 function renderPermanent(){const q=fold(search.value);const matches=data.bots.slice().reverse().filter(p=>!q||fold(p.name).includes(q));let limit=window.avBotsVisibleLimit||40;list.replaceChildren();for(let p of matches.slice(0,limit))playerRow(p,list);if(!matches.length)list.append(el('p','Aucun joueur trouvé.'));let remainder=matches.length-limit;more.hidden=remainder<=0;more.textContent='Afficher '+Math.min(40,Math.max(0,remainder))+' joueurs de plus'}
 search.oninput=()=>{window.avBotsSearch=search.value;window.avBotsVisibleLimit=40;renderPermanent()};more.onclick=()=>{window.avBotsVisibleLimit=(window.avBotsVisibleLimit||40)+40;renderPermanent()};renderPermanent();root.append(details)}
let m=el('p');m.id='presence-message';m.setAttribute('role','status');root.append(m)}
async function poll(){if(polling){paint();return}polling=true;clearTimeout(timer);let n=read('atoutvie_nom_joueur');try{if(n&&!document.hidden){data=await req('/presence',{name:n,busy:!!window.avPresenceBusy?.(),audioEnabled:window.AVAudioPreferences?.enabled()!==false});detectArrivals(data);unavailable=false;const ids=new Set(friends().map(x=>x.id));rememberFriends([...(data.connections||[]),...(data.bots||[])].filter(x=>ids.has(x.id)))}paint()}catch{unavailable=true;previous='';paint();badge();message('Annuaire momentanément indisponible.')}finally{polling=false;timer=setTimeout(poll,5000)}}
window.addEventListener('av-audio-preference-change',()=>{void poll()});window.avPresenceRequest=req;window.avPresenceRefresh=()=>{previous='';poll()};document.addEventListener('visibilitychange',()=>{if(!document.hidden){poll();void checkPending()}});poll();if(pendingDuel()&&!onlinePage){pendingNotice('Invitation en attente — continue à jouer.');void checkPending()}
})();
