(() => {
 'use strict';
 // The main app loads this page in a sandbox WITHOUT allow-same-origin.
 // No access to parent storage or login; only the public handle in the URL fragment.
 // Direct navigation is deliberately inert.
 if(window.top===window||window.origin!=='null'){document.getElementById('status').textContent='Открой профиль через Сайток.';return;}
 const report=(state,url)=>window.parent.postMessage({type:'saitok-creator-status',state,url},location.origin);
 const status=document.getElementById('status'),direct=document.getElementById('direct'),slot=document.getElementById('embed');
 let handle='';try{handle=decodeURIComponent(location.hash.slice(1));}catch{}
 if(!/^[A-Za-z0-9._]{1,32}$/.test(handle)){status.textContent='Некорректное имя публичного автора.';return;}
 const url='https://www.tiktok.com/@'+handle;
 direct.href=url;
 // Official Creator Profile Embed markup documented by TikTok for Developers:
 // https://developers.tiktok.com/docs/en/embed-creator-profiles
 const quote=document.createElement('blockquote');quote.className='tiktok-embed';quote.cite=url;
 quote.dataset.uniqueId=handle;quote.dataset.embedType='creator';quote.style.maxWidth='720px';quote.style.minWidth='288px';
 const section=document.createElement('section'),a=document.createElement('a');
 a.href=url;a.target='_blank';a.rel='noopener noreferrer';a.textContent='@'+handle+' · TikTok';section.append(a);quote.append(section);slot.append(quote);
 let timeout=setTimeout(()=>{status.hidden=false;status.textContent='TikTok не ответил вовремя. Открой профиль на официальном сайте.';report('timeout');},10000);
 // Script runs only in this isolated opaque-origin wrapper, not the main site.
 const script=document.createElement('script');script.async=true;script.src='https://www.tiktok.com/embed.js';
 script.addEventListener('error',()=>{clearTimeout(timeout);status.hidden=false;status.textContent='Не удалось загрузить официальный виджет TikTok.';report('error');});
 const observer=new MutationObserver(()=>{
  const frame=slot.querySelector('iframe');
  if(frame&&frame.getAttribute('src')){
   const src=frame.src;observer.disconnect();clearTimeout(timeout);
   // The vendor's real iframe must run as its own cross-origin document.
   // Keeping it nested under our opaque sandbox breaks its cookie handling.
   // Parent independently validates the exact official creator embed path.
   frame.remove();status.textContent='Открывается официальная карточка TikTok.';report('widget',src);
  }
 });
 observer.observe(slot,{subtree:true,childList:true,attributes:true,attributeFilter:['src']});
 document.head.append(script);
})();
