(()=> {
const en=()=>window.AVLanguage?.get()==='en';
const pillar=p=>({Spiritualité:'Spirituality',Amour:'Love',Santé:'Health',Argent:'Money',Nord:'North',Est:'East',Ouest:'West'}[p]||p);
const specialText={
 accord:['Harmonie !','Harmony!'],balance:['Verdict de la Balance !','Balance verdict!'],carre:['Carré de Vie !','Square of Life!'],convergence:['Convergence !','Convergence!'],equilibre:['Équilibre !','Balance!'],razzia:['Razzia !','Razzia!'],'dernier-defi':['Dernier défi !','Final challenge!'],'suite-ordre':['Suite !','Sequence!'],'suite-desordre':['Suite !','Sequence!'],'couleur-amo':['Couleur !','Colour!'],'couleur-arg':['Couleur !','Colour!'],'couleur-san':['Couleur !','Colour!'],'couleur-spi':['Couleur !','Colour!']
};
const specials=Object.fromEntries(Object.entries(specialText).map(([k,v])=>[k,v[1]]));
function special(n){return specialText[n]?.[en()?1:0]||''}
const genderKey='atoutvie-voice-gender';
function gender(){try{return localStorage.getItem(genderKey)==='male'?'male':'female'}catch{return 'female'}}
const maleNames={en:/\b(?:alex|daniel|fred|tom|oliver|rishi|gordon|arthur|guy|ryan|davis|tony|jason|christopher|andrew|brian|eric|roger|david|mark|george|james|aaron|nathan|matthew|william|liam|thomas|paul|samuel|steffan|kevin)\b/i,fr:/\b(?:thomas|nicolas|henri|remy|rémy|alain|claude|paul|benjamin|antoine|jean|luc|louis|mathieu|olivier|hugo|pierre)\b/i};
function english(t){
 const exact={'Voix activée':'Voice enabled','Tu ouvres.':'You lead.','Le Verdict de la Balance !':'The Balance Verdict!','Tu remportes la Verdict de la Balance !':'You win the Balance Verdict!','Elle remporte la Verdict de la Balance !':'The AI wins the Balance Verdict!','Ce n’est pas le moment.':'Not your turn.','Ton Fantôme est armé : pose-le sur un emblème.':'Your Ghost is ready: play it on a pillar.'};
 if(exact[t])return exact[t];if(pillar(t)!==t)return pillar(t);
 const patterns=[
 [/^Elle ouvre sur (.+)\.$/,(_,p)=>'The AI leads with '+pillar(p)+'.'],
 [/^Fantôme sur (.+)$/,(_,p)=>'Ghost on '+pillar(p)+'.'],
 [/^Contestation sur (.+)$/,(_,p)=>'Challenge on '+pillar(p)+'.'],
 [/^Tu as choisi (.+) : joue une carte de (.+)\.$/,(_,a,b)=>'You chose '+pillar(a)+'. Play a '+pillar(b)+' card.'],
 [/^Tu as déjà choisi (.+)\.$/,(_,p)=>'You already chose '+pillar(p)+'.'],
 [/^Tu n’as pas de carte de (.+)\.$/,(_,p)=>'You have no '+pillar(p)+' card.'],
 [/^(.+) est à elle : prends un autre pilier\.$/,(_,p)=>pillar(p)+' belongs to the AI. Choose another pillar.'],
 [/^(.+) est déjà pris\.$/,(_,p)=>pillar(p)+' is already taken.'],
 [/^(.+) a déjà été contesté\.$/,(_,p)=>pillar(p)+' has already been challenged.'],
 [/^(.+) n’est pas possible\.$/,(_,p)=>pillar(p)+' is not available.'],
 [/^(.+) est à (.+), ton partenaire : on ne conteste pas son partenaire\.$/,(_,p,q)=>pillar(p)+' belongs to your partner '+pillar(q)+'.'],
 [/^Partie nulle, (\d+) partout\.$/,(_,a)=>'Draw, '+a+' each.'],
 [/^(Tu as|Elle a|Votre équipe a|Leur équipe a) gagné la partie, (\d+) à (\d+)\.$/,(_,w,a,b)=>({'Tu as':'You','Elle a':'The AI','Votre équipe a':'Your team','Leur équipe a':'The opposing team'}[w])+' won the game, '+a+' to '+b+'.']
 ];
 for(const [re,fn] of patterns)if(re.test(t))return t.replace(re,fn);
 const translated=window.AVLanguage?.translate(t);return translated&&translated!==t?translated:'';
}
// SpeechSynthesisVoice has no gender property. Select recognised feminine
// voices only, preferring natural/enhanced models over compact local voices.
const femaleNames={
 en:/\b(?:samantha|ava|allison|susan|victoria|karen|moira|tessa|fiona|kate|serena|nicky|jenny|aria|michelle|emma|jane|nancy|sara|sonia|libby|maisie|salli|joanna|kendra|kimberly|ivy|amy|nicole|natasha|zira|cortana|hazel|heather|catherine|linda|samantha|shelley|ruby|olivia|abbi|ana|eliza|sarah|lisa|grace)\b/i,
 fr:/\b(?:am[eé]lie|aur[eé]lie|audrey|chantal|hortense|julie|denise|eloise|[ée]lo[ïi]se|celine|c[eé]line|gabrielle|sylvie|brigitte|virginie|marie|lea|l[eé]a|florence|josephine|jos[eé]phine|lucie|charline|vivienne|charlotte|alice)\b/i
};
function female(v,lang){
 const name=(v.name||'')+' '+(v.voiceURI||'');
 if(/\b(?:male|masculin|homme)\b/i.test(name))return false;
 return /\b(?:female|feminine|f[eé]minine|woman)\b/i.test(name)||
 femaleNames[lang].test(name)||
 (lang==='en'&&/^Google US English$/i.test(v.name))||
 (lang==='fr'&&/^Google français$/i.test(v.name));
}
function male(v,lang){
 const name=(v.name||'')+' '+(v.voiceURI||'');
 if(/\b(?:female|feminine|f[eé]minine|woman)\b/i.test(name))return false;
 return /\b(?:male|masculin|homme|man)\b/i.test(name)||(!female(v,lang)&&maleNames[lang].test(name));
}
function score(v,locale){
 const n=(v.name||'')+' '+(v.voiceURI||'');
 let points=/natural|neural|premium|enhanced|high quality|online.*natural/i.test(n)?100:0;
 if(/^Google /i.test(v.name))points+=50;
 if(/compact|espeak|festival|flite|robot/i.test(n))points-=100;
 if(v.lang.toLowerCase()===locale.toLowerCase())points+=15;
 if(/\b(?:samantha|ava|jenny|aria|serena|denise|am[eé]lie|audrey|julie)\b/i.test(n))points+=8;
 return points;
}
function voice(){
 const lang=window.AVLanguage?.get()||'en',locale=window.AVLanguage?.locale?.()||'en-US';
 const voices=window.speechSynthesis?.getVoices()||[];
 return voices.filter(v=>v.lang.toLowerCase().split('-')[0]===lang&&(!['fr','en'].includes(lang)||(gender()==='male'?male(v,lang):female(v,lang)))&&!(/espeak|festival|flite|robot/i.test(v.name||'')))
 .sort((a,b)=>score(b,locale)-score(a,locale)||a.name.localeCompare(b.name))[0]||null;
}
function utterance(t){
 const v=voice();if(!v||!t)return null;
 const lang=window.AVLanguage?.get();if(!['fr','en'].includes(lang)){const mapped=window.AVLanguage.translate(t);if(mapped===t&&!/[\u0600-\u06ff\u3040-\u30ff\u3400-\u9fff\uac00-\ud7af]/.test(t))return null;t=mapped;}
 const u=new SpeechSynthesisUtterance(t);
 u.lang=v.lang;u.voice=v;u.rate=1;u.pitch=1;u.volume=1;return u;
}
try{window.speechSynthesis?.getVoices()}catch{}
function picker(){return '<div class="av-voice-picker" style="margin:12px 0"><label style="display:flex;align-items:center;justify-content:space-between;gap:12px"><b>Voix du jeu</b><select data-av-voice-gender aria-label="Voix du jeu" style="font:inherit;color:inherit;background:#172334;border:1px solid #d2b879;border-radius:8px;padding:9px;max-width:59%"><option value="female"'+(gender()==='female'?' selected':'')+'>Voix féminine</option><option value="male"'+(gender()==='male'?' selected':'')+'>Voix masculine</option></select></label><button type="button" data-av-voice-test style="margin:8px 0 0;padding:8px 12px;border:1px solid #b69a60;border-radius:8px;background:#172334;color:inherit;font:inherit">Écouter la voix</button><p data-av-voice-status role="status" style="font-size:12px;margin:5px 0"></p></div>'}
function cancel(){try{window.speechSynthesis?.cancel()}catch{}}
function syncGender(){document.querySelectorAll('[data-av-voice-gender]').forEach(x=>x.value=gender());document.querySelectorAll('[data-av-voice-status]').forEach(x=>x.textContent='')}
document.addEventListener('change',e=>{if(!e.target.matches('[data-av-voice-gender]'))return;const v=e.target.value;if(!['female','male'].includes(v))return;try{localStorage.setItem(genderKey,v)}catch{}cancel();syncGender();document.dispatchEvent(new CustomEvent('av-voice-change'))});
document.addEventListener('click',e=>{const b=e.target.closest?.('[data-av-voice-test]');if(!b)return;const status=b.parentElement.querySelector('[data-av-voice-status]');const u=utterance(en()?'Welcome to Atout Vie.':'Bienvenue dans Atout Vie.');if(!u){status.textContent='Voix indisponible dans cette langue sur cet appareil.';return}status.textContent='';cancel();speechSynthesis.speak(u)});
document.addEventListener('av-language-change',()=>{cancel();syncGender()});
window.addEventListener('storage',e=>{if(e.key===genderKey){cancel();syncGender();document.dispatchEvent(new CustomEvent('av-voice-change'))}});
window.AVVoiceLanguage={en,pillar,specials,special,english,voice,utterance,gender,picker};
})();
