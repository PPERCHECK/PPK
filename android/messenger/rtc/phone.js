import { Phone } from '../../../sites/ssait-chat/web/calls.js';
import { state, attach, api, errorText } from './transport.js';

window.addEventListener('message',async event=>{
  const port=event.ports[0];
  if(!port) return;
  attach(port);
  const {me,room,active,video}=JSON.parse(event.data);
  const phone=new Phone();
  state.me={id:me};
  state.calls=active?[active]:[];
  state.sync=()=>{};
  state.refreshCalls=()=>port.postMessage(JSON.stringify({done:true,message:document.querySelector('#toast').textContent}));
  // A call may have several participants. Only request their avatars, never their conversations.
  const avatars=new MutationObserver(()=>{
    for(const image of document.querySelectorAll('img[data-photo]')) {
      const file=image.dataset.photo;
      image.removeAttribute('data-photo');
      api('photo',{file}).then(out=>{ if(image.isConnected)image.src=out.url; }).catch(()=>image.remove());
    }
  });
  avatars.observe(document.querySelector('#call'),{childList:true,subtree:true});
  document.documentElement.dataset.mode='dark';
  try {
    await phone.dial(room,video);
  } catch(error) {
    port.postMessage(JSON.stringify({done:true,message:errorText(error)}));
  }
},{once:true});
