'use strict';
(()=>{
 const KEY='av_audio_conversations_enabled';
 let fallback=true;
 function enabled(){try{const value=localStorage.getItem(KEY);return value===null?fallback:value!=='0'}catch{return fallback}}
 function refresh(){document.querySelectorAll('[data-av-audio-enabled]').forEach(input=>{input.checked=enabled()});document.querySelectorAll('[data-av-audio-status]').forEach(label=>{label.textContent=enabled()?'Activées':'Désactivées'})}
 function notify(){refresh();window.dispatchEvent(new Event('av-audio-preference-change'))}
 function set(value){fallback=!!value;try{localStorage.setItem(KEY,value?'1':'0')}catch{}notify()}
 function picker(){return '<label style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px;border:1px solid #b9985566;border-radius:10px;margin:10px 0;color:#f4d583;text-align:left;cursor:pointer"><span><strong style="display:block">Conversations audio</strong><small data-av-audio-status style="display:block;color:#b5c8d8;margin-top:3px">'+(enabled()?'Activées':'Désactivées')+'</small></span><input data-av-audio-enabled type="checkbox" role="switch" aria-label="Conversations audio" '+(enabled()?'checked':'')+' style="width:24px;height:24px;flex:none;accent-color:#52e77f"></label>'}
 document.addEventListener('change',e=>{if(e.target?.matches?.('[data-av-audio-enabled]'))set(e.target.checked)});
 window.addEventListener('storage',e=>{if(e.key===KEY)notify()});
 window.AVAudioPreferences={enabled,set,picker};
})();
