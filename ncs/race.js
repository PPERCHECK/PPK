'use strict';
const defaults = {
  track: 0,
  car: 0,
  volume: 55,
  engines: 100,
  spatial: 1,
  song: 0,
  music: 42,
  bodyStyles: {},
  quality: 2,
  scale: 100,
  balanced: 0,
  adaptive: 0,
  motion: 80,
  fps: 0,
  telemetry: 0,
  sport: 0,
  mirror: 0,
  timeLighting: 0,
  climate: 0,
  difficulty: 1,
  compact: 0,
  camera: 0,
  controls: 0,
  guide: 0,
  setups: {},
  records: {},
};
let prefs = { ...defaults };
try {
  Object.assign(prefs, JSON.parse(localStorage.getItem('gran-club-v1') || '{}'));
} catch {}
for (const [k, max] of Object.entries({
  track: routes.length - 1,
  car: models.length - 1,
  volume: 100,
  engines: 100,
  spatial: 1,
  song: songs.length - 1,
  music: 100,
  quality: 2,
  scale: 135,
  balanced: 1,
  adaptive: 3,
  motion: 100,
  fps: 1,
  telemetry: 1,
  sport: 1,
  mirror: 1,
  timeLighting: 3,
  climate: 5,
  difficulty: 2,
  compact: 1,
  camera: 3,
  controls: 1,
  guide: 1,
}))
  prefs[k] = Number.isFinite(prefs[k]) ? clamp(Math.round(prefs[k]), 0, max) : defaults[k];
prefs.scale = Math.max(50, prefs.scale);
if (!prefs.records || typeof prefs.records !== 'object') prefs.records = {};
if (!prefs.bodyStyles || typeof prefs.bodyStyles !== 'object' || Array.isArray(prefs.bodyStyles))
  prefs.bodyStyles = {};
function save() {
  try {
    localStorage.setItem('gran-club-v1', JSON.stringify(prefs));
    el('storageNote').hidden = true;
  } catch {
    el('storageNote').hidden = false;
  }
}
let mode = 'garage',
  modal = '',
  cars = [],
  human,
  elapsed = 0,
  countdown = 0,
  noticeUntil = 0,
  checkpoint = 0,
  orbit = 0,
  last = performance.now(),
  accumulator = 0;
let sectorStart = 0,
  lastSector = 0,
  sectors = [],
  lastLap = 0;
const laps = 2,
  keyRecord = () =>
    weatherKey() +
    partsId() +
    (trial ? 'trial/' + prefs.track + '/' + prefs.car : [prefs.track, prefs.car, prefs.difficulty].join('/'));
function fmt(time) {
  const centis = Math.max(0, Math.round(time * 100));
  return (
    Math.floor(centis / 6000) +
    ':' +
    String(Math.floor(centis / 100) % 60).padStart(2, '0') +
    '.' +
    String(centis % 100).padStart(2, '0')
  );
}
const gearFor = (v) => clamp(1 + Math.floor(v / 12.5), 1, 6);
function resize() {
  const [w, h] = frameDimensions();
  const rendering = renderBudget.factor * (prefs.balanced && prefs.quality === 2 ? 0.9 : 1);
  const shadowSize =
    prefs.quality === 2 && !prefs.balanced
      ? Math.min(renderBudget.factor < 0.86 ? 2048 : 4096, renderer.capabilities.maxTextureSize)
      : 2048;
  if (light.shadow.mapSize.x !== shadowSize) {
    light.shadow.mapSize.set(shadowSize, shadowSize);
    light.shadow.map?.dispose();
    light.shadow.map = null;
  }
  if (prefs.quality === 2) {
    const px = Math.min(
      2048,
      Math.max(1024, Math.round((w * devicePixelRatio * prefs.scale * rendering) / 100)),
    );
    reflectionTarget.setSize(px, Math.ceil(px * 0.5625));
  } else reflectionTarget.setSize(896, 504);
  renderer.setPixelRatio(
    Math.min(
      2.5,
      (Math.min(devicePixelRatio, [0.75, 1.35, 2][prefs.quality]) * prefs.scale * rendering) / 100,
    ),
  );
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
  renderer.shadowMap.enabled = prefs.quality !== 0;
  updatePavement();
}
addEventListener('resize', resize);
const aiNames = ['Лина', 'Марк', 'Ника', 'Ян', 'Рада'],
  aiPaint = [0xd6d2b7, 0x597ca1, 0x883b36, 0x76a092, 0xe3aa49];
