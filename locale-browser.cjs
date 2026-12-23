const {chromium}=require('playwright');const assert=require('node:assert/strict');
const SDK='window.GamePix={events:{on(){}},lifecycle:{loading(){},loaded(){return Promise.resolve()},gameStart(){}},ads:{interstitial(){return Promise.resolve()}},multiplayer:{inviteParams:null,addJoinRoomListener(f){window.gpJoin=f},updateRoom(){},leftRoom(){}}}';
const lang=['en','fr','ar','zh','ko','ja'];const scripts={ar:/[\u0600-\u06ff]/,zh:/[\u3400-\u9fff]/,ko:/[\uac00-\ud7af]/,ja:/[\u3040-\u30ff\u3400-\u9fff]/};
(async()=>{const b=await chromium.launch({headless:true,args:['--no-sandbox']});try{
 async function pageFor(viewport,name){const p=await b.newPage({viewport});await p.addInitScript(n=>{localStorage.setItem('atoutvie_nom_joueur',n)},name);await p.route('**/*',r=>r.request().url().startsWith('https://integration.gamepix.com/')?r.fulfill({contentType:'application/javascript',body:SDK}):/^http:\/\/(127\.0\.0\.1|localhost):/.test(r.request().url())?r.continue():r.abort());return p}
 for(const viewport of [{width:1366,height:768},{width:390,height:844}]){
 const p=await pageFor(viewport,'QA Locale');let errors=[];p.on('pageerror',e=>errors.push(e.message));await p.goto('http://127.0.0.1:8080/');await p.waitForURL('**/accueil.html');assert.equal(await p.evaluate(()=>AVLanguage.get()),'en');
 for(const l of lang){await p.locator('[data-av-lang="'+l+'"]').click();await p.waitForFunction(l=>AVLanguage.get()===l,l);assert.equal(await p.locator('[data-av-lang="'+l+'"]').getAttribute('aria-pressed'),'true');if(scripts[l])assert(scripts[l].test(await p.locator('.solo-choice').innerText()));}
 await p.locator('[data-av-lang="ar"]').click();await p.locator('.solo-choice').click();await p.waitForFunction(()=>window.AVLanguage?.get()==='ar');
 await p.evaluate(()=>{PROFIL_ATOUT.nommer('QA Locale');neuf()});
 const intro=p.getByRole('button',{name:'العب',exact:true});if(await intro.count()&&await intro.first().isVisible())await intro.first().click();
 const original=await p.evaluate(()=>P.mains[1].map(c=>c.id+':'+c.pts));
 for(const l of lang){await p.evaluate(l=>AVLanguage.set(l),l);await p.waitForTimeout(80);const data=await p.evaluate(()=>({names:P.mains[1].map(c=>AVLanguage.translate(c.nom)),labels:[...document.querySelectorAll('.carte .n1')].map(n=>n.textContent.trim()),ids:P.mains[1].map(c=>c.id+':'+c.pts)}));assert.deepEqual(data.ids,original);assert(data.labels.length>0);for(const name of data.names)assert(data.labels.includes(name),l+' missing '+name);if(scripts[l])assert(data.names.every(n=>scripts[l].test(n)));if(l==='ar'){const pillars=await p.locator('.med[data-p]').evaluateAll(es=>es.map(e=>e.getAttribute('data-p-display')));assert(pillars.length===4&&pillars.every(x=>scripts.ar.test(x)),JSON.stringify(pillars));await p.screenshot({path:'locale-solo-'+viewport.width+'.png'});}
 }
 assert.deepEqual(errors,[]);console.log('HOME + SOLO language switches',viewport.width,'passed');await p.close();
 }
 const a=await pageFor({width:390,height:844},'QA Alice'),c=await pageFor({width:390,height:844},'QA Bob');
 await a.goto('http://127.0.0.1:8080/online.html?menu=1');await a.locator('#form button').click();await a.waitForFunction(()=>state?.phase==='lobby');
 const room=await a.evaluate(()=>code);await c.goto('http://127.0.0.1:8080/online.html?room='+room);await c.locator('#form button').click();
 for(const p of [a,c])await p.waitForFunction(()=>state?.phase==='play');
 for(const l of lang){await a.evaluate(l=>AVLanguage.set(l),l);await a.waitForTimeout(80);const q=await a.evaluate(()=>({hand:state.hand.map(c=>AVLanguage.translate(c.nom)),rendered:[...document.querySelectorAll('.carte .n1')].map(n=>n.textContent.trim())}));assert(q.hand.length);for(const k of q.hand)assert(q.rendered.includes(k),l+' missing '+k);if(scripts[l])assert(q.hand.every(n=>scripts[l].test(n)));if(l==='ar'){assert(scripts.ar.test(await a.locator('.hand-label').innerText()));await a.screenshot({path:'locale-duel-ar.png'});}}
 console.log('DUEL six language switches passed');
 }finally{await b.close()}})().catch(e=>{console.error(e);process.exit(1)});
