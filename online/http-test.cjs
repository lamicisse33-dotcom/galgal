const {execFileSync}=require('node:child_process'),assert=require('node:assert/strict');
const base=process.env.API||'https://atoutvie-multijoueur.onrender.com';
function req(path,token,body){let a=['-fsS','--max-time','20','-H','Origin: https://atoutvie.khalam.app'];if(token)a.push('-H','Authorization: Bearer '+token);if(body)a.push('-H','Content-Type: application/json','-d',JSON.stringify(body));a.push(base+path);return JSON.parse(execFileSync('curl',a,{encoding:'utf8'}))}
let a=req('/rooms',null,{size:4,name:'Test A'}),url='/rooms/'+a.code,players=[a];for(let i=1;i<4;i++)players.push(req(url+'/join',null,{name:'Test '+i}));
for(let i=0;i<4;i++){let v=req(url,players[i].token);assert.equal(v.seat,i+1);assert.equal(v.hand.length,8);assert(!('mains'in v));assert(v.players.length===4)}
let v=req(url,players[0].token);for(let i=0;i<4;i++){let t=v.turn,token=players[t-1].token;v=req(url,token);let m=v.legal[0];v=req(url+'/play',token,{...m,version:v.version});assert(v.moves.every(x=>!('card'in x)))}
assert.equal(v.history.length,1);console.log('4 clients HTTP : invitation, mains privées, pli synchronisé');
