'use strict';
const skyTimes = ['По трассе', 'Золотой час', 'Ночь', 'Смена суток'];
const dusk = { amount: { value: 0 }, warm: { value: 0 }, solar: null, base: null };
const passingLamp = new T.PointLight(0xffcb82, 0, 20, 1.9);
scene.add(passingLamp);
function streetLighting() {
  passingLamp.intensity = 0;
  if (dusk.amount.value < 0.01 || sheltered() || inStudio()) return;
  // Follow one fixture out of the roadside array. Its intensity reaches zero
  // before moving to the next pole so that the specular highlight never jumps.
  const s = ((viewpointCar().s % length) + length) % length;
  const k = Math.round((s - 12) / 36),
    u = 12 + k * 36;
  if (u >= length - 5 || covered(u)) return;
  const fade = 1 - T.MathUtils.smoothstep(Math.abs(s - u), 9, 17.9);
  const contact = at(u, (k % 2 ? 1 : -1) * 7.7);
  passingLamp.position.set(contact.x, contact.y + 7.72, contact.z);
  passingLamp.intensity = 58 * dusk.amount.value * fade;
}
const sunColor = new T.Color(0xffaf69),
  twilightSun = new T.Color(0x9dbfff),
  goldenHaze = new T.Color(0xf6a472),
  twilightHaze = new T.Color(0x283858),
  wetHaze = new T.Color(0x283450),
  coolFill = new T.Color(0x738dd3),
  duskGround = new T.Color(0x57465a);
function customSky() {
  return !['luna', 'neon'].includes(route.zone) && !jovian() && !!cloudVolume;
}
function clockOptions() {
  const row = document.createElement('label');
  row.className = 'skyClock';
  const name = document.createElement('span');
  name.textContent = 'Время суток';
  const select = document.createElement('select');
  select.id = 'timeLighting';
  skyTimes.forEach((v, i) => select.add(new Option(v, i)));
  select.value = prefs.timeLighting;
  select.onchange = () => {
    prefs.timeLighting = Number(select.value);
    save();
    updateSunClock();
    el('trackInfo').textContent = trackCaption();
  };
  row.append(name, select);
  const notes = document.createElement('small');
  notes.textContent = 'На земных трассах, кроме Неон-Сити';
  row.append(notes);
  return row;
}
function trackCaption() {
  const condition = jovian() ? 'Живые ключи' : route.zone === 'luna' ? 'Орбита' : climateNames[skyMode()];
  const lightLabel = prefs.timeLighting && customSky() ? ' · ' + skyTimes[prefs.timeLighting] : '';
  return condition + lightLabel + ' · ' + (length / 1000).toFixed(2).replace('.', ',') + ' км · 2 круга';
}
function rememberDay() {
  dusk.amount.value = 0;
  dusk.warm.value = 0;
  dusk.solar = sky.sun;
  dusk.base = null;
}
function setDayBase() {
  dusk.base = {
    direction: sky.sun.clone(),
    hemi: hemi.color.clone(),
    ground: hemi.groundColor.clone(),
    sun: light.color.clone(),
    fog: scene.fog.color.clone(),
    ambient: hemi.intensity,
    direct: light.intensity,
    intensity: scene.backgroundIntensity,
  };
  updateSunClock(true);
}
function updateSunClock(reset = false) {
  const base = dusk.base;
  if (!base || dusk.solar !== sky.sun) return;
  const step = mode === 'garage' || reset ? 0 : modal === 'replay' ? playbackStart + replayTime : elapsed;
  const preset = prefs.timeLighting;
  // A ninety-second cycle shows the first night on lap two, then a sunrise on a long outing.
  const phase = (step * Math.PI * 2) / 90;
  const night = preset === 3 ? T.MathUtils.smoothstep(-Math.cos(phase), -0.49, 0.72) : Number(preset === 2);
  const gold = preset === 3 ? Math.pow(Math.sin(phase), 2) : Number(preset === 1);
  const sunTurn = preset === 3 ? Math.sin(phase) * 0.36 : 0;
  const wet = route.wet || skyMode() === 4;
  const baseAngle = Math.atan2(base.direction.x, base.direction.z);
  const alt = mix(mix(Math.asin(clamp(base.direction.y, -1, 1)), 0.094, gold), 0.364, night);
  sky.sun.set(
    Math.sin(baseAngle + sunTurn) * Math.cos(alt),
    Math.sin(alt),
    Math.cos(baseAngle + sunTurn) * Math.cos(alt),
  );
  if (!preset) sky.sun.copy(base.direction);
  const twilight = 1 - (1 - night) * (1 - night);
  dusk.amount.value = night;
  dusk.warm.value = gold;
  scene.fog.color
    .copy(base.fog)
    .lerp(goldenHaze, gold * (wet ? 0.14 : 0.74))
    .lerp(wet ? wetHaze : twilightHaze, twilight);
  light.color
    .copy(base.sun)
    .lerp(sunColor, gold * (wet ? 0.48 : 0.93))
    .lerp(twilightSun, night);
  light.intensity = mix(base.direct * (1 - 0.18 * gold), wet ? 0.27 : 0.49, twilight);
  hemi.color.copy(base.hemi).lerp(coolFill, twilight);
  hemi.groundColor.copy(base.ground).lerp(duskGround, Math.max(gold * 0.43, night));
  hemi.intensity = mix(base.ambient, 0.56, twilight);
  scene.backgroundIntensity = mix(base.intensity, 0.13, twilight);
}
