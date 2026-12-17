// Store only a local lesson route. Never copy account or assignment parameters.
(() => {
  const file = location.pathname.split('/').pop();
  const params = new URLSearchParams(location.search);
  const guided = file === 'early-topic.html';
  const year = guided ? params.get('year') : 'K';
  if (guided && !document.querySelector('#lesson :is(.early-hero,#activity)')) return;
  if (!/^[K1-6]$/.test(year)) return;
  const route = new URLSearchParams();
  for (const key of ['year','subject','lesson','op','unit','pictures']) {
    if (params.has(key)) route.set(key, params.get(key));
  }
  try {
    localStorage.setItem('as.resume.' + year, file + (route.size ? '?' + route : ''));
  } catch { /* Private browsing can disable storage. */ }
})();
