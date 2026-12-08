import fs from 'fs';

const html = fs.readFileSync('index.html', 'utf-8');
const lines = html.split('\n');

console.log('--- Lines 200 - 225 ---');
console.log(lines.slice(200, 225).join('\n'));

console.log('\n--- Lines 3740 - 3755 ---');
console.log(lines.slice(3740, 3755).join('\n'));
