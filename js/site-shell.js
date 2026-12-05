(() => {
  const root = location.pathname.includes('/YR5/') ? '../' : '';
  const main = document.querySelector('main');
  const pageName = location.pathname.split('/').pop() || 'index.html';

  if (['selective-practice.html', 'selective.html'].includes(pageName)) {
    ['css/selective-color.css', 'css/vocab-learn.css', 'css/writing-workshop.css'].forEach((href) => {
      if (document.querySelector(`link[href*="${href.split('/').pop()}"]`)) return;
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = `${root}${href}`;
      document.head.appendChild(link);
    });
    ['js/selective-writing-vocab-bank.js', 'js/selective-writing-workshop.js', 'js/selective-writing-boot.js', 'js/selective-writing-punct-help.js', 'js/selective-writing-save.js'].forEach((src) => {
      if (document.querySelector(`script[src*="${src.split('/').pop()}"]`)) return;
      const s = document.createElement('script');
      s.src = `${root}${src}`;
      document.body.appendChild(s);
    });
  }

  if (main && !main.id) main.id = 'main-content';

  const localSessionKey = 'skillupLocalSession';
  const readLocalSession = () => {
    try { return JSON.parse(localStorage.getItem(localSessionKey) || 'null'); } catch { return null; }
  };
  const labels = { parent: 'Parent', teacher: 'Teacher', student: 'Student', admin: 'Master Admin' };

  const renderAccountNav = (session) => {
    const actions = document.querySelector('.nav-actions');
    if (!actions || !session?.fullName) return;
    const name = String(session.fullName).trim();
    const role = labels[session.role] || 'Account';
    const dashboardHref = root + (session.role === 'admin' ? 'masteradmin.html' : 'dashboard.html');
    actions.innerHTML = `
      <a class="link-signin site-account-link" href="${dashboardHref}" aria-label="Open your ${role} dashboard">
        <span></span><small>${role} dashboard</small>
      </a>
      <a class="link-signup site-signout" href="#" role="button">Sign out</a>
    `;
    actions.querySelector('.site-account-link span').textContent = name;
    const signOut = actions.querySelector('.site-signout');
    signOut?.addEventListener('click', async event => {
      event.preventDefault();
      localStorage.removeItem(localSessionKey);
      try {
        const moduleUrl = new URL(`${root}js/supabase-client.js?v=20260927`, location.href).href;
        const client = await import(moduleUrl);
        if (client.supabase) await client.supabase.auth.signOut();
      } catch {}
      location.reload();
    });
  };

  if (!document.getElementById('site-account-nav-style')) {
    const style = document.createElement('style');
    style.id = 'site-account-nav-style';
    style.textContent = `
      .nav-actions .link-signin.site-account-link {
        display:inline-flex; flex-direction:column; align-items:flex-start;
        gap:3px; min-width:0; max-width:min(14rem,45vw); padding:.45rem .75rem;
        border:0; border-radius:.55rem; box-shadow:none; background:transparent;
        text-align:left; line-height:1.15;
      }
      .site-account-link span {max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:1rem;font-weight:700}
      .site-account-link small {color:#455a70;font-size:.75rem;font-weight:600}
      .nav-actions .site-account-link:hover {background:#eef6f7}
      .site-signout {cursor:pointer}
    `;
    document.head.appendChild(style);
  }

  const local = readLocalSession();


  // Supabase sessions are persistent across pages. Read them when the real
  // account service is configured, without blocking the public learning page.
  try {
    const moduleUrl = new URL(`${root}js/supabase-client.js?v=20260927`, location.href).href;
    import(moduleUrl).then(async client => {
      if (!client.supabase) {
        if (local && ['student','parent','teacher'].includes(local.role)) renderAccountNav(local);
        return;
      }
      const { data } = await client.supabase.auth.getSession();
      const session = data?.session;
      if (!session?.user) return;
      const profile = await client.getProfile(session.user.id).catch(() => null);
      if (!profile) return;
      const isAdmin = ['admin','masteradmin'].includes(session.user.app_metadata?.role)
        && profile.role === 'admin' && profile.status === 'active';
      const role = isAdmin ? 'admin' : profile.role === 'admin' ? 'account' : profile.role;
      renderAccountNav({ fullName: profile.full_name || session.user.email, role });
    }).catch(() => {});
  } catch {}
})();
