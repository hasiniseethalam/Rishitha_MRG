import fs from 'fs';

const html = fs.readFileSync('raw.html', 'utf-8');

const styleAttrMatches = [...html.matchAll(/\bstyle=["']([^"']*)["']/gi)].map(m => m[1]);
const urlsInAttr = new Set();
for (const s of styleAttrMatches) {
  const matches = [...s.matchAll(/url\(\s*(?:['"]|&quot;)?([^"')]+)(?:['"]|&quot;)?\s*\)/gi)].map(m => m[1]);
  matches.forEach(u => urlsInAttr.add(u));
}

console.log('URLs in style attributes:', urlsInAttr.size);
urlsInAttr.forEach(u => console.log('  ', u));
