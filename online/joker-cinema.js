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
const art={
 j1:'<g stroke="#f3c77d" stroke-width="5" stroke-linejoin="round"><path fill="#25161b" d="M22 85Q52 8 100 35Q148 8 178 85L150 108H50Z"/><path fill="#e4d5b5" d="M55 105Q55 58 100 58Q145 58 145 105L130 134L130 150H70V134Z"/><path fill="#141114" d="M64 91Q77 80 90 92V109H64ZM111 90Q128 78 137 96L126 109H111Z"/><path fill="#171014" d="M100 110l-9 16h18z"/><path d="M83 136v14m17-14v14m17-14v14"/><path fill="#151017" d="M61 85l75 18-2 10-75-18z"/><path fill="#ffc153" d="M134 21l-19 42h22l-14 32 42-48h-23l12-26z"/></g><path stroke="#b8c4d5" stroke-width="7" stroke-linecap="round" d="M31 166l138-53M31 113l138 53"/>',
 j2:'<circle cx="100" cy="100" r="77" fill="none" stroke="#c48a25" stroke-width="3" stroke-dasharray="5 7"/><circle cx="100" cy="100" r="65" fill="#15100a" stroke="#ffe4a0" stroke-width="4"/><text x="100" y="128" font-size="83" font-weight="bold" font-family="Georgia" text-anchor="middle" fill="url(#avjgold)" stroke="#fff0a9" stroke-width="1">×2</text>',
 j4:'<path fill="#37475b" stroke="#f7d78f" stroke-width="6" d="M100 21L165 45V105Q160 155 100 180Q40 155 35 105V45Z"/><path fill="#9bb1c7" stroke="#e6f0ff" stroke-width="2" d="M100 39L148 57V105Q142 140 100 161Z"/><path fill="#536d86" d="M100 39L52 57V105Q58 140 100 161Z"/><path fill="none" stroke="#ffe294" stroke-width="8" stroke-linecap="round" d="M73 99l20 20 35-46"/><path stroke="#f9bf61" stroke-width="4" d="M172 83l19-13m-20 32h25m-25 17 19 13"/>',
 j5:'<path fill="#d5f8ff" stroke="#80cef3" stroke-width="4" d="M45 163V83Q45 24 100 24T155 83V163L131 143 111 165 89 143 68 165Z"/><ellipse fill="#172633" cx="80" cy="85" rx="10" ry="15"/><ellipse fill="#172633" cx="120" cy="85" rx="10" ry="15"/><ellipse fill="#172633" cx="100" cy="119" rx="10" ry="12"/>'
};
const css=doc.createElement('style');css.textContent='.av-joker-scene{position:fixed;inset:0;z-index:8500;background:#000;display:grid;place-content:center;justify-items:center;isolation:isolate;overflow:hidden;color:#ffe8ad;text-align:center;padding:16px;box-sizing:border-box;animation:avjScene 4s both;touch-action:none;cursor:default}.av-joker-scene svg{width:min(65vw,300px,48vh);height:auto;filter:drop-shadow(0 0 26px var(--glow));animation:avjArt 4s both}.av-joker-scene h2{font:bold clamp(24px,7vw,55px) Georgia,serif;letter-spacing:.09em;margin:12px 0;text-shadow:0 0 16px var(--glow);animation:avjTitle 4s both}.av-joker-scene p{font:600 clamp(14px,3vw,20px) system-ui;color:#fff;margin:0}.av-joker-scene i{position:absolute;top:50%;left:50%;width:4px;height:4px;border-radius:50%;background:var(--glow);box-shadow:0 0 8px var(--glow);animation:avjSpark 1.4s ease-out both;animation-delay:var(--delay);z-index:-1}.av-joker-scene[data-kind=j1] svg{animation:avjPirate 4s both}.av-joker-scene[data-kind=j5] svg{animation:avjGhost 4s both}@keyframes avjScene{0%{opacity:0}5%,90%{opacity:1}100%{opacity:0}}@keyframes avjArt{0%{transform:scale(.2);opacity:0}18%{transform:scale(1.15);opacity:1}30%,80%{transform:scale(1)}100%{transform:scale(.9)}}@keyframes avjPirate{0%{transform:scale(.3) rotate(-18deg);opacity:0}15%{transform:scale(1.15) rotate(6deg);opacity:1}24%,85%{transform:scale(1) rotate(0)}100%{opacity:0}}@keyframes avjGhost{0%{opacity:0;transform:translateY(40px)}25%,75%{opacity:.95;transform:translateY(-10px)}100%{opacity:0;transform:translateY(-70px)}}@keyframes avjTitle{0%,12%{opacity:0;transform:translateY(15px)}25%,90%{opacity:1;transform:none}100%{opacity:0}}@keyframes avjSpark{from{opacity:1;transform:translate(0,0)}to{opacity:0;transform:translate(var(--x),var(--y))}}@media(prefers-reduced-motion:reduce){.av-joker-scene,.av-joker-scene *{animation:none!important}}';doc.head.append(css);
let active=false,layer=null,clock=null;
function cancel(){clearTimeout(clock);layer?.remove();layer=null;active=false}
function show(h,who,done){
 if(!h||seen.has(h)){done?.();return false}
 seen.add(h);const queue=effects(h);if(!queue.length){done?.();return false}
 active=true;
 function next(){
  layer?.remove();layer=null;
  if(!queue.length){active=false;done?.();return}
  const x=queue.shift(),node=doc.createElement('div');layer=node;node.className='av-joker-scene';node.dataset.kind=x.kind;node.setAttribute('role','status');node.style.setProperty('--glow',({j1:'#ed7840',j2:'#ffcc55',j4:'#9bcfff',j5:'#7ceaff'})[x.kind]);
  node.innerHTML='<svg viewBox="0 0 200 200" aria-hidden="true"><defs><linearGradient id="avjgold" x2="0" y2="1"><stop stop-color="#fff5b5"/><stop offset="1" stop-color="#d89024"/></linearGradient></defs>'+art[x.kind]+'</svg><h2>'+names[x.kind]+'</h2><p></p>';
  node.querySelector('p').textContent=(who?.(x.seat)||'')+({j1:' — prise de pouvoir',j2:' — pot doublé',j4:' — protection réussie',j5:' — carte révélée'})[x.kind];
  for(let i=0;i<28;i++){let spark=doc.createElement('i');spark.style.cssText='--x:'+Math.cos(i*2.4)*46+'vw;--y:'+Math.sin(i*2.4)*42+'vh;--delay:'+((i%5)*.07)+'s';node.append(spark)}
  doc.body.append(node);clock=setTimeout(next,4000);
 }next();return true
}
root.avJokerCinema={show,active:()=>active,cancel,effects};
})(typeof window==='undefined'?null:window);