function clearCars() {
  cars.forEach((c) => disposeTree(c.o));
  cars = [];
}
function newCar(index, paint, s, d, name) {
  const o = carModel(index, paint);
  scene.add(o);
  const c = {
    o,
    index,
    spec: specs(index),
    gridSlot: cars.length,
    s,
    d,
    base: d,
    v: 0,
    sideV: 0,
    turn: 0,
    steer: 0,
    off: 0,
    hit: 0,
    finish: null,
    runout: 0,
    runoutTime: 0,
    name,
    wheels: 0,
    passHold: 0,
    passLane: d,
    gas: 0,
    brake: 0,
    slipAngle: 0,
    tank: 0.45,
    burstTime: 0,
    burstWait: 0,
    jet: 0,
  };
  cars.push(c);
  placeCar(o, s, d);
  return c;
}
function showBest() {
  const best = prefs.records[keyRecord()];
  el('bestTime').hidden = !best;
  if (best) el('bestTime').textContent = 'Личный рекорд  ·  ' + fmt(best);
}
function garage(rebuild = false) {
  careerStep = -1;
  leaveActivity();
  inCup = false;
  resetGhost();
  enforceUnlocks();
  seasonHeader();
  el('wallet').textContent = credits();
  el('raceTypeName').textContent = trial ? 'НА ВРЕМЯ' : 'КОЛЬЦЕВАЯ ГОНКА';
  signalLights.forEach((m) => m.color.set(0x493d32));
  el('garage').inert = !startup.ready;
  el('hud').inert = false;
  modal = '';
  if (mode !== 'garage' || !radio.src) station(false);
  mode = 'garage';
  el('raceLoad').hidden = true;
  guideVisibility();
  clearEffects();
  clearInput();
  el('veil').hidden = true;
  el('hud').hidden = true;
  el('garage').hidden = false;
  clearCars();
  if (rebuild || !landGroup) landscape(prefs.track);
  human = newCar(prefs.car, selectedPaint(), 52, -1.7, 'Вы');
  orbit = 0;
  showBest();
  showHome();
  el('trackName').textContent = route.name;
  el('trackInfo').textContent = trackCaption();
  el('carName').textContent = models[prefs.car].name;
  el('carInfo').textContent =
    models[prefs.car].type + '  ·  ' + Math.round(specs(prefs.car).max * 3.6) + ' км/ч';
  view(0, true);
}
function startRace() {
  enforceUnlocks();
  if (inCup) prefs.difficulty = prefs.cup.difficulty;
  if (metro) metro.last = -1;
  scrape.clear();
  el('currentCourse').textContent = route.name;
  el('hud').classList.toggle('compact', !!prefs.compact);
  resetRush();
  clearReplay();
  peakSpeed = 0;
  returns = 0;
  controlHints();
  el('hud').inert = false;
  el('garage').inert = false;
  raceCategory = keyRecord();
  raceDifficulty = prefs.difficulty;
  clearEffects();
  audioStart();
  clearInput();
  clearCars();
  elapsed = 0;
  precipitationAt(0);
  checkpoint = 0;
  el('splitDelta').textContent = '';
  sectorStart = 0;
  lastSector = 0;
  lastLap = 0;
  sectors = [];
  countdown = 3;
  noticeUntil = 0;
  accumulator = 0;
  modal = '';
  mode = 'loading';
  station(true);
  guideVisibility();
  el('notice').textContent = '';
  el('veil').hidden = true;
  el('garage').hidden = true;
  el('hud').hidden = false;
  const solo = trial || (activity && activity !== 'out');
  human = newCar(prefs.car, selectedPaint(), solo ? -21 : gridPlace(4).s, solo ? 2.4 : gridPlace(4).d, 'Вы');
  brakingProfile();
  prepareGhost();
  dataLogger.reset();
  resetCourse();
  if (!solo)
    for (let i = 0; i < 5; i++)
      newCar(
        (i + 1 + prefs.car) % models.length,
        aiPaint[i],
        gridPlace(i === 4 ? 5 : i).s,
        gridPlace(i === 4 ? 5 : i).d,
        aiNames[i],
      );
  view(0, true);
  hud();
  prepareRivals();
  beginLoad();
}
function message(str, seconds = 2) {
  el('notice').textContent = str;
  noticeUntil = elapsed + seconds;
}
function recover(c, manual) {
  if (c.finish !== null) return;
  if (c === human) {
    returns++;
    stopRush();
    rush.glow = 0;
  }
  const nearby = cars.filter(
    (o) => o !== c && Math.abs((angle(((o.s - c.s) / length) * TAU) * length) / TAU) < 8,
  );
  const clearance = (d) =>
    nearby.reduce((gap, o) => Math.min(gap, Math.abs(o.d - d)), Number.POSITIVE_INFINITY);
  const best = [0, -3.8, 3.8, -1.9, 1.9].reduce((best, d) => (clearance(d) > clearance(best) ? d : best), 0);
  c.d = best;
  c.gas = c.brake = c.slipAngle = 0;
  c.sideV = c.turn = c.off = c.steer = 0;
  c.v = Math.min(c.v, 17);
  c.tires = null;
  c.o.userData.suspension.lastSpeed = c.v;
  c.o.userData.suspension.lastLateral = 0;
  c.hit = 1.2;
  placeCar(c.o, c.s, c.d);
  if (c === human) {
    view(0, true);
    message(manual ? 'Возврат на трассу' : 'Машина возвращена на трассу');
  }
}
function pilot(c, dt) {
  const spec = c.spec,
    off = Math.abs(c.d) > 7.3,
    cur = sample(c.s);
  const throttle = throttleOn(),
    brake = brakeOn(),
    slide = handbrakeOn();
  c.gas = mix(c.gas, throttle ? 1 : 0, 1 - Math.exp(-dt * (throttle ? 13 : 19)));
  c.brake = mix(c.brake, brake ? 1 : 0, 1 - Math.exp(-dt * (brake ? 19 : 31)));
  const extra = rushDrive(c, dt, throttle && !slide && !off && !brake);
  const steer = steerValue();
  c.steer = mix(c.steer, steer, 1 - Math.exp(-(steer ? 4.7 : 8.2) * dt));
  const pool = standingWater(c);
  const roll = 0.48 + pool * 3.4 + (off ? 3.5 + c.v * 0.12 : 0);
  // Rolling resistance, air drag and a decreasing torque curve meet at the rated top speed.
  const fraction = c.v / spec.max,
    drive = spec.acc * (1 - 0.64 * fraction * fraction);
  const drag = (spec.acc * 0.36 - 0.48) * fraction * fraction;
  const request =
    drive * c.gas + extra - c.brake * 23 * (spec.brakes || 1) * (1 - 0.39 * pool) - (slide ? 11 : 0);
  const transmitForce = transmit(c, dt, request, slide, off, pool);
  c.v = clamp(
    c.v + (transmitForce - drag - roll - cur.grade * 6) * dt,
    0,
    rush.active ? spec.max + 11 : Math.max(spec.max, c.v - dt * 6),
  );
  if (activity === 'learn' && course.index < 3) c.v = Math.min(c.v, 22);
  // Heading relative to the centreline. Tyre grip and yaw damping relax separately during a slide.
  const yawRate =
    ((-c.steer * Math.min(c.v * 0.095, 1.04)) / (1 + c.v * 0.014)) * spec.grip * (slide ? 1.62 : 1);
  const roadYaw = cur.bend * c.v,
    align = (slide ? 1.02 : 2.35) * spec.grip;
  c.turn = clamp(c.turn + (yawRate - roadYaw * 0.52 - align * c.turn) * dt, -0.84, 0.84);
  peakSpeed = Math.max(peakSpeed, c.v * 3.6);
  const grip = (off ? 3.2 : slide ? 1.95 : 7.8) * spec.grip * (1 - 0.22 * wetAt(c.s) - 0.41 * pool);
  lateralTires(c, dt, grip, slide);
  c.d += c.sideV * dt;
  c.off = off ? c.off + dt : 0;
  c.o.userData.red.emissiveIntensity = brake || slide ? 3 : 0.6;
  if (Math.abs(c.d) > 13.5 || c.off > 3.1) recover(c, false);
}
function cpu(c, i, dt) {
  if (elapsed < c.reaction) return;
  const launch = T.MathUtils.smoothstep(c.s, 38, 102);
  const spec = models[c.index],
    look = sample(c.s + 15 + c.v * 0.39),
    bend = Math.abs(look.bend);
  const intent = rivalIntent(c, dt, look, launch);
  const factor = [0.98, 1.19, 1.29][raceDifficulty],
    commit = [0.94, 1.04, 1.085][raceDifficulty];
  let target = Math.min(
    spec.max,
    ((58 * c.pace + Math.sin(c.s * 0.007 + i) * 2.6) * factor) / (1 + (bend * 11.7) / commit),
  );
  target = mix(target, Math.min(target, intent.limit), launch * 0.2);
  const apex = intent.offset;
  let lane = c.base + apex + Math.sin(c.s * 0.014 + i) * 0.47;
  c.passHold = Math.max(0, c.passHold - dt);
  if (c.passHold > 0) lane = c.passLane;
  if (launch > 0.6)
    for (const other of cars) {
      if (other === c || other.finish !== null) continue;
      const ds = other.s - c.s,
        gap = ds - Math.round(ds / length) * length;
      if (
        gap <= 0 ||
        gap > 10 + c.v * 0.32 * intent.space ||
        Math.abs(other.d - lane) > 2.4 ||
        c.v < other.v - 0.1 ||
        c.passHold > 0
      )
        continue;
      const expected = other.d + clamp(other.sideV * 0.33, -1.15, 1.15),
        left = expected - 2.85,
        right = expected + 2.85;
      const free = (d) =>
        Math.abs(d) < 6.25 &&
        !cars.some(
          (o) =>
            o !== c &&
            o !== other &&
            Math.abs(o.s - c.s + (o.v - c.v) * 0.55) < 12 &&
            Math.abs(o.d + o.sideV * 0.25 - d) < 2.48,
        );
      const fav = other.d > c.d ? left : right,
        alt = fav === left ? right : left;
      const next = free(fav) ? fav : free(alt) ? alt : lane;
      if (next !== lane) {
        lane = next;
        c.passLane = next;
        c.passHold = 0.85 + Math.min(0.7, c.v * 0.009);
      }
    }
  // Estimate usable space before passing, including relative motion around the lap seam.
  let aim = mix(c.base, clamp(lane, -5.7, 5.7), launch);
  for (const other of cars) {
    if (other === c || other.finish !== null) continue;
    const ds = other.s - c.s,
      gap = ds - Math.round(ds / length) * length;
    const closing = c.v - other.v;
    const lateral = other.d - c.d;
    if (Math.abs(lateral) > 1.4 && (Math.abs(gap) < 6.2 || Math.abs(gap - closing * 0.4) < 6.2)) {
      if (lateral > 0) aim = Math.min(aim, other.d - 2.82);
      if (lateral < 0) aim = Math.max(aim, other.d + 2.82);
    }
    if (gap > 0 && gap < 36 && Math.abs(lateral) < 2.43) {
      const clearance = gap - 2.2 * (c.o.scale.z + other.o.scale.z) - 1.2;
      if (clearance < 1 + Math.max(0, closing) * 0.35 * intent.space + Math.max(0, closing) ** 2 / 29)
        target = Math.min(target, Math.max(0, other.v + clearance * 0.72));
    }
  }
  const boost = rivalBurst(c, dt, bend, target, launch);
  target = Math.min(spec.max + (boost ? 11 : 0), target + boost);
  c.v += clamp(
    target * (1 - 0.07 * standingWater(c)) - c.v,
    -(17 + raceDifficulty * 1.4) * dt,
    mix(12.4, (10 + spec.acc * 0.21) * c.pace, launch) * (0.9 + raceDifficulty * 0.065) * dt + boost * dt,
  );
  c.sideV = mix(
    c.sideV,
    clamp((clamp(aim, -6.15, 6.15) - c.d) * 1.85, -5.6, 5.6),
    1 - Math.exp(-5.4 * (1 - 0.44 * standingWater(c)) * dt),
  );
  c.d += c.sideV * dt;
  c.turn = -Math.atan2(c.sideV, Math.max(12, c.v));
  c.o.userData.red.emissiveIntensity = c.v > target + 1.6 ? 2.75 : 0.6;
  if (Math.abs(c.d) > 8.3) recover(c, false);
}
function collisions() {
  // Apply the impact once, then keep resolving overlap while the bodies are in contact.
  for (let iteration = 0; iteration < 3; iteration++) {
    for (let i = 0; i < cars.length; i++)
      for (let j = i + 1; j < cars.length; j++) {
        const a = cars[i],
          b = cars[j];
        if (a.finish !== null || b.finish !== null) continue;
        const ds = a.s - b.s - Math.round((a.s - b.s) / length) * length,
          dd = a.d - b.d;
        if (Math.abs(ds) > 5.5 || Math.abs(dd) > 4.8) continue;
        const longExtent = 2.2 * (a.o.scale.z + b.o.scale.z);
        if (Math.abs(ds) >= longExtent) continue;
        const normal = dd >= 0 ? 1 : -1;
        const width =
          1.055 * (a.spec.w + b.spec.w) + 0.78 * (Math.abs(Math.sin(a.turn)) + Math.abs(Math.sin(b.turn)));
        const corner = clamp((Math.abs(ds) / longExtent - 0.8) * 5, 0, 1);
        const overlap = width - 0.3 * corner - Math.abs(dd);
        if (overlap <= 0) continue;
        const rear = ds < 0 ? a : b,
          lead = ds < 0 ? b : a;
        if (a.hit <= 0 && b.hit <= 0) {
          const impulse = Math.max(0, rear.v - lead.v) * 0.55;
          const total = carMass[rear.index] + carMass[lead.index];
          rear.v = Math.max(0, rear.v - (impulse * 2 * carMass[lead.index]) / total - 1.6);
          lead.v = Math.min(lead.spec.max, lead.v + (impulse * 0.5 * carMass[rear.index]) / total);
          a.hit = b.hit = 0.45;
          const kick = clamp(impulse * 0.012 + 0.022, 0.022, 0.18) * normal;
          a.o.userData.suspension.rollV += kick;
          b.o.userData.suspension.rollV -= kick;
          rear.o.userData.suspension.pitchV += Math.min(0.2, impulse * 0.016);
          lead.o.userData.suspension.pitchV -= Math.min(0.12, impulse * 0.011);
          if (a === human || b === human) {
            impact(impulse);
            scrape.burst(a === human ? -normal : normal);
            message('Контакт', 0.65);
          }
        }
        const push = normal * (overlap + 0.012);
        const ratio = carMass[b.index] / (carMass[a.index] + carMass[b.index]);
        a.d += push * ratio;
        b.d -= push * (1 - ratio);
        const closing = (b.sideV - a.sideV) * normal;
        if (closing > 0) {
          a.sideV += normal * closing * 1.04 * ratio;
          b.sideV -= normal * closing * 1.04 * (1 - ratio);
        }
        guard(a);
        guard(b);
      }
  }
}
function guard(c) {
  const barrier =
    covered(c.s) || rails[c.d > 0 ? 1 : 0][Math.floor(((((c.s % length) + length) % length) * N) / length)];
  if (!barrier || Math.abs(c.d) < 7.52 || (!covered(c.s) && Math.abs(c.d) > 9.7)) return;
  if (c.hit <= 0) {
    c.v = Math.max(0, c.v * 0.81 - 1.6);
    if (c === human) {
      impact(c.v * 0.22);
      scrape.burst(Math.sign(c.d));
      message('Касание отбойника', 0.85);
    }
  }
  c.d = Math.sign(c.d) * 7.48;
  c.sideV = -c.sideV * 0.19;
  c.turn *= 0.45;
  c.hit = Math.max(c.hit, 0.65);
}
function gate(c, prev, dt) {
  if (c !== human) return;
  const next = ((checkpoint + 1) * length) / 4;
  if (c.s < next) return;
  if (Math.abs(c.d) > 7.55) {
    c.s = next - 5;
    recover(c, false);
    message('Пропущены ворота · повторите проезд');
    return;
  }
  const crossing = elapsed - dt + dt * clamp((next - prev) / Math.max(0.0001, c.s - prev), 0, 1);
  checkpoint++;
  lastSector = crossing - sectorStart;
  sectors.push(lastSector);
  sectorStart = crossing;
  if (checkpoint === 4) lastLap = crossing;
  if (checkpoint > 4) {
    const delta = lastSector - sectors[checkpoint - 5];
    el('splitDelta').textContent =
      'С' + (checkpoint - 4) + '   ' + (delta < 0 ? '−' : '+') + Math.abs(delta).toFixed(2) + ' с';
    el('splitDelta').className = delta <= 0 ? 'faster' : 'slower';
  }
  if (checkpoint < 8) {
    tone(600, 0.08);
    message(
      checkpoint === 4
        ? 'Последний круг · ' + fmt(lastLap)
        : 'Сектор ' + (((checkpoint - 1) % 4) + 1) + ' · ' + fmt(lastSector),
      1.85,
    );
  }
}
function rollPastLine(c, dt) {
  c.runoutTime += dt;
  c.v = Math.max(0, c.v - 7.5 * dt);
  c.runout += c.v * dt;
  if (c.runoutTime > 4 && c !== human) c.o.visible = false;
}
function carPose(c, dt) {
  placeCar(c.o, c.s + c.runout, c.d, c.turn);
  suspensionStep(c, dt);
  for (const wheel of c.o.userData.wheels) {
    if (wheel.position.z > 0) {
      wheel.rotation.order = 'YXZ';
      wheel.rotation.y = c === human ? -c.steer * 0.32 : c.turn * 0.48;
    }
    wheel.rotation.x = c.wheels;
  }
  c.wheels += (c.v * dt) / c.o.userData.wheels[0].userData.rest;
}
function tick(dt) {
  if (modal) return;
  if (mode === 'count') {
    let old = Math.ceil(countdown);
    countdown -= dt;
    if (countdown <= 0) {
      mode = 'racing';
      message('Старт!', 1.1);
      startBeep(true);
    } else if (Math.ceil(countdown) < old) startBeep(false);
    return;
  }
  if (mode !== 'racing') return;
  elapsed += dt;
  if (skyMode() === 5) precipitationAt(elapsed);
  for (let i = 0; i < cars.length; i++) {
    let c = cars[i];
    if (c.finish !== null) {
      rollPastLine(c, dt);
      continue;
    }
    const prev = c.s;
    if (c === human) pilot(c, dt);
    else cpu(c, c.gridSlot, dt);
    c.s += Math.cos(c.turn) * c.v * dt;
    c.hit = Math.max(0, c.hit - dt);
    guard(c);
    if (activity === 'learn') {
      if (c.s > length) c.s -= length;
    } else if (!specialDrive() && activity !== 'out') gate(c, prev, dt);
    if (c === human && !activity) dataLogger.sampleSpeed(prev, dt);
    if (activity !== 'out' && c.s >= length * laps) {
      c.finish = elapsed - dt + (dt * (length * laps - prev)) / Math.max(0.00001, c.s - prev);
      c.s = length * laps;
    }
  }
  collisions();
  scrape.tick(dt);
  rushCheck();
  for (const c of cars) carPose(c, dt);
  if (elapsed > noticeUntil) el('notice').textContent = '';
  if (!activity) recordFrame();
  traceFrame();
  dustStep(dt);
  if (activity === 'out') knockoutTick();
  else if (specialDrive()) driveTick(dt);
  else if (activity) courseTick(dt);
  else if (human.finish !== null) finish();
}
function order() {
  return [...cars].sort((a, b) =>
    a.finish !== null && b.finish !== null
      ? a.finish - b.finish
      : a.finish !== null
        ? -1
        : b.finish !== null
          ? 1
          : b.s - a.s,
  );
}
const aim = new T.Vector3(),
  eye = new T.Vector3(),
  focus = new T.Vector3(),
  previousCarPosition = new T.Vector3();
