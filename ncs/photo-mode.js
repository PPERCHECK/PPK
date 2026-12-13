'use strict';
const still = { yaw: 2.48, tilt: 0.23, radius: 6.5, pointer: null, focus: new T.Vector3(), save: false };
function stillView() {
  const { yaw, tilt, radius, focus } = still;
  const az = human.o.rotation.y + yaw;
  focus.copy(human.o.position);
  focus.y += 0.8;
  camera.position
    .set(Math.sin(az) * Math.cos(tilt), Math.sin(tilt), Math.cos(az) * Math.cos(tilt))
    .multiplyScalar(radius)
    .add(focus);
  camera.fov = Number(el('lens').value);
  camera.lookAt(focus);
  camera.updateProjectionMatrix();
}
function resetStill() {
  Object.assign(still, { yaw: 2.48, tilt: 0.23, radius: 6.5 });
  el('lens').value = 43;
  el('aperture').value = 55;
  el('stillEV').value = 0;
  el('stillGrade').selectedIndex = 0;
  stillView();
}
function enterStill() {
  modal = 'photo';
  el('hud').hidden = true;
  el('veil').hidden = true;
  el('photoMode').hidden = false;
  el('photoTools').hidden = false;
  for (const id of ['aperture', 'stillEV', 'stillGrade'])
    el(id).parentElement.hidden = !(optics && prefs.quality === 2);
  el('saveFrame').textContent = 'Сохранить PNG';
  resetStill();
  el('exitPhoto').focus({ preventScroll: true });
}
function exitStill() {
  still.pointer = null;
  el('photoMode').hidden = true;
  el('hud').hidden = false;
  view(0, true);
  pause();
}
function captureStill() {
  if (!still.save) return;
  still.save = false;
  const status = modal === 'replay' ? el('filmShot') : el('saveFrame');
  try {
    el('world').toBlob((blob) => {
      if (!blob) {
        status.textContent = 'Ошибка сохранения';
        return;
      }
      const link = document.createElement('a');
      link.download = 'NCS-' + (prefs.track + 1) + '-' + Date.now() + '.png';
      link.href = URL.createObjectURL(blob);
      link.click();
      status.textContent = status.id === 'filmShot' ? 'Ещё кадр' : 'Сохранить ещё';
      setTimeout(() => URL.revokeObjectURL(link.href), 30000);
    }, 'image/png');
  } catch {
    status.textContent = 'Ошибка сохранения';
  }
}
function stillKeys(e) {
  if (e.code === 'Escape') {
    exitStill();
    return;
  }
  if (e.code === 'KeyH' && !e.repeat) {
    el('photoTools').hidden = !el('photoTools').hidden;
    return;
  }
  if (e.code === 'KeyP' && !e.repeat) {
    still.save = true;
    return;
  }
  if (e.target.matches('input,select')) return;
  if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.code)) {
    e.preventDefault();
    still.yaw += (Number(e.code === 'ArrowRight') - Number(e.code === 'ArrowLeft')) * 0.095;
    still.tilt = clamp(
      still.tilt + (Number(e.code === 'ArrowUp') - Number(e.code === 'ArrowDown')) * 0.065,
      0.04,
      1.42,
    );
  }
}
function initStill() {
  const area = el('photoMode');
  area.onpointerdown = (e) => {
    if (e.target !== area || e.button !== 0) return;
    area.setPointerCapture(e.pointerId);
    still.pointer = e.pointerId;
  };
  area.onpointermove = (e) => {
    if (still.pointer !== e.pointerId) return;
    still.yaw -= e.movementX * 0.007;
    still.tilt = clamp(still.tilt + e.movementY * 0.006, 0.04, 1.42);
  };
  area.onlostpointercapture = () => (still.pointer = null);
  area.addEventListener(
    'wheel',
    (e) => {
      e.preventDefault();
      still.radius = clamp(still.radius + e.deltaY * 0.004, 3.8, 11);
    },
    { passive: false },
  );
  el('saveFrame').onclick = () => (still.save = true);
  el('exitPhoto').onclick = exitStill;
  el('resetFrame').onclick = resetStill;
}
