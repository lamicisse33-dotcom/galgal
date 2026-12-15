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

// Friend identity, invitation and real-player-only checks.
{const {presence,invitePlayer,answerInvite,roomFriends}=require('./server.cjs');const a='a'.repeat(64),b='b'.repeat(64),pa=presence({secret:a,name:'Alice'}),pb=presence({secret:b,name:'Bob'});const r=create({size:2,name:'Alice',secret:a});const i=invitePlayer({secret:a,target:pb.me,room:r.code,token:r.token});assert.deepEqual(i.friend,{id:pb.me,name:'Bob'});assert.equal(presence({secret:b,name:'Bob'}).invites[0].fromId,pa.me);const j=answerInvite({secret:b,invite:i.invite,accept:true});assert.deepEqual(j.friend,{id:pa.me,name:'Alice'});assert.deepEqual(roomFriends(rooms.get(r.code),1),[{id:pb.me,name:'Bob'}]);assert.deepEqual(roomFriends(rooms.get(r.code),2),[{id:pa.me,name:'Alice'}]);const r2=create({size:2,name:'Alice',secret:a});join(rooms.get(r2.code),{name:'Bob',secret:b});assert.deepEqual(roomFriends(rooms.get(r2.code),1),[{id:pb.me,name:'Bob'}]);assert.deepEqual(roomFriends(rooms.get(r2.code),2),[{id:pa.me,name:'Alice'}]);const r3=create({size:2,name:'Alice',secret:a});const bot=invitePlayer({secret:a,target:'bot-0',room:r3.code,token:r3.token});assert.equal(bot.virtual,true);assert.equal(bot.friend,undefined);assert.deepEqual(roomFriends(rooms.get(r3.code),1),[]);console.log('Friend identity, invitation, join code and bot exclusion OK');}
