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
  const msaa = full.samples;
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
    sunPixel: { value: new T.Vector3() },
    prevClip: { value: new T.Matrix4() },
    toSubject: { value: new T.Matrix4() },
    shutter: { value: 0 },
    exposure: { value: 1 },
    filmLook: { value: 0 },
    zBuffer: { value: full.depthTexture },
    texel: { value: new T.Vector2() },
    planes: { value: new T.Vector2(camera.near, camera.far) },
    source: { value: full.texture },
    highlights: { value: small.texture },
    stepUV: { value: new T.Vector2() },
    speed: { value: 0 },
    motionScale: { value: 1 },
    lensTime: stormClock,
    shower: { value: 0 },
    windshield: { value: -1 },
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
        'varying vec2 coord; uniform sampler2D source,highlights;uniform vec2 stepUV;uniform float speed,rainy,firstPass,motionScale;\n' +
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
 uniform vec3 sunPixel;
 // Reconstruct nearby geometry to estimate the first diffuse bounce.
 vec3 viewPoint(vec2 uv){
   vec4 p=inverseProj*vec4(uv*2.-1.,texture2D(zBuffer,uv).r*2.-1.,1.);
   return p.xyz/p.w;
 }
 vec3 bounce(vec3 p,vec3 normal,float seed){
   vec3 indirect=vec3(0.);
   float z=-p.z;
   if(z<.2||z>38.)return indirect;
   for(int i=0;i<14;i++){
     float u=(float(i)+.5)/14.;
     float angle=float(i)*2.39996+seed;
     vec2 offset=vec2(cos(angle),sin(angle))*(.2+u*u*1.35)/max(z,3.)/vec2(inverseProj[0][0],inverseProj[1][1])*.5;
     vec2 at=clamp(coord+offset,.001,.999);
     vec3 toNeighbor=viewPoint(at)-p;
     float dist=length(toNeighbor);
     float receive=max(0.,dot(normal,toNeighbor)/max(.001,dist)-.09);
     float attenuation=(1.-smoothstep(.75,3.8,dist))*receive;
     indirect+=min(texture2D(source,at).rgb,vec3(2.6))*attenuation;
   }
   return indirect*.039*(1.-smoothstep(20.,38.,z));
 }
 float glare(vec2 at){
   float sampleSum=0.;
   for(int i=0;i<10;i++){
    float a=2.4*float(i);
    vec2 point=at+vec2(cos(a)*.58,sin(a))*.003*sqrt(float(i));
    sampleSum+=smoothstep(850.,1340.,-viewPoint(point).z);
   }
   return .1*sampleSum;
 }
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
   vec3 surf=eye.xyz/eye.w;
   vec3 norm=normalize(cross(dFdx(surf),dFdy(surf))+vec3(0.,0.,1e-8));
   mist+=bounce(surf,norm,seed*.45);
   if(sunPixel.z>0.){
    vec2 d=(coord-sunPixel.xy)*vec2(1.63,1.);
    float visibility=glare(sunPixel.xy)*sunPixel.z;
    vec2 axis=sunPixel.xy-.5;
    float ghost=length((coord-.5+axis*.65)*vec2(1.63,1.));
    float glow=exp(-length(d)*6.);
    mist+=visibility*(vec3(.17,.067,.025)*glow+vec3(1.,.51,.19)*exp(-abs(d.y)*260.-abs(d.x)*8.));
    mist+=visibility*vec3(.012,.036,.042)*(exp(-abs(ghost-.072)*275.)+.27*(1.-smoothstep(.063,.075,ghost)));
    float beams=0.;
    for(int i=0;i<18;i++){
      vec2 at=mix(coord,sunPixel.xy,(float(i)+seed)/19.);
      beams+=smoothstep(50.,340.,-viewPoint(at).z);
    }
    mist+=vec3(.19,.084,.026)*exp(-length(d)*4.)*beams/18.*sunPixel.z;
   }
   gl_FragColor=vec4(mist,opacity);
 }`);
  const grade = pass(`
 uniform sampler2D scatterMap,haloMap;
 uniform mat4 inverseProj,cameraWorld;
 uniform vec3 lightDir;
 uniform float direct;
 uniform vec2 lensFocus;
 uniform mat4 prevClip,toSubject;
 uniform float shutter;
 uniform float exposure,filmLook;
 uniform float lensTime,shower,flash,boost,windshield;uniform sampler2D zBuffer;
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
 float rangeAt=linearZ(coord);
 // The velocity vector comes from the previous camera transform. Re-project the
 // depth sample rather than stretching every pixel away from the screen centre.
 vec4 fragView=inverseProj*vec4(coord*2.-1.,texture2D(zBuffer,coord).r*2.-1.,1.);
 vec4 localView=vec4(fragView.xyz/fragView.w,1.);
 vec4 lastClip=prevClip*localView;
 vec2 flow=lastClip.xy/max(.01,lastClip.w)*.5+.5-coord;
 vec3 body=abs((toSubject*localView).xyz-vec3(0.,.78,0.));
 vec3 bd=body-vec3(1.06,.87,2.38);
 float outside=smoothstep(.03,.38,length(max(bd,vec3(0.))));
 float f=motionScale*shutter*min(1.,speed+boost*.78);
 flow*=min(f,.046/max(length(flow),.0001));
 float blurMask=smoothstep(.65,3.8,length(flow/texel))*outside*step(.01,lastClip.w);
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
 float weight=0.;
 for(int i=1;i<=8;i++){
   vec2 tapUV=coord+flow*(float(i)*.125-.31);
   float w=1.-smoothstep(.12,.48,abs(linearZ(tapUV)-rangeAt)/max(1.,rangeAt));
   trail+=texture2D(source,tapUV).rgb*w;
   weight+=w;
 }
 c=mix(c,trail/max(weight,.01),blurMask*.81*step(.01,weight));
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
 vec4 mist=texture2D(scatterMap,coord)*.40;
 for(int k=0;k<4;k++){
   vec2 shift=vec2(k<2?-1.:1.,mod(float(k),2.)<.5?-1.:1.);
   mist+=texture2D(scatterMap,coord+shift*texel*2.7)*.15;
 }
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
 if(windshield>=0.){
   vec2 glassXY=d*vec2(texel.y/texel.x,1.)*1.08545;glassXY.y+=.03256;
   for(int blade=0;blade<2;blade++){
     vec2 local=glassXY-vec2(blade==0?-.46:.19,-.38);
     float radius=length(local);
     float a=atan(local.y,local.x);
     float cut=smoothstep(.238,.29,radius)*(1.-smoothstep(.69,.73,radius))*
       smoothstep(.015,.09,a)*(1.-smoothstep(2.01,2.1,a));
     float sweptTime=acos(1.-2.*clamp((a-.08)/1.93,0.,1.))*.159155;
     float since=min(fract(windshield-sweptTime),fract(windshield+sweptTime));
     cover*=mix(1.,.04+.76*smoothstep(.04,.67,since),cut);
   }
 }
 vec3 refraction=texture2D(source,coord+bead*.117).rgb;
 c=mix(c,.92*refraction+vec3(.39,.45,.54)*pow(max(0.,bead.y/size),4.),cover*shower);
 }
 float lum=dot(c,vec3(.2126,.7152,.0722));
 c=mix(vec3(lum),c,1.115);
 c*=mix(vec3(.92,.995,1.08),vec3(1.055,1.022,.967),smoothstep(.02,.52,lum));
 c*=exposure*mix(1.02,1.12,rainy)*(1.-.57*edge);
 c=max(c,vec3(0.));
 // A luminance shoulder keeps sunset hues in the highlights.
 c=pow(c,vec3(1.088));
 c*=1.14;
 vec3 soft=min(c,vec3(.38))+.62*(1.-exp(-max(c-.38,vec3(0.))/.62));
 float peak=max(c.r,max(c.b,c.g));
 vec3 preserved=c/max(.001,peak)*max(soft.r,max(soft.g,soft.b));
 c=mix(soft,preserved,.54*smoothstep(.63,1.8,peak)*(1.-smoothstep(2.8,12.,peak)));
 c+=vec3(.001,.002,.0035);
 float luma=dot(c,vec3(.24,.68,.08));
 if(filmLook>.5){
   if(filmLook<1.5)c=c*vec3(1.13,1.008,.86)+vec3(.013,.005,.009);
   else if(filmLook<2.5)c=mix(vec3(luma),c,.86)*vec3(.9,1.03,1.12)+vec3(.002,.006,.02);
   else c=vec3(smoothstep(-.12,.98,luma))*.992+vec3(.006);
 }
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`);
  const quad = new T.Mesh(new T.PlaneGeometry(2, 2), blur);
  quad.frustumCulled = false;
  let exposureClock = 0,
    sceneExposure = 1,
    exposedCar = null;
  const size = new T.Vector2(),
    solar = new T.Vector3(),
    lastVP = new T.Matrix4(),
    oldEye = new T.Vector3();
  let oldFilm = null,
    oldLens = -1,
    oldTime = 0;
  return (photograph = false) => {
    // At 4K, four full-resolution MSAA attachments can exceed an integrated GPU's
    // budget. The print pass samples the camera on a rotated grid instead.
    const wanted = photograph ? 0 : msaa;
    if (full.samples !== wanted) {
      full.dispose();
      full.samples = wanted;
    }
    renderer.getDrawingBufferSize(size);
    const split = prefs.balanced || renderBudget.factor < 0.8 ? 4 : 3;
    const w = Math.ceil(size.x / split),
      h = Math.ceil(size.y / split);
    uniforms.texel.value.set(1 / size.x, 1 / size.y);
    full.setSize(size.x, size.y);
    small.setSize(w, h);
    wide.setSize(w, h);
    const skyLight = ![9, 10].includes(prefs.track) && route.zone !== 'neon';
    const clear = skyLight && weatherFront.sun > 0.002 && !inStudio();
    uniforms.direct.value = clear ? weatherFront.sun * (1 - dusk.amount.value) : 0;
    uniforms.lightDir.value.copy(sky.sun);
    uniforms.density.value =
      !skyLight || inStudio() || sheltered() ? 0 : clear ? 0.0021 : skyMode() === 4 ? 0.004 : 0.0016;
    uniforms.hazeTint.value.set(clear ? 0xffc784 : 0xabc8e8).lerp(twilightHaze, dusk.amount.value);
    uniforms.density.value *= 1 - dusk.amount.value * 0.35;
    shafts.setSize(w, h);
    const hw = Math.ceil(w / 3),
      hh = Math.ceil(h / 3);
    halo.setSize(hw, hh);
    haloTemp.setSize(hw, hh);
    renderer.setRenderTarget(full);
    renderScene();
    solar.copy(sky.sun).transformDirection(camera.matrixWorldInverse);
    const front = -solar.z;
    solar.applyMatrix4(camera.projectionMatrix);
    const margin = Math.max(Math.abs(solar.x), Math.abs(solar.y));
    uniforms.sunPixel.value.set(
      solar.x * 0.5 + 0.5,
      solar.y * 0.5 + 0.5,
      clear && front > 0.2 && !sheltered() && !inStudio()
        ? weatherFront.sun * (1 - T.MathUtils.smoothstep(margin, 0.88, 1.02)) * (1 - dusk.amount.value)
        : 0,
    );
    const now = performance.now();
    const moving = mode === 'racing' && !modal && !dialOpen;
    const frameGap = now - oldTime;
    uniforms.shutter.value =
      moving &&
      oldFilm === human &&
      oldLens === prefs.camera &&
      frameGap > 0 &&
      frameGap < 135 &&
      oldEye.distanceToSquared(camera.position) < 100
        ? Math.min(1.85, 10.5 / frameGap)
        : 0;
    uniforms.prevClip.value.multiplyMatrices(lastVP, camera.matrixWorld);
    uniforms.toSubject.value.copy(human.o.matrixWorld).invert().multiply(camera.matrixWorld);
    lastVP.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
    oldEye.copy(camera.position);
    oldLens = prefs.camera;
    oldFilm = moving ? human : null;
    oldTime = now;
    const ambient = inStudio() ? 1 : route.zone === 'neon' ? 1.04 : clear ? 0.98 : 1.04;
    const targetEV =
      ambient * (inStudio() ? 1 : 1 + 0.16 * dusk.amount.value) * (sheltered() && !inStudio() ? 1.37 : 1);
    // Iris adapts gradually at the tunnel entrance and rapidly on re-entry to daylight.
    const blend =
      1 - Math.exp(-Math.min(0.2, (now - exposureClock) / 1000) * (targetEV > sceneExposure ? 2.36 : 4.7));
    if (exposedCar !== human) sceneExposure = targetEV;
    else if (!modal || modal === 'replay') sceneExposure = mix(sceneExposure, targetEV, blend);
    exposedCar = human;
    exposureClock = now;
    uniforms.filmLook.value = modal === 'photo' ? el('stillGrade').selectedIndex : 0;
    uniforms.exposure.value =
      sceneExposure * (modal === 'photo' ? 2 ** (Number(el('stillEV').value) / 10) : 1);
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
    uniforms.motionScale.value = prefs.motion / 100;
    uniforms.speed.value = mode === 'racing' && modal !== 'photo' ? clamp((human.v - 12) / 47, 0, 1) : 0;
    uniforms.windshield.value = cabinActive() ? wiperPhase() : -1;
    uniforms.shower.value =
      route.wet && !sheltered() && mode === 'racing' ? weatherFront.rain.value * 0.85 : 0;
    uniforms.rainy.value = !inStudio() && !sheltered() ? weatherFront.wetness.value : 0;
    quad.material = grade;
    renderer.setRenderTarget(null);
    renderer.render(quad, cam);
  };
})();
function renderGame(photograph = false) {
  const seated = cabinActive();
  const visible = human?.o.visible;
  if (seated) human.o.visible = false;
  try {
    if (optics && prefs.quality === 2) optics(photograph);
    else renderScene();
  } finally {
    if (seated) human.o.visible = visible;
  }
}
