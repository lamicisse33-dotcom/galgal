process.env.NODE_ENV='test';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {create,join,view,play,rooms,engineForTests:e}=require('./server.cjs');

for(let size of [2,4])for(let verdict of ['piliers','classique'])for(let trial=0;trial<30;trial++){
 let a=create({size,verdict,name:'A'}),r=rooms.get(a.code);for(let i=1;i<size;i++)join(r,{name:'J'+i});
 let i=0;
 while(r.phase!=='fin'&&i++<200){
  let j=Array.from({length:size},(_,i)=>i+1).find(j=>view(r,j).turn===j),v=view(r,j);
  assert(v.legal.length,'no legal move '+r.phase);assert(!('mains' in v));assert(v.moves.every(x=>!('card' in x)));
  let m=v.legal[Math.floor(Math.random()*v.legal.length)];
  let joker=v.jokers.find(x=>x.id!=='j5')?.id;
  play(r,j,{...m,version:v.version,joker:m.card==='fantome'||Math.random()<.5?null:joker});
 }
 assert.equal(r.phase,'fin');assert(view(r,1).result);rooms.delete(r.code);
}
console.log('120 parties achevées : 2/4 joueurs, Piliers/Classique');

// Friend identity, invitation and permanent-player checks.
{const {presence,invitePlayer,answerInvite,roomFriends}=require('./server.cjs');const a='a'.repeat(64),b='b'.repeat(64),pa=presence({secret:a,name:'Alice'}),pb=presence({secret:b,name:'Bob'});const r=create({size:2,name:'Alice',secret:a});const i=invitePlayer({secret:a,target:pb.me,room:r.code,token:r.token});assert.deepEqual(i.friend,{id:pb.me,name:'Bob'});assert.equal(presence({secret:b,name:'Bob'}).invites[0].fromId,pa.me);const j=answerInvite({secret:b,invite:i.invite,accept:true});assert.deepEqual(j.friend,{id:pa.me,name:'Alice'});assert.deepEqual(roomFriends(rooms.get(r.code),1),[{id:pb.me,name:'Bob'}]);assert.deepEqual(roomFriends(rooms.get(r.code),2),[{id:pa.me,name:'Alice'}]);const r2=create({size:2,name:'Alice',secret:a});join(rooms.get(r2.code),{name:'Bob',secret:b});assert.deepEqual(roomFriends(rooms.get(r2.code),1),[{id:pb.me,name:'Bob'}]);assert.deepEqual(roomFriends(rooms.get(r2.code),2),[{id:pa.me,name:'Alice'}]);const r3=create({size:2,name:'Alice',secret:a});const bot=invitePlayer({secret:a,target:'bot-0',room:r3.code,token:r3.token});assert.equal(bot.virtual,true);assert.deepEqual(bot.friend,{id:'bot-0',name:bot.friend.name,virtual:true});assert.deepEqual(roomFriends(rooms.get(r3.code),1),[bot.friend]);const match=rooms.get(r3.code),{voiceForTests}=require('./server.cjs');assert.throws(()=>voiceForTests(match,match.players[0],{action:'join',epoch:'test-epoch-123'}),/Ce joueur a désactivé les conversations audio/);const r4=create({size:4,name:'Alice',secret:a}),table=rooms.get(r4.code);join(table,{name:'Bob',secret:b});join(table,{name:'Carole',secret:'c'.repeat(64)});invitePlayer({secret:a,target:'bot-1',room:r4.code,token:r4.token});assert.equal(roomFriends(table,2).length,3);assert.equal(roomFriends(table,2).filter(p=>p.virtual).length,1);assert.deepEqual(voiceForTests(table,table.players[0],{action:'join',epoch:'test-epoch-123'}),{ok:true});console.log('Friend identity, invitation, join code, permanent friends and voice refusal OK');}

