// Public navigation only. Do not query the chat API or enumerate account data.
import { tools, games } from '../studio/catalog.js?v=20001';

const services = [
  { id: 'messenger', title: 'SSAIT Messenger', desc: 'Личные и групповые чаты, каналы, голосовые и видеозвонки.', url: '/chat/', tags: 'мессенджер чат общение сообщения переписка звонки канал группа друзья telegram телеграм', glyph: '💬' },
  { id: 'assistant', title: 'SSAIT Mini', desc: 'Помощник в мессенджере: вопросы, текст, код, вычисления и шутки.', url: '/chat/#ai', tags: 'ии ai искусственный интеллект нейросеть бот помощник чатгпт chatgpt python javascript написать код', glyph: '✦', account: true },
  { id: 'chat-games', title: 'SSAIT Games', desc: 'Мини-игры в мессенджере, задания, уровни и рейтинг.', url: '/chat/#games', tags: 'игровой центр игры с друзьями рейтинг викторина змейка 2048 сапер крестики нолики морской бой реакция курьер coins монеты', glyph: '🎮', account: true },
  { id: 'account', title: 'SSAIT ID', desc: 'Единый аккаунт SSAIT, вход и управление профилем.', url: '/id/', tags: 'аккаунт профиль регистрация вход логин id айди пароль учетная запись', glyph: '👤' },
  { id: 'store', title: 'SSAIT Store', desc: 'Магазин приложений SSAIT для Android.', url: '/store/', tags: 'магазин store android андроид приложение скачать apk апк', glyph: '⬇' },
  { id: 'install', title: 'Установить Messenger', desc: 'Как установить мессенджер на телефон или компьютер.', url: '/chat/install.html', tags: 'установить приложение pwa скачать установка телефон ios iphone android компьютер пк', glyph: '📱' },
  { id: 'tool-catalog', title: 'Все инструменты', desc: 'Каталог редакторов, калькуляторов и полезных инструментов в браузере.', url: '/tools/', tags: 'инструменты редактор утилиты калькулятор работа творчество tools', glyph: '🧰' },
  { id: 'game-catalog', title: 'Браузерные игры', desc: 'Каталог игр SSAIT: гонки, миры, аркады и головоломки.', url: '/games/', tags: 'играть бесплатные игры браузер аркада гонки игра головоломка без установки', glyph: '🕹' },
  { id: 'saitok', title: 'Сайток', desc: 'Лента публичных авторов и официальный веб-плеер TikTok в стиле SSA IT.', url: '/ssa-it/', tags: 'сайток saitok тикток тик ток tiktok видео лента авторы подборка', glyph: '▶' },
].map(item => ({ ...item, category: 'Сервисы' }));

const gameKeywords = {
  ncs: 'гонки машины racing автомобили трасса нкс',
  tower: 'башня блоки строительство tower',
  order: 'числа порядок скорость реакция',
  game: 'беблокс роблокс roblox город мир 3d',
  gta: 'гта неон сити погоня город gta',
  crafting: 'крафтинг стройка песочница остров minecraft майнкрафт',
  drift: 'дрифт гонки автомобиль машины заезд drift',
  runner: 'раннер бег забег прыжки платформер',
  puzzle: 'пазл головоломка точки сигналы логика',
  typing: 'клавиатура печать набор текст скорость тайпинг',
  memory: 'память мемори карточки пары memory',
};

export const index = [
  ...services,
  ...tools.map(item => ({ ...item, category: 'Инструменты', subtype: item.category, url: '/tools/#' + item.id,
    image: '/studio/img/' + item.img + (['percent','units','dates','json','tower','flood'].includes(item.img) ? '.svg' : '.webp') })),
  ...games.map(item => ({ ...item, category: 'Игры', subtype: item.category, url: '/games/#' + item.id,
    tags: item.tags + ' ' + (gameKeywords[item.id] || ''),
    image: '/studio/img/' + item.img + (['percent','units','dates','json','tower','flood'].includes(item.img) ? '.svg' : '.webp') })),
];

// Local, bilingual vocabulary; no external model or query transmission.
export const categories = ['Все', 'Сервисы', 'Инструменты', 'Игры'];
export const normalize = value => String(value ?? '').toLocaleLowerCase('ru').replace(/ё/g, 'е').normalize('NFKC').replace(/[^а-яa-z0-9]+/g, ' ').trim();

