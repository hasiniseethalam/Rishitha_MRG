import fs from 'fs';

const html = fs.readFileSync('index.html', 'utf-8');
const scripts = [...html.matchAll(/<script[^>]*src=["']([^"']+)["'][^>]*>/gi)].map(m => m[1]);
console.log('Total scripts:', scripts.length);
scripts.forEach(s => console.log(' ', s));
