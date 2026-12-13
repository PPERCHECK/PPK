'use strict';
// Slipstream is available only in races against the field. Distances are in metres.
const rush = {
  energy: 0,
  active: false,
  drafting: false,
  passes: 0,
  glow: 0,
  marked: new Set(),
  passed: new Set(),
};
function resetRush() {
  Object.assign(rush, { energy: trial ? 0 : 0.45, active: false, drafting: false, passes: 0, glow: 0 });
  rush.marked.clear();
  rush.passed.clear();
  el('rushMeter').hidden = trial;
}
function stopRush() {
  rush.active = false;
  rush.drafting = false;
  rush.marked.clear();
}
function rushDrive(c, dt, canDrive) {
  if (trial) return 0;
  const ready = canDrive && c.v >= 10 && c.hit <= 0;
  const want = ready && (keys.has('ShiftLeft') || keys.has('ShiftRight'));
  if (!want || rush.energy <= 0) stopRush();
  if (want && !rush.active && rush.energy >= 0.18) {
    rush.active = true;
    soundCue('boost');
    for (const other of cars)
      if (other !== c && other.finish === null && other.s > c.s && other.s - c.s < length)
        rush.marked.add(other);
  }
  rush.drafting = false;
  if (rush.active) {
    rush.energy = Math.max(0, rush.energy - dt * 0.36 * (1 - 0.06 * c.spec.nitro));
  } else if (ready) {
    let wake = 0;
    for (const rival of cars) {
      if (rival === c || rival.finish !== null || rival.v < 10) continue;
      const gap = rival.s - c.s;
      if (gap > 4.5 && gap < 32)
        wake = Math.max(wake, (1 - (gap - 4.5) / 35) * clamp(1.7 - Math.abs(rival.d - c.d) * 0.72, 0, 1));
    }
    rush.drafting = wake > 0.04;
    rush.energy = Math.min(1, rush.energy + dt * wake * 0.41);
  }
  rush.glow = mix(rush.glow, rush.active ? 1 : 0, 1 - Math.exp(-dt * 7));
  return rush.active ? 10.4 * (1 + 0.1 * c.spec.nitro) : rush.drafting ? 1.12 : 0;
}
function rushCheck() {
  if (!rush.active) return;
  if (human.hit > 0 || Math.abs(human.d) > 7.3) {
    stopRush();
    return;
  }
  for (const r of rush.marked) {
    if (r.hit > 0 || r.finish !== null) {
      rush.marked.delete(r);
      continue;
    }
    if (human.s - r.s < 4.6 || rush.passed.has(r)) continue;
    rush.passed.add(r);
    rush.passes++;
    soundCue('pass', Math.sign(r.d - human.d) * 0.72);
    message('Чистый обгон  ·  +15 ОП', 1.45);
  }
}
function rushHud() {
  if (trial) return;
  const e = el('rushMeter');
  e.style.setProperty('--charge', rush.energy);
  e.classList.toggle('burning', rush.active);
  el('rushLabel').textContent = rush.active
    ? 'ФОРСАЖ'
    : rush.drafting && rush.energy < 1
      ? 'СЛИПСТРИМ'
      : rush.energy < 0.18
        ? 'ДЕРЖИСЬ ЗА АВТО'
        : 'SHIFT  /  ФОРСАЖ';
  el('rushAmount').textContent = Math.floor(rush.energy * 100) + '%';
}
// Persistent, tapered ribbons follow the rear lamp positions in world space.
const ribbons = [-1, 1].map((side) => {
  const geo = new T.BufferGeometry(),
    count = 32;
  const pos = new T.BufferAttribute(new Float32Array(count * 6), 3).setUsage(T.DynamicDrawUsage);
  const uv = [],
    idx = [];
  for (let i = 0; i < count; i++) {
    uv.push(i / (count - 1), 0, i / (count - 1), 1);
    let k = i * 2;
    if (i) idx.push(k - 2, k - 1, k, k, k - 1, k + 1);
  }
  geo.setAttribute('position', pos);
  geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx);
  const mat = new T.ShaderMaterial({
    uniforms: { power: { value: 0 } },
    transparent: true,
    side: T.DoubleSide,
    depthWrite: false,
    blending: T.AdditiveBlending,
    vertexShader: `varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,
    fragmentShader: `varying vec2 v;uniform float power;
  void main(){
   float line=abs(v.y-.5)*2.;
   vec3 tint=mix(vec3(2.,.058,.01),vec3(.024,.55,1.6),smoothstep(.0,.45,v.x));
   gl_FragColor=vec4(tint,power*pow(1.-v.x,2.)*(.25*exp(-line*line*4.)+.7*exp(-line*line*93.)));
   #include <colorspace_fragment>
  }`,
  });
  const o = new T.Mesh(geo, mat);
  scene.add(o);
  o.frustumCulled = false;
  o.visible = false;
  return { side, o, pos, count };
});
function rushFrame() {
  for (const { side, o, pos, count } of ribbons) {
    o.visible = mode === 'racing' && rush.glow > 0.02 && !trial && !modal;
    if (!o.visible) continue;
    o.material.uniforms.power.value = rush.glow;
    for (let i = 0; i < count; i++) {
      const k = i / (count - 1),
        distance = k * Math.min(6.6, human.v * 0.13);
      const p = at(
        human.s - 2.16 - distance,
        human.d + side * 0.71 - (human.sideV * distance) / Math.max(1, human.v) + 2.16 * Math.sin(human.turn),
      );
      const width = 0.12 + 0.1 * k;
      pos.setXYZ(2 * i, p.x - Math.cos(p.yaw) * width, p.y + 0.64 - width, p.z + Math.sin(p.yaw) * width);
      pos.setXYZ(2 * i + 1, p.x + Math.cos(p.yaw) * width, p.y + 0.64 + width, p.z - Math.sin(p.yaw) * width);
    }
    pos.needsUpdate = true;
  }
}
// Short incandescent streaks bounce on the local road plane after a side impact.
const scrape = (() => {
  const count = 80,
    random = rng(4041),
    pos = new T.BufferAttribute(new Float32Array(count * 6), 3).setUsage(T.DynamicDrawUsage);
  const rgb = new T.BufferAttribute(new Float32Array(count * 6), 3).setUsage(T.DynamicDrawUsage);
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', pos);
  geo.setAttribute('color', rgb);
  const lines = new T.LineSegments(
    geo,
    new T.LineBasicMaterial({
      vertexColors: true,
      transparent: true,
      blending: T.AdditiveBlending,
      depthWrite: false,
    }),
  );
  lines.visible = false;
  lines.frustumCulled = false;
  scene.add(lines);
  const flecks = [];
  function burst(side) {
    if (human.v < 9) return;
    soundCue('scrape', side * 0.75);
    const p = at(human.s, human.d + side * 1.03),
      yaw = p.yaw + human.turn;
    for (let i = 0; i < 32; i++) {
      const v = human.v * (0.22 + random() * 0.56),
        lat = side * (random() * 5 - 1.6);
      flecks.push({
        x: p.x,
        y: p.y + 0.22 + random() * 0.33,
        z: p.z,
        floor: p.y + 0.04,
        vx: Math.sin(yaw) * v - Math.cos(yaw) * lat,
        vy: 1 + 4 * random(),
        vz: Math.cos(yaw) * v + Math.sin(yaw) * lat,
        life: 0.14 + random() * 0.39,
      });
    }
    if (flecks.length > count) flecks.splice(0, flecks.length - count);
  }
  function tick(dt) {
    for (let i = flecks.length - 1; i >= 0; i--) {
      const f = flecks[i];
      f.life -= dt;
      if (f.life <= 0) {
        flecks.splice(i, 1);
        continue;
      }
      f.x += f.vx * dt;
      f.y += f.vy * dt;
      f.z += f.vz * dt;
      f.vy -= 24 * dt;
      if (f.y < f.floor) {
        f.y = f.floor;
        f.vy = Math.abs(f.vy) * 0.39;
        f.vx *= 0.77;
        f.vz *= 0.77;
      }
    }
  }
  function render() {
    lines.visible = mode === 'racing' && flecks.length > 0;
    if (!lines.visible) return;
    flecks.forEach((f, i) => {
      const k = i * 2,
        b = Math.min(1, f.life * 6);
      pos.setXYZ(k, f.x, f.y, f.z);
      pos.setXYZ(k + 1, f.x - f.vx * 0.013, f.y - f.vy * 0.013, f.z - f.vz * 0.013);
      rgb.setXYZ(k, 5 * b, 2 * b, 0.47 * b);
      rgb.setXYZ(k + 1, 0.63 * b, 0.036 * b, 0.004 * b);
    });
    pos.needsUpdate = rgb.needsUpdate = true;
    geo.setDrawRange(0, flecks.length * 2);
  }
  return {
    burst,
    tick,
    render,
    clear() {
      flecks.length = 0;
      lines.visible = false;
    },
  };
})();
