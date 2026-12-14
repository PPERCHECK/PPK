'use strict';
// A real camera in the showroom for the selected car, including installed parts.
// Only draw on entry, selection changes and pointer motion. Never serialize the framebuffer.
const showroomCard = (() => {
  const tile = el('allCars'),
    art = tile.querySelector('.art');
  const preview = document.createElement('canvas');
  preview.setAttribute('aria-hidden', 'true');
  preview.id = 'modelView';
  art.append(preview);
  const c = preview.getContext('2d', { alpha: false });
  const rating = document.createElement('span');
  rating.id = 'carRating';
  tile.append(rating);
  let current = null,
    last = 0,
    start = 0,
    pointer = 0,
    display = 0,
    zoom = 0,
    hover = false,
    lastView = '';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  tile.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch' || reduced.matches) return;
    const r = tile.getBoundingClientRect();
    pointer = clamp(((e.clientX - r.left) / r.width) * 2 - 1, -1, 1);
    hover = true;
  });
  tile.addEventListener('pointerleave', () => {
    pointer = 0;
    hover = false;
  });
  function render(t) {
    if (!startup.ready || startup.assets || !human || !el('showroom').hidden || modal || document.hidden)
      return;
    const viewKey = [innerWidth, innerHeight, prefs.quality, prefs.balanced, prefs.scale].join('/');
    const change = current !== human || lastView !== viewKey;
    if (change) {
      lastView = viewKey;
      current = human;
      start = t;
      display = 0;
      zoom = 0;
      const level = prefs.team.parts[prefs.car].reduce((a, b) => a + b, 0);
      rating.textContent = Math.round(human.spec.max * 3.6) + ' км/ч' + (level ? '　↑ ' + level + '/12' : '');
      const w = clamp(Math.round(tile.clientWidth * devicePixelRatio * 1.5), 600, 1350);
      preview.width = w;
      preview.height = Math.round((w * tile.clientHeight) / Math.max(1, tile.clientWidth));
    }
    const age = t - start;
    if (
      !change &&
      (t - last < 48 ||
        reduced.matches ||
        (age > 2550 && Math.abs(pointer - display) < 0.002 && Math.abs(zoom - Number(hover)) < 0.002))
    )
      return;
    display = mix(display, pointer, 0.21);
    zoom = mix(zoom, Number(hover), 0.22);
    last = t;
    const intro = reduced.matches ? 0 : 1 - T.MathUtils.smoothstep(age, 100, 2250);
    const object = human.o;
    studio ??= createStudio();
    const parent = object.parent,
      position = object.position.clone(),
      rotation = object.quaternion.clone();
    const saved = {
      fov: camera.fov,
      aspect: camera.aspect,
      position: camera.position.clone(),
      orientation: camera.quaternion.clone(),
    };
    try {
      scene.userData.card = true;
      studio.room.add(object);
      object.position.set(0, 0.01, 0);
      object.rotation.set(0, 0, 0);
      const yaw = -0.84 - 0.35 * display - 0.18 * intro,
        distance = 6.45 + 0.84 * intro - 0.22 * zoom;
      const aspect = preview.width / preview.height;
      camera.aspect = aspect;
      camera.fov = (2 * Math.atan(Math.max(1.43, 2.96 / aspect) / distance) * 180) / Math.PI;
      camera.position.set(
        Math.sin(yaw) * distance,
        1.56 + 0.86 * intro - 0.17 * zoom,
        Math.cos(yaw) * distance,
      );
      camera.lookAt(Math.cos(yaw) * 0.04, 0.55, -Math.sin(yaw) * 0.04);
      camera.updateProjectionMatrix();
      camera.updateMatrixWorld();
      studioFrame();
      renderGame();
      c.drawImage(renderer.domElement, 0, 0, preview.width, preview.height);
      preview.classList.add('rendered');
    } finally {
      scene.userData.card = false;
      parent.add(object);
      object.position.copy(position);
      object.quaternion.copy(rotation);
      object.updateMatrixWorld();
      camera.aspect = saved.aspect;
      camera.fov = saved.fov;
      camera.position.copy(saved.position);
      camera.quaternion.copy(saved.orientation);
      camera.updateProjectionMatrix();
      camera.updateMatrixWorld();
    }
  }
  return render;
})();
