const assert=require('node:assert/strict');
const {server,rooms}=require('./server.cjs');
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const base='http://127.0.0.1:'+server.address().port;
 async function req(path,token,body){const r=await fetch(base+path,{method:'POST',headers:{Authorization:'Bearer '+(token||''),'Content-Type':'application/json'},body:JSON.stringify(body)});return {status:r.status,data:await r.json()}}
 const a=(await req('/rooms',null,{size:4,name:'A'})).data,room='/rooms/'+a.code,b=(await req(room+'/join',null,{name:'B'})).data,c=(await req(room+'/join',null,{name:'C'})).data;
 const voice=(p,action,extra={})=>req(room+'/voice',p.token,{action,epoch:'epoch-test-'+p.seat,...extra});
 assert.equal((await voice(a,'poll')).data.peers.length,0);
 assert.equal((await voice(b,'poll')).data.peers.length,1);
 assert.equal((await voice(c,'poll')).data.peers.length,2);
 const sig={to:b.seat,targetEpoch:'epoch-test-2',description:{type:'offer',sdp:'test'}};
 assert.equal((await voice(a,'signal',sig)).status,200);
 assert.equal((await voice(c,'poll')).data.signals.length,0);
 assert.deepEqual((await voice(b,'poll')).data.signals,[{from:1,epoch:'epoch-test-1',description:sig.description}]);
 assert.equal((await voice(b,'poll')).data.signals.length,0);
 assert.equal((await req(room+'/voice','wrong',{action:'poll',epoch:'epoch-test-4'})).status,401);
 assert.equal((await voice(b,'leave')).status,200);
 assert.equal((await voice(a,'signal',sig)).status,409);
 rooms.get(a.code).phase='fin';
 assert.equal((await voice(a,'poll')).status,409);
 console.log('Voice: opt-in, authentication, directed signals, leave and end verified');
})().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>server.close());
