// Validation and persistence model for an independent viewer. No TikTok API calls.
export const ORIGIN='https://www.tiktok.com';
export const STORAGE_KEY='ssa-it-viewer-v1';
export const DEFAULT_CREATORS=Object.freeze(['tiktok','tiktokcreators','duolingobrasil']);
export const DEFAULTS=Object.freeze({feedEnabled:false,view:'feed',theme:'sky',accent:'#ff5218',mode:'tablet',reminder:false,reminderTime:'19:00',reminderDay:''});
const idPattern=/^[0-9]{10,25}$/;
const handlePattern=/^[A-Za-z0-9._]{1,32}$/;
export function parsePost(value){
 const raw=String(value??'').trim();
 if(raw.length>2048)return null;
 let url;try{url=new URL(raw);}catch{return null;}
 if(url.protocol!=='https:'||!['www.tiktok.com','tiktok.com'].includes(url.hostname)||url.username||url.password||url.port)return null;
 const match=url.pathname.match(/^\/@([A-Za-z0-9._]{1,32})\/(video|photo)\/([0-9]{10,25})\/?$/);
 if(!match)return null;
 const [,handle,type,id]=match;
 return {id,handle,type,url:ORIGIN+'/@'+handle+'/'+type+'/'+id};
}
// A local follow is a validated public profile handle, not a TikTok account action.
export function parseCreator(input){
 const text=String(input??'').trim();
 if(text.length>512)return null;
 let handle=text.replace(/^@/,'');
 if(/^https:\/\//i.test(text)){
  let url;try{url=new URL(text)}catch{return null;}
  if(url.protocol!=='https:'||!['www.tiktok.com','tiktok.com'].includes(url.hostname)||url.username||url.password||url.port)return null;
  const match=url.pathname.match(/^\/@([A-Za-z0-9._]{1,32})\/?$/);
  if(!match)return null;handle=match[1];
 }
 return handlePattern.test(handle)?handle.toLowerCase():null;
}
export function normalizeCreators(items){
 if(!Array.isArray(items))return [...DEFAULT_CREATORS];
 const output=[],seen=new Set();
 for(const x of items){const handle=parseCreator(x);if(handle&&!seen.has(handle)){output.push(handle);seen.add(handle);if(output.length===12)break;}}
 return output;
}
export function normalizePost(item){
 if(!item||typeof item!=='object'||typeof item.id!=='string'||typeof item.handle!=='string'||!idPattern.test(item.id)||!handlePattern.test(item.handle)||!['video','photo'].includes(item.type))return null;
 return parsePost(ORIGIN+'/@'+item.handle+'/'+item.type+'/'+item.id);
}
export function embedUrl(post){
 const safe=normalizePost(post);if(!safe)throw new TypeError('Invalid public TikTok post');
 const url=new URL('/player/v1/'+safe.id,ORIGIN);url.search=new URLSearchParams({controls:'1',autoplay:'0',description:'1',music_info:'1',fullscreen_button:'1'});
 return url.href;
}
const unique=(items,max)=>{const a=[],seen=new Set();for(const raw of Array.isArray(items)?items:[]){const item=normalizePost(raw);if(item&&!seen.has(item.id)){a.push(item);seen.add(item.id);if(a.length===max)break;}}return a;};
export function normalizeState(raw={}){
 raw=raw&&typeof raw==='object'?raw:{};
 const r=raw.settings&&typeof raw.settings==='object'?raw.settings:{};
 return {
   settings:{
    feedEnabled:r.feedEnabled===true,
    view:['feed','manual'].includes(r.view)?r.view:DEFAULTS.view,
    theme:['sky','dark','amoled','oled','light'].includes(r.theme)?r.theme:DEFAULTS.theme,
    accent:typeof r.accent==='string'&&/^#[a-f0-9]{6}$/i.test(r.accent)?r.accent:DEFAULTS.accent,
    mode:['focus','tablet','wide'].includes(r.mode)?r.mode:DEFAULTS.mode,
    reminder:r.reminder===true,
    reminderTime:typeof r.reminderTime==='string'&&/^([01]\d|2[0-3]):[0-5]\d$/.test(r.reminderTime)?r.reminderTime:DEFAULTS.reminderTime,
    reminderDay:typeof r.reminderDay==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(r.reminderDay)?r.reminderDay:''
   },
   creators:normalizeCreators(raw.creators),
   queue:unique(raw.queue,60),favorites:unique(raw.favorites,100),history:unique(raw.history,60)
 };
}
export function addUnique(list,post,limit=60,front=false){
 const safe=normalizePost(post);if(!safe)return list;
 const filtered=list.filter(x=>x.id!==safe.id);
 return (front?[safe,...filtered]:[...filtered,safe]).slice(front?0:Math.max(0,filtered.length+1-limit),front?limit:undefined);
}
export function reminderDue(settings,now=new Date()){
 if(!settings.reminder)return false;
 const day=[now.getFullYear(),String(now.getMonth()+1).padStart(2,'0'),String(now.getDate()).padStart(2,'0')].join('-');
 if(day===settings.reminderDay)return false;
 const [h,m]=settings.reminderTime.split(':').map(Number);
 return now.getHours()*60+now.getMinutes()>=h*60+m?day:false;
}
