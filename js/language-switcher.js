document.querySelectorAll('.language-switcher').forEach((switcher) => {
  const toggle = switcher.querySelector('summary');
  const close = () => {
    switcher.open = false;
    toggle.setAttribute('aria-expanded', 'false');
  };
  switcher.addEventListener('toggle', () => {
    toggle.setAttribute('aria-expanded', String(switcher.open));
  });
  switcher.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && switcher.open) {
      event.preventDefault();
      close();
      toggle.focus();
    }
  });
  // Keep links visible until the browser completes their native navigation.
  // Hiding a touched link during focus/click handling can cancel activation.
  document.addEventListener('click', (event) => {
    if (!switcher.contains(event.target)) close();
  });
  switcher.addEventListener('focusout', (event) => {
    // Touch browsers can report no focus destination when tapping a link.
    // Outside clicks still dismiss the menu in that case.
    if (event.relatedTarget && !switcher.contains(event.relatedTarget)) close();
  });
});

/* Floating contact buttons on mobile */
(() => {
  if (!document.querySelector('a.float-wa')) return;
  const mobile = window.matchMedia('(max-width: 768px)');
  const root = document.documentElement;
  const position = () => Math.max(0, Math.min(window.scrollY, root.scrollHeight - window.innerHeight));
  let anchor = position();
  let hidden = false;

  function showContacts() {
    root.classList.remove('contacts-away');
    hidden = false;
    anchor = position();
  }

  function onScroll() {
    const y = position();
    if (y <= 12) { if (hidden) showContacts(); anchor = 0; return; }
    if (hidden) {
      anchor = Math.max(anchor, y);
      if (anchor - y >= 6) showContacts();
      return;
    }
    anchor = Math.min(anchor, y);
    if (y - anchor < 16) return;
    anchor = y;
    if (document.querySelector('.float-email[aria-expanded="true"], .float-wa:focus-visible, .float-email:focus-visible')) return;
    hidden = true;
    root.classList.add('contacts-away');
  }

  function sync() {
    showContacts();
    if (mobile.matches) window.addEventListener('scroll', onScroll, {passive: true});
    else window.removeEventListener('scroll', onScroll);
  }
  if (mobile.addEventListener) mobile.addEventListener('change', sync);
  else mobile.addListener(sync);
  window.addEventListener('pageshow', showContacts);
  sync();
})();
