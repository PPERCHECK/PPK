(() => {
  let deferred;
  function changed() {
    window.dispatchEvent(new Event('ssait-install-change'));
  }
  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    deferred = event;
    changed();
  });
  window.addEventListener('appinstalled', () => {
    deferred = undefined;
    changed();
  });
  window.ssaitInstall = {
    available: () => Boolean(deferred),
    async request() {
      const event = deferred;
      if (!event) return null;
      deferred = undefined;
      try {
        await event.prompt();
        return await event.userChoice;
      } finally { changed(); }
    },
  };
})();
