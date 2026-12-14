'use strict';
// A damped chassis above a road-aligned wheel carrier. All integration uses the 90 Hz physics clock.
function carRig(root, body, plate, steel, axles) {
  const wheels = root.userData.wheels;
  const frame = new T.Group();
  for (const child of [...root.children]) {
    if (!wheels.includes(child) && !child.userData.unsprung) frame.add(child);
  }
  root.add(frame);
  const far = new T.Group();
  const tire = mat(0x161922, { roughness: 0.72 }),
    hub = mat(0x505664, { roughness: 0.39, metalness: 0.75 });
  for (const wheel of wheels) {
    const { x, y, z } = wheel.position;
    const disk = mesh(cylinder, tire, far, x, y, z);
    disk.scale.set(y, 0.242, y);
    disk.rotation.z = Math.PI * 0.5;
    const rim = mesh(cylinder, hub, far, x, y, z);
    rim.scale.set(y * 0.63, 0.25, y * 0.63);
    rim.rotation.z = Math.PI * 0.5;
  }
  batchPanels(far, new Set());
  root.add(far);
  far.visible = false;
  root.userData.suspension = {
    frame,
    wheels,
    level: 0,
    far,
    steel,
    plate,
    base: 0,
    pitch: 0,
    roll: 0,
    travel: 0,
    pitchV: 0,
    rollV: 0,
    travelV: 0,
    heat: 0,
    lastSpeed: 0,
    lastLateral: 0,
    trackWidth: axles[0][0] * 2,
    wheelbase: Math.abs(axles[0][1] - axles[1][1]),
  };
}
function spring(state, key, target, dt, f, damping) {
  const keyV = key + 'V';
  state[keyV] += ((target - state[key]) * f * f - 2 * damping * f * state[keyV]) * dt;
  state[key] += state[keyV] * dt;
}
function suspensionStep(c, dt) {
  if (!dt) return;
  roadFilmStep(c, dt);
  const s = c.o.userData.suspension;
  const longitudinal = clamp((c.v - s.lastSpeed) / dt, -26, 20);
  const lateral = clamp((c.sideV - s.lastLateral) / dt - sample(c.s).bend * c.v * c.v, -25, 25);
  const rough = Math.abs(c.d) > 7.28;
  const rpmShift = gearFor(c.v) !== gearFor(s.lastSpeed);
  if (rpmShift && longitudinal > 0 && c.v > 9) s.pitchV += 0.065;
  const tremor =
    (Math.sin(c.s * 1.82) + 0.48 * Math.sin(c.s * 3.1)) * (rough ? 0.038 : 0.0038) * Math.min(1, c.v * 0.07);
  loadWheels(c, dt, longitudinal, lateral);
  const compression = (rough ? 0.014 : 0) + 0.36 * tremor + wheelTravel(c, dt, rough);
  const springRate = [15, 11.8, 18, 14.4, 14, 12.5, 17, 11.6, 17.8][c.index];
  spring(s, 'pitch', clamp((-longitudinal * 0.005) / s.wheelbase, -0.029, 0.046), dt, springRate, 0.69);
  spring(s, 'roll', clamp((-lateral * 0.0047) / s.trackWidth, -0.068, 0.068), dt, springRate * 0.82, 0.73);
  spring(s, 'travel', compression - 0.007 * Math.pow(c.v / 70, 2), dt, 21, 0.58);
  s.frame.rotation.set(s.pitch, 0, s.roll, 'ZXY');
  s.frame.position.y = s.travel;
  const hard = longitudinal < -8 && c.v > 5;
  s.heat = clamp(s.heat + (hard ? 0.52 : -0.24) * dt, 0, 1);
  s.steel.emissive.setRGB(s.heat ** 3 * 1.52, s.heat ** 5 * 0.16, 0.004);
  s.lastSpeed = c.v;
  s.lastLateral = c.sideV;
  if (c === human) {
    c.slipAngle = Math.abs(c.turn + Math.atan2(c.sideV, Math.max(3, Math.cos(c.turn) * c.v)));
    c.braking = hard;
  }
}
function vehicleLOD() {
  if (!inStudio()) {
    const range = [43, 75, 111][prefs.quality];
    for (const item of landGroup.children) {
      const s = item.userData.shoulder;
      if (s === undefined) continue;
      const dist = s - viewpointCar().s - viewpointCar().runout;
      item.visible = Math.abs(dist - Math.round(dist / length) * length) < range + 44;
    }
  }
  if (mode === 'garage') return;
  for (const c of cars) {
    const rig = c.o.userData.suspension;
    const d = camera.position.distanceToSquared(c.o.position);
    const cutoff = [22, 38, 57][prefs.quality] + (rig.level === 2 ? 0 : 4);
    const near = [9, 14, prefs.balanced ? 17 : 22][prefs.quality] + (rig.level === 0 ? 2 : 0);
    const subject = c === human || c === viewpointCar();
    // In photo mode the exported resolution is independent of driving resolution.
    const level = subject || modal === 'photo' ? 0 : d > cutoff * cutoff ? 2 : d > near * near ? 1 : 0;
    rollingDetail(rig, level);
  }
}
const pilotStyles = [
  { name: 'Атакует', late: 1.13, space: 0.85, apex: 1.18, stability: 0.72 },
  { name: 'Техничный', late: 0.99, space: 1.05, apex: 1.38, stability: 1.17 },
  { name: 'Осторожный', late: 0.94, space: 1.22, apex: 0.8, stability: 1.24 },
  { name: 'Спринтер', late: 1.08, space: 0.97, apex: 0.77, stability: 0.92 },
  { name: 'Тактик', late: 1.02, space: 1.11, apex: 1.04, stability: 1.06 },
];
function prepareRivals() {
  const bag = pilotStyles.slice();
  for (const c of cars.slice(1)) {
    c.style = bag.splice(Math.floor(Math.random() * bag.length), 1)[0];
    c.reaction = 0.12 + Math.random() * 0.2;
    c.pace = 0.966 + Math.random() * 0.068;
    c.focus = 0;
    c.lapseAt = 6 + Math.random() * 18;
    c.lapse = 0;
    c.mistake = 0;
  }
}
function rivalIntent(c, dt, look, launch) {
  const style = c.style;
  if (elapsed >= c.lapseAt && launch === 1) {
    c.lapseAt = elapsed + 12 + Math.random() * 26;
    c.lapse = [0.96, 0.6, 0.35][raceDifficulty] / style.stability;
    c.mistake = (Math.random() > 0.5 ? 1 : -1) * 0.92;
  }
  c.lapse = Math.max(0, c.lapse - dt);
  const ahead = sample(c.s + Math.max(26, (c.v * 1.28) / style.late));
  const bend = Math.max(Math.abs(look.bend), Math.abs(ahead.bend) * 0.82);
  const attention = clamp(1 - c.lapse * 0.19, 0.73, 1);
  const friction = 1 - 0.06 * wetAt(c.s) - standingWater(c) * 0.16;
  const curveSpeed = Math.sqrt(
    ((18 + raceDifficulty * 3.9) * style.late * friction) / Math.max(0.0005, bend),
  );
  const desiredLine = clamp(-look.bend * 87 + ahead.bend * 29, -2.14, 2.14);
  c.focus = mix(c.focus, desiredLine, 1 - Math.exp(-dt * 3.5));
  return {
    limit: curveSpeed * attention,
    offset: c.focus * style.apex + c.lapse * c.mistake,
    space: style.space,
  };
}
function suspensionCamera() {
  const state = human.o.userData.suspension;
  if (!state || mode !== 'racing' || modal === 'photo') return;
  const speed = clamp(human.v / 74, 0, 1);
  const rumble = (0.0023 + 0.004 * rush.glow) * speed * speed;
  camera.rotateZ(-state.roll * (prefs.camera >= 2 ? 0.55 : 0.26));
  camera.rotateX(-state.pitch * 0.17 + rumble * (Math.sin(elapsed * 31) + 0.54 * Math.sin(elapsed * 57)));
}
