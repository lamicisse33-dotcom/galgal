'use strict';
process.env.NODE_ENV='test';
const assert=require('node:assert/strict');
const {create,join,rooms,play,engineForTests:e,chooseBotForTests:bot,legalForTests:legal,currentForTests:current}=require('../online/server.cjs');
let games=0,checks=0,late=0;
for(const size of [2,4]) for(const verdict of ['piliers','classique']) for(let seed=0;seed<36;seed++){
 Math.random=e.tirage(300000+seed);
 const {code}=create({size,verdict,name:'A'}),r=rooms.get(code);
 try{
  for(let n=2;n<=size;n++)join(r,{name:'J'+n});
  r.p=size===2?e.nouvellePartie({manches:verdict==='piliers'?16:10,verdict,rnd:e.tirage(45600+seed)}):e.nouvelleTable4({verdict,rnd:e.tirage(45600+seed)});
  r.players.forEach(p=>p.level=1+(p.seat+seed)%4);
  let steps=0;
  while(r.phase!=='fin'){
   assert(++steps<160);const j=current(r),p=r.p,choices=legal(r,j);assert(choices.length);
   const before=JSON.stringify(p),random=p.rnd,level=r.players[j-1].level;let m;
   if(r.phase==='play'&&level>=3){
    const realHands=p.mains,realJokers=p.jokers,realDeck=p.pioche;
    const opaque=o=>new Proxy(o,{get(target,key){if(String(key)!==String(j))throw Error('private seat accessed: '+String(key));return target[key]}});
    p.mains=opaque(realHands);p.jokers=opaque(realJokers);
    Object.defineProperty(p,'pioche',{configurable:true,get(){throw Error('private deck accessed')}});
    p.rnd=()=>{throw Error('real RNG accessed')};
    try{m=bot(r,j);checks++;if(size===2&&level===4&&p.total-p.manche+1<=4)late++;}
    finally{p.mains=realHands;p.jokers=realJokers;Object.defineProperty(p,'pioche',{configurable:true,writable:true,enumerable:true,value:realDeck});p.rnd=random;}
   }else m=bot(r,j);
   assert.equal(JSON.stringify(p),before,'AI changed live game state');
   assert(choices.some(x=>x.card===m.card&&x.pilier===m.pilier&&!!x.defi===!!m.defi),'illegal move');
   play(r,j,m);
  }
  games++;
 }finally{rooms.delete(code);}
}
assert(late>0);console.log(games+' complete games, '+checks+' hidden-information checks, '+late+' expert endgame decisions');
