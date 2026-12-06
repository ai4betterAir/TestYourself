import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
const code = await readFile(new URL('../js/account-role.js', import.meta.url), 'utf8');
const {resolveAccountRole,displayName,dashboardFor} = await import('data:text/javascript;base64,'+Buffer.from(code).toString('base64'));
const u = (role, metadata={}) => ({id:'test',app_metadata:{role},user_metadata:metadata});
const p = (role,status='active',id='test') => ({id,role,status});
for (const role of ['student','teacher','parent']) assert.equal(resolveAccountRole(u(undefined),p(role)),role);
for (const claim of ['admin','masteradmin']) {
  assert.equal(resolveAccountRole(u(claim),p('admin')),'admin');
  for(const role of ['student','teacher','parent']) assert.equal(resolveAccountRole(u(claim),p(role)),null);
  assert.equal(resolveAccountRole(u(claim),p('admin','suspended')),null);
}
assert.equal(resolveAccountRole(u(undefined,{role:'admin'}),p('student')),'student');
assert.equal(resolveAccountRole(u(undefined,{role:'admin'}),p('admin')),null);
assert.equal(resolveAccountRole(u('admin'),p('admin','active','other')),null);
assert.equal(resolveAccountRole(u(undefined),p('student','suspended')),null);
assert.equal(resolveAccountRole(u(undefined),p('teacher','pending')),'teacher');
assert.equal(resolveAccountRole(u(undefined),null),null);
assert.equal(resolveAccountRole(null,p('admin')),null);
assert.equal(displayName({full_name:'  Example Name  '}),'Example Name');
assert.equal(displayName({email:'private@example.test'}),'My account');
assert.equal(dashboardFor('admin'),'masteradmin.html');
assert.equal(dashboardFor('parent'),'dashboard.html');
assert.equal(dashboardFor(null),null);
console.log('Account role regression checks passed.');
