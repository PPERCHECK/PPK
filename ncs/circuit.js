'use strict';
routes.push({
  ...routes[1],
  name: 'Солнечное кольцо',
  place: 'Автодром Сьерра',
  desc: 'Длинная дуга, трибуны и световая галерея.',
  seed: 7012,
  height: () => 8,
  grass: 0x897146,
  land: 0x966347,
  haze: 0xffe6c6,
  skyKey: 'kloofendal_48d_partly_cloudy_puresky',
  points: Array.from({ length: 48 }, (_, i) => [
    190 * (Math.cos((i * Math.PI) / 24) - 1),
    190 * Math.sin((i * Math.PI) / 24),
  ]),
});
function gridPlace(i) {
  return { s: i < 3 ? -5 : -13, d: 4 * ((i % 3) - 1) };
}
let loadEnd = 0;
document.body.insertAdjacentHTML(
  'beforeend',
  '<section hidden id="raceLoad"><article><small></small><h1></h1><p></p><div></div></article></section>',
);
function beginLoad() {
  const e = el('raceLoad');
  e.style.setProperty('--shot', 'url(scenes/' + prefs.track + '.webp)');
  e.querySelector('small').textContent = 'NCS　 /　 ' + route.place;
  e.querySelector('h1').textContent = route.name;
  e.querySelector('p').textContent =
    'Загрузка　 ·　 ' +
    models[prefs.car].name +
    '　 /　 ' +
    (length / 1000).toFixed(2) +
    ' км' +
    (route.tube ? '　 /　 Тоннель' : '');
  if (prefs.musicOn) e.querySelector('p').textContent += '　　 ♫  ' + songs[prefs.song];
  e.hidden = false;
  loadEnd = performance.now() + 5500;
}
function greenSequence() {
  el('raceLoad').hidden = true;
  mode = 'count';
  accumulator = 0;
  clearInput();
  hud();
  startBeep(false);
}
function startBeep(go) {
  if (!ac) return;
  const t = ac.currentTime;
  for (const harmonic of [1, 2]) {
    const o = ac.createOscillator(),
      g = ac.createGain(),
      end = t + (go ? 0.51 : 0.19);
    o.frequency.value = (go ? 1100 : 550) * harmonic;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(0.22 / harmonic ** 2, t + 0.008);
    g.gain.setTargetAtTime(0.00001, end - 0.075, 0.017);
    o.connect(g).connect(master);
    o.start(t);
    o.stop(end);
  }
}
for (const i of [1, 3, 6, 11]) routes[i].tube = i === 11 ? [0.295, 0.464] : [0.34, 0.449];
function tunnelBounds() {
  return route.tube ? route.tube.map((n) => n * length) : [-100, -99];
}
function covered(s) {
  if (!route.tube) return false;
  const u = (((s / length) % 1) + 1) % 1;
  return u >= route.tube[0] && u <= route.tube[1];
}
function sheltered() {
  const driver = viewpointCar();
  return driver && covered(driver.s + driver.runout);
}
function tunnelAsphalt() {
  if (!route.tube) return '';
  const [a, b] = tunnelBounds().map((n) => n.toFixed(3));
  return `float bore=min(roadXY.y-${a},${b}-roadXY.y);
 float wash=.58+.42*cos((roadXY.y-${a})*.785398);
 float sideGlow=exp(-.48*pow(abs(abs(roadXY.x)-5.8),2.));
 vec3 amber=vec3(1.,.51,.115)*(.16+.075*wash+sideGlow*(.15+.34*wash));
 outgoingLight=mix(outgoingLight,amber*(.23+grain*4.5+aggregate*.33),smoothstep(-2.,1.,bore));`;
}
const amberFill = new T.PointLight(0xffaf47, 0, 19, 1.7);
scene.add(amberFill);
let outsideFog = 0;
function tunnelFrame() {
  if (!route.tube) {
    amberFill.intensity = 0;
    return;
  }
  const [a, b] = tunnelBounds(),
    s = (viewpointCar().s + viewpointCar().runout + length) % length;
  const strength = T.MathUtils.smoothstep(Math.min(s - a, b - s), -3, 3);
  scene.fog.density = outsideFog * (1 - strength);
  amberFill.intensity = strength * (48 + 16 * Math.cos(((s - a) * Math.PI) / 4));
  amberFill.position.copy(viewpointCar().o.position);
  amberFill.position.y += 4;
}
function circuitWorks(put, beam, up) {
  if (!route.tube) return;
  outsideFog = scene.fog.density;
  if (prefs.track === 11) {
    const crowd = rng(1905);
    const teamColors = [0xfa4925, 0xf5c636, 0x36629a, 0x69afbd, 0x243650, 0xe6dfc7, 0x91274e];
    const spectator = new T.IcosahedronGeometry(1, 0);
    for (let j = -9; j < 17; j++) {
      const s = j * 6;
      for (let k = 0; k < 8; k++) {
        const p = up(s, -14 - k * 1.25, k * 0.36);
        for (let seat = -3; seat <= 3; seat++) {
          if (crowd() < 0.19 || j % 5 === 0) continue;
          const q = up(s + seat * 0.77, -13.75 - k * 1.25, k * 0.59 + 1.04);
          const height = 0.34 + crowd() * 0.17;
          put(
            spectator,
            q.x,
            q.y + height,
            q.z,
            0.23,
            height,
            0.31,
            teamColors[Math.floor(crowd() * teamColors.length)],
            0,
            p.yaw,
          );
          put(
            spectator,
            q.x,
            q.y + 2 * height + 0.084,
            q.z,
            0.135,
            0.17,
            0.14,
            crowd() < 0.54 ? 0x95573d : 0xd5996f,
          );
          put(
            spectator,
            q.x,
            q.y + 2 * height + 0.18,
            q.z,
            0.15,
            0.11,
            0.15,
            crowd() < 0.81 ? 0x382527 : 0xe9bb83,
          );
        }
        put(box, p.x, p.y, p.z, 1.4, 2 + k * 0.46, 6.95, (k + j) % 4 ? 0x213452 : 0xee4925, 0, p.yaw);
      }
      beam(up(s, -12, 0), up(s, -12, 3.8), 0.085, 0.085, 0x45495a);
      for (const y of [1, 2.1, 3.8]) beam(up(s, -12, y), up(s + 6, -12, y), 0.052, 0.052, 0xbec5ce);
      beam(up(s, -23, 6.6), up(s, -13, 8.85), 0.19, 0.16, 0x323d56);
      beam(up(s, -23, 7.6), up(s, -13, 8.85), 0.13, 0.15, 0x6a7281);
      beam(up(s, -23, 6.6), up(s, -23, 9), 0.29, 0.29, 0x4c5568);
      for (const [d, h, w, y, col] of [
        [-19, 9, 13, 0.44, 0xdedbc8],
        [-13, 9, 0.4, 0.7, 0xf84a28],
        [-24, 4.5, 0.4, 9, 0x293345],
      ]) {
        let p = up(s, d, h);
        put(box, p.x, p.y, p.z, w, y, 7, col, 0, p.yaw);
      }
    }
  }
  const [a, b] = tunnelBounds();
  for (const side of [-1, 1]) {
    for (let s = a; s < b; s += 3) {
      const end = Math.min(s + 3, b);
      beam(up(s, side * 8.95, 0.16), up(end, side * 8.95, 0.16), 0.84, 0.84, 0x46444a);
      beam(up(s, side * 8.92, 0.56), up(end, side * 8.92, 0.56), 0.094, 0.094, 0xffd24b);
    }
  }
  // Section coordinates are metres from the road centre and height above the racing surface.
  const profile = [
    [-9.4, -1],
    [-9.4, 4.3],
    [-8.9, 5.6],
    [-7.6, 6.7],
    [-5, 7.36],
    [0, 7.6],
    [5, 7.36],
    [7.6, 6.7],
    [8.9, 5.6],
    [9.4, 4.3],
    [9.4, -1],
  ];
  const pos = [],
    uv = [],
    idx = [],
    steps = Math.ceil((b - a) / 1.6);
  for (let j = 0; j <= steps; j++) {
    const s = a + ((b - a) * j) / steps;
    profile.forEach(([d, h], k) => {
      const p = up(s, d, h);
      pos.push(p.x, p.y, p.z);
      uv.push(s - a, k);
      const n = j * profile.length + k;
      if (k && j) {
        const m = n - profile.length;
        idx.push(n, n - 1, m, m, m - 1, n - 1);
      }
    });
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  const shell = new T.ShaderMaterial({
    side: T.DoubleSide,
    vertexShader:
      'varying vec2 tile;void main(){tile=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `varying vec2 tile;
 void main(){
 float x=tile.x,y=5.-abs(tile.y-5.);
 float panel=abs(fract(x*.125)-.5);
 float seam=min(abs(fract(x*.5+.5)-.5),abs(fract(y*4.+.5)-.5));
 float grit=fract(sin(dot(floor(tile*vec2(65.,180.)),vec2(39.1,74.3)))*1459.);
 float led=1.-smoothstep(.405,.445,panel);
 float lamp=abs(y-2.55);
 vec3 gold=vec3(1.,.45,.052);
 vec3 c=gold*(.27+.24*led+.065*grit)*(.4+.6*smoothstep(.15,.55,y))*(1.-.64*smoothstep(3.,4.7,y));
 c*=.53+.47*smoothstep(.0,.018,seam);
 c*=1.-.67*smoothstep(.46,.48,panel);
 c+=vec3(1.,.73,.27)*led*(exp(-lamp*2.)+4.*(1.-smoothstep(.072,.095,lamp)));
 c+=gold*2.*exp(-abs(y-.46)*72.);
 if(y<.36)c*=.24+.52*step(.5,fract(x*.34-y*2.));
 if(abs(y-.72)<.105&&abs(fract(x*.0625)-.5)<.084)c+=vec3(1.7,1.3,.7)*step(.5,fract(x*1.17+abs(y-.72)*5.));
 gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`,
  });
  mesh(geo, shell, landGroup).castShadow = true;
  for (let s of [a, b])
    for (let i = 1; i < profile.length; i++)
      beam(up(s, ...profile[i - 1]), up(s, ...profile[i]), 0.8, 0.7, 0x393e4b);
}
