import fs from 'fs';

const html = fs.readFileSync('raw.html', 'utf-8');

const headerMatch = html.match(/<header[^>]*>([\s\S]*?)<\/header>/i);
if (headerMatch) {
  console.log('--- HEADER ---', headerMatch[0].length);
  console.log(headerMatch[0].slice(0, 500));
} else {
  console.log('No <header> found');
}

const footerMatch = html.match(/<footer[^>]*>([\s\S]*?)<\/footer>/i);
if (footerMatch) {
  console.log('--- FOOTER ---', footerMatch[0].length);
  console.log(footerMatch[0].slice(0, 500));
} else {
  console.log('No <footer> found');
}