// Deterministic integration tests against the real four-player resolver.
const P=['Spiritualité','Amour','Santé','Argent'];
function fourPlayerCase({families,values,missing=false,donne=false}){
 const p=e.nouvelleTable4({verdict:'classique',rnd:()=>0.5,donne:donne?1:null});
 p.ouvreur=4;p.manche=1;p.historique=[];
 p.scores={nous:0,eux:0};p.piliersGagnes={nous:[],eux:[]};p.bonusEquilibre={nous:false,eux:false};
 p.jokers={1:[],2:[],3:[],4:[]};p.bouclier={1:null,2:null,3:null,4:null};p.pioche=[];
 p.plis=Object.fromEntries(P.map(x=>[x,[]]));
 for(let i=0;i<(missing?2:3);i++)p.plis[P[i]].push({id:'old-'+i,pilier:families[i],pts:values[i],gagnePar:'eux'});
 p.mains={
  1:[{id:'c1',pilier:'Spiritualité',pts:10}],
  2:[{id:'c2',pilier:'Amour',pts:20}],
  3:[{id:'c3',pilier:families[3],pts:values[3]}],
  4:[{id:'c4',pilier:'Argent',pts:50}]
 };
 const h=e.resoudreManche4(p,[
  {joueur:4,pilier:'Argent',carte:'c4'},
  {joueur:1,pilier:'Spiritualité',carte:'c1'},
  {joueur:2,pilier:'Amour',carte:'c2'},
  {joueur:3,pilier:'Santé',carte:'c3'}
 ]);
 return {p,h};
}
{
 const {p,h}=fourPlayerCase({families:['Spiritualité','Amour','Amour','Spiritualité'],values:[10,20,30,40]});
 assert.equal(h.bonusAlliance?.points,20);assert.equal(h.bonusTrilogie,null);assert.equal(h.bonusAscension?.points,30);
 assert.equal(p.scores.eux,h.butin+50);assert.equal(h.sommetsBonus.length,4);
 assert.equal(e.totauxParPilier(p,'eux').Argent,h.butin+50);
 console.log('4 joueurs : Alliance et Ascension cumulées, points et historique corrects');
}
{
 const {p,h}=fourPlayerCase({families:['Spiritualité','Spiritualité','Spiritualité','Argent'],values:[10,20,30,40]});
 assert.equal(h.bonusAlliance,null);assert.equal(h.bonusTrilogie?.points,15);assert.equal(h.bonusAscension?.points,30);
 assert.equal(p.scores.eux,h.butin+45);assert.equal(e.totauxParPilier(p,'eux').Argent,h.butin+45);
 console.log('4 joueurs : Trilogie et Ascension cumulées, points et historique corrects');
}
{
 const {p,h}=fourPlayerCase({families:['Spiritualité','Amour','Santé','Santé'],values:[10,20,30,40]});
 assert.equal(h.bonusAlliance,null);assert.equal(h.bonusTrilogie,null);assert.equal(h.bonusAscension?.points,30);
 assert.equal(p.scores.eux,h.butin+30);assert.equal(h.sommetsBonus.length,4);
 assert.equal(e.totauxParPilier(p,'eux').Argent,h.butin+30);
 console.log('4 joueurs : Ascension déclenchée, points et historique corrects');
}
{
 const {p,h}=fourPlayerCase({families:['Spiritualité','Amour','Santé','Santé'],values:[30,20,10,40]});
 assert.equal(h.bonusAlliance,null);assert.equal(h.bonusTrilogie,null);assert.equal(h.bonusAscension,null);
 assert.equal(p.scores.eux,h.butin);
 console.log('4 joueurs : suite décroissante refusée');
}
{
 const {p,h}=fourPlayerCase({families:['Spiritualité','Amour','Santé','Santé'],values:[10,20,30,40],missing:true});
 assert.equal(h.bonusAlliance,null);assert.equal(h.bonusTrilogie,null);assert.equal(h.bonusAscension,null);
 assert.equal(h.sommetsBonus,null);assert.equal(p.scores.eux,h.butin);
 console.log('4 joueurs : absence d’un pilier, aucun bonus');
}

