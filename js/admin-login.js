import {supabase,getProfile} from './supabase-client.js?v=profile-setup-fix';
const form=document.getElementById('adminLogin');
const button=form.querySelector('button[type="submit"]');
const status=document.getElementById('status');
let signedIn=false;

form.onsubmit=async event=>{
  event.preventDefault();
  const button=form.querySelector('button'), status=document.getElementById('status');
  if(button.disabled || !supabase) return;
  button.disabled=true;
  status.textContent='Checking access…';
  try {
    const {data,error}=await supabase.auth.signInWithPassword({email:form.elements.email.value.trim(),password:form.elements.password.value});
    if(error || !data?.session || !data?.user) throw error || new Error('No session');
    signedIn=true;
    const profile=await getProfile(data.user.id);
    if(!['admin','masteradmin'].includes(data.user.app_metadata?.role)||profile.role!=='admin'||profile.status!=='active'){
      throw new Error('Access denied');
    }
    location.replace('masteradmin.html');
  } catch {
    let signOutFailed=false;
    if(signedIn){try{const {error}=await supabase.auth.signOut({scope:'local'});signOutFailed=!!error;}catch{signOutFailed=true;}}
    status.textContent=signOutFailed?'Access denied. Sign-out could not be confirmed; do not leave this device unattended.':'Unable to open the dashboard. Check your credentials and administrator access.';
  }
  finally {button.disabled=false;}
};

form.dataset.authReady='true';
button.disabled=!supabase;
status.textContent=supabase?'':'Account service is unavailable. Please try again later.';
