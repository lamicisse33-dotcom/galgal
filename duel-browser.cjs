const {chromium}=require('playwright'),assert=require('node:assert/strict');
const SDK='window.GamePix={events:{on(){}},lifecycle:{loading(){},loaded(){return Promise.resolve()},gameStart(){}},ads:{interstitial(){return Promise.resolve()}},multiplayer:{inviteParams:null,addJoinRoomListener(f){window.gpJoin=f},updateRoom(){},leftRoom(){}}}';
const url='http://127.0.0.1:8080/';
const snapshot=p=>p.evaluate(()=>state&&({seat:state.seat,phase:state.phase,round:state.round,total:state.total,turn:state.turn,version:state.version,history:state.history.length,moves:state.moves.length,legal:state.legal,can:canPlay(),reveal:!!reveal,series:state.series,result:state.result,waiting:state.waitingFor,pausedBy:state.pausedBy,hand:state.hand.map(c=>c.id),totals:state.totals}));
(async()=>{const browser=await chromium.launch({headless:true,args:['--no-sandbox']});const errors=[],failed=[];try{
 async function make(name,viewport,mobile=false){const ctx=await browser.newContext({viewport,isMobile:mobile,hasTouch:mobile,reducedMotion:'reduce'});const p=await ctx.newPage();p.on('pageerror',e=>errors.push(name+': '+e.message));p.on('response',r=>{if(r.status()>=400&&/\/rooms(?:\/|$)/.test(r.url()))failed.push(name+' '+r.status()+' '+r.url())});await p.addInitScript(n=>localStorage.setItem('atoutvie_nom_joueur',n),name);await p.route('**/*',r=>r.request().url().startsWith('https://integration.gamepix.com/')?r.fulfill({contentType:'application/javascript',body:SDK}):/^http:\/\/(127\.0\.0\.1|localhost):/.test(r.request().url())?r.continue():r.abort());return p}
 const a=await make('QA ordinateur',{width:1366,height:768}),b=await make('QA mobile',{width:390,height:844},true);
 await a.goto(url+'online.html?menu=1');await a.locator('#form button').click();await a.waitForFunction(()=>state?.phase==='lobby');
 const room=await a.evaluate(()=>code);await b.goto(url+'online.html?room='+room);await b.locator('#form button').click();
 for(const p of [a,b])await p.waitForFunction(()=>state?.phase==='play',{},{timeout:25000});
 console.log('ROOM JOINED',room, 'desktop and mobile independent browser contexts');
 // Test real UI pause and resumption before any move.
 await a.locator('#pause-game').click();await a.waitForFunction(()=>state?.pausedBy===state?.seat);await b.waitForFunction(()=>!!state?.pausedBy);
 assert.equal((await snapshot(b)).can,false);await a.locator('#resume-play').click();await a.waitForFunction(()=>!state?.pausedBy);await b.waitForFunction(()=>!state?.pausedBy);console.log('PAUSE/RESUME synchronized');
 let clicks=0,phases=new Set(),reloaded=false,activatedJoker=false;
 async function playMatch(match){
   let moves=0,deadline=Date.now()+260000;
   while(Date.now()<deadline){
     const aa=await snapshot(a),bb=await snapshot(b);
     if(aa?.phase==='fin'&&bb?.phase==='fin'){
       await Promise.all([a,b].map(p=>p.locator('.result-panel').waitFor({timeout:45000})));
       const x=await snapshot(a),y=await snapshot(b);assert.deepEqual(x.result,y.result);assert.deepEqual(x.totals,y.totals);assert.deepEqual(x.series.wins,y.series.wins);assert.equal(x.history,y.history);
       console.log('MATCH COMPLETE',match,'tricks',x.history,'winner',x.result.gagnant,'score',JSON.stringify(x.totals),'moves',moves,'phases',Array.from(phases).join(','));
       await a.screenshot({path:'duel-result-desktop-'+match+'.png'});await b.screenshot({path:'duel-result-mobile-'+match+'.png'});
       return x;
     }
     if(!reloaded&&match===1&&aa?.history>=3&&bb?.history>=3&&!aa.reveal&&!bb.reveal){
       await b.reload();await b.waitForFunction(()=>state?.phase==='play'||state?.phase==='balance'||state?.phase==='decisive'||state?.phase==='fin',{},{timeout:25000});await b.waitForFunction(()=>!state?.waitingFor?.length,{},{timeout:25000});reloaded=true;console.log('RECONNECTED mobile reload', (await snapshot(b)).history,'tricks');continue;
     }
     if(!aa||!bb||aa.version!==bb.version||aa.reveal||bb.reveal){await new Promise(r=>setTimeout(r,130));continue}
     let p=aa.can?a:bb.can?b:null;if(!p){await new Promise(r=>setTimeout(r,130));continue}
     const s=p===a?aa:bb;phases.add(s.phase);
     const normal=s.legal.filter(x=>!x.defi&&x.card!=='fantome'),mv=normal[0]||s.legal[0];assert(mv,'no legal move');
     if(s.phase==='balance'){
       const idx=s.hand.indexOf(mv.card);assert(idx>=0);await p.locator('[data-bal-card="'+idx+'"]').click({timeout:10000});
     }else{
       if(!activatedJoker&&match===1&&s.history>=1){
         const j=p.locator('[data-joker]:not([data-joker="j5"]):not([disabled])').first();
         if(await j.count()){await j.click({timeout:10000});activatedJoker=true;console.log('JOKER activated in actual UI')}
       }
       if(mv.card==='fantome'){await p.locator('[data-joker="j5"]').click({timeout:10000})}
       else await p.locator('[data-card="'+mv.card+'"]').click({timeout:10000});
       const selected=await p.evaluate(()=>selectedPillar);
       if(selected!==mv.pilier)await p.locator('[data-pillar="'+mv.pilier+'"]').click({timeout:10000});
       await p.locator('#confirm').click({timeout:10000});
     }
     await p.waitForFunction(v=>state?.version>v,s.version,{timeout:25000});
     clicks++;moves++;
     if(moves%8===0)console.log('PROGRESS match',match,'played',moves,'round',s.round,'phase',s.phase);
     if(clicks===8){await a.screenshot({path:'duel-play-desktop.png'});await b.screenshot({path:'duel-play-mobile.png'});}
   }
   throw Error('Match timeout '+JSON.stringify([await snapshot(a),await snapshot(b)]));
 }
 const one=await playMatch(1);
 assert(one.history>0);assert(reloaded);assert(activatedJoker);
 // Start the second match via native replay request and accept buttons.
 await a.locator('#replay-match').click({timeout:10000});await b.locator('#rematch-accept').click({timeout:15000});
 for(const p of [a,b])await p.waitForFunction(()=>state?.phase==='play'&&state?.series?.match===2,{},{timeout:25000});
 console.log('REMATCH ACCEPTED');
 const two=await playMatch(2);assert.equal(two.series.played,2);assert.equal(two.series.target,2);assert.equal(errors.length,0,JSON.stringify(errors));assert.equal(failed.length,0,JSON.stringify(failed));console.log('DUEL COMPLETE SERIES 2/2; UI moves',clicks,'; no JavaScript errors or failed room requests');
 }finally{await browser.close()}})().catch(e=>{console.error(e);process.exit(1)});
