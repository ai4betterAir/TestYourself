/* Synthetic browser authentication tests. All Supabase calls are intercepted; no real users or emails. */
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
const require = createRequire(import.meta.url);
const { chromium, firefox, webkit } = require('playwright');
const engine = process.env.TEST_BROWSER || 'chromium';
const browserType = {chromium,firefox,webkit}[engine];
if (!browserType) throw new Error('Unsupported test browser: '+engine);
const guards = await import('data:text/javascript;base64,' + Buffer.from(readFileSync(new URL('../js/auth-guards.js', import.meta.url))).toString('base64'));
for (const value of [null,'https://example.invalid','//example.invalid','../dashboard.html','javascript:alert(1)','dashboard.html#x','unknown.html']) assert.equal(guards.safeNext(value),'dashboard.html');
assert.equal(guards.safeNext('student-practice.html?id=123&demo=student'),'student-practice.html?id=123');
for (const game of ['play-and-learn.html?year=3&game=pizza','feed-the-squirrel.html?year=K']) {
  assert.equal(guards.safeNext(game+'&next=ignored&preview=1'),game);
}
assert.equal(guards.safeNext('masteradmin.html?preview=1'),'masteradmin.html');
assert.equal(guards.recoveryState(null,'SIGNED_IN',{user:{id:'a'}}),null);
assert.equal(guards.recoveryState(null,'INITIAL_SESSION',{user:{id:'a'}}),null);
assert.equal(guards.recoveryState(null,'PASSWORD_RECOVERY',{user:{id:'a'}},true),null);
assert.equal(guards.recoveryState(null,'PASSWORD_RECOVERY',{user:{id:'a'}}),'a');
assert.equal(guards.recoveryState('a','SIGNED_IN',{user:{id:'b'}}),null);
assert.equal(guards.recoveryState('a','SIGNED_OUT',null),null);