// Deterministic integration tests against the real two-player resolver (solo and online duel engine).
function twoPlayerCase({families,values,secondPillar='Spiritualité',donne=false}){
 const p={
  mode:'duel',initiative:1,manche:1,total:8,s1:0,s2:0,verdict:'classique',donne:donne?1:null,
  mains:{1:[{id:'two-c1',pilier:'Argent',pts:60}],2:[{id:'two-c2',pilier:secondPillar,pts:values[3]}]},
  pioche:[],jokers:{1:[],2:[]},bouclier:{1:null,2:null},
  plis:Object.fromEntries(P.map(x=>[x,[]])),piliersGagnes:{1:[],2:[]},bonusEquilibre:{1:false,2:false},
  historique:[],rnd:()=>0.5
 };
 for(let i=0;i<3;i++)p.plis[P[i]].push({id:'two-old-'+i,pilier:families[i],pts:values[i],gagnePar:1});
 const h=e.resoudreManche(p,{pilier1:'Argent',carte1:'two-c1',pilier2:secondPillar,carte2:'two-c2'});
 return {p,h};
}
{
 const {p,h}=twoPlayerCase({families:['Spiritualité','Amour','Amour','Spiritualité'],values:[10,30,20,50]});
 assert.equal(h.bonusAlliance?.points,20);assert.equal(h.bonusTrilogie,null);assert.equal(h.bonusAscension,null);
 assert.equal(p.s1,h.butin+20);assert.equal(h.sommetsBonus.length,4);
 assert.equal(e.totauxParPilier(p,1).Argent,h.butin+20);
 console.log('Duel à deux : Alliance déclenchée, points et historique corrects');
}
{
 const {p,h}=twoPlayerCase({families:['Spiritualité','Spiritualité','Amour','Spiritualité'],values:[10,30,20,50]});
 assert.equal(h.bonusAlliance,null);assert.equal(h.bonusTrilogie?.points,15);assert.equal(h.bonusAscension,null);
 assert.equal(p.s1,h.butin+15);assert.equal(e.totauxParPilier(p,1).Argent,h.butin+15);
 console.log('Duel à deux : Trilogie déclenchée, points et historique corrects');
}
{
 const {p,h}=twoPlayerCase({families:['Amour','Amour','Spiritualité','Santé'],values:[10,20,30,50],secondPillar:'Santé'});
 assert.equal(h.bonusAlliance,null);assert.equal(h.bonusTrilogie,null);assert.equal(h.bonusAscension?.points,30);
 assert.equal(h.bonusSuite,null);assert.equal(p.s1,h.butin+30);
 console.log('Duel à deux : Ascension déclenchée sans suite existante');
}
{
 const {p,h}=twoPlayerCase({families:['Amour','Amour','Spiritualité','Santé'],values:[10,20,30,40],secondPillar:'Santé'});
 assert.equal(h.bonusSuite?.points,40);assert.equal(h.bonusAscension,null);
 assert.equal(p.s1,h.butin+40);
 console.log('Duel à deux : Ascension ne double pas Quatre à la suite');
}
{
 const {p,h}=twoPlayerCase({families:['Spiritualité','Amour','Amour','Spiritualité'],values:[10,30,20,50],donne:true});
 assert.equal(h.bonusAlliance,null);assert.equal(h.bonusTrilogie,null);assert.equal(h.bonusAscension,null);
 assert.equal(h.sommetsBonus,null);assert.equal(p.s1,h.butin);
 console.log('Duel à deux : Donne du jour désactive les nouvelles combinaisons');
}
{
 const {p,h}=fourPlayerCase({families:['Spiritualité','Amour','Santé','Santé'],values:[10,20,30,40],donne:true});
 assert.equal(h.bonusAlliance,null);assert.equal(h.bonusTrilogie,null);assert.equal(h.bonusAscension,null);
 assert.equal(h.sommetsBonus,null);assert.equal(p.scores.eux,h.butin);
 console.log('Table à quatre : Donne du jour désactive les nouvelles combinaisons');
}

// Unit checks for the same pure combination helpers used by the solo resolver.
const sample=(pilier,pts)=>({pilier,pts});
assert.deepEqual(Array.from(e.famillesCombinaison([sample(P[0],10),sample(P[0],20),sample(P[1],30),sample(P[1],40)])),[2,2]);
assert.deepEqual(Array.from(e.famillesCombinaison([sample(P[0],10),sample(P[0],20),sample(P[0],30),sample(P[1],40)])),[3,1]);
assert.equal(e.famillesCombinaison([sample(P[0],10),sample(P[0],20),null,sample(P[1],40)]),null);
assert.equal(e.ascensionOrdonnee([sample(P[0],10),sample(P[1],20),sample(P[2],30),sample(P[3],50)]),true);
assert.equal(e.ascensionOrdonnee([sample(P[0],30),sample(P[1],20),sample(P[2],10),sample(P[3],40)]),false);
assert.deepEqual(Array.from(e.valeursSuite([sample(P[0],10),sample(P[1],20),sample(P[2],30),sample(P[3],40)])),[10,20,30,40]);

