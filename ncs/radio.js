'use strict';
const radio = new Audio();
const songs = [
  'После заката',
  'Неоновая дуга',
  'Красная зона',
  'Полуночный рейс',
  'Предел',
  'Срыв сцепления',
  'Шестая передача',
  'Линия грома',
  'Cipher',
  'Cut and Run',
  'Funkorama',
  'District Four',
  'Acid Trumpet',
  'On the Cool Side',
  'Cool Rock',
  'EDM Detection Mode',
];
const stations = [
  ['APEX', 'Кинорок', [7, 5, 6], '#d2ff40', 'M3 19 12 4l9 15-9-5z'],
  ['VOLT', 'Рок', [14, 6, 5], '#ff835c', 'M14 2 4 14h7l-1 8 10-13h-7z'],
  ['PULSE', 'Электро', [15, 1, 2, 4], '#64edff', 'M2 12h5l3-9 4 18 3-9h5'],
  [
    'BLOCK',
    'Биты',
    [8, 9],
    '#be96ff',
    'M3 8h18v12H3z M6 8V4h12v4 M7 12a2 2 0 1 0 .1 0 M17 12a2 2 0 1 0 .1 0',
  ],
  [
    'GROOVE',
    'Фанк',
    [10, 11],
    '#ffcd49',
    'M12 2a10 10 0 1 0 .1 0 M12 9a3 3 0 1 0 .1 0 M5 12q0-5 5-6 M19 12q0 5-5 6',
  ],
  [
    'BLUE',
    'Джаз',
    [12, 13],
    '#68adff',
    'M8 18V6l12-3v12 M8 18a3 3 0 1 1-3-3h3 M20 15a3 3 0 1 1-3-3h3 M8 10l12-3',
  ],
  ['DUSK', 'Чиллаут', [3, 0], '#ff91c2', 'M2 14h20 M5 14a7 7 0 0 1 14 0 M5 18h14 M8 21h8 M12 2v2'],
  [
    'LOCAL',
    'Моя музыка',
    [],
    '#f9fcff',
    'M3 16v-4a9 9 0 0 1 18 0v4 M3 13h4v7H5a2 2 0 0 1-2-2z M21 13h-4v7h2a2 2 0 0 0 2-2z',
  ],
];
let radioStarted = false,
  channel = 6,
  chosen = null,
  dialOpen = false,
  dialIndex = 0,
  rotation = 0;
const personal = [],
  dial = document.createElement('div'),
  picker = document.createElement('input');
const musicTitle = (id = prefs.song) => songs[id] || 'Моя музыка';
const artist = (id) => (id >= 16 ? 'Моя музыка' : id >= 8 ? 'Kevin MacLeod' : 'NCS');
let musicLevel = 1,
  musicFrame = 0;
