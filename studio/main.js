import { $, $$, icon, safe, action, read, save, toast, dialog, updateRange, button, copy } from './common.js';
import { tools, games } from './catalog.js?v=20001';
const all = [...tools, ...games],
  onGames = document.body.dataset.page === 'games';
const home = document.body.dataset.page==='home' ? '#' : './';
const landingTitle='SSAIT Messenger — мессенджер, игры и инструменты';
const panel=$('#modal');
if(!panel.showModal){
  panel.showModal=()=>{panel.setAttribute('open','');panel.setAttribute('aria-modal','true')};
  panel.close=()=>{panel.removeAttribute('open');panel.dispatchEvent(new Event('close'))};
}
const brand = `<a class="brand" href="${home}" aria-label="ssait — все инструменты"><img width="34" height="34" alt="" src="favicon.svg">ssait</a>`;
const nav = (url, glyph, name, id) =>
  `<a href="${url}" class="nav-link" id="${id}" aria-label="${name}" title="${name}">${icon(glyph, 20)}<span>${name}</span></a>`;
$('#site').innerHTML = `
<header><div class="wrap top-inner">
  ${brand}
  <nav aria-label="Разделы">
    ${onGames ? nav('tools/', 'Grid2X2', 'Инструменты', 'home-link') : ''}
    ${nav('search/', 'Search', 'Поиск', 'site-search')}
    ${nav('id/', 'UserRound', 'SSAIT ID', 'site-id')}
    ${nav('chat/install.html','Download','Установить','install-link')}
    ${nav('chat/', 'MessagesSquare', 'Сообщения', 'chat-link')}
    ${nav(location.pathname+'#favorites', 'Bookmark', 'Избранное', 'favorites-link')}
    ${onGames ? '' : nav('games/', 'Gamepad2', 'Игры', 'games-link')}
    <i class="divider"></i>${action('theme', 'Тёмная тема', 'Moon')}${action('menu', 'Меню', 'Menu')}
  </nav>
  <div id="more" hidden>
    ${[
      ['search/', 'Search', 'Поиск по SSAIT'],
      ['tools/', 'Grid2X2', 'Инструменты'],
      ['chat/#ai','Sparkles','Помощник SSAIT'],
      ['games/', 'Gamepad2', 'Игры'],
      ['id/', 'UserRound', 'SSAIT ID'],
      ['notes/', 'BookOpen', 'Журнал'],
      ['chat/', 'MessagesSquare', 'Сообщения'],
    ]
      .map(([href, ic, text]) => `<a href="${href}">${icon(ic, 19)}${text}</a>`)
      .join('')}
    <button class="about">${icon('Info', 19)}О сайте</button>
  </div>
</div></header>
<main class="wrap">
  ${onGames?'':`<section class="ssait-start" id="ssaitStart" hidden>
    <div class="start-message">
      <div class="start-words">
        <h1>Вышел <br>мессенджер <br><span>SSAIT</span></h1>
        <p>Присоединяйтесь к чатам, звонкам и играм с друзьями.</p>
      </div>
      <div class="start-picture" aria-hidden="true">
        <img src="chat/object-chat-orange.webp" alt="" width="896" height="896" fetchpriority="high">
        <img src="chat/object-plane.webp" alt="" width="896" height="896">
        <img src="chat/object-heart.webp" alt="" width="896" height="896">
      </div>
    </div>
    <nav aria-label="Разделы SSAIT">
      ${nav('chat/', 'MessagesSquare', 'Мессенджер', 'start-chat')}
      ${nav('tools/', 'Grid2X2', 'Инструменты', 'start-tools')}
      ${nav('games/', 'Gamepad2', 'Игры', 'start-games')}
    </nav>
  </section>`}
  <section id="catalog">
    <div class="title-row">
      <h1 id="heading"></h1>
      <label class="search">${icon('Search', 21)}<input type="search" autocomplete="off" id="search" aria-label="Поиск"><kbd>/</kbd></label>
    </div>
    <div class="toolbar">
      <div class="filters" role="group" aria-label="Категории"></div>
      <div class="views" role="group" aria-label="Вид каталога">${action('grid', 'Сетка', 'Grid2X2')}${action('list', 'Список', 'List')}</div>
    </div>
    <div class="cards"></div>
    <div class="empty" hidden></div>
  </section>
  <section id="workspace" hidden></section>
</main>
<footer class="wrap"><a class="start-store" href="store/">${icon('Download',17)} ssait Store</a><div class="row">${icon('ShieldCheck', 18)}${onGames?'Игры в браузере':'Файлы остаются на устройстве'}</div><button class="about">О сайте</button></footer>`;
function setTheme(dark) {
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  const b = $('#theme');
  b.innerHTML = icon(dark ? 'Sun' : 'Moon', 21);
  b.title = dark ? 'Светлая тема' : 'Тёмная тема';
  b.setAttribute('aria-label', b.title);
  $('meta[name=theme-color]').content = dark ? '#151515' : '#ffffff';
}
setTheme(document.documentElement.dataset.theme === 'dark');
$('#theme').onclick = () => {
  setTheme(document.documentElement.dataset.theme !== 'dark');
  try {
    localStorage.setItem('ssait-theme', document.documentElement.dataset.theme);
  } catch {}
};
const menu = $('#menu'),
  more = $('#more');
function openMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  more.hidden = !open;
  menu.innerHTML = icon(open ? 'X' : 'Menu', 22);
}
menu.setAttribute('aria-controls', 'more');
openMenu(false);
menu.onclick = () => openMenu(more.hidden);
document.addEventListener('click', (e) => {
  if (!more.hidden && !menu.contains(e.target) && !e.composedPath().includes(menu)) openMenu(false);
});
document.addEventListener(
  'input',
  (e) => {
    if (e.target.type === 'range') updateRange(e.target);
  },
  true
);
$$('.about').forEach(
  (el) =>
    (el.onclick = () =>
      dialog(
        'О сайте',
        `
<p>ssait — мастерская в браузере. Здесь можно собрать PDF, обработать снимок, сделать музыку или записать идею.</p>
<p>Фото, звук и документы обрабатываются на устройстве. Перед выходом из редактора скачайте результат или передайте его в другой инструмент.</p>
<p>Заметки, рисунок, ритм, таймер и избранное хранятся в этом браузере. Очистка данных сайта удалит их. Важные работы лучше скачать.</p>
<p>Нажмите <kbd>/</kbd> для поиска. Картинку можно перетащить в редактор или вставить из буфера обмена.</p>`
      ))
);
// Keep a functional catalogue even if a WebP thumbnail is unavailable.
$('.cards').addEventListener(
  'error',
  (event) => {
    const el = event.target;
    if (el.tagName !== 'IMG') return;
    const id = el.closest('.card')?.querySelector('[data-pin]')?.dataset.pin;
    const replacement = {
      photo: 'Camera',
      beats: 'Music2',
      pdf: 'FileText',
      qr: 'QrCode',
      palette: 'Palette',
      audio: 'AudioWaveform',
      text: 'Type',
      focus: 'Timer',
      collage: 'Image',
      notes: 'NotebookPen',
      pixel: 'Pencil',
      sound: 'Headphones',
      percent: 'Percent', units: 'Ruler', ratio: 'Ratio', clockcalc: 'Timer', dates: 'CalendarDays', json: 'Code',
      ncs: 'Car', tower: 'Layers3', order: 'Grid3X3', game: 'Building2', gta: 'Building2',
      crafting: 'Package', drift: 'Gauge', runner: 'Zap', puzzle: 'BrainCircuit',
      typing: 'Keyboard', memory: 'Layers3',
    };
    el.outerHTML = icon(replacement[id] || 'Gamepad2', 60);
  },
  true
);
const cards = $('.cards'),
  search = $('#search'),
  heading = $('#heading'),
  empty = $('.empty');
const stored = read('ssait-pins', []);
const favorites = new Set(Array.isArray(stored) ? stored : []);
let view = read('ssait-view', 'grid') === 'list' ? 'list' : 'grid',
  category = 'Все',
  section = '',
  source = [],
  controller,
  scrollY0 = 0;
