const assert=require('node:assert/strict'),{server,create,join,view,play,rooms}=require('./server.cjs');
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const a=create({size:2,verdict:'classique',name:'A'}),room=rooms.get(a.code),b=join(room,{name:'B'});
 while(room.phase!=='fin'){let j=view(room,1).turn,v=view(room,j);play(room,j,{...v.legal[0],version:v.version})}
 const match=view(room,1).series.match,base='http://127.0.0.1:'+server.address().port+'/rooms/'+a.code;
 const action=async(p,action)=>{let r=await fetch(base+'/series',{method:'POST',headers:{Authorization:'Bearer '+p.token,'Content-Type':'application/json'},body:JSON.stringify({action,match})});return {status:r.status,data:await r.json()}};
 assert.equal((await action(b,'accept')).status,409);
 assert.equal((await action(a,'replay')).data.series.requestedBy,1);
 assert.equal(view(room,2).series.requestedBy,1);assert.equal(room.phase,'fin');
 assert.equal((await action(a,'accept')).status,409);
 assert.equal((await action(b,'replay')).status,409);
 assert.equal((await action(b,'reject')).data.series.rejectedBy,2);assert.equal(room.phase,'fin');assert.equal(view(room,1).series.requestedBy,null);
 assert.equal((await action(b,'replay')).data.series.requestedBy,2);
 assert.equal((await action(a,'accept')).data.phase,'play');assert.equal(room.series.played,match);
 console.log('Duel: request, explicit rejection, reverse invitation and explicit acceptance passed');
})().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>server.close());