function radioVolume() {
  const now = performance.now();
  const action = mode === 'racing' && !modal;
  const intensity = action
    ? 1 + (rush.active ? 0.16 : Math.min(0.11, human.v * 0.0015)) - (human.hit > 0.5 ? 0.24 : 0)
    : 1;
  musicLevel = mix(musicLevel, intensity, 1 - Math.exp(-Math.min(1, (now - musicFrame) / 1000) * 5));
  musicFrame = now;
  radio.volume =
    musicLevel *
    (prefs.volume / 100) *
    (prefs.music / 100) *
    (mode === 'garage' ? 0.68 : modal || mode === 'count' ? 0.24 : mode === 'racing' ? 0.79 : 0.51);
}
function radioLabel() {
  el('songName').textContent = musicTitle();
  el('playlist').querySelector('small').textContent = stations[channel][0] + '　/　Q · РАДИО';
  el('songPlay').textContent = radio.paused ? '▶' : 'Ⅱ';
  el('songPlay').setAttribute('aria-label', radio.paused ? 'Включить музыку' : 'Пауза музыки');
  el('radioStrip').classList.toggle('playing', !radio.paused);
}
function radioPlay() {
  radioVolume();
  if (radio.paused)
    radio.play().catch((e) => {
      if (e.name !== 'AbortError') radioLabel();
    });
}
function station(race) {
  closeDial(false);
  const dest = chosen ?? (race ? 0 : 6);
  if (radio.src && channel === dest && stations[dest][2].includes(prefs.song)) return;
  tuneRadio(stations[dest][2][0], dest, false);
}
function tuneRadio(id, index, manual = true) {
  channel = index;
  prefs.song = id;
  if (manual) {
    chosen = index;
    prefs.musicOn = true;
    radioStarted = true;
  }
  radio.src = id < 16 ? 'radio/' + id + '.ogg' : personal[id - 16];
  if (manual) save();
  if (radioStarted && prefs.musicOn && !document.hidden) radioPlay();
  radioLabel();
}
function changeSong(automatic = false) {
  const list = stations[channel][2];
  tuneRadio(list[(list.indexOf(prefs.song) + 1) % list.length], channel, !automatic);
  if (mode === 'racing' && !modal) message(stations[channel][0] + '  ·  ' + musicTitle());
}
function toggleMusic() {
  prefs.musicOn = radio.paused;
  if (prefs.musicOn) radioPlay();
  else radio.pause();
  save();
  radioLabel();
}
function importMusic() {
  picker.value = '';
  picker.click();
}
function playlistPanel() {
  const rows = [
    para(
      'Удерживайте Q и вращайте колесо мыши. Отпустите Q для выбора. M — пауза, N — следующий трек станции.',
    ),
    button('＋ Добавить музыку с компьютера', importMusic, true),
    para('Файлы звучат только в этой вкладке до перезагрузки. На сервер они не отправляются.'),
    button('Авто · чиллаут в меню, кинорок в гонке', () => {
      chosen = null;
      station(false);
      closePanel();
    }),
  ];
  stations.forEach(([name, genre, list], index) => {
    if (!list.length) return;
    rows.push(line(name, genre, index === channel));
    for (const id of list) {
      const b = button(
        musicTitle(id),
        () => {
          tuneRadio(id, index);
          closePanel();
        },
        channel === index && id === prefs.song,
      );
      const by = document.createElement('span');
      by.textContent = artist(id);
      b.append(by);
      b.classList.add('radioChoice');
      rows.push(b);
    }
  });
  rows.push(
    para('Kevin MacLeod · incompetech.com · CC BY 4.0 · Нормализация громкости, Ogg Vorbis.'),
    button('Назад', closePanel),
  );
  panel('NCS Radio', rows, 'club');
}
function highlightStation(next) {
  const delta = ((next - dialIndex + 12) % 8) - 4;
  rotation += 45 * delta;
  dialIndex = (next + 8) % 8;
  const [name, genre, list, color] = stations[dialIndex];
  const id = channel === dialIndex ? prefs.song : list[0];
  dial.style.setProperty('--ink', color);
  dial.style.setProperty('--angle', rotation + 'deg');
  dial.querySelectorAll('.frequency').forEach((b, i) => b.classList.toggle('tuned', i === dialIndex));
  el('bandName').textContent = name;
  el('bandGenre').textContent = genre;
  el('bandTrack').textContent = list.length ? musicTitle(id) : 'Выбрать файлы';
  el('bandArtist').textContent = list.length ? artist(id) : 'MP3 / WAV / OGG';
}
function openDial() {
  dialOpen = true;
  dial.hidden = false;
  rotation = channel * 45;
  dialIndex = channel;
  highlightStation(channel);
}
function closeDial(apply) {
  if (!dialOpen) return;
  dialOpen = false;
  dial.hidden = true;
  if (!apply) return;
  const [name, , list] = stations[dialIndex];
  if (!list.length) {
    importMusic();
    return;
  }
  if (channel !== dialIndex) tuneRadio(list[0], dialIndex);
  else if (radio.paused) toggleMusic();
  if (mode === 'racing') message(name + '  ·  ' + musicTitle());
}
function initRadio() {
  if (typeof prefs.musicOn !== 'boolean') prefs.musicOn = true;
  picker.type = 'file';
  picker.accept = 'audio/*';
  picker.multiple = true;
  picker.hidden = true;
  picker.id = 'audioFiles';
  picker.onchange = () => {
    const valid = Array.from(picker.files).filter(
      (f) => f.size && (radio.canPlayType(f.type) || /\.(mp3|wav|ogg|m4a|flac|opus)$/i.test(f.name)),
    );
    if (!valid.length) {
      el('songName').textContent = 'Выберите аудиофайл';
      if (mode === 'racing') message('Выберите аудиофайл');
      return;
    }
    const first = songs.length;
    for (const f of valid) {
      stations[7][2].push(songs.length);
      songs.push(f.name.replace(/\.[^.]+$/, '').slice(0, 90));
      personal.push(URL.createObjectURL(f));
    }
    tuneRadio(first, 7);
    if (mode === 'garage' && modal === 'club') closePanel();
  };
  dial.id = 'radioDial';
  dial.hidden = true;
  dial.innerHTML =
    '<div class="tuner"><div class="dialPointer"></div><div class="dialCenter"><small id="bandGenre"></small><strong id="bandName"></strong><b id="bandTrack"></b><span id="bandArtist"></span></div></div><div class="dialHint"><kbd>Q</kbd> Отпустить для выбора　 •　 Колесо мыши / ← →　 •　 Esc отмена</div>';
  stations.forEach(([name, genre, list, color, path], i) => {
    const b = document.createElement('button');
    b.className = 'frequency';
    b.style.setProperty('--turn', i * 45 + 'deg');
    b.style.setProperty('--tint', color);
    b.innerHTML =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="' +
      path +
      '"/></svg>' +
      genre;
    b.onpointermove = () => {
      if (dialOpen && i !== dialIndex) highlightStation(i);
    };
    b.onclick = () => {
      highlightStation(i);
      closeDial(true);
    };
    dial.firstChild.append(b);
  });
  document.body.append(picker, dial);
  radio.onplay = radio.onpause = radioLabel;
  radio.onended = () => {
    if (prefs.musicOn) changeSong(true);
  };
  radio.onerror = () => {
    el('songName').textContent = 'Ошибка аудио · N — дальше';
    if (mode === 'racing') message('Ошибка аудио · N — дальше');
  };
  el('songNext').onclick = () => changeSong();
  el('playlist').onclick = playlistPanel;
  el('songPlay').onclick = toggleMusic;
  function unlock(e) {
    if (radioStarted || e.repeat || !e.isTrusted) return;
    radioStarted = true;
    if (!e.target.closest?.('#songPlay,#songNext') && !['KeyM', 'KeyN'].includes(e.code) && prefs.musicOn)
      radioPlay();
  }
  document.addEventListener('pointerdown', unlock, true);
  window.addEventListener(
    'keydown',
    (e) => {
      if (e.ctrlKey || e.altKey || e.metaKey || !startup.ready) return;
      unlock(e);
      if (e.code === 'KeyQ' && !modal && ['garage', 'racing'].includes(mode)) {
        e.preventDefault();
        e.stopImmediatePropagation();
        if (!e.repeat && !dialOpen) openDial();
        return;
      }
      if (dialOpen) {
        e.preventDefault();
        e.stopImmediatePropagation();
        if (['ArrowRight', 'ArrowDown'].includes(e.code)) highlightStation(dialIndex + 1);
        if (['ArrowLeft', 'ArrowUp'].includes(e.code)) highlightStation(dialIndex - 1);
        if (e.code === 'Escape' || e.code === 'Enter') closeDial(e.code === 'Enter');
        return;
      }
      if (e.repeat) return;
      if (e.code === 'KeyM') {
        toggleMusic();
        if (mode === 'racing' && !modal) message(prefs.musicOn ? musicTitle() : 'Музыка на паузе');
      }
      if (e.code === 'KeyN') changeSong();
    },
    true,
  );
  window.addEventListener(
    'keyup',
    (e) => {
      if (e.code === 'KeyQ') closeDial(!modal);
    },
    true,
  );
  window.addEventListener(
    'wheel',
    (e) => {
      if (!dialOpen) return;
      e.preventDefault();
      e.stopImmediatePropagation();
      highlightStation(dialIndex + Math.sign(e.deltaY || e.deltaX));
    },
    { capture: true, passive: false },
  );
  window.addEventListener('blur', () => closeDial(false));
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      closeDial(false);
      radio.pause();
    } else if (radioStarted && prefs.musicOn) radioPlay();
  });
}
