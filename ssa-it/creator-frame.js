(() => {
 'use strict';
 // The main app loads this page in a sandbox WITHOUT allow-same-origin.
 // No access to parent storage or login; only the public handle in the URL fragment.
 // Direct navigation is deliberately inert.
 if(window.top===window||window.origin!=='null'){document.getElementById('status').textContent='Открой профиль через Сайток.';return;}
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
 let timeout=setTimeout(()=>{status.hidden=false;status.textContent='Если карточка не появилась, открой профиль на официальном сайте. Ограничения определяет TikTok.';},12000);
 // Script runs only in this isolated opaque-origin wrapper, not the main site.
 const script=document.createElement('script');script.async=true;script.src='https://www.tiktok.com/embed.js';
 script.addEventListener('error',()=>{clearTimeout(timeout);status.hidden=false;status.textContent='Не удалось загрузить официальный виджет TikTok.';});
 const observer=new MutationObserver(()=>{
  const frame=slot.querySelector('iframe');
  if(frame){clearTimeout(timeout);status.textContent='Официальный виджет TikTok. Если видео недоступны, открой профиль.';observer.disconnect();}
 });
 observer.observe(slot,{subtree:true,childList:true});
 document.head.append(script);
})();
