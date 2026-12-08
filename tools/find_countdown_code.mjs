import fs from 'fs';

const files = fs.readdirSync('assets/js').filter(f => f.endsWith('.js'));
for (const f of files) {
  const code = fs.readFileSync(`assets/js/${f}`, 'utf-8');
  if (code.includes('data-countdown') || code.includes('countdown-days') || code.includes('door-pull-handle') || code.includes('im-door-card__card')) {
    console.log(`Found in: ${f}`);
  }
}
