'use strict';
const zlib=require('node:zlib');
const http=require('node:http'),crypto=require('node:crypto'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
function engine(){
 const nodes=new Map();const node=()=>({hidden:true,style:{},innerHTML:'',querySelector:()=>null,classList:{add(){},remove(){}},getBoundingClientRect:()=>({width:390,height:100,left:0,top:0})});
 const c={console,Math,Date,Set,Map,JSON,Promise,navigator:{userAgent:'iPhone',platform:'iPhone'},location:{protocol:'https:'},innerWidth:390,innerHeight:844,matchMedia:()=>({matches:false}),localStorage:{getItem:k=>k==='atoutvie_guide'?'vu':null,setItem(){},removeItem(){}},setTimeout:()=>0,clearTimeout(){},setInterval(){},clearInterval(){},requestAnimationFrame(){},addEventListener(){},document:{hidden:false,addEventListener(){},getElementById(id){if(!nodes.has(id))nodes.set(id,node());return nodes.get(id)},querySelector:()=>null,querySelectorAll:()=>[],body:{appendChild(){}},createElement:node}};
 c.window=c;vm.createContext(c);
 for(const m of html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/g)){
   // Metadata scripts such as schema.org JSON-LD are data, not JavaScript.
   if(/^<script\b[^>]*\btype\s*=\s*["']application\/ld\+json["']/i.test(m[0]))continue;
   let s=m[1];
   // The local duel's special challenge is originally reserved for seat 1.
   // In an online duel, either human seat can use the identical rule.
   s=s.replace('function ciblesDernierDefi(p,pilierOuvert){','function ciblesDernierDefi(p,pilierOuvert,joueur=1){')
      .replace('p.dernierDefiUtilise ||','(p.dernierDefiUtilisePar?.[joueur] || (!p.dernierDefiUtilisePar && p.dernierDefiUtilise)) ||')
      .replace('return piliers[2].length>piliers[1].length\n    ? piliers[2].filter','return piliers[3-joueur].length>piliers[joueur].length\n    ? piliers[3-joueur].filter')
      .replace('const defiOuvreur = defi && ouvreur === 1;','const dj=coup.dernierDefiJoueur||1; const defiOuvreur = defi && ouvreur === dj;')
      .replace('const defiRepondant = defi && second === 1;','const defiRepondant = defi && second === dj;')
      .replace('ciblesDernierDefi(p, defiRepondant ? pilO : null).includes(coup.pilier1) ||\n      !p.mains[1].some(c => c.id === coup.carte1)','ciblesDernierDefi(p, defiRepondant ? pilO : null,dj).includes(coup["pilier"+dj]) ||\n      !p.mains[dj].some(c => c.id === coup["carte"+dj])')
      .replace('if (defi) p.dernierDefiUtilise = true;','if(defi){(p.dernierDefiUtilisePar||={})[dj]=true;}');
   vm.runInContext(s,c);
 }
 return c;
}
const e=engine(),rooms=new Map(),PILIERS=['Spiritualité','Amour','Santé','Argent'];
const fail=(msg,status=400)=>{throw Object.assign(new Error(msg),{status})};
const id=()=>crypto.randomBytes(24).toString('base64url');
function name(s){s=String(s||'').trim().slice(0,32);if(!s)fail('Indique ton nom.');return s}
function touch(r){if(['fin','abandoned'].includes(r.phase))r.voice?.clear();r.updated=Date.now();r.version++;scheduleBot(r)}
const WAIT_LIMIT=600000, HEARTBEAT_GRACE=15000;
function activeRoom(r){return ['play','balance','decisive'].includes(r.phase)}
function checkAttendance(r,now=Date.now()){
 if(!activeRoom(r))return;
 const missing=r.players.filter(p=>!p.virtual&&(p.awaySince!=null||now-p.seen>HEARTBEAT_GRACE));
 const since=p=>p.awaySince??p.seen;
 const expired=missing.find(p=>now-since(p)>=WAIT_LIMIT);
 if(expired){r.phase='abandoned';r.pausedBy=null;r.waitingFor=[];r.waitDeadline=null;r.series.ended=true;r.series.leftBy=expired.seat;r.series.reason='timeout';r.series.ready=[];r.series.requestedBy=null;touch(r);return}
 const seats=missing.map(p=>p.seat),deadline=missing.length?Math.min(...missing.map(p=>since(p)+WAIT_LIMIT)):null;
 if(JSON.stringify(r.waitingFor||[])!==JSON.stringify(seats)||r.waitDeadline!==deadline){r.waitingFor=seats;r.waitDeadline=deadline;touch(r)}
}
function attendance(r,p,away=false,now=Date.now()){
 checkAttendance(r,now);if(!activeRoom(r)||p.virtual)return;
 if(away){p.awaySince??=now}else{p.awaySince=null;p.seen=now}
 checkAttendance(r,now);
}
function order(r){let p=r.p;if(r.phase==='balance')return [e.tourDeBalance(p.balance)];if(r.phase==='decisive')return p.decisive.ordre;return r.size===4?e.ordreManche4(p):[p.initiative,3-p.initiative]}
function current(r){if(!r.p||r.phase==='fin'||r.phase==='abandoned')return null;return r.phase==='balance'?order(r)[0]:order(r)[r.moves.length]}
function finish(r){
 let p=r.p;
 if(r.size===2&&e.gagnantEquilibreQuatre(p)){r.phase='fin';return}
 if(!e.manchesJouees(p))return;
 if(r.size===2&&e.besoinBalance(p)){e.preparerBalance(p);r.phase='balance'}
 else if(r.size===4&&e.besoinDecisive(p)){e.preparerDecisive(p);r.phase='decisive'}
 else r.phase='fin';
}
function start(r){r.waitingFor=[];r.waitDeadline=null;for(const player of r.players){player.seen=Date.now();player.awaySince=null}r.resultRecorded=false;r.moves=[];r.pausedBy=null;r.lastBalance=null;r.p=r.size===4?e.nouvelleTable4({verdict:r.verdict}):e.nouvellePartie({verdict:r.verdict,manches:r.verdict==='piliers'?16:10});if(r.size===2){r.opener=r.opener?3-r.opener:crypto.randomInt(1,3);r.p.initiative=r.opener;}r.phase='play'}
function create(b){if(rooms.size>=500)fail('Trop de parties actives, réessaie.',503);if(![2,4].includes(b.size))fail('Choisis deux ou quatre joueurs.');let code;do{code=Array.from({length:4},()=> 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[crypto.randomInt(32)]).join('')}while(rooms.has(code));let r={code,size:b.size,verdict:b.verdict==='classique'?'classique':'piliers',players:[{seat:1,name:name(b.name),token:id(),profileId:b.secret?profileId(b.secret):null,audioEnabled:b.audioEnabled!==false}],phase:'lobby',series:{played:0,target:2,wins:b.size===4?{nous:0,eux:0}:{1:0,2:0},draws:0,results:[],ready:[],ended:false},moves:[],version:0,updated:Date.now(),p:null};rooms.set(code,r);return {code,token:r.players[0].token,seat:1}}
function join(r,b){if(r.phase!=='lobby'||r.players.length>=r.size)fail('Cette partie est complète.',409);let player={seat:r.players.length+1,name:name(b.name),token:id(),profileId:b.secret?profileId(b.secret):null,audioEnabled:b.audioEnabled!==false};r.players.push(player);if(r.players.length===r.size)start(r);touch(r);return {code:r.code,token:player.token,seat:player.seat}}
function auth(r,t){let p=r.players.find(p=>p.token===t);if(!p)fail('Invitation ou session invalide.',401);return p}
function legal(r,j){
 if(r.pausedBy||r.waitingFor?.length||current(r)!==j)return [];
 let p=r.p;
 if(r.phase==='balance')return p.balance.mains[j].flatMap((c,index)=>c?[{card:c.id,index,pilier:c.pilier}]:[]);
 if(r.phase==='decisive')return e.jouablesDecisive(p,j).map(c=>({card:c.id,pilier:p.decisive.pilier}));
 let options=[];
 if(r.size===4){let o=e.options4(p,j,r.moves);for(let c of p.mains[j])for(let pilier of PILIERS)if(o.contestables.includes(pilier)||o.mortes.includes(pilier)||o.avecCarte.includes(pilier)&&c.pilier===pilier)options.push({card:c.id,pilier});for(let pilier of o.fantome)options.push({card:'fantome',pilier});}
 else{let opened=r.moves[0]?.pilier,allowed=opened?e.piliersRepondables(p,j,opened):e.piliersOuvrables(p,j);for(let c of p.mains[j])if(allowed.includes(c.pilier))options.push({card:c.id,pilier:c.pilier});if(p.jokers[j].some(x=>x.id==='j5'))for(let pilier of PILIERS)if(pilier!==opened)options.push({card:'fantome',pilier});for(let pilier of (r.moves.some(x=>x.defi)?[]:e.ciblesDernierDefi(p,opened||null,j)))for(let c of p.mains[j])options.push({card:c.id,pilier,defi:true});}
 if(r.size===2&&r.moves.length){const opened=r.moves[0].pilier;const other=options.filter(m=>m.pilier!==opened);if(other.some(m=>m.card!=='fantome'&&!m.defi))return other;}
 return options;
}
function pauseRoom(r,j,b){if(!['play','balance','decisive'].includes(r.phase))fail('Aucune partie à interrompre.',409);if(b.pause){if(!r.pausedBy){r.pausedBy=j;touch(r)}}else if(r.pausedBy===j){r.pausedBy=null;touch(r)}else if(r.pausedBy)fail('Seul le joueur qui a mis en pause peut reprendre.',409);return view(r,j)}
function recordResult(r){if(r.phase!=='fin'||r.resultRecorded)return;r.resultRecorded=true;let w=e.bilanPartie(r.p).gagnant;r.series.played++;r.series.results.push(w);if(w===null)r.series.draws++;else r.series.wins[w]++;}
function seriesAction(r,j,b){if(b.action==='leave'&&['play','balance','decisive','abandoned'].includes(r.phase)){if(r.phase!=='abandoned'){r.phase='abandoned';r.pausedBy=null;r.series.ended=true;r.series.leftBy=j;r.series.ready=[];r.series.requestedBy=null;touch(r)}return view(r,j)}if(r.phase!=='fin')fail('La partie n’est pas terminée.',409);if(b.match!==r.series.played)fail('La série a évolué.',409);if(b.action==='leave'){if(!r.series.ended){r.series.ended=true;r.series.leftBy=j;r.series.ready=[];r.series.requestedBy=null;touch(r)}return view(r,j)}if(r.size===2&&!r.series.ended){
 const sr=r.series;
 if(b.action==='reject'||b.action==='accept'){
  if(!sr.requestedBy||sr.requestedBy===j)fail('Aucune invitation de revanche à traiter.',409);
  if(b.action==='reject'){sr.rejectedBy=j;sr.requestedBy=null;sr.ready=[];touch(r);return view(r,j)}
  sr.requestedBy=null;sr.rejectedBy=null;sr.ready=[];if(sr.played>=sr.target)sr.target+=2;start(r);touch(r);return view(r,j);
 }
 if(b.action==='replay'){
  if(sr.requestedBy&&sr.requestedBy!==j)fail('Accepte ou rejette l’invitation reçue.',409);
  if(!sr.requestedBy){sr.requestedBy=j;sr.rejectedBy=null;sr.ready=[j];if(r.players.some(p=>p.virtual&&p.seat!==j)){sr.requestedBy=null;sr.ready=[];if(sr.played>=sr.target)sr.target+=2;start(r)}touch(r)}
  return view(r,j);
 }
}
if(b.action!=='replay'||r.series.ended)fail('La série est terminée.',409);if(!r.series.ready.includes(j)){r.series.ready.push(j);for(let p of r.players)if(p.virtual&&!r.series.ready.includes(p.seat))r.series.ready.push(p.seat);if(r.series.ready.length===r.size){if(r.series.played>=r.series.target)r.series.target+=2;r.series.ready=[];start(r)}touch(r)}return view(r,j)}
function play(r,j,b){if(r.phase==='abandoned')fail('La partie est terminée.',409);if(r.pausedBy||r.waitingFor?.length)fail('La partie est en attente.',409);
 if(b.version!==r.version)fail('La partie a évolué. Actualise.',409);
 const move=legal(r,j).find(x=>x.card===b.card&&x.pilier===b.pilier&&!!x.defi===!!b.defi);
 if(!move)fail('Ce coup n’est pas autorisé.',409);
 let p=r.p;
 if(r.phase==='balance'){if(!e.poserBalance(p,j,move.index))fail('Carte indisponible');if(p.balance.enCours?.[1]&&p.balance.enCours?.[2]){e.peserBalance(p.balance);r.lastBalance=structuredClone(p.balance.poses.at(-1));if(p.balance.jouee)r.phase='fin';else if(p.balance.poses.length===4)e.preparerBalance(p)}}
 else if(r.phase==='decisive'){r.moves.push({...move,joueur:j});if(r.moves.length===r.size){e.resoudreDecisive(p,Object.fromEntries(r.moves.map(x=>[x.joueur,x.card])));r.moves=[];r.phase='fin'}}
 else{
   const joker=b.joker||null;
   if(joker&&(!['j1','j2','j4'].includes(joker)||move.card==='fantome'||!p.jokers[j].some(x=>x.id===joker)))fail('Joker indisponible.');
   if(move.defi&&r.moves.some(x=>x.defi))fail('Un défi est déjà engagé.');
   r.moves.push({...move,joueur:j,carte:move.card,joker});
   if(r.moves.length===r.size){
     if(r.size===4)e.resoudreManche4(p,r.moves);
     else{let a=r.moves.find(x=>x.joueur===1),b=r.moves.find(x=>x.joueur===2),d=r.moves.find(x=>x.defi);e.resoudreManche(p,{pilier1:a.pilier,carte1:a.card,joker:a.joker,pilier2:b.pilier,carte2:b.card,joker2:b.joker,dernierDefi:!!d,dernierDefiJoueur:d?.joueur});}
     r.moves=[];finish(r);
   }
 }
 if(r.phase==='fin')recordResult(r);touch(r);
}
function roomFriends(r,j){const me=r.players.find(p=>p.seat===j);if(!me?.profileId||me.virtual)return [];return r.players.filter(p=>p.seat!==j&&(p.virtual?p.botId:p.profileId&&p.profileId!==me.profileId)).map(p=>p.virtual?{id:p.botId,name:p.name,virtual:true}:{id:p.profileId,name:p.name});}
function view(r,j){let p=r.p;const base={friends:roomFriends(r,j),code:r.code,size:r.size,verdict:r.verdict,phase:r.phase,version:r.version,seat:j,invitationReply:j===1?r.invitationReply||null:undefined,players:r.players.map(p=>({seat:p.seat,name:p.name,virtual:!!p.virtual,audioEnabled:!p.virtual&&p.audioEnabled!==false})),turn:current(r),pausedBy:r.pausedBy||null,waitingFor:r.waitingFor||[],waitDeadline:r.waitDeadline||null,series:{...r.series,wins:{...r.series.wins},ready:[...r.series.ready],results:[...r.series.results],match:r.phase==='fin'?r.series.played:r.series.played+1},moves:r.moves.map(({joueur,pilier})=>({joueur,pilier})),legal:legal(r,j)};
 if(!p)return base;
 let camps=r.size===4?['nous','eux']:[1,2];
 return {...base,round:p.manche,total:p.total,hand:r.phase==='balance'?p.balance.mains[j].filter(Boolean):p.mains[j],jokers:r.phase==='play'?p.jokers[j]:[],history:p.historique,...(r.phase==='fin'?{replayTable:p.replayTable,replayBalance:p.replayBalance}:{}),plis:p.plis,totals:Object.fromEntries(camps.map(c=>[c,e.totauxParPilier(p,c)])),balance:p.balance?{pesee:p.balance.pesee,totaux:p.balance.totaux,poses:p.balance.poses,last:r.lastBalance}:null,decisive:p.decisive?{pilier:p.decisive.pilier,poses:p.decisive.joue?p.decisive.poses:[]}:null,result:r.phase==='fin'?e.bilanPartie(p):null};
}
const profiles=new Map(),invitations=new Map();
// Launch-only virtual opponents: never counted as human presence.
const BOT_BASE_NAMES=["Awa","Malick","Ndeye","Ibra","Fatou","Moussa","Adama","Sokhna","Yacine","Amadou","Mariama","Ousmane","Khadija","Cheikh","Aminata","Mamadou","Rama","Samba","Nafissatou","Boubacar","Ismaïla","Mame","Seynabou","El Hadji","Aïssatou","Abdou","Nabou","Alioune","Moussa L.","Aly","Diarra","Babacar","Coumba","Pape","Maimouna","Mbacké","Bineta","Oumar","Rokhaya","Saliou","Mariam","Idrissa","Sofia","Nina","Youssef","Adam","Lina","Samir","Léo","Aya","Nora","Kévin","Inès","Gaby","Maya","Sacha","Jules","Noah","Luna","Nils","Abibatou","Ibrahima","Mouhamed","Mouna","Khalil","Salma","Sana","Rachid","Hassan","Najat","Yara","Nabil","Siham","Othmane","Imane","Sékou","Aïda","Sira","Mory","Binta","Daouda","Astou","Mansour","Fama","Abdoulaye","Demba","Amin","Karim","Lamia","Nadia","Zayn","Sami","Amira","Rania","Hana","Nassim","Louise","Arthur","Émile","Chloé"];
const BOT_NAMES=[...BOT_BASE_NAMES,...["A.","B.","C.","D.","F.","G.","K.","M.","N."].flatMap(suffix=>BOT_BASE_NAMES.map(name=>name+" "+suffix))];
const BOT_LIMIT=Math.max(0,Math.min(BOT_NAMES.length,Math.floor(Number(process.env.AV_BOTS??1000)||0)));
// Only 30 permanent profiles can be visible, with shared, restart-stable arrival times.
// Existing profile IDs remain valid for saved friends; the public virtual roster is limited.
const BOT_ACTIVE_EPOCH=Date.UTC(2026,11,29,17,18,0),BOT_WINDOW=600000,BOT_EVENTS=4,BOT_GAP=60000;
const BOT_INTL_NAMES=['Mei Lin','Wei Chen','Li Na','Jun Wang','Xiaoyu Liu','Yue Zhang','Emily','James','Michael'];
for(let i=0;i<BOT_INTL_NAMES.length;i++)BOT_NAMES[990+i]=BOT_INTL_NAMES[i];
const BOT_PREFERRED=[0,4,5,75,24,6,48,52,56,96,97,99,57,54,45,996,997,998,44,47,67,69,87,92,990,991,992,993,994,995];
function botHash(key){return crypto.createHash('sha256').update('av-permanent-v2:'+key).digest().readUInt32BE(0)}
const BOT_ROSTER=[...new Set([...BOT_PREFERRED,...Array.from({length:30},(_,i)=>i)])]
 .filter(i=>i<BOT_LIMIT).slice(0,30).sort((a,b)=>botHash('profile:'+a)-botHash('profile:'+b)||a-b);
const BOT_ACTIVE_MAX=BOT_ROSTER.length,BOT_ACTIVE_MIN=Math.min(6,BOT_ACTIVE_MAX);
// Four irregular, separated slots per ten-minute window. Leave 30 seconds on each edge
// so even across consecutive windows distinct arrivals are at least a minute apart.
function botSlots(window){
 const room=BOT_WINDOW-(BOT_EVENTS-1)*BOT_GAP-60000;
 return Array.from({length:BOT_EVENTS},(_,i)=>botHash('event:'+window+':'+i)% (room+1))
  .sort((a,b)=>a-b).map((n,i)=>30000+n+i*BOT_GAP);
}
function botSchedule(now=Date.now()){
 const elapsed=Math.max(0,now-BOT_ACTIVE_EPOCH),window=Math.floor(elapsed/BOT_WINDOW);
 const events=window*BOT_EVENTS+botSlots(window).filter(at=>at<=elapsed%BOT_WINDOW).length;
 const growth=BOT_ACTIVE_MAX-BOT_ACTIVE_MIN;
 if(events<=growth||!growth)return {count:BOT_ACTIVE_MIN+Math.min(events,growth),offset:0};
 // At capacity, rotate a few profiles individually: never reset an entire group.
 const span=Math.min(4,growth),after=events-growth,cycle=Math.floor(after/(2*span)),phase=after%(2*span);
 return {count:BOT_ACTIVE_MAX-Math.min(phase,2*span-phase),offset:cycle*span+Math.min(phase,span)};
}
function botDirectory(now=Date.now()){
 const {count,offset}=botSchedule(now);
 return Array.from({length:count},(_,i)=>findBot('bot-'+BOT_ROSTER[(offset+i)%BOT_ACTIVE_MAX]));
}
function findBot(id){let m=/^bot-(\d{1,3})$/.exec(String(id));if(!m||+m[1]>=BOT_LIMIT)return null;let i=+m[1];return {id:'bot-'+i,name:BOT_NAMES[i],virtual:true,level:1+i%4}}
function chooseBotLegacy(r,j){let options=legal(r,j),level=r.players.find(p=>p.seat===j)?.level||1;if(!options.length)return null;let pool=options.filter(m=>!m.defi&&m.card!=='fantome');if(!pool.length||Math.random()<.08)pool=options;let p=r.p,hand=r.phase==='balance'?p.balance.mains[j]:p.mains[j],own=e.totauxParPilier(p,r.size===4?(j%2?'nous':'eux'):j),other=e.totauxParPilier(p,r.size===4?(j%2?'eux':'nous'):3-j);
 let ranked=pool.map(m=>{let c=hand.find(x=>x?.id===m.card),v=c?.pts||27,delta=(own[m.pilier]||0)-(other[m.pilier]||0);return {m,value:v*(.32+level*.17)+(Math.abs(delta)<65?8:0)+(delta<0?4:0)+Math.random()*(45-level*8)}}).sort((a,b)=>b.value-a.value);let m=ranked[0].m,jokers=r.phase==='play'?p.jokers[j]:[],joker=null;if(m.card!=='fantome'&&Math.random()<.12+level*.025){let choices=jokers.filter(x=>x.id!=='j5');if(choices.length)joker=choices[Math.floor(Math.random()*choices.length)].id}return {...m,joker,version:r.version}}
// The online AI now uses the same public-information strategy as the local game.
function chooseBot(r,j){
 const options=legal(r,j);if(!options.length)return null;
 const level=r.players.find(p=>p.seat===j)?.level||1;
 if(r.phase==='balance'||r.phase==='decisive'){
   const hand=r.phase==='balance'?r.p.balance.mains[j]:r.p.mains[j];
   const move=r.phase==='balance'?options[0]:options.reduce((best,x)=>(hand.find(c=>c?.id===x.card)?.pts||0)>(hand.find(c=>c?.id===best.card)?.pts||0)?x:best);
   return {...move,joker:null,version:r.version};
 }
 // Levels 1/2 remain accessible; 3/4 use the actual strategic engine.
 if(level===1 || (level===2&&Math.random()<.45))return chooseBotLegacy(r,j);
 let q;
 if(r.size===4){
   // Deliberately redact every concealed card and joker of the current trick.
   const publicMoves=r.moves.map(x=>({joueur:x.joueur,pilier:x.pilier}));
   q=e.ia4(r.p,j,publicMoves,r.verdict,level>=4);
 }else q=e.avStrategicDuel(r.p,r.moves[0]?.pilier||null,j,level>=4);
 const card=q?.carte,move=card&&options.find(x=>x.card===card.id&&x.pilier===(q.pil||q.pilier)&&!x.defi);
 if(!move)return chooseBotLegacy(r,j);
 const joker=q.joker&&card.id!=='fantome'&&r.p.jokers[j].some(x=>x.id===q.joker)?q.joker:null;
 return {...move,joker,version:r.version};
}
function scheduleBot(r){if(r.botTimer){clearTimeout(r.botTimer);r.botTimer=null}if(r.pausedBy||r.waitingFor?.length||!r.p||r.phase==='fin'||r.phase==='abandoned'||r.phase==='lobby')return;let j=current(r),bot=r.players.find(p=>p.seat===j&&p.virtual);if(!bot)return;let version=r.version;r.botTimer=setTimeout(()=>{r.botTimer=null;if(rooms.get(r.code)!==r||r.version!==version||r.pausedBy||r.waitingFor?.length)return;try{let m=chooseBot(r,j);if(m)play(r,j,m)}catch(err){console.error('Virtual opponent move failed',err.message)}},900+Math.random()*1900);r.botTimer.unref?.()}
function profileId(secret){if(typeof secret!=='string'||! /^[a-f0-9]{64}$/.test(secret))fail('Identité invalide.',401);return crypto.createHash('sha256').update(secret).digest('hex').slice(0,24)}
function presence(b){let k=profileId(b.secret),now=Date.now();if(!profiles.has(k)&&profiles.size>=5000)fail('Annuaire temporairement complet.',503);let old=profiles.get(k),me={id:k,name:name(b.name),seen:now,busy:!!b.busy,audioEnabled:typeof b.audioEnabled==='boolean'?b.audioEnabled:old?.audioEnabled!==false,connectedAt:old&&now-old.seen<35000?(old.connectedAt||old.seen):now};profiles.set(k,me);let connections=[...profiles.values()].filter(p=>p.id!==k&&now-p.seen<35000).map(({id,name,connectedAt,busy})=>({id,name,connectedAt,available:!busy})),players=connections.filter(p=>p.available).map(({id,name})=>({id,name}));return {me:k,players,connections,bots:botDirectory(now),invites:[...invitations.values()].filter(i=>i.target===k&&i.expiry>now&&rooms.get(i.room)?.phase==='lobby').map(({id,from,fromId,room,size})=>({id,from,fromId,room,size}))}}
function invitePlayer(b){let k=profileId(b.secret),me=profiles.get(k),target=profiles.get(b.target),r=rooms.get(b.room),bot=findBot(b.target);if(bot){if(!me||!r||r.phase!=='lobby'||r.players.length>=r.size)fail('Salon indisponible.',409);if(auth(r,b.token).seat!==1)fail('Seul l’hôte peut inviter.',403);if(r.players.some(p=>p.botId===bot.id||p.name===bot.name&&p.virtual))fail('Cet adversaire est déjà dans le salon.',409);let p={seat:r.players.length+1,name:bot.name,token:id(),virtual:true,level:bot.level,botId:bot.id};r.players.push(p);if(r.players.length===r.size)start(r);touch(r);return {ok:true,virtual:true,friend:{id:bot.id,name:bot.name,virtual:true}}}if(!me||!target||target.busy||Date.now()-target.seen>=35000||target.id===k)fail('Ce joueur n’est plus disponible.',409);if(!r||r.phase!=='lobby')fail('Salon indisponible.',409);let host=auth(r,b.token);if(host.seat!==1)fail('Seul l’hôte peut inviter.',403);host.profileId=k;const friend={id:target.id,name:target.name};const existing=[...invitations.values()].find(i=>i.room===r.code&&i.target===target.id&&i.expiry>Date.now());if(existing)return {ok:true,invite:existing.id,expiry:existing.expiry,friend};let i={id:id(),target:target.id,from:me.name,fromId:k,room:r.code,size:r.size,expiry:Date.now()+120000};invitations.set(i.id,i);if(r.size===2)r.invitationReply={id:i.id,status:'pending'};return {ok:true,invite:i.id,expiry:i.expiry,friend}}
function answerInvite(b){let k=profileId(b.secret),i=invitations.get(b.invite);if(!i||i.target!==k||i.expiry<Date.now())fail('Invitation expirée.',409);invitations.delete(i.id);let p=profiles.get(k),r=rooms.get(i.room);if(!b.accept){if(r?.invitationReply?.id===i.id){r.invitationReply.status='rejected';touch(r)}return {ok:true}}if(!p||!r)fail('Salon indisponible.',409);const session=join(r,{name:p.name,secret:b.secret,audioEnabled:typeof b.audioEnabled==='boolean'?b.audioEnabled:p.audioEnabled!==false});if(r.invitationReply?.id===i.id)r.invitationReply.status='accepted';return {...session,friend:i.fromId?{id:i.fromId,name:i.from}:null}}
const allowed=new Set(['https://atout-vie.game-files.crazygames.com','https://atoutvie.khalam.app','https://lamicisse33-dotcom.github.io','http://localhost:8080','http://127.0.0.1:8080']);
const attempts=new Map(),joinAttempts=new Map();
function joinRate(req){let k=req.socket.remoteAddress,now=Date.now(),v=joinAttempts.get(k);if(!v||now-v.time>60000){v={time:now,n:0};joinAttempts.set(k,v)}if(++v.n>30)fail('Trop de tentatives de code. Réessaie dans une minute.',429)}
function rate(req){let key=req.socket.remoteAddress,now=Date.now();let x=attempts.get(key);if(!x||now-x.time>60000){x={time:now,n:0};attempts.set(key,x)}if(++x.n>2400)fail('Trop de requêtes.',429)}
async function body(req,limit=4096){let data='';for await(const x of req){data+=x;if(data.length>limit)fail('Requête trop longue.',413)}try{return JSON.parse(data||'{}')}catch{fail('Requête invalide.')}}
// Ephemeral room-scoped signaling only; audio never passes through this server.
function voice(r,player,b){
 if(player.virtual||!['lobby','play','balance','decisive'].includes(r.phase))fail('Vocal indisponible.',409);
 const now=Date.now(),j=player.seat,v=r.voice||=(new Map());
 for(const [seat,p] of v)if(now-p.seen>15000){if(r.size===2&&v.size===2){v.clear();break}v.delete(seat)}
 const enabled=p=>!!p&&!p.virtual&&p.audioEnabled!==false;
 if(b.action==='status'&&typeof b.audioEnabled==='boolean'){player.audioEnabled=b.audioEnabled;const profile=profiles.get(player.profileId);if(profile)profile.audioEnabled=b.audioEnabled}
 for(const seat of v.keys())if(!enabled(r.players.find(p=>p.seat===seat)))v.delete(seat);
 const others=r.players.filter(p=>p.seat!==j),blocked=others.length>0&&others.every(p=>!enabled(p));
 if(b.action==='status')return {incoming:enabled(player)&&!blocked?[...v].filter(([seat])=>seat!==j).map(([seat])=>seat):[],blocked,players:r.players.map(p=>({seat:p.seat,audioEnabled:enabled(p)}))};
 if(b.action==='leave'){if(v.get(j)?.epoch===b.epoch){if(r.size===2)v.clear();else v.delete(j)}return {ok:true}}
 if(!enabled(player))fail('Vous avez désactivé les conversations audio.',403);
 if(blocked){v.delete(j);fail('Ce joueur a désactivé les conversations audio',403)}
 if(typeof b.epoch!=='string'||!/^[a-z0-9-]{10,64}$/.test(b.epoch))fail('Session vocale invalide.');
 let me=v.get(j);
 if(b.action==='join'){
  if(!me||me.epoch!==b.epoch){me={epoch:b.epoch,seen:now,queue:[],audio:[],relay:false};v.set(j,me)}
  return {ok:true};
 }
 if(!me||me.epoch!==b.epoch)fail('Session vocale expirée.',409);
 me.seen=now;
 if(b.action==='signal'){
  const to=v.get(b.to),d=b.description;
  if(b.to===j||!to||to.epoch!==b.targetEpoch||!r.players.some(p=>p.seat===b.to&&!p.virtual))fail('Correspondant indisponible.',409);
  if(!d||!['offer','answer'].includes(d.type)||typeof d.sdp!=='string'||d.sdp.length>24000)fail('Signal invalide.');
  if(to.queue.length>=24)fail('Trop de signaux.',429);
  to.queue.push({from:j,epoch:me.epoch,description:{type:d.type,sdp:d.sdp}});
  return {ok:true};
 }
 if(b.action==='relay'){
  if(v.size<2)fail('Correspondant indisponible.',409);
  me.relay=true;return {ok:true};
 }
 if(b.action==='audio'){
  if(![...v.values()].some(p=>p.relay))fail('Relais non actif.',409);
  const pcm=b.pcm;
  if(pcm!=null && (typeof pcm!=='string'||pcm.length>15000||pcm.length%4!==0||!/^[A-Za-z0-9+/]*={0,2}$/.test(pcm)))fail('Audio invalide.');
  if(pcm && Buffer.from(pcm,'base64').length%2!==0)fail('Audio invalide.');
  if(pcm)for(const [seat,p] of v)if(seat!==j){
    p.audio||=[];p.audio.push({from:j,pcm,at:now});if(p.audio.length>8)p.audio.splice(0,p.audio.length-8);
  }
  const frames=(me.audio||[]).splice(0).filter(f=>now-f.at<2000&&v.has(f.from));
  return {frames,peers:v.size-1};
 }
 if(b.action!=='poll')fail('Action vocale inconnue.');
 return {peers:[...v].filter(([seat])=>seat!==j).map(([seat,p])=>({seat,epoch:p.epoch})),signals:me.queue.splice(0),relay:[...v.values()].some(p=>p.relay)};
}

/* Répertoire des duels PeerJS KHALAM : isolé de l'annuaire et des salles Atout Vie. */
const lobbyGames=new Set(['piliers','tonequilibre']);
const lobbyOrigins=new Map([['https://equilibre.khalam.app','piliers'],['https://tonequilibre.khalam.app','tonequilibre']]);
const lobbyProfiles=new Map(),lobbyMatches=new Map();
const lobbyTTL=35000;
function lobbyClean(now=Date.now()){
 for(const [k,p] of lobbyProfiles)if(now-p.seen>120000)lobbyProfiles.delete(k);
 for(const [k,m] of lobbyMatches)if(now>m.expiry||((m.status==='pending'||m.status==='accepted'||m.status==='ready')&&[m.host,m.guest].some(p=>now-(lobbyProfiles.get(p)?.seen||0)>lobbyTTL)))lobbyMatches.delete(k);
}
function lobbyActive(k){return [...lobbyMatches.values()].find(m=>[m.host,m.guest].includes(k)&&['pending','accepted','ready'].includes(m.status))}
function gameLobby(b,origin){
 const now=Date.now(),game=b.game;
 if(!lobbyGames.has(game)||lobbyOrigins.has(origin)&&lobbyOrigins.get(origin)!==game)fail('Jeu invalide.',400);
 const ident=profileId(b.secret),key=game+':'+ident; lobbyClean(now);
 const action=b.action||'presence';
 if(action==='presence'){
  if(!lobbyProfiles.has(key)&&lobbyProfiles.size>=5000)fail('Annuaire temporairement complet.',503);
  const pseudo=name(b.name).replace(/[<>&"'`]/g,'').trim().slice(0,14);if(!pseudo)fail('Indique ton nom.');
  lobbyProfiles.set(key,{key,id:ident,game,name:pseudo,seen:now,busy:!!b.busy});
 }else{
  const me=lobbyProfiles.get(key);if(!me||now-me.seen>=lobbyTTL)fail('Reconnecte-toi au tableau.',409);
  if(action==='challenge'){
   const other=lobbyProfiles.get(game+':'+b.target);
   if(!other||other.key===key||now-other.seen>=lobbyTTL||other.busy||me.busy||lobbyActive(other.key)||lobbyActive(key))fail('Ce joueur n’est plus disponible.',409);
   if(lobbyMatches.size>=1000)fail('Trop de défis en cours.',503);
   const m={id:crypto.randomBytes(16).toString('hex'),game,host:key,guest:other.key,hostName:me.name,guestName:other.name,room:crypto.randomBytes(12).toString('hex').toUpperCase(),status:'pending',expiry:now+90000,done:[]};
   lobbyMatches.set(m.id,m);
  }else{
   const m=lobbyMatches.get(b.match);if(!m||![m.host,m.guest].includes(key))fail('Défi terminé.',409);
   if(action==='answer'&&m.guest===key&&m.status==='pending'){m.status=b.accept===true?'accepted':'declined';m.expiry=now+(b.accept===true?90000:20000)}
   else if(action==='ready'&&m.host===key&&['accepted','ready'].includes(m.status)){m.status='ready';m.expiry=now+90000}
   else if(action==='done'&&m.status==='ready'){if(!m.done.includes(key))m.done.push(key);if(m.done.length===2){m.status='done';m.expiry=now+20000}}
   else if(action==='cancel'&&['pending','accepted','ready'].includes(m.status)){m.status='cancelled';m.expiry=now+20000}
   else fail('Action indisponible.',409);
  }
 }
 const players=[...lobbyProfiles.values()].filter(p=>p.game===game&&p.key!==key&&now-p.seen<lobbyTTL).map(p=>({id:p.id,name:p.name,available:!p.busy&&!lobbyActive(p.key)}));
 const match=lobbyActive(key)||[...lobbyMatches.values()].reverse().find(m=>[m.host,m.guest].includes(key)&&m.status!=='done');
 let current=null;if(match){const host=match.host===key;current={id:match.id,role:host?'host':'guest',name:host?match.guestName:match.hostName,status:match.status,expiry:match.expiry,room:((host&&['accepted','ready'].includes(match.status))||(!host&&match.status==='ready'))?match.room:null}}
 return {players,match:current};
}

const server=http.createServer(async(req,res)=>{
 const origin=req.headers.origin;const lobbyRoute=new URL(req.url,'http://localhost').pathname==='/game-lobby';const originOk=allowed.has(origin)||(!lobbyRoute&&origin==='https://h5.gamepix.com')||(lobbyRoute&&lobbyOrigins.has(origin));if(origin&&originOk){res.setHeader('Access-Control-Allow-Origin',origin);res.setHeader('Vary','Origin')}
 res.setHeader('Access-Control-Allow-Methods','GET,POST,OPTIONS');res.setHeader('Access-Control-Allow-Headers','Content-Type,Authorization');res.setHeader('Cache-Control','no-store');res.setHeader('Content-Type','application/json; charset=utf-8');
 function send(x,status=200){let payload=JSON.stringify(x);if(req.url==='/presence'&&payload.length>8192&&/\bgzip\b/i.test(req.headers['accept-encoding']||'')){res.setHeader('Content-Encoding','gzip');res.setHeader('Vary',originOk?'Origin, Accept-Encoding':'Accept-Encoding');payload=zlib.gzipSync(payload,{level:3})}res.writeHead(status);res.end(payload)}
 try{if(origin&&!originOk)fail('Origine refusée.',403);if(req.method==='OPTIONS'){res.writeHead(204);return res.end()}let url=new URL(req.url,'http://localhost');if(url.pathname==='/health')return send({ok:true});rate(req);
 if(lobbyRoute&&req.method==='POST')return send(gameLobby(await body(req),origin));
 if(url.pathname==='/presence'&&req.method==='POST')return send(presence(await body(req)));
 if(url.pathname==='/invite'&&req.method==='POST')return send(invitePlayer(await body(req)));
 if(url.pathname==='/invite/answer'&&req.method==='POST')return send(answerInvite(await body(req)));
 if(url.pathname==='/rooms'&&req.method==='POST')return send(create(await body(req)),201);
 let m=url.pathname.match(/^\/rooms\/([A-Z2-9]{4}|[A-Za-z0-9_-]{12})(?:\/(join|play|pause|series|voice|attendance))?$/);if(!m)fail('Adresse inconnue.',404);if(m[2]==='join'&&req.method==='POST')joinRate(req);let r=rooms.get(m[1]);if(!r)fail('Partie expirée ou introuvable.',404);
 if(m[2]==='join'&&req.method==='POST')return send(join(r,await body(req)));
 let player=auth(r,(req.headers.authorization||'').replace(/^Bearer /,''));
 if(m[2]==='attendance'&&req.method==='POST'){let b=await body(req);attendance(r,player,!!b.away);return send(view(r,player.seat))}
 if(!m[2]||m[2]==='play'||m[2]==='pause')attendance(r,player);
 if(m[2]==='voice'&&req.method==='POST')return send(voice(r,player,await body(req,32000)));
 if(m[2]==='series'&&req.method==='POST')return send(seriesAction(r,player.seat,await body(req)));
 if(m[2]==='pause'&&req.method==='POST')return send(pauseRoom(r,player.seat,await body(req)));
 if(m[2]==='play'&&req.method==='POST'){play(r,player.seat,await body(req));return send(view(r,player.seat))}
 if(!m[2]&&req.method==='GET')return send(view(r,player.seat));
 fail('Action inconnue.',404)
 }catch(err){send({error:err.status?err.message:'Erreur interne du serveur.'},err.status||500);if(!err.status)console.error(err)}
});
setInterval(()=>{for(const r of rooms.values())checkAttendance(r)},1000).unref();
setInterval(()=>{let now=Date.now();for(const r of rooms.values())if(r.voice){for(const [seat,p] of r.voice){if(now-p.seen>15000){if(r.size===2){r.voice.clear();break}r.voice.delete(seat)}else p.audio=(p.audio||[]).filter(f=>now-f.at<2000)}}},3000).unref();
setInterval(()=>{let now=Date.now();lobbyClean(now);for(let [k,r] of rooms)if(now-r.updated>12*3600000)rooms.delete(k);for(let [k,p] of profiles)if(now-p.seen>120000)profiles.delete(k);for(let [k,i] of invitations)if(now>i.expiry||rooms.get(i.room)?.phase!=='lobby')invitations.delete(k);for(let [k,x] of attempts)if(now-x.time>60000)attempts.delete(k);for(let [k,x] of joinAttempts)if(now-x.time>60000)joinAttempts.delete(k)},60000).unref();
if(require.main===module)server.listen(Number(process.env.PORT)||10000,'0.0.0.0');
module.exports={gameLobby,server,create,join,view,play,rooms,attendance,checkAttendance,presence,invitePlayer,answerInvite,roomFriends,...(process.env.NODE_ENV==='test'?{engineForTests:e,voiceForTests:voice,chooseBotForTests:chooseBot,legacyBotForTests:chooseBotLegacy,legalForTests:legal,currentForTests:current,botScheduleForTests:botSchedule,botDirectoryForTests:botDirectory,botSlotsForTests:botSlots,botEpochForTests:BOT_ACTIVE_EPOCH}:{})};
