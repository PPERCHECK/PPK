'use strict';
// Ring buffer sampled at 15 Hz. Playback only touches the models, never the finish ledger.
const replaySize = 15 * 12;
let reel = [],
  reelIndex = 0,
  recordStep = 0,
  replayTime = 0,
  film = [],
  savedModal,
  returnView;
function clearReplay() {
  reel = [];
  film = [];
  recordStep = reelIndex = 0;
  el('replay').hidden = true;
}
function recordFrame() {
  if (recordStep++ % 6 !== 0) return;
  reel[reelIndex] = cars.map((c) => [c.s + c.runout, c.d, c.turn, c.wheels, c.o.visible, c.v]);
  reelIndex = (reelIndex + 1) % replaySize;
}
function startReplay() {
  if (!reel.length) return;
  savedModal = modal;
  returnView = { eye: camera.position.clone(), q: camera.quaternion.clone(), fov: camera.fov };
  film = reel.length === replaySize ? reel.slice(reelIndex).concat(reel.slice(0, reelIndex)) : reel.slice();
  modal = 'replay';
  replayTime = 0;
  el('veil').hidden = true;
  el('hud').hidden = true;
  el('replay').hidden = false;
  el('replayClose').focus();
  if (ghost) ghost.visible = false;
}
function endReplay() {
  if (modal !== 'replay') return;
  modal = savedModal;
  el('veil').hidden = false;
  el('hud').hidden = false;
  el('replay').hidden = true;
  for (const c of cars) {
    carPose(c, 0);
    c.o.visible = c === human || c.runoutTime <= 4;
  }
  camera.position.copy(returnView.eye);
  camera.quaternion.copy(returnView.q);
  camera.fov = returnView.fov;
  camera.updateProjectionMatrix();
  sunAt(human.o.position);
  el('watch').focus();
}
function playFrame(dt) {
  replayTime += dt * 0.78;
  const cursor = replayTime * 15,
    n = Math.floor(cursor);
  if (n >= film.length - 1) {
    endReplay();
    return;
  }
  const frac = cursor - n,
    progress = cursor / (film.length - 1);
  let s = 0,
    speed = 0;
  cars.forEach((c, i) => {
    const a = film[n][i],
      b = film[n + 1][i],
      v = (j) => mix(a[j], b[j], frac);
    placeCar(c.o, v(0), v(1), v(2));
    c.o.visible = a[4];
    for (const wheel of c.o.userData.wheels) wheel.rotation.x = v(3);
    if (i === 0) {
      s = v(0);
      speed = v(5);
    }
  });
  const shot = progress < 0.36 ? 0 : progress < 0.69 ? 1 : 2;
  const a = at(s + [6, -8, -11][shot], [4.4, -5.7, 1.3][shot]);
  camera.position.set(a.x, a.y + [1.38, 2.4, 6.6][shot], a.z);
  const target = human.o.position.clone();
  target.y += 0.75;
  camera.lookAt(target);
  camera.fov = [51, 48, 53][shot];
  camera.updateProjectionMatrix();
  sunAt(target);
  el('replaySpeed').textContent = Math.round(speed * 3.6) + ' км/ч';
  el('filmTime').value = progress;
}
function replayButton() {
  const b = button('Повтор финиша', startReplay);
  b.id = 'watch';
  return b;
}
el('replayClose').onclick = endReplay;
