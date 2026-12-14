'use strict';
const still = { yaw: 2.48, tilt: 0.23, radius: 6.5, pointer: null, focus: new T.Vector3(), save: false };
const posterSizes = [null, [1920, 1080], [3840, 2160], [2160, 3840], [3840, 1600]];
function frameDimensions() {
  const shape = modal === 'photo' && posterSizes[el('photoSize').value];
  const scale = shape ? Math.min(innerWidth / shape[0], innerHeight / shape[1]) : 1;
  const w = shape ? Math.round(shape[0] * scale) : innerWidth;
  const h = shape ? Math.round(shape[1] * scale) : innerHeight;
  document.documentElement.style.setProperty('--frame-width', w + 'px');
  document.documentElement.style.setProperty('--frame-height', h + 'px');
  el('world').classList.toggle('framed', Boolean(shape));
  return [w, h];
}
function toggleGrid(show) {
  el('thirds').hidden = !show;
  el('ruleGrid').setAttribute('aria-pressed', String(show));
}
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
  camera.rotateZ(T.MathUtils.degToRad(Number(el('rollFrame').value)));
  camera.updateProjectionMatrix();
}
function resetStill() {
  Object.assign(still, { yaw: 2.48, tilt: 0.23, radius: 6.5 });
  el('lens').value = 43;
  el('aperture').value = 55;
  el('stillEV').value = 0;
  el('stillGrade').selectedIndex = 0;
  el('rollFrame').value = 0;
  el('photoSize').value = '0';
  toggleGrid(false);
  resize();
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
  still.save = false;
  still.warming = false;
  el('frameStatus').hidden = true;
  modal = '';
  resize();
  view(0, true);
  pause();
}
// Render actual scene samples at the requested dimensions, independent of the
// display and user scale. Accumulation stays on a separate, origin-clean canvas.
function renderPoster(width, height) {
  const dst = document.createElement('canvas');
  dst.width = width;
  dst.height = height;
  const ink = dst.getContext('2d', { alpha: false });
  if (!ink) throw Error('canvas');
  const ratio = renderer.getPixelRatio();
  const bounds = renderer.getSize(new T.Vector2());
  const aspect = camera.aspect;
  const auto = renderer.shadowMap.autoUpdate;
  const samples = [
    [-0.125, -0.375],
    [0.375, -0.125],
    [-0.375, 0.125],
    [0.125, 0.375],
  ];
  try {
    renderer.setDrawingBufferSize(width, height, 1);
    const gl = renderer.getContext();
    if (gl.drawingBufferWidth !== width || gl.drawingBufferHeight !== height) throw Error('size');
    renderer.shadowMap.autoUpdate = false;
    for (let i = 0; i < samples.length; i++) {
      camera.setViewOffset(width, height, samples[i][0], samples[i][1], width, height);
      renderGame(true);
      if (gl.isContextLost()) throw Error('WebGL');
      ink.globalAlpha = 1 / (i + 1);
      ink.drawImage(renderer.domElement, 0, 0);
    }
    return dst;
  } finally {
    renderer.shadowMap.autoUpdate = auto;
    camera.aspect = aspect;
    camera.clearViewOffset();
    renderer.setRenderTarget(null);
    renderer.setDrawingBufferSize(bounds.x, bounds.y, ratio);
    renderGame();
  }
}
function captureStill() {
  if (!still.save) return;
  if (modal === 'photo' && !still.busy && !still.warming && el('photoSize').value !== '0') {
    still.warming = true;
    el('frameStatus').textContent = 'Сохраняем снимок  ·  ' + posterSizes[el('photoSize').value].join(' × ');
    el('frameStatus').hidden = false;
    return;
  }
  still.warming = false;
  still.save = false;
  if (still.busy || !['replay', 'photo'].includes(modal)) return;
  const status = modal === 'replay' ? el('filmShot') : el('saveFrame');
  const shape = modal === 'photo' && posterSizes[el('photoSize').value];
  const track = prefs.track;
  try {
    still.busy = true;
    status.disabled = true;
    status.textContent = 'Сохранение…';
    const canvas = shape ? renderPoster(...shape) : el('world');
    canvas.toBlob((blob) => {
      still.busy = false;
      status.disabled = false;
      el('frameStatus').hidden = true;
      if (!blob) {
        status.textContent = 'Ошибка сохранения';
        return;
      }
      const link = document.createElement('a');
      link.download = 'NCS-' + (track + 1) + '-' + Date.now() + '.png';
      link.href = URL.createObjectURL(blob);
      link.click();
      status.textContent = status.id === 'filmShot' ? 'Ещё кадр' : 'Сохранить ещё';
      setTimeout(() => URL.revokeObjectURL(link.href), 30000);
    }, 'image/png');
  } catch {
    still.busy = false;
    status.disabled = false;
    el('frameStatus').hidden = true;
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
  const gl = renderer.getContext();
  const limit = Math.min(
    renderer.capabilities.maxTextureSize,
    gl.getParameter(gl.MAX_RENDERBUFFER_SIZE),
    ...gl.getParameter(gl.MAX_VIEWPORT_DIMS),
  );
  for (const opt of el('photoSize').options) {
    const size = posterSizes[opt.value];
    if (size && Math.max(...size) > limit) opt.disabled = true;
  }
  el('ruleGrid').onclick = () => toggleGrid(el('thirds').hidden);
  el('photoSize').onchange = () => {
    resize();
    el('saveFrame').textContent = 'Сохранить PNG';
  };
  el('saveFrame').onclick = () => (still.save = true);
  el('exitPhoto').onclick = exitStill;
  el('resetFrame').onclick = resetStill;
}
