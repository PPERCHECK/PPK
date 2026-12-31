import { categories, searchDetailed } from './index-data.mjs?v=2';
import { resultIcon } from './icons.mjs?v=2';

const $ = selector => document.querySelector(selector);
const query = $('#query'), grid = $('#results-grid'), filters = $('#filters');
let category = 'Все';
const slots = { 'Сервисы': 'service', 'Инструменты': 'tool', 'Игры': 'game' };
const make = (tag, cls, text) => {
  const el = document.createElement(tag);
  if (cls) el.className = cls;
  if (text !== undefined) el.textContent = text;
  return el;
};

function plural(n) {
  const last = n % 10, lastTwo = n % 100;
  return n + ' ' + (lastTwo >= 11 && lastTwo <= 14 ? 'результатов' : last === 1 ? 'результат' : last >= 2 && last <= 4 ? 'результата' : 'результатов');
}
function card(item) {
  const a = make('a', 'card '+slots[item.category]);
  a.href = item.url;
  const icon = make('div','card-icon');
  icon.setAttribute('aria-hidden','true');
  icon.innerHTML = resultIcon(item,23);
  const copy = make('div','copy');
  const label = make('div','card-label', 'ssait.ru' + item.url);
  if(item.account) label.append(make('span','account-tag',' • Нужен вход'));
  copy.append(label,make('h3','',item.title),make('p','',item.desc),make('span','destination',item.subtype || item.category));
  const arrow = make('span','arrow');
  arrow.setAttribute('aria-hidden','true');
  // Constant SVG; query text is never interpolated into markup.
  arrow.innerHTML = '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M7 7h10v10"/></svg>';
  a.append(icon,copy,arrow);
  return a;
}
function getState() {
  const state = new URLSearchParams(location.hash.slice(1));
  query.value = (state.get('q') || '').slice(0,180);
  category = categories.includes(state.get('cat')) ? state.get('cat') : 'Все';
}
function putState() {
  const hash = new URLSearchParams();
  if (query.value.trim()) hash.set('q',query.value.trim());
  if(category !== 'Все') hash.set('cat',category);
  const target = location.pathname + location.search + (hash.size ? '#'+hash : '');
  if (location.pathname+location.search+location.hash !== target) history.replaceState(null,'',target);
}
function render(saveState = true) {
  const value = query.value.trim();
  const {matches,correction} = searchDetailed(value,category);
  document.body.classList.toggle('has-query', Boolean(value));
  $('#correction').hidden=!correction;
  $('#correction-value').textContent=correction;
  grid.replaceChildren(...matches.map(card));
  $('#results-heading').textContent = value ? 'Результаты поиска' : category === 'Все' ? 'Все сервисы' : category;
  $('#count').textContent = plural(matches.length);
  $('#empty').hidden = matches.length > 0;
  $('#clear').hidden = query.value.length === 0;
  for (const button of filters.querySelectorAll('button')) {
    button.setAttribute('aria-pressed',String(button.dataset.category === category));
  }
  if(saveState) putState();
}
for (const name of categories) {
  const button = make('button','filter',name);
  button.type='button';button.dataset.category=name;
  button.addEventListener('click',()=>{category=name;render();});
  filters.append(button);
}
query.addEventListener('input',()=>render());
$('#search-form').addEventListener('submit',e=>{e.preventDefault();render();$('#results-heading').focus();});
$('#correction-value').addEventListener('click',()=>{query.value=$('#correction-value').textContent;render();query.focus();});
$('#clear').addEventListener('click',()=>{query.value='';render();query.focus();});
$('#reset').addEventListener('click',()=>{query.value='';category='Все';render();query.focus();});
for (const button of document.querySelectorAll('[data-query]')) button.addEventListener('click',()=>{
  category='Все';query.value=button.dataset.query;render();query.focus();
});
document.addEventListener('keydown',e=>{
  if(e.ctrlKey||e.altKey||e.metaKey||e.target.matches('input,textarea,select,[contenteditable=true]'))return;
  if(e.key==='/'){e.preventDefault();query.focus();query.select();}
});
window.addEventListener('hashchange',()=>{getState();render(false);});

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  $('#theme').setAttribute('title',theme==='dark'?'Светлая тема':'Тёмная тема');
  $('#theme').setAttribute('aria-label',theme==='dark'?'Светлая тема':'Тёмная тема');
  document.querySelector('meta[name=theme-color]').content=theme==='dark'?'#141414':'#faf9f7';
}
try { setTheme(localStorage.getItem('ssait-theme')==='light'?'light':'dark'); } catch {setTheme('dark');}
$('#theme').addEventListener('click',()=>{
  const theme=document.documentElement.dataset.theme==='dark'?'light':'dark';
  setTheme(theme);try {localStorage.setItem('ssait-theme',theme);} catch {}
});
getState();render(false);
