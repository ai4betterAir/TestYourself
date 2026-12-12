import {supabase,getProfile} from './supabase-client.js?v=profile-setup-fix';
import {trustedAdmin,mfaState,verifyTotp} from './admin-mfa.js';
const $=id=>document.getElementById(id);
const form=$('adminLogin'),button=form.querySelector('button[type="submit"]'),status=$('status');
const panel=$('adminMfa'),mfaStatus=$('mfaStatus'),setup=$('mfaSetup'),challenge=$('mfaChallenge'),secret=$('mfaSecret'),choice=$('mfaFactor'),code=$('mfaCode');
let signedIn=false,userId=null,factorId=null,busy=false;
function wipe(){
  secret.textContent='';code.value='';choice.replaceChildren();factorId=null;setup.hidden=true;challenge.hidden=true;panel.hidden=true;form.elements.password.value='';
}
async function closeSession(){
  wipe();userId=null;form.hidden=false;button.disabled=true;
  try{if(signedIn){const {error}=await supabase.auth.signOut({scope:'local'});if(error)throw error;}signedIn=false;status.textContent='Signed out.';}
  catch{status.textContent='Sign-out could not be confirmed. Do not leave this device unattended.';return false;}
  finally{button.disabled=!supabase;}
  return true;
}
async function currentAdmin(){
  const {data,error}=await supabase.auth.getUser();
  if(error||!trustedAdmin(data?.user)||data.user.id!==userId)throw new Error('Administrator session changed.');
  return data.user;
}
async function openDashboard(requireMfa){
  const user=await currentAdmin();
  const state=await mfaState(supabase);
  if(requireMfa?state.mode!=='verified':state.mode!=='setup')throw new Error('Complete authenticator verification first.');
  const profile=await getProfile(user.id);
  if(profile.role!=='admin'||profile.status!=='active')throw new Error('Administrator access denied.');
  wipe();location.replace('masteradmin.html');
}
function showChallenge(factors){
  setup.hidden=true;challenge.hidden=false;choice.replaceChildren();
  factors.forEach((f,i)=>{const opt=document.createElement('option');opt.value=f.id;opt.textContent=f.friendly_name||'Authenticator '+(i+1);choice.append(opt);});
  factorId=choice.value;choice.onchange=()=>{factorId=choice.value;code.value='';};code.focus();
}
async function run(action){
  if(busy)return;busy=true;
  panel.querySelectorAll('button').forEach(b=>b.disabled=true);
  mfaStatus.textContent='';
  try{await action();}
  catch(error){code.value='';mfaStatus.textContent=error.message||'Verification could not be completed.';}
  finally{busy=false;panel.querySelectorAll('button').forEach(b=>b.disabled=false);}
}
form.onsubmit=async event=>{
  event.preventDefault();if(button.disabled||!supabase)return;
  button.disabled=true;status.textContent='Checking access…';
  try{
    const {data,error}=await supabase.auth.signInWithPassword({email:form.elements.email.value.trim(),password:form.elements.password.value});
    form.elements.password.value='';
    if(error||!data?.session||!data?.user)throw new Error('Sign-in failed.');
    signedIn=true;userId=data.user.id;
    if(!trustedAdmin(data.user))throw new Error('Access denied.');
    const state=await mfaState(supabase);
    if(state.mode==='verified')return await openDashboard(true);
    if(state.mode==='unsupported')throw new Error('A supported authenticator is required.');
    if(state.mode==='setup'){
      const profile=await getProfile(userId);
      if(profile.role!=='admin'||profile.status!=='active')throw new Error('Access denied.');
    }
    form.hidden=true;panel.hidden=false;
    if(state.mode==='setup'){setup.hidden=false;challenge.hidden=true;$('mfaEnroll').focus();}
    else showChallenge(state.factors);
    mfaStatus.textContent=state.mode==='setup'?'Set up an authenticator app before mandatory MFA is activated.':'Enter the code from your registered authenticator.';
  }catch{
    const ok=await closeSession();if(ok)status.textContent='Unable to open the dashboard. Check your credentials and administrator access.';
  }finally{button.disabled=!supabase;}
};
$('mfaEnroll').onclick=()=>run(async()=>{
  await currentAdmin();
  if((await mfaState(supabase)).mode!=='setup')throw new Error('Authenticator state changed. Sign out and sign in again.');
  const {data,error}=await supabase.auth.mfa.enroll({factorType:'totp',friendlyName:'Acorn & Shine administrator'});
  if(error||!data?.id||!data?.totp?.secret)throw new Error('Authenticator setup is unavailable. Check the Supabase MFA settings.');
  showChallenge([{id:data.id,friendly_name:'New authenticator'}]);
  secret.textContent=data.totp.secret;
  $('mfaSecretHelp').hidden=false;
  mfaStatus.textContent='Add this private setup key to your authenticator app, then enter its current code.';
});
$('mfaContinue').onclick=()=>run(()=>openDashboard(false));
$('mfaVerify').onclick=()=>run(async()=>{
  await currentAdmin();await verifyTotp(supabase,factorId,code.value.trim());
  secret.textContent='';$('mfaSecretHelp').hidden=true;code.value='';
  await openDashboard(true);
});
$('mfaCancel').onclick=()=>run(async()=>{if(await closeSession())$('mfaSecretHelp').hidden=true;});
code.addEventListener('keydown',event=>{if(event.key==='Enter'){event.preventDefault();$('mfaVerify').click();}});
window.addEventListener('pagehide',()=>{secret.textContent='';code.value='';});
form.dataset.authReady='true';button.disabled=!supabase;
status.textContent=supabase?'':'Account service is unavailable. Please try again later.';
