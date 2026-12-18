(()=> {
const en=()=>window.AVLanguage?.get()==='en';
const pillar=p=>({Spiritualité:'Spirituality',Amour:'Love',Santé:'Health',Argent:'Money',Nord:'North',Est:'East',Ouest:'West'}[p]||p);
const specials={accord:'Harmony!',balance:'The Balance Verdict!',carre:'Square of Life!',convergence:'Convergence!',equilibre:'Balance!',razzia:'Razzia! All four pillars conquered!', 'dernier-defi':'Last Challenge!', 'suite-ordre':'Four in a row, ordered!', 'suite-desordre':'Four in a row, unordered!', 'couleur-amo':'Colour bonus on Love!', 'couleur-arg':'Colour bonus on Money!', 'couleur-san':'Colour bonus on Health!', 'couleur-spi':'Colour bonus on Spirituality!'};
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
 const lang=en()?'en':'fr',locale=en()?'en-US':'fr-FR';
 const voices=window.speechSynthesis?.getVoices()||[];
 return voices.filter(v=>v.lang.toLowerCase().split('-')[0]===lang&&female(v,lang)&&!(/espeak|festival|flite|robot/i.test(v.name||'')))
 .sort((a,b)=>score(b,locale)-score(a,locale)||a.name.localeCompare(b.name))[0]||null;
}
function utterance(t){
 const v=voice();if(!v||!t)return null;
 const u=new SpeechSynthesisUtterance(t);
 u.lang=v.lang;u.voice=v;u.rate=1;u.pitch=1;u.volume=1;return u;
}
try{window.speechSynthesis?.getVoices()}catch{}
window.AVVoiceLanguage={en,pillar,specials,english,voice,utterance};
})();
