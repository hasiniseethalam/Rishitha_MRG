import fs from 'fs';

const baseDir = 'c:/Users/Admin/Downloads/MRG WEB/marriage project 5/marriage project 5';
const html = fs.readFileSync(`${baseDir}/index.html`, 'utf-8');

const lines = html.split('\n');
lines.forEach((l, idx) => {
  if (l.includes('no-repeat')) {
    // Check if background: url(...) or background-image: ...
    const match = l.match(/(?:background|mask|image)[^;"]*no-repeat[^;"]*/i);
    if (match) {
      console.log(`Line ${idx+1}: ${match[0]}`);
    }
  }
});
