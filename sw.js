/* ATOUT VIE — KHALAM. Offline-first shell, network-first navigation. */
const VERSION="atout-vie-v114-permanent-cadence";
const CORE=["./a-propos-ar.html","./a-propos-zh.html","./a-propos-ko.html","./a-propos-ja.html","./av-wins.js?v=1","./av-audio-settings.js?v=1","./av-voice-language.js?v=4","./av-language-pack.js?v=2","./av-language.js?v=5","./av-doc-language.js?v=1","./a-propos-en.html","./fiche-technique-en.html","./online/victory-celebration.js?v=2","./online/resume-duel.js?v=1","./online/joker-cinema.js?v=3","./online/replay-table.js?v=4","./online/replay-table.css?v=4","./pwa.js?v=2","./online/balance-cinema.css?v=1","./online/balance-cinema.js?v=1","./online/cardbacks.css?v=3","./online/cardbacks.js?v=6","./online/backs/bordeaux.webp","./online/backs/ivoire.webp","./online/backs/bleu.webp","./online/backs/bordeaux-classique.webp","./online/backs/ivoire-classique.webp","./online/backs/bleu-classique.webp","./online/backs/violet-imperial.webp","./online/backs/emeraude-royale.webp","./online/backs/obsidienne-rubis.webp","./index.html","./accueil.html","./online.html","./a-propos.html","./comment-jouer.html","./comment-jouer-en.html","./comment-jouer-ar.html","./fiche-technique.html","./online/cards.css","./online/cards.css?v=28","./online/client.js?v=89","./online/voice.js?v=8","./solo-voice.js?v=7","./online/balance.js?v=2","./online/sound.js?v=13","./av-adaptive-music.js?v=1","./online/presence.js?v=21","./online/viewport-lock.js?v=2","./balance-finale-3d.js?v=1","./manifest.json","./icon-192.png","./icon-512.png","./apple-touch-icon.png","./icon-maskable-512.png","./qr-atoutvie.svg",...["accord","balance-tension","couleur-amo","couleur-arg","couleur-san","couleur-spi","equilibre"].map(n=>"./sons-combinaisons/"+n+".mp3")];
CORE.push(...["couleur-spi","couleur-amo","couleur-san","couleur-arg","equilibre","accord","convergence","suite-ordre","suite-desordre","carre","razzia","dernier-defi","balance"].map(n=>"./sons-combinaisons/annonces/"+n+".mp3?v=70"));
const MUSIC=["calm","motion","tension","finale"].map(n=>new URL("./assets/music/av-"+n+".mp3",self.location.href).href);
const FONT="https://fonts.googleapis.com/css2?family=Cinzel:wght@700;900&family=Crimson+Text:ital@0;1&display=swap";
const canonical=u=>new URL(u.pathname==="/"?"./index.html":u.pathname,self.location.href).href;
const href=p=>new URL(p,self.location.href).href;
self.addEventListener("message",e=>{if(e.data?.type==="SKIP_WAITING")self.skipWaiting()});
self.addEventListener("install",e=>e.waitUntil((async()=>{
 const c=await caches.open(VERSION);
 await Promise.all(CORE.map(async p=>{let url=href(p),r=await fetch(url,{cache:"reload"});if(!r.ok)throw Error("Offline asset unavailable: "+p);await c.put(url,r)}));
 // External cosmetics/audio are optional: a third-party outage cannot block play.
 await Promise.allSettled([...MUSIC,FONT].map(async url=>{let r;try{r=await network(url,3500,{mode:"cors"})}catch{r=await network(url,3500,{mode:"no-cors"})}if(r.ok||r.type==="opaque")await c.put(url,r)}));
})()));
self.addEventListener("activate",e=>e.waitUntil((async()=>{for(let k of await caches.keys())if(k.startsWith("atout-vie-")&&k!==VERSION)await caches.delete(k);await self.clients.claim()})()));
async function network(req,ms=4500,init={}){let ac=new AbortController(),t=setTimeout(()=>ac.abort(),ms);try{return await fetch(req,{...init,signal:ac.signal})}finally{clearTimeout(t)}}
async function partial(req,res){let range=req.headers.get("range");if(!range||!res||res.type==="opaque")return res;let m=/^bytes=(\d*)-(\d*)$/.exec(range);if(!m)return res;let a=await res.arrayBuffer(),len=a.byteLength,start=m[1]?Number(m[1]):Math.max(0,len-Number(m[2])),end=m[1]&&m[2]?Math.min(len-1,Number(m[2])):len-1;if(start>=len||end<start)return new Response(null,{status:416,headers:{"Content-Range":"bytes */"+len}});return new Response(a.slice(start,end+1),{status:206,headers:{"Content-Type":res.headers.get("Content-Type")||"audio/mpeg","Content-Range":"bytes "+start+"-"+end+"/"+len,"Content-Length":String(end-start+1),"Accept-Ranges":"bytes"}})}
self.addEventListener("fetch",e=>{
 const req=e.request,u=new URL(req.url),same=u.origin===self.location.origin,external=MUSIC.includes(u.href)||u.href===FONT||u.origin==="https://fonts.gstatic.com";
 if(req.method!=="GET"||(!same&&!external)||u.pathname==="/balance-finale-test.html")return;
 const nav=same&&(req.mode==="navigate"||(req.headers.get("accept")||"").includes("text/html"));
 if(nav){e.respondWith((async()=>{let c=await caches.open(VERSION),key=canonical(u);try{let r=await network(req);if(r.ok){await c.put(key,r.clone());return r}if(r.status<500)return r}catch{}return await c.match(key)||await c.match(href("./accueil.html"))||new Response("Ouvre ATOUT VIE une première fois avec Internet.",{status:503})})());return}
 e.respondWith((async()=>{let c=await caches.open(VERSION),cached=await c.match(req.url);if(!cached&&same&&!u.search)cached=await c.match(canonical(u));if(cached){if(req.headers.has("range")&&cached.type==="opaque"){try{return await network(req)}catch{return cached}}return partial(req,cached)}
 try{let r=await network(req,8000);if((r.ok&&r.status!==206)||r.type==="opaque")await c.put(req.url,r.clone());return r}catch{return new Response("",{status:503})}
 })());
});
