/* Opt-in voice: WebRTC first; temporary HTTPS PCM relay on the existing server if direct ICE fails. */
window.avVoice=(()=>{
 const button=document.getElementById('voice-online'),panel=document.getElementById('voice-panel'),message=document.getElementById('voice-status'),leave=document.getElementById('voice-leave'),mic=document.getElementById('voice-mic');
 let context=null,active=null,pending=false,serial=0,incoming=[],watchTimer=null,watching=false,blockedNotice=false,blockedTimer=null;
 const quiet=v=>window.avOnlineSound?.voiceQuiet(v);
 const blockedMessage='Ce joueur a désactivé les conversations audio';
 const ownEnabled=()=>window.AVAudioPreferences?.enabled()!==false;
 const onlyPermanent=c=>{const others=(c?.players||[]).filter(p=>p.seat!==c.seat);return others.length>0&&others.every(p=>p.virtual)};
 const allBlocked=c=>{const others=(c?.players||[]).filter(p=>p.seat!==c.seat);return others.length>0&&others.every(p=>p.virtual||p.audioEnabled===false)};
 const ownBlockedMessage='Vous avez désactivé les conversations audio.';
 function label(t){message.textContent=t;panel.title=t;button.title=t;message.classList.toggle('av-voice-error',/refus|indisponible|interrompu|impossible|non pris|bloqué|conversations audio/i.test(t));}
 function paint(){
  button.hidden=!context||!!active||pending;button.textContent=!ownEnabled()?'🔇 Vocal':incoming.length?'🎙 Accepter l’appel':'🎙 Vocal';button.classList.toggle('av-voice-ringing',!active&&!pending&&incoming.length>0);button.setAttribute('aria-label',!ownEnabled()?'Conversations audio désactivées':incoming.length?'Accepter l’appel vocal':'Appeler');
  const enabled=!!active?.stream.getAudioTracks()[0]?.enabled;
  mic.hidden=!active;leave.hidden=!active&&!pending;
  mic.classList.toggle('is-muted',!enabled);mic.classList.toggle('is-connecting',!!active&&!active.mediaReady);mic.textContent=enabled?'🎙':'🔇';
  mic.setAttribute('aria-pressed',String(!enabled));mic.title=enabled?'Couper mon micro':'Réactiver mon micro';mic.setAttribute('aria-label',mic.title);
  if(active||pending)panel.hidden=false;

 }
 const valid=a=>active===a;
 async function fetchWithTimeout(url,options,ms){const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),ms);try{return await fetch(url,{...options,signal:controller.signal})}finally{clearTimeout(timer)}}
