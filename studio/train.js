import { $, $$, icon, button, clamp, copy, read, save, toast, range } from './common.js';

// A shared exercise is reproducible from the seed alone, without any account or stored answer.
function challenge(root, name, subtitle) {
  const param = new URLSearchParams(location.hash.split('?')[1] || '').get('set');
  const seed = param && /^[a-z0-9]{1,6}$/.test(param) ? parseInt(param, 36) : newSeed();
  let state = seed;
  function newSeed() {
    return crypto.getRandomValues(new Uint32Array(1))[0] % 36 ** 6;
  }
  function rand(n) {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return Math.floor((state * n) / 4294967296);
  }
  const url = (v) => 'games/#' + name + '?set=' + v.toString(36);
  const key = 'ssait-train-' + name;
  let best = Number(read(key, 0)) || 0,
    idx = 0,
    sum = 0;
  root.innerHTML = `
    <div class="practice">
      <div class="row spread train-top"><p>${subtitle}</p><div class="score"></div></div>
      <div class="surface" id="exercise"></div>
      <div class="row spread train-bottom"><div class="hint" id="best"></div>
      <div class="row">${button('again', 'Новое задание', 'RefreshCw', 'outline')}${button('link-task', 'Поделиться', 'Link', 'outline')}</div></div>
    </div>`;
  const link = () => copy(new URL(url(seed), document.baseURI).href);
  $('#link-task').onclick = $('#share').onclick = link;
  $('#share').title = $('#link-task').title = 'Скопировать ссылку на это задание';
  $('#share').setAttribute('aria-label', $('#share').title);
  $('#again').onclick = () => {
    location.hash = url(newSeed()).split('#')[1];
  };
  const unit = name === 'typing' ? ' зн/мин' : ' из 100';
  function record(score) {
    if (score > best) {
      best = score;
      save(key, score);
    }
    $('#best').textContent = best ? 'Личный рекорд: ' + best + unit : 'Рекорд сохраняется в этом браузере.';
  }
  record(0);
  function update() {
    $('.score').textContent = 'Раунд ' + (idx + 1) + ' / 5';
  }
  if (name !== 'typing') update();
  function result(score, next, detail = '') {
    sum += score;
    const final = idx === 4,
      total = Math.round(sum / 5);
    if (final) record(total);
    $('#result').innerHTML = `<div><h2>${score} из 100</h2>
      <p class="hint">${detail}${final ? ' Средний результат за 5 раундов: ' + total + ' из 100.' : ''}</p></div>
      ${button('next-task', final ? 'Ещё раз' : 'Дальше', final ? 'RotateCcw' : 'ArrowRight', 'primary')}`;
    $('#next-task').onclick = () => {
      if (final) {
        idx = 0;
        sum = 0;
        state = seed;
      } else idx++;
      update();
      next(idx);
    };
  }
  return { rand, result, record };
}
function hsl(h, s, l) {
  l /= 100;
  s /= 100;
  const a = s * Math.min(l, 1 - l);
  return [0, 8, 4].map((n) => {
    const k = (n + h / 30) % 12;
    return Math.round(255 * (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1))));
  });
}
// Oklab distances penalise visible differences, without a discontinuity at red (0/360 degrees).
function lab(rgb) {
  const [r, g, b] = rgb
    .map((t) => t / 255)
    .map((t) => (t > 0.04045 ? ((t + 0.055) / 1.055) ** 2.4 : t / 12.92));
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ];
}
const hex = (arr) =>
  '#' +
  arr
    .map((n) => n.toString(16).padStart(2, '0'))
    .join('')
    .toUpperCase();