function view(dt, snap = false) {
  if (!human) return;
  const a = sample(human.s + human.runout),
    p = human.o.position;
  let yaw = inStudio() ? 0 : a.yaw;
  if (mode === 'garage') {
    orbit += dt * 0.1;
    const phi = yaw - 2.27 + inspection.yaw + 0.06 * Math.sin(orbit);
    eye.set(
      p.x + Math.sin(phi) * inspection.zoom,
      p.y + inspection.tilt,
      p.z + Math.cos(phi) * inspection.zoom,
    );
    const dir = eye.clone().sub(p).normalize();
    focus.set(p.x - dir.z * inspection.zoom * 0.235, p.y + 0.81, p.z + dir.x * inspection.zoom * 0.235);
    camera.fov = 43;
  } else if (prefs.camera === 3 && mode !== 'result') {
    const o = human.o;
    const eyeHeight = prepareBody(human.index).height * 0.65 + 0.286;
    eye.set(0.31, eyeHeight, 0.28).applyQuaternion(o.quaternion).add(p);
    const target = at(human.s + 23, human.d - 0.31);
    focus.set(target.x, target.y + eyeHeight + 0.2, target.z);
    focus.x += Math.cos(yaw) * human.turn * 16;
    focus.z -= Math.sin(yaw) * human.turn * 16;
    camera.fov = mix(camera.fov, 66 + human.v * 0.065 + rush.glow * 4, snap ? 1 : 1 - Math.exp(-dt * 5));
  } else if (prefs.camera === 2 && mode !== 'result') {
    const nose = new T.Vector3(0, 1.31, 0.81).applyQuaternion(human.o.quaternion);
    eye.copy(p).add(nose);
    const target = at(human.s + 23, human.d * 0.85);
    focus.set(target.x, target.y + 1.02, target.z);
    focus.x -= Math.cos(yaw) * human.turn * 9;
    focus.z += Math.sin(yaw) * human.turn * 9;
    camera.fov = mix(camera.fov, 68 + human.v * 0.12 + rush.glow * 6, snap ? 1 : 1 - Math.exp(-4 * dt));
  } else {
    const near = prefs.camera === 1,
      dist = (near ? 5.3 : 7.28) + human.v * 0.006 + rush.glow * 0.48,
      look = at(human.s + human.runout + 5 + human.v * 0.09, human.d * 0.78);
    eye.set(
      p.x - Math.sin(yaw + human.turn * 0.21) * dist,
      p.y + (near ? 1.77 : 2.57) - a.grade * dist + 0.26 * (1 - T.MathUtils.smoothstep(human.v, 0, 20)),
      p.z - Math.cos(yaw + human.turn * 0.21) * dist,
    );
    focus.set(look.x, look.y + (near ? 1.24 : 1.04), look.z);
    camera.fov = mix(
      camera.fov,
      (near ? 58 : 51) + human.v * 0.135 + (mode === 'racing' ? rush.glow * 6 : 0),
      snap ? 1 : 1 - Math.exp(-4 * dt),
    );
  }
  if (!snap && mode !== 'garage') {
    camera.position.sub(previousCarPosition).add(p);
    aim.sub(previousCarPosition).add(p);
  }
  previousCarPosition.copy(p);
  const backwards = keys.has('KeyV') && mode === 'racing';
  if (backwards) {
    eye.set(p.x + Math.sin(yaw) * 6.8, p.y + 2.35 + a.grade * 6.8, p.z + Math.cos(yaw) * 6.8);
    focus.set(p.x - Math.sin(yaw) * 4, p.y + 0.95, p.z - Math.cos(yaw) * 4);
  }
  const k = snap || backwards !== view.backwards ? 1 : 1 - Math.exp(-9 * dt);
  view.backwards = backwards;
  camera.position.lerp(eye, prefs.camera >= 2 && mode === 'racing' ? 1 : k);
  aim.lerp(focus, k);
  camera.lookAt(aim);
  suspensionCamera();
  camera.updateProjectionMatrix();
  updateSunClock();
  sunAt(p);
}
function makeMap() {
  const canvas = el('map'),
    ctx = canvas.getContext('2d');
  canvas.width = 660;
  canvas.height = 480;
  ctx.scale(3, 3);
  const background = document.createElement('canvas');
  background.width = 660;
  background.height = 480;
  const base = background.getContext('2d');
  base.scale(3, 3);
  const xs = path.map((p) => p.x),
    zs = path.map((p) => p.z),
    x0 = Math.min(...xs),
    x1 = Math.max(...xs),
    z0 = Math.min(...zs),
    z1 = Math.max(...zs);
  const scale = Math.min(180 / (x1 - x0), 125 / (z1 - z0));
  function xy(p) {
    return [110 - (p.x - (x0 + x1) / 2) * scale, 80 - (p.z - (z0 + z1) / 2) * scale];
  }
  const circuit = new Path2D();
  path.forEach((p, i) => {
    const a = xy(p);
    if (i) circuit.lineTo(...a);
    else circuit.moveTo(...a);
  });
  circuit.closePath();
  base.lineJoin = 'round';
  base.strokeStyle = '#071320c9';
  base.lineWidth = 10;
  base.stroke(circuit);
  base.strokeStyle = '#d3e2e4';
  base.lineWidth = 4.2;
  base.stroke(circuit);
  for (let i = 1; i < 4; i++) {
    const a = xy(path[(i * N) / 4]);
    base.fillStyle = '#182a3e';
    base.beginPath();
    base.arc(...a, 4.6, 0, TAU);
    base.fill();
    base.fillStyle = 'white';
    base.font = 'bold 6px Arial';
    base.textAlign = 'center';
    base.fillText(i, a[0], a[1] + 2.1);
  }
  const [sx, sy] = xy(path[0]);
  for (let i = 0; i < 4; i++)
    for (let j = 0; j < 3; j++) {
      base.fillStyle = (i + j) % 2 ? 'white' : '#192536';
      base.fillRect(sx - 5 + i * 2.7, sy - 4 + j * 2.7, 2.8, 2.8);
    }
  return () => {
    ctx.clearRect(0, 0, 220, 160);
    ctx.drawImage(background, 0, 0, 220, 160);
    const ahead = new Path2D();
    for (let ds = 0; ds <= 105; ds += 3) {
      const q = xy(sample(human.s + ds));
      if (ds) ahead.lineTo(...q);
      else ahead.moveTo(...q);
    }
    ctx.strokeStyle = '#d2ff40';
    ctx.lineWidth = 4.2;
    ctx.stroke(ahead);
    if (activity === 'slalom') {
      for (let i = course.index; i < course.gates.length; i++) {
        const g = course.gates[i];
        ctx.beginPath();
        ctx.arc(...xy(g.object.position), i === course.index ? 5 : 3, 0, TAU);
        ctx.fillStyle = i === course.index ? '#d2ff40' : '#62eaff';
        ctx.fill();
        ctx.strokeStyle = '#071320';
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }
    }
    for (const c of cars) {
      if (c === human || c.finish !== null) continue;
      ctx.beginPath();
      ctx.arc(...xy(c.o.position), 3.1, 0, TAU);
      ctx.fillStyle = '#ff4466';
      ctx.fill();
      ctx.strokeStyle = '#2d1828';
      ctx.lineWidth = 0.9;
      ctx.stroke();
    }
    ctx.save();
    ctx.translate(...xy(human.o.position));
    ctx.rotate(-human.o.rotation.y);
    ctx.beginPath();
    ctx.moveTo(0, -8);
    ctx.lineTo(5, 5);
    ctx.lineTo(0, 3);
    ctx.lineTo(-5, 5);
    ctx.closePath();
    ctx.strokeStyle = '#0a1f2c';
    ctx.lineWidth = 2.3;
    ctx.stroke();
    ctx.fillStyle = 'white';
    ctx.fill();
    ctx.restore();
  };
}
let paintMap = null;
function minimap() {
  if (!paintMap) paintMap = makeMap();
  paintMap();
}
function hud() {
  rushHud();
  signalLights.forEach((m, i) =>
    m.color.set(
      mode === 'count'
        ? i <= 3 - Math.ceil(countdown)
          ? 0xff5135
          : 0x493d32
        : elapsed < 1.6
          ? 0x64ffab
          : 0x493d32,
    ),
  );
  el('sectorBar').style.setProperty(
    '--progress',
    clamp(((Math.max(0, human.s) % length) / length) * 100, 0, 100) + '%',
  );

  el('time').textContent = fmt(elapsed);
  el('kmh').textContent = Math.round(human.v * 3.6);
  instrumentFrame();
  el('lap').textContent = 'КРУГ ' + clamp(1 + Math.floor(human.s / length), 1, laps) + ' / ' + laps;
  el('rankTitle').textContent = trial ? 'РЕКОРД' : 'ПОЗИЦИЯ';
  el('rank').textContent = trial
    ? prefs.records[raceCategory]
      ? fmt(prefs.records[raceCategory])
      : '—'
    : order().indexOf(human) + 1 + ' / 6';
  el('count').textContent = mode === 'count' ? Math.ceil(countdown) : '';
  const goal = el('stormGoal');
  goal.hidden = skyMode() !== 3;
  if (!goal.hidden) {
    const sliding = standingWater(human) > 0.18;
    goal.className = sliding ? 'slip' : '';
    goal.textContent = sliding
      ? 'ВОДА ПОД КОЛЁСАМИ'
      : trial
        ? 'ЛИВЕНЬ'
        : returns
          ? 'ЛИВЕНЬ · БОНУС УПУЩЕН'
          : order().indexOf(human) < 3
            ? 'ПОДИУМ · УДЕРЖИ +60 ОП'
            : 'ТОП-3 БЕЗ ВОЗВРАТА · +60 ОП';
  }
  if (skyMode() === 5) weatherNotice();
  if (activity === 'out') knockoutHud();
  else if (specialDrive()) driveHud();
  else if (activity) activityHud();
  if (careerStep >= 0) {
    const met = itinerary[careerStep][2](order().indexOf(human) + 1);
    el('leg').textContent =
      'ЭТАП ' +
      (careerStep + 1) +
      ' · ' +
      itinerary[careerStep][1] +
      (met && [0, 3, 7, 10].includes(careerStep) ? ' ✓' : '');
  }
  minimap();
}
let menuOrigin = null;
function panel(title, content, id) {
  if (!modal && mode === 'garage')
    menuOrigin = el('hub').contains(document.activeElement) ? document.activeElement : null;
  modal = id;
  el('garage').inert = true;
  el('hud').inert = true;
  clearInput();
  el('veil').dataset.panel = id;
  el('dialogTitle').textContent = title;
  el('pauseInfo').hidden = id !== 'pause';
  if (id === 'pause')
    el('pauseInfo').textContent = route.name + '   /   ' + models[prefs.car].name + '   /   ' + fmt(elapsed);
  el('dialogBody').replaceChildren(...content);
  el('veil').hidden = false;
  (
    el('dialogBody').querySelector('.routeOption.primary') ||
    el('dialogBody').querySelector('button,select,input')
  )?.focus({ preventScroll: true });
  el('dialogTitle').closest('.panel').scrollTop = 0;
  audioFrame();
}
function button(text, fn, primary = false) {
  let b = document.createElement('button');
  b.textContent = text;
  b.className = primary ? 'primary' : 'outline';
  b.onclick = fn;
  return b;
}
function para(text) {
  let p = document.createElement('p');
  p.textContent = text;
  return p;
}
function closePanel() {
  el('garage').inert = !startup.ready;
  el('hud').inert = false;
  modal = '';
  el('veil').hidden = true;
  clearInput();
  last = performance.now();
  accumulator = 0;
  if (mode === 'garage') {
    showBest();
    (menuOrigin?.offsetWidth ? menuOrigin : el('start')).focus({ preventScroll: true });
  } else document.activeElement?.blur();
}
function pause() {
  if (mode !== 'racing' && mode !== 'count') return;
  panel(
    'Пауза',
    [
      button('Продолжить', closePanel, true),
      button('Начать заново', startRace),
      button('Настройки', settings),
      button('Фоторежим', enterStill),
      button('В главное меню', () => garage()),
    ],
    'pause',
  );
}
function settings() {
  const back = mode === 'garage' ? closePanel : pause;
  function field(key, title, choices) {
    let w = document.createElement('div'),
      lab = document.createElement('label'),
      ctl = document.createElement(choices ? 'select' : 'input');
    w.className = 'field';
    lab.htmlFor = ctl.id = 'pref-' + key;
    lab.textContent = title;
    if (choices) choices.forEach((s, i) => ctl.add(new Option(s, i)));
    else {
      ctl.type = 'range';
      ctl.min = key === 'scale' ? 50 : 0;
      ctl.max = key === 'scale' ? 135 : 100;
      if (key === 'scale' || key === 'motion') {
        ctl.step = 5;
        ctl.onchange = () => {
          if (key === 'scale') resize();
        };
      }
    }
    if (key === 'quality') {
      ctl.add(new Option('Высокая', 3), 2);
      ctl.value = prefs.quality === 2 && prefs.balanced ? 3 : prefs.quality;
    } else ctl.value = prefs[key];
    if (key === 'motion' && (prefs.quality !== 2 || !optics)) {
      ctl.disabled = true;
      w.style.opacity = '.56';
    }
    if (!choices) lab.textContent = title + '  ·  ' + prefs[key] + '%';
    ctl.oninput = () => {
      prefs[key] = Number(ctl.value);
      if (key === 'quality') {
        prefs.balanced = Number(prefs.quality === 3);
        if (prefs.balanced) prefs.quality = 2;
      }
      if (key === 'adaptive' || key === 'quality') renderBudget.reset();
      save();
      if (!choices) lab.textContent = title + '  ·  ' + prefs[key] + '%';
      if (key === 'fps') el('fpsMeter').hidden = !prefs.fps;
      if (key === 'quality') {
        const motion = el('pref-motion');
        motion.disabled = prefs.quality !== 2 || !optics;
        motion.closest('.field').style.opacity = motion.disabled ? '.56' : '1';
      }
      if (key === 'compact') el('hud').classList.toggle('compact', !!prefs.compact);
      if (key === 'quality' || key === 'adaptive') resize();
      if (key === 'guide') guideVisibility();
      if (key === 'controls') {
        clearInput();
        controlHints();
      }
      if (key === 'music') {
        lab.textContent = title + '  ·  ' + prefs.music + '%';
        if (prefs.music > 0 && !prefs.musicOn) toggleMusic();
      }
      if (key === 'volume' || key === 'music') radioVolume();
      if (key === 'volume') {
        lab.textContent = title + '  ·  ' + prefs.volume + '%';
        audioStart();
        tone(525, 0.07);
      }
      if (key === 'camera' && mode !== 'garage') view(0, true);
    };
    w.append(lab, ctl);
    return w;
  }
  panel(
    'Настройки',
    [
      field('volume', 'Общая громкость'),
      field('music', 'Музыка'),
      field('engines', 'Двигатели'),
      field('spatial', 'Звук соперников', ['Стерео', 'Объёмный · наушники']),
      field('quality', 'Графика', ['Низкая', 'Средняя', 'Ультра']),
      field('scale', 'Масштаб рендера'),
      field('adaptive', 'Автомасштаб · цель', ['Выкл.', '60 кадр/с', '90 кадр/с', '120 кадр/с']),
      field('motion', 'Размытие · Высокая и Ультра'),
      field('fps', 'Частота кадров', ['Скрыть', 'Показать']),
      ...(inCup
        ? [para('Сложность кубка · ' + ['Туризм', 'Спорт', 'Эксперт'][raceDifficulty])]
        : [
            field('difficulty', mode === 'garage' ? 'Соперники' : 'Следующий заезд', [
              'Туризм',
              'Спорт',
              'Эксперт',
            ]),
          ]),
      field('camera', 'Камера', ['Дальняя', 'Ближняя', 'С капота', 'Из салона']),
      field('sport', 'Помощь на пределе сцепления', ['АБС и антибукс', 'Спорт · без помощи']),
      field('telemetry', 'Нагрузка на колёса · T', ['Выкл.', 'Вкл.']),
      field('mirror', 'Зеркало заднего вида · B', ['Выкл.', 'Вкл.']),
      field('compact', 'Приборы', ['Полные', 'Компактные']),
      field('controls', 'Управление', ['Клавиатура', 'Мышь']),
      field('guide', 'Траектория', ['Выкл.', 'Вкл.']),
      para(
        'Газ — W, тормоз — S, руль — A и D или стрелки. Shift — форсаж, пробел — ручник. R — на трассу, C — камера, H — приборы, V — взгляд назад, B — зеркало, T — телеметрия. Esc — пауза и фоторежим.',
      ),
      button('Назад', back, true),
    ],
    'settings',
  );
}
let raceCategory, raceDifficulty;
let classificationClock = 0,
  resultRows = [],
  resultRefresh = 0;
