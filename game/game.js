import * as THREE from 'three';

const root = document.querySelector('#game');
const scene = new THREE.Scene();
const skyColor='#a9c5d4';
scene.background = new THREE.Color(skyColor);
scene.fog = new THREE.FogExp2(skyColor,.0045);
const camera = new THREE.PerspectiveCamera(64, innerWidth/innerHeight, .1, 700);
const renderer = new THREE.WebGLRenderer({antialias:innerWidth>700, powerPreference:'high-performance'});
renderer.setSize(innerWidth,innerHeight); renderer.setPixelRatio(Math.min(devicePixelRatio,innerWidth<700?1:1.65));
renderer.shadowMap.enabled=innerWidth>700; renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.outputColorSpace=THREE.SRGBColorSpace;
renderer.toneMapping=THREE.ACESFilmicToneMapping; renderer.toneMappingExposure=1.04;
root.append(renderer.domElement);
const hemisphere=new THREE.HemisphereLight('#e9f4ff','#6b7b63',2.0);scene.add(hemisphere);
const sun=new THREE.DirectionalLight('#ffd7a3',3.1);sun.position.set(-48,75,35);sun.castShadow=true;
sun.shadow.mapSize.set(1536,1536);sun.shadow.camera.left=-80;sun.shadow.camera.right=80;sun.shadow.camera.top=80;sun.shadow.camera.bottom=-80;sun.shadow.camera.near=1;sun.shadow.camera.far=190;sun.shadow.normalBias=.035;sun.shadow.bias=-.0002;scene.add(sun,sun.target);
// Small procedural textures are generated locally; no external assets, no network requests.
// The window panels are painted once into facade atlases instead of thousands of separate meshes.
let textureSeed=3107;
const rnd=()=>((textureSeed=Math.imul(textureSeed,1664525)+1013904223>>>0)/4294967296);
function texture(size,paint,repeatX=1,repeatY=1){
 const canvas=document.createElement('canvas');canvas.width=canvas.height=size;
 const context=canvas.getContext('2d');if(!context)return null;
 paint(context,size);const t=new THREE.CanvasTexture(canvas);t.colorSpace=THREE.SRGBColorSpace;
 t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(repeatX,repeatY);t.anisotropy=Math.min(8,renderer.capabilities.getMaxAnisotropy());return t;
}
function grain(ctx,size,base,amount){
 ctx.fillStyle=base;ctx.fillRect(0,0,size,size);
 for(let i=0;i<size*size*.8;i++){const x=Math.floor(rnd()*size),y=Math.floor(rnd()*size),light=rnd()>.48;ctx.fillStyle=light?'rgba(255,255,255,'+amount*rnd()+')':'rgba(0,0,0,'+amount*rnd()+')';ctx.fillRect(x,y,1+rnd()*2,1+rnd()*2);}
}
const asphalt=texture(128,(c,n)=>{grain(c,n,'#58616a',.055);for(let i=0;i<190;i++){c.fillStyle=rnd()>.6?'#888f971c':'#30343b20';c.fillRect(rnd()*n,rnd()*n,1+rnd()*2,1+rnd()*2);}},30,2);
const asphaltCross=asphalt?.clone();if(asphaltCross){asphaltCross.repeat.set(2,30);asphaltCross.needsUpdate=true;}
const pavement=texture(128,(c,n)=>{grain(c,n,'#ada99c',.09);for(let i=0;i<n;i+=32){c.strokeStyle='#777d7970';c.beginPath();c.moveTo(i,0);c.lineTo(i,n);c.moveTo(0,i);c.lineTo(n,i);c.stroke();}},30,2);
const grassMap=texture(128,(c,n)=>{grain(c,n,'#6e855c',.1);for(let i=0;i<500;i++){c.strokeStyle=rnd()>.5?'#a1a97040':'#41583c35';const x=rnd()*n,y=rnd()*n;c.beginPath();c.moveTo(x,y);c.lineTo(x+rnd()*2,y-2-rnd()*4);c.stroke();}},54,54);
const white=new THREE.MeshStandardMaterial({color:'#eee9da',roughness:.81});
const mats={asphalt:new THREE.MeshStandardMaterial({color:'#fff',map:asphalt,roughness:.94}),side:new THREE.MeshStandardMaterial({color:'#fff',map:pavement,roughness:.95}),grass:new THREE.MeshStandardMaterial({color:'#fff',map:grassMap,roughness:1}),white,yellow:new THREE.MeshStandardMaterial({color:'#e4c371',roughness:.85}),glass:new THREE.MeshStandardMaterial({color:'#7394a1',roughness:.18,metalness:.39}),darkglass:new THREE.MeshStandardMaterial({color:'#28414a',roughness:.2,metalness:.32})};
const roofMat=new THREE.MeshStandardMaterial({color:'#747b7b',roughness:.91,map:texture(128,(c,n)=>{grain(c,n,'#e1e1dc',.11);c.strokeStyle='#8c969855';for(let i=0;i<n;i+=24){c.beginPath();c.moveTo(i,0);c.lineTo(i,n);c.stroke();}},3,3)});
const wallPalette=['#b5ad98','#d0c7b2','#879187','#b9896f','#ddd2b7','#737e79','#c3b298'];
function facade(color,index){
 const tex=texture(256,(ctx,n)=>{
  grain(ctx,n,color,.08);const rows=4,cols=4;
  for(let row=0;row<rows;row++){
   ctx.fillStyle='#242e3730';ctx.fillRect(0,row*64,n,2);
   for(let col=0;col<cols;col++){
    const x=col*64+13,y=row*64+12,w=38,h=42;
    ctx.fillStyle='#3b4b51';ctx.fillRect(x-2,y-2,w+4,h+4);
    const grad=ctx.createLinearGradient(x,y,x+w,y+h);
    const warm=(row*5+col*3+index)%7===0;
    grad.addColorStop(0,warm?'#b8a67e':'#8faebc');grad.addColorStop(.42,warm?'#dcd0a6':'#516e80');grad.addColorStop(1,warm?'#746754':'#293b49');ctx.fillStyle=grad;ctx.fillRect(x,y,w,h);
    ctx.fillStyle='#d5d9d580';ctx.fillRect(x+w/2,y,1,h);ctx.fillRect(x,y+h*.55,w,1);
    ctx.fillStyle='#f0eee3';ctx.fillRect(x-3,y+h,w+6,3);
   }
  }
  ctx.fillStyle='#564e4430';ctx.fillRect(0,n-7,n,7);
 },1,1);
 return new THREE.MeshStandardMaterial({color:'#fff',map:tex,roughness:.83});
}
const buildingMats=wallPalette.map(facade);
function box(parent,x,y,z,w,h,d,mat,cast=false){const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);o.position.set(x,y,z);o.castShadow=cast;o.receiveShadow=true;parent.add(o);return o}
const ground=box(scene,0,-.32,0,400,.5,400,mats.grass);ground.receiveShadow=true;
// Small, explorable Sakhalin-inspired urban grid with sidewalks, intersections, lots and trees.
const roadMat=mats.asphalt,roadCross=new THREE.MeshStandardMaterial({color:'#fff',map:asphaltCross,roughness:.94});
const sideCross= mats.side.clone();
sideCross.map=pavement?.clone();if(sideCross.map){sideCross.map.repeat.set(2,30);sideCross.map.needsUpdate=true;}
const roads=[];for(let n=-2;n<=2;n++)roads.push(n*58);
for(const p of roads){
 box(scene,0,-.055,p,320,.17,18,mats.side);box(scene,p,-.055,0,18,.17,320,sideCross);
 box(scene,0,.010,p,320,.12,13,roadMat);box(scene,p,.012,0,13,.12,320,roadCross);
}
function instances(size,material,positions){const mesh=new THREE.InstancedMesh(new THREE.BoxGeometry(...size),material,positions.length);const matrix=new THREE.Matrix4();for(let i=0;i<positions.length;i++){matrix.makeTranslation(...positions[i]);mesh.setMatrixAt(i,matrix);}mesh.receiveShadow=true;scene.add(mesh);return mesh;}
const linesX=[],linesZ=[],crossX=[],crossZ=[];
for(const p of roads)for(let t=-148;t<153;t+=7.5){if(roads.some(other=>Math.abs(t-other)<10))continue;linesX.push([t,.076,p]);linesZ.push([p,.076,t]);}
instances([3,.016,.115],mats.yellow,linesX);instances([.115,.016,3],mats.yellow,linesZ);
for(const x of roads)for(const z of roads)for(let offset=-4.5;offset<5;offset+=1.5){
 crossX.push([x+offset,.078,z-9],[x+offset,.078,z+9]);crossZ.push([x-9,.078,z+offset],[x+9,.078,z+offset]);
}
instances([.72,.016,2],mats.white,crossX);instances([2,.016,.72],mats.white,crossZ);
const windowMat=new THREE.MeshStandardMaterial({color:'#e9cf95',emissive:'#574a2c',emissiveIntensity:.35,roughness:.3});
const buildingBoxes=[],cameraTrees=[];
for(let gx=-2;gx<2;gx++)for(let gz=-2;gz<2;gz++){
 const cx=(gx+.5)*58,cz=(gz+.5)*58;
 // Corners remain open, leaving traversable courtyards and side streets.
 for(let sideX of [-1,1])for(let sideZ of [-1,1]){
  const x=cx+sideX*(15+Math.random()*3),z=cz+sideZ*(15+Math.random()*3);
  const w=11+Math.random()*9,d=10+Math.random()*8,h=9+Math.random()*22;
  const g=new THREE.Group();g.position.set(x,0,z);scene.add(g);
  const wall=buildingMats[Math.floor(Math.random()*buildingMats.length)],body=box(g,0,h/2,0,w,h,d,[wall,wall,roofMat,roofMat,wall,wall],true);g.updateMatrixWorld(true);buildingBoxes.push(new THREE.Box3().setFromObject(body));
  box(g,0,h+.22,0,w*.98,.44,d*.98,roofMat,true);
  box(g,0,h+.7,0,w*.34,.9,d*.28,roofMat,true);
  box(g,0,1.45,d/2+.04,w*.21,2.9,.12,mats.darkglass);
  box(g,0,3.05,d/2+.35,w*.32,.19,.95,roofMat,true);
 }
}
// Corner shop with sign, bus stop and street furniture.
const shopMat=new THREE.MeshStandardMaterial({color:'#bd9775',roughness:.85});
const shop=box(scene,-43,3.5,-43,17,7,14,shopMat,true);buildingBoxes.push(new THREE.Box3().setFromObject(shop));
box(scene,-43,5.1,-35.8,9,1.1,.14,new THREE.MeshStandardMaterial({color:'#d1d5a0',emissive:'#667342',emissiveIntensity:.38}));
const trunkMat=new THREE.MeshStandardMaterial({color:'#66513d',roughness:1}),leafGeometry=new THREE.IcosahedronGeometry(1.58,2),leafMats=['#54724e','#71865d','#45664a'].map(c=>new THREE.MeshStandardMaterial({color:c,roughness:.98}));
for(let t=-140;t<145;t+=19){for(const [x,z] of [[t,-7],[t,7],[-7,t],[7,t]]){
 if(Math.abs(x)<14&&Math.abs(z)<14||roads.some(r=>Math.abs(x-r)<10)&&roads.some(r=>Math.abs(z-r)<10))continue;
 box(scene,x,1.45,z,.43,2.9,.43,trunkMat,true);
 const crown=new THREE.Mesh(leafGeometry,leafMats[Math.abs(Math.floor(x+z))%3]);crown.position.set(x,4,z);crown.castShadow=true;scene.add(crown);
 const sideLeaf=new THREE.Mesh(leafGeometry,leafMats[Math.abs(Math.floor(x-z+1))%3]);sideLeaf.scale.set(.73,.71,.73);sideLeaf.position.set(x+.8,3.8,z+.5);sideLeaf.castShadow=true;scene.add(sideLeaf);
 const topLeaf=new THREE.Mesh(leafGeometry,leafMats[1]);topLeaf.scale.set(.66,.8,.66);topLeaf.position.set(x-.55,4.55,z-.45);topLeaf.castShadow=true;scene.add(topLeaf);
 cameraTrees.push(new THREE.Sphere(new THREE.Vector3(x,4.2,z),2.6));
}}
// Street lamps.
const lampMat=new THREE.MeshStandardMaterial({color:'#363b34',metalness:.55,roughness:.4});
for(let t=-116;t<=116;t+=58){for(const [x,z] of [[t-9,-9],[t+9,9],[-9,t-9],[9,t+9]]){box(scene,x,3.1,z,.14,6.2,.14,lampMat);box(scene,x+.3,6.1,z,.8,.12,.16,windowMat)}}

