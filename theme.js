'use strict';
// Run in <head>, before painting: stored preference wins, otherwise follow the OS.
// No application/media data is stored. Storage is optional in private/file modes.
(() => {
  const key = 'mediameta.website.theme';
  const supported = value => ['system', 'light', 'dark'].includes(value);
  const system = window.matchMedia('(prefers-color-scheme: dark)');
  let preference = 'system';
  try {
    const saved = localStorage.getItem(key);
    if (supported(saved)) preference = saved;
  } catch { /* Default still follows the system. */ }
  const apply = () => {
    const theme = preference === 'system' ? (system.matches ? 'dark' : 'light') : preference;
    document.documentElement.dataset.theme = theme;
    document.documentElement.dataset.themePreference = preference;
    document.documentElement.style.colorScheme = theme;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = theme === 'dark' ? '#101c1a' : '#f6f7f2';
  };
  apply();
  system.addEventListener('change', () => { if (preference === 'system') apply(); });
  window.addEventListener('storage', event => {
    if (event.key !== key && event.key !== null) return;
    preference = supported(event.newValue) ? event.newValue : 'system';
    apply();
    const select = document.querySelector('#theme-preference');
    if (select) select.value = preference;
  });
  document.addEventListener('DOMContentLoaded', () => {
    const select = document.querySelector('#theme-preference');
    if (!select) return;
    select.value = preference;
    select.closest('.theme-control').hidden = false;
    select.addEventListener('change', () => {
      preference = supported(select.value) ? select.value : 'system';
      try { localStorage.setItem(key, preference); } catch { /* In-memory switching works. */ }
      apply();
    });
  });
})();
