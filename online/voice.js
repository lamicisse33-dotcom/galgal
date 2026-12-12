/* Opt-in room voice: direct encrypted WebRTC, no recording or paid relay. */
window.avVoice=(()=>{
 const button=document.getElementById('voice-online'),panel=document.getElementById('voice-panel'),message=document.getElementById('voice-status'),list=document.getElementById('voice-peers'),mic=document.getElementById('voice-mic');
 let context=null,active=null,pending=false,serial=0;
 const quiet=v=>window.avOnlineSound?.voiceQuiet(v);
 function meter(a,stream){try{const ctx=a.audioCtx||(a.audioCtx=new (window.AudioContext||window.webkitAudioContext)());void ctx.resume();const node=ctx.createMediaStreamSource(stream),an=ctx.createAnalyser();an.fftSize=512;node.connect(an);const buf=new Float32Array(an.fftSize);return {node,an,buf}}catch{return null}}
 function loud(m){if(!m)return false;m.an.getFloatTimeDomainData(m.buf);let n=0;for(const x of m.buf)n+=x*x;return Math.sqrt(n/m.buf.length)>.018}
 function monitor(a){a.local=meter(a,a.stream);a.vad=setInterval(()=>{if(!valid(a))return;const talking=(a.stream.getAudioTracks()[0]?.enabled&&loud(a.local))||[...a.peers.values()].some(p=>!p.audio.muted&&loud(p.meter));if(talking)a.lastSpeech=Date.now();quiet(talking||Date.now()-(a.lastSpeech||0)<1200)},100)}
 function label(t){message.textContent=t}
 function paint(){
  button.hidden=!context;button.textContent=active?'🎙 Vocal actif':'🎙 Vocal';button.setAttribute('aria-expanded',String(!panel.hidden));document.getElementById('voice-join').disabled=!!active||pending;
  mic.textContent=active?.stream.getAudioTracks()[0]?.enabled?'Couper mon micro':'Réactiver mon micro';mic.hidden=!active;
  list.replaceChildren();
  if(active)for(const p of active.peers.values()){
   const row=document.createElement('button'),name=context?.players.find(x=>x.seat===p.seat)?.name||'Joueur '+p.seat;
   row.type='button';row.textContent=name+' · '+(p.audio.muted?'🔇 Muet':p.pc.connectionState==='connected'?'🔊 Écoute':'Connexion…');
   row.onclick=()=>{p.audio.muted=!p.audio.muted;paint()};list.append(row);
  }
 }
 const valid=a=>active===a;
 async function request(a,data){const r=await fetch(a.url,{method:'POST',headers:{Authorization:'Bearer '+a.token,'Content-Type':'application/json'},body:JSON.stringify({...data,epoch:a.epoch}),cache:'no-store',signal:AbortSignal.timeout(8000)});if(!r.ok)throw Object.assign(Error('Vocal indisponible'),{status:r.status});return r.json()}
 function closePeer(p){p.pc.close();p.audio.remove();p.meter?.node.disconnect();clearTimeout(p.timeout)}
 function stop(notify=true){serial++;pending=false;let a=active;active=null;if(a){clearTimeout(a.timer);clearInterval(a.vad);a.audioCtx?.close().catch(()=>{});a.stream.getTracks().forEach(t=>t.stop());for(const p of a.peers.values())closePeer(p);if(notify)void request(a,{action:'leave'}).catch(()=>{})}quiet(false);label('Micro désactivé.');paint()}
 function sync(s,session,api){const allowed=s&&session&&['lobby','play','balance','decisive'].includes(s.phase);const next=allowed?{room:s.code,seat:s.seat,players:s.players,token:session.token,url:api+'/rooms/'+encodeURIComponent(s.code)+'/voice'}:null;if(context&&(!next||next.room!==context.room||next.token!==context.token)){stop();panel.hidden=true}context=next;paint()}
 function gathered(pc){if(pc.iceGatheringState==='complete')return Promise.resolve();return new Promise(resolve=>{let timer=setTimeout(done,4500);function done(){clearTimeout(timer);pc.removeEventListener('icegatheringstatechange',change);resolve()}function change(){if(pc.iceGatheringState==='complete')done()}pc.addEventListener('icegatheringstatechange',change)})}
 async function sendDescription(a,p){await gathered(p.pc);if(valid(a)&&a.peers.get(p.seat)===p)await request(a,{action:'signal',to:p.seat,targetEpoch:p.epoch,description:p.pc.localDescription.toJSON()})}
 function peer(a,info){
  const pc=new RTCPeerConnection({iceServers:[{urls:'stun:stun.l.google.com:19302'}]}),audio=document.createElement('audio');
  audio.autoplay=true;audio.playsInline=true;audio.hidden=true;document.body.append(audio);
  const p={...info,pc,audio};a.peers.set(p.seat,p);
  for(const t of a.stream.getTracks())pc.addTrack(t,a.stream);
  pc.ontrack=e=>{audio.srcObject=e.streams[0]||new MediaStream([e.track]);p.meter=meter(a,audio.srcObject);audio.play().catch(()=>{if(valid(a))label('Appuie sur Écouter pour débloquer le son.')})};
  pc.onconnectionstatechange=()=>{if(valid(a)){paint();if(pc.connectionState==='failed')label('Connexion directe impossible sur ce réseau. Aucun relais payant utilisé.')}};
  return p;
 }
 async function poll(a){
  if(!valid(a))return;
  try{
   const d=await request(a,{action:'poll'});if(!valid(a))return;
   for(const [seat,p] of a.peers)if(!d.peers.some(x=>x.seat===seat&&x.epoch===p.epoch)){closePeer(p);a.peers.delete(seat)}
   for(const info of d.peers)if(!a.peers.has(info.seat)){
    const p=peer(a,info);
    if(a.seat<info.seat){void (async()=>{await p.pc.setLocalDescription(await p.pc.createOffer());await sendDescription(a,p)})().catch(()=>{if(valid(a)&&a.peers.get(p.seat)===p){closePeer(p);a.peers.delete(p.seat)}})}
   }
   for(const sig of d.signals){if(!valid(a))return;const p=a.peers.get(sig.from);if(!p||p.epoch!==sig.epoch)continue;
    try{if(sig.description.type==='offer'&&a.seat>sig.from){await p.pc.setRemoteDescription(sig.description);await p.pc.setLocalDescription(await p.pc.createAnswer());await sendDescription(a,p)}else if(sig.description.type==='answer'&&p.pc.signalingState==='have-local-offer')await p.pc.setRemoteDescription(sig.description)}catch{}
   }
   if(valid(a)){label([...a.peers.values()].some(p=>p.pc.connectionState==='failed')?'Connexion directe impossible sur ce réseau. Aucun relais payant utilisé.':a.peers.size?'Vocal direct · '+a.peers.size+' participant(s)':'En attente d’un autre joueur ayant activé le vocal.');paint()}
  }catch(e){if(valid(a)){if([401,409].includes(e.status)){stop(false);label('Vocal terminé ou indisponible.');return}if(e.status===404){stop(false);label('Serveur vocal non mis à jour. Réessaie après actualisation.');return}label('Vocal interrompu, nouvelle tentative…')}}
  finally{if(valid(a))a.timer=setTimeout(()=>poll(a),1800)}
 }
 async function start(){
  if(!context||active||pending)return;
  if(!navigator.mediaDevices?.getUserMedia||!window.RTCPeerConnection){label('Vocal non pris en charge par cet appareil.');return}
  pending=true;paint();const n=++serial,c=context;quiet(true);label('Autorise le microphone…');
  try{const stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true},video:false});
   if(n!==serial||!context||context.room!==c.room||context.token!==c.token){stream.getTracks().forEach(t=>t.stop());return}
   const a={...c,stream,epoch:crypto.randomUUID(),peers:new Map()};active=a;a.lastSpeech=Date.now();monitor(a);paint();void poll(a)
  }catch{if(n===serial){quiet(false);label('Microphone refusé ou indisponible.')}}finally{if(n===serial){pending=false;paint()}}
 }
 button.onclick=()=>{if(!active&&!pending){panel.hidden=false;paint();void start();return}panel.hidden=!panel.hidden;paint()};
 document.getElementById('voice-join').onclick=start;
 document.getElementById('voice-leave').onclick=()=>stop();
 document.getElementById('voice-listen').onclick=()=>{for(const p of active?.peers.values()||[])p.audio.play().catch(()=>{})};
 mic.onclick=()=>{const t=active?.stream.getAudioTracks()[0];if(t)t.enabled=!t.enabled;paint()};
 window.addEventListener('pagehide',()=>stop(false));
 paint();return {sync,stop};
})();
