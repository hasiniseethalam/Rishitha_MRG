import fs from 'fs';
import path from 'path';

const cssDir = path.resolve('c:/Users/Admin/Downloads/MRG WEB/marriage project 5/marriage project 5/assets/css');
const files = fs.readdirSync(cssDir).filter(f => f.endsWith('.css'));

let totalMissing = 0;
for (const file of files) {
  const css = fs.readFileSync(path.join(cssDir, file), 'utf-8');
  const urlRegex = /url\((?:["']?)([^"')]+)(?:["']?)\)/gi;
  let match;
  while ((match = urlRegex.exec(css)) !== null) {
    let u = match[1].trim();
    if (u.startsWith('data:') || u.startsWith('#')) continue;
    if (u.startsWith('http://') || u.startsWith('https://')) {
      console.log(`[EXTERNAL URL in ${file}] ${u}`);
      continue;
    }
    const clean = u.split('?')[0].split('#')[0];
    const resolvedPath = path.resolve(cssDir, clean);
    if (!fs.existsSync(resolvedPath)) {
      console.log(`[MISSING FILE in ${file}] ${u} -> ${resolvedPath}`);
      totalMissing++;
    }
  }
}
console.log('Finished checking CSS URLs. Total missing:', totalMissing);