// UI wiring: the solo, local table-four and online celebration paths must include all three names.
const html=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
const client=fs.readFileSync(path.join(__dirname,'client.js'),'utf8');
for(const name of ['alliance','trilogie','ascension'])assert(html.includes("['"+name+"',manche.bonus"+name[0].toUpperCase()+name.slice(1)+"]"),'solo celebration missing '+name);
for(const name of ['Alliance','Trilogie','Ascension'])assert(client.includes("['"+name+"',h?.bonus"+name+"]"),'online celebration missing '+name);
assert(html.includes("P.mode==='table4'?'.rang'"),'table-four animation row missing');
assert(html.includes("dernier?.sommetsBonus?.[i]"),'table-four animation cards missing');
assert(html.includes("Alliance : +'+dernier.bonusAlliance.points"),'table-four verdict label missing');
console.log('Célébrations solo, table à quatre et duel : trois nouvelles combinaisons reliées');

// Verify permanent friends persist and call rejection never requests microphone permission.
{
 const source=fs.readFileSync(path.join(__dirname,'presence.js'),'utf8'), storage=new Map();
 const start=source.indexOf('const friendsKey='),end=source.indexOf('window.avRememberFriends=');
 const make=new Function('secret','read','write','data','let previous="";'+source.slice(start,end)+';return {friends,rememberFriends}');
 const read=k=>storage.get(k),write=(k,v)=>storage.set(k,v);
 const api=make('test',read,write,null);api.rememberFriends([{id:'bot-999',name:'Maya K.',virtual:true},{id:'a'.repeat(24),name:'Alice'}]);
 api.rememberFriends([{id:'bot-999',name:'Maya K.',virtual:true}]);
 const restored=make('test',read,write,null).friends();assert.equal(restored.length,2);assert.equal(restored[0].virtual,true);assert.equal(restored[0].id,'bot-999');
 const vm=require('node:vm'),elements=new Map(),node=()=>({classList:{toggle(){}},setAttribute(){},hidden:true});
 let micRequests=0,networkRequests=0;
 const win={addEventListener(){},RTCPeerConnection:function(){}};
 vm.runInNewContext(fs.readFileSync(path.join(__dirname,'voice.js'),'utf8'),{window:win,document:{getElementById(id){if(!elements.has(id))elements.set(id,node());return elements.get(id)},addEventListener(){}},navigator:{mediaDevices:{getUserMedia(){micRequests++;throw Error('unexpected microphone access')}}},fetch(){networkRequests++;throw Error('unexpected network')},clearTimeout(){},setTimeout(){return 1}});
 win.avVoice.sync({code:'TEST',seat:1,phase:'play',players:[{seat:1},{seat:2,virtual:true}]},{token:'test'},'https://test.invalid');
 elements.get('voice-online').onclick();assert.equal(elements.get('voice-status').textContent,'Ce joueur a désactivé les conversations audio');assert.equal(elements.get('voice-panel').hidden,false);assert.equal(micRequests,0);assert.equal(networkRequests,0);
 console.log('Permanent friends survive reload; blocked call is displayed without microphone or network');
}

// The online badge includes available and busy real users plus permanent profiles.
{
 const src=fs.readFileSync(path.join(__dirname,'presence.js'),'utf8'),a=src.indexOf('function badge()'),b=src.indexOf('\nif(!solo)',a);
 const count={textContent:'0'},button={querySelector:()=>count,dataset:{},setAttribute(){}};
 const scope={document:{querySelectorAll:()=>[button]},data:{connections:[{available:false},{available:true}],players:[{}],bots:Array(1000).fill({}),invites:[]},unavailable:false,expanded:false,pendingDuel:()=>null,invitationOpen:false};
 const run=new Function('scope','with(scope){'+src.slice(a,b)+';badge()}');run(scope);assert.equal(count.textContent,'1002');scope.data.bots.pop();run(scope);assert.equal(count.textContent,'1001');scope.unavailable=true;run(scope);assert.equal(count.textContent,'—');console.log('Online count includes real and permanent players and updates dynamically');
}

