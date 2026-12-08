import fs from 'fs';
import path from 'path';

const rawHtml = fs.readFileSync('raw.html', 'utf-8');

fs.mkdirSync('assets/css', { recursive: true });
fs.mkdirSync('assets/js', { recursive: true });
fs.mkdirSync('assets/images', { recursive: true });
fs.mkdirSync('assets/fonts', { recursive: true });
fs.mkdirSync('assets/media', { recursive: true });

function cleanUrl(u) {
  if (!u) return '';
  u = u.trim();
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

    basename = basename.replace(/[^a-zA-Z0-9_-]/g, '_');
    if (!basename) basename = 'asset_' + Math.random().toString(36).substring(2, 7);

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
      return `assets/media/${basename}${ext || '.bin'}`;
    }
  } catch (e) {
    return null;
  }
}

const urlsToFetch = new Set([
  // Fonts
  "https://myinvitations.io/wp-content/themes/my-invitations/fonts/Poppins-Regular.woff2",
  "https://myinvitations.io/wp-content/themes/my-invitations/fonts/Poppins-Medium.woff2",
  "https://myinvitations.io/wp-content/themes/my-invitations/fonts/Poppins-SemiBold.woff2",
  "https://myinvitations.io/wp-content/themes/my-invitations/fonts/Poppins-Bold.woff2",
  
  // Google Fonts CSS
  "https://fonts.googleapis.com/css2?family=Quicksand:wght@300;400;500;600;700;800&family=Cormorant+Garamond:wght@300;400;500;600;700;800&family=Playfair+Display:wght@300;400;500;600;700;800&family=Jost:wght@300;400;500;600;700;800&family=Great+Vibes:wght@300;400;500;600;700;800&display=swap",
  
  // Stylesheets
  "https://myinvitations.io/wp-content/plugins/invitation-management/build/rsvp/guest-rsvp/style-index.css?ver=1793879563",
  "https://myinvitations.io/wp-content/plugins/wp-responsive-menu/assets/css/wpr-hamburger.css?ver=1739414331",
  "https://myinvitations.io/wp-content/themes/my-invitations/style.min.css?ver=1791127750",
  "https://myinvitations.io/wp-content/themes/my-invitations/assets/css/mi-site-custom.min.css?ver=1791127750",
  "https://myinvitations.io/wp-content/themes/my-invitations/woocommerce.css?ver=1780755047",
  
  // Scripts
  "https://myinvitations.io/wp-includes/js/jquery/jquery.min.js?ver=3.7.1",
  "https://myinvitations.io/wp-includes/js/jquery/jquery-migrate.min.js?ver=3.4.1",
  "https://myinvitations.io/wp-content/plugins/wp-responsive-menu/assets/js/wprmenu.js?ver=1790519674",
  "https://myinvitations.io/wp-content/plugins/invitation-management/assets/js/frontend.js?ver=1785769038",
  "https://myinvitations.io/wp-content/plugins/invitation-management/build/frontend/animations.js?ver=1793879563",
  "https://myinvitations.io/wp-content/plugins/invitation-management/build/frontend/guest-rsvp.js?ver=1793879563",
  "https://myinvitations.io/wp-content/plugins/invitation-management/build/frontend/guest-rsvp-map.js?ver=1793885296",
  "https://myinvitations.io/wp-content/plugins/invitation-management/build/frontend/gallery-coverflow.js?ver=1793005329",
  "https://myinvitations.io/wp-content/plugins/invitation-management/build/frontend/fireworks.js?ver=1791980610",
  "https://myinvitations.io/wp-content/plugins/invitation-management/build/frontend/door-reveal.js?ver=1786448749",
  "https://myinvitations.io/wp-content/plugins/invitation-management/build/frontend/music-toggle.js?ver=1793558679",
  "https://myinvitations.io/wp-content/plugins/invitation-management/build/frontend/hero-video-no-cover.js?ver=1793299098",

  // Images & artwork
  "https://myinvitations.io/wp-content/uploads/2026/09/midnight-waltz-rosePetal.webp",
  "https://myinvitations.io/wp-content/uploads/2026/10/hero-poster-1.jpg",
  "https://myinvitations.io/wp-content/uploads/2026/10/GOD.webp",
  "https://myinvitations.io/wp-content/uploads/2026/09/groom-photo.webp",
  "https://myinvitations.io/wp-content/uploads/2026/09/bride-photo.webp",
  "https://myinvitations.io/wp-content/uploads/2026/09/gallery4-south.png",
  "https://myinvitations.io/wp-content/uploads/2026/09/gallery3-south.webp",
  "https://myinvitations.io/wp-content/uploads/2026/09/gallery1-south.webp",
  "https://myinvitations.io/wp-content/uploads/2026/09/gallery2-south.webp",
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
  "https://myinvitations.io/wp-content/uploads/2026/11/Palm-Border.webp",
  "https://myinvitations.io/wp-content/plugins/invitation-management/build/images/layers.416d9136.png",
  "https://myinvitations.io/wp-content/plugins/invitation-management/build/images/layers-2x.8f2c4d11.png",
  "https://myinvitations.io/wp-content/plugins/invitation-management/build/images/marker-icon.2b3e1faf.png",
  "https://myinvitations.io/wp-content/uploads/2025/04/cropped-android-chrome-512x512-1-32x32.png",
  "https://myinvitations.io/wp-content/uploads/2025/04/cropped-android-chrome-512x512-1-192x192.png",
  "https://myinvitations.io/wp-content/uploads/2025/04/cropped-android-chrome-512x512-1-180x180.png"
]);

