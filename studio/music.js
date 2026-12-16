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
  acceptFiles,
  dropzone,
  fileName,
  sizeText,
  pointerTrack,
  copy,
  read,
  save,
  sendFile,
} from './common.js';

const AudioCtx = window.AudioContext || window.webkitAudioContext;
const RATE = 44100;
function wav(samples, rate, channels, at) {
  const size = samples * channels * 2;
  const bytes = new ArrayBuffer(44 + size),
    v = new DataView(bytes);
  const str = (i, s) => {
    for (const ch of s) v.setUint8(i++, ch.charCodeAt(0));
  };
  const u32 = (i, n) => v.setUint32(i, n, true),
    u16 = (i, n) => v.setUint16(i, n, true);
  str(0, 'RIFF');
  u32(4, size + 36);
  str(8, 'WAVEfmt ');
  u32(16, 16);
  u16(20, 1);
  u16(22, channels);
  u32(24, rate);
  u32(28, rate * channels * 2);
  u16(32, channels * 2);
  u16(34, 16);
  str(36, 'data');
  u32(40, size);
  let pos = 44;
  for (let i = 0; i < samples; i++)
    for (let ch = 0; ch < channels; ch++) {
      v.setInt16(pos, Math.round(clamp(at(ch, i), -1, 1) * 32767), true);
      pos += 2;
    }
  return new Blob([bytes], { type: 'audio/wav' });
}
const voices = ['Бочка', 'Малый', 'Хэт', 'Бас', 'До', 'Ми♭', 'Соль', 'Си♭'];
const styles = [
  ['Волна', 94, 18, [0x4241, 0x1010, 0x55d5, 0x0481, 0x0401, 0x2008, 0x0180, 0x0020]],
  ['Гараж', 128, 30, [0x4141, 0x1010, 0xcccc, 0x8822, 0x4041, 0x0140, 0x4408, 0x1000]],
  ['Орбита', 118, 0, [0x1111, 0x1010, 0x5555, 0x4444, 0x0101, 0x0020, 0x1004, 0x4040]],
  ['Дождь', 76, 26, [0x0481, 0x1010, 0xd545, 0x2101, 0x0001, 0x1041, 0x2081, 0x0800]],
];
function sample(track) {
  const a = new Float32Array(Math.round(RATE * [0.44, 0.28, 0.092, 0.38, 0.77, 0.71, 0.67, 0.64][track]));
  let seed = 127,
    prev = 0;
  const tau = Math.PI * 2;
  for (let i = 0; i < a.length; i++) {
    const t = i / RATE;
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const noise = seed / 2147483648 - 1;
    let v;
    if (track === 0) {
      const phase = tau * (49 * t + 2.67 * (1 - Math.exp(-45 * t)));
      v = Math.tanh(1.8 * Math.sin(phase)) * Math.exp(-10 * t) * 0.71 + noise * Math.exp(-350 * t) * 0.13;
    } else if (track === 1) {
      v =
        (noise - 0.29 * prev) * Math.exp(-19 * t) * 0.41 + 0.24 * Math.sin(tau * 186 * t) * Math.exp(-29 * t);
    } else if (track === 2) {
      v = (noise - prev) * Math.exp(-60 * t) * 0.136;
    } else if (track === 3) {
      const phase = tau * 65.406 * t;
      v =
        0.31 *
        (Math.sin(phase) + 0.28 * Math.sin(2 * phase) + 0.14 * Math.sin(3 * phase)) *
        Math.exp(-6 * t) *
        Math.min(1, t * 185);
    } else {
      const phase = tau * [261.626, 311.127, 392, 466.164][track - 4] * t;
      v =
        0.173 *
        (Math.sin(phase + 0.92 * Math.exp(-9 * t) * Math.sin(phase * 2)) + 0.28 * Math.sin(phase * 2.008)) *
        Math.exp(-5.4 * t) *
        Math.min(1, t * 230);
    }
    prev = noise;
    a[i] = v * Math.min(1, (a.length - i) / 320);
  }
  return a;
}
function decodeBeat(s) {
  if (typeof s !== 'string' || !/^\d{2,3}\.\d{1,2}\.[0-9a-f]{32}$/i.test(s)) return null;
  const [b, g, raw] = s.split('.');
  if (+b < 55 || +b > 180 || +g > 55) return null;
  return [+b, +g, raw.match(/.{4}/g).map((x) => parseInt(x, 16))];
}
export function beats(root, signal) {
  const key = 'ssait-rhythm-v1',
    shared = decodeBeat(new URLSearchParams(location.hash.split('?')[1] || '').get('beat'));
  let [bpm, swing, pattern] = shared || decodeBeat(read(key, '')) || styles[0].slice(1);
  pattern = pattern.slice();
  const sounds = voices.map((_, i) => sample(i));
  const history = [],
    steps = Array.from({ length: 16 }, (_, i) => i);
  root.innerHTML = `
    <div class="machine">
      <div class="transport">
        <button id="run" aria-label="Слушать">${icon('Play', 23)}</button>
        <div class="lcd"><strong id="tempo-value"></strong><small>BPM</small><span id="meter">01 / 16</span></div>
        <div class="knobs">${range('tempo', 'Темп', 55, 180, bpm)}${range('swing', 'Свинг', 0, 55, swing, '%')}</div>
        <div class="row beat-actions">${action('beat-undo', 'Отменить', 'Undo2')}${action('vary', 'Вариация ритма', 'Shuffle')}${action('reset-beat', 'Очистить ритм', 'Trash2')}</div>
      </div>
      <div class="row spread beat-presets">
        <div class="row" id="presets">${styles.map(([t]) => `<button>${t}</button>`).join('')}</div>
        <div class="segment" id="bank"><button>1–8</button><button>9–16</button></div>
      </div>
      <div class="pads" data-bank="0">
        <div class="pad-line markers"><span></span>${steps.map((i) => `<span data-step="${i}">${i + 1}</span>`).join('')}</div>
        ${voices
          .map(
            (name, j) => `<div class="pad-line" data-track="${j}">
          <button class="voice" title="Послушать: ${name}">${name}</button>
          ${steps.map((i) => `<button data-step="${i}" aria-label="${name}, шаг ${i + 1}" class="pad"></button>`).join('')}
        </div>`
          )
          .join('')}
      </div>
      <div class="row spread under-pads">
       <p id="beat-info" class="hint">Нажимайте на клетки, чтобы менять ритм. Нажмите на название, чтобы услышать звук.</p>
       <div class="row"><label class="sr" for="loops">Повторы</label><select id="loops"><option value="1">1 такт</option><option value="4" selected>4 такта</option><option value="8">8 тактов</option><option value="16">16 тактов</option></select>
       ${button('save-beat', 'Скачать WAV', 'Download', 'primary')}</div>
      </div>
    </div>
    <div class="row spread below-machine">
      <p class="hint" id="beat-saved"></p><div class="row">${button('cut-beat', 'Обрезать', 'Scissors', 'outline')}${button('link-beat', 'Ссылка на ритм', 'Link', 'outline')}</div>
    </div>`;
  let ctx,
    buffers,
    output,
    active = false,
    timer,
    raf,
    idx = 0,
    next = 0,
    playing = -1,
    bank = 0;
  const queue = [];
  const encode = () => [bpm, swing, pattern.map((t) => t.toString(16).padStart(4, '0')).join('')].join('.');
  function store() {
    $('#beat-saved').textContent = save(key, encode())
      ? 'Ритм сохранён в этом браузере.'
      : 'Скопируйте ссылку, чтобы сохранить ритм.';
  }
  function snap() {
    history.push([bpm, swing, pattern.slice()]);
    if (history.length > 60) history.shift();
  }
  const rows = $$('[data-track]');
  const markers = $$('.markers span[data-step]');
  const pads = rows.map((r) => $$('.pad', r));
  const run = $('#run'),
    tempo = $('#tempo'),
    shuffle = $('#swing');
  function selectBank(n) {
    bank = n;
    $('.pads').dataset.bank = n;
    $$('#bank button').forEach((el, i) => el.setAttribute('aria-pressed', String(i === n)));
  }
  function render(change = true) {
    tempo.value = bpm;
    shuffle.value = swing;
    updateRange(tempo);
    updateRange(shuffle);
    $('#tempo-value').textContent = bpm;
    $('#beat-undo').disabled = !history.length;
    $('#cut-beat').disabled = $('#save-beat').disabled = !pattern.some(Boolean);
    $$('#presets button').forEach((b, j) =>
      b.setAttribute('aria-pressed', String(styles[j][3].every((v, k) => v === pattern[k])))
    );
    pads.forEach((list, j) =>
      list.forEach((p, i) => p.setAttribute('aria-pressed', String(!!(pattern[j] & (1 << i)))))
    );
    if (change) store();
  }
  function ready() {
    if (!AudioCtx) {
      toast('Звук недоступен в этом браузере');
      return false;
    }
    if (!ctx) {
      ctx = new AudioCtx();
      buffers = sounds.map((a) => {
        const b = ctx.createBuffer(1, a.length, RATE);
        b.copyToChannel(a, 0);
        return b;
      });
      output = ctx.createGain();
      output.gain.value = 0.78;
      output.connect(ctx.destination);
    }
    if (ctx.state !== 'running') ctx.resume().catch(() => toast('Разрешите звук в браузере'));
    return true;
  }
  function trigger(track, when, step = 0) {
    const src = ctx.createBufferSource(),
      gain = ctx.createGain();
    src.buffer = buffers[track];
    gain.gain.value = track === 2 && step % 2 ? 0.61 : 1;
    src.connect(gain);
    gain.connect(output);
    src.start(when);
  }
  const timeFor = (i) => ((i + ((i % 2) * swing) / 100) * 15) / bpm;
  function schedule() {
    if (next < ctx.currentTime - 0.05) next = ctx.currentTime + 0.02;
    while (next < ctx.currentTime + 0.105) {
      pattern.forEach((row, j) => {
        if (row & (1 << idx)) trigger(j, next, idx);
      });
      queue.push([idx, next]);
      next += timeFor(idx + 1) - timeFor(idx);
      idx = (idx + 1) % 16;
    }
  }
  function highlight(i) {
    if (playing === i) return;
    if (playing >= 0) {
      markers[playing].classList.remove('lit');
      pads.forEach((row) => row[playing].classList.remove('now'));
    }
    playing = i;
    $('#meter').textContent = String(Math.max(i, 0) + 1).padStart(2, '0') + ' / 16';
    if (i >= 0) {
      markers[i].classList.add('lit');
      pads.forEach((row) => row[i].classList.add('now'));
    }
    $$('#bank button').forEach((b, j) => b.classList.toggle('current', i >= 0 && Math.floor(i / 8) === j));
  }
  function tick() {
    while (queue.length && queue[0][1] <= ctx.currentTime) highlight(queue.shift()[0]);
    if (active) raf = requestAnimationFrame(tick);
  }
  function stop() {
    active = false;
    clearInterval(timer);
    cancelAnimationFrame(raf);
    queue.length = 0;
    highlight(-1);
    if (output) {
      output.disconnect();
      output = ctx.createGain();
      output.gain.value = 0.78;
      output.connect(ctx.destination);
    }
    run.setAttribute('aria-label', 'Слушать');
    run.innerHTML = icon('Play', 23);
  }
  run.onclick = () => {
    if (active) {
      stop();
      return;
    }
    if (!ready()) return;
    active = true;
    idx = 0;
    next = ctx.currentTime + 0.04;
    run.innerHTML = icon('Square', 21);
    run.setAttribute('aria-label', 'Остановить');
    schedule();
    timer = setInterval(schedule, 26);
    tick();
  };
  window.addEventListener('pagehide', stop, { signal });
  document.addEventListener(
    'visibilitychange',
    () => {
      if (document.hidden && active) stop();
    },
    { signal }
  );
  signal.addEventListener('abort', () => {
    stop();
    ctx?.close().catch(() => {});
  });
  document.addEventListener(
    'keydown',
    (e) => {
      if (e.code === 'Space' && e.target === document.body && !e.repeat && !$('#modal').open) {
        e.preventDefault();
        run.click();
      }
    },
    { signal }
  );
  rows.forEach((el, j) => {
    $('.voice', el).onclick = () => {
      if (ready()) trigger(j, ctx.currentTime);
    };
    pads[j].forEach(
      (b, i) =>
        (b.onclick = () => {
          snap();
          pattern[j] ^= 1 << i;
          if (!active && pattern[j] & (1 << i) && ready()) trigger(j, ctx.currentTime, i);
          render();
        })
    );
  });
  $$('#bank button').forEach((b, i) => (b.onclick = () => selectBank(i)));
  $$('#presets button').forEach(
    (b, i) =>
      (b.onclick = () => {
        snap();
        bpm = styles[i][1];
        swing = styles[i][2];
        pattern = styles[i][3].slice();
        render();
      })
  );
  $('#reset-beat').onclick = () => {
    snap();
    pattern.fill(0);
    render();
  };
  $('#vary').onclick = () => {
    snap();
    for (let i = 0; i < 5; i++) {
      const track = 2 + Math.floor(Math.random() * 6),
        step = Math.floor(Math.random() * 16);
      pattern[track] ^= 1 << step;
    }
    pattern[0] |= 1;
    pattern[1] |= 0x1010;
    render();
  };
  $('#beat-undo').onclick = () => {
    [bpm, swing, pattern] = history.pop();
    render();
  };
  tempo.oninput = () => {
    bpm = +tempo.value;
    $('#tempo-value').textContent = bpm;
    store();
  };
  shuffle.oninput = () => {
    swing = +shuffle.value;
    store();
  };
  const link = () => copy(new URL('#beats?beat=' + encode(), document.baseURI).href);
  $('#link-beat').onclick = $('#share').onclick = link;
  $('#share').title = 'Скопировать ссылку на ритм';
  $('#share').setAttribute('aria-label', $('#share').title);
  function exportBeat(toAudio) {
    const len = Math.round(timeFor(16) * RATE),
      bar = new Float32Array(len);
    pattern.forEach((row, j) =>
      steps.forEach((i) => {
        if (!(row & (1 << i))) return;
        const start = Math.round(timeFor(i) * RATE);
        sounds[j].forEach((v, n) => (bar[(start + n) % len] += v * (j === 2 && i % 2 ? 0.61 : 1)));
      })
    );
    const count = +$('#loops').value;
    const file = wav(len * count, RATE, 1, (_, i) => Math.tanh(bar[i % len] * 1.17) * 0.94);
    const name = 'ssait-' + bpm + 'bpm.wav';
    if (toAudio) sendFile('audio', new File([file], name, { type: file.type }));
    else {
      download(file, name);
      toast('WAV · ' + sizeText(file.size));
    }
  }
  $('#save-beat').onclick = () => exportBeat(false);
  $('#cut-beat').onclick = () => exportBeat(true);
  if (shared) $('#beat-saved').textContent = 'Ритм по ссылке. Изменения сохранятся вместо текущего ритма.';
  else $('#beat-saved').textContent = 'Изменения сохраняются в этом браузере.';
  selectBank(0);
  render(false);
}

