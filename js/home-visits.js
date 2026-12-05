// Count the first homepage load in this tab each Sydney calendar day.
(async () => {
  if (window.top !== window.self) return;
  const key = 'acornHomepageCountDay';
  const day = new Intl.DateTimeFormat('en-AU',{timeZone:'Australia/Sydney'}).format(new Date());
  try {
    if (sessionStorage.getItem(key) === day) return;
    const { supabase } = await import('./supabase-client.js?v=profile-setup-fix');
    if (!supabase) return;
    const {error} = await supabase.rpc('count_home_visit');
    if (!error) sessionStorage.setItem(key,day);
  } catch { /* Counting is optional when storage or network access is unavailable. */ }
})();
