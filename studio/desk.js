import {
  $,
  $$,
  icon,
  button,
  action,
  toast,
  canvas,
  download,
  downloadCanvas,
  copy,
  imageTransfer,
  toBlob,
} from './common.js';
import { QRCode, QRErrorCorrectLevel } from './lib/qr.js';

export function qr(root) {
  root.innerHTML = `
    <div class="split qr-layout">
      <div class="surface" id="qr-display">
        <div id="qr-preview" aria-live="polite"></div>
        <span class="hint" id="qr-caption"></span>
      </div>
      <div class="panel stack">
        <div class="segment" id="qr-mode" role="group" aria-label="Содержимое QR-кода">
          <button>Ссылка</button><button>Текст</button><button>Wi-Fi</button>
        </div>
        <div class="data-fields">
          <label class="field">Адрес сайта<input id="address" type="url" autocomplete="off" spellcheck="false" value="https://ssait.ru/" maxlength="1400" placeholder="example.com"></label>
        </div>
        <div class="data-fields" hidden>
          <label class="field">Текст<textarea id="message" rows="4" placeholder="Например, место и время встречи" maxlength="1600"></textarea></label>
        </div>
        <div class="data-fields stack" hidden>
          <label class="field">Название сети<input type="text" id="ssid" maxlength="64" autocomplete="off" spellcheck="false"></label>
          <label class="field">Защита<select id="security"><option value="WPA">WPA / WPA2</option><option value="nopass">Открытая сеть</option></select></label>
          <label class="field" id="key-field">Пароль сети<input type="password" id="key" maxlength="128" autocomplete="new-password"></label>
          <label class="row"><input type="checkbox" id="hidden">Скрытая сеть</label>
          <p class="hint">Любой, у кого есть этот QR-код, сможет прочитать данные сети. Они не сохраняются на сайте.</p>
        </div>
        <hr>
        <div class="stack tight">
          <span class="label">Цвет кода</span>
          <div class="row" id="qr-inks">${['#151515', '#1642bb', '#007154', '#7c35bb', '#ba303b'].map((c, i) => `<button style="background:${c}" data-ink="${c}" aria-label="${['Чёрный', 'Синий', 'Зелёный', 'Фиолетовый', 'Красный'][i]}"></button>`).join('')}</div>
        </div>
        <label class="field">Подпись под кодом<input id="caption" placeholder="По желанию" maxlength="36" autocomplete="off"></label>
        <div class="row">${button('png', 'Скачать PNG', 'Download', 'primary')}${button('svg', 'SVG', 'Download')}</div>
        <p class="hint">PNG для телефона, SVG для печати в любом размере.</p>
        ${button('send-image', 'Открыть в…', 'ArrowRight')}
      </div>
    </div>`;
  let mode = 0,
    ink = '#151515',
    matrix,
    dim,
    label;
  const preview = $('#qr-preview'),
    cap = $('#qr-caption');
  function payload() {
    if (mode === 0) {
      const value = $('#address').value.trim();
      if (!value) throw Error('Введите адрес сайта');
      try {
        const addr = new URL(/^[a-z][a-z0-9+.-]*:\/\//i.test(value) ? value : 'https://' + value);
        if (
          !['http:', 'https:'].includes(addr.protocol) ||
          !addr.hostname.includes('.') ||
          addr.username ||
          addr.password
        )
          throw Error();
        return addr.href;
      } catch {
        throw Error('Проверьте адрес сайта');
      }
    }
    if (mode === 1) {
      if (!$('#message').value.trim()) throw Error('Введите текст');
      return $('#message').value;
    }
    const enc = (s) => s.replace(/[\\;,:"]/g, (m) => '\\' + m);
    const ssid = enc($('#ssid').value),
      key = enc($('#key').value),
      sec = $('#security').value;
    if (!ssid) throw Error('Укажите название сети');
    if (sec === 'WPA' && !key) throw Error('Введите пароль сети');
    return (
      'WIFI:T:' +
      sec +
      ';S:' +
      ssid +
      ';' +
      (sec === 'WPA' ? 'P:' + key + ';' : '') +
      ($('#hidden').checked ? 'H:true;' : '') +
      ';'
    );
  }
  function paint(c, scale) {
    c.width = dim * scale;
    c.height = c.width + (label ? Math.round(0.115 * c.width) : 0);
    const g = c.getContext('2d');
    g.fillStyle = 'white';
    g.fillRect(0, 0, c.width, c.height);
    g.fillStyle = ink;
    matrix.forEach((row, y) =>
      row.forEach((v, x) => {
        if (v) g.fillRect((x + 4) * scale, (y + 4) * scale, scale, scale);
      })
    );
    if (label) {
      g.font = '600 ' + Math.round(c.width * 0.049) + 'px Onest, sans-serif';
      g.textAlign = 'center';
      g.fillText(label, c.width / 2, c.width * 1.04, c.width * 0.86);
    }
  }
  function render() {
    $('#key-field').hidden = $('#security').value === 'nopass';
    $$('#qr-inks button').forEach((b) => {
      const selected = b.dataset.ink === ink;
      b.setAttribute('aria-pressed', String(selected));
      b.innerHTML = selected ? icon('Check', 18) : '';
    });
    $('#send-image').disabled = $('#png').disabled = $('#svg').disabled = true;
    try {
      const data = payload();
      const bytes = new TextEncoder().encode(data);
      if (bytes.length > 1600) throw Error('Сократите текст до 1600 байт');
      const qr = new QRCode(0, QRErrorCorrectLevel.M);
      qr.addData(String.fromCharCode(...bytes));
      qr.make();
      matrix = qr.modules;
      dim = matrix.length + 8;
      label = $('#caption').value.trim();
      const c = canvas(1, 1);
      paint(c, Math.ceil(820 / dim));
      preview.replaceChildren(c);
      c.setAttribute('aria-label', 'Предпросмотр QR-кода');
      cap.textContent =
        mode === 0 ? data : mode === 1 ? 'Текст · ' + bytes.length + ' байт' : 'Wi-Fi · ' + $('#ssid').value;
      $('#send-image').disabled = $('#png').disabled = $('#svg').disabled = false;
    } catch (e) {
      preview.textContent = e.message;
      cap.textContent = '';
    }
  }
  function switchTo(i) {
    mode = i;
    $$('#qr-mode button').forEach((b, j) => b.setAttribute('aria-pressed', String(i === j)));
    $$('.data-fields').forEach((el, j) => (el.hidden = i !== j));
    render();
  }
  $$('#qr-mode button').forEach((b, i) => (b.onclick = () => switchTo(i)));
  $$('#qr-inks button').forEach(
    (b) =>
      (b.onclick = () => {
        ink = b.dataset.ink;
        render();
      })
  );
  root.addEventListener('input', render);
  $('#address').onfocus = (e) => e.target.select();
  $('#png').onclick = () => {
    const c = canvas(1, 1);
    paint(c, Math.ceil(1200 / dim));
    downloadCanvas(c, 'ssait-qr');
  };
  $('#send-image').onclick = () =>
    imageTransfer(['pdf', 'collage', 'photo'], async () => {
      const c = canvas(1, 1);
      paint(c, Math.ceil(1200 / dim));
      return new File([await toBlob(c)], 'ssait-qr.png', { type: 'image/png' });
    });
  $('#svg').onclick = () => {
    let path = '';
    matrix.forEach((row, y) =>
      row.forEach((v, x) => {
        if (v) path += 'M' + (x + 4) + ' ' + (y + 4) + 'h1v1h-1Z';
      })
    );
    const NS = 'http://www.w3.org/2000/svg',
      svg = document.createElementNS(NS, 'svg');
    function node(tag, attrs) {
      const n = document.createElementNS(NS, tag);
      svg.append(n);
      for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
      return n;
    }
    const h = label ? dim * 1.115 : dim;
    svg.setAttribute('viewBox', '0 0 ' + dim + ' ' + h);
    svg.setAttribute('width', dim * 16);
    svg.setAttribute('height', h * 16);
    node('rect', { width: dim, height: h, fill: 'white' });
    node('path', { d: path, fill: ink, 'shape-rendering': 'crispEdges' });
    if (label) {
      const t = node('text', {
        x: dim / 2,
        y: dim * 1.04,
        fill: ink,
        'font-size': dim * 0.049,
        'font-family': 'sans-serif',
        'font-weight': 'bold',
        'text-anchor': 'middle',
      });
      t.textContent = label;
      const g = canvas(1, 1).getContext('2d');
      g.font = 'bold 49px sans-serif';
      if (g.measureText(label).width > 850) {
        t.setAttribute('textLength', dim * 0.85);
        t.setAttribute('lengthAdjust', 'spacingAndGlyphs');
      }
    }
    download(
      new Blob([new XMLSerializer().serializeToString(svg)], { type: 'image/svg+xml' }),
      'ssait-qr.svg'
    );
  };
  switchTo(0);
}

const latin = '`qwertyuiop[]asdfghjkl;\'zxcvbnm,./~QWERTYUIOP{}ASDFGHJKL:"ZXCVBNM<>?';
const russian = 'ёйцукенгшщзхъфывапролджэячсмитьбю.ЁЙЦУКЕНГШЩЗХЪФЫВАПРОЛДЖЭЯЧСМИТЬБЮ,';
function switchKeyboard(s) {
  const toLatin = (s.match(/[а-яё]/gi) || []).length > (s.match(/[a-z]/gi) || []).length;
  const from = toLatin ? russian : latin,
    to = toLatin ? latin : russian;
  return Array.from(s, (c) => (from.includes(c) ? to[from.indexOf(c)] : c)).join('');
}
function translit(s) {
  const ru = 'абвгдеёжзийклмнопрстуфхцчшщъыьэюя',
    table = [
      'a',
      'b',
      'v',
      'g',
      'd',
      'e',
      'yo',
      'zh',
      'z',
      'i',
      'y',
      'k',
      'l',
      'm',
      'n',
      'o',
      'p',
      'r',
      's',
      't',
      'u',
      'f',
      'kh',
      'ts',
      'ch',
      'sh',
      'shch',
      '',
      'y',
      '',
      'e',
      'yu',
      'ya',
    ];
  return s.replace(/[а-яё]/gi, (c) => {
    const v = table[ru.indexOf(c.toLowerCase())];
    return v && c !== c.toLowerCase() ? v[0].toUpperCase() + v.slice(1) : v;
  });
}
export function text(root) {
  const ops = [
    ['Сменить раскладку', 'Keyboard', switchKeyboard],
    [
      'Убрать лишние пробелы',
      'AlignLeft',
      (s) =>
        s
          .replace(/[^\S\n]+/g, ' ')
          .replace(/^ | $/gm, '')
          .replace(/\n{3,}/g, '\n\n')
          .trim(),
    ],
    ['Склеить строки', 'Rows2', (s) => s.replace(/\s*\n+\s*/g, ' ').trim()],
    [
      'Исправить кавычки и тире',
      'Type',
      (s) =>
        s
          .replace(/"([^"\n]+)"/g, '«$1»')
          .replace(/ (?:--?|–) /g, ' — ')
          .replace(/\.{3}/g, '…'),
    ],
    ['ЗАГЛАВНЫЕ', 'Type', (s) => s.toUpperCase()],
    ['строчные', 'Type', (s) => s.toLowerCase()],
    [
      'Как в предложении',
      'LetterText',
      (s) => s.toLowerCase().replace(/(^|[.!?]\s+|\n)(\s*[а-яёa-z])/giu, (m) => m.toUpperCase()),
    ],
    ['Транслитерация', 'ArrowLeftRight', translit],
    ['Удалить повторы строк', 'List', (s) => [...new Set(s.split('\n'))].join('\n')],
  ];
  root.innerHTML = `<div class="split text-layout">
    <div class="surface stack">
     <div class="row spread">
      <div class="row">${action('undo', 'Отменить правку', 'Undo2')}${action('redo', 'Повторить правку', 'Redo2')}${action('wipe', 'Очистить', 'Trash2')}</div>
      <div class="row">${action('txt', 'Скачать TXT', 'Download')}${button('copy', 'Копировать', 'Copy', 'primary')}</div>
     </div>
     <textarea id="draft" placeholder="Введите или вставьте текст…" maxlength="300000" aria-label="Исходный текст"></textarea>
     <div class="row spread status" id="metrics"></div>
    </div>
    <div class="stack panel">
      <h2>Правки</h2>
      <p class="hint">Выделите фрагмент или измените весь текст. Например, смена раскладки превратит «Ghbdtn» в «Привет».</p>
      <div id="ops">${ops.map(([label, glyph]) => `<button>${icon(glyph, 18)}${label}</button>`).join('')}</div>
    </div></div>`;
  const field = $('#draft'),
    history = [],
    future = [];
  function render() {
    const s = field.value,
      n = Array.from(s).length,
      words = (s.match(/[\p{L}\p{N}]+(?:[-’'][\p{L}\p{N}]+)*/gu) || []).length;
    $('#metrics').innerHTML =
      `<span>Знаков: ${n}</span><span>Без пробелов: ${Array.from(s.replace(/\s/g, '')).length}</span><span>Слов: ${words}</span><span>Чтение: ${Math.ceil(words / 200)} мин</span>`;
    $('#undo').disabled = !history.length;
    $('#redo').disabled = !future.length;
    for (const el of $$('#ops button,#copy,#txt,#wipe')) el.disabled = !n;
  }
  function apply(fn, whole = false) {
    const from = field.selectionStart,
      to = field.selectionEnd,
      sel = !whole && to > from;
    const value = field.value,
      part = fn(sel ? value.slice(from, to) : value);
    const next = sel ? value.slice(0, from) + part + value.slice(to) : part;
    if (next === value) {
      toast('Текст уже в таком виде');
      return;
    }
    if (next.length > field.maxLength) {
      toast('Слишком длинный текст');
      return;
    }
    history.push(value);
    if (history.length > 25) history.shift();
    future.length = 0;
    field.value = next;
    if (sel) field.setSelectionRange(from, from + part.length);
    render();
    if (innerWidth < 881) field.scrollIntoView({ block: 'center' });
  }
  $$('#ops button').forEach((b, i) => {
    b.onmousedown = (e) => e.preventDefault();
    b.onclick = () => apply(ops[i][2]);
  });
  $('#wipe').onclick = () => apply(() => '', true);
  $('#undo').onclick = () => {
    future.push(field.value);
    field.value = history.pop();
    render();
  };
  $('#redo').onclick = () => {
    history.push(field.value);
    field.value = future.pop();
    render();
  };
  $('#copy').onclick = () => copy(field.value);
  $('#txt').onclick = () =>
    download(new Blob([field.value], { type: 'text/plain;charset=utf-8' }), 'ssait.txt');
  field.oninput = () => {
    future.length = 0;
    render();
  };
  render();
}
