import fs from 'fs';
import path from 'path';

const cssDir = 'assets/css';
const files = fs.readdirSync(cssDir).filter(f => f.endsWith('.css'));

for (const f of files) {
  const filePath = path.join(cssDir, f);
  let css = fs.readFileSync(filePath, 'utf-8');
  const urls = [...css.matchAll(/url\(\s*(?:['"])?([^"')]+)(?:['"])?\s*\)/gi)].map(m => m[1]);
  const external = urls.filter(u => u.startsWith('http://') || u.startsWith('https://') || u.startsWith('//'));
  if (external.length > 0) {
    console.log(`${f} has ${external.length} external URLs:`);
    external.slice(0, 5).forEach(u => console.log('  ', u));
  } else {
    console.log(`${f} is 100% local! (${urls.length} local urls)`);
  }
}