const aliases = {
  saitok:'saitok tik tok tiktok video creator feed public posts playlist веб мод сайток',
  messenger:'messenger chat messaging message messages send texting talk communication call calls video voice звонить позвонить написать сообщение переписываться общаться',
  assistant:'assistant ai artificial intelligence chatbot neural network code coding programming gpt help answer questions помощник нейронка нейросети программирование',
  'chat-games':'chat games minigames multiplayer leaderboard coins rating мини игры игровые достижения',
  account:'account profile sign login register password identity authorization settings авторизация регистрация войти',
  store:'store download android app apk applications mobile магазин приложений',
  install:'install download app application desktop phone mobile iphone установить скачать',
  'tool-catalog':'tools tool utilities editor calculator converter полезные инструменты',
  'game-catalog':'games game gaming играть игра игры игрушки игрулечки поиграть поиграем игру играться развлечение play arcade casual browser free online развлечения',
  photo:'photo image picture images pictures photos photograph photography edit editor crop resize compress filter jpg png webp фотка фотки фоточки фотография изображения фотошоп отредактировать',
  beats:'beat beats music maker drum drums rhythm sequencer',
  pdf:'pdf scan scanner document photos combine convert',
  qr:'qr qrcode barcode generate generator code',
  percent:'percentage percent discount calculator calculation price markup sale скидки посчитать проценты процент расчет',
  units:'unit units converter convert conversion measurement length weight temperature volume meters inches',
  ratio:'aspect ratio scale dimensions proportions resize resolution',
  clockcalc:'stopwatch lap chronometer timer секундомер',
  dates:'dates date calendar days between deadline workdays calculate',
  json:'json editor format formatter validate validation check code prettify minify',
  palette:'palette color colors colour picker hex gradient',
  audio:'audio editor sound music trim cut mp3 wav ringtone volume',
  text:'text editor case keyboard layout alphabet transliteration whitespace proofreading spelling исправить текст опечатки',
  focus:'focus pomodoro timer work study concentration',
  collage:'collage photo picture grid combine photographs',
  notes:'notes notepad notebook memo write writing list записать заметку',
  pixel:'pixel art draw drawing paint painter picture pixels рисовать рисовалка',
  sound:'ambient sounds background relax rain wind fire noise',
  ncs:'race races racing car cars automobile driving track speed гоночки гоняться гонка гонок',
  drift:'race races racing car cars automobile driving drift drifting speed гоночки гоняться гонка',
  tower:'tower stack stacking blocks building башни',
  order:'numbers number order sequence speed reaction',
  game:'beblox roblox city 3d world explore exploration',
  gta:'gta neon city chase driving world',
  crafting:'craft crafting sandbox minecraft mine build building island',
  runner:'runner running run jump jumping platformer arcade',
  puzzle:'puzzle puzzles logic brain dots connect',
  typing:'typing keyboard test speed practice',
  memory:'memory matching match cards pairs',
};
const stop = new Set('a an the to of for in on with and at is i want please can you me find search show some where how do does it my your this онлайн бесплатные бесплатно где как что сделать создать мне хочу можно мне пожалуйста найди найдите найти покажи есть по в на из для с со и к это ли тут здесь'.split(' '));
const gameIntent = /^(?:игр(?:а|ы|у|е|ой|ам|ах|ок|ушки|ушку|ушек|улечк[аиу]|ульк[аиу]|улек|ать|аем)|по?играть|поигра(?:ть|ем)|игров(?:ой|ые|ая|ого|ых)|играться|game|games|gaming|play|playing|игрулечки|развлечения)$/;
const typedLayout = "qwertyuiop[]asdfghjkl;'zxcvbnm,.";
const ruLayout = 'йцукенгшщзхъфывапролджэячсмитьбю';
const layout = value => [...value].map(c=>{const i=typedLayout.indexOf(c),j=ruLayout.indexOf(c);return i>=0?ruLayout[i]:j>=0?typedLayout[j]:c;}).join('');
const translitMap = Object.fromEntries([... 'абвгдежзийклмнопрстуфхцчшщъыьэюя'].map((c,i)=>[c,['a','b','v','g','d','e','zh','z','i','y','k','l','m','n','o','p','r','s','t','u','f','h','ts','ch','sh','sch','','y','','e','yu','ya'][i]]));
const translit = s => [...s].map(c=>translitMap[c]??c).join('');
const words = s => normalize(s).split(' ').filter(Boolean);
const tokensFor = s => [...new Set(words(s).filter(w=>!stop.has(w)))].slice(0,20);
function editDistance(a,b) {
  if(Math.abs(a.length-b.length)>1) return 2;
  if(a===b)return 0;
  if(a.length===b.length){const diff=[...a].map((c,i)=>c!==b[i]?i:-1).filter(i=>i>=0);return diff.length===1||diff.length===2&&diff[1]===diff[0]+1&&a[diff[0]]===b[diff[1]]&&a[diff[1]]===b[diff[0]]?1:2;}
  if(a.length>b.length)[a,b]=[b,a];
  let i=0;while(i<a.length&&a[i]===b[i])i++;
  return a.slice(i)===b.slice(i+1)?1:2;
}
const endings = /(?:ами|ями|ого|ему|ыми|ими|ая|яя|ое|ее|ые|ие|ов|ев|ам|ям|ах|ях|ой|ей|ую|юю|ом|ем|ы|и|а|я|у|ю|е|о)$/;
const stem = w=>w.length>=5?w.replace(endings,''):w;
const entries = index.map((item, position) => ({
  item,position,title:normalize(item.title), titleWords:words(item.title),
  keywordWords:words([item.tags,item.id,item.subtype,aliases[item.id]||''].join(' ')),
  descWords:words(item.desc)
}));
function wordScore(token, w, base) {
  if(token===w)return base;
  if(token.length>=4&&w.startsWith(token))return base*.72;
  if(token.length>=5&&w.length>=5&&stem(token).length>=4&&stem(token)===stem(w))return base*.68;
  if(token.length>=4&&w.length>=4&&editDistance(token,w)===1)return base*.42;
  if(/^[a-z]{4,}$/.test(token)&&/[а-я]/.test(w)){
    const latin=translit(w);
    if(token===latin)return base*.7;
    if(token.length>=5&&editDistance(token,latin)===1)return base*.38;
  }
  return 0;
}
function ranked(phrase, category) {
  const tokens=tokensFor(phrase);
  const scope=entries.filter(e=>category==='Все'||e.item.category===category);
  if(!tokens.length)return [];
  return scope.map(e=>{
    const game=e.item.category==='Игры'||['game-catalog','chat-games'].includes(e.item.id);
    let score=e.title===phrase?100:e.title.includes(phrase)?18:0;
    for(const t of tokens){
      const intent=gameIntent.test(t)||['игры','игра','игру','играть','games','game'].some(w=>t.length>=4&&editDistance(t,w)===1)||['igry','igra','igrat','poigrat'].includes(t);
      const best=intent&&game?(e.item.id==='game-catalog'?40:e.item.id==='chat-games'?15:12):Math.max(0,
        ...e.titleWords.map(w=>wordScore(t,w,22)),...e.keywordWords.map(w=>wordScore(t,w,15)),...e.descWords.map(w=>wordScore(t,w,10)));
      if(!best)return null;
      score+=best;
      if(/^(?:гонк[аиуе]|гонок|гоночки|racing|races?|drift|дрифт)$/.test(t)&&['ncs','drift'].includes(e.item.id))score+=12;
    }
    return {item:e.item,score,position:e.position};
  }).filter(Boolean).sort((a,b)=>b.score-a.score||a.position-b.position);
}
export function searchDetailed(query='',category='Все'){
  const phrase=normalize(query).slice(0,180);
  if(!phrase)return {matches:index.filter(e=>category==='Все'||e.category===category),correction:''};
  let result=ranked(phrase,category),correction='';
  if(!result.length){
    const fixed=normalize(layout(String(query).toLowerCase()));
    if(fixed!==phrase){result=ranked(fixed,category);if(result.length)correction=fixed;}
  }
  if(result.length&&tokensFor(phrase).length===1&&!gameIntent.test(phrase)&&result[0].score>=15)result=result.filter(e=>e.score>=8);
  return {matches:result.map(e=>e.item),correction};
}
export function searchIndex(query='',category='Все'){return searchDetailed(query,category).matches;}
