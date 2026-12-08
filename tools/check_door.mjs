import fs from 'fs';

const code = fs.readFileSync('assets/js/door-reveal.js', 'utf-8');
console.log('door-reveal.js size:', code.length);
console.log(code.slice(0, 1000));
