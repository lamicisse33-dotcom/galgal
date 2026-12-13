'use strict';
(()=>{
var AUDIO = (function(){
  var ctx=null, coupe=false, annonceSource=null, numeroAnnonce=0;
  var prisesAnnonce={};
  // Deux potentiomètres séparés : les effets du jeu, et l'ambiance.
  var volEffets=1;                    // les cartes passent devant l'ambiance
  var presenceCartes=1.6;             // renforce le geste sans changer son timbre

  function reveil(){
    if(coupe) return null;
    try{
      if(!ctx){ var C=window.AudioContext||window.webkitAudioContext; if(!C) return null; ctx=new C(); }
      if(ctx.state==="suspended") ctx.resume();
      return ctx;
    }catch(e){ return null; }
  }

  /* Un souffle : du bruit filtré dont la fréquence balaie de haut en bas. */
  function souffle(duree,f0,f1,vol){
    var c=reveil(); if(!c) return;
    var n=Math.floor(c.sampleRate*duree);
    var buf=c.createBuffer(1,n,c.sampleRate), d=buf.getChannelData(0);
    for(var i=0;i<n;i++) d[i]=(Math.random()*2-1)*(1-i/n);
    var src=c.createBufferSource(); src.buffer=buf;
    var flt=c.createBiquadFilter(); flt.type="bandpass"; flt.Q.value=0.9;
    flt.frequency.setValueAtTime(f0,c.currentTime);
    flt.frequency.exponentialRampToValueAtTime(f1,c.currentTime+duree);
    var g=c.createGain();
    g.gain.setValueAtTime(0.0001,c.currentTime);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0001,vol*volEffets*presenceCartes),c.currentTime+duree*0.18);
    g.gain.exponentialRampToValueAtTime(0.0001,c.currentTime+duree);
    src.connect(flt); flt.connect(g); g.connect(c.destination); src.start();
  }

  /* Un corps : une onde qui descend, pour le bois et la pose. */
  function corps(type,f0,f1,duree,vol){
    var c=reveil(); if(!c) return;
    var o=c.createOscillator(), g=c.createGain();
    o.type=type;
    o.frequency.setValueAtTime(f0,c.currentTime);
    o.frequency.exponentialRampToValueAtTime(f1,c.currentTime+duree);
    g.gain.setValueAtTime(Math.max(0.0001,vol*volEffets*presenceCartes),c.currentTime);
    g.gain.exponentialRampToValueAtTime(0.0001,c.currentTime+duree);
    o.connect(g); g.connect(c.destination); o.start(); o.stop(c.currentTime+duree+0.02);
  }

  return {
    /* Le doigt effleure une carte pendant le balayage. */
    frole:  function(){ souffle(0.055, 5200, 2600, 0.045); },
    /* On touche un emblème : une note de bois brève et douce, pas un coup. */
    pilier: function(){ corps("triangle",430,300,0.12,0.055); souffle(0.06,3000,1600,0.035); },
    /* La carte se soulève de la main. */
    leve:   function(){ souffle(0.11, 1400, 3200, 0.05); },
    /* Elle vole. */
    vol:    function(){ souffle(0.42, 900, 3000, 0.10); },
    /* Elle se pose. Une carte ne COGNE pas : elle claque sec et court, très
       aigu, puis glisse sur le feutre. Pas de basse — c'est la basse qui
       faisait un coup de poing. */
    pose:   function(){
      souffle(0.045, 3800, 2200, 0.075);   // le claquement du carton
      souffle(0.26, 5200, 1500, 0.045);    // le glissé sur le feutre
    },
    /* La carte vaincue glisse vers la pile du vainqueur. */
    glisse: function(){ souffle(0.55, 700, 2200, 0.08); },
    fanfareCouleur:function(){
      var c=reveil();if(!c || !volEffets)return;
      var bus=c.createGain(), t=c.currentTime;
      bus.gain.value=.44*volEffets;bus.connect(c.destination);
      function note(hz,temps,duree,gain,type){
        var o=c.createOscillator(),g=c.createGain();
        o.type=type;o.frequency.value=hz;
        var depart=t+temps;
        g.gain.setValueAtTime(.001,depart);
        g.gain.exponentialRampToValueAtTime(gain,depart+.025);
        g.gain.exponentialRampToValueAtTime(.001,depart+duree);
        o.connect(g);g.connect(bus);o.start(depart);o.stop(depart+duree+.02);
      }
      [220,262,330,392,440,523].forEach(function(hz,i){note(hz,.055+i*.085,.38,.23,"triangle");});
      [110,220,330,440,523,659].forEach(function(hz,i){note(hz,.72+i*.013,1.7,.18,"sine");});
      [659,587,523,440].forEach(function(hz,i){note(hz,2.75+i*.165,.5,.16,"triangle");});
      note(82,.72,.67,.35,"sine");note(110,3.36,.54,.19,"sine");
      setTimeout(function(){bus.disconnect();},4100);
    },
    balance:{
      vol:function(){
        corps("sine",145,72,0.16,0.09);
        souffle(0.44,750,4400,0.15);
      },
      pose:function(){
        souffle(0.11,4800,1600,0.17);
        corps("triangle",205,98,0.22,0.13);
        corps("sine",640,520,0.25,0.045);
      },
      revelation:function(){
        souffle(0.22,1700,7200,0.17);
        corps("triangle",330,210,0.31,0.12);
      },
      pesage:function(){
        corps("sine",132,56,0.42,0.11);
        corps("triangle",510,320,0.29,0.065);
      },
      verdict:function(){
        souffle(0.38,2050,440,0.14);
        corps("sine",155,49,0.58,0.19);
        corps("triangle",440,294,0.45,0.075);
      }
    },
    /* Sa carte se retourne au verdict. */
    retourne:function(){ souffle(0.13, 4200, 2000, 0.06); },
    refus:  function(){ corps("square",240,190,0.08,0.045); setTimeout(function(){ corps("square",200,160,0.10,0.045); },95); },
    /* Un joker part. */
    joker:  function(){ corps("square",700,1400,0.09,0.06); corps("sine",300,900,0.22,0.09); },
    /* La fanfare de victoire : un arpège qui monte, puis un éclat. */
    jouerAnnonce:async function(nom){
      var c=reveil(), numero=++numeroAnnonce;
      if(!c)return false;
      try{
        var url=nom==="balance"?"data:audio/mpeg;base64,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":"/sons-combinaisons/"+nom+".mp3";
        if(!prisesAnnonce[nom])prisesAnnonce[nom]=fetch(url).then(function(r){
          if(!r.ok)throw new Error("Annonce audio indisponible");
          return r.arrayBuffer();
        }).then(function(b){return c.decodeAudioData(b);}).catch(function(e){
          delete prisesAnnonce[nom];throw e;
        });
        var tampon=await prisesAnnonce[nom];
        if(coupe || numero!==numeroAnnonce)return true;
        if(c.state!=="running")return false;
        return await new Promise(function(ok){
          var source=c.createBufferSource(), niveau=c.createGain();
          source.buffer=tampon;source.connect(niveau);
          niveau.gain.value=.92;niveau.connect(c.destination);
          annonceSource=source;
          source.onended=function(){if(annonceSource===source)annonceSource=null;ok(true);};
          source.start();
        });
      }catch(e){return false;}
    },
    arreterAnnonce:function(){
      numeroAnnonce++;
      if(annonceSource){try{annonceSource.stop();}catch(e){}annonceSource=null;}
    },
    fanfare:function(){
      var c=reveil(); if(!c) return;
      var t=c.currentTime, gamme=[261.63,329.63,392.00,523.25,659.25,783.99];
      gamme.forEach(function(f,i){
        var o=c.createOscillator(), g=c.createGain();
        o.type="triangle"; o.frequency.setValueAtTime(f,t+i*0.11);
        g.gain.setValueAtTime(0.0001,t+i*0.11);
        g.gain.exponentialRampToValueAtTime(0.13,t+i*0.11+0.04);
        g.gain.exponentialRampToValueAtTime(0.0001,t+i*0.11+0.7);
        o.connect(g); g.connect(c.destination); o.start(t+i*0.11); o.stop(t+i*0.11+0.75);
      });
      souffle(1.2, 9000, 2500, 0.05);
    },
    /* Une gerbe qui éclate. */
    gerbe:  function(){ souffle(0.5, 6000, 1200, 0.06); corps("triangle",900,180,0.32,0.05); },
    contexte:function(){ return reveil(); },
    volEffets:  function(v){ if(v!==undefined) volEffets=v;  return volEffets; },
    muet:   function(v){ coupe=v; },
    estMuet:function(){ return coupe; }
  };
})();