export function shade(root) {
  const { rand, result } = challenge(root, 'shade', 'Подберите справа такой же цвет, как слева.');
  function round() {
    const target = [rand(360), 45 + rand(51), 32 + rand(41)];
    const aim = hsl(...target);
    $('#exercise').innerHTML = `
      <div class="colour-head"><span>Образец</span><span>Ваш цвет</span></div>
      <div class="compare-colors"><div id="target"></div><div id="guess"></div></div>
      <div class="colour-head" id="answers" hidden></div>
      <div class="colour-controls">
       ${range('hue', 'Тон', 0, 359, 180, '°')}${range('sat', 'Насыщенность', 0, 100, 60, '%')}${range('lum', 'Светлота', 0, 100, 50, '%')}
      </div>
      <div id="result">${button('check', 'Сравнить', 'Check', 'primary')}</div>`;
    $('#target').style.background = hex(aim);
    const fields = $$('.colour-controls input');
    let guess;
    function change() {
      const [h, s, l] = fields.map((el) => +el.value);
      guess = hsl(h, s, l);
      $('#guess').style.background = hex(guess);
      $('#sat').style.setProperty('--swatch', 'linear-gradient(to right,#888,hsl(' + h + ' 100% 50%))');
      $('#lum').style.setProperty(
        '--swatch',
        'linear-gradient(to right,#000,hsl(' + h + ' ' + s + '% 50%),#fff)'
      );
    }
    fields.forEach((el) => (el.oninput = change));
    $('#check').onclick = () => {
      fields.forEach((el) => (el.disabled = true));
      const a = lab(aim),
        b = lab(guess);
      const score = clamp(Math.round(100 - 270 * Math.hypot(...a.map((v, i) => v - b[i]))), 0, 100);
      $('#answers').hidden = false;
      $('#answers').innerHTML = [aim, guess]
        .map((v) => `<button title="Скопировать цвет">${hex(v)} ${icon('Copy', 14)}</button>`)
        .join('');
      $$('#answers button').forEach((b) => (b.onclick = () => copy(b.textContent.trim())));
      result(score, round, 'Образец: ' + target[0] + '°, ' + target[1] + '%, ' + target[2] + '%.');
    };
    change();
  }
  round();
}
export function ear(root, signal) {
  const { rand, result } = challenge(root, 'ear', 'Послушайте фразу и повторите её по нотам.');
  const notes = ['До', 'Ре', 'Ми', 'Соль', 'Ля', 'До²'],
    frequencies = [261.63, 293.66, 329.63, 392, 440, 523.25];
  const colors = ['#ff6442', '#ff963c', '#ffd039', '#aadb50', '#6ca9fa', '#bc98fa'];
  let ctx,
    timers = [],
    playing = false;
  function ready() {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) {
      toast('Звук недоступен');
      return false;
    }
    if (!ctx) ctx = new Ctx();
    if (ctx.state !== 'running') ctx.resume().catch(() => toast('Разрешите звук в браузере'));
    return true;
  }
  function tone(n, delay) {
    const t = ctx.currentTime + delay;
    for (const [ratio, amp, len] of [
      [1, 0.185, 0.58],
      [2.012, 0.042, 0.38],
      [3.96, 0.016, 0.17],
    ]) {
      const o = ctx.createOscillator(),
        gain = ctx.createGain();
      o.frequency.value = frequencies[n] * ratio;
      gain.gain.setValueAtTime(0, t);
      gain.gain.linearRampToValueAtTime(amp, t + 0.009);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + len);
      o.connect(gain);
      gain.connect(ctx.destination);
      o.start(t);
      o.stop(t + len + 0.01);
    }
  }
  const cancel = () => {
    timers.forEach((t) => clearTimeout(t));
    timers = [];
    playing = false;
  };
  signal.addEventListener('abort', () => {
    cancel();
    ctx?.close().catch(() => {});
  });
  let tapKey;
  function round(i) {
    cancel();
    const melody = Array.from({ length: 3 + i }, () => rand(6)),
      answer = [];
    let checked = false,
      heard = false;
    $('#exercise').innerHTML = `
      <div class="ear-top">${button('listen-task', 'Послушать', 'Play', 'primary')}${button('guide', 'С подсветкой', 'Lightbulb', 'outline')}</div>
      <div class="melody" aria-label="Ваш ответ"></div>
      <div class="bars">${notes.map((v, j) => `<button style="--key:${colors[j]};--n:${j}" aria-label="Нота ${v}"><i></i><b>${v}</b><small>${j + 1}</small><i></i></button>`).join('')}</div>
      <div id="ear-hint" class="hint">Ноты можно послушать по отдельности. На клавиатуре используйте цифры 1–6.</div>
      <div id="result">${button('erase-note', 'Убрать ноту', 'Undo2', 'outline')}${button('check', 'Проверить', 'Check', 'primary')}</div>`;
    const bars = $$('.bars button'),
      listen = $('#listen-task'),
      guide = $('#guide'),
      check = $('#check'),
      undo = $('#erase-note'),
      slots = $('.melody');
    function update() {
      slots.innerHTML = melody
        .map(
          (n, j) =>
            `<span class="${checked ? (n === answer[j] ? 'right-note' : 'wrong-note') : ''}">${notes[answer[j]] || '·'}</span>`
        )
        .join('');
      check.disabled = answer.length !== melody.length || playing;
      undo.disabled = !answer.length || playing;
      guide.disabled = listen.disabled = playing;
    }
    function play(assist) {
      if (playing || !ready()) return;
      if (!checked && assist) guide.dataset.used = 'true';
      playing = true;
      heard = true;
      listen.innerHTML = icon('Repeat', 17) + 'Ещё раз';
      update();
      melody.forEach((v, j) => {
        const delay = 0.06 + 0.46 * j;
        tone(v, delay);
        timers.push(
          setTimeout(() => {
            if (assist) bars[v].classList.add('flash');
            slots.children[j].classList.add('hear');
          }, 1000 * delay)
        );
        timers.push(
          setTimeout(
            () => {
              bars[v].classList.remove('flash');
              slots.children[j].classList.remove('hear');
            },
            1000 * delay + 330
          )
        );
      });
      timers.push(
        setTimeout(
          () => {
            playing = false;
            update();
          },
          melody.length * 460 + 60
        )
      );
    }
    listen.onclick = () => play(false);
    guide.onclick = () => play(true);
    tapKey = (j) => {
      if (playing || !ready()) return;
      tone(j, 0);
      if (heard && !checked && answer.length < melody.length) {
        answer.push(j);
        update();
      }
    };
    bars.forEach((b, j) => (b.onclick = () => tapKey(j)));
    undo.onclick = () => {
      answer.pop();
      update();
    };
    check.onclick = () => {
      checked = true;
      update();
      const matches = melody.filter((n, j) => answer[j] === n).length;
      const assisted = !!guide.dataset.used;
      const score = Math.round(((assisted ? 70 : 100) * matches) / melody.length);
      $('#ear-hint').textContent = 'Мелодия: ' + melody.map((n) => notes[n]).join(' · ');
      result(
        score,
        round,
        'Верно: ' + matches + ' из ' + melody.length + (assisted ? ' (с подсказкой).' : '.')
      );
    };
    guide.title = 'С подсказкой максимум 70 баллов';
    $('#ear-hint').textContent =
      'Сначала послушайте мелодию. Подсветка покажет ноты. С подсказкой можно набрать до 70 баллов.';
    update();
  }
  document.addEventListener(
    'keydown',
    (e) => {
      if (!e.altKey && !e.ctrlKey && !e.metaKey && !e.repeat && /^[1-6]$/.test(e.key) && !$('#modal').open)
        tapKey(Number(e.key) - 1);
    },
    { signal }
  );
  round(0);
}
const lines = [
  'Ветер с моря дует прямо в город. За окном звенит трамвай.',
  'К вечеру туман сошёл с моста. Внизу зажглись огни катеров.',
  'Утром мы вышли за хлебом и дошли до самого маяка.',
  'За окном стучит дождь. В старом доме пахнет корицей и чаем.',
  'Солнце скользит по волнам. Корабль медленно входит в порт.',
  'На песке остались следы чаек. Прилив сотрёт их через час.',
  'В тихом дворе открыли книжную лавку. На пороге дремлет кот.',
  'Летом мы брали гитару и шли на берег встречать рассвет.',
  'Тонкий лёд хрустел под ногами. Вдали гудела электричка.',
  'Над бухтой пролетел первый снег. На перилах блестели капли.',
];
export function typing(root, signal) {
  const { rand, record } = challenge(root, 'typing', 'Наберите текст. Время пойдёт с первой буквы.');
  const first = rand(lines.length),
    second = (first + 1 + rand(lines.length - 1)) % lines.length;
  const sample = lines[first] + ' ' + lines[second];
  let timer;
  function start() {
    clearInterval(timer);
    let begun = 0,
      done = false,
      errors = 0,
      typed = 0,
      last = '';
    $('#exercise').innerHTML = `<div id="lesson" aria-label="${sample}"></div>
      <textarea id="typing" lang="ru" aria-label="Введите текст с образца" autocomplete="off" autocorrect="off" spellcheck="false" autocapitalize="off" placeholder="Начните здесь…" maxlength="${sample.length}"></textarea>
      <div class="row spread" id="typing-stats"></div>
      <div id="result">${button('restart', 'Заново', 'RotateCcw', 'outline')}</div>`;
    const input = $('#typing'),
      lesson = $('#lesson');
    const slots = Array.from(sample, (ch) => {
      const span = document.createElement('span');
      span.textContent = ch;
      lesson.append(span);
      return span;
    });
    function measure() {
      const elapsed = begun ? (performance.now() - begun) / 1000 : 0;
      const correct = Array.from(input.value).filter((ch, i) => ch === sample[i]).length;
      const speed = elapsed >= 1 ? Math.round((correct * 60) / elapsed) : 0;
      const accuracy = typed ? Math.round((100 * (typed - errors)) / typed) : 100;
      $('.score').textContent = Math.floor(elapsed) + ' с';
      $('#typing-stats').innerHTML =
        `<b>${speed} зн/мин</b><span>Точность ${accuracy}%</span><span>${input.value.length} / ${sample.length}</span>`;
      return { speed, correct, accuracy };
    }
    input.onbeforeinput = (e) => {
      if (['insertFromPaste', 'insertFromDrop', 'insertLineBreak'].includes(e.inputType)) e.preventDefault();
    };
    input.onpaste = input.ondrop = (e) => {
      e.preventDefault();
      toast('Для проверки скорости наберите текст вручную');
    };
    input.oninput = () => {
      if (done) return;
      if (!begun) {
        begun = performance.now();
        timer = setInterval(measure, 300);
      }
      const value = input.value;
      let a = 0,
        b = 0;
      while (a < value.length && value[a] === last[a]) a++;
      while (
        b < Math.min(last.length, value.length) - a &&
        value[value.length - b - 1] === last[last.length - b - 1]
      )
        b++;
      for (let i = a; i < value.length - b; i++) {
        typed++;
        if (value[i] !== sample[i]) errors++;
      }
      last = value;
      slots.forEach(
        (el, i) =>
          (el.className =
            i < value.length
              ? value[i] === sample[i]
                ? 'ok-char'
                : 'bad-char'
              : i === value.length
                ? 'cursor'
                : '')
      );
      const { speed, correct, accuracy } = measure();
      if (value.length === sample.length) {
        done = true;
        clearInterval(timer);
        input.readOnly = true;
        input.blur();
        $('#typing-stats').hidden = true;
        const passed = correct >= sample.length * 0.9;
        if (passed) record(speed);
        $('#result').insertAdjacentHTML(
          'afterbegin',
          `<div><h2>${speed} зн/мин</h2><p class="hint">${passed ? 'Точность: ' + accuracy + '%.' : 'Для рекорда наберите верно хотя бы 90% текста.'}</p></div>`
        );
      }
    };
    $('#restart').onclick = () => {
      start();
      $('#typing').focus();
    };
    measure();
    slots[0].className = 'cursor';
  }
  signal.addEventListener('abort', () => clearInterval(timer));
  start();
}