const base = process.env.SKILLUP_TEST_URL || 'http://127.0.0.1:4173';
const origin = new URL(base).origin;
const browser = await browserType.launch({headless:true});
const mock = `
const calls = window.authCalls = [];
const adminScenario=window.authScenario.startsWith('admin-');
const user = {id:'synthetic-user',app_metadata:{role:adminScenario?'admin':'student'}};
let aal=window.authScenario==='admin-verified'?'aal2':'aal1';
let factorVerified=['admin-challenge','admin-verified'].includes(window.authScenario);
let factorCreated=false;
const session = {user};
let listener;
let currentUser = user;
window.emitAuth = (event, id='synthetic-user') => {
  currentUser = id ? {...user,id} : null;
  listener?.(event,currentUser ? {user:currentUser} : null);
};
const failure = () => ({error:{code:'invalid_credentials',message:'invalid login credentials'}});
export const isSupabaseConfigured = true;
export const showSetupNotice = () => {};
export const friendlyError = e => e?.message || 'Error';
export const getProfile = async () => ({role:adminScenario?'admin':'student',status:'active'});
export const supabase = {rpc:async()=>({data:'admin',error:null}),auth:{
  mfa:{
    getAuthenticatorAssuranceLevel:async()=>({data:{currentLevel:aal,nextLevel:factorVerified?'aal2':'aal1'},error:null}),
    listFactors:async()=>({data:{all:factorVerified||factorCreated?[{id:'synthetic-factor',factor_type:'totp',status:factorVerified?'verified':'unverified',friendly_name:'Synthetic authenticator'}]:[]},error:null}),
    enroll:async()=>{factorCreated=true;calls.push(['enroll']);return {data:{id:'synthetic-factor',totp:{secret:'SYNTHETIC-TEST-KEY'}},error:null};},
    challenge:async()=>({data:{id:'synthetic-challenge'},error:null}),
    verify:async ({code})=>{if(code!=='123456')return {error:{message:'invalid'}};factorVerified=true;aal='aal2';calls.push(['mfa-verified']);return {data:{},error:null};}
  },
  signInWithPassword: async input => {calls.push(['login',input.email]);return window.authScenario==='invalid' ? failure() : window.authScenario==='rate-limited' ? {error:{status:429,code:'over_request_rate_limit'}} : {data:{user,session},error:null};},
  signUp: async input => {calls.push(['signup',input.options.data.requested_role,input.options.data.education_country,input.options.data.education_state]);return {data:{user:{identities:window.authScenario==='duplicate'?[]:[{}]},session:null},error:null};},
  resetPasswordForEmail: async (email,options) => {calls.push(['forgot',options.redirectTo]);if(window.authScenario==='network')throw new Error('Failed to fetch');return {error:null};},
  onAuthStateChange: callback => {listener=callback;queueMicrotask(()=>callback('INITIAL_SESSION',session));return {data:{subscription:{unsubscribe(){}}}};},
  getUser: async () => ({data:{user:currentUser},error:null}),
  updateUser: async () => {calls.push(['update']);return {error:null};},
  signOut: async (options) => {calls.push([options?.scope==='global'?'logout-global':'logout']);window.emitAuth('SIGNED_OUT',null);return {error:null};}
}};
`;
async function fixture(file, scenario='success', blocked=false) {
  const context = await browser.newContext();
  await context.addInitScript(value => {window.authScenario=value;},scenario);
  await context.route('**/*', async route => {
    const url=new URL(route.request().url());
    if(url.origin!==origin) return route.abort();
    if(url.pathname.endsWith('/js/supabase-client.js')) return blocked ? route.abort() : route.fulfill({contentType:'text/javascript',body:mock});
    return route.continue();
  });
  const page=await context.newPage();
  await page.goto(base+'/'+file,{waitUntil:'load'});
  if(!blocked)await page.waitForFunction(()=>document.querySelector('[data-auth-form]')?.dataset.authReady==='true');
  return {page,context};
}
async function waitText(page, selector, phrase) {
  await page.waitForFunction(({selector,phrase})=>document.querySelector(selector)?.textContent.includes(phrase),{selector,phrase});
}
async function fillLogin(page) {
  await page.locator('#email, input[name=email]').fill('synthetic@example.invalid');
  await page.locator('#password, input[name=password]').fill('Synthetic-Password-123');
}
async function submit(page) {await page.locator('[data-auth-form] button[type=submit]').click();}
try {
  for(const file of ['sign-in.html','sign-up.html','forgot-password.html','reset-password.html','Master.html']){
    const {page,context}=await fixture(file,'success',true);
    assert.equal(await page.locator('[data-auth-form]').getAttribute('method'),'post');
    assert.equal(await page.locator('[data-auth-form] button[type=submit]').isDisabled(),true);
    assert.equal(await page.evaluate(()=>document.querySelector('[data-auth-form]').dispatchEvent(new Event('submit',{cancelable:true,bubbles:true}))),false);
    await context.close();
  }
  {
    const {page,context}=await fixture('sign-in.html','invalid');await fillLogin(page);await submit(page);
    await waitText(page,'#formMessage','Unable to sign in');assert.equal(await page.locator('button[type=submit]').isEnabled(),true);await context.close();
  }
  {
    const {page,context}=await fixture('sign-in.html?next=unknown.html');await fillLogin(page);
    await page.route('**/dashboard.html',route=>route.fulfill({contentType:'text/html',body:'<h1>Synthetic dashboard</h1>'}));
    await Promise.all([page.waitForURL('**/dashboard.html'),submit(page)]);await context.close();
  }
  {
    const {page,context}=await fixture('sign-in.html','rate-limited');await fillLogin(page);await submit(page);
    await waitText(page,'#formMessage','Too many attempts');await submit(page);
    assert.equal((await page.evaluate(()=>window.authCalls)).length,1);await context.close();
  }
  {
    const {page,context}=await fixture('reset-password.html');await page.evaluate(()=>window.emitAuth('PASSWORD_RECOVERY'));
    await page.locator('#password').fill('ShortPass123');await page.locator('#confirmPassword').fill('ShortPass123');
    await page.evaluate(()=>document.querySelector('#resetForm').dispatchEvent(new Event('submit',{bubbles:true,cancelable:true})));
    await waitText(page,'#formMessage','at least 15 characters');assert.deepEqual(await page.evaluate(()=>window.authCalls),[]);
    await context.close();
  }
  // E15: paused student signup must remain blocked even on a forged submit.
  {
    const {page,context}=await fixture('sign-up.html','success');
    assert.equal(await page.locator('#createAccountButton').isDisabled(),true);
    await page.evaluate(()=>{document.querySelector('#signUpForm').dispatchEvent(new Event('submit',{cancelable:true,bubbles:true}));});
    assert.deepEqual(await page.evaluate(()=>window.authCalls),[]);
    await page.locator('input[name=role][value=parent]').check();
    assert.equal(await page.locator('#createAccountButton').isEnabled(),true);
    await page.locator('input[name=role][value=student]').check();
    assert.equal(await page.locator('#createAccountButton').isDisabled(),true);
    await context.close();
  }
  {
    const {page,context}=await fixture('sign-up.html');
    const result=await page.evaluate(async()=>{
      const {applyEducationPathways}=await import('./js/education-pathways.js');
      const a=document.createElement('a');a.href='selective.html';document.body.append(a);
      const b=document.createElement('a');b.href='index.html#grades';document.body.append(b);
      applyEducationPathways({education_country:'BD'});
      const bd=a.hasAttribute('data-education-hidden')&&!b.hasAttribute('data-education-hidden');
      const dynamic=document.createElement('a');dynamic.href='naplan.html';document.body.append(dynamic);
      await new Promise(resolve=>setTimeout(resolve,0));
      const late=dynamic.hasAttribute('data-education-hidden');
      applyEducationPathways({education_country:'AU'});
      const au=!a.hasAttribute('data-education-hidden')&&!dynamic.hasAttribute('data-education-hidden');
      applyEducationPathways({});
      return {bd,late,au,unknown:a.hasAttribute('data-education-hidden')};
    });
    assert.deepEqual(result,{bd:true,late:true,au:true,unknown:true});await context.close();
  }
  for(const scenario of ['success','duplicate']){
    const {page,context}=await fixture('sign-up.html',scenario);
    await page.locator('input[name=role][value=parent]').check();
    await page.locator('#fullName').fill('Synthetic Parent');await fillLogin(page);
    await page.locator('#confirmPassword').fill('Synthetic-Password-123');await page.locator('#terms').check();
    await page.evaluate(()=>document.querySelector('#signUpForm').dispatchEvent(new Event('submit',{cancelable:true,bubbles:true})));
    await waitText(page,'#formMessage','Choose your country');assert.deepEqual(await page.evaluate(()=>window.authCalls),[]);
    const country=scenario==='success'?'AU':'BD';
    await page.locator('#educationCountry').selectOption(country);
    if(country==='AU')await page.locator('#educationCountryState').selectOption('New South Wales');
    else {await page.locator('#educationCountryState').fill('Dhaka');await page.locator('#educationCountry').selectOption('US');await page.locator('#educationCountry').selectOption('BD');assert.equal(await page.locator('#educationCountryState').inputValue(),'');}
    await submit(page);await waitText(page,'#formMessage','If registration can proceed');assert.deepEqual(await page.evaluate(()=>window.authCalls),[['signup','parent',country,country==='AU'?'New South Wales':'']]);await context.close();
  }
  {
    const {page,context}=await fixture('forgot-password.html','network');
    await page.locator('#email').fill('synthetic@example.invalid');await submit(page);await waitText(page,'#formMessage','couldn’t connect');assert.equal(await page.locator('#sendResetButton').isEnabled(),true);await context.close();
  }
  {
    const {page,context}=await fixture('forgot-password.html');await page.locator('#email').fill('synthetic@example.invalid');await submit(page);
    await page.locator('#recoverySuccess').waitFor({state:'visible'});assert.deepEqual(await page.evaluate(()=>window.authCalls),[['forgot','https://acornandshine.com/reset-password.html']]);await context.close();
  }
  {
    const {page,context}=await fixture('reset-password.html');assert.equal(await page.locator('button[type=submit]').isDisabled(),true);
    await page.evaluate(()=>window.emitAuth('PASSWORD_RECOVERY'));assert.equal(await page.locator('button[type=submit]').isEnabled(),true);
    await page.evaluate(()=>window.emitAuth('SIGNED_IN','different-user'));assert.equal(await page.locator('button[type=submit]').isDisabled(),true);await context.close();
  }
  {
    const {page,context}=await fixture('reset-password.html?error_code=otp_expired');assert.equal(await page.locator('button[type=submit]').isDisabled(),true);await context.close();
  }
  {
    const {page,context}=await fixture('reset-password.html');await page.evaluate(()=>window.emitAuth('PASSWORD_RECOVERY'));
    await page.locator('#password').fill('Synthetic-New-Password-123');await page.locator('#confirmPassword').fill('Synthetic-New-Password-123');await submit(page);
    await waitText(page,'#formMessage','Password updated');assert.deepEqual(await page.evaluate(()=>window.authCalls),[['update'],['logout-global']]);await context.close();
  }
  {
    const {page,context}=await fixture('Master.html');await fillLogin(page);await submit(page);
    await waitText(page,'#status','Unable to open');assert.deepEqual(await page.evaluate(()=>window.authCalls),[['login','synthetic@example.invalid'],['logout']]);await context.close();
  }
  // E11.5: test real Master UI with intercepted SDK, never real credentials.
  for(const scenario of ['admin-setup','admin-challenge','admin-verified']){
    const {page,context}=await fixture('Master.html',scenario);
    await page.route('**/masteradmin.html',route=>route.fulfill({contentType:'text/html',body:'<h1>Synthetic admin dashboard</h1>'}));
    await fillLogin(page);
    if(scenario==='admin-verified'){
      await Promise.all([page.waitForURL('**/masteradmin.html'),submit(page)]);
    }else{
      await submit(page);
      await page.locator('#adminMfa').waitFor({state:'visible'});
      if(scenario==='admin-setup'){
        await page.locator('#mfaEnroll').click();
        await page.locator('#mfaSecretHelp').waitFor({state:'visible'});
        assert.equal(await page.locator('#mfaSecret').textContent(),'SYNTHETIC-TEST-KEY');
      }else assert.equal(await page.locator('#mfaContinue').isVisible(),false);
      await page.locator('#mfaCode').fill('999999');
      await page.locator('#mfaVerify').click();
      await waitText(page,'#mfaStatus','Code verification failed');
      assert.ok(page.url().endsWith('Master.html'));
      await page.locator('#mfaCode').fill('123456');
      await Promise.all([page.waitForURL('**/masteradmin.html'),page.locator('#mfaVerify').click()]);
    }
    await context.close();
  }
  {
    const {page,context}=await fixture('Master.html','admin-setup');
    await fillLogin(page);await submit(page);
    await page.locator('#adminMfa').waitFor({state:'visible'});
    await page.locator('#mfaCancel').click();
    await page.locator('#adminLogin').waitFor({state:'visible'});
    assert.deepEqual(await page.evaluate(()=>window.authCalls),[['login','synthetic@example.invalid'],['logout']]);
    await context.close();
  }
  console.log('E11.5 synthetic administrator MFA tests passed.');
  console.log('E10 synthetic authentication tests passed: blocked SDK, redirect validation, sign-in, sign-up, recovery request, recovery state, update/sign-out and admin denial.');
} finally {await browser.close();}
