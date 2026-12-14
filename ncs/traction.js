'use strict';
// Approximate corner weights from wheelbase, centre-of-mass height and the previous
// force sample. Loads are fractions of the full car weight, in FL, FR, RL, RR order.
const axleBalance = [0.46, 0.57, 0.42, 0.52, 0.45, 0.54, 0.43, 0.58, 0.45];
const centerHeight = [0.47, 0.56, 0.39, 0.51, 0.44, 0.53, 0.42, 0.56, 0.4];
const carMass = [1490, 1260, 1140, 1550, 1410, 1480, 1280, 1760, 1190];
function tireState(c) {
  if (c.tires) return c.tires;
  return (c.tires = {
    ax: 0,
    ay: 0,
    slip: 0,
    use: 0,
    front: 0.5,
    loads: [0.25, 0.25, 0.25, 0.25],
    abs: false,
    tc: false,
    wet: 0,
    rough: 0,
    grip: 1,
    available: 1,
  });
}
function loadWheels(c, dt, ax, ay) {
  const rig = c.o.userData.suspension,
    t = tireState(c);
  const a = 1 - Math.exp(-dt * 12.7);
  t.ax = mix(t.ax, clamp(ax, -25, 19), a);
  t.ay = mix(t.ay, clamp(ay, -26, 26), a);
  const h = centerHeight[c.index];
  t.front = clamp(axleBalance[c.index] - (t.ax * h) / (rig.wheelbase * 15.3), 0.2, 0.78);
  const left = 0.5 + clamp((t.ay * h) / (rig.trackWidth * 20.8), -0.42, 0.42);
  t.loads[0] = left * t.front;
  t.loads[1] = (1 - left) * t.front;
  t.loads[2] = left * (1 - t.front);
  t.loads[3] = (1 - left) * (1 - t.front);
}
function wheelTravel(c, dt, rough) {
  const t = tireState(c),
    rig = c.o.userData.suspension;
  let heave = 0;
  for (const w of c.o.userData.wheels) {
    const u = w.userData;
    const dist = c.s + c.runout + w.position.z;
    const lane = c.d - w.position.x;
    const edge = T.MathUtils.smoothstep(Math.abs(lane), 6.95, 7.37);
    const rumble = (1 - T.MathUtils.smoothstep(Math.abs(Math.abs(lane) - 7.37), 0.19, 0.47)) * 0.023;
    // Left and right wheels sample different patches. The rear axle repeats the same
    // profile a wheelbase later, even at a varying vehicle speed.
    const texture =
      Math.sin(dist * 1.72 + lane * 0.31) +
      0.33 * Math.sin(dist * 3.13 - lane * 3.7) +
      0.21 * Math.sin(dist * 6.66);
    const height = texture * (0.0028 + edge * 0.021) + rumble * (0.6 + 0.4 * Math.sin(dist * 4.2));
    const k = (w.position.z > 0 ? 0 : 2) + (w.position.x > 0 ? 0 : 1);
    const compression = (t.loads[k] - 0.25) * 0.023;
    spring(u, 'deflect', clamp(height - compression, -0.043, 0.05), dt, rough ? 36 : 48, 0.76);
    w.position.y = u.rest + u.deflect;
    u.caliper.position.y = w.position.y;
    heave += u.deflect;
  }
  return 0.25 * heave;
}
// Combined braking and cornering via a friction ellipse. Arcade assistance keeps
// some steering authority near the limit. The sport profile requires countersteer.
function transmit(c, dt, request, slide, off, pool) {
  const t = tireState(c),
    wet = wetAt(c.s);
  const dryFactor = 1 - wet * 0.09 - 0.32 * pool;
  const assist = !prefs.sport || activity === 'learn';
  const grip = c.spec.grip * dryFactor * (off ? 0.61 : 1);
  const lateralMax = (19.4 + 0.00128 * c.v * c.v) * grip;
  const demand = Math.abs(t.ay) / Math.max(lateralMax, 1);
  const brake = request < 0;
  const transfer = brake ? 1 : 0.94 + (0.5 - t.front) * 0.46;
  const capacity = (brake ? 25.6 : 18.5) * grip * transfer * (1 + 0.000045 * c.v * c.v);
  const traction = capacity * Math.sqrt(Math.max(0.28, 1 - Math.min(0.72, demand * demand * 0.6)));
  const excess = Math.max(0, Math.abs(request) - traction);
  const slipTarget = excess / Math.max(1, traction);
  t.slip = mix(t.slip, Math.min(1.2, slipTarget), 1 - Math.exp(-dt * 13));
  t.tc = assist && !brake && !slide && t.slip > 0.038;
  t.abs = assist && brake && !slide && t.slip > 0.033;
  t.wet = wet > 0.11 ? 1 : 0;
  t.rough = off ? 1 : 0;
  t.grip = grip;
  const force = Math.sign(request) * Math.min(Math.abs(request), traction);
  const f = Math.min(1, Math.abs(force) / capacity);
  const latRatio = Math.sqrt(1 - 0.69 * f * f);
  const spinning = assist ? 1 : 1 - 0.23 * Math.min(1, t.slip);
  t.available = lateralMax * latRatio * spinning;
  t.use = Math.min(1.25, Math.hypot(f, demand));
  return force * spinning;
}
function lateralTires(c, dt, rate, slide) {
  const t = tireState(c),
    sport = prefs.sport && activity !== 'learn';
  const target = -Math.sin(c.turn) * c.v;
  const diff = (target - c.sideV) * (1 - Math.exp(-rate * dt));
  const correction = clamp(Math.abs(t.ay) * 0.39, 0, 9);
  const recovery = Math.sign(c.sideV) !== Math.sign(diff);
  const reserve = (recovery ? correction + 3 : 0) + (sport ? 0 : 5);
  const peak = Math.max(8, t.available + reserve) * (slide ? 0.82 : 1);
  const force = clamp(diff, -peak * dt, peak * dt);
  // A soft edge avoids abrupt changes in direction on keyboard inputs.
  c.sideV += mix(force, diff, slide ? 0.16 : sport ? 0.1 : 0.27);
  if (sport && !slide) c.turn -= c.steer * Math.min(0.21, t.slip * 0.33) * dt;
}
// Telemetry stays out of camera views and replay exports.
function wheelMeter() {
  const p = document.createElement('section');
  p.id = 'tirePanel';
  p.hidden = true;
  p.innerHTML =
    '<header>ТЕЛЕМЕТРИЯ <kbd>T</kbd></header><div class="tireValues">' +
    '<div class="axleGrid">' +
    [0, 1, 2, 3].map(() => '<i><b></b><small></small></i>').join('') +
    '</div><div class="gGraph"><i></i></div></div><div class="tireReadout"><span></span><b></b></div>';
  el('hud').append(p);
  const bars = Array.from(p.querySelectorAll('.axleGrid i')),
    pointer = p.querySelector('.gGraph i');
  let last = 0;
  return () => {
    p.hidden = !prefs.telemetry || mode !== 'racing' || !!modal || dialOpen;
    if (p.hidden || (elapsed > last && elapsed - last < 0.045)) return;
    last = elapsed;
    const t = tireState(human);
    bars.forEach((v, i) => {
      const load = t.loads[i];
      v.firstChild.style.height = Math.round(Math.min(1, load / 0.48) * 100) + '%';
      v.lastChild.textContent = Math.round(load * 100);
    });
    pointer.style.transform =
      'translate(' + clamp(t.ay * 1.14, -28, 28) + 'px,' + clamp(-t.ax * 1.14, -28, 28) + 'px)';
    p.querySelector('.tireReadout b').textContent =
      (Math.hypot(t.ax, t.ay) / 9.81).toFixed(2).replace('.', ',') + ' g';
    p.querySelector('.tireReadout span').textContent = t.abs
      ? 'АБС'
      : t.tc
        ? 'АНТИБУКС'
        : t.rough
          ? 'ОБОЧИНА'
          : t.wet
            ? 'МОКРО'
            : prefs.sport
              ? 'СПОРТ'
              : 'СУХО';
    p.classList.toggle('slipping', t.use > 0.97);
  };
}
const drawWheels = wheelMeter();
