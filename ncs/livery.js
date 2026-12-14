'use strict';
// A single cached atlas with contrasting, non-mirrored competition numbers.
const raceNumbers = ['01', '07', '11', '17', '22', '28', '33', '46', '57', '68', '76', '88', '99'];
function doorSheet() {
  if (textures.has('numbers')) return textures.get('numbers');
  const canvas = document.createElement('canvas');
  canvas.width = 2048;
  canvas.height = 2048;
  const g = canvas.getContext('2d');
  for (const [i, n] of raceNumbers.entries()) {
    g.save();
    g.translate((i % 4) * 512, Math.floor(i / 4) * 512);
    g.fillStyle = '#080e16';
    g.fillRect(0, 0, 512, 512);
    g.fillStyle = '#f0eee3';
    g.fillRect(14, 79, 484, 394);
    g.fillStyle = '#ddff43';
    g.fillRect(14, 482, 484, 16);
    g.textAlign = 'center';
    g.font = '900 italic 65px Arial';
    g.fillText('N C S', 128, 62);
    g.fillStyle = '#fff';
    g.font = '800 44px Arial';
    g.fillText('G T', 424, 58);
    g.fillStyle = '#0c101a';
    g.font = '900 italic 373px Arial';
    g.fillText(n, 245, 404, 438);
    g.restore();
  }
  const map = new T.CanvasTexture(canvas);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  textures.set('numbers', map);
  return map;
}
function wrapDesign(shader, id) {
  const style = bodyStyle(id);
  shader.uniforms.numberGrid = { value: doorSheet() };
  shader.uniforms.entry = { value: style.entry };
  shader.fragmentShader =
    'uniform sampler2D numberGrid; uniform float entry;\n' +
    shader.fragmentShader.replace(
      'if(designNCS>3.5){',
      `if(designNCS>4.5){
      float y=decalPos.y, z=decalPos.z, x=decalPos.x;
      float ax=abs(x);
      float side=smoothstep(.71,.846,ax);
      float across=abs(x-.18);
      float antialias=clamp(fwidth(x)+fwidth(y),.001,.069);
      float wetEdge=smoothstep(.24,.36,y);
      vec3 ink=vec3(.006,.009,.017);
      vec3 ivory=vec3(.86,.87,.8);
      vec3 panel=diffuseColor.rgb;
      if(designNCS<5.5){
        // Endurance. A pinstriped ivory sash crosses the rear quarters.
        float spine=smoothstep(.48,.78,y)*(1.-smoothstep(.163-antialias,.163+antialias,across));
        float hem=(1.-smoothstep(.012,.012+antialias,abs(across-.197)))*smoothstep(.4,.68,y);
        float slash=z+1.54-.92*y;
        float flag=1.-smoothstep(.36-antialias,.36+antialias,abs(slash));
        panel=mix(panel,ivory,max(spine,flag*side));
        panel=mix(panel,ink,max(hem,side*(1.-smoothstep(.02,.037,abs(abs(slash)-.417)))));
        panel=mix(panel,ink,side*(1.-smoothstep(.284,.3,y)));
      }else if(designNCS<6.5){
        // A pair of narrow coloured bands follows the swept lower body.
        vec3 glacier=vec3(.008,.66,.82);
        float sweep=y-.26-.34*pow(clamp(.47-z*.31,0.,1.),2.);
        float rib=abs(sweep-.06);
        float u=abs(x+.173*z);
        panel=mix(panel,ink,max(side*(1.-smoothstep(.124,.143,sweep)),smoothstep(.34,.48,y)*(1.-smoothstep(.237,.25,u))));
        panel=mix(panel,glacier,max(side*(1.-smoothstep(.026,.036,rib)),smoothstep(.42,.64,y)*(1.-smoothstep(.014,.019,abs(u-.19)))));
        panel=mix(panel,ivory,side*(1.-smoothstep(.009,.015,abs(sweep-.153))));
      }else{
        // Staggered split chevrons, tapering into a two-tone tail.
        float axis=z+.66*y-.59*ax;
        float bar=abs(axis-.32);
        float sash=1.-smoothstep(.11,.11+antialias,bar);
        panel=mix(panel,ink,1.-smoothstep(.14,.16,axis));
        panel=mix(panel,vec3(.97,.229,.018),sash*wetEdge);
        panel=mix(panel,ivory,wetEdge*(1.-smoothstep(.022,.035,abs(axis-.51))));
        float hash=fract((z+y*.5)*7.);
        panel=mix(panel,vec3(.83,.22,.025),side*(1.-smoothstep(.019,.024,abs(y-.38)))*step(.32,hash));
      }
      vec2 uvDoor=vec2(.5-sign(x)*(z-.052)/.58, .5+(y-.538)/.385);
      vec2 inset=abs(uvDoor-.5);
      float door=side*(1.-smoothstep(.495,.507,max(inset.x,inset.y)));
      vec2 numUV=(vec2(mod(entry,4.),3.-floor(entry*.25))+clamp(uvDoor,.008,.992))*.25;
      panel=mix(panel,texture2D(numberGrid,numUV).rgb,door);
      diffuseColor.rgb=mix(diffuseColor.rgb,panel,${id === 0 ? '1.' : 'smoothstep(.016,.099,hi)'});
    }else if(designNCS>3.5){`,
    );
}
function paintPlate(ctx, style) {
  ctx.fillStyle = '#121722';
  ctx.fillRect(0, 0, 256, 64);
  ctx.strokeStyle = '#909ba7';
  ctx.lineWidth = 2;
  ctx.strokeRect(4, 4, 248, 56);
  ctx.fillStyle = '#dcff48';
  ctx.fillRect(9, 8, 7, 48);
  ctx.fillStyle = '#f0eee7';
  ctx.font = 'italic 900 46px Arial';
  ctx.textAlign = 'center';
  ctx.fillText(style.vinyl >= 5 ? 'NCS  ' + raceNumbers[style.entry] : 'N C S', 133, 49);
}
