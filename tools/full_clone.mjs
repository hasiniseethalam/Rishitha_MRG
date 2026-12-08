import fs from 'fs';
import path from 'path';

const rawHtml = fs.readFileSync('raw.html', 'utf-8');

// Target directory structure
// assets/
//   css/
//   js/
//   images/
//   fonts/
//   media/

fs.mkdirSync('assets/css', { recursive: true });
fs.mkdirSync('assets/js', { recursive: true });
fs.mkdirSync('assets/images', { recursive: true });
fs.mkdirSync('assets/fonts', { recursive: true });
fs.mkdirSync('assets/media', { recursive: true });

// Map from original URL (or clean URL) -> local relative path
const urlToLocal = new Map();
const downloadedUrls = new Set();

function cleanUrl(u) {
  if (!u) return '';
  u = u.trim();
  // decode HTML entities
  u = u.replace(/&quot;/g, '').replace(/&#038;/g, '&').replace(/&amp;/g, '&');
  u = u.replace(/^["']|["']$/g, '');
  return u;
}

function getLocalPathForUrl(urlStr) {
  try {
    const parsed = new URL(urlStr, 'https://myinvitations.io/invitation/mangalyam/');
    let pathname = parsed.pathname;
    let ext = path.extname(pathname).toLowerCase();
    let basename = path.basename(pathname, ext);

    // Sanitize basename
    basename = basename.replace(/[^a-zA-Z0-9_-]/g, '_');
    if (!basename) basename = 'file_' + Math.random().toString(36).substring(2, 7);

    if (ext === '.css' || urlStr.includes('fonts.googleapis.com/css')) {
      return `assets/css/${basename}${ext || '.css'}`;
    } else if (ext === '.js') {
      return `assets/js/${basename}.js`;
    } else if (['.woff', '.woff2', '.ttf', '.eot', '.otf'].includes(ext)) {
      return `assets/fonts/${basename}${ext}`;
    } else if (['.mp4', '.webm', '.ogg', '.mp3', '.wav', '.m4a'].includes(ext)) {
      return `assets/media/${basename}${ext}`;
    } else if (['.jpg', '.jpeg', '.png', '.gif', '.svg', '.webp', '.ico'].includes(ext)) {
      return `assets/images/${basename}${ext}`;
    } else {
      // unknown
      return `assets/media/${basename}${ext || '.bin'}`;
    }
  } catch (e) {
    return null;
  }
}

// Collect all URLs from HTML
const urlsToFetch = new Set();

// 1. All src and href in tags
const tagMatches = rawHtml.matchAll(/(?:src|href|poster|data-src)=["']([^"']+)["']/gi);
for (const m of tagMatches) {
  const u = cleanUrl(m[1]);
  if (!u.startsWith('http://') && !u.startsWith('https://') && !u.startsWith('//') && !u.startsWith('/')) continue;
  if (u.includes('wp-json') || u.includes('xmlrpc') || u.includes('/feed/') || u.includes('facebook.com/tr')) continue;
  try {
    const full = new URL(u, 'https://myinvitations.io/invitation/mangalyam/').href;
    urlsToFetch.add(full);
  } catch (e) {}
}

// 2. All url(...) in HTML styles
const styleMatches = rawHtml.matchAll(/url\(\s*(?:&quot;|["'])?([^"')]+)(?:&quot;|["'])?\s*\)/gi);
for (const m of styleMatches) {
  const u = cleanUrl(m[1]);
  if (!u.startsWith('http://') && !u.startsWith('https://') && !u.startsWith('//') && !u.startsWith('/')) continue;
  try {
    const full = new URL(u, 'https://myinvitations.io/invitation/mangalyam/').href;
    urlsToFetch.add(full);
  } catch (e) {}
}

// Also explicitly make sure all key wedding invitation assets are included
const explicitAssets = [
  "https://myinvitations.io/wp-content/themes/my-invitations/fonts/Poppins-Regular.woff2",
  "https://myinvitations.io/wp-content/themes/my-invitations/fonts/Poppins-Medium.woff2",
  "https://myinvitations.io/wp-content/themes/my-invitations/fonts/Poppins-SemiBold.woff2",
  "https://myinvitations.io/wp-content/themes/my-invitations/fonts/Poppins-Bold.woff2",
  "https://myinvitations.io/wp-content/plugins/invitation-management/build/rsvp/guest-rsvp/style-index.css",
  "https://myinvitations.io/wp-content/plugins/wp-responsive-menu/assets/css/wpr-hamburger.css",
  "https://myinvitations.io/wp-content/themes/my-invitations/style.min.css",
  "https://myinvitations.io/wp-content/themes/my-invitations/assets/css/mi-site-custom.min.css",
  "https://myinvitations.io/wp-content/themes/my-invitations/woocommerce.css",
  "https://myinvitations.io/wp-includes/js/jquery/jquery.min.js",
  "https://myinvitations.io/wp-content/plugins/wp-responsive-menu/assets/js/wprmenu.js",
  "https://myinvitations.io/wp-content/plugins/invitation-management/assets/js/frontend.js",
  "https://myinvitations.io/wp-content/plugins/invitation-management/build/frontend/animations.js",
  "https://myinvitations.io/wp-content/plugins/invitation-management/build/frontend/guest-rsvp.js",
  "https://myinvitations.io/wp-content/plugins/invitation-management/build/frontend/guest-rsvp-map.js",
  "https://myinvitations.io/wp-content/plugins/invitation-management/build/frontend/gallery-coverflow.js",
  "https://myinvitations.io/wp-content/plugins/invitation-management/build/frontend/fireworks.js",
  "https://myinvitations.io/wp-content/plugins/invitation-management/build/frontend/door-reveal.js",
  "https://myinvitations.io/wp-content/plugins/invitation-management/build/frontend/music-toggle.js",
  "https://myinvitations.io/wp-content/plugins/invitation-management/build/frontend/hero-video-no-cover.js",
  "https://myinvitations.io/wp-content/uploads/2026/09/midnight-waltz-rosePetal.webp",
  "https://myinvitations.io/wp-content/uploads/2026/10/Mangalyam-Cover-Video.mp4",
  "https://myinvitations.io/wp-content/uploads/2026/10/hero-poster-1.jpg",
  "https://myinvitations.io/wp-content/uploads/2026/10/GOD.webp",
  "https://myinvitations.io/wp-content/uploads/2026/09/groom-photo.webp",
  "https://myinvitations.io/wp-content/uploads/2026/09/bride-photo.webp",
  "https://myinvitations.io/wp-content/uploads/2026/09/gallery4-south.png",
  "https://myinvitations.io/wp-content/uploads/2026/09/gallery3-south.webp",
  "https://myinvitations.io/wp-content/uploads/2026/09/gallery1-south.webp",
  "https://myinvitations.io/wp-content/uploads/2026/09/gallery2-south.webp",
  "https://myinvitations.io/wp-content/uploads/2026/09/south-song.mp3",
  "https://myinvitations.io/wp-content/uploads/2026/10/South-Indian-Wedding-Scroll-Frame.webp",
  "https://myinvitations.io/wp-content/uploads/2026/10/perr-tile-83d714.svg",
  "https://myinvitations.io/wp-content/uploads/2026/11/pillar-left.webp",
  "https://myinvitations.io/wp-content/uploads/2026/11/pillar-right.webp",
  "https://myinvitations.io/wp-content/uploads/2026/10/ganesha.webp",
  "https://myinvitations.io/wp-content/uploads/2026/10/ganesha-bg.webp",
  "https://myinvitations.io/wp-content/uploads/2026/10/lantern.webp",
  "https://myinvitations.io/wp-content/uploads/2026/10/Blush-Floral.webp",
  "https://myinvitations.io/wp-content/uploads/2026/11/Save-the-Date-Wedding-Invitation.webp",
  "https://myinvitations.io/wp-content/uploads/2026/11/tap-to-open.webp",
  "https://myinvitations.io/wp-content/uploads/2026/11/toran-head.webp",
  "https://myinvitations.io/wp-content/uploads/2026/10/Lotus-Mandala.webp",
  "https://myinvitations.io/wp-content/uploads/2026/09/elephants.webp",
  "https://myinvitations.io/wp-content/uploads/2026/11/maroon.webp",
  "https://myinvitations.io/wp-content/uploads/2026/11/img-lantern-1790834817938.webp",
  "https://myinvitations.io/wp-content/uploads/2026/10/Warm-Ivory.webp",
  "https://myinvitations.io/wp-content/uploads/2026/10/Gold-PULL.webp",
  "https://myinvitations.io/wp-content/uploads/2026/11/South-Indian-Wedding-Mandap.webp",
  "https://myinvitations.io/wp-content/uploads/2026/10/Seal-Badge.webp",
  "https://myinvitations.io/wp-content/uploads/2026/11/Palm-Border.webp"
];

for (const u of explicitAssets) {
  urlsToFetch.add(u);
}

console.log(`Total initial URLs to download: ${urlsToFetch.size}`);

async function downloadFile(urlStr) {
  try {
    const localRel = getLocalPathForUrl(urlStr);
    if (!localRel) return null;

    if (fs.existsSync(localRel) && fs.statSync(localRel).size > 0) {
      return localRel;
    }

    console.log(`Downloading: ${urlStr} -> ${localRel}`);
    const res = await fetch(urlStr, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
      }
    });

    if (!res.ok) {
      console.warn(`Failed (${res.status}): ${urlStr}`);
      return null;
    }

    const buffer = Buffer.from(await res.arrayBuffer());
    fs.writeFileSync(localRel, buffer);
    return localRel;
  } catch (e) {
    console.error(`Error downloading ${urlStr}: ${e.message}`);
    return null;
  }
}

// Download assets
const mapping = {};

for (const u of urlsToFetch) {
  // Skip external links that aren't assets (e.g. google maps, google calendar, external homepages)
  if (u.includes('google.com/maps') || u.includes('calendar.google.com') || u === 'https://myinvitations.io/' || u === 'https://myinvitations.io/invitation/mangalyam/') {
    continue;
  }
  const local = await downloadFile(u);
  if (local) {
    mapping[u] = local;
    // Also map without query parameters
    try {
      const uNoQuery = u.split('?')[0];
      mapping[uNoQuery] = local;
    } catch(e) {}
  }
}

// Now scan downloaded CSS files for url(...) declarations (fonts, background images, etc.)
const cssFiles = fs.readdirSync('assets/css').map(f => path.join('assets/css', f));
for (const cssPath of cssFiles) {
  let css = fs.readFileSync(cssPath, 'utf-8');
  let changed = false;

  const matches = [...css.matchAll(/url\(\s*(?:['"])?([^'")]+)(?:['"])?\s*\)/gi)];
  for (const m of matches) {
    const rawAsset = m[1].trim();
    if (rawAsset.startsWith('data:') || rawAsset.startsWith('#')) continue;

    let fullAssetUrl;
    try {
      fullAssetUrl = new URL(rawAsset, 'https://myinvitations.io/wp-content/themes/my-invitations/').href;
    } catch(e) {
      continue;
    }

    let local = mapping[fullAssetUrl] || mapping[fullAssetUrl.split('?')[0]];
    if (!local) {
      local = await downloadFile(fullAssetUrl);
      if (local) {
        mapping[fullAssetUrl] = local;
        mapping[fullAssetUrl.split('?')[0]] = local;
      }
    }

    if (local) {
      // In CSS, local path relative to assets/css/ is ../images/... or ../fonts/...
      const relToCss = path.relative('assets/css', local).replace(/\\/g, '/');
      css = css.replaceAll(m[0], `url("${relToCss}")`);
      changed = true;
    }
  }

  if (changed) {
    fs.writeFileSync(cssPath, css, 'utf-8');
  }
}

// Save the mapping
fs.writeFileSync('url_mapping.json', JSON.stringify(mapping, null, 2), 'utf-8');
console.log(`Saved mapping of ${Object.keys(mapping).length} URLs.`);
