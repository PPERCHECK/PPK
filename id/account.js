const $=s=>document.querySelector(s),form=$('form'),status=$('#status'),card=$('section')
const key='ssait.chat.session'
let session
try{session=localStorage.getItem(key);if(localStorage.getItem('ssait-theme')==='light')document.documentElement.dataset.theme='light'}catch{}
async function request(action,fields={}){
 const res=await fetch('https://ssait-chat.neighborlybush64.chatgpt.site/api',{method:'POST',credentials:'omit',cache:'no-store',redirect:'error',headers:{'Content-Type':'application/json'},body:JSON.stringify({action,session,...fields}),signal:AbortSignal.timeout(16000)})
 const data=await res.json()
 if(!res.ok)throw Object.assign(new Error(data.error||'Ошибка входа'),{status:res.status})
 return data
}
async function render(){
 card.hidden=true
 form.hidden=!!session
 if(!session){status.textContent='Вход по аккаунту мессенджера';return}
 try{
  const user=await request('passport')
  if(!user.number){session=null;return render()}
  status.textContent='@'+user.nick
  $('h2').textContent=user.name
  $('#number').textContent='SSAIT-'+String(user.number).padStart(6,'0')
  $('#xp').textContent=(user.stats?.xp??0)+' очков · Контактов: '+(user.stats?.contacts??0)
  card.hidden=false
 }catch(e){
  if(e.status===401){session=null;return render()}
  status.textContent='Не удалось загрузить профиль. Обновите страницу.'
 }
}
form.onsubmit=async e=>{
 e.preventDefault()
 const button=$('form button')
 button.disabled=true
 try{
  const fields=Object.fromEntries(new FormData(form))
  fields.nick=fields.nick.trim().replace(/^@/,'')
  const reply=await request('login',fields)
  if(!reply.session)throw new Error()
  session=reply.session
  form.reset()
  try{localStorage.setItem(key,session)}catch{}
  await render()
 }catch(err){
  if(err.status===428){$('#factor').hidden=false;form.elements.otp.disabled=false;form.elements.otp.required=true;form.elements.otp.focus()}
  status.textContent=err.status?err.message:'Не удалось подключиться. Попробуйте ещё раз.'
 }finally{button.disabled=false}
}
$('#exit').onclick=async()=>{
 try{await request('logout')}catch{status.textContent='Не удалось завершить сеанс. Повторите попытку.';return}
 try{if(localStorage.getItem(key)===session)localStorage.removeItem(key)}catch{}
 location.reload()
}
addEventListener('storage',e=>{if(e.key===key)location.reload()})
addEventListener('pageshow',e=>{if(e.persisted)location.reload()})
render()