// Also parse rawHtml for any other wp-content/uploads or images
const matches = rawHtml.matchAll(/https:\/\/myinvitations\.io\/wp-content\/[^"'()<>\s]+/g);
for (const m of matches) {
  const u = cleanUrl(m[0]);
  if (!u.endsWith('.php')) {
    urlsToFetch.add(u);
  }
}

console.log(`Downloading ${urlsToFetch.size} target assets...`);

const mapping = {};
// Pre-seed already downloaded
mapping["https://myinvitations.io/wp-content/uploads/2026/10/Mangalyam-Cover-Video.mp4"] = "assets/media/Mangalyam-Cover-Video.mp4";
mapping["https://myinvitations.io/wp-content/uploads/2026/09/south-song.mp3"] = "assets/media/south-song.mp3";

async function fetchWithTimeout(urlStr, timeoutMs = 15000) {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(urlStr, {
      signal: controller.signal,
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Referer': 'https://myinvitations.io/invitation/mangalyam/'
      }
    });
    clearTimeout(id);
    return res;
  } catch(e) {
    clearTimeout(id);
    throw e;
  }
}

for (const u of urlsToFetch) {
  const local = getLocalPathForUrl(u);
  if (!local) continue;

  if (fs.existsSync(local) && fs.statSync(local).size > 0) {
    mapping[u] = local;
    mapping[u.split('?')[0]] = local;
    continue;
  }

  try {
    console.log(`Fetching: ${u} -> ${local}`);
    const res = await fetchWithTimeout(u);
    if (res.ok) {
      const buf = Buffer.from(await res.arrayBuffer());
      fs.writeFileSync(local, buf);
      mapping[u] = local;
      mapping[u.split('?')[0]] = local;
      console.log(` Saved ${buf.length} bytes`);
    } else {
      console.warn(` HTTP ${res.status} for ${u}`);
    }
  } catch (err) {
    console.error(` Failed ${u}: ${err.message}`);
  }
}

fs.writeFileSync('url_mapping.json', JSON.stringify(mapping, null, 2), 'utf-8');
console.log(`Finished downloading. Total mapped: ${Object.keys(mapping).length}`);
