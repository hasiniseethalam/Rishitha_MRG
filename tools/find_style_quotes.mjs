import fs from 'fs';

const html = fs.readFileSync('index.html', 'utf-8');

// Find occurrences of style="..." where double quote appears inside
const matches = [...html.matchAll(/style="([^"]*url\("[^"]*"\)[^"]*)"/gi)];
console.log('Unescaped url("...") inside style="..." count:', matches.length);
matches.forEach(m => console.log('Match:', m[0].slice(0, 150)));

// Also search for url\(&quot; or url\(" in the entire file
const unescapedUrls = [...html.matchAll(/style="[^"]*url\([^)]*\)[^"]*"/gi)];
console.log('Total style attributes with url():', unescapedUrls.length);

// Let's search with regex for style="...url("...
const rawMatches = [...html.matchAll(/style="[^"]*--im-[^"]*url\("/gi)];
console.log('Raw style matches with url(": ', rawMatches.length);
rawMatches.forEach(m => console.log(m[0]));
