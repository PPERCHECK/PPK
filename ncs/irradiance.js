'use strict';
// A six-lobe irradiance field centred on the camera car. Integrate the actual track
// capture, including the surfaces behind the camera. No GPU readback or CPU stalls.
const diffuseProbe = (() => {
  const localIrradiance = { value: null },
    probeGain = { value: 0 },
    originLight = { value: new T.Vector3() };
  const field = new T.WebGLRenderTarget(3, 2, {
    depthBuffer: false,
    generateMipmaps: false,
    magFilter: T.NearestFilter,
    minFilter: T.NearestFilter,
    type:
      renderer.capabilities.isWebGL2 && renderer.extensions.has('EXT_color_buffer_float')
        ? T.HalfFloatType
        : T.UnsignedByteType,
  });
  localIrradiance.value = field.texture;
  const capture = { value: trackCube.texture };
  const bake = new T.ShaderMaterial({
    depthTest: false,
    depthWrite: false,
    uniforms: { capture },
    vertexShader: 'void main(){gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader: `
    uniform samplerCube capture;
    void main(){
      vec3 n=gl_FragCoord.x<1.?vec3(1.,0.,0.):gl_FragCoord.x<2.?vec3(0.,1.,0.):vec3(0.,0.,1.);
      if(gl_FragCoord.y<1.)n=-n;
      vec3 t=normalize(cross(n,abs(n.y)>.5?vec3(0.,0.,1.):vec3(0.,1.,0.)));
      vec3 b=cross(n,t);
      vec3 rgb=vec3(0.);
      for(int k=0;k<128;k++){
        float x=(float(k)+.5)/128.;
        float a=float(k)*2.39996323;
        vec3 dir=n*sqrt(1.-x)+sqrt(x)*(t*cos(a)+b*sin(a));
        #if __VERSION__ >= 300
          rgb+=textureLod(capture,dir,4.35).rgb;
        #else
          rgb+=textureCube(capture,dir).rgb;
        #endif
      }
      gl_FragColor=vec4(rgb/128.,1.);
    }`,
  });
  const tile = new T.Mesh(new T.PlaneGeometry(2, 2), bake);
  tile.frustumCulled = false;
  const flat = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  let owner = null,
    lastTexture = null,
    lastPosition = new T.Vector3(),
    revision = 0;
  function refresh(texture, position, fresh = false) {
    if (
      fresh ||
      owner !== landGroup ||
      texture !== lastTexture ||
      position.distanceToSquared(lastPosition) > 2.25 ||
      (texture === trackCube.texture && nextPair % 5 === 0)
    ) {
      const previous = renderer.getRenderTarget();
      capture.value = texture;
      try {
        renderer.setRenderTarget(field);
        renderer.render(tile, flat);
      } finally {
        renderer.setRenderTarget(previous);
      }
      originLight.value.copy(position);
      lastPosition.copy(position);
      lastTexture = texture;
      owner = landGroup;
      revision++;
    }
    probeGain.value = 1;
  }
  function bind(shader) {
    Object.assign(shader.uniforms, { localIrradiance, probeGain, originLight });
    shader.fragmentShader =
      `
      uniform sampler2D localIrradiance;
      uniform float probeGain;
      uniform vec3 originLight;
      vec3 ambientAt(vec3 n){
        vec3 uvY=.25+.5*step(vec3(0.),n);
        vec3 sq=n*n;
        return texture2D(localIrradiance,vec2(.16667,uvY.x)).rgb*sq.x+
               texture2D(localIrradiance,vec2(.5,uvY.y)).rgb*sq.y+
               texture2D(localIrradiance,vec2(.83333,uvY.z)).rgb*sq.z;
      }
    ` + shader.fragmentShader;
  }
  return {
    refresh,
    bind,
    disable() {
      probeGain.value = 0;
    },
    resume() {
      probeGain.value = 1;
    },
    get revision() {
      return revision;
    },
    field,
  };
})();
