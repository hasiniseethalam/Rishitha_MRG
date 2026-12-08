import fs from 'fs';

const html = fs.readFileSync('index.html', 'utf-8');
const mapMatches = [...html.matchAll(/.{0,50}(?:leaflet|rsvp-map|im-map).{0,50}/gi)].map(m => m[0]);
console.log('Map occurrences in index.html:', mapMatches.length);
mapMatches.forEach(m => console.log(' ', m.trim()));
