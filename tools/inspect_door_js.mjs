import fs from 'fs';

console.log('--- door-reveal.js ---');
console.log(fs.readFileSync('assets/js/door-reveal.js', 'utf-8').slice(0, 1000));
