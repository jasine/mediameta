'use strict';
document.documentElement.classList.add('js');
const navigation = document.querySelector('#navigation');
const toggle = document.querySelector('.nav-toggle');
if (navigation && toggle) {
  toggle.hidden = false;
  const setOpen = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    navigation.classList.toggle('is-open', open);
  };
  toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
  navigation.addEventListener('click', (event) => {
    if (event.target.closest('a')) setOpen(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setOpen(false); toggle.focus();
    }
  });
  window.matchMedia('(min-width: 721px)').addEventListener('change', () => setOpen(false));
}
const tablist = document.querySelector('[role="tablist"]');
if (tablist) {
  tablist.hidden = false;
  const tabs = [...tablist.querySelectorAll('[role="tab"]')];
  const activate = (tab, focus = false) => {
    for (const item of tabs) {
      const selected = item === tab;
      item.setAttribute('aria-selected', String(selected));
      item.tabIndex = selected ? 0 : -1;
      const panel = document.getElementById(item.getAttribute('aria-controls'));
      panel.hidden = !selected;
      panel.tabIndex = selected ? 0 : -1;
    }
    if (focus) tab.focus();
  };
  for (const [index, tab] of tabs.entries()) {
    tab.addEventListener('click', () => activate(tab));
    tab.addEventListener('keydown', (event) => {
      let next;
      if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
      if (event.key === 'ArrowLeft') next = (index + tabs.length - 1) % tabs.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = tabs.length - 1;
      if (next !== undefined) { event.preventDefault(); activate(tabs[next], true); }
    });
  }
  activate(tabs[0]);
}
// Contents are ordinary anchors first; reading-location feedback is optional.
const contents = document.querySelector('.guide-toc');
if (contents && 'IntersectionObserver' in window) {
  const links = [...contents.querySelectorAll('a[href^="#"]')];
  const setCurrent = (id) => {
    for (const link of links) {
      if (link.hash === '#' + id) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  };
  const headings = links.map(link => document.getElementById(link.hash.slice(1))).filter(Boolean);
  // Read all section positions, not just the observer's changed entries.
  // Smooth anchor navigation can cross several sections in a single callback.
  const updateCurrent = () => {
    const headerBottom = document.querySelector('.site-header')?.getBoundingClientRect().bottom || 0;
    const readingLine = Math.max(headerBottom + 24, window.innerHeight * .15);
    let current = headings[0];
    for (const heading of headings) {
      if (heading.getBoundingClientRect().top > readingLine) break;
      current = heading;
    }
    if (current) setCurrent(current.id);
  };
  let scheduled = false;
  const scheduleCurrent = () => {
    if (scheduled) return;
    scheduled = true;
    window.requestAnimationFrame(() => { scheduled = false; updateCurrent(); });
  };
  const observer = new IntersectionObserver(scheduleCurrent, { rootMargin: '-15% 0px -55% 0px' });
  headings.forEach(heading => observer.observe(heading));
  window.addEventListener('scroll', scheduleCurrent, { passive: true });
  window.addEventListener('resize', scheduleCurrent);
  contents.addEventListener('click', event => {
    const link = event.target.closest('a[href^="#"]');
    if (link) setCurrent(link.hash.slice(1));
  });
  window.addEventListener('hashchange', () => setCurrent(location.hash.slice(1)));
  setCurrent(location.hash.slice(1) || headings[0]?.id);
  scheduleCurrent();
}
