'use strict';
const uiPaths = {
  raceType: 'M5 22V3m0 1q4-3 8 0t8 0v10q-4 3-8 0t-8 0',
  setup: 'M3 6h6m4 0h8M3 18h10m4 0h4M9 3h4v6H9zM13 15h4v6h-4z',
  paint: 'M4 3h16v7H4zM7 3v3m4-3v2M5 10v4h5v5a2 2 0 0 0 4 0v-5h5v-4',
  options:
    'M9 5l1-3h4l1 3 3 1 3 0 1 4-2 2 2 2-1 4h-3l-3 1-1 3h-4l-1-3-3-1H3l-1-4 2-2-2-2 1-4h3zm6 7a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  stats: 'M3 21V11h4v10zm7 0V3h4v18zm7 0V7h4v14z',
  keysHelp: 'M2 5h20v14H2zM6 9h.1M10 9h.1M14 9h.1M18 9h.1M6 12h.1M10 12h.1M14 12h.1M18 12h.1M8 15h8',
  cup: 'M6 3h12v5a6 6 0 0 1-12 0zM6 5H2q0 7 5 7m11-7h4q0 7-5 7M12 14v6m-5 1h10',
  allCars: 'M3 12l2-6q1-1 3-1h8q2 0 3 1l2 6v7h-3v-2H6v2H3zm0 0h18m-15 2h2m8 0h2',
  routePick: 'M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16m6-14v16',
};
function iconPath(d) {
  return (
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' +
    d +
    '"/></svg>'
  );
}
function routeShape(r) {
  const curve = new T.CatmullRomCurve3(
    r.points.map(([x, z]) => new T.Vector3(-x, -z, 0)),
    true,
  );
  const pts = curve.getPoints(180);
  const box = new T.Box3().setFromPoints(pts),
    size = box.getSize(new T.Vector3());
  const k = 90 / Math.max(size.x, size.y);
  const xy = (p) => [(5 + (p.x - box.min.x) * k).toFixed(1), (5 + (p.y - box.min.y) * k).toFixed(1)];
  const [x, y] = xy(pts[0]);
  return (
    '<svg class="routeShape" aria-hidden="true" viewBox="0 0 ' +
    (size.x * k + 10) +
    ' ' +
    (size.y * k + 10) +
    '"><path d="M' +
    pts.map(xy).join('L') +
    'Z" fill="none" stroke="white" stroke-width="3.5"/><circle cx="' +
    x +
    '" cy="' +
    y +
    '" r="5" fill="#d2ff3f" stroke="#13151e" stroke-width="2"/></svg>'
  );
}
function refreshHome() {
  const pick = el('routePick');
  pick.querySelector('.art').style.backgroundImage = 'url(scenes/' + prefs.track + '.webp)';
  el('routeOutline').innerHTML = routeShape(routes[prefs.track]);
  el('hub').style.setProperty('--level', Math.min(1, prefs.season.xp / 1500));
  el('hub').style.setProperty('--scene', 'url(scenes/' + prefs.track + '.webp)');
  el('currentCourse').textContent = routes[prefs.track].name;
}
function initInterface() {
  initStill();
  for (const [id, d] of Object.entries(uiPaths)) {
    const node = el(id).querySelector('i');
    if (node) node.innerHTML = iconPath(d);
  }
  const meter = el('tach');
  for (let i = 0; i < 42; i++) {
    const n = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    n.setAttribute('d', 'M110 10V' + (i % 5 === 0 ? 25 : 20));
    n.setAttribute('transform', 'rotate(' + (-111 + i * 5.4) + ' 110 110)');
    n.setAttribute('stroke-width', '6.6');
    meter.append(n);
  }
  // Arrow navigation follows button locations, including the spanning cards.
  document.addEventListener('keydown', (e) => {
    if (modal === 'photo') return;
    if (!['ArrowUp', 'ArrowDown', 'ArrowRight', 'ArrowLeft'].includes(e.code) || e.altKey || e.ctrlKey)
      return;
    const root =
      modal && modal !== 'replay'
        ? el('dialogBody')
        : mode === 'garage' && !el('hub').hidden
          ? el('hub')
          : null;
    if (!root || e.target.matches('input,select')) return;
    const items = [...root.querySelectorAll('button:not(:disabled),select,input')].filter(
      (n) => n.offsetWidth,
    );
    if (!items.length) return;
    const current = document.activeElement;
    e.preventDefault();
    if (!items.includes(current)) {
      (root === el('hub') ? el('start') : items[0]).focus();
      return;
    }
    const horizontal = ['ArrowLeft', 'ArrowRight'].includes(e.code);
    const sign = ['ArrowUp', 'ArrowLeft'].includes(e.code) ? -1 : 1;
    const dims = (n) => {
      const r = n.getBoundingClientRect();
      return horizontal
        ? [r.x + r.width / 2, r.y + r.height / 2, r.height]
        : [r.y + r.height / 2, r.x + r.width / 2, r.width];
    };
    const [a, b] = dims(current);
    let best = Infinity,
      choice;
    for (const item of items) {
      const [x, y, width] = dims(item),
        delta = sign * (x - a);
      if (delta < 4) continue;
      const shift = Math.abs(y - b);
      const cost = delta + Math.max(0, shift - width / 2) * 3 + shift * 0.3;
      if (cost < best) {
        best = cost;
        choice = item;
      }
    }
    choice?.focus();
  });
}
let lastRev = -1,
  shownGear = 0;
