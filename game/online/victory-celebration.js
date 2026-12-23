/* ATOUT VIE — spectacle de victoire borné à 8 secondes. */
(function(){
  'use strict';
  var current=null, DURATION=8000;
  function stop(){
    if(!current)return;
    var run=current;current=null;
    cancelAnimationFrame(run.raf);clearTimeout(run.timer);run.canvas.remove();
  }
  function play(onBurst){
    stop();
    if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    var canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');
    if(!ctx)return;
    canvas.setAttribute('aria-hidden','true');
    canvas.style.cssText='position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:69;';
    canvas.className='av-victory-celebration';document.body.append(canvas);
    var width=window.innerWidth,height=window.innerHeight,dpr=Math.min(window.devicePixelRatio||1,2);
    canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);ctx.scale(dpr,dpr);
    var run={canvas:canvas,raf:0,timer:0};current=run;
    var colors=['#ffe6a0','#ffd05b','#fff8dc','#f77d70','#7ae3af','#bca6ff'];
    var events=[[0,.17,.37],[0,.83,.37],[220,.50,.16],[420,.12,.69],[420,.88,.69],[1250,.32,.26],[1250,.68,.26],[2050,.50,.75],[2850,.20,.18],[2850,.80,.18],[3650,.17,.55],[4250,.83,.55],[4950,.35,.24],[4950,.65,.24],[5800,.50,.68],[6800,.15,.32],[6800,.85,.32],[7000,.50,.20]];
    var particles=[],rings=[],next=0,beg=performance.now(),span=Math.min(width,height);
    function burst(t,x,y){
      var count=span<500?32:52,radius=Math.min(span*.34,250);
      rings.push({x:x,y:y,t:t,r:radius});
      for(var i=0;i<count;i++){
        var a=2*Math.PI*i/count+(Math.random()-.5)*.16,speed=radius*(.48+Math.random()*.75);
        particles.push({x:x,y:y,t:t,vx:Math.cos(a)*speed,vy:Math.sin(a)*speed,life:600+Math.random()*440,color:colors[i%colors.length],size:1.1+Math.random()*2.5});
      }
    }
    function frame(now){
      if(current!==run)return;
      var elapsed=now-beg;
      if(elapsed>=DURATION||!canvas.isConnected){stop();return;}
      while(next<events.length&&events[next][0]<=elapsed){
        var e=events[next++];burst(e[0],width*e[1],height*e[2]);
        if(onBurst&&(next===1||next===5||next===8||next===16))try{onBurst();}catch(_){}
      }
      ctx.clearRect(0,0,width,height);
      var fade=Math.min(1,(DURATION-elapsed)/400);ctx.globalCompositeOperation='lighter';
      for(var k=0;k<rings.length;k++){
        var r=rings[k],age=(elapsed-r.t)/600;if(age<0||age>=1)continue;
        ctx.globalAlpha=(1-age)*.46*fade;ctx.strokeStyle='#ffdb7b';ctx.lineWidth=2*(1-age)+.5;
        ctx.beginPath();ctx.arc(r.x,r.y,5+r.r*age,0,Math.PI*2);ctx.stroke();
      }
      for(var k=0;k<particles.length;k++){
        var p=particles[k],ms=elapsed-p.t;if(ms<0||ms>=p.life)continue;
        var t=ms/1000,prev=Math.max(0,t-.045),a=(1-ms/p.life)*fade;
        var x=p.x+p.vx*t,y=p.y+p.vy*t+82*t*t;
        ctx.globalAlpha=a*.72;ctx.strokeStyle=p.color;ctx.lineWidth=p.size;
        ctx.beginPath();ctx.moveTo(p.x+p.vx*prev,p.y+p.vy*prev+82*prev*prev);ctx.lineTo(x,y);ctx.stroke();
        ctx.globalAlpha=a;ctx.fillStyle=p.color;ctx.beginPath();ctx.arc(x,y,p.size,0,Math.PI*2);ctx.fill();
      }
      ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';run.raf=requestAnimationFrame(frame);
    }
    run.timer=setTimeout(function(){if(current===run)stop();},DURATION);
    run.raf=requestAnimationFrame(frame);
  }
  window.avVictoryCelebration={play:play,stop:stop};window.addEventListener('pagehide',stop);
})();