// Audio preferences: the server honors both participants, clears active signaling on opt-out,
 // and re-enabling restores normal real-player calls without touching game state.
{
 const {voiceForTests:voice}=require('./server.cjs'),a=create({size:2,name:'Appelant',audioEnabled:true}),r=rooms.get(a.code);
 join(r,{name:'Correspondant',audioEnabled:false});const [caller,recipient]=r.players,epoch='test-epoch-123';
 assert.equal(view(r,1).players[1].audioEnabled,false);
 assert.equal(voice(r,caller,{action:'status',audioEnabled:true}).blocked,true);
 assert.throws(()=>voice(r,caller,{action:'join',epoch}),/Ce joueur a désactivé les conversations audio/);
 assert.throws(()=>voice(r,recipient,{action:'join',epoch}),/Vous avez désactivé les conversations audio/);
 voice(r,recipient,{action:'status',audioEnabled:true});
 assert.equal(voice(r,caller,{action:'status'}).blocked,false);
 assert.deepEqual(voice(r,caller,{action:'join',epoch}),{ok:true});
 assert.deepEqual(voice(r,recipient,{action:'status'}).incoming,[1]);
 assert.deepEqual(voice(r,recipient,{action:'join',epoch:'other-epoch-123'}),{ok:true});
 assert.equal(r.voice.size,2);
 assert.deepEqual(voice(r,recipient,{action:'status',audioEnabled:false}).incoming,[]);
 assert.equal(r.voice.has(2),false);
 assert.throws(()=>voice(r,caller,{action:'poll',epoch}),/Ce joueur a désactivé les conversations audio/);
 assert.equal(r.voice.size,0);
 voice(r,recipient,{action:'status',audioEnabled:true});
 assert.deepEqual(voice(r,caller,{action:'join',epoch}),{ok:true});
 console.log('Real-player preference blocks incoming calls, ends ongoing calls and permits re-enabling');
}
{
 const vm=require('node:vm'), values=new Map(), localStorage={getItem:k=>values.get(k)??null,setItem:(k,v)=>values.set(k,v)},window={addEventListener(){},dispatchEvent(){}},document={addEventListener(){},querySelectorAll:()=>[]};
 const script=fs.readFileSync(path.join(__dirname,'..','av-audio-settings.js'),'utf8'),ctx={window,document,localStorage,Event:function(){}};
 vm.runInNewContext(script,ctx);assert.equal(window.AVAudioPreferences.enabled(),true);window.AVAudioPreferences.set(false);assert.equal(window.AVAudioPreferences.enabled(),false);
 vm.runInNewContext(script,ctx);assert.equal(window.AVAudioPreferences.enabled(),false);assert(window.AVAudioPreferences.picker().includes('Désactivées'));
 window.AVAudioPreferences.set(true);assert(window.AVAudioPreferences.picker().includes('checked'));
 console.log('Audio preference switch persists across page reloads');
}
{
 const vm=require('node:vm'),elements=new Map(),node=()=>({classList:{toggle(){}},setAttribute(){},hidden:true});let micRequests=0,allowed=true;
 const win={addEventListener(){},RTCPeerConnection:function(){},AVAudioPreferences:{enabled:()=>allowed}};
 vm.runInNewContext(fs.readFileSync(path.join(__dirname,'voice.js'),'utf8'),{window:win,document:{getElementById(id){if(!elements.has(id))elements.set(id,node());return elements.get(id)},addEventListener(){}},navigator:{mediaDevices:{getUserMedia(){micRequests++;throw Error('unexpected microphone access')}}},fetch(){throw Error('unexpected network')},clearTimeout(){},setTimeout(){return 1}});
 win.avVoice.sync({code:'TEST',seat:1,phase:'play',players:[{seat:1},{seat:2,virtual:false,audioEnabled:false}]},{token:'test'},'https://test.invalid');
 elements.get('voice-online').onclick();assert.equal(elements.get('voice-status').textContent,'Ce joueur a désactivé les conversations audio');assert.equal(micRequests,0);
 allowed=false;elements.get('voice-online').onclick();assert.equal(elements.get('voice-status').textContent,'Vous avez désactivé les conversations audio.');assert.equal(micRequests,0);
 console.log('Client blocks real-player and own opt-out without microphone access');
}

