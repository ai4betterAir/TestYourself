// Older bookmarks open the shared course. Carry over only a recognised year.
(() => {
  const params=new URLSearchParams(location.search);
  const level=params.get('year') || params.get('level');
  location.replace('learning.html'+(/^[K1-6]$/.test(level)?'?year='+level:''));
})();
