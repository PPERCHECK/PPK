'use strict';
const startup = {
  failed: false,
  compatible: false,
  ready: false,
  assets: 0,
  ratio: 0,
  began: performance.now(),
  overlay: document.getElementById('boot'),
  status: document.getElementById('bootStatus'),
  meter: document.getElementById('bootMeter'),
  progress(value, description) {
    if (this.failed || this.ready) return;
    value = Math.max(this.ratio, Math.min(1, value));
    this.ratio = value;
    document.getElementById('loadPercent').textContent = Math.floor(100 * value) + '%';
    this.status.textContent = description;
    this.meter.style.transform = 'scaleX(' + value + ')';
  },
  fail(description) {
    if (!this.compatible && (description.startsWith('Для гонки требуется WebGL') || navigator.onLine === false)) { this.useFallback(); return; }
    this.failed = true;
    this.overlay.hidden = false;
    this.overlay.classList.add('error');
    document.getElementById('bootTitle').textContent = 'Не удалось открыть игру';
    this.status.textContent = description;
    document.getElementById('reload').hidden = false;
  },
  useFallback() {
    if (this.compatible) return;
    this.compatible = true;
    this.failed = true; // Stop loading the native 3D scripts before starting a 2D loop.
    this.status.textContent = 'Включаю совместимый режим…';
    const load = (name) => new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = name + (location.protocol.startsWith('http') ? '?v=20003' : '');
      script.onload = resolve;
      script.onerror = reject;
      document.body.append(script);
    });
    load('compat-tracks.js').then(() => load('compat.js')).catch(() => this.fail('Не удалось загрузить совместимый режим. Обновите страницу.'));
  },
  complete() {
    if (this.failed || this.ready || this.assets) return;
    if (performance.now() - this.began < 2200 && !matchMedia('(prefers-reduced-motion: reduce)').matches)
      return;
    this.progress(1, 'Готово');
    this.ready = true;
    document.getElementById('garage').inert = false;
    this.overlay.classList.add('leaving');
    document.body.classList.add('opening');
    setTimeout(() => (this.overlay.hidden = true), 650);
    setTimeout(() => document.body.classList.remove('opening'), 1350);
  },
};
document.getElementById('reload').onclick = () => location.reload();
async function loadGame() {
  const files = [
    'vendor/three.min.js',
    'surfaces.js',
    'terrain.js',
    'weather.js',
    'foliage.js',
    'stone.js',
    'world.js',
    'effects.js',
    'audio.js',
    'input.js',
    'expansion.js',
    'avenues.js',
    'districts.js',
    'jupiter.js',
    'fleet.js',
    'materials.js',
    'detailing.js',
    'coachwork.js',
    'vehicles.js',
    'hub.js',
    'lighting.js',
    'front.js',
    'storm.js',
    'season.js',
    'trial.js',
    'setup.js',
    'replay.js',
    'video.js',
    'livery.js',
    'finish.js',
    'irradiance.js',
    'metro.js',
    'rush.js',
    'render-budget.js',
    'optics.js',
    'photo-mode.js',
    'interface.js',
    'radio.js',
    'academy.js',
    'knockout.js',
    'rewards.js',
    'circuit.js',
    'atmosphere.js',
    'skytime.js',
    'tide.js',
    'scenery.js',
    'studio.js',
    'showcase.js',
    'dynamics.js',
    'traction.js',
    'tactics.js',
    'mirror.js',
    'cockpit.js',
    'laps.js',
    'tour.js',
    'race.js',
  ];
  const http = location.protocol.startsWith('http');
  // The host's cache-first worker keys resources by URL. Take the same version
  // as the boot script, before yielding control to the first async load.
  const buildQuery = new URL(document.currentScript.src).search;
  const immutable = new Set([
    'vendor/three.min.js',
    'terrain.js',
    'surfaces.js',
    'weather.js',
    'stone.js',
    'foliage.js',
    'fleet.js',
  ]);
  if (http) {
    for (let i = 0; i < files.length; i++) if (!immutable.has(files[i])) files[i] += buildQuery;
  }
  if (http)
    for (const file of files) {
      const preload = document.createElement('link');
      Object.assign(preload, { rel: 'preload', as: 'script', href: file });
      document.head.append(preload);
    }
  for (let i = 0; i < files.length; i++) {
    const file = files[i];
    startup.progress(
      (0.83 * (i + 0.3)) / files.length,
      i < 6 ? 'Материалы и окружение' : i < 14 ? 'Загрузка автомобилей' : 'Подготовка трассы',
    );
    await new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.onload = resolve;
      script.onerror = () =>
        reject(Error('Не открывается ' + file + '. Распакуйте всю папку игры и откройте index.html.'));
      script.src = file;
      document.body.appendChild(script);
    });
    if (startup.failed) return;
    if (i === 0) {
      THREE.DefaultLoadingManager.onStart = () => {
        startup.assets++;
      };
      THREE.DefaultLoadingManager.onProgress = (_, done, total) =>
        startup.progress(0.84 + (0.15 * done) / total, 'Материалы трассы · ' + done + ' / ' + total);
      THREE.DefaultLoadingManager.onLoad = () => {
        startup.assets = 0;
      };
      THREE.DefaultLoadingManager.onError = () =>
        startup.fail('Браузер не смог прочитать локальный ресурс. Перезагрузите игру.');
    }
  }
}
window.addEventListener('error', (event) => {
  if (!startup.ready && !startup.failed && event.error)
    startup.fail('Ошибка запуска. ' + event.error.message);
});
// NCS uses Three.js r160, which still supports WebGL 1 as well as WebGL 2.
function canRender3D() {
  try {
    const canvas = document.getElementById('world');
    const attributes = { alpha: true, depth: true, stencil: true, antialias: true, premultipliedAlpha: true, preserveDrawingBuffer: false, powerPreference: 'high-performance', failIfMajorPerformanceCaveat: false };
    return ['webgl2', 'webgl', 'experimental-webgl'].some(type => !!canvas.getContext(type, attributes));
  } catch { return false; }
}
// The original NCS is a keyboard-controlled desktop racer. Phones use the
// complete touch-friendly mode by default; 3D remains available to keyboard users.
const touchOnly = matchMedia('(pointer: coarse)').matches && matchMedia('(max-width: 900px)').matches;
const forceNative = new URLSearchParams(location.search).get('mode') === '3d';
if (navigator.onLine !== false && (!touchOnly || forceNative) && canRender3D()) loadGame().catch((error) => startup.fail(error.message));
else startup.useFallback();

