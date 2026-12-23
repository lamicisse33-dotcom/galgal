/* Documentation pages use the same stored preference as the game. */
(()=>{
  'use strict';
  const key='atoutvie-language', url=new URL(location.href);
  const match=url.pathname.match(/(comment-jouer|a-propos|fiche-technique)(-en|-ar)?\.html$/);
  if(!match)return;
  const page=match[1], current=match[2]==='-en'?'en':match[2]==='-ar'?'ar':'fr';
  const explicit=url.searchParams.get('lang');
  let preferred='en';
  try{if(localStorage.getItem(key)==='fr')preferred='fr'}catch{}
  if(explicit==='fr'||explicit==='en'){
    preferred=explicit;
    try{localStorage.setItem(key,preferred)}catch{}
    url.searchParams.delete('lang');
    history.replaceState(null,'',url.href);
  }
  if(page!=='a-propos'&&current!=='ar'&&current!==preferred){
    url.pathname=url.pathname.replace(/(?:-en)?\.html$/,preferred==='en'?'-en.html':'.html');
    location.replace(url.href);return;
  }
  // The Arabic guide is an independent reference, not an application language.
  document.addEventListener('DOMContentLoaded',()=>{
    document.querySelectorAll('a[hreflang="fr"],a[hreflang="en"]').forEach(a=>{
      if(a.href&&!a.href.includes('?lang=')){const target=new URL(a.href);target.searchParams.set('lang',a.hreflang);a.href=target.href;}
    });
  });
  window.addEventListener('storage',e=>{
    if(page!=='a-propos'&&e.key===key&&current!=='ar'&&['fr','en'].includes(e.newValue)&&current!==e.newValue){
      url.pathname=url.pathname.replace(/(?:-en)?\.html$/,e.newValue==='en'?'-en.html':'.html');location.replace(url.href);
    }
  });
})();
