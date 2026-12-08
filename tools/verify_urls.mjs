import fs from 'fs';

const html = fs.readFileSync('index.html', 'utf-8');

const assetMatches = [...html.matchAll(/(?:src|href|url\()=?["']?(https?:\/\/[^"')\s>]+)/gi)].map(m => m[1]);

console.log('Total external URLs remaining in index.html:', assetMatches.length);
const categorized = {
  mapsOrCalendar: [],
  assets: [],
  other: []
};

for (const u of assetMatches) {
  if (u.includes('google.com/maps') || u.includes('calendar.google.com')) {
    categorized.mapsOrCalendar.push(u);
  } else if (u.includes('.css') || u.includes('.js') || u.includes('.png') || u.includes('.jpg') || u.includes('.webp') || u.includes('.mp4') || u.includes('.mp3') || u.includes('.woff')) {
    categorized.assets.push(u);
  } else {
    categorized.other.push(u);
  }
}

console.log('\nMaps / Calendar links (intended):', categorized.mapsOrCalendar.length);
console.log('External assets (should be 0 or investigated):', categorized.assets.length);
categorized.assets.forEach(u => console.log('  ASSET:', u));
console.log('\nOther links (e.g. schemas, site links):', categorized.other.length);
categorized.other.slice(0, 10).forEach(u => console.log('  OTHER:', u));
