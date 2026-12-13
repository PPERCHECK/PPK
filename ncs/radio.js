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
];
const raceSongs = [7, 5, 6];
function station(race) {
  const id = race ? 7 : [0, 3].includes(prefs.song) ? prefs.song : 3;
  if (prefs.song !== id || !radio.src) {
    prefs.song = id;
    radio.src = 'radio/' + id + '.ogg';
  }
  if (radioStarted && prefs.musicOn && !document.hidden) radioPlay();
  radioLabel();
}
let radioStarted = false;
function radioVolume() {
  radio.volume =
    (prefs.volume / 100) *
    (prefs.music / 100) *
    (mode === 'garage' ? 0.68 : modal || mode === 'count' ? 0.24 : mode === 'racing' ? 0.79 : 0.51);
}
function radioLabel() {
  el('songName').textContent = songs[prefs.song];
  el('songPlay').textContent = radio.paused ? '▶' : 'Ⅱ';
  el('songPlay').setAttribute('aria-label', radio.paused ? 'Включить музыку' : 'Пауза музыки');
  el('radioStrip').classList.toggle('playing', !radio.paused);
}
function radioPlay() {
  if (!radio.src) radio.src = 'radio/' + prefs.song + '.ogg';
  radioVolume();
  if (radio.paused)
    radio.play().catch((e) => {
      if (e.name !== 'AbortError') radioLabel();
    });
}
function changeSong() {
  const list = mode === 'garage' ? songs.map((_, i) => i) : raceSongs;
  tuneRadio(list[(list.indexOf(prefs.song) + 1) % list.length]);
}
function tuneRadio(id) {
  prefs.song = id;
  prefs.musicOn = true;
  radio.src = 'radio/' + prefs.song + '.ogg';
  save();
  radioPlay();
  radioLabel();
}
function toggleMusic() {
  prefs.musicOn = radio.paused;
  if (prefs.musicOn) radioPlay();
  else radio.pause();
  save();
  radioLabel();
}
function initRadio() {
  if (typeof prefs.musicOn !== 'boolean') prefs.musicOn = true;
  radio.onplay = radio.onpause = radioLabel;
  radio.onended = () => {
    if (!prefs.musicOn) return;
    const list = mode === 'garage' ? [3, 0] : raceSongs;
    tuneRadio(list[(list.indexOf(prefs.song) + 1) % 2]);
  };
  radio.onerror = () => (el('songName').textContent = 'Ошибка аудио');
  el('songNext').onclick = changeSong;
  el('playlist').onclick = () => {
    const tempos = [108, 132, 156, 96, 144, 152, 174, 160];
    const tracks = songs.map((name, i) => {
      const row = button(
        '0' + (i + 1) + '　 ' + name,
        () => {
          tuneRadio(i);
          closePanel();
        },
        i === prefs.song,
      );
      const tempo = document.createElement('span');
      tempo.textContent = tempos[i] + ' BPM';
      row.append(tempo);
      row.classList.add('radioChoice');
      return row;
    });
    panel(
      'NCS Radio',
      [
        para('В меню — спокойная музыка, в гонке — оркестр и рок. M — пауза, N — следующий трек.'),
        ...tracks,
        button('Назад', closePanel),
      ],
      'club',
    );
  };
  el('songPlay').onclick = toggleMusic;
  radioLabel();
  function unlock(e) {
    if (radioStarted || e.repeat || !e.isTrusted) return;
    radioStarted = true;
    if (!e.target.closest?.('#songPlay,#songNext') && e.code !== 'KeyM' && e.code !== 'KeyN' && prefs.musicOn)
      radioPlay();
  }
  document.addEventListener('pointerdown', unlock, true);
  document.addEventListener(
    'keydown',
    (e) => {
      unlock(e);
      if (e.repeat || e.ctrlKey || e.altKey || e.metaKey || !['KeyM', 'KeyN'].includes(e.code)) return;
      if (e.code === 'KeyM') toggleMusic();
      else changeSong();
      if (mode === 'racing' && !modal) message(prefs.musicOn ? '♫  ' + songs[prefs.song] : 'Музыка на паузе');
    },
    true,
  );
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) radio.pause();
    else if (radioStarted && prefs.musicOn) radioPlay();
  });
}
