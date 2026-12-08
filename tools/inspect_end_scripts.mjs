import fs from 'fs';

const html = fs.readFileSync('index.html', 'utf-8');
const lines = html.split('\n');
console.log('Total lines:', lines.length);
console.log('Lines 6550+:');
console.log(lines.slice(6550).join('\n'));
