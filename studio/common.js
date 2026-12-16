import { icon } from './icons.js';
export { icon };
export const $ = (selector, root = document) => root.querySelector(selector);
export const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
export const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n));
export const safe = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]
  );
export const button = (id, label, glyph, cls = '') =>
  `<button type="button" class="btn ${cls}" id="${id}">${glyph ? icon(glyph, 18) : ''}${label}</button>`;
export const action = (id, label, glyph, cls = '') =>
  `<button type="button" class="icon ${cls}" id="${id}" title="${label}" aria-label="${label}">${icon(glyph)}</button>`;
export const range = (id, label, min, max, value, unit = '', step = 1) =>
  `<label class="range" for="${id}"><span>${label}<output id="${id}-val">${value}${unit}</output></span><input type="range" id="${id}" min="${min}" max="${max}" step="${step}" value="${value}" data-unit="${unit}"></label>`;
export function updateRange(input) {
  const out = document.getElementById(input.id + '-val');
  if (out && input.hasAttribute('data-unit')) out.textContent = input.value + input.dataset.unit;
}
export function read(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}
export function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}
let timer;
export function toast(message) {
  const el = $('#toast');
  clearTimeout(timer);
  el.textContent = message;
  el.hidden = false;
  timer = setTimeout(() => (el.hidden = true), 3200);
}
export function dialog(title, content) {
  const el = $('#modal');
  el.innerHTML = `<div class="row spread"><h2>${title}</h2>${action('close', 'Закрыть', 'X')}</div>${content}`;
  $('#close').onclick = () => el.close();
  el.onclick = (e) => {
    if (e.target !== el) return;
    const r = el.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) el.close();
  };
  if (!el.open) el.showModal();
  return el;
}
export async function copy(text) {
  if (!text) return toast('Пока нечего копировать');
  try {
    await navigator.clipboard.writeText(text);
    toast('Скопировано');
  } catch {
    const modal = dialog(
      'Скопируйте вручную',
      '<textarea aria-label="Текст для копирования" readonly></textarea>'
    );
    const field = $('textarea', modal);
    field.value = text;
    field.focus();
    field.select();
  }
}
export function download(blob, name) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = name;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 60000);
}
export const fileName = (s, def = 'ssait') =>
  s
    .replace(/[\\/:*?"<>|\x00-\x1F]/g, '')
    .trim()
    .slice(0, 90) || def;
export const sizeText = (bytes) =>
  bytes < 1048576
    ? Math.max(1, Math.round(bytes / 1024)) + ' КБ'
    : (bytes / 1048576).toFixed(1).replace('.', ',') + ' МБ';
export const toBlob = (c, type = 'image/png', quality = 0.92) =>
  new Promise((ok, fail) =>
    c.toBlob((blob) => (blob ? ok(blob) : fail(Error('Не удалось сохранить изображение'))), type, quality)
  );
export const canvas = (w, h) => {
  const c = document.createElement('canvas');
  c.width = Math.max(1, Math.round(w));
  c.height = Math.max(1, Math.round(h));
  return c;
};
export function dropzone(id, img, label, help, accept, multiple = false) {
  return `<label class="drop" id="${id}-zone">
  <img src="studio/img/${img}.webp" alt=""><b>${label}</b>
  <span class="hint">${help}</span><span class="btn primary">${icon('Plus', 18)}${multiple ? 'Выбрать файлы' : 'Выбрать файл'}</span>
  <input id="${id}" type="file" accept="${accept}" ${multiple ? 'multiple' : ''} aria-label="${label}"></label>`;
}
export function acceptFiles(container, input, fn, signal) {
  let pending = false;
  async function handle(files) {
    if (pending || !files.length || signal.aborted) return;
    pending = true;
    container.setAttribute('aria-busy', 'true');
    try {
      await fn(Array.from(files));
    } catch (e) {
      if (!signal.aborted) toast(e.message || 'Не удалось открыть файл');
    } finally {
      pending = false;
      container.removeAttribute('aria-busy');
    }
  }
  if (transfer?.target === location.hash.slice(1)) {
    const { file } = transfer;
    transfer = null;
    queueMicrotask(() => handle([file]));
  }
  input.onchange = () => {
    handle(input.files);
    input.value = '';
  };
  container.ondragover = (e) => {
    if (e.dataTransfer?.types.includes('Files')) {
      e.preventDefault();
      container.classList.add('drag');
    }
  };
  container.ondragleave = (e) => {
    if (!container.contains(e.relatedTarget)) container.classList.remove('drag');
  };
  container.ondrop = (e) => {
    e.preventDefault();
    container.classList.remove('drag');
    handle(e.dataTransfer.files);
  };
  document.addEventListener(
    'paste',
    (e) => {
      if (e.clipboardData?.files.length && !$('#modal').open) {
        e.preventDefault();
        handle(e.clipboardData.files);
      }
    },
    { signal }
  );
}
export function downloadCanvas(c, name) {
  return toBlob(c)
    .then((blob) => download(blob, name + '.png'))
    .catch((e) => toast(e.message));
}
export function pointerTrack(el, start, move, end = () => {}) {
  let active = null;
  function pos(e) {
    const box = el.getBoundingClientRect();
    return [
      clamp((e.clientX - box.left) / box.width, 0, 1),
      clamp((e.clientY - box.top) / box.height, 0, 1),
      e,
    ];
  }
  el.onpointerdown = (e) => {
    if (active !== null || e.button !== 0) return;
    if (start(...pos(e)) === false) return;
    active = e.pointerId;
    el.setPointerCapture(active);
  };
  el.onpointermove = (e) => {
    if (active === e.pointerId) move(...pos(e));
  };
  el.onlostpointercapture =
    el.onpointercancel =
    el.onpointerup =
      (e) => {
        if (active === e.pointerId) {
          active = null;
          end(...pos(e));
        }
      };
}

// Only a rendered copy crosses editors. The File never goes to persistent storage or the network.
let transfer;
const outputs = {
  photo: ['Фоторедактор', 'camera'],
  pdf: ['Фото в PDF', 'pdf'],
  palette: ['Палитра', 'palette'],
  collage: ['Коллаж', 'collage'],
  audio: ['Аудиоредактор', 'tape'],
};
export function sendFile(target, file) {
  transfer = { target, file };
  location.hash = target;
}
export function imageTransfer(targets, makeFile) {
  const el = dialog(
    'Открыть в…',
    `
    <p>Передадим готовую копию на этом устройстве. После перехода настройки текущего редактора сбросятся.</p>
    <div class="stack tight next-tools">
    ${targets.map((id) => `<button data-next="${id}" class="btn"><img alt="" src="studio/img/${outputs[id][1]}.webp">${outputs[id][0]}${icon('ArrowRight', 18)}</button>`).join('')}
    </div>`
  );
  $$('[data-next]', el).forEach(
    (b) =>
      (b.onclick = async () => {
        const buttons = $$('[data-next]', el);
        buttons.forEach((btn) => (btn.disabled = true));
        try {
          const file = await makeFile();
          if (!el.open || !b.isConnected) return;
          el.close();
          sendFile(b.dataset.next, file);
        } catch {
          el.close();
          toast('Не удалось передать файл. Попробуйте уменьшить размер.');
        } finally {
          buttons.forEach((btn) => (btn.disabled = false));
        }
      })
  );
}
