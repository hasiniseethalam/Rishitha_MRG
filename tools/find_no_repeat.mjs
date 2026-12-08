import fs from 'fs';

const baseDir = 'c:/Users/Admin/Downloads/MRG WEB/marriage project 5/marriage project 5';
const html = fs.readFileSync(`${baseDir}/index.html`, 'utf-8');

const regex = /url\([^)]*no-repeat[^)]*\)/gi;
let m;
console.log('Matches in index.html:');
while ((m = regex.exec(html)) !== null) {
  console.log('Found:', m[0]);
}

// Check CSS files
const cssFiles = fs.readdirSync(`${baseDir}/assets/css`).filter(f => f.endsWith('.css'));
for (const f of cssFiles) {
  const css = fs.readFileSync(`${baseDir}/assets/css/${f}`, 'utf-8');
  while ((m = regex.exec(css)) !== null) {
    console.log(`Found in ${f}:`, m[0]);
  }
}
