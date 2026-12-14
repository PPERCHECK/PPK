'use strict';
let mixOutput;
let rainGain, ac, master, engineGain, noiseGain, tyreGain, engineFilter, tyreFilter, exhaust, induction, wind;
const cylinderCount = [6, 4, 8, 6, 4, 8, 10, 5, 12];
let engineWaves = [],
  audioModel = -1,
  lastGear = 1,
  shiftTime = 0,
  rivalVoices = [];
function audioStart() {
  try {
    if (!ac) {
      ac = new AudioContext();
      master = ac.createGain();
      const limiter = ac.createDynamicsCompressor();
      limiter.threshold.value = -12;
      limiter.ratio.value = 5;
      mixOutput = limiter;
      master.connect(limiter).connect(ac.destination);
      const makeGain = () => {
        const g = ac.createGain();
        g.gain.value = 0;
        return g;
      };
      engineGain = makeGain();
      engineFilter = ac.createBiquadFilter();
      engineFilter.type = 'lowpass';
      engineFilter.Q.value = 0.7;
      exhaust = ac.createOscillator();
      induction = ac.createOscillator();
      induction.type = 'triangle';
      engineWaves = cylinderCount.map((cylinders, index) => {
        const real = new Float32Array(33),
          imag = new Float32Array(33);
        for (let n = 1; n < imag.length; n++) {
          let sum = 0;
          for (let fire = 0; fire < cylinders; fire++) sum += Math.cos(fire * (n + 1) * 0.19 + index * 0.8);
          const growl = [0.14, 0.11, 0.16, 0.27, 0.12, 0.43, 0.075, 0.19, 0.09][index];
          const emphasis = 1 + 0.38 * Math.cos(n * (0.31 + index * 0.134));
          real[n] = (growl * emphasis * Math.cos(n * 0.64 + index)) / (1 + n * 0.19);
          imag[n] =
            (emphasis *
              ((1 + (0.28 * sum) / cylinders) * Math.exp(-n / (index === 1 ? 8 : 11)) * (n % 2 ? 0.83 : 1))) /
            Math.sqrt(n);
        }
        return ac.createPeriodicWave(real, imag);
      });
      exhaust.connect(engineFilter);
      const inlet = ac.createGain();
      inlet.gain.value = 0.18;
      induction.connect(inlet).connect(engineFilter);
      engineFilter.connect(engineGain).connect(master);
      exhaust.start();
      induction.start();
      const buffer = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate),
        data = buffer.getChannelData(0);
      const random = rng(43);
      let low = 0;
      for (let i = 0; i < data.length; i++) {
        low = 0.66 * low + 0.34 * (random() * 2 - 1);
        data[i] = low;
      }
      wind = ac.createBufferSource();
      wind.buffer = buffer;
      wind.loop = true;
      const roadFilter = ac.createBiquadFilter();
      roadFilter.type = 'lowpass';
      roadFilter.frequency.value = 1800;
      rainGain = makeGain();
      const patter = ac.createBiquadFilter();
      patter.type = 'highpass';
      patter.frequency.value = 1050;
      wind.connect(patter).connect(rainGain).connect(master);
      noiseGain = makeGain();
      wind.connect(roadFilter).connect(noiseGain).connect(master);
      tyreFilter = ac.createBiquadFilter();
      tyreFilter.type = 'bandpass';
      tyreFilter.Q.value = 5.8;
      tyreGain = makeGain();
      wind.connect(tyreFilter).connect(tyreGain).connect(master);
      wind.start();
      rivalVoices = Array.from({ length: 5 }, () => {
        const motor = ac.createOscillator(),
          gain = makeGain(),
          pan = ac.createPanner(),
          filter = ac.createBiquadFilter();
        pan.panningModel = prefs.spatial ? 'HRTF' : 'equalpower';
        pan.rolloffFactor = 0;
        filter.type = 'lowpass';
        filter.Q.value = 0.5;
        motor.connect(filter).connect(gain).connect(pan).connect(master);
        motor.start();
        return { motor, gain, pan, filter, source: null, family: -1 };
      });
      buildSoundscape();
    }
    ac.resume().catch(() => {});
    master.gain.value = (prefs.volume / 100) * 0.56;
  } catch {}
}
function tone(frequency, duration = 0.12) {
  if (!ac) return;
  const o = ac.createOscillator(),
    g = ac.createGain(),
    t = ac.currentTime;
  o.frequency.value = frequency;
  g.gain.setValueAtTime(0.105, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + duration);
  o.connect(g).connect(master);
  o.onended = () => {
    o.disconnect();
    g.disconnect();
  };
  o.start();
  o.stop(t + duration);
}
function impact(strength) {
  if (!ac) return;
  const t = ac.currentTime,
    o = ac.createOscillator(),
    g = ac.createGain();
  o.type = 'triangle';
  o.frequency.setValueAtTime(120 + strength * 2, t);
  o.frequency.exponentialRampToValueAtTime(36, t + 0.1);
  g.gain.setValueAtTime(Math.min(0.27, 0.12 + strength * 0.008), t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + 0.14);
  o.connect(g).connect(master);
  o.onended = () => {
    o.disconnect();
    g.disconnect();
  };
  o.start();
  o.stop(t + 0.14);
}
function rpmAt(speed, gear) {
  return clamp(1150 + speed * [4.6, 3.05, 2.38, 1.94, 1.66, 1.47][gear - 1] * 65, 1100, 7900);
}
function audioFrame() {
  const driver = viewpointCar(),
    watching = modal === 'replay' && playingFilm;
  if (!ac || !driver) return;
  const t = ac.currentTime,
    on = ((mode === 'racing' || mode === 'count') && !modal) || watching,
    v = driver.v,
    gear = gearFor(v),
    throttle = watching ? driver.gas > 0.5 || driver.o.userData.red.emissiveIntensity < 1 : throttleOn(),
    off = Math.abs(driver.d) > 7.3;
  const engineId = driver.index;
  if (audioModel !== engineId) {
    audioModel = engineId;
    exhaust.setPeriodicWave(engineWaves[audioModel]);
  }
  mixRoadAudio(on, t, rpmAt(v, gear), throttle, gear);
  if (gear !== lastGear) {
    lastGear = gear;
    shiftTime = t;
  }
  const rpm = mode === 'count' ? 1250 + (throttle ? 1500 : 0) : rpmAt(v, gear);
  const filmPitch = watching ? Math.pow(Number(el('replayRate').value), 0.36) : 1;
  const engineVolume = prefs.engines / 100;
  const firing = (rpm * cylinderCount[audioModel] * filmPitch) / 120;
  exhaust.frequency.setTargetAtTime(firing * 0.5, t, 0.055);
  induction.frequency.setTargetAtTime(firing * 1.014, t, 0.07);
  engineFilter.frequency.setTargetAtTime(
    ((throttle ? 780 : 480) + rpm * 0.19) * (cabinActive() ? 0.62 : 1),
    t,
    0.07,
  );
  engineGain.gain.setTargetAtTime(
    on ? engineVolume * (throttle ? 0.106 : 0.065) * (t - shiftTime < 0.085 ? 0.55 : 1) : 0,
    t,
    0.045,
  );
  rainGain.gain.setTargetAtTime(
    on && route.wet && !sheltered() ? 0.29 * weatherFront.rain.value + standingWater(driver) * 0.28 : 0,
    t,
    0.08,
  );
  noiseGain.gain.setTargetAtTime(on ? 0.004 + v * 0.0013 + (off ? 0.1 : 0) : 0, t, 0.06);
  contactAudio(driver, on, t, watching);
  const slip =
    clamp(driver.slipAngle * 3.9 + Math.abs(driver.sideV) * 0.039 + (handbrakeOn() ? 0.45 : 0) - 0.16, 0, 1) *
    clamp(v / 9, 0, 1);
  tyreFilter.frequency.setTargetAtTime((off ? 1250 : 2450) + slip * 520, t, 0.075);
  tyreGain.gain.setTargetAtTime(on ? slip * (off ? 0.15 : 0.31) : 0, t, 0.07);
  rivalVoices.forEach((voice, i) => {
    const rival = cars[i + 1] === driver ? human : cars[i + 1];
    if (!on || !rival || !rival.o.visible) {
      voice.gain.gain.setTargetAtTime(0, t, 0.045);
      voice.source = null;
      return;
    }
    const ds = rival.s - driver.s - Math.round((rival.s - driver.s) / length) * length;
    const dx = rival.d - driver.d,
      range = Math.max(1, Math.hypot(ds, dx));
    const approach = ((driver.v - rival.v) * ds + (driver.sideV - rival.sideV) * dx) / range;
    const pitch = 343 / (343 - clamp(approach, -75, 75));
    const family = rival.index;
    if (voice.family !== family) {
      voice.family = family;
      voice.motor.setPeriodicWave(engineWaves[family]);
    }
    const pan = clamp(dx / (1.4 + range * 0.62), -0.95, 0.95);
    if (
      voice.source === rival &&
      voice.ds * ds <= 0 &&
      Math.abs(ds) < 5 &&
      Math.abs(dx) < 6 &&
      Math.abs(driver.v - rival.v) > 5 &&
      t - voice.last > 1.3
    ) {
      soundCue('flyby', pan);
      voice.last = t;
    }
    if (voice.source !== rival) voice.last = -10;
    voice.ds = ds;
    voice.source = rival;
    const hz = (rpmAt(rival.v, gearFor(rival.v)) * cylinderCount[family]) / 240;
    voice.motor.frequency.setTargetAtTime(hz * pitch * filmPitch * (0.99 + 0.008 * i), t, 0.041);
    voice.filter.frequency.setTargetAtTime(470 + 1930 * Math.exp(-range / 18), t, 0.066);
    const type = prefs.spatial ? 'HRTF' : 'equalpower';
    if (voice.pan.panningModel !== type) voice.pan.panningModel = type;
    // Keep the listener facing the selected driver, including during replay.
    // Relative coordinates naturally invert when looking back.
    const flip = !watching && keys.has('KeyV') ? -1 : 1;
    const bearing = Math.atan2(dx, ds) - driver.turn;
    voice.pan.positionX.setTargetAtTime(flip * Math.sin(bearing), t, 0.038);
    voice.pan.positionY.setTargetAtTime(-0.08, t, 0.07);
    voice.pan.positionZ.setTargetAtTime(-flip * Math.cos(bearing), t, 0.038);
    voice.gain.gain.setTargetAtTime(
      engineVolume * (0.046 + 0.019 * (rival.jet || 0)) * Math.exp(-range / 11),
      t,
      0.047,
    );
  });
}
// Short stereo transients share the engine's noise buffer and the main volume limiter.
let rushGain,
  spoolGain,
  spool,
  transientBus,
  echoGain,
  lastThrottle = false,
  lastWater = false;
