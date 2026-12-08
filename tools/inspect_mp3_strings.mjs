import fs from 'fs';
import path from 'path';

const buf = fs.readFileSync('assets/media/south-song.mp3');
// Search for text in ID3 tags (TIT2, TPE1, TALB, etc.)
const text = buf.toString('latin1');
const matches = text.match(/[A-Za-z0-9\s]{4,50}/g) || [];
console.log('Sample strings from south-song.mp3:');
console.log(matches.slice(0, 30));