function updateResults() {
  order().forEach((c, i) => {
    const row = resultRows[i];
    row.className = 'row' + (c === human ? ' mine' : '');
    row.firstChild.textContent = i + 1 + '.  ' + c.name;
    row.lastChild.textContent =
      c.finish === null ? 'На трассе · ' + Math.floor((100 * c.s) / (length * laps)) + '%' : fmt(c.finish);
  });
}
function finish() {
  mode = 'result';
  classificationClock = elapsed;
  resultRefresh = 0;
  const place = order().indexOf(human) + 1,
    k = raceCategory,
    old = prefs.records[k],
    record = !old || human.finish < old;
  if (record) {
    prefs.records[k] = human.finish;
    if (trial) save();
  }
  soundCue('finish');
  if (trial) {
    trialResult(record);
    return;
  }
  resultRows = cars.map(() => {
    const row = document.createElement('div');
    row.append(document.createElement('span'), document.createElement('span'));
    return row;
  });
  const earned = awardRace(place);
  const award = scoreRace(place);
  updateResults();
  panel(
    'Финиш · ' + place + ' место',
    [
      para(
        route.name +
          ' · ' +
          models[prefs.car].name +
          ' · ' +
          (record ? 'Новый рекорд' : 'Личный рекорд') +
          ' ' +
          fmt(prefs.records[k]),
      ),
      para('Круг 1  ·  ' + fmt(lastLap) + '　　 Круг 2  ·  ' + fmt(human.finish - lastLap)),
      line(earned, 'Баланс ' + credits(), true),
      para(award),
      sectorSummary(),
      ...resultRows,
      dataLogger.compare(),
      ...(careerStep >= 0
        ? [button(careerStep + 1 < itinerary.length ? 'Следующий этап' : 'Карта карьеры', nextStage, true)]
        : []),
      inCup ? button('Таблица чемпионата', cupResults, true) : button('Ещё заезд', startRace, careerStep < 0),
      replayButton(),
      button('В главное меню', () => garage()),
    ],
    'result',
  );
}
function resultTick(dt) {
  classificationClock += dt;
  let changed = false;
  for (let i = 0; i < cars.length; i++) {
    const c = cars[i];
    if (c.finish !== null) {
      if (c.runoutTime < 4) {
        rollPastLine(c, dt);
        carPose(c, dt);
      }
      continue;
    }
    const prev = c.s;
    cpu(c, i, dt);
    c.s += Math.cos(c.turn) * c.v * dt;
    c.hit = Math.max(0, c.hit - dt);
    guard(c);
    if (c.s >= length * laps) {
      c.finish = classificationClock - dt + (dt * (length * laps - prev)) / (c.s - prev);
      c.s = length * laps;
      changed = true;
    }
    carPose(c, dt);
  }
  collisions();
  resultRefresh += dt;
  if (resultRefresh > 0.25 || changed) {
    updateResults();
    resultRefresh = 0;
  }
}
el('start').onclick = startRace;
el('options').onclick = settings;

