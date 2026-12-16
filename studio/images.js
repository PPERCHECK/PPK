import {
  $,
  $$,
  icon,
  button,
  action,
  range,
  updateRange,
  clamp,
  safe,
  toast,
  canvas,
  download,
  toBlob,
  downloadCanvas,
  acceptFiles,
  dropzone,
  fileName,
  sizeText,
  pointerTrack,
  copy,
  read,
  save,
  imageTransfer,
} from './common.js';
const accept = 'image/jpeg,image/png,image/webp,image/avif,image/heic,image/heif,image/gif';
const release = (c) => {
  c.width = c.height = 1;
};
async function decode(file, limit = 4096, area = 12000000) {
  if (file.type.includes('svg') || file.size > 64 * 1024 * 1024)
    throw Error('Выберите растровое изображение до 64 МБ');
  const url = URL.createObjectURL(file),
    img = new Image();
  try {
    img.src = url;
    await img.decode();
    const w = img.naturalWidth,
      h = img.naturalHeight;
    if (!w || !h) throw Error();
    const scale = Math.min(1, limit / Math.max(w, h), Math.sqrt(area / (w * h)));
    const c = canvas(w * scale, h * scale),
      g = c.getContext('2d');
    g.imageSmoothingQuality = 'high';
    g.drawImage(img, 0, 0, c.width, c.height);
    return c;
  } catch {
    throw Error('Не удалось открыть «' + file.name.slice(0, 40) + '». Попробуйте JPG, PNG или WebP.');
  } finally {
    URL.revokeObjectURL(url);
    img.removeAttribute('src');
  }
}
const dimensions = (c) => c.width + ' × ' + c.height;
const original = (file) => file.name.replace(/\.[^.]+$/, '');
const choose = (id, label = 'Другое фото') => button(id, label, 'ImagePlus', 'small');
function canWebp() {
  try {
    return canvas(1, 1).toDataURL('image/webp').startsWith('data:image/webp');
  } catch {
    return false;
  }
}
function selectField(id, label, items) {
  return `<label class="field">${label}<select id="${id}">${items.map(([v, t]) => `<option value="${v}">${t}</option>`).join('')}</select></label>`;
}
const choices = [
  ['0', 'Оригинал'],
  ['1', 'Квадрат 1:1'],
  ['0.8', 'Портрет 4:5'],
  ['0.5625', 'История 9:16'],
  ['1.7777778', 'Альбом 16:9'],
  ['1.333333', 'Фото 4:3'],
  ['0.75', 'Фото 3:4'],
];
function frame(w, h, ratio, zoom, x, y) {
  const cw = Math.min(w, h * ratio) / zoom,
    ch = cw / ratio;
  return { x: (w - cw) * x, y: (h - ch) * y, w: cw, h: ch };
}
function pan(start, dx, dy) {
  const { w, h, x, y, iw, ih } = start;
  return [
    iw - w > 1e-5 ? clamp(x - (dx * w) / (iw - w), 0, 1) : x,
    ih - h > 1e-5 ? clamp(y - (dy * h) / (ih - h), 0, 1) : y,
  ];
}
// A single pixel transform gives identical preview and export even without Canvas filters (older Safari).
function grade(g, bright, contrast, saturation) {
  if (bright === 100 && contrast === 100 && saturation === 100) return;
  const image = g.getImageData(0, 0, g.canvas.width, g.canvas.height);
  const a = image.data,
    m = (bright * contrast) / 10000,
    k = 128 * (1 - contrast / 100),
    s = saturation / 100;
  for (let i = 0; i < a.length; i += 4) {
    const l = (a[i] * 0.2126 + a[i + 1] * 0.7152 + a[i + 2] * 0.0722) * (1 - s);
    a[i] = (l + a[i] * s) * m + k;
    a[i + 1] = (l + a[i + 1] * s) * m + k;
    a[i + 2] = (l + a[i + 2] * s) * m + k;
  }
  g.putImageData(image, 0, 0);
}
export function photo(root, signal) {
  root.innerHTML =
    dropzone(
      'photo-file',
      'camera',
      'Откройте фотографию',
      'Выберите, перетащите или вставьте изображение. Можно обрезать кадр, скрыть детали и уменьшить размер файла.',
      accept
    ) + '<div class="split" hidden id="photo-layout"></div>';
  const input = $('#photo-file'),
    layout = $('#photo-layout');
  let src,
    px = 0.5,
    py = 0.5,
    marks = [],
    draft,
    mode = 'move',
    queued;
  signal.addEventListener('abort', () => {
    cancelAnimationFrame(queued);
    if (src) release(src);
  });
  acceptFiles(
    root,
    input,
    async ([file]) => {
      const next = await decode(file);
      if (signal.aborted) {
        release(next);
        return;
      }
      if (src) release(src);
      src = next;
      px = py = 0.5;
      marks = [];
      draft = null;
      mode = 'move';
      $('#photo-file-zone').hidden = true;
      layout.hidden = false;
      layout.innerHTML = `
    <div class="surface visual">
      <div class="row spread"><span class="fname">${safe(file.name)} · ${sizeText(file.size)}</span>${choose('replace')}</div>
      <div class="stage"><canvas class="checkers" id="preview" aria-label="Предпросмотр кадра"></canvas></div>
      <div class="stack tight">
        <div class="row center">
          ${action('rotate', 'Повернуть на 90°', 'RotateCw')}${action('mirror', 'Отразить по горизонтали', 'FlipHorizontal2')}
          ${button('mask', 'Скрыть', 'EyeOff', 'small')}${action('undo-mask', 'Убрать последнюю маску', 'Undo2')}${action('reset', 'Сбросить правки', 'RotateCcw')}
        </div>
        <p id="tip" class="hint" style="text-align:center"></p>
      </div>
    </div>
    <div class="panel stack">
      <div id="photo-tabs" class="segment"><button>Кадр</button><button>Цвет</button><button>Экспорт</button></div>
      <section class="stack photo-tab"><h2>Кадр</h2>
      ${selectField('ratio', 'Пропорции', choices)}
      ${range('zoom', 'Масштаб', 100, 400, 100, '%')}
      <div class="row">
        <label class="field">Ширина, px<input type="number" id="width" min="1" max="4096" inputmode="numeric"></label>
        ${icon('Link', 16)}
        <label class="field">Высота, px<input type="number" id="height" min="1" max="4096" inputmode="numeric"></label>
      </div>
      </section><hr>
      <section class="stack photo-tab">
      <div class="row spread"><h2>Цвет</h2>${button('bw', 'Чёрно-белый', '', 'small')}</div>
      ${range('bright', 'Яркость', 30, 175, 100, '%')}
      ${range('contrast', 'Контраст', 20, 180, 100, '%')}
      ${range('saturation', 'Насыщенность', 0, 200, 100, '%')}
      </section><hr>
      <section class="stack photo-tab">
      ${selectField('format', 'Формат', [['jpeg', 'JPG'], ['png', 'PNG'], ...(canWebp() ? [['webp', 'WebP']] : [])])}
      ${range('quality', 'Качество', 15, 100, 88, '%')}
      ${button('export', 'Скачать фото', 'Download', 'primary fill')}
      ${button('send-image', 'Открыть в…', 'ArrowRight', 'fill')}</section>
    </div>`;
      const tabs = $$('#photo-tabs button');
      function openTab(index) {
        tabs.forEach((b, i) => b.setAttribute('aria-pressed', String(i === index)));
        $$('.photo-tab').forEach((el, i) => el.classList.toggle('current', i === index));
      }
      tabs.forEach(
        (b, i) =>
          (b.onclick = () => {
            openTab(i);
            if (innerWidth <= 880 && layout.getBoundingClientRect().top > 14)
              layout.scrollIntoView({ block: 'start' });
          })
      );
      openTab(0);
      const view = $('#preview'),
        w = $('#width'),
        h = $('#height'),
        fmt = $('#format');
      if (file.type === 'image/png') fmt.value = 'png';
      const value = (id) => +$('#' + id).value;
      const getFrame = () =>
        frame(src.width, src.height, value('ratio') || src.width / src.height, value('zoom') / 100, px, py);
      const setRange = (id, v) => {
        const el = $('#' + id);
        el.value = v;
        updateRange(el);
      };
      function sizes(edited) {
        const area = getFrame(),
          r = area.w / area.h;
        const maxW = Math.max(1, Math.floor(Math.min(4096, 4096 * r, Math.sqrt(12000000 * r))));
        const requested = edited === w ? +w.value : edited === h ? h.value * r : area.w;
        const width = clamp(Math.round(requested), 1, maxW);
        const height = clamp(Math.round(width / r), 1, 4096);
        w.value = width;
        h.value = height;
        $('#export').innerHTML =
          icon('Download', 18) +
          'Скачать ' +
          (fmt.value === 'jpeg' ? 'JPG' : fmt.value.toUpperCase()) +
          ' · ' +
          width +
          '×' +
          height;
      }
      function draw(c, preview = false) {
        const f = getFrame();
        if (preview) {
          const scale = Math.min(1, 1150 / Math.max(f.w, f.h));
          c.width = Math.max(1, Math.round(f.w * scale));
          c.height = Math.max(1, Math.round(f.h * scale));
        }
        const g = c.getContext('2d', { willReadFrequently: true });
        if (fmt.value === 'jpeg') {
          g.fillStyle = 'white';
          g.fillRect(0, 0, c.width, c.height);
        }
        g.imageSmoothingQuality = 'high';
        g.drawImage(src, f.x, f.y, f.w, f.h, 0, 0, c.width, c.height);
        grade(g, value('bright'), value('contrast'), value('saturation'));
        g.fillStyle = '#111';
        for (const r of draft ? [...marks, draft] : marks) {
          const left = Math.floor(((Math.min(r.x, r.u) - f.x) * c.width) / f.w);
          const top = Math.floor(((Math.min(r.y, r.v) - f.y) * c.height) / f.h);
          g.fillRect(
            left,
            top,
            Math.ceil((Math.abs(r.u - r.x) * c.width) / f.w) + 1,
            Math.ceil((Math.abs(r.v - r.y) * c.height) / f.h) + 1
          );
        }
      }
      function render() {
        cancelAnimationFrame(queued);
        queued = requestAnimationFrame(() => {
          if (view.isConnected) draw(view, true);
        });
        $('#bw').setAttribute('aria-pressed', String(value('saturation') === 0));
        $('#mask').setAttribute('aria-pressed', String(mode === 'mask'));
        $('#undo-mask').disabled = !marks.length;
        view.dataset.mode = mode;
        $('#quality').closest('label').hidden = fmt.value === 'png';
        $('#tip').textContent =
          mode === 'mask'
            ? 'Протяните прямоугольник поверх того, что хотите закрыть.'
            : value('zoom') > 100 || value('ratio')
              ? 'Перетащите фото внутри рамки.'
              : 'Увеличьте масштаб или выберите пропорции для обрезки.';
      }
      function transform(turn) {
        const W = src.width,
          H = src.height;
        const next = canvas(turn ? H : W, turn ? W : H),
          g = next.getContext('2d');
        if (turn) {
          g.translate(H, 0);
          g.rotate(Math.PI / 2);
        } else {
          g.translate(W, 0);
          g.scale(-1, 1);
        }
        g.drawImage(src, 0, 0);
        release(src);
        src = next;
        marks = marks.map(({ x, y, u, v }) =>
          turn ? { x: H - y, y: x, u: H - v, v: u } : { x: W - x, y, u: W - u, v }
        );
        [px, py] = turn ? [1 - py, px] : [1 - px, py];
        sizes();
        render();
      }
      $('#rotate').onclick = () => transform(true);
      $('#mirror').onclick = () => transform(false);
      $('#reset').onclick = async () => {
        try {
          const start = await decode(file);
          if (!view.isConnected) {
            release(start);
            return;
          }
          release(src);
          src = start;
          marks = [];
          px = py = 0.5;
          mode = 'move';
          $('#ratio').value = '0';
          for (const id of ['zoom', 'bright', 'contrast', 'saturation']) setRange(id, 100);
          sizes();
          render();
        } catch (e) {
          toast(e.message);
        }
      };
      $('#bw').onclick = () => {
        setRange('saturation', value('saturation') ? 0 : 100);
        render();
      };
      $('#mask').onclick = () => {
        mode = mode === 'move' ? 'mask' : 'move';
        render();
      };
      $('#undo-mask').onclick = () => {
        marks.pop();
        render();
      };
      $('#replace').onclick = () => input.click();
      for (const el of [w, h]) el.onchange = () => sizes(el);
      $$('#photo-layout input[type=range],#photo-layout select').forEach(
        (el) =>
          (el.oninput = () => {
            if (el.id === 'ratio') {
              px = py = 0.5;
            }
            if (['zoom', 'ratio'].includes(el.id)) sizes();
            if (el.id === 'format') sizes(w);
            render();
          })
      );
      let start;
      pointerTrack(
        view,
        (x, y) => {
          const f = getFrame();
          start = { ...f, x: px, y: py, iw: src.width, ih: src.height, ax: x, ay: y };
          if (mode === 'mask')
            draft = { x: f.x + x * f.w, y: f.y + y * f.h, u: f.x + x * f.w, v: f.y + y * f.h };
        },
        (x, y) => {
          if (draft) {
            const f = getFrame();
            draft.u = f.x + x * f.w;
            draft.v = f.y + y * f.h;
          } else [px, py] = pan(start, x - start.ax, y - start.ay);
          render();
        },
        () => {
          if (draft && Math.abs(draft.x - draft.u) >= 1 && Math.abs(draft.y - draft.v) >= 1)
            marks.push(draft);
          draft = null;
          render();
        }
      );
      const exp = $('#export');
      $('#send-image').onclick = () =>
        imageTransfer(['pdf', 'collage', 'palette'], async () => {
          sizes(w);
          const c = canvas(+w.value, +h.value);
          try {
            draw(c);
            const blob = await toBlob(c, 'image/png');
            return new File([blob], fileName(original(file)) + '-ssait.png', { type: blob.type });
          } finally {
            release(c);
          }
        });
      exp.onclick = async () => {
        sizes(w);
        const c = canvas(+w.value, +h.value);
        exp.disabled = true;
        try {
          draw(c);
          const blob = await toBlob(c, 'image/' + fmt.value, value('quality') / 100);
          if (!view.isConnected) return;
          download(
            blob,
            fileName(original(file)) + '-ssait.' + blob.type.split('/')[1].replace('jpeg', 'jpg')
          );
          toast(dimensions(c) + ' · ' + sizeText(blob.size));
        } catch {
          toast('Не удалось сохранить. Уменьшите размер кадра.');
        } finally {
          exp.disabled = false;
          release(c);
        }
      };
      sizes();
      render();
    },
    signal
  );
}

