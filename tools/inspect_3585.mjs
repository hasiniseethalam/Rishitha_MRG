import fs from 'fs';

const html = fs.readFileSync('index.html', 'utf-8');
const lines = html.split('\n');
console.log('--- Lines 3570 - 3600 ---');
console.log(lines.slice(3570, 3600).join('\n'));
