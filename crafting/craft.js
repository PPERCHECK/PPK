import * as THREE from 'three';
import {names,colors,key,createWorld,applyEdits,saveWorld,terrainHeight} from './world.mjs?v=20003';
import {createMaterials,pixelTexture} from './textures.mjs?v=20003';
const world=document.querySelector('#world'),scene=new THREE.Scene();scene.background=new THREE.Color('#a8cddf');scene.fog=new THREE.Fog('#a8cddf',34,92);
const camera=new THREE.PerspectiveCamera(73,innerWidth/innerHeight,.1,110);camera.rotation.order='YXZ';
const renderer=new THREE.WebGLRenderer({antialias:innerWidth>700,powerPreference:'high-performance'});renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,innerWidth<700?1:1.5));renderer.shadowMap.enabled=innerWidth>700;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.25;world.append(renderer.domElement);
scene.add(new THREE.HemisphereLight('#e4f3ff','#536446',1.8));
const sun=new THREE.DirectionalLight('#fff0cb',2.9);sun.position.set(-18,30,12);sun.castShadow=true;
sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-24,right:24,top:24,bottom:-24,near:.5,far:80});sun.shadow.normalBias=.025;scene.add(sun);
const materials=createMaterials();
// Warm sun disc, subtle halo and block geometry are all original procedural art.
const halo=document.createElement('canvas');halo.width=halo.height=64;const haloCtx=halo.getContext('2d');
const gradient=haloCtx.createRadialGradient(32,32,1,32,32,31);gradient.addColorStop(0,'#fff9d8');gradient.addColorStop(.3,'#fff4bf');gradient.addColorStop(.55,'rgba(255,235,174,.32)');gradient.addColorStop(1,'rgba(255,235,174,0)');
haloCtx.fillStyle=gradient;haloCtx.fillRect(0,0,64,64);const haloTexture=new THREE.CanvasTexture(halo);haloTexture.colorSpace=THREE.SRGBColorSpace;const sunSprite=new THREE.Sprite(new THREE.SpriteMaterial({map:haloTexture,transparent:true,depthWrite:false,toneMapped:false}));sunSprite.position.set(-24,30,-52);sunSprite.scale.set(12,12,1);scene.add(sunSprite);
const cube=new THREE.BoxGeometry(1,1,1);let selected=0;
const blocks=new Map(),raycaster=new THREE.Raycaster(),center=new THREE.Vector2(0,0),keys=new Set();let yaw=0,pitch=-.36,locked=false,vy=0,onGround=false;
const instances=materials.map(material=>{const mesh=new THREE.InstancedMesh(cube,material,6000);mesh.castShadow=true;mesh.receiveShadow=true;mesh.userData.blockIds=[];scene.add(mesh);return mesh});
const dummy=new THREE.Object3D();
function rebuildInstances(){for(const mesh of instances){mesh.count=0;mesh.userData.blockIds=[]}for(const [id,b] of blocks){const mesh=instances[b.type===0&&original.get(id)?.type===0&&b.y>terrainHeight(b.x,b.z)+1?5:b.type];if(mesh.count>=mesh.instanceMatrix.count)continue;const index=mesh.count++;dummy.position.set(b.x,b.y,b.z);dummy.updateMatrix();mesh.setMatrixAt(index,dummy.matrix);mesh.userData.blockIds[index]=id}for(const mesh of instances){mesh.instanceMatrix.needsUpdate=true;mesh.computeBoundingSphere()}}
function addBlock(x,y,z,type,save=true,refresh=true){const id=key(x,y,z);if(blocks.has(id))return;blocks.set(id,{x,y,z,type});if(refresh)rebuildInstances();if(save)saveEdits()}
function removeBlock(id,save=true,refresh=true){if(!blocks.has(id))return;blocks.delete(id);if(refresh)rebuildInstances();if(save)saveEdits()}
const original=createWorld();
for(const [id,b] of original)blocks.set(id,b);
applyEdits(blocks);rebuildInstances();
function saveEdits(){return saveWorld(original,blocks)}
const waterMap=pixelTexture('water');waterMap.repeat.set(50,50);const groundPlane=new THREE.Mesh(new THREE.PlaneGeometry(300,300),new THREE.MeshStandardMaterial({map:waterMap,roughness:.77,metalness:.08}));groundPlane.rotation.x=-Math.PI/2;groundPlane.position.y=-2.53;scene.add(groundPlane);
camera.position.set(0,7,4);function drawHotbar(){const h=document.querySelector('#hotbar');h.innerHTML='';names.forEach((n,i)=>{const el=document.createElement('div');el.className='slot'+(i===selected?' selected':'');el.title=`${n} (${i+1})`;el.innerHTML=`<span class="swatch" style="background:${colors[i]}"></span><small>${i+1}</small>`;el.addEventListener('click',()=>{selected=i;drawHotbar()});h.append(el)})}drawHotbar();
function showToast(text){const el=document.querySelector('#toast');el.textContent=text;el.classList.add('show');setTimeout(()=>el.classList.remove('show'),1200)}
let touchLook=null;const coarsePointer=matchMedia('(pointer: coarse)').matches;
renderer.domElement.addEventListener('click',()=>{if(!locked){document.querySelector('#tip').classList.add('hide');if(!coarsePointer&&renderer.domElement.requestPointerLock){try{renderer.domElement.requestPointerLock()?.catch(()=>{})}catch{}}}else{interact(false);document.querySelector('#tip').classList.add('hide')}});
renderer.domElement.addEventListener('pointerdown',e=>{if(e.pointerType!=='touch')return;touchLook={id:e.pointerId,x:e.clientX,y:e.clientY};renderer.domElement.setPointerCapture(e.pointerId);document.querySelector('#tip').classList.add('hide')});
renderer.domElement.addEventListener('pointermove',e=>{if(!touchLook||touchLook.id!==e.pointerId)return;const dx=e.clientX-touchLook.x,dy=e.clientY-touchLook.y;touchLook.x=e.clientX;touchLook.y=e.clientY;yaw-=dx*.004;pitch=THREE.MathUtils.clamp(pitch-dy*.003,-1.25,1.25)});
renderer.domElement.addEventListener('pointerup',e=>{if(touchLook?.id===e.pointerId)touchLook=null});renderer.domElement.addEventListener('pointercancel',e=>{if(touchLook?.id===e.pointerId)touchLook=null});
renderer.domElement.addEventListener('contextmenu',e=>{e.preventDefault();interact(true);document.querySelector('#tip').classList.add('hide')});document.addEventListener('pointerlockchange',()=>locked=document.pointerLockElement===renderer.domElement);document.addEventListener('mousemove',e=>{if(!locked)return;yaw-=e.movementX*.0025;pitch=THREE.MathUtils.clamp(pitch-e.movementY*.002,-1.25,1.25)});document.addEventListener('keydown',e=>{keys.add(e.key.toLowerCase());if(e.key>='1'&&e.key<='5'){selected=Number(e.key)-1;drawHotbar()}if(e.key===' '&&onGround){vy=8;onGround=false}if(e.key.toLowerCase()==='e')interact(false)});document.addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()));
// Grid traversal picks the exact face of block geometry (no per-instance GPU raycast).
function targetBlock(){
  camera.rotation.set(pitch,yaw,0);camera.updateMatrixWorld();raycaster.setFromCamera(center,camera);
  const o=raycaster.ray.origin,d=raycaster.ray.direction,pos=[Math.floor(o.x+.5),Math.floor(o.y+.5),Math.floor(o.z+.5)],origin=[o.x,o.y,o.z],dir=[d.x,d.y,d.z];
  const step=dir.map(Math.sign),delta=dir.map(v=>v?Math.abs(1/v):Infinity),next=dir.map((v,i)=>v?(pos[i]+step[i]*.5-origin[i])/v:Infinity);
  let normal=[0,0,0],distance=0;
  for(let n=0;n<40&&distance<=8;n++){
    const [x,y,z]=pos,id=key(x,y,z),block=blocks.get(id);if(block)return {id,block,normal,distance};
    let axis=next[0]<=next[1]?(next[0]<=next[2]?0:2):(next[1]<=next[2]?1:2);
    distance=next[axis];if(!Number.isFinite(distance))break;
    pos[axis]+=step[axis];next[axis]+=delta[axis];normal=[0,0,0];normal[axis]=-step[axis];
  }return null;
}
const selection=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1.012,1.012,1.012)),new THREE.LineBasicMaterial({color:'#ff632d',transparent:true,opacity:.95,depthTest:true,toneMapped:false}));selection.visible=false;scene.add(selection);
function interact(place){
 const hit=targetBlock();if(!hit)return showToast('Наведи прицел на блок');
 if(!place){removeBlock(hit.id);showToast('Блок добыт');return}
 if(!hit.normal.some(Boolean))return;
 const x=hit.block.x+hit.normal[0],y=hit.block.y+hit.normal[1],z=hit.block.z+hit.normal[2];
 if(Math.hypot(camera.position.x-x,camera.position.z-z)<1.2&&Math.abs(camera.position.y-y)<1.8)return showToast('Слишком близко к игроку');
 if(blocks.has(key(x,y,z)))return;
 addBlock(x,y,z,selected);showToast('Поставлен блок: '+names[selected])
}
document.querySelectorAll('.touch-pad [data-key]').forEach(button=>{const keyName=button.dataset.key;const down=event=>{event.preventDefault();keys.add(keyName);button.setPointerCapture?.(event.pointerId)};const up=()=>keys.delete(keyName);button.addEventListener('pointerdown',down);button.addEventListener('pointerup',up);button.addEventListener('pointercancel',up);button.addEventListener('lostpointercapture',up)});
document.querySelector('#touch-jump').addEventListener('click',()=>{if(onGround){vy=8;onGround=false}});document.querySelector('#touch-mine').addEventListener('click',()=>interact(false));document.querySelector('#touch-place').addEventListener('click',()=>interact(true));
function blocked(x,y,z){
  for(let i=Math.floor(x+.23);i<=Math.floor(x+.77);i++)
    for(let k=Math.floor(z+.23);k<=Math.floor(z+.77);k++)
      for(let j=Math.floor(y-1.09);j<=Math.floor(y+.66);j++)
        if(blocks.has(key(i,j,k)))return true
  return false
}
function spawn(){
  for(let r=0;r<=12;r++)for(let x=-r;x<=r;x++)for(let z=-r;z<=r;z++){
    const front=(z+4)%12
    for(let y=16;y>=-2;y--)if(blocks.has(key(x,y,front))&&!blocked(x,y+2.1,front)){
      camera.position.set(x,y+2.1,front);vy=0;return
    }
  }
  camera.position.set(0,20,0)
}
spawn()
window.addEventListener('blur',()=>keys.clear())
function update(dt){
  const f=Number(keys.has('w')||keys.has('arrowup'))-Number(keys.has('s')||keys.has('arrowdown'))
  const r=Number(keys.has('d')||keys.has('arrowright'))-Number(keys.has('a')||keys.has('arrowleft'))
  const distance=(keys.has('shift')?9:5)*dt/Math.max(1,Math.hypot(f,r))
  const p=camera.position
  const x=p.x+(Math.cos(yaw)*r-Math.sin(yaw)*f)*distance
  const z=p.z-(Math.cos(yaw)*f+Math.sin(yaw)*r)*distance
  if(!blocked(x,p.y,p.z))p.x=x
  if(!blocked(p.x,p.y,z))p.z=z
  vy=Math.max(-22,vy-20*dt)
  const next=p.y+vy*dt
  onGround=false
  if(blocked(p.x,next,p.z)){
    onGround=vy<0
    p.y=onGround?Math.floor(next-1.09)+2.1:Math.floor(next+.66)-.67
    vy=0
  }else p.y=next
  if(p.y< -4)spawn()
}
let prev=performance.now();function animate(t){requestAnimationFrame(animate);const dt=Math.min((t-prev)/1000,.04);prev=t;update(dt);camera.rotation.set(pitch,yaw,0);const hit=targetBlock();selection.visible=!!hit;if(hit)selection.position.set(hit.block.x,hit.block.y,hit.block.z);renderer.render(scene,camera)}requestAnimationFrame(animate);setTimeout(()=>document.querySelector('.load').classList.add('done'),1000);document.querySelector('#craft-lite')?.addEventListener('click',()=>{const url=new URL(location.href);url.searchParams.set('mode','2d');location.assign(url.href)});document.querySelector('#save').addEventListener('click',()=>{showToast(saveEdits()?'Мир сохранён':'Не удалось сохранить мир')});addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,innerWidth<700?1:1.5))});
