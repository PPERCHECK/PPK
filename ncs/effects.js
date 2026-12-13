'use strict';
function featherTexture(key, stops) {
  if (textures.has(key)) return textures.get(key);
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 96;
  const ctx = canvas.getContext('2d'),
    g = ctx.createRadialGradient(48, 48, 1, 48, 48, 47);
  for (const [offset, color] of stops) g.addColorStop(offset, color);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 96, 96);
  const t = new T.CanvasTexture(canvas);
  t.colorSpace = T.SRGBColorSpace;
  textures.set(key, t);
  return t;
}
function wheelShadow(car) {
  const t = featherTexture('contact', [
    [0, 'rgba(9,11,15,.95)'],
    [0.6, 'rgba(11,12,16,.78)'],
    [1, 'rgba(24,20,19,0)'],
  ]);
  const m = new T.MeshBasicMaterial({
    map: t,
    transparent: true,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -1,
  });
  const shadow = mesh(new T.PlaneGeometry(3.2, 6.05), m, car, 0, 0.012, 0);
  shadow.rotation.x = -Math.PI / 2;
  shadow.renderOrder = 1;
  for (const wheel of car.userData.wheels) {
    const contact = mesh(
      new T.PlaneGeometry(0.61, 1.08),
      m,
      car,
      wheel.position.x,
      0.019,
      wheel.position.z,
    );
    contact.rotation.x = -Math.PI / 2;
    contact.renderOrder = 2;
  }
  return shadow;
}
const dustCount = 88,
  dustPos = new Float32Array(dustCount * 3).fill(-9000),
  dustLife = new Float32Array(dustCount),
  dustGeo = new T.BufferGeometry();
dustGeo.setAttribute('position', new T.BufferAttribute(dustPos, 3).setUsage(T.DynamicDrawUsage));
const dustImage = featherTexture('dust', [
  [0, 'rgba(255,255,255,.82)'],
  [0.45, 'rgba(255,255,255,.48)'],
  [1, 'rgba(255,255,255,0)'],
]);
const dust = new T.Points(
  dustGeo,
  new T.PointsMaterial({
    map: dustImage,
    color: 0xdbbf95,
    size: 0.65,
    transparent: true,
    opacity: 0.75,
    depthWrite: false,
  }),
);
dust.frustumCulled = false;
scene.add(dust);
let dustNext = 0,
  dustCarry = 0;
const skidCapacity = 400,
  skidPos = new Float32Array(skidCapacity * 18).fill(-9000),
  skidGeo = new T.BufferGeometry();
skidGeo.setAttribute('position', new T.BufferAttribute(skidPos, 3).setUsage(T.DynamicDrawUsage));
const skids = mesh(
  skidGeo,
  new T.MeshBasicMaterial({
    color: 0x242120,
    transparent: true,
    opacity: 0.43,
    side: T.DoubleSide,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -2,
  }),
  scene,
);
skids.frustumCulled = false;
skids.renderOrder = 1;
let skidNext = 0,
  previousSkid = null;
function clearEffects() {
  dustLife.fill(0);
  dustPos.fill(-9000);
  dustGeo.attributes.position.needsUpdate = true;
  skidPos.fill(-9000);
  skidGeo.attributes.position.needsUpdate = true;
  skidNext = dustNext = 0;
  dustCarry = 0;
  previousSkid = null;
}
function skidSegment(a, b) {
  for (const side of [-0.88, 0.88]) {
    let pts = [
      at(a.s, a.d + side - 0.096),
      at(a.s, a.d + side + 0.096),
      at(b.s, b.d + side - 0.096),
      at(b.s, b.d + side + 0.096),
    ];
    let i = (skidNext++ % skidCapacity) * 18;
    for (const k of [0, 1, 2, 2, 1, 3]) {
      const p = pts[k];
      skidPos.set([p.x, p.y + 0.043, p.z], i);
      i += 3;
    }
  }
  skidGeo.attributes.position.needsUpdate = true;
}
function dustStep(dt) {
  const off = Math.abs(human.d) > 7.3,
    sliding = handbrakeOn() || human.slipAngle>.13;
  if ((off || (sliding && (!route.wet||sheltered()))) && human.v > 5) {
    dustCarry += dt * (route.wet ? 60 : off ? 36 : 20);
    dust.material.color.set(off ? [0xd4bb92, 0xb6ab8e, 0xd79c6e][prefs.track % 3] : 0xc9c9c1);
    while (dustCarry >= 1) {
      dustCarry--;
      let i = dustNext++ % dustCount,
        a = at(human.s - 1.6, human.d + (Math.random() < 0.5 ? -0.82 : 0.82));
      dustPos.set([a.x, a.y + 0.24, a.z], i * 3);
      dustLife[i] = 0.47 + Math.random() * 0.42;
    }
  }
  for (let i = 0; i < dustCount; i++)
    if (dustLife[i] > 0) {
      dustLife[i] -= dt;
      dustPos[i * 3 + 1] += dt * 1.35;
      dustPos[i * 3] += 0.57 * dt;
      if (dustLife[i] <= 0) dustPos[i * 3 + 1] = -9000;
    }
  dustGeo.attributes.position.needsUpdate = true;
  if (off || !sliding || human.v < 5 || human.hit > 0.5) {
    previousSkid = null;
    return;
  }
  const now = { s: human.s - 1.4*Math.cos(human.turn), d: human.d+1.4*Math.sin(human.turn) };
  if (previousSkid) {
    const ds = now.s - previousSkid.s;
    if (ds < 0.4) return;
    if (ds < 3.6 && Math.abs(now.d - previousSkid.d) < 2.2) skidSegment(previousSkid, now);
  }
  previousSkid = now;
}
