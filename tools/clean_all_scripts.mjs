import fs from 'fs';
import path from 'path';

const baseDir = path.resolve('c:/Users/Admin/Downloads/MRG WEB/marriage project 5/marriage project 5');
let html = fs.readFileSync(path.join(baseDir, 'index.html'), 'utf-8');

// 1. Remove Facebook integration block
const fbStart = html.indexOf('<!-- WooCommerce Facebook Integration Begin -->');
const fbEnd = html.indexOf('<!-- WooCommerce Facebook Integration End -->');
if (fbStart !== -1 && fbEnd !== -1) {
  html = html.slice(0, fbStart) + html.slice(fbEnd + '<!-- WooCommerce Facebook Integration End -->'.length);
  console.log('Removed Facebook integration block.');
}

// 2. Remove WooCommerce / store scripts at the bottom
const scriptsToRemove = [
  /<script id="wc-facebook-signals-js-extra">[\s\S]*?<\/script>/gi,
  /<script id="mal-forms-js-extra">[\s\S]*?<\/script>/gi,
  /<script[^>]*src="assets\/js\/mal-forms\.js"><\/script>/gi,
  /<script id="mal-otp-js-extra">[\s\S]*?<\/script>/gi,
  /<script[^>]*src="assets\/js\/mal-otp\.js"><\/script>/gi,
  /<script[^>]*src="assets\/js\/mal-modal\.js"><\/script>/gi,
  /<script id="myio-smart-search-js-extra">[\s\S]*?<\/script>/gi,
  /<script[^>]*src="assets\/js\/smart-search_min\.js"><\/script>/gi,
  /<script[^>]*src="assets\/js\/navigation\.js"><\/script>/gi,
  /<script id="ipw-button-list-js-js-extra">[\s\S]*?<\/script>/gi,
  /<script[^>]*src="assets\/js\/button-list\.js"><\/script>/gi,
  /<script id="wc-order-attribution-js-extra">[\s\S]*?<\/script>/gi,
  /<script id="wc-facebook-pixel-events-js-extra">[\s\S]*?<\/script>/gi,
  /<script id="facebook-capi-param-builder-js-after">[\s\S]*?<\/script>/gi,
  /<script id="myio-edit-cta">[\s\S]*?<\/script>/gi
];

for (const pat of scriptsToRemove) {
  html = html.replace(pat, '');
}
console.log('Removed WooCommerce store & tracking scripts.');

// 3. Clean up the bottom helper script to avoid conflicting RSVP handlers
const cleanBottomScript = `
<script>
document.addEventListener('DOMContentLoaded', function() {
  console.log('Mangalyam wedding invitation loaded successfully.');

  // Un-mute / play music upon first user interaction (browser autoplay policy compliance)
  const audio = document.querySelector('.im-music-toggle__audio');
  const musicToggle = document.querySelector('.im-music-toggle');
  if (audio && musicToggle) {
    function unlockAudio() {
      if (audio.paused) {
        audio.play().then(function() {
          musicToggle.classList.add('im-music-toggle--playing');
        }).catch(function() {});
      }
      document.removeEventListener('click', unlockAudio);
      document.removeEventListener('touchstart', unlockAudio);
    }
    document.addEventListener('click', unlockAudio, { once: true });
    document.addEventListener('touchstart', unlockAudio, { once: true });
  }
});
</script>
`;

// Replace existing injected script if present
html = html.replace(/<script>\s*\/\/ Mock WordPress ajax[\s\S]*?<\/script>/i, cleanBottomScript);

fs.writeFileSync(path.join(baseDir, 'index.html'), html, 'utf-8');
console.log('Successfully cleaned index.html!');
