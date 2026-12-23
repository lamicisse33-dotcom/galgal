(function(root){
'use strict';
const names={j1:'BRAKEUR',j2:'MULTIPLICATEUR',j4:'BOUCLIER',j5:'FANTÔME'};
function effects(h){
 if(!h)return [];
 const jok=h.jokers||Object.fromEntries((h.poses||[]).map(p=>[p.joueur,p.joker]));
 const out=[];
 for(const [id,j] of Object.entries(jok))if(j==='j1'&&!h.bloque?.[id])out.push({kind:j,seat:+id});
 for(const [id,j] of Object.entries(jok))if(j==='j2'&&!h.bloque?.[id])out.push({kind:j,seat:h.gagnant});
 for(const [id,blocked] of Object.entries(h.bloque||{}))if(blocked){
  const defender=Object.keys(h.protege||{}).find(k=>h.protege[k]&&(h.poses?.length===4?+k%2!==+id%2:+k!==+id));
  if(defender&&!out.some(x=>x.kind==='j4'&&x.seat===+defender))out.push({kind:'j4',seat:+defender});
 }
 const cards=h.poses?h.poses.map(p=>[p.joueur,p.carte]):[[1,h.c1],[2,h.c2]];
 for(const [seat,c] of cards)if(c?.fantome||c?.id==='fantome')out.push({kind:'j5',seat});
 return out;
}
if(typeof module!=='undefined'&&module.exports)module.exports={effects};
if(!root?.document)return;
const doc=root.document,seen=new WeakSet();
// Original Ton Équilibre joker cinematic, isolated from Atout Vie's other effects.
const eqStyle=doc.createElement('style');eqStyle.textContent=`/* Joker overlay cinématique */
#av-eq-joker-overlay{
  position:fixed;inset:0;z-index:8500;--goldL:#F0D060;--muted:#9B8FA8;background:#000;
  display:none;align-items:center;justify-content:center;
  flex-direction:column;
}
#av-eq-joker-overlay.active{display:flex;}

@keyframes avEqJokerFlash{
  0%{opacity:0;transform:scale(0.4) rotate(-10deg);}
  30%{opacity:1;transform:scale(1.18) rotate(3deg);}
  55%{transform:scale(0.96) rotate(-1deg);}
  70%{transform:scale(1.06) rotate(1deg);}
  100%{transform:scale(1) rotate(0deg);opacity:1;}
}
@keyframes avEqJokerGlow{
  0%,100%{box-shadow:0 0 40px var(--jcolor),0 0 80px var(--jcolor-soft);}
  50%{box-shadow:0 0 80px var(--jcolor),0 0 160px var(--jcolor-mid),0 0 240px var(--jcolor-faint);}
}
@keyframes avEqJokerBg{
  0%{opacity:0;}25%{opacity:1;}80%{opacity:1;}100%{opacity:0;}
}
@keyframes avEqRipple{
  0%{transform:scale(0);opacity:0.8;}
  100%{transform:scale(3.5);opacity:0;}
}
@keyframes avEqJokerTitle{
  0%{opacity:0;transform:translateY(20px) scale(0.8);}
  50%{opacity:1;transform:translateY(-4px) scale(1.05);}
  100%{opacity:1;transform:translateY(0) scale(1);}
}
@keyframes avEqJokerSub{
  0%,40%{opacity:0;transform:translateY(10px);}
  100%{opacity:1;transform:translateY(0);}
}
@keyframes avEqScreenShake{
  0%,100%{transform:translateX(0);}
  15%{transform:translateX(-8px);}
  30%{transform:translateX(8px);}
  45%{transform:translateX(-5px);}
  60%{transform:translateX(5px);}
  75%{transform:translateX(-2px);}
  90%{transform:translateX(2px);}
}

.joker-overlay-bg{
  position:absolute;inset:0;
  animation:avEqJokerBg 2.5s ease forwards;
}
.joker-card-big{
  width:180px;min-height:240px;border-radius:20px;
  display:flex;flex-direction:column;align-items:center;justify-content:center;
  gap:12px;padding:20px 14px;position:relative;z-index:2;
  animation:avEqJokerFlash 0.6s cubic-bezier(.34,1.56,.64,1) both, avEqJokerGlow 1s 0.5s infinite;
  border:3px solid var(--jcolor);
}
.joker-ripple{
  position:absolute;width:200px;height:200px;border-radius:50%;
  border:3px solid var(--jcolor);z-index:1;
  animation:avEqRipple 1s 0.3s ease-out infinite;
}
.joker-title-big{
  font-family:'Cinzel',serif;font-size:28px;font-weight:900;letter-spacing:3px;
  color:var(--goldL);text-align:center;z-index:2;
  animation:avEqJokerTitle 0.5s 0.4s both;
  text-shadow:0 0 20px var(--jcolor),0 0 40px var(--jcolor-mid);
}
.joker-desc-big{
  font-size:14px;color:var(--muted);text-align:center;z-index:2;
  max-width:260px;line-height:1.6;
  animation:avEqJokerSub 0.6s 0.7s both;
}
.joker-pts-reveal{
  font-family:'Cinzel',serif;font-size:52px;font-weight:900;
  z-index:2;animation:avEqJokerSub 0.5s 1s both;
}

`+'@media(prefers-reduced-motion:reduce){#av-eq-joker-overlay *{animation:none!important}}';doc.head.append(eqStyle);
function eqScene(x,h,who,viewer){
 const j=({j1:{name:'Brakeur',icon:'💀',desc:'Remporte TOUS les points du pot.',color:'#6a0dad'},j2:{name:'Multiplicateur',icon:'✖️',desc:'Multiplie ×2 le total des 2 cartes.',color:'#0d47a1'},j4:{name:'Bouclier',icon:'🛡️',desc:'Repousse le joker adverse.',color:'#167454'},j5:{name:'Fantôme',icon:'👻',desc:'Fait apparaître une carte surprise.',color:'#607d9c'}})[x.kind];
 const own=x.seat===viewer,node=doc.createElement('div');node.id='av-eq-joker-overlay';node.className='active';node.setAttribute('role','status');
 node.style.setProperty('--jcolor',j.color);node.style.setProperty('--jcolor-soft',j.color+'55');node.style.setProperty('--jcolor-mid',j.color+'88');node.style.setProperty('--jcolor-faint',j.color+'33');
 node.innerHTML='<div class="joker-overlay-bg"></div><div class="joker-ripple"></div><div class="joker-ripple" style="animation-delay:.7s"></div><div class="joker-card-big"><div style="font-size:72px;filter:drop-shadow(0 0 20px var(--jcolor))"></div><div style="font-family:Cinzel,serif;font-size:18px;font-weight:700;color:var(--goldL);letter-spacing:2px"></div><div style="font-size:11px;color:var(--muted);text-align:center;line-height:1.5;padding:0 4px"></div></div><div class="joker-title-big"></div><div class="joker-desc-big"></div><div class="joker-pts-reveal"></div>';
 node.querySelector('.joker-overlay-bg').style.background='radial-gradient(ellipse at center,'+j.color+'cc 0%,rgba(7,5,20,0.97) 70%)';
 const card=node.querySelector('.joker-card-big');card.style.background='linear-gradient(160deg,'+j.color+'44,rgba(7,5,20,0.95))';
 [j.icon,j.name,j.desc].forEach((v,i)=>card.children[i].textContent=v);
 const title=node.querySelector('.joker-title-big');title.textContent=(own?'':'ADVERSAIRE : ')+j.name.toUpperCase()+' !';title.style.color=own?'var(--goldL)':'#ff6b6b';
 node.querySelector('.joker-desc-big').textContent=x.kind==='j1'?(own?'Vous raflez TOUT le pot !':(who?.(x.seat)||'L’adversaire')+' rafle TOUT le pot !'):x.kind==='j2'?'Le pot est multiplié par 2 !':x.kind==='j4'?'Le bouclier a tenu !':'Le Fantôme révèle sa valeur !';
 const pts=node.querySelector('.joker-pts-reveal');pts.style.color=own?'var(--goldL)':'#ff6b6b';pts.style.textShadow='0 0 20px '+j.color+',0 0 40px '+j.color+'88';if(x.kind==='j4'){pts.textContent='PROTÉGÉ !';pts.style.fontSize='clamp(20px,6vw,38px)'}else if(x.kind==='j5'){const c=h.poses?.find(p=>p.joueur===x.seat)?.carte||h['c'+x.seat];if(Number.isFinite(c?.pts))pts.textContent=c.pts+' pts !';else pts.style.display='none'}else if(Number.isFinite(h.butin))pts.textContent=(own?'+':'')+h.butin+' pts !';else pts.style.display='none';
 return node;
}
let active=false,layer=null,clock=null;
function cancel(){clearTimeout(clock);layer?.remove();layer=null;active=false}
function show(h,who,done,viewer=1){
 if(!h||seen.has(h)){done?.();return false}
 seen.add(h);const queue=effects(h);if(!queue.length){done?.();return false}
 active=true;
 function next(){
  layer?.remove();layer=null;
  if(!queue.length){active=false;done?.();return}
  const x=queue.shift();layer=eqScene(x,h,who,viewer);doc.body.append(layer);
  const board=doc.getElementById('screen')||doc.getElementById('app');if(board?.animate&&!root.matchMedia('(prefers-reduced-motion: reduce)').matches)board.animate([0,-8,8,-5,5,-2,2,0].map(v=>({transform:'translateX('+v+'px)'})),{duration:500,delay:100});clock=setTimeout(next,2500);
 }next();return true
}
root.avJokerCinema={show,active:()=>active,cancel,effects};
})(typeof window==='undefined'?null:window);
