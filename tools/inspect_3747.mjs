import fs from 'fs';

const html = fs.readFileSync('index.html', 'utf-8');
const lines = html.split('\n');
console.log(lines.slice(3735, 3755).join('\n'));