addEventListener('keydown', (e) => {
  if (modal === 'photo') {
    stillKeys(e);
    return;
  }
  if (modal === 'replay') {
    if (e.code === 'Escape') {
      e.preventDefault();
      endReplay();
    } else if (e.code === 'KeyJ' && !e.repeat) movieExport.toggle();
    else if (e.code === 'KeyP' && !e.repeat) saveReplayFrame();
    else if (e.code === 'KeyH' && !e.repeat) el('replay').hidden = !el('replay').hidden;
    else if (e.code === 'Space' && !e.target.matches('select')) {
      e.preventDefault();
      if (!e.repeat) togglePlayback();
    } else if (e.code === 'KeyC' && !e.repeat) {
      el('replayCam').selectedIndex = (el('replayCam').selectedIndex + 1) % 5;
    }
    return;
  }
  if (e.code === 'Tab' && modal) {
    const controls = [...el('dialogBody').querySelectorAll('button,select,input')];
    const edge = e.shiftKey ? controls[0] : controls.at(-1);
    if (document.activeElement === edge) {
      e.preventDefault();
      (e.shiftKey ? controls.at(-1) : controls[0]).focus();
    }
    return;
  }
  if (e.code === 'Escape' && !e.repeat) {
    if (mode === 'garage' && !modal && !el('showroom').hidden) {
      garage();
      return;
    }
    if (mode === 'loading') {
      garage();
      return;
    }
    if (modal === 'activityResult') {
      garage();
    } else if (modal === 'club') {
      closePanel();
    } else if (modal === 'settings') {
      mode === 'garage' ? closePanel() : pause();
    } else if (modal === 'pause') closePanel();
    else if (!modal) pause();
    return;
  }
  if (modal || mode === 'garage' || mode === 'result') return;
  if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault();
  keys.add(e.code);
  if (!e.repeat && mode === 'racing') {
    if (e.code === 'KeyT') {
      prefs.telemetry = 1 - prefs.telemetry;
      save();
    }
    if (e.code === 'KeyB') {
      prefs.mirror = 1 - prefs.mirror;
      message(prefs.mirror ? 'Зеркало включено' : 'Зеркало выключено', 0.82);
      save();
    }
    if (e.code === 'KeyH') {
      prefs.compact = 1 - prefs.compact;
      el('hud').classList.toggle('compact', !!prefs.compact);
      save();
    }
    if (e.code === 'KeyR') recover(human, true);
    if (e.code === 'KeyC') {
      prefs.camera = (prefs.camera + 1) % 4;
      save();
      view(0, true);
      message(['Дальняя камера', 'Ближняя камера', 'Камера с капота', 'Из салона'][prefs.camera]);
    }
  }
});
addEventListener('keyup', (e) => keys.delete(e.code));
function loseFocus() {
  clearInput();
  if (!modal) pause();
}
addEventListener('blur', loseFocus);
document.addEventListener('visibilitychange', () => {
  if (document.hidden) loseFocus();
});
let fpsStart = 0,
  framesShown = 0;
