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
  download,
  fileName,
  copy,
  read,
  save,
  dialog,
} from './common.js';
const AudioCtx = window.AudioContext || window.webkitAudioContext;
const time = (n) => String(Math.floor(n / 60)).padStart(2, '0') + ':' + String(n % 60).padStart(2, '0');

export function notes(root, signal) {
  const key = 'ssait-workshop-notes-v1';
  const create = () => ({
    id: crypto.randomUUID?.() || String(Date.now()),
    title: '',
    body: '',
    updated: Date.now(),
  });
  let items = read(key, []);
  if (
    !Array.isArray(items) ||
    items.some((n) => typeof n?.body !== 'string' || typeof n?.title !== 'string' || n.id == null)
  ) {
    root.innerHTML =
      '<div class="empty"><h2>Не удалось открыть заметки</h2><p>Формат данных изменён. Сохраните копию исходных записей.</p>' +
      button('backup', 'Скачать данные', 'Download') +
      '</div>';
    $('#backup').onclick = () =>
      download(new Blob([JSON.stringify(items)], { type: 'application/json' }), 'notes.json');
    return;
  }
  if (!items.length) items = [create()];
  const sort = () => items.sort((a, b) => Number(!!b.pinned) - Number(!!a.pinned) || b.updated - a.updated);
  sort();
  let note = items[0],
    locked = false;
  root.innerHTML = `
    <div class="notebook">
     <aside class="surface stack">
      <div class="row spread"><h2>Заметки</h2>${button('new-note', 'Создать', 'Plus', 'primary small')}</div>
      <input type="search" class="input" placeholder="Поиск по тексту" aria-label="Найти заметку" id="find-note" autocomplete="off">
      <div id="note-list"></div>
     </aside>
     <div class="panel stack">
       <div class="row spread">
         <span class="hint" id="date"></span>
         <div class="row">${action('pin-note', 'Закрепить', 'Pin')}${action('copy-note', 'Копировать', 'Copy')}${action('save-note', 'Скачать TXT', 'Download')}${action('delete', 'Удалить заметку', 'Trash2')}</div>
       </div>
       <input id="note-name" placeholder="Заголовок" aria-label="Заголовок">
       <textarea id="note-text" placeholder="Напишите что-нибудь…" aria-label="Текст заметки"></textarea>
       <div class="row spread hint"><span id="written"></span><span id="characters"></span></div>
     </div>
    </div>`;
  const name = $('#note-name'),
    body = $('#note-text'),
    list = $('#note-list'),
    query = $('#find-note'),
    status = $('#written'),
    pin = $('#pin-note');
  const label = () => note.title || note.body.split('\n')[0] || 'Без названия';
  const content = () => [note.title, note.body].filter(Boolean).join('\n\n');
  function render() {
    sort();
    list.replaceChildren();
    const q = query.value.trim().toLowerCase();
    for (const n of items) {
      if (q && !(n.title + ' ' + n.body).toLowerCase().includes(q)) continue;
      const b = document.createElement('button');
      b.setAttribute('aria-pressed', String(note.id === n.id));
      b.innerHTML = `<b>${n.pinned ? icon('Pin', 14) : ''}${safe(n.title.slice(0, 100) || 'Без названия')}</b><span>${safe(n.body.slice(0, 120) || 'Пустая заметка')}</span>`;
      b.onclick = () => {
        note = n;
        load();
        render();
      };
      list.append(b);
    }
    if (!list.children.length) list.innerHTML = '<p class="hint">Совпадений нет</p>';
    $('#characters').textContent = 'Знаков: ' + Array.from(body.value).length;
    $('#date').textContent = new Date(note.updated).toLocaleDateString('ru-RU', {
      day: 'numeric',
      month: 'short',
    });
    pin.setAttribute('aria-pressed', String(!!note.pinned));
    pin.title = note.pinned ? 'Открепить' : 'Закрепить';
    pin.setAttribute('aria-label', pin.title);
  }
  function load() {
    name.value = note.title;
    body.value = note.body;
  }
  function persist() {
    if (!locked) status.textContent = save(key, items) ? 'Сохранено в браузере' : 'Нет места. Скачайте TXT.';
    render();
  }
  function update() {
    note.title = name.value;
    note.body = body.value;
    note.updated = Date.now();
    persist();
  }
  query.oninput = render;
  name.oninput = body.oninput = update;
  $('#new-note').onclick = () => {
    if (note.title || note.body || items.length > 1) {
      note = create();
      items.unshift(note);
    }
    query.value = '';
    load();
    persist();
    list.scrollLeft = list.scrollTop = 0;
    name.focus();
  };
  pin.onclick = () => {
    note.pinned = !note.pinned;
    persist();
  };
  $('#copy-note').onclick = () => copy(content());
  $('#save-note').onclick = () =>
    download(new Blob([content()], { type: 'text/plain;charset=utf-8' }), fileName(label()) + '.txt');
  $('#delete').onclick = () => {
    const el = dialog(
      'Удалить заметку?',
      `<p style="overflow-wrap:anywhere">${safe(label().slice(0, 100))}</p><div class="row" style="margin-top:24px">${button('cancel-note', 'Отмена')}${button('confirm-note', 'Удалить', 'Trash2', 'warn')}</div>`
    );
    $('#cancel-note').onclick = () => el.close();
    $('#confirm-note').onclick = () => {
      if (locked) return el.close();
      items = items.filter((n) => n.id !== note.id);
      if (!items.length) items = [create()];
      note = items[0];
      query.value = '';
      load();
      persist();
      el.close();
    };
  };
  window.addEventListener(
    'storage',
    (e) => {
      if (e.key !== key && e.key !== null) return;
      locked = true;
      status.textContent = 'Данные изменились в другой вкладке. Скачайте текст и обновите страницу.';
      name.readOnly = body.readOnly = true;
      for (const id of ['#delete', '#new-note', '#pin-note']) $(id).disabled = true;
    },
    { signal }
  );
  load();
  render();
  status.textContent = 'Заметки хранятся в этом браузере';
}

