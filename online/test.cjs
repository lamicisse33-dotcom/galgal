const assert=require('node:assert/strict');const {create,join,view,play,rooms}=require('./server.cjs');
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
