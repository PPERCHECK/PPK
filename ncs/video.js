'use strict';
// Capture only our own rendered canvas and effects bus. No microphone, desktop
// capture, network calls or external music are involved.
const movieExport = (() => {
  const canvas = renderer.domElement;
  const control = el('filmClip');
  const mime =
    typeof MediaRecorder !== 'undefined' &&
    canvas.captureStream &&
    ['video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm'].find((s) =>
      MediaRecorder.isTypeSupported(s),
    );
  if (!mime)
    return {
      finish() {},
      pause() {},
      toggle() {},
      get recording() {
        return false;
      },
    };
  control.hidden = false;
  let job = null,
    busy = false;
  let restoreTimer;
  const repaint = (message = 'Видео') => {
    clearTimeout(restoreTimer);
    control.classList.toggle('savingClip', !!job);
    control.setAttribute('aria-pressed', String(!!job));
    control.textContent = job ? '■ Сохранить' : message;
    if (!job && message !== 'Видео')
      restoreTimer = setTimeout(() => {
        if (!job) repaint();
      }, 3100);
  };
  function teardown(rec) {
    clearTimeout(rec.timer);
    for (const track of rec.stream.getTracks()) track.stop();
    if (rec.audio) mixOutput.disconnect(rec.audio);
    busy = false;
    if (job === rec) job = null;
  }
  function finish() {
    if (!job || busy) return;
    const rec = job;
    busy = true;
    if (rec.recorder.state !== 'inactive') rec.recorder.stop();
    else {
      teardown(rec);
      repaint('Нет видео');
    }
  }
  function toggle() {
    if (job) {
      finish();
      return;
    }
    if (modal !== 'replay' || !mime || busy) return;
    const rec = { chunks: [], timer: 0, audio: null, stream: null, recorder: null, failed: false };
    try {
      rec.stream = canvas.captureStream(30);
      audioStart();
      if (ac && mixOutput) {
        rec.audio = ac.createMediaStreamDestination();
        mixOutput.connect(rec.audio);
        for (const a of rec.audio.stream.getAudioTracks()) rec.stream.addTrack(a);
      }
      rec.recorder = new MediaRecorder(rec.stream, {
        mimeType: mime,
        videoBitsPerSecond: 8400000,
        audioBitsPerSecond: 160000,
      });
      rec.recorder.ondataavailable = (e) => {
        if (e.data.size) rec.chunks.push(e.data);
      };
      rec.recorder.onerror = () => {
        rec.failed = true;
        finish();
      };
      rec.recorder.onstop = () => {
        teardown(rec);
        if (!rec.chunks.length || rec.failed) {
          repaint('Ошибка записи');
          return;
        }
        const blob = new Blob(rec.chunks, { type: 'video/webm' });
        const a = document.createElement('a');
        const url = URL.createObjectURL(blob);
        a.href = url;
        a.download = 'NCS-' + rec.track + '-' + rec.car + '-' + rec.stamp + '.webm';
        document.body.append(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 60000);
        repaint('Видео WebM');
      };
      rec.track = prefs.track + 1;
      rec.car = human.index + 1;
      rec.stamp = Date.now();
      if (replayTime > filmDuration - 0.18) replayTime = 0;
      playbackRun(true);
      rec.recorder.start(1000);
      job = rec;
      // Bound the encoded buffer even if the replay is rewound repeatedly.
      rec.timer = setTimeout(finish, 90000);
      repaint();
    } catch {
      if (rec.stream) teardown(rec);
      repaint('Запись недоступна');
    }
  }
  function pause(paused) {
    if (!job || busy) return;
    if (paused && job.recorder.state === 'recording') job.recorder.pause();
    else if (!paused && job.recorder.state === 'paused') job.recorder.resume();
  }
  control.onclick = toggle;
  return {
    toggle,
    finish,
    pause,
    get recording() {
      return !!job;
    },
    get state() {
      return job?.recorder?.state;
    },
  };
})();
