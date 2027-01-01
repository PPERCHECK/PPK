(() => {
  'use strict';
  const by = id => document.getElementById(id);
  const el = Object.fromEntries(['home','reload','compact','pin','theme','browser','account','search','query','save','bookmarks','remove','zoom','language','saitStyle','status'].map(id => [id,by(id)]));
  const invoke = (name,args={}) => window.__TAURI__?.core?.invoke
    ? window.__TAURI__.core.invoke(name,args)
    : Promise.reject(new Error('Desktop runtime unavailable'));
  const load = (key, fallback) => {try{return JSON.parse(localStorage.getItem('saitok:'+key)) ?? fallback}catch{return fallback}};
  const store = (key,value) => {try{localStorage.setItem('saitok:'+key,JSON.stringify(value))}catch{}};
  const text = {
    ru:{feed:'Лента',reload:'Обновить',compact:'Мини',pin:'Закрепить',browser:'Браузер',account:'Аккаунт',accountHint:'Открыть официальный вход TikTok',saitStyle:'Sait',saitStyleHint:'Экспериментальное OLED-оформление ленты и профиля в тёмной теме TikTok',styleEnabled:'Оформление Sait включено (тёмная тема)',styleDisabled:'Оформление Sait выключено',find:'Найти',save:'Сохранить',bookmarks:'Закладки',official:'Официальный TikTok',query:'Поиск, @профиль или ссылка TikTok',theme:'Тема',zoom:'Масштаб TikTok',language:'Язык интерфейса',remove:'Удалить закладку',saved:'Закладка сохранена',notPublic:'Откройте видео или профиль',removed:'Закладка удалена',error:'Не удалось выполнить действие'},
    en:{feed:'Feed',reload:'Reload',compact:'Mini',pin:'Pin',browser:'Browser',account:'Account',accountHint:'Open official TikTok login',saitStyle:'Sait',saitStyleHint:'Experimental OLED styling for feed and profile in TikTok dark mode',styleEnabled:'Sait styling enabled (dark mode)',styleDisabled:'Sait styling disabled',find:'Search',save:'Bookmark',bookmarks:'Bookmarks',official:'Official TikTok',query:'Search, @profile or TikTok link',theme:'Theme',zoom:'TikTok zoom',language:'Interface language',remove:'Remove bookmark',saved:'Bookmark saved',notPublic:'Open a video or profile first',removed:'Bookmark removed',error:'Action failed'}
  };
  let lang = load('language',navigator.language?.startsWith('ru')?'ru':'en');
  if (!(lang in text)) lang='en';
  let compact = false, pin = false;
  let feedStyle=load('feed-style',false)===true;
  const setStyleButton=()=>el.saitStyle.setAttribute('aria-pressed',String(feedStyle));
  const valid = value => typeof value==='string' && /^https:\/\/www\.tiktok\.com\/@[a-zA-Z0-9._]{1,24}(?:\/video\/\d+)?$/.test(value);
  let bookmarks = load('bookmarks',[]);
  bookmarks=Array.isArray(bookmarks)?[...new Set(bookmarks.filter(valid))].slice(0,100):[];
  function status(key,error=false, detail=''){el.status.textContent=text[lang][key]+(detail?' · '+detail:'');el.status.classList.toggle('error',error)}
  function language(){
    document.documentElement.lang=lang;
    document.querySelectorAll('[data-i]').forEach(node => {node.textContent=text[lang][node.dataset.i]});
    for(const id of ['home','reload','compact','pin','theme','browser','account','save','zoom','language','remove']){
      let key=id==='home'?'feed':id;
      el[id].setAttribute('aria-label',text[lang][key]);el[id].title=text[lang][key];
    }
    el.saitStyle.title=text[lang].saitStyleHint;el.saitStyle.setAttribute('aria-label',text[lang].saitStyleHint);
    el.account.title=text[lang].accountHint;el.account.setAttribute('aria-label',text[lang].accountHint);
    el.query.placeholder=text[lang].query;el.query.setAttribute('aria-label',text[lang].query);el.language.value=lang;status('official');
  }
  async function action(name,args={}){
    try {const result=await invoke(name,args);status('official');return {ok:true,result};}
    catch(e){status('error',true,String(e).slice(0,100));return {ok:false};}
  }
  function showBookmarks(selected=''){
    el.bookmarks.replaceChildren(new Option(text[lang].bookmarks,''));
    for (const link of bookmarks) el.bookmarks.add(new Option(link.replace('https://www.tiktok.com/',''),link));
    el.bookmarks.value=selected;el.remove.disabled=!selected;
  }
  function setTheme(theme){document.documentElement.dataset.theme=theme==='light'?'light':'oled';store('theme',document.documentElement.dataset.theme)}
  setTheme(load('theme','oled'));language();showBookmarks();setStyleButton();
  if(feedStyle)action('set_feed_style',{enabled:true}).then(({ok})=>{if(!ok){feedStyle=false;store('feed-style',false);setStyleButton()}});
  el.saitStyle.addEventListener('click',async()=>{const enabled=!feedStyle;el.saitStyle.disabled=true;const {ok}=await action('set_feed_style',{enabled});el.saitStyle.disabled=false;if(ok){feedStyle=enabled;store('feed-style',enabled);setStyleButton();status(enabled?'styleEnabled':'styleDisabled')}});
  el.search.addEventListener('submit',async e=>{e.preventDefault();if(el.query.value.trim())await action('navigate',{input:el.query.value.trim()})});
  el.home.addEventListener('click',()=>action('navigate',{input:'https://www.tiktok.com/foryou'}));
  el.reload.addEventListener('click',()=>action('reload'));
  el.account.addEventListener('click',()=>action('navigate',{input:'https://www.tiktok.com/login'}));
  el.browser.addEventListener('click',()=>action('open_browser'));
  el.compact.addEventListener('click',async()=>{if((await action('view_mode',{compact:!compact})).ok){compact=!compact;el.compact.setAttribute('aria-pressed',String(compact))}});
  el.pin.addEventListener('click',async()=>{if((await action('set_pin',{enabled:!pin})).ok){pin=!pin;el.pin.setAttribute('aria-pressed',String(pin))}});
  el.theme.addEventListener('click',()=>setTheme(document.documentElement.dataset.theme==='oled'?'light':'oled'));
  el.language.addEventListener('change',()=>{lang=el.language.value;store('language',lang);language();showBookmarks(el.bookmarks.value)});
  el.zoom.addEventListener('change',()=>action('zoom',{scale:Number(el.zoom.value)}));
  el.save.addEventListener('click',async()=>{const {ok,result}=await action('current_url');if(!ok)return;if(!valid(result)){status('notPublic',true);return}bookmarks=[result,...bookmarks.filter(b=>b!==result)].slice(0,100);store('bookmarks',bookmarks);showBookmarks(result);status('saved')});
  el.bookmarks.addEventListener('change',()=>{const input=el.bookmarks.value;el.remove.disabled=!input;if(valid(input))action('navigate',{input})});
  el.remove.addEventListener('click',()=>{bookmarks=bookmarks.filter(b=>b!==el.bookmarks.value);store('bookmarks',bookmarks);showBookmarks();status('removed')});
})();
