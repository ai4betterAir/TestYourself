import {mountRegion,regionValues} from './education-region.js';
import { supabase, isSupabaseConfigured, showSetupNotice, friendlyError } from './supabase-client.js?v=profile-setup-fix';

import { safeNext, recoveryState, genericSignupMessage } from './auth-guards.js?v=games2';

const setup = document.getElementById('setupNotice');
// Use the canonical HTTPS site for authentication callbacks.
const PUBLIC_SITE_URL = 'https://acornandshine.com/';
const publicAuthUrl = (path) => new URL(path, PUBLIC_SITE_URL).href;
const REMEMBERED_EMAIL = 'skillupRememberedEmail';
const MIN_NEW_PASSWORD = 15;
const newPasswordError = password => Array.from(password).length < MIN_NEW_PASSWORD
  ? 'Use a password with at least 15 characters. A unique passphrase is a good choice.' : '';
const rateLimited = error => error?.status === 429 || ['over_request_rate_limit','over_email_send_rate_limit'].includes(error?.code);
let signInRetryAfter = 0;
if (!isSupabaseConfigured || !supabase) {
  showSetupNotice(setup);
  if (setup) setup.textContent = 'Account service is unavailable. Please try again later or use the public learning resources without signing in.';
}

const message = (text, success = false) => {
  const node = document.getElementById('formMessage');
  if (!node) return;
  node.textContent = text;
  node.classList.toggle('success', success);
};

const setBusy = (form, busy) => {
  const button = form?.querySelector('button[type="submit"]');
  if (!button) return;
  button.disabled = busy;
  if (!button.dataset.label) button.dataset.label = button.textContent;
  button.textContent = busy ? 'Please wait…' : button.dataset.label;
};

const nextUrl = () => safeNext(new URLSearchParams(location.search).get('next'));

const rememberEmail = (email, remember) => {
  try {
    if (remember) localStorage.setItem(REMEMBERED_EMAIL, email);
    else localStorage.removeItem(REMEMBERED_EMAIL);
  } catch { /* Optional email preference must not block authentication. */ }
};

const emailInput = document.getElementById('email');
if (emailInput && document.getElementById('rememberMe')) {
  let remembered = null;
  try { remembered = localStorage.getItem(REMEMBERED_EMAIL); } catch { /* Storage unavailable. */ }
  if (remembered) { emailInput.value = remembered; const rememberBox = document.getElementById('rememberMe'); if (rememberBox) rememberBox.checked = true; }
}

const signInForm = document.getElementById('signInForm');
if (signInForm) {
  signInForm.addEventListener('submit', async event => {
  event.preventDefault();
  if (signInForm.querySelector('button[type="submit"]')?.disabled) return;
  const email = document.getElementById('email').value.trim().toLowerCase();
  const password = document.getElementById('password').value;
  const remember = Boolean(document.getElementById('rememberMe')?.checked);

  if (!supabase) return message('Account service is unavailable. Please try again later.');
  if (Date.now() < signInRetryAfter) return message('Too many attempts. Please wait before trying again.');

  setBusy(signInForm, true); message('');
  try {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (rateLimited(error)) {
      signInRetryAfter = Date.now() + 60000;
      return message('Too many attempts. Please wait at least one minute before trying again.');
    }
    if (error || !data?.session || !data?.user) return message('Unable to sign in. Check your credentials and email verification.');
    rememberEmail(email, remember);
    location.replace(nextUrl());
  } catch (error) {
    message(friendlyError(error));
  } finally {
    setBusy(signInForm, false);
  }
  });
  signInForm.dataset.authReady = 'true';
  signInForm.querySelector('button[type="submit"]').disabled = !supabase;
  if (supabase) message('');
}

