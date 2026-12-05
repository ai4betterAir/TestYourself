import { supabase } from './supabase-client.js?v=profile-setup-fix';

const el = id => document.getElementById(id);
const params = new URLSearchParams(location.search);
const mode = params.get('mode');
const linking = mode === 'link';
const recovery = mode === 'recover';
const login = !linking && !recovery;
let pendingPhone = '';
let verifiedUser = null;
let busy = false;
function render() {
  const passwordMode = login && el('method').value === 'password';
  el('heading').textContent = linking ? 'Verify your mobile number' : recovery ? 'Recover your password by SMS' : 'Mobile sign-in';
  el('methodField').hidden = !login || !!pendingPhone || !!verifiedUser;
  el('countryField').hidden = !login;
  el('passwordField').hidden = !passwordMode || !!verifiedUser;
  el('password').required = !el('passwordField').hidden;
  el('codeField').hidden = !pendingPhone || !!verifiedUser;
  el('code').required = !el('codeField').hidden;
  el('phone').readOnly = !!pendingPhone || !!verifiedUser;
  el('restart').hidden = !pendingPhone || !!verifiedUser;
  el('submit').textContent = verifiedUser ? 'Continue' : pendingPhone ? 'Verify code' : passwordMode ? 'Sign in' : 'Send SMS code';
}
el('method').onchange = () => { el('status').textContent = ''; render(); };
el('restart').onclick = () => {
  if (busy) return;
  pendingPhone = ''; el('code').value = ''; el('status').textContent = ''; render();
};
async function finishLogin() {
  const country = el('country').value || verifiedUser.user_metadata?.country;
  if (!country) { el('status').textContent = 'Choose your country to continue.'; return; }
  if (country !== verifiedUser.user_metadata?.country) {
    const {error} = await supabase.auth.updateUser({data:{country}});
    if (error) throw error;
  }
  window.studyCountry.save(country);
  const next = params.get('next') || '';
  location.replace(/^[a-z0-9][a-z0-9_.?=&%-]*$/i.test(next) ? next : 'dashboard.html');
}
el('mobileForm').onsubmit = async event => {
  event.preventDefault();
  if (busy || !supabase) return;
  const phone = el('phone').value.replace(/[\s()-]/g,'');
  if (!/^\+[1-9]\d{6,14}$/.test(phone)) {
    el('status').textContent = 'Enter your full mobile number including + and the country calling code.'; return;
  }
  busy = true; el('submit').disabled = true; el('method').disabled = true;
  el('status').textContent = '';
  try {
    if (verifiedUser) return await finishLogin();
    if (pendingPhone) {
      const {data,error} = await supabase.auth.verifyOtp({
        phone:pendingPhone, token:el('code').value.trim(), type:linking ? 'phone_change' : 'sms'
      });
      if (error) throw error;
      if (linking) { location.replace('dashboard.html'); return; }
      if (recovery) { location.replace('reset-password.html'); return; }
      verifiedUser = data.user;
    } else if (login && el('method').value === 'password') {
      const {data,error} = await supabase.auth.signInWithPassword({phone,password:el('password').value});
      if (error) throw error;
      verifiedUser = data.user;
    } else {
      const result = linking ? await supabase.auth.updateUser({phone})
        : await supabase.auth.signInWithOtp({phone,options:{shouldCreateUser:false}});
      if (result.error) throw result.error;
      pendingPhone = phone;
      el('status').textContent = 'Enter the code sent to your mobile.';
      return;
    }
    await finishLogin();
  } catch (err) {
    el('status').textContent = err.status === 429 ? 'Please wait before trying again.'
      : linking ? 'Verification could not be completed. Check your sign-in, number and code, then try again.'
      : 'Unable to continue. Check your linked mobile number and credentials, or use email.';
  } finally {
    busy = false; el('submit').disabled = false; el('method').disabled = false; render();
  }
};
render();
if (!supabase) {
  el('submit').disabled = true; el('status').textContent = 'Mobile access requires the connected account service.';
}
