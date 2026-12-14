'use strict';
function cabinActive() {
  return (
    prefs.camera === 3 &&
    (mode === 'racing' || mode === 'count' || mode === 'loading') &&
    modal !== 'photo' &&
    modal !== 'replay' &&
    !view.backwards
  );
}
function wiperPhase() {
  if (!route.wet || sheltered() || weatherFront.rain.value < 0.012) return 0;
  const rate = skyMode() === 3 ? 1.12 : skyMode() === 5 ? 1 : 0.66;
  return (elapsed * rate) % 1;
}
function cabinWipe() {
  return 0.08 + 1.93 * 0.5 * (1 - Math.cos(wiperPhase() * Math.PI * 2));
}
// A local metre-scale cockpit scene with a fixed field of view. The distant
// camera can widen during a boost without distorting the steering wheel.
const cabin = (() => {
  let dash = null;
  function build() {
    const room = new T.Scene(),
      lens = new T.PerspectiveCamera(60, 1, 0.025, 4);
    const cockpit = new T.Group();
    room.add(cockpit);
    const tunnelWarm = new T.Color(0xffa53a);
    const light = new T.DirectionalLight(0xffe6c6, 2.1);
    light.position.set(-1.3, 1, 0.86);
    const fill = new T.HemisphereLight(0xdee7ff, 0x444755, 1.9);
    const rimLight = new T.DirectionalLight(0x95c1ff, 1.08);
    rimLight.position.set(1, 1, -1.7);
    room.add(light, fill, rimLight);
    const stitched = mat(0x252731, { roughness: 0.71 }),
      rubber = mat(0x14151a, { roughness: 0.83 });
    const leather = mat(0x161922, { roughness: 0.65 }),
      black = mat(0x070810, { roughness: 0.5 });
    const aluminum = mat(0xb4bfcd, { metalness: 0.48, roughness: 0.34 });
    const titanium = mat(0x414858, { metalness: 0.33, roughness: 0.25 });
    const accent = new T.MeshBasicMaterial({ color: 0xb6f949 });
    const needle = new T.MeshBasicMaterial({ color: 0xff5334 });
    const badge = new T.MeshBasicMaterial({ color: 0xd9e6f4 });
    const weave = carbonFinish();
    const curve = (root, m, r, pts, N = 28) => {
      const path = new T.CatmullRomCurve3(pts.map((q) => new T.Vector3(...q)));
      return mesh(new T.TubeGeometry(path, N, r, 9, false), m, root);
    };
    const dashLine = (x, y, z) => [x, y - 0.052 * x * x, z - 0.13 * x * x];
    const panel = (m, y, z, r) => {
      const pts = [];
      for (let j = -18; j <= 18; j++) pts.push(dashLine(j * 0.11, y, z));
      return curve(cockpit, m, r, pts, 60);
    };
    panel(stitched, -0.365, -0.91, 0.146);
    panel(weave, -0.42, -0.8, 0.141);
    panel(leather, -0.469, -0.636, 0.09);
    panel(titanium, -0.282, -0.764, 0.009);
    panel(accent, -0.293, -0.753, 0.002);
    panel(black, -0.304, -0.75, 0.004);
    panel(aluminum, -0.239, -0.842, 0.002);
    for (let i = -16; i <= 16; i++) {
      const x = i * 0.037;
      const l = block(cockpit, black, x, -0.224 - 0.054 * x * x, -0.929 - 0.13 * x * x, 0.031, 0.009, 0.042);
      l.rotation.y = 0.27 * x;
      l.rotation.z = -0.106 * x;
    }
    const pillars = [];
    for (const sign of [-1, 1]) {
      const pillar = new T.Group();
      cockpit.add(pillar);
      pillars.push(pillar);
      const points = [
        [sign * 1.17, -0.565, -0.91],
        [sign * 1.01, -0.21, -0.91],
        [sign * 0.79, 0.39, -0.9],
        [sign * 0.65, 0.58, -0.91],
      ];
      curve(pillar, rubber, 0.085, points);
      curve(
        pillar,
        leather,
        0.063,
        points.map(([x, y, z]) => [x + sign * 0.012, y, z + 0.035]),
      );
      curve(
        pillar,
        titanium,
        0.004,
        points.map(([x, y, z]) => [x - sign * 0.033, y, z + 0.085]),
      );
      curve(
        pillar,
        black,
        0.011,
        points.map(([x, y, z]) => [x - sign * 0.075, y, z + 0.038]),
      );
      const vent = new T.Group();
      cockpit.add(vent);
      vent.position.set(sign * 0.44, -0.332, -0.694);
      vent.rotation.y = -sign * 0.31;
      mesh(new T.TorusGeometry(0.065, 0.005, 8, 48), aluminum, vent);
      mesh(new T.TorusGeometry(0.058, 0.007, 8, 48), black, vent);
      mesh(new T.CircleGeometry(0.058, 40), rubber, vent, 0, 0, -0.01);
      for (let j = -3; j <= 3; j++) {
        block(
          vent,
          titanium,
          0,
          j * 0.013,
          0.002,
          2 * Math.sqrt(0.053 ** 2 - (j * 0.013) ** 2),
          0.006,
          0.014,
        ).rotation.x = 0.34;
      }
      block(vent, aluminum, 0, 0, 0.014, 0.026, 0.008, 0.01);
    }
    curve(
      cockpit,
      leather,
      0.128,
      [
        [-1.95, 0.49, -0.93],
        [-0.81, 0.61, -0.94],
        [0, 0.65, -0.94],
        [0.81, 0.61, -0.94],
        [1.95, 0.49, -0.93],
      ],
      48,
    );
    const brow = [
      [-0.286, -0.29, -0.71],
      [-0.21, -0.206, -0.69],
      [-0.152, -0.169, -0.7],
      [0, -0.157, -0.708],
      [0.152, -0.169, -0.7],
      [0.21, -0.206, -0.69],
      [0.286, -0.29, -0.71],
    ];
    curve(cockpit, rubber, 0.032, brow, 40);
    curve(
      cockpit,
      stitched,
      0.025,
      brow.map(([x, y, z]) => [x, y + 0.013, z + 0.007]),
      40,
    );
    const pod = block(cockpit, black, 0, -0.27, -0.711, 0.403, 0.22, 0.076);
    pod.rotation.x = -0.14;
    const screen = document.createElement('canvas');
    screen.width = 1024;
    screen.height = 384;
    const ctx = screen.getContext('2d');
    const lcd = new T.CanvasTexture(screen);
    lcd.colorSpace = T.SRGBColorSpace;
    lcd.generateMipmaps = false;
    lcd.minFilter = T.LinearFilter;
    const display = mesh(
      new T.PlaneGeometry(0.31, 0.116),
      new T.MeshBasicMaterial({ map: lcd }),
      cockpit,
      0,
      -0.235,
      -0.656,
    );
    display.rotation.x = -0.14;
    const wheel = new T.Group();
    cockpit.add(wheel);
    wheel.position.set(0, -0.279, -0.455);
    wheel.scale.setScalar(1.235);
    wheel.rotation.order = 'XYZ';
    wheel.rotation.x = -0.124;
    const torus = (r, t, m, z = 0) => mesh(new T.TorusGeometry(r, t, 18, 96), m, wheel, 0, 0, z);
    torus(0.165, 0.0184, leather);
    torus(0.163, 0.0011, titanium, 0.0186);
    torus(0.15, 0.0012, stitched, 0.011);
    for (let side of [-1, 1]) {
      const grip = mesh(new T.TorusGeometry(0.164, 0.0198, 12, 35, 0.86), rubber, wheel);
      grip.rotation.z = side > 0 ? -0.44 : Math.PI - 0.44;
      const spoke = block(wheel, weave, side * 0.091, 0.019, 0, 0.155, 0.05, 0.022);
      spoke.rotation.z = side * 0.19;
      block(wheel, titanium, side * 0.09, 0.001, 0.012, 0.127, 0.006, 0.003).rotation.z = side * 0.19;
      const pad = block(cockpit, aluminum, side * 0.145, -0.191, -0.497, 0.028, 0.102, 0.008);
      pad.rotation.z = side * -0.24;
      block(cockpit, black, side * 0.15, -0.161, -0.49, 0.012, 0.002, 0.003);
      if (side > 0) block(cockpit, black, side * 0.15, -0.161, -0.49, 0.002, 0.012, 0.003);
      for (let j = 0; j < 3; j++) {
        const key = mesh(
          cylinder,
          j === 2 ? (side > 0 ? needle : accent) : titanium,
          wheel,
          side * (0.067 + j * 0.025),
          0.023 + 0.005 * j,
          0.018,
        );
        key.rotation.x = Math.PI * 0.5;
        key.scale.set(0.008, 0.009, 0.008);
      }
    }
    for (const [w, m, x] of [
      [0.021, accent, 0],
      [0.003, titanium, 0.015],
      [0.003, titanium, -0.015],
    ]) {
      const tape = mesh(new T.TorusGeometry(0.165, 0.0192, 12, 12, w / 0.165), m, wheel);
      tape.rotation.z = Math.PI * 0.5 - (w * 0.5 + x) / 0.165;
    }
    const hub = mesh(cylinder, rubber, wheel, 0, 0, 0.001);
    hub.scale.set(0.059, 0.048, 0.059);
    hub.rotation.x = Math.PI * 0.5;
    for (let j = 0; j < 3; j++)
      block(wheel, j === 2 ? accent : badge, (j - 1) * 0.014, 0.012, 0.026, 0.008, 0.022, 0.003).rotation.z =
        -0.39;
    for (let j = 0; j < 8; j++) {
      const t = j * Math.PI * 0.25;
      const bolt = mesh(cylinder, aluminum, wheel, Math.sin(t) * 0.052, Math.cos(t) * 0.052, 0.027);
      bolt.rotation.x = 1.57;
      bolt.scale.set(0.0025, 0.002, 0.0025);
    }
    const sweep = [];
    for (const x of [-0.46, 0.19]) {
      const arm = new T.Group();
      room.add(arm);
      arm.position.set(x, -0.38, -0.94);
      block(arm, black, 0.17, 0, 0, 0.34, 0.009, 0.009);
      block(arm, titanium, 0.23, 0.002, 0.006, 0.188, 0.002, 0.005);
      block(arm, rubber, 0.482, 0.006, 0.003, 0.43, 0.009, 0.017);
      block(arm, black, 0.482, 0.012, 0.003, 0.432, 0.003, 0.012);
      block(arm, stitched, 0.382, 0.004, 0.001, 0.115, 0.016, 0.018);
      sweep.push(arm);
    }
    let previous = '',
      tone = -1,
      phase = 0;
    const text = (v, x, y, size, color, align = 'center') => {
      ctx.font = 'italic 900 ' + size + 'px Arial';
      ctx.textAlign = align;
      ctx.fillStyle = color;
      ctx.fillText(String(v), x, y);
    };
    function draw() {
      const speed = Math.round(human.v * 3.6),
        gear = gearFor(human.v),
        rpm = rpmAt(human.v, gear);
      const energy = Math.floor(rush.energy * 100),
        red = rpm > 6400;
      const key = [
        speed,
        gear,
        Math.floor(rpm / 80),
        energy,
        trial,
        prefs.car,
        human.braking,
        Math.floor(elapsed * 0.5),
      ].join('/');
      if (key === previous) return;
      previous = key;
      ctx.fillStyle = '#070a11';
      ctx.fillRect(0, 0, 1024, 384);
      ctx.fillStyle = '#161c29';
      ctx.fillRect(0, 87, 1024, 5);
      const lime = red ? '#ff5426' : '#ceff40';
      for (let i = 0; i < 34; i++) {
        ctx.fillStyle =
          i / 34 < rpm / 8000 ? (i < 25 ? '#c2ff37' : i < 29 ? '#ffbc34' : '#ff2b21') : '#293044';
        ctx.fillRect(20 + i * 29, 12, 23, 49);
      }
      ctx.strokeStyle = lime;
      ctx.lineWidth = 5;
      ctx.strokeRect(232, 114, 128, 171);
      text(gear, 288, 252, 143, lime);
      text(speed, 599, 271, 207, '#f8fcff');
      text('КМ/Ч', 617, 325, 42, '#c4cce1');
      text('ОБ/МИН', 123, 161, 33, '#b4c0d0');
      text(Math.round(rpm / 10) * 10, 123, 220, 53, '#eff3ff');
      text(human.braking ? 'ТОРМОЗ' : 'NCS', 126, 296, 38, human.braking ? '#ff5238' : lime);
      text(trial ? 'КРУГ' : 'N₂O', 895, 157, 39, '#9cc1ed');
      text(trial ? Math.max(1, Math.trunc(human.s / length) + 1) : energy + '%', 892, 225, 56, '#67d7ff');
      ctx.fillStyle = '#283047';
      ctx.fillRect(50, 356, 924, 16);
      ctx.fillStyle = trial ? lime : '#57d5ff';
      ctx.fillRect(50, 356, 924 * (trial ? ((human.s + length) % length) / length : energy / 100), 16);
      lcd.needsUpdate = true;
    }
    return () => {
      draw();
      if (tone !== prefs.car) {
        tone = prefs.car;
        accent.color.set(
          [0xc3ff39, 0x7fe3ff, 0xff6d43, 0x87f6d5, 0xe6f1ff, 0xffc246, 0xff664e, 0x33d0ff, 0xd3ff45][tone],
        );
      }
      const shadow = sheltered() ? 0.52 : dusk.amount.value;
      fill.intensity = 2.2 - 1.42 * shadow;
      light.intensity = route.wet ? 0.97 : 2.55 - shadow * 1.88;
      light.position.copy(sky.sun);
      light.position.applyQuaternion(human.o.quaternion.clone().invert());
      light.position.z *= -1;
      light.color.copy(sheltered() ? tunnelWarm : windowCabinSun());
      wheel.rotation.z = -human.steer * (0.42 + 0.7 * Math.exp(-human.v * 0.078));
      const susp = human.o.userData.suspension;
      cockpit.rotation.z = -0.24 * susp.roll;
      cockpit.position.x = -human.sideV * 0.00115;
      cockpit.position.y = susp.travel * 0.24 + susp.pitch * 0.094;
      const angle = cabinWipe(),
        cycle = wiperPhase();
      if (cycle > 0 && !modal && (cycle < phase || (cycle >= 0.5 && phase < 0.5)))
        soundCue('sweep', cycle < 0.5 ? -0.25 : 0.25);
      phase = cycle;
      sweep.forEach((a) => (a.rotation.z = angle));
      lens.aspect = camera.aspect;
      lens.updateProjectionMatrix();
      pillars.forEach((group) => (group.scale.x = lens.aspect / 1.76));
      const clear = renderer.autoClear,
        shadows = renderer.shadowMap.autoUpdate;
      try {
        renderer.autoClear = false;
        renderer.shadowMap.autoUpdate = false;
        renderer.clearDepth();
        renderer.render(room, lens);
      } finally {
        renderer.autoClear = clear;
        renderer.shadowMap.autoUpdate = shadows;
      }
    };
  }
  return () => {
    const on = cabinActive();
    el('hud').classList.toggle('cockpit', on);
    if (!on) return;
    dash ??= build();
    dash();
  };
})();
function windowCabinSun() {
  return light.color;
}
