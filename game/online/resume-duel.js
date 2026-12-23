/* Reopen a suspended duel before displaying the home screen. */
(function(){
'use strict';
const ACTIVE='av_online_active',MATCH='av_resume_duel',PENDING='av_pending_duel_invitation';
const get=k=>{try{return localStorage.getItem(k)}catch{return null}};
const remove=k=>{try{localStorage.removeItem(k)}catch{}};
const parse=k=>{try{return JSON.parse(get(k)||'null')}catch{return null}};
const api=['localhost','127.0.0.1'].includes(location.hostname)?'http://localhost:10000':'https://atoutvie-multijoueur.onrender.com';
let checking=false,redirecting=false;
async function resume(){
 if(checking||redirecting||document.hidden)return;
 const code=get(ACTIVE),session=code&&parse('av_online_'+code);
 if(!code||!session?.token||session.code!==code||parse(PENDING)?.session?.code===code)return;
 checking=true;
 const known=get(MATCH)===code;
 const go=()=>{if(get(ACTIVE)!==code)return;redirecting=true;location.replace('online.html?room='+encodeURIComponent(code)+'&resume=1')};
 // Existing sessions are checked against the server, not merely a stale local flag.
 const veil=document.createElement('div');veil.id='av-resume-check';veil.setAttribute('role','status');veil.style.cssText='position:fixed;inset:0;z-index:2147483000;background:#071323;display:grid;place-content:center;text-align:center;color:#f5d584;font:600 18px Georgia,serif';veil.textContent='Vérification de ta partie…';document.documentElement.append(veil);
 try{
  const r=await fetch(api+'/rooms/'+encodeURIComponent(code),{headers:{Authorization:'Bearer '+session.token},cache:'no-store',signal:AbortSignal.timeout(8000)});
  if(r.status===401||r.status===404){if(get(ACTIVE)===code){remove(ACTIVE);remove(MATCH);remove('av_online_'+code)}return}
  if(!r.ok)throw Error('Connexion impossible');
  const state=await r.json();
  if(['play','balance','decisive'].includes(state.phase)){go();return}
  if(get(MATCH)===code)remove(MATCH);
  if(state.phase==='abandoned'&&get(ACTIVE)===code){remove(ACTIVE);remove('av_online_'+code)}
 }catch(e){if(known)go()}
 finally{checking=false;if(!redirecting)veil.remove()}
}
resume();
window.addEventListener('pageshow',resume);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)resume()});
window.addEventListener('online',resume);
})();
