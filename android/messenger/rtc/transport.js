export * from '../../../sites/ssait-chat/web/ui.js';

let channel, sequence=0;
const pending=new Map();
export function attach(port) {
  channel=port;
  channel.onmessage=event=>{
    const {id,result,error,status}=JSON.parse(event.data);
    const task=pending.get(id);
    if(!task)return;
    pending.delete(id);
    clearTimeout(task.timeout);
    if(error) task.reject(Object.assign(new Error(error),{status,show:true}));
    else task.resolve(result);
  };
}
export function api(action,fields={}) {
  return new Promise((resolve,reject)=>{
    const id=++sequence;
    const timeout=setTimeout(()=>{
      pending.delete(id);
      reject(Object.assign(new Error('Сервер звонков не ответил. Повторите вызов.'),{status:503,show:true}));
    },35000);
    pending.set(id,{resolve,reject,timeout});
    try { channel.postMessage(JSON.stringify({id,action,fields})); }
    catch(error) {
      clearTimeout(timeout);
      pending.delete(id);
      reject(error);
    }
  });
}
