import fs from 'fs';

const html = fs.readFileSync('raw.html', 'utf-8');

console.log('HTML size:', html.length);

// Check if there is #page, header, main, footer
const bodyMatch = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
if (bodyMatch) {
  const bodyContent = bodyMatch[1];
  console.log('Body length:', bodyContent.length);

  // Check top-level children of body or #page
  const idMatches = [...bodyContent.matchAll(/id=["']([^"']+)["']/gi)].map(m => m[1]);
  console.log('Key IDs in body:', [...new Set(idMatches)].slice(0, 25));
}
