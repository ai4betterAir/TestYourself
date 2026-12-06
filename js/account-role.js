// UI routing only: Supabase RLS and server-side checks must independently enforce access.
export function resolveAccountRole(user, profile) {
  if (!user?.id || !profile || profile.id !== user.id) return null;
  const adminClaim = ['admin', 'masteradmin'].includes(user.app_metadata?.role);
  if (adminClaim || profile.role === 'admin') {
    return adminClaim && profile.role === 'admin' && profile.status === 'active' ? 'admin' : null;
  }
  if (profile.status === 'active' && ['student','teacher','parent'].includes(profile.role)) return profile.role;
  // Pending teachers may see their existing activation notice, but no active-role data.
  if (profile.role === 'teacher' && profile.status === 'pending') return 'teacher';
  return null;
}
export function displayName(profile) {
  return typeof profile?.full_name === 'string' && profile.full_name.trim() ? profile.full_name.trim() : 'My account';
}
export function dashboardFor(role) {
  return role === 'admin' ? 'masteradmin.html' : ['student','teacher','parent'].includes(role) ? 'dashboard.html' : null;
}
