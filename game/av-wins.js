/* KHALAM — cumulative duel records, isolated by local player identity. */
(function(){
 'use strict';
 let cache=[], cacheKey=null;
 const validId=id=>typeof id==='string'&&/^[a-f0-9]{24}$/.test(id);
 const n=x=>Number.isSafeInteger(x)&&x>=0?x:0;
 function key(){try{return 'av_duel_records_v1_'+(localStorage.getItem('av_profile_secret')||'local')}catch{return 'av_duel_records_v1_local'}}
 function read(){const k=key();if(k!==cacheKey){cache=[];cacheKey=k}try{const raw=localStorage.getItem(k);if(raw!==null){const a=JSON.parse(raw);if(Array.isArray(a))cache=a}}catch{}return cache}
 function store(a){cache=a;cacheKey=key();try{localStorage.setItem(cacheKey,JSON.stringify(a))}catch{}}
 function opponent(s){
   if(s?.size!==2||!s.players?.some(p=>p.seat!==s.seat&&!p.virtual))return null;
   const f=s.friends?.filter(p=>validId(p.id));return f?.length===1?f[0].id:null;
 }
 function series(s){return {wins:n(s?.series?.wins?.[s.seat]),losses:n(s?.series?.wins?.[3-s.seat]),draws:n(s?.series?.draws),played:n(s?.series?.played)}}
 function observe(s,session){
   const id=opponent(s),room=session?.token;
   if(!id||typeof room!=='string'||!room||session.code!==s.code)return;
   const v=series(s);if(!v.played||v.wins+v.losses+v.draws!==v.played)return;
   const a=read(),i=a.findIndex(r=>r.room===room&&r.opponent===id);
   if(i>=0&&n(a[i].played)>=v.played)return;
   const entry={room,opponent:id,...v};
   if(i<0)a.push(entry);else a[i]=entry;store(a);
 }
 function against(id){
   const a=read();return a.filter(r=>r.opponent===id).reduce((v,r)=>({wins:v.wins+n(r.wins),losses:v.losses+n(r.losses),draws:v.draws+n(r.draws),played:v.played+n(r.played)}),{wins:0,losses:0,draws:0,played:0});
 }
 function current(s,session){const id=opponent(s);if(!id||!session?.token)return series(s);observe(s,session);const a=against(id);return a.played>=series(s).played?a:series(s)}
 window.AVWins={observe,against,current,opponent};
})();
