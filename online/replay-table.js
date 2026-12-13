/* Read-only timeline. The game engine records immutable snapshots; no game state is changed. */
window.avReplayTable=(()=>{
 const esc=v=>String(v??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
 const pillars=['Spiritualité','Amour','Santé','Argent'];
 let config; const cursors=new WeakMap();
 function frames(records,balances,current){
  const out=[];
  for(const [i,r] of records.entries()){
   if(!i)out.push({state:r.avant,label:'Distribution initiale',poses:[]});
   const h=r.pli,poses=h.poses||[h.ouvreur,3-h.ouvreur].map(j=>({joueur:j,carte:h['c'+j],pilier:h['p'+j],joker:h.jokers?.[j]}));
   let visible=JSON.parse(JSON.stringify(r.avant));
   for(const pose of poses){
    visible.mains[pose.joueur]=visible.mains[pose.joueur].filter(c=>c.id!==pose.carte.id);
    if(pose.carte.fantome)visible.jokers[pose.joueur]=visible.jokers[pose.joueur].filter(j=>j.id!=='j5');
    if(pose.joker)visible.jokers[pose.joueur]=visible.jokers[pose.joueur].filter(j=>j.id!==pose.joker);
    out.push({state:JSON.parse(JSON.stringify(visible)),poses:poses.slice(0,poses.indexOf(pose)+1),label:'Pli '+h.manche+' · carte '+(poses.indexOf(pose)+1)+'/'+poses.length,turn:poses[poses.indexOf(pose)+1]?.joueur});
   }
   out.push({state:r.apres,poses,label:h.decisive?'Manche décisive · résultat':'Pli '+h.manche+' · résultat',h});
  }
  let bs=[...(balances||[])];if(current&&bs.length)bs[bs.length-1]=current;
  for(const b of bs){const history=b.poses||[],hands={1:[...history.map(x=>x[1]),...(b.mains?.[1]||[]).filter(Boolean)],2:[...history.map(x=>x[2]),...(b.mains?.[2]||[]).filter(Boolean)]};
   const base=records.at(-1).apres;let scores={1:0,2:0};
   history.forEach((pair,i)=>{for(const j of [1,2]){hands[j]=hands[j].filter(c=>c.id!==pair[j].id);scores[j]+=pair[j].pts}out.push({state:{...base,mains:JSON.parse(JSON.stringify(hands)),jokers:{1:[],2:[]}},poses:[1,2].map(j=>({joueur:j,carte:pair[j]})),label:'Balance '+b.pesee+' · pesée '+(i+1),balance:{...scores}})});
  }
  return out;
 }
 function render(f,card,name){
  const s=f.state,camps=Object.keys(s.totaux),seatKeys=Object.keys(s.mains);
  const face=c=>'<div class="av-replay-face">'+card(c)+'</div>';
  const campName=c=>c==='nous'?'Équipe A':c==='eux'?'Équipe B':name(+c);
  const specials=f.h?[['bonusCouleur','Couleur'],['bonusSuite','Suite'],['bonusAccord',f.h.bonusAccord?.convergence?'Convergence':'Équilibre'],['bonusCarre','Carré de Vie'],['bonus','Bonus Équilibre']].filter(([k])=>f.h[k]).map(([k,n])=>n+' · +'+(f.h[k].points??f.h[k])):[];
  return '<div class="av-replay-board"><div class="av-replay-scores">'+camps.map(c=>'<b>'+esc(campName(c))+' · '+esc(s.scores[c])+' pts</b>').join('')+'</div><div class="av-replay-pillars">'+pillars.map(p=>'<section><strong>'+p+'</strong><small>'+camps.map(c=>esc(campName(c))+': '+s.totaux[c][p]).join(' · ')+'</small>'+camps.map(c=>{let pile=s.plis[p].filter(x=>String(x.gagnePar)===c);return '<div class="av-replay-pile"><small>'+esc(campName(c))+' · '+pile.length+' cartes</small><div class="av-replay-stack">'+(pile.length?pile.map(face).join(''):'◇')+'</div></div>'}).join('')+'</section>').join('')+'</div><div class="av-replay-center"><b>'+esc(f.label)+'</b><div class="av-replay-poses">'+f.poses.map(x=>'<div>'+face(x.carte)+'<small>'+esc(name(x.joueur))+' · '+esc(x.pilier||'')+(x.joker?' · Joker '+esc(x.joker):'')+'</small></div>').join('')+'</div>'+(f.h?'<p>'+esc(name(f.h.gagnant))+' remporte le pli'+(f.h.butin!=null?' · +'+f.h.butin+' pts':'')+'</p>':f.turn?'<p>Tour de '+esc(name(f.turn))+'</p>':'')+(specials.length?'<p class="av-replay-special">'+specials.map(esc).join(' · ')+'</p>':'')+(f.balance?'<p>Balance : '+f.balance[1]+' — '+f.balance[2]+'</p>':'')+'</div><div class="av-replay-hands">'+seatKeys.map(j=>'<section><b>'+esc(name(+j))+' · '+s.mains[j].length+' cartes</b><div class="av-replay-hand">'+s.mains[j].map(face).join('')+'</div><small>Jokers : '+(s.jokers[j]||[]).map(x=>esc(x.nom||x.id)).join(' · ')+'</small></section>').join('')+'</div></div>';
 }
 let observer=null, activeDialog=null;
 function mountHTML(records,balances,current,card,name,customRender){
  config={frames:frames(records,balances,current),card,name,render:customRender||render,records};
  let n=config.frames.length-1,at=Math.min(n,cursors.get(records)||0);
  return '<section class="av-replay-entry"><button type="button" class="av-replay-open" data-av-replay-open>↶ Revoir toute la partie</button><dialog class="av-replay av-replay-full" aria-label="Revoir toute la partie"><header class="av-replay-header"><h2>Revoir la partie</h2><button type="button" data-av-replay-close aria-label="Fermer le replay">✕</button></header><div class="av-replay-stage"><div id="av-replay-table">'+config.render(config.frames[at],card,name)+'</div></div><footer class="av-replay-controls"><output id="av-replay-label" aria-live="polite">'+esc(config.frames[at].label)+'</output><div class="av-replay-nav"><button type="button" data-av-replay-step="-1" aria-label="Étape précédente">◀</button><input id="av-replay-slider" type="range" min="0" max="'+n+'" value="'+at+'" aria-label="Reconstituer la partie"><button type="button" data-av-replay-step="1" aria-label="Étape suivante">▶</button></div></footer></dialog></section>'
 }
 function fit(){
  const d=activeDialog;if(!d?.open||!d.isConnected)return;
  const stage=d.querySelector('.av-replay-stage'),table=d.querySelector('#av-replay-table');
  const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;
  const landscape=w>=640&&w>h*1.15;
  d.classList.toggle('av-replay-wide',landscape);
  table.style.width=Math.min(w,landscape?1120:470)+'px';
  table.style.transform='none';
  const scale=Math.min(1,w/table.offsetWidth,h/table.offsetHeight);
  table.style.transform='translate(-50%,-50%) scale('+scale+')';
 }
 function open(d){
  if(!d||d.open)return;activeDialog=d;d.showModal();fit();
  if(typeof ResizeObserver!=='undefined'){observer?.disconnect();observer=new ResizeObserver(fit);observer.observe(d.querySelector('.av-replay-stage'));}
  requestAnimationFrame(fit);
 }
 function close(d){if(!d?.open)return;d.close();observer?.disconnect();activeDialog=null;}
 function update(input){
  if(!config)return;let f=config.frames[+input.value];if(!f)return;
  cursors.set(config.records,+input.value);
  const d=input.closest('dialog');d.querySelector('#av-replay-label').textContent=f.label;
  d.querySelector('#av-replay-table').innerHTML=config.render(f,config.card,config.name);fit();
 }
 document.addEventListener('input',e=>{if(e.target.id==='av-replay-slider')update(e.target)});
 document.addEventListener('click',e=>{
  const openButton=e.target.closest?.('[data-av-replay-open]');if(openButton){open(openButton.parentElement.querySelector('dialog'));return;}
  const closeButton=e.target.closest?.('[data-av-replay-close]');if(closeButton){close(closeButton.closest('dialog'));return;}
  const b=e.target.closest?.('[data-av-replay-step]');if(!b)return;
  const i=b.closest('dialog').querySelector('#av-replay-slider');i.value=+i.value+ +b.dataset.avReplayStep;update(i)
 });
 document.addEventListener('close',e=>{if(e.target===activeDialog){observer?.disconnect();activeDialog=null;}},true);
 if(typeof window.addEventListener==='function')window.addEventListener('resize',fit);
 return {mountHTML,frames};
})();
