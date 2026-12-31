import * as THREE from 'three';
/* Original hand-authored pixel patterns; no image network requests. */
const size=16;
const palette={
 leaves:[[57,111,55],[68,129,64],[87,148,69],[48,99,49]],
 grass:[[99,154,63],[116,170,78],[89,133,56],[139,182,89]],
 dirt:[[133,87,56],[111,72,48],[156,104,67],[123,79,51]],
 stone:[[139,144,143],[112,122,123],[155,161,158],[124,130,133]],
 wood:[[166,115,67],[130,84,47],[185,135,80],[152,101,57]],
 sand:[[218,207,167],[201,187,144],[235,224,184],[211,198,154]],
 water:[[72,143,161],[79,153,167],[80,148,165],[92,165,177]],
};
function noise(x,y,seed=19){const v=Math.sin(x*127.1+y*311.7+seed*79.3)*43758.5453;return v-Math.floor(v)}
export function pixelTexture(kind,variant=''){
 const data=new Uint8Array(size*size*4);
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){
  let use=kind,i=Math.floor(noise(x,y,4)*4);
  if(kind==='grass'&&variant==='side'){use=y>12||y>10&&noise(x,0,9)>.56?'grass':'dirt'}
  if(kind==='wood'&&variant==='side'){i=(Math.floor(x/2)+Math.floor(noise(x,0,2)*3))%4}
  if(kind==='wood'&&variant==='end'){i=Math.floor(Math.hypot(x-7.5,y-7.5)*.8)%4}
  if(kind==='water'){i=(Math.floor((x+y*2)/4)+Math.floor(noise(x,y,8)*2))%4}
  const c=palette[use][i],at=(y*size+x)*4;
  data.set([...c,255],at);
 }
 const texture=new THREE.DataTexture(data,size,size,THREE.RGBAFormat);
 texture.colorSpace=THREE.SRGBColorSpace;texture.magFilter=THREE.NearestFilter;
 texture.minFilter=THREE.NearestMipmapNearestFilter;texture.generateMipmaps=true;
 texture.wrapS=texture.wrapT=THREE.RepeatWrapping;texture.needsUpdate=true;
 return texture;
}
const material=(kind,variant='',roughness=.95)=>new THREE.MeshStandardMaterial({map:pixelTexture(kind,variant),roughness});
export function createMaterials(){
 const grassSide=material('grass','side'),grass=material('grass'),earth=material('dirt'),stone=material('stone'),woodSide=material('wood','side'),woodEnd=material('wood','end'),sand=material('sand');
 return [[grassSide,grassSide,grass,earth,grassSide,grassSide],earth,stone,[woodSide,woodSide,woodEnd,woodEnd,woodSide,woodSide],sand,material('leaves')];
}
