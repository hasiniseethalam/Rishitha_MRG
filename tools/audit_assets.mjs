import fs from 'fs';
import path from 'path';

const baseDir = path.resolve('c:/Users/Admin/Downloads/MRG WEB/marriage project 5/marriage project 5');
const html = fs.readFileSync(path.join(baseDir, 'index.html'), 'utf-8');

const regex = /(?:src|href|poster|data-src)=["']([^"']+)["']|url\((?:["']?)([^"')]+)(?:["']?)\)/gi;
let match;
const missing = new Set();
const found = new Set();
const external = new Set();

while ((match = regex.exec(html)) !== null) {
  let u = match[1] || match[2];
  if (!u || u.startsWith('#') || u.startsWith('data:') || u.startsWith('javascript:')) continue;
  if (u.startsWith('http://') || u.startsWith('https://') || u.startsWith('//')) {
    external.add(u);
    continue;
  }
  let cleanPath = u.split('?')[0].split('#')[0];
  if (cleanPath.startsWith('/')) cleanPath = '.' + cleanPath;
  const fullPath = path.resolve(baseDir, cleanPath);
  if (!fs.existsSync(fullPath)) {
    missing.add(`${u} -> ${fullPath}`);
  } else {
    found.add(u);
  }
}

console.log('Total local references found:', found.size);
console.log('Missing local references count:', missing.size);
if (missing.size > 0) {
  console.log('MISSING FILES:');
  for (const m of missing) console.log('  ', m);
}
console.log('\nExternal references count:', external.size);
for (const e of external) console.log('  EXT:', e);
