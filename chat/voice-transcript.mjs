/**
 * Explicit local-only transcription of an authenticated voice attachment.
 * No cloud speech recognition fallback, microphone capture, or saved transcript.
 */
const MAX_BYTES = 35 * 1024 * 1024;
const MAX_SECONDS = 300;
const LANGS = [['ru-RU','Русский'],['en-US','English']];
export function mountVoiceTranscript({container, fetchAudio}) {
  const Speech = window.SpeechRecognition || window.webkitSpeechRecognition;
  let closed=false, active=false, context=null, recognizer=null, source=null, track=null, timer=null, stopTimer=null;
  let controller=null, operation=0;
  const by = id => container.querySelector('#'+id);
  const lang = by('voiceTranscriptLanguage'), progress = by('voiceTranscriptStatus'), output = by('voiceTranscriptText');
  const begin=by('voiceTranscriptStart'), install=by('voiceTranscriptInstall'), cancel=by('voiceTranscriptCancel'), copy=by('voiceTranscriptCopy');
  for(const [code,label] of LANGS){const option=document.createElement('option');option.value=code;option.textContent=label;lang.append(option);}
  function setStatus(s){if(!closed)progress.textContent=s;}
  function controls(running){active=running;lang.disabled=running;begin.disabled=true;cancel.hidden=!running;}
  function cleanup(){
    clearTimeout(timer);clearTimeout(stopTimer);
    controller?.abort();controller=null;
    if(recognizer){recognizer.onstart=recognizer.onresult=recognizer.onerror=recognizer.onend=null;try{recognizer.abort();}catch{}recognizer=null;}
    if(source){try{source.stop();}catch{}source.disconnect();source=null;}
    track?.stop();track=null;
    if(context){context.close().catch(()=>{});context=null;}
  }
  function supported(){
    if(!Speech||typeof Speech.available!=='function')return false;
    try{return 'processLocally' in new Speech();}catch{return false;}
  }
  async function check(quiet=false){
    if(closed||active)return;const id=++operation;begin.disabled=true;install.hidden=true;
    if(!supported()){setStatus('Этот браузер не поддерживает локальную расшифровку записей. Попробуйте новую версию Chrome на компьютере. Аудио никуда не отправлено.');return;}
    if(!quiet)setStatus('Проверяем языковой пакет…');
    try{
      const state=await Speech.available({langs:[lang.value],processLocally:true});
      if(closed||id!==operation)return;
      if(state==='available'){begin.disabled=false;if(!quiet)setStatus('Можно начать. Распознавание займёт примерно столько же, сколько длится запись.');}
      else if(state==='downloadable'&&typeof Speech.install==='function'){install.hidden=false;setStatus('Для этого языка нужно загрузить локальный пакет распознавания в браузер.');}
      else if(state==='downloading'){setStatus('Языковой пакет загружается. Проверьте готовность позже или смените язык.');install.hidden=false;install.textContent='Проверить готовность';}
      else setStatus('Локальное распознавание для этого языка недоступно. Попробуйте другой язык.');
    }catch{if(!closed&&id===operation)setStatus('Браузер не разрешил проверить локальное распознавание. Аудио не отправлено.');}
  }
  install.onclick=async()=>{
    if(closed||active)return;install.disabled=true;const choice=lang.value;lang.disabled=true;const id=++operation;
    try{
      const opts={langs:[choice],processLocally:true};
      const state=await Speech.available(opts);
      if(state==='downloadable'){setStatus('Загружаем языковой пакет…');if(!await Speech.install(opts))throw Error('Не удалось скачать пакет');}
      if(closed||id!==operation)return;await check();
    }catch{if(!closed)setStatus('Не удалось подготовить языковой пакет. Попробуйте снова.');}
    finally{if(!closed){lang.disabled=false;install.disabled=false;install.textContent='Загрузить языковой пакет';}}
  };
  lang.onchange=()=>{install.textContent='Загрузить языковой пакет';check();};
  function result(text){if(closed)return;output.value=text;copy.disabled=!text.trim();}
  async function run(){
    if(closed||active||begin.disabled||!supported())return;const id=++operation;
    controls(true);install.hidden=true;result('');setStatus('Загружаем голосовое сообщение…');
    const chosen=lang.value;const AudioContextClass=window.AudioContext||window.webkitAudioContext;
    try{
      // Create/resume during explicit click; never request microphone access.
      if(!AudioContextClass)throw Error('Этот браузер не поддерживает обработку аудиозаписей.');
      context=new AudioContextClass();await context.resume();
      if(closed||id!==operation)return;
      if(await Speech.available({langs:[chosen],processLocally:true})!=='available')throw Error('Локальный языковой пакет ещё не готов.');
      if(closed||id!==operation)return;
      controller=new AbortController();
      const blob=await fetchAudio(controller.signal);
      if(closed||id!==operation)return;
      if(!(blob instanceof Blob)||blob.size>MAX_BYTES||blob.size===0)throw Error('Запись должна быть не больше 35 МБ.');
      const decoded=await context.decodeAudioData(await blob.arrayBuffer());
      if(closed||id!==operation)return;
      if(decoded.duration>MAX_SECONDS)throw Error('Пока можно расшифровать записи до 5 минут.');
      const dest=context.createMediaStreamDestination();track=dest.stream.getAudioTracks()[0];
      source=context.createBufferSource();source.buffer=decoded;source.connect(dest); // not connected to speakers
      const rec=new Speech();recognizer=rec;rec.lang=chosen;rec.continuous=true;rec.interimResults=true;rec.processLocally=true;
      if(rec.processLocally!==true)throw Error('Локальная обработка недоступна.');
      let finalText='', interimText='', started=false;
      const done=(msg)=>{
        if(closed||id!==operation)return;
        ++operation;cleanup();controls(false);begin.disabled=false;setStatus(msg);
      };
      rec.onstart=()=>{
        if(closed||id!==operation)return;started=true;clearTimeout(timer);setStatus('Распознаём на устройстве…');
        source.start();source.onended=()=>{stopTimer=setTimeout(()=>{if(!closed&&id===operation)try{rec.stop();}catch{}},1100);};
        timer=setTimeout(()=>done('Распознавание завершено по тайм-ауту. Проверьте полученный текст.'),(decoded.duration+25)*1000);
      };
      rec.onresult=e=>{
        if(closed||id!==operation)return;finalText='';interimText='';
        for(let i=0;i<e.results.length;i++){const x=e.results[i][0]?.transcript||'';if(e.results[i].isFinal)finalText+=x+' ';else interimText+=x+' ';}
        result((finalText+interimText).trim());
      };
      rec.onerror=e=>done('Не удалось распознать запись локально ('+String(e.error||'ошибка распознавания').slice(0,40)+'). '+(output.value?'Частичный текст сохранён в этом окне.':'Аудио не отправлено.'));
      rec.onend=()=>done(output.value?'Готово. Текст может содержать ошибки. Проверьте перед копированием.':started?'Не удалось разобрать речь. Проверьте язык и качество записи.':'Браузер не начал распознавание.');
      timer=setTimeout(()=>done('Браузер не начал локальное распознавание. Аудио не отправлено.'),15000);
      // The Web Speech API accepts a MediaStreamTrack from the decoded attachment.
      // Never call start() without the track or request getUserMedia().
      rec.start(track);
    }catch(e){if(!closed&&id===operation){++operation;cleanup();controls(false);begin.disabled=false;setStatus(e?.message||'Не удалось открыть запись.');}}
  }
  begin.onclick=run;
  cancel.onclick=()=>{if(!active)return;++operation;cleanup();controls(false);begin.disabled=false;setStatus('Остановлено. Полученный текст остался только в этом окне.');};
  copy.onclick=async()=>{if(!output.value.trim())return;try{await navigator.clipboard.writeText(output.value);setStatus('Текст скопирован.');}catch{output.focus();output.select();setStatus('Выделенный текст можно скопировать вручную.');}};
  check();
  return ()=>{closed=true;++operation;cleanup();lang.onchange=begin.onclick=install.onclick=cancel.onclick=copy.onclick=null;};
}
