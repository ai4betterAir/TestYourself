// Accessibility is independent of navigation and authentication.
import('./accessibility-core.js').catch(error => console.error('Accessibility setup failed', error));
/* Narrow-screen navigation; preserve desktop navigation and existing links. */
(() => {
  const header = document.querySelector('body > header');
  const nav = header?.querySelector('nav');
  if (!nav || header.classList.contains('as-mobile-ready')) return;
  const mobile = matchMedia('(max-width: 860px)');
  const panel = nav.closest('.nav-menu') || nav;
  let button = header.querySelector('.site-menu-button, .nav-toggle, .home-menu-btn, .menu-toggle, .course-menu, .mobile-nav-toggle');
  const created = !button;
  if (created) {
    button = document.createElement('button');
    button.type = 'button';
    button.className = 'as-menu-trigger';
    button.textContent = '☰';
    panel.parentElement.insertBefore(button, panel);
  }
  if (!panel.id) {
    let id = 'as-mobile-navigation', count = 1;
    while (document.getElementById(id)) id = 'as-mobile-navigation-' + count++;
    panel.id = id;
  }
  button.setAttribute('aria-controls', panel.id);
  if (!nav.hasAttribute('aria-label')) nav.setAttribute('aria-label', 'Main navigation');
  header.classList.add('as-mobile-ready');
  panel.classList.add('as-mobile-panel');
  if (panel !== nav) nav.classList.add('as-mobile-inner');
  button.classList.add('as-mobile-trigger');
  const original = button.classList.contains('site-menu-button');
  let open = false;
  function setOpen(value, focus = false) {
    open = value && mobile.matches;
    header.classList.toggle('as-menu-open', open);
    nav.classList.toggle('open', open);
    nav.classList.toggle('site-nav-open', open);
    if (panel !== nav) document.body.classList.toggle('nav-open', open);
    button.setAttribute('aria-expanded', String(open));
    button.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    if (focus) button.focus();
  }
  function update() {
    if (mobile.matches) {
      button.classList.add('site-menu-button');
      if (getComputedStyle(header).position === 'static') header.classList.add('as-mobile-anchor');
    } else {
      header.classList.remove('as-mobile-anchor');
      if (!original) button.classList.remove('site-menu-button');
    }
    setOpen(false);
  }
  button.addEventListener('click', event => {
    if (!mobile.matches) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    setOpen(!open);
  }, true);
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && open) { event.preventDefault(); setOpen(false, true); }
  });
  document.addEventListener('click', event => {
    if (open && !header.contains(event.target)) setOpen(false);
  });
  panel.addEventListener('click', event => {
    if (open && event.target.closest('a[href]')) setOpen(false);
  });
  mobile.addEventListener('change', update);
  update();
})();
