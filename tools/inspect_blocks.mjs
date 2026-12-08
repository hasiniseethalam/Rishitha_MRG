import fs from 'fs';

const html = fs.readFileSync('raw.html', 'utf-8');

// Find all elements with wp-block-invitation-management-*
const blocks = [...html.matchAll(/class=["']([^"']*wp-block-invitation-management-[^"']*)["']/gi)].map(m => m[1]);
console.log('Unique invitation blocks:');
const uniqueBlocks = [...new Set(blocks.map(b => b.split(' ').find(c => c.startsWith('wp-block-invitation-management-'))))];
uniqueBlocks.forEach(b => console.log(' -', b));

// Check inline scripts or configs
const inlineScripts = [...html.matchAll(/<script(?![^>]*src)[^>]*>([\s\S]*?)<\/script>/gi)].map(m => m[1]);
console.log('\nInline scripts count:', inlineScripts.length);
inlineScripts.forEach((s, idx) => {
  if (s.includes('invitation') || s.includes('rsvp') || s.includes('audio') || s.includes('music') || s.includes('config') || s.includes('im_')) {
    console.log(`\n--- Inline script ${idx} (first 300 chars) ---`);
    console.log(s.trim().slice(0, 300));
  }
});
