import {
  $,
  $$,
  icon,
  button,
  action,
  range,
  downloadCanvas,
  canvas,
  save,
  read,
  clamp,
  pointerTrack,
  imageTransfer,
  toBlob,
} from './common.js';
// The ordering of these colours is the on-disk format used by /draw/.
const colors = [
  ['Прозрачный', '#00000000'],
  ['Лайм', '#d7ff73'],
  ['Мята', '#77e8bd'],
  ['Небо', '#83caff'],
  ['Сирень', '#b391ff'],
  ['Розовый', '#ff9ac9'],
  ['Коралл', '#ff9a7c'],
  ['Персик', '#ffc58f'],
  ['Солнечный', '#ffe47c'],
  ['Белый', '#f8f2ff'],
  ['Лавандовый', '#74648e'],
  ['Черника', '#352b4d'],
  ['Зелёный', '#4f956e'],
  ['Лес', '#283f3c'],
  ['Глина', '#885747'],
  ['Камень', '#737080'],
  ['Пыльный розовый', '#bd7184'],
  ['Слива', '#251c39'],
];
export function pixel(root, signal) {
  const key = 'ssait-pixel-studio-v1',
    stored = read(key, null);
  let pixels =
    Array.isArray(stored) && stored.length === 1024
      ? Uint8Array.from(stored, (n) => clamp(Number(n) || 0, 0, 17))
      : new Uint8Array(1024);
  const stack = [],
    future = [];
  let tool = 'draw',
    color = 17,
    mirror = false,
    size = 1,
    prev;
  root.innerHTML = `
    <div class="split pixel-editor">
     <div class="surface stack">
       <div class="row spread">
         <div class="row">${action('undo', 'Отменить', 'Undo2')}${action('redo', 'Повторить', 'Redo2')}</div>
         <div class="row">${action('gridlines', 'Показать сетку', 'Grid3X3')}${action('reflect', 'Зеркальное рисование', 'FlipHorizontal2')}${action('clear-pixels', 'Очистить', 'Trash2')}</div>
       </div>
       <div id="pixels" class="checkers"><canvas id="art" width="32" height="32" aria-label="Поле рисования"></canvas></div>
       <div class="row spread status"><span>32 × 32</span><span id="pixel-status"></span></div>
     </div>
     <div class="panel stack">
       <div class="segment" id="brush">
        ${[
          ['draw', 'Кисть', 'Pencil'],
          ['fill', 'Заливка', 'PaintBucket'],
          ['erase', 'Ластик', 'Eraser'],
          ['pick', 'Пипетка', 'Pipette'],
        ]
          .map(
            ([t, name, ic]) =>
              `<button title="${name}" aria-label="${name}" data-tool="${t}">${icon(ic)}</button>`
          )
          .join('')}
       </div>
       ${range('brush-size', 'Кисть', 1, 5, 1, ' px')}
       <hr>
       <div class="row spread"><h3>Палитра</h3><span class="hint" id="color-name"></span></div>
       <div id="pixel-inks">${colors.map(([name, c], i) => `<button class="${i ? '' : 'checkers'}" title="${name}" aria-label="${name}" style="background-color:${c}"></button>`).join('')}</div>
       <hr>
       <div class="row spread"><h3>Шаблоны</h3><span class="hint">Можно отменить</span></div>
       <div id="examples" class="row"><button class="btn small">Сердце</button><button class="btn small">Дом</button><button class="btn small">Звезда</button></div>
       <label class="field">Размер PNG<select id="resolution"><option value="512">512 × 512</option><option value="1024">1024 × 1024</option><option value="32">32 × 32</option></select></label>
       ${button('png', 'Скачать PNG', 'Download', 'primary')}
       ${button('send-image', 'Открыть в…', 'ArrowRight')}
     </div>
    </div>`;
  const c = $('#art'),
    g = c.getContext('2d'),
    status = $('#pixel-status');
  const paint = () => {
    g.clearRect(0, 0, 32, 32);
    pixels.forEach((v, i) => {
      if (v) {
        g.fillStyle = colors[v][1];
        g.fillRect(i % 32, Math.floor(i / 32), 1, 1);
      }
    });
    $('#undo').disabled = !stack.length;
    $('#redo').disabled = !future.length;
  };
  function keep() {
    status.textContent = save(key, Array.from(pixels))
      ? 'Сохранено в браузере'
      : 'Скачайте рисунок, чтобы сохранить';
  }
  function snap() {
    stack.push(pixels.slice());
    if (stack.length > 60) stack.shift();
    future.length = 0;
  }
  const brushes = $$('#brush button'),
    inks = $$('#pixel-inks button');
  function choose(mode, n = color) {
    if (n === 0 && mode === 'draw') n = 17;
    tool = mode;
    color = n;
    brushes.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.tool === tool)));
    inks.forEach((b, i) => b.setAttribute('aria-pressed', String(i === color)));
    $('#color-name').textContent = colors[color][0];
    $('#brush-size').disabled = mode === 'fill' || mode === 'pick';
  }
  function ink(i) {
    choose(i === 0 ? 'erase' : tool === 'fill' ? 'fill' : 'draw', i);
  }
  brushes.forEach(
    (b) => (b.onclick = () => choose(b.dataset.tool, b.dataset.tool === 'fill' && !color ? 17 : color))
  );
  inks.forEach((b, i) => (b.onclick = () => ink(i)));
  $('#brush-size').oninput = (e) => (size = +e.target.value);
  $('#gridlines').onclick = (e) =>
    e.currentTarget.setAttribute('aria-pressed', String($('#pixels').classList.toggle('lined')));
  $('#reflect').onclick = (e) => {
    mirror = !mirror;
    e.currentTarget.setAttribute('aria-pressed', String(mirror));
  };
  function undo(way, other) {
    if (!way.length) return;
    other.push(pixels);
    pixels = way.pop();
    paint();
    keep();
  }
  $('#undo').onclick = () => undo(stack, future);
  $('#redo').onclick = () => undo(future, stack);
  $('#clear-pixels').onclick = () => {
    if (pixels.some(Boolean)) {
      snap();
      pixels.fill(0);
      paint();
      keep();
    }
  };
  function fill(idx) {
    const source = pixels[idx];
    if (color === source) return;
    const queue = [idx];
    pixels[idx] = color;
    while (queue.length) {
      const i = queue.pop();
      for (const n of [i - 32, i + 32, i % 32 ? i - 1 : -1, i % 32 < 31 ? i + 1 : -1]) {
        if (pixels[n] === source) {
          pixels[n] = color;
          queue.push(n);
        }
      }
    }
  }
  function dab(x, y) {
    for (let i = 0; i < size; i++)
      for (let j = 0; j < size; j++) {
        const a = x + i - Math.floor(size / 2),
          b = y + j - Math.floor(size / 2);
        if (a < 0 || a > 31 || b < 0 || b > 31) continue;
        pixels[b * 32 + a] = tool === 'erase' ? 0 : color;
        if (mirror) pixels[b * 32 + 31 - a] = pixels[b * 32 + a];
      }
  }
  function pt(v) {
    return Math.min(31, Math.floor(v * 32));
  }
  function line(x, y) {
    const dx = pt(x) - prev[0],
      dy = pt(y) - prev[1],
      n = Math.max(Math.abs(dx), Math.abs(dy), 1);
    for (let i = 1; i <= n; i++) dab(Math.round(prev[0] + (dx * i) / n), Math.round(prev[1] + (dy * i) / n));
    prev = [pt(x), pt(y)];
    paint();
  }
  pointerTrack(
    c,
    (x, y) => {
      const idx = pt(x) + pt(y) * 32;
      if (tool === 'pick') {
        ink(pixels[idx]);
        return false;
      }
      snap();
      if (tool === 'fill') {
        fill(idx);
        paint();
        keep();
        return false;
      }
      prev = [pt(x), pt(y)];
      line(x, y);
    },
    line,
    () => {
      keep();
      prev = null;
    }
  );
  c.oncontextmenu = (e) => e.preventDefault();
  $$('#examples button').forEach(
    (b, i) =>
      (b.onclick = () => {
        snap();
        pixels.fill(0);
        for (let y = 0; y < 32; y++)
          for (let x = 0; x < 32; x++) {
            const a = Math.abs(x - 15.5),
              v = y - 15.5;
            let n = 0;
            if (i === 0) {
              const dx = a / 10,
                dy = -v / 10;
              if ((dx * dx + dy * dy - 1) ** 3 <= dx * dx * dy ** 3)
                n = x < 12 && x > 8 && y < 13 && y > 9 ? 9 : 5;
            } else if (i === 1) {
              if (y >= 15 && y < 28 && a < 10) n = 7;
              if (y > 3 && y < 17 && a <= y - 4) n = 6;
              if (y > 19 && y < 28 && x > 13 && x < 18) n = 14;
              if (y >= 18 && y <= 21 && x > 7 && x < 12) n = 3;
            } else {
              const theta = Math.atan2(x - 15.5, -v);
              if (Math.hypot(x - 15.5, v) < 9 + 4 * Math.cos(5 * theta)) n = 8;
            }
            pixels[y * 32 + x] = n;
          }
        paint();
        keep();
      })
  );
  function bitmap() {
    const n = +$('#resolution').value,
      dest = canvas(n, n),
      ctx = dest.getContext('2d');
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(c, 0, 0, n, n);
    return dest;
  }
  $('#png').onclick = () => downloadCanvas(bitmap(), 'ssait-pixel');
  $('#send-image').onclick = () =>
    imageTransfer(['photo', 'collage', 'palette', 'pdf'], async () => {
      return new File([await toBlob(bitmap())], 'ssait-pixel.png', { type: 'image/png' });
    });
  document.addEventListener(
    'keydown',
    (e) => {
      if ($('#modal').open || e.target.matches('input,textarea,select')) return;
      if (e.ctrlKey || e.metaKey) {
        if (e.code === 'KeyZ') {
          e.preventDefault();
          $(e.shiftKey ? '#redo' : '#undo').click();
        }
        return;
      }
      if (/^\d$/.test(e.key)) ink(+e.key);
      const key = { KeyB: 0, KeyF: 1, KeyE: 2, KeyI: 3 }[e.code];
      if (key !== undefined) brushes[key].click();
    },
    { signal }
  );
  choose(tool);
  paint();
}