const norm = (s) => s.toLowerCase().replaceAll('ё', 'е').replace(/[-–—]/g, '');
function pin(item) {
  const active = favorites.has(item.id),
    label = active ? 'Убрать из избранного' : 'В избранное';
  return `<button class="icon pin" data-pin="${item.id}" aria-pressed="${active}" title="${label}" aria-label="${label} — ${item.title}">${icon('Bookmark', 20)}</button>`;
}
function tile(item, i) {
  return `<article class="card">
   <a href="${location.pathname}#${item.id}">
    <div class="object"><img src="studio/img/${item.img}.${['percent','units','dates','json','tower','flood'].includes(item.img)?'svg':'webp'}" width="504" height="423" alt="" draggable="false" ${i >= 8 ? 'loading="lazy"' : ''}></div>
    <div class="copy"><h2>${item.title}</h2><span>${item.desc}</span></div>
   </a>${pin(item)}
  </article>`;
}
function setView(mode) {
  view = mode;
  cards.classList.toggle('as-list', view === 'list');
  for (const id of ['grid', 'list']) $('#' + id).setAttribute('aria-pressed', String(view === id));
}
for (const id of ['grid', 'list'])
  $('#' + id).onclick = () => {
    setView(id);
    save('ssait-view', view);
  };
setView(view);
function renderCards() {
  const q = norm(search.value.trim()).split(/\s+/);
  const items = source.filter(
    (t) =>
      (category === 'Все' || category === t.category || (t.id === 'pdf' && category === 'Фото')) &&
      q.every((k) => norm([t.title, t.desc, t.category, t.tags, t.id].join(' ')).includes(k))
  );
  heading.innerHTML = `${section}<sup aria-live="polite">${items.length}</sup>`;
  cards.innerHTML = items.map(tile).join('');
  empty.hidden = !!items.length;
  if (items.length) return;
  if (section === 'Избранное' && !source.length) {
    empty.innerHTML =
      icon('Bookmark', 40) +
      '<h2>Пока пусто</h2><p>Нажмите на закладку в углу карточки, чтобы добавить её сюда.</p><a class="btn primary" href="tools/">К инструментам</a>';
  } else {
    empty.innerHTML =
      icon('SearchX', 40) +
      '<h2>Ничего не найдено</h2><p>Попробуйте другое название или категорию.</p>' +
      button('clear', 'Сбросить поиск', 'RotateCcw');
    $('#clear').onclick = () => {
      search.value = '';
      filter('Все');
    };
  }
}
function filter(cat) {
  category = cat;
  $$('.filters button').forEach((b) => b.setAttribute('aria-pressed', String(b.textContent === cat)));
  renderCards();
}
function catalog(name, reset) {
  section = name;
  $('#catalog').classList.toggle('mixed', section !== 'Инструменты');
  source = name === 'Избранное' ? all.filter((t) => favorites.has(t.id)) : name === 'Игры' ? games : tools;
  if (reset) {
    category = 'Все';
    search.value = '';
  }
  search.placeholder =
    name === 'Игры' ? 'Найти игру' : name === 'Избранное' ? 'Найти в избранном' : 'Найти инструмент';
  const cats = ['Все', ...new Set(source.map((t) => t.category))];
  $('.filters').innerHTML = cats.map((c) => `<button>${c}</button>`).join('');
  $$('.filters button').forEach((b) => (b.onclick = () => filter(b.textContent)));
  if (reset) $('.filters').scrollLeft = 0;
  $('.toolbar').hidden = !source.length;
  $('.search').hidden = !source.length;
  filter(cats.includes(category) ? category : 'Все');
}
search.oninput = renderCards;
search.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && cards.children.length === 1) {
    e.preventDefault();
    $('a', cards).click();
    search.blur();
  }
});
document.addEventListener('keydown', (e) => {
  if ($('#modal').open) return;
  if (e.key === 'Escape') {
    if (!more.hidden) {
      openMenu(false);
      menu.focus();
    } else if (e.target === search) {
      search.value = '';
      renderCards();
      search.blur();
    }
  }
  if (
    $('#catalog').hidden ||
    $('.search').hidden ||
    e.target === search ||
    e.ctrlKey ||
    e.metaKey ||
    e.altKey
  )
    return;
  if (e.key === '/') {
    e.preventDefault();
    search.focus();
    search.select();
  }
});
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-pin]');
  if (!b) return;
  const item = all.find((t) => t.id === b.dataset.pin);
  const active = favorites.has(item.id);
  if (active) favorites.delete(item.id);
  else favorites.add(item.id);
  if (!save('ssait-pins', [...favorites])) toast('Изменения сохранятся только в этой вкладке');
  else toast(active ? 'Убрано из избранного' : 'Добавлено в избранное');
  if (!$('#catalog').hidden && section === 'Избранное') catalog(section, false);
  else {
    b.outerHTML = pin(item);
    if (e.detail === 0) $(`[data-pin="${item.id}"]`, $('#catalog').hidden ? $('#workspace') : cards).focus();
  }
});
const editors = {
  arcade: () => import('./arcade.js?v=20003'),
  extras: () => import('./extras.js?v=20001'),
  train: () => import('./train.js'),
  desk: () => import('./desk.js'),
  images: () => import('./images.js'),
  music: () => import('./music.js'),
  personal: () => import('./personal.js'),
  pixel: () => import('./pixel.js'),
};
async function route() {
  $('#toast').hidden = true;
  openMenu(false);
  $('#modal').close();
  const id = location.hash.slice(1).split('?')[0];
  const item = all.find((t) => t.mod && t.id === id);
  const list = $('#catalog'),
    workspace = $('#workspace');
  if (!list.hidden && item) scrollY0 = window.scrollY;
  const wasEditor = !workspace.hidden;
  controller?.abort();
  controller = new AbortController();
  const { signal } = controller;
  workspace.replaceChildren();
  workspace.hidden = !item;
  const landing = document.body.dataset.page==='home' && !id;
  document.body.classList.toggle('isLanding',landing);
  $('meta[name=theme-color]').content=document.documentElement.dataset.theme==='dark'?(landing?'#000000':'#151515'):'#ffffff';
  document.body.classList.toggle('playing',item?.mod==='arcade'||item?.mod==='train');
  document.documentElement.dataset.wall = item?.mod==='arcade'||item?.mod==='train'?'plain':'';
  const start = $('#ssaitStart');
  if (start) start.hidden = !landing;
  list.hidden = !!item || landing;
  if (landing) {
    document.title = landingTitle;
    window.scrollTo(0,0);
    return;
  }
  $('#favorites-link').classList.toggle('selected', id === 'favorites');
  if (!item) {
    const name = id === 'favorites' ? 'Избранное' : onGames ? 'Игры' : 'Инструменты';
    const restore = wasEditor && name === section;
    catalog(name, !restore);
    document.title = name + ' — ssait';
    window.scrollTo(0, restore ? scrollY0 : 0);
    return;
  }
  window.scrollTo(0, 0);
  document.title = item.title + ' — ssait';
  const back = location.pathname+(section==='Избранное'?'#favorites':onGames?'':'#tools');
  workspace.innerHTML = `<div class="editor-title"><a class="icon" href="${back}" aria-label="Назад" title="Назад">${icon('ArrowLeft', 23)}</a><h1>${item.title}</h1>
    <div class="row">${pin(item)}${action('share', 'Скопировать ссылку', 'Link')}</div></div>
    <div id="editor" class="editor"><div class="loading">Загрузка…</div></div>`;
  $('#share').onclick = () => copy(new URL('#' + id, location.href).href);
  try {
    const mod = await editors[item.mod]();
    if (!signal.aborted) (item.mod==='arcade'?mod.start.bind(null,id):mod[item.id])($('#editor'), signal);
  } catch (e) {
    console.error(e);
    if (!signal.aborted)
      $('#editor').innerHTML =
        '<div class="empty"><h2>Не удалось открыть инструмент</h2><p>Проверьте соединение и обновите страницу.</p><a href="' +
        safe(location.href) +
        '" class="btn" onclick="location.reload()">Перезагрузить</a></div>';
  }
}
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
window.addEventListener('hashchange', route);
route();
