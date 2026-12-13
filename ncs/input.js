'use strict';
const keys = new Set();
const mouseDrive = { steer: 0, buttons: 0, moved: false };
function clearInput() {
  keys.clear();
  mouseDrive.steer = 0;
  mouseDrive.buttons = 0;
  mouseDrive.moved = false;
}
function mouseActive() {
  return !dialOpen && prefs.controls === 1 && !modal && (mode === 'count' || mode === 'racing');
}
function throttleOn() {
  return keys.has('KeyW') || keys.has('ArrowUp') || (mouseActive() && Boolean(mouseDrive.buttons & 1));
}
function brakeOn() {
  return keys.has('KeyS') || keys.has('ArrowDown') || (mouseActive() && Boolean(mouseDrive.buttons & 2));
}
function handbrakeOn() {
  return keys.has('Space') || (mouseActive() && Boolean(mouseDrive.buttons & 4));
}
function steerValue() {
  const left = keys.has('KeyA') || keys.has('ArrowLeft'),
    right = keys.has('KeyD') || keys.has('ArrowRight');
  if (left || right) return Number(right) - Number(left);
  return mouseActive() && mouseDrive.moved ? mouseDrive.steer : 0;
}
function mousePosition(event) {
  const norm = (event.clientX - innerWidth * 0.5) / (innerWidth * 0.32);
  mouseDrive.steer = Math.sign(norm) * clamp((Math.abs(norm) - 0.045) / 0.955, 0, 1);
  mouseDrive.moved = true;
}
addEventListener('pointermove', (event) => {
  if (!mouseActive() || event.pointerType !== 'mouse' || event.target.closest('button')) return;
  mousePosition(event);
  mouseDrive.buttons = event.buttons;
});
addEventListener('pointerdown', (event) => {
  if (!mouseActive() || event.pointerType !== 'mouse' || event.target.closest('button')) return;
  mousePosition(event);
  mouseDrive.buttons = event.buttons;
  if (event.button === 1) event.preventDefault();
});
addEventListener('pointerup', (event) => {
  if (event.pointerType === 'mouse') mouseDrive.buttons = event.buttons;
});
addEventListener('pointercancel', clearInput);
addEventListener('contextmenu', (event) => {
  if (mouseActive()) event.preventDefault();
});
function controlHints() {
  document.querySelector('.keys').textContent =
    prefs.controls === 1
      ? 'Мышь — руль  ·  ЛКМ — газ  ·  ПКМ — тормоз  ·  СКМ — ручник  ·  R — на трассу  ·  C — камера  ·  H — приборы · Q — радио'
      : 'W A S D / ↑ ↓ ← →  ·  Пробел — ручник  ·  R — на трассу  ·  C — камера  ·  H — приборы · Q — радио';
}
