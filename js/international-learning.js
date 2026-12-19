// Older bookmarks open the shared course. Carry over only a recognised year.
(() => {
  const params=new URLSearchParams(location.search);
  const level=params.get('year') || params.get('level');
  location.replace(/^[K1-6]$/.test(level) ? 'learn.html?year='+level : 'index.html#grades');
})();
