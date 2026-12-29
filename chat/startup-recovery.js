const pending = document.getElementById('startupStatus');
const recovery = document.getElementById('startupRecovery');

if (pending && recovery) {
  function showRecovery() {
    if (!pending.isConnected) return;
    pending.textContent = 'SSAIT долго загружается. Проверьте соединение и попробуйте ещё раз.';
    recovery.hidden = false;
  }

  window.setTimeout(showRecovery, 30000);
  document.querySelector('script[type="module"][src*="client.js"]')
    ?.addEventListener('error', showRecovery);
  recovery.addEventListener('click', () => window.location.reload());
}
