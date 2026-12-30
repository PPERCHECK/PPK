import * as THREE from 'three';
const world=document.querySelector('#world'),scene=new THREE.Scene();scene.background=new THREE.Color('#a9c7c4');scene.fog=new THREE.Fog('#a9c7c4',32,85);
const camera=new THREE.PerspectiveCamera(73,innerWidth/innerHeight,.1,110);camera.rotation.order='YXZ';
const renderer=new THREE.WebGLRenderer({antialias:innerWidth>700,powerPreference:'high-performance'});renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,innerWidth<700?1:1.5));renderer.shadowMap.enabled=innerWidth>700;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.25;world.append(renderer.domElement);
scene.add(new THREE.HemisphereLight('#e5f5d9','#536846',2));const sun=new THREE.DirectionalLight('#ffedbf',2.7);sun.position.set(-15,27,9);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);scene.add(sun);
const materials=[new THREE.MeshStandardMaterial({color:'#71a74e',roughness:1}),new THREE.MeshStandardMaterial({color:'#87583c',roughness:1}),new THREE.MeshStandardMaterial({color:'#858b8a',roughness:1}),new THREE.MeshStandardMaterial({color:'#b88b56',roughness:1}),new THREE.MeshStandardMaterial({color:'#d6d2bf',roughness:.95})];
const names=['Трава','Земля','Камень','Дерево','Песок'],colors=['#71a74e','#87583c','#858b8a','#b88b56','#d6d2bf'],cube=new THREE.BoxGeometry(1,1,1);let selected=0;
const blocks=new Map(),raycaster=new THREE.Raycaster(),center=new THREE.Vector2(0,0),keys=new Set();let yaw=0,pitch=-.36,locked=false,vy=0,onGround=false;
function key(x,y,z){return x+','+y+','+z}
const instances=materials.map(material=>{const mesh=new THREE.InstancedMesh(cube,material,6000);mesh.castShadow=true;mesh.receiveShadow=true;mesh.userData.blockIds=[];scene.add(mesh);return mesh});
const dummy=new THREE.Object3D();
function rebuildInstances(){for(const mesh of instances){mesh.count=0;mesh.userData.blockIds=[]}for(const [id,b] of blocks){const mesh=instances[b.type];if(mesh.count>=mesh.instanceMatrix.count)continue;const index=mesh.count++;dummy.position.set(b.x,b.y,b.z);dummy.updateMatrix();mesh.setMatrixAt(index,dummy.matrix);mesh.userData.blockIds[index]=id}for(const mesh of instances){mesh.instanceMatrix.needsUpdate=true;mesh.computeBoundingSphere()}}
function addBlock(x,y,z,type,save=true,refresh=true){const id=key(x,y,z);if(blocks.has(id))return;blocks.set(id,{x,y,z,type});if(refresh)rebuildInstances();if(save)saveEdits()}
function removeBlock(id,save=true,refresh=true){if(!blocks.has(id))return;blocks.delete(id);if(refresh)rebuildInstances();if(save)saveEdits()}
const seed=43;function noise(x,z){return Math.sin((x+seed)*.61)*1.2+Math.cos((z-seed)*.54)*1.1+Math.sin((x+z)*.31)*.65}
for(let x=-12;x<=12;x++)for(let z=-12;z<=12;z++){const h=Math.max(0,Math.floor(2+noise(x,z)));for(let y=-2;y<=h;y++){const type=y===h?0:y<-1?2:1;addBlock(x,y,z,type,false,false)}}
// A small forest surrounds the buildable meadow.
for(let i=0;i<18;i++){const a=i*2.399,r=10+(i%4)*1.1,x=Math.round(Math.cos(a)*r),z=Math.round(Math.sin(a)*r);if(Math.abs(x)<7&&Math.abs(z)<7)continue;const ground=Math.max(1,Math.floor(2+noise(x,z)));for(let y=ground+1;y<ground+4;y++)addBlock(x,y,z,3,false,false);for(let dx=-2;dx<=2;dx++)for(let dz=-2;dz<=2;dz++)for(let dy=2;dy<=4;dy++)if(Math.abs(dx)+Math.abs(dz)+(dy===4?1:0)<5&&Math.cos(x*81+z*13+dx*3+dy*17+dz*5)>-.92)addBlock(x+dx,ground+dy,z+dz,0,false,false)}
const original=new Map(blocks);
let edits={};try{edits=JSON.parse(localStorage.getItem('crafting-box-edits')||'{}')}catch{}for(const id of edits.removed||[])removeBlock(id,false,false);for(const b of edits.placed||[])addBlock(b.x,b.y,b.z,b.type,false,false);rebuildInstances();
function saveEdits(){
  const placed=[],removed=[]
  for(const [id,b] of original)if(blocks.get(id)?.type!==b.type)removed.push(id)
  for(const [id,b] of blocks)if(original.get(id)?.type!==b.type)placed.push(b)
  try{localStorage.setItem('crafting-box-edits',JSON.stringify({placed,removed}));return true}
  catch{return false}
}
const groundPlane=new THREE.Mesh(new THREE.PlaneGeometry(300,300),new THREE.MeshStandardMaterial({color:'#4f968c',roughness:1}));groundPlane.rotation.x=-Math.PI/2;groundPlane.position.y=-2.53;scene.add(groundPlane);
camera.position.set(0,7,4);function drawHotbar(){const h=document.querySelector('#hotbar');h.innerHTML='';names.forEach((n,i)=>{const el=document.createElement('div');el.className='slot'+(i===selected?' selected':'');el.title=`${n} (${i+1})`;el.innerHTML=`<span class="swatch" style="background:${colors[i]}"></span><small>${i+1}</small>`;el.addEventListener('click',()=>{selected=i;drawHotbar()});h.append(el)})}drawHotbar();
function showToast(text){const el=document.querySelector('#toast');el.textContent=text;el.classList.add('show');setTimeout(()=>el.classList.remove('show'),1200)}
let touchLook=null;const coarsePointer=matchMedia('(pointer: coarse)').matches;
renderer.domElement.addEventListener('click',()=>{if(!locked){document.querySelector('#tip').classList.add('hide');if(!coarsePointer)renderer.domElement.requestPointerLock()}else{interact(false);document.querySelector('#tip').classList.add('hide')}});
renderer.domElement.addEventListener('pointerdown',e=>{if(e.pointerType!=='touch')return;touchLook={id:e.pointerId,x:e.clientX,y:e.clientY};renderer.domElement.setPointerCapture(e.pointerId);document.querySelector('#tip').classList.add('hide')});
renderer.domElement.addEventListener('pointermove',e=>{if(!touchLook||touchLook.id!==e.pointerId)return;const dx=e.clientX-touchLook.x,dy=e.clientY-touchLook.y;touchLook.x=e.clientX;touchLook.y=e.clientY;yaw-=dx*.004;pitch=THREE.MathUtils.clamp(pitch-dy*.003,-1.25,1.25)});
renderer.domElement.addEventListener('pointerup',e=>{if(touchLook?.id===e.pointerId)touchLook=null});renderer.domElement.addEventListener('pointercancel',e=>{if(touchLook?.id===e.pointerId)touchLook=null});
renderer.domElement.addEventListener('contextmenu',e=>{e.preventDefault();interact(true);document.querySelector('#tip').classList.add('hide')});document.addEventListener('pointerlockchange',()=>locked=document.pointerLockElement===renderer.domElement);document.addEventListener('mousemove',e=>{if(!locked)return;yaw-=e.movementX*.0025;pitch=THREE.MathUtils.clamp(pitch-e.movementY*.002,-1.25,1.25)});document.addEventListener('keydown',e=>{keys.add(e.key.toLowerCase());if(e.key>='1'&&e.key<='5'){selected=Number(e.key)-1;drawHotbar()}if(e.key===' '&&onGround){vy=8;onGround=false}if(e.key.toLowerCase()==='e')interact(false)});document.addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()));
function interact(place){camera.rotation.set(pitch,yaw,0);camera.updateMatrixWorld();raycaster.setFromCamera(center,camera);const hit=raycaster.intersectObjects(instances,false).find(h=>h.distance<8);if(place){if(!hit)return;const p=hit.point.clone().addScaledVector(hit.face.normal,.51);const x=Math.round(p.x),y=Math.round(p.y),z=Math.round(p.z);if(Math.hypot(camera.position.x-x,camera.position.z-z)<1.2&&Math.abs(camera.position.y-y)<1.8)return showToast('Слишком близко к игроку');addBlock(x,y,z,selected);showToast('Поставлен блок: '+names[selected])}else if(hit){removeBlock(hit.object.userData.blockIds[hit.instanceId]);showToast('Блок добыт')}else showToast('Наведи прицел на блок')}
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
let prev=performance.now();function animate(t){requestAnimationFrame(animate);const dt=Math.min((t-prev)/1000,.04);prev=t;update(dt);camera.rotation.set(pitch,yaw,0);renderer.render(scene,camera)}requestAnimationFrame(animate);setTimeout(()=>document.querySelector('.load').classList.add('done'),1000);document.querySelector('#save').addEventListener('click',()=>{showToast(saveEdits()?'Мир сохранён':'Не удалось сохранить мир')});addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,innerWidth<700?1:1.5))});
