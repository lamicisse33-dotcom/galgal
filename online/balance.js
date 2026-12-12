function creerBalance3D(canvas) {
  const T = window.AtoutTrois;
  const renderer = new T.WebGLRenderer({canvas, alpha:true, antialias:true, powerPreference:"low-power"});
  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(33, 1, 0.1, 35);

  // Window-shaped lights and dark surroundings give the metal broad highlights.
  const studio = document.createElement("canvas");
  studio.width = 512;
  studio.height = 256;
  const ctx = studio.getContext("2d");
  ctx.fillStyle = "#171e2c";
  ctx.fillRect(0, 0, 512, 256);
  function reflet(x,y,w,h,centre,bord) {
    ctx.save();
    ctx.translate(x,y);
    ctx.scale(w,h);
    const g=ctx.createRadialGradient(0,0,0,0,0,1);
    g.addColorStop(0,centre);g.addColorStop(.45,bord);g.addColorStop(1,"transparent");
    ctx.fillStyle=g;ctx.fillRect(-1,-1,2,2);ctx.restore();
  }
  reflet(108,102,130,94,"#fff6e4","#c3a073");
  reflet(298,99,65,84,"#fffaf0","#b69b7d");
  reflet(431,130,93,80,"#d4e5ff","#577aa3");
  const environ = new T.CanvasTexture(studio);
  environ.mapping = T.EquirectangularReflectionMapping;
  environ.colorSpace = T.SRGBColorSpace;
  scene.environment = environ;
  scene.environmentIntensity = 1.3;

  const clef = new T.DirectionalLight(0xffe0a1, 2.9);
  clef.position.set(-3,5,4);
  scene.add(clef);
  const contre = new T.DirectionalLight(0x94bfff, 1.9);
  contre.position.set(4,3,-3);
  scene.add(contre);

  const laiton = new T.MeshStandardMaterial({color:0xc58a42, metalness:.84, roughness:.26});
  const dore = new T.MeshStandardMaterial({color:0xf7c86a, metalness:.76, roughness:.19});
  const bronze = new T.MeshStandardMaterial({color:0x825029, metalness:.72, roughness:.37});
  const noir = new T.MeshStandardMaterial({color:0x171821, metalness:.38, roughness:.27});
  const pierre = new T.MeshStandardMaterial({color:0x142333, metalness:.18, roughness:.46});
  function piece(geometrie, matiere, parent, x=0,y=0,z=0) {
    const objet = new T.Mesh(geometrie, matiere);
    objet.position.set(x,y,z);
    parent.add(objet);
    return objet;
  }
  function tourne(profil, matiere, parent, x=0,y=0,z=0) {
    return piece(new T.LatheGeometry(profil.map(([r,h])=>new T.Vector2(r,h)),64),matiere,parent,x,y,z);
  }
  function anneau(r,t,m,parent,x,y,z) {
    return piece(new T.TorusGeometry(r,t,10,36),m,parent,x,y,z);
  }
  const meuble = new T.Group();
  meuble.scale.y=1.26;
  scene.add(meuble);
  tourne([[0,0],[.82,0],[.9,.035],[.9,.12],[.86,.16],[.78,.18],[0,.18]],noir,meuble);
  tourne([[0,.16],[.78,.16],[.8,.175],[.8,.195],[.73,.227],[.7,.24],[0,.24]],laiton,meuble);
  tourne([[0,.24],[.66,.24],[.66,.284],[.58,.307],[.51,.36],[.33,.37],[0,.37]],pierre,meuble);
  tourne([[0,.35],[.37,.35],[.37,.41],[.32,.45],[.24,.48],[.22,.56],[.17,.62],[.14,.7],
    [.123,.89],[.115,1.78],[.14,2.04],[.2,2.13],[.19,2.26],[.14,2.34],[0,2.34]],laiton,meuble);
  for(const [r,h] of [[.784,.194],[.333,.422],[.235,.541],[.166,.708],[.15,1.95],[.183,2.12]]) {
    anneau(r,.014,dore,meuble,0,h,0).rotation.x=Math.PI/2;
  }
  const pivot = new T.Group();
  pivot.position.set(0,2.27,.19);
  meuble.add(pivot);
  const profil = new T.Shape();
  profil.moveTo(-1.99,-.034);
  profil.bezierCurveTo(-1.55,-.13,-.88,-.145,-.35,-.08);
  profil.quadraticCurveTo(0,-.39,.35,-.08);
  profil.bezierCurveTo(.88,-.145,1.55,-.13,1.99,-.034);
  profil.quadraticCurveTo(2.13,.06,1.99,.095);
  profil.bezierCurveTo(1.43,.048,.7,.035,.31,.13);
  profil.quadraticCurveTo(0,.28,-.31,.13);
  profil.bezierCurveTo(-.7,.035,-1.43,.048,-1.99,.095);
  profil.quadraticCurveTo(-2.13,.06,-1.99,-.034);
  piece(new T.ExtrudeGeometry(profil,{depth:.075,bevelEnabled:true,bevelSize:.032,bevelThickness:.021,bevelSegments:3,curveSegments:32}),laiton,pivot,0,0,-.035);
  anneau(.22,.027,dore,meuble,0,2.27,.31);
  piece(new T.SphereGeometry(.192,32,20),bronze,meuble,0,2.27,.309).scale.z=.26;
  piece(new T.SphereGeometry(.104,24,16),dore,meuble,0,2.27,.355).scale.z=.34;
  piece(new T.SphereGeometry(.11,24,16),dore,meuble,0,2.49,.03);

  const maillon = new T.TorusGeometry(.043,.0075,6,12);
  const plateaux = [-1,1].map(sens=>{
    anneau(.069,.018,dore,pivot,sens*1.96,-.064,.016);
    const suspendu = new T.Group();
    meuble.add(suspendu);
    const profilPlateau=[[0,0],[.23,0],[.29,.026],[.5,.055],[.64,.13],[.73,.235],[.746,.252],
      [.737,.273],[.715,.273],[.69,.239],[.58,.133],[.43,.086],[.26,.072],[0,.067]];
    tourne(profilPlateau,laiton,suspendu,0,-1.51);
    anneau(.732,.017,dore,suspendu,0,-1.244,0).rotation.x=Math.PI/2;
    anneau(.266,.017,bronze,suspendu,0,-1.48,0).rotation.x=Math.PI/2;
    for(const a of [Math.PI/2, Math.PI/2+2*Math.PI/3, Math.PI/2-2*Math.PI/3]){
      const attache = new T.Vector3(Math.cos(a)*.695,-1.235,Math.sin(a)*.695);
      const depart = new T.Vector3(0,-.075,0);
      const corde = new T.Group();
      corde.position.copy(depart);
      corde.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),attache.clone().sub(depart).normalize());
      suspendu.add(corde);
      for(let j=0;j<15;j++){
        const lien=piece(maillon,j%2?dore:bronze,corde,0,j*depart.distanceTo(attache)/14,0);
        lien.scale.y=1.38;
        lien.rotation.y=j%2?Math.PI/2:0;
      }
      anneau(.056,.012,dore,suspendu,attache.x,attache.y,attache.z);
    }
    return {sens, suspendu, cible:new T.Vector3()};
  });

  const penombre = document.createElement("canvas");
  penombre.width=128;penombre.height=128;
  const pctx=penombre.getContext("2d"), ombre=pctx.createRadialGradient(64,64,2,64,64,64);
  ombre.addColorStop(0,"rgba(0,0,0,0.8)");ombre.addColorStop(.53,"rgba(0,0,0,0.37)");ombre.addColorStop(1,"transparent");
  pctx.fillStyle=ombre;pctx.fillRect(0,0,128,128);
  const textureOmbre=new T.CanvasTexture(penombre);
  const ombreSol=piece(new T.PlaneGeometry(6.4,3.7),new T.MeshBasicMaterial({map:textureOmbre,transparent:true,depthWrite:false}),scene,0,-.008,0);
  ombreSol.rotation.x=-Math.PI/2;

  let angle=0, animation=0, ancres=[], largeur=0, hauteur=0;
  const mouvementLimite = window.matchMedia("(prefers-reduced-motion: reduce)");
  const position = new T.Vector3();
  function tracer(inclinaison, oscillation=0) {
    angle=inclinaison;
    const rad=T.MathUtils.degToRad(-angle);
    pivot.rotation.z=rad;
    for (const [index, plateau] of plateaux.entries()){
      const x=plateau.sens*1.96;
      plateau.suspendu.position.set(x*Math.cos(rad),2.27+x*Math.sin(rad)-.1,.21);
      plateau.suspendu.rotation.z=oscillation;
      plateau.suspendu.updateWorldMatrix(true,false);
      position.copy(plateau.cible.set(0,-1.31,.16));
      plateau.suspendu.localToWorld(position);
      position.project(camera);
      const ancre=ancres[index];
      if(ancre){
        ancre.style.left=((position.x+1)*50)+"%";
        ancre.style.top=((1-position.y)*50)+"%";
      }
    }
    renderer.render(scene,camera);
  }
  function adapter() {
    const w=canvas.clientWidth,h=canvas.clientHeight;
    if (!w || !h) return;
    if(w!==largeur || h!==hauteur){
      largeur=w;hauteur=h;
      renderer.setSize(w,h,false);
      camera.aspect=w/h;
      const distance=Math.max(7.25,10.2/camera.aspect);
      camera.position.set(.61,3.2,distance);
      camera.lookAt(0,1.54,0);
      camera.updateProjectionMatrix();
      camera.updateMatrixWorld();
    }
    tracer(angle);
  }
  const observateur=new ResizeObserver(adapter);
  observateur.observe(canvas);
  return {
    canvas,
    presenter(nouvellesAncres, inclinaison, animer=true) {
      cancelAnimationFrame(animation);
      ancres=nouvellesAncres;
      adapter();
      if(!animer || mouvementLimite.matches || Math.abs(inclinaison-angle)<.01){
        tracer(inclinaison);
        return;
      }
      const depart=angle, delta=inclinaison-depart, debut=performance.now();
      function image(instant){
        const t=Math.min(1,(instant-debut)/1050);
        const amorti=t===1?0:Math.exp(-5.5*t)*Math.cos(10*t);
        tracer(inclinaison-delta*amorti, Math.sin(11*t)*(1-t)*delta*.0017);
        if(t<1)animation=requestAnimationFrame(image);
      }
      animation=requestAnimationFrame(image);
    },
    detruire(){
      cancelAnimationFrame(animation);
      observateur.disconnect();
      const ressources=new Set([environ,textureOmbre]);
      scene.traverse(o=>{
        if(o.geometry)ressources.add(o.geometry);
        if(o.material)ressources.add(o.material);
      });
      ressources.forEach(r=>r.dispose());
      renderer.dispose();
      renderer.forceContextLoss();
    }
  };
}


