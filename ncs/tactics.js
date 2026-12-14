'use strict';
// A driver only recharges in another car's wake, just as the player does.
// The leader has no special pace multiplier and there is no catch-up teleport.
function rivalBurst(c, dt, bend, target, launch) {
  const level = raceDifficulty;
  let wake = 0,
    traffic = false;
  for (const other of cars) {
    if (c === other || other.finish !== null) continue;
    const ds = other.s - c.s,
      gap = ds - Math.round(ds / length) * length;
    if (gap <= 0 || gap > 32) continue;
    const offset = Math.abs(other.d - c.d);
    if (gap < 8 + Math.max(0, c.v - other.v) * 0.64 && offset < 2.62) traffic = true;
    if (gap > 4.5 && other.v > 10) {
      wake = Math.max(wake, (1 - (gap - 4.5) / 35) * clamp(1.7 - offset * 0.72, 0, 1));
    }
  }
  c.burstWait = Math.max(0, c.burstWait - dt);
  const ahead = sample(c.s + Math.max(48, c.v * 1.13));
  const open =
    launch >= 1 &&
    level !== 0 &&
    !traffic &&
    c.hit <= 0 &&
    c.v > 25 &&
    c.lapse <= 0 &&
    target > c.v - 3.1 &&
    bend < 0.0106 &&
    Math.abs(ahead.bend) < 0.012 &&
    Math.abs(c.d) < 5.9;
  if (!open || c.tank <= 0 || c.burstTime >= 1.14) {
    if (c.burstTime > 0) c.burstWait = level === 2 ? 2.45 : 4.7;
    c.burstTime = 0;
  }
  const attack = c.passHold > 0.05 || c.s > length * laps - 265 || (level === 2 && c.style.late >= 1.05);
  const fire = open && c.burstWait === 0 && (c.burstTime > 0 || (attack && c.tank > 0.19));
  if (fire) {
    c.burstTime += dt;
    c.tank = Math.max(0, c.tank - 0.36 * dt);
  } else if (c.hit <= 0 && c.v > 10) {
    c.tank = Math.min(1, c.tank + dt * 0.41 * wake);
  }
  c.jet = mix(c.jet, fire ? 1 : 0, 1 - Math.exp(-dt * 11));
  return fire ? 10.4 : 0;
}
function jetMesh(root, id, width, tail) {
  const x = id === 0 ? [0.565, 0.711] : [width * 0.275];
  const power = { value: 0 },
    time = { value: 0 };
  const m = new T.ShaderMaterial({
    uniforms: { power, time },
    blending: T.AdditiveBlending,
    transparent: true,
    side: T.DoubleSide,
    depthWrite: false,
    vertexShader: `
    uniform float power,time;
    varying vec2 v;
    void main(){
      v=uv;
      vec3 p=position;
      float flutter=.86+.09*sin(time*75.+p.x*2.)+.06*sin(time*54.);
      p.xy*=(.15+power*.85)*mix(1.,.06,uv.y);
      p.z=-uv.y*(.09+power*.55)*flutter;
      p.y+=uv.y*uv.y*(.042+.014*sin(time*41.));
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
    }`,
    fragmentShader: `
    uniform float power,time;
    varying vec2 v;
    void main(){
      float f=1.-v.y;
      float core=.65+.35*sin(36.*v.y-time*46.+sin(v.x*18.85+time*29.));
      vec3 color=mix(vec3(.051,.28,2.1),vec3(.39,1.53,3.8),smoothstep(.2,.82,f));
      color+=vec3(.75,.73,.65)*smoothstep(.86,1.,f);
      gl_FragColor=vec4(color,core*f*f*power*.85);
      #include <colorspace_fragment>
    }`,
  });
  const jets = new T.Group();
  const g = new T.CylinderGeometry(0.056, 0.056, 1, 16, 6, true);
  g.rotateX(Math.PI * 0.5);
  for (const side of [-1, 1])
    for (const offset of x) {
      const x = id === 0 ? offset * (1 - 0.035 * (1 - 0.299)) : offset;
      const z =
        id === 0
          ? -2.357 + 0.22 * offset * offset + 0.082 * Math.sin((0.299 - 0.12) * 5.7)
          : tail(side * offset, 0.285) - 0.061;
      mesh(g, m, jets, side * x, id === 0 ? 0.299 + 0.085 * offset * offset : 0.285, z);
    }
  root.userData.suspension.frame.add(jets);
  jets.visible = false;
  root.userData.exhaust = { jets, power, time };
}
function engineVisuals() {
  for (const c of cars) {
    const jet = c.o.userData.exhaust;
    if (!jet) continue;
    const flame = c === human && modal !== 'replay' ? rush.glow : c.jet;
    jet.jets.visible =
      (mode === 'racing' || modal === 'replay') &&
      (c.finish === null || modal === 'replay') &&
      !trial &&
      flame > 0.035;
    if (jet.jets.visible) {
      jet.power.value = flame;
      jet.time.value = modal === 'replay' ? replayTime : elapsed;
    }
  }
}
// Recalculate the maximum entry speed backwards from every bend around the lap.
// The second circuit resolves the wrap at the timing line.
function brakingProfile() {
  if (!racingLine || !human) return;
  const colors = racingLine.geometry.attributes.color;
  const count = colors.count / 12;
  const limit = new Float32Array(count);
  const model = human.spec;
  const points = [];
  for (let i = 0; i < count; i++) {
    const s = i * 5,
      curve = Math.abs(sample(s).bend),
      wet = route.wet && !covered(s);
    limit[i] = Math.min(model.max, Math.sqrt(((wet ? 14.8 : 18.85) * model.grip) / Math.max(0.0008, curve)));
    points.push({ s, wet });
  }
  for (let j = count * 2 - 1; j >= 0; j--) {
    const i = j % count,
      n = (i + 1) % count;
    const dist = n ? 5 : length - i * 5;
    const braking = (points[i].wet ? 14 : 18) * (model.brakes || 1);
    limit[i] = Math.min(limit[i], Math.sqrt(limit[n] ** 2 + 2 * dist * braking));
  }
  const lime = new T.Color(0x71ffd1),
    amber = new T.Color(0xffc845),
    red = new T.Color(0xff3926);
  for (let i = 0; i < count; i++) {
    const n = (i + 1) % count;
    const severity = ((limit[i] - limit[n]) * limit[i]) / 5;
    const col = severity > 8 ? red : severity > 2 || limit[i] < model.max * 0.7 ? amber : lime;
    for (let k = 0; k < 12; k++) colors.setXYZ(12 * i + k, col.r, col.g, col.b);
  }
  colors.needsUpdate = true;
  racingLine.userData.profile = limit;
}
const advice = document.createElement('div');
advice.id = 'brakingAdvice';
advice.hidden = true;
el('hud').append(advice);
function brakingAdvice() {
  const profile = racingLine?.userData.profile;
  if (!prefs.guide || mode !== 'racing' || !profile || modal || activity === 'learn') {
    advice.hidden = true;
    return;
  }
  const s = ((human.s % length) + length) % length;
  const i = Math.floor(s / 5);
  const current = profile[Math.min(i, profile.length - 1)];
  let target = current;
  for (let j = 1; j <= Math.min(22, Math.ceil(human.v * 0.36)); j++)
    target = Math.min(target, profile[(i + j) % profile.length]);
  const brake = human.v > current + 1.6;
  advice.hidden = !brake && (target > human.v - 3.5 || current > human.v + 8);
  if (advice.hidden) return;
  const text = (brake ? 'ТОРМОЗИ' : 'СБРОСЬ ГАЗ') + '　' + Math.round(target * 3.6) + ' км/ч';
  if (text !== advice.textContent) advice.textContent = text;
  advice.classList.toggle('urgent', brake);
}
