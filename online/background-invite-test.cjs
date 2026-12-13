const assert=require('node:assert/strict'),{server}=require('./server.cjs');
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const base='http://127.0.0.1:'+server.address().port,a='a'.repeat(64),b='b'.repeat(64);
 async function req(path,body,token){let r=await fetch(base+path,{method:body?'POST':'GET',headers:{'Content-Type':'application/json',...(token?{Authorization:'Bearer '+token}:{})},body:body?JSON.stringify(body):undefined});assert.ok(r.ok,await r.clone().text());return r.json()}
 await req('/presence',{secret:a,name:'A'});let target=(await req('/presence',{secret:b,name:'B'})).me;
 let session=await req('/rooms',{size:2,name:'A'}),inv=await req('/invite',{secret:a,target,room:session.code,token:session.token});
 assert.ok(inv.invite);assert.ok(inv.expiry>Date.now());
 let path='/rooms/'+session.code,waiting=await req(path,null,session.token);assert.equal(waiting.phase,'lobby');assert.equal(waiting.invitationReply.status,'pending');
 let incoming=await req('/presence',{secret:b,name:'B'});assert.equal(incoming.invites[0].id,inv.invite);
 await req('/invite/answer',{secret:b,invite:inv.invite,accept:false});assert.equal((await req(path,null,session.token)).invitationReply.status,'rejected');
 inv=await req('/invite',{secret:a,target,room:session.code,token:session.token});await req('/invite/answer',{secret:b,invite:inv.invite,accept:true});
 let accepted=await req(path,null,session.token);assert.equal(accepted.phase,'play');assert.equal(accepted.invitationReply.status,'accepted');
 console.log('Background invitations: reservation, reject, acceptance and authenticated game transition passed');
})().catch(e=>{console.error(e);process.exitCode=1}).finally(()=>server.close());
