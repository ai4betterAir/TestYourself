import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const skip = new Set(['node_modules', '.git']);
const errors = [];
const warnings = [];

function walk(directory) {
  return fs.readdirSync(directory, {withFileTypes: true}).flatMap(entry => {
    if (skip.has(entry.name)) return [];
    const target = path.join(directory, entry.name);
    return entry.isDirectory() ? walk(target) : [target];
  });
}

const files = walk(root);
const htmlFiles = files.filter(file => file.endsWith('.html'));
const jsFiles = files.filter(file => file.endsWith('.js') && !file.includes(`${path.sep}scripts${path.sep}`));

// Retain these addresses for old bookmarks. New links should go to the destination.
const bookmarkPages = new Set([
  'maths.html', 'year1-english.html', 'year1-reading.html', 'year1-vocabulary.html',
  'YR5/index.html', 'YR5/fractions.html', 'algebra.html', 'word-problems.html',
  'worksheets.html', 'practice-books.html', 'international-learning.html',
  'assessment-practice.html', 'selective-math.html', 'selective-reading.html',
  'selective-thinking.html', 'parent-dashboard.html', 'teacher-dashboard.html'
]);

for (const file of htmlFiles) {
  const html = fs.readFileSync(file, 'utf8');
  const relative = path.relative(root, file);
  const internalAsset = relative.startsWith(`assets${path.sep}`);
  const nestedExample = relative.startsWith(`YR5${path.sep}`);
  const ids = [...html.matchAll(/\sid=["']([^"']+)["']/g)].map(match => match[1]);
  const duplicates = [...new Set(ids.filter((id, index) => ids.indexOf(id) !== index))];
  if (duplicates.length) errors.push(`${relative}: duplicate id(s): ${duplicates.join(', ')}`);

  for (const match of html.matchAll(/(?:href|src)=["']([^"']+)["']/g)) {
    let url = match[1];
    if (!url || url.startsWith('#') || /^(https?:|mailto:|tel:|data:|javascript:)/.test(url)) continue;
    url = url.split('#')[0].split('?')[0];
    if (!url) continue;
    const target = path.resolve(path.dirname(file), url);
    const targetPage = path.relative(root, target).split(path.sep).join('/');
    if (bookmarkPages.has(targetPage)) errors.push(relative + ': use the direct destination for ' + match[1]);
    if (!fs.existsSync(target)) errors.push(`${relative}: missing local target ${match[1]}`);
  }

  const visibleBrandText = html
    .replaceAll('https://ai4betterair.github.io/TestYourself/', '')
    .replaceAll('https://github.com/ai4betterAir/TestYourself', '');
  if (/TestYourself|Test Yourself/.test(visibleBrandText) && !internalAsset) {
    errors.push(`${relative}: legacy TestYourself branding remains`);
  }

  if (!internalAsset && !nestedExample && !bookmarkPages.has(relative)) {
    if (!/<meta\s+name=["']description["']/i.test(html)) warnings.push(`${relative}: missing meta description`);
    if (!/<link\s+rel=["']icon["']/i.test(html)) warnings.push(`${relative}: missing favicon`);
    if (!/<link\s+rel=["']apple-touch-icon["']/i.test(html)) warnings.push(`${relative}: missing Apple touch icon`);
    if (!/<link\s+rel=["']manifest["']/i.test(html)) warnings.push(`${relative}: missing web manifest`);
    if (!/<meta\s+property=["']og:image["']/i.test(html)) warnings.push(`${relative}: missing social sharing image`);
    if (!/<meta\s+name=["']twitter:card["']/i.test(html)) warnings.push(`${relative}: missing Twitter/X sharing metadata`);
    // Navigation and accessibility can be loaded separately from the account shell.
    if (!/js\/(?:site-shell|mobile-navigation|accessibility-core)\.js/.test(html)) {
      warnings.push(`${relative}: shared accessibility baseline is missing`);
    }
  }
}

const manifest = JSON.parse(fs.readFileSync(path.join(root, 'site.webmanifest'), 'utf8'));
for (const size of ['192x192', '512x512']) {
  const icon = manifest.icons?.find(item => item.sizes === size);
  if (!icon || !fs.existsSync(path.join(root, icon.src))) errors.push(`site.webmanifest: missing ${size} install icon`);
}

const sitemap = fs.readFileSync(path.join(root, 'sitemap.xml'), 'utf8');
// Sitemap is a curated set of canonical public pages, not every HTML route.
const canonicalOrigin = 'https://acornandshine.com';
const locations = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
if (!locations.includes(canonicalOrigin + '/')) errors.push('sitemap.xml: missing canonical homepage');
if (new Set(locations).size !== locations.length) errors.push('sitemap.xml: duplicate locations');
for (const loc of locations) {
  let url;
  try { url = new URL(loc); } catch { errors.push('sitemap.xml: invalid URL ' + loc); continue; }
  if (url.origin !== canonicalOrigin || url.search || url.hash) { errors.push('sitemap.xml: noncanonical URL ' + loc); continue; }
  const file = url.pathname === '/' ? 'index.html' : url.pathname.slice(1);
  if (!/^[a-zA-Z0-9_-]+\.html$/.test(file) || !fs.existsSync(path.join(root,file))) { errors.push('sitemap.xml: missing or unsupported target ' + loc); continue; }
  const html = fs.readFileSync(path.join(root,file),'utf8');
  if (/<meta\s+name=["']robots["']\s+content=["'][^"']*noindex/i.test(html)) errors.push('sitemap.xml: noindex target ' + loc);
}

// E09: the curated public sitemap must have consistent custom-domain metadata.
for (const loc of locations) {
  const filename = loc === canonicalOrigin + '/' ? 'index.html' : loc.slice(canonicalOrigin.length + 1);
  const full = path.join(root, filename);
  if (!fs.existsSync(full)) continue;
  const head = fs.readFileSync(full, 'utf8').split(/<\/head>/i)[0];
  const canonical = [...head.matchAll(/<link\s+rel=["']canonical["']\s+href=["']([^"']+)["']/gi)];
  if (canonical.length !== 1 || canonical[0][1] !== loc) errors.push(filename + ': canonical must match sitemap URL exactly');
  for (const property of ['og:url','og:title','og:description','og:image']) {
    const tags = [...head.matchAll(/<meta\s+property=["']([^"']+)["']\s+content=["']([^"']*)["']/gi)].filter(m => m[1] === property);
    if (tags.length !== 1 || !tags[0][2].trim()) errors.push(filename + ': missing or duplicated ' + property);
    else if (property === 'og:url' && tags[0][2] !== loc) errors.push(filename + ': og:url does not match canonical');
  }
  for (const pattern of [/<meta\s+name=["']description["']\s+content=["'][^"']+/i, /<meta\s+name=["']twitter:card["']/i, /<link\s+rel=["']manifest["']/i, /<link\s+rel=["']icon["']/i, /<link\s+rel=["']apple-touch-icon["']/i]) {
    if (!pattern.test(head)) errors.push(filename + ': incomplete public page metadata');
  }
}
for (const filename of [...bookmarkPages,'dashboard.html','student-practice.html','family-homework.html','leaderboard.html','Master.html','masteradmin.html','sign-in.html','forgot-password.html','reset-password.html','register.html','achievement-certificate.html','practice.html']) {
  const html = fs.readFileSync(path.join(root, filename), 'utf8');
  if (!/<meta\s+name=["']robots["']\s+content=["'][^"']*noindex/i.test(html) || locations.includes(canonicalOrigin + '/' + filename)) errors.push(filename + ': private or utility route must remain excluded from indexing and sitemap');
}

for (const file of jsFiles) {
  const check = spawnSync(process.execPath, ['--check', file], {encoding: 'utf8'});
  if (check.status !== 0) errors.push(`${path.relative(root, file)}: JavaScript syntax error\n${check.stderr}`);
}

console.log(`Checked ${htmlFiles.length} HTML files and ${jsFiles.length} JavaScript files.`);
if (warnings.length) {
  console.log('\nWarnings:');
  warnings.forEach(warning => console.log(` - ${warning}`));
}
if (errors.length) {
  console.error('\nErrors:');
  errors.forEach(error => console.error(` - ${error}`));
  process.exit(1);
}
console.log('\n✓ Links, branding, metadata and JavaScript syntax passed.');
