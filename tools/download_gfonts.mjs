import fs from 'fs';
import path from 'path';

const cssPath = 'assets/css/css2.css';
if (!fs.existsSync(cssPath)) {
  console.log('No css2.css');
  process.exit(0);
}

let css = fs.readFileSync(cssPath, 'utf-8');
const fontUrls = JSON.parse(fs.readFileSync('google_font_urls.json', 'utf-8'));

fs.mkdirSync('assets/fonts', { recursive: true });

console.log(`Downloading ${fontUrls.length} Google font files...`);

for (let i = 0; i < fontUrls.length; i++) {
  const u = fontUrls[i];
  const urlObj = new URL(u);
  const base = path.basename(urlObj.pathname);
  const localRel = `assets/fonts/gfont_${i}_${base}`;
  
  if (!fs.existsSync(localRel)) {
    try {
      const res = await fetch(u);
      if (res.ok) {
        const buf = Buffer.from(await res.arrayBuffer());
        fs.writeFileSync(localRel, buf);
      }
    } catch (e) {
      console.error(`Failed font ${u}: ${e.message}`);
    }
  }

  // In css2.css (located at assets/css/css2.css), relative path to assets/fonts is ../fonts/...
  css = css.replaceAll(u, `../fonts/gfont_${i}_${base}`);
}

fs.writeFileSync(cssPath, css, 'utf-8');
console.log('css2.css updated with local fonts.');
