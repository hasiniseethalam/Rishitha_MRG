import fs from 'fs';

const html = fs.readFileSync('raw.html', 'utf-8');

// Find classes on sections or main wrappers
const sections = [...html.matchAll(/<(?:section|div|article|main)[^>]*(?:class|id)=["']([^"']*(?:invitation|wedding|mangalyam|hero|couple|event|rsvp|gallery|story|cover|curtain|door|mandap|timer)[^"']*)["'][^>]*>/gi)];

console.log('Key sections found:', sections.length);
sections.slice(0, 30).forEach(s => console.log(' ', s[0].slice(0, 100)));
