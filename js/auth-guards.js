// Pure helpers for auth navigation and recovery UI; no credentials or storage.
const destinations = new Set(['play-and-learn.html','feed-the-squirrel.html','dashboard.html','parent-dashboard.html','teacher-dashboard.html','student-practice.html','family-homework.html','practice.html','leaderboard.html','masteradmin.html']);
export function safeNext(requested) {
  if (typeof requested !== 'string' || !requested || /[\\#\s]/.test(requested)) return 'dashboard.html';
  const [path, ...query] = requested.split('?');
  if (!destinations.has(path) || query.length > 1) return 'dashboard.html';
  if (!query.length) return path;
  // Query parameters can select a resource, not turn an authenticated page into a demo.
  const params = new URLSearchParams(query[0]);
  for (const key of ['demo','preview','next','redirect','redirectTo','returnTo']) params.delete(key);
  const tail = params.toString();
  return path + (tail ? '?' + tail : '');
}
export function recoveryState(state, event, session, hasLinkError = false) {
  if (hasLinkError || event === 'SIGNED_OUT') return null;
  if (event === 'PASSWORD_RECOVERY') return session?.user?.id || null;
  if (state && session?.user?.id !== state) return null;
  return state;
}
export function genericSignupMessage() {
  return 'If registration can proceed, check your email, including Spam, for a verification link. If you already have an account, sign in or use Forgot password.';
}
