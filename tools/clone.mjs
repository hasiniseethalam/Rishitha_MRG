import fs from 'fs';
import path from 'path';

const TARGET_URL = 'https://myinvitations.io/invitation/mangalyam/';
const BASE_ORIGIN = new URL(TARGET_URL).origin;

console.log(`Fetching ${TARGET_URL}...`);
const res = await fetch(TARGET_URL, {
  headers: {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8',
  }
});

if (!res.ok) {
  console.error(`Failed to fetch: ${res.status} ${res.statusText}`);
  process.exit(1);
}

const html = await res.text();
fs.writeFileSync('raw.html', html, 'utf-8');
console.log(`Saved raw.html (${html.length} bytes)`);

// Extract links from HTML
const assetUrls = new Set();

function addUrl(rawUrl) {
  if (!rawUrl) return;
  rawUrl = rawUrl.trim();
  if (!rawUrl || rawUrl.startsWith('data:') || rawUrl.startsWith('javascript:') || rawUrl.startsWith('#') || rawUrl.startsWith('mailto:') || rawUrl.startsWith('tel:')) return;
  try {
    const fullUrl = new URL(rawUrl, TARGET_URL).href;
    assetUrls.add(fullUrl);
  } catch (e) {
    // ignore invalid URLs
  }
}

// Regex matching
const srcMatches = html.matchAll(/(?:src|href|poster|data-src|data-lazy-src)=["']([^"']+)["']/gi);
for (const m of srcMatches) {
  addUrl(m[1]);
}

const cssUrlMatches = html.matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/gi);
for (const m of cssUrlMatches) {
  addUrl(m[1]);
}

console.log(`Found ${assetUrls.size} asset URLs to inspect.`);
fs.writeFileSync('detected_urls.json', JSON.stringify([...assetUrls], null, 2), 'utf-8');