// Five-language UI: all cards, pillars, combinations, audio controls and live counters.
{
 const vm=require('node:vm'),values=new Map(),document={readyState:'loading',documentElement:{},head:{append(){}},createElement:()=>({}),addEventListener(){},createTreeWalker:()=>({nextNode:()=>false}),querySelectorAll:()=>[],dispatchEvent(){}};
 const window={addEventListener(){},speechSynthesis:{getVoices:()=>[{lang:'ar-SA',name:'Arabic'},{lang:'es-ES',name:'Spanish'},{lang:'zh-CN',name:'Chinese'}]}};
 const ctx={window,document,localStorage:{getItem:k=>values.get(k)??null,setItem:(k,v)=>values.set(k,v)},NodeFilter:{SHOW_TEXT:4},CustomEvent:function(){}};
 for(const file of ['av-language-pack.js','av-language.js','av-voice-language.js'])vm.runInNewContext(fs.readFileSync(path.join(__dirname,'..',file),'utf8'),ctx);
 const cards=Function('return '+html.match(/const CARTES = (\[[\s\S]*?\n\]);/)[1])();
 assert.equal(cards.length,32);
 for(const [lang,locale,card,counter] of [['ar','ar-SA','الثقة','1000 لاعب دائم متصل'],['es','es-ES','Confianza','1000 jugadores permanentes conectados'],['zh','zh-CN','信任','1000 位常驻玩家在线']]){
  window.AVLanguage.set(lang);assert.equal(window.AVLanguage.get(),lang);assert.equal(values.get('atoutvie-language'),lang);assert.equal(document.documentElement.lang,lang);assert(window.AVLanguage.picker().includes('value="'+lang+'" selected'));
  const tr=window.AVLanguage.translate;assert.equal(tr('Confiance'),card);assert.equal(tr('1000 joueurs permanents connectés'),counter);
  const names=cards.map(c=>tr(c[2]));assert.equal(new Set(names).size,32);
  assert(cards.every((c,i)=>names[i]!==c[2]&&tr(c[3])!==c[3]));
  for(const phrase of ['Spiritualité','Santé','Argent','Paramètres','Conversations audio','Mes amis (3)','Ce joueur a désactivé les conversations audio','Partie 1 · Pli 4/16','Carré de Vie','Alliance','Trilogie','Ascension','Bouclier'])assert.notEqual(tr(phrase),phrase);
  assert(tr('🟢 Mila vient de se connecter.').includes('Mila'));
  assert.equal(window.AVVoiceLanguage.locale(),locale);assert.equal(window.AVVoiceLanguage.voice().lang,locale);assert(window.AVVoiceLanguage.special('alliance'));
 }
 window.AVLanguage.set('fr');assert.equal(window.AVLanguage.translate('Spiritualité'),'Spiritualité');window.AVLanguage.set('en');assert.equal(window.AVLanguage.translate('Spiritualité'),'Spirituality');
 console.log('Five selectable languages: 32 unique card names and quotations in each new language, UI counters and local speech locales');
}

// Shared virtual roster: no simultaneous arrivals, stable identities and hard active cap.
{
 const {botScheduleForTests:schedule,botDirectoryForTests:directory,botSlotsForTests:slots,botEpochForTests:epoch}=require('./server.cjs');
 let previous=directory(epoch),names=new Set(previous.map(p=>p.name));
 assert.equal(previous.length,6);
 let last=-Infinity;
 for(let w=0;w<100;w++){
  let times=slots(w);assert.equal(times.length,4);
  for(const at of times){
   let ms=w*600000+at;assert(ms-last>=60000);last=ms;
   let before=directory(epoch+ms-1),after=directory(epoch+ms);
   assert(after.length>=6&&after.length<=30);
   assert.equal(Math.abs(after.length-before.length),1);
   const a=new Set(before.map(p=>p.id)),b=new Set(after.map(p=>p.id));
   assert.equal([...a].filter(x=>!b.has(x)).length+[...b].filter(x=>!a.has(x)).length,1);
   assert.deepEqual(after,directory(epoch+ms));
   after.forEach(p=>names.add(p.name));
  }
 }
 assert.equal(directory(epoch+3600000).length,30);
 assert(names.has('Mei Lin')&&names.has('Emily')&&names.has('Awa')&&names.has('Youssef')&&names.has('Jules'));
 console.log('Virtual roster: 6–30, four staggered slots/10 min, stable IDs, diverse names and one-at-a-time rotation');
}

{
 const src=fs.readFileSync(path.join(__dirname,'presence.js'),'utf8');
 const start=src.indexOf('function detectArrivals('),end=src.indexOf('\n}',start)+2;
 let clock=100000, queue=[];
 const api=new Function('Date','arrivalQueue','showNextArrival','let knownConnections=null,knownBots=null,lastBotSnapshot=0;'+src.slice(start,end)+';return detectArrivals')({now:()=>clock},queue,()=>{});
 const payload=ids=>({connections:[],bots:ids.map(id=>({id,virtual:true,name:id}))});
 api(payload(['a']));assert.equal(queue.length,0);
 clock+=5000;api(payload(['a','b']));assert.equal(queue.length,1);queue.length=0;
 clock+=120000;api(payload(['a','b','c','d']));assert.equal(queue.length,0);
 clock+=5000;api(payload(['a','b','c','d','e','f']));assert.equal(queue.length,0);
 console.log('Virtual notifications do not replay missed arrivals after reconnect');
}
