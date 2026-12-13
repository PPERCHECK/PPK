'use strict';
// Linear half-float scene, separable highlight diffusion, then one display transform.
const optics = (() => {
  if (!renderer.capabilities.isWebGL2 || !renderer.extensions.has('EXT_color_buffer_float')) return null;
  const gl = renderer.getContext();
  const samples = gl.getInternalformatParameter(gl.RENDERBUFFER, gl.RGBA16F, gl.SAMPLES);
  const full = new T.WebGLRenderTarget(1, 1, {
    type: T.HalfFloatType,
    samples: Array.from(samples).find((n) => n <= 4) || 0,
  });
  full.depthTexture = new T.DepthTexture(1, 1, T.UnsignedIntType);
  const glow = () => new T.WebGLRenderTarget(1, 1, { type: T.HalfFloatType, depthBuffer: false });
  const small = glow(),
    wide = glow(),
    shafts = glow(),
    halo = glow(),
    haloTemp = glow(),
    cam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const uniforms = {
    beamStart,
    beamDir,
    flash: lightning,
    lensFocus: { value: new T.Vector2() },
    boost: { value: 0 },
    scatterMap: { value: shafts.texture },
    haloMap: { value: halo.texture },
    lightDepth: { value: null },
    lightVP: { value: light.shadow.matrix },
    inverseProj: { value: camera.projectionMatrixInverse },
    cameraWorld: { value: camera.matrixWorld },
    lightDir: { value: new T.Vector3() },
    hazeTint: { value: new T.Color() },
    density: { value: 0 },
    direct: { value: 0 },
    zBuffer: { value: full.depthTexture },
    texel: { value: new T.Vector2() },
    planes: { value: new T.Vector2(camera.near, camera.far) },
    source: { value: full.texture },
    highlights: { value: small.texture },
    stepUV: { value: new T.Vector2() },
    speed: { value: 0 },
    lensTime: stormClock,
    shower: { value: 0 },
    rainy: { value: 0 },
    firstPass: { value: 0 },
  };
  const pass = (fragmentShader) =>
    new T.ShaderMaterial({
      depthTest: false,
      depthWrite: false,
      uniforms,
      vertexShader: 'varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}',
      fragmentShader:
        'varying vec2 coord; uniform sampler2D source,highlights;uniform vec2 stepUV;uniform float speed,rainy,firstPass;\n' +
        fragmentShader,
    });
  const blur = pass(`
 void main(){
 vec3 total=vec3(0.);float norm=0.;
 for(int i=-6;i<=6;i++){
 float k=float(i);
 vec3 c=texture2D(source,coord+stepUV*k).rgb;
 if(firstPass>.5){
 float peak=max(max(c.r,c.g),c.b);
 c=min(c,vec3(4.5))*smoothstep(.76,1.58,peak);
 }
 float w=exp(-k*k*.078);
 total+=c*w;norm+=w;
 }
 gl_FragColor=vec4(total/norm,1.);
 }`);
  // Integrate light visibility through the same shadow volume that lights the road.
  const scatter = pass(`
 #include <packing>
 uniform sampler2D lightDepth,zBuffer;
 uniform mat4 inverseProj,cameraWorld,lightVP;
 uniform vec3 lightDir,hazeTint;
 uniform float density,direct;
 uniform vec4 beamStart[6];
 uniform vec3 beamDir[6];
 void main(){
   vec4 eye=inverseProj*vec4(coord*2.-1.,texture2D(zBuffer,coord).r*2.-1.,1.);
   vec3 path=mat3(cameraWorld)*eye.xyz/eye.w;
   float range=min(64.,length(path));
   vec3 ray=normalize(path);
   vec3 start=(lightVP*cameraWorld[3]).xyz;
   vec3 stepRay=mat3(lightVP)*ray*(range/32.);
   float seed=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
   vec3 pos=start+stepRay*seed;
   float lit=0.;
   for(int i=0;i<32;i++){
     float z=unpackRGBAToDepth(texture2D(lightDepth,pos.xy));
     float border=max(abs(pos.x-.5),abs(pos.y-.5));
     lit+=mix(step(pos.z-.0004,z),.7,smoothstep(.455,.5,border));
     pos+=stepRay;
   }
   float facing=max(0.,dot(ray,lightDir));
   float phase=.12+.48*pow(facing,4.)+1.54*pow(facing,32.);
   float opacity=1.-exp(-range*density);
   vec3 mist=hazeTint*(.08+lit/32.*phase)*opacity;
   // Clip each headlight cone against scene depth, integrating only its local 20 m interval.
   for(int k=0;k<6;k++){
    if(beamStart[k].w<=0.)continue;
    vec3 axis=beamDir[k], delta=beamStart[k].xyz-cameraWorld[3].xyz;
    vec3 center=delta+axis*8.;
    float along=dot(ray,center);
    if(along< -10. || along>range+10. || length(center-ray*along)>10.)continue;
    float startAt=max(0.,along-10.);
    float span=max(0.,min(range,along+10.)-startAt);
    vec3 right=normalize(cross(axis,vec3(0.,1.,0.)));
    vec3 up=cross(right,axis);
    float beam=0.;
    for(int j=0;j<14;j++){
      vec3 local=ray*(startAt+(float(j)+.5)*span/14.)-delta;
      float z=dot(local,axis);
      vec2 xy=vec2(abs(dot(local,right))-.71,dot(local,up)*1.7);
      float r=max(.16,.18*z+.16);
      beam+=smoothstep(0.,.5,z)*(1.-smoothstep(1.,16.,z))*exp(-dot(xy,xy)/(r*r))/(1.+.21*z);
    }
    mist+=vec3(.71,.84,1.)*beam*(span/14.)*.063*beamStart[k].w;
   }
   gl_FragColor=vec4(mist,opacity);
 }`);
  const grade = pass(`
 uniform sampler2D scatterMap,haloMap;
 uniform mat4 inverseProj,cameraWorld;
 uniform vec3 lightDir;
 uniform float direct;
 uniform vec2 lensFocus;
 uniform float lensTime,shower,flash,boost;uniform sampler2D zBuffer;
 uniform vec2 texel,planes;
 float linearZ(vec2 uv){
 float z=texture2D(zBuffer,uv).r;
 return planes.x*planes.y/(planes.y-z*(planes.y-planes.x));
 }
 // Opposite sample pairs cancel the slope of a flat road.
 float contactShade(float z){
 if(z>43.)return 1.;
 float sum=0.;
 for(int i=0;i<6;i++){
 float a=float(i)*2.39996;
 float r=(.044+.043*float(i));
 vec2 offset=vec2(cos(a),sin(a))*texel*clamp(r/(texel.y*z),1.,33.);
 vec2 dz=z-vec2(linearZ(coord+offset),linearZ(coord-offset));
 vec2 influence=clamp(dz/r,-1.,1.)*(1.-smoothstep(vec2(r*1.25),vec2(r*3.1),abs(dz)));
 sum+=max(0.,influence.x+influence.y-.07);
 }
 return 1.-min(.47,sum*.092)*(1.-smoothstep(22.,43.,z));
 }

 void main(){
 vec2 d=coord-vec2(.5,.53);
 float edge=dot(d,d);
 vec3 c=texture2D(source,coord).rgb;
 float blurMask=smoothstep(.22,.52,abs(d.x)+abs(d.y)*.18)*min(1.25,speed+boost*.76);
 if(boost>.01){
   float falloff=smoothstep(.26,.66,length(d));
   float aberration=.006*falloff*boost;
   c.r=texture2D(source,coord+d*aberration).r;
   c.b=texture2D(source,coord-d*aberration).b;
   c+=vec3(.005,.115,.23)*falloff*boost;
 }
 c+=flash*vec3(.045,.071,.128)*smoothstep(4.,75.,linearZ(coord));
 if(blurMask>.01){
 vec3 trail=vec3(0.);
 for(int i=1;i<=6;i++)trail+=texture2D(source,coord-d*.008*float(i)*blurMask).rgb;
 c=mix(c,trail/6.,blurMask*.68);
 }
 float depthAtPixel=linearZ(coord);
 // Golden-angle disk sampling with a depth test to preserve the car silhouette.
 float coc=lensFocus.y*smoothstep(lensFocus.x+1.6,lensFocus.x+17.,depthAtPixel);
 if(coc>.01){
   vec3 sum=c;
   float total=1.;
   for(int i=1;i<=32;i++){
     float phase=float(i)*2.399963;
     vec2 offset=vec2(cos(phase),sin(phase))*sqrt(float(i)/32.)*coc*.013*vec2(texel.x/texel.y,1.);
     vec2 point=coord+offset;
     float w=smoothstep(lensFocus.x+1.,lensFocus.x+3.,linearZ(point));
     vec3 tap=texture2D(source,point).rgb;
     w*=1.+min(2.,dot(tap,vec3(.39,.54,.07)));
     total+=w;sum+=tap*w;
   }
   c=sum/total;
 }
 vec3 detail=texture2D(source,coord+vec2(texel.x,0.)).rgb+texture2D(source,coord-vec2(texel.x,0.)).rgb+
 texture2D(source,coord+vec2(0.,texel.y)).rgb+texture2D(source,coord-vec2(0.,texel.y)).rgb;
 c+=clamp(c-.25*detail,-.033,.033)*.26*(1.-blurMask)*(1.-coc);
 c*=contactShade(depthAtPixel);
 vec4 mist=texture2D(scatterMap,coord);
 c=c*(1.-mist.a*.48)+mist.rgb;
 // Use the photograph's own sun, preserving alignment with the horizon.
 if(direct>0. && depthAtPixel>900.){
   float hot=smoothstep(.70,1.02,min(c.r,c.g*1.16))*(1.-smoothstep(.18,.67,c.b));
   c+=vec3(1.,.69,.32)*hot*.85;
 }
 c+=texture2D(haloMap,coord).rgb*.26;
 // Subtle horizontal diffusion around bright emissive sources.
 vec3 bloom=texture2D(highlights,coord).rgb;
 vec3 flare=vec3(0.);
 for(int j=1;j<=5;j++){
 vec2 shift=vec2(float(j*j)*.0017,0.);
 vec3 pair=texture2D(highlights,coord-shift).rgb+texture2D(highlights,coord+shift).rgb;
 flare+=max(pair-.65,vec3(0.))/(1.+float(j));
 }
 c+=bloom*.21+flare*vec3(.058,.067,.088);
 if(shower>.01 && edge>.058){
 vec2 uv=coord*vec2(texel.y/texel.x,1.)*12.;
 vec2 cell=floor(uv);
 vec2 seed=fract(sin(vec2(dot(cell,vec2(67.2,12.34)),dot(cell,vec2(7.5,72.32))))*4287.);
 float age=fract(lensTime*(.28+seed.y*.35)+seed.x);
 vec2 bead=fract(uv)-.5-(seed-.5)*.51+vec2(.02,.23)*age*age;
 bead.y*=1.-age*.21;
 float size=.035+.071*seed.x;
 float cover=(1.-smoothstep(size-.014,size,length(bead)))*smoothstep(.0,.13,age)*(1.-smoothstep(.63,1.,age))*step(.74,seed.x)*smoothstep(.058,.17,edge);
 vec3 refraction=texture2D(source,coord+bead*.117).rgb;
 c=mix(c,.92*refraction+vec3(.39,.45,.54)*pow(max(0.,bead.y/size),4.),cover*shower);
 }
 float lum=dot(c,vec3(.2126,.7152,.0722));
 c=mix(vec3(lum),c,1.1);
 c*=mix(vec3(.92,.995,1.08),vec3(1.055,1.022,.967),smoothstep(.02,.52,lum));
 c*=mix(1.06,1.14,rainy)*(1.-.49*edge);
 c=max(c,vec3(0.));
 c=pow(c,vec3(1.055));
 c=min(c,vec3(.64))+.36*(1.-exp(-max(c-.64,vec3(0.))/.36));
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`);
  const quad = new T.Mesh(new T.PlaneGeometry(2, 2), blur);
  quad.frustumCulled = false;
  const size = new T.Vector2();
  return () => {
    renderer.getDrawingBufferSize(size);
    const w = Math.ceil(size.x / 3),
      h = Math.ceil(size.y / 3);
    uniforms.texel.value.set(1 / size.x, 1 / size.y);
    full.setSize(size.x, size.y);
    small.setSize(w, h);
    wide.setSize(w, h);
    const skyLight = ![9,10].includes(prefs.track) && route.zone !== 'neon';
    const clear = skyLight && skyMode() === 1;
    uniforms.direct.value = clear ? 1 : 0;
    uniforms.lightDir.value.copy(sky.sun);
    uniforms.density.value = !skyLight ? 0 : clear ? 0.0021 : skyMode() === 4 ? 0.004 : 0.0016;
    uniforms.hazeTint.value.set(clear ? 0xffc784 : 0xabc8e8);
    shafts.setSize(w, h);
    const hw = Math.ceil(w / 3),
      hh = Math.ceil(h / 3);
    halo.setSize(hw, hh);
    haloTemp.setSize(hw, hh);
    renderer.setRenderTarget(full);
    renderer.render(scene, camera);
    uniforms.lightDepth.value = light.shadow.map?.texture || null;
    quad.material = scatter;
    renderer.setRenderTarget(shafts);
    renderer.render(quad, cam);
    quad.material = blur;
    uniforms.source.value = full.texture;
    uniforms.firstPass.value = 1;
    uniforms.stepUV.value.set(1 / w, 0);
    renderer.setRenderTarget(wide);
    renderer.render(quad, cam);
    uniforms.source.value = wide.texture;
    uniforms.firstPass.value = 0;
    uniforms.stepUV.value.set(0, 0.82 / h);
    renderer.setRenderTarget(small);
    renderer.render(quad, cam);
    uniforms.source.value = full.texture;
    uniforms.source.value = small.texture;
    uniforms.stepUV.value.set(1.35 / hw, 0);
    renderer.setRenderTarget(haloTemp);
    renderer.render(quad, cam);
    uniforms.source.value = haloTemp.texture;
    uniforms.stepUV.value.set(0, 1.35 / hh);
    renderer.setRenderTarget(halo);
    renderer.render(quad, cam);
    uniforms.source.value = full.texture;
    uniforms.lensFocus.value.set(still.radius, modal === 'photo' ? Number(el('aperture').value) / 100 : 0);
    uniforms.boost.value = mode === 'racing' && modal !== 'photo' ? rush.glow : 0;
    uniforms.speed.value = mode === 'racing' && modal !== 'photo' ? clamp((human.v - 28) / 48, 0, 1) : 0;
    uniforms.shower.value = route.wet && !sheltered() && mode === 'racing' ? (skyMode() === 3 ? 0.85 : 0.46) : 0;
    uniforms.rainy.value = route.wet && !sheltered() ? 1 : 0;
    quad.material = grade;
    renderer.setRenderTarget(null);
    renderer.render(quad, cam);
  };
})();
function renderGame() {
  if (optics && prefs.quality === 2) optics();
  else renderer.render(scene, camera);
}
