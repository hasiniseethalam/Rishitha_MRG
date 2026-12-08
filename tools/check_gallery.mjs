import fs from 'fs';

const code = fs.readFileSync('assets/js/gallery-coverflow.js', 'utf-8');
console.log('gallery-coverflow.js size:', code.length);
console.log(code.slice(0, 1000));
