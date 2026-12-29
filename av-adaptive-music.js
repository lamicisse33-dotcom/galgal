/* ATOUT VIE — soundtrack made solely from the original KHALAM recording. */
(function(root){
  'use strict';
  const paths={calm:'av-calm',motion:'av-motion',tension:'av-tension',finale:'av-finale'};
  const FADE=1.8;
  function phase(round,total,decisive){
    if(decisive)return 'finale';
    if(!(total>0))return 'calm';
    const remaining=total-round+1;
    if(remaining<=2)return 'finale';
    if(round/total>=.70)return 'tension';
    if(round/total>=.35)return 'motion';
    return 'calm';
  }
  function create(context){
    let ctx=null,bus=null,desired=null,current=null,volume=.18,timer=null,token=0,paused=null;
    const buffers=new Map(),pending=new Map(),live=new Set();
    function load(mode){
      if(buffers.has(mode))return Promise.resolve(buffers.get(mode));
      if(!pending.has(mode)){
        const request=fetch('assets/music/'+paths[mode]+'.mp3?v=2').then(r=>{
          if(!r.ok)throw new Error('Music unavailable');
          return r.arrayBuffer();
        }).then(b=>ctx.decodeAudioData(b)).then(b=>{buffers.set(mode,b);return b;})
          .finally(()=>pending.delete(mode));
        pending.set(mode,request);
      }
      return pending.get(mode);
    }
    function setup(){
      if(ctx){if(ctx.state==="suspended")try{const p=ctx.resume();p?.catch?.(()=>{});}catch(e){}return true;}
      ctx=context();
      if(!ctx)return false;
      bus=ctx.createGain();bus.gain.value=volume;bus.connect(ctx.destination);
      return true;
    }
    function retire(track,seconds){
      if(!track)return;
      const now=ctx.currentTime;
      try{
        const g=track.gain.gain;
        if(g.cancelAndHoldAtTime)g.cancelAndHoldAtTime(now);
        else {const value=g.value;g.cancelScheduledValues(now);g.setValueAtTime(value,now);}
        g.linearRampToValueAtTime(0,now+seconds);
        track.source.stop(now+seconds+.02);
      }catch(e){}
    }
    function start(mode,buffer,offset){
      const now=ctx.currentTime;
      const source=ctx.createBufferSource(),gain=ctx.createGain();
      const startAt=Math.max(0,Math.min(offset||0,buffer.duration-FADE-.1));
      source.buffer=buffer;source.connect(gain);gain.connect(bus);
      gain.gain.setValueAtTime(0,now);gain.gain.linearRampToValueAtTime(1,now+(current?FADE:.35));
      const next={mode,source,gain,start:now-startAt,end:now+buffer.duration-startAt};
      live.add(next);
      source.onended=()=>{live.delete(next);try{source.disconnect();gain.disconnect();}catch(e){}if(current===next)current=null;};
      try{source.start(now,startAt);}catch(e){live.delete(next);return;}
      if(current)retire(current,Math.min(FADE,Math.max(.03,current.end-now)));
      current=next;paused=null;
    }
    function tick(){
      if(!desired||!ctx||ctx.state!=='running')return;
      const buffer=buffers.get(desired);
      if(!buffer)return;
      if(!current||current.mode!==desired||current.end-ctx.currentTime<=FADE){
        const offset=paused?.mode===desired?paused.offset:0;
        start(desired,buffer,offset);
      }
    }
    function update(mode,v){
      if(!paths[mode]||!(v>0)){stop();return;}
      volume=Math.max(0,Math.min(1,v));
      if(!setup())return;
      // Smooth volume changes independently of phase fades.
      bus.gain.setTargetAtTime(volume,ctx.currentTime,.04);
      if(desired!==mode){
        desired=mode;const version=++token;
        load(mode).then(()=>{if(version===token)tick();}).catch(()=>{});
        // Only the upcoming clip is warmed; never block gameplay on a download.
        const next={calm:'motion',motion:'tension',tension:'finale'}[mode];
        if(next)load(next).catch(()=>{});
      }else if(!buffers.has(mode)&&!pending.has(mode)){
        const version=token;load(mode).then(()=>{if(version===token)tick();}).catch(()=>{});
      }
      if(!timer)timer=setInterval(tick,200);
      tick();
    }
    function stop(reset){
      if(current&&ctx)paused={mode:current.mode,offset:Math.max(0,ctx.currentTime-current.start)};
      if(reset)paused=null;
      desired=null;++token;
      if(timer){clearInterval(timer);timer=null;}
      for(const track of live){try{track.source.stop();}catch(e){}}
      live.clear();current=null;
    }
    return {update,stop,playing:()=>!!current};
  }
  root.AVMusic={phase,create};
})(typeof window!=='undefined'?window:globalThis);
