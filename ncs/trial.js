'use strict';
let trial = false,
  ghost = null,
  ghostPath = [],
  lapTrace = [],
  nextSample = 0;
function ghostKey() {
  return 'gran-ghost-1/' + weatherKey() + partsId() + prefs.track + '/' + prefs.car;
}
function resetGhost() {
  if (ghost) disposeTree(ghost);
  ghost = null;
  ghostPath = [];
  lapTrace = [];
  nextSample = 0;
}
function prepareGhost() {
  resetGhost();
  if (!trial) return;
  try {
    const path = JSON.parse(localStorage.getItem(ghostKey()));
    if (
      path?.time !== prefs.records[keyRecord()] ||
      !Array.isArray(path?.trace) ||
      path.trace.length < 8 ||
      !path.trace.every(Number.isFinite)
    )
      return;
    ghostPath = path.trace;
  } catch {
    return;
  }
  ghost = carModel(prefs.car, 0x6bbccc);
  ghost.traverse((o) => {
    if (o.isMesh) {
      o.castShadow = false;
      o.material.transparent = true;
      o.material.opacity = 0.24;
      o.material.depthWrite = false;
    }
  });
  ghost.visible = false;
  scene.add(ghost);
}
function traceFrame() {
  if (!trial) return;
  if (elapsed >= nextSample && nextSample < 600) {
    lapTrace.push(
      Math.round(human.s * 100),
      Math.round(human.d * 100),
      Math.round(human.turn * 1000),
      Math.round(human.v * 10),
    );
    nextSample += 0.1;
  }
  if (!ghost) return;
  const t = elapsed * 10,
    i = Math.floor(t) * 4,
    k = t % 1;
  if (i + 7 >= ghostPath.length) {
    ghost.visible = false;
    return;
  }
  const value = (j) => mix(ghostPath[i + j], ghostPath[i + j + 4], k);
  const s = value(0) / 100,
    d = value(1) / 100;
  placeCar(ghost, s, d, value(2) / 1000);
  ghost.visible = Math.hypot(s - human.s, d - human.d) > 2 && s - human.s > -4;
  for (const wheel of ghost.userData.wheels) wheel.rotation.x = s / wheel.position.y;
}
function saveGhost() {
  if (nextSample >= 600) return;
  try {
    localStorage.setItem(ghostKey(), JSON.stringify({ time: human.finish, trace: lapTrace }));
  } catch {}
}
function trialResult(record) {
  const time = human.finish,
    lap2 = time - lastLap;
  const body = [
    para(route.name + ' · ' + models[prefs.car].name),
    line('Общее время', fmt(time), true),
    line('Личный рекорд', fmt(prefs.records[keyRecord()])),
    line('Первый круг', fmt(lastLap)),
    line('Второй круг', fmt(lap2)),
    line('Лучшая отсечка круга', fmt(Math.min(lastLap, lap2))),
    line('Максимум', Math.round(peakSpeed) + ' км/ч'),
    sectorSummary(),
    dataLogger.compare(),
    button('Ещё заезд', startRace, true),
    replayButton(),
    button('В главное меню', () => garage()),
  ];
  if (record) saveGhost();
  panel(record ? 'Новый рекорд' : 'Финиш', body, 'trialResult');
}
function modePicker() {
  panel(
    'Вид заезда',
    [
      button(
        'Кольцевая гонка',
        () => {
          trial = false;
          garage();
        },
        !trial,
      ),
      para(
        'Два круга с пятью соперниками. Заряжайте форсаж за соперниками. Газ + Shift — ускорение. Чистый обгон с форсажем даёт 15 ОП.',
      ),
      button(
        'На время',
        () => {
          trial = true;
          garage();
        },
        trial,
      ),
      para(
        'Два круга в одиночку. На следующем старте появится полупрозрачная машина из лучшего заезда на этой трассе и модели.',
      ),
      button('Карьера　 ·　 ' + rating() + ' / 36 ★', careerMenu),
      button('Дрифт', () => driveMenu('drift')),
      button('Свободная езда', () => driveMenu('free')),
      button('Школа пилота', schoolMenu),
      button('Слалом', slalomMenu),
      button('На выбывание', knockoutMenu),
      button('Назад', closePanel),
    ],
    'club',
  );
}
