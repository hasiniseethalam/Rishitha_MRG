import fs from 'fs';

const html = fs.readFileSync('raw.html', 'utf-8');
const footerEnd = html.indexOf('</footer>');
if (footerEnd !== -1) {
  const afterFooter = html.slice(footerEnd + 9);
  console.log('After footer length:', afterFooter.length);
  // Find scripts or tags
  const tags = [...afterFooter.matchAll(/<([a-z0-9_-]+)[^>]*>/gi)].map(m => m[0]);
  console.log('Tags after footer:', tags.length);
  tags.slice(0, 30).forEach(t => console.log(' ', t.slice(0, 100)));
}
