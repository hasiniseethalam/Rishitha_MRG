import fs from 'fs';

const jsFiles = [
  'animations.js',
  'door-reveal.js',
  'hero-video-no-cover.js',
  'music-toggle.js',
  'gallery-coverflow.js',
  'guest-rsvp.js',
  'guest-rsvp-map.js',
  'fireworks.js'
];

for (const f of jsFiles) {
  const p = `assets/js/${f}`;
  if (fs.existsSync(p)) {
    const code = fs.readFileSync(p, 'utf-8');
    console.log(`=== ${f} (${code.length} bytes) ===`);
    // Check for fetch, ajax, endpoints
    const endpoints = [...code.matchAll(/(?:fetch|ajax|\/wp-json\/|admin-ajax|\.post\(|\.get\()[^)]*/gi)].map(m => m[0]);
    if (endpoints.length > 0) {
      console.log('  Endpoints / ajax calls:');
      endpoints.slice(0, 5).forEach(e => console.log('    ', e.slice(0, 100)));
    } else {
      console.log('  No ajax/fetch calls.');
    }
  }
}
