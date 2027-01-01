/*
 * ssaitok: original local browser toolbar, no network requests or persisted state.
 * Runs only when the user explicitly launches the bookmark on the official site.
 */
(() => {
  'use strict';
  const official = () => window === window.top && location.protocol === 'https:' &&
    !location.port && (location.hostname === 'www.tiktok.com' || location.hostname === 'tiktok.com');
  const publicRoute = () => official() && (
    /^\/(?:foryou|following|explore|search)?\/?$/.test(location.pathname) ||
    /^\/@[a-zA-Z0-9._]{1,24}(?:\/video\/\d+)?\/?$/.test(location.pathname) ||
    /^\/tag\/[^/]+\/?$/.test(location.pathname)
  );
  if (!official()) { alert('ssaitok: откройте официальный сайт https://www.tiktok.com/ и нажмите эту закладку там.'); return; }
  const key = Symbol.for('ssaitok.browser.v1');
  if (typeof window[key]?.dispose === 'function') { window[key].dispose(); return; }
  if (!publicRoute()) { alert('ssaitok: войдите или зарегистрируйтесь в официальном TikTok. Затем откройте ленту и нажмите закладку.'); return; }

  const ctrl = new AbortController();
  const on = (target, type, fn, opts={}) => target.addEventListener(type, fn, {...opts, signal:ctrl.signal});
  const host = document.createElement('div');
  host.setAttribute('data-ssaitok-toolbar','v1');
  const root = host.attachShadow({mode:'open'});
  const icon = {
    back:'<path d="m15 18-6-6 6-6"/>',
    forward:'<path d="m9 6 6 6-6 6"/>',
    refresh:'<path d="M20 6v5h-5M20 11a8 8 0 1 0-1 6"/>',
    home:'<path d="m3 10 9-7 9 7v10H3zM9 20v-6h6v6"/>',
    search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/>',
    prev:'<path d="m7 15 5-6 5 6"/>',
    next:'<path d="m7 9 5 6 5-6"/>',
    play:'<path d="m9 5 11 7-11 7Z"/>',
    pause:'<path d="M9 5v14M15 5v14"/>',
    volume:'<path d="M3 9h4l5-4v14l-5-4H3zM16 9a5 5 0 0 1 0 6M19 6a9 9 0 0 1 0 12"/>',
    mute:'<path d="M3 9h4l5-4v14l-5-4H3zM16 9l5 6M21 9l-5 6"/>',
    pip:'<rect x="3" y="4" width="18" height="16" rx="3"/><rect x="12" y="12" width="7" height="5" rx="1"/>',
    profile:'<circle cx="12" cy="8" r="3.3"/><path d="M4.5 20v-1a7.5 7.5 0 0 1 15 0v1"/>',
    settings:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/>',
    collapse:'<path d="M5 10h14M5 14h14"/>',
    close:'<path d="m6 6 12 12M18 6 6 18"/>'
  };
  // Construct all nodes directly (no innerHTML/Trusted Types dependency).
  const element=(tag,attrs={},children=[])=>{
    const node=document.createElement(tag);
    for(const [name,value] of Object.entries(attrs))if(value!==false)node.setAttribute(name,value===true?'':String(value));
    node.append(...children);return node;
  };
  const svg=name=>{
    const ns='http://www.w3.org/2000/svg', node=document.createElementNS(ns,'svg');
    for(const [k,v] of Object.entries({viewBox:'0 0 24 24',fill:'none',stroke:'currentColor','stroke-width':'1.7','stroke-linecap':'round','stroke-linejoin':'round','aria-hidden':'true'}))node.setAttribute(k,v);
    for(const entry of icon[name].matchAll(/<(path|circle|rect)\s+([^>]+)\/>/g)){
      const child=document.createElementNS(ns,entry[1]);
      for(const field of entry[2].matchAll(/([a-zA-Z-]+)="([^"]*)"/g))child.setAttribute(field[1],field[2]);
      node.append(child);
    }
    return node;
  };
  const make=(name,label)=>element('button',{type:'button',class:'icon','data-action':name,title:label,'aria-label':label},[svg(name)]);
  const css = `
:host{all:initial;position:fixed;left:8px;right:8px;top:8px;z-index:2147483646;display:block;pointer-events:none;color-scheme:dark;font:400 13px "Segoe UI",Roboto,Arial,sans-serif}
*,*:before,*:after{box-sizing:border-box}
[hidden]{display:none!important}
.bar,.panel,.compact{pointer-events:auto}
.bar{background:#1b251c;color:#e5eee3;border:1px solid #536a54;border-radius:22px;box-shadow:0 6px 26px #0007;display:flex;align-items:center;gap:4px;padding:5px 7px;min-height:50px;justify-content:center;max-width:1220px;margin:auto}
.brand{font-size:16px;font-weight:600;letter-spacing:-.4px;color:#b9e8ae;white-space:nowrap;display:flex;align-items:center;gap:6px;padding:0 6px}
.mark{display:grid;place-items:center;background:#b9e8ae;color:#153718;border-radius:12px;width:30px;height:30px;font-weight:800;font-size:15px}
.group{display:flex;gap:2px;align-items:center;background:#29392b;border-radius:18px;padding:2px;flex-shrink:0}
button,input{font:inherit}
button{color:#e2eee0;cursor:pointer;white-space:nowrap}
.icon{display:inline-flex;align-items:center;justify-content:center;gap:5px;flex:0 0 auto;min-width:34px;height:34px;background:transparent;border:0;border-radius:15px;padding:0 7px}
.icon svg,.omni svg,.compact svg{width:18px;height:18px;flex-shrink:0}
.icon:hover,.compact:hover{background:#405643}
.icon:focus-visible,.compact:focus-visible,.omni:focus-visible,.command:focus-visible,input:focus-visible{outline:2px solid #b9e8ae;outline-offset:2px}
.icon:disabled{opacity:.42;cursor:default}
.icon[aria-pressed=true]{background:#b9e8ae;color:#123914}
.omni{flex:1;min-width:75px;border:1px solid #58705a;background:#202e22;border-radius:18px;padding:0 12px;height:34px;display:flex;align-items:center;gap:7px;justify-content:center;color:#e4eedf;cursor:pointer}
.omni span{max-width:145px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.omni kbd{font:400 10px sans-serif;color:#b0c1ad;white-space:nowrap}
.panel{max-width:min(420px,calc(100vw - 20px));margin:6px auto 0;background:#1b251c;color:#e5eee3;border-radius:20px;border:1px solid #536a54;padding:13px;box-shadow:0 9px 36px #0009}
.panel h2{font-size:15px;font-weight:550;margin:2px 0 10px}
.panel form{display:flex;gap:6px}
.panel input[type=search]{height:38px;min-width:0;flex:1;background:#29392b;color:#e5eee3;border:1px solid #59735b;border-radius:12px;padding:0 10px}
.command{padding:9px 13px;border:0;border-radius:12px;background:#344937;color:#e9f4e7;text-align:left}
.command.primary{background:#b9e8ae;color:#133a16;font-weight:600;text-align:center}
.choices{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px;margin-top:9px}
.note{font-size:11px;color:#b4c4b1;line-height:1.55;margin:9px 0 0}
.setting{display:flex;align-items:center;justify-content:space-between;gap:12px;font-size:13px;padding:7px 4px}
.setting input{accent-color:#b9e8ae;max-width:125px}
.compact{margin:0 auto;border:1px solid #536a54;background:#1b251c;color:#b9e8ae;border-radius:20px;box-shadow:0 6px 20px #0006;height:40px;padding:0 12px;display:flex;align-items:center;gap:7px;font-size:14px;font-weight:600}
.status{display:block;position:fixed;top:72px;left:50%;transform:translateX(-50%);border-radius:11px;background:#1b251c;color:#e5eee3;border:1px solid #536a54;padding:8px 13px;font-size:12px;max-width:90vw;pointer-events:none;box-shadow:0 6px 20px #0005}.status:empty{display:none}
@media(max-width:800px){.brand .word{display:none}.brand{padding:0 1px}.icon{min-width:30px;height:30px;padding:0 5px}.bar{gap:3px;padding:4px}.group{gap:1px;padding:1px}.omni{min-width:38px;max-width:50px;padding:0 7px}.omni span,.omni kbd,.account span{display:none}.brand .mark{width:27px;height:27px;border-radius:10px}}
@media(max-width:540px){:host{left:3px;right:3px;top:4px}.bar{flex-wrap:wrap;border-radius:17px;gap:3px;justify-content:center}.omni{min-width:34px;max-width:none;flex:0 0 35px}.icon{min-width:27px;height:29px;padding:0 4px}.icon svg{width:16px;height:16px}.brand .mark{width:24px;height:26px}.bar .group{border-radius:13px}}
`;
  const group=(label,items)=>element('div',{class:'group','aria-label':label},items);
  const localStyle=element('style',{},[css]);
  const brand=element('div',{class:'brand'},[element('span',{class:'mark'},['s']),element('span',{class:'word'},['ssaitok'])]);
  const nav=group('Навигация',[make('back','Назад'),make('forward','Вперёд'),make('refresh','Обновить (закладку нужно нажать снова)'),make('home','Лента TikTok')]);
  const omni=element('button',{type:'button',class:'omni','data-action':'search','aria-label':'Поиск и команды'},[svg('search'),element('span',{},['Поиск и команды']),element('kbd',{},['Ctrl K'])]);
  const media=group('Видеоуправление',[make('prev','Предыдущий ролик'),make('play','Играть / пауза'),make('next','Следующий ролик'),make('volume','Звук'),make('pip','Картинка в картинке')]);
  const tools=group('Аккаунт и настройки',[make('profile','Официальный аккаунт TikTok'),make('settings','Настройки ssaitok'),make('collapse','Свернуть панель'),make('close','Полностью снять оформление')]);
  const barNode=element('div',{class:'bar',role:'toolbar','aria-label':'ssaitok'},[brand,nav,omni,media,tools]);
  const compactNode=element('button',{hidden:true,class:'compact',type:'button','data-action':'expand','aria-label':'Развернуть ssaitok'},[svg('collapse'),' ssaitok']);
  const go=(path,title)=>element('button',{type:'button',class:'command','data-go':path},[title]);
  const paletteNode=element('section',{class:'panel palette',hidden:true,'aria-label':'Поиск и команды'},[
    element('h2',{},['Поиск и команды']),
    element('form',{},[element('input',{type:'search',autocomplete:'off',maxlength:160,placeholder:'Поиск TikTok или @профиль','aria-label':'Поиск TikTok'}),element('button',{class:'command primary',type:'submit'},['Найти'])]),
    element('div',{class:'choices'},[go('/foryou','Лента'),go('/following','Подписки'),go('/explore','Обзор'),go('/login','Вход'),go('/signup','Регистрация')]),
    element('p',{class:'note'},['После полного перехода или обновления нажмите закладку снова.'])
  ]);
  const settingsNode=element('section',{class:'panel settings',hidden:true,'aria-label':'Настройки ssaitok'},[
    element('h2',{},['Зелёный Material 3']),
    element('label',{class:'setting'},['Оформление страницы ',element('input',{type:'checkbox',class:'appearance',checked:true})]),
    element('label',{class:'setting'},['Громкость ',element('input',{class:'slider',type:'range',min:0,max:100,value:100,'aria-label':'Громкость видео'})]),
    element('p',{class:'note'},['Оформление страницы зависит от темы и разметки официального сайта. Вход, регистрация и аккаунт остаются внутри TikTok.'])
  ]);
  root.append(localStyle,barNode,compactNode,paletteNode,settingsNode,element('span',{class:'status',role:'status','aria-live':'polite'}));
  const $ = sel => root.querySelector(sel);
  const bar=$('.bar'), palette=$('.palette'), settings=$('.settings'), compact=$('.compact');
  const play=$('[data-action=play]'), sound=$('[data-action=volume]'), pip=$('[data-action=pip]'), slider=$('.slider');
  const appearance=$('.appearance');
  const siteStyle=document.createElement('style');
  siteStyle.textContent=`
:where(html[data-theme="dark"],html.dark,html:has(>body[data-theme="dark"])),
:where(html[data-theme="dark"],html.dark,html:has(>body[data-theme="dark"])) body,
:where(html[data-theme="dark"],html.dark,html:has(>body[data-theme="dark"])) :where(main,[role="main"],[data-e2e="user-page"]){background-color:#101910!important}
:where(html[data-theme="dark"],html.dark,html:has(>body[data-theme="dark"])) :where(main,[role="main"],[data-e2e="user-page"]) :where(h1,h2,h3,h4,p,[data-e2e="user-title"],[data-e2e="user-subtitle"]):not(:where(form,form *,[role=dialog],[role=dialog] *,button,button *,input,[contenteditable],[contenteditable] *)){font-weight:400!important}
:where(html[data-theme="dark"],html.dark,html:has(>body[data-theme="dark"])) :where(main,[role="main"]) a[aria-current="page"]{color:#b9e8ae!important}
`;
  let disposed=false, interval=0, noticeTimer=0, ownedPip=null, prefMute=null, prefVolume=null;
  const status=text=>{clearTimeout(noticeTimer);$('.status').textContent=text;noticeTimer=setTimeout(()=>{$('.status').textContent='';},4200);};
  const restore=()=>{
    if(disposed)return;disposed=true;
    ctrl.abort();clearInterval(interval);clearTimeout(noticeTimer);siteStyle.remove();host.remove();
    if(ownedPip&&document.pictureInPictureElement===ownedPip)document.exitPictureInPicture?.().catch(()=>{});
    if(window[key]?.dispose===restore)delete window[key];
  };
  // Only restore elements this invocation owns; no edits to the site's original DOM.
  window[key]={dispose:restore};
  const syncStyle=()=>{
    if(disposed)return;
    if(!publicRoute()){restore();return;}
    if(appearance.checked&&document.head){if(!siteStyle.isConnected)document.head.append(siteStyle);}
    else siteStyle.remove();
  };
  document.documentElement.append(host);
  syncStyle();
  // Do not leave an unstyled foreground element if the host page blocks CSS.
  if(getComputedStyle(host).position!=='fixed'){restore();alert('ssaitok: браузер или сайт заблокировал оформление закладки. Никаких изменений не сделано.');return;}

  const video=()=>{
    let best=null,area=0;
    for(const v of document.querySelectorAll('video')){
      const r=v.getBoundingClientRect();
      if(r.width<20||r.height<20)continue;
      const visible=Math.max(0,Math.min(innerWidth,r.right)-Math.max(0,r.left))*Math.max(0,Math.min(innerHeight,r.bottom)-Math.max(0,r.top));
      if(visible>area){area=visible;best=v;}
    }
    return best;
  };
  const refreshControls=()=>{
    if(disposed||document.hidden)return;
    if(!publicRoute()){restore();return;}
    const v=video(),playing=Boolean(v&&!v.paused),muted=Boolean(v&&v.muted);
    play.disabled=!v;sound.disabled=!v;slider.disabled=!v;
    pip.disabled=!(v&&!v.disablePictureInPicture&&document.pictureInPictureEnabled&&typeof v.requestPictureInPicture==='function');
    if(play.dataset.icon!==(playing?'pause':'play')){play.dataset.icon=playing?'pause':'play';play.replaceChildren(svg(play.dataset.icon));}play.setAttribute('aria-label',playing?'Пауза':'Играть');
    if(sound.dataset.icon!==(muted?'mute':'volume')){sound.dataset.icon=muted?'mute':'volume';sound.replaceChildren(svg(sound.dataset.icon));}sound.setAttribute('aria-pressed',String(muted));
    pip.setAttribute('aria-pressed',String(Boolean(v&&document.pictureInPictureElement===v)));
    if(v&&root.activeElement!==slider)slider.value=String(Math.round(v.volume*100));
  };
  function hidePanels(){palette.hidden=true;settings.hidden=true;}
  function showPanel(which){
    const show=which.hidden;hidePanels();
    if(show){which.hidden=false;if(which===palette)$('input[type=search]').focus();else appearance.focus();}
  }
  function navigate(path){
    // Use the official visible in-site link where possible (SPA), else top-level official navigation.
    if(!official())return;
    if(path==='/login'||path==='/signup'){restore();location.assign('https://www.tiktok.com'+path);return;}
    const a=path.startsWith('/')&&/^[a-zA-Z0-9_/@.%-]+$/.test(path)?
       [...document.querySelectorAll('a[href="'+path+'"],a[href="https://www.tiktok.com'+path+'"]')].find(a=>a.target!=='_blank'&&a.getClientRects().length):null;
    hidePanels();
    if(a){a.click();}else location.assign('https://www.tiktok.com'+path);
  }
  function scrollVideo(direction){
    if(!publicRoute())return;
    const v=video();
    let el=v?.parentElement;
    while(el&&el!==document.body&&el!==document.documentElement){
      const o=getComputedStyle(el).overflowY;
      if((o==='auto'||o==='scroll')&&el.scrollHeight>el.clientHeight+30){el.scrollBy({top:direction*el.clientHeight,behavior:'smooth'});return;}
      el=el.parentElement;
    }
    window.scrollBy({top:direction*innerHeight,behavior:'smooth'});
  }
  async function handle(action){
    if(!publicRoute()){restore();return;}
    const v=video();
    switch(action){
      case 'back':history.back();break;
      case 'forward':history.forward();break;
      case 'refresh':location.reload();break;
      case 'home':navigate('/foryou');break;
      case 'profile':navigate('/login');break;
      case 'search':showPanel(palette);break;
      case 'settings':showPanel(settings);break;
      case 'collapse':hidePanels();bar.hidden=true;compact.hidden=false;compact.focus();break;
      case 'expand':compact.hidden=true;bar.hidden=false;$('[data-action=search]').focus();break;
      case 'close':restore();break;
      case 'prev':scrollVideo(-1);break;
      case 'next':scrollVideo(1);break;
      case 'play':
        if(v){if(v.paused){try{await v.play();}catch{status('Воспроизведение не разрешено сайтом');}}else v.pause();}break;
      case 'volume':
        if(v){prefMute=!v.muted;v.muted=prefMute;}break;
      case 'pip':
        if(v&&document.pictureInPictureEnabled){
          try{if(document.pictureInPictureElement===v){await document.exitPictureInPicture();ownedPip=null;}
          else if(!v.disablePictureInPicture){await v.requestPictureInPicture();ownedPip=v;}}catch{status('Картинка в картинке недоступна для этого видео');}
        }break;
    }
    refreshControls();
  }
  on(root,'click',e=>{
    const button=e.target.closest('button');
    if(!button)return;
    if(button.dataset.action)void handle(button.dataset.action);
    else if(button.dataset.go)navigate(button.dataset.go);
  });
  on($('form'),'submit',e=>{
    e.preventDefault();
    let q=$('input[type=search]').value.trim();
    if(!q)return;
    navigate(/^@[a-zA-Z0-9._]{1,24}$/.test(q)?'/'+q:'/search?q='+encodeURIComponent(q));
  });
  on(appearance,'change',syncStyle);
  on(slider,'input',()=>{
    if(!publicRoute())return;
    const v=video();if(v){prefVolume=Number(slider.value)/100;v.volume=prefVolume;}
  });
  // Apply the user's local audio choice to new playing videos, never to login forms.
  on(document,'play',e=>{if(publicRoute()&&e.target instanceof HTMLVideoElement){if(prefMute!==null)e.target.muted=prefMute;if(prefVolume!==null)e.target.volume=prefVolume;}refreshControls();},{capture:true});
  for(const name of ['pause','volumechange','enterpictureinpicture','leavepictureinpicture'])on(document,name,refreshControls,{capture:true});
  on(document,'keydown',e=>{
    if(!publicRoute()){restore();return;}
    if(e.key==='Escape'){if(!palette.hidden||!settings.hidden){hidePanels();e.preventDefault();}return;}
    const editable=e.composedPath().some(node=>node instanceof HTMLElement&&(node.matches('input,textarea,select')||node.isContentEditable));
    if(!editable&&(e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();bar.hidden=false;compact.hidden=true;showPanel(palette);}
  },{capture:true});
  on(window,'popstate',syncStyle);on(window,'hashchange',syncStyle);
  if(window.navigation?.addEventListener){on(window.navigation,'currententrychange',syncStyle);}
  interval=setInterval(refreshControls,750);
  refreshControls();
})();
