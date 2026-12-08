import fs from 'fs';

const html = fs.readFileSync('raw.html', 'utf-8');

// Find all style tags
const styleTags = [...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/gi)].map(m => m[1]);
console.log('Total style tags:', styleTags.length);

const urlsInStyles = new Set();
for (const s of styleTags) {
  const matches = [...s.matchAll(/url\(\s*(?:['"]|&quot;)?([^"')]+)(?:['"]|&quot;)?\s*\)/gi)].map(m => m[1]);
  matches.forEach(u => urlsInStyles.add(u));
}

console.log('URLs in style tags:');
urlsInStyles.forEach(u => console.log('  ', u));
