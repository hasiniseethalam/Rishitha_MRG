import fs from 'fs';
import path from 'path';

const baseDir = path.resolve('c:/Users/Admin/Downloads/MRG WEB/marriage project 5/marriage project 5');

console.log('1. Fixing Poppins fonts in assets/css/style_min.css...');
const cssPath = path.join(baseDir, 'assets/css/style_min.css');
let css = fs.readFileSync(cssPath, 'utf-8');
const poppinsCount = (css.match(/url\(['"]fonts\/Poppins-/g) || []).length;
css = css.replaceAll("url('fonts/Poppins-", "url('../fonts/Poppins-");
css = css.replaceAll('url("fonts/Poppins-', 'url("../fonts/Poppins-');
fs.writeFileSync(cssPath, css, 'utf-8');
console.log(`   Replaced ${poppinsCount} Poppins font URLs with relative path ../fonts/`);

console.log('\n2. Fixing index.html issues...');
let html = fs.readFileSync(path.join(baseDir, 'index.html'), 'utf-8');

// Fix 2a: Unescaped quotes in style attribute for --im-scroll-frame
const badScrollFrame = `--im-scroll-frame:url("assets/images/South-Indian-Wedding-Scroll-Frame.webp")`;
const goodScrollFrame = `--im-scroll-frame:url('assets/images/South-Indian-Wedding-Scroll-Frame.webp')`;
if (html.includes(badScrollFrame)) {
  html = html.replaceAll(badScrollFrame, goodScrollFrame);
  console.log('   Fixed --im-scroll-frame unescaped double quotes');
}

// Fix 2b: Invalid "background: no-repeat;" in media player
const badBgNoRepeat = `margin-left: 4px;\n    background: no-repeat;`;
const goodBgNoRepeat = `margin-left: 4px;\n    background: none;`;
if (html.includes(badBgNoRepeat)) {
  html = html.replaceAll(badBgNoRepeat, goodBgNoRepeat);
  console.log('   Fixed invalid background: no-repeat; in media player CSS');
}

// Fix 2c: Star font local path
html = html.replaceAll(
  'src: url("https://myinvitations.io/wp-content/plugins/woocommerce/assets/fonts/star.eot");',
  ''
);
html = html.replaceAll(
  'src: url("https://myinvitations.io/wp-content/plugins/woocommerce/assets/fonts/star.eot?#iefix") format("embedded-opentype"),',
  'src:'
);
console.log('   Cleaned star font @font-face URLs to local');

// Fix 2d: RSVP Form config
// Change data-is-preview="1" to data-is-preview="0"
html = html.replace('data-is-preview="1"', 'data-is-preview="0"');
html = html.replace('data-ajax-url="https://myinvitations.io/wp-admin/admin-ajax.php"', 'data-ajax-url="/api/rsvp"');
console.log('   Configured RSVP form for live local submission (is-preview=0, ajax-url=/api/rsvp)');

// Fix 2e: Remove marketplace template overlay buttons & menus
// Hide .back-template, .edit-template, #wprmenu_bar, #mg-wprmenu-wrap, #mal-login-modal via clean CSS injection or HTML removal
const cleanStyles = `
<style id="wedding-invitation-cleanups">
/* Hide commercial template marketplace controls from the wedding invitation */
.back-template,
.edit-template,
#wprmenu_bar,
#mg-wprmenu-wrap,
#mal-login-modal,
.im-love-footer__branding,
.wprm-wrapper {
  display: none !important;
}
/* Ensure smooth scrolling and clean wedding presentation */
html {
  scroll-behavior: smooth;
}
</style>
`;

if (!html.includes('id="wedding-invitation-cleanups"')) {
  html = html.replace('</head>', `${cleanStyles}\n</head>`);
  console.log('   Injected cleanup styles to hide marketplace template overlays');
}

// Fix 2f: Neutralize external tracking scripts (Facebook pixel, Pinterest)
// Stub fbq and pintrk so page scripts don't fail, but don't attempt external network connections
const trackingStubs = `
<script id="offline-tracking-stubs">
window.fbq = window.fbq || function() {};
window.fbq.loaded = true;
window.fbq.version = '2.0';
window.fbq.queue = [];
window._fbq = window.fbq;
window.pintrk = window.pintrk || function() {};
window.pintrk.queue = [];
window.pintrk.version = '3.0';
window.FacebookSignals = {
  release: function() { return Promise.resolve({ success: true }); },
  _syncAttributionCookies: function() {},
  _setAttributionCookie: function() {}
};
</script>
`;

if (!html.includes('id="offline-tracking-stubs"')) {
  // Place it right at the start of <head> so it takes precedence over subsequent calls
  html = html.replace('<head>', `<head>\n${trackingStubs}`);
  console.log('   Added non-blocking offline stubs for external trackers');
}

// Remove connect.facebook.net external script tags and Facebook Pixel noscript image
html = html.replace(/<script[^>]*connect\.facebook\.net[^>]*>[\s\S]*?<\/script>/gi, '');
html = html.replace(/<noscript><img[^>]*facebook\.com\/tr[^>]*><\/noscript>/gi, '');
html = html.replace(/<script[^>]*ct\.pinterest\.com[^>]*><\/script>/gi, '');

fs.writeFileSync(path.join(baseDir, 'index.html'), html, 'utf-8');
console.log('   Saved updated index.html');

console.log('\n3. Updating server.js to support RSVP submissions...');
let serverJs = fs.readFileSync(path.join(baseDir, 'server.js'), 'utf-8');

// Check if /api/rsvp or /wp-admin/admin-ajax.php handler is present
if (!serverJs.includes('/api/rsvp')) {
  const rsvpHandler = `
  // Handle RSVP submissions
  if (req.method === 'POST' && (reqPath === '/api/rsvp' || reqPath === '/wp-admin/admin-ajax.php')) {
    let body = '';
    req.on('data', chunk => { body += chunk; });
    req.on('end', () => {
      try {
        let params = {};
        if (req.headers['content-type']?.includes('application/json')) {
          params = JSON.parse(body || '{}');
        } else {
          const parsed = new URLSearchParams(body);
          for (const [k, v] of parsed.entries()) {
            params[k] = v;
          }
        }

        const rsvpsFile = path.join(process.cwd(), 'rsvps.json');
        let rsvps = [];
        if (fs.existsSync(rsvpsFile)) {
          try { rsvps = JSON.parse(fs.readFileSync(rsvpsFile, 'utf-8')); } catch (e) {}
        }

        const submission = {
          id: Date.now(),
          timestamp: new Date().toISOString(),
          attending: params.attending || 'coming',
          guestName: params.guest_name || 'Guest',
          guestMobile: params.guest_mobile || '',
          guestCount: parseInt(params.guest_count, 10) || 1,
          selectedEvents: params.selected_events ? (typeof params.selected_events === 'string' ? JSON.parse(params.selected_events) : params.selected_events) : []
        };

        rsvps.push(submission);
        fs.writeFileSync(rsvpsFile, JSON.stringify(rsvps, null, 2), 'utf-8');
        console.log('RSVP Received from:', submission.guestName, '(' + submission.attending + ', ' + submission.guestCount + ' guests)');

        const responseData = {
          success: true,
          data: {
            status: 'success',
            id: submission.id,
            token: 'rsvp-token-' + submission.id,
            message: 'Your RSVP has been confirmed!'
          }
        };

        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(responseData));
      } catch (err) {
        console.error('Error handling RSVP:', err);
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, data: { message: err.message } }));
      }
    });
    return;
  }
`;

  // Insert before fs.stat(filePath
  serverJs = serverJs.replace('fs.stat(filePath, (err, stats) => {', `${rsvpHandler}\n  fs.stat(filePath, (err, stats) => {`);
  fs.writeFileSync(path.join(baseDir, 'server.js'), serverJs, 'utf-8');
  console.log('   Updated server.js with local RSVP handling and persistent rsvps.json store');
} else {
  console.log('   server.js already handles RSVP submissions');
}

console.log('\nAll fixes applied successfully!');
