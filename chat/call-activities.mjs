/**
 * Temporary shared activities within the existing authenticated LiveKit call.
 * No external embeds, new API endpoints, persistent transcript or board server.
 */
const TOPIC = 'ssait.activities.v1';
const COLORS = ['#182133', '#ffffff', '#ee5360', '#f4ad38', '#37b77e', '#2785e8', '#9d67d7'];
const MAX_SEGMENTS = 900, MAX_POINTS = 32, MAX_VIDEO_BYTES = 100 * 1024 * 1024;
const encoder = new TextEncoder(), decoder = new TextDecoder();
const validId = n => Number.isSafeInteger(n) && n > 0;
const point = p => Array.isArray(p) && p.length === 2 && p.every(n => Number.isInteger(n) && n >= 0 && n <= 10000);
const isVideo = x => x && x.kind === 'video' && validId(x.id) && !x.expires && (!x.size || x.size <= MAX_VIDEO_BYTES);
const validSegment = x => x && typeof x.id === 'string' && /^[a-zA-Z0-9:-]{1,100}$/.test(x.id) &&
  COLORS.includes(x.color) && [3, 7, 14].includes(x.width) && Array.isArray(x.points) &&
  x.points.length > 0 && x.points.length <= MAX_POINTS && x.points.every(point);

