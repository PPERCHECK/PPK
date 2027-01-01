(() => {
  'use strict';
  const link = document.getElementById('install');
  const copy = document.getElementById('copy');
  const status = document.getElementById('install-help');
  const fallback = document.getElementById('fallback');
  const address = document.getElementById('bookmark-address');

  const instruction = 'Перетащи кнопку на панель закладок или скопируй адрес. Затем открой TikTok и нажми сохранённую закладку.';
  link.addEventListener('click', event => {
    event.preventDefault();
    status.textContent = instruction;
  });
  // Keep the link draggable as a native browser bookmark, without intercepting drag events.
  copy.addEventListener('click', async () => {
    const href = link.getAttribute('href');
    if (!href || !href.startsWith('javascript:')) {
      status.textContent = 'Адрес пока недоступен. Обнови страницу.';
      return;
    }
    try {
      if (!navigator.clipboard || !navigator.clipboard.writeText) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(href);
      status.textContent = 'Адрес скопирован. Создай закладку и вставь его в поле URL.';
      fallback.hidden = true;
    } catch {
      fallback.hidden = false;
      address.value = href;
      address.focus();
      address.select();
      status.textContent = 'Выделенный адрес можно скопировать вручную (Ctrl + C).';
    }
  });
})();
