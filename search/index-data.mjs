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

export const categories = ['Все', 'Сервисы', 'Инструменты', 'Игры'];
export const normalize = value => String(value ?? '').toLocaleLowerCase('ru').replace(/ё/g, 'е').replace(/[^а-яa-z0-9]+/g, ' ').trim();

function oneEdit(a, b) {
  if (a === b) return true;
  if (Math.abs(a.length - b.length) > 1) return false;
  if (a.length > b.length) [a, b] = [b, a];
  let i = 0, j = 0, edits = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) { i++; j++; continue; }
    if (++edits > 1) return false;
    if (a.length === b.length) i++;
    j++;
  }
  return edits + b.length - j <= 1;
}
const entries = index.map((item, position) => {
  const title = normalize(item.title), desc = normalize(item.desc), tags = normalize([item.tags, item.id, item.category, item.subtype].join(' '));
  return { item, position, title, desc, tags, words: new Set((title + ' ' + desc + ' ' + tags).split(' ')) };
});

export function searchIndex(query = '', category = 'Все') {
  const phrase = normalize(query).slice(0, 180).trim();
  const tokens = [...new Set(phrase.split(' ').filter(Boolean))].slice(0, 16);
  const scope = entries.filter(e => category === 'Все' || e.item.category === category);
  if (!tokens.length) return scope.map(e => e.item);
  return scope.map(e => {
    let score = e.title === phrase ? 60 : e.title.startsWith(phrase) ? 30 : e.title.includes(phrase) ? 18 : 0;
    for (const token of tokens) {
      if (e.title.split(' ').includes(token)) score += 12;
      else if (e.title.includes(token)) score += 10;
      else if (e.tags.split(' ').includes(token)) score += 8;
      else if (e.desc.includes(token)) score += 6;
      else if (e.tags.includes(token)) score += 4;
      else if (token.length >= 4 && [...e.words].some(word => word.length >= 4 && oneEdit(token, word))) score += 1;
      else return null;
    }
    return { ...e, score };
  }).filter(Boolean).sort((a,b) => b.score - a.score || a.position - b.position).map(e => e.item);
}
