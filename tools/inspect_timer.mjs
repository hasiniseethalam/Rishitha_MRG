import fs from 'fs';

const html = fs.readFileSync('raw.html', 'utf-8');

const matches = [...html.matchAll(/(?:countdown|timer|data-countdown|data-date|data-time|im-countdown)[^"'>]*/gi)].map(m => m[0]);
console.log('Timer/countdown references:', matches.length);
matches.slice(0, 20).forEach(m => console.log(' ', m));

// Also search for dates like 2026 or 2027 in the document
const dateSnippets = [...html.matchAll(/(.{0,40}(?:2026|2027|December|February).{0,40})/gi)].map(m => m[1]);
console.log('\nDate snippets:', dateSnippets.length);
dateSnippets.slice(0, 10).forEach(s => console.log('  ...', s.trim().replace(/\s+/g, ' '), '...'));
