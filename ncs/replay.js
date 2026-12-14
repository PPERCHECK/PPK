'use strict';
// Capture at 15 Hz. Even an unusually long drive has a bounded memory cost.
const filmHz = 15,
  replaySize = filmHz * 300;
let reel = [],
  reelIndex = 0,
  recordStep = 0,
  replayTime = 0,
  film = [],
  savedModal,
  returnView,
  playbackStart = 0,
  playingFilm = false,
  filmDuration = 0;
let filmSubject = null;
function viewpointCar() {
  return modal === 'replay' && filmSubject ? filmSubject : human;
}
function clearReplay() {
  reel = [];
  film = [];
  recordStep = reelIndex = 0;
  returnView = null;
  filmSubject = null;
  playingFilm = false;
  el('replay').hidden = true;
}
function takePose(c) {
  const o = c.o.userData,
    body = o.suspension.frame;
  return [
    c.s,
    c.d,
    c.turn,
    c.wheels,
    c.o.visible,
    c.v,
    c.runout,
    body.rotation.x,
    body.rotation.z,
    body.position.y,
    o.red.emissiveIntensity,
    c.steer,
    o.film.value,
    c.slipAngle,
    c.sideV,
    c.gas,
    c === human ? rush.glow : c.jet,
    ...o.wheels.map((w) => w.position.y),
  ];
}
function recordFrame() {
  if (recordStep++ % 6) return;
  reel[reelIndex] = cars.map(takePose);
  reelIndex = (reelIndex + 1) % replaySize;
}
function poseFilm(c, a, b, k) {
  const v = (j) => mix(a[j], b[j], k);
  // The physics clock is stopped during playback. Store distance as well as world
  // position so tunnel masks, tire spray and passing lights follow the recorded car.
  c.s = v(0);
  c.d = v(1);
  c.turn = v(2);
  c.wheels = v(3);
  c.v = v(5);
  c.runout = v(6);
  c.steer = v(11);
  c.o.visible = a[4];
  c.slipAngle = v(13);
  c.sideV = v(14);
  c.gas = v(15);
  c.jet = v(16);
  const o = c.o.userData,
    body = o.suspension.frame;
  body.rotation.set(v(7), 0, v(8), 'ZXY');
  body.position.y = v(9);
  o.red.emissiveIntensity = v(10);
  o.film.value = v(12);
  o.wheels.forEach((w, i) => {
    w.position.y = v(17 + i);
    w.userData.caliper.position.y = w.position.y;
  });
  carPose(c, 0);
}
function playbackRun(run) {
  playingFilm = run;
  movieExport.pause(!run);
  el('replayPlay').textContent = run ? 'Пауза' : 'Продолжить';
}
function togglePlayback() {
  if (replayTime >= filmDuration) replayTime = 0;
  playbackRun(!playingFilm);
}
function saveReplayFrame() {
  playbackRun(false);
  still.save = true;
}
el('filmShot').onclick = saveReplayFrame;
function startReplay() {
  el('filmShot').textContent = 'Кадр PNG';
  if (!reel.length || modal === 'replay') return;
  savedModal = modal;
  returnView = {
    eye: camera.position.clone(),
    q: camera.quaternion.clone(),
    fov: camera.fov,
    frames: cars.map(takePose),
    ghostVisible: ghost?.visible,
  };
  film = reel.length === replaySize ? reel.slice(reelIndex).concat(reel.slice(0, reelIndex)) : reel.slice();
  filmDuration = (film.length - 1) / filmHz;
  playbackStart = Math.max(0, elapsed - filmDuration);
  modal = 'replay';
  replayTime = Math.max(0, filmDuration - 12);
  const drivers = el('replayDriver');
  drivers.replaceChildren(...cars.map((c, i) => new Option(c.name, i)));
  el('replaySubject').hidden = cars.length < 2;
  el('replayCam').selectedIndex = 0;
  el('replayRate').value = '1';
  el('replayStart').textContent = playbackStart > 0.13 ? 'Начало записи' : 'С начала';
  el('veil').hidden = true;
  el('hud').hidden = true;
  el('replay').hidden = false;
  el('replayPlay').focus();
  if (ghost) ghost.visible = false;
  playbackRun(true);
  playFrame(0);
}
function endReplay() {
  if (modal !== 'replay') return;
  movieExport.finish();
  modal = savedModal;
  el('veil').hidden = false;
  el('hud').hidden = false;
  el('replay').hidden = true;
  cars.forEach((c, i) => poseFilm(c, returnView.frames[i], returnView.frames[i], 0));
  if (ghost) ghost.visible = returnView.ghostVisible;
  camera.position.copy(returnView.eye);
  camera.quaternion.copy(returnView.q);
  camera.fov = returnView.fov;
  camera.updateProjectionMatrix();
  updateSunClock();
  sunAt(human.o.position);
  returnView = null;
  filmSubject = null;
  film = [];
  playingFilm = false;
  el('watch')?.focus({ preventScroll: true });
}
function movieCamera(c) {
  const dist = c.s + c.runout;
  const selected = el('replayCam').selectedIndex;
  let shot = selected;
  if (!shot) {
    // Cut from the front quarter to a tracking shot, then fly above the last seconds.
    const remaining = filmDuration - replayTime;
    shot =
      remaining < 12
        ? remaining > 7.7
          ? 2
          : remaining > 3.7
            ? 1
            : 4
        : [1, 3, 2, 4, 1][Math.floor(replayTime / 4) % 5];
  }
  let roadS = dist - 8,
    offset = mix(c.d, -2.8, 0.46),
    height = 1.84,
    fov = 46;
  const tunnel = covered(dist) || covered(dist - 10) || covered(dist + 20);
  if (shot === 2) {
    roadS = dist + 6.6;
    offset = clamp(c.d + 3.45, -5.7, 5.7);
    height = 1.32;
    fov = 47;
  }
  if (shot === 3) {
    // Each curbside camera holds its location until the car clears its sector.
    roadS = Math.floor((dist + 6) / 36) * 36 + 21;
    offset = c.d > 4 ? -6.65 : 6.65;
    height = 1.27;
    fov = clamp(119 / Math.sqrt(4 + Math.abs(roadS - dist)), 25, 53);
  }
  if (shot === 4) {
    roadS = dist - 10.4;
    offset = c.d * 0.18 + Math.sin(replayTime * 0.33) * 3.2;
    height = tunnel ? 4.7 : 9.3;
    fov = 49;
  }
  const a = at(roadS, offset);
  camera.position.set(a.x, a.y + height, a.z);
  const target = c.o.position.clone();
  target.y += 0.74;
  if (shot === 1) target.addScaledVector(new T.Vector3(0, 0, 1).applyQuaternion(c.o.quaternion), 0.94);
  camera.lookAt(target);
  camera.fov = fov;
  camera.updateProjectionMatrix();
  updateSunClock();
  sunAt(target);
}
function playFrame(dt) {
  if (playingFilm) replayTime += dt * Number(el('replayRate').value);
  if (replayTime >= filmDuration) {
    endReplay();
    return;
  }
  const cursor = replayTime * filmHz,
    n = Math.floor(cursor);
  cars.forEach((c, i) => poseFilm(c, film[n][i], film[Math.min(n + 1, film.length - 1)][i], cursor - n));
  const choice = cars[Number(el('replayDriver').value)] || human;
  const subject = choice.o.visible ? choice : human;
  if (subject !== choice) el('replayDriver').value = '0';
  filmSubject = subject;
  movieCamera(subject);
  el('replaySpeed').textContent = Math.round(subject.v * 3.6) + ' км/ч';
  el('filmTime').value = replayTime / filmDuration;
  el('filmClock').textContent = fmt(playbackStart + replayTime) + ' / ' + fmt(playbackStart + filmDuration);
}
function replayButton() {
  const b = button('Повтор финиша', startReplay);
  b.id = 'watch';
  return b;
}
el('filmTime').oninput = (e) => {
  replayTime = clamp(Number(e.target.value) * filmDuration, 0, Math.max(0, filmDuration - 0.001));
  playbackRun(false);
  playFrame(0);
};
el('replayPlay').onclick = togglePlayback;
el('replayStart').onclick = () => {
  replayTime = 0;
  playbackRun(true);
};
el('replayEnd').onclick = () => {
  replayTime = Math.max(0, filmDuration - 12);
  playbackRun(true);
};
el('replayClose').onclick = endReplay;