const signUpForm = document.getElementById('signUpForm');
if (signUpForm) {
  const regionField = document.getElementById('educationRegion');
  if(regionField) mountRegion(regionField);
  const yearField = document.getElementById('yearField');
  const updateRoleFields = () => {
    const role = new FormData(signUpForm).get('role');
    if (yearField) yearField.hidden = role !== 'student';
    const nameLabel = document.getElementById('nameLabel');
    const nameHelp = document.getElementById('nameHelp');
    const nameInput = document.getElementById('fullName');
    if (nameLabel) nameLabel.textContent = role === 'student' ? 'Preferred learning name' : 'Full name';
    if (nameHelp) nameHelp.textContent = role === 'student' ? 'Use a first name or nickname, not your full legal name.' : 'Enter your own name, not the learner’s name.';
    if (nameInput) nameInput.autocomplete = role === 'student' ? 'nickname' : 'name';
    const consentNotice = document.getElementById('parentConsentNotice');
    const declaration = document.getElementById('parentDeclaration');
    if (consentNotice) consentNotice.hidden = role !== 'student';
    if (declaration) { declaration.required = role === 'student'; if (role !== 'student') declaration.checked = false; }
    const roleLabel = role === 'parent' ? 'parent / guardian' : role;
    const button = document.getElementById('createAccountButton');
    if (button && signUpForm.dataset.submitting !== 'true') {
      button.textContent = role === 'student' ? 'Student registration paused' : 'Create ' + roleLabel + ' account';
      button.disabled = !supabase || role === 'student';
      button.dataset.label = button.textContent;
    }
    const help = document.getElementById('roleHelp');
    if (help) help.textContent = role === 'parent'
      ? 'Create your own parent or guardian account and confirm your email. Request a link only for a learner you are authorised to support. A learner’s approval is not independent proof of parental responsibility.'
      : role === 'teacher' ? 'Create a teacher account using your own email. Email confirmation is required for teacher access, but professional teacher status is not independently verified.'
      : 'New student registration is paused while verified parental authorisation is prepared. Use guest learning or contact Support. Existing accounts can sign in.';
  };
  signUpForm.addEventListener('change', event => {
    if (event.target.name === 'role') updateRoleFields();
  });
  updateRoleFields();

  signUpForm.addEventListener('submit', async event => {
    event.preventDefault();
    const data = new FormData(signUpForm);
    const role = data.get('role');
    if(role==='student')return message('New student registration is paused. Use guest learning or contact Support.');
    const email = document.getElementById('email').value.trim().toLowerCase();
    const fullName = document.getElementById('fullName').value.trim();
    const password = document.getElementById('password').value;
    const confirm = document.getElementById('confirmPassword').value;
    const yearLevel = role === 'student' ? document.getElementById('yearLevel').value : null;

    const region=regionField?regionValues(regionField):{education_country:'',education_state:''};
    if(!region.education_country)return message('Choose your country.');
    if (password !== confirm) return message('The passwords do not match.');
    if (newPasswordError(password)) return message(newPasswordError(password));

    if (!fullName) return message(role === 'student' ? 'Enter your preferred learning name.' : 'Enter your full name.');
    if (!['student', 'parent', 'teacher'].includes(role)) return message('Choose an account type.');
    if (role === 'student' && !['K', '1', '2', '3', '4', '5', '6'].includes(yearLevel)) return message('Choose your school year.');
    if (role === 'student' && !document.getElementById('parentDeclaration')?.checked) return message('A parent or guardian must complete the declaration before registration.');
    if (!document.getElementById('terms').checked) return message('Please agree to the Terms and Privacy Policy.');

    if (!supabase) return message('Account service is unavailable. Please try again later.');

    if (signUpForm.dataset.submitting === 'true') return;
    signUpForm.dataset.submitting = 'true';
    setBusy(signUpForm, true);
    message('Creating your account…');
    try {
      const { data: result, error } = await supabase.auth.signUp({
        email, password,
        options: {
          emailRedirectTo: publicAuthUrl('dashboard.html'),
          data: { full_name: fullName, requested_role: role, year_level: yearLevel, ...region }
        }
      });
      if (error) {
        if (['user_already_exists','email_exists'].includes(error.code) || /already (?:registered|been registered|exists)/i.test(error.message || '')) return message(genericSignupMessage(), true);
        return message(friendlyError(error));
      }
      const user = result?.user;
      if (user && Array.isArray(user.identities) && user.identities.length === 0) {
        return message(genericSignupMessage(), true);
      }
      if (!user) return message('The account service returned no account details. Please try again.');
      // Registration does not opt the user into remembering their email.
      if (result.session) {
        message('Account created. Opening your dashboard…', true);
        return location.replace('dashboard.html');
      }
      const note = genericSignupMessage();
      message(note, true);
    } catch (error) {
      message(friendlyError(error));
    } finally {
      signUpForm.dataset.submitting = 'false';
      setBusy(signUpForm, false);
    }
  });
  signUpForm.dataset.authReady = 'true';
  signUpForm.querySelector('button[type="submit"]').disabled = !supabase || new FormData(signUpForm).get('role')==='student';
  if (supabase) message('');
}