(()=>{
let scene=null, loading=false, failed=false,lastAngle=0,lastKey='',lastPose='',lastDetail=false,previousOpponent='',opponentFlight=null;
function release(){opponentFlight?.remove();opponentFlight=null;previousOpponent='';window.avBalanceCinema?.stop();if(scene){scene.detruire();scene=null}lastKey='';lastPose='';lastAngle=0}
function mount(root,angle,animate){
 if(failed)return;
 if(!window.AtoutTrois){if(!loading){loading=true;let script=document.createElement('script');script.src='./balance-finale-3d.js?v=1';script.onerror=()=>failed=true;document.head.append(script)}return}
 if(!scene){let canvas=document.createElement('canvas');canvas.className='bal-3d-canvas';try{scene=creerBalance3D(canvas)}catch{failed=true;return}canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();failed=true;root.classList.remove('is-3d');canvas.remove();release()})}
 root.classList.add('is-3d');root.prepend(scene.canvas);scene.presenter(root.querySelectorAll('[data-balance-plateau]'),angle,animate);
}
function back(){return '<div class="carte dos"><div class="cadre"></div><div class="sceau">⚖</div><div class="grain"></div></div>'}
function render(root,s,helpers){
 let {card,escape,player,can,send,reveal}=helpers,b=s.balance,me=s.seat,opp=3-me,order=[me,opp],pending=s.phase==='balance'&&s.turn!==((b.poses.length%2===0)?1:2),last=reveal||b.poses.at(-1),angle=Math.max(-14,Math.min(14,(b.totaux[opp]-b.totaux[me])/4)),key=s.code+':'+s.series.match+':'+b.pesee,poseKey=key+':'+b.poses.length;
 let opening=lastKey!==key,newPose=lastPose!==poseKey;lastKey=key;lastPose=poseKey;lastAngle=angle;
 let opponentSource=root.querySelector('.bal-cartes .bal-dos:not(.bal-vide)'),sourceRect=opponentSource?.getBoundingClientRect();let opponentKey=key+':'+b.poses.length+':'+(pending&&s.turn===me?'posed':'');let opponentArrived=!opening&&previousOpponent!==opponentKey&&(pending&&s.turn===me||newPose&&!!reveal&&!previousOpponent.endsWith(':posed'));previousOpponent=opponentKey;
 let detail=root.querySelector('.bal-detail');if(detail)lastDetail=detail.open;
 let hand=(own)=>'<div class="bal-cartes" aria-label="'+(own?'Tes cartes':'Cartes adverses')+'">'+Array.from({length:4},(_,idx)=>{let count=own?s.hand.length:4-b.poses.length-(pending&&s.turn===me?1:0),m=own?s.hand[idx]:null;return idx<count?(own?'<button type="button" data-bal-card="'+idx+'" aria-label="Jouer la carte '+(idx+1)+'" '+(!can?'disabled':'')+'>'+back()+'</button>':'<span class="bal-dos">'+back()+'</span>'):'<span class="bal-dos bal-vide"></span>'}).join('')+'</div>';
 let winner=s.phase==='fin'?(s.result?.gagnant===me?1:2):null;
 let html='<section class="balance-finale'+(opening?' bal-nouvelle':'')+'"'+(winner?' data-gagnant="'+winner+'"':'')+'><h1>Le Verdict de la Balance</h1><p>Égalité après la partie · Pesée '+b.pesee+' · '+b.poses.length+'/4</p>'+hand(false)+'<div class="bal-scene" aria-hidden="true">';
 for(let idx=0;idx<30;idx++)html+='<i class="bal-etoile" style="left:'+(5+(idx*31)%91)+'%;top:'+(8+(idx*23)%85)+'%;animation-delay:-'+(idx*.23)+'s"></i>';
 html+='<div class="bal-socle"></div><div class="bal-colonne"></div><div class="bal-axe"></div><div class="bal-fleau" style="--penche:'+angle+'deg;--contre:'+(-angle)+'deg"><div class="bal-bras"></div>';
 order.forEach((j,idx)=>{let value=reveal?last?.[j]?card(last[j]):'':pending?(s.turn!==j?back():''):last?.[j]?card(last[j]):'';html+='<div class="bal-pan bal-pan-'+(idx?'b':'a')+'"><i class="bal-fil"></i><i class="bal-fil"></i><div class="bal-plateau"></div><div class="bal-poids'+(reveal?' bal-impact':'')+'" data-balance-plateau="'+j+'">'+value+'</div></div>'});
 html+='</div></div><div class="bal-totaux'+(newPose?' bal-compte':'')+'"><span>Toi <b>'+b.totaux[me]+'</b></span><span>'+escape(player(opp))+' <b>'+b.totaux[opp]+'</b></span></div>';
 html+=winner?'<p class="bal-verdict"><strong>'+(winner===1?'Tu remportes la Balance !':'Ton adversaire remporte la Balance !')+'</strong></p>':'<p class="bal-tour">'+(s.pausedBy?'Partie en pause':reveal?'Pesée des cartes…':can?'À toi de jouer. Touche une carte.':'Attends ton tour.')+'</p>'+hand(true);
 html+='<p class="bal-revelations">'+(last&&!pending?order.map(j=>last[j]?escape(last[j].pts+' '+last[j].nom):'').join(' · '):'')+'</p>';
 if(b.poses.length)html+='<details class="bal-detail" '+(lastDetail?'open':'')+'><summary>Détail des points</summary><table><thead><tr><th>Duel</th><th>Toi</th><th>Adversaire</th></tr></thead><tbody>'+b.poses.map((p,idx)=>'<tr><th>'+(idx+1)+'</th>'+order.map(j=>'<td><strong>'+p[j].pts+'</strong><small>'+escape(p[j].nom)+'</small></td>').join('')+'</tr>').join('')+'</tbody></table></details>';
 root.innerHTML=html+'</section>';root.querySelectorAll('[data-bal-card]').forEach(btn=>btn.onclick=()=>{let m=s.legal.find(x=>x.card===s.hand[+btn.dataset.balCard]?.id);if(m&&can)send(m)});mount(root.querySelector('.bal-scene'),angle,newPose);if(opening||window.avBalanceCinema?.active())window.avBalanceCinema?.intro(root.querySelector('.balance-finale'),key);if(opponentArrived&&sourceRect?.width&&!window.avBalanceCinema?.active()){let target=root.querySelector('[data-balance-plateau="'+opp+'"]');let fx=window.avBalanceCinema?.flight({animate:true,getBoundingClientRect:()=>sourceRect,style:{}},target);if(fx){opponentFlight?.remove();opponentFlight=fx;target.style.visibility='hidden';fx.done.then(()=>{fx.remove();if(opponentFlight===fx)opponentFlight=null;if(target.isConnected){target.style.visibility='';target.classList.add('bal-impact')}})}}
}
window.avOnlineBalance={render,release};window.addEventListener('atout-balance-3d',()=>{let root=document.querySelector('.bal-scene');if(root)mount(root,lastAngle,false)});
})();
