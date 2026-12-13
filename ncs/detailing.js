'use strict';
// A film in local space stays fixed to the rocker panels while the car turns.
// The buildup is measured per car, including the opponents, during the physics tick.
function roadFilmStep(car, dt) {
  const film = car.o.userData.film;
  const speed = Math.min(1, car.v / 24);
  const verge = T.MathUtils.smoothstep(Math.abs(car.d), 7.1, 8.3);
  const water = route.wet && !covered(car.s);
  const deposition = (water ? 0.23 : 0.54) * verge;
  const wash = water ? 0.085 : 0.006;
  film.value = clamp(film.value + speed * dt * (deposition - wash), 0, 1);
}
function surfaceWear(shader, root, id) {
  shader.uniforms.filmAmount = root.userData.film;
  shader.uniforms.pearlTint = { value: bodyStyle(id).finish === 3 ? 1 : 0 };
  shader.fragmentShader =
    'uniform float filmAmount,pearlTint;\n' +
    shader.fragmentShader.replace(
      '#include <opaque_fragment>',
      `
  {
    float weight=${id === 0 ? '1.' : 'mask*(1.-smoothstep(-.02,.0,outline))'};
    vec3 incline=normalize(normal);
    float tilt=1.-clamp(dot(incline,normalize(vViewPosition)),0.,1.);
    vec2 coating=(decalPos.xz+decalPos.y*vec2(.72,.93));
    if(pearlTint>.5){
      vec3 hue=.63+.37*cos(vec3(.32,2.38,4.52)+4.8*tilt);
      float lightness=dot(outgoingLight,vec3(.21,.72,.07));
      outgoingLight=mix(outgoingLight,outgoingLight*(.56+.78*hue)+lightness*hue*.69,weight*.83);
    }
    if(filmAmount>.001){
      float height=decalPos.y;
      float plume=smoothstep(.15,.83,abs(decalPos.x))*(1.-smoothstep(-1.25,1.4,decalPos.z));
      float rangeWeight=1.-smoothstep(.17,.61+.29*plume,height);
      vec2 uv=coating*vec2(54.,35.);
      vec2 footprint=fwidth(uv);
      vec2 cell=floor(uv);
      vec3 q=fract(cell.xyx*vec3(.107,.103,.119));q+=dot(q,q.yzx+33.33);
      float breakup=fract((q.x+q.y)*q.z);
      float coarse=sin(14.*coating.x+15.*sin(coating.y*3.1))*.12;
      float patches=mix(breakup,.51,smoothstep(.45,1.7,max(footprint.x,footprint.y)));
      float coverage=clamp(rangeWeight*(.52+.58*patches+coarse),0.,1.)*filmAmount;
      vec3 earth=vec3(.20,.126,.069)*(.35+min(dot(outgoingLight,vec3(1.)),1.));
      outgoingLight=mix(outgoingLight,earth,coverage*.87);
    }
  }
  #include <opaque_fragment>`,
    );
}
// Model the narrow borders, cell depth and open centre of each intake cell as
// one surface. These are then packed with the other pieces of the front fascia.
function ventMesh(root, material, halfWidth, y, z, rows, radius) {
  const pos = [],
    indices = [];
  for (let row = 0; row < rows; row++) {
    const step = Math.sqrt(3) * radius;
    const steps = Math.floor(halfWidth / step);
    for (let i = -steps; i < steps; i++) {
      const x = (i + 0.5 * (row % 2)) * step;
      const cy = y + (row - (rows - 1) * 0.5) * radius * 1.5;
      const first = pos.length / 3;
      for (let j = 0; j < 6; j++) {
        const a = (j * Math.PI) / 3,
          dx = radius * Math.sin(a),
          dy = radius * Math.cos(a);
        for (const [k, d] of [
          [1, 0],
          [0.8, 0],
          [0.78, 0.008],
        ]) {
          pos.push(x + k * dx, cy + k * dy, z - Math.sign(z) * d);
        }
        const u = first + 3 * j,
          v = first + 3 * ((j + 1) % 6);
        for (let l = 0; l < 2; l++) indices.push(u + l, v + l, v + l + 1, v + l + 1, u + l + 1, u + l);
      }
    }
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  mesh(geo, material, root);
}
function detailVela(p, chrome, carbon, red) {
  const weave = mat(0x4a4b51, { roughness: 0.43, metalness: 0.75, side: T.DoubleSide });
  ventMesh(p, weave, 0.731, 0.302, 2.302, 6, 0.0195);
  ventMesh(p, weave, 0.758, 0.307, -2.305, 6, 0.021);
  // A pair of angled satin badges and the inset central stop lamp.
  const satin = mat(0xcfd3de, { metalness: 0.91, roughness: 0.28 });
  for (const s of [-1, 1]) {
    block(p, satin, s * 0.031, 0.775, -2.3, 0.082, 0.016, 0.018).rotation.z = s * 0.48;
    block(p, chrome, s * 0.046, 0.766, -2.301, 0.042, 0.006, 0.02).rotation.z = s * 0.47;
    block(p, carbon, s * 0.52, 0.169, -2.303, 0.37, 0.025, 0.085);
    block(p, red, s * 0.687, 0.181, -2.34, 0.103, 0.013, 0.008);
  }
  block(p, carbon, 0, 0.187, -2.337, 0.236, 0.065, 0.028);
  for (let i = -5; i < 6; i++) block(p, red, i * 0.017, 0.193, -2.356, 0.012, 0.019, 0.008);
}
