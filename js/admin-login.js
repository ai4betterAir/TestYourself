import {supabase,getProfile} from './supabase-client.js?v=profile-setup-fix';
import {resolveAccountRole} from './account-role.js';
const form=document.getElementById('adminLogin');
form.onsubmit=async event=>{
  event.preventDefault();
  const button=form.querySelector('button'), status=document.getElementById('status');
  if(button.disabled) return;
  button.disabled=true;
  status.textContent='Checking access…';
  try {
    const {data,error}=await supabase.auth.signInWithPassword({email:form.elements.email.value.trim(),password:form.elements.password.value});
    if(error) throw error;
    const profile=await getProfile(data.user.id);
    if(resolveAccountRole(data.user,profile)!=='admin'){
      await supabase.auth.signOut({scope:'local'});
      throw new Error();
    }
    location.replace('masteradmin.html');
  } catch {try { if (supabase) await supabase.auth.signOut({scope:'local'}); } catch {} status.textContent='Unable to open the dashboard. Check your credentials and administrator access.';}
  finally {button.disabled=false;}
};