// Forgot password uses the dedicated password-recovery module.

const resetForm = document.getElementById('resetForm');
if (resetForm) {
  const resetButton = resetForm.querySelector('button[type="submit"]');
  const query = new URLSearchParams(location.search);
  const fragment = new URLSearchParams(location.hash.slice(1));
  const recoveryError = query.has('error') || query.has('error_code') || fragment.has('error') || fragment.has('error_code');
  let recoveryUser = null;
  let updating = false;
  resetButton.disabled = true;
  if (!supabase || recoveryError) {
    message('This reset link is unavailable or expired. Request a new password reset link.');
  } else {
    message('Checking your recovery link…');
    supabase.auth.onAuthStateChange((event, session) => {
      const previous = recoveryUser;
      recoveryUser = recoveryState(recoveryUser, event, session, recoveryError);
      resetButton.disabled = !recoveryUser || updating;
      if (event === 'PASSWORD_RECOVERY' && recoveryUser) message('Choose your new password.');
      else if (event === 'INITIAL_SESSION' && !recoveryUser) message('Open a valid password reset link from your email, or request a new link.');
      else if (previous && !recoveryUser) message('Your recovery session ended. Request a new reset link.');
    });
  }
  resetForm.dataset.authReady = 'true';
  resetForm.addEventListener('submit', async event => {
    event.preventDefault();
    if (!supabase || !recoveryUser || updating) return;
    const password = document.getElementById('password').value;
    if (password !== document.getElementById('confirmPassword').value) return message('The passwords do not match.');
    if (newPasswordError(password)) return message(newPasswordError(password));
    updating = true;
    setBusy(resetForm, true); message('');
    try {
      const verified = await supabase.auth.getUser();
      if (verified.error || !recoveryUser || verified.data?.user?.id !== recoveryUser) {
        recoveryUser = null;
        throw new Error('Your recovery session ended. Request a new reset link.');
      }
      const { error } = await supabase.auth.updateUser({ password });
      if (error) throw error;
      recoveryUser = null;
      document.getElementById('password').value = '';
      document.getElementById('confirmPassword').value = '';
      // Recovery may follow a stolen password: revoke refresh sessions across devices.
      const { error: signOutError } = await supabase.auth.signOut({scope: 'global'});
      if (signOutError) return message('Password updated, but sign-out across devices could not be confirmed. Sign in again and contact Support if you suspect unauthorised access.');
      message('Password updated. Sign in with your new password. Other refresh sessions have been signed out.', true);
      setTimeout(() => location.replace('sign-in.html'), 900);
    } catch (error) {
      message(friendlyError(error));
    } finally {
      updating = false;
      setBusy(resetForm, false);
      resetButton.disabled = !recoveryUser;
    }
  });
}
