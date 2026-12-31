import {localMiniAnswer} from './mini-tools.mjs?v=19943';

const el=(tag,text='',cls='')=>{const node=document.createElement(tag);if(text)node.textContent=text;if(cls)node.className=cls;return node;};
const makeButton=(label,iconName,icon,action)=>{const b=el('button');b.type='button';b.setAttribute('aria-label',label);b.title=label;if(iconName)b.innerHTML=icon(iconName,17);else b.textContent=label;b.onclick=action;return b;};
const sourceLabel=entry=>{
  if(entry.source==='local')return 'Локальный инструмент';
  if(entry.source==='server')return entry.model?'Сервер SSAIT · '+entry.model:'Сервер SSAIT';
  return '';
};
const splitCode=text=>{
  const parts=[];let last=0;
  const pattern=/\x60\x60\x60([\w+-]*)\s*\n([\s\S]*?)\x60\x60\x60/g;
  for(const match of text.matchAll(pattern)){if(match.index>last)parts.push({text:text.slice(last,match.index)});parts.push({code:match[2].trimEnd(),language:match[1]||'код'});last=match.index+match[0].length;}
  if(last<text.length)parts.push({text:text.slice(last)});return parts.length?parts:[{text}];
};
export function mountMini({history:initial=[],setHistory,request,status,icon,copy,apply,onClose}){
  let history=initial.slice(),mode='auto',serverExtended=null,closed=false,requestController=null;
  const root=document.getElementById('root'),focus=document.activeElement,wasInert=root?.inert;
  const screen=el('section');screen.id='aiChat';screen.setAttribute('aria-label','SSAIT Mini');
  screen.innerHTML='<header><button id="aiBack" type="button" aria-label="Назад">'+icon('arrow-left')+'</button><div class="miniHeading"><b>SSAIT Mini</b><small id="miniStatus" aria-live="polite">Локальные инструменты</small></div><button id="aiClear" type="button" aria-label="Очистить чат">'+icon('trash-2')+'</button></header><div class="miniModes"><label for="miniMode">Режим</label><select id="miniMode"><option value="auto">Авто</option><option value="local">Только локально</option><option value="server">Сервер SSAIT</option></select><small id="miniPrivacy"></small></div><div id="aiHistory" role="log" aria-live="polite"></div><form id="askSsait"><textarea rows="1" name="text" placeholder="Спросите Mini" aria-label="Сообщение" maxlength="6000" required></textarea><button type="submit" aria-label="Отправить">'+icon('arrow-up')+'</button></form>';
  document.body.append(screen);if(root)root.inert=true;
  const q=id=>screen.querySelector('#'+id),list=q('aiHistory'),form=q('askSsait'),input=form.querySelector('textarea'),send=form.querySelector('[type=submit]');
  const screenController=new AbortController();
  const set=value=>{history=value;setHistory(history);};
  function updateMode(){
    q('miniPrivacy').textContent=mode==='local'?'Запросы обрабатываются на устройстве.':'Сервер получает только запросы Mini, не переписки. Локальные ответы не передаются.';
    q('miniStatus').textContent=mode==='local'?'Локальные правила, не нейросеть':serverExtended===true?'Сервер: расширенный режим доступен':serverExtended===false?'Локально + базовый сервер':'Локально + сервер SSAIT';
  }
  q('miniMode').onchange=()=>{mode=q('miniMode').value;updateMode();};
  function close(){
    if(closed)return;closed=true;screenController.abort();requestController?.abort();
    set(history.filter(entry=>entry.answer||entry.error));
    document.removeEventListener('keydown',onKey,true);window.removeEventListener('popstate',close);
    screen.remove();if(root)root.inert=wasInert||false;focus?.focus?.();onClose?.();
  }
  function onKey(e){if(e.key==='Escape'){e.stopImmediatePropagation();close();}}
  document.addEventListener('keydown',onKey,true);window.addEventListener('popstate',close);q('aiBack').onclick=close;
  function show(){
    list.replaceChildren();
    const greeting=el('div','','aiGreeting');greeting.append(el('strong','Привет!'),el('span','Могу посчитать, написать пример кода, проверить текст или код, подсказать по SSAIT, ответить на знакомые вопросы и пошутить. Неизвестные вопросы в режиме «Авто» отправляются существующему серверу.'));
    list.append(greeting);
    if(!history.length){
      const examples=el('div','','miniExamples');
      for(const [label,prompt,submit] of [['Python-калькулятор','Напиши калькулятор на Python',true],['Проверить код','Проверь код:\n',false],['Исправить текст','Исправь текст: ',false],['Рассказать шутку','Расскажи шутку',true],['Фон одного чата','Как поменять фон в одном чате?',true]]){
        const b=el('button',label);b.type='button';b.onclick=()=>{input.value=prompt;resize();input.focus();if(submit)form.requestSubmit();};examples.append(b);
      }list.append(examples);
    }
    for(const entry of history){
      const article=el('article');
      const question=el('p',entry.text,'aiQuestion');question.dir='auto';article.append(question);
      const reply=el('div','','aiReply');
      if(entry.answer){
        const badge=el('small',sourceLabel(entry),'miniSource');if(badge.textContent)reply.append(badge);
        if(entry.source==='server'&&entry.basic)reply.append(el('small','Базовый серверный ответ. Это не подтверждённая универсальная модель.','miniNotice'));
        const parts=splitCode(entry.answer);
        for(const part of parts){
          if(part.code!==undefined){const block=el('div','','miniCode');const head=el('div','','miniCodeHead');head.append(el('span',part.language),makeButton('Скопировать код','copy',icon,()=>copy(part.code)));const pre=el('pre'),code=el('code',part.code);pre.append(code);block.append(head,pre);reply.append(block);}
          else if(part.text.trim()){const p=el('p',part.text.trim());p.dir='auto';reply.append(p);}
        }
        const buttons=el('div','','miniAnswerActions');
        buttons.append(makeButton('Скопировать ответ','copy',icon,()=>copy(entry.answer)));
        if(apply)buttons.append(makeButton('В черновик','arrow-right',icon,()=>{close();apply(entry.answer);}));
        reply.append(buttons);
      }else reply.append(el('p',entry.error||'Думаю…',entry.error?'miniError':'miniThinking'));
      article.append(reply);list.append(article);
    }
    list.scrollTop=list.scrollHeight;
  }
  q('aiClear').onclick=()=>{requestController?.abort();requestController=null;send.disabled=false;set([]);show();input.focus();};
  function resize(){input.style.height='auto';input.style.height=Math.min(140,input.scrollHeight)+'px';}
  input.oninput=resize;input.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){e.preventDefault();form.requestSubmit();}};
  form.onsubmit=async e=>{
    e.preventDefault();if(closed||requestController||!input.value.trim())return;
    const text=input.value.trim(),selected=mode,previous=history.slice();
    const entry={text};set([...history.slice(-49),entry]);input.value='';resize();input.focus();show();
    let local;
    try{if(selected!=='server')local=localMiniAnswer(text,previous);}catch{}
    if(local){Object.assign(entry,{answer:local.text,topic:local.topic,data:local.data,source:'local'});set(history.slice());show();return;}
    if(selected==='local'){Object.assign(entry,{answer:'У локальных инструментов нет проверенного ответа на этот вопрос. Можно выбрать «Авто» или «Сервер SSAIT» для других вопросов. Локальный режим ничего не отправил.',source:'local',topic:'unsupported'});set(history.slice());show();return;}
    if(text.length>1800){entry.error='Серверный запрос должен быть не длиннее 1800 символов. Сократите текст или используйте локальную проверку.';set(history.slice());show();return;}
    // Do not upload prior local-only prompts or any normal chat content.
    const context=previous.filter(x=>x.source==='server'&&x.answer).slice(-4).map(x=>({text:x.text,answer:x.answer}));
    const operation=new AbortController();requestController=operation;send.disabled=true;
    try{
      const payload=await request(text,context,operation.signal);
      if(closed||operation.signal.aborted||requestController!==operation)return;
      if(typeof payload?.answer!=='string'||!payload.answer.trim())throw Error('Сервер не вернул ответ.');
      entry.answer=payload.answer.slice(0,30000);entry.source='server';
      entry.model=typeof payload.model==='string'?payload.model.trim().slice(0,80):'';
      entry.basic=serverExtended!==true||!entry.model||/^ssait\s*mini$/i.test(entry.model);
    }catch(error){if(!closed&&!operation.signal.aborted&&requestController===operation)entry.error='Сервер не ответил. '+(error?.message||'Попробуйте ещё раз.')+' Локальные инструменты всё ещё доступны.';}
    finally{if(requestController===operation){requestController=null;send.disabled=false;if(!closed){set(history.slice());show();}}}
  };
  updateMode();show();input.focus();
  status(screenController.signal).then(result=>{if(!closed&&typeof result?.extended==='boolean'){serverExtended=result.extended;updateMode();}}).catch(()=>{});
  return {close};
}