export function focus(root, signal) {
  const timerKey = 'ssait-focus-timer-v1',
    counter = 'ssait-focus-sessions',
    task = 'ssait-focus-task';
  let states = read(timerKey, {}),
    sessions = Number(read(counter, 0)) || 0;
  let length = clamp(Math.round(+states.duration || 1500), 60, 7200);
  let left = clamp(Math.ceil(+states.remaining || length), 1, length);
  let deadline = states.running && +states.deadline > 0 ? +states.deadline : 0;
  let working = typeof states.work === 'boolean' ? states.work : length === 1500;
  let chime = read('ssait-chime', true),
    ctx;
  root.innerHTML = `<div class="split focus-layout">
    <div class="surface stack">
      <div id="dial">
        <svg viewBox="0 0 300 300" aria-hidden="true">
          <circle class="track" cx="150" cy="150" r="141" fill="none" stroke-width="9"/>
          <circle id="arc" cx="150" cy="150" r="141" pathLength="100" stroke-dasharray="100" stroke="var(--accent)" fill="none" stroke-linecap="round" stroke-width="9" transform="rotate(-90 150 150)"/>
          ${Array.from({ length: 60 }, (_, i) => `<path d="M150 22v${i % 5 ? 4 : 9}" stroke="currentColor" opacity="${i % 5 ? 0.21 : 0.7}" stroke-width="1.7" transform="rotate(${i * 6} 150 150)"/>`).join('')}
        </svg>
        <span id="timer-value" role="timer"></span><small id="phase"></small>
      </div>
      <div class="row center">${action('reset-time', 'Сбросить', 'RotateCcw')}${button('toggle-time', 'Начать', 'Play', 'primary')}${action('chime', 'Звук окончания', 'Bell')}</div>
      <div class="status" id="timer-msg" role="status"></div>
    </div>
    <div class="stack panel">
      <h2>Сессия</h2>
      <label class="field">Задача<input id="task" placeholder="Чем займётесь?" autocomplete="off"></label>
      <div class="stack tight">
        ${[
          ['Фокус', 25],
          ['Короткий перерыв', 5],
          ['Длинный перерыв', 15],
        ]
          .map(
            ([label, n]) =>
              `<button class="btn duration" data-min="${n}"><span>${label}</span><span>${n} мин</span></button>`
          )
          .join('')}
      </div>
      <div class="row" id="custom-row"><label class="field">Свой фокус, мин<input id="custom-time" type="number" inputmode="numeric" min="1" max="120" value="45"></label>${button('set-time', 'Задать', 'Check')}</div>
      <hr>
      <div class="row spread"><span class="hint">Завершено фокусов</span><strong id="sessions"></strong></div>
      <p class="hint">Таймер запоминает время окончания. Для звукового сигнала оставьте вкладку открытой.</p>
    </div></div>`;
  const taskField = $('#task'),
    run = $('#toggle-time'),
    msg = $('#timer-msg'),
    bell = $('#chime');
  try {
    taskField.value = localStorage.getItem(task) || '';
  } catch {}
  taskField.oninput = () => {
    try {
      localStorage.setItem(task, taskField.value);
    } catch {
      msg.textContent = 'Задача не сохранена';
    }
  };
  function render() {
    $('#timer-value').textContent = time(left);
    $('#arc').style.strokeDashoffset = String(100 - (100 * left) / length);
    $('#phase').textContent = working ? 'Фокус' : 'Перерыв';
    $('#sessions').textContent = sessions;
    run.innerHTML =
      icon(deadline ? 'Pause' : 'Play', 18) + (deadline ? 'Пауза' : left < length ? 'Продолжить' : 'Начать');
    bell.innerHTML = icon(chime ? 'Bell' : 'BellOff');
    bell.setAttribute('aria-pressed', String(chime));
    $$('.duration').forEach((el) =>
      el.setAttribute(
        'aria-pressed',
        String(length === +el.dataset.min * 60 && working === (+el.dataset.min === 25))
      )
    );
    document.title = deadline ? time(left) + ' · ssait' : 'Фокус — ssait';
  }
  function persist() {
    if (!save(timerKey, { duration: length, remaining: left, deadline, running: !!deadline, work: working }))
      msg.textContent = 'Таймер работает только на этой странице.';
    render();
  }
  function ready() {
    if (!chime || !AudioCtx) return;
    if (!ctx) ctx = new AudioCtx();
    ctx.resume().catch(() => {});
  }
  function finish() {
    if (working) {
      sessions = (Number(read(counter, sessions)) || 0) + 1;
      save(counter, sessions);
    }
    msg.textContent = working ? 'Время вышло. Можно передохнуть.' : 'Перерыв закончился.';
    left = length;
    deadline = 0;
    persist();
    if (chime && ctx?.state === 'running') {
      [523.25, 659.25, 784].forEach((hz, i) => {
        const start = ctx.currentTime + i * 0.14,
          tone = ctx.createOscillator(),
          gain = ctx.createGain();
        tone.frequency.value = hz;
        gain.gain.setValueAtTime(0, start);
        gain.gain.linearRampToValueAtTime(0.085, start + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.67);
        tone.connect(gain);
        gain.connect(ctx.destination);
        tone.start(start);
        tone.stop(start + 0.7);
      });
    }
  }
  function sync(st) {
    length = clamp(Math.round(+st.duration || 1500), 60, 7200);
    left = clamp(Math.ceil(+st.remaining || length), 1, length);
    deadline = st.running && +st.deadline > 0 ? +st.deadline : 0;
    working = typeof st.work === 'boolean' ? st.work : length === 1500;
    sessions = Number(read(counter, 0)) || 0;
    render();
  }
  function tick() {
    if (!deadline) return;
    const next = clamp(Math.ceil((deadline - Date.now()) / 1000), 0, length);
    if (!next) {
      const other = read(timerKey, null);
      if (other && other.deadline !== deadline) {
        sync(other);
        return;
      }
      finish();
    } else if (left !== next) {
      left = next;
      render();
    }
  }
  function setDuration(n, work) {
    length = n * 60;
    left = length;
    deadline = 0;
    working = work;
    msg.textContent = '';
    persist();
  }
  $$('.duration').forEach((b) => (b.onclick = () => setDuration(+b.dataset.min, +b.dataset.min === 25)));
  $('#set-time').onclick = () => {
    const val = +$('#custom-time').value;
    if (!Number.isInteger(val) || val < 1 || val > 120) return toast('Укажите от 1 до 120 минут');
    setDuration(val, true);
  };
  $('#reset-time').onclick = () => setDuration(length / 60, working);
  bell.onclick = () => {
    chime = !chime;
    save('ssait-chime', chime);
    ready();
    render();
  };
  run.onclick = () => {
    msg.textContent = '';
    if (deadline) {
      tick();
      if (!deadline) return;
      deadline = 0;
    } else {
      ready();
      deadline = Date.now() + left * 1000;
    }
    persist();
  };
  const id = setInterval(tick, 250);
  signal.addEventListener('abort', () => {
    clearInterval(id);
    ctx?.close().catch(() => {});
  });
  window.addEventListener(
    'storage',
    (e) => {
      if (e.key === timerKey) sync(read(timerKey, {}));
    },
    { signal }
  );
  document.addEventListener('visibilitychange', tick, { signal });
  render();
  tick();
}