// Online only: same solo soundtrack and card timbres; polished interface clicks.
let voiceQuiet=false,muted=false,game=null,track=null,trackMode=null,timers=new Set(),unlocked=false;
try{muted=localStorage.getItem('av_online_muted')==='1'}catch{}AUDIO.muet(muted);
const urls={jeu:"https://equilibredeschoix.khalam.app/assets/audio/equilibre-heritage-theme-v2.mp3",balance:"/sons-combinaisons/balance-tension.mp3"};
function later(fn,ms){let t=setTimeout(()=>{timers.delete(t);if(!muted&&!document.hidden)fn()},ms);timers.add(t)}
function stop(){for(let t of timers)clearTimeout(t);timers.clear();AUDIO.arreterAnnonce();if(track)track.pause()}
function music(){if(voiceQuiet||muted||!unlocked||document.hidden||!game||game.pausedBy||!['play','balance','decisive'].includes(game.phase)){if(track)track.pause();return}let mode=game.phase==='balance'?'balance':'jeu';if(!track||trackMode!==mode){if(track)track.pause();track=new Audio(urls[mode]);track.loop=true;track.preload='none';trackMode=mode}track.volume=mode==='balance'?Math.min(1,.18*(1.55+.15*Math.min(game.balance?.poses.length||0,3))):.18;if(track.paused)track.play().catch(()=>{})}
function unlock(){if(muted)return;unlocked=true;AUDIO.contexte();music()}
function update(){let b=document.getElementById('sound-online');if(b){b.textContent=muted?'🔇':'🔊';b.setAttribute('aria-label',muted?'Activer le son':'Couper le son')}}
function elegantClick(){let c=AUDIO.contexte();if(!c||muted||c.state!=='running')return;let t=c.currentTime;for(let [hz,delay,vol] of [[520,0,.035],[780,.018,.022]]){let o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.value=hz;g.gain.setValueAtTime(.0001,t+delay);g.gain.exponentialRampToValueAtTime(vol,t+delay+.008);g.gain.exponentialRampToValueAtTime(.0001,t+delay+.11);o.connect(g);g.connect(c.destination);o.start(t+delay);o.stop(t+delay+.12)}}
document.addEventListener('pointerdown',unlock,{passive:true});document.addEventListener('keydown',unlock);document.addEventListener('click',e=>{let b=e.target.closest?.('button');if(!b||b.disabled||b.id==='sound-online')return;if(b.hasAttribute('data-card'))AUDIO.leve();else if(b.hasAttribute('data-pillar'))AUDIO.pilier();else if(b.hasAttribute('data-joker'))elegantClick();else elegantClick()});
let toggle=document.getElementById('sound-online');if(toggle)toggle.onclick=()=>{muted=!muted;AUDIO.muet(muted);try{localStorage.setItem('av_online_muted',muted?'1':'0')}catch{}update();if(muted)stop();else unlock()};update();
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();else music()});window.addEventListener('pagehide',stop);window.addEventListener('blur',()=>{if(track)track.pause()});window.addEventListener('focus',music);
function announce(nom){AUDIO.jouerAnnonce(nom).catch(()=>{})}
function flight(balance){if(balance){AUDIO.balance.vol();later(AUDIO.balance.pose,520)}else{AUDIO.vol();later(AUDIO.pose,520)}}
window.avOnlineSound={collectTrick(){AUDIO.glisse()},voiceQuiet(v){if(voiceQuiet!==!!v){voiceQuiet=!!v;music()}},sync(s){game=s;music()},localFlight(balance){if(balance){AUDIO.balance.vol();later(AUDIO.balance.pose,960)}else{AUDIO.vol();later(AUDIO.pose,900)}},transition(a,n,ownFlight=false){if(a.version===n.version)return;let prev=new Set(a.moves.map(x=>x.joueur)),newMove=n.moves.some(x=>!prev.has(x.joueur));let fresh=(n.history?.length||0)>(a.history?.length||0);let balanceFresh=n.balance?.last&&JSON.stringify(n.balance.last)!==JSON.stringify(a.balance?.last);if(!ownFlight&&(newMove||fresh||balanceFresh))flight(n.phase==='balance'&&!fresh||!!balanceFresh);if(fresh){let h=n.history.at(-1);later(()=>{AUDIO.retourne();if(h.joker||Object.values(h.jokers||{}).some(Boolean)||h.c1?.fantome||h.c2?.fantome||h.poses?.some(x=>x.carte?.fantome))AUDIO.joker();if(h.bonusCouleur){AUDIO.fanfareCouleur();let key={'Spiritualité':'spi','Amour':'amo','Santé':'san','Argent':'arg'}[h.bonusCouleur.pilier];if(key)announce('couleur-'+key)}else if(h.bonusAccord){AUDIO.fanfareCouleur();announce('accord')}else if(h.bonusSuite||h.bonus){AUDIO.fanfareCouleur();if(h.bonus)announce('equilibre')}else if(n.size!==2)AUDIO.glisse()},ownFlight?0:600)}if(balanceFresh)later(AUDIO.balance.revelation,600);if(n.phase==='balance'&&a.phase!=='balance')announce('balance');if(n.phase==='fin'&&a.phase!=='fin'){let mine=n.size===4?(n.seat%2?'nous':'eux'):n.seat;if(n.result?.gagnant===mine)later(AUDIO.fanfare,950)}}};
})();