async function request(a,data){const r=await fetchWithTimeout(a.url,{method:'POST',headers:{Authorization:'Bearer '+a.token,'Content-Type':'application/json'},body:JSON.stringify({...data,epoch:a.epoch}),cache:'no-store'},8000);const d=await r.json();if(!r.ok)throw Object.assign(Error(d.error||'Vocal indisponible'),{status:r.status});return d}
 function closePeer(p){p.pc.close();p.audio.remove();clearTimeout(p.timeout)}
 function stop(notify=true){clearTimeout(blockedTimer);blockedNotice=false;serial++;pending=false;let a=active;active=null;if(a){clearTimeout(a.timer);clearTimeout(a.relayTimer);a.audioContext?.close().catch(()=>{});a.stream.getTracks().forEach(t=>t.stop());for(const p of a.peers.values())closePeer(p);if(notify)void request(a,{action:'leave'}).catch(()=>{})}incoming=[];quiet(false);panel.hidden=true;label('Micro désactivé.');paint()}
 function sync(s,session,api){const allowed=s&&session&&['lobby','play','balance','decisive'].includes(s.phase);const next=allowed?{room:s.code,seat:s.seat,players:s.players,token:session.token,url:api+'/rooms/'+encodeURIComponent(s.code)+'/voice'}:null;if(context&&(!next||next.room!==context.room||next.token!==context.token)){stop();panel.hidden=true}context=next;if(next&&active&&(!ownEnabled()||allBlocked(next))){stop();notice(ownEnabled()?blockedMessage:ownBlockedMessage)}if(!next){clearTimeout(watchTimer);incoming=[];}else if(!watchTimer&&!watching)void watch();paint()}
 async function watch(){clearTimeout(watchTimer);watchTimer=null;if(!context||watching)return;const c=context;watching=true;try{if(!active&&!pending&&!onlyPermanent(c)){const d=await request(c,{action:'status',audioEnabled:ownEnabled()});if(context?.room===c.room&&context?.token===c.token){if(d.players)context.players=context.players.map(p=>({...p,audioEnabled:d.players.find(x=>x.seat===p.seat)?.audioEnabled??p.audioEnabled}));}if(context?.room===c.room&&context?.token===c.token&&!active&&!pending&&!blockedNotice){incoming=ownEnabled()&&!d.blocked?d.incoming||[]:[];if(incoming.length)label('Appel vocal entrant — appuie sur le micro pour accepter.');else if(!panel.hidden)label('Micro désactivé.');paint()}}}catch{}finally{watching=false;if(context)watchTimer=setTimeout(watch,1200)}}
 function gathered(pc){if(pc.iceGatheringState==='complete')return Promise.resolve();return new Promise(resolve=>{let timer=setTimeout(done,4500);function done(){clearTimeout(timer);pc.removeEventListener('icegatheringstatechange',change);resolve()}function change(){if(pc.iceGatheringState==='complete')done()}pc.addEventListener('icegatheringstatechange',change)})}
 async function sendDescription(a,p){await gathered(p.pc);if(valid(a)&&a.peers.get(p.seat)===p)await request(a,{action:'signal',to:p.seat,targetEpoch:p.epoch,description:p.pc.localDescription.toJSON()})}
 function peer(a,info){
  const pc=new RTCPeerConnection({iceServers:[{urls:'stun:stun.l.google.com:19302'}]}),audio=document.createElement('audio');
  audio.autoplay=true;audio.playsInline=true;audio.setAttribute('playsinline','');audio.muted=false;audio.volume=1;audio.style.cssText='position:fixed;width:1px;height:1px;opacity:0;pointer-events:none';document.body.append(audio);
  const p={...info,pc,audio};a.peers.set(p.seat,p);
  for(const t of a.stream.getTracks())pc.addTrack(t,a.stream);
  pc.ontrack=e=>{p.receivedTrack=true;audio.srcObject=e.streams[0]||new MediaStream([e.track]);audio.play().catch(()=>{if(valid(a))p.needsPlay=true})};
  pc.onconnectionstatechange=()=>{if(valid(a)){paint();if(pc.connectionState==='failed')void askRelay(a)}};
  return p;
 }
 // A suspended iOS AudioContext is resumed directly from the call gesture.
 function audioContext(){const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;try{const c=new C();void c.resume().catch(()=>{});return c}catch{return null}}
 function askRelay(a){
  if(!valid(a)||a.relay||a.relayRequested||!a.audioContext)return;
  a.relayRequested=true;label('Connexion audio en cours…');
  return request(a,{action:'relay'}).then(()=>{if(valid(a))enableRelay(a)}).catch(()=>{a.relayRequested=false});
 }
 function enableRelay(a){
  if(!valid(a)||a.relay||!a.audioContext)return;
  a.relay=true;for(const p of a.peers.values())closePeer(p);a.peers.clear();
  const c=a.audioContext,source=c.createMediaStreamSource(a.stream),processor=c.createScriptProcessor(4096,1,1),zero=c.createGain();
  zero.gain.value=0;source.connect(processor);processor.connect(zero);zero.connect(c.destination);
  a.samples=[];a.playAt=new Map();
  // 16-kHz mono signed PCM. No microphone monitoring or disk storage.
  processor.onaudioprocess=e=>{
   if(!valid(a)||!a.relay||!a.stream.getAudioTracks()[0]?.enabled){a.samples=[];return}
   const x=e.inputBuffer.getChannelData(0),ratio=c.sampleRate/16000;
   for(let i=0;i<Math.floor(x.length/ratio);i++){
    let from=Math.floor(i*ratio),to=Math.max(from+1,Math.floor((i+1)*ratio)),sum=0;
    for(let k=from;k<to&&k<x.length;k++)sum+=x[k];
    a.samples.push(Math.max(-32768,Math.min(32767,Math.round(sum/(to-from)*32767))));
   }
   if(a.samples.length>6400)a.samples.splice(0,a.samples.length-6400);
  };
  function play(frame){
   const raw=atob(frame.pcm),len=Math.floor(raw.length/2);if(!len)return;
   const buf=c.createBuffer(1,len,16000),out=buf.getChannelData(0);
   for(let i=0;i<len;i++){let n=raw.charCodeAt(i*2)|(raw.charCodeAt(i*2+1)<<8);out[i]=(n>=32768?n-65536:n)/32768}
   const node=c.createBufferSource();node.buffer=buf;node.connect(c.destination);
   let at=Math.max(c.currentTime+.045,a.playAt.get(frame.from)||0);if(at>c.currentTime+.5)at=c.currentTime+.045;
   node.start(at);a.playAt.set(frame.from,at+buf.duration);
  }
  async function pump(){
   if(!valid(a)||!a.relay)return;
   let pcm=null;const enabled=a.stream.getAudioTracks()[0]?.enabled;
   if(enabled&&a.samples.length){let samples=a.samples.splice(0,4800),raw='';for(const n of samples)raw+=String.fromCharCode(n&255,(n>>8)&255);pcm=btoa(raw)}else a.samples=[];
   try{const d=await request(a,{action:'audio',pcm});if(!valid(a))return;for(const f of d.frames||[])play(f);if(d.peers){label('Vocal actif');a.mediaReady=true;paint()}}
   catch(e){if(valid(a)&&[401,403,409].includes(e.status)){stop(false);if(e.status===403)notice(ownEnabled()?blockedMessage:ownBlockedMessage);return}}
   finally{if(valid(a))a.relayTimer=setTimeout(pump,75)}
  }
  void pump();
 }
 async function poll(a){
  if(!valid(a))return;
  try{
   const d=await request(a,{action:'poll'});if(!valid(a))return;quiet(d.peers.length>0);if(d.peers.length&&!a.accepted){a.accepted=true;a.acceptedAt=Date.now();}if(d.relay)enableRelay(a);if(a.relay){paint();return;}if(a.acceptedAt&&Date.now()-a.acceptedAt>6500&&[...a.peers.values()].some(p=>p.pc.connectionState!=='connected'||p.needsPlay||!p.receivedTrack)){void askRelay(a);}
   for(const [seat,p] of a.peers)if(!d.peers.some(x=>x.seat===seat&&x.epoch===p.epoch)){closePeer(p);a.peers.delete(seat)}
   for(const info of d.peers)if(!a.peers.has(info.seat)){
    const p=peer(a,info);
    if(a.seat<info.seat){void (async()=>{await p.pc.setLocalDescription(await p.pc.createOffer());await sendDescription(a,p)})().catch(()=>{if(valid(a)&&a.peers.get(p.seat)===p){closePeer(p);a.peers.delete(p.seat)}})}
   }
   for(const sig of d.signals){if(!valid(a))return;const p=a.peers.get(sig.from);if(!p||p.epoch!==sig.epoch)continue;
    try{if(sig.description.type==='offer'&&a.seat>sig.from){await p.pc.setRemoteDescription(sig.description);await p.pc.setLocalDescription(await p.pc.createAnswer());await sendDescription(a,p)}else if(sig.description.type==='answer'&&p.pc.signalingState==='have-local-offer')await p.pc.setRemoteDescription(sig.description)}catch{}
   }
   if(valid(a)&&!a.relay){if(a.acceptedAt&&Date.now()-a.acceptedAt>9000){for(const p of a.peers.values()){if(p.pc.connectionState==='connected'&&p.pc.getStats)void p.pc.getStats().then(stats=>{if(!valid(a)||a.relay)return;let inbound=false;stats.forEach(r=>{if(r.type==='inbound-rtp'&&(r.kind==='audio'||r.mediaType==='audio')&&r.packetsReceived>0)inbound=true});if(!inbound)void askRelay(a)}).catch(()=>{});}}const ready=a.peers.size>0&&[...a.peers.values()].every(p=>p.pc.connectionState==='connected'&&!p.needsPlay);a.mediaReady=ready;label(ready?'Vocal actif':a.peers.size?'Connexion audio en cours…':'Appel en cours — en attente de l’acceptation.');paint()}
  }catch(e){if(valid(a)){if([401,403,409].includes(e.status)){stop(false);if(e.status===403)notice(ownEnabled()?blockedMessage:ownBlockedMessage);else label('Appel terminé.');return}if(e.status===404){stop(false);label('Serveur vocal non mis à jour. Réessaie après actualisation.');return}label('Vocal interrompu, nouvelle tentative…')}}
  finally{if(valid(a))a.timer=setTimeout(()=>poll(a),1800)}
 }
 function notice(text){blockedNotice=true;incoming=[];panel.hidden=false;label(text);paint();clearTimeout(blockedTimer);blockedTimer=setTimeout(()=>{if(blockedNotice){blockedNotice=false;panel.hidden=true;label('Micro désactivé.');paint()}},5000)}
 async function start(){
  if(!context||active||pending)return;
  if(!ownEnabled()){notice(ownBlockedMessage);return}
  if(allBlocked(context)){notice(blockedMessage);return}
  clearTimeout(blockedTimer);blockedNotice=false;
  if(!navigator.mediaDevices?.getUserMedia||!window.RTCPeerConnection){label('Vocal non pris en charge par cet appareil.');return}
  pending=true;paint();const n=++serial,c=context,ac=audioContext();quiet(false);label('Autorise le microphone…');
  try{const preflight=await request(c,{action:'status',audioEnabled:ownEnabled()});if(n!==serial||!context||context.room!==c.room||context.token!==c.token||!ownEnabled()){ac?.close().catch(()=>{});return}if(preflight.blocked){ac?.close().catch(()=>{});pending=false;notice(blockedMessage);return}const stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true},video:false});
   if(n!==serial||!context||context.room!==c.room||context.token!==c.token){stream.getTracks().forEach(t=>t.stop());ac?.close().catch(()=>{});return}
   void ac?.resume().catch(()=>{});for(const t of stream.getAudioTracks())t.enabled=true;const a={...c,stream,audioContext:ac,epoch:crypto.randomUUID(),peers:new Map()};active=a;incoming=[];try{await request(a,{action:'join'});if(!valid(a)){void request(a,{action:'leave'}).catch(()=>{});return}paint();void poll(a)}catch(e){if(valid(a)){stop(false);if(e.status===403)notice(ownEnabled()?blockedMessage:ownBlockedMessage);else{panel.hidden=false;label('Appel indisponible. Réessaie.')}}}
  }catch(e){ac?.close().catch(()=>{});if(n===serial){quiet(false);if(e.status===403)notice(ownEnabled()?blockedMessage:ownBlockedMessage);else label('Microphone ou appel indisponible.')}}finally{if(n===serial){pending=false;paint()}}
 }
 window.addEventListener('av-audio-preference-change',()=>{if(!ownEnabled())stop();if(context)void request(context,{action:'status',audioEnabled:ownEnabled()}).catch(()=>{});paint()});
 button.onclick=()=>{if(!active&&!pending){panel.hidden=false;void start()}};
 leave.onclick=()=>stop();
 mic.onclick=()=>{const t=active?.stream.getAudioTracks()[0];if(t){t.enabled=!t.enabled;if(!t.enabled&&active.samples)active.samples=[];}active?.audioContext?.resume().catch(()=>{});paint()};
 // Retry only blocked autoplay on the next normal player gesture, without a separate listen button.
 document.addEventListener('pointerdown',()=>{active?.audioContext?.resume().catch(()=>{});for(const p of active?.peers.values()||[])if(p.needsPlay){p.audio.play().then(()=>p.needsPlay=false).catch(()=>{})}},true);
 window.addEventListener('pagehide',()=>stop(true));
 paint();return {sync,stop};
})();