// Build a small self-contained PDF 1.4 from JPEG streams. Offsets count bytes, not JS characters.
function makePDF(pages) {
  const parts = [],
    offsets = [0],
    utf8 = new TextEncoder();
  let length = 0;
  function add(data) {
    const bytes = typeof data === 'string' ? utf8.encode(data) : data;
    parts.push(bytes);
    length += bytes.byteLength;
  }
  function object(id, data, stream) {
    offsets[id] = length;
    add(id + ' 0 obj\n<< ' + data);
    if (stream) {
      add(' /Length ' + stream.byteLength + ' >>\nstream\n');
      add(stream);
      add('\nendstream');
    } else add(' >>');
    add('\nendobj\n');
  }
  add('%PDF-1.4\n%âãÏÓ\n');
  object(1, '/Type /Catalog /Pages 2 0 R');
  object(
    2,
    '/Type /Pages /Count ' +
      pages.length +
      ' /Kids [ ' +
      pages.map((_, i) => i * 3 + 3 + ' 0 R').join(' ') +
      ' ]'
  );
  pages.forEach(({ bytes, w, h, pw, ph, margin }, i) => {
    const id = 3 + i * 3;
    const k = Math.min((pw - 2 * margin) / w, (ph - 2 * margin) / h);
    const cmd = utf8.encode(
      `q\n${(w * k).toFixed(3)} 0 0 ${(h * k).toFixed(3)} ${((pw - w * k) / 2).toFixed(3)} ${((ph - h * k) / 2).toFixed(3)} cm\n/Img Do\nQ`
    );
    object(
      id,
      `/Type /Page /Parent 2 0 R /MediaBox [0 0 ${pw} ${ph}] /Resources << /XObject << /Img ${id + 1} 0 R >> >> /Contents ${id + 2} 0 R`
    );
    object(
      id + 1,
      `/Type /XObject /Subtype /Image /Width ${w} /Height ${h} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode`,
      bytes
    );
    object(id + 2, '', cmd);
  });
  const start = length;
  add('xref\n0 ' + offsets.length + '\n0000000000 65535 f \n');
  for (const n of offsets.slice(1)) add(String(n).padStart(10, '0') + ' 00000 n \n');
  add(`trailer\n<< /Size ${offsets.length} /Root 1 0 R >>\nstartxref\n${start}\n%%EOF\n`);
  return new Blob(parts, { type: 'application/pdf' });
}
function album(root, signal, isPdf) {
  const max = isPdf ? 40 : 9;
  const items = [];
  root.innerHTML =
    dropzone(
      'pictures',
      isPdf ? 'pdf' : 'collage',
      isPdf ? 'Выберите снимки для PDF' : 'Выберите фото для коллажа',
      isPdf
        ? 'До 40 страниц. Меняйте порядок и поворачивайте каждую страницу отдельно.'
        : 'От 2 до 9 фото. Настройте сетку и переместите снимки внутри рамок.',
      accept,
      true
    ) +
    `<div id="album" class="split" hidden>
      <div class="surface visual">
        <div class="row spread"><h3 id="count"></h3>${choose('more-files', 'Добавить')}</div>
        <div class="stage"><canvas id="sheet" aria-label="Предпросмотр"></canvas></div>
        <div class="stack tight">
         <p id="album-tip" class="hint" style="text-align:center"></p>
         <div id="thumbs"></div>
         <div class="row spread">
          <div class="row tight">${action('earlier', 'Переместить назад', 'ArrowLeft')}${action('later', 'Переместить вперёд', 'ArrowRight')}</div>
          <div class="row tight">${action('turn', 'Повернуть фото', 'RotateCw')}${action('remove', 'Убрать фото', 'Trash2')}</div>
         </div>
        </div>
      </div>
      <div class="panel stack">
       ${
         isPdf
           ? `
         <h2>Документ</h2>
         <label class="field">Название<input id="doc-title" maxlength="80" value="Снимки"></label>
         ${selectField('paper', 'Размер страниц', [
           ['auto', 'A4 · автоматически'],
           ['portrait', 'A4 · книжная'],
           ['landscape', 'A4 · альбомная'],
           ['fit', 'По размеру снимка'],
         ])}
         ${range('margin', 'Поля', 0, 30, 10, ' мм')}
         ${selectField('level', 'Качество', [
           ['1800', 'Обычное'],
           ['2800', 'Для печати'],
           ['1050', 'Небольшой файл'],
         ])}
         <p class="hint">Фотографии целиком поместятся на страницах без обрезки.</p>`
           : `<h2>Макет</h2>
         ${selectField('layout', 'Расположение', [
           ['auto', 'Сетка'],
           ['main', 'Крупный первый кадр'],
           ['rows', 'Строки'],
           ['columns', 'Столбцы'],
         ])}
         ${selectField('shape', 'Пропорции', choices.slice(1))}
         ${range('gap', 'Отступы', 0, 60, 14, ' px')}
         <label class="row spread label">Цвет рамки<input type="color" id="border-color" value="#ffffff"></label>
         <hr>
         ${range('cell-zoom', 'Масштаб выбранного фото', 100, 300, 100, '%')}
         ${selectField('resolution', 'Длинная сторона', [
           ['1920', '1920 px'],
           ['1080', '1080 px'],
           ['3000', '3000 px'],
         ])}`
       }
        ${button('create', isPdf ? 'Скачать PDF' : 'Скачать JPG', 'Download', 'primary fill')}
        ${isPdf ? '' : button('send-image', 'Открыть в…', 'ArrowRight', 'fill')}
        <p class="status" id="progress"  role="status"></p>
      </div>
    </div>`;
  const input = $('#pictures'),
    layout = $('#album'),
    sheet = $('#sheet'),
    thumbs = $('#thumbs'),
    exp = $('#create'),
    more = $('#more-files');
  let current = 0,
    busy = false,
    cells = [],
    queued;
  signal.addEventListener('abort', () => {
    cancelAnimationFrame(queued);
    items.forEach((v) => release(v.img));
  });
  const val = (id) => $('#' + id, layout).value;
  const rotated = (item) =>
    item.turn % 2 ? { w: item.img.height, h: item.img.width } : { w: item.img.width, h: item.img.height };
  function drawRot(g, img, turn, x, y, w, h) {
    g.save();
    g.translate(x + w / 2, y + h / 2);
    g.rotate((turn * Math.PI) / 2);
    if (turn % 2) [w, h] = [h, w];
    g.drawImage(img, -w / 2, -h / 2, w, h);
    g.restore();
  }
  function paper(w, h) {
    const orientation = val('paper');
    let margin = (+val('margin') * 72) / 25.4;
    if (orientation === 'fit') {
      const scale = 842 / Math.max(w, h);
      return { pw: Math.ceil(w * scale + 2 * margin), ph: Math.ceil(h * scale + 2 * margin), margin };
    }
    const wide = orientation === 'landscape' || (orientation === 'auto' && w > h);
    return { pw: wide ? 842 : 595, ph: wide ? 595 : 842, margin };
  }
  function drawSheet() {
    if (!items.length || signal.aborted) return;
    if (!isPdf) {
      compose(sheet, true);
      return;
    }
    const item = items[current],
      { w, h } = rotated(item),
      { pw, ph, margin } = paper(w, h);
    const k = Math.min((pw - 2 * margin) / w, (ph - 2 * margin) / h);
    sheet.width = pw;
    sheet.height = ph;
    const g = sheet.getContext('2d');
    g.fillStyle = 'white';
    g.fillRect(0, 0, pw, ph);
    drawRot(g, item.img, item.turn, (pw - k * w) / 2, (ph - k * h) / 2, k * w, k * h);
  }
  function grid(n, W, H, gap) {
    const mode = val('layout'),
      list = [];
    function rows(num, x, y, w, h, count) {
      let left = count;
      for (let j = 0; j < num; j++) {
        const cols = Math.ceil(left / (num - j));
        for (let i = 0; i < cols; i++) {
          list.push({
            x: x + (w * i) / cols + gap / 2,
            y: y + (h * j) / num + gap / 2,
            w: w / cols - gap,
            h: h / num - gap,
          });
        }
        left -= cols;
      }
    }
    if (mode === 'main' && n > 1) {
      if (W >= H) {
        rows(1, gap / 2, gap / 2, (W - gap) * 0.57, H - gap, 1);
        rows(
          Math.ceil(Math.sqrt(n - 1)),
          gap / 2 + (W - gap) * 0.57,
          gap / 2,
          (W - gap) * 0.43,
          H - gap,
          n - 1
        );
      } else {
        rows(1, gap / 2, gap / 2, W - gap, (H - gap) * 0.55, 1);
        rows(
          Math.max(1, Math.floor(Math.sqrt(n - 1))),
          gap / 2,
          gap / 2 + (H - gap) * 0.55,
          W - gap,
          (H - gap) * 0.45,
          n - 1
        );
      }
    } else {
      const num =
        mode === 'rows' ? n : mode === 'columns' ? 1 : clamp(Math.round(Math.sqrt((n * H) / W)), 1, n);
      rows(num, gap / 2, gap / 2, W - gap, H - gap, n);
    }
    return list;
  }
  function compose(c, preview) {
    const r = +val('shape'),
      size = +val('resolution'),
      limit = preview ? Math.min(1100, size) : size;
    c.width = Math.round(limit * Math.min(1, r));
    c.height = Math.round(limit / Math.max(1, r));
    const g = c.getContext('2d');
    g.fillStyle = val('border-color');
    g.fillRect(0, 0, c.width, c.height);
    g.imageSmoothingQuality = 'high';
    const boxes = grid(items.length, c.width, c.height, (+val('gap') * limit) / size);
    if (preview) cells = boxes;
    boxes.forEach(({ x, y, w, h }, i) => {
      const item = items[i],
        { w: iw, h: ih } = rotated(item);
      const f = frame(iw, ih, w / h, item.zoom, item.x, item.y);
      const k = w / f.w;
      g.save();
      g.beginPath();
      g.rect(x, y, w, h);
      g.clip();
      drawRot(g, item.img, item.turn, x - f.x * k, y - f.y * k, iw * k, ih * k);
      if (preview && i === current) {
        g.strokeStyle = '#ff5218';
        g.lineWidth = 7;
        g.strokeRect(x, y, w, h);
      }
      g.restore();
    });
  }
  function select(index, scroll = true) {
    current = index;
    $('#count').textContent = (isPdf ? 'Страница ' : 'Фото ') + (index + 1) + ' из ' + items.length;
    $$('#thumbs button').forEach((el, i) => el.setAttribute('aria-pressed', String(i === index)));
    const cur = thumbs.children[index];
    if (scroll && cur) thumbs.scrollLeft = cur.offsetLeft - (thumbs.clientWidth - cur.offsetWidth) / 2;
    $('#earlier').disabled = !index;
    $('#later').disabled = index >= items.length - 1;
    more.disabled = items.length >= max;
    exp.disabled = !isPdf && items.length < 2;
    $('#album-tip').textContent = isPdf
      ? items[index].file.name
      : items.length < 2
        ? 'Добавьте ещё один снимок.'
        : 'Выберите кадр и перетащите фото внутри него.';
    if (!isPdf) {
      $('#send-image').disabled = exp.disabled;
      const zoom = $('#cell-zoom');
      zoom.value = Math.round(items[index].zoom * 100);
      updateRange(zoom);
    }
    drawSheet();
  }
  function render() {
    layout.hidden = !items.length;
    $('#pictures-zone').hidden = !!items.length;
    thumbs.replaceChildren();
    if (!items.length) return;
    items.forEach((item, i) => {
      const b = document.createElement('button');
      b.setAttribute('aria-label', (isPdf ? 'Страница ' : 'Фото ') + (i + 1));
      const c = canvas(126, 126),
        g = c.getContext('2d'),
        { w, h } = rotated(item);
      const k = Math.max(126 / w, 126 / h);
      drawRot(g, item.img, item.turn, (126 - k * w) / 2, (126 - k * h) / 2, w * k, h * k);
      b.append(c);
      b.onclick = () => select(i);
      thumbs.append(b);
    });
    select(current);
  }
  acceptFiles(
    root,
    input,
    async (files) => {
      if (busy) return;
      const available = max - items.length;
      if (files.length > available) toast('Вместится до ' + max + ' фото');
      const before = items.length;
      let skipped = 0;
      for (const file of files.slice(0, available)) {
        if (signal.aborted) return;
        try {
          const img = await decode(file, isPdf ? 330 : 2000, isPdf ? 110000 : 2600000);
          if (signal.aborted) {
            release(img);
            return;
          }
          items.push({ file, img, x: 0.5, y: 0.5, zoom: 1, turn: 0 });
        } catch {
          skipped++;
        }
      }
      if (skipped) toast('Не удалось открыть: ' + skipped + '. Попробуйте JPG или PNG.');
      if (items.length > before) {
        current = before;
        render();
      }
    },
    signal
  );
  more.onclick = () => input.click();
  $('#remove').onclick = () => {
    release(items.splice(current, 1)[0].img);
    current = Math.max(0, Math.min(current, items.length - 1));
    render();
  };
  $('#turn').onclick = () => {
    const item = items[current];
    item.turn = (item.turn + 1) % 4;
    [item.x, item.y] = [1 - item.y, item.x];
    render();
  };
  function reorder(dir) {
    const to = current + dir;
    [items[to], items[current]] = [items[current], items[to]];
    current = to;
    render();
  }
  $('#earlier').onclick = () => reorder(-1);
  $('#later').onclick = () => reorder(1);
  layout.addEventListener('input', () => {
    if (!items.length) return;
    if (!isPdf) items[current].zoom = +val('cell-zoom') / 100;
    drawSheet();
  });
  if (!isPdf) {
    $('#send-image').onclick = () =>
      imageTransfer(['photo', 'pdf', 'palette'], async () => {
        const c = canvas(1, 1);
        try {
          compose(c, false);
          const blob = await toBlob(c, 'image/png');
          return new File([blob], 'ssait-collage.png', { type: blob.type });
        } finally {
          release(c);
        }
      });
    let start;
    sheet.dataset.mode = 'move';
    pointerTrack(
      sheet,
      (x, y) => {
        const i = cells.findIndex(
          (c) =>
            x * sheet.width >= c.x &&
            x * sheet.width < c.x + c.w &&
            y * sheet.height >= c.y &&
            y * sheet.height < c.y + c.h
        );
        if (i < 0) return false;
        select(i);
        const box = cells[i],
          item = items[i],
          { w: iw, h: ih } = rotated(item);
        const f = frame(iw, ih, box.w / box.h, item.zoom, item.x, item.y);
        start = { ...f, x: item.x, y: item.y, iw, ih, ax: x, ay: y, box };
      },
      (x, y) => {
        const item = items[current];
        [item.x, item.y] = pan(
          start,
          ((x - start.ax) * sheet.width) / start.box.w,
          ((y - start.ay) * sheet.height) / start.box.h
        );
        cancelAnimationFrame(queued);
        queued = requestAnimationFrame(drawSheet);
      }
    );
  }
  exp.onclick = async () => {
    if (busy || root.hasAttribute('aria-busy')) return;
    const progress = $('#progress');
    busy = true;
    layout.inert = true;
    exp.disabled = true;
    try {
      if (isPdf) {
        const pages = [],
          level = +val('level');
        for (const [i, item] of items.entries()) {
          progress.textContent = 'Готовлю страницу ' + (i + 1) + ' из ' + items.length + '…';
          const img = await decode(item.file, level, level * level);
          if (signal.aborted) {
            release(img);
            return;
          }
          const { w, h } = rotated({ ...item, img }),
            c = canvas(w, h),
            g = c.getContext('2d');
          g.fillStyle = 'white';
          g.fillRect(0, 0, w, h);
          drawRot(g, img, item.turn, 0, 0, w, h);
          release(img);
          const jpg = await toBlob(c, 'image/jpeg', level === 1050 ? 0.73 : 0.91);
          release(c);
          if (signal.aborted) return;
          pages.push({ bytes: new Uint8Array(await jpg.arrayBuffer()), w, h, ...paper(w, h) });
        }
        const blob = makePDF(pages);
        download(blob, fileName(val('doc-title').replace(/\.pdf$/i, ''), 'Снимки') + '.pdf');
        toast('PDF · ' + sizeText(blob.size));
      } else {
        const c = canvas(1, 1);
        compose(c, false);
        const blob = await toBlob(c, 'image/jpeg', 0.94);
        release(c);
        if (!signal.aborted) download(blob, 'ssait-collage.jpg');
      }
    } catch {
      toast('Не удалось собрать файл. Попробуйте меньшее разрешение.');
    } finally {
      busy = false;
      layout.inert = false;
      exp.disabled = false;
      progress.textContent = '';
    }
  };
}
export function pdf(root, signal) {
  album(root, signal, true);
}
export function collage(root, signal) {
  album(root, signal, false);
}

