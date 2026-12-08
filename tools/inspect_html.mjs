import fs from 'fs';

const html = fs.readFileSync('raw.html', 'utf-8');

// Find all CSS links
const cssLinks = [...html.matchAll(/<link[^>]+rel=["']stylesheet["'][^>]*>/gi)].map(m => m[0]);
console.log('CSS links:', cssLinks.length);
cssLinks.forEach(l => console.log('  CSS:', l));

// Find all script tags
const scripts = [...html.matchAll(/<script[^>]*src=["']([^"']+)["'][^>]*>/gi)].map(m => m[1]);
console.log('\nScript sources:', scripts.length);
scripts.forEach(s => console.log('  JS:', s));
