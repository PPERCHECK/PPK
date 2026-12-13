'use strict';
// A separate rear camera is composited after the main tone-mapping pass.
// Its low-latency target is shared across races and never read back to the CPU.
const cabinMirror = (() => {
  const rear = new T.PerspectiveCamera(18, 5.25, 0.25, 1350);
  const target = new T.WebGLRenderTarget(630, 120, { minFilter: T.LinearFilter, magFilter: T.LinearFilter });
  const screen = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const plate = new T.Mesh(
    new T.PlaneGeometry(2, 2),
    new T.ShaderMaterial({
      uniforms: { image: { value: target.texture } },
      depthWrite: false,
      depthTest: false,
      vertexShader: `
    varying vec2 vUv;
    void main(){vUv=vec2(1.-uv.x,uv.y);gl_Position=vec4(position.xy,0.,1.);}`,
      fragmentShader: `
    uniform sampler2D image;
    varying vec2 vUv;
    void main(){
      vec2 p=vUv-.5;
      vec3 c=texture2D(image,vUv).rgb*vec3(.86,.95,1.);
      gl_FragColor=vec4(c*(1.-dot(p,p)*.55),1.);
      #include <colorspace_fragment>
    }`,
    }),
  );
  plate.frustumCulled = false;
  const viewport = new T.Vector4(),
    look = new T.Vector3();
  let stamp = 0,
    previous = null;
  return (t) => {
    const display = !!prefs.mirror && mode === 'racing' && !modal && !keys.has('KeyV');
    const frame = el('rearFrame');
    frame.hidden = !display;
    el('hud').classList.toggle('hasMirror', display);
    if (!display) return;
    const width = Math.round(Math.min(innerWidth * 0.29, innerHeight * 0.49)),
      height = Math.round(width / 5.25);
    const x = Math.round((innerWidth - width) / 2),
      y = Math.round(innerHeight * 0.03);
    const saveClear = renderer.autoClear,
      shadow = renderer.shadowMap.autoUpdate;
    renderer.getViewport(viewport);
    const visibility = human.o.visible;
    const hidden = [];
    try {
      if (previous !== human || t - stamp > 47) {
        stamp = t;
        previous = human;
        rear.position.set(0, 1.31, -2.14).applyQuaternion(human.o.quaternion).add(human.o.position);
        look.set(0, 0.64, -21).applyQuaternion(human.o.quaternion).add(human.o.position);
        rear.lookAt(look);
        human.o.visible = false;
        for (const mesh of landGroup.children)
          if (mesh.visible && mesh.userData.probeSkip) {
            hidden.push(mesh);
            mesh.visible = false;
          }
        renderer.shadowMap.autoUpdate = false;
        renderer.setRenderTarget(target);
        renderer.render(scene, rear);
        renderer.setRenderTarget(null);
      }
      renderer.autoClear = false;
      renderer.setViewport(x, innerHeight - y - height, width, height);
      renderer.render(plate, screen);
    } finally {
      hidden.forEach((mesh) => (mesh.visible = true));
      human.o.visible = visibility;
      renderer.autoClear = saveClear;
      renderer.shadowMap.autoUpdate = shadow;
      renderer.setRenderTarget(null);
      renderer.setViewport(viewport);
    }
  };
})();
