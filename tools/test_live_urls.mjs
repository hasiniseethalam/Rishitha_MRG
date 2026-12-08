import http from 'http';
import fs from 'fs';

const html = fs.readFileSync('index.html', 'utf-8');

// Collect all URLs to fetch
const urlSet = new Set();

// 1. link href
for (const m of html.matchAll(/<link[^>]+href=["']([^"']+)["']/gi)) {
  urlSet.add(m[1]);
}
// 2. script src
for (const m of html.matchAll(/<script[^>]+src=["']([^"']+)["']/gi)) {
  urlSet.add(m[1]);
}
// 3. img / video / audio / source src
for (const m of html.matchAll(/<(?:img|video|audio|source)[^>]+src=["']([^"']+)["']/gi)) {
  urlSet.add(m[1]);
}

console.log(`Total URLs found in index.html: ${urlSet.size}`);

async function checkUrl(u) {
  if (u.startsWith('data:') || u.startsWith('#')) return null;
  if (u.startsWith('http://') || u.startsWith('https://')) {
    return { url: u, status: 'EXTERNAL' };
  }
  let path = u.startsWith('/') ? u : '/' + u;
  return new Promise(resolve => {
    const req = http.get(`http://127.0.0.1:8088${path}`, res => {
      resolve({ url: u, path, status: res.statusCode });
    });
    req.on('error', err => {
      resolve({ url: u, path, status: 'ERROR: ' + err.message });
    });
  });
}

const results = await Promise.all([...urlSet].map(checkUrl));
const failed = results.filter(r => r && r.status !== 200 && r.status !== 'EXTERNAL');
const ext = results.filter(r => r && r.status === 'EXTERNAL');
console.log(`Checked ${results.length} URLs.`);
console.log(`External URLs: ${ext.length}`);
console.log(`Failed Local URLs: ${failed.length}`);
for (const f of failed) {
  console.log(`  FAIL [${f.status}] ${f.url} -> ${f.path}`);
}
