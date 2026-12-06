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

  const renderAccountNav = async (session) => {
    const actions = document.querySelector('.nav-actions');
    if (!actions || !session?.fullName) return;
    const name = String(session.fullName).trim();
    const role = labels[session.role] || 'Account';
    const dashboardHref = session.role === 'admin' ? root + 'masteradmin.html' : ['student','teacher','parent'].includes(session.role) ? root + 'dashboard.html' : null;
    const {drawAvatar} = await import(new URL(root+'js/profile-avatar.js',location.href).href);
    actions.innerHTML = `
      <details class="account-dropdown"><summary><span class="avatar-circle" aria-hidden="true"></span><span class="account-identity"><strong></strong><small>${role}</small></span></summary>
      <div class="account-options">${dashboardHref ? `<a href="${dashboardHref}">${role} dashboard</a>` : '<span role="status">Account access unavailable</span>'}<button type="button" class="site-signout">Sign out</button></div></details>`;
    actions.querySelector('strong').textContent=name;
    drawAvatar(actions.querySelector('.avatar-circle'),session.avatar,name);
    const menu=actions.querySelector('details');
    document.addEventListener('click',event=>{if(!menu.contains(event.target))menu.open=false;});
    menu.addEventListener('keydown',event=>{if(event.key==='Escape'){menu.open=false;menu.querySelector('summary').focus();}});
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
      const { data, error } = await client.supabase.auth.getUser();
      const user = data?.user;
      if (error || !user) return;
      const profile = await client.getProfile(user.id).catch(() => null);
      const { resolveAccountRole, displayName } = await import(new URL(root+'js/account-role.js',location.href).href);
      const role = resolveAccountRole(user, profile);
      await renderAccountNav({ fullName: displayName(profile), role, avatar: role === 'student' ? user.user_metadata?.learner_avatar : null });
    }).catch(() => {});
  } catch {}
})();
