'use strict';
(()=>{
const KEY='av_cardback', designs=[['bordeaux','Bordeaux'],['ivoire','Ivoire'],['bleu','Bleu royal'],['bordeaux-classique','Bordeaux classique'],['ivoire-classique','Ivoire classique'],['bleu-classique','Bleu classique'],['violet-imperial','Violet impérial'],['emeraude-royale','Émeraude royale'],['obsidienne-rubis','Obsidienne rubis']];
function current(){try{let v=localStorage.getItem(KEY);return designs.some(d=>d[0]===v)?v:'bordeaux'}catch{return 'bordeaux'}}
function choose(v){if(!designs.some(d=>d[0]===v))return;document.documentElement.dataset.avBack=v;try{localStorage.setItem(KEY,v)}catch{}document.querySelectorAll('[data-av-cardback]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.avCardback===v)))}
function picker(){return '<div class="av-back-picker"><strong>Choisir un dos de carte</strong><div class="av-back-options">'+designs.map(([id,label])=>'<button type="button" data-av-cardback="'+id+'" aria-pressed="'+(current()===id)+'"><img src="online/backs/'+id+'.webp" alt=""><span>'+label+'</span></button>').join('')+'</div></div>'}
function open(){let d=document.getElementById('av-back-dialog');if(!d){d=document.createElement('dialog');d.id='av-back-dialog';d.className='av-back-dialog';document.body.append(d)}d.innerHTML='<h2>Paramètres</h2>'+(window.AVLanguage?.picker()||'')+(window.AVAudioPreferences?.picker()||'')+picker()+'<p><a href="comment-jouer.html" target="_blank" rel="noopener" style="display:block;padding:10px;color:#f4d583;text-align:center">Comment jouer · Guide illustré</a></p><form method="dialog"><button type="submit">Fermer</button></form>';d.showModal()}
document.documentElement.dataset.avBack=current();
document.addEventListener('click',e=>{let b=e.target.closest?.('[data-av-cardback]');if(b){choose(b.dataset.avCardback);return}if(e.target.closest?.('#av-back-settings'))open()});
window.addEventListener('storage',e=>{if(e.key===KEY)choose(current())});
window.avCardBack={picker,choose,current,open};
})();