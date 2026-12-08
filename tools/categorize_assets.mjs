import fs from 'fs';
import path from 'path';

const baseDir = path.resolve('c:/Users/Admin/Downloads/MRG WEB/marriage project 5/marriage project 5');
const mapping = JSON.parse(fs.readFileSync(path.join(baseDir, 'tools/url_mapping.json'), 'utf-8'));

const categories = {
  media: [],
  images: [],
  fonts: [],
  js: [],
  css: [],
  other: []
};

for (const [url, localPath] of Object.entries(mapping)) {
  if (localPath.includes('assets/media')) categories.media.push({ url, localPath });
  else if (localPath.includes('assets/images')) categories.images.push({ url, localPath });
  else if (localPath.includes('assets/fonts')) categories.fonts.push({ url, localPath });
  else if (localPath.includes('assets/js')) categories.js.push({ url, localPath });
  else if (localPath.includes('assets/css')) categories.css.push({ url, localPath });
  else categories.other.push({ url, localPath });
}

console.log('=== SUMMARY OF CLONED ASSETS ===');
console.log('Media files:', categories.media.length);
categories.media.forEach(i => console.log('  ', i.localPath, '<-', i.url));

console.log('\nImages count:', categories.images.length);
categories.images.forEach(i => console.log('  ', i.localPath, '<-', i.url));

console.log('\nJavaScript count:', categories.js.length);
categories.js.forEach(i => console.log('  ', i.localPath, '<-', i.url));

console.log('\nCSS count:', categories.css.length);
categories.css.forEach(i => console.log('  ', i.localPath, '<-', i.url));

console.log('\nFonts count:', categories.fonts.length);
console.log('Sample font origins:', categories.fonts.slice(0, 5).map(f => f.url));
