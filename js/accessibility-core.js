/* Shared accessibility baseline. No account, storage or network data handling. */
(() => {
  const main = document.querySelector('main, [role="main"]');
  if (!main || document.documentElement.classList.contains('as-core-accessibility')) return;
  document.documentElement.classList.add('as-core-accessibility');
  const stylesheet = document.createElement('link');
  stylesheet.rel = 'stylesheet';
  stylesheet.href = new URL('../css/accessibility-core.css', import.meta.url).href;
  document.head.appendChild(stylesheet);
  if (!main.id) {
    let id = 'as-main-content', suffix = 1;
    while (document.getElementById(id)) id = 'as-main-content-' + suffix++;
    main.id = id;
  }
  if (!main.hasAttribute('tabindex')) main.setAttribute('tabindex', '-1');
  let skip = [...document.querySelectorAll('a[href^="#"]')].find(a => a.getAttribute('href') === '#' + main.id && /skip/i.test(a.textContent));
  if (!skip) {
    skip = document.createElement('a');
    skip.href = '#' + main.id;
    skip.textContent = 'Skip to main content';
    skip.className = 'as-core-skip';
    document.body.prepend(skip);
  }
  skip.addEventListener('click', () => { main.focus({preventScroll: true}); });
  const headerNav = document.querySelector('body > header nav');
  if (headerNav && !headerNav.hasAttribute('aria-label') && !headerNav.hasAttribute('aria-labelledby')) {
    headerNav.setAttribute('aria-label', 'Main navigation');
  }
})();
