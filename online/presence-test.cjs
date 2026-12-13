const assert=require('node:assert/strict'),{server}=require('./server.cjs');
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const url='http://127.0.0.1:'+server.address().port+'/presence';
 async function presence(secret,name,busy=false){let r=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({secret,name,busy})});assert.equal(r.status,200);return r.json()}
 const a='a'.repeat(64),b='b'.repeat(64);
 assert.equal((await presence(a,'A')).connections.length,0);
 await presence(b,'B');let first=(await presence(a,'A')).connections;assert.equal(first.length,1);assert.equal(first[0].name,'B');assert.equal(first[0].available,true);
 await presence(b,'B',true);let busy=(await presence(a,'A'));assert.equal(busy.connections[0].connectedAt,first[0].connectedAt);assert.equal(busy.connections[0].available,false);assert.equal(busy.players.length,0);
 await presence(b,'B');let again=await presence(a,'A');assert.equal(again.connections[0].connectedAt,first[0].connectedAt);assert.equal(again.players.length,1);assert.equal(again.connections.length,1);assert.ok(again.bots.length>0);
 console.log('Presence: real human arrival, stable heartbeat identity, availability and bots exclusion verified');
})().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>server.close());
