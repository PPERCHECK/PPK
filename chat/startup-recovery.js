// Run before any stylesheet or external script. ES2017 for older Safari.
(function(){
  var ua=navigator.userAgent;
  var ios=/iPhone|iPad|iPod/.test(ua)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  var nativeApp=/SSAITApp\//.test(ua);
  var installed=navigator.standalone||window.matchMedia('(display-mode: standalone)').matches;
  var platform=nativeApp?'android':ios?(installed?'ios-pwa':'ios-web'):installed?'pwa':/Android/.test(ua)?'android-web':'desktop';
  var build=nativeApp?'1.9.9-38':'1.9.9';
  var sent={},finished=false;
  function report(stage){
    if(sent[stage])return;
    sent[stage]=true;
    try{
      fetch('https://ssait-chat.neighborlybush64.chatgpt.site/api',{
        method:'POST',credentials:'omit',cache:'no-store',redirect:'error',referrerPolicy:'no-referrer',
        headers:{'Content-Type':'application/json'},
        body:JSON.stringify({action:'launchReport',stage:stage,platform:platform,build:build})
      }).catch(function(){});
    }catch(ignore){}
  }
  function show(stage) {
    if(finished)return;
    var status=document.getElementById('startupStatus');
    var retry=document.getElementById('startupRecovery');
    if(!status||!retry)return;
    var label=stage==='bundle'?'Не удалось загрузить интерфейс.':stage==='network'?'Проверьте соединение.':'Подключение заняло больше времени, чем обычно.';
    status.textContent=label+' SSAIT '+build+' · '+(installed?'Приложение':'Браузер');
    retry.hidden=false;
    retry.onclick=function(){
      var url=new URL(location.href);
      url.searchParams.set('retry',Date.now());
      location.replace(url.href);
    };
    report(stage);
  }
  var timer=setTimeout(function(){show(navigator.onLine===false?'network':'timeout')},9000);
  window.ssaitBoot={
    report:report,
    fail:show,
    done:function(stage){if(finished)return;finished=true;clearTimeout(timer);report(stage||'ready')}
  };
  addEventListener('error',function(e){
    if(finished)return;
    if((e.target&&e.target.tagName==='SCRIPT'&&e.target.src.indexOf('client.js')>=0)||e.error)show('bundle');
  },true);
  addEventListener('unhandledrejection',function(){if(!finished)show('unknown')});
})();
