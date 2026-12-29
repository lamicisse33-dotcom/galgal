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
        var url="/sons-combinaisons/annonces/"+nom+".mp3?v=70";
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
let voiceQuiet=false,muted=false,game=null,musicEngine=null,musicMatch=null,timers=new Set(),unlocked=false;
try{muted=localStorage.getItem('av_online_muted')==='1'}catch{}AUDIO.muet(muted);

function later(fn,ms){let t=setTimeout(()=>{timers.delete(t);if(!muted&&!document.hidden)fn()},ms);timers.add(t)}
function stop(){for(let t of timers)clearTimeout(t);timers.clear();AUDIO.arreterAnnonce();try{speechSynthesis.cancel()}catch{};musicEngine?.stop()}
function music(){
 if(!game||game.phase==='fin'||game.phase==='lobby'||game.phase==='abandoned'){musicEngine?.stop(true);musicMatch=null;return;}
 if(voiceQuiet||muted||!unlocked||document.hidden||game.pausedBy||!['play','balance','decisive'].includes(game.phase)){musicEngine?.stop();return;}
 if(!window.AVMusic)return;
 if(!musicEngine)musicEngine=window.AVMusic.create(()=>AUDIO.contexte());
 let match=game.code+':'+(game.series?.match||1);
 if(musicMatch!==match){musicEngine.stop(true);musicMatch=match;}
 let phase=window.AVMusic.phase(game.round,game.total,game.phase==='balance'||game.phase==='decisive');
 musicEngine.update(phase,.18);
}
function unlock(){if(muted)return;unlocked=true;AUDIO.contexte();music()}
function update(){let b=document.getElementById('sound-online');if(b){b.textContent=muted?'🔇':'🔊';b.setAttribute('aria-label',muted?'Activer le son':'Couper le son')}}
function elegantClick(){let c=AUDIO.contexte();if(!c||muted||c.state!=='running')return;let t=c.currentTime;for(let [hz,delay,vol] of [[520,0,.035],[780,.018,.022]]){let o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.value=hz;g.gain.setValueAtTime(.0001,t+delay);g.gain.exponentialRampToValueAtTime(vol,t+delay+.008);g.gain.exponentialRampToValueAtTime(.0001,t+delay+.11);o.connect(g);g.connect(c.destination);o.start(t+delay);o.stop(t+delay+.12)}}
document.addEventListener('pointerdown',unlock,{passive:true});document.addEventListener('keydown',unlock);document.addEventListener('click',e=>{let b=e.target.closest?.('button');if(!b||b.disabled||b.id==='sound-online')return;if(b.hasAttribute('data-card'))AUDIO.leve();else if(b.hasAttribute('data-pillar'))AUDIO.pilier();else if(b.hasAttribute('data-joker'))elegantClick();else elegantClick()});
let toggle=document.getElementById('sound-online');if(toggle)toggle.onclick=()=>{muted=!muted;AUDIO.muet(muted);try{localStorage.setItem('av_online_muted',muted?'1':'0')}catch{}update();if(muted)stop();else unlock()};update();
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();else music()});window.addEventListener('pagehide',stop);window.addEventListener('blur',()=>{musicEngine?.stop()});window.addEventListener('focus',music);
document.addEventListener('av-language-change',()=>{AUDIO.arreterAnnonce();try{speechSynthesis.cancel()}catch{}});
function announce(nom){
 if(muted||voiceQuiet||document.hidden)return;
 const t=window.AVVoiceLanguage?.special(nom);
 if(t&&window.speechSynthesis&&window.SpeechSynthesisUtterance){try{const u=AVVoiceLanguage.utterance(t);if(u){speechSynthesis.cancel();speechSynthesis.speak(u)}}catch{}}
}
function flight(balance){if(balance){AUDIO.balance.vol();later(AUDIO.balance.pose,520)}else{AUDIO.vol();later(AUDIO.pose,520)}}
window.avOnlineSound={announce(nom){if(!muted)announce(nom)},collectTrick(){AUDIO.glisse()},voiceQuiet(v){if(voiceQuiet!==!!v){voiceQuiet=!!v;if(voiceQuiet){AUDIO.arreterAnnonce();try{speechSynthesis.cancel()}catch{}}music()}},sync(s){game=s;music()},localFlight(balance){if(balance){AUDIO.balance.vol();later(AUDIO.balance.pose,960)}else{AUDIO.vol();later(AUDIO.pose,900)}},transition(a,n,ownFlight=false){if(a.version===n.version)return;let prev=new Set(a.moves.map(x=>x.joueur)),newMove=n.moves.some(x=>!prev.has(x.joueur));let fresh=(n.history?.length||0)>(a.history?.length||0);let balanceFresh=n.balance?.last&&JSON.stringify(n.balance.last)!==JSON.stringify(a.balance?.last);if(!ownFlight&&(newMove||fresh||balanceFresh))flight(n.phase==='balance'&&!fresh||!!balanceFresh);if(fresh){let h=n.history.at(-1);later(()=>{AUDIO.retourne();if(h.joker||Object.values(h.jokers||{}).some(Boolean)||h.c1?.fantome||h.c2?.fantome||h.poses?.some(x=>x.carte?.fantome))AUDIO.joker();if(h.bonusCouleur){AUDIO.fanfareCouleur();let key={'Spiritualité':'spi','Amour':'amo','Santé':'san','Argent':'arg'}[h.bonusCouleur.pilier];}else if(h.bonusAccord){AUDIO.fanfareCouleur();}else if(h.bonusSuite||h.bonus){AUDIO.fanfareCouleur();}else if(n.size!==2)AUDIO.glisse()},ownFlight?0:600)}if(balanceFresh)later(AUDIO.balance.revelation,600);if(n.phase==='balance'&&a.phase!=='balance')announce('balance');if(n.phase==='fin'&&a.phase!=='fin'){let mine=n.size===4?(n.seat%2?'nous':'eux'):n.seat;if(n.result?.gagnant===mine)later(AUDIO.fanfare,950)}}};
})();
