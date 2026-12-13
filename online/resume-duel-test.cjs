const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const src=fs.readFileSync(__dirname+'/resume-duel.js','utf8');
async function run(phase,options={}){
 const data=new Map([['av_online_active','ABCD'],['av_online_ABCD',JSON.stringify({code:'ABCD',token:'test'})],['av_resume_duel','ABCD']]);if(options.pending)data.set('av_pending_duel_invitation',JSON.stringify({session:{code:'ABCD'}}));
 let redirected=null,calls=0;const doc={hidden:false,createElement:()=>({style:{},setAttribute(){},remove(){}}),documentElement:{append(){}},addEventListener(){}};
 vm.runInNewContext(src,{document:doc,window:{addEventListener(){}},location:{hostname:'localhost',replace:v=>redirected=v},localStorage:{getItem:k=>data.get(k),removeItem:k=>data.delete(k)},AbortSignal,fetch:async()=>{calls++;if(options.offline)throw Error('offline');return {ok:!options.status,status:options.status||200,json:async()=>({phase})}}});
 await new Promise(r=>setImmediate(r));return {redirected,calls,data};
}
(async()=>{for(const phase of ['play','balance','decisive'])assert.match((await run(phase)).redirected,/room=ABCD&resume=1/);for(const phase of ['lobby','fin','abandoned'])assert.equal((await run(phase)).redirected,null);assert.equal((await run('play',{pending:true})).calls,0);assert.match((await run('play',{offline:true})).redirected,/resume=1/);assert.equal((await run('play',{status:404})).data.has('av_online_active'),false);console.log('Startup resume: active duel, no lobby hijack, offline retry, expired session verified')})().catch(e=>{console.error(e);process.exitCode=1});
