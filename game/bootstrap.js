const errorBox = document.querySelector('#loading');
let nativeStarted = false, compatibility = false;
function showError(message) {
  errorBox.classList.remove('done');errorBox.classList.add('error');
  errorBox.querySelector('b').textContent = 'Beblox не запустилась';
  errorBox.querySelector('small').textContent = message || 'Обнови страницу и попробуй снова.';
}
function hasWebGL2(){
  try{
    // Beblox uses Three.js r177+, so WebGL1 alone is not enough.
    const probe=document.createElement('canvas'),gl=probe.getContext('webgl2',{antialias:false,powerPreference:'high-performance'});
    if(!gl)return false;
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return true;
  }catch{return false;}
}
async function startCompatibility(){
  if(compatibility)return;
  compatibility=true;
  errorBox.querySelector('small').textContent='Включаю совместимый режим…';
  try{await import('./compat.js?v=20003');}
  catch(error){console.error(error);showError('Не удалось открыть совместимый режим. Обнови страницу.');}
}
function isWebGLFailure(error){return /webgl.?(renderer|context|2|1)|error creating webgl|webgl.+not supported/i.test(String(error?.message||error));}
addEventListener('error',event=>{if(nativeStarted&&!compatibility)showError('Ошибка в 3D режиме. Попробуй обновить страницу.');});
addEventListener('unhandledrejection',event=>{if(nativeStarted&&!compatibility)showError('Ошибка в 3D режиме. Попробуй обновить страницу.');});
if(!hasWebGL2())startCompatibility();
else {
  import('./game.js').then(()=>{nativeStarted=true;}).catch(error=>{
    if(isWebGLFailure(error))startCompatibility();
    else {console.error(error);showError('Ошибка в 3D режиме. Попробуй обновить страницу.');}
  });
}
