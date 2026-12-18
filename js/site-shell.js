// Accessibility is independent of navigation and authentication.
import('./accessibility-core.js').catch(error => console.error('Accessibility setup failed', error));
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
  const labels = { parent: 'Parent', teacher: 'Teacher', student: 'Student', admin: 'Master Admin' };

  const renderAccountNav = async (session) => {
    const actions = document.querySelector('.nav-actions');
    if (!actions || !session?.fullName) return;
    const name = String(session.fullName).trim();
    const role = labels[session.role] || 'Account';
    const dashboardHref = root + (session.role === 'admin' ? 'masteradmin.html' : 'dashboard.html');
    const {drawAvatar} = await import(new URL(root+'js/profile-avatar.js',location.href).href);
    actions.innerHTML = `
      <details class="account-dropdown"><summary><span class="avatar-circle" aria-hidden="true"></span><span class="account-identity"><strong></strong><small>${role}</small></span></summary>
      <div class="account-options"><a href="${dashboardHref}">${role} dashboard</a><button type="button" class="site-signout">Sign out</button></div></details>`;
    actions.querySelector('strong').textContent=name;
    drawAvatar(actions.querySelector('.avatar-circle'),session.avatar,name);
    const menu=actions.querySelector('details');
    document.addEventListener('click',event=>{if(!menu.contains(event.target))menu.open=false;});
    menu.addEventListener('keydown',event=>{if(event.key==='Escape'){menu.open=false;menu.querySelector('summary').focus();}});
    const signOut = actions.querySelector('.site-signout');
    signOut?.addEventListener('click', async event => {
      event.preventDefault();
      if(signOut.disabled)return;
      signOut.disabled=true;
      const oldLabel=signOut.textContent;
      signOut.textContent='Signing out…';
      try {
        const moduleUrl = new URL(`${root}js/supabase-client.js?v=20260927`, location.href).href;
        const client = await import(moduleUrl);
        if (client.supabase) {
          const {error}=await client.supabase.auth.signOut({scope:'local'});
          if(error)throw error;
        }
        localStorage.removeItem(localSessionKey);
      } catch {
        signOut.disabled=false;
        signOut.textContent=oldLabel;
        let notice=actions.querySelector('.signout-notice');
        if(!notice){notice=document.createElement('p');notice.className='signout-notice';notice.setAttribute('role','alert');actions.appendChild(notice);}
        notice.textContent='Sign-out could not be confirmed. Please retry before leaving a shared device.';
        return;
      }
      location.reload();
    });
  };




  // Supabase sessions are persistent across pages. Read them when the real
  // account service is configured, without blocking the public learning page.
  try {
    const moduleUrl = new URL(`${root}js/supabase-client.js?v=20260927`, location.href).href;
    import(moduleUrl).then(async client => {
      if (!client.supabase) return;
      const {applyEducationPathways}=await import(new URL(root+'js/education-pathways.js?v=shared46',location.href).href);
      let generation=0;
      const display=user=>{
        const free=!user || user.app_metadata?.plan==='free';
        applyEducationPathways(user?.user_metadata,free);
      };
      client.supabase.auth.onAuthStateChange?.((event,current)=>{
        if(['SIGNED_OUT','SIGNED_IN','USER_UPDATED'].includes(event)){
          generation++;
          display(current?.user);
        }
      });
      const before=generation;
      const { data, error } = await client.supabase.auth.getUser();
      if (error || !data?.user) return;
      const session = {user:data.user};
      if(before===generation)display(session.user);
      const profile = await client.getProfile(session.user.id).catch(() => null);
      if (!profile || profile.status !== 'active') return;
      const isAdmin = ['admin','masteradmin'].includes(session.user.app_metadata?.role)
        && profile.role === 'admin' && profile.status === 'active';
      const role = isAdmin ? 'admin' : profile.role === 'admin' ? 'account' : profile.role;
      await renderAccountNav({ fullName: profile.full_name || session.user.email, role, avatar: role === 'student' ? session.user.user_metadata?.learner_avatar : null });
    }).catch(() => {});
  } catch {}
})();
