import fs from 'fs';
import path from 'path';

const baseDir = path.resolve('c:/Users/Admin/Downloads/MRG WEB/marriage project 5/marriage project 5');
const html = fs.readFileSync(path.join(baseDir, 'index.html'), 'utf-8');

console.log('--- Checking Scripts ---');
const scripts = [...html.matchAll(/<script[^>]*src=["']([^"']+)["'][^>]*>/gi)].map(m => m[1]);
for (const s of scripts) {
  if (s.startsWith('http://') || s.startsWith('https://')) {
    console.log('[EXTERNAL SCRIPT]', s);
  } else {
    const clean = s.split('?')[0].split('#')[0];
    const fp = path.resolve(baseDir, clean.startsWith('/') ? '.' + clean : clean);
    const ok = fs.existsSync(fp);
    if (!ok) console.log('[MISSING SCRIPT]', s, '->', fp);
  }
}

console.log('\n--- Checking Stylesheets ---');
const styles = [...html.matchAll(/<link[^>]*rel=["']stylesheet["'][^>]*href=["']([^"']+)["'][^>]*>/gi)].map(m => m[1]);
for (const s of styles) {
  if (s.startsWith('http://') || s.startsWith('https://')) {
    console.log('[EXTERNAL CSS]', s);
  } else {
    const clean = s.split('?')[0].split('#')[0];
    const fp = path.resolve(baseDir, clean.startsWith('/') ? '.' + clean : clean);
    const ok = fs.existsSync(fp);
    if (!ok) console.log('[MISSING CSS]', s, '->', fp);
  }
}

console.log('\n--- Checking Media (video, audio, source, img) ---');
const media = [...html.matchAll(/<(?:img|video|audio|source)[^>]*src=["']([^"']+)["'][^>]*>/gi)].map(m => m[1]);
let missingMedia = 0;
for (const m of media) {
  if (m.startsWith('data:') || m.startsWith('http')) continue;
  const clean = m.split('?')[0].split('#')[0];
  const fp = path.resolve(baseDir, clean.startsWith('/') ? '.' + clean : clean);
  const ok = fs.existsSync(fp);
  if (!ok) {
    console.log('[MISSING MEDIA]', m, '->', fp);
    missingMedia++;
  }
}
console.log('Total media checked:', media.length, 'Missing:', missingMedia);
