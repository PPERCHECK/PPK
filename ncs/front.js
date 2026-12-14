'use strict';
// A repeatable weather front, sampled from simulation time. The rain, water film
// and sky have separate envelopes. A replay seek and the live lap get the same sky.
const weatherFront = {
  rain: { value: 0 },
  wetness: { value: 0 },
  cover: { value: 0 },
  sun: 1,
  variable: false,
  basins: 0,
  label: '',
};
const overcastBlue = new T.Color(0x687a94),
  clearHorizon = new T.Color(0xd2c7af),
  clearSun = new T.Color(0xffdfb8);
function precipitationAt(t) {
  const type = skyMode();
  weatherFront.variable = type === 5;
  if (!weatherFront.variable) {
    weatherFront.rain.value = type === 3 ? 1 : type === 2 ? 0.48 : 0;
    weatherFront.wetness.value = route.wet ? 1 : 0;
    weatherFront.cover.value = type === 3 ? 1 : type === 2 ? 0.68 : 0;
    weatherFront.sun = type === 1 ? 1 : 0;
    weatherFront.basins = type === 3 ? 1 : 0;
  } else {
    const s = ((t % 54) + 54) % 54;
    const ease = (a, b) => T.MathUtils.smoothstep(s, a, b);
    weatherFront.rain.value = ease(4, 16) * (1 - ease(23, 34));
    weatherFront.wetness.value = ease(4, 13) * (1 - ease(31, 53));
    weatherFront.basins = ease(12, 21) * (1 - ease(29, 43));
    weatherFront.cover.value = 0.11 + 0.89 * ease(1, 14) * (1 - ease(24, 41));
    weatherFront.sun = 1 - weatherFront.cover.value;
    weatherFront.label =
      s < 4
        ? 'Фронт приближается'
        : s < 14
          ? 'Начинается дождь'
          : s < 26
            ? 'Ливень'
            : s < 34
              ? 'Дождь слабеет'
              : s < 49
                ? 'Мокрый асфальт'
                : 'Прояснение';
  }
  stormPower.value = weatherFront.basins;
}
function frameWeather() {
  const time = modal === 'replay' ? playbackStart + replayTime : mode === 'garage' ? 0 : elapsed;
  precipitationAt(time);
  for (const car of cars) {
    const glow = car.o.userData.reflectedStop;
    if (glow)
      glow.opacity = wetAt(car.s) * Math.min(0.87, 0.41 + 0.22 * car.o.userData.red.emissiveIntensity);
  }
  if (!weatherFront.variable) return;
  const r = weatherFront.rain.value,
    overcast = weatherFront.cover.value;
  outsideFog = 0.00145 + 0.0047 * overcast;
  scene.fog.density = outsideFog;
  const dark = dusk.amount.value;
  if (route.zone !== 'neon') {
    const golden = dusk.warm.value;
    light.color
      .copy(clearSun)
      .lerp(sunColor, golden)
      .lerp(twilightSun, 0.64 * overcast)
      .lerp(twilightSun, dark);
    light.intensity = mix(3.35 - 0.32 * golden, 1.05, overcast) * (1 - 0.74 * dark);
    scene.fog.color
      .copy(clearHorizon)
      .lerp(goldenHaze, 0.71 * golden)
      .lerp(overcastBlue, overcast)
      .lerp(wetHaze, dark);
    scene.backgroundIntensity = (1 - r * 0.58) * (1 - 0.84 * dark);
  }
  if (pavement) {
    const value = weatherFront.wetness.value;
    pavement.material.roughness = mix(0.89, 0.28, value);
    pavement.material.metalness = mix(0.045, 0.31, value);
    pavement.material.color.setScalar(mix(0.51, 0.288, value));
  }
}
function weatherNotice() {
  const bar = el('stormGoal');
  bar.hidden = false;
  bar.className = standingWater(human) > 0.18 ? 'slip' : '';
  bar.textContent = bar.className ? 'ВОДА ПОД КОЛЁСАМИ' : weatherFront.label.toUpperCase();
}
function wetAt(s) {
  if (!route.wet || covered(s)) return 0;
  return skyMode() === 5 ? weatherFront.wetness.value : 1;
}
