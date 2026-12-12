// Staged Master Admin MFA. No secret is stored or logged by this module.
export const trustedAdmin = user => ['admin','masteradmin'].includes(user?.app_metadata?.role);
export async function mfaState(client){
  const result=await client.auth.mfa.getAuthenticatorAssuranceLevel();
  if(result.error||!result.data)throw new Error('Could not verify authentication assurance.');
  const factors=await client.auth.mfa.listFactors();
  if(factors.error||!factors.data||!Array.isArray(factors.data.all))throw new Error('Could not verify authenticator factors.');
  const verified=factors.data.all.filter(f=>f.status==='verified');
  const totp=verified.filter(f=>f.factor_type==='totp');
  if(result.data.currentLevel==='aal2'&&totp.length)return {mode:'verified',factors:totp};
  if(totp.length)return {mode:'challenge',factors:totp};
  if(verified.length||result.data.nextLevel==='aal2')return {mode:'unsupported',factors:[]};
  return {mode:'setup',factors:[]};
}
export async function verifyTotp(client,factorId,code){
  if(!factorId||!/^\d{6}$/.test(code))throw new Error('Enter the six-digit code from your authenticator.');
  const challenge=await client.auth.mfa.challenge({factorId});
  if(challenge.error||!challenge.data?.id)throw new Error('Could not start verification. Please try again.');
  const result=await client.auth.mfa.verify({factorId,challengeId:challenge.data.id,code});
  if(result.error)throw new Error('Code verification failed. Check the current code and try again.');
  const state=await mfaState(client);
  if(state.mode!=='verified')throw new Error('Multi-factor authentication could not be confirmed.');
  return state;
}
