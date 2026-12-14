'use strict';
// A conservative render resolution governor. The user's scale is always the upper
// bound. Frame pacing measurements exclude menus, countdowns and background tabs.
const renderBudget = (() => {
  let start = 0,
    previous = 0,
    count = 0,
    sum = 0,
    stable = 0,
    subject = null,
    frameNumber = 0;
  let factor = 1;
  function reset() {
    start = previous = count = sum = stable = frameNumber = 0;
    subject = null;
    factor = 1;
  }
  function apply(next) {
    const value = clamp(Math.round(next * 20) / 20, 0.6, 1);
    if (value === factor) return;
    factor = value;
    resize();
  }
  function update(t) {
    const active = mode === 'racing' && !modal && !dialOpen && !document.hidden;
    if (!prefs.adaptive || !active) {
      if (factor !== 1 && (!prefs.adaptive || mode !== 'racing' || modal === 'photo' || modal === 'replay'))
        apply(1);
      start = previous = count = sum = 0;
      return;
    }
    if (subject !== human) {
      reset();
      subject = human;
      resize();
    }
    frameNumber++;
    const step = t - previous;
    previous = t;
    if (!start) start = t;
    if (t - start < 1250 || step < 2 || step > 125) return;
    sum += step;
    count++;
    if (sum < 1050) return;
    const target = [0, 60, 90, 120][prefs.adaptive];
    const fps = (count * 1000) / sum;
    if (fps < target * 0.967) {
      stable = 0;
      apply(factor - Math.min(0.2, Math.max(0.05, (1 - Math.sqrt(fps / target)) * 0.76)));
    } else if (fps > target * 1.08 || (fps >= target * 0.989 && factor < 1)) {
      // Try a single step up only after several good samples, so VSync at
      // 60 Hz cannot keep reallocating the buffers near the target.
      if (++stable >= 5) {
        apply(factor + 0.05);
        stable = 0;
      }
    } else stable = 0;
    count = sum = 0;
  }
  function interval() {
    if (prefs.quality !== 2) return 1;
    return prefs.balanced || factor < 0.86 ? (factor < 0.7 ? 3 : 2) : 1;
  }
  return {
    update,
    reset,
    interval,
    get factor() {
      return factor;
    },
    get frame() {
      return frameNumber;
    },
  };
})();
// Soft shadows on road receivers. Search for nearby blockers on the sun's
// orthographic shadow map. Increase filter width with the blocker separation.
function solarPenumbra(shader) {
  const base = T.ShaderChunk.shadowmap_pars_fragment;
  const marker = 'if ( frustumTest ) {';
  if (!base.includes(marker)) return;
  const chunk = base.replace(
    marker,
    marker +
      `
    if(shadowMapSize.x>3500.0){
      vec2 uv=shadowCoord.xy;
      float z=shadowCoord.z;
      vec2 px=1./shadowMapSize;
      // The receiver plane slope avoids self-shadowing on steep roads.
      vec2 dx=dFdx(uv),dy=dFdy(uv);
      float det=dx.x*dy.y-dx.y*dy.x;
      vec2 grad=clamp((vec2(dy.y,-dy.x)*dFdx(z)+vec2(-dx.y,dx.x)*dFdy(z))*
         sign(det)/max(1e-13,abs(det)),vec2(-2.8),vec2(2.8));
      float total=0.,blockers=0.;
      for(int k=0;k<8;k++){
        float a=float(k)*2.399963;
        vec2 shift=vec2(cos(a),sin(a))*px*sqrt(float(k)) * 1.77;
        float test=unpackRGBAToDepth(texture2D(shadowMap,uv+shift));
        float distanceZ=z+dot(grad,shift)-test;
        if(distanceZ>.00009){
          blockers+=1.;
          total+=distanceZ;
        }
      }
      if(blockers<.5 || blockers>7.5)return 1.-step(.5,blockers);
      float radius=clamp(total/blockers*264.*.47,1.08,5.1);
      float visibility=0.;
      for(int j=0;j<20;j++){
        float angle=float(j)*2.399963;
        vec2 ss=vec2(cos(angle),sin(angle))*sqrt((float(j)+.5)*.05)*radius*px;
        float depthOnMap=unpackRGBAToDepth(texture2D(shadowMap,uv+ss));
        visibility+=step(z+dot(grad,ss),depthOnMap);
      }
      return visibility*.05;
    }
  `,
  );
  shader.fragmentShader = shader.fragmentShader.replace('#include <shadowmap_pars_fragment>', chunk);
}

// The original terrain covers the whole valley. Split its index, sharing vertex
// buffers and normals, so main, mirror and cube cameras each cull unseen tiles.
function clusterLandscape(rootMesh, chunks, groundGrid = false) {
  const geo = rootMesh.geometry,
    idx = geo.index.array;
  const pos = geo.attributes.position;
  const groups = Array.from({ length: groundGrid ? chunks * chunks : chunks }, () => []);
  const across = groundGrid ? Math.round(Math.sqrt(pos.count)) - 1 : 0;
  for (let i = 0; i < idx.length; i += 3) {
    let group = Math.floor((i * chunks) / idx.length);
    if (groundGrid) {
      const cell = Math.floor(i / 6);
      group =
        Math.floor(((cell % across) * chunks) / across) +
        chunks * Math.floor((Math.floor(cell / across) * chunks) / across);
    }
    groups[group].push(idx[i], idx[i + 1], idx[i + 2]);
  }
  const v = new T.Vector3(),
    parent = rootMesh.parent;
  rootMesh.removeFromParent();
  for (const subset of groups) {
    if (!subset.length) continue;
    const g = new T.BufferGeometry();
    for (const [key, attribute] of Object.entries(geo.attributes)) g.setAttribute(key, attribute);
    g.setIndex(subset);
    const box = new T.Box3();
    for (const i of subset) box.expandByPoint(v.fromBufferAttribute(pos, i));
    g.boundingBox = box.expandByScalar(0.35);
    g.boundingSphere = g.boundingBox.getBoundingSphere(new T.Sphere());
    const part = mesh(g, rootMesh.material, parent);
    part.receiveShadow = rootMesh.receiveShadow;
    part.castShadow = rootMesh.castShadow;
    part.userData = { ...rootMesh.userData, sectorMesh: true };
  }
}