const rpmPointer = document.createElementNS('http://www.w3.org/2000/svg', 'path');
rpmPointer.setAttribute('d', 'M110 3L105 32L110 37L115 32Z');
rpmPointer.setAttribute('stroke', '#0d1729');
rpmPointer.setAttribute('stroke-width', '1.6');
rpmPointer.setAttribute('fill', '#fff');
function trafficWatch() {
  let left = Infinity,
    right = Infinity;
  for (const other of cars) {
    if (other === human || other.out || other.finish) continue;
    const dy = ((other.s - human.s + length * 50.5) % length) - length * 0.5;
    if (dy < -9 || dy > 2.7) continue;
    const dx = other.d - human.d;
    if (Math.abs(dx) > 5.5) continue;
    const danger = Math.hypot(dx, dy * 0.54);
    if (dx < 0) left = Math.min(left, danger);
    else right = Math.min(right, danger);
  }
  for (const [id, d] of [
    ['nearLeft', left],
    ['nearRight', right],
  ]) {
    const indicator = el(id);
    indicator.hidden = !isFinite(d) || mode !== 'racing' || elapsed < 1.6;
    if (!indicator.hidden) indicator.classList.toggle('urgent', d < 3);
  }
}
function instrumentFrame() {
  const gear = gearFor(human.v);
  const rpm = rpmAt(human.v, gear);
  const rev = Math.round((rpm / 7900) * 42);
  if (!rpmPointer.parentNode) el('tach').append(rpmPointer);
  rpmPointer.setAttribute('transform', 'rotate(' + (-111 + clamp(rpm / 7900, 0, 1) * 222) + ' 110 110)');
  el('engineHz').textContent = Math.round(rpm / 50) * 50 + ' ОБ/МИН';
  el('gear').classList.toggle('redline', rev > 35);
  if (shownGear !== gear) {
    shownGear = gear;
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches)
      el('gear').animate(
        [
          { scale: '1.28', opacity: 0.68 },
          { scale: '1', opacity: 1 },
        ],
        { duration: 210 },
      );
  }
  el('hud').classList.toggle('rolling', elapsed > 9);
  trafficWatch();
  if (lastRev !== rev) {
    lastRev = rev;
    [...el('tach').children]
      .slice(0, 42)
      .forEach((n, i) => n.setAttribute('stroke', i >= rev ? '#ffffff42' : i >= 35 ? '#ff5362' : '#d2ff40'));
  }
  el('gear').textContent = gear;
  el('gear').setAttribute('aria-label', 'Передача ' + gear);
  el('leg').textContent = 'СЕКТОР ' + ((checkpoint % 4) + 1) + ' / 4';
}
function sectorSummary() {
  const grid = document.createElement('div');
  grid.className = 'splitGrid';
  for (let i = 0; i < 4; i++) {
    const delta = sectors[i + 4] - sectors[i];
    const cell = document.createElement('div');
    cell.className = delta <= 0 ? 'faster' : 'slower';
    cell.textContent = 'С' + (i + 1) + '  ' + (delta < 0 ? '−' : '+') + Math.abs(delta).toFixed(2);
    grid.append(cell);
  }
  grid.title = 'Изменение времени сектора во втором круге, секунды';
  grid.setAttribute('aria-label', grid.title);
  return grid;
}
const gantries = [];
function decorateGantry(group, cp) {
  const metal = mat(0x515565, { metalness: 0.58, roughness: 0.48 });
  const frame = new T.Group();
  group.add(frame);
  const lamp = new T.MeshBasicMaterial({ color: new T.Color(1.7, 1.95, 1.28) });
  const light = new T.MeshBasicMaterial({ color: 0xc9ff38 });
  for (const s of [-1, 1]) {
    block(frame, metal, s * 8, 3, 1.35, 0.27, 6, 0.29);
    for (let i = 0; i < 5; i++) {
      block(frame, metal, s * 8, i + 1.05, 0.68, 0.12, 1.7, 0.11).rotation.x = i % 2 ? 0.93 : -0.93;
    }
    block(frame, light, s * 7.79, 3, -0.25, 0.085, 5.55, 0.09);
    block(frame, metal, s * 8, 0.34, 0.64, 0.65, 0.68, 2.1);
    block(frame, metal, s * 7.36, 5.14, 0, 0.24, 1.83, 0.24).rotation.z = -s * 0.78;
    block(frame, lamp, s * 5.4, 5.48, 0.54, 1.64, 0.07, 1.04);
    block(frame, light, s * 6.4, 5.91, -0.273, 2.8, 0.72, 0.036);
    for (let i = 0; i < 5; i++)
      block(frame, metal, s * (5.32 + i * 0.53), 5.91, -0.309, 0.14, 0.8, 0.038).rotation.z = -s * 0.51;
  }
  block(frame, metal, 0, 6.17, 1.35, 16.3, 0.24, 0.31);
  block(frame, light, 0, 6.35, -0.18, 16.3, 0.065, 0.09);
  block(frame, metal, 0, 6.64, -0.11, 16.3, 0.09, 0.09);
  for (let i = -15; i <= 15; i++) {
    block(frame, metal, i * 0.514, 6.37, -0.1, 0.056, 0.78, 0.05).rotation.z = i % 2 ? 0.79 : -0.79;
    if (i % 3 === 0) block(frame, metal, i * 0.514, 6.2, 0.6, 0.07, 0.07, 1.5);
  }
  batchPanels(frame, new Set());
  group.userData.reflectCity = true;
  gantries.push({ cp, light });
}
function gantryFrame() {
  for (const { cp, light } of gantries) {
    const next = cp === (checkpoint + 1) % 4;
    const pulse = 0.5 + 0.5 * Math.sin(breezeTime.value * 4);
    if (cp === 0 && mode === 'count') light.color.setRGB(1.2, 0.085, 0.025);
    else if (next || (cp === 0 && elapsed < 2))
      light.color.setRGB(0.86 + 0.4 * pulse, 1.45 + 0.56 * pulse, 0.038);
    else light.color.setRGB(0.25, 0.55, 0.69);
  }
}
