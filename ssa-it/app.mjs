import {ORIGIN,STORAGE_KEY,DEFAULTS,DEFAULT_CREATORS,parseCreator,safeCreatorEmbedUrl,parsePost,embedUrl,normalizeState,addUnique,reminderDue} from './core.mjs?v=3';
const $=id=>document.getElementById(id);
let state;
try{state=normalizeState(JSON.parse(localStorage.getItem(STORAGE_KEY)||'{}'));}catch{state=normalizeState();}
let current=null,frame=null,timer=null,tab='queue';
const placeholder=$('placeholder');
const listLabels={queue:'Очередь',favorites:'Избранное',history:'История'};
function save(){try{localStorage.setItem(STORAGE_KEY,JSON.stringify(state));}catch{/* The app still works in memory. */}}
function settings(){
 const s=state.settings,root=document.documentElement;
 const theme=s.theme==='system'?(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'):s.theme;
 root.dataset.theme=theme;root.dataset.mode=s.mode;root.style.setProperty('--accent',s.accent);
 const rgb=s.accent.slice(1).match(/../g).map(x=>parseInt(x,16));
 const linear=rgb.map(v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4;});
 const luminance=.2126*linear[0]+.7152*linear[1]+.0722*linear[2];
 root.style.setProperty('--accent-ink',luminance>.179?'#100800':'#fff');
 document.querySelector('meta[name="theme-color"]').content=theme==='light'?'#ffffff':theme==='amoled'?'#000':'#141414';
 $('theme').value=s.theme;$('accent').value=s.accent;$('mode').value=s.mode;$('reminder').checked=s.reminder;$('reminder-time').value=s.reminderTime;$('reminder-time').disabled=!s.reminder;
}
function patchSetting(patch){state.settings=normalizeState({settings:{...state.settings,...patch}}).settings;save();settings();checkReminder();}
function checkReminder(){
 const day=reminderDue(state.settings);
 if(day){state.settings.reminderDay=day;save();$('reminder-banner').hidden=false;}
 if(!state.settings.reminder)$('reminder-banner').hidden=true;
}
function error(text=''){$('input-error').textContent=text;$('input-error').hidden=!text;$('post-url').setAttribute('aria-invalid',String(Boolean(text)));}
function validated(){
 const text=$('post-url').value.trim(),post=parsePost(text);
 if(!post){
  let short=false;try{const u=new URL(text);short=u.protocol==='https:'&&['vm.tiktok.com','vt.tiktok.com','www.tiktok.com'].includes(u.hostname)&&(/^\/(?:t\/|[A-Za-z0-9]+\/?$)/.test(u.pathname));}catch{}
  error(short?'Это короткая ссылка. Открой её на официальном сайте TikTok и скопируй полную ссылку из адресной строки.':'Нужна полная HTTPS-ссылка на публичное видео или фотопост TikTok: https://www.tiktok.com/@…/video/…');
  return null;
 }
 error();return post;
}
function removeFrame(){if(timer!==null){clearTimeout(timer);timer=null;}if(frame){frame.remove();frame=null;}}
function open(post){
 // The only network action: creating one official embed after a specific user action.
 // Never automatically opens local history/queue or preloads other posts.
 removeFrame();current=post;placeholder.hidden=true;
 $('post-label').textContent='@'+post.handle;
 $('post-url').value=post.url;
 $('player-status').textContent='Загружается официальный плеер TikTok…';
 $('retry-player').hidden=false;
 const embed=document.createElement('iframe');embed.id='tiktok-player';
 embed.title='Официальный встроенный плеер TikTok';
 embed.setAttribute('allow','fullscreen; encrypted-media; picture-in-picture');
 embed.setAttribute('allowfullscreen','');
 embed.setAttribute('sandbox','allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox allow-presentation');
 embed.setAttribute('referrerpolicy','strict-origin-when-cross-origin');
 embed.src=embedUrl(post);frame=embed;$('player-wrap').append(embed);
 state.history=addUnique(state.history,post,60,true);save();render();
 $('open-post').hidden=false;$('open-post').href=post.url;
 timer=setTimeout(()=>{if(frame===embed)$('player-status').textContent='TikTok не подтвердил готовность плеера. Повтори загрузку или открой оригинал.';},12000);
 embed.addEventListener('error',()=>{if(frame===embed){clearTimeout(timer);timer=null;$('player-status').textContent='Не удалось загрузить плеер TikTok. Повтори или открой оригинал.';}});
}
function closePlayer(){
 removeFrame();current=null;placeholder.hidden=false;$('post-label').textContent='Ожидание ссылки';$('player-status').textContent='';$('open-post').hidden=true;
 $('open-post').href=ORIGIN+'/';$('retry-player').hidden=true;render();
}
function render(){
 $('item-count').textContent=String(state[tab].length);
 for(const btn of document.querySelectorAll('[data-tab]'))btn.setAttribute('aria-pressed',String(btn.dataset.tab===tab));
 $('empty-list').hidden=state[tab].length!==0;$('clear-list').hidden=!state[tab].length;
 const nodes=state[tab].map((item,i)=>{
  const row=document.createElement('div');row.className='item';row.setAttribute('aria-current',String(current?.id===item.id));
  const play=document.createElement('button');play.className='item-play';play.type='button';play.setAttribute('aria-label','Открыть пост @'+item.handle);
  const thumb=document.createElement('span');thumb.className='thumb';thumb.setAttribute('aria-hidden','true');thumb.textContent=item.type==='photo'?'▧':'▶';
  const copy=document.createElement('span');copy.className='copy';const title=document.createElement('strong');title.textContent='@'+item.handle;
  const detail=document.createElement('small');detail.textContent=(item.type==='photo'?'Фото':'Видео')+' · '+item.id;
  copy.append(title,detail);play.append(thumb,copy);play.addEventListener('click',()=>open(item));
  const remove=document.createElement('button');remove.type='button';remove.className='item-remove';remove.textContent='×';remove.setAttribute('aria-label','Удалить пост '+(i+1)+' из раздела');
  remove.addEventListener('click',()=>{state[tab]=state[tab].filter(p=>p.id!==item.id);save();render();});row.append(play,remove);return row;
 });
 $('items').replaceChildren(...nodes);
 const idx=current?state.queue.findIndex(p=>p.id===current.id):-1;
 $('previous').disabled=idx<=0;$('next').disabled=!state.queue.length||idx>=state.queue.length-1;
 $('favorite').disabled=!current;$('close-player').disabled=!current;
 const liked=!!current&&state.favorites.some(p=>p.id===current.id);$('favorite').setAttribute('aria-pressed',String(liked));$('favorite').firstChild.textContent=liked?'★ ':'☆ ';
}
function step(n){
 const idx=current?state.queue.findIndex(p=>p.id===current.id):-1;
 const post=state.queue[idx+n];if(post)open(post);
}
$('post-form').addEventListener('submit',e=>{e.preventDefault();const p=validated();if(p)open(p);});
$('post-url').addEventListener('input',()=>error());
$('add-queue').addEventListener('click',()=>{
 const p=validated();if(!p)return;
 if(state.queue.some(x=>x.id===p.id)){tab='queue';render();$('player-status').textContent='Пост уже в очереди.';return;}
 if(state.queue.length>=60){error('Очередь заполнена (60 постов). Удали один из них.');return;}
 state.queue=addUnique(state.queue,p);save();tab='queue';render();$('player-status').textContent='Пост добавлен в очередь. Нажми на него, чтобы открыть.';
});
$('retry-player').addEventListener('click',()=>{if(current)open(current);});
$('favorite').addEventListener('click',()=>{
 if(!current)return;
 if(state.favorites.some(x=>x.id===current.id))state.favorites=state.favorites.filter(x=>x.id!==current.id);
 else state.favorites=addUnique(state.favorites,current,100,true);
 save();render();
});
$('previous').addEventListener('click',()=>step(-1));$('next').addEventListener('click',()=>step(1));$('close-player').addEventListener('click',closePlayer);
for(const button of document.querySelectorAll('[data-tab]'))button.addEventListener('click',()=>{tab=button.dataset.tab;render();});
$('clear-list').addEventListener('click',()=>{if(confirm('Очистить раздел «'+listLabels[tab]+'» на этом устройстве?')){state[tab]=[];save();render();}});
$('full').addEventListener('click',()=>{if(document.fullscreenElement){void document.exitFullscreen().catch(()=>{});}else if($('stage').requestFullscreen){void $('stage').requestFullscreen().catch(()=>{$('player-status').textContent='Полноэкранный режим недоступен в этом браузере.';});}});
document.addEventListener('keydown',e=>{
 if(state.settings.view!=='manual'||e.repeat||!e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||$('settings').open||e.target instanceof Element&&e.target.closest('input,textarea,select,button,a,[contenteditable="true"]'))return;
 if(e.key==='ArrowDown'&&!$('next').disabled){e.preventDefault();step(1);}
 else if(e.key==='ArrowUp'&&!$('previous').disabled){e.preventDefault();step(-1);}
});
window.addEventListener('message',e=>{
 // Official documented player event, only from the actual current iframe.
 if(!frame||e.source!==frame.contentWindow||e.origin!==ORIGIN||!e.data||typeof e.data!=='object'||e.data['x-tiktok-player']!==true)return;
 if(e.data.type==='onPlayerReady'){
  if(timer!==null){clearTimeout(timer);timer=null;}
  $('player-status').textContent='Плеер готов. Используй его собственные элементы управления.';
 } else if(e.data.type==='onPlayerError'||e.data.type==='onError'){
  if(timer!==null){clearTimeout(timer);timer=null;}
  $('player-status').textContent='TikTok не смог открыть этот пост. Проверь ссылку или открой оригинал.';
 }
});
// Public creator feed. Stored handles are local only; embeds start after user consent.
let feedGeneration=0;
const creatorCards=new Map();
const startDescriptions={tiktok:'Официальный аккаунт TikTok',tiktokcreators:'Официальное сообщество авторов',duolingobrasil:'Публичный аккаунт Duolingo Brasil'};
function stopCreator(entry){
 if(entry.timer!==null){clearTimeout(entry.timer);entry.timer=null;}
 if(entry.observer){entry.observer.disconnect();entry.observer=null;}
 entry.phase='idle';entry.timedOut=false;
 if(entry.frame){entry.frame.remove();entry.frame=null;}
 entry.retry.hidden=true;entry.status.textContent='Недавние публичные видео появятся после разрешения загрузки.';
}
function armCreatorTimeout(entry,f,message){
 if(entry.timer!==null||entry.frame!==f)return;
 entry.timer=setTimeout(()=>{
   if(entry.frame===f){entry.status.textContent=message;entry.timer=null;entry.timedOut=true;}
 },12000);
}
function attachCreator(entry){
 stopCreator(entry);
 const f=document.createElement('iframe');f.className='creator-frame creator-bootstrap';f.title='Подключение официального профиля @'+entry.handle;
 f.setAttribute('sandbox','allow-scripts allow-popups allow-popups-to-escape-sandbox allow-presentation');
 f.setAttribute('allow','fullscreen');f.setAttribute('referrerpolicy','strict-origin-when-cross-origin');f.loading='lazy';
 f.src='creator-frame.html?v=2&r='+ ++feedGeneration+'#'+encodeURIComponent(entry.handle);
 entry.phase='bootstrap';entry.frame=f;entry.card.append(f);entry.retry.hidden=false;entry.status.textContent='Подключим карточку TikTok при просмотре.';
 const timed=()=>{if(entry.frame!==f||entry.phase!=='bootstrap'||entry.timedOut)return;entry.status.textContent='Подключение официальной карточки TikTok…';armCreatorTimeout(entry,f,'TikTok не ответил вовремя. Повтори или открой профиль.');};
 if('IntersectionObserver' in window){
  entry.observer=new IntersectionObserver(items=>{if(items.some(x=>x.isIntersecting)){entry.observer?.disconnect();entry.observer=null;timed();}});
  entry.observer.observe(entry.card);
 }else timed();
 f.addEventListener('load',timed);
 f.addEventListener('error',()=>{if(entry.frame===f){clearTimeout(entry.timer);entry.timer=null;entry.status.textContent='Карточка недоступна. Повтори или открой профиль.';}});
}
function showProvider(entry,raw){
 const safe=safeCreatorEmbedUrl(raw,entry.handle);
 if(!safe){if(entry.timer!==null){clearTimeout(entry.timer);entry.timer=null;}entry.timedOut=true;entry.status.textContent='TikTok не вернул ожидаемую официальную карточку. Открой профиль или повтори.';return;}
 stopCreator(entry);
 const f=document.createElement('iframe');
 f.className='creator-frame';f.title='Официальный профиль @'+entry.handle;
 // This is a remote TikTok-origin iframe, NOT our local wrapper. Its standard
 // origin is necessary for the vendor widget to work. Same-origin policy keeps
 // the parent SSAIT origin separate; browser cookie policies remain in force.
 f.setAttribute('sandbox','allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox allow-presentation');
 f.setAttribute('allow','fullscreen; encrypted-media');f.setAttribute('allowfullscreen','');
 f.setAttribute('referrerpolicy','strict-origin-when-cross-origin');f.loading='eager';
 f.src=safe;
 entry.phase='provider';entry.frame=f;entry.card.append(f);entry.retry.hidden=false;
 entry.status.textContent='Загружается официальная вставка TikTok…';
 armCreatorTimeout(entry,f,'TikTok не подтвердил загрузку. Повтори или открой профиль.');
 f.addEventListener('load',()=>{
  if(entry.frame!==f)return;
  clearTimeout(entry.timer);entry.timer=null;
  entry.status.textContent='Вставка TikTok открыта. Если видео не появились, повтори или открой профиль.';
 });
 f.addEventListener('error',()=>{if(entry.frame===f){clearTimeout(entry.timer);entry.timer=null;entry.status.textContent='Вставка недоступна. Повтори или открой профиль.';}});
}
function buildCreator(handle){
 const card=document.createElement('article');card.className='creator-card';card.dataset.creator=handle;
 const head=document.createElement('div');head.className='creator-head';
 const avatar=document.createElement('span');avatar.className='creator-avatar';avatar.textContent=handle.slice(0,1).toUpperCase();avatar.setAttribute('aria-hidden','true');
 const label=document.createElement('div');label.className='creator-label';const name=document.createElement('strong');name.textContent='@'+handle;
 const detail=document.createElement('small');detail.textContent=startDescriptions[handle]||'Выбранный публичный автор';label.append(name,detail);
 const external=document.createElement('a');external.href=ORIGIN+'/@'+handle;external.target='_blank';external.rel='noopener noreferrer';external.className='creator-link';external.textContent='Профиль';external.title='Открыть официальный профиль';
 const remove=document.createElement('button');remove.type='button';remove.className='creator-remove';remove.textContent='×';remove.setAttribute('aria-label','Удалить @'+handle+' из Сайтока');
 remove.addEventListener('click',()=>{state.creators=state.creators.filter(x=>x!==handle);save();renderFeed();});
 head.append(avatar,label,external,remove);card.append(head);
 const tools=document.createElement('div');tools.className='creator-status';
 const status=document.createElement('p');status.setAttribute('role','status');status.textContent='Недавние публичные видео появятся после разрешения загрузки.';
 const retry=document.createElement('button');retry.type='button';retry.className='creator-retry';retry.textContent='Повторить';retry.hidden=true;tools.append(status,retry);card.append(tools);
 const entry={handle,card,status,retry,frame:null,timer:null,observer:null,phase:'idle'};
 retry.addEventListener('click',()=>{if(state.settings.feedEnabled&&state.settings.view==='feed')attachCreator(entry);});
 return entry;
}
function renderFeed(force=false){
 const enabled=state.settings.feedEnabled&&state.settings.view==='feed';
 $('feed-consent').hidden=enabled;
 $('feed-disable').hidden=!enabled;$('feed-refresh').hidden=!enabled;
 $('creator-empty').hidden=state.creators.length!==0;
 for(const [handle,entry] of creatorCards){
   if(!state.creators.includes(handle)){stopCreator(entry);entry.card.remove();creatorCards.delete(handle);}
 }
 const host=$('creator-grid');
 for(const handle of state.creators){
   let entry=creatorCards.get(handle);
   if(!entry){entry=buildCreator(handle);creatorCards.set(handle,entry);host.append(entry.card);}
   if(enabled){if(force||!entry.frame)attachCreator(entry);}
   else if(entry.frame)stopCreator(entry);
 }
}
window.addEventListener('message',e=>{
 // The opaque wrapper can report a few UI states and one strictly validated
 // official creator embed URL. It has no access to parent storage or login.
 if(e.origin!=='null'||!e.data||e.data.type!=='saitok-creator-status')return;
 const entry=[...creatorCards.values()].find(x=>x.phase==='bootstrap'&&x.frame&&x.frame.contentWindow===e.source);
 if(!entry)return;
 if(e.data.state==='widget'){showProvider(entry,e.data.url);return;}
 const msg={error:'Не удалось загрузить официальный виджет. Повтори или открой профиль.',
  timeout:'TikTok не ответил вовремя. Повтори или открой профиль.'}[e.data.state];
 if(!msg)return;
 if(entry.timer!==null){clearTimeout(entry.timer);entry.timer=null;}
 entry.timedOut=true;entry.status.textContent=msg;
});
function setView(view){
 if(!['feed','manual'].includes(view))return;
 if(state.settings.view==='manual'&&view==='feed'&&frame)closePlayer();
 state.settings.view=view;save();
 $('feed').hidden=view!=='feed';$('manual').hidden=view!=='manual';
 for(const button of document.querySelectorAll('[data-view]'))button.setAttribute('aria-pressed',String(button.dataset.view===view));
 // Removing the other view's frames stops any vendor playback and network work.
 renderFeed();
}
function creatorError(text=''){$('creator-error').textContent=text;$('creator-error').hidden=!text;$('creator-input').setAttribute('aria-invalid',String(!!text));}
$('creator-form').addEventListener('submit',e=>{
 e.preventDefault();const handle=parseCreator($('creator-input').value);
 if(!handle){creatorError('Укажи @имя автора или полную HTTPS-ссылку на его публичный профиль TikTok.');return;}
 if(state.creators.includes(handle)){creatorError('Этот автор уже есть в ленте.');return;}
 if(state.creators.length>=12){creatorError('В ленте максимум 12 источников. Удали один из них.');return;}
 state.creators.push(handle);save();$('creator-input').value='';creatorError();renderFeed();
});
$('creator-input').addEventListener('input',()=>creatorError());
$('creator-reset').addEventListener('click',()=>{state.creators=[...DEFAULT_CREATORS];save();renderFeed();});
$('feed-enable').addEventListener('click',()=>{patchSetting({feedEnabled:true});renderFeed();});
$('feed-disable').addEventListener('click',()=>{patchSetting({feedEnabled:false});renderFeed();});
$('feed-refresh').addEventListener('click',()=>renderFeed(true));
for(const button of document.querySelectorAll('[data-view]'))button.addEventListener('click',()=>setView(button.dataset.view));

$('settings-open').addEventListener('click',()=>{$('settings').showModal();});
for(const id of ['settings-close','settings-done'])$(id).addEventListener('click',()=>$('settings').close());
for(const id of ['theme','accent','mode'])$(id).addEventListener('input',()=>patchSetting({[id]:$(id).value}));
$('reminder').addEventListener('change',()=>patchSetting({reminder:$('reminder').checked}));
$('reminder-time').addEventListener('change',()=>patchSetting({reminderTime:$('reminder-time').value,reminderDay:''}));
$('reminder-dismiss').addEventListener('click',()=>{$('reminder-banner').hidden=true;});
$('reset-settings').addEventListener('click',()=>patchSetting({theme:DEFAULTS.theme,accent:DEFAULTS.accent,mode:DEFAULTS.mode}));
matchMedia('(prefers-color-scheme: dark)').addEventListener('change',()=>{if(state.settings.theme==='system')settings();});
setInterval(checkReminder,30000);
settings();render();setView(state.settings.view);checkReminder();