// Synthesize a stereo ambience locally. The slow modulation moves the wind and surf independently.
export function sound(root, signal) {
  const settings = 'ssait-sound-garden-v1',
    saved = read(settings, {});
  const instruments = [
    ['rain', 'Дождь', 'CloudRain'],
    ['wind', 'Ветер', 'Wind'],
    ['fire', 'Огонь', 'Flame'],
    ['sea', 'Прибой', 'Waves'],
  ];
  const presets = [
    ['Ливень', [72, 24, 0, 0]],
    ['У камина', [25, 0, 64, 0]],
    ['Побережье', [0, 35, 0, 73]],
    ['В шторм', [55, 68, 0, 56]],
  ];
  const level = (n, d) => (Number.isFinite(n) ? clamp(n, 0, 100) : d);
  root.innerHTML = `
    <div class="split sound-layout">
     <div class="surface stack sound-mix">
       <div id="sound-stage">
         <img src="studio/img/phones.webp" alt="">
         <canvas id="scope" width="1000" height="130" aria-hidden="true"></canvas>
       </div>
       <div class="row center">${button('sound-toggle', 'Включить звуки', 'Play', 'primary')}</div>
       <p id="remaining" class="status"></p>
     </div>
     <div class="panel stack">
       <h2>Микшер</h2>
       <div id="scenes">${presets.map(([label]) => `<button class="btn small">${label}</button>`).join('')}</div>
       ${instruments.map(([id, label, ic], i) => `<div class="row">${icon(ic, 21)}${range(id, label, 0, 100, level(saved.levels?.[id], saved.levels ? 0 : presets[2][1][i]), '%')}</div>`).join('')}
       <hr>
       <div class="row">${icon('Volume2', 21)}${range('master', 'Общая громкость', 0, 100, level(saved.master, 48), '%')}</div>
       <label class="field">Отключить через<select id="sleep">${[0, 5, 15, 30, 60].map((n) => `<option value="${n}">${n ? n + ' мин' : 'Без таймера'}</option>`).join('')}</select></label>
     </div>
    </div>`;
  const sliders = instruments.map(([id]) => $('#' + id)),
    master = $('#master'),
    sleep = $('#sleep'),
    run = $('#sound-toggle'),
    msg = $('#remaining');
  if ([0, 5, 15, 30, 60].includes(saved.timer)) sleep.value = saved.timer;
  const scope = $('#scope'),
    g = scope.getContext('2d');
  let ctx,
    output,
    mix,
    analyser,
    noise,
    layers = [],
    raf,
    crackle,
    interval,
    deadline = 0,
    stopping,
    playing = false;
  function paint() {
    const data = new Uint8Array(512);
    if (playing) analyser.getByteFrequencyData(data);
    g.clearRect(0, 0, 1000, 130);
    for (let i = 0; i < 80; i++) {
      const n = Math.abs(i - 40),
        h = playing ? Math.max(4, data[Math.round(n * n * 0.28)] / 2) : 5;
      g.fillStyle = playing ? '#ff602b' : '#9a9a9a';
      g.fillRect(i * 12.5 + 2, 65 - h / 2, 7, h);
    }
    if (playing) raf = requestAnimationFrame(paint);
  }
  function setup() {
    ctx = new AudioCtx();
    output = ctx.createGain();
    output.gain.value = 0;
    analyser = ctx.createAnalyser();
    analyser.fftSize = 1024;
    output.connect(analyser);
    analyser.connect(ctx.destination);
    mix = ctx.createGain();
    mix.connect(output);
    noise = ctx.createBuffer(2, ctx.sampleRate * 8, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const data = noise.getChannelData(ch);
      for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
    }
    layers = instruments.map(([id], i) => {
      const source = ctx.createBufferSource(),
        filter = ctx.createBiquadFilter(),
        gain = ctx.createGain();
      source.buffer = noise;
      source.loop = true;
      filter.type = ['bandpass', 'lowpass', 'lowpass', 'bandpass'][i];
      filter.frequency.value = [2600, 345, 760, 710][i];
      filter.Q.value = [0.52, 0.83, 0.4, 0.32][i];
      const mod = ctx.createOscillator(),
        depth = ctx.createGain();
      mod.frequency.value = [0.09, 0.127, 0.175, 0.094][i];
      depth.gain.value = [110, 135, 118, 410][i];
      mod.connect(depth);
      depth.connect(filter.frequency);
      mod.start();
      const sway = ctx.createGain();
      sway.gain.value = 1;
      if (id === 'sea' || id === 'wind') {
        const lfo = ctx.createOscillator(),
          amount = ctx.createGain();
        lfo.frequency.value = id === 'sea' ? 0.094 : 0.059;
        amount.gain.value = id === 'sea' ? 0.74 : 0.33;
        lfo.connect(amount);
        amount.connect(sway.gain);
        lfo.start();
      }
      source.connect(filter);
      filter.connect(sway);
      sway.connect(gain);
      gain.connect(mix);
      source.start(0, i * 1.52);
      return gain;
    });
  }
  function fire() {
    if (!playing) return;
    if (+sliders[2].value > 0) {
      const pop = ctx.createBufferSource(),
        filter = ctx.createBiquadFilter(),
        amp = ctx.createGain();
      const now = ctx.currentTime;
      pop.buffer = noise;
      filter.type = 'bandpass';
      filter.frequency.value = 1700 + Math.random() * 2100;
      filter.Q.value = 1.6;
      amp.gain.setValueAtTime(0.0001, now);
      amp.gain.exponentialRampToValueAtTime(0.16 + Math.random() * 0.37, now + 0.004);
      amp.gain.exponentialRampToValueAtTime(0.0001, now + 0.025 + Math.random() * 0.087);
      pop.connect(filter);
      filter.connect(amp);
      amp.connect(layers[2]);
      pop.start(now, Math.random() * 6, 0.135);
    }
    crackle = setTimeout(fire, 100 + Math.random() * 1050);
  }
  function sync(persist = true) {
    $$('#scenes button').forEach((el, i) =>
      el.setAttribute('aria-pressed', String(sliders.every((s, j) => +s.value === presets[i][1][j])))
    );
    if (ctx) {
      layers.forEach((g, i) =>
        g.gain.setTargetAtTime(
          (+sliders[i].value / 100) ** 2 * [0.47, 1.35, 0.69, 0.52][i],
          ctx.currentTime,
          0.11
        )
      );
      mix.gain.setTargetAtTime(+master.value / 100, ctx.currentTime, 0.09);
    }
    if (persist)
      save(settings, {
        levels: Object.fromEntries(instruments.map(([id], i) => [id, +sliders[i].value])),
        master: +master.value,
        timer: +sleep.value,
      });
  }
  function stop() {
    playing = false;
    clearTimeout(crackle);
    clearInterval(interval);
    cancelAnimationFrame(raf);
    paint();
    run.innerHTML = icon('Play', 18) + 'Включить звуки';
    msg.textContent = 'Пауза';
    if (ctx && ctx.state !== 'closed') {
      output.gain.cancelScheduledValues(ctx.currentTime);
      output.gain.setTargetAtTime(0, ctx.currentTime, 0.06);
      clearTimeout(stopping);
      stopping = setTimeout(() => ctx.suspend().catch(() => {}), 400);
    }
  }
  function tick() {
    if (!deadline) {
      msg.textContent = 'Без таймера';
      return;
    }
    const left = Math.ceil((deadline - Date.now()) / 1000);
    if (left <= 0) {
      stop();
      msg.textContent = 'Таймер завершён';
      return;
    }
    msg.textContent = 'Осталось ' + time(left);
  }
  function reset() {
    deadline = +sleep.value ? Date.now() + Number(sleep.value) * 60000 : 0;
    if (playing) tick();
  }
  run.onclick = async () => {
    if (playing) return stop();
    if (!AudioCtx) return toast('Браузер не поддерживает звук');
    if (!+master.value || !sliders.some((s) => +s.value))
      return toast('Увеличьте громкость одного из звуков и микшера');
    clearTimeout(stopping);
    try {
      if (!ctx) setup();
      run.disabled = true;
      await ctx.resume();
      if (signal.aborted) return;
      playing = true;
      sync();
      reset();
      paint();
      fire();
      interval = setInterval(tick, 500);
      output.gain.cancelScheduledValues(ctx.currentTime);
      output.gain.setTargetAtTime(1, ctx.currentTime, 0.25);
      run.innerHTML = icon('Pause', 18) + 'Пауза';
    } catch {
      toast('Не удалось запустить звук');
    } finally {
      run.disabled = false;
    }
  };
  $$('#scenes button').forEach(
    (b, i) =>
      (b.onclick = () => {
        sliders.forEach((s, j) => {
          s.value = presets[i][1][j];
          updateRange(s);
        });
        sync();
      })
  );
  [...sliders, master].forEach((s) => (s.oninput = () => sync()));
  sleep.onchange = () => {
    reset();
    sync();
  };
  window.addEventListener('pagehide', stop, { signal });
  signal.addEventListener('abort', () => {
    stop();
    clearTimeout(stopping);
    ctx?.close().catch(() => {});
  });
  paint();
  sync(false);
}
