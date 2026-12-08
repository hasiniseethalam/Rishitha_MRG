import fs from 'fs';
import path from 'path';

let html = fs.readFileSync('raw.html', 'utf-8');
const mapping = JSON.parse(fs.readFileSync('url_mapping.json', 'utf-8'));

// 1. Remove tracking scripts and unnecessary store scripts
const unwantedPatterns = [
  /<script[^>]*facebook-for-woocommerce[^>]*><\/script>/gi,
  /<script[^>]*facebook-signals[^>]*><\/script>/gi,
  /<script[^>]*pixel-events[^>]*><\/script>/gi,
  /<script[^>]*woocommerce-google-adwords-conversion-tracking-tag[^>]*><\/script>/gi,
  /<script[^>]*sourcebuster[^>]*><\/script>/gi,
  /<script[^>]*order-attribution[^>]*><\/script>/gi,
  /<script[^>]*clientParamBuilder[^>]*><\/script>/gi,
  /<noscript><img[^>]*facebook\.com\/tr[^>]*><\/noscript>/gi,
  /<script type="speculationrules">[\s\S]*?<\/script>/gi,
  /<link[^>]+rel=["'](?:dns-prefetch|preconnect)["'][^>]*>/gi,
  /<link[^>]+rel=["'](?:alternate|EditURI|wlwmanifest)["'][^>]*>/gi,
  /<link[^>]+rel=["']shortlink["'][^>]*>/gi,
  /<link[^>]+rel=["']https:\/\/api\.w\.org\/["'][^>]*>/gi
];

for (const p of unwantedPatterns) {
  html = html.replace(p, '');
}

// 2. Normalize and replace URLs in HTML
const sortedKeys = Object.keys(mapping).sort((a, b) => b.length - a.length);

for (const key of sortedKeys) {
  let localPath = mapping[key].replace(/\\/g, '/');

  html = html.replaceAll(key, localPath);

  const encodedKey1 = key.replace(/&/g, '&#038;');
  html = html.replaceAll(encodedKey1, localPath);

  const encodedKey2 = key.replace(/&/g, '&amp;');
  html = html.replaceAll(encodedKey2, localPath);

  html = html.replaceAll(`&quot;${key}&quot;`, `&quot;${localPath}&quot;`);
}

// 3. Fix hooks.min.js
html = html.replaceAll('https://myinvitations.io/wp-includes/js/dist/hooks.min.js?ver=f0f188028580e8dc1255', 'assets/js/hooks_min.js');
html = html.replaceAll('https://myinvitations.io/wp-includes/js/dist/hooks.min.js', 'assets/js/hooks_min.js');

// 4. Specifically fix Google Fonts stylesheet link
html = html.replace(
  /<link[^>]+href=["'][^"']*fonts\.googleapis\.com\/css2[^"']*["'][^>]*>/gi,
  '<link rel="stylesheet" id="invitation-management-google-fonts-css" href="assets/css/css2.css" media="all" />'
);

// 5. Fix any unescaped quotes in url(&quot;assets/...&quot;)
html = html.replace(/url\(&quot;(assets\/[^&]+)&quot;\)/g, 'url("$1")');
html = html.replace(/url\(&quot;(assets\/[^\)]+)&quot;\)/g, 'url("$1")');

// 6. Ensure Leaflet images in guest-rsvp-map are resolved
html = html.replace(/https:\/\/unpkg\.com\//g, 'assets/media/');

// 7. Inject dummy ajax handler to prevent network errors for any leftover plugin scripts, and add local interactive RSVP handling
const interactiveHelperScript = `
<script>
// Mock WordPress ajax and local storage for RSVP
window.wp = window.wp || {};
window.ajaxurl = '/mock-ajax';

document.addEventListener('DOMContentLoaded', function() {
  console.log('Mangalyam wedding invitation loaded successfully.');

  // Handle RSVP submission locally
  const rsvpForm = document.querySelector('.im-guest-rsvp__form, form.im-rsvp-form');
  if (rsvpForm) {
    rsvpForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const submitBtn = rsvpForm.querySelector('button[type="submit"]');
      const originalText = submitBtn ? submitBtn.innerText : 'Submit';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerText = 'Submitting...';
      }

      // Collect values
      const nameInput = rsvpForm.querySelector('input[name*="name"], input[type="text"]');
      const guestName = nameInput && nameInput.value ? nameInput.value.trim() : 'Guest';

      setTimeout(function() {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerText = originalText;
        }

        let msg = rsvpForm.querySelector('.im-guest-rsvp__status, .im-rsvp-success-message');
        if (!msg) {
          msg = document.createElement('div');
          msg.className = 'im-guest-rsvp__status';
          msg.style.cssText = 'margin-top:20px;padding:16px 20px;background:rgba(212,175,55,0.15);border:1px solid #d4af37;color:#fff;border-radius:12px;font-size:16px;text-align:center;box-shadow:0 8px 24px rgba(0,0,0,0.2);backdrop-filter:blur(10px);animation:fadeIn 0.5s ease;';
          rsvpForm.appendChild(msg);
        }
        msg.innerHTML = '✨ <strong>Thank you, ' + guestName + '!</strong><br>Your RSVP has been confirmed. We warmly look forward to celebrating our wedding with you!';
        rsvpForm.reset();
      }, 600);
    });
  }

  // Ensure Audio plays on first interaction if blocked by autoplay policy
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

html = html.replace('</body>', `${interactiveHelperScript}\n</body>`);

fs.writeFileSync('index.html', html, 'utf-8');
console.log('Successfully rebuilt index.html');