// Opposite walls arrive at slightly different times. Longer, low-passed
// reflections diffuse exhaust and tire sounds without a continuous feedback loop.
let wallBus, intakePan;
function tunnelAcoustics() {
  wallBus = ac.createGain();
  wallBus.gain.value = 0;
  wallBus.connect(master);
  const input = ac.createGain();
  engineGain.connect(input);
  const roadSend = ac.createGain();
  roadSend.gain.value = 0.29;
  tyreGain.connect(roadSend);
  transientBus.connect(roadSend);
  roadSend.connect(input);
  for (const [ms, dir, level, cutoff] of [
    [21, -0.83, 0.24, 3100],
    [33, 0.71, 0.22, 2850],
    [52, -0.45, 0.16, 2200],
    [81, 0.32, 0.13, 1750],
    [152, -0.72, 0.1, 1400],
    [191, 0.64, 0.08, 1090],
    [261, -0.34, 0.04, 780],
  ]) {
    const delay = ac.createDelay(0.32),
      pan = ac.createStereoPanner(),
      lp = ac.createBiquadFilter(),
      amp = ac.createGain();
    delay.delayTime.value = ms * 0.001;
    pan.pan.value = dir;
    amp.gain.value = level;
    lp.frequency.value = cutoff;
    lp.Q.value = 0.34;
    input.connect(delay).connect(lp).connect(pan).connect(amp).connect(wallBus);
  }
  intakePan = ac.createStereoPanner();
  const resonator = ac.createBiquadFilter(),
    aux = ac.createGain();
  resonator.type = 'bandpass';
  resonator.frequency.value = 925;
  resonator.Q.value = 0.58;
  aux.gain.value = 0.31;
  engineGain.connect(resonator).connect(intakePan).connect(aux).connect(master);
}
function buildSoundscape() {
  transientBus = ac.createGain();
  transientBus.connect(master);
  tunnelAcoustics();
  const makeLayer = (src, filterType, f, q) => {
    const eq = ac.createBiquadFilter(),
      amp = ac.createGain();
    eq.type = filterType;
    eq.frequency.value = f;
    eq.Q.value = q;
    amp.gain.value = 0;
    src.connect(eq).connect(amp).connect(master);
    return amp;
  };
  rushGain = makeLayer(wind, 'bandpass', 820, 1.3);
  spool = ac.createOscillator();
  spool.type = 'sine';
  spool.start();
  spoolGain = makeLayer(spool, 'lowpass', 3800, 0.4);
  const delay = ac.createDelay(0.3);
  delay.delayTime.value = 0.116;
  engineGain.connect(delay);
  echoGain = makeLayer(delay, 'lowpass', 880, 0.44);
}
function soundCue(name, side = 0) {
  if (!ac || !transientBus || !wind || !prefs.volume) return;
  const t = ac.currentTime;
  function layer(type, from, to, amount, duration, offset = 0, pan = side) {
    const at = t + offset,
      amp = ac.createGain(),
      p = ac.createStereoPanner();
    let src, pitch;
    if (type === 'noise') {
      src = ac.createBufferSource();
      src.buffer = wind.buffer;
      src.loop = true;
      const band = ac.createBiquadFilter();
      band.type = 'bandpass';
      band.Q.value = 0.85;
      src.connect(band).connect(amp);
      pitch = band.frequency;
    } else {
      src = ac.createOscillator();
      src.type = type;
      src.connect(amp);
      pitch = src.frequency;
    }
    pitch.setValueAtTime(from, at);
    pitch.exponentialRampToValueAtTime(to, at + duration);
    p.pan.setValueAtTime(pan, at);
    if (name === 'pass') p.pan.linearRampToValueAtTime(-pan * 0.15, at + duration);
    amp.gain.setValueAtTime(0, at);
    amp.gain.linearRampToValueAtTime(amount, at + Math.min(0.03, duration * 0.08));
    amp.gain.exponentialRampToValueAtTime(0.0001, at + duration);
    amp.connect(p).connect(transientBus);
    src.onended = () => {
      src.disconnect();
      amp.disconnect();
      p.disconnect();
    };
    src.start(at);
    src.stop(at + duration);
  }
  switch (name) {
    case 'scrape':
      layer('noise', 3500, 560, 0.36, 0.33, 0, side);
      layer('triangle', 800, 185, 0.042, 0.16, 0.02, side);
      break;
    case 'flyby':
      layer('noise', 1400, 240, 0.29, 0.47);
      layer('sine', 187, 81, 0.057, 0.37);
      break;
    case 'metro':
      layer('noise', 370, 118, 0.57, 1.85, 0, 0.88);
      layer('sine', 435, 241, 0.034, 1.67, 0.1, 0.42);
      layer('noise', 561, 202, 0.42, 1.56, 0.42, -0.75);
      break;
    case 'shift':
      layer('noise', 1700, 220, 0.28, 0.12);
      layer('sine', 125, 49, 0.16, 0.13, 0.025);
      break;
    case 'sweep':
      layer('noise', 780, 1490, 0.045, 0.32);
      layer('noise', 245, 160, 0.064, 0.13);
      break;
    case 'rumble':
      layer('triangle', 124, 47, 0.165, 0.086);
      layer('noise', 780, 124, 0.215, 0.11);
      break;
    case 'axle':
      layer('sine', 91, 48, 0.115, 0.14);
      layer('noise', 391, 122, 0.103, 0.08);
      break;
    case 'abs':
      for (let j = 0; j < 3; j++) layer('triangle', 145, 62, 0.049, 0.043, 0.062 * j);
      break;
    case 'release':
      layer('noise', 3500, 590, 0.28, 0.45);
      layer('triangle', 109, 51, 0.1, 0.11, 0.08);
      break;
    case 'boost':
      layer('noise', 270, 3900, 0.54, 0.88);
      layer('sine', 57, 121, 0.19, 0.58);
      break;
    case 'pass':
      layer('noise', 1650, 180, 0.55, 0.72);
      layer('triangle', 310, 78, 0.088, 0.59);
      layer('sine', 740, 740, 0.065, 0.24, 0.14);
      layer('sine', 1109, 1109, 0.065, 0.29, 0.23);
      break;
    case 'splash':
      layer('noise', 800, 2700, 0.54, 0.57, 0, -0.8);
      layer('noise', 1650, 325, 0.42, 0.68, 0.052, 0.8);
      break;
    case 'thunder':
      layer('noise', 380, 52, 0.85, 1.7);
      layer('sine', 72, 29, 0.16, 1.36);
      layer('noise', 165, 40, 0.72, 2.4, 0.32, -side);
      break;
    case 'finish':
      [330, 494, 659, 988].forEach((f, i) => layer('triangle', f, f, 0.13, 0.72, i * 0.108, i * 0.28 - 0.42));
      break;
  }
}
function mixRoadAudio(on, t, rpm, throttle, gear) {
  if (!transientBus) return;
  const running = on && mode === 'racing',
    speed = human.v;
  transientBus.gain.setTargetAtTime(
    on || modal === 'result' || modal === 'trialResult' || modal === 'activityResult' ? 1 : 0,
    t,
    0.014,
  );
  if (running && gear !== lastGear && speed > 9) soundCue('shift');
  if (running && lastThrottle && !throttle && rpm > 4100) soundCue('release');
  const water = running && standingWater(human) > 0.18;
  if (water && !lastWater) soundCue('splash');
  lastWater = water;
  lastThrottle = running && throttle;
  rushGain.gain.setTargetAtTime(running ? (rush.active ? 0.32 : rush.drafting ? 0.089 : 0) : 0, t, 0.081);
  spool.frequency.setTargetAtTime(420 + rpm * 0.19, t, 0.18);
  spoolGain.gain.setTargetAtTime(
    running && throttle
      ? (prefs.engines / 100) * (0.003 + 0.012 * (rpm / 7900) ** 3) * (rush.active ? 1.9 : 1)
      : 0,
    t,
    0.092,
  );
  wallBus.gain.setTargetAtTime(running && sheltered() ? 1 : 0, t, 0.095);
  intakePan.pan.setTargetAtTime(clamp(-human.sideV * 0.035 + human.steer * 0.13, -0.45, 0.45), t, 0.08);
  echoGain.gain.setTargetAtTime(
    running && sheltered() ? 0.36 : running && ['neon', 'old'].includes(route.zone) ? 0.29 : 0,
    t,
    0.075,
  );
}

let lastRattle = 0,
  lastStroke = 0,
  lastAbs = 0;
function contactAudio(c, on, t, watching) {
  if (!on || (mode !== 'racing' && !watching) || c.v < 5) return;
  const edge = Math.abs(c.d) + 0.86;
  if (edge > 7.05 && edge < 7.78 && t - lastRattle > Math.max(0.052, 1.85 / c.v)) {
    soundCue('rumble', Math.sign(c.d) * 0.72);
    lastRattle = t;
  }
  if (!watching && Math.abs(c.o.userData.suspension.travelV) > 0.23 && t - lastStroke > 0.24) {
    soundCue('axle', clamp(c.d / 8, -0.81, 0.81));
    lastStroke = t;
  }
  if (!watching && c.tires?.abs && t - lastAbs > 0.19) {
    soundCue('abs');
    lastAbs = t;
  }
}
