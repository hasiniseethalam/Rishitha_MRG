import fs from 'fs';

const html = fs.readFileSync('index.html', 'utf-8');
const match = html.match(/<div[^>]*im-guest-rsvp__done[\s\S]*?<\/div>\s*<\/div>/i);
if (match) {
  console.log('Found .im-guest-rsvp__done:');
  console.log(match[0].slice(0, 1000));
} else {
  console.log('NOT found');
}
