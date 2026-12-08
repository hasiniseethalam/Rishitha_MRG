import fs from 'fs';

const css = fs.readFileSync('assets/css/style_min.css', 'utf-8');
const idx = css.indexOf("font-family:'Poppins'");
console.log(JSON.stringify(css.slice(idx - 20, idx + 600)));