const hex = (arr) =>
  '#' +
  Array.from(arr)
    .slice(0, 3)
    .map((n) => clamp(Math.round(n), 0, 255).toString(16).padStart(2, '0'))
    .join('')
    .toUpperCase();
const rgb = (str) => [1, 3, 5].map((i) => parseInt(str.slice(i, i + 2), 16));
function harmony() {
  const offset = Math.random() * 360,
    turn = [32, 93, 164, 203][Math.floor(Math.random() * 4)];
  const g = canvas(1, 1).getContext('2d', { willReadFrequently: true });
  return [
    [0, 52, 16],
    [18, 68, 39],
    [turn, 92, 55],
    [turn + 23, 88, 73],
    [turn + 35, 81, 91],
  ].map(([h, s, l]) => {
    g.fillStyle = `hsl(${(offset + h) % 360},${s}%,${l}%)`;
    g.fillRect(0, 0, 1, 1);
    return hex(g.getImageData(0, 0, 1, 1).data);
  });
}
function extract(img) {
  const k = Math.min(1, 128 / Math.max(img.width, img.height)),
    sample = canvas(k * img.width, k * img.height),
    g = sample.getContext('2d');
  g.drawImage(img, 0, 0, sample.width, sample.height);
  const a = g.getImageData(0, 0, sample.width, sample.height).data,
    points = [];
  for (let i = 0; i < a.length; i += 4) if (a[i + 3] > 100) points.push([a[i], a[i + 1], a[i + 2]]);
  if (!points.length) throw Error('На изображении нет видимых цветов');
  const intensity = (c) => 0.21 * c[0] + 0.72 * c[1] + 0.07 * c[2];
  const distance = (a, b) => 2 * (a[0] - b[0]) ** 2 + 4 * (a[1] - b[1]) ** 2 + 3 * (a[2] - b[2]) ** 2;
  points.sort((a, b) => intensity(a) - intensity(b));
  const means = [points[Math.floor(points.length / 2)]];
  for (let i = 1; i < 5; i++) {
    let best = -1,
      point;
    for (const p of points) {
      let d = Infinity;
      for (const m of means) d = Math.min(d, distance(p, m));
      if (d > best) {
        best = d;
        point = p;
      }
    }
    means.push(point);
  }
  for (let iter = 0; iter < 8; iter++) {
    const sums = means.map(() => [0, 0, 0, 0]);
    for (const p of points) {
      let nearest = 0,
        min = Infinity;
      for (let j = 0; j < 5; j++) {
        const d = distance(p, means[j]);
        if (d < min) {
          min = d;
          nearest = j;
        }
      }
      const s = sums[nearest];
      s[0] += p[0];
      s[1] += p[1];
      s[2] += p[2];
      s[3]++;
    }
    sums.forEach(([r, g, b, n], j) => {
      if (n) means[j] = [r / n, g / n, b / n];
    });
  }
  return means.sort((a, b) => intensity(a) - intensity(b)).map(hex);
}
export function palette(root, signal) {
  let colors = read('ssait-colors', null),
    active = 0;
  if (!Array.isArray(colors) || colors.length !== 5 || colors.some((c) => !/^#[0-9a-f]{6}$/i.test(c)))
    colors = ['#132D48', '#1D6897', '#FA5728', '#F6B84B', '#F9ECD5'];
  const locks = new Set(),
    history = [];
  root.innerHTML = `
    <div class="stack">
      <div id="strips"></div>
      <div class="row spread palette-tools">
        <div class="row">${button('shuffle', 'Новая палитра', 'Shuffle', 'primary')}${action('undo-color', 'Отменить', 'Undo2')}${choose('from-file', 'Из фото')}
          <input type="file" accept="${accept}" class="sr" id="pick-file" aria-label="Получить цвета из фото"></div>
        <div class="row">${button('as-css', 'Копировать CSS', 'Code', 'outline')}${button('as-png', 'Скачать PNG', 'Download', 'outline')}</div>
      </div>
      <div class="split">
        <div class="surface" id="sample">
          <div class="stage" hidden><canvas id="photo-pick" aria-label="Выберите цвет на фото"></canvas></div>
          <div id="spectrum"></div>
          <p class="hint" id="pick-hint">Откройте фото, чтобы получить пять основных цветов. Замок закрепляет цвет при смене палитры.</p>
        </div>
        <div class="stack panel">
         <h2>Цвет <span id="slot"></span></h2>
         <div class="row">
          <input type="color" id="edit-color" aria-label="Выбрать цвет">
          <input type="text" class="input" style="flex:1" id="code" maxlength="7" aria-label="Код HEX" spellcheck="false">
          ${action('copy-hex', 'Копировать HEX', 'Copy')}
         </div>
         ${button('copy-rgb', 'RGB', 'Copy')}
         <div class="row spread"><span class="hint">Контраст с белым</span><strong id="contrast-white"></strong></div>
         <div class="row spread"><span class="hint">Контраст с чёрным</span><strong id="contrast-black"></strong></div>
        </div>
      </div>
    </div>`;
  const strips = $('#strips'),
    input = $('#pick-file'),
    photo = $('#photo-pick');
  strips.innerHTML = colors
    .map(
      (_, i) => `<div class="band">
    <button class="paint" aria-label="Выбрать цвет ${i + 1}"></button>
    <button class="lock icon" aria-label="Закрепить цвет ${i + 1}"></button>
    <button class="hex" title="Копировать HEX"></button>
  </div>`
    )
    .join('');
  function render() {
    $$('.band', strips).forEach((el, i) => {
      const [r, g, b] = rgb(colors[i])
        .map((c) => c / 255)
        .map((t) => (t <= 0.04045 ? t / 12.92 : ((t + 0.055) / 1.055) ** 2.4));
      const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
      el.style.backgroundColor = colors[i];
      el.style.color = lum > 0.179 ? '#101010' : 'white';
      $('.paint', el).setAttribute('aria-pressed', String(i === active));
      $('.paint', el).innerHTML = i === active ? icon('Check', 24) : '';
      const lock = $('.lock', el);
      lock.innerHTML = icon(locks.has(i) ? 'Lock' : 'LockOpen', 18);
      lock.setAttribute('aria-pressed', String(locks.has(i)));
      lock.title = locks.has(i) ? 'Открепить' : 'Закрепить';
      $('.hex', el).textContent = colors[i];
      if (i === active) {
        $('#contrast-white').textContent = (1.05 / (lum + 0.05)).toFixed(2) + ' : 1';
        $('#contrast-black').textContent = ((lum + 0.05) / 0.05).toFixed(2) + ' : 1';
      }
    });
    $('#slot').textContent = active + 1;
    $('#code').value = colors[active];
    if (document.activeElement !== $('#edit-color')) $('#edit-color').value = colors[active];
    $('#copy-rgb').innerHTML = icon('Copy', 18) + 'rgb(' + rgb(colors[active]).join(', ') + ')';
    $('#spectrum').style.background = 'linear-gradient(110deg,' + colors.join(',') + ')';
    $('#undo-color').disabled = !history.length;
    save('ssait-colors', colors);
  }
  function snap() {
    history.push(colors.slice());
    if (history.length > 50) history.shift();
  }
  function setMany(newColors) {
    if (locks.size === 5) {
      toast('Открепите хотя бы один цвет');
      return;
    }
    snap();
    colors = colors.map((c, i) => (locks.has(i) ? c : newColors[i]));
    render();
  }
  $$('.band', strips).forEach((el, i) => {
    $('.paint', el).onclick = () => {
      active = i;
      render();
    };
    $('.lock', el).onclick = () => {
      if (locks.has(i)) locks.delete(i);
      else locks.add(i);
      render();
    };
    $('.hex', el).onclick = () => {
      active = i;
      render();
      copy(colors[i]);
    };
  });
  $('#shuffle').onclick = () => setMany(harmony());
  $('#undo-color').onclick = () => {
    colors = history.pop() || colors;
    render();
  };
  $('#edit-color').oninput = (e) => {
    snap();
    colors[active] = e.target.value.toUpperCase();
    render();
  };
  $('#code').onchange = (e) => {
    const v = e.target.value.replace('#', '');
    if (/^[a-f0-9]{6}$/i.test(v)) {
      snap();
      colors[active] = '#' + v.toUpperCase();
    } else toast('Введите шесть символов HEX');
    render();
  };
  $('#code').onkeydown = (e) => {
    if (e.key === 'Enter') e.target.blur();
  };
  $('#from-file').onclick = () => input.click();
  $('#copy-rgb').onclick = () => copy('rgb(' + rgb(colors[active]).join(', ') + ')');
  $('#copy-hex').onclick = () => copy(colors[active]);
  $('#as-css').onclick = () =>
    copy(':root {\n' + colors.map((c, i) => '  --color-' + (i + 1) + ': ' + c + ';').join('\n') + '\n}');
  $('#as-png').onclick = () => {
    const c = canvas(1600, 920),
      g = c.getContext('2d');
    g.fillStyle = '#fff';
    g.fillRect(0, 0, 1600, 920);
    colors.forEach((v, i) => {
      g.fillStyle = v;
      g.fillRect(50 + 300 * i, 50, 300, 700);
      g.fillStyle = '#181818';
      g.font = 'bold 40px monospace';
      g.textAlign = 'center';
      g.fillText(v, 200 + 300 * i, 841);
    });
    downloadCanvas(c, 'ssait-palette');
  };
  acceptFiles(
    root,
    input,
    async ([file]) => {
      const img = await decode(file, 1400);
      if (signal.aborted) return;
      const values = extract(img);
      photo.width = img.width;
      photo.height = img.height;
      photo.getContext('2d', { willReadFrequently: true }).drawImage(img, 0, 0);
      release(img);
      photo.parentElement.hidden = false;
      $('#spectrum').hidden = true;
      $('#pick-hint').textContent = 'Выберите полосу и нажмите на фото, чтобы уточнить её цвет.';
      setMany(values);
    },
    signal
  );
  function pick(x, y) {
    colors[active] = hex(
      photo
        .getContext('2d')
        .getImageData(
          Math.min(photo.width - 1, Math.floor(x * photo.width)),
          Math.min(photo.height - 1, Math.floor(y * photo.height)),
          1,
          1
        ).data
    );
    render();
  }
  pointerTrack(
    photo,
    (x, y) => {
      snap();
      pick(x, y);
    },
    pick
  );
  render();
}
