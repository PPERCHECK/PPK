/* Shared deterministic island and unchanged save format. */
export const names=['Трава','Земля','Камень','Дерево','Песок'];
export const colors=['#71a74e','#87583c','#858b8a','#b88b56','#d6d2bf'];
export const key=(x,y,z)=>x+','+y+','+z;
const storage='crafting-box-edits';
export const terrainHeight=(x,z)=>Math.max(0,Math.floor(2+Math.sin((x+43)*.61)*1.2+Math.cos((z-43)*.54)*1.1+Math.sin((x+z)*.31)*.65));
export function createWorld(){
  const blocks=new Map(),add=(x,y,z,type)=>{
    const id=key(x,y,z); if(!blocks.has(id))blocks.set(id,{x,y,z,type});
  };
  const seed=43;
  const noise=(x,z)=>Math.sin((x+seed)*.61)*1.2+Math.cos((z-seed)*.54)*1.1+Math.sin((x+z)*.31)*.65;
  for(let x=-12;x<=12;x++)for(let z=-12;z<=12;z++){
    const h=Math.max(0,Math.floor(2+noise(x,z)));
    for(let y=-2;y<=h;y++)add(x,y,z,y===h?0:y<-1?2:1);
  }
  for(let i=0;i<18;i++){
    const a=i*2.399,r=10+(i%4)*1.1,x=Math.round(Math.cos(a)*r),z=Math.round(Math.sin(a)*r);
    if(Math.abs(x)<7&&Math.abs(z)<7)continue;
    const ground=Math.max(1,Math.floor(2+noise(x,z)));
    for(let y=ground+1;y<ground+4;y++)add(x,y,z,3);
    for(let dx=-2;dx<=2;dx++)for(let dz=-2;dz<=2;dz++)for(let dy=2;dy<=4;dy++)
      if(Math.abs(dx)+Math.abs(dz)+(dy===4?1:0)<5&&Math.cos(x*81+z*13+dx*3+dy*17+dz*5)>-.92)add(x+dx,ground+dy,z+dz,0);
  }
  return blocks;
}
export function readEdits(){
  try{
    const edits=JSON.parse(localStorage.getItem(storage)||'{}');
    return edits&&typeof edits==='object'?edits:{};
  }catch{return {}}
}
export function applyEdits(blocks,edits=readEdits()){
  for(const id of Array.isArray(edits.removed)?edits.removed.slice(0,70000):[])
    if(typeof id==='string')blocks.delete(id);
  for(const b of Array.isArray(edits.placed)?edits.placed.slice(0,70000):[]){
    if(!b||![b.x,b.y,b.z,b.type].every(Number.isInteger)||Math.abs(b.x)>10000||Math.abs(b.z)>10000||Math.abs(b.y)>10000||b.type<0||b.type>=names.length)continue;
    blocks.set(key(b.x,b.y,b.z),{x:b.x,y:b.y,z:b.z,type:b.type});
  }
  return blocks;
}
export function diffWorld(original,blocks){
  const placed=[],removed=[];
  for(const [id,b] of original)if(blocks.get(id)?.type!==b.type)removed.push(id);
  for(const [id,b] of blocks)if(original.get(id)?.type!==b.type)placed.push(b);
  return {placed,removed};
}
export function saveWorld(original,blocks){
  try{localStorage.setItem(storage,JSON.stringify(diffWorld(original,blocks)));return true}
  catch{return false}
}
