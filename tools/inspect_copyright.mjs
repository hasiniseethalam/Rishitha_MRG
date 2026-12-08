import fs from 'fs';
import path from 'path';

const baseDir = path.resolve('c:/Users/Admin/Downloads/MRG WEB/marriage project 5/marriage project 5');

console.log('=== Checking Audio & Video Headers / Strings ===');
// Read first few KB of audio
const mp3Buffer = fs.readFileSync(path.join(baseDir, 'assets/media/south-song.mp3')).slice(0, 4096);
console.log('MP3 Header preview (ASCII):');
console.log(mp3Buffer.toString('latin1').replace(/[^\x20-\x7E]/g, '.').slice(0, 500));

// Read first few KB of MP4
const mp4Buffer = fs.readFileSync(path.join(baseDir, 'assets/media/Mangalyam-Cover-Video.mp4')).slice(0, 4096);
console.log('\nMP4 Header preview (ASCII):');
console.log(mp4Buffer.toString('latin1').replace(/[^\x20-\x7E]/g, '.').slice(0, 500));

// Check url_mapping.json to see original sources of all files
if (fs.existsSync(path.join(baseDir, 'tools/url_mapping.json'))) {
  const mapping = JSON.parse(fs.readFileSync(path.join(baseDir, 'tools/url_mapping.json'), 'utf-8'));
  console.log('\n=== Total Downloaded URLs in url_mapping.json:', Object.keys(mapping).length);
  const domains = new Set();
  for (const url of Object.keys(mapping)) {
    try {
      const u = new URL(url);
      domains.add(u.hostname);
    } catch(e) {}
  }
  console.log('Origin domains:', [...domains]);
  
  console.log('\nSample Asset URLs:');
  Object.keys(mapping).filter(u => u.includes('/media/') || u.includes('/images/') || u.includes('.mp3') || u.includes('.mp4')).slice(0, 20).forEach(u => {
    console.log('  ', u, '->', mapping[u]);
  });
}
