import fs from 'fs';
import path from 'path';

async function checkAssetSizes() {
  const urls = JSON.parse(fs.readFileSync('detected_urls.json', 'utf-8'));
  console.log(`Checking ${urls.length} URLs...`);
  
  for (const u of urls) {
    if (u.includes('Cover-Video.mp4') || u.includes('.mp3') || u.includes('.webp') || u.includes('.png')) {
      try {
        const res = await fetch(u, { method: 'HEAD' });
        const len = res.headers.get('content-length');
        const type = res.headers.get('content-type');
        console.log(`${res.status} | ${type} | ${len ? (parseInt(len)/1024/1024).toFixed(2) + ' MB' : 'unknown'} | ${u}`);
      } catch (e) {
        console.log(`ERR: ${u} - ${e.message}`);
      }
    }
  }
}

checkAssetSizes();