export function mountCallActivities({room, events, container, chatId, listVideos, fetchVideo}) {
  if (!room?.localParticipant?.publishData || !events?.DataReceived || !container) return null;
  let closed = false, drawing = null, boardEpoch = '', clearCounter = 0, segments = new Map(), pending = [], flushTimer;
  let watch = null, accepted = false, mediaRequest = 0, videoUrl = '', heartbeat = 0, watchAbort;
  let view = '', selectLoaded = false, selectBusy = false, ownSequence = 0;
  let requestPeer = null, requestTimeout, requestId = '', syncSequence = 0;
  const myId = room.localParticipant.identity;
  const localPrefix = 's' + Math.random().toString(36).slice(2);
  const requestTimes = new Map();
  const el = (tag, text, cls) => {const node = document.createElement(tag); if (text) node.textContent = text; if (cls) node.className = cls; return node;};
  const button = (text, fn) => {const b = el('button', text, 'activityBtn'); b.type = 'button'; b.addEventListener('click', fn); return b;};
  const status = el('p', '', 'activityStatus'); status.setAttribute('role','status');
  const bar = el('div', '', 'activityActions');
  const panel = el('section', '', 'callActivities'); panel.hidden = true;
  panel.setAttribute('aria-label','Совместные занятия');
  const title = el('strong',''); const head = el('div','','activityHead');
  const closePanel = button('Закрыть', () => show(''));
  head.append(title, closePanel); panel.append(head);
  const boardPane = el('div','','activityBoardPane'), watchPane = el('div','','activityWatchPane');
  const boardBtn = button('Доска', () => show(view === 'board' ? '' : 'board'));
  const watchBtn = button('Смотреть вместе', () => show(view === 'watch' ? '' : 'watch'));
  boardBtn.setAttribute('aria-expanded','false'); watchBtn.setAttribute('aria-expanded','false');
  bar.append(boardBtn, watchBtn);
  container.before(panel, bar);
  const send = async (type, payload = {}, dest) => {
    if (closed) return false;
    try {
      const data = encoder.encode(JSON.stringify({v:1,type,chat:chatId,...payload}));
      if (data.length > 12000) return false;
      await room.localParticipant.publishData(data, {reliable:true,topic:TOPIC,...(dest ? {destinationIdentities:[dest]} : {})});
      return !closed;
    } catch { if (!closed) status.textContent = 'Не удалось синхронизировать. Проверьте соединение.'; return false; }
  };
  const boardNote = el('p','Рисуйте пальцем или мышью. Доска видна только участникам этого звонка и исчезнет после его завершения.','activityHint');
  const canvas = el('canvas','','activityCanvas'); canvas.width=1000; canvas.height=750;
  canvas.setAttribute('aria-label','Общая доска для рисования');
  const ctx=canvas.getContext('2d');
  const controls = el('div','','activityToolbar');
  let color = COLORS[0], width = 7;
  const palette = el('div','','activityPalette');
  for (const c of COLORS) {
    const swatch=button('',()=>{color=c;for(const b of palette.children)b.setAttribute('aria-pressed',String(b===swatch));});
    swatch.classList.add('activityColor'); swatch.style.background=c;
    swatch.setAttribute('aria-label','Цвет '+c); swatch.setAttribute('aria-pressed',String(c===color)); palette.append(swatch);
  }
  const brush=el('select'); brush.setAttribute('aria-label','Толщина линии');
  for(const [w,t] of [[3,'Тонкая'],[7,'Средняя'],[14,'Толстая']]){const opt=el('option',t);opt.value=w;opt.selected=w===width;brush.append(opt);}
  brush.addEventListener('change',()=>width=Number(brush.value));
  const reset = button('Очистить всем',()=> {
    if (!confirm('Очистить доску у всех участников этого звонка?')) return;
    finishStroke(); clearCounter=Math.max(Date.now(),clearCounter+1,Number(boardEpoch.split(':')[0]||0)+1);
    boardEpoch=String(clearCounter).padStart(16,'0')+':'+localPrefix;
    segments.clear(); redraw(); send('clear',{epoch:boardEpoch});
  });
  const imageSave=button('Скачать PNG',()=> {
    canvas.toBlob(blob=> { if (!blob||closed)return;const u=URL.createObjectURL(blob), a=el('a');a.href=u;a.download='ssait-board.png';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);},'image/png');
  });
  controls.append(palette,brush,reset,imageSave);
  boardPane.append(boardNote,controls,canvas);
  const draw = seg => {
    const toX=n=>n/10000*canvas.width, toY=n=>n/10000*canvas.height;
    ctx.strokeStyle=ctx.fillStyle=seg.color; ctx.lineWidth=seg.width;ctx.lineCap='round';ctx.lineJoin='round';
    const [x,y]=seg.points[0];
    if(seg.points.length===1){ctx.beginPath();ctx.arc(toX(x),toY(y),seg.width/2,0,Math.PI*2);ctx.fill();return;}
    ctx.beginPath();ctx.moveTo(toX(x),toY(y));
    for(const [px,py] of seg.points.slice(1))ctx.lineTo(toX(px),toY(py));ctx.stroke();
  };
  function redraw(){ctx.fillStyle='#f2f4f9';ctx.fillRect(0,0,canvas.width,canvas.height);for(const seg of segments.values())draw(seg);}
  function addSegment(seg, showNow=true){
    if (!validSegment(seg)||segments.has(seg.id)||segments.size>=MAX_SEGMENTS)return false;
    segments.set(seg.id,seg);if(showNow)draw(seg);return true;
  }
  redraw();
  function xy(e){const r=canvas.getBoundingClientRect();return [Math.round(Math.max(0,Math.min(1,(e.clientX-r.left)/r.width))*10000),Math.round(Math.max(0,Math.min(1,(e.clientY-r.top)/r.height))*10000)];}
  function flush() {
    clearTimeout(flushTimer);flushTimer=0;
    if(!drawing||!pending.length)return;
    const points=pending.slice(0,MAX_POINTS);
    pending=pending.slice(points.length-1);
    if(pending.length===1)pending=[];
    const seg={id:localPrefix+':'+(++ownSequence),color:drawing.color,width:drawing.width,points};
    if(addSegment(seg,false))send('segment',{epoch:boardEpoch,seg});
    else if(segments.size>=MAX_SEGMENTS)status.textContent='Доска заполнена. Скачайте рисунок или очистите её.';
  }
  function finishStroke() {
    if (!drawing) return;
    while(pending.length)flush();drawing=null;pending=[];clearTimeout(flushTimer);
  }
  canvas.addEventListener('pointerdown',e=>{
    if(closed||!e.isPrimary||e.button!==0||segments.size>=MAX_SEGMENTS)return;
    e.preventDefault();finishStroke();const p=xy(e);drawing={id:e.pointerId,color,width,last:p};pending=[p];
    canvas.setPointerCapture(e.pointerId);draw({color,width,points:[p]});flushTimer=setTimeout(flush,80);
  });
  canvas.addEventListener('pointermove',e=>{
    if(!drawing||drawing.id!==e.pointerId)return;e.preventDefault();
    const p=xy(e);if(p[0]===drawing.last[0]&&p[1]===drawing.last[1])return;
    if(!pending.length)pending.push(drawing.last);pending.push(p);
    draw({color:drawing.color,width:drawing.width,points:[drawing.last,p]});drawing.last=p;
    if(pending.length>=MAX_POINTS)flush();else if(!flushTimer)flushTimer=setTimeout(flush,80);
  });
  for(const n of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(n,e=>{if(drawing?.id===e.pointerId)finishStroke();});
  function validEpoch(x){return x===''||typeof x==='string'&&/^\d{16}:s[a-z0-9]{1,20}$/.test(x);}
  function requestBoard() {
    const peers=[...room.remoteParticipants.keys()].sort();
    if(!peers.length||requestPeer)return;
    requestPeer=peers[0];requestId=localPrefix+':sync:'+ ++syncSequence;
    send('board-request',{requestId},requestPeer);
    requestTimeout=setTimeout(()=>{requestPeer=null;requestId='';},8000);
  }
  const watchNote=el('p','Выберите обычное видео из этой переписки. Участники могут присоединиться; ведущий управляет воспроизведением, а голосовой звонок продолжается.','activityHint');
  const selector=el('select');selector.setAttribute('aria-label','Выберите видео из чата');
  const video=el('video','','activityVideo');video.playsInline=true;video.preload='metadata';video.hidden=true;
  const choose=el('div','','activityToolbar');
  const reload=button('Обновить список',()=>loadList(true));
  const start=button('Начать просмотр',()=>startWatch());
  const join=button('Присоединиться',()=>joinWatch());join.hidden=true;
  const end=button('Завершить просмотр',()=>stopWatch(true));end.hidden=true;
  const leave=button('Выйти из просмотра',()=>stopWatch(false));leave.hidden=true;
  const syncBtn=button('Синхронизировать / включить',()=>applyWatch(true));syncBtn.hidden=true;
  const muteBtn=button('Выключить звук видео',()=>{video.muted=!video.muted;muteBtn.textContent=video.muted?'Включить звук видео':'Выключить звук видео';});muteBtn.hidden=true;
  const watchInfo=el('p','','activityHint');watchInfo.setAttribute('role','status');
  choose.append(selector,reload,start);
  const watchActions=el('div','','activityToolbar');watchActions.append(join,end,leave,syncBtn,muteBtn);
  watchPane.append(watchNote,choose,watchInfo,video,watchActions);
  panel.append(boardPane,watchPane,status);
  function show(next){
    if(closed)return;view=next;panel.hidden=!next;boardPane.hidden=next!=='board';watchPane.hidden=next!=='watch';
    boardBtn.setAttribute('aria-expanded',String(next==='board'));watchBtn.setAttribute('aria-expanded',String(next==='watch'));
    title.textContent=next==='board'?'Общая доска':'Смотрим вместе';
    container.parentElement?.classList.toggle('hasActivity',!!next);
    if(next==='board'){finishStroke();redraw();requestBoard();boardBtn.textContent='Доска';}else if(next==='watch'){watchBtn.textContent='Смотреть вместе';loadList();updateWatchUi();}
  }
  async function loadList(force=false){
    if(selectBusy||selectLoaded&&!force||closed||watch)return;selectBusy=true;start.disabled=true;reload.disabled=true;
    selector.replaceChildren(el('option','Загрузка видео…'));
    try{
      const items=(await listVideos()).filter(isVideo).slice(0,60);
      if(closed)return;selector.replaceChildren();
      for(const item of items){const opt=el('option',(item.filename||'Видео '+item.id).slice(0,110));opt.value=item.id;selector.append(opt);}
      if(!items.length){const opt=el('option','Сначала отправьте видео в этот чат');opt.value='';selector.append(opt);}
      selectLoaded=true;start.disabled=!items.length;
    }catch{if(!closed){selector.replaceChildren(el('option','Не удалось получить видео'));watchInfo.textContent='Попробуйте обновить список.';}}
    finally{selectBusy=false;reload.disabled=false;}
  }
  function refreshWatchBadge(){watchBtn.textContent=watch&&view!=='watch'?'Смотреть вместе •':'Смотреть вместе';}
  function updateWatchUi(){
    const host=watch?.host===myId;
    choose.hidden=!!watch;join.hidden=!watch||host||accepted;end.hidden=!host;leave.hidden=!accepted||host;
    syncBtn.hidden=!accepted||host;muteBtn.hidden=!accepted;video.controls=!!host;video.hidden=!accepted||!videoUrl;
    watchInfo.textContent=watch?host?'Вы ведущий просмотра.':accepted?'Воспроизведение синхронизируется с ведущим.':'Участник предлагает посмотреть видео из этой переписки.':watchInfo.textContent;
    refreshWatchBadge();
  }
  function cleanupVideo(){
    mediaRequest++;watchAbort?.abort();watchAbort=null;video.pause();video.removeAttribute('src');video.load();
    if(videoUrl)URL.revokeObjectURL(videoUrl);videoUrl='';video.hidden=true;
  }
  async function loadVideo(id) {
    cleanupVideo();const token=mediaRequest;watchAbort=new AbortController();
    try{
      const blob=await fetchVideo(id,watchAbort.signal);
      if(closed||token!==mediaRequest)return false;
      if(!(blob instanceof Blob)||blob.size>MAX_VIDEO_BYTES||!blob.size||blob.type&&!blob.type.startsWith('video/')&&blob.type!=='application/octet-stream')throw Error('Неподдерживаемый файл');
      videoUrl=URL.createObjectURL(blob);video.src=videoUrl;video.hidden=false;return true;
    }catch{if(!closed&&token===mediaRequest){watchInfo.textContent='Видео недоступно или слишком большое (до 100 МБ).';}return false;}
  }
  function validWatch(d){return validId(d.id)&&typeof d.session==='string'&&/^[a-zA-Z0-9:-]{1,100}$/.test(d.session)&&typeof d.paused==='boolean'&&Number.isFinite(d.position)&&d.position>=0&&d.position<=86400&&Number.isSafeInteger(d.seq)&&d.seq>=0;}
  async function startWatch(){
    if(watch||closed)return;const id=Number(selector.value);if(!validId(id))return;
    start.disabled=true;watch={host:myId,id,session:localPrefix+':watch:'+ ++ownSequence,position:0,paused:true,seq:0};accepted=true;updateWatchUi();
    if(!await loadVideo(id)){if(watch?.host===myId){stopWatch(false,true);watchInfo.textContent='Видео недоступно или слишком большое (до 100 МБ).';}return;}
    if(closed||watch?.host!==myId)return;video.controls=true;
    await publishWatch();heartbeat=setInterval(()=>publishWatch(),3000);
  }
  async function joinWatch(){
    if(!watch||accepted)return;accepted=true;const session=watch.session;updateWatchUi();
    if(!await loadVideo(watch.id)){if(watch?.session===session){accepted=false;updateWatchUi();watchInfo.textContent='Не удалось открыть выбранное видео.';}return;}
    if(watch?.session===session){video.controls=false;applyWatch(true);}
  }
  function statePayload(){return {id:watch.id,session:watch.session,paused:video.paused,position:video.currentTime||0,seq:++watch.seq};}
  function publishWatch(dest){
    if(closed||watch?.host!==myId||!videoUrl)return;
    return send('watch-state',statePayload(),dest);
  }
  for(const ev of ['play','pause','seeked','ended'])video.addEventListener(ev,()=>{if(watch?.host===myId)publishWatch();});
  function applyWatch(manual=false){
    if(!watch||!accepted||watch.host===myId||!videoUrl||video.readyState<1)return;
    const target=Math.min(Number.isFinite(video.duration)?video.duration:86400,watch.position+(watch.paused?0:Math.min(2,(performance.now()-watch.received)/1000)));
    if(Math.abs(video.currentTime-target)>.85||manual)video.currentTime=target;
    if(watch.paused){video.pause();return;}video.play().catch(()=>watchInfo.textContent='Нажмите «Синхронизировать / включить», чтобы разрешить воспроизведение.');
  }
  video.addEventListener('loadedmetadata',()=>applyWatch(true));
  function stopWatch(broadcast,force=false){
    if(!watch)return;
    const isHost=watch.host===myId;
    if(isHost&&broadcast)send('watch-stop',{session:watch.session});
    clearInterval(heartbeat);heartbeat=0;
    if(isHost||force||broadcast)watch=null;
    cleanupVideo();accepted=false;watchInfo.textContent='';
    updateWatchUi();if(!watch){selectLoaded=false;loadList();}
  }
  async function receive(data, participant, kind, topic){
    if(closed||topic!==TOPIC||!participant?.identity||participant.identity===myId||data.byteLength>12000)return;
    const sender=participant.identity;let d;try{d=JSON.parse(decoder.decode(data));}catch{return;}
    if(!d||d.v!==1||d.chat!==chatId)return;
    if(d.type==='segment'&&d.epoch===boardEpoch&&validSegment(d.seg)){
      if(addSegment(d.seg)&&view!=='board')boardBtn.textContent='Доска •';
    }else if(d.type==='clear'&&validEpoch(d.epoch)&&d.epoch>boardEpoch){
      finishStroke();boardEpoch=d.epoch;segments.clear();redraw();
    }else if(d.type==='board-request'&&typeof d.requestId==='string'&&d.requestId.length<100){
      const now=Date.now();if(now-(requestTimes.get(sender)||0)<5000)return;requestTimes.set(sender,now);
      const epoch=boardEpoch,snapshot=[...segments.values()];
      await send('board-sync-start',{requestId:d.requestId,epoch},sender);
      for(let pos=0;pos<snapshot.length&&!closed&&epoch===boardEpoch;pos+=8){
        if(!await send('board-sync',{requestId:d.requestId,epoch,items:snapshot.slice(pos,pos+8)},sender))break;
      }
    }else if(sender===requestPeer&&d.requestId===requestId&&d.type==='board-sync-start'&&validEpoch(d.epoch)){
      if(d.epoch>boardEpoch){finishStroke();boardEpoch=d.epoch;segments.clear();redraw();}
    }else if(sender===requestPeer&&d.requestId===requestId&&d.type==='board-sync'&&d.epoch===boardEpoch&&Array.isArray(d.items)&&d.items.length<=8){
      for(const seg of d.items)addSegment(seg);
    }else if(d.type==='watch-state'&&validWatch(d)){
      if(watch?.host===myId&&sender<myId){stopWatch(false,true);}
      if(watch&&(watch.host!==sender||watch.session!==d.session||watch.id!==d.id||watch.seq>=d.seq))return;
      watch={host:sender,id:d.id,session:d.session,position:d.position,paused:d.paused,seq:d.seq,received:performance.now()};
      if(view==='watch')updateWatchUi();else refreshWatchBadge();applyWatch();
    }else if(d.type==='watch-stop'&&watch?.host===sender&&d.session===watch.session){
      stopWatch(false,true);
    }
  }
  const onDisconnect = p=>{requestTimes.delete(p.identity);if(p.identity===watch?.host)stopWatch(false,true);};
  const onConnect = p=>{if(watch?.host===myId)publishWatch(p.identity);};
  room.on(events.DataReceived,receive);
  room.on(events.ParticipantConnected,onConnect);
  room.on(events.ParticipantDisconnected,onDisconnect);
  return {dispose(){
    if(closed)return;closed=true;clearTimeout(flushTimer);clearTimeout(requestTimeout);clearInterval(heartbeat);
    room.off(events.DataReceived,receive);room.off(events.ParticipantConnected,onConnect);room.off(events.ParticipantDisconnected,onDisconnect);
    cleanupVideo();container.parentElement?.classList.remove('hasActivity');panel.remove();bar.remove();segments.clear();
  }};
}
