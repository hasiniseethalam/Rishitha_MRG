import fs from 'fs';

const html = fs.readFileSync('raw.html', 'utf-8');

const match = html.match(/<section class="im-door-countdown[\s\S]*?<\/section>/i);
if (match) {
  console.log(match[0]);
}
