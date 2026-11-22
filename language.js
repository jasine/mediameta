'use strict';
// A fully translated static page is always available, including without JavaScript.
(() => {
  const url = new URL(window.location.href);
  const current = document.documentElement.dataset.language;
  const explicit = url.searchParams.get('lang');
  const supported = (value) => value === 'en' || value === 'zh-Hans';
  let saved;
  try { saved = localStorage.getItem('mediameta.website.language'); } catch { /* Private/file mode. */ }
  const desired = supported(explicit) ? explicit : supported(saved) ? saved :
    ((navigator.languages?.[0] || navigator.language || 'en').toLowerCase().startsWith('zh') ? 'zh-Hans' : 'en');
  const target = (language) => {
    // Read at click time too: in-page navigation may have changed the hash.
    const activeURL = new URL(window.location.href);
    const filename = activeURL.pathname.endsWith('guide.html') ? 'guide.html' : 'index.html';
    const relative = language === current ? filename : current === 'en' ? '../' + filename : 'en/' + filename;
    const next = new URL(relative, activeURL);
    next.search = activeURL.search;
    next.searchParams.set('lang', language);
    next.hash = activeURL.hash;
    return next;
  };
  if (supported(explicit)) {
    try { localStorage.setItem('mediameta.website.language', explicit); } catch { /* Optional persistence. */ }
  }
  // Direct English URLs remain English. Root pages use browser language or saved choice.
  if (desired !== current && (supported(explicit) || current === 'zh-Hans')) {
    window.location.replace(target(desired));
    return;
  }
  document.addEventListener('DOMContentLoaded', () => {
    for (const link of document.querySelectorAll('[data-language-choice]')) {
      link.href = target(link.dataset.languageChoice).href;
      link.addEventListener('click', () => {
        link.href = target(link.dataset.languageChoice).href;
      });
    }
    // Keep the selected language when navigating between the homepage and guide.
    for (const link of document.querySelectorAll('a[href]')) {
      if (link.dataset.languageChoice || link.getAttribute('href').startsWith('#')) continue;
      const next = new URL(link.href);
      if (next.origin === url.origin && /\/(index|guide)\.html$/.test(next.pathname)) {
        next.searchParams.set('lang', current); link.href = next.href;
      }
    }
  });
})();
