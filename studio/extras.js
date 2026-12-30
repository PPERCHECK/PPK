import {copy} from './common.js'
const fmt=n=>Number.isFinite(n)?n.toLocaleString('ru-RU',{maximumSignificantDigits:12}):'Слишком большое число'
function tool(host,html,calc){
 host.innerHTML='<form class="extra">'+html+'<output aria-live="polite"></output><button type="button" class="btn primary">Скопировать</button></form>'
 const form=host.querySelector('form'),out=form.querySelector('output')
 form.onsubmit=e=>e.preventDefault()
 form.oninput=()=>{
   const data=Object.fromEntries(new FormData(form))
   out.textContent=Object.values(data).includes('')?'Заполните все поля':calc(data)
 }
 form.querySelector('button').onclick=()=>copy(out.textContent)
 form.oninput()
 return form
}
const number=(label,name,value)=>'<label>'+label+'<input type="number" step="any" name="'+name+'" value="'+value+'"></label>'
export function percent(host){
 tool(host,number('Исходная сумма','a',2500)+number('Процент','p',15),({a,p})=>{
   const part=a*p/100
   return 'Доля: '+fmt(part)+'\nСо скидкой: '+fmt(a-part)+'\nС наценкой: '+fmt(+a+part)
 })
}
export function units(host){
 const groups={'Длина':{м:1,км:1000,см:.01,мм:.001,фут:.3048,дюйм:.0254,миля:1609.344},'Масса':{кг:1,г:.001,т:1000,фунт:.45359237},'Объём':{л:1,мл:.001,'м³':1000},'Температура':{'°C':1,'°F':1,'K':1}}
 const options=obj=>Object.keys(obj).map(k=>'<option>'+k+'</option>').join('')
 const form=tool(host,'<label>Величина<select name="group">'+options(groups)+'</select></label>'+number('Значение','n',1)+'<label>Из<select name="from"></select></label><label>В<select name="to"></select></label>',({group,n,from,to})=>{
   const units=groups[group]
   if(group!=='Температура')return fmt(n*units[from]/units[to])+' '+to
   const c=from==='K'?n-273.15:from==='°F'?(n-32)/1.8:+n
   return c< -273.15?'Ниже абсолютного нуля':fmt(to==='K'?c+273.15:to==='°F'?c*1.8+32:c)+' '+to
 })
 const {group,from,to}=form.elements
 group.onchange=()=>{from.innerHTML=to.innerHTML=options(groups[group.value]);to.selectedIndex=1;form.oninput()}
 group.onchange()
}
export function dates(host){
 const today=new Date()
 const day=i=>new Date(Date.UTC(today.getFullYear(),today.getMonth(),today.getDate()+i)).toISOString().slice(0,10)
 tool(host,'<label>С<input type="date" name="a" value="'+day(0)+'"></label><label>До (не включая)<input type="date" name="b" value="'+day(30)+'"></label>',({a,b})=>{
   const days=(Date.parse(b)-Date.parse(a))/86400000
   if(!Number.isFinite(days)||days<0)return 'Проверьте порядок дат'
   const weeks=Math.floor(days/7),first=new Date(a).getUTCDay()
   let work=weeks*5
   for(let i=0;i<days%7;i++)if((first+i+6)%7<5)work++
   return 'Дней: '+days+'\nПолных недель: '+weeks+'\nПн–пт: '+work
 })
}
export function json(host){
 tool(host,'<label>JSON<textarea rows="9" spellcheck="false" name="source">{"проект":"SSAIT","версия":1}</textarea></label><label>Вывод<select name="mode"><option>С отступами</option><option>В одну строку</option></select></label>',({source,mode})=>{
   try{return JSON.stringify(JSON.parse(source),null,mode==='С отступами'?2:0)}
   catch(e){return 'Ошибка JSON: '+e.message}
 })
}
export function ratio(host){
 tool(host,number('Ширина исходника','w',1920)+number('Высота исходника','h',1080)+number('Новая ширина','n',1280),({w,h,n})=>Math.min(w,h,n)>0?fmt(+n)+' × '+fmt(Math.round(n*h/w))+' пикселей':'Введите положительные размеры')
}
export function clockcalc(host,signal){
 host.innerHTML='<section class="mini"><h2>0.00 с</h2><button class="btn primary">Старт</button><button class="btn">Круг</button><button class="btn">Сброс</button><ol></ol></section>'
 const [run,lap,reset]=host.querySelectorAll('button'),list=host.querySelector('ol')
 let time=0,start=null,last=0
 const ms=()=>time+(start===null?0:performance.now()-start)
 const stamp=m=>(m/1000).toFixed(2)+' с'
 const tick=()=>host.querySelector('h2').textContent=stamp(ms())
 const timer=setInterval(tick,30)
 signal.addEventListener('abort',()=>clearInterval(timer),{once:true})
 run.onclick=()=>{if(start===null){start=performance.now();run.textContent='Пауза'}else{time=ms();start=null;run.textContent='Старт'}tick()}
 lap.onclick=()=>{if(start===null)return;const t=ms(),li=document.createElement('li');li.textContent=stamp(t-last);list.append(li);last=t}
 reset.onclick=()=>{time=last=0;start=null;list.replaceChildren();run.textContent='Старт';tick()}
}
