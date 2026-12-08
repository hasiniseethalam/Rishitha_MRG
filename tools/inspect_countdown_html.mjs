import fs from 'fs';

const html = fs.readFileSync('index.html', 'utf-8');

const matches = [...html.matchAll(/(<[^>]+class=["'][^"']*(?:im-door|im-countdown|countdown)[^"']*["'][^>]*>)/gi)].map(m => m[0]);
console.log('Countdown / door elements found:', matches.length);
matches.forEach(m => console.log(' ', m));

const doorSection = html.match(/<div[^>]*class=["'][^"']*im-door-card[^"']*["'][\s\S]*?<\/div>\s*<\/div>\s*<\/div>/i);
if (doorSection) {
  console.log('\n--- Door section preview (first 1000 chars) ---');
  console.log(doorSection[0].slice(0, 1000));
}
