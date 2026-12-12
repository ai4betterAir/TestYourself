/* Classic script deliberately independent of the external auth SDK.
   Keep all auth forms inert until their module installs a submit handler. */
(() => {
  for (const form of document.querySelectorAll('[data-auth-form]')) {
    form.addEventListener('submit', event => {
      event.preventDefault();
      if (form.dataset.authReady !== 'true') event.stopImmediatePropagation();
    }, true);
  }
})();
