/* Local conversational game companion, no paid API. Optional browser speech recognition. */
(()=>{
const button=document.createElement('button'),status=document.createElement('div');
button.type='button';button.textContent='🎙 Micro';button.setAttribute('aria-pressed','false');
button.className='av-solo-mic';button.setAttribute('aria-label','Microphone');button.title='Microphone';
status.className='av-solo-mic-status';status.hidden=true;status.setAttribute('role','status');
document.body.append(status);
const Recognition=window.SpeechRecognition||window.webkitSpeechRecognition;let active=false,rec=null,restart=null,speaking=false,epoch=0;
const show=t=>{status.textContent=t;status.hidden=!t};
function available(){return typeof P!=='undefined'&&P&&typeof etape!=='undefined'&&!['accueil','fin'].includes(etape)}
function music(){if(active)MUSIQUE.arrete();else if(available()&&!AUDIO.estMuet())MUSIQUE.demarre()}
window.avSoloVoiceQuiet=()=>active;
function stop(){active=false;epoch++;clearTimeout(restart);try{rec?.abort()}catch{}rec=null;speaking=false;button.textContent='🎙 Micro';button.setAttribute('aria-pressed','false');show('');music()}
function reply(raw){const t=raw.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');if(/bonjour|salut|salam/.test(t))return 'Bonjour ! Bonne partie à toi.';if(/bravo|bien joue|felicitation/.test(t))return 'Merci ! À ton tour de me surprendre.';if(/merci/.test(t))return 'Avec plaisir.';if(/comment jouer|regle|regles/.test(t))return 'Observe les quatre piliers et choisis ta carte selon le pilier que tu veux défendre.';if(/qui gagne|score|combien de points/.test(t)){try{const b=bilanPartie(P);return 'Pour le moment, '+b.principal[1]+' pour toi et '+b.principal[2]+' pour moi.'}catch{return 'Observe les scores des piliers sur la table.'}}if(/ton tour|a toi|joue/.test(t))return 'Je joue selon les règles du duel.';if(/gagner|victoire/.test(t))return 'Tout peut encore changer. Il faut bien équilibrer tes piliers.';return 'Je t’écoute. Tu peux me parler du jeu, du score ou des règles.'}
function listen(n){if(!active||speaking||n!==epoch||!available())return;try{rec.start()}catch{restart=setTimeout(()=>listen(n),650)}}
function say(t,n){speaking=true;try{rec?.abort()}catch{};if(!window.speechSynthesis||!window.SpeechSynthesisUtterance){speaking=false;show(t);restart=setTimeout(()=>listen(n),600);return}
 const u=new SpeechSynthesisUtterance(t);u.lang='fr-FR';u.rate=1;const done=()=>{if(n!==epoch)return;speaking=false;show('Micro actif — parle librement');restart=setTimeout(()=>listen(n),350)};u.onend=done;u.onerror=done;show(t);speechSynthesis.speak(u)}
function start(){if(!Recognition){show('Reconnaissance vocale indisponible sur ce navigateur. Essaie Chrome ou Safari compatible.');return}active=true;const n=++epoch;button.textContent='🎙 Micro actif';button.setAttribute('aria-pressed','true');music();show('Micro actif — parle librement');rec=new Recognition();rec.lang='fr-FR';rec.continuous=true;rec.interimResults=false;rec.onresult=e=>{if(!active||speaking||n!==epoch)return;const t=e.results[e.resultIndex]?.[0]?.transcript;if(t)say(reply(t),n)};rec.onerror=e=>{if(n!==epoch)return;if(['not-allowed','service-not-allowed','audio-capture'].includes(e.error)){stop();show('Micro refusé ou indisponible. Vérifie les permissions.')}else if(e.error==='network'){stop();show('Reconnaissance vocale interrompue par le réseau.')}};rec.onend=()=>{if(active&&!speaking&&n===epoch)restart=setTimeout(()=>listen(n),350)};listen(n)}
button.onclick=()=>active?stop():start();
function dock(){const header=document.querySelector('#app > .entete'),ok=!!header&&available();button.hidden=!ok;if(ok&&button.parentNode!==header){header.insertBefore(button,header.querySelector('.sonbtn'));}if(!ok&&active)stop();if(!ok)status.hidden=true}
const app=document.getElementById('app');if(app)new MutationObserver(dock).observe(app,{childList:true});setInterval(dock,300);dock();window.addEventListener('pagehide',stop);document.addEventListener('visibilitychange',()=>{if(document.hidden&&active)stop()});button.hidden=!available();
})();
