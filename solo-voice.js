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
function reply(raw){
 const lang=AVVoiceLanguage.lang(),t=raw.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,''),tr=s=>window.AVLanguage?.translate(s)||s;
 if(/hello|\bhi\b|hey|bonjour|salut|salam|hola|مرحبا|السلام|你好|您好/.test(t))return tr('Bonjour !');
 if(/thank|merci|bravo|well played|bien joue|felicitation|gracias|bien jugado|شكرا|احسنت|谢谢|好牌/.test(t))return tr('Merci !');
 if(/rule|how|comment jouer|regle|reglas|como jugar|قواعد|كيف العب|规则|怎么玩/.test(t))return tr('Choisis un pilier, puis une carte.');
 if(/score|points|winning|qui gagne|puntos|puntuacion|quien gana|نقاط|نتيجة|分数|得分|谁赢/.test(t)){try{const v=bilanPartie(P).principal;return ({fr:'Toi',en:'You',ar:'أنت',es:'Tú',zh:'你'}[lang])+': '+v[1]+'. '+({fr:'Moi',en:'Me',ar:'أنا',es:'Yo',zh:'我'}[lang])+': '+v[2]+'.'}catch{return tr('Regarde les scores.')}}
 if(/your turn|play|ton tour|a toi|joue|tu turno|juega|دورك|العب|轮到你|出牌/.test(t))return tr('On joue !');
 return tr('Parle-moi du jeu.');
}
function listen(n){if(!active||speaking||n!==epoch||!available())return;try{rec.start()}catch{restart=setTimeout(()=>listen(n),650)}}
function say(t,n){speaking=true;try{rec?.abort()}catch{};if(!window.speechSynthesis||!window.SpeechSynthesisUtterance){speaking=false;show(t);restart=setTimeout(()=>listen(n),600);return}
 const u=AVVoiceLanguage.utterance(t);if(!u){speaking=false;show(t);restart=setTimeout(()=>listen(n),600);return}const done=()=>{if(n!==epoch)return;speaking=false;show('Micro actif — parle librement');restart=setTimeout(()=>listen(n),350)};u.onend=done;u.onerror=done;show(t);speechSynthesis.speak(u)}
function start(){if(window.AVAudioPreferences?.enabled()===false){show('Vous avez désactivé les conversations audio.');return}if(!Recognition){show('Reconnaissance vocale indisponible sur ce navigateur. Essaie Chrome ou Safari compatible.');return}active=true;try{speechSynthesis.cancel()}catch{}const n=++epoch;button.textContent='🎙 Micro actif';button.setAttribute('aria-pressed','true');music();show('Micro actif — parle librement');rec=new Recognition();rec.lang=AVVoiceLanguage.locale();rec.continuous=true;rec.interimResults=false;rec.onresult=e=>{if(!active||speaking||n!==epoch)return;const t=e.results[e.resultIndex]?.[0]?.transcript;if(t)say(reply(t),n)};rec.onerror=e=>{if(n!==epoch)return;if(['not-allowed','service-not-allowed','audio-capture'].includes(e.error)){stop();show('Micro refusé ou indisponible. Vérifie les permissions.')}else if(e.error==='network'){stop();show('Reconnaissance vocale interrompue par le réseau.')}};rec.onend=()=>{if(active&&!speaking&&n===epoch)restart=setTimeout(()=>listen(n),350)};listen(n)}
window.addEventListener('av-audio-preference-change',()=>{if(window.AVAudioPreferences?.enabled()===false&&active)stop()});button.onclick=()=>active?stop():start();document.addEventListener('av-language-change',()=>{if(active){stop();start()}});
function dock(){const header=document.querySelector('#app > .entete'),ok=!!header&&available();button.hidden=!ok;if(ok&&button.parentNode!==header){header.insertBefore(button,header.querySelector('.sonbtn'));}if(!ok&&active)stop();if(!ok)status.hidden=true}
const app=document.getElementById('app');if(app)new MutationObserver(dock).observe(app,{childList:true});setInterval(dock,300);dock();window.addEventListener('pagehide',stop);document.addEventListener('visibilitychange',()=>{if(document.hidden&&active)stop()});button.hidden=!available();
})();
