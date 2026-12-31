import { startCompatible } from './compatible.mjs?v=20003';
const current=new URL(location.href);
function hasWebGL(){
  try{const gl=document.createElement('canvas').getContext('webgl2');if(!gl)return false;gl.getExtension('WEBGL_lose_context')?.loseContext();return true}catch{return false}
}
if(current.searchParams.get('mode')==='2d'||!hasWebGL()){
  startCompatible();
}else{
  import('./craft.js?v=20003').catch(error=>{
    console.warn('Crafting Box: запускаю совместимый режим',error);
    // Reload rather than retaining partially initialized listeners or a renderer.
    current.searchParams.set('mode','2d');
    location.replace(current.href);
  });
}
