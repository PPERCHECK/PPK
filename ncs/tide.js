'use strict';
// Depth is sampled from the track's real height field. Use denser spacing by the coast.
function bayWater(ground) {
  const geo = new T.PlaneGeometry(1, 1, 135, 174);
  const a = geo.attributes.position;
  const shelf = new Float32Array(a.count);
  for (let i = 0; i < a.count; i++) {
    const u = a.getX(i) + 0.5,
      v = 0.5 - a.getY(i);
    const x = 18 + 158 * u + 1570 * Math.pow(u, 11);
    const z = (v - 0.5) * 760 + 1010 * Math.pow(2 * v - 1, 15);
    a.setXYZ(i, x, -3.3, z);
    shelf[i] = clamp(-3.3 - ground(x, z), -6, 32);
  }
  geo.setAttribute('shelf', new T.BufferAttribute(shelf, 1));
  geo.computeBoundingSphere();
  const shader = new T.ShaderMaterial({
    uniforms: {
      clock: { value: 0 },
      skyPhoto: { value: scene.background },
      horizon: { value: scene.fog.color },
      solar: { value: sky.sun },
      dark: dusk.amount,
      warm: dusk.warm,
      storm: rainCoat,
      flash: lightning,
      overcast: { value: skyMode() === 4 ? 1 : 0 },
    },
    vertexShader: `
    varying vec3 sea;
    varying float depthM;
    uniform float clock,storm;
    attribute float shelf;
    void main(){
      vec2 p=position.xz;
      float wave=sin(p.x*.376+p.y*.197+clock*1.83)+.48*sin(p.x*-.192+p.y*.54-clock*2.7)+.42*sin(p.x*.672+p.y*.091+clock*2.42);
      sea=position;
      sea.y+=wave*(.089+.084*storm)*(1.-smoothstep(80.,275.,p.x))*smoothstep(-2.,3.,shelf);
      depthM=shelf+sea.y+3.3;
      gl_Position=projectionMatrix*viewMatrix*vec4(sea,1.);
    }`,
    fragmentShader: `
    varying vec3 sea;
    varying float depthM;
    uniform sampler2D skyPhoto;
    uniform vec3 solar,horizon;
    uniform float clock,dark,warm,storm,flash,overcast;
    float hash(vec2 p){
      vec3 v=fract(p.xyx*vec3(.1031,.103,.0973));
      v+=dot(v,v.yzx+33.33);
      return fract((v.x+v.z)*v.y);
    }
    float chop(vec2 v){
      vec2 k=floor(v);vec2 f=fract(v);f=f*f*(3.-2.*f);
      return mix(mix(hash(k),hash(k+vec2(1.,0.)),f.x),mix(hash(k+vec2(0.,1.)),hash(k+1.),f.x),f.y);
    }
    void main(){
      vec3 view=normalize(cameraPosition-sea);
      float range=length(cameraPosition-sea);
      vec2 p=sea.xz;
      float footprint=max(length(dFdx(p)),length(dFdy(p)));
      float roll=clock*(1.+.38*storm);
      vec2 wind=vec2(roll,-.13*roll);
      vec2 slope=.034*vec2(1.,.51)*cos(dot(p,vec2(.376,.197))+clock*1.83);
      slope+=vec2(-.008,.022)*cos(dot(p,vec2(-.192,.54))-clock*2.7);
      slope+=vec2(.025,.003)*cos(dot(p,vec2(.672,.091))+clock*2.42);
      float swell=chop(p*vec2(.34,.16)+wind*.56);
      vec2 grain=vec2(chop(p*vec2(1.46,.51)+wind*1.21),chop(p*vec2(.62,1.3)+wind*.52));
      vec2 micro=vec2(chop(p*4.4-wind*1.8),chop(p.yx*3.13+wind*1.6));
      slope+=(grain-.5)*.177*(1.-smoothstep(.2,2.,footprint));
      slope+=(micro-.5)*.089*(1.-smoothstep(.07,.6,footprint));
      vec3 normal=normalize(vec3(-slope.x,1.-storm*.36,-slope.y));
      vec3 refl=reflect(-view,normal);
      float grazing=1.-clamp(dot(view,normal),0.,1.);
      float fr=.025+.975*pow(grazing,5.);
      vec2 skyUV=vec2(.5+atan(refl.z,refl.x)*.15915494,.5+asin(clamp(abs(refl.y),0.,1.))*.31830989);
      vec3 backdrop=texture2D(skyPhoto,skyUV).rgb;
      backdrop=mix(backdrop,horizon,.41+.52*dark);
      vec3 deep=mix(vec3(.014,.103,.145),vec3(.024,.326,.313),1.-smoothstep(.42,9.,depthM+swell));
      vec3 water=mix(deep,vec3(.037,.099,.149),storm)*(.68+swell*.44);
      vec3 c=mix(water*(1.-.86*dark),backdrop,fr*.92);
      float facing=max(0.,dot(refl,solar));
      float softness=1.-smoothstep(.05,1.23,footprint);
      vec3 sparkle=mix(mix(vec3(1.,.694,.306),vec3(1.,.44,.14),warm),vec3(.21,.36,.56),dark);
      c+=sparkle*(pow(facing,710.+softness*1300.)*(1.9+softness*3.)+.39*pow(facing,82.))*(1.-.96*max(storm,overcast));
      float swash=depthM+1.24*(swell-.5)+.52*sin(clock*1.47+.21*p.y);
      float foam=(1.-smoothstep(-.05,1.6,swash))+.68*(1.-smoothstep(0.,.39,abs(swash-2.6)));
      foam*=smoothstep(.31,.77,.48*micro.y+.26*swell+.48*grain.x);
      foam+=smoothstep(.74,.97,swell*.7+grain.y*.49)*(.86*storm+.09);
      c=mix(c,vec3(.78,.89,.92)*(1.-dark*.87),min(.96,foam));
      c=mix(c,horizon,1.-exp(-range*(.00125+storm*.005+overcast*.011)));
      c+=flash*vec3(.14,.21,.31);
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
    }`,
  });
  return mesh(geo, shader, landGroup);
}
// Rotating Fresnel lens, with a bright core only when the lamp faces the eye.
function harborBeacon(x, y, z) {
  const lantern = mesh(
    new T.CylinderGeometry(1.38, 1.38, 1.36, 40, 1, true),
    new T.ShaderMaterial({
      uniforms: { night: dusk.amount, clock: waterSurface.material.uniforms.clock },
      vertexShader: `varying vec3 worldN,point;
    void main(){point=(modelMatrix*vec4(position,1.)).xyz; worldN=normal;gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);}`,
      fragmentShader: `varying vec3 worldN,point; uniform float clock,night;
    void main(){
      vec3 aim=vec3(sin(clock*.9),0.,cos(clock*.9));
      vec3 n=normalize(worldN);
      vec3 v=normalize(cameraPosition-point);
      float strength=pow(max(0.,dot(n,aim)),7.)*(2.+12.*night);
      float glow=pow(max(0.,dot(aim,normalize(vec3(v.x,0.,v.z)))),105.);
      vec3 c=vec3(.061,.098,.116)+vec3(1.,.62,.24)*(strength*(.21+glow*4.)+.36*night);
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
    }`,
    }),
    landGroup,
    x,
    y,
    z,
  );
  lantern.userData.reflectNature = true;
}
