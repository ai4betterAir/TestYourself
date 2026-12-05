import {supabase,getProfile} from './supabase-client.js?v=profile-setup-fix';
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
    if(!['admin','masteradmin'].includes(data.user.app_metadata?.role)||profile.role!=='admin'||profile.status!=='active'){
      await supabase.auth.signOut({scope:'local'});
      throw new Error();
    }
    location.replace('masteradmin.html');
  } catch {status.textContent='Unable to open the dashboard. Check your credentials and administrator access.';}
  finally {button.disabled=false;}
};