function frame(t) {
  renderBudget.update(t);
  const meter = el('fpsMeter');
  meter.hidden = !prefs.fps || !['racing', 'count'].includes(mode);
  if (!meter.hidden && !modal) {
    framesShown++;
    if (t - fpsStart > 0.65e3) {
      meter.textContent = fpsStart
        ? Math.round((framesShown * 1000) / (t - fpsStart)) +
          ' кадр/с' +
          (prefs.adaptive ? ' · ' + Math.round(renderBudget.factor * 100) + '%' : '')
        : '…';
      fpsStart = t;
      framesShown = 0;
    }
  } else {
    fpsStart = 0;
    framesShown = 0;
  }
  let dt = clamp((t - last) / 1000, 0, 0.12);
  last = t;
  if (dialOpen) {
    if (modal || !['garage', 'racing'].includes(mode)) closeDial(false);
    else if (mode === 'racing') dt *= 0.14;
  }
  if (mode === 'garage' && el('showroom').hidden && startup.ready && !startup.assets) {
    showroomCard(t);
    radioVolume();
    audioFrame();
    requestAnimationFrame(frame);
    return;
  }
  if (mode === 'loading') {
    if (!document.hidden && t >= loadEnd && !startup.assets) greenSequence();
  } else if (modal === 'photo') stillView();
  else if (modal === 'replay') {
    playFrame(dt);
    dt = playingFilm ? dt * Number(el('replayRate').value) : 0;
  } else if (!modal || modal === 'result') {
    accumulator += dt;
    while (accumulator >= 1 / 90) {
      if (mode === 'result') resultTick(1 / 90);
      else tick(1 / 90);
      accumulator -= 1 / 90;
    }
    view(dt);
    if (mode !== 'garage' && mode !== 'result') hud();
  }
  radioVolume();
  audioFrame();
  dust.visible = mode === 'racing';
  if (!modal) for (const rotor of rotors) rotor.rotation.z += dt * 0.42;
  if (waterSurface && !modal) waterSurface.material.uniforms.clock.value += dt;
  if (!inStudio()) {
    frameWeather();
    rainCoat.value = weatherFront.wetness.value;
    stormFrame(dt);
  }
  if (!modal || modal === 'replay') breezeTime.value += dt;
  if (jovian()) animateKeys();
  if (!inStudio()) weatherFrame(dt);
  gantryFrame();
  metroFrame();
  scrape.render();
  rushFrame();
  engineVisuals();
  brakingAdvice();
  dataLogger.pace();
  vehicleLOD();
  streetLighting();
  lightPavement();
  if (inStudio()) studioFrame();
  else {
    showroomReflection();
    liveReflections();
    reflectedVehicles();
  }
  renderGame();
  cabin();
  cabinMirror(t);
  drawWheels();
  captureStill();
  startup.complete();
  requestAnimationFrame(frame);
}
el('setup').onclick = tuning;
el('raceType').onclick = modePicker;
initSeason();
initTour();
initHub();
initRadio();
initActivities();
knockoutInit();
resize();
garage(true);
requestAnimationFrame(frame);