// Original low-poly rounded car meshes use bevels, sloping glazing, roof and wheel rims.
const contactMap=texture(64,(ctx,n)=>{const g=ctx.createRadialGradient(n/2,n/2,1,n/2,n/2,n/2);g.addColorStop(0,'rgba(0,0,0,.4)');g.addColorStop(.55,'rgba(0,0,0,.18)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(0,0,n,n);});
function contactShadow(parent,width,length){if(!contactMap)return;const shadow=new THREE.Mesh(new THREE.PlaneGeometry(length,width),new THREE.MeshBasicMaterial({map:contactMap,transparent:true,depthWrite:false,opacity:renderer.shadowMap.enabled ? .35 : 1}));shadow.rotation.x=-Math.PI/2;shadow.position.y=.085;parent.add(shadow);}
const tireMat=new THREE.MeshStandardMaterial({color:'#181c20',roughness:.91});
const rimMat=new THREE.MeshStandardMaterial({color:'#b7bec1',metalness:.72,roughness:.27});
const trimMat=new THREE.MeshStandardMaterial({color:'#2d343b',metalness:.18,roughness:.5});
const headlightMat=new THREE.MeshStandardMaterial({color:'#fff1ba',emissive:'#efd48c',emissiveIntensity:1.35});
const tailMat=new THREE.MeshStandardMaterial({color:'#a74236',emissive:'#78221a',emissiveIntensity:.8});
function roundedPlan(parent,x,y,z,w,h,d,r,mat,shadow=true){
 r=Math.min(r,w*.24,d*.24);
 const shape=new THREE.Shape(),u=w/2,v=d/2;
 shape.moveTo(-u+r,-v);shape.lineTo(u-r,-v);shape.quadraticCurveTo(u,-v,u,-v+r);shape.lineTo(u,v-r);shape.quadraticCurveTo(u,v,u-r,v);shape.lineTo(-u+r,v);shape.quadraticCurveTo(-u,v,-u,v-r);shape.lineTo(-u,-v+r);shape.quadraticCurveTo(-u,-v,-u+r,-v);
 const geo=new THREE.ExtrudeGeometry(shape,{depth:h,bevelEnabled:true,bevelThickness:.045,bevelSize:.055,bevelSegments:2,curveSegments:4});
 geo.rotateX(-Math.PI/2);const mesh=new THREE.Mesh(geo,mat);mesh.position.set(x,y,z);mesh.castShadow=shadow;mesh.receiveShadow=true;parent.add(mesh);return mesh;
}
function makeCabin(parent,scale,paint){
 const bottom=[[-1.42,.83,-.82],[1.02,.83,-.82],[1.02,.83,.82],[-1.42,.83,.82]];
 const top=[[-1.03,1.58,-.65],[.38,1.58,-.65],[.38,1.58,.65],[-1.03,1.58,.65]];
 const vertices=[],groups=[],face=(a,b,c,d,material)=>{const first=vertices.length/3;for(const p of [a,b,c,a,c,d])vertices.push(...p.map(v=>v*scale));groups.push([first,6,material]);};
 face(bottom[0],top[0],top[1],bottom[1],0);face(bottom[2],top[2],top[3],bottom[3],0);
 face(bottom[1],top[1],top[2],bottom[2],0);face(bottom[3],top[3],top[0],bottom[0],0);
 face(top[0],top[3],top[2],top[1],1);
 const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));geometry.computeVertexNormals();for(const args of groups)geometry.addGroup(...args);
 const glass=mats.glass.clone();glass.side=THREE.DoubleSide;const mesh=new THREE.Mesh(geometry,[glass,paint]);mesh.castShadow=true;parent.add(mesh);
 // Small window pillars and door handles visually separate the cabin from the painted shell.
 for(const side of [-1,1]){box(parent,-.23*scale,1.18*scale,side*.77*scale,.075*scale,.69*scale,.075*scale,trimMat);
  box(parent,-.37*scale,.77*scale,side*1.065*scale,.3*scale,.07*scale,.04*scale,trimMat);}
}
function wheel(parent,x,z,scale,spokes=true){
 const o=new THREE.Mesh(new THREE.CylinderGeometry(.42*scale,.42*scale,.29*scale,20),tireMat);o.rotation.x=Math.PI/2;o.position.set(x*scale,.40*scale,z*scale);o.castShadow=true;parent.add(o);
 const localSide=z>0?1:-1;const rim=new THREE.Mesh(new THREE.CylinderGeometry(.25*scale,.25*scale,.028*scale,16),rimMat);rim.position.y=localSide*.16*scale;o.add(rim);
 if(spokes)for(let i=0;i<5;i++){const spoke=new THREE.Mesh(new THREE.BoxGeometry(.045*scale,.025*scale,.35*scale),trimMat);spoke.position.y=localSide*.18*scale;spoke.rotation.y=i*Math.PI/5;o.add(spoke);}
 return o;
}
function compactCar(parent,paint,scale=1,detail=true){
 contactShadow(parent,2.6*scale,4.7*scale);
 roundedPlan(parent,0,.26*scale,0,4.2*scale,.50*scale,2.1*scale,.38*scale,paint);
 roundedPlan(parent,0,.24*scale,0,4.24*scale,.14*scale,2.02*scale,.29*scale,trimMat,false);
 makeCabin(parent,scale,paint);
 if(detail){
  roundedPlan(parent,1.8*scale,.87*scale,0,.5*scale,.07*scale,1.65*scale,.1*scale,paint);
  for(const z of [-1.04,1.04])box(parent,.85*scale,1.0*scale,z*scale,.22*scale,.16*scale,.28*scale,trimMat,true);
 }
 for(const z of [-.67,.67]){
  box(parent,2.07*scale,.63*scale,z*scale,.07*scale,.20*scale,.53*scale,headlightMat);
  box(parent,-2.07*scale,.59*scale,z*scale,.07*scale,.20*scale,.49*scale,tailMat);
 }
 box(parent,2.09*scale,.40*scale,0,.06*scale,.14*scale,.83*scale,trimMat);
 box(parent,-2.09*scale,.43*scale,0,.06*scale,.15*scale,.52*scale,mats.white);
 const wheels=[];for(const x of [-1.35,1.35])for(const z of [-1.0,1.0])wheels.push(wheel(parent,x,z,scale,detail));return wheels;
}
// Lightweight ambient traffic gives the streets movement without a server.
const traffic=[];
const trafficPaint=['#64877b','#d3bc86','#68748b','#bd795f'].map(color=>new THREE.MeshStandardMaterial({color,roughness:.33,metalness:.39}));
for(const [i,config] of [[0,{axis:'x',lane:-58,offset:-3,dir:1,speed:8}],[1,{axis:'x',lane:58,offset:3,dir:-1,speed:6}],[2,{axis:'z',lane:58,offset:-3,dir:-1,speed:7}],[3,{axis:'z',lane:-58,offset:3,dir:1,speed:9}]]){
 const vehicle=new THREE.Group();scene.add(vehicle);compactCar(vehicle,trafficPaint[i],.84,false);
 const carConfig={...config,vehicle};traffic.push(carConfig);
 if(config.axis==='x'){vehicle.position.set(-112+i*35,.02,config.lane+config.offset);vehicle.rotation.y=config.dir>0?0:Math.PI}
 else{vehicle.position.set(config.lane+config.offset,.02,-112+i*42);vehicle.rotation.y=config.dir>0?-Math.PI/2:Math.PI/2}
}
// A compact human model: jacket, separate arms and legs, shoes, hair and face details.
const player=new THREE.Group();scene.add(player);contactShadow(player,1.35,1.6);
const skin=new THREE.MeshStandardMaterial({color:'#d6b49b',roughness:.88}), jacket=new THREE.MeshStandardMaterial({color:'#36647b',roughness:.87}), pants=new THREE.MeshStandardMaterial({color:'#35414b',roughness:.93}), hair=new THREE.MeshStandardMaterial({color:'#4e3b2d',roughness:.94});
const body=new THREE.Mesh(new THREE.CapsuleGeometry(.36,.59,4,8),jacket);body.position.y=1.18;body.castShadow=true;player.add(body);
box(player,0,1.1,-.36,.055,.65,.023,trimMat);
const head=new THREE.Mesh(new THREE.SphereGeometry(.27,12,10),skin);head.position.y=1.91;head.castShadow=true;player.add(head);
const cap=new THREE.Mesh(new THREE.SphereGeometry(.276,12,8,0,Math.PI*2,0,Math.PI*.49),hair);cap.position.y=1.95;player.add(cap);
for(const x of [-.095,.095])box(player,x,1.94,-.253,.038,.045,.02,trimMat);
const legs=new THREE.Group();legs.position.y=.79;player.add(legs);
for(const x of [-.17,.17]){const limb=new THREE.Mesh(new THREE.CapsuleGeometry(.125,.42,4,8),pants);limb.position.set(x,-.3,0);limb.castShadow=true;legs.add(limb);roundedPlan(legs,x,-.75,-.10,.28,.13,.43,.075,trimMat);}
for(const x of [-.47,.47]){const arm=new THREE.Mesh(new THREE.CapsuleGeometry(.115,.36,4,8),jacket);arm.position.set(x,1.16,0);arm.rotation.z=x>0?.2:-.2;player.add(arm);
 const hand=new THREE.Mesh(new THREE.SphereGeometry(.105,8,6),skin);hand.position.set(x*1.11,.89,0);player.add(hand);}
player.position.set(-24,0,0);
// Drivable hatchback with the same interaction radius, position and steering mechanics.
const car=new THREE.Group();scene.add(car);car.position.set(-14,0,0);
const carPaint=new THREE.MeshStandardMaterial({color:'#c87554',metalness:.45,roughness:.29});
const wheels=compactCar(car,carPaint);
// Three collectible city signals turn free roaming into a simple first mission.
const signals=[],signalStorage='ssait-beblox-signals-v1';let collectedSignals=0,foundSignals=[];try{const saved=JSON.parse(localStorage.getItem(signalStorage)||'[]');if(Array.isArray(saved))foundSignals=saved.filter(Number.isInteger)}catch{}
for(const [index,[x,z]] of [[0,-58],[58,0],[0,58]].entries()){
 const marker=new THREE.Group();marker.position.set(x,1.45,z);scene.add(marker);
 const gem=new THREE.Mesh(new THREE.OctahedronGeometry(.55,0),new THREE.MeshStandardMaterial({color:'#c9ec74',emissive:'#8ab83a',emissiveIntensity:1.7,metalness:.35,roughness:.22}));gem.castShadow=true;marker.add(gem);
 const halo=new THREE.Mesh(new THREE.TorusGeometry(.86,.035,6,32),new THREE.MeshBasicMaterial({color:'#ddff8f',transparent:true,opacity:.75}));halo.rotation.x=Math.PI/2;marker.add(halo);
 const beam=new THREE.PointLight('#d5ff8b',8,9,2);marker.add(beam);marker.visible=!foundSignals.includes(index);if(!marker.visible)collectedSignals++;signals.push(marker);
}

// World-space camera follows walking and driving. Drag to look around; click to capture pointer.
let yaw=0,pitch=.14,locked=false,driving=false,velocity=0,steer=0,elapsed=0,toastTimer,touchLook=null,soundEnabled=false,audioContext;
const keys=new Set();const center=document.querySelector('#center-msg'),prompt=document.querySelector('#prompt');
const toast=document.querySelector('#toast');function showToast(s){toast.textContent=s;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2300)}
function playTone(frequency=520,length=.12){if(!soundEnabled)return;try{audioContext||=new(window.AudioContext||window.webkitAudioContext)();if(audioContext.state==='suspended')audioContext.resume();const oscillator=audioContext.createOscillator(),gain=audioContext.createGain();oscillator.type='sine';oscillator.frequency.setValueAtTime(frequency,audioContext.currentTime);gain.gain.setValueAtTime(.05,audioContext.currentTime);gain.gain.exponentialRampToValueAtTime(.001,audioContext.currentTime+length);oscillator.connect(gain);gain.connect(audioContext.destination);oscillator.start();oscillator.stop(audioContext.currentTime+length)}catch{}}
renderer.domElement.style.touchAction='none';
renderer.domElement.addEventListener('pointerdown',e=>{if(e.pointerType!=='touch')return;e.preventDefault();touchLook={id:e.pointerId,x:e.clientX,y:e.clientY};renderer.domElement.setPointerCapture(e.pointerId);center.classList.add('hide')});
renderer.domElement.addEventListener('pointermove',e=>{if(!touchLook||touchLook.id!==e.pointerId)return;const dx=e.clientX-touchLook.x,dy=e.clientY-touchLook.y;touchLook.x=e.clientX;touchLook.y=e.clientY;yaw-=dx*.004;pitch=THREE.MathUtils.clamp(pitch-dy*.003,-.08,.55)});
const stopTouchLook=e=>{if(touchLook?.id===e.pointerId)touchLook=null};renderer.domElement.addEventListener('pointerup',stopTouchLook);renderer.domElement.addEventListener('pointercancel',stopTouchLook);renderer.domElement.addEventListener('lostpointercapture',stopTouchLook);
renderer.domElement.addEventListener('click',()=>{if(!locked&&!matchMedia('(pointer:coarse)').matches)renderer.domElement.requestPointerLock()});
document.addEventListener('pointerlockchange',()=>{locked=document.pointerLockElement===renderer.domElement});
document.addEventListener('mousemove',e=>{if(!locked)return;yaw-=e.movementX*.0023;pitch=THREE.MathUtils.clamp(pitch-e.movementY*.0018,-.08,.55)});
document.addEventListener('keydown',e=>{const k=e.key.toLowerCase();keys.add(k);if(['arrowup','arrowdown','arrowleft','arrowright',' '].includes(k))e.preventDefault();if(k==='e')interact();if(k==='escape'&&document.pointerLockElement)document.exitPointerLock()});
document.addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()));
for(const b of document.querySelectorAll('.mobile-controls button')){const k=b.dataset.key;b.addEventListener('pointerdown',e=>{e.preventDefault();keys.add(k);if(k==='e')interact()});for(const event of ['pointerup','pointercancel','pointerleave'])b.addEventListener(event,()=>keys.delete(k))}
function interact(){const actor=driving?car:player;const nearby=signals.findIndex(s=>s.visible&&actor.position.distanceTo(s.position)<5);if(nearby>=0){signals[nearby].visible=false;collectedSignals++;foundSignals.push(nearby);try{localStorage.setItem(signalStorage,JSON.stringify(foundSignals))}catch{}playTone(collectedSignals===3?880:660);if(collectedSignals===3)setTimeout(()=>playTone(1040),140);showToast(collectedSignals===3?'Миссия выполнена! Ты нашёл все сигналы.':'Сигнал найден · '+collectedSignals+' / 3');return}if(driving){const exit=[car.rotation.y+Math.PI/2,car.rotation.y-Math.PI/2,car.rotation.y+Math.PI].map(a=>car.position.clone().add(new THREE.Vector3(Math.cos(a)*3.2,0,Math.sin(a)*3.2))).find(p=>Math.abs(p.x)<156&&Math.abs(p.z)<156&&!collides(p));if(!exit){showToast('Остановись на свободном месте.');return}driving=false;car.position.y=0;velocity=0;player.position.copy(exit);player.visible=true;document.querySelector('#speedometer').classList.remove('show');document.querySelector('#gear').textContent='Пешком';playTone(330);showToast('Ты вышел из машины. Осмотрись вокруг.')}else if(player.position.distanceTo(car.position)<6){driving=true;player.visible=false;document.querySelector('#speedometer').classList.add('show');document.querySelector('#gear').textContent='За рулём';playTone(190,.2);showToast('Машина заведена. Хорошей дороги!')}else showToast('Подойди ближе к машине или светящемуся сигналу.')}
function collides(pos){for(const b of buildingBoxes){if(pos.x>b.min.x-1&&pos.x<b.max.x+1&&pos.z>b.min.z-1&&pos.z<b.max.z+1)return true}return false}
const vForward=new THREE.Vector3(),vRight=new THREE.Vector3(),next=new THREE.Vector3();
function update(dt){
 for(const c of traffic){const p=c.vehicle.position;p[c.axis]+=c.dir*c.speed*dt;if(p[c.axis]>150)p[c.axis]=-150;if(p[c.axis]<-150)p[c.axis]=150}
 const forward=(keys.has('w')||keys.has('arrowup')?1:0)-(keys.has('s')||keys.has('arrowdown')?1:0);
 const side=(keys.has('d')||keys.has('arrowright')?1:0)-(keys.has('a')||keys.has('arrowleft')?1:0);
 if(forward||side)center.classList.add('hide');
 if(driving){const throttle=(keys.has('w')||keys.has('arrowup')?1:0)-(keys.has('s')||keys.has('arrowdown')?1:0);const turning=(keys.has('d')||keys.has('arrowright')?1:0)-(keys.has('a')||keys.has('arrowleft')?1:0);
  velocity+=throttle*dt*(keys.has('shift')?18:12);velocity*=Math.exp(-(throttle ? .18 : 1.75)*dt);velocity=THREE.MathUtils.clamp(velocity,-9,keys.has('shift')?27:20);steer=THREE.MathUtils.damp(steer,turning,8,dt);
  car.rotation.y+=steer*velocity*.085*dt;
  vForward.set(Math.cos(car.rotation.y),0,-Math.sin(car.rotation.y));next.copy(car.position).addScaledVector(vForward,velocity*dt);
  if(!collides(next))car.position.copy(next);else velocity*= -.25;
  car.position.x=THREE.MathUtils.clamp(car.position.x,-156,156);car.position.z=THREE.MathUtils.clamp(car.position.z,-156,156);
  wheels.forEach(w=>w.rotateY(-velocity*dt*1.8));
  const km=Math.round(Math.abs(velocity)*5.2);document.querySelector('#speed').textContent=String(km).padStart(2,'0');
 }else if(forward||side){
  const fast=keys.has('shift')?8.5:4.8;vForward.set(-Math.sin(yaw),0,-Math.cos(yaw));vRight.set(Math.cos(yaw),0,-Math.sin(yaw));next.copy(player.position).addScaledVector(vForward,forward*fast*dt).addScaledVector(vRight,side*fast*dt);
  const slideX=next.clone();slideX.z=player.position.z;if(!collides(slideX))player.position.x=slideX.x;const slideZ=next.clone();slideZ.x=player.position.x;if(!collides(slideZ))player.position.z=slideZ.z;player.position.x=THREE.MathUtils.clamp(player.position.x,-156,156);player.position.z=THREE.MathUtils.clamp(player.position.z,-156,156);player.rotation.y=yaw;legs.rotation.x=Math.sin(elapsed*11)*.08*Math.min(1,Math.abs(forward)+Math.abs(side));
 }
 const actor=driving?car:player;const lookYaw=driving?car.rotation.y+Math.PI:yaw;
 const dist=driving?11:8.5,height=driving?4.8:4.1;
 const desired=driving?new THREE.Vector3(actor.position.x-Math.cos(car.rotation.y)*dist,actor.position.y+height+pitch*5,actor.position.z+Math.sin(car.rotation.y)*dist):new THREE.Vector3(actor.position.x+Math.sin(lookYaw)*dist,actor.position.y+height+pitch*5,actor.position.z+Math.cos(lookYaw)*dist);
 const target=actor.position.clone().add(new THREE.Vector3(0,driving?1.4:1.5,0));
 // Keep the chase camera outside building walls and tree crowns.
 const rayDirection=desired.clone().sub(target),cameraDistance=rayDirection.length(),ray=new THREE.Ray(target,rayDirection.normalize());
 let room=cameraDistance;const hit=new THREE.Vector3();
 for(const obstacle of buildingBoxes){if(ray.intersectBox(obstacle,hit))room=Math.min(room,Math.max(1.6,hit.distanceTo(target)-.6));}
 for(const tree of cameraTrees){if(ray.intersectSphere(tree,hit))room=Math.min(room,Math.max(1.8,hit.distanceTo(target)-.65));}
 if(room<cameraDistance){desired.copy(target).addScaledVector(rayDirection,room);camera.position.copy(desired);}else camera.position.lerp(desired,1-Math.exp(-dt*5));
 camera.lookAt(target);if(renderer.shadowMap.enabled){sun.target.position.set(actor.position.x,0,actor.position.z);sun.position.set(actor.position.x-48,75,actor.position.z+35);}
 for(const s of signals)if(s.visible){s.rotation.y+=dt*.7;s.position.y=1.45+Math.sin(elapsed*2+s.position.x)*.14}
  const signalNearby=signals.some(s=>s.visible&&actor.position.distanceTo(s.position)<5);const near=player.position.distanceTo(car.position)<6;prompt.classList.toggle('show',signalNearby||near&&!driving||driving&&Math.abs(velocity)<1);prompt.querySelector('span').textContent=signalNearby?'Собрать сигнал':driving?'Выйти из машины':'Сесть в машину';document.querySelector('#mission-text').textContent=collectedSignals===3?'Миссия завершена ✳':'Собери сигналы: '+collectedSignals+' / 3';
}
// Minimap renderer.
const map=document.querySelector('#minimap'),ctx=map.getContext('2d');function drawMap(){const s=map.width/320;ctx.fillStyle='#343c32';ctx.fillRect(0,0,map.width,map.height);ctx.fillStyle='#899077';for(const b of buildingBoxes)ctx.fillRect((b.min.x+160)*s,(b.min.z+160)*s,(b.max.x-b.min.x)*s,(b.max.z-b.min.z)*s);ctx.fillStyle='#50534d';for(const p of roads){ctx.fillRect(0,(p-6.5+160)*s,320*s,13*s);ctx.fillRect((p-6.5+160)*s,0,13*s,320*s)}function mark(obj,color,radius=3){const x=(obj.position.x+160)*s,z=(obj.position.z+160)*s;ctx.fillStyle=color;ctx.beginPath();ctx.arc(x,z,radius,0,Math.PI*2);ctx.fill()}for(const c of traffic)mark(c.vehicle,'#e9c38a',2);for(const signal of signals)if(signal.visible)mark(signal,'#d7fa8a',3);mark(car,'#e88a65',4);mark(player,'#d9f786',3)}
let last=performance.now();function frame(now){requestAnimationFrame(frame);const dt=Math.min((now-last)/1000,.065);last=now;elapsed+=dt;update(dt);renderer.render(scene,camera);drawMap();}
setTimeout(()=>document.querySelector('#loading').classList.add('done'),900);setTimeout(()=>center.classList.add('hide'),4500);
setInterval(()=>{const t=new Date();document.querySelector('#clock').textContent=t.toLocaleTimeString('ru-RU',{hour:'2-digit',minute:'2-digit'})},1000);
document.querySelector('#sound').addEventListener('click',event=>{soundEnabled=!soundEnabled;event.currentTarget.textContent=soundEnabled?'♫':'♪';event.currentTarget.setAttribute('aria-label',soundEnabled?'Выключить звук':'Включить звук');showToast(soundEnabled?'Звуки включены':'Звуки выключены');if(soundEnabled)playTone(620)});
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,innerWidth<700?1:1.65))});
requestAnimationFrame(frame);