function clock(seconds) {
  const ticks = Math.round(seconds * 100);
  return (
    Math.floor(ticks / 6000) +
    ':' +
    String(Math.floor(ticks / 100) % 60).padStart(2, '0') +
    '.' +
    String(ticks % 100).padStart(2, '0')
  );
}
export function audio(root, signal) {
  root.innerHTML =
    dropzone(
      'audio-file',
      'tape',
      'Откройте аудиофайл',
      'Выберите фрагмент на звуковой волне и скачайте его в WAV. MP3, WAV, M4A и другие форматы браузера, до 32 МБ.',
      'audio/*,.wav,.mp3,.m4a,.ogg,.aac,.flac'
    ) + '<div id="audio-edit" hidden></div>';
  const input = $('#audio-file'),
    editor = $('#audio-edit');
  let ctx, player, frame;
  const stop = () => {
    player?.stop();
  };
  window.addEventListener('pagehide', stop, { signal });
  signal.addEventListener('abort', () => {
    stop();
    cancelAnimationFrame(frame);
    ctx?.close().catch(() => {});
  });
  acceptFiles(
    root,
    input,
    async ([file]) => {
      if (!AudioCtx) throw Error('Звук недоступен в этом браузере');
      if (file.size > 32 * 1024 * 1024) throw Error('Выберите файл меньше 32 МБ');
      stop();
      if (!ctx) ctx = new AudioCtx();
      let buffer;
      try {
        buffer = await ctx.decodeAudioData(await file.arrayBuffer());
      } catch {
        throw Error('Браузер не открыл этот файл. Попробуйте MP3 или WAV.');
      }
      if (signal.aborted) return;
      const duration = buffer.duration,
        rate = buffer.sampleRate;
      if (duration > 600 || duration < 0.05) throw Error('Подойдёт запись от 0,05 секунды до 10 минут');
      $('#audio-file-zone').hidden = true;
      editor.hidden = false;
      editor.innerHTML = `
      <div class="surface stack">
        <div class="row spread"><span class="fname">${safe(file.name)} · ${clock(duration)}</span>${button('another', 'Другой файл', 'FileAudio', 'small')}</div>
        <div id="wave-area"><canvas id="wave" width="1800" height="360" aria-label="Звуковая волна"></canvas><i id="playhead" hidden></i></div>
        <div class="row spread">
          <div class="row">${button('listen', 'Слушать', 'Play', 'primary')}${action('loop', 'Повторять', 'Repeat')}${action('all-audio', 'Выбрать всё', 'RotateCcw')}</div>
          <strong id="span-time"></strong>
        </div>
        <p class="hint">Потяните края выделения или укажите время в секундах. Середину можно двигать.</p>
      </div>
      <div class="audio-fields">
        <div class="panel stack">
          <h2>Фрагмент</h2>
          <div class="row">
            <label class="field">Начало, с<input type="number" step=".01" min="0" max="${duration}" id="start" inputmode="decimal"></label>
            <label class="field">Конец, с<input type="number" step=".01" min="0" max="${duration}" id="end" inputmode="decimal"></label>
          </div>
          ${range('speed', 'Скорость', 50, 200, 100, '%')}
        </div>
        <div class="panel stack">
          <h2>Громкость</h2>
          ${range('volume', 'Уровень', 0, 150, 100, '%')}
          <div class="row">${range('fade-in', 'Нарастание', 0, 3, 0, ' с', 0.1)}${range('fade-out', 'Затухание', 0, 3, 0, ' с', 0.1)}</div>
        </div>
      </div>
      <div class="row spread under-wave"><span class="status" id="wav-size"></span>${button('wav', 'Скачать WAV', 'Download', 'primary')}</div>`;
      const wave = $('#wave'),
        g = wave.getContext('2d'),
        head = $('#playhead'),
        start = $('#start'),
        end = $('#end'),
        listen = $('#listen'),
        loop = $('#loop'),
        exp = $('#wav');
      const channels = Array.from({ length: Math.min(2, buffer.numberOfChannels) }, (_, i) =>
        buffer.getChannelData(i)
      );
      const peaks = new Float32Array(600),
        stride = buffer.length / peaks.length;
      for (let i = 0; i < peaks.length; i++) {
        const to = Math.min(buffer.length, Math.ceil((i + 1) * stride));
        for (let j = Math.floor(i * stride); j < to; j += Math.max(1, Math.floor(stride / 280))) {
          peaks[i] = Math.max(peaks[i], Math.abs(channels[0][j]), channels[1] ? Math.abs(channels[1][j]) : 0);
        }
      }
      const max = Math.max(0.001, ...peaks);
      const step = Math.min(0.05, duration / 2);
      let from = 0,
        to = duration,
        src,
        repeat = false,
        origin,
        drag;
      const val = (id) => Number($('#' + id).value);
      const speed = () => val('speed') / 100;
      const length = () => (to - from) / speed();
      function draw() {
        const w = wave.width,
          h = wave.height,
          left = (w * from) / duration,
          right = (w * to) / duration;
        g.fillStyle = '#212226';
        g.fillRect(0, 0, w, h);
        g.fillStyle = '#483128';
        g.fillRect(left, 0, right - left, h);
        for (let i = 0; i < peaks.length; i++) {
          const x = i * 3,
            r = Math.max(2, (peaks[i] / max) * h * 0.42);
          g.fillStyle = x >= left && x <= right ? '#ff763f' : '#86868e';
          g.fillRect(x, h / 2 - r, 2, r * 2);
        }
        const grip = Math.min(45, Math.max(13, (10 * w) / wave.clientWidth));
        for (const x of [left, right]) {
          const mid = clamp(x, grip * 0.5, w - grip * 0.5);
          g.fillStyle = '#ff5319';
          g.fillRect(clamp(x - 4, 0, w - 8), 0, 8, h);
          g.fillRect(mid - grip * 0.5, h * 0.36, grip, h * 0.28);
          g.fillStyle = '#fff';
          g.fillRect(mid - grip * 0.065, h * 0.435, grip * 0.13, h * 0.13);
        }
      }
      function sync() {
        start.value = from.toFixed(3).replace(/0+$/, '').replace(/\.$/, '');
        end.value = to.toFixed(3).replace(/0+$/, '').replace(/\.$/, '');
        const len = length();
        $('#span-time').textContent = clock(len);
        $('#wav-size').textContent =
          len > 300
            ? 'Для экспорта выберите до 5 минут звука.'
            : 'WAV · ' + rate + ' Гц · ' + sizeText(rate * len * 2 * channels.length + 44);
        exp.disabled = len > 300;
        draw();
      }
      function halt() {
        if (src) {
          src.onended = null;
          try {
            src.stop();
          } catch {}
          src.disconnect();
          src = null;
        }
        cancelAnimationFrame(frame);
        head.hidden = true;
        listen.innerHTML = icon('Play', 18) + 'Слушать';
      }
      player = { stop: halt };
      function fades() {
        const len = length(),
          a = val('fade-in'),
          b = val('fade-out'),
          k = Math.min(1, len / (a + b || 1));
        return [a * k, b * k];
      }
      function play() {
        if (signal.aborted) return;
        if (ctx.state !== 'running') ctx.resume().catch(() => toast('Разрешите звук'));
        const gain = ctx.createGain(),
          level = val('volume') / 100,
          [a, b] = fades();
        src = ctx.createBufferSource();
        src.buffer = buffer;
        src.playbackRate.value = speed();
        src.connect(gain);
        gain.connect(ctx.destination);
        origin = ctx.currentTime + 0.015;
        const finish = origin + length();
        gain.gain.setValueAtTime(a ? 0 : level, origin);
        if (a) gain.gain.linearRampToValueAtTime(level, origin + a);
        if (b) {
          gain.gain.setValueAtTime(level, Math.max(origin + a, finish - b));
          gain.gain.linearRampToValueAtTime(0, finish);
        }
        src.onended = () => {
          halt();
          if (repeat && !document.hidden) play();
        };
        src.start(origin, from, to - from);
        listen.innerHTML = icon('Square', 18) + 'Стоп';
        function tick() {
          head.hidden = false;
          head.style.left =
            (100 * clamp(from + (ctx.currentTime - origin) * speed(), from, to)) / duration + '%';
          frame = requestAnimationFrame(tick);
        }
        tick();
      }
      listen.onclick = () => (src ? halt() : play());
      loop.setAttribute('aria-pressed', 'false');
      loop.onclick = () => {
        repeat = !repeat;
        loop.setAttribute('aria-pressed', String(repeat));
      };
      const setFrom = (v) => {
        from = clamp(v, 0, to - step);
      };
      const setTo = (v) => {
        to = clamp(v, from + step, duration);
      };
      start.onchange = () => {
        halt();
        setFrom(+start.value);
        sync();
      };
      end.onchange = () => {
        halt();
        setTo(+end.value);
        sync();
      };
      $('#all-audio').onclick = () => {
        halt();
        from = 0;
        to = duration;
        sync();
      };
      $('#another').onclick = () => {
        halt();
        input.click();
      };
      $$('#audio-edit input[type=range]').forEach(
        (r) =>
          (r.oninput = () => {
            halt();
            sync();
          })
      );
      pointerTrack(
        wave,
        (x) => {
          halt();
          const t = x * duration,
            pad = (21 / wave.clientWidth) * duration;
          const move = t > from + pad && t < to - pad && to - from < duration - 0.001;
          drag = {
            x,
            t,
            from,
            to,
            mode: move ? 'move' : Math.abs(t - from) < Math.abs(t - to) ? 'from' : 'to',
          };
          if (drag.mode === 'from') setFrom(t);
          if (drag.mode === 'to') setTo(t);
          sync();
        },
        (x) => {
          if (drag.mode === 'move') {
            from = clamp(drag.from + (x - drag.x) * duration, 0, duration - (drag.to - drag.from));
            to = Math.min(duration, from + (drag.to - drag.from));
          } else if (drag.mode === 'from') setFrom(x * duration);
          else setTo(x * duration);
          sync();
        }
      );
      exp.onclick = () => {
        halt();
        const f = from * rate,
          spd = speed(),
          len = Math.max(1, Math.round(length() * rate)),
          gain = val('volume') / 100;
        const [a, b] = fades().map((s) => s * rate);
        const blob = wav(len, rate, channels.length, (ch, i) => {
          const x = f + i * spd,
            j = Math.min(buffer.length - 1, Math.floor(x)),
            t = x - j;
          const data = channels[ch],
            s = data[j] * (1 - t) + (data[j + 1] ?? data[j]) * t;
          return s * gain * Math.min(1, a ? i / a : 1, b ? (len - 1 - i) / b : 1);
        });
        download(blob, fileName(originalName(file.name)) + '-ssait.wav');
        toast('WAV · ' + sizeText(blob.size));
      };
      sync();
    },
    signal
  );
}
function originalName(s) {
  return s.replace(/\.[^.]+$/, '');
}
