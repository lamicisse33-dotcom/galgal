const assert=require('node:assert/strict');
const {create,join,rooms,attendance,checkAttendance,view,play}=require('./server.cjs');
function setup(){const a=create({name:'A',size:2}),r=rooms.get(a.code);join(r,{name:'B'});return r}
let r=setup(),[a,b]=r.players,t=Date.now(),before=JSON.stringify(r.p);
attendance(r,b,true,t);assert.deepEqual(r.waitingFor,[2]);assert.equal(view(r,1).legal.length,0);assert.throws(()=>play(r,1,{}),/attente/);
attendance(r,a,false,t+500000);attendance(r,b,false,t+500000);assert.equal(r.phase,'play');assert.deepEqual(r.waitingFor,[]);assert.equal(JSON.stringify(r.p),before);
r=setup();[a,b]=r.players;t=Date.now();attendance(r,b,true,t);a.seen=t+599999;checkAttendance(r,t+599999);assert.equal(r.phase,'play');a.seen=t+600000;checkAttendance(r,t+600000);assert.equal(r.phase,'abandoned');assert.equal(r.series.reason,'timeout');
r=setup();[a,b]=r.players;t=Date.now();a.seen=t+16000;checkAttendance(r,t+16000);assert.deepEqual(r.waitingFor,[2]);
console.log('Attendance: immediate suspension, preserved game, resume, ten-minute expiry and lost heartbeat passed');
